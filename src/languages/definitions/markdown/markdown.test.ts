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

	// image as link text
	[
		{
			line: '[![](./x.png)](./x.html)',
			tokens: [{ startIndex: 0, type: 'string.link.md' }]
		}
	],

	[
		{
			line: '[![alt](./x.png)](./x.html) text',
			tokens: [
				{ startIndex: 0, type: 'string.link.md' },
				{ startIndex: 3, type: '' },
				{ startIndex: 6, type: 'string.link.md' },
				{ startIndex: 27, type: '' }
			]
		}
	],

	[
		{
			line: '[![a](b)](c) [![d](e)](f)',
			tokens: [
				{ startIndex: 0, type: 'string.link.md' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'string.link.md' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'string.link.md' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'string.link.md' }
			]
		}
	],

	// image as link text, with an empty destination
	[
		{
			line: '[![alt](img)]() next',
			tokens: [
				{ startIndex: 0, type: 'string.link.md' },
				{ startIndex: 3, type: '' },
				{ startIndex: 6, type: 'string.link.md' },
				{ startIndex: 15, type: '' }
			]
		}
	],

	[
		{
			line: '[![alt]()](/docs) next',
			tokens: [
				{ startIndex: 0, type: 'string.link.md' },
				{ startIndex: 3, type: '' },
				{ startIndex: 6, type: 'string.link.md' },
				{ startIndex: 17, type: '' }
			]
		}
	],

	// plain links and images, and an image in an unclosed link
	[
		{
			line: '[a](b) ![c](d) [![e](f)',
			tokens: [
				{ startIndex: 0, type: 'string.link.md' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'string.link.md' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'string.link.md' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'string.link.md' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'string.link.md' },
				{ startIndex: 16, type: '' },
				{ startIndex: 19, type: 'string.link.md' }
			]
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
