/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { findNodeAtOffset } from 'jsonc-parser';
import { ASTNode, LanguageServiceDefaults } from './register';
import type { JSONWorker } from './jsonWorker';
import { IDisposable, Uri, editor } from '../../../editor';
import { createWebWorker } from '../../../internal/common/workers';

const STOP_WHEN_IDLE_FOR = 2 * 60 * 1000; // 2min

export class WorkerManager {
	private _defaults: LanguageServiceDefaults;
	private _idleCheckInterval: number;
	private _lastUsedTime: number;
	private _configChangeListener: IDisposable;

	private _worker: editor.MonacoWebWorker<JSONWorker> | null;
	private _client: Promise<JSONWorker> | null;

	constructor(defaults: LanguageServiceDefaults) {
		this._defaults = defaults;
		this._worker = null;
		this._client = null;
		this._idleCheckInterval = window.setInterval(() => this._checkIfIdle(), 30 * 1000);
		this._lastUsedTime = 0;
		this._configChangeListener = this._defaults.onDidChange(() => this._stopWorker());
	}

	private _stopWorker(): void {
		if (this._worker) {
			this._worker.dispose();
			this._worker = null;
		}
		this._client = null;
	}

	dispose(): void {
		clearInterval(this._idleCheckInterval);
		this._configChangeListener.dispose();
		this._stopWorker();
	}

	private _checkIfIdle(): void {
		if (!this._worker) {
			return;
		}
		let timePassedSinceLastUsed = Date.now() - this._lastUsedTime;
		if (timePassedSinceLastUsed > STOP_WHEN_IDLE_FOR) {
			this._stopWorker();
		}
	}

	private _getClient(): Promise<JSONWorker> {
		this._lastUsedTime = Date.now();

		if (!this._client) {
			this._worker = createWebWorker<JSONWorker>({
				// module that exports the create() method and returns a `JSONWorker` instance
				moduleId: 'vs/language/json/jsonWorker',
				createWorker: () =>
					new Worker(new URL('./json.worker?esm', import.meta.url), { type: 'module' }),

				label: this._defaults.languageId,

				// passed in to the create() method
				createData: {
					languageSettings: this._defaults.diagnosticsOptions,
					languageId: this._defaults.languageId,
					enableSchemaRequest: this._defaults.diagnosticsOptions.enableSchemaRequest
				}
			});

			this._client = this._worker.getProxy().then((proxy) => {
				// Methods cannot cross the worker boundary. Restore the synchronous
				// lookup on each document without modifying the shared proxy.
				const client: JSONWorker = Object.create(proxy);
				client.parseJSONDocument = async (uri) => {
					const doc = await proxy.parseJSONDocument(uri);
					if (doc) {
						const { root } = doc;
						doc.getNodeFromOffset = (offset, includeRightBound) =>
							root && (findNodeAtOffset(root, offset, includeRightBound) as ASTNode | undefined);
					}
					return doc;
				};
				return client;
			});
		}

		return this._client;
	}

	getLanguageServiceWorker(...resources: Uri[]): Promise<JSONWorker> {
		let _client: JSONWorker;
		return this._getClient()
			.then((client) => {
				_client = client;
			})
			.then((_) => {
				if (this._worker) {
					return this._worker.withSyncedResources(resources);
				}
			})
			.then((_) => _client);
	}
}
