import * as THREE from 'three';
import { ShapeNetFactory } from '../../../rendering/ShapeNetFactory.js';
import { UnfoldableMeshController } from '../../../rendering/UnfoldableMeshController.js';
import { CubeNetConfig } from '../../../rendering/PolyhedronNetData.js';
import { FixedFormulaHUD } from '../../../ui/FixedFormulaHUD.js';

const defaultLessonConfig = {
    id: "net_folding",
    title: "3D Net Folding & Unfolding (NCERT Activity)",
    category: "3D Geometry",
    description: "Interactive AR visualization demonstrating how 2D flat cardboard nets fold into 3D solids (Tetrahedron, Cube, Cuboid, Pyramids, Prism, Cylinder, Cone) with Euler's Formula (F + V - E = 2).",
    supportedMarkerIds: [0, 1, 3, 4, 5, 6, 7, 8, 10, 11, 42, 99, -1],
    defaultDimensions: { size: 0.08 }
};

export class Lesson {
    constructor() {
        this._context = null;
        this._active = false;
        this._config = defaultLessonConfig;

        this._activeAnchors = new Map();
        this._activeControllers = new Map(); // tagId -> NetController
        this._userSelectedShape = null; // Override shape if user picks from dropdown
        this._foldProgress = 0.0; // 0.0 = Flat Net (0%), 1.0 = Folded 3D Solid (100%)
        this._autoAnimate = false;
        this._animTime = 0;

        this._uiCardEl = null;
        this._formulaHUD = new FixedFormulaHUD();
        this._listeners = [];
    }

    async initialize(context) {
        this._context = context;
        console.log('NetFoldingLesson: Initialized with engine context.');
    }

    getMetadata() {
        return this._config;
    }

    async activate() {
        if (this._active) return;
        this._active = true;
        console.log('NetFoldingLesson: Activating...');

        this._mountUI();
        this._formulaHUD.mount((shapeName, dims) => {
            let scaleVal = 1.5;
            if (dims.a) scaleVal = (dims.a / 10) * 1.5;
            else if (dims.r) scaleVal = (dims.r / 5) * 1.5;
            else if (dims.L) scaleVal = (dims.L / 10) * 1.5;
            
            for (const anchor of this._activeAnchors.values()) {
                const netMesh = anchor.getObjectByName(`net-assembly-${anchor.tagId || ''}`) || anchor.children[0];
                if (netMesh) netMesh.scale.setScalar(Math.max(0.4, Math.min(4.0, scaleVal)));
            }
        });

        this._subscribeEvents();

        // Attach to existing camera anchors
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

        this._formulaHUD.unmount();
        this._unmountUI();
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
    //  3D Net Construction via ShapeNetFactory
    // ------------------------------------------------------------------ //

    _getShapeForTag(tagId) {
        if (this._userSelectedShape) return this._userSelectedShape;
        const id = Number(tagId);
        switch (id) {
            case 0:
            case 42:
            case 99: return 'tetrahedron';
            case 1:
            case -1: return 'cube';
            case 2: return 'sphere';
            case 3: return 'cylinder';
            case 4: return 'cone';
            case 5: return 'pyramid';
            case 6: return 'octahedron';
            case 7: return 'dodecahedron';
            case 8: return 'icosahedron';
            case 10: return 'cuboid';
            case 11: return 'prism';
            default: return 'tetrahedron';
        }
    }

    _mapShapeToId(shapeName) {
        switch (shapeName) {
            case 'tetrahedron': return 0;
            case 'cube': return 1;
            case 'sphere': return 2;
            case 'cylinder': return 3;
            case 'cone': return 4;
            case 'pyramid':
            case 'square-pyramid': return 5;
            case 'octahedron': return 6;
            case 'dodecahedron': return 7;
            case 'icosahedron': return 8;
            case 'cuboid': return 10;
            case 'prism':
            case 'triangular-prism': return 11;
            default: return 0;
        }
    }

    _buildNetMesh(tagId, shapeName) {
        const shapeId = this._mapShapeToId(shapeName);
        let controller = null;
        if (shapeName === 'cube' || shapeId === 1) {
            controller = new UnfoldableMeshController(CubeNetConfig);
        } else {
            controller = ShapeNetFactory.createNetController(shapeId, 0.08);
        }

        // progress = 0.0 -> 0% Fold (Flat Net); progress = 1.0 -> 100% Fold (Closed 3D Solid)
        controller.setFoldProgress(this._foldProgress);
        this._activeControllers.set(tagId, controller);

        const group = controller.getGroup();
        group.name = `net-assembly-${tagId}`;

        return group;
    }

    // ------------------------------------------------------------------ //
    //  Interactive UI Controls & AR Anchoring
    // ------------------------------------------------------------------ //

    _mountUI() {
        if (typeof document === 'undefined' || this._uiCardEl) return;

        if (!document.getElementById('net-folding-control-styles')) {
            const style = document.createElement('style');
            style.id = 'net-folding-control-styles';
            style.textContent = `
                #net-folding-control-bar {
                    position: fixed;
                    bottom: 24px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: rgba(15, 23, 42, 0.92);
                    border: 1px solid rgba(59, 130, 246, 0.6);
                    border-radius: 12px;
                    padding: 10px 18px;
                    display: flex;
                    align-items: center;
                    gap: 16px;
                    color: #f8fafc;
                    font-family: system-ui, -apple-system, sans-serif;
                    z-index: 9999;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.6);
                    backdrop-filter: blur(10px);
                }
                .net-ctrl-btn {
                    background: #2563eb;
                    border: none;
                    border-radius: 6px;
                    color: #fff;
                    font-weight: 700;
                    padding: 8px 14px;
                    cursor: pointer;
                    font-size: 13px;
                }
                .net-ctrl-btn:hover { background: #1d4ed8; }
                .net-ctrl-select {
                    background: #1e293b;
                    border: 1px solid #475569;
                    color: #fff;
                    border-radius: 6px;
                    padding: 6px 10px;
                    font-size: 13px;
                }
            `;
            document.head.appendChild(style);
        }

        this._uiCardEl = document.createElement('div');
        this._uiCardEl.id = 'net-folding-control-bar';
        this._renderUIContent();
        document.body.appendChild(this._uiCardEl);

        this._bindUIEvents();
    }

    _renderUIContent() {
        if (!this._uiCardEl) return;

        const currentShape = this._userSelectedShape || 'auto';

        this._uiCardEl.innerHTML = `
            <select class="net-ctrl-select" id="select-net-shape">
                <option value="auto" ${currentShape === 'auto' ? 'selected' : ''}>⚡ Auto (Match Marker Tag)</option>
                <option value="tetrahedron" ${currentShape === 'tetrahedron' ? 'selected' : ''}>Tetrahedron Net (4 Faces)</option>
                <option value="cube" ${currentShape === 'cube' ? 'selected' : ''}>Cube Net (6 Faces)</option>
                <option value="pyramid" ${currentShape === 'pyramid' ? 'selected' : ''}>Square Pyramid Net (5 Faces)</option>
                <option value="cuboid" ${currentShape === 'cuboid' ? 'selected' : ''}>Cuboid Net (6 Faces)</option>
                <option value="prism" ${currentShape === 'prism' ? 'selected' : ''}>Triangular Prism Net (5 Faces)</option>
                <option value="octahedron" ${currentShape === 'octahedron' ? 'selected' : ''}>Octahedron Net (8 Faces)</option>
                <option value="dodecahedron" ${currentShape === 'dodecahedron' ? 'selected' : ''}>Dodecahedron Net (12 Faces)</option>
                <option value="icosahedron" ${currentShape === 'icosahedron' ? 'selected' : ''}>Icosahedron Net (20 Faces)</option>
                <option value="cylinder" ${currentShape === 'cylinder' ? 'selected' : ''}>Cylinder Net (3 Faces)</option>
                <option value="cone" ${currentShape === 'cone' ? 'selected' : ''}>Cone Net (2 Faces)</option>
            </select>
            <button class="net-ctrl-btn" id="btn-toggle-anim">${this._autoAnimate ? '⏸️ Pause Auto-Fold' : '▶️ Auto-Fold'}</button>
            <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 12px; color: #94a3b8;">Fold:</span>
                <input type="range" id="slider-net-fold" min="0" max="1" step="0.01" value="${this._foldProgress}" style="width: 120px;">
                <span style="font-size: 12px; font-weight: 700; color: #38bdf8;" id="txt-fold-val">${Math.round(this._foldProgress * 100)}%</span>
            </div>
        `;
    }

    _bindUIEvents() {
        if (!this._uiCardEl) return;

        const selShape = this._uiCardEl.querySelector('#select-net-shape');
        const btnAnim = this._uiCardEl.querySelector('#btn-toggle-anim');
        const slFold = this._uiCardEl.querySelector('#slider-net-fold');

        if (selShape) {
            selShape.addEventListener('change', (e) => {
                this._userSelectedShape = e.target.value === 'auto' ? null : e.target.value;
                this._updateAllAnchors();
            });
        }

        if (btnAnim) {
            btnAnim.addEventListener('click', () => {
                this._autoAnimate = !this._autoAnimate;
                this._renderUIContent();
                this._bindUIEvents();
            });
        }

        if (slFold) {
            slFold.addEventListener('input', (e) => {
                this._autoAnimate = false;
                this._foldProgress = parseFloat(e.target.value);
                const txt = this._uiCardEl.querySelector('#txt-fold-val');
                if (txt) txt.textContent = `${Math.round(this._foldProgress * 100)}%`;
                this._updateHingeRotations(this._foldProgress);
                if (this._context?.eventBus) {
                    this._context.eventBus.emit('FOLD_PROGRESS_CHANGED', { progress: this._foldProgress });
                }
            });
        }
    }

    _unmountUI() {
        if (this._uiCardEl) {
            if (this._uiCardEl.parentNode) this._uiCardEl.parentNode.removeChild(this._uiCardEl);
            this._uiCardEl = null;
        }
    }

    async _attachToAnchor(tagId, anchor) {
        if (!anchor) return;
        this._detachFromAnchor(tagId);

        const shapeName = this._getShapeForTag(tagId);
        const netMesh = this._buildNetMesh(tagId, shapeName);
        netMesh.scale.setScalar(0.85);
        anchor.add(netMesh);
        this._activeAnchors.set(tagId, anchor);
        this._formulaHUD.attachToAnchor(anchor, shapeName);
        this._updateHingeRotations(this._foldProgress);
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

            const controller = this._activeControllers.get(tagId);
            if (controller) {
                controller.dispose();
                this._activeControllers.delete(tagId);
            }

            if (this._activeAnchors.size === 0) {
                this._formulaHUD?.detach();
            }
        }
    }

    _detachFromAllAnchors() {
        for (const tagId of Array.from(this._activeAnchors.keys())) {
            this._detachFromAnchor(tagId);
        }
        this._formulaHUD?.detach();
    }

    _updateAllAnchors() {
        for (const [tagId, anchor] of this._activeAnchors) {
            if (anchor) {
                this._attachToAnchor(tagId, anchor);
            }
        }
    }

    _updateHingeRotations(progress) {
        // progress: 0 = Flat Net (0%), 1 = Closed Solid (100%)
        const p = Math.max(0, Math.min(1, progress));
        for (const controller of this._activeControllers.values()) {
            if (controller && typeof controller.setFoldProgress === 'function') {
                controller.setFoldProgress(p);
            }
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
            if (this._formulaHUD && typeof this._formulaHUD.updateFrame === 'function') {
                this._formulaHUD.updateFrame(this._context?.camera);
            }

            if (this._autoAnimate) {
                const dt = (data?.deltaTime || 16.6) / 1000;
                this._animTime += dt * 1.2;
                this._foldProgress = (Math.sin(this._animTime) + 1) / 2;

                const slider = this._uiCardEl?.querySelector('#slider-net-fold');
                if (slider) slider.value = this._foldProgress;
                const txt = this._uiCardEl?.querySelector('#txt-fold-val');
                if (txt) txt.textContent = `${Math.round(this._foldProgress * 100)}%`;

                this._updateHingeRotations(this._foldProgress);
            }
        };

        const onGeometrySelected = ({ type, index, total }) => {
            if (this._formulaHUD) {
                this._formulaHUD.setSelectedElement(type, index, total);
            }
        };
        const onGeometryDeselected = () => {
            if (this._formulaHUD) {
                this._formulaHUD.clearSelectedElement();
            }
        };

        bus.on('ANCHOR_CREATED', onAnchorCreated);
        bus.on('ANCHOR_REMOVED', onAnchorRemoved);
        bus.on('RENDER_FRAME', onRenderFrame);
        bus.on('GEOMETRY_ELEMENT_SELECTED', onGeometrySelected);
        bus.on('GEOMETRY_ELEMENT_DESELECTED', onGeometryDeselected);

        this._listeners.push({ evt: 'ANCHOR_CREATED', fn: onAnchorCreated });
        this._listeners.push({ evt: 'ANCHOR_REMOVED', fn: onAnchorRemoved });
        this._listeners.push({ evt: 'RENDER_FRAME', fn: onRenderFrame });
        this._listeners.push({ evt: 'GEOMETRY_ELEMENT_SELECTED', fn: onGeometrySelected });
        this._listeners.push({ evt: 'GEOMETRY_ELEMENT_DESELECTED', fn: onGeometryDeselected });
    }

    _unsubscribeEvents() {
        if (!this._context?.eventBus) return;
        const bus = this._context.eventBus;
        for (const { evt, fn } of this._listeners) bus.off(evt, fn);
        this._listeners = [];
    }

    _isSupportedTag(tagId) {
        return [0, 1, 3, 4, 5, 6, 7, 8, 10, 11, 42, 99, -1].includes(Number(tagId));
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
