/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import * as assert from 'assert';
import { test } from 'node:test';

import { createTokenizationSupport } from '../../features/json/tokenization';

const support = createTokenizationSupport(false);

function endStateAfter(lines: string[]): any {
	let state = support.getInitialState();
	for (const line of lines) {
		state = support.tokenize(line, state)!.endState;
	}
	return state;
}

test('a deeper nesting is a different tokenizer state (#5661)', () => {
	const depth1 = endStateAfter(['{']);
	const depth2 = endStateAfter(['{', '{']);
	assert.notDeepStrictEqual(depth1, depth2);
	assert.strictEqual(depth1.equals(depth2), false);
	assert.strictEqual(depth2.equals(depth1), false);
});

test('matching nesting stays an equal tokenizer state', () => {
	const a = endStateAfter(['{', '{']);
	const b = endStateAfter(['{', '{']);
	assert.strictEqual(a.equals(b), true);
});
