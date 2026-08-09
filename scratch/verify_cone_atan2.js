import * as THREE from 'three';

function verifyConeAtan2Correct() {
    const size = 0.1;
    const r = size * 0.4;
    const coneH = size * 1.1;
    const slantR = Math.sqrt(r * r + coneH * coneH);
    const sectorAngle = (2 * Math.PI * r) / slantR;

    // Centered at -Math.PI / 2 so 2D (0, -R) -> 3D (0, 0, +R)
    const sectorGeo = new THREE.CircleGeometry(slantR, 32, -Math.PI / 2 - sectorAngle / 2, sectorAngle);
    sectorGeo.rotateX(-Math.PI / 2);

    const posAttr = sectorGeo.attributes.position;
    console.log('Sample vertices of sectorGeo after rotateX(-PI/2) with thetaStart = -PI/2 - sectorAngle/2:');
    for (let i = 0; i < posAttr.count; i += 8) {
        const x0 = posAttr.getX(i);
        const y0 = posAttr.getY(i);
        const z0 = posAttr.getZ(i);
        const phi = Math.atan2(x0, z0);
        console.log(`Index ${i}: X = ${x0.toFixed(4)}, Y = ${y0.toFixed(4)}, Z = ${z0.toFixed(4)} => atan2(X, Z) = ${(phi * 180 / Math.PI).toFixed(1)}°`);
    }
}

verifyConeAtan2Correct();
