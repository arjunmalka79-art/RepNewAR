import * as THREE from 'three';

function testConeFixedMathFinal() {
    const size = 0.1;
    const r = size * 0.4;
    const coneH = size * 1.1;
    const slantR = Math.sqrt(r * r + coneH * coneH);
    const sectorAngle = (2 * Math.PI * r) / slantR;

    const sectorGeo = new THREE.CircleGeometry(slantR, 32, -sectorAngle / 2, sectorAngle);
    sectorGeo.rotateX(-Math.PI / 2);
    const origSectorPos = sectorGeo.attributes.position.clone();

    const capGeo = new THREE.CircleGeometry(r, 32);
    capGeo.rotateX(-Math.PI / 2);

    const baseHinge = new THREE.Group();
    const capMesh = new THREE.Mesh(capGeo);
    capMesh.position.set(0, 0, r);
    baseHinge.add(capMesh);

    const group = new THREE.Group();
    group.add(new THREE.Mesh(sectorGeo));
    group.add(baseHinge);

    function updateCone(t) {
        const sinAlpha = r / slantR;
        const sinBeta = 1 - t * (1 - sinAlpha);
        const cosBeta = Math.sqrt(Math.max(0, 1 - sinBeta * sinBeta));

        // Update Base Hinge position dynamically to follow sector arc midpoint (phi=0, dist=slantR)
        const yHinge = slantR * cosBeta;
        const zHinge = slantR * sinBeta;
        baseHinge.position.set(0, yHinge, zHinge);
        baseHinge.rotation.x = -t * Math.PI;

        // Sector folding transformation
        const pos = sectorGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            const x0 = origSectorPos.getX(i);
            const z0 = origSectorPos.getZ(i);

            const dist = Math.sqrt(x0 * x0 + z0 * z0);
            if (dist < 1e-6) {
                pos.setXYZ(i, 0, 0, 0);
                continue;
            }

            const origPhi = Math.atan2(x0, z0);
            const phi3D = origPhi * t;

            const xNew = dist * sinBeta * Math.sin(phi3D);
            const yNew = dist * cosBeta;
            const zNew = dist * sinBeta * Math.cos(phi3D);

            pos.setXYZ(i, xNew, yNew, zNew);
        }
        pos.needsUpdate = true;
    }

    console.log('=== TESTING FINAL PERFECT CONE MATH ===');
    for (let pct of [0, 25, 50, 75, 100]) {
        const t = pct / 100;
        updateCone(t);
        group.updateMatrixWorld(true);

        const posAttr = sectorGeo.attributes.position;
        let maxDist = 0;
        for (let i = 0; i < posAttr.count; i++) {
            const v = new THREE.Vector3().fromBufferAttribute(posAttr, i);
            if (v.length() > maxDist) maxDist = v.length();
        }

        const capWorldPos = new THREE.Vector3();
        capMesh.getWorldPosition(capWorldPos);

        console.log(`\nt = ${t.toFixed(2)} (${pct}%):`);
        console.log(`Sector Max Distance from Apex: ${maxDist.toFixed(5)} (slantR = ${slantR.toFixed(5)})`);
        console.log(`Base Cap Center Position     : (${capWorldPos.x.toFixed(5)}, ${capWorldPos.y.toFixed(5)}, ${capWorldPos.z.toFixed(5)})`);
    }
}

testConeFixedMathFinal();
