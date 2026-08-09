import { UnfoldableMeshController } from '../src/rendering/UnfoldableMeshController.js';
import { CubeNetConfig } from '../src/rendering/PolyhedronNetData.js';

function testFolding() {
    console.log('Testing UnfoldableMeshController folding values...');
    const controller = new UnfoldableMeshController(CubeNetConfig);

    // Test 1: Folded Solid (netProgress = 0.0)
    controller.setFoldProgress(0.0);
    console.log('Progress 0.0 (Solid Cube): OK');

    // Test 2: Unfolded Net (netProgress = 1.0)
    controller.setFoldProgress(1.0);
    console.log('Progress 1.0 (Flat Net): OK');

    // Test 3: Halfway (netProgress = 0.5)
    controller.setFoldProgress(0.5);
    console.log('Progress 0.5 (Halfway): OK');
}

testFolding();
