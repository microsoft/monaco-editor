/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { registerLanguage } from '../_.contribution';

registerLanguage({
	id: 'glsl',
	extensions: [
		'.glsl',
		'.vert',
		'.tesc',
		'.tese',
		'.geom',
		'.frag',
		'.comp',
		'.mesh',
		'.task',
		'.rgen',
		'.rint',
		'.rahit',
		'.rchit',
		'.rmiss',
		'.rcall',
		'.vsh',
		'.fsh'
	],
	aliases: ['OpenGL Shading Language', 'GLSL', 'glsl'],
	// The types that WebGL pages commonly use for their script elements
	mimetypes: ['x-shader/x-vertex', 'x-shader/x-fragment'],
	loader: () => import('./glsl')
});
