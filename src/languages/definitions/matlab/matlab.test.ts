/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as assert from 'assert';
import { test } from 'node:test';
import { editor, Uri } from '../../../editor';
import { testTokenization } from '../test/testRunner';

testTokenization('matlab', [
	// a quote after a value is a transpose, any other quote starts a string
	[
		{
			line: "x = [a' 'it''s', b(end)'];",
			tokens: [
				{ startIndex: 0, type: 'identifier.matlab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.matlab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.matlab' },
				{ startIndex: 5, type: 'identifier.matlab' },
				{ startIndex: 6, type: 'operator.matlab' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'string.matlab' },
				{ startIndex: 11, type: 'string.escape.matlab' },
				{ startIndex: 13, type: 'string.matlab' },
				{ startIndex: 15, type: 'delimiter.matlab' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'identifier.matlab' },
				{ startIndex: 18, type: 'delimiter.parenthesis.matlab' },
				{ startIndex: 19, type: 'keyword.matlab' },
				{ startIndex: 22, type: 'delimiter.parenthesis.matlab' },
				{ startIndex: 23, type: 'operator.matlab' },
				{ startIndex: 24, type: 'delimiter.square.matlab' },
				{ startIndex: 25, type: 'delimiter.matlab' }
			]
		},
		{
			line: "case'a'",
			tokens: [
				{ startIndex: 0, type: 'keyword.matlab' },
				{ startIndex: 4, type: 'string.matlab' }
			]
		}
	],

	// double-quoted strings, and a comment character inside a string
	[
		{
			line: 'disp("5% ""off""") % done',
			tokens: [
				{ startIndex: 0, type: 'predefined.matlab' },
				{ startIndex: 4, type: 'delimiter.parenthesis.matlab' },
				{ startIndex: 5, type: 'string.matlab' },
				{ startIndex: 9, type: 'string.escape.matlab' },
				{ startIndex: 11, type: 'string.matlab' },
				{ startIndex: 14, type: 'string.escape.matlab' },
				{ startIndex: 16, type: 'string.matlab' },
				{ startIndex: 17, type: 'delimiter.parenthesis.matlab' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'comment.matlab' }
			]
		}
	],

	// an unterminated string ends with its line
	[
		{
			line: "'abc''",
			tokens: [{ startIndex: 0, type: 'string.invalid.matlab' }]
		},
		{
			line: '"abc',
			tokens: [{ startIndex: 0, type: 'string.invalid.matlab' }]
		},
		{
			line: 'pi',
			tokens: [{ startIndex: 0, type: 'constant.matlab' }]
		}
	],

	// block comments nest, and their delimiters have to be alone on the line
	[
		{
			line: '%{ line comment',
			tokens: [{ startIndex: 0, type: 'comment.matlab' }]
		},
		{
			line: '  %{',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'comment.matlab' }
			]
		},
		{
			line: '%{',
			tokens: [{ startIndex: 0, type: 'comment.matlab' }]
		},
		{
			line: '',
			tokens: []
		},
		{
			line: '%}',
			tokens: [{ startIndex: 0, type: 'comment.matlab' }]
		},
		{
			line: 'x %}',
			tokens: [{ startIndex: 0, type: 'comment.matlab' }]
		},
		{
			line: '  %}',
			tokens: [{ startIndex: 0, type: 'comment.matlab' }]
		},
		{
			line: 'x',
			tokens: [{ startIndex: 0, type: 'identifier.matlab' }]
		}
	],

	// numbers do not take the dot of an operator or of a continuation
	[
		{
			line: "2.*3.' 1.5e-3i .5 0xFFu8 0b101 1...x",
			tokens: [
				{ startIndex: 0, type: 'number.matlab' },
				{ startIndex: 1, type: 'operator.matlab' },
				{ startIndex: 3, type: 'number.matlab' },
				{ startIndex: 4, type: 'operator.matlab' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'number.matlab' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'number.matlab' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'number.hex.matlab' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'number.binary.matlab' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'number.matlab' },
				{ startIndex: 32, type: 'comment.matlab' }
			]
		},
		{
			line: "'a'",
			tokens: [{ startIndex: 0, type: 'string.matlab' }]
		}
	],

	// member names are not keywords or functions
	[
		{
			line: "f = @(s) s.size' ~= s.end;",
			tokens: [
				{ startIndex: 0, type: 'identifier.matlab' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.matlab' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'operator.matlab' },
				{ startIndex: 5, type: 'delimiter.parenthesis.matlab' },
				{ startIndex: 6, type: 'identifier.matlab' },
				{ startIndex: 7, type: 'delimiter.parenthesis.matlab' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'identifier.matlab' },
				{ startIndex: 10, type: 'delimiter.matlab' },
				{ startIndex: 11, type: 'identifier.matlab' },
				{ startIndex: 15, type: 'operator.matlab' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'operator.matlab' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.matlab' },
				{ startIndex: 21, type: 'delimiter.matlab' },
				{ startIndex: 22, type: 'identifier.matlab' },
				{ startIndex: 25, type: 'delimiter.matlab' }
			]
		}
	],

	// class and function block names are keywords only where they open a block
	[
		{
			line: 'properties (Constant) % c',
			tokens: [
				{ startIndex: 0, type: 'keyword.matlab' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.parenthesis.matlab' },
				{ startIndex: 12, type: 'identifier.matlab' },
				{ startIndex: 20, type: 'delimiter.parenthesis.matlab' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'comment.matlab' }
			]
		},
		{
			line: 'events(1) = 3',
			tokens: [
				{ startIndex: 0, type: 'identifier.matlab' },
				{ startIndex: 6, type: 'delimiter.parenthesis.matlab' },
				{ startIndex: 7, type: 'number.matlab' },
				{ startIndex: 8, type: 'delimiter.parenthesis.matlab' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'operator.matlab' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'number.matlab' }
			]
		}
	],

	// shell escape
	[
		{
			line: "!echo it's",
			tokens: [{ startIndex: 0, type: 'metatag.matlab' }]
		}
	]
]);

test('.m files still resolve to Objective-C', () => {
	const model = editor.createModel('', undefined, Uri.parse('file:///main.m'));
	assert.strictEqual(model.getLanguageId(), 'objective-c');
	model.dispose();
});
