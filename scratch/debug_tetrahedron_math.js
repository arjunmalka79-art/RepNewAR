import * as THREE from 'three';
import { ShapeNetFactory } from '../src/rendering/ShapeNetFactory.js';

function debugTetrahedron() {
    const sideLength = 0.1;
    const controller = ShapeNetFactory.createNetController(0, sideLength);
    const group = controller.getGroup();

    console.log('--- TETRAHEDRON NET VERTICES AT 0% (FLAT) ---');
    controller.setFoldProgress(0.0);
    group.updateMatrixWorld(true);

    group.traverse((child) => {
        if (child.isMesh && child.geometry && child.geometry.type === 'ShapeGeometry') {
            const name = child.parent.name || child.name || 'unnamed';
            const posAttr = child.geometry.attributes.position;
            const worldPts = [];
            for (let i = 0; i < posAttr.count; i++) {
                const v = new THREE.Vector3().fromBufferAttribute(posAttr, i);
                child.localToWorld(v);
                worldPts.push(`(${v.x.toFixed(4)}, ${v.y.toFixed(4)}, ${v.z.toFixed(4)})`);
            }
            console.log(`Face [${name}]:`, worldPts.join(' | '));
        }
    });

    console.log('\n--- TETRAHEDRON NET VERTICES AT 100% (FOLDED) ---');
    controller.setFoldProgress(1.0);
    group.updateMatrixWorld(true);

    group.traverse((child) => {
        if (child.isMesh && child.geometry && child.geometry.type === 'ShapeGeometry') {
            const name = child.parent.name || child.name || 'unnamed';
            const posAttr = child.geometry.attributes.position;
            const worldPts = [];
            for (let i = 0; i < posAttr.count; i++) {
                const v = new THREE.Vector3().fromBufferAttribute(posAttr, i);
                child.localToWorld(v);
                worldPts.push(`(${v.x.toFixed(4)}, ${v.y.toFixed(4)}, ${v.z.toFixed(4)})`);
            }
            console.log(`Face [${name}]:`, worldPts.join(' | '));
        }
    });
}

debugTetrahedron();
