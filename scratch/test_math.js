import * as THREE from 'three';
import { UnfoldableMeshController } from '../src/rendering/UnfoldableMeshController.js';
import { CubeNetConfig } from '../src/rendering/PolyhedronNetData.js';

console.log('--- Testing UnfoldableMeshController with CubeNetConfig ---');

const ctrl = new UnfoldableMeshController(CubeNetConfig);

ctrl.setFoldProgress(1.0); // 100% Folded
const groupFolded = ctrl.getGroup();
groupFolded.updateMatrixWorld(true);

console.log('[PASS] CubeNetConfig initialized and setFoldProgress(1.0) evaluated.');

ctrl.setFoldProgress(0.0); // 0% Flat Net
const groupFlat = ctrl.getGroup();
groupFlat.updateMatrixWorld(true);

console.log('[PASS] CubeNetConfig setFoldProgress(0.0) evaluated.');
ctrl.dispose();
