/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { strict as assert } from 'assert';
import { test } from 'node:test';
import { editor } from '../../../editor';
import { loadLanguage } from '../_.contribution';
import { testTokenization } from '../test/testRunner';

testTokenization('scilab', [
	[
		{
			line: "x = A' + b'';",
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.scilab' },
				{ startIndex: 5, type: 'operator.scilab' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'operator.scilab' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'identifier.scilab' },
				{ startIndex: 10, type: 'operator.scilab' },
				{ startIndex: 12, type: 'delimiter.scilab' }
			]
		}
	],

	[
		{
			line: 's = \'it\'\'s\' + "a""b";',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'string.scilab' },
				{ startIndex: 7, type: 'string.escape.scilab' },
				{ startIndex: 9, type: 'string.scilab' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'operator.scilab' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'string.scilab' },
				{ startIndex: 16, type: 'string.escape.scilab' },
				{ startIndex: 18, type: 'string.scilab' },
				{ startIndex: 20, type: 'delimiter.scilab' }
			]
		}
	],

	[
		{
			line: 'if %t then disp(%pi), end',
			tokens: [
				{ startIndex: 0, type: 'keyword.scilab' },
				{ startIndex: 2, type: '' },
				{ startIndex: 3, type: 'constant.scilab' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'keyword.scilab' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'predefined.scilab' },
				{ startIndex: 15, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 16, type: 'constant.scilab' },
				{ startIndex: 19, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 20, type: 'delimiter.scilab' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'keyword.scilab' }
			]
		}
	],

	[
		{
			line: 'function y = f(a) // c',
			tokens: [
				{ startIndex: 0, type: 'keyword.scilab' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'identifier.scilab' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'operator.scilab' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.scilab' },
				{ startIndex: 14, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 15, type: 'identifier.scilab' },
				{ startIndex: 16, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'comment.scilab' }
			]
		}
	],

	[
		{
			line: '/* multi',
			tokens: [{ startIndex: 0, type: 'comment.scilab' }]
		},
		{
			line: "line */ z = 1.5e-3 .* [1 2]';",
			tokens: [
				{ startIndex: 0, type: 'comment.scilab' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.scilab' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'operator.scilab' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'number.scilab' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'operator.scilab' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'delimiter.square.scilab' },
				{ startIndex: 23, type: 'number.scilab' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'number.scilab' },
				{ startIndex: 26, type: 'delimiter.square.scilab' },
				{ startIndex: 27, type: 'operator.scilab' },
				{ startIndex: 28, type: 'delimiter.scilab' }
			]
		}
	],

	[
		{
			// text after the dots is not a continuation (Scilab's LINEBREAK state only allows
			// whitespace or a comment there), so the dots are delimiters
			line: 'a = 1 ... cont',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.scilab' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.scilab' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'identifier.scilab' }
			]
		}
	],

	[
		{
			line: "foo(2)' ; y = 0x1F",
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 3, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 4, type: 'number.scilab' },
				{ startIndex: 5, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 6, type: 'operator.scilab' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.scilab' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'identifier.scilab' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'operator.scilab' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'number.hex.scilab' }
			]
		}
	],
	// a `...` continuation does not swallow a block comment that opens after it
	[
		{
			line: 'x = 1 + ... /* note',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.scilab' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'operator.scilab' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'comment.scilab' }
			]
		},
		{
			line: 'still a comment */',
			tokens: [{ startIndex: 0, type: 'comment.scilab' }]
		},
		{
			line: '2;',
			tokens: [
				{ startIndex: 0, type: 'number.scilab' },
				{ startIndex: 1, type: 'delimiter.scilab' }
			]
		}
	],

	// two dots are a continuation too
	[
		{
			line: 'a = 1 .. cont',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.scilab' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.scilab' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'identifier.scilab' }
			]
		}
	],

	// operators are matched one by one, so =- , =/* and =.5 do not fuse
	[
		{
			line: 'x=-1 + .5 + x=/*note*/1',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: 'operator.scilab' },
				{ startIndex: 3, type: 'number.scilab' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'operator.scilab' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'number.scilab' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'operator.scilab' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'identifier.scilab' },
				{ startIndex: 13, type: 'operator.scilab' },
				{ startIndex: 14, type: 'comment.scilab' },
				{ startIndex: 22, type: 'number.scilab' }
			]
		}
	],

	// a dot that starts a dotted operator or a continuation is not part of the number
	[
		{
			line: '2.*x 1...//c',
			tokens: [
				{ startIndex: 0, type: 'number.scilab' },
				{ startIndex: 1, type: 'operator.scilab' },
				{ startIndex: 3, type: 'identifier.scilab' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'number.scilab' },
				{ startIndex: 6, type: 'comment.scilab' }
			]
		}
	],

	// a non-ASCII identifier followed by a quote is a transpose, and the next statement is code
	[
		{
			line: "y = θ'; disp(y);",
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.scilab' },
				{ startIndex: 5, type: 'operator.scilab' },
				{ startIndex: 6, type: 'delimiter.scilab' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'predefined.scilab' },
				{ startIndex: 12, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 13, type: 'identifier.scilab' },
				{ startIndex: 14, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 15, type: 'delimiter.scilab' }
			]
		}
	],

	// an unterminated string ends with its line
	[
		{
			line: 's = "text',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'string.scilab' }
			]
		},
		{
			line: 'x = 1',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.scilab' }
			]
		}
	],

	// a value at the end of a line does not make a quote at the start of the next line a transpose
	[
		{
			line: 'x = 1',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.scilab' }
			]
		},
		{
			line: "'hello'",
			tokens: [{ startIndex: 0, type: 'string.scilab' }]
		}
	],

	// a name may end in ?, so the quote after it is a transpose
	[
		{
			line: "value? = [1 2]; y = value?'; disp(y);",
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'operator.scilab' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.square.scilab' },
				{ startIndex: 10, type: 'number.scilab' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'number.scilab' },
				{ startIndex: 13, type: 'delimiter.square.scilab' },
				{ startIndex: 14, type: 'delimiter.scilab' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'identifier.scilab' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'operator.scilab' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.scilab' },
				{ startIndex: 26, type: 'operator.scilab' },
				{ startIndex: 27, type: 'delimiter.scilab' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'predefined.scilab' },
				{ startIndex: 33, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 34, type: 'identifier.scilab' },
				{ startIndex: 35, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 36, type: 'delimiter.scilab' }
			]
		}
	],

	// `cd ..` is a path argument: the dots are not a continuation, so disp runs as code
	[
		{
			line: 'cd ..; disp(pwd());',
			tokens: [
				{ startIndex: 0, type: 'predefined.scilab' },
				{ startIndex: 2, type: '' },
				{ startIndex: 3, type: 'delimiter.scilab' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'predefined.scilab' },
				{ startIndex: 11, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 12, type: 'predefined.scilab' },
				{ startIndex: 15, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 18, type: 'delimiter.scilab' }
			]
		}
	],

	// `"'` inside a double-quoted string is a literal apostrophe (scanscilab.ll), not the end of the string
	[
		{
			line: 's = "don"\'t"; disp(s);',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'string.scilab' },
				{ startIndex: 8, type: 'string.escape.scilab' },
				{ startIndex: 10, type: 'string.scilab' },
				{ startIndex: 12, type: 'delimiter.scilab' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'predefined.scilab' },
				{ startIndex: 18, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 19, type: 'identifier.scilab' },
				{ startIndex: 20, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 21, type: 'delimiter.scilab' }
			]
		}
	],

	// a quote at the start of the line after a continuation that followed a value is a transpose
	[
		{
			line: 'x = [A...',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.scilab' },
				{ startIndex: 5, type: 'identifier.scilab' },
				{ startIndex: 6, type: 'comment.scilab' }
			]
		},
		{
			line: "']; disp(x);",
			tokens: [
				{ startIndex: 0, type: 'operator.scilab' },
				{ startIndex: 1, type: 'delimiter.square.scilab' },
				{ startIndex: 2, type: 'delimiter.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'predefined.scilab' },
				{ startIndex: 8, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 9, type: 'identifier.scilab' },
				{ startIndex: 10, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 11, type: 'delimiter.scilab' }
			]
		}
	],

	// `//` ends the line before `/*` is looked for, so a `/*` in a line comment opens no block
	[
		{
			line: 'x = 1 + ... // example: /*',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.scilab' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'operator.scilab' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'comment.scilab' }
			]
		},
		{
			line: '2;',
			tokens: [
				{ startIndex: 0, type: 'number.scilab' },
				{ startIndex: 1, type: 'delimiter.scilab' }
			]
		},
		{
			line: 'disp(x);',
			tokens: [
				{ startIndex: 0, type: 'predefined.scilab' },
				{ startIndex: 4, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 5, type: 'identifier.scilab' },
				{ startIndex: 6, type: 'delimiter.parenthesis.scilab' },
				{ startIndex: 7, type: 'delimiter.scilab' }
			]
		}
	],

	// a block comment opened after the dots spans the next line and closes before 2;
	[
		{
			line: 'x = 1 + ... /* note',
			tokens: [
				{ startIndex: 0, type: 'identifier.scilab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.scilab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.scilab' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'operator.scilab' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'comment.scilab' }
			]
		},
		{
			line: 'still a comment */',
			tokens: [{ startIndex: 0, type: 'comment.scilab' }]
		},
		{
			line: '2;',
			tokens: [
				{ startIndex: 0, type: 'number.scilab' },
				{ startIndex: 1, type: 'delimiter.scilab' }
			]
		}
	]
]);

// Check the review regressions by token at the following statement, not just that tokenization runs.

test('scilab review regressions', async () => {
	await loadLanguage('scilab');
	await new Promise((resolve) => setTimeout(resolve, 0));
	function tokenAt(text: string, line: number, word: string): string {
		const lines = text.split('\n');
		const offset = lines[line].indexOf(word);
		assert.notEqual(offset, -1);
		const tokens = editor.tokenize(text, 'scilab')[line];
		const matching = tokens.filter((token) => token.offset <= offset);
		return matching[matching.length - 1].type;
	}
	assert.deepEqual(
		[
			tokenAt("%data? = [1 2]; y = %data?'; disp(y);", 0, 'disp'),
			tokenAt('cd .. /* parent directory */; disp(pwd());', 0, 'disp'),
			tokenAt('s = "it\'\'"; disp(s);', 0, 'disp'),
			tokenAt('s = \'say ""\'; disp(s);', 0, 'disp'),
			tokenAt("n = 1...\n\n'hello'; disp(n);", 2, "'hello'"),
			tokenAt("n = 1\n...\n'hello'; disp(n);", 2, "'hello'")
		],
		[
			'predefined.scilab',
			'predefined.scilab',
			'predefined.scilab',
			'predefined.scilab',
			'string.scilab',
			'string.scilab'
		]
	);
	assert.equal(tokenAt("y = %data?';", 0, "'"), 'operator.scilab');
	assert.equal(tokenAt('  cd .. /* parent */; disp(pwd());', 0, '..'), 'delimiter.scilab');
	assert.equal(tokenAt('x = 0; cd .. /* parent */; disp(pwd());', 0, 'disp'), 'predefined.scilab');
	assert.equal(tokenAt('x = cd .. // continue\n2;', 0, '..'), 'comment.scilab');
	assert.equal(tokenAt('x = 1 + .. // note\n2;', 1, '2'), 'number.scilab');
	assert.equal(tokenAt("x = [A...\n']; disp(x);", 1, "'"), 'operator.scilab');
	assert.equal(tokenAt("x = [A...\n...\n']; disp(x);", 2, "'"), 'operator.scilab');
	assert.equal(tokenAt("x = [A...\n... // note\n']; disp(x);", 2, 'disp'), 'predefined.scilab');
	assert.equal(tokenAt('s = "it\'\'"; disp(s);', 0, "''"), 'string.escape.scilab');
	assert.equal(tokenAt('s = \'say ""\'; disp(s);', 0, '""'), 'string.escape.scilab');
});
