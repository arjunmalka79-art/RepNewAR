import * as THREE from 'three';

const defaultLessonConfig = {
    id: "net_folding",
    title: "3D Net Folding & Unfolding (NCERT Activity)",
    category: "3D Geometry",
    description: "Interactive AR visualization demonstrating how 2D flat cardboard nets fold into 3D solids (Cube, Cuboid, Pyramids, Cylinder) with Euler's Formula (F + V - E = 2).",
    supportedMarkerIds: [1, 2, 3, 4, 5, -1],
    defaultDimensions: { size: 0.08 }
};

export class Lesson {
    constructor() {
        this._context = null;
        this._active = false;
        this._config = defaultLessonConfig;

        this._activeAnchors = new Map();
        this._currentShape = 'cube';
        this._foldProgress = 0; // 0 = Flat Net, 1 = Folded 3D Solid
        this._animTime = 0;

        this._listeners = [];
        this._hingeReferences = new Map(); // tagId -> array of hinge groups
    }

    async initialize(context) {
        this._context = context;
        console.log('NetFoldingLesson: Initialized.');
    }

    getMetadata() {
        return this._config;
    }

    async activate() {
        if (this._active) return;
        this._active = true;
        console.log('NetFoldingLesson: Activating...');

        this._subscribeEvents();

        // Attach to existing anchors
        const existingAnchors = this._context?.anchorManager?.getAllAnchors() || [];
        for (const record of existingAnchors) {
            if (this._isSupportedTag(record.tagId)) {
                await this._attachToAnchor(record.tagId, record.anchor);
            }
        }
    }

    async deactivate() {
        if (!this._active) return;
        console.log('NetFoldingLesson: Deactivating...');

        this._unsubscribeEvents();
        this._detachFromAllAnchors();

        this._active = false;
    }

    async dispose() {
        await this.deactivate();
        this._context = null;
        this._config = null;
        console.log('NetFoldingLesson: Disposed.');
    }

    // ------------------------------------------------------------------ //
    //  3D Hinged Net Construction
    // ------------------------------------------------------------------ //

    _buildNetMesh(tagId, shape) {
        const group = new THREE.Group();
        group.name = `net-assembly-${tagId}`;

        const size = 0.08;
        const mat = new THREE.MeshStandardMaterial({
            color: 0x3b82f6,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.85,
            roughness: 0.3,
            metalness: 0.1
        });
        mat.renderOrder = 1;

        const edgeMat = new THREE.LineBasicMaterial({ color: 0x00ffff, linewidth: 2.5 });
        edgeMat.depthWrite = false;
        edgeMat.renderOrder = 2;

        const hinges = [];

        // Build Cube Net (Bottom base + 4 side hinges + 1 top lid hinge)
        const baseGeo = new THREE.PlaneGeometry(size, size);
        const baseMesh = new THREE.Mesh(baseGeo, mat);
        baseMesh.rotation.x = -Math.PI / 2;
        group.add(baseMesh);
        baseMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo), edgeMat));

        // 1. Front Hinge
        const frontHinge = new THREE.Group();
        frontHinge.position.set(0, 0, size / 2);
        const frontMesh = new THREE.Mesh(baseGeo, mat);
        frontMesh.position.set(0, 0, size / 2);
        frontHinge.add(frontMesh);
        frontMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo), edgeMat));
        group.add(frontHinge);
        hinges.push({ group: frontHinge, axis: 'x', dir: 1, maxAngle: Math.PI / 2 });

        // 2. Back Hinge
        const backHinge = new THREE.Group();
        backHinge.position.set(0, 0, -size / 2);
        const backMesh = new THREE.Mesh(baseGeo, mat);
        backMesh.position.set(0, 0, -size / 2);
        backHinge.add(backMesh);
        backMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo), edgeMat));
        group.add(backHinge);
        hinges.push({ group: backHinge, axis: 'x', dir: -1, maxAngle: Math.PI / 2 });

        // 3. Left Hinge
        const leftHinge = new THREE.Group();
        leftHinge.position.set(-size / 2, 0, 0);
        const leftMesh = new THREE.Mesh(baseGeo, mat);
        leftMesh.position.set(-size / 2, 0, 0);
        leftHinge.add(leftMesh);
        leftMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo), edgeMat));
        group.add(leftHinge);
        hinges.push({ group: leftHinge, axis: 'z', dir: 1, maxAngle: Math.PI / 2 });

        // 4. Right Hinge
        const rightHinge = new THREE.Group();
        rightHinge.position.set(size / 2, 0, 0);
        const rightMesh = new THREE.Mesh(baseGeo, mat);
        rightMesh.position.set(size / 2, 0, 0);
        rightHinge.add(rightMesh);
        rightMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo), edgeMat));
        group.add(rightHinge);
        hinges.push({ group: rightHinge, axis: 'z', dir: -1, maxAngle: Math.PI / 2 });

        // 5. Top Lid Hinge (Attached to Right Hinge)
        const topHinge = new THREE.Group();
        topHinge.position.set(size, 0, 0);
        const topMesh = new THREE.Mesh(baseGeo, mat);
        topMesh.position.set(size / 2, 0, 0);
        topHinge.add(topMesh);
        topMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo), edgeMat));
        rightHinge.add(topHinge);
        hinges.push({ group: topHinge, axis: 'z', dir: -1, maxAngle: Math.PI / 2 });

        this._hingeReferences.set(tagId, hinges);

        // Attach 3D floating formula labels directly to the folding net in AR space
        const labels = this._create3DNetLabels();
        group.add(labels);

        return group;
    }

    // ------------------------------------------------------------------ //
    //  3D Floating AR Formula Labels
    // ------------------------------------------------------------------ //

    _create3DNetLabels() {
        const group = new THREE.Group();
        group.name = 'net-3d-formula-labels';

        const labels = [
            { text: '📐 3D Net Folding & Unfolding (NCERT Activity)', position: [0, 0.14, 0], color: '#60a5fa' },
            { text: 'Faces (F): 6  |  Vertices (V): 8  |  Edges (E): 12', position: [0, 0.10, 0], color: '#38bdf8' },
            { text: 'Euler\'s Law: F + V - E = 2  (6 + 8 - 12 = 2)', position: [0, -0.08, 0], color: '#fbbf24' },
            { text: 'Real-Time 3D Folding Net Animation', position: [0, -0.12, 0], color: '#f472b6' }
        ];

        for (const { text, position, color } of labels) {
            const sprite = this._makeLabelSprite(text, color);
            sprite.position.set(position[0], position[1], position[2]);
            group.add(sprite);
        }

        return group;
    }

    _makeLabelSprite(text, color) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const fontSize = 34;
        ctx.font = `bold ${fontSize}px system-ui, -apple-system, sans-serif`;
        const metrics = ctx.measureText(text);
        const textWidth = metrics.width;
        const padX = 16;
        const padY = 8;
        const w = Math.ceil(textWidth + padX * 2);
        const h = Math.ceil(fontSize + padY * 2);

        // 2x Super-sampling for high DPI clarity
        canvas.width = w * 2;
        canvas.height = h * 2;
        ctx.scale(2, 2);

        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(1, 1, w - 2, h - 2, 8);
        ctx.fill();
        ctx.stroke();

        ctx.font = `bold ${fontSize}px system-ui, -apple-system, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = color;
        ctx.fillText(text, w / 2, h / 2);

        const texture = new THREE.CanvasTexture(canvas);
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;

        const material = new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            depthWrite: false,
            depthTest: false,
        });

        const sprite = new THREE.Sprite(material);

        // Preserve aspect ratio to prevent horizontal squishing/stretching
        const aspect = w / h;
        const scaleY = 0.024;
        const scaleX = scaleY * aspect;
        sprite.scale.set(scaleX, scaleY, 1);

        return sprite;
    }

    // ------------------------------------------------------------------ //
    //  AR Anchoring & Render Loop Animation
    // ------------------------------------------------------------------ //

    async _attachToAnchor(tagId, anchor) {
        if (!anchor) return;
        this._detachFromAnchor(tagId);

        const netMesh = this._buildNetMesh(tagId, this._currentShape);
        netMesh.scale.setScalar(1.5);
        anchor.add(netMesh);
        this._activeAnchors.set(tagId, anchor);
    }

    _detachFromAnchor(tagId) {
        const anchor = this._activeAnchors.get(tagId);
        if (anchor) {
            const old = anchor.getObjectByName(`net-assembly-${tagId}`);
            if (old) {
                anchor.remove(old);
                this._disposeObject(old);
            }
            this._activeAnchors.delete(tagId);
            this._hingeReferences.delete(tagId);
        }
    }

    _detachFromAllAnchors() {
        for (const tagId of Array.from(this._activeAnchors.keys())) {
            this._detachFromAnchor(tagId);
        }
    }

    _subscribeEvents() {
        if (!this._context?.eventBus) return;
        const bus = this._context.eventBus;

        const onAnchorCreated = async ({ tagId, anchor }) => {
            if (this._isSupportedTag(tagId)) await this._attachToAnchor(tagId, anchor);
        };
        const onAnchorRemoved = ({ tagId }) => this._detachFromAnchor(tagId);

        const onRenderFrame = (data) => {
            if (!this._active) return;
            const dt = (data?.deltaTime || 16.6) / 1000;

            // Continuous, smooth 60fps fold/unfold oscillation loop (0 -> 1 -> 0)
            this._animTime += dt * 1.2;
            const foldFactor = (Math.sin(this._animTime) + 1) / 2; // Oscillates smoothly between 0 and 1

            // Rotate all hinge groups in real time with ZERO memory overhead
            for (const hinges of this._hingeReferences.values()) {
                if (!hinges) continue;
                for (const item of hinges) {
                    const angle = item.maxAngle * foldFactor * item.dir;
                    if (item.axis === 'x') {
                        item.group.rotation.x = angle;
                    } else if (item.axis === 'z') {
                        item.group.rotation.z = angle;
                    }
                }
            }
        };

        bus.on('ANCHOR_CREATED', onAnchorCreated);
        bus.on('ANCHOR_REMOVED', onAnchorRemoved);
        bus.on('RENDER_FRAME', onRenderFrame);

        this._listeners.push({ evt: 'ANCHOR_CREATED', fn: onAnchorCreated });
        this._listeners.push({ evt: 'ANCHOR_REMOVED', fn: onAnchorRemoved });
        this._listeners.push({ evt: 'RENDER_FRAME', fn: onRenderFrame });
    }

    _unsubscribeEvents() {
        if (!this._context?.eventBus) return;
        const bus = this._context.eventBus;
        for (const { evt, fn } of this._listeners) bus.off(evt, fn);
        this._listeners = [];
    }

    _isSupportedTag(tagId) {
        return [1, 2, 3, 4, 5, 0, 42, -1].includes(Number(tagId));
    }

    _disposeObject(obj) {
        if (!obj) return;
        obj.traverse((child) => {
            if (child.geometry) child.geometry.dispose();
            if (child.material) {
                const mats = Array.isArray(child.material) ? child.material : [child.material];
                mats.forEach((m) => m && m.dispose());
            }
        });
    }
}
