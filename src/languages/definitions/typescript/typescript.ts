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

const trivia = `(?:[ \\t]|${blockComment.source})`;
const triviaStar = `(?:${trivia})*`;
const triviaPlus = `(?:${trivia})+`;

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
const parenAtom = `(?:[^()"'\\x60\\\\/]|\\/(?![*\\\\/])|${stringLiteral.source}|${templateLiteral.source}|${blockComment.source}|\\/\\/[^\\r\\n]*|\\([^()]*\\))`;
const unclosedParameterList = `\\((?:${parenAtom})*`;
const nonOperatorName = `(?!(?:instanceof|in|as|satisfies|of)(?![$\\u200C\\u200D\\p{ID_Continue}]))${identifierName.source}`;
const nonComputedNameBoundary = `(?:${triviaPlus}(?:${identifierName.source}|${numericLiteral.source})|${triviaStar}(?:${privateIdentifier.source}|${stringLiteral.source}))`;
const speculativeNonComputedNameBoundary = `(?:${triviaPlus}(?:${nonOperatorName}|${numericLiteral.source})|${triviaStar}(?:${privateIdentifier.source}|${stringLiteral.source}))`;

// A return type is only inspected by a lookahead; it never changes how the type
// itself is tokenized. Keep the common TypeScript type forms accepted here
// (literals, references, generics, arrays, object/tuple/function types and
// unions/intersections) without trying to be a complete TypeScript parser.
const typeAtom = `(?:${identifierName.source}|${stringLiteral.source}|${templateLiteral.source}|${numericLiteral.source})`;
const typeArguments = `<[^<>]*(?:<[^<>]*(?:<[^<>]*>[^<>]*)*>[^<>]*)*>`;
const indexedType = `\\[[^\\[\\]{}\\r\\n]*\\]`;
const typeSuffix = `(?:${triviaStar}${typeArguments})?(?:${triviaStar}${indexedType})*`;
const bareTypeName = `${typeAtom}(?:${triviaStar}\\.${triviaStar}${typeAtom})*`;
const objectType = balanced('{', '}', 2);
const typePrefix = `(?:(?:keyof|typeof|readonly|unique|infer|new|abstract)${triviaPlus})?`;
const simpleReturnType = `(?:${objectType}|${computedName}|${bareTypeName})${typeSuffix}`;
const parenthesizedOrFunction = `${parameterList}(?:${triviaStar}=>${triviaStar}${typePrefix}${simpleReturnType})?`;
const typeCore = `(?:${objectType}|${computedName}|${parenthesizedOrFunction}|${bareTypeName})`;
const typePrimary = `${typePrefix}${typeCore}${typeSuffix}`;
const typeExpression = `[|&]?${triviaStar}${typePrimary}(?:${triviaStar}[|&]${triviaStar}${typePrimary})*`;
const typeAnnotation = `:${triviaStar}${typeExpression}`;
const afterParameters = `${triviaStar}(?:${typeAnnotation}${triviaStar})?`;

// Completed comments are matched deterministically so failed lookaheads cannot
// backtrack across adjacent comments. After the last real token on a line only
// whitespace, completed comments, or one unfinished comment may remain.
const trailingLineEnd = `(?:${trivia})*(?:\\/\\/[^\\r\\n]*|\\/\\*(?:[^*]|\\*(?!\\/))*)?$`;
const signatureEnd = `[;,\\}]`;
const afterParamsLineEnd = `(?:${trailingLineEnd}|${triviaStar}:${triviaStar}(?:${typeExpression}${trailingLineEnd}|[^;{}]*$))`;
const nonComputedMemberSuffix = `(?:${trailingLineEnd}|${speculativeNonComputedNameBoundary}(?:${trailingLineEnd}|${triviaStar}${parameterList}(?:${afterParameters}${signatureEnd}|${afterParamsLineEnd})|${triviaStar}${unclosedParameterList}$))`;
const computedMemberSuffix = `(?:${trailingLineEnd}|${triviaStar}${computedName}(?:${trailingLineEnd}|${triviaStar}${parameterList}(?:${afterParamsLineEnd}|${triviaStar}:${triviaStar}${typeExpression}${triviaStar}${signatureEnd})|${triviaStar}${unclosedParameterList}$))`;

// `get`/`set` are accessor keywords when followed by a property name and a
// parameter list. A non-computed name followed by `(` can only be an accessor,
// while a computed name is only an accessor when its parameter list is
// followed by a TypeScript return type and/or a body; otherwise `get [0]()`
// is an indexed call.
// Comments are only inspected by the lookahead and are still tokenized as
// comments. Because Monarch tokenizes line by line, member-boundary rules
// (line start, or after `{`, `}`, `;` or `,`) speculatively keep accessor
// headers highlighted when the name, parameters, or body continue on the next
// line. Signature-only declarations are also limited to those member
// boundaries so ternary/expression forms such as
// `flag ? get[0]() : fallback` are not treated as declarations.
const nonComputedAccessorRegex = new RegExp(
	`(get|set)(?=${nonComputedNameBoundary}${triviaStar}${parameterList}${afterParameters}\\{)`,
	'u'
);
const computedAccessorRegex = new RegExp(
	`(get|set)(?=${triviaStar}${computedName}${triviaStar}${parameterList}${afterParameters}\\{)`,
	'u'
);
const lineStartNonComputedRegex = new RegExp(
	`^([ \\t]*)(get|set)(?=${nonComputedMemberSuffix})`,
	'u'
);
const lineStartComputedRegex = new RegExp(`^([ \\t]*)(get|set)(?=${computedMemberSuffix})`, 'u');
const delimiterNonComputedRegex = new RegExp(
	`([;,])([ \\t]*)(get|set)(?=${nonComputedMemberSuffix})`,
	'u'
);
const delimiterComputedRegex = new RegExp(
	`([;,])([ \\t]*)(get|set)(?=${computedMemberSuffix})`,
	'u'
);
const openBraceNonComputedRegex = new RegExp(
	`(\\{)([ \\t]*)(get|set)(?=${nonComputedMemberSuffix})`,
	'u'
);
const openBraceComputedRegex = new RegExp(
	`(\\{)([ \\t]*)(get|set)(?=${computedMemberSuffix})`,
	'u'
);
const closeBraceNonComputedRegex = new RegExp(
	`(\\})([ \\t]*)(get|set)(?=${nonComputedMemberSuffix})`,
	'u'
);
const closeBraceComputedRegex = new RegExp(
	`(\\})([ \\t]*)(get|set)(?=${computedMemberSuffix})`,
	'u'
);

// Import/export specifier lists are member-like comma-separated lists, but
// accessor declarations cannot appear in them. Track their braces so a final
// `set` or `get` before `}` stays an identifier.
const importClauseStartRegex = new RegExp(
	`(?:import|export)(?=[ \\t]+(?:type[ \\t]+)?(?:${identifierName.source}[ \\t]*,[ \\t]*)?\\{)`,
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
		root: [
			// A member can start right after a brace on the same line. Match the
			// brace and accessor keyword together so the brace keeps its token
			// type and the lookahead can inspect the rest of the member header.
			[openBraceNonComputedRegex, ['delimiter.bracket', '', 'keyword']],
			[openBraceComputedRegex, ['delimiter.bracket', '', 'keyword']],
			[closeBraceNonComputedRegex, ['delimiter.bracket', '', 'keyword']],
			[closeBraceComputedRegex, ['delimiter.bracket', '', 'keyword']],
			[/[{}]/, 'delimiter.bracket'],
			// `import { ... }` / `export { ... }` enter a state where accessor
			// rules are disabled until the closing brace.
			[importClauseStartRegex, { token: 'keyword', next: '@importClause' }],
			{ include: 'common' }
		],

		// Import/export specifier lists cannot contain accessor declarations.
		// Keep their braces in dedicated states so a final `set` or `get` in a
		// multiline list cannot match the member-boundary rules in `common`.
		importClause: [
			[/\{/, { token: 'delimiter.bracket', switchTo: '@importSpecifiers' }],
			{ include: 'base' }
		],

		importSpecifiers: [[/\}/, { token: 'delimiter.bracket', next: '@pop' }], { include: 'base' }],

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
			[computedAccessorRegex, 'keyword'],
			// Speculative header/signature rules only run at a member boundary:
			// start of a line, or directly after `{`, `}`, `;` or `,`.
			[lineStartNonComputedRegex, ['', 'keyword']],
			[lineStartComputedRegex, ['', 'keyword']],
			[delimiterNonComputedRegex, ['delimiter', '', 'keyword']],
			[delimiterComputedRegex, ['delimiter', '', 'keyword']],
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
