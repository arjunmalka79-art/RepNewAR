import{L as e,R as t,c as n,g as r,x as i}from"./three-CUuU6rDp.js";import{n as a}from"./index-DSOPPX9k.js";var o={id:`tetrahedron`,title:`3D Regular Tetrahedron Geometry, Volume & Surface Area`,description:`Interactive AR lesson demonstrating regular 3D tetrahedron properties, 4 equilateral triangular faces, volume (V = a³ / (6√2)), and surface area (SA = √3 a²).`,supportedMarkerIds:[0,42,99],defaultDimensions:{length:.1,unit:`cm`,scaleFactor:100}},s=class{constructor(){this._context=null,this._active=!1,this._config=o,this._activeAnchors=new Map,this._netControllers=new Map,this._formulaCardEl=null,this._animAlpha=0,this._animTarget=0,this._animTime=0,this._foldProgress=1,this._autoAnimate=!1,this._listeners=[]}initialize(e){this._context=e,console.log(`TetrahedronLesson: Initialized with context.`)}getMetadata(){return this._config}isSupportedTag(e){return this._isSupportedTag(e)}_isSupportedTag(e){return(this._config?.supportedMarkerIds||[0,42,99]).includes(Number(e))}async activate(){if(this._active)return;if(this._active=!0,console.log(`TetrahedronLesson: Activating...`),typeof document<`u`){let e=document.getElementById(`tetrahedron-formula-card`);e&&e.parentNode&&e.parentNode.removeChild(e)}this._subscribeEvents();let e=this._context?.anchorManager?.getAllAnchors()||[];for(let t of e)this._isSupportedTag(t.tagId)&&await this._attachToAnchor(t.tagId,t.anchor);this._animAlpha=1,this._animTarget=1}async deactivate(){this._active&&=(console.log(`TetrahedronLesson: Deactivating...`),this._animTarget=0,this._unmountFormulaCard(),this._unsubscribeEvents(),this._detachFromAllAnchors(),!1)}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log(`TetrahedronLesson: Disposed.`)}async _attachToAnchor(e,t){if(t)try{let n=t.getObjectByName(`tetrahedron-model-${e}`);n&&t.remove(n);let r=a.createNetController(0,.1),i=r.getGroup();i.name=`tetrahedron-model-${e}`,i.scale.setScalar(1.6),console.log(`[STAGE: scene.add()] Attaching 3D Tetrahedron "${i.name}" to Anchor ID ${e}`),t.add(i),this._netControllers.set(e,r);let o=this._create3DLabels();o.name=`tetrahedron-labels-${e}`,t.add(o);let s=this._context?.formulaHUD||this._context?.app?.formulaHUD;s&&typeof s.attachToAnchor==`function`&&s.attachToAnchor(t,`tetrahedron`),this._activeAnchors.set(e,t),this._updateHingeRotations(this._foldProgress),console.log(`[DIAG] Tetrahedron anchor children for Tag #${e}:`,t.children.map(e=>e.name)),console.log(`[DIAG] Procedural tetrahedron attached:`,!!t.getObjectByName(`tetrahedron-model-${e}`))}catch(t){console.warn(`TetrahedronLesson: Failed to attach model to tag ${e}:`,t.message)}}_detachFromAllAnchors(){for(let[e,t]of this._activeAnchors)if(t){let e=[];t.children.forEach(t=>{(t.name.startsWith(`tetrahedron-model-`)||t.name.startsWith(`tetrahedron-labels-`))&&e.push(t)}),e.forEach(e=>{t.remove(e),this._disposeObject(e)})}this._activeAnchors.clear(),this._netControllers.clear()}_mountFormulaCard(){if(typeof document>`u`||this._formulaCardEl)return;if(!document.getElementById(`tetrahedron-lesson-styles`)){let e=document.createElement(`style`);e.id=`tetrahedron-lesson-styles`,e.textContent=`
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
            `,document.head.appendChild(e)}let e=this._config.defaultDimensions.length*this._config.defaultDimensions.scaleFactor,t=(Math.sqrt(3)*e**2).toFixed(1),n=(Math.sqrt(3)*(e/100)**2).toFixed(4),r=(e**3/(6*Math.SQRT2)).toFixed(1),i=((e/100)**3/(6*Math.SQRT2)).toFixed(6);this._formulaCardEl=document.createElement(`div`),this._formulaCardEl.id=`tetrahedron-formula-card`,this._formulaCardEl.innerHTML=`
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
                <div class="formula-calc">V = 10³ / (6√2) = <strong>${r} cm³</strong> (${i} m³)</div>
            </div>
            <div class="formula-box" style="border-left-color: #10b981;">
                <div class="formula-title">Surface Area (SA)</div>
                <div class="formula-eq">SA = √3 × a²</div>
                <div class="formula-calc">SA = √3 × 10² = <strong>${t} cm²</strong> (${n} m²)</div>
            </div>
            <div style="background: rgba(30, 41, 59, 0.9); border: 1px solid #3b82f6; border-radius: 6px; padding: 8px 10px; margin-top: 6px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                    <span style="font-size: 11px; font-weight: 700; color: #38bdf8;">📐 3D Triangular Net Fold</span>
                    <button id="tetrahedron-btn-autofold" style="background: #2563eb; border: none; color: #fff; font-size: 11px; font-weight: 700; border-radius: 4px; padding: 3px 8px; cursor: pointer;">${this._autoAnimate?`⏸️ Pause`:`▶️ Auto-Fold`}</button>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <input type="range" id="tetrahedron-slider-fold" min="0" max="1" step="0.01" value="${this._foldProgress}" style="flex: 1;">
                    <span id="tetrahedron-txt-fold-val" style="font-size: 11px; font-weight: 700; color: #10b981; width: 36px; text-align: right;">${Math.round(this._foldProgress*100)}%</span>
                </div>
                <div style="font-size: 10px; color: #94a3b8; margin-top: 4px; text-align: center;">Euler's Law: 4 Faces + 4 Vertices - 6 Edges = 2</div>
            </div>
        `,document.body.appendChild(this._formulaCardEl);let a=this._formulaCardEl.querySelector(`#tetrahedron-btn-autofold`),o=this._formulaCardEl.querySelector(`#tetrahedron-slider-fold`);a&&a.addEventListener(`click`,()=>{this._autoAnimate=!this._autoAnimate,a.textContent=this._autoAnimate?`⏸️ Pause`:`▶️ Auto-Fold`}),o&&o.addEventListener(`input`,e=>{this._autoAnimate=!1,a&&(a.textContent=`▶️ Auto-Fold`),this._foldProgress=parseFloat(e.target.value);let t=this._formulaCardEl.querySelector(`#tetrahedron-txt-fold-val`);t&&(t.textContent=`${Math.round(this._foldProgress*100)}%`),this._updateHingeRotations(this._foldProgress),this._context?.eventBus&&this._context.eventBus.emit(`FOLD_PROGRESS_CHANGED`,{progress:this._foldProgress})})}_unmountFormulaCard(){this._formulaCardEl&&(this._formulaCardEl.classList.add(`hidden`),setTimeout(()=>{this._formulaCardEl&&this._formulaCardEl.parentNode&&this._formulaCardEl.parentNode.removeChild(this._formulaCardEl),this._formulaCardEl=null},400))}_subscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus,t=async({tagId:e,anchor:t})=>{this._isSupportedTag(e)&&await this._attachToAnchor(e,t)},n=({tagId:e})=>{this._activeAnchors.delete(e),this._netControllers.delete(e)},r=e=>{this._onRenderFrame(e)};e.on(`ANCHOR_CREATED`,t),e.on(`ANCHOR_REMOVED`,n),e.on(`RENDER_FRAME`,r),this._listeners.push({evt:`ANCHOR_CREATED`,fn:t}),this._listeners.push({evt:`ANCHOR_REMOVED`,fn:n}),this._listeners.push({evt:`RENDER_FRAME`,fn:r})}_unsubscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus;for(let{evt:t,fn:n}of this._listeners)e.off(t,n);this._listeners=[]}_updateHingeRotations(e){for(let t of this._netControllers.values())t&&t.setFoldProgress(e)}_onRenderFrame(e){if(!this._active||this._activeAnchors.size===0)return;let t=(e.deltaTime||16.6)/1e3;if(this._animAlpha+=(this._animTarget-this._animAlpha)*Math.min(1,t*6),this._autoAnimate){this._animTime+=t*1.2,this._foldProgress=(Math.sin(this._animTime)+1)/2;let e=this._formulaCardEl?.querySelector(`#tetrahedron-slider-fold`);e&&(e.value=this._foldProgress);let n=this._formulaCardEl?.querySelector(`#tetrahedron-txt-fold-val`);n&&(n.textContent=`${Math.round(this._foldProgress*100)}%`),this._updateHingeRotations(this._foldProgress)}}_create3DLabels(){let e=new r;e.name=`tetrahedron-labels`;let t=[{text:`a=${(this._config.defaultDimensions.length*this._config.defaultDimensions.scaleFactor).toFixed(0)}cm`,position:[.06,.06,0],color:`#00f3ff`},{text:`V = a³/(6√2)`,position:[0,.09,0],color:`#fbbf24`,scale:.025},{text:`SA = √3 a²`,position:[0,-.09,0],color:`#f472b6`,scale:.025}];for(let{text:n,position:r,color:i,scale:a}of t){let t=this._makeLabelSprite(n,i||`#ffffff`);t.position.set(r[0],r[1],r[2]);let o=a?a*.25:.007;t.scale.set(o,o*.4,1),e.add(t)}return e}_makeLabelSprite(r,a){let o=document.createElement(`canvas`),s=o.getContext(`2d`);s.font=`bold 32px system-ui, sans-serif`;let c=s.measureText(r).width,l=Math.ceil(c+24);o.width=l,o.height=52,s.fillStyle=`rgba(0, 0, 0, 0.6)`,s.beginPath(),s.roundRect(0,0,l,52,26),s.fill(),s.font=`bold 32px system-ui, sans-serif`,s.textAlign=`center`,s.textBaseline=`middle`,s.fillStyle=a,s.fillText(r,l/2,26);let u=new n(o);u.minFilter=i;let d=new t({map:u,transparent:!0,depthWrite:!1,depthTest:!0}),f=new e(d);return f.name=`label-${r.replace(/[^a-zA-Z0-9]/g,`_`)}`,f}_disposeObject(e){e&&e.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e&&e.dispose()}})}};export{s as Lesson};