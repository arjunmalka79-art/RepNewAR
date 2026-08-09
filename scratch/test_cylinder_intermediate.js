import * as THREE from 'three';
import { ShapeNetFactory } from '../src/rendering/ShapeNetFactory.js';

function testCylinderIntermediate() {
    const size = 0.1;
    const controller = ShapeNetFactory.createNetController(3, size);
    const group = controller.getGroup();

    const r = size * 0.4;
    const cylH = size * 1.1;
    const sheetW = 2 * Math.PI * r;

    for (let pct of [0, 25, 50, 75, 100]) {
        const t = pct / 100;
        controller.setFoldProgress(t);
        group.updateMatrixWorld(true);

        console.log(`\n================ FOLD PROGRESS = ${pct}% (t = ${t}) ================`);

        // Find sheet mesh & caps
        let sheetMesh = null;
        let topCapMesh = null;
        let botCapMesh = null;

        group.traverse((c) => {
            if (c.isMesh && c.geometry) {
                if (c.geometry.type === 'PlaneGeometry') sheetMesh = c;
                if (c.geometry.type === 'CircleGeometry') {
                    const worldPos = new THREE.Vector3();
                    c.getWorldPosition(worldPos);
                    if (worldPos.z < 0) topCapMesh = c;
                    else botCapMesh = c;
                }
            }
        });

        // 1. Check Sheet geometry mid-top point (x=0, z=-cylH/2) vs top cap hinge point
        const posAttr = sheetMesh.geometry.attributes.position;
        // x0=0, z0=-cylH/2 is at center of top edge
        let topEdgeCenterSheet = new THREE.Vector3();
        for (let i = 0; i < posAttr.count; i++) {
            const x = posAttr.getX(i);
            const z = posAttr.getZ(i);
            if (Math.abs(x) < 1e-4 && Math.abs(z - (-cylH / 2)) < 1e-4) {
                topEdgeCenterSheet.set(x, posAttr.getY(i), z);
                sheetMesh.localToWorld(topEdgeCenterSheet);
                break;
            }
        }

        const topCapPos = new THREE.Vector3();
        topCapMesh.getWorldPosition(topCapPos);

        const botCapPos = new THREE.Vector3();
        botCapMesh.getWorldPosition(botCapPos);

        console.log(`Top Edge Center of Sheet : (${topEdgeCenterSheet.x.toFixed(5)}, ${topEdgeCenterSheet.y.toFixed(5)}, ${topEdgeCenterSheet.z.toFixed(5)})`);
        console.log(`Top Cap Center           : (${topCapPos.x.toFixed(5)}, ${topCapPos.y.toFixed(5)}, ${topCapPos.z.toFixed(5)})`);
        console.log(`Bottom Cap Center        : (${botCapPos.x.toFixed(5)}, ${botCapPos.y.toFixed(5)}, ${botCapPos.z.toFixed(5)})`);

        // Check cap attachment edge distance to sheet top edge center
        // Top cap hinge is at topCapPos - r in local cap direction
        const topHingeWorld = new THREE.Vector3(0, 0, -cylH / 2);
        const distEdge = topEdgeCenterSheet.distanceTo(topHingeWorld);
        console.log(`Dist between Sheet Top-Center and Top Hinge Axis: ${distEdge.toFixed(6)}`);
    }
}

testCylinderIntermediate();
