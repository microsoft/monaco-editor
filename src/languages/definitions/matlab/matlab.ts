/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import type { languages } from '../../../editor';

export const conf: languages.LanguageConfiguration = {
	// `%{` and `%}` only delimit a block comment when each is alone on its line, which the
	// block comment command does not guarantee, so only the line comment is configured.
	comments: {
		lineComment: '%'
	},
	brackets: [
		['{', '}'],
		['[', ']'],
		['(', ')']
	],
	// A single quote is also the transpose operator, so it is not auto-closed.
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

export const language = <languages.IMonarchLanguage>{
	defaultToken: '',
	tokenPostfix: '.matlab',

	keywords: [
		'break',
		'case',
		'catch',
		'classdef',
		'continue',
		'else',
		'elseif',
		'end',
		'for',
		'function',
		'global',
		'if',
		'otherwise',
		'parfor',
		'persistent',
		'return',
		'spmd',
		'switch',
		'try',
		'while'
	],

	constants: ['true', 'false', 'pi', 'eps', 'Inf', 'inf', 'NaN', 'nan', 'NaT'],

	// MATLAB has thousands of functions; only the most common ones are listed.
	builtins: [
		'abs',
		'all',
		'any',
		'arrayfun',
		'axis',
		'cat',
		'ceil',
		'cell',
		'cellfun',
		'char',
		'class',
		'clc',
		'clear',
		'close',
		'cos',
		'cross',
		'cumsum',
		'det',
		'diag',
		'diff',
		'disp',
		'dot',
		'double',
		'eig',
		'error',
		'exp',
		'eye',
		'fclose',
		'feval',
		'fft',
		'figure',
		'find',
		'fix',
		'floor',
		'fopen',
		'fprintf',
		'grid',
		'hold',
		'ifft',
		'imag',
		'int16',
		'int32',
		'int64',
		'int8',
		'interp1',
		'inv',
		'isa',
		'isempty',
		'isfield',
		'ismember',
		'isnan',
		'legend',
		'length',
		'linspace',
		'load',
		'log',
		'log10',
		'log2',
		'logical',
		'max',
		'mean',
		'median',
		'min',
		'mod',
		'nargin',
		'nargout',
		'ndims',
		'norm',
		'num2str',
		'numel',
		'ones',
		'plot',
		'polyfit',
		'polyval',
		'prod',
		'rand',
		'randi',
		'randn',
		'rank',
		'real',
		'rem',
		'repmat',
		'reshape',
		'round',
		'save',
		'sign',
		'sin',
		'single',
		'size',
		'sort',
		'sprintf',
		'sqrt',
		'std',
		'str2double',
		'strcat',
		'strcmp',
		'strcmpi',
		'string',
		'strrep',
		'strsplit',
		'struct',
		'subplot',
		'sum',
		'table',
		'tan',
		'tic',
		'title',
		'toc',
		'uint16',
		'uint32',
		'uint64',
		'uint8',
		'unique',
		'varargin',
		'varargout',
		'warning',
		'xlabel',
		'ylabel',
		'zeros'
	],

	brackets: [
		{ open: '(', close: ')', token: 'delimiter.parenthesis' },
		{ open: '[', close: ']', token: 'delimiter.square' },
		{ open: '{', close: '}', token: 'delimiter.curly' }
	],

	// A dot is part of a number only if it does not start an operator (2.*x, 2.') or `...`
	decimal: /(?:\d+(?:\.(?![*\/\\^'.]))?\d*|\.\d+)(?:[eEdD][+\-]?\d+)?(?:[ij]\b)?/,

	tokenizer: {
		// A quote directly after a value is the transpose operator, any other quote starts a
		// string. Rules for values therefore end in `('*)` to take the transposes with them.
		root: [
			// block comment delimiters have to be alone on their line
			[/^([ \t]*)(%\{[ \t]*)$/, ['', { token: 'comment', next: '@blockComment' }]],
			[/%.*$/, 'comment'],

			// the rest of the line after a continuation is ignored
			[/\.\.\..*$/, 'comment'],

			// shell escape
			[/^([ \t]*)(!.*)$/, ['', 'metatag']],

			// These are keywords only when they open a block: `properties (Access = private)`
			// but not `events(1) = 3` or `properties('MyClass')`.
			[
				/^([ \t]*)(arguments|enumeration|events|methods|properties)(?=[ \t]*(?:\((?![ \t]*['"])[^)]*\)?[ \t]*)?(?:%.*)?$)/,
				['', 'keyword']
			],

			// a quote after one of these starts a string: `case'a'`
			[/(?:case|elseif|if|switch|while)(?=')/, 'keyword'],

			// field, property and package member names are never keywords or functions
			[/(\.)([a-zA-Z]\w*)('*)/, ['delimiter', 'identifier', 'operator']],

			[
				/([a-zA-Z]\w*)('*)/,
				[
					{
						cases: {
							'@keywords': 'keyword',
							'@constants': 'constant',
							'@builtins': 'predefined',
							'@default': 'identifier'
						}
					},
					'operator'
				]
			],

			[/[ \t\r\n]+/, ''],

			[/(0[xX][0-9a-fA-F]+(?:[su](?:8|16|32|64))?)('*)/, ['number.hex', 'operator']],
			[/(0[bB][01]+(?:[su](?:8|16|32|64))?)('*)/, ['number.binary', 'operator']],
			[/(@decimal)('*)/, ['number', 'operator']],

			[/[(\[{]/, '@brackets'],
			[/([)\]}])('*)/, ['@brackets', 'operator']],

			[/\.'+/, 'operator'],
			[/\.[*\/\\^]|[=~<>]=|&&|\|\||[+\-*\/\\^=<>&|~@:?]/, 'operator'],
			[/[;,.]/, 'delimiter'],

			// strings cannot span lines; a doubled quote is an escaped quote
			[/'(?:[^']|'')*$/, 'string.invalid'],
			[/"(?:[^"]|"")*$/, 'string.invalid'],
			[/'/, 'string', '@charArray'],
			[/"/, 'string', '@string']
		],

		// block comments can be nested
		blockComment: [
			[/^[ \t]*%\{[ \t]*$/, 'comment', '@push'],
			[/^[ \t]*%\}[ \t]*$/, 'comment', '@pop'],
			[/.+/, 'comment']
		],

		charArray: [
			[/[^']+/, 'string'],
			[/''/, 'string.escape'],
			[/'/, 'string', '@pop']
		],

		string: [
			[/[^"]+/, 'string'],
			[/""/, 'string.escape'],
			[/"/, 'string', '@pop']
		]
	}
};
