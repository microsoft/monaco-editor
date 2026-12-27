/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { registerLanguage } from '../_.contribution';

registerLanguage({
	id: 'lean',
	extensions: ['.lean'],
	aliases: ['Lean', 'Lean 4', 'lean4'],
	loader: () => import('./lean')
});
