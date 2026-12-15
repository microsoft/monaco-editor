/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { initialize } from '../../../internal/common/initialize';
import * as ts from './lib/typescriptServices';
import { ICreateData, TypeScriptWorker, create } from './tsWorker';
import { worker } from '../../../editor';
import { libFileMap } from './lib/lib';

self.onmessage = () => {
	// ignore the first message
	initialize(
		(ctx: worker.IWorkerContext, createData: ICreateData) => {
			return create(ctx, createData);
		},
		(data) => data?.compilerOptions != null && data.extraLibs != null
	);
};

export { TypeScriptWorker, create, initialize, libFileMap, ts };
