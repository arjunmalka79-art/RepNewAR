import * as THREE from 'three';

function testAngleYOptions() {
    const a = 0.1;
    const triH = (Math.sqrt(3) / 2) * a;
    const rIn = triH / 3;
    const foldAngle = Math.PI - Math.acos(1 / 3);
    const targetApex = new THREE.Vector3(0, Math.sqrt(2 / 3) * a, 0);

    const sideShape = new THREE.Shape([
        new THREE.Vector2(-a / 2, 0),
        new THREE.Vector2(a / 2, 0),
        new THREE.Vector2(0, -triH)
    ]);
    const sideGeo = new THREE.ShapeGeometry(sideShape);
    sideGeo.rotateX(-Math.PI / 2);

    const pos2 = [a / 4, 0, -rIn / 2];
    const pos3 = [-a / 4, 0, -rIn / 2];

    console.log('--- TESTING SIDE 2 ANGLE Y OPTIONS ---');
    for (let mult of [1, 2, 4, 5, -1, -2, -4, -5]) {
        const radY = (mult * Math.PI) / 3;
        const edgePivotGroup = new THREE.Group();
        edgePivotGroup.position.set(pos2[0], pos2[1], pos2[2]);
        edgePivotGroup.rotation.y = radY;

        const hingeGroup = new THREE.Group();
        edgePivotGroup.add(hingeGroup);
        const sideMesh = new THREE.Mesh(sideGeo);
        hingeGroup.add(sideMesh);

        hingeGroup.rotation.x = -foldAngle;
        edgePivotGroup.updateMatrixWorld(true);

        const posAttr = sideGeo.attributes.position;
        const apex = new THREE.Vector3().fromBufferAttribute(posAttr, 2);
        sideMesh.localToWorld(apex);

        const dist = apex.distanceTo(targetApex);
        if (dist < 1e-4) {
            console.log(`MATCH Side 2! angleY = ${mult}*PI/3 (${(radY * 180 / Math.PI).toFixed(1)}°), Apex = (${apex.x.toFixed(5)}, ${apex.y.toFixed(5)}, ${apex.z.toFixed(5)})`);
        }
    }

    console.log('--- TESTING SIDE 3 ANGLE Y OPTIONS ---');
    for (let mult of [1, 2, 4, 5, -1, -2, -4, -5]) {
        const radY = (mult * Math.PI) / 3;
        const edgePivotGroup = new THREE.Group();
        edgePivotGroup.position.set(pos3[0], pos3[1], pos3[2]);
        edgePivotGroup.rotation.y = radY;

        const hingeGroup = new THREE.Group();
        edgePivotGroup.add(hingeGroup);
        const sideMesh = new THREE.Mesh(sideGeo);
        hingeGroup.add(sideMesh);

        hingeGroup.rotation.x = -foldAngle;
        edgePivotGroup.updateMatrixWorld(true);

        const posAttr = sideGeo.attributes.position;
        const apex = new THREE.Vector3().fromBufferAttribute(posAttr, 2);
        sideMesh.localToWorld(apex);

        const dist = apex.distanceTo(targetApex);
        if (dist < 1e-4) {
            console.log(`MATCH Side 3! angleY = ${mult}*PI/3 (${(radY * 180 / Math.PI).toFixed(1)}°), Apex = (${apex.x.toFixed(5)}, ${apex.y.toFixed(5)}, ${apex.z.toFixed(5)})`);
        }
    }
}

testAngleYOptions();
