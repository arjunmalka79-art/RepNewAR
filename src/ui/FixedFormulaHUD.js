/**
 * FixedFormulaHUD.js - Stable Screen-Space HTML/CSS Educational Formula Box
 *
 * Renders a clean, compact, responsive glassmorphic HTML card at top-center screen space.
 * 1. 100% stationary fixed screen positioning (top: 16px, left: 50%, translateX(-50%)).
 * 2. Zero dependence on Three.js 3D objects, bounding boxes, or world-space transforms.
 * 3. Driven strictly by actual detected shapes (Tags 0-11). Hidden or neutral when no shape is detected.
 * 4. Displays exact geometric properties (Faces F, Edges E, Vertices V) & Euler's Polyhedron Law (F + V - E = 2).
 * 5. Interactive dimension inputs (Side a, Height h, Radius r, Length L, Width W, Height H).
 * 6. Real-time Volume (V) and Surface Area (SA) formula & calculation updates.
 * 7. Displays sub-element selection details when vertices, edges, or faces are clicked.
 */

export class FixedFormulaHUD {
    constructor() {
        this._el = null;
        this._currentShape = null; // No default shape fallback (e.g. no default Cube)
        this._visible = false;      // Hidden until a shape is actually detected
        this._dimensions = {
            a: 10,   // Base side or edge length (cm)
            h: 12,   // Height (cm)
            r: 5,    // Radius (cm)
            L: 12,   // Length (cm)
            W: 6.4,  // Width (cm)
            H: 4.0,  // Height for cuboid (cm)
            R: 6,    // Major Radius for torus (cm)
            F: 6,    // Faces count
            E: 12,   // Edges count
            V: 8     // Vertices count
        };
        this._selectedElement = null; // { type, index, total }
        this._onDimensionChange = null;
        this._activeAnchor = null;

        this.mount();
        this.hide(); // Ensure initial state is hidden on fresh page load
    }

    mount(onDimensionChange) {
        if (onDimensionChange) {
            this._onDimensionChange = onDimensionChange;
        }
        if (typeof document === 'undefined') return;

        // Inject CSS Styles if not already present
        if (!document.getElementById('fixed-formula-hud-styles')) {
            const style = document.createElement('style');
            style.id = 'fixed-formula-hud-styles';
            style.textContent = `
                #fixed-formula-hud-card {
                    position: fixed;
                    top: 16px;
                    left: 50%;
                    transform: translateX(-50%);
                    z-index: 9999;
                    width: 420px;
                    max-width: calc(100vw - 32px);
                    background: rgba(15, 23, 42, 0.92);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    border: 1px solid rgba(56, 189, 248, 0.4);
                    border-radius: 14px;
                    padding: 12px 16px;
                    color: #f8fafc;
                    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                    pointer-events: auto;
                    transition: opacity 0.2s ease-in-out;
                }
                #fixed-formula-hud-card.hud-hidden {
                    display: none !important;
                }
                .hud-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 8px;
                    padding-bottom: 6px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
                }
                .hud-title-text {
                    font-size: 15px;
                    font-weight: 800;
                    color: #f8fafc;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                .hud-badge {
                    font-size: 11px;
                    font-weight: 700;
                    padding: 2px 8px;
                    border-radius: 10px;
                    background: rgba(56, 189, 248, 0.15);
                    color: #38bdf8;
                    border: 1px solid rgba(56, 189, 248, 0.3);
                }
                .hud-badge.curved {
                    background: rgba(251, 191, 36, 0.15);
                    color: #fbbf24;
                    border-color: rgba(251, 191, 36, 0.3);
                }
                .hud-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
                    gap: 6px 12px;
                    margin-bottom: 8px;
                }
                .hud-param-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    font-size: 12px;
                    background: rgba(30, 41, 59, 0.6);
                    border: 1px solid rgba(71, 85, 105, 0.5);
                    border-radius: 6px;
                    padding: 3px 8px;
                }
                .hud-param-label {
                    color: #94a3b8;
                    font-weight: 600;
                }
                .hud-param-input {
                    width: 48px;
                    background: transparent;
                    border: none;
                    color: #38bdf8;
                    font-weight: 700;
                    font-size: 12px;
                    text-align: right;
                    outline: none;
                }
                .hud-param-unit {
                    font-size: 10px;
                    color: #64748b;
                    font-weight: 600;
                    margin-left: 2px;
                }
                .hud-section {
                    margin-top: 6px;
                    font-size: 12px;
                    line-height: 1.4;
                }
                .hud-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 3px;
                }
                .hud-label { color: #94a3b8; font-weight: 600; }
                .hud-val-cyan { color: #38bdf8; font-weight: 700; }
                .hud-val-green { color: #34d399; font-weight: 700; }
                .hud-val-gold { color: #fbbf24; font-weight: 700; }
                .hud-val-pink { color: #f472b6; font-weight: 700; }
                .hud-val-white { color: #f8fafc; font-weight: 700; }
                .hud-selection-box {
                    background: rgba(245, 158, 11, 0.15);
                    border: 1px solid rgba(245, 158, 11, 0.5);
                    border-radius: 8px;
                    padding: 6px 10px;
                    margin-top: 6px;
                    font-size: 11px;
                }
                .hud-selection-title {
                    color: #fbbf24;
                    font-weight: 800;
                    margin-bottom: 2px;
                    text-transform: uppercase;
                }
                .hud-selection-desc {
                    color: #cbd5e1;
                }
            `;
            document.head.appendChild(style);
        }

        if (!this._el) {
            this._el = document.createElement('div');
            this._el.id = 'fixed-formula-hud-card';
            document.body.appendChild(this._el);
        }

        this.render();
    }

    unmount() {
        if (this._el && this._el.parentNode) {
            this._el.parentNode.removeChild(this._el);
            this._el = null;
        }
        this._activeAnchor = null;
    }

    attachToAnchor(anchor, shapeName) {
        this._activeAnchor = anchor;
        if (shapeName) {
            this.updateShape(shapeName);
        } else {
            this.hide();
        }
    }

    detach() {
        this._activeAnchor = null;
        this._currentShape = null;
        this.hide();
    }

    show() {
        if (this._currentShape) {
            this._visible = true;
            if (this._el) this._el.classList.remove('hud-hidden');
        }
    }

    hide() {
        this._visible = false;
        if (this._el) this._el.classList.add('hud-hidden');
    }

    setVisible(visible) {
        if (visible && this._currentShape) this.show();
        else this.hide();
    }

    setSelectedElement(type, index, total) {
        this._selectedElement = { type, index, total };
        this.render();
    }

    clearSelectedElement() {
        this._selectedElement = null;
        this.render();
    }

    updateShape(shapeName) {
        if (!shapeName) {
            this._currentShape = null;
            this.hide();
            return;
        }
        this._currentShape = String(shapeName).toLowerCase();
        this._resetDefaultDimensionsForShape(this._currentShape);
        this.show();
        this.render();
    }

    /**
     * Safe no-op function called per-frame by app loop.
     * Intentionally avoids per-frame 3D world calculations to maintain 100% screen stability.
     */
    updateFrame() {
        // No 3D frame calculations required — fixed HTML screen space
    }

    _resetDefaultDimensionsForShape(shape) {
        switch (shape) {
            case 'pyramid':
            case 'square-pyramid':
            case '5':
                this._dimensions = { a: 10, h: 12, F: 5, E: 8, V: 5 };
                break;
            case 'cube':
            case '1':
            case '-1':
                this._dimensions = { a: 10, F: 6, E: 12, V: 8 };
                break;
            case 'cuboid':
            case '10':
                this._dimensions = { L: 12.0, W: 6.4, H: 4.0, F: 6, E: 12, V: 8 };
                break;
            case 'prism':
            case 'triangular-prism':
            case '11':
                this._dimensions = { a: 10, L: 12, F: 5, E: 9, V: 6 };
                break;
            case 'tetrahedron':
            case '0':
            case '42':
            case '99':
                this._dimensions = { a: 10, F: 4, E: 6, V: 4 };
                break;
            case 'cylinder':
            case '3':
                this._dimensions = { r: 5, h: 12 };
                break;
            case 'cone':
            case '4':
                this._dimensions = { r: 5, h: 12 };
                break;
            case 'sphere':
            case '2':
                this._dimensions = { r: 6 };
                break;
            case 'torus':
            case '9':
                this._dimensions = { R: 6, r: 2.2 };
                break;
            case 'octahedron':
            case '6':
                this._dimensions = { a: 10, F: 8, E: 12, V: 6 };
                break;
            case 'dodecahedron':
            case '7':
                this._dimensions = { a: 6, F: 12, E: 30, V: 20 };
                break;
            case 'icosahedron':
            case '8':
                this._dimensions = { a: 8, F: 20, E: 30, V: 12 };
                break;
            default:
                break;
        }
    }

    render() {
        if (!this._el) return;

        if (!this._currentShape || !this._visible) {
            this._el.classList.add('hud-hidden');
            this._el.innerHTML = `
                <div class="hud-header">
                    <div class="hud-title-text">🔍 No Shape Detected</div>
                    <div class="hud-badge">Scan AprilTag</div>
                </div>
                <div class="hud-section" style="color: #94a3b8; font-size: 12px; text-align: center; padding: 6px 0;">
                    Point camera at an AprilTag marker (Tags 0-11) to view 3D geometric net models, dimensions, and formulas.
                </div>
            `;
            return;
        }

        const s = this._currentShape;
        const d = this._dimensions;
        let title = '';
        let isPolyhedron = true;
        let paramsHtml = '';
        let calcHtml = '';

        if (s === 'cuboid' || s === '10') {
            title = '📦 CUBOID';
            const L = d.L || 12;
            const W = d.W || 6.4;
            const H = d.H || 4;
            const vol = L * W * H;
            const sa = 2 * (L * W + W * H + H * L);

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Length (L):</span>
                    <div><input type="number" class="hud-param-input" data-param="L" value="${L}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Width (W):</span>
                    <div><input type="number" class="hud-param-input" data-param="W" value="${W}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Height (H):</span>
                    <div><input type="number" class="hud-param-input" data-param="H" value="${H}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 6 + 8 - 12 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume (L × W × H):</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (2(LW+WH+HL)):</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else if (s === 'cube' || s === '1' || s === '-1') {
            title = '🧊 CUBE';
            const a = d.a || 10;
            const vol = Math.pow(a, 3);
            const sa = 6 * a * a;

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Edge Length (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${a}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 6 + 8 - 12 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume (a³):</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (6a²):</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else if (s === 'tetrahedron' || s === '0' || s === '42' || s === '99') {
            title = '🔺 TETRAHEDRON';
            const a = d.a || 10;
            const vol = Math.pow(a, 3) / (6 * Math.sqrt(2));
            const sa = Math.sqrt(3) * a * a;

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Edge Length (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${a}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 4 + 4 - 6 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume (a³ / 6√2):</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (√3a²):</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else if (s === 'pyramid' || s === 'square-pyramid' || s === '5') {
            title = '⛺ SQUARE PYRAMID';
            const a = d.a || 10;
            const h = d.h || 12;
            const slantH = Math.sqrt(h * h + (a / 2) * (a / 2));
            const vol = (1 / 3) * a * a * h;
            const sa = a * a + 2 * a * slantH;

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Base Edge (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${a}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Height (h):</span>
                    <div><input type="number" class="hud-param-input" data-param="h" value="${h}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 5 + 5 - 8 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume ((1/3)a²h):</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (a² + 2as):</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else if (s === 'prism' || s === 'triangular-prism' || s === '11') {
            title = '🔺 TRIANGULAR PRISM';
            const a = d.a || 10;
            const L = d.L || 12;
            const triH = (Math.sqrt(3) / 2) * a;
            const vol = 0.5 * a * triH * L;
            const sa = a * triH + 3 * a * L;

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Base Edge (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${a}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Length (L):</span>
                    <div><input type="number" class="hud-param-input" data-param="L" value="${L}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 5 + 6 - 9 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume ((√3/4)a²L):</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area:</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else if (s === 'cylinder' || s === '3') {
            title = '🛢️ CYLINDER';
            isPolyhedron = false;
            const r = d.r || 5;
            const h = d.h || 12;
            const vol = Math.PI * r * r * h;
            const sa = 2 * Math.PI * r * (r + h);

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Radius (r):</span>
                    <div><input type="number" class="hud-param-input" data-param="r" value="${r}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Height (h):</span>
                    <div><input type="number" class="hud-param-input" data-param="h" value="${h}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Faces / Edges:</span><span class="hud-val-cyan">3 Faces (2 Caps + 1 Sheet) | 2 Edges</span></div>
                <div class="hud-row"><span class="hud-label">Volume (πr²h):</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (2πr(r+h)):</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else if (s === 'cone' || s === '4') {
            title = '📐 CONE';
            isPolyhedron = false;
            const r = d.r || 5;
            const h = d.h || 12;
            const slantH = Math.sqrt(r * r + h * h);
            const vol = (1 / 3) * Math.PI * r * r * h;
            const sa = Math.PI * r * (r + slantH);

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Radius (r):</span>
                    <div><input type="number" class="hud-param-input" data-param="r" value="${r}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Height (h):</span>
                    <div><input type="number" class="hud-param-input" data-param="h" value="${h}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Faces / Vertices:</span><span class="hud-val-cyan">2 Faces (1 Cap + 1 Sector) | 1 Apex</span></div>
                <div class="hud-row"><span class="hud-label">Volume ((1/3)πr²h):</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (πr(r+s)):</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else if (s === 'octahedron' || s === '6') {
            title = '💎 OCTAHEDRON';
            const a = d.a || 10;
            const vol = (Math.sqrt(2) / 3) * Math.pow(a, 3);
            const sa = 2 * Math.sqrt(3) * a * a;

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Edge Length (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${a}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 8 + 6 - 12 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume ((√2/3)a³):</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (2√3a²):</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else if (s === 'dodecahedron' || s === '7') {
            title = '⚽ DODECAHEDRON';
            const a = d.a || 6;
            const vol = ((15 + 7 * Math.sqrt(5)) / 4) * Math.pow(a, 3);
            const sa = 3 * Math.sqrt(25 + 10 * Math.sqrt(5)) * a * a;

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Edge Length (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${a}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 12 + 20 - 30 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume:</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area:</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else if (s === 'icosahedron' || s === '8') {
            title = '⭐️ ICOSAHEDRON';
            const a = d.a || 8;
            const vol = (5 * (3 + Math.sqrt(5)) / 12) * Math.pow(a, 3);
            const sa = 5 * Math.sqrt(3) * a * a;

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Edge Length (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${a}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 20 + 12 - 30 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume:</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (5√3a²):</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else if (s === 'sphere' || s === '2') {
            title = '🔮 SPHERE';
            isPolyhedron = false;
            const r = d.r || 6;
            const vol = (4 / 3) * Math.PI * Math.pow(r, 3);
            const sa = 4 * Math.PI * r * r;

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Radius (r):</span>
                    <div><input type="number" class="hud-param-input" data-param="r" value="${r}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Surface:</span><span class="hud-val-cyan">Curved Smooth Solid</span></div>
                <div class="hud-row"><span class="hud-label">Volume ((4/3)πr³):</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (4πr²):</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else if (s === 'torus' || s === '9') {
            title = '🍩 TORUS';
            isPolyhedron = false;
            const R = d.R || 6;
            const r = d.r || 2.2;
            const vol = 2 * Math.PI * Math.PI * R * r * r;
            const sa = 4 * Math.PI * Math.PI * R * r;

            paramsHtml = `
                <div class="hud-param-row">
                    <span class="hud-param-label">Major R:</span>
                    <div><input type="number" class="hud-param-input" data-param="R" value="${R}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Minor r:</span>
                    <div><input type="number" class="hud-param-input" data-param="r" value="${r}" step="0.2" min="0.5"><span class="hud-param-unit">cm</span></div>
                </div>
            `;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Surface:</span><span class="hud-val-cyan">Curved Ring Solid</span></div>
                <div class="hud-row"><span class="hud-label">Volume (2π²Rr²):</span><span class="hud-val-gold">${vol.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (4π²Rr):</span><span class="hud-val-pink">${sa.toFixed(1)} cm²</span></div>
            `;
        } else {
            title = `✨ ${s.toUpperCase()}`;
            calcHtml = `
                <div class="hud-row"><span class="hud-label">Faces / Edges / Vertices:</span><span class="hud-val-cyan">F: ${d.F || 6} | E: ${d.E || 12} | V: ${d.V || 8}</span></div>
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 2</span></div>
            `;
        }

        // Sub-element Selection Details
        let selectionHtml = '';
        if (this._selectedElement) {
            const elType = this._selectedElement.type;
            const elIdx = this._selectedElement.index;
            const elTotal = this._selectedElement.total || (elType.toLowerCase() === 'vertex' ? (d.V || 8) : (elType.toLowerCase() === 'edge' ? (d.E || 12) : (d.F || 6)));
            const prefix = elType.charAt(0).toUpperCase();

            let def = 'A face is a flat surface of a polyhedron.';
            if (elType.toLowerCase() === 'vertex') def = 'A vertex is a point where edges meet.';
            else if (elType.toLowerCase() === 'edge') def = 'An edge is a line segment connecting two vertices.';

            selectionHtml = `
                <div class="hud-selection-box">
                    <div class="hud-selection-title">📍 ${elType} Selected (${prefix}${elIdx})</div>
                    <div class="hud-selection-desc">Total ${elType}s: <strong>${elTotal}</strong> — ${def}</div>
                </div>
            `;
        }

        // Render HTML Content
        this._el.innerHTML = `
            <div class="hud-header">
                <div class="hud-title-text">${title}</div>
                <div class="hud-badge ${isPolyhedron ? '' : 'curved'}">${isPolyhedron ? 'Polyhedron' : 'Curved Solid'}</div>
            </div>

            ${paramsHtml ? `<div class="hud-grid">${paramsHtml}</div>` : ''}

            <div class="hud-section">
                ${calcHtml}
            </div>

            ${selectionHtml}
        `;

        // Attach input event listeners for live dimension changes
        this._el.querySelectorAll('.hud-param-input').forEach(input => {
            input.addEventListener('change', (e) => {
                const param = e.target.getAttribute('data-param');
                const val = parseFloat(e.target.value);
                if (!isNaN(val) && val > 0) {
                    this._dimensions[param] = val;
                    this.render();
                    if (typeof this._onDimensionChange === 'function') {
                        this._onDimensionChange(this._currentShape, this._dimensions);
                    }
                }
            });
        });
    }
}
