/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { testTokenization } from '../test/testRunner';

testTokenization('javascript', [
	// Keywords
	[
		{
			line: 'var x = function() { };',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'keyword.js' },
				{ startIndex: 16, type: 'delimiter.parenthesis.js' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.bracket.js' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'delimiter.bracket.js' },
				{ startIndex: 22, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: '    var    ',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'keyword.js' },
				{ startIndex: 7, type: '' }
			]
		}
	],

	// identifiers
	[
		{
			line: 'foo;',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'foo() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: 'delimiter.parenthesis.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.bracket.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'keyword.js' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'number.js' },
				{ startIndex: 16, type: 'delimiter.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: '#foo;',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 4, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: '#foo() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 4, type: 'delimiter.parenthesis.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.bracket.js' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'keyword.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'number.js' },
				{ startIndex: 17, type: 'delimiter.js' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.bracket.js' }
			]
		}
	],

	// Comments - single line
	[
		{
			line: '//',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		}
	],

	[
		{
			line: '    // a comment',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'comment.js' }
			]
		}
	],

	[
		{
			line: '// a comment',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		}
	],

	[
		{
			line: '// a comment /*',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		}
	],

	[
		{
			line: '// a comment /**',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		}
	],

	[
		{
			line: '//sticky comment',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		}
	],

	[
		{
			line: 'var x = 1; // my comment // is a nice one',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'number.js' },
				{ startIndex: 9, type: 'delimiter.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'comment.js' }
			]
		}
	],

	// Comments - range comment, single line
	[
		{
			line: '/* a simple comment */',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		}
	],

	[
		{
			line: 'var x = /* a simple comment */ 1;',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'comment.js' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'number.js' },
				{ startIndex: 32, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'x = /**/;',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'comment.js' },
				{ startIndex: 8, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'x = /*/;',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'comment.js' }
			]
		}
	],

	// Comments - range comment, multi lines
	[
		{
			line: '/* a multiline comment',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		},
		{
			line: 'can actually span',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		},
		{
			line: 'multiple lines */',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		}
	],

	[
		{
			line: 'var x = /* start a comment',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'comment.js' }
			]
		},
		{
			line: ' a ',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		},
		{
			line: 'and end it */ var a = 2;',
			tokens: [
				{ startIndex: 0, type: 'comment.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'keyword.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'identifier.js' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'delimiter.js' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'number.js' },
				{ startIndex: 23, type: 'delimiter.js' }
			]
		}
	],

	// Strings
	[
		{
			line: "var a = 'a';",
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'string.js' },
				{ startIndex: 11, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: '"use strict";',
			tokens: [
				{ startIndex: 0, type: 'string.js' },
				{ startIndex: 12, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'b = a + " \'cool\'  "',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'string.js' }
			]
		}
	],

	[
		{
			line: '"escaping \\"quotes\\" is cool"',
			tokens: [
				{ startIndex: 0, type: 'string.js' },
				{ startIndex: 10, type: 'string.escape.js' },
				{ startIndex: 12, type: 'string.js' },
				{ startIndex: 18, type: 'string.escape.js' },
				{ startIndex: 20, type: 'string.js' }
			]
		}
	],

	[
		{
			line: "'''",
			tokens: [
				{ startIndex: 0, type: 'string.js' },
				{ startIndex: 2, type: 'string.invalid.js' }
			]
		}
	],

	[
		{
			line: "'\\''",
			tokens: [
				{ startIndex: 0, type: 'string.js' },
				{ startIndex: 1, type: 'string.escape.js' },
				{ startIndex: 3, type: 'string.js' }
			]
		}
	],

	[
		{
			line: "'be careful \\not to escape'",
			tokens: [
				{ startIndex: 0, type: 'string.js' },
				{ startIndex: 12, type: 'string.escape.js' },
				{ startIndex: 14, type: 'string.js' }
			]
		}
	],

	// Numbers
	[
		{
			line: '0',
			tokens: [{ startIndex: 0, type: 'number.js' }]
		}
	],

	[
		{
			line: ' 0',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'number.js' }
			]
		}
	],

	[
		{
			line: ' 0 ',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'number.js' },
				{ startIndex: 2, type: '' }
			]
		}
	],

	[
		{
			line: '0 ',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 1, type: '' }
			]
		}
	],

	[
		{
			line: '0+0',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 1, type: 'delimiter.js' },
				{ startIndex: 2, type: 'number.js' }
			]
		}
	],

	[
		{
			line: '100+10',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 3, type: 'delimiter.js' },
				{ startIndex: 4, type: 'number.js' }
			]
		}
	],

	[
		{
			line: '0 + 0',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.js' }
			]
		}
	],

	[
		{
			line: '0123',
			tokens: [{ startIndex: 0, type: 'number.octal.js' }]
		}
	],

	[
		{
			line: '01239',
			tokens: [
				{ startIndex: 0, type: 'number.octal.js' },
				{ startIndex: 4, type: 'number.js' }
			]
		}
	],

	[
		{
			line: '0o123',
			tokens: [{ startIndex: 0, type: 'number.octal.js' }]
		}
	],

	[
		{
			line: '0O123',
			tokens: [{ startIndex: 0, type: 'number.octal.js' }]
		}
	],

	[
		{
			line: '0x',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 1, type: 'identifier.js' }
			]
		}
	],

	[
		{
			line: '0x123',
			tokens: [{ startIndex: 0, type: 'number.hex.js' }]
		}
	],

	[
		{
			line: '0X123',
			tokens: [{ startIndex: 0, type: 'number.hex.js' }]
		}
	],

	[
		{
			line: '0b101',
			tokens: [{ startIndex: 0, type: 'number.binary.js' }]
		}
	],

	[
		{
			line: '0B101',
			tokens: [{ startIndex: 0, type: 'number.binary.js' }]
		}
	],

	// Bigint
	[
		{
			line: '0n',
			tokens: [{ startIndex: 0, type: 'number.js' }]
		}
	],

	[
		{
			line: ' 0n',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'number.js' }
			]
		}
	],

	[
		{
			line: ' 0n ',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'number.js' },
				{ startIndex: 3, type: '' }
			]
		}
	],

	[
		{
			line: '0n ',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 2, type: '' }
			]
		}
	],

	[
		{
			line: '0n+0n',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: 'number.js' }
			]
		}
	],

	[
		{
			line: '100n+10n',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 4, type: 'delimiter.js' },
				{ startIndex: 5, type: 'number.js' }
			]
		}
	],

	[
		{
			line: '0n + 0n',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 2, type: '' },
				{ startIndex: 3, type: 'delimiter.js' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'number.js' }
			]
		}
	],

	[
		{
			line: '0b101n',
			tokens: [{ startIndex: 0, type: 'number.binary.js' }]
		}
	],

	[
		{
			line: '0123n',
			tokens: [{ startIndex: 0, type: 'number.octal.js' }]
		}
	],

	[
		{
			line: '0o123n',
			tokens: [{ startIndex: 0, type: 'number.octal.js' }]
		}
	],

	[
		{
			line: '0x123n',
			tokens: [{ startIndex: 0, type: 'number.hex.js' }]
		}
	],

	// Regular Expressions
	[
		{
			line: '//',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		}
	],

	[
		{
			line: '/**/',
			tokens: [{ startIndex: 0, type: 'comment.js' }]
		}
	],

	[
		{
			line: '/***/',
			tokens: [{ startIndex: 0, type: 'comment.doc.js' }]
		}
	],

	[
		{
			line: '5 / 3;',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.js' },
				{ startIndex: 5, type: 'delimiter.js' }
			]
		}
	],

	// Advanced regular expressions
	[
		{
			line: '1 / 2; /* comment',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.js' },
				{ startIndex: 5, type: 'delimiter.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'comment.js' }
			]
		}
	],

	[
		{
			line: '1 / 2 / x / b;',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'identifier.js' },
				{ startIndex: 13, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: "x = /foo/.test('')",
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'regexp.js' },
				{ startIndex: 9, type: 'delimiter.js' },
				{ startIndex: 10, type: 'identifier.js' },
				{ startIndex: 14, type: 'delimiter.parenthesis.js' },
				{ startIndex: 15, type: 'string.js' },
				{ startIndex: 17, type: 'delimiter.parenthesis.js' }
			]
		}
	],

	[
		{
			line: '/foo/',
			tokens: [{ startIndex: 0, type: 'regexp.js' }]
		}
	],

	[
		{
			line: '/foo/g',
			tokens: [
				{ startIndex: 0, type: 'regexp.js' },
				{ startIndex: 5, type: 'keyword.other.js' }
			]
		}
	],

	[
		{
			line: '/foo/dgimsuy',
			tokens: [
				{ startIndex: 0, type: 'regexp.js' },
				{ startIndex: 5, type: 'keyword.other.js' }
			]
		}
	],

	[
		{
			line: '/foo/q', // invalid flag
			tokens: [
				{ startIndex: 0, type: 'delimiter.js' },
				{ startIndex: 1, type: 'identifier.js' },
				{ startIndex: 4, type: 'delimiter.js' },
				{ startIndex: 5, type: 'identifier.js' }
			]
		}
	],

	[
		{
			line: 'x = 1 + f(2 / 3, /foo/)',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.js' },
				{ startIndex: 9, type: 'delimiter.parenthesis.js' },
				{ startIndex: 10, type: 'number.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'number.js' },
				{ startIndex: 15, type: 'delimiter.js' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'regexp.js' },
				{ startIndex: 22, type: 'delimiter.parenthesis.js' }
			]
		}
	],

	[
		{
			line: 'a /ads/ b;',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: 'identifier.js' },
				{ startIndex: 6, type: 'delimiter.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.js' },
				{ startIndex: 9, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: '1/(2/3)/2/3;',
			tokens: [
				{ startIndex: 0, type: 'number.js' },
				{ startIndex: 1, type: 'delimiter.js' },
				{ startIndex: 2, type: 'delimiter.parenthesis.js' },
				{ startIndex: 3, type: 'number.js' },
				{ startIndex: 4, type: 'delimiter.js' },
				{ startIndex: 5, type: 'number.js' },
				{ startIndex: 6, type: 'delimiter.parenthesis.js' },
				{ startIndex: 7, type: 'delimiter.js' },
				{ startIndex: 8, type: 'number.js' },
				{ startIndex: 9, type: 'delimiter.js' },
				{ startIndex: 10, type: 'number.js' },
				{ startIndex: 11, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: '{ key: 123 }',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 5, type: 'delimiter.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'number.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: '[1,2,3]',
			tokens: [
				{ startIndex: 0, type: 'delimiter.square.js' },
				{ startIndex: 1, type: 'number.js' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: 'number.js' },
				{ startIndex: 4, type: 'delimiter.js' },
				{ startIndex: 5, type: 'number.js' },
				{ startIndex: 6, type: 'delimiter.square.js' }
			]
		}
	],

	[
		{
			line: 'foo(123);',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: 'delimiter.parenthesis.js' },
				{ startIndex: 4, type: 'number.js' },
				{ startIndex: 7, type: 'delimiter.parenthesis.js' },
				{ startIndex: 8, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: '{a:{b:[]}}',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.js' },
				{ startIndex: 1, type: 'identifier.js' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: 'delimiter.bracket.js' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 5, type: 'delimiter.js' },
				{ startIndex: 6, type: 'delimiter.square.js' },
				{ startIndex: 8, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'x = "[{()}]"',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'string.js' }
			]
		}
	],

	[
		{
			line: 'test ? 1 : 2',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'delimiter.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'number.js' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'number.js' }
			]
		}
	],

	[
		{
			line: 'couldBeNullish ?? 1',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'number.js' }
			]
		}
	],

	[
		{
			line: "`${5 + 'x' + 3}a${4}`",
			tokens: [
				{ startIndex: 0, type: 'string.js' },
				{ startIndex: 1, type: 'delimiter.bracket.js' },
				{ startIndex: 3, type: 'number.js' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'delimiter.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'string.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.js' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'number.js' },
				{ startIndex: 14, type: 'delimiter.bracket.js' },
				{ startIndex: 15, type: 'string.js' },
				{ startIndex: 16, type: 'delimiter.bracket.js' },
				{ startIndex: 18, type: 'number.js' },
				{ startIndex: 19, type: 'delimiter.bracket.js' },
				{ startIndex: 20, type: 'string.js' }
			]
		}
	],

	// `get` and `set` are contextual keywords, they are only keywords when
	// they introduce an accessor definition.
	[
		{
			line: "import get from 'lodash/get';",
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'identifier.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'keyword.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'string.js' },
				{ startIndex: 28, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'const id = get(param1, param2);',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'identifier.js' },
				{ startIndex: 14, type: 'delimiter.parenthesis.js' },
				{ startIndex: 15, type: 'identifier.js' },
				{ startIndex: 21, type: 'delimiter.js' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'identifier.js' },
				{ startIndex: 29, type: 'delimiter.parenthesis.js' },
				{ startIndex: 30, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'get value() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 9, type: 'delimiter.parenthesis.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.bracket.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'keyword.js' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'number.js' },
				{ startIndex: 22, type: 'delimiter.js' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'set value(v) { this._v = v; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 9, type: 'delimiter.parenthesis.js' },
				{ startIndex: 10, type: 'identifier.js' },
				{ startIndex: 11, type: 'delimiter.parenthesis.js' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'delimiter.bracket.js' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.js' },
				{ startIndex: 19, type: 'delimiter.js' },
				{ startIndex: 20, type: 'identifier.js' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'delimiter.js' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'identifier.js' },
				{ startIndex: 26, type: 'delimiter.js' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'const o = { get value() { return 1; } };',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'identifier.js' },
				{ startIndex: 21, type: 'delimiter.parenthesis.js' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'delimiter.bracket.js' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'keyword.js' },
				{ startIndex: 32, type: '' },
				{ startIndex: 33, type: 'number.js' },
				{ startIndex: 34, type: 'delimiter.js' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'delimiter.bracket.js' },
				{ startIndex: 37, type: '' },
				{ startIndex: 38, type: 'delimiter.bracket.js' },
				{ startIndex: 39, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'get #value() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 10, type: 'delimiter.parenthesis.js' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'delimiter.bracket.js' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'keyword.js' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'number.js' },
				{ startIndex: 23, type: 'delimiter.js' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'set #value(v) {}',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 10, type: 'delimiter.parenthesis.js' },
				{ startIndex: 11, type: 'identifier.js' },
				{ startIndex: 12, type: 'delimiter.parenthesis.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'get [Symbol.toStringTag]() { return "Box"; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.js' },
				{ startIndex: 5, type: 'type.identifier.js' },
				{ startIndex: 11, type: 'delimiter.js' },
				{ startIndex: 12, type: 'identifier.js' },
				{ startIndex: 23, type: 'delimiter.square.js' },
				{ startIndex: 24, type: 'delimiter.parenthesis.js' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'delimiter.bracket.js' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'keyword.js' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'string.js' },
				{ startIndex: 41, type: 'delimiter.js' },
				{ startIndex: 42, type: '' },
				{ startIndex: 43, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'set [key](v) {}',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.js' },
				{ startIndex: 5, type: 'identifier.js' },
				{ startIndex: 8, type: 'delimiter.square.js' },
				{ startIndex: 9, type: 'delimiter.parenthesis.js' },
				{ startIndex: 10, type: 'identifier.js' },
				{ startIndex: 11, type: 'delimiter.parenthesis.js' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'obj.get();',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: 'delimiter.js' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 7, type: 'delimiter.parenthesis.js' },
				{ startIndex: 9, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'const o = { get() {}, set(v) {} };',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'identifier.js' },
				{ startIndex: 15, type: 'delimiter.parenthesis.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.js' },
				{ startIndex: 20, type: 'delimiter.js' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'identifier.js' },
				{ startIndex: 25, type: 'delimiter.parenthesis.js' },
				{ startIndex: 26, type: 'identifier.js' },
				{ startIndex: 27, type: 'delimiter.parenthesis.js' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'delimiter.bracket.js' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'delimiter.bracket.js' },
				{ startIndex: 33, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'get[0]();',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: 'delimiter.square.js' },
				{ startIndex: 4, type: 'number.js' },
				{ startIndex: 5, type: 'delimiter.square.js' },
				{ startIndex: 6, type: 'delimiter.parenthesis.js' },
				{ startIndex: 8, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'const x = { get: 1 };',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'identifier.js' },
				{ startIndex: 15, type: 'delimiter.js' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'number.js' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.bracket.js' },
				{ startIndex: 20, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'const o = { get "x-y"() { return 1; }, set 0(v) {}, get café() { return 1; } };',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'string.js' },
				{ startIndex: 21, type: 'delimiter.parenthesis.js' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'delimiter.bracket.js' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'keyword.js' },
				{ startIndex: 32, type: '' },
				{ startIndex: 33, type: 'number.js' },
				{ startIndex: 34, type: 'delimiter.js' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'delimiter.bracket.js' },
				{ startIndex: 37, type: 'delimiter.js' },
				{ startIndex: 38, type: '' },
				{ startIndex: 39, type: 'keyword.js' },
				{ startIndex: 42, type: '' },
				{ startIndex: 43, type: 'number.js' },
				{ startIndex: 44, type: 'delimiter.parenthesis.js' },
				{ startIndex: 45, type: 'identifier.js' },
				{ startIndex: 46, type: 'delimiter.parenthesis.js' },
				{ startIndex: 47, type: '' },
				{ startIndex: 48, type: 'delimiter.bracket.js' },
				{ startIndex: 50, type: 'delimiter.js' },
				{ startIndex: 51, type: '' },
				{ startIndex: 52, type: 'keyword.js' },
				{ startIndex: 55, type: '' },
				{ startIndex: 56, type: 'identifier.js' },
				{ startIndex: 60, type: 'delimiter.parenthesis.js' },
				{ startIndex: 62, type: '' },
				{ startIndex: 63, type: 'delimiter.bracket.js' },
				{ startIndex: 64, type: '' },
				{ startIndex: 65, type: 'keyword.js' },
				{ startIndex: 71, type: '' },
				{ startIndex: 72, type: 'number.js' },
				{ startIndex: 73, type: 'delimiter.js' },
				{ startIndex: 74, type: '' },
				{ startIndex: 75, type: 'delimiter.bracket.js' },
				{ startIndex: 76, type: '' },
				{ startIndex: 77, type: 'delimiter.bracket.js' },
				{ startIndex: 78, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'const o = { get "value"() { return 1; }, set "value"(v) {} };',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'string.js' },
				{ startIndex: 23, type: 'delimiter.parenthesis.js' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'delimiter.bracket.js' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'keyword.js' },
				{ startIndex: 34, type: '' },
				{ startIndex: 35, type: 'number.js' },
				{ startIndex: 36, type: 'delimiter.js' },
				{ startIndex: 37, type: '' },
				{ startIndex: 38, type: 'delimiter.bracket.js' },
				{ startIndex: 39, type: 'delimiter.js' },
				{ startIndex: 40, type: '' },
				{ startIndex: 41, type: 'keyword.js' },
				{ startIndex: 44, type: '' },
				{ startIndex: 45, type: 'string.js' },
				{ startIndex: 52, type: 'delimiter.parenthesis.js' },
				{ startIndex: 53, type: 'identifier.js' },
				{ startIndex: 54, type: 'delimiter.parenthesis.js' },
				{ startIndex: 55, type: '' },
				{ startIndex: 56, type: 'delimiter.bracket.js' },
				{ startIndex: 58, type: '' },
				{ startIndex: 59, type: 'delimiter.bracket.js' },
				{ startIndex: 60, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'const o = { get 0() { return 1; }, set 0(v) {} };',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'number.js' },
				{ startIndex: 17, type: 'delimiter.parenthesis.js' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'delimiter.bracket.js' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'keyword.js' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'number.js' },
				{ startIndex: 30, type: 'delimiter.js' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'delimiter.bracket.js' },
				{ startIndex: 33, type: 'delimiter.js' },
				{ startIndex: 34, type: '' },
				{ startIndex: 35, type: 'keyword.js' },
				{ startIndex: 38, type: '' },
				{ startIndex: 39, type: 'number.js' },
				{ startIndex: 40, type: 'delimiter.parenthesis.js' },
				{ startIndex: 41, type: 'identifier.js' },
				{ startIndex: 42, type: 'delimiter.parenthesis.js' },
				{ startIndex: 43, type: '' },
				{ startIndex: 44, type: 'delimiter.bracket.js' },
				{ startIndex: 46, type: '' },
				{ startIndex: 47, type: 'delimiter.bracket.js' },
				{ startIndex: 48, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'get [0]();',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.js' },
				{ startIndex: 5, type: 'number.js' },
				{ startIndex: 6, type: 'delimiter.square.js' },
				{ startIndex: 7, type: 'delimiter.parenthesis.js' },
				{ startIndex: 9, type: 'delimiter.js' }
			]
		}
	],

	[
		{
			line: 'class A { get[0]() { return 1; } }',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.js' },
				{ startIndex: 13, type: 'delimiter.square.js' },
				{ startIndex: 14, type: 'number.js' },
				{ startIndex: 15, type: 'delimiter.square.js' },
				{ startIndex: 16, type: 'delimiter.parenthesis.js' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.bracket.js' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'keyword.js' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'number.js' },
				{ startIndex: 29, type: 'delimiter.js' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'delimiter.bracket.js' },
				{ startIndex: 32, type: '' },
				{ startIndex: 33, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'class B { get [0]() { return 1; } }',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.square.js' },
				{ startIndex: 15, type: 'number.js' },
				{ startIndex: 16, type: 'delimiter.square.js' },
				{ startIndex: 17, type: 'delimiter.parenthesis.js' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'delimiter.bracket.js' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'keyword.js' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'number.js' },
				{ startIndex: 30, type: 'delimiter.js' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'delimiter.bracket.js' },
				{ startIndex: 33, type: '' },
				{ startIndex: 34, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'class C { get#value() { return 1; } }',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.js' },
				{ startIndex: 13, type: 'identifier.js' },
				{ startIndex: 19, type: 'delimiter.parenthesis.js' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'delimiter.bracket.js' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'keyword.js' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'number.js' },
				{ startIndex: 32, type: 'delimiter.js' },
				{ startIndex: 33, type: '' },
				{ startIndex: 34, type: 'delimiter.bracket.js' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'get /* note */ value() {}',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'comment.js' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'identifier.js' },
				{ startIndex: 20, type: 'delimiter.parenthesis.js' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'get value /* note */ () {}',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'comment.js' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'delimiter.parenthesis.js' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'delimiter.bracket.js' }
			]
		}
	],

	// A bare `get` at the end of a line is not enough to distinguish an
	// accessor header from an ordinary identifier.
	[
		{
			line: 'get',
			tokens: [{ startIndex: 0, type: 'identifier.js' }]
		},
		{
			line: 'value() {}',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 5, type: 'delimiter.parenthesis.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'get value',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' }
			]
		},
		{
			line: '() {}',
			tokens: [
				{ startIndex: 0, type: 'delimiter.parenthesis.js' },
				{ startIndex: 2, type: '' },
				{ startIndex: 3, type: 'delimiter.bracket.js' }
			]
		}
	],

	// A trailing comment does not supply the missing property name.
	[
		{
			line: 'get /* note */',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'comment.js' }
			]
		},
		{
			line: 'value() {}',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 5, type: 'delimiter.parenthesis.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'get value /* note */',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'comment.js' }
			]
		},
		{
			line: '() {}',
			tokens: [
				{ startIndex: 0, type: 'delimiter.parenthesis.js' },
				{ startIndex: 2, type: '' },
				{ startIndex: 3, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'get[key]() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: 'delimiter.square.js' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 7, type: 'delimiter.square.js' },
				{ startIndex: 8, type: 'delimiter.parenthesis.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.bracket.js' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'keyword.js' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'number.js' },
				{ startIndex: 21, type: 'delimiter.js' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'get [keys[0]]() { return 1; }',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.js' },
				{ startIndex: 5, type: 'identifier.js' },
				{ startIndex: 9, type: 'delimiter.square.js' },
				{ startIndex: 10, type: 'number.js' },
				{ startIndex: 11, type: 'delimiter.square.js' },
				{ startIndex: 13, type: 'delimiter.parenthesis.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'delimiter.bracket.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'keyword.js' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'number.js' },
				{ startIndex: 26, type: 'delimiter.js' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'delimiter.bracket.js' }
			]
		}
	],

	[
		{
			line: 'get [keys[0]]();',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.js' },
				{ startIndex: 5, type: 'identifier.js' },
				{ startIndex: 9, type: 'delimiter.square.js' },
				{ startIndex: 10, type: 'number.js' },
				{ startIndex: 11, type: 'delimiter.square.js' },
				{ startIndex: 13, type: 'delimiter.parenthesis.js' },
				{ startIndex: 15, type: 'delimiter.js' }
			]
		}
	],

	// Member-boundary, computed-accessor and negative regressions.

	// Computed accessor body on the same line.
	[
		{
			line: 'const o = { get [key]() { return "C"; } };',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'delimiter.square.js' },
				{ startIndex: 17, type: 'identifier.js' },
				{ startIndex: 20, type: 'delimiter.square.js' },
				{ startIndex: 21, type: 'delimiter.parenthesis.js' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'delimiter.bracket.js' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'keyword.js' },
				{ startIndex: 32, type: '' },
				{ startIndex: 33, type: 'string.js' },
				{ startIndex: 36, type: 'delimiter.js' },
				{ startIndex: 37, type: '' },
				{ startIndex: 38, type: 'delimiter.bracket.js' },
				{ startIndex: 39, type: '' },
				{ startIndex: 40, type: 'delimiter.bracket.js' },
				{ startIndex: 41, type: 'delimiter.js' }
			]
		}
	],

	// Computed accessor header whose body starts on the next line.
	[
		{
			line: 'class C { get [key]()',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.square.js' },
				{ startIndex: 15, type: 'identifier.js' },
				{ startIndex: 18, type: 'delimiter.square.js' },
				{ startIndex: 19, type: 'delimiter.parenthesis.js' }
			]
		},
		{
			line: '{',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.js' }]
		}
	],

	// Indexed call with a comment before the call parentheses is not an accessor.
	[
		{
			line: 'get[0] /* note */ ();',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: 'delimiter.square.js' },
				{ startIndex: 4, type: 'number.js' },
				{ startIndex: 5, type: 'delimiter.square.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'comment.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.parenthesis.js' },
				{ startIndex: 20, type: 'delimiter.js' }
			]
		}
	],

	// Call with a comment before the parentheses is not an accessor.
	[
		{
			line: 'get /* note */ (arg);',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'comment.js' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.parenthesis.js' },
				{ startIndex: 16, type: 'identifier.js' },
				{ startIndex: 19, type: 'delimiter.parenthesis.js' },
				{ startIndex: 20, type: 'delimiter.js' }
			]
		}
	],

	// A bare `get` in an expression is not a member declaration.
	[
		{
			line: 'const fn = get',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'identifier.js' }
			]
		}
	],

	// A bare `get[0]` in an expression is not a member declaration.
	[
		{
			line: 'const first = get[0]',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'identifier.js' },
				{ startIndex: 17, type: 'delimiter.square.js' },
				{ startIndex: 18, type: 'number.js' },
				{ startIndex: 19, type: 'delimiter.square.js' }
			]
		}
	],

	// Imports are not member declarations; `get` and `set` stay identifiers.
	[
		{
			line: 'import {',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '  get,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 5, type: 'delimiter.js' }
			]
		},
		{
			line: '  set',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' }
			]
		},
		{
			line: "} from 'x';",
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'keyword.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'string.js' },
				{ startIndex: 10, type: 'delimiter.js' }
			]
		}
	],

	// `instanceof` after `get` is an operator, not an accessor name.
	[
		{
			line: 'get instanceof(Foo);',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'keyword.js' },
				{ startIndex: 14, type: 'delimiter.parenthesis.js' },
				{ startIndex: 15, type: 'type.identifier.js' },
				{ startIndex: 18, type: 'delimiter.parenthesis.js' },
				{ startIndex: 19, type: 'delimiter.js' }
			]
		}
	],

	// A computed call in a ternary is not a signature-only accessor.
	[
		{
			line: 'const x = flag ? get[0]() : fallback;',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'identifier.js' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.js' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'identifier.js' },
				{ startIndex: 20, type: 'delimiter.square.js' },
				{ startIndex: 21, type: 'number.js' },
				{ startIndex: 22, type: 'delimiter.square.js' },
				{ startIndex: 23, type: 'delimiter.parenthesis.js' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'delimiter.js' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'identifier.js' },
				{ startIndex: 36, type: 'delimiter.js' }
			]
		}
	],

	// Indented computed setter whose parameter list continues on the next line.
	[
		{
			line: 'class C {',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '  set [key](',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.js' },
				{ startIndex: 7, type: 'identifier.js' },
				{ startIndex: 10, type: 'delimiter.square.js' },
				{ startIndex: 11, type: 'delimiter.parenthesis.js' }
			]
		},
		{
			line: '    value,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 9, type: 'delimiter.js' }
			]
		},
		{
			line: '  ) {',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.parenthesis.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '    this._value = value;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'keyword.js' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: 'identifier.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'delimiter.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'identifier.js' },
				{ startIndex: 23, type: 'delimiter.js' }
			]
		},
		{
			line: '  }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.js' }]
		}
	],

	// A computed accessor inside an object literal whose body starts on the next
	// line is outside the member-context scope; `get` stays an identifier.
	[
		{
			line: 'const o = {',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '  get [key]()',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.js' },
				{ startIndex: 7, type: 'identifier.js' },
				{ startIndex: 10, type: 'delimiter.square.js' },
				{ startIndex: 11, type: 'delimiter.parenthesis.js' }
			]
		},
		{
			line: '  {',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '    return 1;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'keyword.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'number.js' },
				{ startIndex: 12, type: 'delimiter.js' }
			]
		},
		{
			line: '  }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '};',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.js' },
				{ startIndex: 1, type: 'delimiter.js' }
			]
		}
	],

	// Export specifier list; `get` and `set` stay identifiers.
	[
		{
			line: 'export { get, set };',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.bracket.js' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'identifier.js' },
				{ startIndex: 12, type: 'delimiter.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'identifier.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.js' },
				{ startIndex: 19, type: 'delimiter.js' }
			]
		}
	],

	// Import specifier list; `get` and `set` stay identifiers.
	[
		{
			line: "import { get, set } from 'x';",
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.bracket.js' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'identifier.js' },
				{ startIndex: 12, type: 'delimiter.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'identifier.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.js' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'keyword.js' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'string.js' },
				{ startIndex: 28, type: 'delimiter.js' }
			]
		}
	],

	// Repeated comments between the accessor keyword and its name stay deterministic.
	[
		{
			line: 'const o = { get /* a */ /* b */ /* c */ value /* d */ () { return 1; } };',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.bracket.js' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'keyword.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'comment.js' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'comment.js' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'comment.js' },
				{ startIndex: 39, type: '' },
				{ startIndex: 40, type: 'identifier.js' },
				{ startIndex: 45, type: '' },
				{ startIndex: 46, type: 'comment.js' },
				{ startIndex: 53, type: '' },
				{ startIndex: 54, type: 'delimiter.parenthesis.js' },
				{ startIndex: 56, type: '' },
				{ startIndex: 57, type: 'delimiter.bracket.js' },
				{ startIndex: 58, type: '' },
				{ startIndex: 59, type: 'keyword.js' },
				{ startIndex: 65, type: '' },
				{ startIndex: 66, type: 'number.js' },
				{ startIndex: 67, type: 'delimiter.js' },
				{ startIndex: 68, type: '' },
				{ startIndex: 69, type: 'delimiter.bracket.js' },
				{ startIndex: 70, type: '' },
				{ startIndex: 71, type: 'delimiter.bracket.js' },
				{ startIndex: 72, type: 'delimiter.js' }
			]
		}
	],

	// A semicolonless indexed call is not an accessor header.
	[
		{
			line: 'get[0]()',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 3, type: 'delimiter.square.js' },
				{ startIndex: 4, type: 'number.js' },
				{ startIndex: 5, type: 'delimiter.square.js' },
				{ startIndex: 6, type: 'delimiter.parenthesis.js' }
			]
		}
	],

	// A multiline ternary continuation is not an accessor declaration.
	[
		{
			line: 'const x = flag ?',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'identifier.js' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.js' }
			]
		},
		{
			line: '  get[0]() : fallback;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 5, type: 'delimiter.square.js' },
				{ startIndex: 6, type: 'number.js' },
				{ startIndex: 7, type: 'delimiter.square.js' },
				{ startIndex: 8, type: 'delimiter.parenthesis.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.js' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.js' },
				{ startIndex: 21, type: 'delimiter.js' }
			]
		}
	],

	// The final identifier in a multiline argument list is not an accessor.
	[
		{
			line: 'consume(',
			tokens: [
				{ startIndex: 0, type: 'identifier.js' },
				{ startIndex: 7, type: 'delimiter.parenthesis.js' }
			]
		},
		{
			line: '  get,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 5, type: 'delimiter.js' }
			]
		},
		{
			line: '  set',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' }
			]
		},
		{
			line: ');',
			tokens: [
				{ startIndex: 0, type: 'delimiter.parenthesis.js' },
				{ startIndex: 1, type: 'delimiter.js' }
			]
		}
	],

	// Shorthand destructuring bindings named get and set stay identifiers.
	[
		{
			line: 'const { get, set } = obj;',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.bracket.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.js' },
				{ startIndex: 11, type: 'delimiter.js' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.js' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'delimiter.bracket.js' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.js' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'identifier.js' },
				{ startIndex: 24, type: 'delimiter.js' }
			]
		}
	],

	// A compact import specifier list with a final set stays identifiers.
	[
		{
			line: 'import{',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 6, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '  get,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 5, type: 'delimiter.js' }
			]
		},
		{
			line: '  set',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' }
			]
		},
		{
			line: '} from "x";',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'keyword.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'string.js' },
				{ startIndex: 10, type: 'delimiter.js' }
			]
		}
	],

	// A commented import specifier list stays identifiers.
	[
		{
			line: 'import /* note */ { get, set } from "x";',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'comment.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.js' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.js' },
				{ startIndex: 23, type: 'delimiter.js' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'identifier.js' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'delimiter.bracket.js' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'keyword.js' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'string.js' },
				{ startIndex: 39, type: 'delimiter.js' }
			]
		}
	],

	// An import clause whose brace starts on the next line stays identifiers.
	[
		{
			line: 'import',
			tokens: [{ startIndex: 0, type: 'keyword.js' }]
		},
		{
			line: '{ get, set } from "x";',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 5, type: 'delimiter.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'identifier.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.bracket.js' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'keyword.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'string.js' },
				{ startIndex: 21, type: 'delimiter.js' }
			]
		}
	],

	// A compact export specifier list with a final set stays identifiers.
	[
		{
			line: 'export{',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 6, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '  get,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 5, type: 'delimiter.js' }
			]
		},
		{
			line: '  set',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' }
			]
		},
		{
			line: '};',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.js' },
				{ startIndex: 1, type: 'delimiter.js' }
			]
		}
	],

	// A commented export specifier list stays identifiers.
	[
		{
			line: 'export /* note */ { get, set };',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'comment.js' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.bracket.js' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.js' },
				{ startIndex: 23, type: 'delimiter.js' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'identifier.js' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'delimiter.bracket.js' },
				{ startIndex: 30, type: 'delimiter.js' }
			]
		}
	],

	// An export clause whose brace starts on the next line stays identifiers.
	[
		{
			line: 'export',
			tokens: [{ startIndex: 0, type: 'keyword.js' }]
		},
		{
			line: '{ get, set };',
			tokens: [
				{ startIndex: 0, type: 'delimiter.bracket.js' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 5, type: 'delimiter.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'identifier.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.bracket.js' },
				{ startIndex: 12, type: 'delimiter.js' }
			]
		}
	],

	// A noncomputed accessor inside a template interpolation is recognized.
	[
		{
			line: 'const a = `${({ get value() { return 1; } }).value}`;',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'string.js' },
				{ startIndex: 11, type: 'delimiter.bracket.js' },
				{ startIndex: 13, type: 'delimiter.parenthesis.js' },
				{ startIndex: 14, type: 'delimiter.bracket.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'keyword.js' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.js' },
				{ startIndex: 25, type: 'delimiter.parenthesis.js' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'delimiter.bracket.js' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'keyword.js' },
				{ startIndex: 36, type: '' },
				{ startIndex: 37, type: 'number.js' },
				{ startIndex: 38, type: 'delimiter.js' },
				{ startIndex: 39, type: '' },
				{ startIndex: 40, type: 'delimiter.bracket.js' },
				{ startIndex: 41, type: '' },
				{ startIndex: 42, type: 'delimiter.bracket.js' },
				{ startIndex: 43, type: 'delimiter.parenthesis.js' },
				{ startIndex: 44, type: 'delimiter.js' },
				{ startIndex: 45, type: 'identifier.js' },
				{ startIndex: 50, type: 'delimiter.bracket.js' },
				{ startIndex: 51, type: 'string.js' },
				{ startIndex: 52, type: 'delimiter.js' }
			]
		}
	],

	// A computed accessor with a same-line body inside a template interpolation is recognized.
	[
		{
			line: 'const b = `${({ get [key]() { return 1; } }).value}`;',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.js' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'string.js' },
				{ startIndex: 11, type: 'delimiter.bracket.js' },
				{ startIndex: 13, type: 'delimiter.parenthesis.js' },
				{ startIndex: 14, type: 'delimiter.bracket.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'keyword.js' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'delimiter.square.js' },
				{ startIndex: 21, type: 'identifier.js' },
				{ startIndex: 24, type: 'delimiter.square.js' },
				{ startIndex: 25, type: 'delimiter.parenthesis.js' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'delimiter.bracket.js' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'keyword.js' },
				{ startIndex: 36, type: '' },
				{ startIndex: 37, type: 'number.js' },
				{ startIndex: 38, type: 'delimiter.js' },
				{ startIndex: 39, type: '' },
				{ startIndex: 40, type: 'delimiter.bracket.js' },
				{ startIndex: 41, type: '' },
				{ startIndex: 42, type: 'delimiter.bracket.js' },
				{ startIndex: 43, type: 'delimiter.parenthesis.js' },
				{ startIndex: 44, type: 'delimiter.js' },
				{ startIndex: 45, type: 'identifier.js' },
				{ startIndex: 50, type: 'delimiter.bracket.js' },
				{ startIndex: 51, type: 'string.js' },
				{ startIndex: 52, type: 'delimiter.js' }
			]
		}
	],

	// A modifier-prefixed accessor with the body on the next line is recognized at member level.
	[
		{
			line: 'class C {',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '  static get value()',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.js' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'keyword.js' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.js' },
				{ startIndex: 18, type: 'delimiter.parenthesis.js' }
			]
		},
		{
			line: '  { return 1; }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'keyword.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'number.js' },
				{ startIndex: 12, type: 'delimiter.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '  static get [key]()',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.js' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'keyword.js' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'delimiter.square.js' },
				{ startIndex: 14, type: 'identifier.js' },
				{ startIndex: 17, type: 'delimiter.square.js' },
				{ startIndex: 18, type: 'delimiter.parenthesis.js' }
			]
		},
		{
			line: '  { return 2; }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.bracket.js' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'keyword.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'number.js' },
				{ startIndex: 12, type: 'delimiter.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.js' }]
		}
	],

	// Multiline member initializers keep get/set calls as identifiers without hiding member declarations.
	[
		{
			line: 'class C {',
			tokens: [
				{ startIndex: 0, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'type.identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '  flag = condition ?',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.js' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'identifier.js' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.js' }
			]
		},
		{
			line: '    get[0]() : fallback;',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 7, type: 'delimiter.square.js' },
				{ startIndex: 8, type: 'number.js' },
				{ startIndex: 9, type: 'delimiter.square.js' },
				{ startIndex: 10, type: 'delimiter.parenthesis.js' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'delimiter.js' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'identifier.js' },
				{ startIndex: 23, type: 'delimiter.js' }
			]
		},
		{
			line: '  list =',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'delimiter.js' }
			]
		},
		{
			line: '  [',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.square.js' }
			]
		},
		{
			line: '    get [key](),',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.square.js' },
				{ startIndex: 9, type: 'identifier.js' },
				{ startIndex: 12, type: 'delimiter.square.js' },
				{ startIndex: 13, type: 'delimiter.parenthesis.js' },
				{ startIndex: 15, type: 'delimiter.js' }
			]
		},
		{
			line: '    other',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.js' }
			]
		},
		{
			line: '  ];',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.square.js' },
				{ startIndex: 3, type: 'delimiter.js' }
			]
		},
		{
			line: '  result = compute(',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'identifier.js' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.js' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'identifier.js' },
				{ startIndex: 18, type: 'delimiter.parenthesis.js' }
			]
		},
		{
			line: '    get,',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.js' },
				{ startIndex: 7, type: 'delimiter.js' }
			]
		},
		{
			line: '    set',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 4, type: 'identifier.js' }
			]
		},
		{
			line: '  );',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'delimiter.parenthesis.js' },
				{ startIndex: 3, type: 'delimiter.js' }
			]
		},
		{
			line: '  get [key]() { return 1; }',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.js' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.square.js' },
				{ startIndex: 7, type: 'identifier.js' },
				{ startIndex: 10, type: 'delimiter.square.js' },
				{ startIndex: 11, type: 'delimiter.parenthesis.js' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.bracket.js' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'keyword.js' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'number.js' },
				{ startIndex: 24, type: 'delimiter.js' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'delimiter.bracket.js' }
			]
		},
		{
			line: '}',
			tokens: [{ startIndex: 0, type: 'delimiter.bracket.js' }]
		}
	]
]);
