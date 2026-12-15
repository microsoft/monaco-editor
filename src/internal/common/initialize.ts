import * as worker from 'monaco-editor-core/esm/vs/editor/editor.worker.start';

let initialized = false;

export function isWorkerInitialized(): boolean {
	return initialized;
}

export function initialize(
	callback: (ctx: any, createData: any) => any,
	isCreateData?: (data: any) => boolean
): void {
	initialized = true;
	self.onmessage = (m) => {
		// Other scripts can post messages before the language service sends its settings.
		if (isCreateData && !isCreateData(m.data)) {
			return;
		}
		worker.start((ctx) => {
			return callback(ctx, m.data);
		});
	};
}
