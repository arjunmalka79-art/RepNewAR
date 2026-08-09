import * as THREE from 'three';

function testCone360Proof() {
    const size = 0.1;
    const r = size * 0.4;
    const coneH = size * 1.1;
    const slantR = Math.sqrt(r * r + coneH * coneH);
    const sectorAngle = (2 * Math.PI * r) / slantR;

    console.log(`r = ${r.toFixed(4)}, coneH = ${coneH.toFixed(4)}, slantR = ${slantR.toFixed(4)}, sectorAngle = ${(sectorAngle * 180 / Math.PI).toFixed(2)}°`);

    const sectorGeo = new THREE.CircleGeometry(slantR, 32, -Math.PI / 2 - sectorAngle / 2, sectorAngle);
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

    const sinAlpha = r / slantR;

    function updateCone(t) {
        const sinBeta = 1 - t * (1 - sinAlpha);
        const cosBeta = Math.sqrt(Math.max(0, 1 - sinBeta * sinBeta));

        baseHinge.position.set(0, slantR * cosBeta, slantR * sinBeta);
        baseHinge.rotation.x = -t * Math.PI;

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
            // Angle interpolation from origPhi at t=0 to origPhi * (slantR / r) at t=1
            const phi3D = origPhi * (1 + t * (slantR / r - 1));

            const xNew = dist * sinBeta * Math.sin(phi3D);
            const yNew = dist * cosBeta;
            const zNew = dist * sinBeta * Math.cos(phi3D);

            pos.setXYZ(i, xNew, yNew, zNew);
        }
        pos.needsUpdate = true;
    }

    console.log('=== TESTING CONE 360 DEGREE CLOSED WRAP ===');
    for (let pct of [0, 50, 100]) {
        const t = pct / 100;
        updateCone(t);
        group.updateMatrixWorld(true);

        const posAttr = sectorGeo.attributes.position;
        // Check 3D angle range at dist = slantR
        let minPhi3D = Infinity, maxPhi3D = -Infinity;
        for (let i = 0; i < posAttr.count; i++) {
            const x = posAttr.getX(i);
            const z = posAttr.getZ(i);
            const phi = Math.atan2(x, z);
            if (phi < minPhi3D) minPhi3D = phi;
            if (phi > maxPhi3D) maxPhi3D = phi;
        }

        const capWorldPos = new THREE.Vector3();
        capMesh.getWorldPosition(capWorldPos);

        console.log(`\nt = ${t.toFixed(2)} (${pct}%):`);
        console.log(`3D Angle Range around Y axis: [${(minPhi3D * 180 / Math.PI).toFixed(1)}°, ${(maxPhi3D * 180 / Math.PI).toFixed(1)}°] (Total Span: ${((maxPhi3D - minPhi3D) * 180 / Math.PI).toFixed(1)}°)`);
        console.log(`Base Cap Center Position     : (${capWorldPos.x.toFixed(5)}, ${capWorldPos.y.toFixed(5)}, ${capWorldPos.z.toFixed(5)})`);
    }
}

testCone360Proof();
