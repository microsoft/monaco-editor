/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { testTokenization } from '../test/testRunner';

testTokenization('typescript', [
	// Keywords
	[
		{
			line: 'var x = function() { };',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'keyword.ts' },
				{ startIndex: 16, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.bracket.ts' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'delimiter.bracket.ts' },
				{ startIndex: 22, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: '    var    ',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'keyword.ts' },
				{ startIndex: 7, type: '' }
			]
		}
	],

	// identifiers
	[
		{
			line: 'foo;',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'foo() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.bracket.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'keyword.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'number.ts' },
				{ startIndex: 16, type: 'delimiter.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: '#foo;',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 4, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: '#foo() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 4, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.bracket.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'keyword.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'number.ts' },
				{ startIndex: 17, type: 'delimiter.ts' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.bracket.ts' }
			]
		}
	],

	// Comments - single line
	[
		{
			line: '//',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		}
	],

	[
		{
			line: '    // a comment',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'comment.ts' }
			]
		}
	],

	[
		{
			line: '// a comment',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		}
	],

	[
		{
			line: '// a comment /*',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		}
	],

	[
		{
			line: '// a comment /**',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		}
	],

	[
		{
			line: '//sticky comment',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		}
	],

	[
		{
			line: 'var x = 1; // my comment // is a nice one',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'number.ts' },
				{ startIndex: 9, type: 'delimiter.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'comment.ts' }
			]
		}
	],

	// Comments - range comment, single line
	[
		{
			line: '/* a simple comment */',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		}
	],

	[
		{
			line: 'var x = /* a simple comment */ 1;',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'comment.ts' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'number.ts' },
				{ startIndex: 32, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'x = /**/;',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'comment.ts' },
				{ startIndex: 8, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'x = /*/;',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'comment.ts' }
			]
		}
	],

	// Comments - range comment, multi lines
	[
		{
			line: '/* a multiline comment',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		},
		{
			line: 'can actually span',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		},
		{
			line: 'multiple lines */',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		}
	],

	[
		{
			line: 'var x = /* start a comment',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'comment.ts' }
			]
		},
		{
			line: ' a ',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		},
		{
			line: 'and end it */ var a = 2;',
			tokens: [
				{ startIndex: 0, type: 'comment.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'keyword.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'identifier.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'delimiter.ts' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'number.ts' },
				{ startIndex: 23, type: 'delimiter.ts' }
			]
		}
	],

	// Strings
	[
		{
			line: "var a = 'a';",
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'string.ts' },
				{ startIndex: 11, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: '"use strict";',
			tokens: [
				{ startIndex: 0, type: 'string.ts' },
				{ startIndex: 12, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'b = a + " \'cool\'  "',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'string.ts' }
			]
		}
	],

	[
		{
			line: '"escaping \\"quotes\\" is cool"',
			tokens: [
				{ startIndex: 0, type: 'string.ts' },
				{ startIndex: 10, type: 'string.escape.ts' },
				{ startIndex: 12, type: 'string.ts' },
				{ startIndex: 18, type: 'string.escape.ts' },
				{ startIndex: 20, type: 'string.ts' }
			]
		}
	],

	[
		{
			line: "'''",
			tokens: [
				{ startIndex: 0, type: 'string.ts' },
				{ startIndex: 2, type: 'string.invalid.ts' }
			]
		}
	],

	[
		{
			line: "'\\''",
			tokens: [
				{ startIndex: 0, type: 'string.ts' },
				{ startIndex: 1, type: 'string.escape.ts' },
				{ startIndex: 3, type: 'string.ts' }
			]
		}
	],

	[
		{
			line: "'be careful \\not to escape'",
			tokens: [
				{ startIndex: 0, type: 'string.ts' },
				{ startIndex: 12, type: 'string.escape.ts' },
				{ startIndex: 14, type: 'string.ts' }
			]
		}
	],

	// Numbers
	[
		{
			line: '0',
			tokens: [{ startIndex: 0, type: 'number.ts' }]
		}
	],

	[
		{
			line: ' 0',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'number.ts' }
			]
		}
	],

	[
		{
			line: ' 0 ',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'number.ts' },
				{ startIndex: 2, type: '' }
			]
		}
	],

	[
		{
			line: '0 ',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 1, type: '' }
			]
		}
	],

	[
		{
			line: '0+0',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 1, type: 'delimiter.ts' },
				{ startIndex: 2, type: 'number.ts' }
			]
		}
	],

	[
		{
			line: '100+10',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 3, type: 'delimiter.ts' },
				{ startIndex: 4, type: 'number.ts' }
			]
		}
	],

	[
		{
			line: '0 + 0',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.ts' }
			]
		}
	],

	[
		{
			line: '0123',
			tokens: [{ startIndex: 0, type: 'number.octal.ts' }]
		}
	],

	[
		{
			line: '01239',
			tokens: [
				{ startIndex: 0, type: 'number.octal.ts' },
				{ startIndex: 4, type: 'number.ts' }
			]
		}
	],

	[
		{
			line: '0o123',
			tokens: [{ startIndex: 0, type: 'number.octal.ts' }]
		}
	],

	[
		{
			line: '0O123',
			tokens: [{ startIndex: 0, type: 'number.octal.ts' }]
		}
	],

	[
		{
			line: '0x',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 1, type: 'identifier.ts' }
			]
		}
	],

	[
		{
			line: '0x123',
			tokens: [{ startIndex: 0, type: 'number.hex.ts' }]
		}
	],

	[
		{
			line: '0X123',
			tokens: [{ startIndex: 0, type: 'number.hex.ts' }]
		}
	],

	[
		{
			line: '0b101',
			tokens: [{ startIndex: 0, type: 'number.binary.ts' }]
		}
	],

	[
		{
			line: '0B101',
			tokens: [{ startIndex: 0, type: 'number.binary.ts' }]
		}
	],

	// Bigint
	[
		{
			line: '0n',
			tokens: [{ startIndex: 0, type: 'number.ts' }]
		}
	],

	[
		{
			line: ' 0n',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'number.ts' }
			]
		}
	],

	[
		{
			line: ' 0n ',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'number.ts' },
				{ startIndex: 3, type: '' }
			]
		}
	],

	[
		{
			line: '0n ',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 2, type: '' }
			]
		}
	],

	[
		{
			line: '0n+0n',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: 'number.ts' }
			]
		}
	],

	[
		{
			line: '100n+10n',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 4, type: 'delimiter.ts' },
				{ startIndex: 5, type: 'number.ts' }
			]
		}
	],

	[
		{
			line: '0n + 0n',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 2, type: '' },
				{ startIndex: 3, type: 'delimiter.ts' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'number.ts' }
			]
		}
	],

	[
		{
			line: '0b101n',
			tokens: [{ startIndex: 0, type: 'number.binary.ts' }]
		}
	],

	[
		{
			line: '0123n',
			tokens: [{ startIndex: 0, type: 'number.octal.ts' }]
		}
	],

	[
		{
			line: '0o123n',
			tokens: [{ startIndex: 0, type: 'number.octal.ts' }]
		}
	],

	[
		{
			line: '0x123n',
			tokens: [{ startIndex: 0, type: 'number.hex.ts' }]
		}
	],

	// Regular Expressions
	[
		{
			line: '//',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		}
	],

	[
		{
			line: '/**/',
			tokens: [{ startIndex: 0, type: 'comment.ts' }]
		}
	],

	[
		{
			line: '/***/',
			tokens: [{ startIndex: 0, type: 'comment.doc.ts' }]
		}
	],

	[
		{
			line: '5 / 3;',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.ts' },
				{ startIndex: 5, type: 'delimiter.ts' }
			]
		}
	],

	// Advanced regular expressions
	[
		{
			line: '1 / 2; /* comment',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.ts' },
				{ startIndex: 5, type: 'delimiter.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'comment.ts' }
			]
		}
	],

	[
		{
			line: '1 / 2 / x / b;',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'identifier.ts' },
				{ startIndex: 13, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: "x = /foo/.test('')",
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'regexp.ts' },
				{ startIndex: 9, type: 'delimiter.ts' },
				{ startIndex: 10, type: 'identifier.ts' },
				{ startIndex: 14, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 15, type: 'string.ts' },
				{ startIndex: 17, type: 'delimiter.parenthesis.ts' }
			]
		}
	],

	[
		{
			line: "var x = !/`/.test('a');",
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: 'regexp.ts' },
				{ startIndex: 12, type: 'delimiter.ts' },
				{ startIndex: 13, type: 'identifier.ts' },
				{ startIndex: 17, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 18, type: 'string.ts' },
				{ startIndex: 21, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 22, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: '/foo/',
			tokens: [{ startIndex: 0, type: 'regexp.ts' }]
		}
	],

	[
		{
			line: '/foo/g',
			tokens: [
				{ startIndex: 0, type: 'regexp.ts' },
				{ startIndex: 5, type: 'keyword.other.ts' }
			]
		}
	],

	[
		{
			line: '/foo/dgimsuy',
			tokens: [
				{ startIndex: 0, type: 'regexp.ts' },
				{ startIndex: 5, type: 'keyword.other.ts' }
			]
		}
	],

	[
		{
			line: '/foo/q', // invalid flag
			tokens: [
				{ startIndex: 0, type: 'delimiter.ts' },
				{ startIndex: 1, type: 'identifier.ts' },
				{ startIndex: 4, type: 'delimiter.ts' },
				{ startIndex: 5, type: 'identifier.ts' }
			]
		}
	],

	[
		{
			line: 'x = 1 + f(2 / 3, /foo/)',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.ts' },
				{ startIndex: 9, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 10, type: 'number.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'number.ts' },
				{ startIndex: 15, type: 'delimiter.ts' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'regexp.ts' },
				{ startIndex: 22, type: 'delimiter.parenthesis.ts' }
			]
		}
	],

	[
		{
			line: 'a /ads/ b;',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: 'identifier.ts' },
				{ startIndex: 6, type: 'delimiter.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.ts' },
				{ startIndex: 9, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: '1/(2/3)/2/3;',
			tokens: [
				{ startIndex: 0, type: 'number.ts' },
				{ startIndex: 1, type: 'delimiter.ts' },
				{ startIndex: 2, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 3, type: 'number.ts' },
				{ startIndex: 4, type: 'delimiter.ts' },
				{ startIndex: 5, type: 'number.ts' },
				{ startIndex: 6, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 7, type: 'delimiter.ts' },
				{ startIndex: 8, type: 'number.ts' },
				{ startIndex: 9, type: 'delimiter.ts' },
				{ startIndex: 10, type: 'number.ts' },
				{ startIndex: 11, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: '{ key: 123 }',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'number.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: '[1,2,3]',
			tokens: [
				{ startIndex: 0, type: 'delimiter.square.ts' },
				{ startIndex: 1, type: 'number.ts' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: 'number.ts' },
				{ startIndex: 4, type: 'delimiter.ts' },
				{ startIndex: 5, type: 'number.ts' },
				{ startIndex: 6, type: 'delimiter.square.ts' }
			]
		}
	],

	[
		{
			line: 'foo(123);',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 4, type: 'number.ts' },
				{ startIndex: 7, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 8, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: '{a:{b:[]}}',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.ts' },
				{ startIndex: 1, type: 'identifier.ts' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: 'delimiter.bracket.ts' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.ts' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'x = "[{()}]"',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'string.ts' }
			]
		}
	],

	[
		{
			line: 'test ? 1 : 2',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'delimiter.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'number.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'number.ts' }
			]
		}
	],

	[
		{
			line: 'couldBeNullish ?? 1',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'number.ts' }
			]
		}
	],

	[
		{
			line: "`${5 + 'x' + (<any>)3}a${4}`",
			tokens: [
				{ startIndex: 0, type: 'string.ts' },
				{ startIndex: 1, type: 'delimiter.bracket.ts' },
				{ startIndex: 3, type: 'number.ts' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'delimiter.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'string.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 14, type: 'delimiter.angle.ts' },
				{ startIndex: 15, type: 'keyword.ts' },
				{ startIndex: 18, type: 'delimiter.angle.ts' },
				{ startIndex: 19, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 20, type: 'number.ts' },
				{ startIndex: 21, type: 'delimiter.bracket.ts' },
				{ startIndex: 22, type: 'string.ts' },
				{ startIndex: 23, type: 'delimiter.bracket.ts' },
				{ startIndex: 25, type: 'number.ts' },
				{ startIndex: 26, type: 'delimiter.bracket.ts' },
				{ startIndex: 27, type: 'string.ts' }
			]
		}
	],

	[
		{
			line: 'let x = 2 / 2; //asd',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'number.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'number.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'comment.ts' }
			]
		}
	],
	// `get` and `set` are contextual keywords, they are only keywords when
	// they introduce an accessor definition.
	[
		{
			line: "import get from 'lodash/get';",
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'keyword.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'string.ts' },
				{ startIndex: 28, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'const id = get(param1, param2);',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'identifier.ts' },
				{ startIndex: 14, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 15, type: 'identifier.ts' },
				{ startIndex: 21, type: 'delimiter.ts' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'identifier.ts' },
				{ startIndex: 29, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 30, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'get value() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 9, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.bracket.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'keyword.ts' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'number.ts' },
				{ startIndex: 22, type: 'delimiter.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'set value(v) { this._v = v; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 9, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 10, type: 'identifier.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'delimiter.bracket.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.ts' },
				{ startIndex: 19, type: 'delimiter.ts' },
				{ startIndex: 20, type: 'identifier.ts' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'delimiter.ts' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'identifier.ts' },
				{ startIndex: 26, type: 'delimiter.ts' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'type T = { get foo(): string };',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'type.identifier.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.bracket.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'keyword.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'identifier.ts' },
				{ startIndex: 18, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 20, type: 'delimiter.ts' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'keyword.ts' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'delimiter.bracket.ts' },
				{ startIndex: 30, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'get #value() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'delimiter.bracket.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.ts' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'number.ts' },
				{ startIndex: 23, type: 'delimiter.ts' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'set #value(v) {}',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 11, type: 'identifier.ts' },
				{ startIndex: 12, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'get [Symbol.toStringTag]() { return "Box"; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.ts' },
				{ startIndex: 5, type: 'type.identifier.ts' },
				{ startIndex: 11, type: 'delimiter.ts' },
				{ startIndex: 12, type: 'identifier.ts' },
				{ startIndex: 23, type: 'delimiter.square.ts' },
				{ startIndex: 24, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'delimiter.bracket.ts' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'keyword.ts' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'string.ts' },
				{ startIndex: 41, type: 'delimiter.ts' },
				{ startIndex: 42, type: '' },
				{ startIndex: 43, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'set [key](v) {}',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.ts' },
				{ startIndex: 5, type: 'identifier.ts' },
				{ startIndex: 8, type: 'delimiter.square.ts' },
				{ startIndex: 9, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 10, type: 'identifier.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'obj.get();',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: 'delimiter.ts' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 7, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 9, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'const o = { get() {}, set(v) {} };',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'identifier.ts' },
				{ startIndex: 15, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.ts' },
				{ startIndex: 20, type: 'delimiter.ts' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'identifier.ts' },
				{ startIndex: 25, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 26, type: 'identifier.ts' },
				{ startIndex: 27, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'delimiter.bracket.ts' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'delimiter.bracket.ts' },
				{ startIndex: 33, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'get[0]();',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: 'delimiter.square.ts' },
				{ startIndex: 4, type: 'number.ts' },
				{ startIndex: 5, type: 'delimiter.square.ts' },
				{ startIndex: 6, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 8, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'const o = { get "x-y"() { return 1; }, set 0(v) {}, get café() { return 1; } };',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'string.ts' },
				{ startIndex: 21, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'delimiter.bracket.ts' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'keyword.ts' },
				{ startIndex: 32, type: '' },
				{ startIndex: 33, type: 'number.ts' },
				{ startIndex: 34, type: 'delimiter.ts' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'delimiter.bracket.ts' },
				{ startIndex: 37, type: 'delimiter.ts' },
				{ startIndex: 38, type: '' },
				{ startIndex: 39, type: 'keyword.ts' },
				{ startIndex: 42, type: '' },
				{ startIndex: 43, type: 'number.ts' },
				{ startIndex: 44, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 45, type: 'identifier.ts' },
				{ startIndex: 46, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 47, type: '' },
				{ startIndex: 48, type: 'delimiter.bracket.ts' },
				{ startIndex: 50, type: 'delimiter.ts' },
				{ startIndex: 51, type: '' },
				{ startIndex: 52, type: 'keyword.ts' },
				{ startIndex: 55, type: '' },
				{ startIndex: 56, type: 'identifier.ts' },
				{ startIndex: 60, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 62, type: '' },
				{ startIndex: 63, type: 'delimiter.bracket.ts' },
				{ startIndex: 64, type: '' },
				{ startIndex: 65, type: 'keyword.ts' },
				{ startIndex: 71, type: '' },
				{ startIndex: 72, type: 'number.ts' },
				{ startIndex: 73, type: 'delimiter.ts' },
				{ startIndex: 74, type: '' },
				{ startIndex: 75, type: 'delimiter.bracket.ts' },
				{ startIndex: 76, type: '' },
				{ startIndex: 77, type: 'delimiter.bracket.ts' },
				{ startIndex: 78, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'const o = { get "value"() { return 1; }, set "value"(v) {} };',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'string.ts' },
				{ startIndex: 23, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'delimiter.bracket.ts' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'keyword.ts' },
				{ startIndex: 34, type: '' },
				{ startIndex: 35, type: 'number.ts' },
				{ startIndex: 36, type: 'delimiter.ts' },
				{ startIndex: 37, type: '' },
				{ startIndex: 38, type: 'delimiter.bracket.ts' },
				{ startIndex: 39, type: 'delimiter.ts' },
				{ startIndex: 40, type: '' },
				{ startIndex: 41, type: 'keyword.ts' },
				{ startIndex: 44, type: '' },
				{ startIndex: 45, type: 'string.ts' },
				{ startIndex: 52, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 53, type: 'identifier.ts' },
				{ startIndex: 54, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 55, type: '' },
				{ startIndex: 56, type: 'delimiter.bracket.ts' },
				{ startIndex: 58, type: '' },
				{ startIndex: 59, type: 'delimiter.bracket.ts' },
				{ startIndex: 60, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'const o = { get 0() { return 1; }, set 0(v) {} };',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'number.ts' },
				{ startIndex: 17, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'delimiter.bracket.ts' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'keyword.ts' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'number.ts' },
				{ startIndex: 30, type: 'delimiter.ts' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'delimiter.bracket.ts' },
				{ startIndex: 33, type: 'delimiter.ts' },
				{ startIndex: 34, type: '' },
				{ startIndex: 35, type: 'keyword.ts' },
				{ startIndex: 38, type: '' },
				{ startIndex: 39, type: 'number.ts' },
				{ startIndex: 40, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 41, type: 'identifier.ts' },
				{ startIndex: 42, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 43, type: '' },
				{ startIndex: 44, type: 'delimiter.bracket.ts' },
				{ startIndex: 46, type: '' },
				{ startIndex: 47, type: 'delimiter.bracket.ts' },
				{ startIndex: 48, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'get [0]();',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.ts' },
				{ startIndex: 5, type: 'number.ts' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 9, type: 'delimiter.ts' }
			]
		}
	],

	[
		{
			line: 'class A { get[0]() { return 1; } }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.ts' },
				{ startIndex: 13, type: 'delimiter.square.ts' },
				{ startIndex: 14, type: 'number.ts' },
				{ startIndex: 15, type: 'delimiter.square.ts' },
				{ startIndex: 16, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.bracket.ts' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'keyword.ts' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'number.ts' },
				{ startIndex: 29, type: 'delimiter.ts' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'delimiter.bracket.ts' },
				{ startIndex: 32, type: '' },
				{ startIndex: 33, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'class B { get [0]() { return 1; } }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.square.ts' },
				{ startIndex: 15, type: 'number.ts' },
				{ startIndex: 16, type: 'delimiter.square.ts' },
				{ startIndex: 17, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'delimiter.bracket.ts' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'keyword.ts' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'number.ts' },
				{ startIndex: 30, type: 'delimiter.ts' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'delimiter.bracket.ts' },
				{ startIndex: 33, type: '' },
				{ startIndex: 34, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'class C { get#value() { return 1; } }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.ts' },
				{ startIndex: 13, type: 'identifier.ts' },
				{ startIndex: 19, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'delimiter.bracket.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'keyword.ts' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'number.ts' },
				{ startIndex: 32, type: 'delimiter.ts' },
				{ startIndex: 33, type: '' },
				{ startIndex: 34, type: 'delimiter.bracket.ts' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'get /* note */ value() {}',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'comment.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'identifier.ts' },
				{ startIndex: 20, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'get value /* note */ () {}',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'comment.ts' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'delimiter.bracket.ts' }
			]
		}
	],

	// A bare `get` at the end of a line is not enough to distinguish an
	// accessor header from an ordinary identifier.
	[
		{
			line: 'get',
			tokens: [{ startIndex: 0, type: 'identifier.ts' }]
		},
		{
			line: 'value() {}',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'get value',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' }
			]
		},
		{
			line: '() {}',
			tokens: [
				{ startIndex: 0, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 2, type: '' },
				{ startIndex: 3, type: 'delimiter.bracket.ts' }
			]
		}
	],

	// A trailing comment does not supply the missing property name.
	[
		{
			line: 'get /* note */',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'comment.ts' }
			]
		},
		{
			line: 'value() {}',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'get value /* note */',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'comment.ts' }
			]
		},
		{
			line: '() {}',
			tokens: [
				{ startIndex: 0, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 2, type: '' },
				{ startIndex: 3, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'get[key]() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: 'delimiter.square.ts' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 7, type: 'delimiter.square.ts' },
				{ startIndex: 8, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.bracket.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'keyword.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'number.ts' },
				{ startIndex: 21, type: 'delimiter.ts' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'get [keys[0]]() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.ts' },
				{ startIndex: 5, type: 'identifier.ts' },
				{ startIndex: 9, type: 'delimiter.square.ts' },
				{ startIndex: 10, type: 'number.ts' },
				{ startIndex: 11, type: 'delimiter.square.ts' },
				{ startIndex: 13, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'delimiter.bracket.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'keyword.ts' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'number.ts' },
				{ startIndex: 26, type: 'delimiter.ts' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'delimiter.bracket.ts' }
			]
		}
	],

	[
		{
			line: 'get [keys[0]]();',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.ts' },
				{ startIndex: 5, type: 'identifier.ts' },
				{ startIndex: 9, type: 'delimiter.square.ts' },
				{ startIndex: 10, type: 'number.ts' },
				{ startIndex: 11, type: 'delimiter.square.ts' },
				{ startIndex: 13, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 15, type: 'delimiter.ts' }
			]
		}
	],

	// Computed accessor with a string return type in member context.
	[
		{
			line: 'class C { get [key](): string { return ""; } }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.square.ts' },
				{ startIndex: 15, type: 'identifier.ts' },
				{ startIndex: 18, type: 'delimiter.square.ts' },
				{ startIndex: 19, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 21, type: 'delimiter.ts' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'keyword.ts' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'delimiter.bracket.ts' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'keyword.ts' },
				{ startIndex: 38, type: '' },
				{ startIndex: 39, type: 'string.ts' },
				{ startIndex: 41, type: 'delimiter.ts' },
				{ startIndex: 42, type: '' },
				{ startIndex: 43, type: 'delimiter.bracket.ts' },
				{ startIndex: 44, type: '' },
				{ startIndex: 45, type: 'delimiter.bracket.ts' }
			]
		}
	],

	// Member-boundary, computed-accessor and negative regressions.

	// Computed accessor with a literal return type in member context.
	[
		{
			line: 'class C { get [key](): "C" { return "C"; } }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.square.ts' },
				{ startIndex: 15, type: 'identifier.ts' },
				{ startIndex: 18, type: 'delimiter.square.ts' },
				{ startIndex: 19, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 21, type: 'delimiter.ts' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'string.ts' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'delimiter.bracket.ts' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'keyword.ts' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'string.ts' },
				{ startIndex: 39, type: 'delimiter.ts' },
				{ startIndex: 40, type: '' },
				{ startIndex: 41, type: 'delimiter.bracket.ts' },
				{ startIndex: 42, type: '' },
				{ startIndex: 43, type: 'delimiter.bracket.ts' }
			]
		}
	],

	// Computed accessor header whose body starts on the next line.
	[
		{
			line: 'class C { get [key]()',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.square.ts' },
				{ startIndex: 15, type: 'identifier.ts' },
				{ startIndex: 18, type: 'delimiter.square.ts' },
				{ startIndex: 19, type: 'delimiter.parenthesis.ts' }
			]
		},
		{
			line: '{',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		}
	],

	// Indexed call with a comment before the call parentheses is not an accessor.
	[
		{
			line: 'get[0] /* note */ ();',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: 'delimiter.square.ts' },
				{ startIndex: 4, type: 'number.ts' },
				{ startIndex: 5, type: 'delimiter.square.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'comment.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 20, type: 'delimiter.ts' }
			]
		}
	],

	// Call with a comment before the parentheses is not an accessor.
	[
		{
			line: 'get /* note */ (arg);',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'comment.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 16, type: 'identifier.ts' },
				{ startIndex: 19, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 20, type: 'delimiter.ts' }
			]
		}
	],

	// A bare `get` in an expression is not a member declaration.
	[
		{
			line: 'const fn = get',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'identifier.ts' }
			]
		}
	],

	// A bare `get[0]` in an expression is not a member declaration.
	[
		{
			line: 'const first = get[0]',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'identifier.ts' },
				{ startIndex: 17, type: 'delimiter.square.ts' },
				{ startIndex: 18, type: 'number.ts' },
				{ startIndex: 19, type: 'delimiter.square.ts' }
			]
		}
	],

	// Imports are not member declarations; `get` and `set` stay identifiers.
	[
		{
			line: 'import {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.ts' }
			]
		},
		{
			line: '  set',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' }
			]
		},
		{
			line: "} from 'x';",
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'string.ts' },
				{ startIndex: 10, type: 'delimiter.ts' }
			]
		}
	],

	// `instanceof` after `get` is an operator, not an accessor name.
	[
		{
			line: 'get instanceof(Foo);',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'keyword.ts' },
				{ startIndex: 14, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 15, type: 'type.identifier.ts' },
				{ startIndex: 18, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 19, type: 'delimiter.ts' }
			]
		}
	],

	// A computed call in a ternary is not a signature-only accessor.
	[
		{
			line: 'const x = flag ? get[0]() : fallback;',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'identifier.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.ts' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'identifier.ts' },
				{ startIndex: 20, type: 'delimiter.square.ts' },
				{ startIndex: 21, type: 'number.ts' },
				{ startIndex: 22, type: 'delimiter.square.ts' },
				{ startIndex: 23, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'delimiter.ts' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'identifier.ts' },
				{ startIndex: 36, type: 'delimiter.ts' }
			]
		}
	],

	// Computed accessor signature in an interface.
	[
		{
			line: 'interface I { get [Symbol.toStringTag](): string; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'type.identifier.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.bracket.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'keyword.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.square.ts' },
				{ startIndex: 19, type: 'type.identifier.ts' },
				{ startIndex: 25, type: 'delimiter.ts' },
				{ startIndex: 26, type: 'identifier.ts' },
				{ startIndex: 37, type: 'delimiter.square.ts' },
				{ startIndex: 38, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 40, type: 'delimiter.ts' },
				{ startIndex: 41, type: '' },
				{ startIndex: 42, type: 'keyword.ts' },
				{ startIndex: 48, type: 'delimiter.ts' },
				{ startIndex: 49, type: '' },
				{ startIndex: 50, type: 'delimiter.bracket.ts' }
			]
		}
	],

	// Computed accessor with an object return type in member context.
	[
		{
			line: 'class C { get [key](): { a: number } { return { a: 1 }; } }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.square.ts' },
				{ startIndex: 15, type: 'identifier.ts' },
				{ startIndex: 18, type: 'delimiter.square.ts' },
				{ startIndex: 19, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 21, type: 'delimiter.ts' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'delimiter.bracket.ts' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'identifier.ts' },
				{ startIndex: 26, type: 'delimiter.ts' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'keyword.ts' },
				{ startIndex: 34, type: '' },
				{ startIndex: 35, type: 'delimiter.bracket.ts' },
				{ startIndex: 36, type: '' },
				{ startIndex: 37, type: 'delimiter.bracket.ts' },
				{ startIndex: 38, type: '' },
				{ startIndex: 39, type: 'keyword.ts' },
				{ startIndex: 45, type: '' },
				{ startIndex: 46, type: 'delimiter.bracket.ts' },
				{ startIndex: 47, type: '' },
				{ startIndex: 48, type: 'identifier.ts' },
				{ startIndex: 49, type: 'delimiter.ts' },
				{ startIndex: 50, type: '' },
				{ startIndex: 51, type: 'number.ts' },
				{ startIndex: 52, type: '' },
				{ startIndex: 53, type: 'delimiter.bracket.ts' },
				{ startIndex: 54, type: 'delimiter.ts' },
				{ startIndex: 55, type: '' },
				{ startIndex: 56, type: 'delimiter.bracket.ts' },
				{ startIndex: 57, type: '' },
				{ startIndex: 58, type: 'delimiter.bracket.ts' }
			]
		}
	],

	// Accessor signatures on the same line after `{` and `;`.
	[
		{
			line: 'interface I { get a(): string; get b(): string }',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'type.identifier.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.bracket.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'keyword.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'identifier.ts' },
				{ startIndex: 19, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 21, type: 'delimiter.ts' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'keyword.ts' },
				{ startIndex: 29, type: 'delimiter.ts' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'keyword.ts' },
				{ startIndex: 34, type: '' },
				{ startIndex: 35, type: 'identifier.ts' },
				{ startIndex: 36, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 38, type: 'delimiter.ts' },
				{ startIndex: 39, type: '' },
				{ startIndex: 40, type: 'keyword.ts' },
				{ startIndex: 46, type: '' },
				{ startIndex: 47, type: 'delimiter.bracket.ts' }
			]
		}
	],

	// Indented computed setter whose parameter list continues on the next line.
	[
		{
			line: 'interface I {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'type.identifier.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get [Symbol.toStringTag](): string;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'type.identifier.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: 'identifier.ts' },
				{ startIndex: 25, type: 'delimiter.square.ts' },
				{ startIndex: 26, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 28, type: 'delimiter.ts' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'keyword.ts' },
				{ startIndex: 36, type: 'delimiter.ts' }
			]
		},
		{
			line: '  set [key](',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' }
			]
		},
		{
			line: '    value: string,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 9, type: 'delimiter.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'keyword.ts' },
				{ startIndex: 17, type: 'delimiter.ts' }
			]
		},
		{
			line: '  );',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 3, type: 'delimiter.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		}
	],

	// Computed accessor signature whose return type continues on the next line.
	[
		{
			line: 'interface I {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'type.identifier.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get [key]():',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' }
			]
		},
		{
			line: '    | "A"',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'delimiter.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'string.ts' }
			]
		},
		{
			line: '    | "B";',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'delimiter.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'string.ts' },
				{ startIndex: 9, type: 'delimiter.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		}
	],

	// A computed accessor inside an object literal whose body starts on the next
	// line is outside the member-context scope; `get` stays an identifier.
	[
		{
			line: 'const o = {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get [key](): { a: number }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.bracket.ts' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'identifier.ts' },
				{ startIndex: 18, type: 'delimiter.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'keyword.ts' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  {',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '    return { a: 1 };',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'keyword.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.bracket.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.ts' },
				{ startIndex: 14, type: 'delimiter.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'number.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.ts' },
				{ startIndex: 19, type: 'delimiter.ts' }
			]
		},
		{
			line: '  }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '};',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.ts' },
				{ startIndex: 1, type: 'delimiter.ts' }
			]
		}
	],

	// Export specifier list; `get` and `set` stay identifiers.
	[
		{
			line: 'export { get, set };',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.bracket.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'identifier.ts' },
				{ startIndex: 12, type: 'delimiter.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'identifier.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.ts' },
				{ startIndex: 19, type: 'delimiter.ts' }
			]
		}
	],

	// Import specifier list; `get` and `set` stay identifiers.
	[
		{
			line: "import { get, set } from 'x';",
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.bracket.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'identifier.ts' },
				{ startIndex: 12, type: 'delimiter.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'identifier.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'keyword.ts' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'string.ts' },
				{ startIndex: 28, type: 'delimiter.ts' }
			]
		}
	],

	// Generic and function-type return types containing arrows are not inspected by the accessor rule.
	[
		{
			line: 'const getters = {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get handlers(): Array<() => void> { return []; },',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 14, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 16, type: 'delimiter.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'type.identifier.ts' },
				{ startIndex: 23, type: 'delimiter.angle.ts' },
				{ startIndex: 24, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'delimiter.ts' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'keyword.ts' },
				{ startIndex: 34, type: 'delimiter.angle.ts' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'delimiter.bracket.ts' },
				{ startIndex: 37, type: '' },
				{ startIndex: 38, type: 'keyword.ts' },
				{ startIndex: 44, type: '' },
				{ startIndex: 45, type: 'delimiter.square.ts' },
				{ startIndex: 47, type: 'delimiter.ts' },
				{ startIndex: 48, type: '' },
				{ startIndex: 49, type: 'delimiter.bracket.ts' },
				{ startIndex: 50, type: 'delimiter.ts' }
			]
		},
		{
			line: '  get map(): Map<string, (x: number) => void> { return new Map(); }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 9, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 11, type: 'delimiter.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'type.identifier.ts' },
				{ startIndex: 16, type: 'delimiter.angle.ts' },
				{ startIndex: 17, type: 'keyword.ts' },
				{ startIndex: 23, type: 'delimiter.ts' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 26, type: 'identifier.ts' },
				{ startIndex: 27, type: 'delimiter.ts' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'keyword.ts' },
				{ startIndex: 35, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 36, type: '' },
				{ startIndex: 37, type: 'delimiter.ts' },
				{ startIndex: 39, type: '' },
				{ startIndex: 40, type: 'keyword.ts' },
				{ startIndex: 44, type: 'delimiter.angle.ts' },
				{ startIndex: 45, type: '' },
				{ startIndex: 46, type: 'delimiter.bracket.ts' },
				{ startIndex: 47, type: '' },
				{ startIndex: 48, type: 'keyword.ts' },
				{ startIndex: 54, type: '' },
				{ startIndex: 55, type: 'keyword.ts' },
				{ startIndex: 58, type: '' },
				{ startIndex: 59, type: 'type.identifier.ts' },
				{ startIndex: 62, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 64, type: 'delimiter.ts' },
				{ startIndex: 65, type: '' },
				{ startIndex: 66, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '};',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.ts' },
				{ startIndex: 1, type: 'delimiter.ts' }
			]
		},
		{
			line: 'class C {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get handlers(): Array<() => void>',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 14, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 16, type: 'delimiter.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'type.identifier.ts' },
				{ startIndex: 23, type: 'delimiter.angle.ts' },
				{ startIndex: 24, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'delimiter.ts' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'keyword.ts' },
				{ startIndex: 34, type: 'delimiter.angle.ts' }
			]
		},
		{
			line: '  { return []; }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'keyword.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.square.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get [key](): Map<string, (x: number) => void>',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'type.identifier.ts' },
				{ startIndex: 18, type: 'delimiter.angle.ts' },
				{ startIndex: 19, type: 'keyword.ts' },
				{ startIndex: 25, type: 'delimiter.ts' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 28, type: 'identifier.ts' },
				{ startIndex: 29, type: 'delimiter.ts' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'keyword.ts' },
				{ startIndex: 37, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 38, type: '' },
				{ startIndex: 39, type: 'delimiter.ts' },
				{ startIndex: 41, type: '' },
				{ startIndex: 42, type: 'keyword.ts' },
				{ startIndex: 46, type: 'delimiter.angle.ts' }
			]
		},
		{
			line: '  { return new Map(); }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'keyword.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'keyword.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'type.identifier.ts' },
				{ startIndex: 18, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 20, type: 'delimiter.ts' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		}
	],

	// Repeated comments in accessor headers and return types stay deterministic.
	[
		{
			line: 'const o = { get /* a */ /* b */ /* c */ value /* d */ () { return 1; } };',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'comment.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'comment.ts' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'comment.ts' },
				{ startIndex: 39, type: '' },
				{ startIndex: 40, type: 'identifier.ts' },
				{ startIndex: 45, type: '' },
				{ startIndex: 46, type: 'comment.ts' },
				{ startIndex: 53, type: '' },
				{ startIndex: 54, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 56, type: '' },
				{ startIndex: 57, type: 'delimiter.bracket.ts' },
				{ startIndex: 58, type: '' },
				{ startIndex: 59, type: 'keyword.ts' },
				{ startIndex: 65, type: '' },
				{ startIndex: 66, type: 'number.ts' },
				{ startIndex: 67, type: 'delimiter.ts' },
				{ startIndex: 68, type: '' },
				{ startIndex: 69, type: 'delimiter.bracket.ts' },
				{ startIndex: 70, type: '' },
				{ startIndex: 71, type: 'delimiter.bracket.ts' },
				{ startIndex: 72, type: 'delimiter.ts' }
			]
		},
		{
			line: 'const p = { get map(): Map< /* a */ /* b */ string, /* c */ (x: number) => void> { return new Map(); } };',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'identifier.ts' },
				{ startIndex: 19, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 21, type: 'delimiter.ts' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'type.identifier.ts' },
				{ startIndex: 26, type: 'delimiter.angle.ts' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'comment.ts' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'comment.ts' },
				{ startIndex: 43, type: '' },
				{ startIndex: 44, type: 'keyword.ts' },
				{ startIndex: 50, type: 'delimiter.ts' },
				{ startIndex: 51, type: '' },
				{ startIndex: 52, type: 'comment.ts' },
				{ startIndex: 59, type: '' },
				{ startIndex: 60, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 61, type: 'identifier.ts' },
				{ startIndex: 62, type: 'delimiter.ts' },
				{ startIndex: 63, type: '' },
				{ startIndex: 64, type: 'keyword.ts' },
				{ startIndex: 70, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 71, type: '' },
				{ startIndex: 72, type: 'delimiter.ts' },
				{ startIndex: 74, type: '' },
				{ startIndex: 75, type: 'keyword.ts' },
				{ startIndex: 79, type: 'delimiter.angle.ts' },
				{ startIndex: 80, type: '' },
				{ startIndex: 81, type: 'delimiter.bracket.ts' },
				{ startIndex: 82, type: '' },
				{ startIndex: 83, type: 'keyword.ts' },
				{ startIndex: 89, type: '' },
				{ startIndex: 90, type: 'keyword.ts' },
				{ startIndex: 93, type: '' },
				{ startIndex: 94, type: 'type.identifier.ts' },
				{ startIndex: 97, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 99, type: 'delimiter.ts' },
				{ startIndex: 100, type: '' },
				{ startIndex: 101, type: 'delimiter.bracket.ts' },
				{ startIndex: 102, type: '' },
				{ startIndex: 103, type: 'delimiter.bracket.ts' },
				{ startIndex: 104, type: 'delimiter.ts' }
			]
		},
		{
			line: 'class D {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get /* a */ /* b */ [key](): Map<string, () => void>',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'comment.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'comment.ts' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'delimiter.square.ts' },
				{ startIndex: 23, type: 'identifier.ts' },
				{ startIndex: 26, type: 'delimiter.square.ts' },
				{ startIndex: 27, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 29, type: 'delimiter.ts' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'type.identifier.ts' },
				{ startIndex: 34, type: 'delimiter.angle.ts' },
				{ startIndex: 35, type: 'keyword.ts' },
				{ startIndex: 41, type: 'delimiter.ts' },
				{ startIndex: 42, type: '' },
				{ startIndex: 43, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 45, type: '' },
				{ startIndex: 46, type: 'delimiter.ts' },
				{ startIndex: 48, type: '' },
				{ startIndex: 49, type: 'keyword.ts' },
				{ startIndex: 53, type: 'delimiter.angle.ts' }
			]
		},
		{
			line: '  { return new Map(); }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'keyword.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'keyword.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'type.identifier.ts' },
				{ startIndex: 18, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 20, type: 'delimiter.ts' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		}
	],

	// A bodyless computed setter signature is recognized in interface member context.
	[
		{
			line: 'interface I {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'type.identifier.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  set [key](value: string);',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 12, type: 'identifier.ts' },
				{ startIndex: 17, type: 'delimiter.ts' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'keyword.ts' },
				{ startIndex: 25, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 26, type: 'delimiter.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		}
	],

	// A semicolonless indexed call is not an accessor header.
	[
		{
			line: 'get[0]()',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 3, type: 'delimiter.square.ts' },
				{ startIndex: 4, type: 'number.ts' },
				{ startIndex: 5, type: 'delimiter.square.ts' },
				{ startIndex: 6, type: 'delimiter.parenthesis.ts' }
			]
		}
	],

	// A multiline ternary continuation is not an accessor declaration.
	[
		{
			line: 'const x = flag ?',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'identifier.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.ts' }
			]
		},
		{
			line: '  get[0]() : fallback;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.square.ts' },
				{ startIndex: 6, type: 'number.ts' },
				{ startIndex: 7, type: 'delimiter.square.ts' },
				{ startIndex: 8, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.ts' },
				{ startIndex: 21, type: 'delimiter.ts' }
			]
		}
	],

	// The final identifier in a multiline argument list is not an accessor.
	[
		{
			line: 'consume(',
			tokens: [
				{ startIndex: 0, type: 'identifier.ts' },
				{ startIndex: 7, type: 'delimiter.parenthesis.ts' }
			]
		},
		{
			line: '  get,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.ts' }
			]
		},
		{
			line: '  set',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' }
			]
		},
		{
			line: ');',
			tokens: [
				{ startIndex: 0, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 1, type: 'delimiter.ts' }
			]
		}
	],

	// Shorthand destructuring bindings named get and set stay identifiers.
	[
		{
			line: 'const { get, set } = obj;',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.bracket.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.ts' },
				{ startIndex: 11, type: 'delimiter.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.ts' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'delimiter.bracket.ts' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.ts' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'identifier.ts' },
				{ startIndex: 24, type: 'delimiter.ts' }
			]
		}
	],

	// A compact import specifier list with a final set stays identifiers.
	[
		{
			line: 'import{',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 6, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.ts' }
			]
		},
		{
			line: '  set',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' }
			]
		},
		{
			line: '} from "x";',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'string.ts' },
				{ startIndex: 10, type: 'delimiter.ts' }
			]
		}
	],

	// A commented import specifier list stays identifiers.
	[
		{
			line: 'import /* note */ { get, set } from "x";',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'comment.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.ts' },
				{ startIndex: 23, type: 'delimiter.ts' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'identifier.ts' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'delimiter.bracket.ts' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'keyword.ts' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'string.ts' },
				{ startIndex: 39, type: 'delimiter.ts' }
			]
		}
	],

	// An import clause whose brace starts on the next line stays identifiers.
	[
		{
			line: 'import',
			tokens: [{ startIndex: 0, type: 'keyword.ts' }]
		},
		{
			line: '{ get, set } from "x";',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.bracket.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'keyword.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'string.ts' },
				{ startIndex: 21, type: 'delimiter.ts' }
			]
		}
	],

	// A compact export specifier list with a final set stays identifiers.
	[
		{
			line: 'export{',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 6, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.ts' }
			]
		},
		{
			line: '  set',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' }
			]
		},
		{
			line: '};',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.ts' },
				{ startIndex: 1, type: 'delimiter.ts' }
			]
		}
	],

	// A commented export specifier list stays identifiers.
	[
		{
			line: 'export /* note */ { get, set };',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'comment.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.ts' },
				{ startIndex: 23, type: 'delimiter.ts' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'identifier.ts' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'delimiter.bracket.ts' },
				{ startIndex: 30, type: 'delimiter.ts' }
			]
		}
	],

	// An export clause whose brace starts on the next line stays identifiers.
	[
		{
			line: 'export',
			tokens: [{ startIndex: 0, type: 'keyword.ts' }]
		},
		{
			line: '{ get, set };',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.ts' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.bracket.ts' },
				{ startIndex: 12, type: 'delimiter.ts' }
			]
		}
	],

	// A noncomputed accessor inside a template interpolation is recognized.
	[
		{
			line: 'const a = `${({ get value() { return 1; } }).value}`;',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'string.ts' },
				{ startIndex: 11, type: 'delimiter.bracket.ts' },
				{ startIndex: 13, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 14, type: 'delimiter.bracket.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'keyword.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.ts' },
				{ startIndex: 25, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'delimiter.bracket.ts' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'keyword.ts' },
				{ startIndex: 36, type: '' },
				{ startIndex: 37, type: 'number.ts' },
				{ startIndex: 38, type: 'delimiter.ts' },
				{ startIndex: 39, type: '' },
				{ startIndex: 40, type: 'delimiter.bracket.ts' },
				{ startIndex: 41, type: '' },
				{ startIndex: 42, type: 'delimiter.bracket.ts' },
				{ startIndex: 43, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 44, type: 'delimiter.ts' },
				{ startIndex: 45, type: 'identifier.ts' },
				{ startIndex: 50, type: 'delimiter.bracket.ts' },
				{ startIndex: 51, type: 'string.ts' },
				{ startIndex: 52, type: 'delimiter.ts' }
			]
		}
	],

	// A computed accessor with a same-line body inside a template interpolation is recognized.
	[
		{
			line: 'const b = `${({ get [key]() { return 1; } }).value}`;',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'string.ts' },
				{ startIndex: 11, type: 'delimiter.bracket.ts' },
				{ startIndex: 13, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 14, type: 'delimiter.bracket.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'keyword.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'delimiter.square.ts' },
				{ startIndex: 21, type: 'identifier.ts' },
				{ startIndex: 24, type: 'delimiter.square.ts' },
				{ startIndex: 25, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'delimiter.bracket.ts' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'keyword.ts' },
				{ startIndex: 36, type: '' },
				{ startIndex: 37, type: 'number.ts' },
				{ startIndex: 38, type: 'delimiter.ts' },
				{ startIndex: 39, type: '' },
				{ startIndex: 40, type: 'delimiter.bracket.ts' },
				{ startIndex: 41, type: '' },
				{ startIndex: 42, type: 'delimiter.bracket.ts' },
				{ startIndex: 43, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 44, type: 'delimiter.ts' },
				{ startIndex: 45, type: 'identifier.ts' },
				{ startIndex: 50, type: 'delimiter.bracket.ts' },
				{ startIndex: 51, type: 'string.ts' },
				{ startIndex: 52, type: 'delimiter.ts' }
			]
		}
	],

	// Modifier-prefixed and bodyless accessors are recognized in class member context.
	[
		{
			line: 'abstract class C {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'keyword.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'type.identifier.ts' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  abstract get value(): string;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'keyword.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'identifier.ts' },
				{ startIndex: 20, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 22, type: 'delimiter.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'keyword.ts' },
				{ startIndex: 30, type: 'delimiter.ts' }
			]
		},
		{
			line: '  abstract set value(v: string);',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'keyword.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'identifier.ts' },
				{ startIndex: 20, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 21, type: 'identifier.ts' },
				{ startIndex: 22, type: 'delimiter.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'keyword.ts' },
				{ startIndex: 30, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 31, type: 'delimiter.ts' }
			]
		},
		{
			line: '  abstract get [key](): string;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'keyword.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.square.ts' },
				{ startIndex: 16, type: 'identifier.ts' },
				{ startIndex: 19, type: 'delimiter.square.ts' },
				{ startIndex: 20, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 22, type: 'delimiter.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'keyword.ts' },
				{ startIndex: 30, type: 'delimiter.ts' }
			]
		},
		{
			line: '  public static get handlers(): Array<() => void>',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'keyword.ts' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'keyword.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.ts' },
				{ startIndex: 28, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 30, type: 'delimiter.ts' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'type.identifier.ts' },
				{ startIndex: 37, type: 'delimiter.angle.ts' },
				{ startIndex: 38, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 40, type: '' },
				{ startIndex: 41, type: 'delimiter.ts' },
				{ startIndex: 43, type: '' },
				{ startIndex: 44, type: 'keyword.ts' },
				{ startIndex: 48, type: 'delimiter.angle.ts' }
			]
		},
		{
			line: '  { return []; }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'keyword.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.square.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  static get other()',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'keyword.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.ts' },
				{ startIndex: 18, type: 'delimiter.parenthesis.ts' }
			]
		},
		{
			line: '  { return 1; }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'keyword.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'number.ts' },
				{ startIndex: 12, type: 'delimiter.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		}
	],

	// A computed accessor inside an object literal whose body starts on the next line is outside member context.
	[
		{
			line: 'const o = {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get [key]()',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' }
			]
		},
		{
			line: '  {',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '    return 1;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'keyword.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'number.ts' },
				{ startIndex: 12, type: 'delimiter.ts' }
			]
		},
		{
			line: '  }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '};',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.ts' },
				{ startIndex: 1, type: 'delimiter.ts' }
			]
		}
	],

	// Type-literal braces in class/interface headers do not open the member body early.
	[
		{
			line: 'class C<T extends { a: number }> {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: 'delimiter.angle.ts' },
				{ startIndex: 8, type: 'type.identifier.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.ts' },
				{ startIndex: 21, type: 'delimiter.ts' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'keyword.ts' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'delimiter.bracket.ts' },
				{ startIndex: 31, type: 'delimiter.angle.ts' },
				{ startIndex: 32, type: '' },
				{ startIndex: 33, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get [key](): string;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.ts' },
				{ startIndex: 21, type: 'delimiter.ts' }
			]
		},
		{
			line: '  get value(): Array<() => void>',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'type.identifier.ts' },
				{ startIndex: 20, type: 'delimiter.angle.ts' },
				{ startIndex: 21, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'delimiter.ts' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'keyword.ts' },
				{ startIndex: 31, type: 'delimiter.angle.ts' }
			]
		},
		{
			line: '  { return []; }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.ts' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'keyword.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.square.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		},
		{
			line: 'interface I extends A<{ x: number }> {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'type.identifier.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'type.identifier.ts' },
				{ startIndex: 21, type: 'delimiter.angle.ts' },
				{ startIndex: 22, type: 'delimiter.bracket.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'identifier.ts' },
				{ startIndex: 25, type: 'delimiter.ts' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'keyword.ts' },
				{ startIndex: 33, type: '' },
				{ startIndex: 34, type: 'delimiter.bracket.ts' },
				{ startIndex: 35, type: 'delimiter.angle.ts' },
				{ startIndex: 36, type: '' },
				{ startIndex: 37, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get [key](): string;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.ts' },
				{ startIndex: 21, type: 'delimiter.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		}
	],

	// Semicolonless interface members still start member context on each new line.
	[
		{
			line: 'interface I {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'type.identifier.ts' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  foo: string',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'keyword.ts' }
			]
		},
		{
			line: '  get [key](): string',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.ts' }
			]
		},
		{
			line: '  bar: number',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 5, type: 'delimiter.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'keyword.ts' }
			]
		},
		{
			line: '  set [key](value: string)',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 12, type: 'identifier.ts' },
				{ startIndex: 17, type: 'delimiter.ts' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'keyword.ts' },
				{ startIndex: 25, type: 'delimiter.parenthesis.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		}
	],

	// Multiline member initializers keep get/set calls as identifiers without hiding member declarations.
	[
		{
			line: 'class C {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  flag = condition ?',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'identifier.ts' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.ts' }
			]
		},
		{
			line: '    get[0]() : fallback;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 7, type: 'delimiter.square.ts' },
				{ startIndex: 8, type: 'number.ts' },
				{ startIndex: 9, type: 'delimiter.square.ts' },
				{ startIndex: 10, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'identifier.ts' },
				{ startIndex: 23, type: 'delimiter.ts' }
			]
		},
		{
			line: '  list =',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.ts' }
			]
		},
		{
			line: '  [',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.square.ts' }
			]
		},
		{
			line: '    get [key](),',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.square.ts' },
				{ startIndex: 9, type: 'identifier.ts' },
				{ startIndex: 12, type: 'delimiter.square.ts' },
				{ startIndex: 13, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 15, type: 'delimiter.ts' }
			]
		},
		{
			line: '    other',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.ts' }
			]
		},
		{
			line: '  ];',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.square.ts' },
				{ startIndex: 3, type: 'delimiter.ts' }
			]
		},
		{
			line: '  result = compute(',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.ts' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'identifier.ts' },
				{ startIndex: 18, type: 'delimiter.parenthesis.ts' }
			]
		},
		{
			line: '    get,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.ts' },
				{ startIndex: 7, type: 'delimiter.ts' }
			]
		},
		{
			line: '    set',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.ts' }
			]
		},
		{
			line: '  );',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 3, type: 'delimiter.ts' }
			]
		},
		{
			line: '  get [key](): string;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.ts' },
				{ startIndex: 21, type: 'delimiter.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		}
	],

	// Generic constraints with type literals and anonymous generic class expressions keep member context.
	[
		{
			line: 'const X = class<T extends { a: Array<{ b: number }> }> {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.ts' },
				{ startIndex: 15, type: 'delimiter.angle.ts' },
				{ startIndex: 16, type: 'type.identifier.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'keyword.ts' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'delimiter.bracket.ts' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'identifier.ts' },
				{ startIndex: 29, type: 'delimiter.ts' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'type.identifier.ts' },
				{ startIndex: 36, type: 'delimiter.angle.ts' },
				{ startIndex: 37, type: 'delimiter.bracket.ts' },
				{ startIndex: 38, type: '' },
				{ startIndex: 39, type: 'identifier.ts' },
				{ startIndex: 40, type: 'delimiter.ts' },
				{ startIndex: 41, type: '' },
				{ startIndex: 42, type: 'keyword.ts' },
				{ startIndex: 48, type: '' },
				{ startIndex: 49, type: 'delimiter.bracket.ts' },
				{ startIndex: 50, type: 'delimiter.angle.ts' },
				{ startIndex: 51, type: '' },
				{ startIndex: 52, type: 'delimiter.bracket.ts' },
				{ startIndex: 53, type: 'delimiter.angle.ts' },
				{ startIndex: 54, type: '' },
				{ startIndex: 55, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get [key](): string;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.ts' },
				{ startIndex: 21, type: 'delimiter.ts' }
			]
		},
		{
			line: '};',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.ts' },
				{ startIndex: 1, type: 'delimiter.ts' }
			]
		},
		{
			line: 'class C<T extends { a: number } = { a: number }> extends Base<{ x: string }> implements I<{ y: number }> {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.ts' },
				{ startIndex: 7, type: 'delimiter.angle.ts' },
				{ startIndex: 8, type: 'type.identifier.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.ts' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.ts' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.ts' },
				{ startIndex: 21, type: 'delimiter.ts' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'keyword.ts' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'delimiter.bracket.ts' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'delimiter.ts' },
				{ startIndex: 33, type: '' },
				{ startIndex: 34, type: 'delimiter.bracket.ts' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'identifier.ts' },
				{ startIndex: 37, type: 'delimiter.ts' },
				{ startIndex: 38, type: '' },
				{ startIndex: 39, type: 'keyword.ts' },
				{ startIndex: 45, type: '' },
				{ startIndex: 46, type: 'delimiter.bracket.ts' },
				{ startIndex: 47, type: 'delimiter.angle.ts' },
				{ startIndex: 48, type: '' },
				{ startIndex: 49, type: 'keyword.ts' },
				{ startIndex: 56, type: '' },
				{ startIndex: 57, type: 'type.identifier.ts' },
				{ startIndex: 61, type: 'delimiter.angle.ts' },
				{ startIndex: 62, type: 'delimiter.bracket.ts' },
				{ startIndex: 63, type: '' },
				{ startIndex: 64, type: 'identifier.ts' },
				{ startIndex: 65, type: 'delimiter.ts' },
				{ startIndex: 66, type: '' },
				{ startIndex: 67, type: 'keyword.ts' },
				{ startIndex: 73, type: '' },
				{ startIndex: 74, type: 'delimiter.bracket.ts' },
				{ startIndex: 75, type: 'delimiter.angle.ts' },
				{ startIndex: 76, type: '' },
				{ startIndex: 77, type: 'keyword.ts' },
				{ startIndex: 87, type: '' },
				{ startIndex: 88, type: 'type.identifier.ts' },
				{ startIndex: 89, type: 'delimiter.angle.ts' },
				{ startIndex: 90, type: 'delimiter.bracket.ts' },
				{ startIndex: 91, type: '' },
				{ startIndex: 92, type: 'identifier.ts' },
				{ startIndex: 93, type: 'delimiter.ts' },
				{ startIndex: 94, type: '' },
				{ startIndex: 95, type: 'keyword.ts' },
				{ startIndex: 101, type: '' },
				{ startIndex: 102, type: 'delimiter.bracket.ts' },
				{ startIndex: 103, type: 'delimiter.angle.ts' },
				{ startIndex: 104, type: '' },
				{ startIndex: 105, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get value(): Array<() => void> { return []; }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'type.identifier.ts' },
				{ startIndex: 20, type: 'delimiter.angle.ts' },
				{ startIndex: 21, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'delimiter.ts' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'keyword.ts' },
				{ startIndex: 31, type: 'delimiter.angle.ts' },
				{ startIndex: 32, type: '' },
				{ startIndex: 33, type: 'delimiter.bracket.ts' },
				{ startIndex: 34, type: '' },
				{ startIndex: 35, type: 'keyword.ts' },
				{ startIndex: 41, type: '' },
				{ startIndex: 42, type: 'delimiter.square.ts' },
				{ startIndex: 44, type: 'delimiter.ts' },
				{ startIndex: 45, type: '' },
				{ startIndex: 46, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		},
		{
			line: 'interface I<U extends { a: number } = { b: string }> extends A<{ x: Array<{ y: number }> }> {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'type.identifier.ts' },
				{ startIndex: 11, type: 'delimiter.angle.ts' },
				{ startIndex: 12, type: 'type.identifier.ts' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'keyword.ts' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'delimiter.bracket.ts' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'identifier.ts' },
				{ startIndex: 25, type: 'delimiter.ts' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'keyword.ts' },
				{ startIndex: 33, type: '' },
				{ startIndex: 34, type: 'delimiter.bracket.ts' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'delimiter.ts' },
				{ startIndex: 37, type: '' },
				{ startIndex: 38, type: 'delimiter.bracket.ts' },
				{ startIndex: 39, type: '' },
				{ startIndex: 40, type: 'identifier.ts' },
				{ startIndex: 41, type: 'delimiter.ts' },
				{ startIndex: 42, type: '' },
				{ startIndex: 43, type: 'keyword.ts' },
				{ startIndex: 49, type: '' },
				{ startIndex: 50, type: 'delimiter.bracket.ts' },
				{ startIndex: 51, type: 'delimiter.angle.ts' },
				{ startIndex: 52, type: '' },
				{ startIndex: 53, type: 'keyword.ts' },
				{ startIndex: 60, type: '' },
				{ startIndex: 61, type: 'type.identifier.ts' },
				{ startIndex: 62, type: 'delimiter.angle.ts' },
				{ startIndex: 63, type: 'delimiter.bracket.ts' },
				{ startIndex: 64, type: '' },
				{ startIndex: 65, type: 'identifier.ts' },
				{ startIndex: 66, type: 'delimiter.ts' },
				{ startIndex: 67, type: '' },
				{ startIndex: 68, type: 'type.identifier.ts' },
				{ startIndex: 73, type: 'delimiter.angle.ts' },
				{ startIndex: 74, type: 'delimiter.bracket.ts' },
				{ startIndex: 75, type: '' },
				{ startIndex: 76, type: 'identifier.ts' },
				{ startIndex: 77, type: 'delimiter.ts' },
				{ startIndex: 78, type: '' },
				{ startIndex: 79, type: 'keyword.ts' },
				{ startIndex: 85, type: '' },
				{ startIndex: 86, type: 'delimiter.bracket.ts' },
				{ startIndex: 87, type: 'delimiter.angle.ts' },
				{ startIndex: 88, type: '' },
				{ startIndex: 89, type: 'delimiter.bracket.ts' },
				{ startIndex: 90, type: 'delimiter.angle.ts' },
				{ startIndex: 91, type: '' },
				{ startIndex: 92, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get [key](): string;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.ts' },
				{ startIndex: 21, type: 'delimiter.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		},
		{
			line: 'class/**/D {',
			tokens: [
				{ startIndex: 0, type: 'keyword.ts' },
				{ startIndex: 5, type: 'comment.ts' },
				{ startIndex: 9, type: 'type.identifier.ts' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.bracket.ts' }
			]
		},
		{
			line: '  get [key](): string;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.ts' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.ts' },
				{ startIndex: 7, type: 'identifier.ts' },
				{ startIndex: 10, type: 'delimiter.square.ts' },
				{ startIndex: 11, type: 'delimiter.parenthesis.ts' },
				{ startIndex: 13, type: 'delimiter.ts' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.ts' },
				{ startIndex: 21, type: 'delimiter.ts' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.ts' }]
		}
	]
]);
