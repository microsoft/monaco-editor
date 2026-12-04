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
	brackets: [
		['{', '}'],
		['[', ']'],
		['(', ')']
	],
	autoClosingPairs: [
		{ open: '[', close: ']' },
		{ open: '{', close: '}' },
		{ open: '(', close: ')' },
		{ open: "'", close: "'", notIn: ['string', 'comment'] },
		{ open: '"', close: '"', notIn: ['string'] }
	],
	surroundingPairs: [
		{ open: '{', close: '}' },
		{ open: '[', close: ']' },
		{ open: '(', close: ')' },
		{ open: '"', close: '"' },
		{ open: "'", close: "'" }
	],
	folding: {
		markers: {
			start: new RegExp('^\\s*#pragma\\s+region\\b'),
			end: new RegExp('^\\s*#pragma\\s+endregion\\b')
		}
	}
};

// A raw string delimiter may contain dots, but Monarch splits a state name on dots, so `$S2`
// would see only the first part of `a.b`. Inside attribute arguments we therefore keep one raw
// state per number of dots (`raw1` for `a.b`, `raw2` for `a.b.c`, up to the 16 characters a
// delimiter may have) and rebuild the whole delimiter from its parts when matching the close.
const maxRawDelimiterDots = 16;
const rawDelimiterPart = String.raw`([^ ()\\\t.]*)`;
const attributeRawOpeners: languages.IMonarchLanguageRule[] = [];
const attributeRawStates: Record<string, languages.IMonarchLanguageRule[]> = {};
for (let dots = 1; dots <= maxRawDelimiterDots; dots++) {
	const parts = Array.from({ length: dots + 1 }, (_, i) => i + 1);
	attributeRawOpeners.push([
		new RegExp(`@encoding?R"${parts.map(() => rawDelimiterPart).join('\\.')}\\(`),
		{ token: 'string.raw.begin', next: `@raw${dots}.${parts.map((i) => `$${i}`).join('.')}` }
	]);
	attributeRawStates[`raw${dots}`] = [
		[/[^)]+/, 'string.raw'],
		[
			new RegExp(`\\)${parts.map((i) => `$S${i + 1}`).join('\\.')}"`),
			{ token: 'string.raw.end', next: '@pop' }
		],
		[/\)/, 'string.raw']
	];
}

export const language = <languages.IMonarchLanguage>{
	defaultToken: '',
	tokenPostfix: '.cpp',

	brackets: [
		{ token: 'delimiter.curly', open: '{', close: '}' },
		{ token: 'delimiter.parenthesis', open: '(', close: ')' },
		{ token: 'delimiter.square', open: '[', close: ']' },
		{ token: 'delimiter.angle', open: '<', close: '>' }
	],

	keywords: [
		'abstract',
		'amp',
		'array',
		'auto',
		'bool',
		'break',
		'case',
		'catch',
		'char',
		'class',
		'const',
		'constexpr',
		'const_cast',
		'continue',
		'cpu',
		'decltype',
		'default',
		'delegate',
		'delete',
		'do',
		'double',
		'dynamic_cast',
		'each',
		'else',
		'enum',
		'event',
		'explicit',
		'export',
		'extern',
		'false',
		'final',
		'finally',
		'float',
		'for',
		'friend',
		'gcnew',
		'generic',
		'goto',
		'if',
		'in',
		'initonly',
		'inline',
		'int',
		'interface',
		'interior_ptr',
		'internal',
		'literal',
		'long',
		'mutable',
		'namespace',
		'new',
		'noexcept',
		'nullptr',
		'__nullptr',
		'operator',
		'override',
		'partial',
		'pascal',
		'pin_ptr',
		'private',
		'property',
		'protected',
		'public',
		'ref',
		'register',
		'reinterpret_cast',
		'restrict',
		'return',
		'safe_cast',
		'sealed',
		'short',
		'signed',
		'sizeof',
		'static',
		'static_assert',
		'static_cast',
		'struct',
		'switch',
		'template',
		'this',
		'thread_local',
		'throw',
		'tile_static',
		'true',
		'try',
		'typedef',
		'typeid',
		'typename',
		'union',
		'unsigned',
		'using',
		'virtual',
		'void',
		'volatile',
		'wchar_t',
		'where',
		'while',

		// Alternative tokens for operators ([lex.key])
		'and',
		'and_eq',
		'bitand',
		'bitor',
		'compl',
		'not',
		'not_eq',
		'or',
		'or_eq',
		'xor',
		'xor_eq',

		'_asm', // reserved word with one underscores
		'_based',
		'_cdecl',
		'_declspec',
		'_fastcall',
		'_if_exists',
		'_if_not_exists',
		'_inline',
		'_multiple_inheritance',
		'_pascal',
		'_single_inheritance',
		'_stdcall',
		'_virtual_inheritance',
		'_w64',

		'__abstract', // reserved word with two underscores
		'__alignof',
		'__asm',
		'__assume',
		'__based',
		'__box',
		'__builtin_alignof',
		'__cdecl',
		'__clrcall',
		'__declspec',
		'__delegate',
		'__event',
		'__except',
		'__fastcall',
		'__finally',
		'__forceinline',
		'__gc',
		'__hook',
		'__identifier',
		'__if_exists',
		'__if_not_exists',
		'__inline',
		'__int128',
		'__int16',
		'__int32',
		'__int64',
		'__int8',
		'__interface',
		'__leave',
		'__m128',
		'__m128d',
		'__m128i',
		'__m256',
		'__m256d',
		'__m256i',
		'__m512',
		'__m512d',
		'__m512i',
		'__m64',
		'__multiple_inheritance',
		'__newslot',
		'__nogc',
		'__noop',
		'__nounwind',
		'__novtordisp',
		'__pascal',
		'__pin',
		'__pragma',
		'__property',
		'__ptr32',
		'__ptr64',
		'__raise',
		'__restrict',
		'__resume',
		'__sealed',
		'__single_inheritance',
		'__stdcall',
		'__super',
		'__thiscall',
		'__try',
		'__try_cast',
		'__typeof',
		'__unaligned',
		'__unhook',
		'__uuidof',
		'__value',
		'__virtual_inheritance',
		'__w64',
		'__wchar_t'
	],

	operators: [
		'=',
		'>',
		'<',
		'!',
		'~',
		'?',
		':',
		'==',
		'<=',
		'>=',
		'!=',
		'&&',
		'||',
		'++',
		'--',
		'+',
		'-',
		'*',
		'/',
		'&',
		'|',
		'^',
		'%',
		'<<',
		'>>',
		'+=',
		'-=',
		'*=',
		'/=',
		'&=',
		'|=',
		'^=',
		'%=',
		'<<=',
		'>>='
	],

	// we include these common regular expressions
	symbols: /[=><!~?:&|+\-*\/\^%]+/,
	escapes: /\\(?:[0abfnrtv\\"']|x[0-9A-Fa-f]{1,4}|u[0-9A-Fa-f]{4}|U[0-9A-Fa-f]{8})/,
	integersuffix: /([uU](ll|LL|l|L)|(ll|LL|l|L)?[uU]?)/,
	floatsuffix: /[fFlL]?/,
	encoding: /u|u8|U|L/,

	// The main tokenizer for our languages
	tokenizer: {
		root: [
			// C++ 11 Raw String
			[/@encoding?R\"(?:([^ ()\\\t]*))\(/, { token: 'string.raw.begin', next: '@raw.$1' }],

			// identifiers and keywords
			[
				/[a-zA-Z_]\w*/,
				{
					cases: {
						'@keywords': { token: 'keyword.$0' },
						'@default': 'identifier'
					}
				}
			],

			// The preprocessor checks must be before whitespace as they check /^\s*#/ which
			// otherwise fails to match later after other whitespace has been removed.

			// Inclusion
			[/^\s*#\s*include/, { token: 'keyword.directive.include', next: '@include' }],

			// Preprocessor directive
			[/^\s*#\s*\w+/, 'keyword.directive'],

			// whitespace
			{ include: '@whitespace' },

			// [[ attributes ]].
			[/\[\s*\[/, { token: 'annotation', next: '@annotation' }],
			// delimiters and operators
			[/[{}()<>\[\]]/, '@brackets'],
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
			[/\d*\d+[eE]([\-+]?\d+)?(@floatsuffix)/, 'number.float'],
			[/\d*\.\d+([eE][\-+]?\d+)?(@floatsuffix)/, 'number.float'],
			[/0[xX][0-9a-fA-F']*[0-9a-fA-F](@integersuffix)/, 'number.hex'],
			[/0[0-7']*[0-7](@integersuffix)/, 'number.octal'],
			[/0[bB][0-1']*[0-1](@integersuffix)/, 'number.binary'],
			[/\d[\d']*\d(@integersuffix)/, 'number'],
			[/\d(@integersuffix)/, 'number'],

			// delimiter: after number because of .\d floats
			[/[;,.]/, 'delimiter'],

			// strings
			[/"([^"\\]|\\.)*$/, 'string.invalid'], // non-teminated string
			[/"/, 'string', '@string'],

			// characters
			[/'[^\\']'/, 'string'],
			[/(')(@escapes)(')/, ['string', 'string.escape', 'string']],
			[/'/, 'string.invalid']
		],

		whitespace: [
			[/[ \t\r\n]+/, ''],
			[/\/\*\*(?!\/)/, 'comment.doc', '@doccomment'],
			[/\/\*/, 'comment', '@comment'],
			[/\/\/.*\\$/, 'comment', '@linecomment'],
			[/\/\/.*$/, 'comment']
		],

		comment: [
			[/[^\/*]+/, 'comment'],
			[/\*\//, 'comment', '@pop'],
			[/[\/*]/, 'comment']
		],

		//For use with continuous line comments
		linecomment: [
			[/.*[^\\]$/, 'comment', '@pop'],
			[/[^]+/, 'comment']
		],

		//Identical copy of comment above, except for the addition of .doc
		doccomment: [
			[/[^\/*]+/, 'comment.doc'],
			[/\*\//, 'comment.doc', '@pop'],
			[/[\/*]/, 'comment.doc']
		],

		string: [
			[/[^\\"]+/, 'string'],
			// C++ splices the last backslash of a line before it reads escapes, so a backslash in
			// front of it escapes the first character of the next line
			[/\\\\$/, { token: 'string.escape', next: '@splicedescape' }],
			[/\\$/, 'string.escape'],
			[/@escapes/, 'string.escape'],
			[/\\./, 'string.escape.invalid'],
			[/"/, 'string', '@pop']
		],

		raw: [
			[/[^)]+/, 'string.raw'],
			[/\)$S2\"/, { token: 'string.raw.end', next: '@pop' }],
			[/\)/, 'string.raw']
		],

		// a line holding only a backslash is removed by the splice, so the pending escape waits for the next line
		splicedescape: [
			[/^\\$/, 'string.escape'],
			[/./, 'string.escape', '@pop']
		],

		attributecharacter: [
			[/[^\\']+/, 'string'],
			[/\\\\$/, { token: 'string', next: '@attributecharacterescape' }],
			[/\\$/, 'string'],
			[/\\./, 'string'],
			[/'/, 'string', '@pop']
		],

		attributecharacterescape: [
			[/^\\$/, 'string'],
			[/./, 'string', '@pop']
		],

		...attributeRawStates,

		annotation: [
			{ include: '@whitespace' },
			// C++ 11 raw string, before the identifier rule so the `R` prefix is not an annotation name
			...attributeRawOpeners,
			[/@encoding?R\"(?:([^ ()\\\t.]*))\(/, { token: 'string.raw.begin', next: '@raw.$1' }],
			// numbers, so the digit separators in `1'2'3` do not open a character literal
			// (a hexadecimal float can also have them after the radix point)
			[/\d(?:\w|'\w|\.)*/, 'annotation'],
			// characters of any length, before the string quote so `'a"'` does not open a string
			[/'(?:[^\\']|\\.)*'/, 'string'],
			// a character literal continued over a line splice
			[/'(?=(?:[^\\']|\\.)*\\?\\$)/, { token: 'string', next: '@attributecharacter' }],
			// a line ending in a backslash continues the string, whatever precedes that backslash
			[/"(?:[^"\\]|\\.)*(?<!\\)$/, 'string.invalid'], // non-terminated string
			[/"/, 'string', '@string'],
			[/using|alignas/, 'keyword'],
			[/[a-zA-Z0-9_]+/, 'annotation'],
			[/[,:]/, 'delimiter'],
			[/[()]/, '@brackets'],
			[/\]\s*\]/, { token: 'annotation', next: '@pop' }]
		],

		include: [
			[
				/(\s*)(<)([^<>]*)(>)/,
				[
					'',
					'keyword.directive.include.begin',
					'string.include.identifier',
					{ token: 'keyword.directive.include.end', next: '@pop' }
				]
			],
			[
				/(\s*)(")([^"]*)(")/,
				[
					'',
					'keyword.directive.include.begin',
					'string.include.identifier',
					{ token: 'keyword.directive.include.end', next: '@pop' }
				]
			]
		]
	}
};
