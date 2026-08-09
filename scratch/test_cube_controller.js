import { UnfoldableMeshController } from '../src/rendering/UnfoldableMeshController.js';
import { CubeNetConfig } from '../src/rendering/PolyhedronNetData.js';

function testCubeNet() {
    console.log('Testing UnfoldableMeshController(CubeNetConfig)...');
    const controller = new UnfoldableMeshController(CubeNetConfig);
    const group = controller.getGroup();

    let meshCount = 0;
    group.traverse((c) => {
        if (c.isMesh && c.geometry.type === 'PlaneGeometry') {
            meshCount++;
        }
    });

    console.log('Total PlaneGeometry faces in Cube net:', meshCount);
    if (meshCount === 6) {
        console.log('SUCCESS: Exactly 6 faces created!');
    } else {
        console.error(`ERROR: Expected 6 faces, found ${meshCount}`);
    }
}

testCubeNet();
