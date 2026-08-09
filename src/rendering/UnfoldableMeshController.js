import * as THREE from 'three';

/**
 * UnfoldableMeshController.js - Kinematic Edge-Face Unfolding Controller
 *
 * Implements an edge-based hierarchical transformation system (Edge-Face Kinematic Tree)
 * where child faces rotate around their shared edge relative to parent faces.
 *
 * Project-wide convention: t in [0, 1]
 * - t = 0.0: Completely Unfolded 2D Flat Net (hinge rotation = 0)
 * - t = 1.0: Completely Folded 3D Solid (hinges rotated to maxAngle)
 *
 * Zero-Regression Layer: Operates as an isolated Three.js Group wrapper.
 */
export class UnfoldableMeshController {
    /**
     * @param {import('./PolyhedronNetData.js').PolyhedronNetData} netData - Topological net configuration
     * @param {Object} [options={}] - Custom materials or dimensions
     */
    constructor(netData, options = {}) {
        if (!netData || !netData.rootFace) {
            throw new Error('UnfoldableMeshController: Valid PolyhedronNetData configuration is required.');
        }

        this._netData = netData;
        this._options = {
            color: 0x00f3ff,
            edgeColor: 0x00ffff,
            vertexColor: 0xff0033,
            opacity: 0.35,
            ...options
        };

        this._rootGroup = new THREE.Group();
        this._rootGroup.name = `unfoldable-net-${netData.name.toLowerCase().replace(/\s+/g, '-')}`;

        /** @type {Map<string, { group: THREE.Group, node: Object }>} */
        this._nodesMap = new Map();

        /** @type {Array<{ group: THREE.Group, axis: THREE.Vector3, maxAngle: number, direction: number }>} */
        this._hingeList = [];

        this._foldProgress = 1.0; // Default: 1.0 = 3D Folded Solid
        this._animationHandle = null;

        this._buildMaterials();
        this._buildKinematicTree(this._netData.rootFace, this._rootGroup);

        // Apply initial fold state (1.0 = 3D Folded Solid)
        this.setFoldProgress(1.0);
    }

    /**
     * Creates reusable physical glass, wireframe edge, and corner sphere materials.
     * @private
     */
    _buildMaterials() {
        this._faceMaterial = new THREE.MeshPhysicalMaterial({
            color: this._options.color,
            transparent: true,
            opacity: this._options.opacity,
            metalness: 0.1,
            roughness: 0.2,
            clearcoat: 0.3,
            side: THREE.DoubleSide,
            depthWrite: false,
        });
        this._faceMaterial.renderOrder = 1;

        this._edgeMaterial = new THREE.LineBasicMaterial({
            color: this._options.edgeColor,
            transparent: true,
            opacity: 0.9,
        });
        this._edgeMaterial.depthWrite = false;
        this._edgeMaterial.renderOrder = 2;

        this._vertexMaterial = new THREE.MeshBasicMaterial({
            color: this._options.vertexColor,
        });
        this._vertexMaterial.depthWrite = false;
        this._vertexMaterial.renderOrder = 3;

        this._sphereGeometry = new THREE.SphereGeometry(0.005, 12, 12);
    }

    /**
     * Recursively builds the Three.js Object3D kinematic tree from FaceNode definitions.
     *
     * @param {Object} node - FaceNode definition
     * @param {THREE.Group} parentGroup - Parent Three.js container
     * @private
     */
    _buildKinematicTree(node, parentGroup) {
        const unitSize = this._netData.unitSize || 0.1;
        const faceGeo = new THREE.PlaneGeometry(unitSize, unitSize);

        const nodeGroup = new THREE.Group();
        nodeGroup.name = `face-node-${node.id}`;

        if (node.hingeEdge) {
            const pivot = node.hingeEdge.pivotPoint;
            nodeGroup.position.set(pivot[0], pivot[1], pivot[2]);

            const axisVec = new THREE.Vector3(...node.hingeEdge.axis).normalize();
            this._hingeList.push({
                group: nodeGroup,
                axis: axisVec,
                maxAngle: node.hingeEdge.maxAngle,
                direction: node.hingeEdge.direction
            });
        }

        // Face mesh offset relative to hinge pivot origin
        const offset = node.faceOffset || [0, 0, 0];
        const faceMesh = new THREE.Mesh(faceGeo, this._faceMaterial);
        faceMesh.rotation.x = -Math.PI / 2;
        faceMesh.position.set(offset[0], offset[1], offset[2]);
        faceMesh.userData = {
            elementType: 'face',
            elementIndex: node.id ? Number(node.id.replace(/\D/g, '')) || 1 : 1,
            originalMaterial: this._faceMaterial
        };
        nodeGroup.add(faceMesh);

        // Edge wireframe
        const wireframe = new THREE.LineSegments(new THREE.EdgesGeometry(faceGeo), this._edgeMaterial);
        wireframe.userData = {
            elementType: 'edge',
            elementIndex: 1,
            originalMaterial: this._edgeMaterial
        };
        faceMesh.add(wireframe);

        // 4 Corner vertex spheres
        const halfS = unitSize / 2;
        const cornerPositions = [
            [-halfS, -halfS, 0], [halfS, -halfS, 0],
            [-halfS, halfS, 0], [halfS, halfS, 0]
        ];
        let vIdx = 0;
        for (const pos of cornerPositions) {
            const sphere = new THREE.Mesh(this._sphereGeometry, this._vertexMaterial);
            sphere.position.set(pos[0], pos[1], pos[2]);
            sphere.userData = {
                elementType: 'vertex',
                elementIndex: ++vIdx,
                originalMaterial: this._vertexMaterial
            };
            faceMesh.add(sphere);
        }

        parentGroup.add(nodeGroup);
        this._nodesMap.set(node.id, { group: nodeGroup, node });

        // Recursively build children
        if (Array.isArray(node.children)) {
            for (const childNode of node.children) {
                this._buildKinematicTree(childNode, nodeGroup);
            }
        }
    }

    /**
     * Sets the unfolding progress t in [0, 1].
     * - t = 0.0: Completely Unfolded 2D Flat Net (hinge rotation = 0)
     * - t = 1.0: Completely Folded 3D Solid (hinges rotated to maxAngle)
     *
     * @param {number} t - Unfolding factor in [0, 1]
     */
    setFoldProgress(t) {
        this._foldProgress = Math.max(0, Math.min(1, t));

        // Evaluate kinematic rotations: theta(t) = t * maxAngle * direction (0 = Flat Net, 1 = Folded Solid)
        for (const hinge of this._hingeList) {
            const foldAngle = this._foldProgress * hinge.maxAngle * hinge.direction;
            const q = new THREE.Quaternion();
            q.setFromAxisAngle(hinge.axis, foldAngle);
            hinge.group.quaternion.copy(q);
        }
    }

    /**
     * Returns the current unfolding factor t in [0, 1].
     * @returns {number}
     */
    getFoldProgress() {
        return this._foldProgress;
    }

    /**
     * Smoothly animates fold progress towards targetT in [0, 1].
     *
     * @param {number} targetT - Target fold factor in [0, 1]
     * @param {number} [duration=1000] - Duration in ms
     * @param {Function} [onComplete=null] - Callback upon completion
     */
    animateTo(targetT, duration = 1000, onComplete = null) {
        const startT = this._foldProgress;
        const endT = Math.max(0, Math.min(1, targetT));
        const startTime = performance.now();

        const updateFrame = () => {
            const elapsed = performance.now() - startTime;
            const progress = Math.min(1, elapsed / duration);
            // Smooth easeInOutCubic curve
            const eased = progress < 0.5
                ? 4 * progress * progress * progress
                : 1 - Math.pow(-2 * progress + 2, 3) / 2;

            const currentT = startT + (endT - startT) * eased;
            this.setFoldProgress(currentT);

            if (progress < 1) {
                this._animationHandle = requestAnimationFrame(updateFrame);
            } else {
                this._animationHandle = null;
                if (typeof onComplete === 'function') onComplete();
            }
        };

        if (this._animationHandle) cancelAnimationFrame(this._animationHandle);
        this._animationHandle = requestAnimationFrame(updateFrame);
    }

    /**
     * Returns the root Three.js Object3D container for adding to scene/anchors.
     * @returns {THREE.Group}
     */
    getGroup() {
        return this._rootGroup;
    }

    /**
     * Cleanly disposes geometries, materials, and child nodes.
     */
    dispose() {
        if (this._animationHandle) {
            cancelAnimationFrame(this._animationHandle);
            this._animationHandle = null;
        }

        if (this._rootGroup) {
            this._rootGroup.traverse((child) => {
                if (child.geometry) child.geometry.dispose();
                if (child.material) {
                    const mats = Array.isArray(child.material) ? child.material : [child.material];
                    mats.forEach((m) => m && m.dispose());
                }
            });

            if (this._rootGroup.parent) {
                this._rootGroup.parent.remove(this._rootGroup);
            }
        }

        this._nodesMap.clear();
        this._hingeList = [];
    }
}
