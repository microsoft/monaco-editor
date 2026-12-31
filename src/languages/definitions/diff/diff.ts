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

const mailStart = /^From [0-9a-f]{7,64}\s.*$/;

// The lines that are the same in a plain diff and in the patch of a format-patch mail.
const patchLines: languages.IMonarchLanguageRule[] = [
	[/^(?:---|\+\+\+)(?:\s.*)?$/, 'keyword'],
	[
		/^(?:(?:diff|index|new file mode|deleted file mode|old mode|new mode|similarity index|dissimilarity index|rename from|rename to|copy from|copy to|Binary files|GIT binary patch)(?:\s.*)?|Index:.*)$/,
		'keyword'
	],
	[/^=+$/, 'delimiter'],
	[/^\+.*$/, 'type.inserted'],
	[/^-.*$/, 'invalid.deleted'],
	[/.*$/, '']
];

export const language = <languages.IMonarchLanguage>{
	defaultToken: '',
	tokenPostfix: '.diff',

	tokenizer: {
		// File header lines, and any `+` / `-` lines of a snippet that has no hunk header.
		root: [
			[hunkHeader, 'metatag', '@hunk'],
			[mailStart, { token: '', next: '@message' }],
			...patchLines
		],

		// The patch of a `git format-patch` mail, like `root`, but its hunks end at the `-- ` signature.
		mailpatch: [
			// no hunk is open here (a pure rename or a mode change has none), so `-- ` is the signature
			[/^-- $/, { token: '', switchTo: '@signature' }],
			[hunkHeader, { token: 'metatag', switchTo: '@mailhunk' }],
			[mailStart, { token: '', switchTo: '@message' }],
			...patchLines
		],

		// The commit message of a `git format-patch` mail: plain text up to the `---` line that
		// is followed by the diffstat or the patch. Only the separator state can end it, so a
		// quoted `diff --git` line, header-like prose ("diff is now faster", "Index: summary")
		// and a `---` in the message all stay text. A line-based tokenizer cannot look at the
		// lines after a `---`, so the separator itself is plain text too: coloring it would also
		// color a `---` that is only part of the message (for example before `updated-dependencies:`).
		//
		// `git format-patch --no-stat` has no separator: the patch follows the message directly. A
		// `diff --git` line only counts as that patch when the next line is a Git header line, so it
		// is plain text until then (`maybegit`).
		message: [
			[/^---$/, { token: '', switchTo: '@separator' }],
			[/^diff --git\s.*$/, { token: '', switchTo: '@maybegit' }],
			[/.*$/, '']
		],

		// The line after a `diff --git` that has no separator before it. Only the shape of a real Git
		// header counts (an `index` line has object IDs, a `---` line has a path prefix or `/dev/null`),
		// so a commit message that quotes the header line and goes on with prose stays text.
		maybegit: [
			[
				/^(?:index [0-9a-f]{4,64}\.\.[0-9a-f]{4,64}(?: \d{6})?|(?:new file|deleted file|old|new) mode \d{6}|(?:similarity|dissimilarity) index \d+%|(?:rename|copy) from .+|--- (?:[a-z0-9]\/|\/dev\/null).*|Binary files .+ differ)$/,
				{ token: '@rematch', switchTo: '@mailpatch' }
			],
			[/.*$/, { token: '@rematch', switchTo: '@message' }]
		],

		// After a `---`: the diffstat and a blank line, then the patch: `diff --git`, a plain
		// `diff -u` payload (`diff -u` line, `--- a/file` header or a hunk header). Any other
		// line means the `---` was part of the commit message.
		separator: [
			[/^ .+\|.*$/, ''],
			[/^ \d+ files? changed.*$/, ''],
			[/^ (?:(?:create|delete) mode|mode change) .*$/, ''],
			[/^ (?:rename|copy) .*$/, ''],
			[/^$/, ''],
			[/^diff --git\s.*$/, { token: 'keyword', switchTo: '@mailpatch' }],
			[/^diff(?: -\S+)+\s.*$/, { token: 'keyword', switchTo: '@mailpatch' }],
			[/^--- (?:[ab]\/|\/dev\/null|[^\t]*\t).*$/, { token: 'keyword', switchTo: '@mailpatch' }],
			[hunkHeader, { token: 'metatag', switchTo: '@mailhunk' }],
			[/^---$/, ''],
			[/.*$/, { token: '', switchTo: '@message' }]
		],

		// Inside a hunk: every line starts with '+', '-', ' ' or '\'.
		hunk: [
			[hunkHeader, 'metatag'],
			[/^diff\s.*$/, { token: 'keyword', next: '@pop' }],
			[/^Index:.*$/, { token: 'keyword', next: '@pop' }],
			// the next mail of a `git format-patch --stdout` series
			[mailStart, { token: '', switchTo: '@message' }],
			[/^\+.*$/, 'type.inserted'],
			[/^-.*$/, 'invalid.deleted'],
			[/^\\.*$/, 'comment'],
			[/.*$/, '']
		],

		// A hunk inside a format-patch mail. A `-- ` line is either the signature that git appends or
		// a removed line that is exactly `- `; only the last one is the signature, so it waits in
		// `maybesignature` for the line after it. Outside a mail the same line stays a deletion.
		mailhunk: [
			[hunkHeader, 'metatag'],
			[/^-- $/, { token: '', switchTo: '@maybesignature' }],
			[/^diff\s.*$/, { token: 'keyword', switchTo: '@mailpatch' }],
			[/^Index:.*$/, { token: 'keyword', switchTo: '@mailpatch' }],
			[mailStart, { token: '', switchTo: '@message' }],
			[/^\+.*$/, 'type.inserted'],
			[/^-.*$/, 'invalid.deleted'],
			[/^\\.*$/, 'comment'],
			[/.*$/, '']
		],

		// The line after a `-- `. A line that can continue a unified hunk (a context, added or removed
		// line, a `\` marker, a hunk header, the next file or the next mail) means the `-- ` was a removed
		// line and the hunk goes on (the `-- ` line itself stays uncolored). Anything else cannot be
		// part of a hunk, so the `-- ` was the signature separator: the git version, or the text of
		// `--signature`.
		// Empty context lines may omit their prefix (`diff.suppressBlankEmpty`); wait for a nonempty line.
		maybesignature: [
			[/^$/, ''],
			[
				/^(?:[-+ \\]|diff\s|Index:|[@]{2} |From [0-9a-f]{7,64}\s).*$/,
				{ token: '@rematch', switchTo: '@mailhunk' }
			],
			[/.*$/, { token: '', switchTo: '@signature' }]
		],

		// After the signature: the git version, then the next mail of the series (if any).
		signature: [
			[mailStart, { token: '', switchTo: '@message' }],
			[/.*$/, '']
		]
	}
};
