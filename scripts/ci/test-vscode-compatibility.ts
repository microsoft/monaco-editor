/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { spawn } from 'child_process';
import { appendFile, mkdir, readFile } from 'fs/promises';
import { basename, join, resolve } from 'path';
import { PackageJson, getNightlyVersion, writeJsonFile } from '../lib';
import { buildAndTest } from './build-monaco-editor-core-pkg';
import { prepareMonacoEditorRelease } from './build-monaco-editor-pkg';

const rootPath = resolve(__dirname, '..', '..');
const vscodePath = join(rootPath, 'dependencies', 'vscode');
const corePath = join(vscodePath, 'out-monaco-editor-core');
const artifactsPath = join(rootPath, 'compatibility-artifacts');
const provenancePath = join(artifactsPath, 'vscode-compatibility.json');

interface Provenance {
	vscodeRef?: string;
	vscodeCommitId: string;
	marker: string;
	version: string;
	corePassed: boolean;
	editorPassed: boolean;
}

/** Runs a program with explicit arguments, without passing inputs through a shell. */
function runProgram(
	command: string,
	args: string[],
	cwd: string,
	capture = false
): Promise<string> {
	console.log(`Running ${JSON.stringify([command, ...args])} in ${cwd}`);
	return new Promise((resolve, reject) => {
		const child = spawn(command, args, { cwd, stdio: ['ignore', 'pipe', 'inherit'] });
		let output = '';
		if (capture) {
			child.stdout.setEncoding('utf8');
			child.stdout.on('data', (chunk) => {
				output += chunk;
			});
		} else {
			child.stdout.pipe(process.stdout);
		}
		child.on('error', reject);
		child.on('close', (code) => {
			if (code === 0) {
				resolve(output.trim());
			} else {
				reject(new Error(`${command} exited with code ${code}`));
			}
		});
	});
}

async function readPackage(path: string): Promise<PackageJson> {
	return JSON.parse(await readFile(path, 'utf8')) as PackageJson;
}

async function assertPackageCommit(path: string, expectedSha: string): Promise<PackageJson> {
	const packageJson = await readPackage(path);
	if (packageJson.vscodeCommitId !== expectedSha) {
		throw new Error(`${path} was not built from the expected VS Code commit ${expectedSha}`);
	}
	return packageJson;
}

async function saveProvenance(provenance: Provenance): Promise<void> {
	await writeJsonFile(provenancePath, provenance);
	console.log(JSON.stringify(provenance, null, 2));
}

async function main(): Promise<void> {
	const stage = process.argv[2];
	if (stage !== 'core' && stage !== 'editor') {
		throw new Error('Expected a compatibility stage: core or editor');
	}
	const expectedSha = process.env.EXPECTED_VSCODE_SHA?.toLowerCase();
	if (!expectedSha || !/^[a-f0-9]{40}$/.test(expectedSha)) {
		throw new Error('EXPECTED_VSCODE_SHA must be a full Git commit SHA');
	}
	const actualSha = await runProgram('git', ['rev-parse', 'HEAD'], vscodePath, true);
	if (actualSha !== expectedSha) {
		throw new Error(`VS Code checkout is ${actualSha}, expected ${expectedSha}`);
	}
	const marker = (await readFile(join(vscodePath, 'BUILD_MARKER.txt'), 'utf8')).trim();
	if (process.env.EXPECTED_BUILD_MARKER && marker !== process.env.EXPECTED_BUILD_MARKER) {
		throw new Error('VS Code checkout does not contain the expected build marker');
	}
	await mkdir(artifactsPath, { recursive: true });
	const runId = process.env.GITHUB_RUN_ID ?? '0';
	const runAttempt = process.env.GITHUB_RUN_ATTEMPT ?? '0';
	if (!/^\d+$/.test(runId) || !/^\d+$/.test(runAttempt)) {
		throw new Error('GitHub run identifiers must be numeric');
	}
	const monacoPackage = JSON.parse(
		await runProgram('git', ['show', 'HEAD:package.json'], rootPath, true)
	) as PackageJson;
	const version = getNightlyVersion(
		monacoPackage.version,
		`compat-${expectedSha.slice(0, 12)}-${runId}-${runAttempt}`
	);
	let provenance: Provenance;
	if (stage === 'core') {
		provenance = {
			vscodeRef: process.env.VSCODE_REF,
			vscodeCommitId: expectedSha,
			marker,
			version,
			corePassed: false,
			editorPassed: false
		};
		await saveProvenance(provenance);
		const corePackagePath = join(vscodePath, 'build', 'monaco', 'package.json');
		const corePackage = await readPackage(corePackagePath);
		corePackage.version = version;
		corePackage.vscodeCommitId = expectedSha;
		await writeJsonFile(corePackagePath, corePackage);
		await buildAndTest();
		await assertPackageCommit(join(corePath, 'package.json'), expectedSha);
		provenance.corePassed = true;
	} else {
		provenance = JSON.parse(await readFile(provenancePath, 'utf8')) as Provenance;
		if (
			!provenance.corePassed ||
			provenance.vscodeCommitId !== expectedSha ||
			provenance.version !== version ||
			provenance.marker !== marker
		) {
			throw new Error('Core compatibility checks must pass for this checkout and run first');
		}
		const corePackage = await assertPackageCommit(join(corePath, 'package.json'), expectedSha);
		if (corePackage.version !== version) {
			throw new Error('Built core package has an unexpected compatibility version');
		}
		const packed = JSON.parse(
			await runProgram(
				'npm',
				['pack', '--json', '--ignore-scripts', '--pack-destination', artifactsPath],
				corePath,
				true
			)
		) as { filename: string }[];
		if (
			packed.length !== 1 ||
			!packed[0].filename.endsWith('.tgz') ||
			basename(packed[0].filename) !== packed[0].filename
		) {
			throw new Error('npm pack did not produce the expected core tarball');
		}
		const coreTarball = join(artifactsPath, packed[0].filename);
		const lspPath = join(rootPath, 'monaco-lsp-client');
		await runProgram('npm', ['install', '--save-dev', `file:${coreTarball}`], lspPath);
		await prepareMonacoEditorRelease(version, coreTarball);
		for (const packagePath of [
			join(rootPath, 'node_modules', 'monaco-editor-core', 'package.json'),
			join(lspPath, 'node_modules', 'monaco-editor-core', 'package.json'),
			join(rootPath, 'out', 'monaco-editor', 'package.json')
		]) {
			await assertPackageCommit(packagePath, expectedSha);
		}
		provenance.editorPassed = true;
	}
	await saveProvenance(provenance);
	if (process.env.GITHUB_STEP_SUMMARY) {
		await appendFile(
			process.env.GITHUB_STEP_SUMMARY,
			`\n${stage} compatibility checks passed for VS Code \`${expectedSha}\`.\n\n` +
				`Build marker: \`${marker}\`. Package version: \`${version}\`.\n`
		);
	}
}

main().catch((error) => {
	console.error(error);
	process.exitCode = 1;
});
