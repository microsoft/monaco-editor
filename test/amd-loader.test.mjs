/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

// The AMD build emits this file verbatim as loader.js in out/monaco-editor/{dev,min}/vs.
const loaderPath = fileURLToPath(new URL('../build/amd/src/loader.js', import.meta.url));

test('AMD loader does not reference a source map that is not shipped', () => {
	const source = readFileSync(loaderPath, 'utf-8');
	// The package contains no min-maps directory, so a sourceMappingURL comment makes
	// dev servers and bundlers try to load a map file that does not exist.
	assert.doesNotMatch(source, /\/\/# sourceMappingURL=/);
	assert.match(source, /AMDLoader/);
});
