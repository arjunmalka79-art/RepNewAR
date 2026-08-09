import * as THREE from 'three';

function testCylinderFixedMath() {
    const size = 0.1;
    const r = size * 0.4;
    const cylH = size * 1.1;
    const sheetW = 2 * Math.PI * r;

    // 1. Create Sheet Geometry
    const sheetGeo = new THREE.PlaneGeometry(sheetW, cylH, 48, 1);
    sheetGeo.rotateX(-Math.PI / 2); // 2D (x,y) -> 3D (x, 0, y)
    const origPos = sheetGeo.attributes.position.clone();

    // 2. Top Cap Geometry & Hinge
    const topCapGeo = new THREE.CircleGeometry(r, 32);
    topCapGeo.rotateX(-Math.PI / 2);

    const topHinge = new THREE.Group();
    topHinge.position.set(0, 0, -cylH / 2);
    const topMesh = new THREE.Mesh(topCapGeo);
    topMesh.position.set(0, 0, -r);
    topHinge.add(topMesh);

    // 3. Bottom Cap Geometry & Hinge
    const botCapGeo = new THREE.CircleGeometry(r, 32);
    botCapGeo.rotateX(-Math.PI / 2);

    const botHinge = new THREE.Group();
    botHinge.position.set(0, 0, cylH / 2);
    const botMesh = new THREE.Mesh(botCapGeo);
    botMesh.position.set(0, 0, r);
    botHinge.add(botMesh);

    const group = new THREE.Group();
    group.add(new THREE.Mesh(sheetGeo));
    group.add(topHinge);
    group.add(botHinge);

    function updateCylinder(t) {
        // Hinge rotations
        const foldAngle = t * (Math.PI / 2);
        topHinge.rotation.x = foldAngle;   // rotates (0, 0, -r) -> y = r*sin(angle), z = -r*cos(angle)
        botHinge.rotation.x = -foldAngle;  // rotates (0, 0, +r) -> y = r*sin(angle), z = +r*cos(angle)

        // Sheet curving
        const curveFactor = t;
        const pos = sheetGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
            const x0 = origPos.getX(i);
            const z0 = origPos.getZ(i);

            if (curveFactor < 0.001) {
                pos.setXYZ(i, x0, 0, z0);
            } else {
                const theta = (x0 / sheetW) * (2 * Math.PI * curveFactor);
                const curR = r / curveFactor;
                pos.setXYZ(i, curR * Math.sin(theta), curR * (1 - Math.cos(theta)), z0);
            }
        }
        pos.needsUpdate = true;
    }

    console.log('=== TESTING FIXED CYLINDER MATH ===');
    for (let pct of [0, 25, 50, 75, 100]) {
        const t = pct / 100;
        updateCylinder(t);
        group.updateMatrixWorld(true);

        const topCapPos = new THREE.Vector3();
        topMesh.getWorldPosition(topCapPos);

        const botCapPos = new THREE.Vector3();
        botMesh.getWorldPosition(botCapPos);

        console.log(`\nt = ${t.toFixed(2)} (${pct}%):`);
        console.log(`Top Cap Center   : (${topCapPos.x.toFixed(5)}, ${topCapPos.y.toFixed(5)}, ${topCapPos.z.toFixed(5)})`);
        console.log(`Bottom Cap Center: (${botCapPos.x.toFixed(5)}, ${botCapPos.y.toFixed(5)}, ${botCapPos.z.toFixed(5)})`);
    }
}

testCylinderFixedMath();
