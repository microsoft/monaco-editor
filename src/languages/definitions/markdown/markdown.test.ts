/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { testTokenization } from '../test/testRunner';

testTokenization('markdown', [
	[
		{
			line: '# Some header',
			tokens: [{ startIndex: 0, type: 'keyword.md' }]
		}
	],

	[
		{
			line: '* Some list item',
			tokens: [
				{ startIndex: 0, type: 'keyword.md' },
				{ startIndex: 2, type: '' }
			]
		}
	],

	[
		{
			line: 'some `code`',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 5, type: 'variable.md' }
			]
		}
	],

	[
		{
			line: 'some ![link](http://link.com)',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 5, type: 'string.link.md' },
				{ startIndex: 7, type: '' },
				{ startIndex: 11, type: 'string.link.md' }
			]
		}
	],

	// strong emphasis
	[
		{
			line: '**hello**',
			tokens: [{ startIndex: 0, type: 'strong.md' }]
		}
	],

	[
		{
			line: '__hello__',
			tokens: [{ startIndex: 0, type: 'strong.md' }]
		}
	],

	// no strong emphasis when the delimiter is followed or preceded by whitespace
	[
		{
			line: '** hello**',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	[
		{
			line: '**hello **',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	[
		{
			line: '** hello **',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	[
		{
			line: '__ hello__',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	[
		{
			line: '__hello __',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	// longer runs of asterisks: whitespace is checked after the whole run
	[
		{
			line: '***hello***',
			tokens: [
				{ startIndex: 0, type: 'strong.md' },
				{ startIndex: 10, type: '' }
			]
		}
	],

	[
		{
			line: '*** hello***',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	[
		{
			line: '***hello ***',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	[
		{
			line: '*** hello ***',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	[
		{
			line: 'x *** hello*** y',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	[
		{
			line: '**** hello****',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	// emphasis
	[
		{
			line: '*hello*',
			tokens: [{ startIndex: 0, type: 'emphasis.md' }]
		}
	],

	[
		{
			line: '_hello_',
			tokens: [{ startIndex: 0, type: 'emphasis.md' }]
		}
	],

	// no emphasis when the delimiter is followed or preceded by whitespace
	[
		{
			line: 'a * hello*',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	[
		{
			line: 'a *hello *',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	[
		{
			line: '_ hello_',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	[
		{
			line: '_hello _',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],

	// simple HTML content
	[
		{
			line: '<div>content</div>',
			tokens: [
				{ startIndex: 0, type: 'tag.md' },
				{ startIndex: 5, type: '' },
				{ startIndex: 12, type: 'tag.md' }
			]
		}
	],

	// hyphenated HTML tag
	[
		{
			line: '<custom-component>content</custom-component>',
			tokens: [
				{ startIndex: 0, type: 'tag.md' },
				{ startIndex: 18, type: '' },
				{ startIndex: 25, type: 'tag.md' }
			]
		}
	],

	// unclosed HTML tag without hyphens and a trailing character
	[
		{
			line: '<div',
			tokens: [{ startIndex: 0, type: 'tag.md' }]
		}
	],

	// unclosed HTML tag with trailing hyphen
	[
		{
			line: '<custom-',
			tokens: [{ startIndex: 0, type: 'tag.md' }]
		}
	],

	// unclosed HTML tag with hyphen and a trailing characer
	[
		{
			line: '<custom-component',
			tokens: [{ startIndex: 0, type: 'tag.md' }]
		}
	]
]);
