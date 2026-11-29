/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import type { languages } from '../../../editor';

export const conf: languages.LanguageConfiguration = {};

// Tokenizes unified diffs (`diff -u`, `git diff`, `git format-patch`).
//
// Added lines are emitted as `type.inserted` and removed lines as `invalid.deleted`.
// Neither prefix is `string` or `comment`, so editor behavior that depends on those
// token types (for example trimming inside strings) does not apply to diff lines.
// The built-in themes color `type` teal in all of `vs`, `vs-dark` and `hc-black` (`number`
// is white in `hc-black`, which would leave additions looking like plain text) and
// `invalid` red, so a theme rule has to use the full selectors `type.inserted` and
// `invalid.deleted` (or the prefixes `type` and `invalid`) to restyle them.

// `[@]{2}` rather than `@@`: Monarch reads `@@` in a rule as one literal `@`.
const hunkHeader = /^[@]{2} -\d+(?:,\d+)? \+\d+(?:,\d+)? [@]{2}.*$/;

export const language = <languages.IMonarchLanguage>{
	defaultToken: '',
	tokenPostfix: '.diff',

	tokenizer: {
		// File header lines, and any `+` / `-` lines of a snippet that has no hunk header.
		root: [
			[hunkHeader, 'metatag', '@hunk'],
			[/^From [0-9a-f]{7,64}\s.*$/, { token: '', next: '@message' }],
			[/^(?:---|\+\+\+)(?:\s.*)?$/, 'keyword'],
			[
				/^(?:(?:diff|index|new file mode|deleted file mode|old mode|new mode|similarity index|dissimilarity index|rename from|rename to|copy from|copy to|Binary files|GIT binary patch)(?:\s.*)?|Index:.*)$/,
				'keyword'
			],
			[/^=+$/, 'delimiter'],
			[/^\+.*$/, 'type.inserted'],
			[/^-.*$/, 'invalid.deleted'],
			[/.*$/, '']
		],

		// The commit message of a `git format-patch` mail: plain text up to the `---` line that
		// is followed by the diffstat or the patch. Only the exact `---` and a `diff --git` line
		// end it, so header-like prose ("diff is now faster", "Index: summary") stays text.
		message: [
			[/^---$/, { token: 'keyword', switchTo: '@separator' }],
			[/^diff --git\s.*$/, { token: 'keyword', next: '@pop' }],
			[/.*$/, '']
		],

		// After a `---`: the diffstat and a blank line, then `diff --git`. Any other line means
		// the `---` was part of the commit message (for example before `updated-dependencies:`).
		separator: [
			[/^ .+\|.*$/, ''],
			[/^ \d+ files? changed.*$/, ''],
			[/^ (?:create|delete) mode .*$/, ''],
			[/^ (?:rename|copy) .*$/, ''],
			[/^$/, ''],
			[/^diff --git\s.*$/, { token: 'keyword', next: '@pop' }],
			[/^---$/, 'keyword'],
			[/.*$/, { token: '', switchTo: '@message' }]
		],

		// Inside a hunk: every line starts with '+', '-', ' ' or '\'.
		hunk: [
			[hunkHeader, 'metatag'],
			[/^diff\s.*$/, { token: 'keyword', next: '@pop' }],
			[/^Index:.*$/, { token: 'keyword', next: '@pop' }],
			// the next mail of a `git format-patch --stdout` series; the `-- ` signature line stays on
			// the deletion path because a removed line that is exactly `- ` looks the same
			[/^From [0-9a-f]{7,64}\s.*$/, { token: '', switchTo: '@message' }],
			[/^\+.*$/, 'type.inserted'],
			[/^-.*$/, 'invalid.deleted'],
			[/^\\.*$/, 'comment'],
			[/.*$/, '']
		]
	}
};
