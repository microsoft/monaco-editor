/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { testTokenization } from '../test/testRunner';

testTokenization('shell', [
	// Keywords
	[
		{
			line: 'if while',
			tokens: [
				{ startIndex: 0, type: 'keyword.shell' },
				{ startIndex: 2, type: 'white.shell' },
				{ startIndex: 3, type: 'keyword.shell' }
			]
		}
	],

	// Predefined & attribute
	[
		{
			line: 'ps -aux | grep code',
			tokens: [
				{ startIndex: 0, type: 'type.identifier.shell' },
				{ startIndex: 2, type: 'white.shell' },
				{ startIndex: 3, type: 'attribute.name.shell' },
				{ startIndex: 7, type: 'white.shell' },
				{ startIndex: 8, type: 'delimiter.shell' },
				{ startIndex: 9, type: 'white.shell' },
				{ startIndex: 10, type: 'type.identifier.shell' },
				{ startIndex: 14, type: 'white.shell' },
				{ startIndex: 15, type: '' }
			]
		},
		// Tests for case reported in bug #2851, do not confuse identifier(with dashes) with attribute
		{
			line: 'foo-bar --baz gorp -123 --abc-123',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 7, type: 'white.shell' },
				{ startIndex: 8, type: 'attribute.name.shell' },
				{ startIndex: 13, type: 'white.shell' },
				{ startIndex: 14, type: '' },
				{ startIndex: 18, type: 'white.shell' },
				{ startIndex: 19, type: 'attribute.name.shell' },
				{ startIndex: 23, type: 'white.shell' },
				{ startIndex: 24, type: 'attribute.name.shell' }
			]
		},
		// Bug #2851 add new definition 'Identifiers with dashes', here one test
		{
			line: 'foo | foo-bar | foo-bar-1 | foo-bar-2021-1',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 3, type: 'white.shell' },
				{ startIndex: 4, type: 'delimiter.shell' },
				{ startIndex: 5, type: 'white.shell' },
				{ startIndex: 6, type: '' },
				{ startIndex: 13, type: 'white.shell' },
				{ startIndex: 14, type: 'delimiter.shell' },
				{ startIndex: 15, type: 'white.shell' },
				{ startIndex: 16, type: '' },
				{ startIndex: 25, type: 'white.shell' },
				{ startIndex: 26, type: 'delimiter.shell' },
				{ startIndex: 27, type: 'white.shell' },
				{ startIndex: 28, type: '' }
			]
		}
	],

	[
		{
			line: '# comment',
			tokens: [{ startIndex: 0, type: 'comment.shell' }]
		},
		{
			line: 'cd tree',
			tokens: [
				{ startIndex: 0, type: 'type.identifier.shell' },
				{ startIndex: 2, type: 'white.shell' },
				{ startIndex: 3, type: '' }
			]
		}
	],

	// Shebang
	[
		{
			line: '#!/bin/env bash',
			tokens: [{ startIndex: 0, type: 'metatag.shell' }]
		}
	],

	// Comments
	[
		{
			line: '#',
			tokens: [{ startIndex: 0, type: 'comment.shell' }]
		}
	],

	[
		{
			line: '# a comment',
			tokens: [{ startIndex: 0, type: 'comment.shell' }]
		}
	],

	[
		{
			line: '    # a comment',
			tokens: [
				{ startIndex: 0, type: 'white.shell' },
				{ startIndex: 4, type: 'comment.shell' }
			]
		}
	],

	// numbers
	[
		{
			line: '0',
			tokens: [{ startIndex: 0, type: 'number.shell' }]
		}
	],

	[
		{
			line: '0.0',
			tokens: [{ startIndex: 0, type: 'number.float.shell' }]
		}
	],

	[
		{
			line: '0x123',
			tokens: [{ startIndex: 0, type: 'number.hex.shell' }]
		}
	],

	[
		{
			line: '23.5',
			tokens: [{ startIndex: 0, type: 'number.float.shell' }]
		}
	],

	[
		{
			line: '23.5e3',
			tokens: [{ startIndex: 0, type: 'number.float.shell' }]
		}
	],

	[
		{
			line: '23.5E3',
			tokens: [{ startIndex: 0, type: 'number.float.shell' }]
		}
	],

	[
		{
			line: '1.72e-3',
			tokens: [{ startIndex: 0, type: 'number.float.shell' }]
		}
	],

	[
		{
			line: '0+0',
			tokens: [
				{ startIndex: 0, type: 'number.shell' },
				{ startIndex: 1, type: 'delimiter.shell' },
				{ startIndex: 2, type: 'number.shell' }
			]
		}
	],

	[
		{
			line: '100+10',
			tokens: [
				{ startIndex: 0, type: 'number.shell' },
				{ startIndex: 3, type: 'delimiter.shell' },
				{ startIndex: 4, type: 'number.shell' }
			]
		}
	],

	[
		{
			line: '0 + 0',
			tokens: [
				{ startIndex: 0, type: 'number.shell' },
				{ startIndex: 1, type: 'white.shell' },
				{ startIndex: 2, type: 'delimiter.shell' },
				{ startIndex: 3, type: 'white.shell' },
				{ startIndex: 4, type: 'number.shell' }
			]
		}
	],

	// Strings
	[
		{
			line: "'test string'",
			tokens: [{ startIndex: 0, type: 'string.shell' }]
		}
	],

	[
		{
			line: '"test string"',
			tokens: [{ startIndex: 0, type: 'string.shell' }]
		}
	],

	[
		{
			line: "'test",
			tokens: [{ startIndex: 0, type: 'string.shell' }]
		},
		{
			line: '',
			tokens: []
		},
		{
			line: "string'",
			tokens: [{ startIndex: 0, type: 'string.shell' }]
		}
	],

	[
		{
			line: '"test',
			tokens: [{ startIndex: 0, type: 'string.shell' }]
		},
		{
			line: '',
			tokens: []
		},
		{
			line: 'string"',
			tokens: [{ startIndex: 0, type: 'string.shell' }]
		}
	],

	// Parameters
	[
		{
			line: '$1',
			tokens: [{ startIndex: 0, type: 'variable.predefined.shell' }]
		}
	],

	[
		{
			line: '$a',
			tokens: [{ startIndex: 0, type: 'variable.shell' }]
		}
	],

	[
		{
			line: '${string:position}',
			tokens: [
				{ startIndex: 0, type: 'variable.shell' },
				{ startIndex: 8, type: 'delimiter.shell' },
				{ startIndex: 9, type: 'variable.shell' }
			]
		}
	],

	[
		{
			line: '$(pwd)',
			tokens: [{ startIndex: 0, type: 'variable.shell' }]
		}
	],

	[
		{
			line: 'echo $hello | less',
			tokens: [
				{ startIndex: 0, type: 'type.identifier.shell' },
				{ startIndex: 4, type: 'white.shell' },
				{ startIndex: 5, type: 'variable.shell' },
				{ startIndex: 11, type: 'white.shell' },
				{ startIndex: 12, type: 'delimiter.shell' },
				{ startIndex: 13, type: 'white.shell' },
				{ startIndex: 14, type: '' }
			]
		}
	],

	// HereDoc
	[
		{
			line: '<< word',
			tokens: [
				{ startIndex: 0, type: 'constants.shell' },
				{ startIndex: 2, type: 'white.shell' },
				{ startIndex: 3, type: 'string.heredoc.shell' }
			]
		}
	],

	[
		{
			line: '<<- "word"',
			tokens: [
				{ startIndex: 0, type: 'constants.shell' },
				{ startIndex: 3, type: 'white.shell' },
				{ startIndex: 4, type: 'string.heredoc.delimiter.shell' },
				{ startIndex: 5, type: 'string.heredoc.shell' },
				{ startIndex: 9, type: 'string.heredoc.delimiter.shell' }
			]
		}
	],

	[
		{
			line: '<<< word',
			tokens: [
				{ startIndex: 0, type: 'constants.shell' },
				{ startIndex: 3, type: 'white.shell' },
				{ startIndex: 4, type: 'string.heredoc.shell' }
			]
		}
	],

	[
		{
			line: 'echo $( echo "hi" )',
			tokens: [
				{ startIndex: 0, type: 'type.identifier.shell' },
				{ startIndex: 4, type: 'white.shell' },
				{ startIndex: 5, type: 'variable.shell' }
			]
		}
	],

	// Nested parameter expansion, command substitution, and quoted strings (issue #5651)
	[
		{
			line: 'export OUT=${OUT:-"${BASE_DIR}/out"}',
			tokens: [
				{ startIndex: 0, type: 'keyword.shell' },
				{ startIndex: 6, type: 'white.shell' },
				{ startIndex: 7, type: '' },
				{ startIndex: 10, type: 'delimiter.shell' },
				{ startIndex: 11, type: 'variable.shell' },
				{ startIndex: 16, type: 'delimiter.shell' },
				{ startIndex: 18, type: 'variable.shell' },
				{ startIndex: 25, type: 'delimiter.shell' },
				{ startIndex: 26, type: 'variable.shell' }
			]
		},
		{
			line: 'export CUDA_HOME=/usr/local/cuda',
			tokens: [
				{ startIndex: 0, type: 'keyword.shell' },
				{ startIndex: 6, type: 'white.shell' },
				{ startIndex: 7, type: '' },
				{ startIndex: 16, type: 'delimiter.shell' },
				{ startIndex: 18, type: '' },
				{ startIndex: 21, type: 'delimiter.shell' },
				{ startIndex: 22, type: '' },
				{ startIndex: 27, type: 'delimiter.shell' },
				{ startIndex: 28, type: '' }
			]
		}
	],

	[
		{
			line: 'DIR=$(cd "$(dirname "$0")" && pwd)',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 3, type: 'delimiter.shell' },
				{ startIndex: 4, type: 'variable.shell' }
			]
		},
		{
			line: 'unset TOOL_PATH',
			tokens: [
				{ startIndex: 0, type: 'keyword.shell' },
				{ startIndex: 5, type: 'white.shell' },
				{ startIndex: 6, type: '' }
			]
		}
	],

	[
		{
			line: 'A="$(python -c \'print("ok")\')/x"',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'delimiter.shell' },
				{ startIndex: 2, type: 'string.shell' },
				{ startIndex: 3, type: 'variable.shell' },
				{ startIndex: 12, type: 'delimiter.shell' },
				{ startIndex: 13, type: 'variable.shell' },
				{ startIndex: 29, type: 'string.shell' }
			]
		},
		{
			line: 'echo done',
			tokens: [
				{ startIndex: 0, type: 'type.identifier.shell' },
				{ startIndex: 4, type: 'white.shell' },
				{ startIndex: 5, type: 'keyword.shell' }
			]
		}
	],

	// Escaped characters inside command substitution, parameter expansion, ANSI-C quoting, and root
	[
		{
			line: 'A=$(printf \\()',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'delimiter.shell' },
				{ startIndex: 2, type: 'variable.shell' }
			]
		},
		{
			line: 'export B=ok',
			tokens: [
				{ startIndex: 0, type: 'keyword.shell' },
				{ startIndex: 6, type: 'white.shell' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.shell' },
				{ startIndex: 9, type: '' }
			]
		}
	],

	[
		{
			line: "A=$(printf \\) \\\\ \\\" \\' '\\' $'\\'')",
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'delimiter.shell' },
				{ startIndex: 2, type: 'variable.shell' }
			]
		},
		{
			line: 'export B=ok',
			tokens: [
				{ startIndex: 0, type: 'keyword.shell' },
				{ startIndex: 6, type: 'white.shell' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.shell' },
				{ startIndex: 9, type: '' }
			]
		}
	],

	[
		{
			line: 'A=${VAR:-\\}}',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'delimiter.shell' },
				{ startIndex: 2, type: 'variable.shell' },
				{ startIndex: 7, type: 'delimiter.shell' },
				{ startIndex: 9, type: 'variable.shell' }
			]
		},
		{
			line: 'VALUE="${VALUE#\\"}"',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 5, type: 'delimiter.shell' },
				{ startIndex: 6, type: 'string.shell' },
				{ startIndex: 7, type: 'variable.shell' },
				{ startIndex: 14, type: 'delimiter.shell' },
				{ startIndex: 15, type: 'variable.shell' },
				{ startIndex: 18, type: 'string.shell' }
			]
		},
		{
			line: 'X="${VAR:-don\'t}"',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'delimiter.shell' },
				{ startIndex: 2, type: 'string.shell' },
				{ startIndex: 3, type: 'variable.shell' },
				{ startIndex: 8, type: 'delimiter.shell' },
				{ startIndex: 10, type: 'variable.shell' },
				{ startIndex: 16, type: 'string.shell' }
			]
		},
		{
			line: 'export B=ok',
			tokens: [
				{ startIndex: 0, type: 'keyword.shell' },
				{ startIndex: 6, type: 'white.shell' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.shell' },
				{ startIndex: 9, type: '' }
			]
		}
	],

	[
		{
			line: 'echo \\"hello\\" \\\'world\\\'',
			tokens: [
				{ startIndex: 0, type: 'type.identifier.shell' },
				{ startIndex: 4, type: 'white.shell' },
				{ startIndex: 5, type: '' },
				{ startIndex: 14, type: 'white.shell' },
				{ startIndex: 15, type: '' }
			]
		},
		{
			line: 'export B=ok',
			tokens: [
				{ startIndex: 0, type: 'keyword.shell' },
				{ startIndex: 6, type: 'white.shell' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.shell' },
				{ startIndex: 9, type: '' }
			]
		}
	],

	[
		{
			line: 'A=$(',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'delimiter.shell' },
				{ startIndex: 2, type: 'variable.shell' }
			]
		},
		{
			line: "  # don't break (",
			tokens: [{ startIndex: 0, type: 'comment.shell' }]
		},
		{
			line: '  echo foo#bar # inline (',
			tokens: [
				{ startIndex: 0, type: 'variable.shell' },
				{ startIndex: 10, type: 'delimiter.shell' },
				{ startIndex: 11, type: 'variable.shell' },
				{ startIndex: 15, type: 'comment.shell' }
			]
		},
		{
			line: ')',
			tokens: [{ startIndex: 0, type: 'variable.shell' }]
		},
		{
			line: 'export B=ok',
			tokens: [
				{ startIndex: 0, type: 'keyword.shell' },
				{ startIndex: 6, type: 'white.shell' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.shell' },
				{ startIndex: 9, type: '' }
			]
		}
	],

	[
		{
			line: 'A="hello \\',
			tokens: [
				{ startIndex: 0, type: '' },
				{ startIndex: 1, type: 'delimiter.shell' },
				{ startIndex: 2, type: 'string.shell' }
			]
		},
		{
			line: 'world"',
			tokens: [{ startIndex: 0, type: 'string.shell' }]
		},
		{
			line: 'export B=ok',
			tokens: [
				{ startIndex: 0, type: 'keyword.shell' },
				{ startIndex: 6, type: 'white.shell' },
				{ startIndex: 7, type: '' },
				{ startIndex: 8, type: 'delimiter.shell' },
				{ startIndex: 9, type: '' }
			]
		}
	]
]);
