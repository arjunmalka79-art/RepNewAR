import * as THREE from 'three';
import { ShapeNetFactory } from '../src/rendering/ShapeNetFactory.js';

function testConeBugs() {
    const size = 0.1;
    const controller = ShapeNetFactory.createNetController(4, size);
    const group = controller.getGroup();

    const r = size * 0.4;
    const coneH = size * 1.1;
    const slantR = Math.sqrt(r * r + coneH * coneH);
    const sectorAngle = (2 * Math.PI * r) / slantR;

    console.log(`Cone Base Radius r = ${r.toFixed(4)}, Cone Height coneH = ${coneH.toFixed(4)}, Slant Height slantR = ${slantR.toFixed(4)}`);
    console.log(`Sector Angle = ${(sectorAngle * 180 / Math.PI).toFixed(2)} deg (${sectorAngle.toFixed(4)} rad)`);

    for (let pct of [0, 25, 50, 75, 100]) {
        const t = pct / 100;
        controller.setFoldProgress(t);
        group.updateMatrixWorld(true);

        console.log(`\n================ FOLD PROGRESS = ${pct}% (t = ${t}) ================`);

        let sectorMesh = null;
        let baseCapMesh = null;

        group.traverse((c) => {
            if (c.isMesh && c.geometry) {
                if (c.geometry.type === 'CircleGeometry') {
                    if (c.geometry.parameters.thetaLength < Math.PI * 2) {
                        sectorMesh = c;
                    } else {
                        baseCapMesh = c;
                    }
                }
            }
        });

        // 1. Apex position (origin)
        const apexWorld = new THREE.Vector3();
        sectorMesh.localToWorld(apexWorld.set(0, 0, 0));

        // 2. Middle arc point of sector at dist = slantR
        // In 2D CircleGeometry(slantR, 32, 0, sectorAngle), theta goes from 0 to sectorAngle.
        // Mid theta = sectorAngle / 2.
        const midTheta = sectorAngle / 2;
        // In 2D: (slantR * cos(midTheta), slantR * sin(midTheta))
        // After rotateX(-PI/2): X = slantR * cos(midTheta), Y = 0, Z = -slantR * sin(midTheta)
        const posAttr = sectorMesh.geometry.attributes.position;
        // Find vertex closest to midTheta arc point
        let midArcWorld = new THREE.Vector3();
        let maxDist = 0;
        for (let i = 0; i < posAttr.count; i++) {
            const v = new THREE.Vector3().fromBufferAttribute(posAttr, i);
            const d = v.length();
            if (d > maxDist) {
                maxDist = d;
            }
        }
        console.log(`Sector Max Distance from Apex: ${maxDist.toFixed(5)} (expected slantR = ${slantR.toFixed(5)})`);

        // Check base cap position & orientation
        const capWorldPos = new THREE.Vector3();
        baseCapMesh.getWorldPosition(capWorldPos);

        console.log(`Apex World Position     : (${apexWorld.x.toFixed(5)}, ${apexWorld.y.toFixed(5)}, ${apexWorld.z.toFixed(5)})`);
        console.log(`Base Cap Center Position : (${capWorldPos.x.toFixed(5)}, ${capWorldPos.y.toFixed(5)}, ${capWorldPos.z.toFixed(5)})`);
    }
}

testConeBugs();
