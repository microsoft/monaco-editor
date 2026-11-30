/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { testTokenization } from '../test/testRunner';

testTokenization('diff', [
	// git header, then a hunk
	[
		{ line: 'diff --git a/a.txt b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'index 3b18e51..a2c4f0d 100644', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -1,3 +1,3 @@ function f()', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: ' context', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '-removed', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '+added', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] },
		{ line: '\\ No newline at end of file', tokens: [{ startIndex: 0, type: 'comment.diff' }] }
	],
	// inside a hunk, a removed line that starts with '-- ' is content, not a file header
	[
		{ line: '@@ -1,2 +1,1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '--- a SQL comment', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '+++ added with plus signs', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] }
	],
	// a second file in the same patch starts with a new header
	[
		{ line: '@@ -1 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '-a', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: 'diff --git a/b.txt b/b.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/b.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/b.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -1 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '+b', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] }
	],
	// plain text before the first header is left alone
	[
		{ line: 'Subject: [PATCH] fix', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '---', tokens: [{ startIndex: 0, type: 'keyword.diff' }] }
	],
	// `@` at the start of a line is not a hunk header
	[
		{ line: '@user reviewed this', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '@@ -1,2 +1,2 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '@@ not a header', tokens: [{ startIndex: 0, type: '' }] }
	],
	// a snippet without a hunk header still colors its changed lines, file headers stay headers
	[
		{ line: '-old', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '+new', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] }
	],
	// header words need a word boundary
	[
		{ line: 'different behavior on Windows', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'indexing is slow', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'Index: a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'index 3b18e51..a2c4f0d', tokens: [{ startIndex: 0, type: 'keyword.diff' }] }
	],
	// git format-patch: the commit message is plain text, the signature ends the patch
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: 'Subject: [PATCH] fix', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{ line: 'different behavior on Windows', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '- a bullet in the message', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' a.txt | 2 +-', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'diff --git a/a.txt b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -1 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '-a', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '+b', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] },
		{ line: '-- ', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '2.39.0', tokens: [{ startIndex: 0, type: '' }] },
		{
			line: 'From 4b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '+ not a patch line', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] }
	],
	// SHA-256 repositories: 64 hex characters after `From`
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f3b18e51a2c4f0d3b18e51a2c Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '- a bullet in the message', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] }
	],
	// header-like prose in a commit message does not end the message
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '--- release notes', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'diff is now faster', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'Index: summary', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '- first bullet', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '+ second bullet', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' a.txt | 2 +-', tokens: [{ startIndex: 0, type: '' }] },
		{
			line: ' 1 file changed, 1 insertion(+), 1 deletion(-)',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '', tokens: [] },
		{ line: 'diff --git a/a.txt b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] }
	],
	// a `---` inside the commit message, before the real separator
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: 'Bump foo from 1 to 2', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'updated-dependencies:', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '- dependency-name: foo', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' package.json | 2 +-', tokens: [{ startIndex: 0, type: '' }] },
		{
			line: 'diff --git a/package.json b/package.json',
			tokens: [{ startIndex: 0, type: 'keyword.diff' }]
		}
	],
	// a quoted `diff --git` line in the commit message does not end the message
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: 'Handle output like', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'diff --git a/foo b/bar', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '- empty files', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' a.txt | 2 +-', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{ line: 'diff --git a/a.txt b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] }
	],
	// a format-patch mail whose payload is a plain `diff -u` diff
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '- a bullet in the message', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' a.txt | 2 +-', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{ line: 'diff -u a/a.txt b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -1 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '-a', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '+b', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] }
	],
	// a plain `diff -u` payload without a `diff` line, headers with timestamps
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{
			line: '--- old/a.txt\t2026-11-29 10:00:00.000000000 -0600',
			tokens: [{ startIndex: 0, type: 'keyword.diff' }]
		},
		{
			line: '+++ new/a.txt\t2026-11-29 10:00:01.000000000 -0600',
			tokens: [{ startIndex: 0, type: 'keyword.diff' }]
		},
		{ line: '@@ -1 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '-a', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] }
	],
	// a hunk header straight after the separator
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '@@ -1 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '+b', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] }
	],
	// prose after the separator is still message text
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'diff is now faster', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '- bullet', tokens: [{ startIndex: 0, type: '' }] }
	],
	// the signature of a format-patch mail whose payload is a plain `diff -u`
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'diff -u a/a.txt b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -1 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '-a', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '-- ', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '2.39.0', tokens: [{ startIndex: 0, type: '' }] }
	],
	// a removed line that is exactly `- ` in a plain diff stays a deletion and the hunk goes on
	[
		{ line: '@@ -1,3 +1,2 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: ' a', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '-- ', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '+b', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] },
		{ line: '@@ -9 +8 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '-c', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] }
	],
	// a removed `- ` line inside a hunk of a mail is not the signature: the rest of the patch stays highlighted
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' a.txt | 2 +-', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' b.txt | 1 +', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{ line: 'diff --git a/a.txt b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'index 111..222 100644', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -1,3 +1,2 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: ' keep', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '-- ', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '+replacement', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] },
		{ line: '-gone', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: 'diff --git a/b.txt b/b.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/b.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/b.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -0,0 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '+added', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] },
		{ line: '\\ No newline at end of file', tokens: [{ startIndex: 0, type: 'comment.diff' }] },
		{ line: '-- ', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '2.39.0', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] }
	],
	// `git format-patch` with `diff.suppressBlankEmpty=true`: an unprefixed empty context line
	// must not end the patch; later additions and the second file still highlight.
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' a.txt | 3 +--', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' b.txt | 2 +-', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' 2 files changed, 2 insertions(+), 3 deletions(-)', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{ line: 'diff --git a/a.txt b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'index 7b58598..297a0cc 100644', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -1,5 +1,4 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: ' lead', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '-- ', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{ line: ' keep', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '-old tail', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '+new tail', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] },
		{ line: 'diff --git a/b.txt b/b.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'index 489ce0f..3e5126c 100644', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/b.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/b.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -1 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '-old', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '\\ No newline at end of file', tokens: [{ startIndex: 0, type: 'comment.diff' }] },
		{ line: '+new', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] },
		{ line: '\\ No newline at end of file', tokens: [{ startIndex: 0, type: 'comment.diff' }] },
		{ line: '-- ', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '2.47.3', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] }
	],
	// `git format-patch --no-stat` has no separator: a real header sequence starts the patch
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: 'Fix a thing', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{ line: 'diff --git a/a.txt b/a.txt', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'index 3b18e51..a2c4f0d 100644', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -1 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '-a', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '+b', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] },
		{ line: '-- ', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '2.39.0', tokens: [{ startIndex: 0, type: '' }] }
	],
	// `git format-patch --signature`: text that cannot be part of a hunk after `-- ` is the signature, even when a later line looks like a removed line
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' a.txt | 2 +-', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{ line: 'diff --git a/a.txt b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'index 3b18e51..a2c4f0d 100644', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -1 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '-a', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '+b', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] },
		{ line: '-- ', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'Release team', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '- contact the maintainers', tokens: [{ startIndex: 0, type: '' }] }
	],
	// a quoted `diff --git` line followed by header-like prose is still commit message text
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: 'diff --git a/example b/example', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '--- release notes', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '- message-only bullet', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'diff --git a/example b/example', tokens: [{ startIndex: 0, type: '' }] },
		{ line: 'index of changes', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '- another bullet', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' a.txt | 2 +-', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{ line: 'diff --git a/a.txt b/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] }
	],
	// a mode change summary stays in the separator state
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' a.sh | 2 +-', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' mode change 100755 => 100644 a.sh', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{ line: 'diff --git a/a.sh b/a.sh', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'old mode 100755', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'new mode 100644', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'index 111..222', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '--- a/a.sh', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '+++ b/a.sh', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '@@ -1 +1 @@', tokens: [{ startIndex: 0, type: 'metatag.diff' }] },
		{ line: '-a', tokens: [{ startIndex: 0, type: 'invalid.deleted.diff' }] },
		{ line: '+b', tokens: [{ startIndex: 0, type: 'type.inserted.diff' }] },
		{ line: '-- ', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '2.39.0', tokens: [{ startIndex: 0, type: '' }] }
	],
	// a pure rename has no hunk, so its `-- ` is the signature
	[
		{
			line: 'From 3b18e51a2c4f0d3b18e51a2c4f0d3b18e51a2c4f Mon Sep 17 00:00:00 2001',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: '---', tokens: [{ startIndex: 0, type: '' }] },
		{ line: ' a.txt => b.txt | 0', tokens: [{ startIndex: 0, type: '' }] },
		{
			line: ' 1 file changed, 0 insertions(+), 0 deletions(-)',
			tokens: [{ startIndex: 0, type: '' }]
		},
		{ line: ' rename a.txt => b.txt (100%)', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '', tokens: [] },
		{ line: 'diff --git a/a.txt b/b.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'similarity index 100%', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'rename from a.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: 'rename to b.txt', tokens: [{ startIndex: 0, type: 'keyword.diff' }] },
		{ line: '-- ', tokens: [{ startIndex: 0, type: '' }] },
		{ line: '2.39.0', tokens: [{ startIndex: 0, type: '' }] }
	]
]);
