/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { registerLanguage } from '../_.contribution';

// Objective-C also uses `.m`. The language registered last wins, so in register.all.ts
// this has to stay before objective-c to keep `.m` files resolving to Objective-C there.
registerLanguage({
	id: 'matlab',
	extensions: ['.m'],
	aliases: ['MATLAB', 'matlab'],
	loader: () => import('./matlab')
});
