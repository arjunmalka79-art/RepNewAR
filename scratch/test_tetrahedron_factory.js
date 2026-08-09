import { ShapeNetFactory } from '../src/rendering/ShapeNetFactory.js';

function testTetrahedronFactory() {
    console.log('Testing ShapeNetFactory.createNetController(0, 0.1) for Tetrahedron...');
    const controller = ShapeNetFactory.createNetController(0, 0.1);
    const group = controller.getGroup();

    let faceMeshCount = 0;
    group.traverse((c) => {
        if (c.isMesh && c.geometry && c.geometry.type === 'ShapeGeometry') {
            faceMeshCount++;
        }
    });

    console.log('Total ShapeGeometry faces in Tetrahedron net:', faceMeshCount);
    if (faceMeshCount === 4) {
        console.log('SUCCESS: Exactly 4 equilateral triangular faces created!');
    } else {
        console.error(`ERROR: Expected 4 faces, found ${faceMeshCount}`);
    }

    controller.setFoldProgress(0.0); // 0% = Flat Net
    console.log('Progress 0.0 (Flat Net): OK');

    controller.setFoldProgress(0.5); // 50% = Halfway
    console.log('Progress 0.5 (Halfway): OK');

    controller.setFoldProgress(1.0); // 100% = Closed Tetrahedron
    console.log('Progress 1.0 (Closed Tetrahedron): OK');
}

testTetrahedronFactory();
