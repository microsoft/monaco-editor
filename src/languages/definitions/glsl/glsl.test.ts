/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { testTokenization } from '../test/testRunner';

testTokenization('glsl', [
	// Declarations
	[
		{
			line: 'layout(location = 0) in vec3 position;',
			tokens: [
				{ startIndex: 0, type: 'keyword.glsl' },
				{ startIndex: 6, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 7, type: 'identifier.glsl' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'operator.glsl' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'number.glsl' },
				{ startIndex: 19, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'keyword.glsl' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'type.glsl' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'identifier.glsl' },
				{ startIndex: 37, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: 'uniform highp sampler2DShadow shadowMap;',
			tokens: [
				{ startIndex: 0, type: 'keyword.glsl' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'keyword.glsl' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'type.glsl' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'identifier.glsl' },
				{ startIndex: 39, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: 'dmat3x4 a; u8vec2 b; float16_t c; imat2 d;',
			tokens: [
				{ startIndex: 0, type: 'type.glsl' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.glsl' },
				{ startIndex: 9, type: 'delimiter.glsl' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'type.glsl' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'identifier.glsl' },
				{ startIndex: 19, type: 'delimiter.glsl' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'type.glsl' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'identifier.glsl' },
				{ startIndex: 32, type: 'delimiter.glsl' },
				{ startIndex: 33, type: '' },
				{ startIndex: 34, type: 'identifier.glsl' },
				{ startIndex: 39, type: '' },
				{ startIndex: 40, type: 'identifier.glsl' },
				{ startIndex: 41, type: 'delimiter.glsl' }
			]
		}
	],

	// `sample` and some other keywords are names in GLSL ES 1.00
	[
		{
			line: 'sample in vec4 a;',
			tokens: [
				{ startIndex: 0, type: 'keyword.glsl' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'keyword.glsl' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'type.glsl' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'identifier.glsl' },
				{ startIndex: 16, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: 'vec4 sample = texture2D(map, uv);',
			tokens: [
				{ startIndex: 0, type: 'type.glsl' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'identifier.glsl' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'operator.glsl' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'variable.predefined.glsl' },
				{ startIndex: 23, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 24, type: 'identifier.glsl' },
				{ startIndex: 27, type: 'delimiter.glsl' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'identifier.glsl' },
				{ startIndex: 31, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 32, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: 'uniform sampler2D buffer;',
			tokens: [
				{ startIndex: 0, type: 'keyword.glsl' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'type.glsl' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'identifier.glsl' },
				{ startIndex: 24, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: 'layout(std430) buffer;',
			tokens: [
				{ startIndex: 0, type: 'keyword.glsl' },
				{ startIndex: 6, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 7, type: 'identifier.glsl' },
				{ startIndex: 13, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.glsl' },
				{ startIndex: 21, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: 'layout(shared) buffer { int a; };',
			tokens: [
				{ startIndex: 0, type: 'keyword.glsl' },
				{ startIndex: 6, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 7, type: 'keyword.glsl' },
				{ startIndex: 13, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.glsl' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'delimiter.curly.glsl' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'type.glsl' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'identifier.glsl' },
				{ startIndex: 29, type: 'delimiter.glsl' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'delimiter.curly.glsl' },
				{ startIndex: 32, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: 'light.sample * smooth;',
			tokens: [
				{ startIndex: 0, type: 'identifier.glsl' },
				{ startIndex: 5, type: 'delimiter.glsl' },
				{ startIndex: 6, type: 'identifier.glsl' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'operator.glsl' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'identifier.glsl' },
				{ startIndex: 21, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: 'vec3 sample(vec2 uv);',
			tokens: [
				{ startIndex: 0, type: 'type.glsl' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'identifier.glsl' },
				{ startIndex: 11, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 12, type: 'type.glsl' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'identifier.glsl' },
				{ startIndex: 19, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 20, type: 'delimiter.glsl' }
			]
		}
	],

	// `texture2D` is a function in GLSL ES 1.00 and a type for Vulkan
	[
		{
			line: 'uniform texture2D map;',
			tokens: [
				{ startIndex: 0, type: 'keyword.glsl' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'type.glsl' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'identifier.glsl' },
				{ startIndex: 21, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: 'texture2D (map, uv)',
			tokens: [
				{ startIndex: 0, type: 'variable.predefined.glsl' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 11, type: 'identifier.glsl' },
				{ startIndex: 14, type: 'delimiter.glsl' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'identifier.glsl' },
				{ startIndex: 18, type: 'delimiter.parenthesis.glsl' }
			]
		}
	],

	// Built-in functions are only recognized in calls
	[
		{
			line: 'float distance = distance(a, b);',
			tokens: [
				{ startIndex: 0, type: 'type.glsl' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.glsl' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'operator.glsl' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'variable.predefined.glsl' },
				{ startIndex: 25, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 26, type: 'identifier.glsl' },
				{ startIndex: 27, type: 'delimiter.glsl' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'identifier.glsl' },
				{ startIndex: 30, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 31, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: 'a.reflect.length()',
			tokens: [
				{ startIndex: 0, type: 'identifier.glsl' },
				{ startIndex: 1, type: 'delimiter.glsl' },
				{ startIndex: 2, type: 'identifier.glsl' },
				{ startIndex: 9, type: 'delimiter.glsl' },
				{ startIndex: 10, type: 'identifier.glsl' },
				{ startIndex: 16, type: 'delimiter.parenthesis.glsl' }
			]
		}
	],

	[
		{
			line: 'subgroupAdd(gl_LaunchIDEXT.x); traceRayEXT(a);',
			tokens: [
				{ startIndex: 0, type: 'variable.predefined.glsl' },
				{ startIndex: 11, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 12, type: 'variable.predefined.glsl' },
				{ startIndex: 26, type: 'delimiter.glsl' },
				{ startIndex: 27, type: 'identifier.glsl' },
				{ startIndex: 28, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 29, type: 'delimiter.glsl' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'variable.predefined.glsl' },
				{ startIndex: 42, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 43, type: 'identifier.glsl' },
				{ startIndex: 44, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 45, type: 'delimiter.glsl' }
			]
		}
	],

	// Numbers
	[
		{
			line: '1 2u 0x1Fu 017 089 3UL',
			tokens: [
				{ startIndex: 0, type: 'number.glsl' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'number.glsl' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'number.hex.glsl' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'number.octal.glsl' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'number.glsl' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'number.glsl' }
			]
		}
	],

	[
		{
			line: '1.0 .5 1. 1e5 1.5E-3f 2.0lf 1.0hf',
			tokens: [
				{ startIndex: 0, type: 'number.float.glsl' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.float.glsl' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'number.float.glsl' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'number.float.glsl' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'number.float.glsl' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'number.float.glsl' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'number.float.glsl' }
			]
		}
	],

	[
		{
			line: '1..xxx',
			tokens: [
				{ startIndex: 0, type: 'number.float.glsl' },
				{ startIndex: 2, type: 'delimiter.glsl' },
				{ startIndex: 3, type: 'identifier.glsl' }
			]
		}
	],

	// Operators
	[
		{
			line: 'a*-b ^^ !c',
			tokens: [
				{ startIndex: 0, type: 'identifier.glsl' },
				{ startIndex: 1, type: 'operator.glsl' },
				{ startIndex: 3, type: 'identifier.glsl' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'operator.glsl' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'operator.glsl' },
				{ startIndex: 9, type: 'identifier.glsl' }
			]
		}
	],

	[
		{
			line: 'a <<= b / c',
			tokens: [
				{ startIndex: 0, type: 'identifier.glsl' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.glsl' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.glsl' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'operator.glsl' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'identifier.glsl' }
			]
		}
	],

	[
		{
			line: 'a*/*b*/c',
			tokens: [
				{ startIndex: 0, type: 'identifier.glsl' },
				{ startIndex: 1, type: 'operator.glsl' },
				{ startIndex: 2, type: 'comment.glsl' },
				{ startIndex: 7, type: 'identifier.glsl' }
			]
		}
	],

	// Preprocessor directives
	[
		{
			line: '#version 300 es',
			tokens: [
				{ startIndex: 0, type: 'keyword.directive.glsl' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'number.glsl' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'keyword.glsl' }
			]
		}
	],

	[
		{
			line: '  # version 330',
			tokens: [
				{ startIndex: 0, type: 'keyword.directive.glsl' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'number.glsl' }
			]
		}
	],

	[
		{
			line: '#extension GL_EXT_ray_tracing : require',
			tokens: [
				{ startIndex: 0, type: 'keyword.directive.glsl' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'variable.predefined.glsl' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'operator.glsl' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'keyword.glsl' }
			]
		}
	],

	[
		{
			line: '#include "a//b.glsl" // c',
			tokens: [
				{ startIndex: 0, type: 'keyword.directive.glsl' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'string.glsl' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'comment.glsl' }
			]
		}
	],

	[
		{
			line: '#if defined(GL_ES) && __VERSION__ >= 300',
			tokens: [
				{ startIndex: 0, type: 'keyword.directive.glsl' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'keyword.directive.glsl' },
				{ startIndex: 11, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 12, type: 'variable.predefined.glsl' },
				{ startIndex: 17, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'operator.glsl' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'variable.predefined.glsl' },
				{ startIndex: 33, type: '' },
				{ startIndex: 34, type: 'operator.glsl' },
				{ startIndex: 36, type: '' },
				{ startIndex: 37, type: 'number.glsl' }
			]
		}
	],

	[
		{
			line: '#define F(a) a##b',
			tokens: [
				{ startIndex: 0, type: 'keyword.directive.glsl' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.glsl' },
				{ startIndex: 9, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 10, type: 'identifier.glsl' },
				{ startIndex: 11, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.glsl' },
				{ startIndex: 14, type: 'operator.glsl' },
				{ startIndex: 16, type: 'identifier.glsl' }
			]
		}
	],

	[
		{
			line: '#',
			tokens: [{ startIndex: 0, type: 'keyword.directive.glsl' }]
		}
	],

	// The message of `#error` is not code
	[
		{
			line: '#error for WebGL // 1',
			tokens: [
				{ startIndex: 0, type: 'keyword.directive.glsl' },
				{ startIndex: 6, type: 'string.glsl' },
				{ startIndex: 17, type: 'comment.glsl' }
			]
		}
	],

	[
		{
			line: '#error needs \\',
			tokens: [
				{ startIndex: 0, type: 'keyword.directive.glsl' },
				{ startIndex: 6, type: 'string.glsl' }
			]
		},
		{
			line: 'float textures',
			tokens: [{ startIndex: 0, type: 'string.glsl' }]
		},
		{
			line: 'int a;',
			tokens: [
				{ startIndex: 0, type: 'type.glsl' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.glsl' },
				{ startIndex: 5, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: '#error',
			tokens: [{ startIndex: 0, type: 'keyword.directive.glsl' }]
		},
		{
			line: 'int a;',
			tokens: [
				{ startIndex: 0, type: 'type.glsl' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.glsl' },
				{ startIndex: 5, type: 'delimiter.glsl' }
			]
		}
	],

	// Whitespace and comments can come before a directive
	[
		{
			line: '/* A */ #version 450 core',
			tokens: [
				{ startIndex: 0, type: 'comment.glsl' },
				{ startIndex: 7, type: 'keyword.directive.glsl' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'number.glsl' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'keyword.glsl' }
			]
		}
	],

	[
		{
			line: '  /* a',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'comment.glsl' }
			]
		},
		{
			line: 'b *//**/#error c \\',
			tokens: [
				{ startIndex: 0, type: 'comment.glsl' },
				{ startIndex: 8, type: 'keyword.directive.glsl' },
				{ startIndex: 14, type: 'string.glsl' }
			]
		},
		{
			line: 'd',
			tokens: [{ startIndex: 0, type: 'string.glsl' }]
		},
		{
			line: '/* e */',
			tokens: [{ startIndex: 0, type: 'comment.glsl' }]
		},
		{
			line: 'x',
			tokens: [{ startIndex: 0, type: 'identifier.glsl' }]
		},
		{
			line: '#endif',
			tokens: [{ startIndex: 0, type: 'keyword.directive.glsl' }]
		}
	],

	// Code cannot, even if a comment follows it
	[
		{
			line: '/**/ x; /*',
			tokens: [
				{ startIndex: 0, type: 'comment.glsl' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'identifier.glsl' },
				{ startIndex: 6, type: 'delimiter.glsl' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'comment.glsl' }
			]
		},
		{
			line: '*/ #define N 1',
			tokens: [
				{ startIndex: 0, type: 'comment.glsl' },
				{ startIndex: 2, type: '' },
				{ startIndex: 4, type: 'identifier.glsl' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'identifier.glsl' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'number.glsl' }
			]
		}
	],

	// Comments
	[
		{
			line: '/* a',
			tokens: [{ startIndex: 0, type: 'comment.glsl' }]
		},
		{
			line: 'int * b',
			tokens: [{ startIndex: 0, type: 'comment.glsl' }]
		},
		{
			line: '**/ int a;',
			tokens: [
				{ startIndex: 0, type: 'comment.glsl' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'type.glsl' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.glsl' },
				{ startIndex: 9, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: '/* /* */ int a;',
			tokens: [
				{ startIndex: 0, type: 'comment.glsl' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'type.glsl' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.glsl' },
				{ startIndex: 14, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: '// a \\',
			tokens: [{ startIndex: 0, type: 'comment.glsl' }]
		},
		{
			line: 'int b; \\',
			tokens: [{ startIndex: 0, type: 'comment.glsl' }]
		},
		{
			line: 'int c;',
			tokens: [{ startIndex: 0, type: 'comment.glsl' }]
		},
		{
			line: 'int d;',
			tokens: [
				{ startIndex: 0, type: 'type.glsl' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.glsl' },
				{ startIndex: 5, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: '// a \\',
			tokens: [{ startIndex: 0, type: 'comment.glsl' }]
		},
		{
			line: '',
			tokens: []
		},
		{
			line: 'int b;',
			tokens: [
				{ startIndex: 0, type: 'type.glsl' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.glsl' },
				{ startIndex: 5, type: 'delimiter.glsl' }
			]
		}
	],

	// Strings
	[
		{
			line: 'debugPrintfEXT("%f \\"a\\"", b);',
			tokens: [
				{ startIndex: 0, type: 'variable.predefined.glsl' },
				{ startIndex: 14, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 15, type: 'string.glsl' },
				{ startIndex: 19, type: 'string.escape.glsl' },
				{ startIndex: 21, type: 'string.glsl' },
				{ startIndex: 22, type: 'string.escape.glsl' },
				{ startIndex: 24, type: 'string.glsl' },
				{ startIndex: 25, type: 'delimiter.glsl' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'identifier.glsl' },
				{ startIndex: 28, type: 'delimiter.parenthesis.glsl' },
				{ startIndex: 29, type: 'delimiter.glsl' }
			]
		}
	],

	[
		{
			line: '"a',
			tokens: [{ startIndex: 0, type: 'string.invalid.glsl' }]
		},
		{
			line: 'int b;',
			tokens: [
				{ startIndex: 0, type: 'type.glsl' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.glsl' },
				{ startIndex: 5, type: 'delimiter.glsl' }
			]
		}
	]
]);

// WebGL pages keep their shaders in script elements
testTokenization(
	['html', 'glsl'],
	[
		[
			{
				line: '<script type="x-shader/x-fragment">',
				tokens: [
					{ startIndex: 0, type: 'delimiter.html' },
					{ startIndex: 1, type: 'tag.html' },
					{ startIndex: 7, type: '' },
					{ startIndex: 8, type: 'attribute.name.html' },
					{ startIndex: 12, type: 'delimiter.html' },
					{ startIndex: 13, type: 'attribute.value.html' },
					{ startIndex: 34, type: 'delimiter.html' }
				]
			},
			{
				line: 'uniform vec3 a;',
				tokens: [
					{ startIndex: 0, type: 'keyword.glsl' },
					{ startIndex: 7, type: '' },
					{ startIndex: 8, type: 'type.glsl' },
					{ startIndex: 12, type: '' },
					{ startIndex: 13, type: 'identifier.glsl' },
					{ startIndex: 14, type: 'delimiter.glsl' }
				]
			},
			{
				line: '</script>',
				tokens: [
					{ startIndex: 0, type: 'delimiter.html' },
					{ startIndex: 2, type: 'tag.html' },
					{ startIndex: 8, type: 'delimiter.html' }
				]
			}
		]
	]
);
