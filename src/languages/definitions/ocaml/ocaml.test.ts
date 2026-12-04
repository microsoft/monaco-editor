/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { testTokenization } from '../test/testRunner';

testTokenization('ocaml', [
	// Comment
	[
		{
			line: '(** documentation *)',
			tokens: [{ startIndex: 0, type: 'comment.doc.ocaml' }]
		}
	],
	[
		{
			line: ' (* comment (* nested comment *) *) ',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'comment.ocaml' },
				{ startIndex: 35, type: '' }
			]
		}
	],
	[
		{
			line: ' (* comment (* nested comment *)',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'comment.ocaml' }
			]
		},
		{
			line: 'multiline comment',
			tokens: [{ startIndex: 0, type: 'comment.ocaml' }]
		},
		{
			line: ' *)',
			tokens: [{ startIndex: 0, type: 'comment.ocaml' }]
		}
	],
	// Integer
	[
		{
			line: '37',
			tokens: [{ startIndex: 0, type: 'number.ocaml' }]
		}
	],
	[
		{
			line: '1_000_000',
			tokens: [{ startIndex: 0, type: 'number.ocaml' }]
		}
	],
	[
		{
			line: '0x00A9',
			tokens: [{ startIndex: 0, type: 'number.hex.ocaml' }]
		}
	],
	[
		{
			line: '0L',
			tokens: [{ startIndex: 0, type: 'number.ocaml' }]
		}
	],
	[
		{
			line: '3.141_592_653_589_793_12',
			tokens: [{ startIndex: 0, type: 'number.float.ocaml' }]
		}
	],
	[
		{
			line: '-1e-5',
			tokens: [
				{ startIndex: 0, type: 'operator.ocaml' },
				{ startIndex: 1, type: 'number.float.ocaml' }
			]
		}
	],
	[
		{
			line: '0x1p-52',
			tokens: [{ startIndex: 0, type: 'number.float.ocaml' }]
		}
	],
	// Character
	[
		{
			line: "'a'",
			tokens: [{ startIndex: 0, type: 'string.ocaml' }]
		}
	],
	[
		{
			line: "'\\''",
			tokens: [
				{ startIndex: 0, type: 'string.ocaml' },
				{ startIndex: 1, type: 'string.escape.ocaml' },
				{ startIndex: 3, type: 'string.ocaml' }
			]
		}
	],
	[
		{
			line: "'\\xA9'",
			tokens: [
				{ startIndex: 0, type: 'string.ocaml' },
				{ startIndex: 1, type: 'string.escape.ocaml' },
				{ startIndex: 5, type: 'string.ocaml' }
			]
		}
	],
	// String
	[
		{
			line: '"Hello, World!\\n"',
			tokens: [
				{ startIndex: 0, type: 'string.ocaml' },
				{ startIndex: 14, type: 'string.escape.ocaml' },
				{ startIndex: 16, type: 'string.ocaml' }
			]
		}
	],
	[
		{
			line: '"\\u{207A}"',
			tokens: [
				{ startIndex: 0, type: 'string.ocaml' },
				{ startIndex: 1, type: 'string.escape.ocaml' },
				{ startIndex: 9, type: 'string.ocaml' }
			]
		}
	],
	[
		{
			line: 'let longstr =',
			tokens: [
				{ startIndex: 0, type: 'keyword.ocaml' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ocaml' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'operator.ocaml' }
			]
		},
		{
			line: '  "Call me Ishmael. Some years ago — never mind how long \\',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'string.ocaml' },
				{ startIndex: 57, type: 'string.escape.ocaml' }
			]
		},
		{
			line: '  precisely..."',
			tokens: [{ startIndex: 0, type: 'string.ocaml' }]
		}
	],
	[
		{
			line: '{|"Hello, World!"|}',
			tokens: [{ startIndex: 0, type: 'string.ocaml' }]
		}
	],
	[
		{
			line: 'let a = "This is a string"',
			tokens: [
				{ startIndex: 0, type: 'keyword.ocaml' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ocaml' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'operator.ocaml' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'string.ocaml' }
			]
		}
	],
	[
		{
			line: 'let pi = 4.0 *. atan 1.0',
			tokens: [
				{ startIndex: 0, type: 'keyword.ocaml' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ocaml' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'operator.ocaml' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'number.float.ocaml' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'operator.ocaml' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'identifier.ocaml' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'number.float.ocaml' }
			]
		}
	],
	// Not doc comments
	[
		{
			line: '(**) (*** x *)',
			tokens: [
				{ startIndex: 0, type: 'comment.ocaml' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'comment.ocaml' }
			]
		}
	],
	// String literals inside comments are lexed, so "*)" does not close the comment
	[
		{
			line: '(* "*)" *) x',
			tokens: [
				{ startIndex: 0, type: 'comment.ocaml' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'identifier.ocaml' }
			]
		}
	],
	// Decimal and octal escapes
	[
		{
			line: '"\\065\\o101" \'\\065\'',
			tokens: [
				{ startIndex: 0, type: 'string.ocaml' },
				{ startIndex: 1, type: 'string.escape.ocaml' },
				{ startIndex: 10, type: 'string.ocaml' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'string.ocaml' },
				{ startIndex: 13, type: 'string.escape.ocaml' },
				{ startIndex: 17, type: 'string.ocaml' }
			]
		}
	],
	// Quoted string with an id
	[
		{
			line: '{id|a|}b|id}',
			tokens: [{ startIndex: 0, type: 'string.ocaml' }]
		}
	],
	// Type variables and primed identifiers
	[
		{
			line: "let f (x' : 'a list) = x'",
			tokens: [
				{ startIndex: 0, type: 'keyword.ocaml' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ocaml' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.parenthesis.ocaml' },
				{ startIndex: 7, type: 'identifier.ocaml' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.ocaml' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'type.ocaml' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'identifier.ocaml' },
				{ startIndex: 19, type: 'delimiter.parenthesis.ocaml' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'operator.ocaml' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'identifier.ocaml' }
			]
		}
	],
	// Constructors, modules and polymorphic variants
	[
		{
			line: 'Some (List.hd `Red)',
			tokens: [
				{ startIndex: 0, type: 'type.identifier.ocaml' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'delimiter.parenthesis.ocaml' },
				{ startIndex: 6, type: 'type.identifier.ocaml' },
				{ startIndex: 10, type: 'delimiter.ocaml' },
				{ startIndex: 11, type: 'identifier.ocaml' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'type.identifier.ocaml' },
				{ startIndex: 18, type: 'delimiter.parenthesis.ocaml' }
			]
		}
	],
	// Arrays
	[
		{
			line: '[|1; 2|]',
			tokens: [
				{ startIndex: 0, type: 'delimiter.square.ocaml' },
				{ startIndex: 2, type: 'number.ocaml' },
				{ startIndex: 3, type: 'delimiter.ocaml' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'number.ocaml' },
				{ startIndex: 6, type: 'delimiter.square.ocaml' }
			]
		}
	],
	// Operators
	[
		{
			line: 'r := x :: obj#m',
			tokens: [
				{ startIndex: 0, type: 'identifier.ocaml' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.ocaml' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'identifier.ocaml' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'operator.ocaml' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'identifier.ocaml' },
				{ startIndex: 13, type: 'operator.ocaml' },
				{ startIndex: 14, type: 'identifier.ocaml' }
			]
		}
	],
	[
		{
			line: 'fib (n-1) mod 2',
			tokens: [
				{ startIndex: 0, type: 'identifier.ocaml' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.parenthesis.ocaml' },
				{ startIndex: 5, type: 'identifier.ocaml' },
				{ startIndex: 6, type: 'operator.ocaml' },
				{ startIndex: 7, type: 'number.ocaml' },
				{ startIndex: 8, type: 'delimiter.parenthesis.ocaml' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'operator.ocaml' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'number.ocaml' }
			]
		}
	],
	// Labels and optional arguments
	[
		{
			line: 'fun ~x ?(y = 1) -> x',
			tokens: [
				{ startIndex: 0, type: 'keyword.ocaml' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ocaml' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'operator.ocaml' },
				{ startIndex: 8, type: 'delimiter.parenthesis.ocaml' },
				{ startIndex: 9, type: 'identifier.ocaml' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'operator.ocaml' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'number.ocaml' },
				{ startIndex: 14, type: 'delimiter.parenthesis.ocaml' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'operator.ocaml' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'identifier.ocaml' }
			]
		}
	],
	// Attributes
	[
		{
			line: 'let x = 1 [@@inline]',
			tokens: [
				{ startIndex: 0, type: 'keyword.ocaml' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.ocaml' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'operator.ocaml' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'number.ocaml' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.square.ocaml' },
				{ startIndex: 11, type: 'annotation.ocaml' },
				{ startIndex: 19, type: 'delimiter.square.ocaml' }
			]
		}
	],
	// Character literals inside comments: '"' does not open a string
	[
		{
			line: `(* '"' *) x`,
			tokens: [
				{ startIndex: 0, type: 'comment.ocaml' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'identifier.ocaml' }
			]
		}
	],
	// Apostrophes in comment prose are not character literals
	[
		{
			line: "(* don't 'a' *) x",
			tokens: [
				{ startIndex: 0, type: 'comment.ocaml' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'identifier.ocaml' }
			]
		}
	],
	// Strings inside comments can span lines
	[
		{
			line: '(* "a string',
			tokens: [{ startIndex: 0, type: 'comment.ocaml' }]
		},
		{
			line: 'with *) inside" *) x',
			tokens: [
				{ startIndex: 0, type: 'comment.ocaml' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'identifier.ocaml' }
			]
		}
	],
	// Quoted strings inside comments
	[
		{
			line: '(* {|*)|} *) x',
			tokens: [
				{ startIndex: 0, type: 'comment.ocaml' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.ocaml' }
			]
		}
	],
	// Literals inside doc comments keep the doc comment token
	[
		{
			line: '(** "*)" {id|x|id} *) x',
			tokens: [
				{ startIndex: 0, type: 'comment.doc.ocaml' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'identifier.ocaml' }
			]
		}
	],
	// Quoted extensions
	[
		{
			line: "{%sql|it's (* not a comment|}",
			tokens: [{ startIndex: 0, type: 'string.ocaml' }]
		},
		{
			line: '{%%ext id|x|}y|id} z',
			tokens: [
				{ startIndex: 0, type: 'string.ocaml' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'identifier.ocaml' }
			]
		}
	],
	// Attributes with a space or a capitalized name, and extension nodes
	[
		{
			line: '[@ inline] [@Foo] [%ext x]',
			tokens: [
				{ startIndex: 0, type: 'delimiter.square.ocaml' },
				{ startIndex: 1, type: 'annotation.ocaml' },
				{ startIndex: 2, type: '' },
				{ startIndex: 3, type: 'annotation.ocaml' },
				{ startIndex: 9, type: 'delimiter.square.ocaml' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.square.ocaml' },
				{ startIndex: 12, type: 'annotation.ocaml' },
				{ startIndex: 16, type: 'delimiter.square.ocaml' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'delimiter.square.ocaml' },
				{ startIndex: 19, type: 'annotation.ocaml' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'identifier.ocaml' },
				{ startIndex: 25, type: 'delimiter.square.ocaml' }
			]
		}
	],
	// Form feed is whitespace; `or` is an operator; `effect` is a keyword
	[
		{
			line: 'a\for effect',
			tokens: [
				{ startIndex: 0, type: 'identifier.ocaml' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'operator.ocaml' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'keyword.ocaml' }
			]
		}
	],
	// Octal and binary literals, and an invalid escape
	[
		{
			line: '0o17l 0b1010 "\\q"',
			tokens: [
				{ startIndex: 0, type: 'number.octal.ocaml' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'number.binary.ocaml' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'string.ocaml' },
				{ startIndex: 14, type: 'string.escape.invalid.ocaml' },
				{ startIndex: 16, type: 'string.ocaml' }
			]
		}
	]
]);
