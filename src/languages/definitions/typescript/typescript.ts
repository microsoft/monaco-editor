/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { languages } from '../../../editor';

export const conf: languages.LanguageConfiguration = {
	wordPattern:
		/(-?\d*\.\d\w*)|([^\`\~\!\@\#\%\^\&\*\(\)\-\=\+\[\{\]\}\\\|\;\:\'\"\,\.\<\>\/\?\s]+)/g,

	comments: {
		lineComment: '//',
		blockComment: ['/*', '*/']
	},

	brackets: [
		['{', '}'],
		['[', ']'],
		['(', ')']
	],

	onEnterRules: [
		{
			// e.g. /** | */
			beforeText: /^\s*\/\*\*(?!\/)([^\*]|\*(?!\/))*$/,
			afterText: /^\s*\*\/$/,
			action: {
				indentAction: languages.IndentAction.IndentOutdent,
				appendText: ' * '
			}
		},
		{
			// e.g. /** ...|
			beforeText: /^\s*\/\*\*(?!\/)([^\*]|\*(?!\/))*$/,
			action: {
				indentAction: languages.IndentAction.None,
				appendText: ' * '
			}
		},
		{
			// e.g.  * ...|
			beforeText: /^(\t|(\ \ ))*\ \*(\ ([^\*]|\*(?!\/))*)?$/,
			action: {
				indentAction: languages.IndentAction.None,
				appendText: '* '
			}
		},
		{
			// e.g.  */|
			beforeText: /^(\t|(\ \ ))*\ \*\/\s*$/,
			action: {
				indentAction: languages.IndentAction.None,
				removeText: 1
			}
		}
	],

	autoClosingPairs: [
		{ open: '{', close: '}' },
		{ open: '[', close: ']' },
		{ open: '(', close: ')' },
		{ open: '"', close: '"', notIn: ['string'] },
		{ open: "'", close: "'", notIn: ['string', 'comment'] },
		{ open: '`', close: '`', notIn: ['string', 'comment'] },
		{ open: '/**', close: ' */', notIn: ['string'] }
	],

	folding: {
		markers: {
			start: new RegExp('^\\s*//\\s*#?region\\b'),
			end: new RegExp('^\\s*//\\s*#?endregion\\b')
		}
	}
};

const blockComment = /\/\*(?:[^*]|\*(?!\/))*\*\//;
const stringLiteral = /"(?:[^"\\\r\n]|\\.)*"|'(?:[^'\\\r\n]|\\.)*'/;
const templateLiteral = /`(?:[^`\\]|\\.)*`/;
// Built with RegExp so the Unicode flag does not conflict with the ES5 target.
const identifierName = new RegExp('[$_\\p{ID_Start}][$\\u200C\\u200D\\p{ID_Continue}]*', 'u');
const privateIdentifier = new RegExp('#[$_\\p{ID_Start}][$\\u200C\\u200D\\p{ID_Continue}]*', 'u');
const numericLiteral =
	/(?:0[xX][0-9a-fA-F](?:_?[0-9a-fA-F])*|0[bB][01](?:_?[01])*|0[oO][0-7](?:_?[0-7])*|(?:\d(?:_?\d)*(?:\.(?:\d(?:_?\d)*)?)?|\.\d(?:_?\d)*)(?:[eE][+-]?\d(?:_?\d)*)?)n?/;

// Consume comments and spaces deterministically: an iteration always starts
// with a completed comment, so a failed lookahead cannot split the same
// comment sequence in many ways.
const inlineTrivia = `[ \\t]*(?:${blockComment.source}[ \\t]*)*`;
const lineEnd = `${inlineTrivia}(?:\\/\\/[^\\r\\n]*)?$`;
// Operators that cannot end a statement, so the next line continues the
// current class member or interface member. Bare `<`, `>`, `>>`, etc. are
// deliberately excluded because they close generic argument lists instead.
const continuationOperators = [
	'===',
	'!==',
	'**=',
	'=>',
	'==',
	'!=',
	'<=',
	'>=',
	'+=',
	'-=',
	'*=',
	'/=',
	'%=',
	'&=',
	'|=',
	'^=',
	'**',
	'&&',
	'||',
	'??',
	'=',
	'+',
	'-',
	'*',
	'/',
	'%',
	'?',
	':',
	'&',
	'|',
	'^'
];
const continuationOperatorRegex = new RegExp(
	`(?:${continuationOperators
		.map((op) => op.split('').map(escapeLiteral).join(''))
		.join('|')})(?=${lineEnd})`
);

function escapeLiteral(char: string): string {
	return '\\^$.*+?()[]{}|/'.indexOf(char) !== -1 ? '\\' + char : char;
}

function balanced(open: string, close: string, depth: number): string {
	const openEscaped = escapeLiteral(open);
	const closeEscaped = escapeLiteral(close);
	const atom = `(?:[^${openEscaped}${closeEscaped}"'\\x60\\\\/]|\\/(?![*\\\\/])|${stringLiteral.source}|${templateLiteral.source}|${blockComment.source})`;
	let inner = `${atom}*`;
	for (let i = 0; i < depth; i++) {
		inner = `(?:${atom}|${openEscaped}${inner}${closeEscaped})*`;
	}
	return `${openEscaped}${inner}${closeEscaped}`;
}

const computedName = balanced('[', ']', 2);
const parameterList = balanced('(', ')', 2);
const notIdentifierContinue = `(?![$\\u200C\\u200D\\p{ID_Continue}])`;
const nonOperatorName = `(?!(?:instanceof|in|as|satisfies|of)${notIdentifierContinue})${identifierName.source}`;
const nameBoundary = `(?:(?=[ \\t]|\\/\\*)${inlineTrivia}(?:${nonOperatorName}|${numericLiteral.source})|${inlineTrivia}(?:${privateIdentifier.source}|${stringLiteral.source}))`;

// A non-computed accessor is unambiguous as soon as its name and opening `(`
// are present, or when the name is the last token on the line. Nothing after
// `(` needs to be inspected: parameters, return types and bodies may use any
// valid TypeScript syntax or continue on later lines.
const nonComputedAccessorRegex = new RegExp(
	`(get|set)(?=${nameBoundary}(?:${inlineTrivia}\\(|${lineEnd}))`,
	'u'
);

// A computed accessor outside a class/interface member context is only
// recognized when a same-line body directly follows its parameter list.
// Return types, split headers and bodyless signatures for computed accessors
// are handled by the member state below instead of being guessed from
// trailing syntax that ordinary expressions can also contain.
const computedBodyAccessorRegex = new RegExp(
	`(get|set)(?=${inlineTrivia}${computedName}${inlineTrivia}${parameterList}${inlineTrivia}\\{)`,
	'u'
);

// Inside a user-written class or interface body, member state supplies the
// context that computed names otherwise lack, so no parameter list, return
// type or body lookahead is needed there.
const memberAccessorName = `(?:${nameBoundary}|${inlineTrivia}${computedName})`;
const memberAccessorRegex = new RegExp(
	`(get|set)(?=${memberAccessorName}(?:${inlineTrivia}\\(|${lineEnd}))`,
	'u'
);
const modifierRegex = new RegExp(
	`(?:public|private|protected|static|abstract|override|declare|readonly)${notIdentifierContinue}`,
	'u'
);
const classStartRegex = new RegExp(
	`(?:class(?=(?:(?=[ \\t]|\\/\\*)${inlineTrivia}(?:\\{|extends${notIdentifierContinue}|<|[$_\\p{ID_Start}])|\\{|<))|interface(?=(?=[ \\t]|\\/\\*)${inlineTrivia}[$_\\p{ID_Start}]))`,
	'u'
);

export const language = {
	// Set defaultToken to invalid to see what you do not tokenize yet
	defaultToken: 'invalid',
	tokenPostfix: '.ts',
	unicode: true,

	keywords: [
		// Should match the keys of textToKeywordObj in
		// https://github.com/microsoft/TypeScript/blob/master/src/compiler/scanner.ts
		// `get` and `set` are deliberately not listed: they are contextual
		// keywords, only highlighted when they introduce an accessor
		// definition. See the accessor rules in the tokenizer below.
		'abstract',
		'any',
		'as',
		'asserts',
		'bigint',
		'boolean',
		'break',
		'case',
		'catch',
		'class',
		'continue',
		'const',
		'constructor',
		'debugger',
		'declare',
		'default',
		'delete',
		'do',
		'else',
		'enum',
		'export',
		'extends',
		'false',
		'finally',
		'for',
		'from',
		'function',
		'if',
		'implements',
		'import',
		'in',
		'infer',
		'instanceof',
		'interface',
		'is',
		'keyof',
		'let',
		'module',
		'namespace',
		'never',
		'new',
		'null',
		'number',
		'object',
		'out',
		'package',
		'private',
		'protected',
		'public',
		'override',
		'readonly',
		'require',
		'global',
		'return',
		'satisfies',
		'static',
		'string',
		'super',
		'switch',
		'symbol',
		'this',
		'throw',
		'true',
		'try',
		'type',
		'typeof',
		'undefined',
		'unique',
		'unknown',
		'var',
		'void',
		'while',
		'with',
		'yield',
		'async',
		'await',
		'of'
	],

	operators: [
		'<=',
		'>=',
		'==',
		'!=',
		'===',
		'!==',
		'=>',
		'+',
		'-',
		'**',
		'*',
		'/',
		'%',
		'++',
		'--',
		'<<',
		'</',
		'>>',
		'>>>',
		'&',
		'|',
		'^',
		'!',
		'~',
		'&&',
		'||',
		'??',
		'?',
		':',
		'=',
		'+=',
		'-=',
		'*=',
		'**=',
		'/=',
		'%=',
		'<<=',
		'>>=',
		'>>>=',
		'&=',
		'|=',
		'^=',
		'@'
	],

	// we include these common regular expressions
	symbols: /[=><!~?:&|+\-*\/\^%]+/,
	escapes: /\\(?:[abfnrtv\\"']|x[0-9A-Fa-f]{1,4}|u[0-9A-Fa-f]{4}|U[0-9A-Fa-f]{8})/,
	digits: /\d+(_+\d+)*/,
	octaldigits: /[0-7]+(_+[0-7]+)*/,
	binarydigits: /[0-1]+(_+[0-1]+)*/,
	hexdigits: /[[0-9a-fA-F]+(_+[0-9a-fA-F]+)*/,

	regexpctl: /[(){}\[\]\$\^|\-*+?\.]/,
	regexpesc: /\\(?:[bBdDfnrstvwWn0\\\/]|@regexpctl|c[A-Z]|x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4})/,

	// The main tokenizer for our languages
	tokenizer: {
		root: [{ include: 'declarations' }, { include: 'common' }],

		declarations: [[classStartRegex, { token: 'keyword', next: '@classHeader' }]],

		// A class/interface body has its own small stack. `memberStart` is the
		// only place where computed accessors are recognized from declaration
		// context instead of from a same-line body. Nested braces push `block`
		// and return to a new member through `memberAfterBlock`.
		// Only a top-level `{` opens the body; braces in generic constraints,
		// type arguments and extends expressions belong to the header.
		classHeader: [
			[/\{/, { token: 'delimiter.bracket', switchTo: '@memberStart' }],
			[/</, { token: '@brackets', next: '@classHeaderAngle' }],
			[/\(/, { token: '@brackets', next: '@classHeaderParen' }],
			[/\[/, { token: '@brackets', next: '@classHeaderBracket' }],
			{ include: 'common' }
		],

		classHeaderAngle: [
			[/</, { token: '@brackets', next: '@classHeaderAngle' }],
			[/>/, { token: '@brackets', next: '@pop' }],
			[/\{/, { token: 'delimiter.bracket', next: '@classHeaderTypeBlock' }],
			{ include: 'common' }
		],

		classHeaderTypeBlock: [
			[/\{/, { token: 'delimiter.bracket', next: '@classHeaderTypeBlock' }],
			[/\}/, { token: 'delimiter.bracket', next: '@pop' }],
			{ include: 'common' }
		],

		classHeaderParen: [
			[/\(/, { token: '@brackets', next: '@classHeaderParen' }],
			[/\)/, { token: '@brackets', next: '@pop' }],
			{ include: 'common' }
		],

		classHeaderBracket: [
			[/\[/, { token: '@brackets', next: '@classHeaderBracket' }],
			[/\]/, { token: '@brackets', next: '@pop' }],
			{ include: 'common' }
		],

		memberStart: [
			{ include: '@whitespace' },
			[
				modifierRegex,
				{
					cases: {
						'@keywords': 'keyword',
						'@default': 'identifier'
					}
				}
			],
			[memberAccessorRegex, { token: 'keyword', switchTo: '@memberRest' }],
			[/(?=[^\s])/, { token: '', switchTo: '@memberRest' }]
		],

		memberRest: [
			// Interface members and class fields can be separated by a newline
			// alone, so a new line inside the body starts a new member. These
			// anchored rules only run at the beginning of a line; parenthesized,
			// bracketed and operator-continued lines stay in their own states.
			[/^[ \t]+/, { token: '', switchTo: '@memberStart' }],
			[
				new RegExp(`^${modifierRegex.source}`),
				{
					cases: {
						'@keywords': { token: 'keyword', switchTo: '@memberStart' },
						'@default': { token: 'identifier', switchTo: '@memberStart' }
					}
				}
			],
			[new RegExp(`^${memberAccessorRegex.source}`), { token: 'keyword' }],
			[/(?=\{)/, { token: '', switchTo: '@memberAfterBlock' }],
			[/\}/, { token: 'delimiter.bracket', next: '@pop' }],
			[/;/, { token: 'delimiter', switchTo: '@memberStart' }],
			[continuationOperatorRegex, { token: 'delimiter', switchTo: '@memberContinued' }],
			[/\(/, { token: 'delimiter.parenthesis', next: '@memberParen' }],
			[/\[/, { token: 'delimiter.square', next: '@memberBracket' }],
			{ include: 'declarations' },
			{ include: 'common' }
		],

		memberParen: [
			[/\(/, { token: 'delimiter.parenthesis', next: '@memberParen' }],
			[/\)/, { token: 'delimiter.parenthesis', next: '@pop' }],
			[/\[/, { token: 'delimiter.square', next: '@memberBracket' }],
			{ include: 'declarations' },
			{ include: 'common' }
		],

		memberBracket: [
			[/\[/, { token: 'delimiter.square', next: '@memberBracket' }],
			[/\]/, { token: 'delimiter.square', next: '@pop' }],
			[/\(/, { token: 'delimiter.parenthesis', next: '@memberParen' }],
			{ include: 'declarations' },
			{ include: 'common' }
		],

		// A member line ending in an operator continues on the next line. Consume
		// its indentation and return to `memberRest` mid-line so the rest of the
		// expression is tokenized as ordinary code. Unindented continuation lines
		// stay in this state until a brace or semicolon restores the normal member
		// state, and braces opened here are balanced before a closing class brace.
		memberContinued: [
			[/^[ \t]+/, { token: '', switchTo: '@memberRest' }],
			[continuationOperatorRegex, { token: 'delimiter', switchTo: '@memberContinued' }],
			[/;/, { token: 'delimiter', switchTo: '@memberStart' }],
			[/\{/, { token: 'delimiter.bracket', next: '@memberContinuedBrace' }],
			[/\}/, { token: 'delimiter.bracket', next: '@pop' }],
			{ include: 'declarations' },
			{ include: 'common' }
		],

		memberContinuedBrace: [
			[/\{/, { token: 'delimiter.bracket', next: '@memberContinuedBrace' }],
			[/\}/, { token: 'delimiter.bracket', next: '@pop' }],
			{ include: 'declarations' },
			{ include: 'common' }
		],

		memberAfterBlock: [
			[/\{/, { token: 'delimiter.bracket', next: '@block' }],
			[/[ \t]*/, { token: '', switchTo: '@memberStart' }]
		],

		block: [
			[/\{/, { token: 'delimiter.bracket', next: '@block' }],
			[/\}/, { token: 'delimiter.bracket', next: '@pop' }],
			{ include: 'declarations' },
			{ include: 'common' }
		],

		common: [
			// `get` and `set` are contextual keywords: they are only keywords
			// when they introduce an accessor definition, e.g. `get value() {}`.
			// The accessor name may be an identifier (including Unicode names),
			// a private identifier (`get #value()`), a string or numeric literal
			// (`get "x-y"()`, `set 0(v)`), or a computed property name
			// (`get [Symbol.toStringTag]()`).
			// In every other position they are ordinary identifiers, for
			// example `import get from 'lodash/get'`, `get()` or `get[0]()`.
			[nonComputedAccessorRegex, 'keyword'],
			[computedBodyAccessorRegex, 'keyword'],
			[/[{}]/, 'delimiter.bracket'],
			{ include: 'base' }
		],

		base: [
			// identifiers and keywords
			[
				new RegExp('#?[a-z_$][$\\u200C\\u200D\\p{ID_Continue}]*', 'u'),
				{
					cases: {
						'@keywords': 'keyword',
						'@default': 'identifier'
					}
				}
			],
			[new RegExp('[A-Z][$\\u200C\\u200D\\p{ID_Continue}]*', 'u'), 'type.identifier'], // to show class names nicely
			[new RegExp('#?[$_\\p{ID_Start}][$\\u200C\\u200D\\p{ID_Continue}]*', 'u'), 'identifier'],
			// [/[A-Z][\w\$]*/, 'identifier'],

			// whitespace
			{ include: '@whitespace' },

			// regular expression: ensure it is terminated before beginning (otherwise it is an opeator)
			[
				/\/(?=([^\\\/]|\\.)+\/([dgimsuy]*)(\s*)(\.|;|,|\)|\]|\}|$))/,
				{ token: 'regexp', bracket: '@open', next: '@regexp' }
			],

			// delimiters and operators
			[/[()\[\]]/, '@brackets'],
			[/[<>](?!@symbols)/, '@brackets'],
			[/!(?=([^=]|$))/, 'delimiter'],
			[
				/@symbols/,
				{
					cases: {
						'@operators': 'delimiter',
						'@default': ''
					}
				}
			],

			// numbers
			[/(@digits)[eE]([\-+]?(@digits))?/, 'number.float'],
			[/(@digits)\.(@digits)([eE][\-+]?(@digits))?/, 'number.float'],
			[/0[xX](@hexdigits)n?/, 'number.hex'],
			[/0[oO]?(@octaldigits)n?/, 'number.octal'],
			[/0[bB](@binarydigits)n?/, 'number.binary'],
			[/(@digits)n?/, 'number'],

			// delimiter: after number because of .\d floats
			[/[;,.]/, 'delimiter'],

			// strings
			[/"([^"\\]|\\.)*$/, 'string.invalid'], // non-teminated string
			[/'([^'\\]|\\.)*$/, 'string.invalid'], // non-teminated string
			[/"/, 'string', '@string_double'],
			[/'/, 'string', '@string_single'],
			[/`/, 'string', '@string_backtick']
		],

		whitespace: [
			[/[ \t\r\n]+/, ''],
			[/\/\*\*(?!\/)/, 'comment.doc', '@jsdoc'],
			[/\/\*/, 'comment', '@comment'],
			[/\/\/.*$/, 'comment']
		],

		comment: [
			[/[^\/*]+/, 'comment'],
			[/\*\//, 'comment', '@pop'],
			[/[\/*]/, 'comment']
		],

		jsdoc: [
			[/[^\/*]+/, 'comment.doc'],
			[/\*\//, 'comment.doc', '@pop'],
			[/[\/*]/, 'comment.doc']
		],

		// We match regular expression quite precisely
		regexp: [
			[
				/(\{)(\d+(?:,\d*)?)(\})/,
				['regexp.escape.control', 'regexp.escape.control', 'regexp.escape.control']
			],
			[
				/(\[)(\^?)(?=(?:[^\]\\\/]|\\.)+)/,
				['regexp.escape.control', { token: 'regexp.escape.control', next: '@regexrange' }]
			],
			[/(\()(\?:|\?=|\?!)/, ['regexp.escape.control', 'regexp.escape.control']],
			[/[()]/, 'regexp.escape.control'],
			[/@regexpctl/, 'regexp.escape.control'],
			[/[^\\\/]/, 'regexp'],
			[/@regexpesc/, 'regexp.escape'],
			[/\\\./, 'regexp.invalid'],
			[/(\/)([dgimsuy]*)/, [{ token: 'regexp', bracket: '@close', next: '@pop' }, 'keyword.other']]
		],

		regexrange: [
			[/-/, 'regexp.escape.control'],
			[/\^/, 'regexp.invalid'],
			[/@regexpesc/, 'regexp.escape'],
			[/[^\]]/, 'regexp'],
			[
				/\]/,
				{
					token: 'regexp.escape.control',
					next: '@pop',
					bracket: '@close'
				}
			]
		],

		string_double: [
			[/[^\\"]+/, 'string'],
			[/@escapes/, 'string.escape'],
			[/\\./, 'string.escape.invalid'],
			[/"/, 'string', '@pop']
		],

		string_single: [
			[/[^\\']+/, 'string'],
			[/@escapes/, 'string.escape'],
			[/\\./, 'string.escape.invalid'],
			[/'/, 'string', '@pop']
		],

		string_backtick: [
			[/\$\{/, { token: 'delimiter.bracket', next: '@bracketCounting' }],
			[/[^\\`$]+/, 'string'],
			[/@escapes/, 'string.escape'],
			[/\\./, 'string.escape.invalid'],
			[/`/, 'string', '@pop']
		],

		bracketCounting: [
			[/\{/, 'delimiter.bracket', '@bracketCounting'],
			[/\}/, 'delimiter.bracket', '@pop'],
			{ include: 'common' }
		]
	}
};
