import{i as e,n as t,r as n,t as r}from"./index-DSOPPX9k.js";var i={id:`net_folding`,title:`3D Net Folding & Unfolding (NCERT Activity)`,category:`3D Geometry`,description:`Interactive AR visualization demonstrating how 2D flat cardboard nets fold into 3D solids (Tetrahedron, Cube, Cuboid, Pyramids, Prism, Cylinder, Cone) with Euler's Formula (F + V - E = 2).`,supportedMarkerIds:[0,1,3,4,5,6,7,8,10,11,42,99,-1],defaultDimensions:{size:.08}},a=class{constructor(){this._context=null,this._active=!1,this._config=i,this._activeAnchors=new Map,this._activeControllers=new Map,this._userSelectedShape=null,this._foldProgress=0,this._autoAnimate=!1,this._animTime=0,this._uiCardEl=null,this._formulaHUD=new r,this._listeners=[]}async initialize(e){this._context=e,console.log(`NetFoldingLesson: Initialized with engine context.`)}getMetadata(){return this._config}async activate(){if(this._active)return;this._active=!0,console.log(`NetFoldingLesson: Activating...`),this._mountUI(),this._formulaHUD.mount((e,t)=>{let n=1.5;t.a?n=t.a/10*1.5:t.r?n=t.r/5*1.5:t.L&&(n=t.L/10*1.5);for(let e of this._activeAnchors.values()){let t=e.getObjectByName(`net-assembly-${e.tagId||``}`)||e.children[0];t&&t.scale.setScalar(Math.max(.4,Math.min(4,n)))}}),this._subscribeEvents();let e=this._context?.anchorManager?.getAllAnchors()||[];for(let t of e)this._isSupportedTag(t.tagId)&&await this._attachToAnchor(t.tagId,t.anchor)}async deactivate(){this._active&&=(console.log(`NetFoldingLesson: Deactivating...`),this._formulaHUD.unmount(),this._unmountUI(),this._unsubscribeEvents(),this._detachFromAllAnchors(),!1)}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log(`NetFoldingLesson: Disposed.`)}_getShapeForTag(e){if(this._userSelectedShape)return this._userSelectedShape;switch(Number(e)){case 0:case 42:case 99:return`tetrahedron`;case 1:case-1:return`cube`;case 2:return`sphere`;case 3:return`cylinder`;case 4:return`cone`;case 5:return`pyramid`;case 6:return`octahedron`;case 7:return`dodecahedron`;case 8:return`icosahedron`;case 10:return`cuboid`;case 11:return`prism`;default:return`tetrahedron`}}_mapShapeToId(e){switch(e){case`tetrahedron`:return 0;case`cube`:return 1;case`sphere`:return 2;case`cylinder`:return 3;case`cone`:return 4;case`pyramid`:case`square-pyramid`:return 5;case`octahedron`:return 6;case`dodecahedron`:return 7;case`icosahedron`:return 8;case`cuboid`:return 10;case`prism`:case`triangular-prism`:return 11;default:return 0}}_buildNetMesh(r,i){let a=this._mapShapeToId(i),o=null;o=i===`cube`||a===1?new e(n):t.createNetController(a,.08),o.setFoldProgress(this._foldProgress),this._activeControllers.set(r,o);let s=o.getGroup();return s.name=`net-assembly-${r}`,s}_mountUI(){if(!(typeof document>`u`||this._uiCardEl)){if(!document.getElementById(`net-folding-control-styles`)){let e=document.createElement(`style`);e.id=`net-folding-control-styles`,e.textContent=`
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
            `,document.head.appendChild(e)}this._uiCardEl=document.createElement(`div`),this._uiCardEl.id=`net-folding-control-bar`,this._renderUIContent(),document.body.appendChild(this._uiCardEl),this._bindUIEvents()}}_renderUIContent(){if(!this._uiCardEl)return;let e=this._userSelectedShape||`auto`;this._uiCardEl.innerHTML=`
            <select class="net-ctrl-select" id="select-net-shape">
                <option value="auto" ${e===`auto`?`selected`:``}>⚡ Auto (Match Marker Tag)</option>
                <option value="tetrahedron" ${e===`tetrahedron`?`selected`:``}>Tetrahedron Net (4 Faces)</option>
                <option value="cube" ${e===`cube`?`selected`:``}>Cube Net (6 Faces)</option>
                <option value="pyramid" ${e===`pyramid`?`selected`:``}>Square Pyramid Net (5 Faces)</option>
                <option value="cuboid" ${e===`cuboid`?`selected`:``}>Cuboid Net (6 Faces)</option>
                <option value="prism" ${e===`prism`?`selected`:``}>Triangular Prism Net (5 Faces)</option>
                <option value="octahedron" ${e===`octahedron`?`selected`:``}>Octahedron Net (8 Faces)</option>
                <option value="dodecahedron" ${e===`dodecahedron`?`selected`:``}>Dodecahedron Net (12 Faces)</option>
                <option value="icosahedron" ${e===`icosahedron`?`selected`:``}>Icosahedron Net (20 Faces)</option>
                <option value="cylinder" ${e===`cylinder`?`selected`:``}>Cylinder Net (3 Faces)</option>
                <option value="cone" ${e===`cone`?`selected`:``}>Cone Net (2 Faces)</option>
            </select>
            <button class="net-ctrl-btn" id="btn-toggle-anim">${this._autoAnimate?`⏸️ Pause Auto-Fold`:`▶️ Auto-Fold`}</button>
            <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 12px; color: #94a3b8;">Fold:</span>
                <input type="range" id="slider-net-fold" min="0" max="1" step="0.01" value="${this._foldProgress}" style="width: 120px;">
                <span style="font-size: 12px; font-weight: 700; color: #38bdf8;" id="txt-fold-val">${Math.round(this._foldProgress*100)}%</span>
            </div>
        `}_bindUIEvents(){if(!this._uiCardEl)return;let e=this._uiCardEl.querySelector(`#select-net-shape`),t=this._uiCardEl.querySelector(`#btn-toggle-anim`),n=this._uiCardEl.querySelector(`#slider-net-fold`);e&&e.addEventListener(`change`,e=>{this._userSelectedShape=e.target.value===`auto`?null:e.target.value,this._updateAllAnchors()}),t&&t.addEventListener(`click`,()=>{this._autoAnimate=!this._autoAnimate,this._renderUIContent(),this._bindUIEvents()}),n&&n.addEventListener(`input`,e=>{this._autoAnimate=!1,this._foldProgress=parseFloat(e.target.value);let t=this._uiCardEl.querySelector(`#txt-fold-val`);t&&(t.textContent=`${Math.round(this._foldProgress*100)}%`),this._updateHingeRotations(this._foldProgress),this._context?.eventBus&&this._context.eventBus.emit(`FOLD_PROGRESS_CHANGED`,{progress:this._foldProgress})})}_unmountUI(){this._uiCardEl&&=(this._uiCardEl.parentNode&&this._uiCardEl.parentNode.removeChild(this._uiCardEl),null)}async _attachToAnchor(e,t){if(!t)return;this._detachFromAnchor(e);let n=this._getShapeForTag(e),r=this._buildNetMesh(e,n);r.scale.setScalar(.85),t.add(r),this._activeAnchors.set(e,t),this._formulaHUD.attachToAnchor(t,n),this._updateHingeRotations(this._foldProgress)}_detachFromAnchor(e){let t=this._activeAnchors.get(e);if(t){let n=t.getObjectByName(`net-assembly-${e}`);n&&(t.remove(n),this._disposeObject(n)),this._activeAnchors.delete(e);let r=this._activeControllers.get(e);r&&(r.dispose(),this._activeControllers.delete(e)),this._activeAnchors.size===0&&this._formulaHUD?.detach()}}_detachFromAllAnchors(){for(let e of Array.from(this._activeAnchors.keys()))this._detachFromAnchor(e);this._formulaHUD?.detach()}_updateAllAnchors(){for(let[e,t]of this._activeAnchors)t&&this._attachToAnchor(e,t)}_updateHingeRotations(e){let t=Math.max(0,Math.min(1,e));for(let e of this._activeControllers.values())e&&typeof e.setFoldProgress==`function`&&e.setFoldProgress(t)}_subscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus,t=async({tagId:e,anchor:t})=>{this._isSupportedTag(e)&&await this._attachToAnchor(e,t)},n=({tagId:e})=>this._detachFromAnchor(e),r=e=>{if(this._active&&(this._formulaHUD&&typeof this._formulaHUD.updateFrame==`function`&&this._formulaHUD.updateFrame(this._context?.camera),this._autoAnimate)){let t=(e?.deltaTime||16.6)/1e3;this._animTime+=t*1.2,this._foldProgress=(Math.sin(this._animTime)+1)/2;let n=this._uiCardEl?.querySelector(`#slider-net-fold`);n&&(n.value=this._foldProgress);let r=this._uiCardEl?.querySelector(`#txt-fold-val`);r&&(r.textContent=`${Math.round(this._foldProgress*100)}%`),this._updateHingeRotations(this._foldProgress)}},i=({type:e,index:t,total:n})=>{this._formulaHUD&&this._formulaHUD.setSelectedElement(e,t,n)},a=()=>{this._formulaHUD&&this._formulaHUD.clearSelectedElement()};e.on(`ANCHOR_CREATED`,t),e.on(`ANCHOR_REMOVED`,n),e.on(`RENDER_FRAME`,r),e.on(`GEOMETRY_ELEMENT_SELECTED`,i),e.on(`GEOMETRY_ELEMENT_DESELECTED`,a),this._listeners.push({evt:`ANCHOR_CREATED`,fn:t}),this._listeners.push({evt:`ANCHOR_REMOVED`,fn:n}),this._listeners.push({evt:`RENDER_FRAME`,fn:r}),this._listeners.push({evt:`GEOMETRY_ELEMENT_SELECTED`,fn:i}),this._listeners.push({evt:`GEOMETRY_ELEMENT_DESELECTED`,fn:a})}_unsubscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus;for(let{evt:t,fn:n}of this._listeners)e.off(t,n);this._listeners=[]}_isSupportedTag(e){return[0,1,3,4,5,6,7,8,10,11,42,99,-1].includes(Number(e))}_disposeObject(e){e&&e.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e&&e.dispose())})}};export{a as Lesson};