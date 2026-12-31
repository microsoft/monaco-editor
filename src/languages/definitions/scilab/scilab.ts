/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import type { languages } from '../../../editor';

export const conf: languages.LanguageConfiguration = {
	comments: {
		lineComment: '//',
		blockComment: ['/*', '*/']
	},
	// `end` closes blocks, functions and indexing (x(end)), and nested functions make a
	// function/endfunction pair ambiguous, so only the bracket characters are paired.
	brackets: [
		['{', '}'],
		['[', ']'],
		['(', ')']
	],
	autoClosingPairs: [
		{ open: '{', close: '}' },
		{ open: '[', close: ']' },
		{ open: '(', close: ')' },
		{ open: '"', close: '"', notIn: ['string', 'comment'] }
	],
	surroundingPairs: [
		{ open: '{', close: '}' },
		{ open: '[', close: ']' },
		{ open: '(', close: ')' },
		{ open: '"', close: '"' },
		{ open: "'", close: "'" }
	]
};

// The keyword, constant and function lists are short, hand-written selections
// based on the Scilab documentation; the reference lexers (Pygments ScilabLexer,
// Chroma scilab.xml, highlight.js scilab.js) were used only to compare coverage.
export const language = <languages.IMonarchLanguage>{
	defaultToken: '',
	tokenPostfix: '.scilab',

	keywords: [
		'abort',
		'break',
		'case',
		'catch',
		'continue',
		'do',
		'else',
		'elseif',
		'end',
		'endfunction',
		'for',
		'function',
		'global',
		'if',
		'pause',
		'quit',
		'resume',
		'return',
		'select',
		'then',
		'try',
		'while'
	],

	// Predefined %-constants: %t %f %T %F %pi %e %i %eps %inf %nan %s %z %io ...
	constants: ['%t', '%f', '%T', '%F', '%pi', '%e', '%i', '%eps', '%inf', '%nan', '%s', '%z', '%io'],

	// Scilab has thousands of functions; only the most common ones are listed.
	builtins: [
		'abs',
		'acos',
		'and',
		'asin',
		'atan',
		'ceil',
		'cd',
		'chdir',
		'clear',
		'clearglobal',
		'cos',
		'cosh',
		'cumprod',
		'cumsum',
		'deff',
		'disp',
		'error',
		'exec',
		'execstr',
		'exists',
		'exp',
		'eye',
		'fclose',
		'floor',
		'fopen',
		'fprintf',
		'fscanf',
		'getenv',
		'gettext',
		'gsort',
		'imag',
		'input',
		'isdef',
		'isempty',
		'isinf',
		'isnan',
		'isvector',
		'lasterror',
		'length',
		'linspace',
		'list',
		'load',
		'log',
		'log10',
		'log2',
		'matrix',
		'max',
		'mclose',
		'min',
		'mopen',
		'msprintf',
		'ones',
		'or',
		'pathconvert',
		'plot',
		'poly',
		'printf',
		'prod',
		'pwd',
		'rand',
		'real',
		'round',
		'save',
		'sin',
		'sinh',
		'size',
		'sprintf',
		'sqrt',
		'strcat',
		'strcmp',
		'string',
		'sum',
		'system',
		'tan',
		'tanh',
		'type',
		'typeof',
		'warning',
		'zeros'
	],

	brackets: [
		{ open: '(', close: ')', token: 'delimiter.parenthesis' },
		{ open: '[', close: ']', token: 'delimiter.square' },
		{ open: '{', close: '}', token: 'delimiter.curly' }
	],

	tokenizer: {
		// Strings and block comments may not be closed on their line, so every
		// state that can outlive a line starts with a `^` rule that leaves it.
		// Monarch only applies a `^` rule at the start of a physical line.
		root: [
			// In command syntax cd .. denotes the parent directory, even before a comment.
			[
				/^([ \t]*)(cd)([ \t]+)(\.\.)(?=[ \t]*(?:\/\*|\/\/|;|$))/,
				['', 'predefined', '', 'delimiter']
			],
			[
				/([;,])([ \t]*)(cd)([ \t]+)(\.\.)(?=[ \t]*(?:\/\*|\/\/|;|$))/,
				['delimiter', '', 'predefined', '', 'delimiter']
			],

			// line continuation: two or more dots that end the line (optionally followed by a
			// comment). `cd ..;` is a path argument, not a continuation.
			[/\.\.+(?=[ \t]*(\/\/|\/\*|$))/, { token: 'comment', next: '@continuation' }],

			// %-constants and other %-names
			[
				/%[a-zA-Z_]\w*\??/,
				{
					cases: {
						'@constants': { token: 'constant', next: '@afterValue' },
						'@default': { token: 'identifier', next: '@afterValue' }
					}
				}
			],

			// identifiers, keywords and common functions; Scilab names may use non-ASCII letters
			// and a trailing `?` (value? = 1)
			[
				/[a-zA-Z_\u0080-\uFFFF][\w\u0080-\uFFFF]*\??/,
				{
					cases: {
						'@keywords': 'keyword',
						'@builtins': { token: 'predefined', next: '@afterValue' },
						'@default': { token: 'identifier', next: '@afterValue' }
					}
				}
			],

			{ include: '@whitespace' },

			// numbers: a dot is part of the number only if it does not start an operator
			// (2.*x, 2./x, 2.^x, 2.') or a continuation (1...)
			[/0[xX][0-9a-fA-F]+/, { token: 'number.hex', next: '@afterValue' }],
			[
				/(\d+(\.(?![*\/\\^'.]))?\d*|\.\d+)([eEdD][\-+]?\d+)?/,
				{ token: 'number', next: '@afterValue' }
			],

			// brackets; a quote directly after a closing bracket is a transpose
			[/[(\[{]/, '@brackets'],
			[/[)\]}]/, { token: '@brackets', next: '@afterValue' }],

			// operators, one token each, longest first, so that =- or =/* never fuse
			[/\.\*|\.\/|\.\\|\.\^|\*\*|==|~=|<>|<=|>=|[+\-*\/\\^=<>&|~@:]/, 'operator'],
			[/\.'/, 'operator'],
			[/[;,.]/, 'delimiter'],

			// strings: both quote characters start a string, a doubled quote is an escaped quote
			[/"/, 'string', '@dqstring'],
			[/'/, 'string', '@sqstring']
		],

		// a quote right after a value is the transpose operator, not a string;
		// the context never survives the end of the line
		afterValue: [
			// An ordinary newline clears the value before examining a new continuation.
			[/^$/, { token: '', next: '@pop' }],
			[/^./, { token: '@rematch', next: '@pop' }],
			// `A...` keeps the value context for the line that follows (see continuationValue)
			[/\.\.+(?=[ \t]*(\/\/|\/\*|$))/, { token: 'comment', next: '@continuationValue' }],
			[/'+/, { token: 'operator', next: '@pop' }],
			[/./, { token: '@rematch', next: '@pop' }]
		],

		// after `...` that does not follow a value: the next line starts a new expression
		continuation: [[/^./, { token: '@rematch', next: '@pop' }], { include: '@continuationRest' }],

		// after `...` that follows a value (`x = [A...` newline `']`): a quote at the start
		// of the next line is still a transpose, as in the released Scilab lexer
		continuationValue: [
			[/^$/, { token: '', next: '@pop' }],
			[/^\.\.+(?=[ \t]*(\/\/|\/\*|$))/, 'comment'],
			[/^'+/, { token: 'operator', next: '@pop' }],
			[/^./, { token: '@rematch', next: '@pop' }],
			{ include: '@continuationRest' }
		],

		// the rest of a continuation line is ignored: `//` ends the line first, so a `/*`
		// inside a line comment does not open a block; `/*` opens a block that may span lines
		continuationRest: [
			[/\/\/.*$/, 'comment'],
			[/\/\*/, 'comment', '@comment'],
			[/[^\/]+/, 'comment'],
			[/\//, 'comment']
		],

		whitespace: [
			[/[ \t\r\n]+/, ''],
			[/\/\*/, 'comment', '@comment'],
			[/\/\/.*$/, 'comment']
		],

		comment: [
			[/[^\/*]+/, 'comment'],
			[/\*\//, 'comment', '@pop'],
			[/[\/*]/, 'comment']
		],

		// inside either string, `"'` and `'"` are literal apostrophe and double quote
		// (scanscilab.ll, SIMPLESTRING and DOUBLESTRING), so they do not end the string
		dqstring: [
			[/^./, { token: '@rematch', next: '@pop' }],
			[/""|''|"'|'"/, 'string.escape'],
			[/"/, 'string', '@pop'],
			[/[^"']+/, 'string'],
			[/'/, 'string']
		],

		sqstring: [
			[/^./, { token: '@rematch', next: '@pop' }],
			[/""|''|"'|'"/, 'string.escape'],
			[/'/, 'string', '@pop'],
			[/[^"']+/, 'string'],
			[/"/, 'string']
		]
	}
};
