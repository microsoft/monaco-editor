/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { testTokenization } from '../test/testRunner';

testTokenization('lean', [
	// Comments
	[
		{
			line: '-- a line comment',
			tokens: [{ startIndex: 0, type: 'comment.lean' }]
		}
	],
	[
		{
			line: 'x + y -- trailing',
			tokens: [
				{ startIndex: 0, type: 'identifier.lean' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.lean' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.lean' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'comment.lean' }
			]
		}
	],
	[
		{
			line: 'x +-- no space',
			tokens: [
				{ startIndex: 0, type: 'identifier.lean' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.lean' },
				{ startIndex: 3, type: 'comment.lean' }
			]
		}
	],
	[
		{
			line: 'x +/- c -/ y',
			tokens: [
				{ startIndex: 0, type: 'identifier.lean' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'delimiter.lean' },
				{ startIndex: 3, type: 'comment.lean' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'identifier.lean' }
			]
		}
	],
	[
		{
			line: '/- block /- nested -/ still - comment / here -/ x',
			tokens: [
				{ startIndex: 0, type: 'comment.lean' },
				{ startIndex: 47, type: '' },
				{ startIndex: 48, type: 'identifier.lean' }
			]
		}
	],
	[
		{
			line: '/- multi',
			tokens: [{ startIndex: 0, type: 'comment.lean' }]
		},
		{
			line: '   /- nested -/',
			tokens: [{ startIndex: 0, type: 'comment.lean' }]
		},
		{
			line: '   end -/ def',
			tokens: [
				{ startIndex: 0, type: 'comment.lean' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.def.lean' }
			]
		}
	],
	[
		{
			line: '/-- doc - with / chars -/',
			tokens: [{ startIndex: 0, type: 'comment.doc.lean' }]
		}
	],
	[
		{
			line: '/-! module doc /- nested -/ -/',
			tokens: [{ startIndex: 0, type: 'comment.doc.lean' }]
		}
	],
	[
		{
			line: '/-- a doc',
			tokens: [{ startIndex: 0, type: 'comment.doc.lean' }]
		},
		{
			line: '  spanning lines -/',
			tokens: [{ startIndex: 0, type: 'comment.doc.lean' }]
		}
	],
	// Keywords, tactics and identifiers
	[
		{
			line: 'theorem add_zero (n : Nat) : n + 0 = n := by',
			tokens: [
				{ startIndex: 0, type: 'keyword.theorem.lean' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.lean' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'delimiter.parenthesis.lean' },
				{ startIndex: 18, type: 'identifier.lean' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'delimiter.lean' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'type.identifier.lean' },
				{ startIndex: 25, type: 'delimiter.parenthesis.lean' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'delimiter.lean' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'identifier.lean' },
				{ startIndex: 30, type: '' },
				{ startIndex: 31, type: 'delimiter.lean' },
				{ startIndex: 32, type: '' },
				{ startIndex: 33, type: 'number.lean' },
				{ startIndex: 34, type: '' },
				{ startIndex: 35, type: 'delimiter.lean' },
				{ startIndex: 36, type: '' },
				{ startIndex: 37, type: 'identifier.lean' },
				{ startIndex: 38, type: '' },
				{ startIndex: 39, type: 'delimiter.lean' },
				{ startIndex: 41, type: '' },
				{ startIndex: 42, type: 'keyword.by.lean' }
			]
		}
	],
	[
		{
			line: '  induction n with simp at h₁ ⊢',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 2, type: 'keyword.induction.lean' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'identifier.lean' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'keyword.with.lean' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'keyword.simp.lean' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'keyword.at.lean' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'identifier.lean' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'delimiter.lean' }
			]
		}
	],
	[
		{
			line: 'noncomputable def f? := fun x => x',
			tokens: [
				{ startIndex: 0, type: 'keyword.noncomputable.lean' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'keyword.def.lean' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'identifier.lean' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'delimiter.lean' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'keyword.fun.lean' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'identifier.lean' },
				{ startIndex: 29, type: '' },
				{ startIndex: 30, type: 'delimiter.lean' },
				{ startIndex: 32, type: '' },
				{ startIndex: 33, type: 'identifier.lean' }
			]
		}
	],
	[
		{
			line: "define byCases simp_arith theorem₁ instance' Nat.rec",
			tokens: [
				{ startIndex: 0, type: 'identifier.lean' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'identifier.lean' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'identifier.lean' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'identifier.lean' },
				{ startIndex: 34, type: '' },
				{ startIndex: 35, type: 'identifier.lean' },
				{ startIndex: 44, type: '' },
				{ startIndex: 45, type: 'identifier.lean' }
			]
		}
	],
	[
		{
			line: "Nat.succ_le Nat.Prime List.Perm ℕ ℝ α x₁ h' get! _ ?_",
			tokens: [
				{ startIndex: 0, type: 'identifier.lean' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'type.identifier.lean' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'type.identifier.lean' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'type.identifier.lean' },
				{ startIndex: 33, type: '' },
				{ startIndex: 34, type: 'type.identifier.lean' },
				{ startIndex: 35, type: '' },
				{ startIndex: 36, type: 'identifier.lean' },
				{ startIndex: 37, type: '' },
				{ startIndex: 38, type: 'identifier.lean' },
				{ startIndex: 40, type: '' },
				{ startIndex: 41, type: 'identifier.lean' },
				{ startIndex: 43, type: '' },
				{ startIndex: 44, type: 'identifier.lean' },
				{ startIndex: 48, type: '' },
				{ startIndex: 49, type: 'identifier.lean' },
				{ startIndex: 50, type: '' },
				{ startIndex: 51, type: 'delimiter.lean' },
				{ startIndex: 52, type: 'identifier.lean' }
			]
		}
	],
	[
		{
			line: 'Prop Type Sort true false',
			tokens: [
				{ startIndex: 0, type: 'keyword.Prop.lean' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'keyword.Type.lean' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'keyword.Sort.lean' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'constant.lean' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'constant.lean' }
			]
		}
	],
	[
		{
			line: '«my name».x «Nat.add»',
			tokens: [
				{ startIndex: 0, type: 'identifier.lean' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'identifier.lean' }
			]
		}
	],
	[
		{
			line: 'λ x ↦ ∀ y, ∃ z, Π a, Σ b',
			tokens: [
				{ startIndex: 0, type: 'keyword.lean' },
				{ startIndex: 1, type: '' },
				{ startIndex: 2, type: 'identifier.lean' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.lean' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'keyword.lean' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'identifier.lean' },
				{ startIndex: 9, type: 'delimiter.lean' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'keyword.lean' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.lean' },
				{ startIndex: 14, type: 'delimiter.lean' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'keyword.lean' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'identifier.lean' },
				{ startIndex: 19, type: 'delimiter.lean' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'keyword.lean' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'identifier.lean' }
			]
		}
	],
	[
		{
			line: 'κύκλος αποδεικνύοντας Übersetzung',
			tokens: [
				{ startIndex: 0, type: 'identifier.lean' },
				{ startIndex: 3, type: 'keyword.lean' },
				{ startIndex: 4, type: 'identifier.lean' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'identifier.lean' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'identifier.lean' }
			]
		}
	],
	[
		{
			line: 'переклад',
			tokens: [{ startIndex: 0, type: '' }]
		}
	],
	[
		{
			line: '#check #eval! #print',
			tokens: [
				{ startIndex: 0, type: 'keyword.directive.lean' },
				{ startIndex: 6, type: '' },
				{ startIndex: 7, type: 'keyword.directive.lean' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'keyword.directive.lean' }
			]
		}
	],
	[
		{
			line: '@[simp, ext (iff := false), to_additive "doc"] theorem',
			tokens: [
				{ startIndex: 0, type: 'annotation.lean' },
				{ startIndex: 40, type: 'string.lean' },
				{ startIndex: 45, type: 'annotation.lean' },
				{ startIndex: 46, type: '' },
				{ startIndex: 47, type: 'keyword.theorem.lean' }
			]
		}
	],
	[
		{
			line: '@[aesop safe [constructors]] inductive',
			tokens: [
				{ startIndex: 0, type: 'annotation.lean' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'keyword.inductive.lean' }
			]
		}
	],
	// Brackets in comments don't count as attribute brackets
	[
		{
			line: '@[simp /- prefer [ here -/, a/b-c]',
			tokens: [
				{ startIndex: 0, type: 'annotation.lean' },
				{ startIndex: 7, type: 'comment.lean' },
				{ startIndex: 26, type: 'annotation.lean' }
			]
		},
		{
			line: 'def',
			tokens: [{ startIndex: 0, type: 'keyword.def.lean' }]
		}
	],
	[
		{
			line: '@[simp, -- [',
			tokens: [
				{ startIndex: 0, type: 'annotation.lean' },
				{ startIndex: 8, type: 'comment.lean' }
			]
		},
		{
			line: 'ext] def',
			tokens: [
				{ startIndex: 0, type: 'annotation.lean' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'keyword.def.lean' }
			]
		}
	],

	// Literals
	[
		{
			line: '"text \\"quoted\\" \\t \\x41 \\u03B1 \\q"',
			tokens: [
				{ startIndex: 0, type: 'string.lean' },
				{ startIndex: 6, type: 'string.escape.lean' },
				{ startIndex: 8, type: 'string.lean' },
				{ startIndex: 14, type: 'string.escape.lean' },
				{ startIndex: 16, type: 'string.lean' },
				{ startIndex: 17, type: 'string.escape.lean' },
				{ startIndex: 19, type: 'string.lean' },
				{ startIndex: 20, type: 'string.escape.lean' },
				{ startIndex: 24, type: 'string.lean' },
				{ startIndex: 25, type: 'string.escape.lean' },
				{ startIndex: 31, type: 'string.lean' },
				{ startIndex: 32, type: 'string.escape.invalid.lean' },
				{ startIndex: 34, type: 'string.lean' }
			]
		}
	],
	[
		{
			line: '"spans',
			tokens: [{ startIndex: 0, type: 'string.lean' }]
		},
		{
			line: 'lines"',
			tokens: [{ startIndex: 0, type: 'string.lean' }]
		}
	],
	[
		{
			line: '"gap \\',
			tokens: [
				{ startIndex: 0, type: 'string.lean' },
				{ startIndex: 5, type: 'string.escape.lean' }
			]
		},
		{
			line: '  continues"',
			tokens: [{ startIndex: 0, type: 'string.lean' }]
		}
	],
	[
		{
			line: 's!"a {x + 1} b \\{ {{y with a := 1}.a}"',
			tokens: [
				{ startIndex: 0, type: 'string.lean' },
				{ startIndex: 5, type: 'delimiter.curly.lean' },
				{ startIndex: 6, type: 'identifier.lean' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.lean' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'number.lean' },
				{ startIndex: 11, type: 'delimiter.curly.lean' },
				{ startIndex: 12, type: 'string.lean' },
				{ startIndex: 15, type: 'string.escape.lean' },
				{ startIndex: 17, type: 'string.lean' },
				{ startIndex: 18, type: 'delimiter.curly.lean' },
				{ startIndex: 20, type: 'identifier.lean' },
				{ startIndex: 21, type: '' },
				{ startIndex: 22, type: 'keyword.with.lean' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'identifier.lean' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'delimiter.lean' },
				{ startIndex: 31, type: '' },
				{ startIndex: 32, type: 'number.lean' },
				{ startIndex: 33, type: 'delimiter.curly.lean' },
				{ startIndex: 34, type: 'delimiter.lean' },
				{ startIndex: 35, type: 'identifier.lean' },
				{ startIndex: 36, type: 'delimiter.curly.lean' },
				{ startIndex: 37, type: 'string.lean' }
			]
		}
	],
	[
		{
			line: 'm!"{e}" f!"{n}"',
			tokens: [
				{ startIndex: 0, type: 'string.lean' },
				{ startIndex: 3, type: 'delimiter.curly.lean' },
				{ startIndex: 4, type: 'identifier.lean' },
				{ startIndex: 5, type: 'delimiter.curly.lean' },
				{ startIndex: 6, type: 'string.lean' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'string.lean' },
				{ startIndex: 11, type: 'delimiter.curly.lean' },
				{ startIndex: 12, type: 'identifier.lean' },
				{ startIndex: 13, type: 'delimiter.curly.lean' },
				{ startIndex: 14, type: 'string.lean' }
			]
		}
	],
	[
		{
			line: 's!"bad \\q gap \\',
			tokens: [
				{ startIndex: 0, type: 'string.lean' },
				{ startIndex: 7, type: 'string.escape.invalid.lean' },
				{ startIndex: 9, type: 'string.lean' },
				{ startIndex: 14, type: 'string.escape.lean' }
			]
		},
		{
			line: '  ok"',
			tokens: [{ startIndex: 0, type: 'string.lean' }]
		}
	],
	[
		{
			line: 'r"raw \\t" r#"has "quotes""# r##"r#"x"#"##',
			tokens: [
				{ startIndex: 0, type: 'string.lean' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'string.lean' },
				{ startIndex: 27, type: '' },
				{ startIndex: 28, type: 'string.lean' }
			]
		}
	],
	[
		{
			line: 'r#"spans',
			tokens: [{ startIndex: 0, type: 'string.lean' }]
		},
		{
			line: 'lines"#',
			tokens: [{ startIndex: 0, type: 'string.lean' }]
		}
	],
	[
		{
			line: 'b"bytes"',
			tokens: [{ startIndex: 0, type: 'string.lean' }]
		}
	],
	[
		{
			line: "'a' '\\n' '\\x41' '\\u03B1' 'α'",
			tokens: [
				{ startIndex: 0, type: 'string.lean' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'string.lean' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'string.lean' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'string.lean' },
				{ startIndex: 24, type: '' },
				{ startIndex: 25, type: 'string.lean' }
			]
		}
	],
	[
		{
			line: '0xFF 0x_ff 0b1010 0o17 1_000_000 42',
			tokens: [
				{ startIndex: 0, type: 'number.hex.lean' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'number.hex.lean' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'number.binary.lean' },
				{ startIndex: 17, type: '' },
				{ startIndex: 18, type: 'number.octal.lean' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'number.lean' },
				{ startIndex: 32, type: '' },
				{ startIndex: 33, type: 'number.lean' }
			]
		}
	],
	[
		{
			line: '3.14 2e10 1.5E-3 6.02e+23',
			tokens: [
				{ startIndex: 0, type: 'number.float.lean' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'number.float.lean' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'number.float.lean' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'number.float.lean' }
			]
		}
	],
	[
		{
			line: 'p.1 h.2.1 (f x).2',
			tokens: [
				{ startIndex: 0, type: 'identifier.lean' },
				{ startIndex: 1, type: 'delimiter.lean' },
				{ startIndex: 2, type: 'number.lean' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'identifier.lean' },
				{ startIndex: 5, type: 'delimiter.lean' },
				{ startIndex: 6, type: 'number.lean' },
				{ startIndex: 7, type: 'delimiter.lean' },
				{ startIndex: 8, type: 'number.lean' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.parenthesis.lean' },
				{ startIndex: 11, type: 'identifier.lean' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'identifier.lean' },
				{ startIndex: 14, type: 'delimiter.parenthesis.lean' },
				{ startIndex: 15, type: 'delimiter.lean' },
				{ startIndex: 16, type: 'number.lean' }
			]
		}
	],
	[
		{
			line: '`Nat.succ ``List.map `«x y»',
			tokens: [
				{ startIndex: 0, type: 'string.name.lean' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'string.name.lean' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'string.name.lean' }
			]
		}
	],
	[
		{
			line: '`(term| 1 + 1) ``(tactic| simp)',
			tokens: [
				{ startIndex: 0, type: 'delimiter.lean' },
				{ startIndex: 1, type: 'delimiter.parenthesis.lean' },
				{ startIndex: 2, type: 'identifier.lean' },
				{ startIndex: 6, type: 'delimiter.lean' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'number.lean' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'delimiter.lean' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'number.lean' },
				{ startIndex: 13, type: 'delimiter.parenthesis.lean' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.lean' },
				{ startIndex: 17, type: 'delimiter.parenthesis.lean' },
				{ startIndex: 18, type: 'identifier.lean' },
				{ startIndex: 24, type: 'delimiter.lean' },
				{ startIndex: 25, type: '' },
				{ startIndex: 26, type: 'keyword.simp.lean' },
				{ startIndex: 30, type: 'delimiter.parenthesis.lean' }
			]
		}
	],
	[
		{
			line: '`` ` x',
			tokens: [
				{ startIndex: 0, type: 'delimiter.lean' },
				{ startIndex: 2, type: '' },
				{ startIndex: 3, type: 'delimiter.lean' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'identifier.lean' }
			]
		}
	],

	// Delimiters and operators
	[
		{
			line: '(a) [b] {c} ⟨d⟩ ⦃e⦄ ⟦f⟧ ‹g›',
			tokens: [
				{ startIndex: 0, type: 'delimiter.parenthesis.lean' },
				{ startIndex: 1, type: 'identifier.lean' },
				{ startIndex: 2, type: 'delimiter.parenthesis.lean' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.square.lean' },
				{ startIndex: 5, type: 'identifier.lean' },
				{ startIndex: 6, type: 'delimiter.square.lean' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.curly.lean' },
				{ startIndex: 9, type: 'identifier.lean' },
				{ startIndex: 10, type: 'delimiter.curly.lean' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.angle.lean' },
				{ startIndex: 13, type: 'identifier.lean' },
				{ startIndex: 14, type: 'delimiter.angle.lean' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'delimiter.curly.lean' },
				{ startIndex: 17, type: 'identifier.lean' },
				{ startIndex: 18, type: 'delimiter.curly.lean' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'delimiter.square.lean' },
				{ startIndex: 21, type: 'identifier.lean' },
				{ startIndex: 22, type: 'delimiter.square.lean' },
				{ startIndex: 23, type: '' },
				{ startIndex: 24, type: 'delimiter.angle.lean' },
				{ startIndex: 25, type: 'identifier.lean' },
				{ startIndex: 26, type: 'delimiter.angle.lean' }
			]
		}
	],
	[
		{
			line: "#[1, 2]; @f x ''",
			tokens: [
				{ startIndex: 0, type: 'delimiter.lean' },
				{ startIndex: 1, type: 'delimiter.square.lean' },
				{ startIndex: 2, type: 'number.lean' },
				{ startIndex: 3, type: 'delimiter.lean' },
				{ startIndex: 4, type: '' },
				{ startIndex: 5, type: 'number.lean' },
				{ startIndex: 6, type: 'delimiter.square.lean' },
				{ startIndex: 7, type: 'delimiter.lean' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.lean' },
				{ startIndex: 10, type: 'identifier.lean' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'identifier.lean' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'delimiter.lean' }
			]
		}
	],
	[
		{
			line: ':= => <- ← → ↔ ≤ ≠ ∧ ∨ ¬p',
			tokens: [
				{ startIndex: 0, type: 'delimiter.lean' },
				{ startIndex: 2, type: '' },
				{ startIndex: 3, type: 'delimiter.lean' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'delimiter.lean' },
				{ startIndex: 8, type: '' },
				{ startIndex: 9, type: 'delimiter.lean' },
				{ startIndex: 10, type: '' },
				{ startIndex: 11, type: 'delimiter.lean' },
				{ startIndex: 12, type: '' },
				{ startIndex: 13, type: 'delimiter.lean' },
				{ startIndex: 14, type: '' },
				{ startIndex: 15, type: 'delimiter.lean' },
				{ startIndex: 16, type: '' },
				{ startIndex: 17, type: 'delimiter.lean' },
				{ startIndex: 18, type: '' },
				{ startIndex: 19, type: 'delimiter.lean' },
				{ startIndex: 20, type: '' },
				{ startIndex: 21, type: 'delimiter.lean' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'delimiter.lean' },
				{ startIndex: 24, type: 'identifier.lean' }
			]
		}
	],
	[
		{
			line: 'x⁻¹ • y · z ∘ f <$> xs >>= g |>.map',
			tokens: [
				{ startIndex: 0, type: 'identifier.lean' },
				{ startIndex: 1, type: 'delimiter.lean' },
				{ startIndex: 3, type: '' },
				{ startIndex: 4, type: 'delimiter.lean' },
				{ startIndex: 5, type: '' },
				{ startIndex: 6, type: 'identifier.lean' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.lean' },
				{ startIndex: 9, type: '' },
				{ startIndex: 10, type: 'identifier.lean' },
				{ startIndex: 11, type: '' },
				{ startIndex: 12, type: 'delimiter.lean' },
				{ startIndex: 13, type: '' },
				{ startIndex: 14, type: 'identifier.lean' },
				{ startIndex: 15, type: '' },
				{ startIndex: 16, type: 'delimiter.lean' },
				{ startIndex: 19, type: '' },
				{ startIndex: 20, type: 'identifier.lean' },
				{ startIndex: 22, type: '' },
				{ startIndex: 23, type: 'delimiter.lean' },
				{ startIndex: 26, type: '' },
				{ startIndex: 27, type: 'identifier.lean' },
				{ startIndex: 28, type: '' },
				{ startIndex: 29, type: 'delimiter.lean' },
				{ startIndex: 32, type: 'identifier.lean' }
			]
		}
	]
]);
