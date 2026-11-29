/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import type { languages } from '../../../editor';

export const conf: languages.LanguageConfiguration = {};

// Tokenizes unified diffs (`diff -u`, `git diff`, `git format-patch`).
//
// Added lines are emitted as `number.inserted` and removed lines as `invalid.deleted`.
// Neither prefix is `string` or `comment`, so editor behavior that depends on those
// token types (for example trimming inside strings) does not apply to diff lines.
// The built-in themes color `number` green (white in `hc-black`) and `invalid` red,
// so a theme rule has to use the full selectors `number.inserted` and `invalid.deleted`
// (or the prefixes `number` and `invalid`) to restyle them.

// `[@]{2}` rather than `@@`: Monarch reads `@@` in a rule as one literal `@`.
const hunkHeader = /^[@]{2} -\d+(?:,\d+)? \+\d+(?:,\d+)? [@]{2}.*$/;

export const language = <languages.IMonarchLanguage>{
	defaultToken: '',
	tokenPostfix: '.diff',

	tokenizer: {
		// File header lines, and any `+` / `-` lines of a snippet that has no hunk header.
		root: [
			[hunkHeader, 'metatag', '@hunk'],
			[/^From [0-9a-f]{7,40}\s.*$/, { token: '', next: '@message' }],
			[/^(?:---|\+\+\+)(?:\s.*)?$/, 'keyword'],
			[
				/^(?:(?:diff|index|new file mode|deleted file mode|old mode|new mode|similarity index|dissimilarity index|rename from|rename to|copy from|copy to|Binary files|GIT binary patch)(?:\s.*)?|Index:.*)$/,
				'keyword'
			],
			[/^=+$/, 'delimiter'],
			[/^\+.*$/, 'number.inserted'],
			[/^-.*$/, 'invalid.deleted'],
			[/.*$/, '']
		],

		// The commit message of a `git format-patch` mail: plain text up to the `---` line.
		message: [
			[/^---(?:\s.*)?$/, { token: 'keyword', next: '@pop' }],
			[/^(?:diff\s|Index:).*$/, { token: 'keyword', next: '@pop' }],
			[/.*$/, '']
		],

		// Inside a hunk: every line starts with '+', '-', ' ' or '\'.
		hunk: [
			[hunkHeader, 'metatag'],
			[/^diff\s.*$/, { token: 'keyword', next: '@pop' }],
			[/^Index:.*$/, { token: 'keyword', next: '@pop' }],
			// the `-- ` signature line and the next mail of a `git format-patch --stdout` series
			[/^-- $/, { token: '', switchTo: '@message' }],
			[/^From [0-9a-f]{7,40}\s.*$/, { token: '', switchTo: '@message' }],
			[/^\+.*$/, 'number.inserted'],
			[/^-.*$/, 'invalid.deleted'],
			[/^\\.*$/, 'comment'],
			[/.*$/, '']
		]
	}
};
