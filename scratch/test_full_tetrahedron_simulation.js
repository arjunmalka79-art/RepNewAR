import * as THREE from 'three';

function testFullTetrahedronSimulation() {
    const a = 0.1;
    const triH = (Math.sqrt(3) / 2) * a;
    const rIn = triH / 3;
    const rCirc = (2 * triH) / 3;
    const dihedral = Math.acos(1 / 3);
    const foldAngle = Math.PI - dihedral; // 109.47 deg

    // Base Triangle Geometry (centered at origin in XZ plane)
    const baseShape = new THREE.Shape([
        new THREE.Vector2(-a / 2, -rIn),
        new THREE.Vector2(a / 2, -rIn),
        new THREE.Vector2(0, rCirc)
    ]);
    const baseGeo = new THREE.ShapeGeometry(baseShape);
    baseGeo.rotateX(-Math.PI / 2);

    // Side Triangle Geometry (base along X axis, apex along +Z)
    const sideShape = new THREE.Shape([
        new THREE.Vector2(-a / 2, 0),
        new THREE.Vector2(a / 2, 0),
        new THREE.Vector2(0, -triH)
    ]);
    const sideGeo = new THREE.ShapeGeometry(sideShape);
    sideGeo.rotateX(-Math.PI / 2);

    const edgeConfigs = [
        { id: 'Side 1 (BC)', pos: [0, 0, rIn], angleY: 0 },
        { id: 'Side 2 (CA)', pos: [a / 4, 0, -rIn / 2], angleY: (2 * Math.PI) / 3 },
        { id: 'Side 3 (AB)', pos: [-a / 4, 0, -rIn / 2], angleY: (-2 * Math.PI) / 3 }
    ];

    const rootGroup = new THREE.Group();
    const baseMesh = new THREE.Mesh(baseGeo);
    rootGroup.add(baseMesh);

    const hingeGroups = [];
    edgeConfigs.forEach((ec) => {
        const pivotGroup = new THREE.Group();
        pivotGroup.position.set(ec.pos[0], ec.pos[1], ec.pos[2]);
        pivotGroup.rotation.y = ec.angleY;

        const hingeGroup = new THREE.Group();
        pivotGroup.add(hingeGroup);

        const sideMesh = new THREE.Mesh(sideGeo);
        hingeGroup.add(sideMesh);

        rootGroup.add(pivotGroup);
        hingeGroups.push({ id: ec.id, group: hingeGroup });
    });

    for (let pct of [0, 50, 100]) {
        const t = pct / 100;
        const currentAngle = -foldAngle * t;

        hingeGroups.forEach(item => {
            item.group.rotation.x = currentAngle;
        });

        rootGroup.updateMatrixWorld(true);

        console.log(`\n=== FOLD PROGRESS = ${pct}% ===`);
        hingeGroups.forEach(item => {
            const posAttr = sideGeo.attributes.position;
            const apex = new THREE.Vector3().fromBufferAttribute(posAttr, 2);
            item.group.localToWorld(apex);
            console.log(`${item.id} Apex: (${apex.x.toFixed(4)}, ${apex.y.toFixed(4)}, ${apex.z.toFixed(4)})`);
        });
    }
}

testFullTetrahedronSimulation();
