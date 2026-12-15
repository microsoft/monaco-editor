/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import type { languages } from '../../../editor';

export const conf: languages.LanguageConfiguration = {
	comments: {
		blockComment: ['(*', '*)']
	},
	brackets: [
		['{', '}'],
		['[', ']'],
		['(', ')'],
		['[|', '|]']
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
		{ open: '"', close: '"' }
	],
	folding: {
		markers: {
			start: new RegExp('^\\s*\\(\\*\\s*#region\\b'),
			end: new RegExp('^\\s*\\(\\*\\s*#endregion\\b')
		}
	}
};

type Rules = languages.IMonarchLanguageRule[];

// {id| ... |id}, where id may be empty. The state argument ($S2) holds the id.
function quotedStringRules(token: string): Rules {
	return [
		[/[^|]+/, token],
		[
			/\|([a-z_]*)\}/,
			{
				cases: {
					'$1==$S2': { token, next: '@pop' },
					'@default': token
				}
			}
		],
		[/\|/, token]
	];
}

// Comments nest, and like the OCaml lexer we skip character, string and quoted
// string literals inside them, so a "*)" inside one of those does not end the
// comment. Every token in the comment, literals included, is `token`.
function commentStates(name: string, token: string): Record<string, Rules> {
	return {
		[name]: [
			[/[^(*"'{]+/, token],
			[/\(\*/, token, '@push'],
			[/\*\)/, token, '@pop'],
			[/'(?:[^\\']|@escapes)'/, token],
			[/"/, token, `@${name}String`],
			[/\{(?:%%?@attrName\s*)?([a-z_]*)\|/, token, `@${name}QuotedString.$1`],
			[/./, token]
		],
		[`${name}String`]: [
			[/[^\\"]+/, token],
			[/\\.?/, token],
			[/"/, token, '@pop']
		],
		[`${name}QuotedString`]: quotedStringRules(token)
	};
}

export const language = <languages.IMonarchLanguage>{
	defaultToken: 'invalid',
	tokenPostfix: '.ocaml',

	brackets: [
		{ open: '{', close: '}', token: 'delimiter.curly' },
		{ open: '[|', close: '|]', token: 'delimiter.square' },
		{ open: '[', close: ']', token: 'delimiter.square' },
		{ open: '(', close: ')', token: 'delimiter.parenthesis' }
	],

	keywords: [
		'and',
		'as',
		'assert',
		'begin',
		'class',
		'constraint',
		'do',
		'done',
		'downto',
		'effect',
		'else',
		'end',
		'exception',
		'external',
		'false',
		'for',
		'fun',
		'function',
		'functor',
		'if',
		'in',
		'include',
		'inherit',
		'initializer',
		'lazy',
		'let',
		'match',
		'method',
		'module',
		'mutable',
		'new',
		'nonrec',
		'object',
		'of',
		'open',
		'private',
		'rec',
		'sig',
		'struct',
		'then',
		'to',
		'true',
		'try',
		'type',
		'val',
		'virtual',
		'when',
		'while',
		'with',
		// not lexer keywords, but built-in location values that read like them
		'__FILE__',
		'__FUNCTION__',
		'__LINE__',
		'__LINE_OF__',
		'__LOC__',
		'__LOC_OF__',
		'__MODULE__',
		'__POS__',
		'__POS_OF__'
	],

	// keywords that are infix operators
	operatorKeywords: ['asr', 'land', 'lor', 'lsl', 'lsr', 'lxor', 'mod', 'or'],

	symbols: /[!#$%&*+\-.\/:<=>?@^|~]+/,
	delimiters: ['.', '..', ':'],

	// \\ \" \' \n \t \b \r \space \ddd \xhh \o000
	escapes: /\\(?:[\\"'ntbr ]|\d{3}|x[\da-fA-F]{2}|o[0-3][0-7]{2})/,

	decimal: /\d[\d_]*/,
	hex: /0[xX][\da-fA-F][\da-fA-F_]*/,
	intSuffix: /[lLn]?/,

	// attribute and extension names, e.g. deriving, ppx_lwt.lwt
	attrName: /[A-Za-z_][\w'.]*/,

	tokenizer: {
		root: [
			// identifiers, keywords and labels (~label, ?label)
			[
				/[~?]?[a-z_][\w']*/,
				{
					cases: {
						'@keywords': 'keyword',
						'@operatorKeywords': 'operator',
						'@default': 'identifier'
					}
				}
			],

			// constructors and module names
			[/[A-Z][\w']*/, 'type.identifier'],

			// polymorphic variants
			[/`[A-Za-z_][\w']*/, 'type.identifier'],

			{ include: '@whitespace' },

			{ include: '@numbers' },

			// characters (before type variables, so 'a' is a char and 'a is a type variable)
			[/'[^\\']'/, 'string'],
			[/(')(@escapes)(')/, ['string', 'string.escape', 'string']],
			[/'[A-Za-z_][\w']*/, 'type'],
			[/'/, 'string.invalid'],

			// strings
			[/"/, 'string', '@string'],
			// quoted strings {id|...|id} and quoted extensions {%ext|...|}, {%%ext id|...|id}
			[/\{(?:%%?@attrName\s*)?([a-z_]*)\|/, 'string', '@quotedString.$1'],

			// attributes and extension nodes: [@attr], [@@attr], [@@@attr], [%ext], [%%ext]
			[/(\[)(@{1,3}|%{1,2})(\s*)(@attrName)/, ['@brackets', 'annotation', '', 'annotation']],

			// brackets ([| and |] before the single-character ones and operators)
			[/\[\||\|\]/, '@brackets'],
			[/[{}()\[\]]/, '@brackets'],

			// delimiters and operators
			[/[;,]/, 'delimiter'],
			[
				/@symbols/,
				{
					cases: {
						'@delimiters': 'delimiter',
						'@default': 'operator'
					}
				}
			]
		],

		whitespace: [
			[/[ \t\r\n\f]+/, ''],
			// (** is a doc comment, but (**) and (*** are not
			[/\(\*\*(?![*)])/, 'comment.doc', '@docComment'],
			[/\(\*/, 'comment', '@comment']
		],

		...commentStates('comment', 'comment'),
		...commentStates('docComment', 'comment.doc'),

		numbers: [
			// a float needs a fractional part, an exponent, or both
			[/@hex(\.[\da-fA-F_]*([pP][+\-]?@decimal)?|[pP][+\-]?@decimal)/, 'number.float'],
			[/@hex@intSuffix/, 'number.hex'],
			[/0[oO][0-7][0-7_]*@intSuffix/, 'number.octal'],
			[/0[bB][01][01_]*@intSuffix/, 'number.binary'],
			[/@decimal(\.[\d_]*([eE][+\-]?@decimal)?|[eE][+\-]?@decimal)/, 'number.float'],
			[/@decimal@intSuffix/, 'number']
		],

		string: [
			[/[^\\"]+/, 'string'],
			[/\\$/, 'string.escape'], // line continuation
			[/@escapes/, 'string.escape'],
			[/\\u\{[\da-fA-F]{1,6}\}/, 'string.escape'],
			[/\\./, 'string.escape.invalid'],
			[/"/, 'string', '@pop']
		],

		quotedString: quotedStringRules('string')
	}
};
