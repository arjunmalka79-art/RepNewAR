import * as THREE from 'three';
import { ShapeNetFactory } from '../src/rendering/ShapeNetFactory.js';

function testCylinderBugs() {
    const size = 0.1;
    const controller = ShapeNetFactory.createNetController(3, size);
    const group = controller.getGroup();

    console.log('=== TESTING CYLINDER NET AT 0% (FLAT) ===');
    controller.setFoldProgress(0.0);
    group.updateMatrixWorld(true);

    group.traverse((child) => {
        if (child.isMesh && child.geometry) {
            const box = new THREE.Box3().setFromObject(child);
            console.log(`Child [${child.name || child.type}]: Box min = (${box.min.x.toFixed(4)}, ${box.min.y.toFixed(4)}, ${box.min.z.toFixed(4)}), max = (${box.max.x.toFixed(4)}, ${box.max.y.toFixed(4)}, ${box.max.z.toFixed(4)})`);
        }
    });

    console.log('\n=== TESTING CYLINDER NET AT 100% (FOLDED TUBE) ===');
    controller.setFoldProgress(1.0);
    group.updateMatrixWorld(true);

    group.traverse((child) => {
        if (child.isMesh && child.geometry) {
            const box = new THREE.Box3().setFromObject(child);
            console.log(`Child [${child.name || child.type}]: Box min = (${box.min.x.toFixed(4)}, ${box.min.y.toFixed(4)}, ${box.min.z.toFixed(4)}), max = (${box.max.x.toFixed(4)}, ${box.max.y.toFixed(4)}, ${box.max.z.toFixed(4)})`);
        }
    });
}

testCylinderBugs();
