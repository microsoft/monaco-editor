/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { languages } from '../../../editor';

// Lean's syntax is extensible: the set of keywords depends on the imported libraries, so no
// static grammar can be complete. This tokenizer follows Lean's lexical rules (comments,
// identifiers, literals) exactly, and highlights the keywords of core Lean plus the tactics
// most commonly found in Lean and Mathlib sources.

// Letter-like characters that may start or continue an identifier, besides ASCII letters and `_`:
// lowercase Greek except λ, uppercase Greek except Π and Σ, Coptic, polytonic Greek, the
// letter-like symbol block (ℕ, ℤ, ...), mathematical script/double-struck/fraktur letters,
// Latin-1 supplement letters except × and ÷, and Latin Extended-A.
const letterLike = String.raw`\u03b1-\u03ba\u03bc-\u03c9\u0391-\u039f\u03a1\u03a2\u03a4-\u03a9\u03ca-\u03fb\u1f00-\u1ffe\u2100-\u214f\u{1d49c}-\u{1d59f}\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u00ff\u0100-\u017f`;

// Subscript digits and letters (x₁, aᵢ), which may continue but not start an identifier.
const subscripts = String.raw`\u2080-\u2089\u2090-\u209c\u1d62-\u1d6a\u2c7c`;

const idFirst = new RegExp(`[A-Za-z_${letterLike}]`, 'u');
const idRest = new RegExp(`[A-Za-z0-9_'!?${letterLike}${subscripts}]`, 'u');

export const conf: languages.LanguageConfiguration = {
	comments: {
		lineComment: '--',
		blockComment: ['/-', '-/']
	},
	wordPattern: new RegExp(`${idFirst.source}${idRest.source}*|\\d+`, 'u'),
	brackets: [
		['(', ')'],
		['[', ']'],
		['{', '}'],
		['⟨', '⟩'],
		['⦃', '⦄'],
		['⟦', '⟧'],
		['‹', '›']
	],
	autoClosingPairs: [
		{ open: '(', close: ')' },
		{ open: '[', close: ']' },
		{ open: '{', close: '}' },
		{ open: '⟨', close: '⟩' },
		{ open: '⦃', close: '⦄' },
		{ open: '⟦', close: '⟧' },
		{ open: '‹', close: '›' },
		{ open: '«', close: '»', notIn: ['string', 'comment'] },
		{ open: '"', close: '"', notIn: ['string', 'comment'] }
	],
	surroundingPairs: [
		{ open: '(', close: ')' },
		{ open: '[', close: ']' },
		{ open: '{', close: '}' },
		{ open: '⟨', close: '⟩' },
		{ open: '⦃', close: '⦄' },
		{ open: '⟦', close: '⟧' },
		{ open: '‹', close: '›' },
		{ open: '«', close: '»' },
		{ open: '"', close: '"' }
	],
	onEnterRules: [
		{
			// Indent after a line that opens a block: `:= by`, `do`, `where`, `match … with`, `=>`, ...
			beforeText: /(?::=|\bby|\bdo|\bwhere|\bwith|\bthen|\belse|\bfrom|=>|↦)\s*$/,
			action: { indentAction: languages.IndentAction.Indent }
		}
	],
	folding: {
		// Lean is layout-sensitive: tactic blocks, `do` blocks and `where` clauses are indented.
		offSide: true,
		markers: {
			// `namespace`, `section` and `mutual` blocks are usually not indented, so fold them
			// up to their `end`.
			start: /^\s*(?:noncomputable\s+)?(?:namespace|section|mutual)\b/,
			end: /^\s*end\b/
		}
	}
};

export const language = <languages.IMonarchLanguage>{
	defaultToken: '',
	tokenPostfix: '.lean',
	unicode: true,

	brackets: [
		{ token: 'delimiter.parenthesis', open: '(', close: ')' },
		{ token: 'delimiter.square', open: '[', close: ']' },
		{ token: 'delimiter.curly', open: '{', close: '}' },
		{ token: 'delimiter.angle', open: '⟨', close: '⟩' },
		{ token: 'delimiter.curly', open: '⦃', close: '⦄' },
		{ token: 'delimiter.square', open: '⟦', close: '⟧' },
		{ token: 'delimiter.angle', open: '‹', close: '›' }
	],

	// Commands, declaration modifiers and term-level keywords of core Lean.
	keywords: [
		'Prop',
		'Sort',
		'Type',
		'abbrev',
		'assert!',
		'attribute',
		'axiom',
		'break',
		'builtin_initialize',
		'by',
		'calc',
		'catch',
		'class',
		'coinductive',
		'continue',
		'dbg_trace',
		'declare_syntax_cat',
		'decreasing_by',
		'def',
		'deriving',
		'do',
		'elab',
		'elab_rules',
		'else',
		'end',
		'example',
		'export',
		'extends',
		'finally',
		'for',
		'forall',
		'from',
		'fun',
		'have',
		'haveI',
		'hiding',
		'if',
		'import',
		'in',
		'include',
		'inductive',
		'infix',
		'infixl',
		'infixr',
		'initialize',
		'instance',
		'lemma',
		'let',
		'letI',
		'local',
		'macro',
		'macro_rules',
		'match',
		'meta',
		'module',
		'mut',
		'mutual',
		'namespace',
		'nofun',
		'nomatch',
		'noncomputable',
		'nonrec',
		'notation',
		'omit',
		'opaque',
		'open',
		'panic!',
		'partial',
		'partial_fixpoint',
		'postfix',
		'prefix',
		'prelude',
		'private',
		'protected',
		'public',
		'renaming',
		'repeat',
		'return',
		'scoped',
		'section',
		'set_option',
		'show',
		'sorry',
		'structure',
		'suffices',
		'syntax',
		'termination_by',
		'termination_by?',
		'then',
		'theorem',
		'this',
		'try',
		'universe',
		'unless',
		'unreachable!',
		'unsafe',
		'variable',
		'where',
		'while',
		'with'
	],

	// Common tactics and tactic modifiers. Names that are just as often used as ordinary terms or
	// variables (`rfl`, `decide`, `trivial`, `funext`, `left`, `next`, ...) are left out on purpose.
	tactics: [
		'admit',
		'aesop',
		'all_goals',
		'any_goals',
		'apply',
		'apply?',
		'assumption',
		'at',
		'by_cases',
		'by_contra',
		'case',
		'cases',
		"cases'",
		'constructor',
		'contradiction',
		'conv',
		'dsimp',
		'erw',
		'exact',
		'exact?',
		'exact_mod_cast',
		'exfalso',
		'exists',
		'existsi',
		'field_simp',
		'gcongr',
		'generalize',
		'grind',
		'induction',
		"induction'",
		'infer_instance',
		'injection',
		'intro',
		'intros',
		'iterate',
		'linarith',
		'native_decide',
		'nlinarith',
		'norm_cast',
		'norm_num',
		'nth_rewrite',
		'nth_rw',
		'obtain',
		'omega',
		'only',
		'positivity',
		'push_cast',
		'push_neg',
		'rcases',
		'refine',
		"refine'",
		'rename_i',
		'revert',
		'rewrite',
		'ring',
		'ring_nf',
		'rintro',
		'rw',
		'rw?',
		'rwa',
		'show_term',
		'simp',
		'simp?',
		'simp_all',
		'simp_rw',
		'simpa',
		'specialize',
		'subst',
		'tauto',
		'unfold',
		'using'
	],

	constants: ['false', 'true'],

	idFirst,
	idRest,
	// An identifier component is either a run of identifier characters or any text quoted in
	// «guillemets»; components are joined by dots (`Nat.succ_le`, `«my file».lemma`).
	idComponent: /(?:@idFirst@idRest*|«[^»]*»)/,
	identifier: /@idComponent(?:\.@idComponent)*/,

	escapes: /\\(?:[\\"'rnt]|x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4})/,
	interpolationEscapes: /\\(?:[\\"'rnt{]|x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4})/,

	// Runs of operator characters, including Unicode math symbols (→, ↔, ≤, ∧, ⊢, ...) and
	// superscripts (⁻¹). A run never swallows the start of a comment, nor ∀ / ∃ (binders).
	symbols: new RegExp(
		String.raw`(?:(?!--|\/-)[!$%&*+\-\/<=>?\\^|~:#.·•]|(?![∀∃])[\p{Sm}\p{So}\u00b2\u00b3\u00b9\u2070\u2074-\u207f])+`,
		'u'
	),

	digits: /\d(?:_*\d)*/,

	tokenizer: {
		root: [
			{ include: '@whitespace' },

			// @[attribute, ...]
			[/@@\[/, { token: 'annotation', next: '@attribute' }],

			// #check, #eval, #print, ...
			[/#[A-Za-z_][A-Za-z0-9_!?]*/, 'keyword.directive'],

			// Prefixed string literals: interpolated s!"..", m!"..", f!"..", raw r#".."#, bytes b"..".
			// These must come before identifiers, since `s!` would otherwise lex as an identifier.
			[/[smf]!"/, { token: 'string', next: '@interpolatedString' }],
			[/r(#*)"/, { token: 'string', next: '@rawString.$1' }],
			[/b"/, { token: 'string', next: '@string' }],

			// Name literals `foo.bar and ``foo.bar, and syntax quotations `(...)
			[/``?@identifier/, 'string.name'],
			[/(``?)(\()/, ['delimiter', '@brackets']],
			[/`+/, 'delimiter'],

			// Binders written as symbols
			[/[λΠΣ∀∃]/, 'keyword'],

			// identifiers and keywords
			[
				/@identifier/,
				{
					cases: {
						'@keywords': { token: 'keyword.$0' },
						'@tactics': { token: 'keyword.$0' },
						'@constants': 'constant',
						// By convention, names whose last component is capitalized denote types,
						// structures, classes and propositions.
						'~(?:.*\\.)?[A-Zℕℤℚℝℂ][^.]*': 'type.identifier',
						'@default': 'identifier'
					}
				}
			],

			// character literals
			[/'(?:[^\\']|@escapes)'/, 'string'],

			// numeric projections: p.1, h.2.1 (before numbers, so `.1.2` is not read as a float)
			[/(\.)(\d+)/, ['delimiter', 'number']],

			// numbers
			[/0[xX](?:_*[0-9a-fA-F])+/, 'number.hex'],
			[/0[bB](?:_*[01])+/, 'number.binary'],
			[/0[oO](?:_*[0-7])+/, 'number.octal'],
			[/@digits(?:\.@digits)?[eE][+\-]?@digits/, 'number.float'],
			[/@digits\.@digits/, 'number.float'],
			[/@digits/, 'number'],

			// strings
			[/"/, { token: 'string', next: '@string' }],

			// delimiters and operators
			[/[()[\]{}⟨⟩⦃⦄⟦⟧‹›]/, '@brackets'],
			[/[;,@@']/, 'delimiter'],
			[/@symbols/, 'delimiter']
		],

		whitespace: [[/[ \t\r\n]+/, ''], { include: '@comments' }],

		comments: [
			// `/--` starts a doc comment and `/-!` a module doc comment; plain `/-` a block comment.
			[/\/-[-!]/, 'comment.doc', '@docComment'],
			[/\/-/, 'comment', '@comment'],
			[/--.*$/, 'comment']
		],

		// Block comments nest: every `/-` needs its own `-/`.
		comment: [
			[/[^\/-]+/, 'comment'],
			[/\/-/, 'comment', '@push'],
			[/-\//, 'comment', '@pop'],
			[/[\/-]/, 'comment']
		],

		docComment: [
			[/[^\/-]+/, 'comment.doc'],
			[/\/-/, 'comment.doc', '@push'],
			[/-\//, 'comment.doc', '@pop'],
			[/[\/-]/, 'comment.doc']
		],

		attribute: [
			{ include: '@comments' },
			[/\]/, 'annotation', '@pop'],
			[/\[/, 'annotation', '@push'],
			[/"/, { token: 'string', next: '@string' }],
			[/[^\[\]"\/-]+/, 'annotation'],
			[/[\/-]/, 'annotation']
		],

		// Strings may span lines. A backslash at the end of a line is a string gap.
		string: [
			[/[^\\"]+/, 'string'],
			[/@escapes/, 'string.escape'],
			[/\\$/, 'string.escape'],
			[/\\./, 'string.escape.invalid'],
			[/"/, { token: 'string', next: '@pop' }]
		],

		interpolatedString: [
			[/[^\\"{]+/, 'string'],
			[/@interpolationEscapes/, 'string.escape'],
			[/\\$/, 'string.escape'],
			[/\\./, 'string.escape.invalid'],
			[/\{/, { token: 'delimiter.curly', next: '@interpolation' }],
			[/"/, { token: 'string', next: '@pop' }]
		],

		// Code inside `{...}` of an interpolated string; braces nest.
		interpolation: [
			[/\}/, { token: 'delimiter.curly', next: '@pop' }],
			[/\{/, { token: 'delimiter.curly', next: '@interpolation' }],
			{ include: '@root' }
		],

		// Raw strings end at a quote followed by as many `#` as they started with (state part $S2).
		rawString: [
			[/"$S2/, { token: 'string', next: '@pop' }],
			[/[^"]+/, 'string'],
			[/"/, 'string']
		]
	}
};
