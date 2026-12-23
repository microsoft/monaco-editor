import { languages } from '../../../editor';

export const conf: languages.LanguageConfiguration = {
	comments: {
		lineComment: '#'
	},
	brackets: [
		['{', '}'],
		['[', ']'],
		['(', ')']
	],
	autoClosingPairs: [
		{ open: '{', close: '}' },
		{ open: '[', close: ']' },
		{ open: '(', close: ')' },
		{ open: '"', close: '"' },
		{ open: "'", close: "'" }
	],
	surroundingPairs: [
		{ open: '{', close: '}' },
		{ open: '[', close: ']' },
		{ open: '(', close: ')' },
		{ open: '"', close: '"' },
		{ open: "'", close: "'" }
	],
	folding: {
		offSide: true
	},
	onEnterRules: [
		{
			beforeText: /:\s*$/,
			action: {
				indentAction: languages.IndentAction.Indent
			}
		}
	]
};

export const language = <languages.IMonarchLanguage>{
	tokenPostfix: '.yaml',

	brackets: [
		{ token: 'delimiter.bracket', open: '{', close: '}' },
		{ token: 'delimiter.square', open: '[', close: ']' }
	],

	keywords: ['true', 'True', 'TRUE', 'false', 'False', 'FALSE', 'null', 'Null', 'Null', '~'],

	numberInteger: /(?:0|[+-]?[0-9]+)/,
	numberFloat: /(?:0|[+-]?[0-9]+)(?:\.[0-9]+)?(?:e[-+][1-9][0-9]*)?/,
	numberOctal: /0o[0-7]+/,
	numberHex: /0x[0-9a-fA-F]+/,
	numberInfinity: /[+-]?\.(?:inf|Inf|INF)/,
	numberNaN: /\.(?:nan|NaN|NAN)/,
	numberDate: /\d{4}-\d\d-\d\d([Tt ]\d\d:\d\d:\d\d(\.\d+)?(( ?[+-]\d\d?(:\d\d)?)|Z)?)?/,

	// A comment after a plain scalar requires separating whitespace.
	scalarEnd: /(?=[ \t]*$|[ \t]+#)/,
	// In flow collections a plain scalar may continue on the next line.
	flowScalarEnd: /(?=[ \t]*[,\]}]|[ \t]+#)/,

	escapes: /\\(?:[btnfr\\"']|[0-7][0-7]?|[0-3][0-7]{2})/,

	tokenizer: {
		root: [
			{ include: '@whitespace' },
			{ include: '@comment' },

			// Directive
			[/%[^ ]+.*$/, 'meta.directive'],

			// Document Markers
			[/---/, 'operators.directivesEnd'],
			[/\.{3}/, 'operators.documentEnd'],

			// Block Structure Indicators
			[/[-?:](?= )/, 'operators'],

			{ include: '@anchor' },
			{ include: '@tagHandle' },
			{ include: '@flowCollections' },
			{ include: '@blockStyle' },

			// Numbers
			[/@numberInteger@scalarEnd/, 'number'],
			[/@numberFloat@scalarEnd/, 'number.float'],
			[/@numberOctal@scalarEnd/, 'number.octal'],
			[/@numberHex@scalarEnd/, 'number.hex'],
			[/@numberInfinity@scalarEnd/, 'number.infinity'],
			[/@numberNaN@scalarEnd/, 'number.nan'],
			[/@numberDate@scalarEnd/, 'number.date'],

			// Key:Value pair
			[/(".*?"|'.*?'|[^#'"]*?)([ \t]*)(:)( |$)/, ['type', 'white', 'operators', 'white']],

			{ include: '@flowScalars' },

			// String nodes
			[
				/.+?@scalarEnd/,
				{
					cases: {
						'@keywords': 'keyword',
						'@default': 'string'
					}
				}
			]
		],

		// Flow Collection: Flow Mapping
		object: [
			{ include: '@whitespace' },
			{ include: '@comment' },

			// Flow Mapping termination
			[/\}/, '@brackets', '@pop'],

			// Flow Mapping delimiter
			[/,/, 'delimiter.comma'],

			// Flow Mapping Key:Value delimiter
			[/:(?= )/, 'operators'],

			// A colon in a trailing comment does not start a mapping entry.
			[/(?:".*?"|'.*?'|(?:(?![ \t]#)[^,\{\[])+?)(?=: )/, 'type'],

			// Start Flow Style
			{ include: '@flowCollections' },
			{ include: '@flowScalars' },

			// Scalar Data types
			{ include: '@tagHandle' },
			{ include: '@anchor' },
			{ include: '@flowPlainScalar' }
		],

		// Flow Collection: Flow Sequence
		array: [
			{ include: '@whitespace' },
			{ include: '@comment' },

			// Flow Sequence termination
			[/\]/, '@brackets', '@pop'],

			// Flow Sequence delimiter
			[/,/, 'delimiter.comma'],

			// Start Flow Style
			{ include: '@flowCollections' },
			{ include: '@flowScalars' },

			// Scalar Data types
			{ include: '@tagHandle' },
			{ include: '@anchor' },
			{ include: '@flowPlainScalar' }
		],

		// First line of a Block Style
		multiString: [[/^( +).+$/, 'string', '@multiStringContinued.$1']],

		// Further lines of a Block Style
		//   Workaround for indentation detection
		multiStringContinued: [
			[
				/^( *).+$/,
				{
					cases: {
						'$1==$S2': 'string',
						'@default': { token: '@rematch', next: '@popall' }
					}
				}
			]
		],

		whitespace: [[/[ \t\r\n]+/, 'white']],

		// Only line comments
		comment: [[/#.*$/, 'comment']],

		// Start Flow Collections
		flowCollections: [
			[/\[/, '@brackets', '@array'],
			[/\{/, '@brackets', '@object']
		],

		// Start Flow Scalars (quoted strings)
		flowScalars: [
			[/"([^"\\]|\\.)*$/, 'string.invalid'],
			[/'([^'\\]|\\.)*$/, 'string.invalid'],
			[/'[^']*'/, 'string'],
			[/"/, 'string', '@doubleQuotedString']
		],

		doubleQuotedString: [
			[/[^\\"]+/, 'string'],
			[/@escapes/, 'string.escape'],
			[/\\./, 'string.escape.invalid'],
			[/"/, 'string', '@pop']
		],

		// Start Block Scalar
		blockStyle: [[/[>|][0-9]*[+-]?$/, 'operators', '@multiString']],

		flowPlainScalar: [
			[/@numberInteger@flowScalarEnd/, 'number'],
			[/@numberFloat@flowScalarEnd/, 'number.float'],
			[/@numberOctal@flowScalarEnd/, 'number.octal'],
			[/@numberHex@flowScalarEnd/, 'number.hex'],
			[/@numberInfinity@flowScalarEnd/, 'number.infinity'],
			[/@numberNaN@flowScalarEnd/, 'number.nan'],
			[/@numberDate@flowScalarEnd/, 'number.date'],
			[
				/[^,\]}]+?(?:@flowScalarEnd|(?=[ \t]*$))/,
				{
					cases: {
						'@keywords': 'keyword',
						'@default': 'string'
					}
				}
			]
		],

		tagHandle: [[/\![^ ]*/, 'tag']],

		anchor: [[/[&*][^ ]+/, 'namespace']]
	}
};
