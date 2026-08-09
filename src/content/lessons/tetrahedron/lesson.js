import * as THREE from 'three';
import { ShapeNetFactory } from '../../../rendering/ShapeNetFactory.js';

const defaultLessonConfig = {
    id: "tetrahedron",
    title: "3D Regular Tetrahedron Geometry, Volume & Surface Area",
    description: "Interactive AR lesson demonstrating regular 3D tetrahedron properties, 4 equilateral triangular faces, volume (V = a³ / (6√2)), and surface area (SA = √3 a²).",
    supportedMarkerIds: [0, 42, 99],
    defaultDimensions: {
        length: 0.1,
        unit: "cm",
        scaleFactor: 100
    }
};

/**
 * lesson.js - Tetrahedron Educational Lesson Plugin
 *
 * Responsibilities:
 * - Implements the ILesson plugin lifecycle interface:
 *     initialize(context), activate(), deactivate(), dispose(), getMetadata(), isSupportedTag(tagId)
 * - Renders a mathematically exact regular 4-sided tetrahedron AR object.
 * - Supports 3D triangular net folding (0% flat net -> 100% closed tetrahedron).
 * - Displays a responsive floating HTML formula card with live Volume & Surface Area calculations.
 */
export class Lesson {
    constructor() {
        this._context = null;
        this._active = false;
        this._config = defaultLessonConfig;

        // 3D Overlays & Net Controllers
        this._activeAnchors = new Map(); // tagId -> anchor
        this._netControllers = new Map(); // tagId -> net controller

        // DOM Overlay Elements
        this._formulaCardEl = null;

        // Animation State
        this._animAlpha = 0;
        this._animTarget = 0;
        this._animTime = 0;
        this._foldProgress = 1.0; // 1.0 = Closed Tetrahedron (100%), 0.0 = Flat Net (0%)
        this._autoAnimate = false;

        this._listeners = [];
    }

    initialize(context) {
        this._context = context;
        console.log('TetrahedronLesson: Initialized with context.');
    }

    getMetadata() {
        return this._config;
    }

    isSupportedTag(tagId) {
        return this._isSupportedTag(tagId);
    }

    _isSupportedTag(tagId) {
        const supported = this._config?.supportedMarkerIds || [0, 42, 99];
        return supported.includes(Number(tagId));
    }

    async activate() {
        if (this._active) return;
        this._active = true;
        console.log('TetrahedronLesson: Activating...');

        if (typeof document !== 'undefined') {
            const card = document.getElementById('tetrahedron-formula-card');
            if (card && card.parentNode) card.parentNode.removeChild(card);
        }

        this._subscribeEvents();
        // this._mountFormulaCard(); // Disabled old duplicate 2D fixed HUD; 3D AR Floating Info Panel (FixedFormulaHUD) is active.

        // Attach to existing active anchors in the scene
        const existingAnchors = this._context?.anchorManager?.getAllAnchors() || [];
        for (const record of existingAnchors) {
            if (this._isSupportedTag(record.tagId)) {
                await this._attachToAnchor(record.tagId, record.anchor);
            }
        }

        this._animAlpha = 1;
        this._animTarget = 1;
    }

    async deactivate() {
        if (!this._active) return;
        console.log('TetrahedronLesson: Deactivating...');

        this._animTarget = 0;
        this._unmountFormulaCard();
        this._unsubscribeEvents();
        this._detachFromAllAnchors();

        this._active = false;
    }

    async dispose() {
        await this.deactivate();
        this._context = null;
        this._config = null;
        console.log('TetrahedronLesson: Disposed.');
    }

    // ------------------------------------------------------------------ //
    //  Anchor Attachment & Detachment
    // ------------------------------------------------------------------ //

    async _attachToAnchor(tagId, anchor) {
        if (!anchor) return;

        try {
            // Remove previous models if present
            const old = anchor.getObjectByName(`tetrahedron-model-${tagId}`);
            if (old) anchor.remove(old);

            // Create single authoritative 3D Tetrahedron net controller via ShapeNetFactory
            const netController = ShapeNetFactory.createNetController(0, 0.1);
            const tetrahedron = netController.getGroup();
            tetrahedron.name = `tetrahedron-model-${tagId}`;
            tetrahedron.scale.setScalar(1.6);

            console.log(`[STAGE: scene.add()] Attaching 3D Tetrahedron "${tetrahedron.name}" to Anchor ID ${tagId}`);
            anchor.add(tetrahedron);

            this._netControllers.set(tagId, netController);

            // Attach 3D anchored formula text labels
            const labels = this._create3DLabels();
            labels.name = `tetrahedron-labels-${tagId}`;
            anchor.add(labels);

            const hud = this._context?.formulaHUD || this._context?.app?.formulaHUD;
            if (hud && typeof hud.attachToAnchor === 'function') {
                hud.attachToAnchor(anchor, 'tetrahedron');
            }

            this._activeAnchors.set(tagId, anchor);
            this._updateHingeRotations(this._foldProgress);

            console.log(`[DIAG] Tetrahedron anchor children for Tag #${tagId}:`, anchor.children.map(c => c.name));
            console.log(`[DIAG] Procedural tetrahedron attached:`, !!anchor.getObjectByName(`tetrahedron-model-${tagId}`));

        } catch (err) {
            console.warn(`TetrahedronLesson: Failed to attach model to tag ${tagId}:`, err.message);
        }
    }

    _detachFromAllAnchors() {
        for (const [tagId, anchor] of this._activeAnchors) {
            if (anchor) {
                const toRemove = [];
                anchor.children.forEach((child) => {
                    if (child.name.startsWith('tetrahedron-model-') || child.name.startsWith('tetrahedron-labels-')) {
                        toRemove.push(child);
                    }
                });
                toRemove.forEach((child) => {
                    anchor.remove(child);
                    this._disposeObject(child);
                });
            }
        }
        this._activeAnchors.clear();
        this._netControllers.clear();
    }

    // ------------------------------------------------------------------ //
    //  Floating HTML Formula Overlay Card
    // ------------------------------------------------------------------ //

    _mountFormulaCard() {
        if (typeof document === 'undefined') return;
        if (this._formulaCardEl) return;

        if (!document.getElementById('tetrahedron-lesson-styles')) {
            const style = document.createElement('style');
            style.id = 'tetrahedron-lesson-styles';
            style.textContent = `
                #tetrahedron-formula-card {
                    position: fixed;
                    bottom: 20px;
                    left: 20px;
                    width: 320px;
                    background: rgba(15, 23, 42, 0.90);
                    border: 1px solid rgba(59, 130, 246, 0.5);
                    border-radius: 10px;
                    color: #f8fafc;
                    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                    padding: 14px 16px;
                    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(59, 130, 246, 0.2);
                    z-index: 9999;
                    backdrop-filter: blur(8px);
                    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
                    transform: translateY(0);
                    opacity: 1;
                }
                #tetrahedron-formula-card.hidden {
                    transform: translateY(30px);
                    opacity: 0;
                    pointer-events: none;
                }
                #tetrahedron-formula-card h3 {
                    margin: 0 0 10px 0;
                    font-size: 15px;
                    font-weight: 700;
                    color: #60a5fa;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                .dim-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 8px;
                    margin-bottom: 10px;
                }
                .dim-item {
                    background: rgba(30, 41, 59, 0.8);
                    border: 1px solid rgba(59, 130, 246, 0.2);
                    border-radius: 6px;
                    padding: 6px 8px;
                    text-align: center;
                }
                .dim-label {
                    font-size: 10px;
                    color: #94a3b8;
                    text-transform: uppercase;
                }
                .dim-val {
                    font-size: 13px;
                    font-weight: 700;
                    color: #38bdf8;
                }
                .formula-box {
                    background: rgba(30, 41, 59, 0.6);
                    border-left: 3px solid #3b82f6;
                    border-radius: 4px;
                    padding: 6px 10px;
                    margin-bottom: 6px;
                }
                .formula-title {
                    font-size: 11px;
                    font-weight: 700;
                    color: #cbd5e1;
                }
                .formula-eq {
                    font-size: 12px;
                    font-family: monospace;
                    color: #60a5fa;
                }
                .formula-calc {
                    font-size: 11px;
                    color: #94a3b8;
                }
            `;
            document.head.appendChild(style);
        }

        const a = (this._config.defaultDimensions.length * this._config.defaultDimensions.scaleFactor); // 10 cm
        const saCm = (Math.sqrt(3) * Math.pow(a, 2)).toFixed(1); // ~173.2 cm²
        const saM = (Math.sqrt(3) * Math.pow(a / 100, 2)).toFixed(4); // ~0.0173 m²
        const volCm = (Math.pow(a, 3) / (6 * Math.SQRT2)).toFixed(1); // ~117.9 cm³
        const volM = (Math.pow(a / 100, 3) / (6 * Math.SQRT2)).toFixed(6); // ~0.000118 m³

        this._formulaCardEl = document.createElement('div');
        this._formulaCardEl.id = 'tetrahedron-formula-card';
        this._formulaCardEl.innerHTML = `
            <h3>🔺 3D Tetrahedron Geometry & Formulas</h3>
            <div class="dim-grid">
                <div class="dim-item">
                    <div class="dim-label">Faces (F)</div>
                    <div class="dim-val">4</div>
                </div>
                <div class="dim-item">
                    <div class="dim-label">Edges (E)</div>
                    <div class="dim-val">6</div>
                </div>
                <div class="dim-item">
                    <div class="dim-label">Vertices (V)</div>
                    <div class="dim-val">4</div>
                </div>
            </div>
            <div class="formula-box">
                <div class="formula-title">Volume (V)</div>
                <div class="formula-eq">V = a³ / (6√2)</div>
                <div class="formula-calc">V = 10³ / (6√2) = <strong>${volCm} cm³</strong> (${volM} m³)</div>
            </div>
            <div class="formula-box" style="border-left-color: #10b981;">
                <div class="formula-title">Surface Area (SA)</div>
                <div class="formula-eq">SA = √3 × a²</div>
                <div class="formula-calc">SA = √3 × 10² = <strong>${saCm} cm²</strong> (${saM} m²)</div>
            </div>
            <div style="background: rgba(30, 41, 59, 0.9); border: 1px solid #3b82f6; border-radius: 6px; padding: 8px 10px; margin-top: 6px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                    <span style="font-size: 11px; font-weight: 700; color: #38bdf8;">📐 3D Triangular Net Fold</span>
                    <button id="tetrahedron-btn-autofold" style="background: #2563eb; border: none; color: #fff; font-size: 11px; font-weight: 700; border-radius: 4px; padding: 3px 8px; cursor: pointer;">${this._autoAnimate ? '⏸️ Pause' : '▶️ Auto-Fold'}</button>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <input type="range" id="tetrahedron-slider-fold" min="0" max="1" step="0.01" value="${this._foldProgress}" style="flex: 1;">
                    <span id="tetrahedron-txt-fold-val" style="font-size: 11px; font-weight: 700; color: #10b981; width: 36px; text-align: right;">${Math.round(this._foldProgress * 100)}%</span>
                </div>
                <div style="font-size: 10px; color: #94a3b8; margin-top: 4px; text-align: center;">Euler's Law: 4 Faces + 4 Vertices - 6 Edges = 2</div>
            </div>
        `;

        document.body.appendChild(this._formulaCardEl);

        const btnAuto = this._formulaCardEl.querySelector('#tetrahedron-btn-autofold');
        const slFold = this._formulaCardEl.querySelector('#tetrahedron-slider-fold');

        if (btnAuto) {
            btnAuto.addEventListener('click', () => {
                this._autoAnimate = !this._autoAnimate;
                btnAuto.textContent = this._autoAnimate ? '⏸️ Pause' : '▶️ Auto-Fold';
            });
        }
        if (slFold) {
            slFold.addEventListener('input', (e) => {
                this._autoAnimate = false;
                if (btnAuto) btnAuto.textContent = '▶️ Auto-Fold';
                this._foldProgress = parseFloat(e.target.value);
                const txt = this._formulaCardEl.querySelector('#tetrahedron-txt-fold-val');
                if (txt) txt.textContent = `${Math.round(this._foldProgress * 100)}%`;
                this._updateHingeRotations(this._foldProgress);
                if (this._context?.eventBus) {
                    this._context.eventBus.emit('FOLD_PROGRESS_CHANGED', { progress: this._foldProgress });
                }
            });
        }
    }

    _unmountFormulaCard() {
        if (this._formulaCardEl) {
            this._formulaCardEl.classList.add('hidden');
            setTimeout(() => {
                if (this._formulaCardEl && this._formulaCardEl.parentNode) {
                    this._formulaCardEl.parentNode.removeChild(this._formulaCardEl);
                }
                this._formulaCardEl = null;
            }, 400);
        }
    }

    // ------------------------------------------------------------------ //
    //  Event Listeners & Animation
    // ------------------------------------------------------------------ //

    _subscribeEvents() {
        if (!this._context?.eventBus) return;
        const bus = this._context.eventBus;

        const onAnchorCreated = async ({ tagId, anchor }) => {
            if (this._isSupportedTag(tagId)) {
                await this._attachToAnchor(tagId, anchor);
            }
        };

        const onAnchorRemoved = ({ tagId }) => {
            this._activeAnchors.delete(tagId);
            this._netControllers.delete(tagId);
        };

        const onRenderFrame = (data) => {
            this._onRenderFrame(data);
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
        for (const { evt, fn } of this._listeners) {
            bus.off(evt, fn);
        }
        this._listeners = [];
    }

    _updateHingeRotations(progress) {
        // UI progress: 1.0 = Closed Tetrahedron (100%), 0.0 = Flat Net (0%)
        // ShapeNetFactory netController mapping: 1.0 = Closed Tetrahedron, 0.0 = Flat Net
        for (const controller of this._netControllers.values()) {
            if (controller) {
                controller.setFoldProgress(progress);
            }
        }
    }

    _onRenderFrame(data) {
        if (!this._active || this._activeAnchors.size === 0) return;

        const dt = (data.deltaTime || 16.6) / 1000;
        this._animAlpha += (this._animTarget - this._animAlpha) * Math.min(1, dt * 6.0);

        if (this._autoAnimate) {
            this._animTime += dt * 1.2;
            this._foldProgress = (Math.sin(this._animTime) + 1) / 2;

            const slider = this._formulaCardEl?.querySelector('#tetrahedron-slider-fold');
            if (slider) slider.value = this._foldProgress;
            const txt = this._formulaCardEl?.querySelector('#tetrahedron-txt-fold-val');
            if (txt) txt.textContent = `${Math.round(this._foldProgress * 100)}%`;

            this._updateHingeRotations(this._foldProgress);
        }
    }

    _create3DLabels() {
        const group = new THREE.Group();
        group.name = 'tetrahedron-labels';

        const a = (this._config.defaultDimensions.length * this._config.defaultDimensions.scaleFactor).toFixed(0);

        const labels = [
            { text: `a=${a}cm`, position: [0.06, 0.06, 0], color: '#00f3ff' },
            { text: `V = a³/(6√2)`, position: [0, 0.09, 0], color: '#fbbf24', scale: 0.025 },
            { text: `SA = √3 a²`, position: [0, -0.09, 0], color: '#f472b6', scale: 0.025 },
        ];

        for (const { text, position, color, scale: customScale } of labels) {
            const sprite = this._makeLabelSprite(text, color || '#ffffff');
            sprite.position.set(position[0], position[1], position[2]);
            const s = customScale ? customScale * 0.25 : 0.007;
            sprite.scale.set(s, s * 0.4, 1);
            group.add(sprite);
        }

        return group;
    }

    _makeLabelSprite(text, color) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        const fontSize = 32;
        ctx.font = `bold ${fontSize}px system-ui, sans-serif`;
        const metrics = ctx.measureText(text);
        const textWidth = metrics.width;
        const pad = 12;
        const w = Math.ceil(textWidth + pad * 2);
        const h = Math.ceil(fontSize * 1.6);
        canvas.width = w;
        canvas.height = h;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.beginPath();
        ctx.roundRect(0, 0, w, h, h / 2);
        ctx.fill();

        ctx.font = `bold ${fontSize}px system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = color;
        ctx.fillText(text, w / 2, h / 2);

        const texture = new THREE.CanvasTexture(canvas);
        texture.minFilter = THREE.LinearFilter;
        const material = new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            depthWrite: false,
            depthTest: true,
        });
        const sprite = new THREE.Sprite(material);
        sprite.name = `label-${text.replace(/[^a-zA-Z0-9]/g, '_')}`;
        return sprite;
    }

    _disposeObject(obj) {
        if (!obj) return;
        obj.traverse((child) => {
            if (child.geometry) child.geometry.dispose();
            if (child.material) {
                const mats = Array.isArray(child.material) ? child.material : [child.material];
                for (const m of mats) {
                    if (m) m.dispose();
                }
            }
        });
    }
}
