/**
 * App.js - Main Application Entry Point
 *
 * Responsibility:
 * - Initializes all core modules and managers.
 * - Sets up the global EventBus and StateManager.
 * - Wires UI components (StartScreen), tracking components (CameraFeed,
 *   AprilTagDetector, PoseFilter, TrackerManager), and rendering components
 *   (SceneManager) into the initialization flow.
 * - Starts the application lifecycle.
 *
 * Note: This module orchestrates the application but does not contain
 * business logic, tracking logic, or rendering logic.
 */

import { EventBus } from './EventBus.js';
import { StateManager } from './StateManager.js';
import { CameraFeed } from '../tracking/CameraFeed.js';
import { AprilTagDetector } from '../tracking/AprilTagDetector.js';
import { PoseFilter } from '../tracking/PoseFilter.js';
import { TrackerManager } from '../tracking/TrackerManager.js';
import { SceneManager } from '../rendering/SceneManager.js';
import { AnchorManager } from '../rendering/AnchorManager.js';
import { ObjectLoader } from '../rendering/ObjectLoader.js';
import { Lighting } from '../rendering/Lighting.js';
import { UnfoldableMeshController } from '../rendering/UnfoldableMeshController.js';
import { CubeNetConfig, TetrahedronNetConfig, SquarePyramidNetConfig } from '../rendering/PolyhedronNetData.js';
import { ShapeNetFactory } from '../rendering/ShapeNetFactory.js';
import { DebugPanel } from '../debug/DebugPanel.js';
import { InteractionSystem } from '../content/InteractionSystem.js';
import { LessonManager } from '../content/LessonManager.js';
import { LessonBrowser } from '../ui/LessonBrowser.js';
import { StartScreen } from '../ui/StartScreen.js';
import { AprilTagMarkerModal } from '../ui/AprilTagMarkerModal.js';
import { FixedFormulaHUD } from '../ui/FixedFormulaHUD.js';
import * as THREE from 'three';

export function getShapeNameForTagId(tagId) {
    if (tagId === null || tagId === undefined || isNaN(Number(tagId))) return null;
    const id = Number(tagId);
    switch (id) {
        case 0: case 42: case 99: return 'tetrahedron';
        case 1: case -1: return 'cube';
        case 2: return 'sphere';
        case 3: return 'cylinder';
        case 4: return 'cone';
        case 5: return 'pyramid';
        case 6: return 'octahedron';
        case 7: return 'dodecahedron';
        case 8: return 'icosahedron';
        case 9: return 'torus';
        case 10: return 'cuboid';
        case 11: return 'prism';
        default: return null;
    }
}

class App {
    constructor() {
        this.eventBus = new EventBus();
        this.stateManager = new StateManager(this.eventBus);
        this.formulaHUD = new FixedFormulaHUD();

        this.cameraFeed = new CameraFeed(this.eventBus, this.stateManager);

        this.apriltagDetector = new AprilTagDetector(
            this.eventBus,
            this.stateManager,
            this.cameraFeed.getVideoElement(),
        );

        this.poseFilter = new PoseFilter(this.eventBus);

        this.trackerManager = new TrackerManager(this.eventBus);

        this.sceneManager = new SceneManager(this.eventBus);

        this.anchorManager = new AnchorManager(this.eventBus);

        this.objectLoader = new ObjectLoader(this.eventBus);

        this.interactionSystem = new InteractionSystem(this.eventBus);

        this.lessonManager = new LessonManager(this.eventBus);
        this.lessonBrowser = new LessonBrowser(this.eventBus, this.lessonManager);

        this.debugPanel = new DebugPanel(this.eventBus, { enabled: true, visible: false });

        this.startScreen = new StartScreen(this.eventBus);

        this._bindLifecycleListeners();

        this._activeControllers = new Map(); // tagId -> UnfoldableMeshController
        this._globalFoldProgress = 0.0; // Default 0.0 = Flat / Unfolded Net, 1.0 = Folded / 3D Solid
        this._globalAutoAnimate = false;
        this._globalAnimTime = 0;
        this._globalFoldUIEl = null;

        this.start();
    }

    start() {
        console.log('[STAGE: App Initialization] App.start() invoked.');
        this.stateManager.setState('idle');

        const container = document.getElementById('ar-canvas-container');
        if (container) {
            this.sceneManager.initialize(container);
            this.sceneManager.start();
        }

        this._mountGlobalFoldUI();
        console.log('AR Educational Platform initialized.');
    }

    _bindLifecycleListeners() {
        this.eventBus.on('CAMERA_READY', async (data) => {
            console.log('App: Camera ready.', data.label);

            const video = this.cameraFeed.getVideoElement();
            const width = video.videoWidth || 1280;
            const height = video.videoHeight || 720;

            // Compute camera intrinsics and match Three.js perspective to real webcam
            // Typical webcam vertical FOV is ~50-55°.
            const fy = height * 0.95;
            const fx = fy;
            const cameraParams = {
                fx,
                fy,
                cx: width / 2,
                cy: height / 2,
            };

            // Set Three.js camera FOV to match the real webcam's vertical FOV
            const vfov = 2 * Math.atan2(height / 2, fy) * (180 / Math.PI);
            this.sceneManager.setCameraFov(vfov);
            console.log(`App: Camera FOV set to ${vfov.toFixed(1)}° (${width}x${height})`);

            if (!this.apriltagDetector._initialized) {
                try {
                    await this.apriltagDetector.initialize(cameraParams);
                } catch (err) {
                    console.error('App: Failed to initialize AprilTagDetector:', err);
                }
            }

            this.apriltagDetector.start();
        });

        this.eventBus.on('CAMERA_SWITCHED', (data) => {
            console.log('App: Camera switched to', data.label);
        });

        this.eventBus.on('CAMERA_STOPPED', () => {
            console.log('App: Camera stopped.');
            this.apriltagDetector.stop();
        });

        this.eventBus.on('CAMERA_ERROR', (data) => {
            console.error('App: Camera error.', data.type, data.error?.message);
        });

        this.eventBus.on('CAMERA_DISCONNECTED', (data) => {
            console.warn('App: Camera disconnected.', data.deviceId);
        });

        this.eventBus.on('TAG_DETECTED', (data) => {
            console.log('App: Tag detected — ID:', data.tagId, 'confidence:', data.confidence?.toFixed(3));
        });

        this.eventBus.on('TAG_UPDATED', (data) => {
            if (data.age % 60 === 0) {
                console.log('App: Tag updated — ID:', data.tagId, 'age:', data.age);
            }
        });

        this.eventBus.on('TAG_LOST', (data) => {
            console.log('App: Tag lost — ID:', data.tagId);
        });

        this.eventBus.on('TRACKING_STARTED', () => {
            console.log('App: Tracking started.');
        });

        this.eventBus.on('TRACKING_STOPPED', () => {
            console.log('App: Tracking stopped.');
        });

        this.eventBus.on('TRACKING_ERROR', (data) => {
            console.error('App: Tracking error.', data.error?.message);
        });

        this.eventBus.on('OBJECT_ADDED', (data) => {
            console.log('App: Tracked object registered — Tag ID:', data.tagId);
        });

        this.eventBus.on('OBJECT_LOST', (data) => {
            console.log('App: Tracked object lost — Tag ID:', data.tagId, 'reason:', data.reason);
            if (data.reason === 'lost') {
                this.trackerManager.unregister(data.tagId);
                const activeAnchors = this.anchorManager?.getAllAnchors() || [];
                if (activeAnchors.length === 0) {
                    this.formulaHUD?.detach();
                }
            }
        });

        this.eventBus.on('OBJECT_REMOVED', (data) => {
            console.log('App: Tracked object removed — Tag ID:', data.tagId);
            const activeAnchors = this.anchorManager?.getAllAnchors() || [];
            if (activeAnchors.length === 0) {
                this.formulaHUD?.detach();
            }
        });

        this.eventBus.on('ANCHOR_CREATED', async ({ tagId, anchor }) => {
            console.log('[APP] received tagId =', tagId);
            console.log(`App: Anchor created — Tag ID ${tagId}`);
            const currentLesson = this.lessonManager?.getCurrentLesson();
            const lessonInstance = currentLesson?.instance;
            const isSupportedByLesson = currentLesson && currentLesson.active && lessonInstance && typeof lessonInstance.isSupportedTag === 'function'
                ? lessonInstance.isSupportedTag(tagId)
                : false;

            if (!isSupportedByLesson) {
                this._attachShapeToAnchor(tagId, anchor);
            } else {
                console.log(`App: Tag ID ${tagId} is owned by active lesson "${currentLesson.id}". App fallback shape skipped.`);
            }
        });

        this.eventBus.on('ANCHOR_REMOVED', ({ tagId }) => {
            console.log(`App: Anchor removed for Tag ID ${tagId}`);
            const activeAnchors = this.anchorManager?.getAllAnchors() || [];
            if (activeAnchors.length === 0) {
                this.formulaHUD?.detach();
            }
        });

        this.eventBus.on('SCENE_READY', async (data) => {
            console.log('App: Scene ready —', data.width + 'x' + data.height);
            this.anchorManager.initialize(data.scene);
            this.objectLoader.initialize(data.renderer);

            this.interactionSystem.initialize({
                scene: data.scene,
                camera: data.camera,
                renderer: data.renderer,
                eventBus: this.eventBus,
                trackerManager: this.trackerManager,
                anchorManager: this.anchorManager,
            });
            this.interactionSystem.activate();

            this.lessonManager.initialize({
                scene: data.scene,
                camera: data.camera,
                renderer: data.renderer,
                eventBus: this.eventBus,
                trackerManager: this.trackerManager,
                anchorManager: this.anchorManager,
                objectLoader: this.objectLoader,
                debugPanel: this.debugPanel,
                app: this,
                formulaHUD: this.formulaHUD,
            });
            console.log("App: Ready for multi-shape 3D WebAR tracking.");

            // Build NCERT Educational Activity Selector Bar and Global Fold Control Bar
            this._buildShapeSelectorUI();
            this._mountGlobalFoldUI();
            AprilTagMarkerModal.mountTopRightButton();

            // Activate initial lesson specified via URL param ?lesson or ?shape (defaults to 'cube')
            const urlParams = new URLSearchParams(window.location.search);
            const targetLesson = urlParams.get('lesson') || urlParams.get('shape') || 'cube';
            try {
                await this.lessonManager.activateLesson(targetLesson);
            } catch (e) {
                console.warn(`App: Initial lesson auto-activation for "${targetLesson}" failed, falling back to cube:`, e);
                await this.lessonManager.activateLesson('cube');
            }

            const lighting = new Lighting(data.scene);
            lighting.init();
        });

        // ── Expose app for DevTools inspection ──
        window.__app = this;

        this.eventBus.on('RENDER_STARTED', () => {
            console.log('App: Render loop started.');
        });

        this.eventBus.on('RENDER_STOPPED', () => {
            console.log('App: Render loop stopped.');
        });

        this.eventBus.on('GEOMETRY_ELEMENT_SELECTED', (data) => {
            if (this.formulaHUD) {
                this.formulaHUD.setSelectedElement(data.type, data.index, data.total);
            }
        });

        this.eventBus.on('GEOMETRY_ELEMENT_DESELECTED', () => {
            if (this.formulaHUD) {
                this.formulaHUD.clearSelectedElement();
            }
        });

        this.eventBus.on('FOLD_PROGRESS_CHANGED', ({ progress }) => {
            this._applyGlobalFoldProgress(progress);
        });

        this.eventBus.on('RENDER_FRAME', (data) => {
            this.trackerManager.update();
            if (this.formulaHUD && typeof this.formulaHUD.updateFrame === 'function') {
                this.formulaHUD.updateFrame(this.sceneManager.getCamera());
            }

            if (this._globalAutoAnimate) {
                const dt = (data?.deltaTime || 16.6) / 1000;
                this._globalAnimTime += dt * 1.2;
                this._globalFoldProgress = (Math.sin(this._globalAnimTime) + 1) / 2;

                const slider = this._globalFoldUIEl?.querySelector('#slider-global-fold');
                if (slider) slider.value = this._globalFoldProgress;
                const txt = this._globalFoldUIEl?.querySelector('#txt-global-fold-val');
                if (txt) txt.textContent = `${Math.round(this._globalFoldProgress * 100)}%`;

                this._applyGlobalFoldProgress(this._globalFoldProgress);
            }
        });
    }

    /**
     * Creates a standalone holographic cube group with cyan glass material,
     * glowing edge wireframe, and red corner spheres (8 vertices).
     *
     * @param {THREE.BoxGeometry} geometry
     * @returns {THREE.Group}
     * @private
     */
    _createHolographicCube(geometry) {
        const group = new THREE.Group();
        group.name = 'holographic-cube';

        geometry.computeBoundingBox();

        const holoMat = new THREE.MeshPhysicalMaterial({
            color: 0x00f3ff,
            transparent: true,
            opacity: 0.65,
            metalness: 0.1,
            roughness: 0.2,
            clearcoat: 0.3,
            clearcoatRoughness: 0.25,
            envMapIntensity: 1.0,
            side: THREE.DoubleSide,
            depthWrite: false,
        });
        holoMat.renderOrder = 1;

        const mesh = new THREE.Mesh(geometry, holoMat);
        group.add(mesh);

        const edgeMat = new THREE.LineBasicMaterial({
            color: 0x00f3ff,
            transparent: true,
            opacity: 0.9,
        });
        edgeMat.depthWrite = false;
        edgeMat.renderOrder = 2;

        const edges = new THREE.EdgesGeometry(geometry);
        const wireframe = new THREE.LineSegments(edges, edgeMat);
        mesh.add(wireframe);

        // Red spheres at each of the 8 bounding-box corners
        const bb = geometry.boundingBox;
        if (bb) {
            const { min, max } = bb;
            const corners = [
                [min.x, min.y, min.z], [max.x, min.y, min.z],
                [min.x, max.y, min.z], [max.x, max.y, min.z],
                [min.x, min.y, max.z], [max.x, min.y, max.z],
                [min.x, max.y, max.z], [max.x, max.y, max.z],
            ];

            const sphereMat = new THREE.MeshBasicMaterial({ color: 0xff0033 });
            sphereMat.depthWrite = false;
            sphereMat.renderOrder = 3;

            const sphereGeo = new THREE.SphereGeometry(0.005, 12, 12);
            for (const pos of corners) {
                const sphere = new THREE.Mesh(sphereGeo, sphereMat);
                sphere.position.set(pos[0], pos[1], pos[2]);
                mesh.add(sphere);
            }
        }

        return group;
    }

    /**
     * Creates a standalone holographic tetrahedron (4-sided triangular pyramid)
     * with cyan glass material, glowing edge wireframe, and red vertex spheres.
     * Used as the instant-visibility model when an AprilTag is detected.
     *
     * @param {number} radius - Radius of the TetrahedronGeometry.
     * @returns {THREE.Group}
     * @private
     */
    _createHolographicTetrahedron(radius) {
        const group = new THREE.Group();
        group.name = 'holographic-tetrahedron';

        const geo = new THREE.TetrahedronGeometry(radius);

        const holoMat = new THREE.MeshPhysicalMaterial({
            color: 0x00f3ff,
            transparent: true,
            opacity: 0.65,
            metalness: 0.1,
            roughness: 0.2,
            clearcoat: 0.3,
            clearcoatRoughness: 0.25,
            envMapIntensity: 1.0,
            side: THREE.DoubleSide,
            depthWrite: false,
        });
        holoMat.renderOrder = 1;

        const mesh = new THREE.Mesh(geo, holoMat);
        group.add(mesh);

        // Cyan edge wireframe
        const edgeMat = new THREE.LineBasicMaterial({
            color: 0x00f3ff,
            transparent: true,
            opacity: 0.9,
        });
        edgeMat.depthWrite = false;
        edgeMat.renderOrder = 2;

        const edges = new THREE.EdgesGeometry(geo);
        const wireframe = new THREE.LineSegments(edges, edgeMat);
        mesh.add(wireframe);

        // Red spheres at each of the 4 vertices (from geometry position attribute)
        const sphereMat = new THREE.MeshBasicMaterial({ color: 0xff0033 });
        sphereMat.depthWrite = false;
        sphereMat.renderOrder = 3;

        const sphereGeo = new THREE.SphereGeometry(0.005, 12, 12);
        const posAttr = geo.getAttribute('position');
        const seen = new Set();
        for (let i = 0; i < posAttr.count; i++) {
            const key = `${posAttr.getX(i).toFixed(4)},${posAttr.getY(i).toFixed(4)},${posAttr.getZ(i).toFixed(4)}`;
            if (seen.has(key)) continue;
            seen.add(key);
            const sphere = new THREE.Mesh(sphereGeo, sphereMat);
            sphere.position.set(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
            mesh.add(sphere);
        }

        return group;
    }

    /**
     * Creates a generic 3D holographic shape with physical cyan glass material,
     * glowing cyan edge wireframe, and red vertex spheres.
     *
     * @param {THREE.BufferGeometry} geometry
     * @param {string} shapeName
     * @returns {THREE.Group}
     * @private
     */
    _createHolographicShape(geometry, shapeName = 'shape') {
        const group = new THREE.Group();
        group.name = `holographic-${shapeName}`;

        geometry.computeBoundingBox();

        const holoMat = new THREE.MeshPhysicalMaterial({
            color: 0x00f3ff,
            transparent: true,
            opacity: 0.65,
            metalness: 0.1,
            roughness: 0.2,
            clearcoat: 0.3,
            clearcoatRoughness: 0.25,
            envMapIntensity: 1.0,
            side: THREE.DoubleSide,
            depthWrite: false,
        });
        holoMat.renderOrder = 1;

        const mesh = new THREE.Mesh(geometry, holoMat);
        group.add(mesh);

        const edgeMat = new THREE.LineBasicMaterial({
            color: 0x00f3ff,
            transparent: true,
            opacity: 0.9,
        });
        edgeMat.depthWrite = false;
        edgeMat.renderOrder = 2;

        const edges = new THREE.EdgesGeometry(geometry);
        const wireframe = new THREE.LineSegments(edges, edgeMat);
        mesh.add(wireframe);

        // Accent spheres at geometry vertices
        const sphereMat = new THREE.MeshBasicMaterial({ color: 0xff0033 });
        sphereMat.depthWrite = false;
        sphereMat.renderOrder = 3;
        const sphereGeo = new THREE.SphereGeometry(0.004, 10, 10);

        const posAttr = geometry.getAttribute('position');
        if (posAttr && posAttr.count <= 60) {
            const seen = new Set();
            for (let i = 0; i < posAttr.count; i++) {
                const key = `${posAttr.getX(i).toFixed(3)},${posAttr.getY(i).toFixed(3)},${posAttr.getZ(i).toFixed(3)}`;
                if (seen.has(key)) continue;
                seen.add(key);
                const sphere = new THREE.Mesh(sphereGeo, sphereMat);
                sphere.position.set(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
                mesh.add(sphere);
            }
        }

        return group;
    }

    /**
     * Attaches a 3D Holographic shape to an anchor.
     * Uses overrideShapeId if specified, otherwise maps from tagId.
     *
     * @param {number} tagId
     * @param {THREE.Object3D} anchor
     * @param {number|null} [overrideShapeId=null]
     * @private
     */
    _attachShapeToAnchor(tagId, anchor, overrideShapeId = null) {
        if (!anchor) return;

        // PART 3 GUARANTEE: Prevent duplicate models. If tag is owned by active lesson or anchor already has a lesson model, skip App fallback attachment.
        const currentLesson = this.lessonManager?.getCurrentLesson();
        if (currentLesson && currentLesson.active && currentLesson.instance?.isSupportedTag?.(tagId)) {
            console.log(`App._attachShapeToAnchor: Tag #${tagId} is owned by active lesson "${currentLesson.id}". Fallback model skipped.`);
            return;
        }

        const hasLessonModel = anchor.children.some(c =>
            c.name.startsWith('net-assembly-') ||
            c.name.startsWith('cube-model-') ||
            c.name.startsWith('tetrahedron-model-') ||
            c.name.startsWith('glb-')
        );
        if (hasLessonModel) {
            console.log(`App._attachShapeToAnchor: Anchor #${tagId} already contains lesson 3D model. Fallback model skipped.`);
            return;
        }

        const id = overrideShapeId !== null && overrideShapeId !== undefined
            ? Number(overrideShapeId)
            : Number(tagId);

        const shapeName = getShapeNameForTagId(id);
        console.log('[APP] shapeName =', shapeName);
        console.log('[APP] creating shapeId =', id);

        while (anchor.children.length > 0) {
            const child = anchor.children[0];
            anchor.remove(child);
        }

        let controller = null;
        if (id === 1 || id === -1) {
            controller = new UnfoldableMeshController(CubeNetConfig);
        } else {
            controller = ShapeNetFactory.createNetController(id, 0.08);
        }

        const shape = controller.getGroup();
        this._activeControllers.set(id, controller);

        if (id === 10) {
            console.log('[APP]', {
                tagId: 10,
                shapeName,
                controllerCreated: !!controller,
                groupVisible: shape?.visible,
                childCount: shape?.children?.length,
            });
        }

        if (controller && typeof controller.setFoldProgress === 'function') {
            controller.setFoldProgress(this._globalFoldProgress);
        }

        shape.name = `shape-model-${id}`;
        shape.scale.setScalar(0.85);
        shape.visible = true;

        anchor.add(shape);
        this.formulaHUD.attachToAnchor(anchor, shapeName);
        console.log(`App: Attached 3D Holographic shape "${shape.name}" (${shapeName}) with AR Floating Info Panel to Tag #${tagId}`);
    }

    _create3DLabelsForShape(shapeType) {
        const group = new THREE.Group();
        group.name = 'shape-3d-formula-labels';

        let title = '';
        let lines = [];

        if (shapeType === 'cube' || shapeType === 'fused-cube' || shapeType === '1') {
            title = '🧊 3D Cube Geometry';
            lines = [
                { text: 'Faces (F): 6  |  Edges (E): 12  |  Vertices (V): 8', color: '#38bdf8' },
                { text: 'Euler\'s Law: F + V - E = 6 + 8 - 12 = 2', color: '#10b981' },
                { text: 'Volume (V) = a³  |  Surface Area (SA) = 6a²', color: '#fbbf24' }
            ];
        } else if (shapeType === 'cuboid' || shapeType === '10') {
            title = '📦 3D Cuboid (Rectangular Prism)';
            lines = [
                { text: 'Faces (F): 6  |  Edges (E): 12  |  Vertices (V): 8', color: '#38bdf8' },
                { text: 'Euler\'s Law: F + V - E = 6 + 8 - 12 = 2', color: '#10b981' },
                { text: 'Volume (V) = L × W × H  |  SA = 2(LW + WH + HL)', color: '#fbbf24' }
            ];
        } else if (shapeType === 'prism' || shapeType === 'triangular-prism' || shapeType === '11') {
            title = '🔺 3D Triangular Prism';
            lines = [
                { text: 'Faces (F): 5 (2 Δ + 3 ▭) | Edges: 9 | Vertices: 6', color: '#38bdf8' },
                { text: 'Euler\'s Law: F + V - E = 5 + 6 - 9 = 2', color: '#10b981' },
                { text: 'Volume (V) = (1/2) × b × h × L', color: '#fbbf24' }
            ];
        } else if (shapeType === 'tetrahedron' || shapeType === '0' || shapeType === '42') {
            title = '🔺 3D Triangular Pyramid (Tetrahedron)';
            lines = [
                { text: 'Faces (F): 4  |  Edges (E): 6  |  Vertices (V): 4', color: '#38bdf8' },
                { text: 'Euler\'s Law: F + V - E = 4 + 4 - 6 = 2', color: '#10b981' },
                { text: 'Volume = (1/3) × Base Area × h  |  SA = √3a²', color: '#fbbf24' }
            ];
        } else if (shapeType === 'pyramid' || shapeType === '5') {
            title = '⛺ 3D Square Pyramid';
            lines = [
                { text: 'Faces (F): 5 (1 square + 4 Δ) | Edges: 8 | Vertices: 5', color: '#38bdf8' },
                { text: 'Euler\'s Law: F + V - E = 5 + 5 - 8 = 2', color: '#10b981' },
                { text: 'Volume (V) = (1/3) × a² × h', color: '#fbbf24' }
            ];
        } else if (shapeType === 'octahedron' || shapeType === '6') {
            title = '💎 3D Regular Octahedron';
            lines = [
                { text: 'Faces (F): 8  |  Edges (E): 12  |  Vertices (V): 6', color: '#38bdf8' },
                { text: 'Euler\'s Law: F + V - E = 8 + 6 - 12 = 2', color: '#10b981' },
                { text: 'Volume = (√2 / 3) × a³  |  SA = 2√3a²', color: '#fbbf24' }
            ];
        } else if (shapeType === 'dodecahedron' || shapeType === '7') {
            title = '⚽ 3D Regular Dodecahedron';
            lines = [
                { text: 'Faces (F): 12 (pentagons) | Edges: 30 | Vertices: 20', color: '#38bdf8' },
                { text: 'Euler\'s Law: F + V - E = 12 + 20 - 30 = 2', color: '#10b981' },
                { text: 'Volume = ((15 + 7√5) / 4) × a³', color: '#fbbf24' }
            ];
        } else if (shapeType === 'icosahedron' || shapeType === '8') {
            title = '⭐️ 3D Regular Icosahedron';
            lines = [
                { text: 'Faces (F): 20 (triangles) | Edges: 30 | Vertices: 12', color: '#38bdf8' },
                { text: 'Euler\'s Law: F + V - E = 20 + 12 - 30 = 2', color: '#10b981' },
                { text: 'Volume = (5(3 + √5) / 12) × a³  |  SA = 5√3a²', color: '#fbbf24' }
            ];
        } else if (shapeType === 'cylinder' || shapeType === '3') {
            title = '🛢️ 3D Cylinder (Curved Solid)';
            lines = [
                { text: 'Faces: 3 (2 bases + 1 curved) | Edges: 2 | Vertices: 0', color: '#38bdf8' },
                { text: 'Euler\'s Formula: F + V - E = 1 ≠ 2 (Curved Solid)', color: '#ef4444' },
                { text: 'Volume (V) = πr²h  |  Total SA = 2πr(r + h)', color: '#fbbf24' }
            ];
        } else if (shapeType === 'cone' || shapeType === '4') {
            title = '📐 3D Right Circular Cone (Curved Solid)';
            lines = [
                { text: 'Faces: 2 (1 base + 1 curved) | Edges: 1 | Vertices: 1', color: '#38bdf8' },
                { text: 'Euler\'s Formula: Not for curved solids', color: '#fbbf24' },
                { text: 'Volume (V) = (1/3)πr²h  |  Curved SA = πrl', color: '#f472b6' }
            ];
        } else if (shapeType === 'sphere' || shapeType === '2') {
            title = '🔮 3D Sphere (Curved Solid)';
            lines = [
                { text: 'Faces: 1 (curved surface) | Edges: 0 | Vertices: 0', color: '#38bdf8' },
                { text: 'Volume (V) = (4/3)πr³  |  Surface Area = 4πr²', color: '#fbbf24' }
            ];
        } else {
            title = `✨ 3D ${shapeType.toUpperCase()} Geometry`;
            lines = [
                { text: 'Euler\'s Polyhedron Law: F + V - E = 2', color: '#10b981' }
            ];
        }

        const sprite = this._makeCardSprite(title, lines);
        sprite.position.set(0, 0.22, 0); // Position neatly above 3D model
        group.add(sprite);

        return group;
    }

    _makeCardSprite(title, lines) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const titleFontSize = 26;
        const lineFontSize = 20;

        ctx.font = `bold ${titleFontSize}px system-ui, -apple-system, sans-serif`;
        let maxW = ctx.measureText(title).width;

        ctx.font = `500 ${lineFontSize}px system-ui, -apple-system, sans-serif`;
        for (const l of lines) {
            const w = ctx.measureText(l.text).width;
            if (w > maxW) maxW = w;
        }

        const padX = 24;
        const padY = 16;
        const cardW = Math.ceil(maxW + padX * 2);
        const cardH = Math.ceil(padY * 2 + titleFontSize + 12 + lines.length * (lineFontSize + 8));

        // 2x Super-sampling for high DPI 3D text crispness
        canvas.width = cardW * 2;
        canvas.height = cardH * 2;
        ctx.scale(2, 2);

        // Glassmorphic background card
        ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(1, 1, cardW - 2, cardH - 2, 14);
        ctx.fill();
        ctx.stroke();

        // Draw Title Header
        ctx.font = `bold ${titleFontSize}px system-ui, -apple-system, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(title, cardW / 2, padY);

        // Draw Divider Line
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padX, padY + titleFontSize + 8);
        ctx.lineTo(cardW - padX, padY + titleFontSize + 8);
        ctx.stroke();

        // Draw Body Lines
        let currentY = padY + titleFontSize + 16;
        ctx.font = `600 ${lineFontSize}px system-ui, -apple-system, sans-serif`;

        for (const l of lines) {
            ctx.fillStyle = l.color || '#38bdf8';
            ctx.fillText(l.text, cardW / 2, currentY);
            currentY += lineFontSize + 8;
        }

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
        const aspect = cardW / cardH;
        const scaleY = 0.11;
        const scaleX = scaleY * aspect;
        sprite.scale.set(scaleX, scaleY, 1);

        return sprite;
    }

    _mountGlobalFoldUI() {
        if (typeof document === 'undefined' || this._globalFoldUIEl) return;

        if (!document.getElementById('global-fold-ui-styles')) {
            const style = document.createElement('style');
            style.id = 'global-fold-ui-styles';
            style.textContent = `
                #global-fold-control-bar {
                    position: fixed;
                    bottom: 24px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: rgba(15, 23, 42, 0.94);
                    border: 1px solid rgba(59, 130, 246, 0.6);
                    border-radius: 12px;
                    padding: 8px 16px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    color: #f8fafc;
                    font-family: system-ui, -apple-system, sans-serif;
                    z-index: 99999;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.6);
                    backdrop-filter: blur(10px);
                }
                .global-fold-btn {
                    background: #2563eb;
                    border: none;
                    border-radius: 6px;
                    color: #fff;
                    font-weight: 700;
                    padding: 6px 12px;
                    cursor: pointer;
                    font-size: 12px;
                }
                .global-fold-btn:hover { background: #1d4ed8; }
            `;
            document.head.appendChild(style);
        }

        this._globalFoldUIEl = document.createElement('div');
        this._globalFoldUIEl.id = 'global-fold-control-bar';
        this._globalFoldUIEl.innerHTML = `
            <span style="font-size: 13px; font-weight: 700; color: #38bdf8; display: flex; align-items: center; gap: 4px;">📐 3D Net Fold/Unfold:</span>
            <button class="global-fold-btn" id="btn-global-autofold">${this._globalAutoAnimate ? '⏸️ Pause' : '▶️ Auto-Fold'}</button>
            <input type="range" id="slider-global-fold" min="0" max="1" step="0.01" value="${this._globalFoldProgress}" style="width: 140px; cursor: pointer;">
            <span id="txt-global-fold-val" style="font-size: 12px; font-weight: 700; color: #10b981; min-width: 38px;">${Math.round(this._globalFoldProgress * 100)}%</span>
        `;
        document.body.appendChild(this._globalFoldUIEl);

        const btnAuto = this._globalFoldUIEl.querySelector('#btn-global-autofold');
        const slFold = this._globalFoldUIEl.querySelector('#slider-global-fold');

        if (btnAuto) {
            btnAuto.addEventListener('click', () => {
                this._globalAutoAnimate = !this._globalAutoAnimate;
                btnAuto.textContent = this._globalAutoAnimate ? '⏸️ Pause' : '▶️ Auto-Fold';
            });
        }
        if (slFold) {
            slFold.addEventListener('input', (e) => {
                this._globalAutoAnimate = false;
                if (btnAuto) btnAuto.textContent = '▶️ Auto-Fold';
                this._globalFoldProgress = parseFloat(e.target.value);
                const txt = this._globalFoldUIEl.querySelector('#txt-global-fold-val');
                if (txt) txt.textContent = `${Math.round(this._globalFoldProgress * 100)}%`;
                this._applyGlobalFoldProgress(this._globalFoldProgress);
            });
        }
    }

    _applyGlobalFoldProgress(progress) {
        for (const ctrl of this._activeControllers.values()) {
            if (ctrl && typeof ctrl.setFoldProgress === 'function') {
                ctrl.setFoldProgress(progress);
            }
        }

        const currentLesson = this.lessonManager?.getCurrentLesson();
        if (currentLesson && currentLesson.active && currentLesson.instance) {
            const inst = currentLesson.instance.rawInstance || currentLesson.instance;
            if (typeof inst._updateHingeRotations === 'function') {
                inst._foldProgress = progress;
                inst._updateHingeRotations(progress);
            }
        }
    }

    /**
     * LEGACY FALLBACK ONLY: Retained for unowned standalone fallback shapes.
     * Never called for markers owned by an active lesson.
     */
    _createCustomUnfoldableController(id, size = 0.08) {
        const group = new THREE.Group();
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
        const sphereGeo = new THREE.SphereGeometry(0.005, 12, 12);

        const hinges = [];

        if (id === 3) {
            // Cylinder Net (Side Sheet + 2 Circle Caps)
            const h = size * 1.2;
            const r = size * 0.45;
            const w = 2 * Math.PI * r;

            const sheetGeo = new THREE.PlaneGeometry(w, h);
            const sheetMesh = new THREE.Mesh(sheetGeo, holoMat);
            sheetMesh.rotation.x = -Math.PI / 2;
            group.add(sheetMesh);
            sheetMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(sheetGeo), edgeMat));

            const capGeo = new THREE.CircleGeometry(r, 24);

            const topHinge = new THREE.Group();
            topHinge.position.set(0, 0, -h / 2);
            const topMesh = new THREE.Mesh(capGeo, holoMat);
            topMesh.rotation.x = -Math.PI / 2;
            topMesh.position.set(0, 0, -r);
            topHinge.add(topMesh);
            topMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(capGeo), edgeMat));
            group.add(topHinge);
            hinges.push({ group: topHinge, axis: new THREE.Vector3(1, 0, 0), dir: -1, maxAngle: Math.PI / 2 });

            const botHinge = new THREE.Group();
            botHinge.position.set(0, 0, h / 2);
            const botMesh = new THREE.Mesh(capGeo, holoMat);
            botMesh.rotation.x = -Math.PI / 2;
            botMesh.position.set(0, 0, r);
            botHinge.add(botMesh);
            botMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(capGeo), edgeMat));
            group.add(botHinge);
            hinges.push({ group: botHinge, axis: new THREE.Vector3(1, 0, 0), dir: 1, maxAngle: Math.PI / 2 });

        } else if (id === 4) {
            // Cone Net (Sector Sheet + 1 Base Cap)
            const r = size * 0.45;
            const slantH = size * 1.1;

            const sectorGeo = new THREE.CircleGeometry(slantH, 24, 0, Math.PI * 1.2);
            const sectorMesh = new THREE.Mesh(sectorGeo, holoMat);
            sectorMesh.rotation.x = -Math.PI / 2;
            group.add(sectorMesh);
            sectorMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(sectorGeo), edgeMat));

            const capGeo = new THREE.CircleGeometry(r, 24);
            const baseHinge = new THREE.Group();
            baseHinge.position.set(0, 0, slantH);
            const baseMesh = new THREE.Mesh(capGeo, holoMat);
            baseMesh.rotation.x = -Math.PI / 2;
            baseMesh.position.set(0, 0, r);
            baseHinge.add(baseMesh);
            baseMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(capGeo), edgeMat));
            group.add(baseHinge);
            hinges.push({ group: baseHinge, axis: new THREE.Vector3(1, 0, 0), dir: 1, maxAngle: Math.PI / 2 });

        } else if (id === 6 || id === 7 || id === 8) {
            // Polyhedra Nets (Octahedron, Dodecahedron, Icosahedron)
            const numSides = id === 7 ? 5 : 3;
            const maxFold = id === 6 ? 1.09 : (id === 7 ? 1.16 : 1.38);

            const baseGeo = new THREE.CircleGeometry(size * 0.6, numSides);
            const baseMesh = new THREE.Mesh(baseGeo, holoMat);
            baseMesh.rotation.x = -Math.PI / 2;
            group.add(baseMesh);
            baseMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo), edgeMat));

            const sideGeo = new THREE.ConeGeometry(size * 0.6, size * 0.9, numSides);
            sideGeo.rotateX(-Math.PI / 2);

            for (let i = 0; i < numSides; i++) {
                const hinge = new THREE.Group();
                const angle = (i * Math.PI * 2) / numSides;
                hinge.rotation.y = angle;
                hinge.position.set(
                    (size * 0.3) * Math.sin(angle),
                    0,
                    (size * 0.3) * Math.cos(angle)
                );

                const sideMesh = new THREE.Mesh(sideGeo, holoMat);
                sideMesh.position.set(0, 0, size * 0.45);
                hinge.add(sideMesh);
                sideMesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(sideGeo), edgeMat));

                for (let v = 0; v < numSides; v++) {
                    const sph = new THREE.Mesh(sphereGeo, sphereMat);
                    const a = (v * Math.PI * 2) / numSides;
                    sph.position.set((size * 0.25) * Math.cos(a), (size * 0.25) * Math.sin(a), 0);
                    sideMesh.add(sph);
                }

                group.add(hinge);
                hinges.push({ group: hinge, axis: new THREE.Vector3(1, 0, 0), dir: 1, maxAngle: maxFold });
            }
        }

        return {
            getGroup: () => group,
            setFoldProgress: (t) => {
                const progress = Math.max(0, Math.min(1, t));
                for (const h of hinges) {
                    const foldAngle = (1 - progress) * h.maxAngle * h.dir;
                    const q = new THREE.Quaternion().setFromAxisAngle(h.axis, foldAngle);
                    h.group.quaternion.copy(q);
                }
            }
        };
    }

    _buildShapeSelectorUI() {
        const container = document.getElementById('ui-container');
        if (!container) return;
        const existing = container.querySelector('.shape-selector-bar');
        if (existing) existing.remove();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new App();
});
