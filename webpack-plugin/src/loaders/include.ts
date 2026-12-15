import type { PitchLoaderDefinitionFunction } from 'webpack';
import * as loaderUtils from 'loader-utils';

/** Pseudo-module query to assign the globals before importing ESM version of monaco */
const globalsModuleQuery = '?monaco-webpack-globals';

export interface ILoaderOptions {
	globals?: { [key: string]: string };
	pre?: string[];
	post?: string[];
}

export const pitch: PitchLoaderDefinitionFunction<ILoaderOptions> = function pitch(
	remainingRequest
) {
	const { globals = undefined, pre = [], post = [] } = (this.query as ILoaderOptions) || {};
	const globalValues = globals || {};
	const globalKeys = Object.keys(globalValues);

	if (this.resourceQuery === globalsModuleQuery) {
		// Pseudo-module body
		return globalKeys
			.map((key) => `self[${JSON.stringify(key)}] = ${globalValues[key]};`)
			.join('\n');
	}

	// HACK: NamedModulesPlugin overwrites existing modules when requesting the same module via
	// different loaders, so we need to circumvent this by appending a suffix to make the name unique
	// See https://github.com/webpack/webpack/issues/4613#issuecomment-325178346 for details
	if (this._module && this._module.userRequest) {
		this._module.userRequest = `include-loader!${this._module.userRequest}`;
	}

	const stringifyRequest = (request: string) => {
		if (this.utils) {
			return JSON.stringify(this.utils.contextify(this.context || this.rootContext, request));
		}
		return loaderUtils.stringifyRequest(this, request);
	};

	const globalsImports: string[] = [];
	if (globalKeys.length > 0) {
		// Static imports evaluate before the wrapper's body, so we're wrapping the globals assignments
		// as a pseudo-module and import them first.
		const loader = this.loaders[this.loaderIndex];
		// Reuse the current loader request to carry over its options and use the loader
		// file as the resource. The !! prefix runs only this loader, and the query
		// selects our pseudo-module with its assignments.
		const globalsRequest = `!!${loader.request}!${loader.path}${globalsModuleQuery}`;
		globalsImports.push(`import ${stringifyRequest(globalsRequest)};`);
	}

	return [
		...globalsImports,
		...pre.map((include: any) => `import ${stringifyRequest(include)};`),
		`
import * as monaco from ${stringifyRequest(`!!${remainingRequest}`)};
export * from ${stringifyRequest(`!!${remainingRequest}`)};
export default monaco;
		`,
		...post.map((include: any) => `import ${stringifyRequest(include)};`)
	].join('\n');
};
