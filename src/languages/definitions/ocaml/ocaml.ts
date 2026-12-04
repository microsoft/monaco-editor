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
		'or',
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
	operatorKeywords: ['asr', 'land', 'lor', 'lsl', 'lsr', 'lxor', 'mod'],

	symbols: /[!#$%&*+\-.\/:<=>?@^|~]+/,
	delimiters: ['.', '..', ':'],

	// \\ \" \' \n \t \b \r \space \ddd \xhh \o000
	escapes: /\\(?:[\\"'ntbr ]|\d{3}|x[\da-fA-F]{2}|o[0-3][0-7]{2})/,

	decimal: /\d[\d_]*/,
	hex: /0[xX][\da-fA-F][\da-fA-F_]*/,
	intSuffix: /[lLn]?/,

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
			[/\{([a-z_]*)\|/, 'string', '@quotedString.$1'],

			// attributes and extension nodes: [@attr], [@@attr], [@@@attr], [%ext], [%%ext]
			[/(\[)(@{1,3}|%{1,2})([a-z_][\w'.]*)/, ['@brackets', 'annotation', 'annotation']],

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
			[/[ \t\r\n]+/, ''],
			// (** is a doc comment, but (**) and (*** are not
			[/\(\*\*(?![*)])/, 'comment.doc', '@docComment'],
			[/\(\*/, 'comment', '@comment']
		],

		comment: [
			[/[^(*"]+/, 'comment'],
			[/\(\*/, 'comment', '@push'],
			[/\*\)/, 'comment', '@pop'],
			// the OCaml lexer reads string literals inside comments, so "*)" does not end one
			[/"(?:[^"\\]|\\.)*"/, 'comment'],
			[/[(*"]/, 'comment']
		],

		docComment: [
			[/[^(*"]+/, 'comment.doc'],
			[/\(\*/, 'comment.doc', '@push'],
			[/\*\)/, 'comment.doc', '@pop'],
			[/"(?:[^"\\]|\\.)*"/, 'comment.doc'],
			[/[(*"]/, 'comment.doc']
		],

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

		// {id| ... |id}, where id may be empty
		quotedString: [
			[/[^|]+/, 'string'],
			[
				/\|([a-z_]*)\}/,
				{
					cases: {
						'$1==$S2': { token: 'string', next: '@pop' },
						'@default': 'string'
					}
				}
			],
			[/\|/, 'string']
		]
	}
};
