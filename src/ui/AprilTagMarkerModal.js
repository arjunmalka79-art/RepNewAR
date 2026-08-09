/**
 * AprilTagMarkerModal.js - Top-Right Corner Marker Viewer & Download/Print UI
 *
 * Provides a sleek glassmorphic modal overlay displaying all 10 AprilTag marker images (Tags 0-9)
 * mapped to their 3D models (Tetrahedron, Cube, Sphere, Cylinder, Cone, Square Pyramid, Octahedron, Dodecahedron, Icosahedron, Torus).
 *
 * Includes options to:
 * 1. View high-resolution SVG AprilTag markers.
 * 2. Download individual SVG marker files.
 * 3. Open a print-optimized A4 marker sheet for home/school printing.
 */

export class AprilTagMarkerModal {
    static getMarkerData() {
        return [
            { id: 0, name: 'Tetrahedron', ncertFig: 'Fig. 12.6', icon: '🔺', faces: 4, edges: 6, vertices: 4, type: 'Polyhedron', file: '/tags/tag-6.svg', svg: AprilTagMarkerModal.getSvgTag0() },
            { id: 1, name: 'Cube', ncertFig: 'Fig. 12.1', icon: '🧊', faces: 6, edges: 12, vertices: 8, type: 'Polyhedron', file: '/tags/tag-7.svg', svg: AprilTagMarkerModal.getSvgTag1() },
            { id: 2, name: 'Sphere', ncertFig: 'Solid Shape', icon: '🔮', faces: 1, edges: 0, vertices: 0, type: 'Curved Solid', file: '/tags/tag-8.svg', svg: AprilTagMarkerModal.getSvgTag2() },
            { id: 3, name: 'Cylinder', ncertFig: 'Fig. 12.2', icon: '🛢️', faces: 3, edges: 2, vertices: 0, type: 'Curved Solid', file: '/tags/tag-9.svg', svg: AprilTagMarkerModal.getSvgTag3() },
            { id: 4, name: 'Cone', ncertFig: 'Fig. 12.4', icon: '📐', faces: 2, edges: 1, vertices: 1, type: 'Curved Solid', file: '/triangle-marker.svg', svg: AprilTagMarkerModal.getSvgTag4() },
            { id: 5, name: 'Square Pyramid', ncertFig: 'Fig. 12.7', icon: '⛺', faces: 5, edges: 8, vertices: 5, type: 'Polyhedron', file: '/tags/tag-6.svg', svg: AprilTagMarkerModal.getSvgTag5() },
            { id: 6, name: 'Octahedron', ncertFig: 'Platonic Solid', icon: '💎', faces: 8, edges: 12, vertices: 6, type: 'Polyhedron', file: '/tags/tag-6.svg', svg: AprilTagMarkerModal.getSvgTag6() },
            { id: 7, name: 'Dodecahedron', ncertFig: 'Platonic Solid', icon: '⚽', faces: 12, edges: 30, vertices: 20, type: 'Polyhedron', file: '/tags/tag-7.svg', svg: AprilTagMarkerModal.getSvgTag7() },
            { id: 8, name: 'Icosahedron', ncertFig: 'Platonic Solid', icon: '⭐️', faces: 20, edges: 30, vertices: 12, type: 'Polyhedron', file: '/tags/tag-8.svg', svg: AprilTagMarkerModal.getSvgTag8() },
            { id: 9, name: 'Torus', ncertFig: 'Surface Solid', icon: '🍩', faces: 1, edges: 0, vertices: 0, type: 'Curved Surface', file: '/tags/tag-9.svg', svg: AprilTagMarkerModal.getSvgTag9() },
            { id: 10, name: 'Cuboid', ncertFig: 'Fig. 12.3', icon: '📦', faces: 6, edges: 12, vertices: 8, type: 'Polyhedron', file: '/tags/tag-7.svg', svg: AprilTagMarkerModal.getSvgTag1() },
            { id: 11, name: 'Triangular Prism', ncertFig: 'Fig. 12.5', icon: '🔺', faces: 5, edges: 9, vertices: 6, type: 'Polyhedron', file: '/tags/tag-6.svg', svg: AprilTagMarkerModal.getSvgTag0() }
        ];
    }

    static mountTopRightButton() {
        if (document.getElementById('btn-topright-view-markers')) return;

        const btn = document.createElement('button');
        btn.id = 'btn-topright-view-markers';
        btn.innerHTML = '🖨️ View & Print Markers';
        btn.style.cssText = `
            position: fixed;
            top: 16px;
            right: 16px;
            z-index: 9999;
            background: rgba(15, 23, 42, 0.85);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(56, 189, 248, 0.5);
            border-radius: 12px;
            color: #f8fafc;
            font-family: system-ui, -apple-system, sans-serif;
            font-size: 13px;
            font-weight: 700;
            padding: 8px 16px;
            cursor: pointer;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.2s ease-in-out;
        `;

        btn.onmouseover = () => {
            btn.style.background = 'rgba(30, 41, 59, 0.95)';
            btn.style.borderColor = '#00f3ff';
            btn.style.transform = 'translateY(-2px)';
        };
        btn.onmouseout = () => {
            btn.style.background = 'rgba(15, 23, 42, 0.85)';
            btn.style.borderColor = 'rgba(56, 189, 248, 0.5)';
            btn.style.transform = 'translateY(0)';
        };

        btn.addEventListener('click', () => {
            AprilTagMarkerModal.showModal();
        });

        document.body.appendChild(btn);
    }

    static showModal() {
        let modal = document.getElementById('modal-apriltag-viewer');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'modal-apriltag-viewer';
            modal.style.cssText = `
                position: fixed;
                top: 0; left: 0; width: 100vw; height: 100vh;
                z-index: 10000;
                background: rgba(2, 6, 23, 0.85);
                backdrop-filter: blur(16px);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: flex-start;
                padding: 24px;
                box-sizing: border-box;
                overflow-y: auto;
                font-family: system-ui, -apple-system, sans-serif;
                color: #f8fafc;
            `;

            const markers = AprilTagMarkerModal.getMarkerData();
            let cardsHtml = '';
            for (const m of markers) {
                cardsHtml += `
                    <div style="
                        background: rgba(15, 23, 42, 0.75);
                        border: 1px solid rgba(56, 189, 248, 0.3);
                        border-radius: 16px;
                        padding: 16px;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        gap: 12px;
                        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
                    ">
                        <div style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
                            <span style="font-size: 13px; font-weight: 700; color: #38bdf8;">Tag #${m.id} (${m.ncertFig})</span>
                            <span style="font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 12px; background: rgba(16, 185, 129, 0.2); color: #34d399;">${m.type}</span>
                        </div>
                        <div style="width: 140px; height: 140px; background: #fff; padding: 8px; border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                            ${m.svg}
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 15px; font-weight: 700; color: #f8fafc;">${m.icon} ${m.name}</div>
                            <div style="font-size: 11px; color: #94a3b8; margin-top: 2px;">F: ${m.faces} | E: ${m.edges} | V: ${m.vertices}</div>
                        </div>
                        <button class="download-svg-btn" data-tagid="${m.id}" style="
                            width: 100%;
                            background: rgba(56, 189, 248, 0.15);
                            border: 1px solid rgba(56, 189, 248, 0.4);
                            color: #38bdf8;
                            border-radius: 8px;
                            padding: 6px 12px;
                            font-size: 12px;
                            font-weight: 700;
                            cursor: pointer;
                            transition: all 0.2s;
                        ">📥 Download SVG</button>
                    </div>
                `;
            }

            modal.innerHTML = `
                <div style="width: 100%; max-width: 1100px; display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
                    <div>
                        <h2 style="margin: 0; font-size: 22px; font-weight: 800; color: #f8fafc; display: flex; align-items: center; gap: 10px;">
                            🖨️ NCERT Activity 12 - 3D Model AprilTag Markers
                        </h2>
                        <p style="margin: 4px 0 0 0; font-size: 13px; color: #94a3b8;">
                            NCERT Upper Primary Mathematics Kit Manual (Activity 12: Nets of Solid Shapes).
                        </p>
                    </div>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <button id="btn-print-sheet-a4" style="
                            background: linear-gradient(135deg, #2563eb, #0284c7);
                            border: none;
                            color: #fff;
                            font-weight: 700;
                            font-size: 13px;
                            padding: 10px 18px;
                            border-radius: 10px;
                            cursor: pointer;
                            box-shadow: 0 4px 14px rgba(37, 99, 235, 0.4);
                        ">🖨️ Open Print Page (A4)</button>
                        <button id="btn-close-marker-modal" style="
                            background: rgba(239, 68, 68, 0.2);
                            border: 1px solid rgba(239, 68, 68, 0.5);
                            color: #f87171;
                            font-weight: 700;
                            font-size: 13px;
                            padding: 10px 16px;
                            border-radius: 10px;
                            cursor: pointer;
                        ">✖ Close</button>
                    </div>
                </div>

                <div style="
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
                    gap: 16px;
                    width: 100%;
                    max-width: 1100px;
                ">
                    ${cardsHtml}
                </div>
            `;

            document.body.appendChild(modal);

            modal.querySelector('#btn-close-marker-modal').addEventListener('click', () => {
                modal.style.display = 'none';
            });

            modal.querySelector('#btn-print-sheet-a4').addEventListener('click', () => {
                window.open('/ncert-activity-12-print.html', '_blank');
            });

            modal.querySelectorAll('.download-svg-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const tagId = parseInt(e.target.getAttribute('data-tagid'), 10);
                    const marker = markers.find(m => m.id === tagId);
                    if (marker) {
                        const blob = new Blob([marker.svg], { type: 'image/svg+xml' });
                        const url = URL.createObjectURL(blob);
                        const a = document.createElement('a');
                        a.href = url;
                        a.download = `AprilTag_${tagId}_${marker.name}.svg`;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(url);
                    }
                });
            });
        } else {
            modal.style.display = 'flex';
        }
    }

    static getSvgTag0() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90 90"><rect width="90" height="90" fill="white"/><rect x="9" y="9" width="9" height="9" fill="black"/><rect x="18" y="9" width="9" height="9" fill="black"/><rect x="27" y="9" width="9" height="9" fill="black"/><rect x="36" y="9" width="9" height="9" fill="black"/><rect x="45" y="9" width="9" height="9" fill="black"/><rect x="54" y="9" width="9" height="9" fill="black"/><rect x="63" y="9" width="9" height="9" fill="black"/><rect x="72" y="9" width="9" height="9" fill="black"/><rect x="9" y="18" width="9" height="9" fill="black"/><rect x="36" y="18" width="9" height="9" fill="black"/><rect x="54" y="18" width="9" height="9" fill="black"/><rect x="72" y="18" width="9" height="9" fill="black"/><rect x="9" y="27" width="9" height="9" fill="black"/><rect x="18" y="27" width="9" height="9" fill="black"/><rect x="54" y="27" width="9" height="9" fill="black"/><rect x="72" y="27" width="9" height="9" fill="black"/><rect x="9" y="36" width="9" height="9" fill="black"/><rect x="18" y="36" width="9" height="9" fill="black"/><rect x="45" y="36" width="9" height="9" fill="black"/><rect x="54" y="36" width="9" height="9" fill="black"/><rect x="63" y="36" width="9" height="9" fill="black"/><rect x="72" y="36" width="9" height="9" fill="black"/><rect x="9" y="45" width="9" height="9" fill="black"/><rect x="27" y="45" width="9" height="9" fill="black"/><rect x="45" y="45" width="9" height="9" fill="black"/><rect x="54" y="45" width="9" height="9" fill="black"/><rect x="63" y="45" width="9" height="9" fill="black"/><rect x="72" y="45" width="9" height="9" fill="black"/><rect x="9" y="54" width="9" height="9" fill="black"/><rect x="18" y="54" width="9" height="9" fill="black"/><rect x="36" y="54" width="9" height="9" fill="black"/><rect x="63" y="54" width="9" height="9" fill="black"/><rect x="72" y="54" width="9" height="9" fill="black"/><rect x="9" y="63" width="9" height="9" fill="black"/><rect x="18" y="63" width="9" height="9" fill="black"/><rect x="27" y="63" width="9" height="9" fill="black"/><rect x="36" y="63" width="9" height="9" fill="black"/><rect x="54" y="63" width="9" height="9" fill="black"/><rect x="63" y="63" width="9" height="9" fill="black"/><rect x="72" y="63" width="9" height="9" fill="black"/><rect x="9" y="72" width="9" height="9" fill="black"/><rect x="18" y="72" width="9" height="9" fill="black"/><rect x="27" y="72" width="9" height="9" fill="black"/><rect x="36" y="72" width="9" height="9" fill="black"/><rect x="45" y="72" width="9" height="9" fill="black"/><rect x="54" y="72" width="9" height="9" fill="black"/><rect x="63" y="72" width="9" height="9" fill="black"/><rect x="72" y="72" width="9" height="9" fill="black"/></svg>`;
    }

    static getSvgTag1() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90 90"><rect width="90" height="90" fill="white"/><rect x="9" y="9" width="9" height="9" fill="black"/><rect x="18" y="9" width="9" height="9" fill="black"/><rect x="27" y="9" width="9" height="9" fill="black"/><rect x="36" y="9" width="9" height="9" fill="black"/><rect x="45" y="9" width="9" height="9" fill="black"/><rect x="54" y="9" width="9" height="9" fill="black"/><rect x="63" y="9" width="9" height="9" fill="black"/><rect x="72" y="9" width="9" height="9" fill="black"/><rect x="9" y="18" width="9" height="9" fill="black"/><rect x="36" y="18" width="9" height="9" fill="black"/><rect x="63" y="18" width="9" height="9" fill="black"/><rect x="72" y="18" width="9" height="9" fill="black"/><rect x="9" y="27" width="9" height="9" fill="black"/><rect x="18" y="27" width="9" height="9" fill="black"/><rect x="36" y="27" width="9" height="9" fill="black"/><rect x="72" y="27" width="9" height="9" fill="black"/><rect x="9" y="36" width="9" height="9" fill="black"/><rect x="54" y="36" width="9" height="9" fill="black"/><rect x="63" y="36" width="9" height="9" fill="black"/><rect x="72" y="36" width="9" height="9" fill="black"/><rect x="9" y="45" width="9" height="9" fill="black"/><rect x="18" y="45" width="9" height="9" fill="black"/><rect x="45" y="45" width="9" height="9" fill="black"/><rect x="54" y="45" width="9" height="9" fill="black"/><rect x="63" y="45" width="9" height="9" fill="black"/><rect x="72" y="45" width="9" height="9" fill="black"/><rect x="9" y="54" width="9" height="9" fill="black"/><rect x="27" y="54" width="9" height="9" fill="black"/><rect x="54" y="54" width="9" height="9" fill="black"/><rect x="72" y="54" width="9" height="9" fill="black"/><rect x="9" y="63" width="9" height="9" fill="black"/><rect x="18" y="63" width="9" height="9" fill="black"/><rect x="27" y="63" width="9" height="9" fill="black"/><rect x="45" y="63" width="9" height="9" fill="black"/><rect x="54" y="63" width="9" height="9" fill="black"/><rect x="72" y="63" width="9" height="9" fill="black"/><rect x="9" y="72" width="9" height="9" fill="black"/><rect x="18" y="72" width="9" height="9" fill="black"/><rect x="27" y="72" width="9" height="9" fill="black"/><rect x="36" y="72" width="9" height="9" fill="black"/><rect x="45" y="72" width="9" height="9" fill="black"/><rect x="54" y="72" width="9" height="9" fill="black"/><rect x="63" y="72" width="9" height="9" fill="black"/><rect x="72" y="72" width="9" height="9" fill="black"/></svg>`;
    }

    static getSvgTag2() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90 90"><rect width="90" height="90" fill="white"/><rect x="9" y="9" width="9" height="9" fill="black"/><rect x="18" y="9" width="9" height="9" fill="black"/><rect x="27" y="9" width="9" height="9" fill="black"/><rect x="36" y="9" width="9" height="9" fill="black"/><rect x="45" y="9" width="9" height="9" fill="black"/><rect x="54" y="9" width="9" height="9" fill="black"/><rect x="63" y="9" width="9" height="9" fill="black"/><rect x="72" y="9" width="9" height="9" fill="black"/><rect x="9" y="18" width="9" height="9" fill="black"/><rect x="36" y="18" width="9" height="9" fill="black"/><rect x="72" y="18" width="9" height="9" fill="black"/><rect x="9" y="27" width="9" height="9" fill="black"/><rect x="18" y="27" width="9" height="9" fill="black"/><rect x="36" y="27" width="9" height="9" fill="black"/><rect x="45" y="27" width="9" height="9" fill="black"/><rect x="63" y="27" width="9" height="9" fill="black"/><rect x="72" y="27" width="9" height="9" fill="black"/><rect x="9" y="36" width="9" height="9" fill="black"/><rect x="27" y="36" width="9" height="9" fill="black"/><rect x="36" y="36" width="9" height="9" fill="black"/><rect x="45" y="36" width="9" height="9" fill="black"/><rect x="54" y="36" width="9" height="9" fill="black"/><rect x="63" y="36" width="9" height="9" fill="black"/><rect x="72" y="36" width="9" height="9" fill="black"/><rect x="9" y="45" width="9" height="9" fill="black"/><rect x="18" y="45" width="9" height="9" fill="black"/><rect x="27" y="45" width="9" height="9" fill="black"/><rect x="45" y="45" width="9" height="9" fill="black"/><rect x="54" y="45" width="9" height="9" fill="black"/><rect x="72" y="45" width="9" height="9" fill="black"/><rect x="9" y="54" width="9" height="9" fill="black"/><rect x="18" y="54" width="9" height="9" fill="black"/><rect x="27" y="54" width="9" height="9" fill="black"/><rect x="36" y="54" width="9" height="9" fill="black"/><rect x="54" y="54" width="9" height="9" fill="black"/><rect x="63" y="54" width="9" height="9" fill="black"/><rect x="72" y="54" width="9" height="9" fill="black"/><rect x="9" y="63" width="9" height="9" fill="black"/><rect x="18" y="63" width="9" height="9" fill="black"/><rect x="27" y="63" width="9" height="9" fill="black"/><rect x="63" y="63" width="9" height="9" fill="black"/><rect x="72" y="63" width="9" height="9" fill="black"/><rect x="9" y="72" width="9" height="9" fill="black"/><rect x="18" y="72" width="9" height="9" fill="black"/><rect x="27" y="72" width="9" height="9" fill="black"/><rect x="36" y="72" width="9" height="9" fill="black"/><rect x="45" y="72" width="9" height="9" fill="black"/><rect x="54" y="72" width="9" height="9" fill="black"/><rect x="63" y="72" width="9" height="9" fill="black"/><rect x="72" y="72" width="9" height="9" fill="black"/></svg>`;
    }

    static getSvgTag3() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90 90"><rect width="90" height="90" fill="white"/><rect x="9" y="9" width="9" height="9" fill="black"/><rect x="18" y="9" width="9" height="9" fill="black"/><rect x="27" y="9" width="9" height="9" fill="black"/><rect x="36" y="9" width="9" height="9" fill="black"/><rect x="45" y="9" width="9" height="9" fill="black"/><rect x="54" y="9" width="9" height="9" fill="black"/><rect x="63" y="9" width="9" height="9" fill="black"/><rect x="72" y="9" width="9" height="9" fill="black"/><rect x="9" y="18" width="9" height="9" fill="black"/><rect x="45" y="18" width="9" height="9" fill="black"/><rect x="54" y="18" width="9" height="9" fill="black"/><rect x="72" y="18" width="9" height="9" fill="black"/><rect x="9" y="27" width="9" height="9" fill="black"/><rect x="18" y="27" width="9" height="9" fill="black"/><rect x="27" y="27" width="9" height="9" fill="black"/><rect x="36" y="27" width="9" height="9" fill="black"/><rect x="72" y="27" width="9" height="9" fill="black"/><rect x="9" y="36" width="9" height="9" fill="black"/><rect x="27" y="36" width="9" height="9" fill="black"/><rect x="36" y="36" width="9" height="9" fill="black"/><rect x="72" y="36" width="9" height="9" fill="black"/><rect x="9" y="45" width="9" height="9" fill="black"/><rect x="27" y="45" width="9" height="9" fill="black"/><rect x="45" y="45" width="9" height="9" fill="black"/><rect x="54" y="45" width="9" height="9" fill="black"/><rect x="72" y="45" width="9" height="9" fill="black"/><rect x="9" y="54" width="9" height="9" fill="black"/><rect x="36" y="54" width="9" height="9" fill="black"/><rect x="45" y="54" width="9" height="9" fill="black"/><rect x="63" y="54" width="9" height="9" fill="black"/><rect x="72" y="54" width="9" height="9" fill="black"/><rect x="9" y="63" width="9" height="9" fill="black"/><rect x="18" y="63" width="9" height="9" fill="black"/><rect x="45" y="63" width="9" height="9" fill="black"/><rect x="54" y="63" width="9" height="9" fill="black"/><rect x="63" y="63" width="9" height="9" fill="black"/><rect x="72" y="63" width="9" height="9" fill="black"/><rect x="9" y="72" width="9" height="9" fill="black"/><rect x="18" y="72" width="9" height="9" fill="black"/><rect x="27" y="72" width="9" height="9" fill="black"/><rect x="36" y="72" width="9" height="9" fill="black"/><rect x="45" y="72" width="9" height="9" fill="black"/><rect x="54" y="72" width="9" height="9" fill="black"/><rect x="63" y="72" width="9" height="9" fill="black"/><rect x="72" y="72" width="9" height="9" fill="black"/></svg>`;
    }

    static getSvgTag4() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90 90"><rect width="90" height="90" fill="white"/><rect x="9" y="9" width="9" height="9" fill="black"/><rect x="18" y="9" width="9" height="9" fill="black"/><rect x="27" y="9" width="9" height="9" fill="black"/><rect x="36" y="9" width="9" height="9" fill="black"/><rect x="45" y="9" width="9" height="9" fill="black"/><rect x="54" y="9" width="9" height="9" fill="black"/><rect x="63" y="9" width="9" height="9" fill="black"/><rect x="72" y="9" width="9" height="9" fill="black"/><rect x="9" y="18" width="9" height="9" fill="black"/><rect x="45" y="18" width="9" height="9" fill="black"/><rect x="63" y="18" width="9" height="9" fill="black"/><rect x="72" y="18" width="9" height="9" fill="black"/><rect x="9" y="27" width="9" height="9" fill="black"/><rect x="54" y="27" width="9" height="9" fill="black"/><rect x="63" y="27" width="9" height="9" fill="black"/><rect x="72" y="27" width="9" height="9" fill="black"/><rect x="9" y="36" width="9" height="9" fill="black"/><rect x="27" y="36" width="9" height="9" fill="black"/><rect x="72" y="36" width="9" height="9" fill="black"/><rect x="9" y="45" width="9" height="9" fill="black"/><rect x="18" y="45" width="9" height="9" fill="black"/><rect x="27" y="45" width="9" height="9" fill="black"/><rect x="45" y="45" width="9" height="9" fill="black"/><rect x="63" y="45" width="9" height="9" fill="black"/><rect x="72" y="45" width="9" height="9" fill="black"/><rect x="9" y="54" width="9" height="9" fill="black"/><rect x="27" y="54" width="9" height="9" fill="black"/><rect x="36" y="54" width="9" height="9" fill="black"/><rect x="45" y="54" width="9" height="9" fill="black"/><rect x="54" y="54" width="9" height="9" fill="black"/><rect x="63" y="54" width="9" height="9" fill="black"/><rect x="72" y="54" width="9" height="9" fill="black"/><rect x="9" y="63" width="9" height="9" fill="black"/><rect x="27" y="63" width="9" height="9" fill="black"/><rect x="36" y="63" width="9" height="9" fill="black"/><rect x="45" y="63" width="9" height="9" fill="black"/><rect x="63" y="63" width="9" height="9" fill="black"/><rect x="72" y="63" width="9" height="9" fill="black"/><rect x="9" y="72" width="9" height="9" fill="black"/><rect x="18" y="72" width="9" height="9" fill="black"/><rect x="27" y="72" width="9" height="9" fill="black"/><rect x="36" y="72" width="9" height="9" fill="black"/><rect x="45" y="72" width="9" height="9" fill="black"/><rect x="54" y="72" width="9" height="9" fill="black"/><rect x="63" y="72" width="9" height="9" fill="black"/><rect x="72" y="72" width="9" height="9" fill="black"/></svg>`;
    }

    static getSvgTag5() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90 90"><rect width="90" height="90" fill="white"/><rect x="9" y="9" width="9" height="9" fill="black"/><rect x="18" y="9" width="9" height="9" fill="black"/><rect x="27" y="9" width="9" height="9" fill="black"/><rect x="36" y="9" width="9" height="9" fill="black"/><rect x="45" y="9" width="9" height="9" fill="black"/><rect x="54" y="9" width="9" height="9" fill="black"/><rect x="63" y="9" width="9" height="9" fill="black"/><rect x="72" y="9" width="9" height="9" fill="black"/><rect x="9" y="18" width="9" height="9" fill="black"/><rect x="54" y="18" width="9" height="9" fill="black"/><rect x="63" y="18" width="9" height="9" fill="black"/><rect x="72" y="18" width="9" height="9" fill="black"/><rect x="9" y="27" width="9" height="9" fill="black"/><rect x="36" y="27" width="9" height="9" fill="black"/><rect x="45" y="27" width="9" height="9" fill="black"/><rect x="54" y="27" width="9" height="9" fill="black"/><rect x="72" y="27" width="9" height="9" fill="black"/><rect x="9" y="36" width="9" height="9" fill="black"/><rect x="36" y="36" width="9" height="9" fill="black"/><rect x="63" y="36" width="9" height="9" fill="black"/><rect x="72" y="36" width="9" height="9" fill="black"/><rect x="9" y="45" width="9" height="9" fill="black"/><rect x="27" y="45" width="9" height="9" fill="black"/><rect x="45" y="45" width="9" height="9" fill="black"/><rect x="72" y="45" width="9" height="9" fill="black"/><rect x="9" y="54" width="9" height="9" fill="black"/><rect x="18" y="54" width="9" height="9" fill="black"/><rect x="27" y="54" width="9" height="9" fill="black"/><rect x="63" y="54" width="9" height="9" fill="black"/><rect x="72" y="54" width="9" height="9" fill="black"/><rect x="9" y="63" width="9" height="9" fill="black"/><rect x="27" y="63" width="9" height="9" fill="black"/><rect x="54" y="63" width="9" height="9" fill="black"/><rect x="63" y="63" width="9" height="9" fill="black"/><rect x="72" y="63" width="9" height="9" fill="black"/><rect x="9" y="72" width="9" height="9" fill="black"/><rect x="18" y="72" width="9" height="9" fill="black"/><rect x="27" y="72" width="9" height="9" fill="black"/><rect x="36" y="72" width="9" height="9" fill="black"/><rect x="45" y="72" width="9" height="9" fill="black"/><rect x="54" y="72" width="9" height="9" fill="black"/><rect x="63" y="72" width="9" height="9" fill="black"/><rect x="72" y="72" width="9" height="9" fill="black"/></svg>`;
    }

    static getSvgTag6() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90 90"><rect width="90" height="90" fill="white"/><rect x="9" y="9" width="9" height="9" fill="black"/><rect x="18" y="9" width="9" height="9" fill="black"/><rect x="27" y="9" width="9" height="9" fill="black"/><rect x="36" y="9" width="9" height="9" fill="black"/><rect x="45" y="9" width="9" height="9" fill="black"/><rect x="54" y="9" width="9" height="9" fill="black"/><rect x="63" y="9" width="9" height="9" fill="black"/><rect x="72" y="9" width="9" height="9" fill="black"/><rect x="9" y="18" width="9" height="9" fill="black"/><rect x="18" y="18" width="9" height="9" fill="black"/><rect x="27" y="18" width="9" height="9" fill="black"/><rect x="36" y="18" width="9" height="9" fill="black"/><rect x="45" y="18" width="9" height="9" fill="black"/><rect x="54" y="18" width="9" height="9" fill="black"/><rect x="72" y="18" width="9" height="9" fill="black"/><rect x="9" y="27" width="9" height="9" fill="black"/><rect x="18" y="27" width="9" height="9" fill="black"/><rect x="36" y="27" width="9" height="9" fill="black"/><rect x="63" y="27" width="9" height="9" fill="black"/><rect x="72" y="27" width="9" height="9" fill="black"/><rect x="9" y="36" width="9" height="9" fill="black"/><rect x="27" y="36" width="9" height="9" fill="black"/><rect x="45" y="36" width="9" height="9" fill="black"/><rect x="54" y="36" width="9" height="9" fill="black"/><rect x="72" y="36" width="9" height="9" fill="black"/><rect x="9" y="45" width="9" height="9" fill="black"/><rect x="18" y="45" width="9" height="9" fill="black"/><rect x="54" y="45" width="9" height="9" fill="black"/><rect x="72" y="45" width="9" height="9" fill="black"/><rect x="9" y="54" width="9" height="9" fill="black"/><rect x="18" y="54" width="9" height="9" fill="black"/><rect x="27" y="54" width="9" height="9" fill="black"/><rect x="36" y="54" width="9" height="9" fill="black"/><rect x="45" y="54" width="9" height="9" fill="black"/><rect x="63" y="54" width="9" height="9" fill="black"/><rect x="72" y="54" width="9" height="9" fill="black"/><rect x="9" y="63" width="9" height="9" fill="black"/><rect x="18" y="63" width="9" height="9" fill="black"/><rect x="27" y="63" width="9" height="9" fill="black"/><rect x="36" y="63" width="9" height="9" fill="black"/><rect x="54" y="63" width="9" height="9" fill="black"/><rect x="72" y="63" width="9" height="9" fill="black"/><rect x="9" y="72" width="9" height="9" fill="black"/><rect x="18" y="72" width="9" height="9" fill="black"/><rect x="27" y="72" width="9" height="9" fill="black"/><rect x="36" y="72" width="9" height="9" fill="black"/><rect x="45" y="72" width="9" height="9" fill="black"/><rect x="54" y="72" width="9" height="9" fill="black"/><rect x="63" y="72" width="9" height="9" fill="black"/><rect x="72" y="72" width="9" height="9" fill="black"/></svg>`;
    }

    static getSvgTag7() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90 90"><rect width="90" height="90" fill="white"/><rect x="9" y="9" width="9" height="9" fill="black"/><rect x="18" y="9" width="9" height="9" fill="black"/><rect x="27" y="9" width="9" height="9" fill="black"/><rect x="36" y="9" width="9" height="9" fill="black"/><rect x="45" y="9" width="9" height="9" fill="black"/><rect x="54" y="9" width="9" height="9" fill="black"/><rect x="63" y="9" width="9" height="9" fill="black"/><rect x="72" y="9" width="9" height="9" fill="black"/><rect x="9" y="18" width="9" height="9" fill="black"/><rect x="18" y="18" width="9" height="9" fill="black"/><rect x="27" y="18" width="9" height="9" fill="black"/><rect x="36" y="18" width="9" height="9" fill="black"/><rect x="54" y="18" width="9" height="9" fill="black"/><rect x="63" y="18" width="9" height="9" fill="black"/><rect x="72" y="18" width="9" height="9" fill="black"/><rect x="9" y="27" width="9" height="9" fill="black"/><rect x="18" y="27" width="9" height="9" fill="black"/><rect x="27" y="27" width="9" height="9" fill="black"/><rect x="36" y="27" width="9" height="9" fill="black"/><rect x="63" y="27" width="9" height="9" fill="black"/><rect x="72" y="27" width="9" height="9" fill="black"/><rect x="9" y="36" width="9" height="9" fill="black"/><rect x="18" y="36" width="9" height="9" fill="black"/><rect x="36" y="36" width="9" height="9" fill="black"/><rect x="54" y="36" width="9" height="9" fill="black"/><rect x="63" y="36" width="9" height="9" fill="black"/><rect x="72" y="36" width="9" height="9" fill="black"/><rect x="9" y="45" width="9" height="9" fill="black"/><rect x="27" y="45" width="9" height="9" fill="black"/><rect x="63" y="45" width="9" height="9" fill="black"/><rect x="72" y="45" width="9" height="9" fill="black"/><rect x="9" y="54" width="9" height="9" fill="black"/><rect x="18" y="54" width="9" height="9" fill="black"/><rect x="27" y="54" width="9" height="9" fill="black"/><rect x="36" y="54" width="9" height="9" fill="black"/><rect x="72" y="54" width="9" height="9" fill="black"/><rect x="9" y="63" width="9" height="9" fill="black"/><rect x="18" y="63" width="9" height="9" fill="black"/><rect x="36" y="63" width="9" height="9" fill="black"/><rect x="54" y="63" width="9" height="9" fill="black"/><rect x="63" y="63" width="9" height="9" fill="black"/><rect x="72" y="63" width="9" height="9" fill="black"/><rect x="9" y="72" width="9" height="9" fill="black"/><rect x="18" y="72" width="9" height="9" fill="black"/><rect x="27" y="72" width="9" height="9" fill="black"/><rect x="36" y="72" width="9" height="9" fill="black"/><rect x="45" y="72" width="9" height="9" fill="black"/><rect x="54" y="72" width="9" height="9" fill="black"/><rect x="63" y="72" width="9" height="9" fill="black"/><rect x="72" y="72" width="9" height="9" fill="black"/></svg>`;
    }

    static getSvgTag8() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90 90"><rect width="90" height="90" fill="white"/><rect x="9" y="9" width="9" height="9" fill="black"/><rect x="18" y="9" width="9" height="9" fill="black"/><rect x="27" y="9" width="9" height="9" fill="black"/><rect x="36" y="9" width="9" height="9" fill="black"/><rect x="45" y="9" width="9" height="9" fill="black"/><rect x="54" y="9" width="9" height="9" fill="black"/><rect x="63" y="9" width="9" height="9" fill="black"/><rect x="72" y="9" width="9" height="9" fill="black"/><rect x="9" y="18" width="9" height="9" fill="black"/><rect x="18" y="18" width="9" height="9" fill="black"/><rect x="27" y="18" width="9" height="9" fill="black"/><rect x="45" y="18" width="9" height="9" fill="black"/><rect x="54" y="18" width="9" height="9" fill="black"/><rect x="63" y="18" width="9" height="9" fill="black"/><rect x="72" y="18" width="9" height="9" fill="black"/><rect x="9" y="27" width="9" height="9" fill="black"/><rect x="27" y="27" width="9" height="9" fill="black"/><rect x="45" y="27" width="9" height="9" fill="black"/><rect x="72" y="27" width="9" height="9" fill="black"/><rect x="9" y="36" width="9" height="9" fill="black"/><rect x="18" y="36" width="9" height="9" fill="black"/><rect x="27" y="36" width="9" height="9" fill="black"/><rect x="36" y="36" width="9" height="9" fill="black"/><rect x="72" y="36" width="9" height="9" fill="black"/><rect x="9" y="45" width="9" height="9" fill="black"/><rect x="18" y="45" width="9" height="9" fill="black"/><rect x="72" y="45" width="9" height="9" fill="black"/><rect x="9" y="54" width="9" height="9" fill="black"/><rect x="45" y="54" width="9" height="9" fill="black"/><rect x="63" y="54" width="9" height="9" fill="black"/><rect x="72" y="54" width="9" height="9" fill="black"/><rect x="9" y="63" width="9" height="9" fill="black"/><rect x="27" y="63" width="9" height="9" fill="black"/><rect x="54" y="63" width="9" height="9" fill="black"/><rect x="72" y="63" width="9" height="9" fill="black"/><rect x="9" y="72" width="9" height="9" fill="black"/><rect x="18" y="72" width="9" height="9" fill="black"/><rect x="27" y="72" width="9" height="9" fill="black"/><rect x="36" y="72" width="9" height="9" fill="black"/><rect x="45" y="72" width="9" height="9" fill="black"/><rect x="54" y="72" width="9" height="9" fill="black"/><rect x="63" y="72" width="9" height="9" fill="black"/><rect x="72" y="72" width="9" height="9" fill="black"/></svg>`;
    }

    static getSvgTag9() {
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90 90"><rect width="90" height="90" fill="white"/><rect x="9" y="9" width="9" height="9" fill="black"/><rect x="18" y="9" width="9" height="9" fill="black"/><rect x="27" y="9" width="9" height="9" fill="black"/><rect x="36" y="9" width="9" height="9" fill="black"/><rect x="45" y="9" width="9" height="9" fill="black"/><rect x="54" y="9" width="9" height="9" fill="black"/><rect x="63" y="9" width="9" height="9" fill="black"/><rect x="72" y="9" width="9" height="9" fill="black"/><rect x="9" y="18" width="9" height="9" fill="black"/><rect x="18" y="18" width="9" height="9" fill="black"/><rect x="27" y="18" width="9" height="9" fill="black"/><rect x="45" y="18" width="9" height="9" fill="black"/><rect x="54" y="18" width="9" height="9" fill="black"/><rect x="72" y="18" width="9" height="9" fill="black"/><rect x="9" y="27" width="9" height="9" fill="black"/><rect x="27" y="27" width="9" height="9" fill="black"/><rect x="36" y="27" width="9" height="9" fill="black"/><rect x="54" y="27" width="9" height="9" fill="black"/><rect x="72" y="27" width="9" height="9" fill="black"/><rect x="9" y="36" width="9" height="9" fill="black"/><rect x="27" y="36" width="9" height="9" fill="black"/><rect x="45" y="36" width="9" height="9" fill="black"/><rect x="72" y="36" width="9" height="9" fill="black"/><rect x="9" y="45" width="9" height="9" fill="black"/><rect x="18" y="45" width="9" height="9" fill="black"/><rect x="36" y="45" width="9" height="9" fill="black"/><rect x="45" y="45" width="9" height="9" fill="black"/><rect x="54" y="45" width="9" height="9" fill="black"/><rect x="63" y="45" width="9" height="9" fill="black"/><rect x="72" y="45" width="9" height="9" fill="black"/><rect x="9" y="54" width="9" height="9" fill="black"/><rect x="18" y="54" width="9" height="9" fill="black"/><rect x="36" y="54" width="9" height="9" fill="black"/><rect x="45" y="54" width="9" height="9" fill="black"/><rect x="54" y="54" width="9" height="9" fill="black"/><rect x="72" y="54" width="9" height="9" fill="black"/><rect x="9" y="63" width="9" height="9" fill="black"/><rect x="36" y="63" width="9" height="9" fill="black"/><rect x="45" y="63" width="9" height="9" fill="black"/><rect x="63" y="63" width="9" height="9" fill="black"/><rect x="72" y="63" width="9" height="9" fill="black"/><rect x="9" y="72" width="9" height="9" fill="black"/><rect x="18" y="72" width="9" height="9" fill="black"/><rect x="27" y="72" width="9" height="9" fill="black"/><rect x="36" y="72" width="9" height="9" fill="black"/><rect x="45" y="72" width="9" height="9" fill="black"/><rect x="54" y="72" width="9" height="9" fill="black"/><rect x="63" y="72" width="9" height="9" fill="black"/><rect x="72" y="72" width="9" height="9" fill="black"/></svg>`;
    }
}

