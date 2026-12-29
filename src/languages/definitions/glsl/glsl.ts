/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import type { languages } from '../../../editor';

export const conf: languages.LanguageConfiguration = {
	comments: {
		lineComment: '//',
		blockComment: ['/*', '*/']
	},
	brackets: [
		['{', '}'],
		['[', ']'],
		['(', ')']
	],
	autoClosingPairs: [
		{ open: '{', close: '}' },
		{ open: '[', close: ']' },
		{ open: '(', close: ')' }
	],
	surroundingPairs: [
		{ open: '{', close: '}' },
		{ open: '[', close: ']' },
		{ open: '(', close: ')' }
	]
};

// Covers GLSL 1.10 to 4.60, GLSL ES 1.00 to 3.20 and the additions for Vulkan.
// https://registry.khronos.org/OpenGL/specs/gl/GLSLangSpec.4.60.html
// https://registry.khronos.org/OpenGL/specs/es/3.2/GLSL_ES_Specification_3.20.html
export const language = <languages.IMonarchLanguage>{
	defaultToken: '',
	tokenPostfix: '.glsl',

	keywords: [
		'attribute',
		'break',
		'buffer',
		'case',
		'centroid',
		'coherent',
		'const',
		'continue',
		'default',
		'discard',
		'do',
		'else',
		'false',
		'flat',
		'for',
		'highp',
		'if',
		'in',
		'inout',
		'invariant',
		'layout',
		'lowp',
		'mediump',
		'noperspective',
		'out',
		'patch',
		'precise',
		'precision',
		'readonly',
		'restrict',
		'return',
		'sample',
		'shared',
		'smooth',
		'struct',
		'subroutine',
		'switch',
		'true',
		'uniform',
		'varying',
		'volatile',
		'while',
		'writeonly'
	],

	// Keywords that GLSL ES 1.00 (WebGL 1) and early desktop versions allow as names,
	// for example in `vec4 sample = texture2D(map, uv);`.
	newerKeywords: /buffer|patch|precise|sample|smooth/,

	// Keywords for ray tracing, mesh shaders, memory scopes and other extensions
	extensionKeywords:
		/(?:callableData|rayPayload)(?:In)?(?:EXT|NV)|(?:hitAttribute|hitObjectAttribute|perprimitive|pervertex|shaderRecord)(?:EXT|NV)|(?:ignoreIntersection|nonuniform|taskPayloadShared|terminateRay|tileImage)EXT|(?:device|queuefamily|shadercall|subgroup|workgroup)coherent|nonprivate|demote|terminateInvocation/,

	// Reserved for future use in every version. `active`, `common`, `filter`, `partition` and
	// `resource` are missing because GLSL ES 1.00 allows them as names.
	reservedKeywords: [
		'asm',
		'cast',
		'class',
		'enum',
		'extern',
		'external',
		'fixed',
		'fvec2',
		'fvec3',
		'fvec4',
		'goto',
		'half',
		'hvec2',
		'hvec3',
		'hvec4',
		'inline',
		'input',
		'interface',
		'long',
		'namespace',
		'noinline',
		'output',
		'public',
		'sampler3DRect',
		'short',
		'sizeof',
		'static',
		'superp',
		'template',
		'this',
		'typedef',
		'union',
		'unsigned',
		'using'
	],

	builtinFunctions: [
		// Angle, trigonometry and exponential functions
		'acos',
		'acosh',
		'asin',
		'asinh',
		'atan',
		'atanh',
		'cos',
		'cosh',
		'degrees',
		'exp',
		'exp2',
		'inversesqrt',
		'log',
		'log2',
		'pow',
		'radians',
		'sin',
		'sinh',
		'sqrt',
		'tan',
		'tanh',

		// Common functions
		'abs',
		'ceil',
		'clamp',
		'floatBitsToInt',
		'floatBitsToUint',
		'floor',
		'fma',
		'fract',
		'frexp',
		'intBitsToFloat',
		'isinf',
		'isnan',
		'ldexp',
		'max',
		'min',
		'mix',
		'mod',
		'modf',
		'round',
		'roundEven',
		'sign',
		'smoothstep',
		'step',
		'trunc',
		'uintBitsToFloat',

		// Floating-point pack and unpack functions
		'packDouble2x32',
		'packHalf2x16',
		'packSnorm2x16',
		'packSnorm4x8',
		'packUnorm2x16',
		'packUnorm4x8',
		'unpackDouble2x32',
		'unpackHalf2x16',
		'unpackSnorm2x16',
		'unpackSnorm4x8',
		'unpackUnorm2x16',
		'unpackUnorm4x8',

		// Geometric, matrix and vector relational functions
		'all',
		'any',
		'cross',
		'determinant',
		'distance',
		'dot',
		'equal',
		'faceforward',
		'ftransform',
		'greaterThan',
		'greaterThanEqual',
		'inverse',
		'length',
		'lessThan',
		'lessThanEqual',
		'matrixCompMult',
		'normalize',
		'not',
		'notEqual',
		'outerProduct',
		'reflect',
		'refract',
		'transpose',

		// Integer functions
		'bitCount',
		'bitfieldExtract',
		'bitfieldInsert',
		'bitfieldReverse',
		'findLSB',
		'findMSB',
		'imulExtended',
		'uaddCarry',
		'umulExtended',
		'usubBorrow',

		// Texture functions
		'texelFetch',
		'texelFetchOffset',
		'texture',
		'textureGather',
		'textureGatherOffset',
		'textureGatherOffsets',
		'textureGrad',
		'textureGradOffset',
		'textureLod',
		'textureLodOffset',
		'textureOffset',
		'textureProj',
		'textureProjGrad',
		'textureProjGradOffset',
		'textureProjLod',
		'textureProjLodOffset',
		'textureProjOffset',
		'textureQueryLevels',
		'textureQueryLod',
		'textureSamples',
		'textureSize',

		// Texture functions of GLSL ES 1.00 and the compatibility profile
		'shadow1D',
		'shadow1DLod',
		'shadow1DProj',
		'shadow1DProjLod',
		'shadow2D',
		'shadow2DLod',
		'shadow2DProj',
		'shadow2DProjLod',
		'shadow2DRect',
		'shadow2DRectProj',
		'texture1D',
		'texture1DLod',
		'texture1DProj',
		'texture1DProjLod',
		'texture2D',
		'texture2DLod',
		'texture2DProj',
		'texture2DProjLod',
		'texture2DRect',
		'texture2DRectProj',
		'texture3D',
		'texture3DLod',
		'texture3DProj',
		'texture3DProjLod',
		'textureCube',
		'textureCubeLod',

		// Atomic functions
		'atomicAdd',
		'atomicAnd',
		'atomicCompSwap',
		'atomicCounter',
		'atomicCounterAdd',
		'atomicCounterAnd',
		'atomicCounterCompSwap',
		'atomicCounterDecrement',
		'atomicCounterExchange',
		'atomicCounterIncrement',
		'atomicCounterMax',
		'atomicCounterMin',
		'atomicCounterOr',
		'atomicCounterSubtract',
		'atomicCounterXor',
		'atomicExchange',
		'atomicMax',
		'atomicMin',
		'atomicOr',
		'atomicXor',

		// Image functions
		'imageAtomicAdd',
		'imageAtomicAnd',
		'imageAtomicCompSwap',
		'imageAtomicExchange',
		'imageAtomicMax',
		'imageAtomicMin',
		'imageAtomicOr',
		'imageAtomicXor',
		'imageLoad',
		'imageSamples',
		'imageSize',
		'imageStore',

		// Geometry shader functions
		'EmitStreamVertex',
		'EmitVertex',
		'EndPrimitive',
		'EndStreamPrimitive',

		// Fragment processing functions
		'dFdx',
		'dFdxCoarse',
		'dFdxFine',
		'dFdy',
		'dFdyCoarse',
		'dFdyFine',
		'fwidth',
		'fwidthCoarse',
		'fwidthFine',
		'interpolateAtCentroid',
		'interpolateAtOffset',
		'interpolateAtSample',
		'subpassLoad',

		// Noise functions
		'noise1',
		'noise2',
		'noise3',
		'noise4',

		// Shader invocation functions
		'allInvocations',
		'allInvocationsEqual',
		'anyInvocation',
		'barrier',
		'groupMemoryBarrier',
		'memoryBarrier',
		'memoryBarrierAtomicCounter',
		'memoryBarrierBuffer',
		'memoryBarrierImage',
		'memoryBarrierShared'
	],

	// `int64_t`, `f16vec3` and similar types are from extensions for explicit sizes
	scalarTypes: /void|bool|int|uint|float|double|(?:u?int(?:8|16|32|64)|b?float16|float(?:32|64))_t/,
	vectorTypes: /(?:[biud]|[iu](?:8|16|32|64)|b?f16|f(?:32|64))?vec[2-4]/,
	matrixTypes: /(?:d|f(?:16|32|64))?mat[2-4](?:x[2-4])?/,
	textureDimensions: /1D(?:Array)?|2D(?:Array|Rect|MS(?:Array)?)?|3D|Cube(?:Array)?|Buffer/,
	shadowDimensions: /(?:1D(?:Array)?|2D(?:Array|Rect)?|Cube(?:Array)?)Shadow/,
	opaqueTypes:
		/(?:[iu]|f16)?(?:sampler|texture|image)(?:@textureDimensions)|[iu]64image(?:@textureDimensions)|(?:f16)?sampler(?:@shadowDimensions)|sampler(?:Shadow|ExternalOES)?|(?:[iu]|f16)?subpassInput(?:MS)?|atomic_uint/,
	extensionTypes:
		/(?:accelerationStructure|hitObject)(?:EXT|NV)|rayQueryEXT|[iu]?attachmentEXT|coopmat/,
	types: /@scalarTypes|@vectorTypes|@matrixTypes|@opaqueTypes|@extensionTypes/,

	// Names that start with `gl_` or `GL_` are reserved for variables, constants and macros
	// of the language and its extensions
	predefined: /(?:gl|GL)_\w+|__(?:LINE|FILE|VERSION)__/,

	// Functions of GL_KHR_shader_subgroup and of extensions that end in the vendor name
	extensionFunctions: /subgroup[A-Z]\w*|[a-z]\w*(?:AMD|ARB|EXT|KHR|NV|OES)/,

	operators: /<<=|>>=|\+\+|--|&&|\|\||\^\^|##|<<|>>|[=!<>+\-*\/%&|^]=|[=!<>+\-*\/%&|^~?:]/,
	exponent: /[eE][+\-]?\d+/,
	floatSuffix: /(?:[fF]|lf|LF|hf|HF)?/,
	integerSuffix: /[uU]?[lLsS]?/,

	tokenizer: {
		root: [
			// Only whitespace and comments can come before a directive on its line
			[/^(?=\s*(?:#|\/\*))/, { token: '', next: '@lineStart' }],
			{ include: '@whitespace' },

			// Members are not checked for keywords and functions, as in `light.sample`
			[/(\.)(\s*)([a-zA-Z_]\w*)/, ['delimiter', '', 'identifier']],

			// `layout(std430) buffer;` sets the default for all buffer blocks
			[/(\))(\s*)(buffer)(?=\s*;)/, ['@brackets', '', 'keyword']],
			// As keywords, these are followed by the rest of the declaration
			[/(?:@newerKeywords)\b(?!\s+[a-zA-Z_]|\s*\{|\s*$|\s*\/[\/*])/, 'identifier'],

			// Function calls. They come first because `texture2D` is a function in
			// GLSL ES 1.00 and a type for Vulkan.
			[
				/[a-zA-Z_]\w*(?=\s*\()/,
				{
					cases: {
						'@builtinFunctions': 'variable.predefined',
						'@keywords': 'keyword',
						'@reservedKeywords': 'keyword',
						'~@extensionKeywords': 'keyword',
						'~@types': 'type',
						'~@predefined': 'variable.predefined',
						'~@extensionFunctions': 'variable.predefined',
						defined: 'keyword.directive',
						'@default': 'identifier'
					}
				}
			],

			[
				/[a-zA-Z_]\w*/,
				{
					cases: {
						'@keywords': 'keyword',
						'@reservedKeywords': 'keyword',
						'~@extensionKeywords': 'keyword',
						'~@types': 'type',
						'~@predefined': 'variable.predefined',
						defined: 'keyword.directive',
						'@default': 'identifier'
					}
				}
			],

			[/(?:\d+\.\d*|\.\d+)(?:@exponent)?@floatSuffix/, 'number.float'],
			[/\d+@exponent@floatSuffix/, 'number.float'],
			[/0[xX][0-9a-fA-F]+@integerSuffix/, 'number.hex'],
			[/0[0-7]+(?!\d)@integerSuffix/, 'number.octal'],
			[/\d+@integerSuffix/, 'number'],

			[/[{}()\[\]]/, '@brackets'],
			[/@operators/, 'operator'],
			[/[;,.]/, 'delimiter'],

			// Strings only exist in extensions, for example in `debugPrintfEXT("%f", x);`
			[/"(?:[^"\\]|\\.)*$/, 'string.invalid'],
			[/"/, 'string', '@string']
		],

		lineStart: [
			{ include: '@directives' },
			{ include: '@whitespace' },
			[/(?=.)/, { token: '', next: '@pop' }]
		],

		directives: [
			[
				/(\s*#\s*version)(\s+)(\d+)(\s+)(core|compatibility|es)\b/,
				['keyword.directive', '', 'number', '', { token: 'keyword', next: '@pop' }]
			],
			[
				/(\s*#\s*extension)(\s+)(\w+)(\s*)(:)(\s*)(require|enable|warn|disable)\b/,
				[
					'keyword.directive',
					'',
					'variable.predefined',
					'',
					'operator',
					'',
					{ token: 'keyword', next: '@pop' }
				]
			],
			[
				/(\s*#\s*include)(\s*)(<[^>]*>|"[^"]*")/,
				['keyword.directive', '', { token: 'string', next: '@pop' }]
			],
			[
				/(\s*#\s*error\b)(.*\\)$/,
				['keyword.directive', { token: 'string', switchTo: '@errorMessage' }]
			],
			[
				/(\s*#\s*error\b)((?:[^\/]|\/(?![\/*]))*)/,
				['keyword.directive', { token: 'string', next: '@pop' }]
			],
			[/\s*#\s*\w*/, { token: 'keyword.directive', next: '@pop' }]
		],

		errorMessage: [
			[/.*\\$/, 'string'],
			[/.*$/, 'string', '@pop']
		],

		whitespace: [
			[/\s+/, ''],
			[/\/\*/, 'comment', '@comment'],
			[/\/\/.*\\$/, 'comment', '@lineComment'],
			[/\/\/.*$/, 'comment']
		],

		comment: [
			[/[^*]+/, 'comment'],
			[/\*\//, 'comment', '@pop'],
			[/\*/, 'comment']
		],

		// A backslash at the end of the line continues the comment on the next line
		lineComment: [
			[/.*\\$/, 'comment'],
			[/.*$/, 'comment', '@pop']
		],

		string: [
			[/[^\\"]+/, 'string'],
			[/\\./, 'string.escape'],
			[/"/, 'string', '@pop']
		]
	}
};
