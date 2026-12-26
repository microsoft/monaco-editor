/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { testTokenization } from '../test/testRunner';

testTokenization('julia', [
	[
		{
			line: 'a = 1',
			tokens: [
				{ startIndex: 0, type: 'identifier.julia' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'source.julia' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'number.julia' }
			]
		}
	],

	[
		{
			line: 'b(c) = 2c',
			tokens: [
				{ startIndex: 0, type: 'keyword.flow.julia' },
				{ startIndex: 1, type: 'delimiter.parenthesis.julia' },
				{ startIndex: 2, type: 'identifier.julia' },
				{ startIndex: 3, type: 'delimiter.parenthesis.julia' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'source.julia' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'number.julia' },
				{ startIndex: 8, type: 'identifier.julia' }
			]
		}
	],

	[
		{
			line: '"""$(f(g(',
			tokens: [
				{ startIndex: 0, type: 'string.delim.julia' },
				{ startIndex: 3, type: '' },
				{ startIndex: 5, type: 'keyword.flow.julia' },
				{ startIndex: 6, type: 'delimiter.parenthesis.julia' },
				{ startIndex: 7, type: 'keyword.flow.julia' },
				{ startIndex: 8, type: 'delimiter.parenthesis.julia' }
			]
		},
		{
			line: 'x)) + y) tail"""',
			tokens: [
				{ startIndex: 0, type: 'identifier.julia' },
				{ startIndex: 1, type: 'delimiter.parenthesis.julia' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'operator.julia' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.julia' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'string.julia' },
				{ startIndex: 13, type: 'string.delim.julia' }
			]
		},
		{
			line: 'z',
			tokens: [{ startIndex: 0, type: 'identifier.julia' }]
		}
	],

	[
		{
			line: '"$(f(:x)) tail"',
			tokens: [
				{ startIndex: 0, type: 'string.delim.julia' },
				{ startIndex: 1, type: '' },
				{ startIndex: 3, type: 'keyword.flow.julia' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'metatag.julia' },
				{ startIndex: 7, type: 'delimiter.parenthesis.julia' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'string.julia' },
				{ startIndex: 14, type: 'string.delim.julia' }
			]
		}
	],

	[
		{
			line: '"$(isa(x, Foo) && y) tail"',
			tokens: [
				{ startIndex: 0, type: 'string.delim.julia' },
				{ startIndex: 1, type: '' },
				{ startIndex: 3, type: 'keyword.julia' },
				{ startIndex: 6, type: 'delimiter.parenthesis.julia' },
				{ startIndex: 7, type: '' },
				{ startIndex: 10, type: 'type.julia' },
				{ startIndex: 13, type: 'delimiter.parenthesis.julia' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'source.julia' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'identifier.julia' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'string.julia' },
				{ startIndex: 25, type: 'string.delim.julia' }
			]
		}
	]
]);
