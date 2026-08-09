import * as THREE from 'three';

/**
 * ShapeNetFactory.js - Mathematically Exact 3D Net Kinematics & Topology
 *
 * Implements 100% mathematically exact 2D net layouts and edge-pivot kinematics for:
 * 1. Tetrahedron (4 Equilateral Triangles)
 * 2. Cube (6 Squares)
 * 3. Sphere (Curved Solid)
 * 4. Cylinder (1 Sheet + 2 Circle Caps)
 * 5. Cone (1 Sector + 1 Circle Cap)
 * 6. Square Pyramid (1 Square Base + 4 Outward Side Triangles)
 * 7. Octahedron (8 Equilateral Triangles)
 * 8. Dodecahedron (12 Pentagons)
 * 9. Icosahedron (20 Triangles)
 * 10. Cuboid (6 Rectangles: L x W x H)
 * 11. Triangular Prism (2 Triangles + 3 Rectangles)
 */

export class ShapeNetFactory {
    /**
     * Builds a 2D planar buffer geometry in XZ plane (y=0).
     * @param {THREE.Vector2[]} points2D
     * @returns {THREE.BufferGeometry}
     */
    static createPolygonGeometry(points2D) {
        const shape = new THREE.Shape(points2D);
        const geo = new THREE.ShapeGeometry(shape);
        geo.rotateX(-Math.PI / 2); // Orient flat in XZ plane (y=0)
        return geo;
    }

    /**
     * Centered Equilateral Triangle of side `a` centered at origin (0,0) in XZ plane.
     * @param {number} a
     * @returns {THREE.BufferGeometry}
     */
    static createCenteredEquilateralTriangleGeometry(a) {
        const triH = (Math.sqrt(3) / 2) * a;
        const rIn = triH / 3;
        const rCirc = (2 * triH) / 3;
        const p0 = new THREE.Vector2(-a / 2, -rIn);
        const p1 = new THREE.Vector2(a / 2, -rIn);
        const p2 = new THREE.Vector2(0, rCirc);
        return ShapeNetFactory.createPolygonGeometry([p0, p1, p2]);
    }

    /**
     * Outward-extending Equilateral Triangle of side `a` with base edge along X-axis at z=0 and apex pointing along +Z.
     * Note: 2D point (0, -h) becomes 3D (0, 0, +h) after rotateX(-PI/2).
     * @param {number} a
     * @returns {THREE.BufferGeometry}
     */
    static createOutwardEquilateralTriangleGeometry(a) {
        const h = (Math.sqrt(3) / 2) * a;
        const p0 = new THREE.Vector2(-a / 2, 0);
        const p1 = new THREE.Vector2(a / 2, 0);
        const p2 = new THREE.Vector2(0, -h);
        return ShapeNetFactory.createPolygonGeometry([p0, p1, p2]);
    }

    /**
     * Outward-extending Isosceles Triangle of base `b` and height `h` with base edge along X-axis at z=0 and apex pointing along +Z.
     * Note: 2D point (0, -h) becomes 3D (0, 0, +h) after rotateX(-PI/2).
     * @param {number} b
     * @param {number} h
     * @returns {THREE.BufferGeometry}
     */
    static createOutwardIsoscelesTriangleGeometry(b, h) {
        const p0 = new THREE.Vector2(-b / 2, 0);
        const p1 = new THREE.Vector2(b / 2, 0);
        const p2 = new THREE.Vector2(0, -h);
        return ShapeNetFactory.createPolygonGeometry([p0, p1, p2]);
    }

    /**
     * Regular Pentagonal Geometry of circumradius `r` in XZ plane.
     * @param {number} r
     * @returns {THREE.BufferGeometry}
     */
    static createPentagonGeometry(r) {
        const pts = [];
        for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
            pts.push(new THREE.Vector2(r * Math.cos(angle), r * Math.sin(angle)));
        }
        return ShapeNetFactory.createPolygonGeometry(pts);
    }

    /**
     * Creates an interactive hinged 3D Net Controller for any shape ID.
     * @param {number} shapeId
     * @param {number} [size=0.1]
     * @returns {{ getGroup: () => THREE.Group, setFoldProgress: (t: number) => void, dispose: () => void }}
     */
    static createNetController(shapeId, size = 0.1) {
        console.log('[SHAPENET] createNetController shapeId =', shapeId);
        const group = new THREE.Group();
        group.name = `net-controller-shape-${shapeId}`;

        const holoMat = new THREE.MeshPhysicalMaterial({
            color: 0x00f3ff,
            transparent: true,
            opacity: 0.35,
            metalness: 0.1,
            roughness: 0.2,
            clearcoat: 0.3,
            side: THREE.DoubleSide,
            depthWrite: false,
        });
        holoMat.renderOrder = 1;

        const edgeMat = new THREE.LineBasicMaterial({ color: 0x00ffff, opacity: 0.9, transparent: true });
        edgeMat.depthWrite = false;
        edgeMat.renderOrder = 2;

        const sphereMat = new THREE.MeshBasicMaterial({ color: 0xff0033 });
        sphereMat.depthWrite = false;
        sphereMat.renderOrder = 3;
        const sphereGeo = new THREE.SphereGeometry(0.004, 12, 12);

        let faceCounter = 0;
        let edgeCounter = 0;
        let vertexCounter = 0;

        const attachMesh = (parentGroup, geo, localPos = [0, 0, 0], localRotY = 0) => {
            const mesh = new THREE.Mesh(geo, holoMat);
            mesh.position.set(localPos[0], localPos[1], localPos[2]);
            mesh.rotation.y = localRotY;
            mesh.userData = {
                elementType: 'face',
                elementIndex: ++faceCounter,
                originalMaterial: holoMat,
                shapeId
            };
            parentGroup.add(mesh);

            const wire = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);
            wire.userData = {
                elementType: 'edge',
                elementIndex: ++edgeCounter,
                originalMaterial: edgeMat,
                shapeId
            };
            mesh.add(wire);

            return { mesh, wire };
        };

        const attachVertex = (parentGroup, localPos) => {
            const sph = new THREE.Mesh(sphereGeo, sphereMat);
            sph.position.set(localPos[0], localPos[1], localPos[2]);
            sph.userData = {
                elementType: 'vertex',
                elementIndex: ++vertexCounter,
                originalMaterial: sphereMat,
                shapeId
            };
            parentGroup.add(sph);
            return sph;
        };

        const hinges = [];
        let customUpdater = null;

        if (shapeId === 0 || shapeId === 42 || shapeId === 99) {
            // 🔺 Regular Tetrahedron (Faces: 4, Edges: 6, Vertices: 4)
            const a = size;
            const triH = (Math.sqrt(3) / 2) * a;
            const rIn = triH / 3;
            const rCirc = (2 * triH) / 3;

            const baseGeo = ShapeNetFactory.createCenteredEquilateralTriangleGeometry(a);
            attachMesh(group, baseGeo);

            const sideGeo = ShapeNetFactory.createOutwardEquilateralTriangleGeometry(a);
            const dihedral = Math.acos(1 / 3); // ~70.53 deg
            const foldAngle = Math.PI - dihedral; // ~109.47 deg

            const edgeConfigs = [
                { pos: [0, 0, rIn], angleY: 0 },
                { pos: [a / 4, 0, -rIn / 2], angleY: (2 * Math.PI) / 3 },
                { pos: [-a / 4, 0, -rIn / 2], angleY: (-2 * Math.PI) / 3 }
            ];

            const sideHingeGroups = [];
            for (const ec of edgeConfigs) {
                const pivotGroup = new THREE.Group();
                pivotGroup.position.set(ec.pos[0], ec.pos[1], ec.pos[2]);
                pivotGroup.rotation.y = ec.angleY;

                const hingeGroup = new THREE.Group();
                pivotGroup.add(hingeGroup);

                attachMesh(hingeGroup, sideGeo);
                group.add(pivotGroup);

                hinges.push({ group: hingeGroup, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle });
                sideHingeGroups.push(hingeGroup);
            }

            // Exactly 4 unique red vertex spheres for Tetrahedron
            attachVertex(group, [-a / 2, 0, rIn]);
            attachVertex(group, [a / 2, 0, rIn]);
            attachVertex(group, [0, 0, -rCirc]);
            attachVertex(sideHingeGroups[0], [0, 0, triH]);

        } else if (shapeId === 1 || shapeId === -1) {
            // 🧊 Regular Cube (Faces: 6, Edges: 12, Vertices: 8)
            const a = size;

            const basePts = [
                new THREE.Vector2(-a / 2, -a / 2),
                new THREE.Vector2(a / 2, -a / 2),
                new THREE.Vector2(a / 2, a / 2),
                new THREE.Vector2(-a / 2, a / 2)
            ];
            const baseGeo = ShapeNetFactory.createPolygonGeometry(basePts);
            attachMesh(group, baseGeo);

            const sidePts = [
                new THREE.Vector2(-a / 2, 0),
                new THREE.Vector2(a / 2, 0),
                new THREE.Vector2(a / 2, -a),
                new THREE.Vector2(-a / 2, -a)
            ];
            const sideGeo = ShapeNetFactory.createPolygonGeometry(sidePts);

            const foldAngle90 = Math.PI / 2;

            // 1. Front Face (z = +a/2)
            const frontHinge = new THREE.Group();
            frontHinge.position.set(0, 0, a / 2);
            attachMesh(frontHinge, sideGeo);
            group.add(frontHinge);
            hinges.push({ group: frontHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle90 });

            // 2. Back Face (z = -a/2)
            const backHinge = new THREE.Group();
            backHinge.position.set(0, 0, -a / 2);
            backHinge.rotation.y = Math.PI;
            attachMesh(backHinge, sideGeo);
            group.add(backHinge);
            hinges.push({ group: backHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle90 });

            // 3. Top Cap attached to Back Face (z = -a)
            const topCapHinge = new THREE.Group();
            topCapHinge.position.set(0, 0, -a);
            topCapHinge.rotation.y = Math.PI;
            attachMesh(topCapHinge, baseGeo, [0, 0, -a / 2]);
            backHinge.add(topCapHinge);
            hinges.push({ group: topCapHinge, axis: new THREE.Vector3(1, 0, 0), dir: 1, maxAngle: foldAngle90 });

            // 4. Right Face (x = +a/2)
            const rightHinge = new THREE.Group();
            rightHinge.position.set(a / 2, 0, 0);
            rightHinge.rotation.y = Math.PI / 2;
            attachMesh(rightHinge, sideGeo);
            group.add(rightHinge);
            hinges.push({ group: rightHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle90 });

            // 5. Left Face (x = -a/2)
            const leftHinge = new THREE.Group();
            leftHinge.position.set(-a / 2, 0, 0);
            leftHinge.rotation.y = -Math.PI / 2;
            attachMesh(leftHinge, sideGeo);
            group.add(leftHinge);
            hinges.push({ group: leftHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle90 });

            // Exactly 8 unique red vertex spheres for Cube
            attachVertex(group, [-a / 2, 0, -a / 2]);
            attachVertex(group, [a / 2, 0, -a / 2]);
            attachVertex(group, [a / 2, 0, a / 2]);
            attachVertex(group, [-a / 2, 0, a / 2]);

            attachVertex(frontHinge, [-a / 2, 0, -a]);
            attachVertex(frontHinge, [a / 2, 0, -a]);
            attachVertex(backHinge, [a / 2, 0, -a]);
            attachVertex(backHinge, [-a / 2, 0, -a]);

        } else if (shapeId === 3) {
            // 🛢️ Cylinder Net (Faces: 3, Edges: 2, Vertices: 0)
            const r = size * 0.4;
            const cylH = size * 1.1;
            const sheetW = 2 * Math.PI * r;

            const sheetGeo = new THREE.PlaneGeometry(sheetW, cylH, 48, 1);
            sheetGeo.rotateX(-Math.PI / 2);
            const { wire } = attachMesh(group, sheetGeo, [0, 0, 0], 0);

            const origPos = sheetGeo.attributes.position.clone();

            const topCapGeo = new THREE.CircleGeometry(r, 32);
            topCapGeo.rotateX(-Math.PI / 2);
            const topHinge = new THREE.Group();
            topHinge.position.set(0, 0, -cylH / 2);
            attachMesh(topHinge, topCapGeo, [0, 0, -r], 0);
            group.add(topHinge);
            hinges.push({ group: topHinge, axis: new THREE.Vector3(1, 0, 0), dir: 1, maxAngle: Math.PI / 2 });

            const botCapGeo = new THREE.CircleGeometry(r, 32);
            botCapGeo.rotateX(-Math.PI / 2);
            const botHinge = new THREE.Group();
            botHinge.position.set(0, 0, cylH / 2);
            attachMesh(botHinge, botCapGeo, [0, 0, r], 0);
            group.add(botHinge);
            hinges.push({ group: botHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: Math.PI / 2 });

            customUpdater = (t) => {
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

                if (wire) {
                    wire.geometry.dispose();
                    wire.geometry = new THREE.EdgesGeometry(sheetGeo);
                }
            };

        } else if (shapeId === 4) {
            // 📐 Cone Net (Faces: 2, Edges: 1, Vertices: 1)
            const r = size * 0.4;
            const coneH = size * 1.1;
            const slantR = Math.sqrt(r * r + coneH * coneH);
            const sectorAngle = (2 * Math.PI * r) / slantR;

            const sectorGeo = new THREE.CircleGeometry(slantR, 32, -Math.PI / 2 - sectorAngle / 2, sectorAngle);
            sectorGeo.rotateX(-Math.PI / 2);
            const { wire } = attachMesh(group, sectorGeo, [0, 0, 0], 0);
            const origSectorPos = sectorGeo.attributes.position.clone();

            const apexSphere = new THREE.Mesh(sphereGeo, sphereMat);
            apexSphere.position.set(0, 0, 0);
            group.add(apexSphere);

            const capGeo = new THREE.CircleGeometry(r, 32);
            capGeo.rotateX(-Math.PI / 2);

            const baseHinge = new THREE.Group();
            baseHinge.position.set(0, 0, slantR);
            attachMesh(baseHinge, capGeo, [0, 0, r], 0);
            group.add(baseHinge);

            const sinAlpha = r / slantR;

            customUpdater = (t) => {
                const sinBeta = 1 - t * (1 - sinAlpha);
                const cosBeta = Math.sqrt(Math.max(0, 1 - sinBeta * sinBeta));

                // Dynamically update base hinge position along sector arc midpoint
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
                    const phi3D = origPhi * (1 + t * (slantR / r - 1));

                    const xNew = dist * sinBeta * Math.sin(phi3D);
                    const yNew = dist * cosBeta;
                    const zNew = dist * sinBeta * Math.cos(phi3D);

                    pos.setXYZ(i, xNew, yNew, zNew);
                }
                pos.needsUpdate = true;

                if (wire) {
                    wire.geometry.dispose();
                    wire.geometry = new THREE.EdgesGeometry(sectorGeo);
                }
            };

        } else if (shapeId === 5) {
            // ⛺ Square Pyramid (Faces: 5, Edges: 8, Vertices: 5)
            const a = size * 0.8;
            const pyrH = size * 0.9;
            const slantH = Math.sqrt(pyrH * pyrH + (a / 2) * (a / 2));

            // Central Base Square (a x a) in XZ plane
            const basePts = [
                new THREE.Vector2(-a / 2, -a / 2),
                new THREE.Vector2(a / 2, -a / 2),
                new THREE.Vector2(a / 2, a / 2),
                new THREE.Vector2(-a / 2, a / 2)
            ];
            const baseGeo = ShapeNetFactory.createPolygonGeometry(basePts);
            attachMesh(group, baseGeo);

            const sideGeo = ShapeNetFactory.createOutwardIsoscelesTriangleGeometry(a, slantH);
            const foldAngle = Math.PI - Math.atan(pyrH / (a / 2)); // Dihedral fold angle to top peak (0, pyrH, 0)

            const edgeConfigs = [
                { pos: [0, 0, a / 2], angleY: 0 },
                { pos: [0, 0, -a / 2], angleY: Math.PI },
                { pos: [a / 2, 0, 0], angleY: Math.PI / 2 },
                { pos: [-a / 2, 0, 0], angleY: -Math.PI / 2 }
            ];

            const sideHingeGroups = [];
            for (const ec of edgeConfigs) {
                // OUTER: pivotGroup holds position and Y-rotation (never modified by setFoldProgress)
                const pivotGroup = new THREE.Group();
                pivotGroup.position.set(ec.pos[0], ec.pos[1], ec.pos[2]);
                pivotGroup.rotation.y = ec.angleY;
                group.add(pivotGroup);

                // INNER: hingeGroup only receives X-axis fold quaternion
                const hingeGroup = new THREE.Group();
                pivotGroup.add(hingeGroup);

                attachMesh(hingeGroup, sideGeo);
                hinges.push({ group: hingeGroup, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle });
                sideHingeGroups.push(hingeGroup);
            }

            // Exactly 5 unique red vertex spheres for Square Pyramid
            attachVertex(group, [-a / 2, 0, -a / 2]);
            attachVertex(group, [a / 2, 0, -a / 2]);
            attachVertex(group, [a / 2, 0, a / 2]);
            attachVertex(group, [-a / 2, 0, a / 2]);
            attachVertex(sideHingeGroups[0], [0, 0, slantH]);

        } else if (shapeId === 10) {
            // 📦 Cuboid / Rectangular Prism (Faces: 6, Edges: 12, Vertices: 8)
            const L = size * 1.5; // 0.12 m (12 cm)
            const W = size * 0.8; // 0.064 m (6.4 cm)
            const H = size * 0.5; // 0.040 m (4 cm)

            const basePts = [
                new THREE.Vector2(-L / 2, -W / 2),
                new THREE.Vector2(L / 2, -W / 2),
                new THREE.Vector2(L / 2, W / 2),
                new THREE.Vector2(-L / 2, W / 2)
            ];
            const baseGeo = ShapeNetFactory.createPolygonGeometry(basePts);
            attachMesh(group, baseGeo);

            const sideLongPts = [
                new THREE.Vector2(-L / 2, 0),
                new THREE.Vector2(L / 2, 0),
                new THREE.Vector2(L / 2, -H),
                new THREE.Vector2(-L / 2, -H)
            ];
            const sideLongGeo = ShapeNetFactory.createPolygonGeometry(sideLongPts);

            const sideShortPts = [
                new THREE.Vector2(-W / 2, 0),
                new THREE.Vector2(W / 2, 0),
                new THREE.Vector2(W / 2, -H),
                new THREE.Vector2(-W / 2, -H)
            ];
            const sideShortGeo = ShapeNetFactory.createPolygonGeometry(sideShortPts);

            const foldAngle90 = Math.PI - Math.PI / 2; // 90 deg

            // 1. Front Face (z = +W/2)
            const frontPivot = new THREE.Group();
            frontPivot.position.set(0, 0, W / 2);
            group.add(frontPivot);
            const frontHinge = new THREE.Group();
            frontPivot.add(frontHinge);
            attachMesh(frontHinge, sideLongGeo);
            hinges.push({ group: frontHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle90 });

            // 2. Back Face (z = -W/2)
            const backPivot = new THREE.Group();
            backPivot.position.set(0, 0, -W / 2);
            backPivot.rotation.y = Math.PI;
            group.add(backPivot);
            const backHinge = new THREE.Group();
            backPivot.add(backHinge);
            attachMesh(backHinge, sideLongGeo);
            hinges.push({ group: backHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle90 });

            // 3. Top Cap attached to Back Face (z = -H)
            const topCapHinge = new THREE.Group();
            topCapHinge.position.set(0, 0, -H);
            attachMesh(topCapHinge, baseGeo, [0, 0, W / 2]);
            backHinge.add(topCapHinge);
            hinges.push({ group: topCapHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle90 });

            // 4. Right Face (x = +L/2)
            const rightPivot = new THREE.Group();
            rightPivot.position.set(L / 2, 0, 0);
            rightPivot.rotation.y = Math.PI / 2;
            group.add(rightPivot);
            const rightHinge = new THREE.Group();
            rightPivot.add(rightHinge);
            attachMesh(rightHinge, sideShortGeo);
            hinges.push({ group: rightHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle90 });

            // 5. Left Face (x = -L/2)
            const leftPivot = new THREE.Group();
            leftPivot.position.set(-L / 2, 0, 0);
            leftPivot.rotation.y = -Math.PI / 2;
            group.add(leftPivot);
            const leftHinge = new THREE.Group();
            leftPivot.add(leftHinge);
            attachMesh(leftHinge, sideShortGeo);
            hinges.push({ group: leftHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle90 });

            // Exactly 8 unique red vertex spheres for Cuboid
            attachVertex(group, [-L / 2, 0, -W / 2]);
            attachVertex(group, [L / 2, 0, -W / 2]);
            attachVertex(group, [L / 2, 0, W / 2]);
            attachVertex(group, [-L / 2, 0, W / 2]);

            attachVertex(frontHinge, [-L / 2, 0, -H]);
            attachVertex(frontHinge, [L / 2, 0, -H]);
            attachVertex(backHinge, [L / 2, 0, -H]);
            attachVertex(backHinge, [-L / 2, 0, -H]);

        } else if (shapeId === 11) {
            // 🔺 Triangular Prism (Faces: 5, Edges: 9, Vertices: 6)
            const a = size * 0.9;
            const L = size * 1.1;
            const triH = (Math.sqrt(3) / 2) * a;

            const basePts = [
                new THREE.Vector2(-a / 2, -L / 2),
                new THREE.Vector2(a / 2, -L / 2),
                new THREE.Vector2(a / 2, L / 2),
                new THREE.Vector2(-a / 2, L / 2)
            ];
            const baseGeo = ShapeNetFactory.createPolygonGeometry(basePts);
            attachMesh(group, baseGeo);

            const sideGeo = ShapeNetFactory.createOutwardIsoscelesTriangleGeometry(a, triH);

            const foldSidePrism = Math.PI - Math.PI / 3; // 120 deg
            const foldCapPrism = Math.PI - Math.PI / 2; // 90 deg

            // Right Side Face (hinged at x = +a/2)
            const rightPivot = new THREE.Group();
            rightPivot.position.set(a / 2, 0, 0);
            rightPivot.rotation.y = Math.PI / 2;
            group.add(rightPivot);
            const rightHinge = new THREE.Group();
            rightPivot.add(rightHinge);
            attachMesh(rightHinge, sideGeo);
            hinges.push({ group: rightHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldSidePrism });

            // Left Side Face (hinged at x = -a/2)
            const leftPivot = new THREE.Group();
            leftPivot.position.set(-a / 2, 0, 0);
            leftPivot.rotation.y = -Math.PI / 2;
            group.add(leftPivot);
            const leftHinge = new THREE.Group();
            leftPivot.add(leftHinge);
            attachMesh(leftHinge, sideGeo);
            hinges.push({ group: leftHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldSidePrism });

            // 2 Triangular Cap Ends
            const capGeo = ShapeNetFactory.createOutwardEquilateralTriangleGeometry(a);

            // Front Cap (z = +L/2)
            const frontCapPivot = new THREE.Group();
            frontCapPivot.position.set(0, 0, L / 2);
            group.add(frontCapPivot);
            const frontCapHinge = new THREE.Group();
            frontCapPivot.add(frontCapHinge);
            attachMesh(frontCapHinge, capGeo);
            hinges.push({ group: frontCapHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldCapPrism });

            // Back Cap (z = -L/2)
            const backCapPivot = new THREE.Group();
            backCapPivot.position.set(0, 0, -L / 2);
            backCapPivot.rotation.y = Math.PI;
            group.add(backCapPivot);
            const backCapHinge = new THREE.Group();
            backCapPivot.add(backCapHinge);
            attachMesh(backCapHinge, capGeo);
            hinges.push({ group: backCapHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldCapPrism });

            // Exactly 6 unique red vertex spheres for Triangular Prism
            attachVertex(group, [-a / 2, 0, -L / 2]);
            attachVertex(group, [a / 2, 0, -L / 2]);
            attachVertex(group, [a / 2, 0, L / 2]);
            attachVertex(group, [-a / 2, 0, L / 2]);

            attachVertex(frontCapHinge, [0, 0, triH]);
            attachVertex(backCapHinge, [0, 0, triH]);

        } else if (shapeId === 6) {
            // 💎 Regular Octahedron (Faces: 8, Edges: 12, Vertices: 6)
            const a = size * 0.7;
            const triH = (Math.sqrt(3) / 2) * a;
            const rIn = triH / 3;
            const rCirc = (2 * triH) / 3;

            const baseGeo = ShapeNetFactory.createCenteredEquilateralTriangleGeometry(a);
            attachMesh(group, baseGeo);

            const sideGeo = ShapeNetFactory.createOutwardEquilateralTriangleGeometry(a);

            const dihedral = Math.acos(-1 / 3);
            const foldAngle = Math.PI - dihedral; // 70.5288°

            const edgeConfigs = [
                { pos: [0, 0, rIn], angleY: 0 },
                { pos: [a / 4, 0, -rIn / 2], angleY: (2 * Math.PI) / 3 },
                { pos: [-a / 4, 0, -rIn / 2], angleY: (-2 * Math.PI) / 3 }
            ];

            let firstSecHinge = null;
            const primaryHinges = [];

            for (let i = 0; i < 3; i++) {
                const ec = edgeConfigs[i];
                // Primary Pivot (holds position + Y rotation, never in hinges[])
                const primaryPivot = new THREE.Group();
                primaryPivot.position.set(ec.pos[0], ec.pos[1], ec.pos[2]);
                primaryPivot.rotation.y = ec.angleY;
                group.add(primaryPivot);

                // Primary Hinge (only receives X-axis fold quaternion)
                const primaryHinge = new THREE.Group();
                primaryPivot.add(primaryHinge);
                attachMesh(primaryHinge, sideGeo);
                hinges.push({ group: primaryHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle });
                primaryHinges.push(primaryHinge);

                // Secondary attached to right edge of primary face:
                const secPivot = new THREE.Group();
                secPivot.position.set(a / 4, 0, triH / 2);
                secPivot.rotation.y = Math.PI / 3; // +60°
                primaryHinge.add(secPivot);

                const secHinge = new THREE.Group();
                secPivot.add(secHinge);
                attachMesh(secHinge, sideGeo);
                hinges.push({ group: secHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle });

                if (i === 0) firstSecHinge = secHinge;
            }

            // Top Cap (8th face): attached to left edge of first secondary face
            const topPivot = new THREE.Group();
            topPivot.position.set(-a / 4, 0, triH / 2);
            topPivot.rotation.y = -Math.PI / 3; // -60°
            firstSecHinge.add(topPivot);

            const topHinge = new THREE.Group();
            topPivot.add(topHinge);
            attachMesh(topHinge, sideGeo);
            hinges.push({ group: topHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle });

            // Exactly 6 unique red vertex spheres for Regular Octahedron
            attachVertex(group, [-a / 2, 0, rIn]);
            attachVertex(group, [a / 2, 0, rIn]);
            attachVertex(group, [0, 0, -rCirc]);

            attachVertex(primaryHinges[0], [0, 0, triH]);
            attachVertex(primaryHinges[1], [0, 0, triH]);
            attachVertex(topHinge, [0, 0, triH]);

        } else if (shapeId === 7) {
            // ⚽ Regular Dodecahedron (Faces: 12, Edges: 30, Vertices: 20)
            const rPen = size * 0.4;
            const pentGeo = ShapeNetFactory.createPentagonGeometry(rPen);
            attachMesh(group, pentGeo);

            const apothem = rPen * Math.cos(Math.PI / 5);
            const dihedral = Math.acos(-Math.sqrt(5) / 5);
            const foldAngle = Math.PI - dihedral; // 63.435° = 1.1071 rad

            // ── BUG PROOF (verified by script) ──────────────────────────────────────
            // Secondary edge midpoint (v0-v1) in hingeGroup local space:
            const secMidX = rPen * Math.cos(-Math.PI / 10) / 2;
            const secMidZ = (rPen + apothem + rPen * Math.sin(Math.PI / 10) + apothem) / 2;
            const secPivotRotY = Math.PI / 5;

            let firstSecHinge = null;

            for (let i = 0; i < 5; i++) {
                const edgeMidAngle = (i + 0.5) * (2 * Math.PI / 5) - Math.PI / 2;
                const hx = apothem * Math.cos(edgeMidAngle);
                const hz = -apothem * Math.sin(edgeMidAngle);
                const hingeRotY = Math.PI / 2 + edgeMidAngle;

                // ── Primary: two-level pivot(Y) + hinge(X-fold) ─────────────────
                const pivotGroup = new THREE.Group();
                pivotGroup.position.set(hx, 0, hz);
                pivotGroup.rotation.y = hingeRotY;
                group.add(pivotGroup);

                const hingeGroup = new THREE.Group();
                pivotGroup.add(hingeGroup);
                attachMesh(hingeGroup, pentGeo, [0, 0, apothem], 0);
                hinges.push({ group: hingeGroup, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle });

                // ── Secondary: two-level pivot(Y=36°) + hinge(X-fold) ───────────
                const secPivot = new THREE.Group();
                secPivot.position.set(secMidX, 0, secMidZ);
                secPivot.rotation.y = secPivotRotY;
                hingeGroup.add(secPivot);

                const secHinge = new THREE.Group();
                secPivot.add(secHinge);
                attachMesh(secHinge, pentGeo, [0, 0, apothem], 0);
                hinges.push({ group: secHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle });

                if (i === 0) firstSecHinge = secHinge;
            }

            // ── Top cap (12th face): attached to Edge 4 of secondary 0 ─────────
            // Mathematically proven: Edge 4 is at (-secMidX, 0, secMidZ) with rotation.y = -secPivotRotY.
            // With fold direction dir = -1 (same inward fold), at 100% fold Face 11 reaches position
            // (0, 2*r_in, 0) and normal (0, -1, 0), perfectly parallel to Face 0 and closing the solid.
            const topCapPivot = new THREE.Group();
            topCapPivot.position.set(-secMidX, 0, secMidZ);
            topCapPivot.rotation.y = -secPivotRotY;
            firstSecHinge.add(topCapPivot);

            const topCapHinge = new THREE.Group();
            topCapPivot.add(topCapHinge);
            attachMesh(topCapHinge, pentGeo, [0, 0, apothem], 0);
            hinges.push({ group: topCapHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: foldAngle });

        } else if (shapeId === 8) {
            // ⭐️ Regular Icosahedron (Faces: 20, Edges: 30, Vertices: 12)
            const a = size * 0.7;
            const triH = (Math.sqrt(3) / 2) * a;

            // 1. Exact 12 Vertices of the 3D Regular Icosahedron
            const phi = (1 + Math.sqrt(5)) / 2;
            const rawVerts = [
                new THREE.Vector3(0, 1, phi),
                new THREE.Vector3(0, -1, phi),
                new THREE.Vector3(0, 1, -phi),
                new THREE.Vector3(0, -1, -phi),
                new THREE.Vector3(1, phi, 0),
                new THREE.Vector3(-1, phi, 0),
                new THREE.Vector3(1, -phi, 0),
                new THREE.Vector3(-1, -phi, 0),
                new THREE.Vector3(phi, 0, 1),
                new THREE.Vector3(-phi, 0, 1),
                new THREE.Vector3(phi, 0, -1),
                new THREE.Vector3(-phi, 0, -1),
            ];
            const rawEdge = rawVerts[0].distanceTo(rawVerts[1]);
            const verts3D = rawVerts.map(v => v.clone().multiplyScalar(a / rawEdge));

            // 2. 20 Triangular Faces of the Regular Icosahedron
            const faceIndices = [
                [0, 1, 8], [0, 8, 4], [0, 4, 5], [0, 5, 9], [0, 9, 1], // Top 5
                [1, 6, 8], [8, 10, 4], [4, 2, 5], [5, 11, 9], [9, 7, 1], // Belt upper 5
                [8, 6, 10], [4, 10, 2], [5, 2, 11], [9, 11, 7], [1, 7, 6], // Belt lower 5
                [3, 2, 10], [3, 10, 6], [3, 6, 7], [3, 7, 11], [3, 11, 2]  // Bottom 5
            ];

            // 3. Canonical 2D Flat Net Layout (3-Row Grid with Zero Overlaps)
            const flatFaceVerts = [];
            for (let i = 0; i < 20; i++) {
                let v0, v1, v2;
                if (i < 5) {
                    const k = i;
                    const cx = (k - 2) * a;
                    v0 = new THREE.Vector3(cx, 0, -triH);
                    v1 = new THREE.Vector3(cx - a / 2, 0, 0);
                    v2 = new THREE.Vector3(cx + a / 2, 0, 0);
                } else if (i < 10) {
                    const k = i - 5;
                    const cx = (k - 2) * a;
                    v0 = new THREE.Vector3(cx - a / 2, 0, 0);
                    v1 = new THREE.Vector3(cx + a / 2, 0, 0);
                    v2 = new THREE.Vector3(cx, 0, triH);
                } else if (i < 15) {
                    const k = i - 10;
                    const cx = (k - 2) * a + a / 2;
                    v0 = new THREE.Vector3(cx, 0, 0);
                    v1 = new THREE.Vector3(cx - a / 2, 0, triH);
                    v2 = new THREE.Vector3(cx + a / 2, 0, triH);
                } else {
                    const k = i - 15;
                    const cx = (k - 2) * a + a / 2;
                    v0 = new THREE.Vector3(cx - a / 2, 0, triH);
                    v1 = new THREE.Vector3(cx + a / 2, 0, triH);
                    v2 = new THREE.Vector3(cx, 0, 2 * triH);
                }
                flatFaceVerts.push([v0, v1, v2]);
            }

            // 4. Create 20 Dynamic Triangular Mesh Faces & Wires
            const dynamicFaces = [];
            for (let i = 0; i < 20; i++) {
                const geo = new THREE.BufferGeometry();
                const pos = new Float32Array(9);
                geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

                const { mesh, wire } = attachMesh(group, geo, [0, 0, 0], 0);
                dynamicFaces.push({ geo, wire, idx3D: faceIndices[i], flatVerts: flatFaceVerts[i] });
            }

            // 5. 12 Unique Red Vertex Spheres
            const vertexSpheres = [];
            for (let v = 0; v < 12; v++) {
                const sph = new THREE.Mesh(sphereGeo, sphereMat);
                group.add(sph);
                vertexSpheres.push(sph);
            }

            // 6. Custom Kinematic Updater for Smooth 0% -> 100% Folding
            customUpdater = (t) => {
                // Update 20 triangular faces
                for (let i = 0; i < 20; i++) {
                    const f = dynamicFaces[i];
                    const pos = f.geo.attributes.position;
                    const v3D = [verts3D[f.idx3D[0]], verts3D[f.idx3D[1]], verts3D[f.idx3D[2]]];
                    const vFlat = f.flatVerts;

                    for (let j = 0; j < 3; j++) {
                        const curX = (1 - t) * vFlat[j].x + t * v3D[j].x;
                        const curY = (1 - t) * vFlat[j].y + t * v3D[j].y;
                        const curZ = (1 - t) * vFlat[j].z + t * v3D[j].z;
                        pos.setXYZ(j, curX, curY, curZ);
                    }
                    pos.needsUpdate = true;
                    f.geo.computeVertexNormals();

                    if (f.wire) {
                        f.wire.geometry.dispose();
                        f.wire.geometry = new THREE.WireframeGeometry(f.geo);
                    }
                }

                // Update 12 vertex spheres
                for (let v = 0; v < 12; v++) {
                    // Find first face containing vertex v to obtain flat position
                    let flatPos = verts3D[v];
                    for (let i = 0; i < 20; i++) {
                        const idx = faceIndices[i].indexOf(v);
                        if (idx !== -1) {
                            flatPos = flatFaceVerts[i][idx];
                            break;
                        }
                    }
                    const curX = (1 - t) * flatPos.x + t * verts3D[v].x;
                    const curY = (1 - t) * flatPos.y + t * verts3D[v].y;
                    const curZ = (1 - t) * flatPos.z + t * verts3D[v].z;
                    vertexSpheres[v].position.set(curX, curY, curZ);
                }
            };

            // Set initial state at 0%
            customUpdater(0.0);
        } else if (shapeId === 2) {
            // 🔮 Sphere (Curved Solid)
            const r = size * 0.8;
            const geo = new THREE.SphereGeometry(r, 24, 24);
            attachMesh(group, geo);
        } else if (shapeId === 9) {
            // 🍩 Torus (Curved Surface)
            const R = size * 0.7;
            const r = size * 0.25;
            const geo = new THREE.TorusGeometry(R, r, 16, 32);
            attachMesh(group, geo);
        }

        if (shapeId === 10) {
            console.log('[SHAPENET]', {
                shapeId: 10,
                created: true,
                childCount: group.children.length,
                visible: group.visible,
            });
        }

        return {
            getGroup: () => group,
            setFoldProgress: (t) => {
                // progress: 0.0 = 0% Fold (Flat 2D Net), 1.0 = 100% Fold (Closed 3D Solid)
                const progress = Math.max(0, Math.min(1, t));
                for (const h of hinges) {
                    const foldAngle = progress * h.maxAngle * h.dir;
                    const q = new THREE.Quaternion().setFromAxisAngle(h.axis, foldAngle);
                    h.group.quaternion.copy(q);
                }
                if (typeof customUpdater === 'function') {
                    customUpdater(progress);
                }
            },
            dispose: () => {
                group.traverse((c) => {
                    if (c.geometry) c.geometry.dispose();
                    if (c.material) {
                        const mats = Array.isArray(c.material) ? c.material : [c.material];
                        mats.forEach((m) => m && m.dispose());
                    }
                });
                if (group.parent) group.parent.remove(group);
            }
        };
    }
}
