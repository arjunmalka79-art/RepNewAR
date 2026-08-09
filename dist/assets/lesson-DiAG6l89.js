import{B as e,C as t,I as n,L as r,M as i,R as a,S as o,T as s,a as c,b as l,c as u,g as d,m as f,u as p,v as m,w as h,x as g}from"./three-CUuU6rDp.js";var _={id:`cube`,title:`3D Cube Geometry, Volume & Surface Area`,description:`Interactive AR lesson demonstrating 3D cube dimensions, edge measurements, volume calculation (V = L × W × H), and total surface area (SA = 2(LW + LH + WH)).`,supportedMarkerIds:[-1],defaultDimensions:{length:.1,width:.1,height:.1,unit:`cm`,scaleFactor:100},modelPath:`models/cube.glb`},v=class{constructor(){this._context=null,this._active=!1,this._config=_,this._cubeModel=null,this._overlaysGroup=null,this._activeAnchors=new Map,this._formulaCardEl=null,this._animAlpha=0,this._animTarget=0,this._listeners=[]}async initialize(e){this._context=e,console.log(`CubeLesson: Initialized with context.`)}getMetadata(){return this._config}async activate(){if(this._active)return;if(this._active=!0,console.log(`CubeLesson: Activating...`),typeof document<`u`){let e=document.getElementById(`cube-formula-card`);e&&e.parentNode&&e.parentNode.removeChild(e)}this._subscribeEvents(),this._overlaysGroup=this._createMeasurementOverlays();let e=this._context?.anchorManager?.getAllAnchors()||[];for(let t of e)this._isSupportedTag(t.tagId)&&await this._attachToAnchor(t.tagId,t.anchor);this._animAlpha=1,this._animTarget=1}async deactivate(){this._active&&=(console.log(`CubeLesson: Deactivating...`),this._animTarget=0,this._unmountFormulaCard(),this._unsubscribeEvents(),this._detachFromAllAnchors(),this._overlaysGroup&&=(this._disposeObject(this._overlaysGroup),null),!1)}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log(`CubeLesson: Disposed.`)}_createMeasurementOverlays(){let e=new d;e.name=`cube-measurement-overlays`;let n=this._config.defaultDimensions.length||.1,r=new c(n,n,n),i=new f(r),a=new m({color:6333946,transparent:!0,opacity:.8,linewidth:2}),s=new l(i,a);e.add(s);let u=new t({color:3900150,transparent:!0,opacity:.18,side:2,depthWrite:!1}),p=new o(r,u);return e.add(p),e}async _attachToAnchor(e,t){if(t)try{let n=this._createHolographicCube(new c(.1,.1,.1));n.name=`cube-model-${e}`,n.scale.setScalar(1.6),t.add(n);let r=t.getObjectByName(`cube-model-${e}-fallback`);r&&t.remove(r);let i=t.getObjectByName(`cube-model-${e}-app-fallback`);if(i&&t.remove(i),this._overlaysGroup){let n=this._overlaysGroup.clone(!0);n.name=`cube-overlays-${e}`,t.add(n)}let a=this._create3DLabels();a.name=`cube-labels-${e}`,t.add(a),this._activeAnchors.set(e,t),console.log(`CubeLesson: Attached transparent 3D outer holographic shell to Anchor ID ${e}`)}catch(t){console.warn(`CubeLesson: Failed to attach outer shell to tag ${e}:`,t.message)}}_detachFromAllAnchors(){for(let[e,t]of this._activeAnchors)if(t){let e=[];t.children.forEach(t=>{(t.name.startsWith(`cube-model-`)||t.name.startsWith(`cube-overlays-`)||t.name.startsWith(`cube-labels-`))&&e.push(t)}),e.forEach(e=>{t.remove(e),this._disposeObject(e)})}this._activeAnchors.clear()}_mountFormulaCard(){if(typeof document>`u`||this._formulaCardEl)return;if(!document.getElementById(`cube-lesson-styles`)){let e=document.createElement(`style`);e.id=`cube-lesson-styles`,e.textContent=`
                #cube-formula-card {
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
                #cube-formula-card.hidden {
                    transform: translateY(30px);
                    opacity: 0;
                    pointer-events: none;
                }
                #cube-formula-card h3 {
                    margin: 0 0 8px 0;
                    font-size: 15px;
                    font-weight: 700;
                    color: #60a5fa;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                #cube-formula-card .dim-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 6px;
                    margin-bottom: 10px;
                    background: rgba(30, 41, 59, 0.6);
                    padding: 6px 8px;
                    border-radius: 6px;
                    text-align: center;
                }
                #cube-formula-card .dim-item {
                    font-size: 11px;
                }
                #cube-formula-card .dim-label {
                    color: #94a3b8;
                    font-size: 10px;
                    text-transform: uppercase;
                }
                #cube-formula-card .dim-val {
                    font-weight: 700;
                    color: #f1f5f9;
                }
                #cube-formula-card .formula-box {
                    background: rgba(30, 41, 59, 0.8);
                    border-left: 3px solid #3b82f6;
                    border-radius: 4px;
                    padding: 8px 10px;
                    margin-bottom: 6px;
                }
                #cube-formula-card .formula-title {
                    font-size: 10px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    color: #94a3b8;
                }
                #cube-formula-card .formula-eq {
                    font-family: 'Courier New', Courier, monospace;
                    font-size: 13px;
                    font-weight: 700;
                    color: #38bdf8;
                    margin: 2px 0;
                }
                #cube-formula-card .formula-calc {
                    font-size: 11px;
                    color: #cbd5e1;
                }
            `,document.head.appendChild(e)}let e=this._config.defaultDimensions,t=(e.length*e.scaleFactor).toFixed(1),n=(e.width*e.scaleFactor).toFixed(1),r=(e.height*e.scaleFactor).toFixed(1),i=Math.round(e.length*e.width*e.height*e.scaleFactor**3),a=(e.length*e.width*e.height).toFixed(3),o=Math.round(2*(e.length*e.width+e.length*e.height+e.width*e.height)*e.scaleFactor**2),s=(2*(e.length*e.width+e.length*e.height+e.width*e.height)).toFixed(2);this._formulaCardEl=document.createElement(`div`),this._formulaCardEl.id=`cube-formula-card`,this._formulaCardEl.innerHTML=`
            <h3>🧊 3D Cube Geometry & Formulas</h3>
            <div class="dim-grid">
                <div class="dim-item">
                    <div class="dim-label">Length (L)</div>
                    <div class="dim-val">${t} cm</div>
                </div>
                <div class="dim-item">
                    <div class="dim-label">Width (W)</div>
                    <div class="dim-val">${n} cm</div>
                </div>
                <div class="dim-item">
                    <div class="dim-label">Height (H)</div>
                    <div class="dim-val">${r} cm</div>
                </div>
            </div>
            <div class="formula-box">
                <div class="formula-title">Volume (V)</div>
                <div class="formula-eq">V = L × W × H</div>
                <div class="formula-calc">V = 10 × 10 × 10 = <strong>${i} cm³</strong> (${a} m³)</div>
            </div>
            <div class="formula-box" style="border-left-color: #10b981;">
                <div class="formula-title">Surface Area (SA)</div>
                <div class="formula-eq">SA = 2(LW + LH + WH)</div>
                <div class="formula-calc">SA = 6 × (10 × 10) = <strong>${o} cm²</strong> (${s} m²)</div>
            </div>
        `,document.body.appendChild(this._formulaCardEl)}_unmountFormulaCard(){this._formulaCardEl&&(this._formulaCardEl.classList.add(`hidden`),setTimeout(()=>{this._formulaCardEl&&this._formulaCardEl.parentNode&&this._formulaCardEl.parentNode.removeChild(this._formulaCardEl),this._formulaCardEl=null},400))}_subscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus,t=async({tagId:e,anchor:t})=>{this._isSupportedTag(e)&&await this._attachToAnchor(e,t)},n=({tagId:e})=>{this._activeAnchors.delete(e)},r=e=>{this._onRenderFrame(e)};e.on(`ANCHOR_CREATED`,t),e.on(`ANCHOR_REMOVED`,n),e.on(`RENDER_FRAME`,r),this._listeners.push({evt:`ANCHOR_CREATED`,fn:t}),this._listeners.push({evt:`ANCHOR_REMOVED`,fn:n}),this._listeners.push({evt:`RENDER_FRAME`,fn:r})}_unsubscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus;for(let{evt:t,fn:n}of this._listeners)e.off(t,n);this._listeners=[]}_onRenderFrame(e){if(!this._active||this._activeAnchors.size===0)return;let t=(e.deltaTime||16.6)/1e3;this._animAlpha+=(this._animTarget-this._animAlpha)*Math.min(1,t*6);for(let e of this._activeAnchors.values())if(e){let t=e.userData?.tagId??42,n=e.getObjectByName(`cube-overlays-${t}`);if(n){let e=Math.max(.001,this._animAlpha);n.scale.set(e,e,e)}}}_isSupportedTag(e){return(this._config?.supportedMarkerIds||[1,2,3,4,5,-1]).includes(Number(e))}_disposeObject(e){e&&e.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e){for(let t of Object.keys(e)){let n=e[t];n&&typeof n==`object`&&n.isTexture&&n.dispose()}e.dispose()}}})}_create3DLabels(){let e=new d;e.name=`cube-labels`;let t=this._config.defaultDimensions,n=(t.length*t.scaleFactor).toFixed(0),r=(t.width*t.scaleFactor).toFixed(0),i=(t.height*t.scaleFactor).toFixed(0),a=[{text:`L=${n}cm`,position:[.07,0,0],color:`#00f3ff`},{text:`W=${r}cm`,position:[0,.07,0],color:`#00f3ff`},{text:`H=${i}cm`,position:[0,0,.07],color:`#00f3ff`},{text:`V = ${n}×${r}×${i}`,position:[0,.09,0],color:`#fbbf24`,scale:.025},{text:`SA = 6×${n}²`,position:[0,-.09,0],color:`#f472b6`,scale:.025}];for(let{text:t,position:n,color:r,scale:i}of a){let a=this._makeLabelSprite(t,r||`#ffffff`);a.position.set(n[0],n[1],n[2]);let o=i||.03;a.scale.set(o,o*.5,1),e.add(a)}return e}_makeLabelSprite(e,t){let n=document.createElement(`canvas`),i=n.getContext(`2d`);i.font=`bold 32px system-ui, sans-serif`;let o=i.measureText(e).width,s=Math.ceil(o+24);n.width=s,n.height=52,i.fillStyle=`rgba(0, 0, 0, 0.6)`,i.beginPath(),i.roundRect(0,0,s,52,26),i.fill(),i.font=`bold 32px system-ui, sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillStyle=t,i.fillText(e,s/2,26);let c=new u(n);c.minFilter=g;let l=new a({map:c,transparent:!0,depthWrite:!1,depthTest:!0}),d=new r(l);return d.name=`label-${e.replace(/[^a-zA-Z0-9]/g,`_`)}`,d}async _loadFaceMaterials(){if(this._faceMaterials)return this._faceMaterials;let t=[`textures/right.svg`,`textures/left.svg`,`textures/top.svg`,`textures/bottom.svg`,`textures/front.svg`,`textures/back.svg`],n=new e,r=await Promise.all(t.map(e=>n.loadAsync(e)));return this._faceMaterials=r.map((e,t)=>(e.colorSpace=i,e.wrapS=e.wrapT=p,e.minFilter=g,e.magFilter=g,new s({map:e,transparent:!0,opacity:.95,roughness:.4,metalness:.1,side:2,depthWrite:!1,renderOrder:1}))),this._faceMaterials}_createTexturedCube(e,r){let i=new d;i.name=`svg-textured-cube`;let a=new c(e,e,e),s=new o(a,r);i.add(s);let u=new m({color:65535,transparent:!0,opacity:.9});u.depthWrite=!1,u.renderOrder=2;let p=new f(a),h=new l(p,u);s.add(h),a.computeBoundingBox();let g=a.boundingBox;if(g){let{min:e,max:r}=g,i=[[e.x,e.y,e.z],[r.x,e.y,e.z],[e.x,r.y,e.z],[r.x,r.y,e.z],[e.x,e.y,r.z],[r.x,e.y,r.z],[e.x,r.y,r.z],[r.x,r.y,r.z]],a=new t({color:16711731});a.depthWrite=!1,a.renderOrder=3;let c=new n(.005,12,12);for(let e of i){let t=new o(c,a);t.position.set(e[0],e[1],e[2]),s.add(t)}}return i}_createHolographicCube(e){let r=new d;r.name=`holographic-outer-shell`,e.computeBoundingBox();let i=new h({color:62463,transparent:!0,opacity:.35,metalness:.1,roughness:.2,clearcoat:.3,side:2,depthWrite:!1});i.renderOrder=1;let a=new o(e,i);r.add(a);let s=new m({color:65535,transparent:!0,opacity:.9});s.depthWrite=!1,s.renderOrder=2;let c=new f(e),u=new l(c,s);a.add(u);let p=e.boundingBox;if(p){let{min:e,max:r}=p,i=[[e.x,e.y,e.z],[r.x,e.y,e.z],[e.x,r.y,e.z],[r.x,r.y,e.z],[e.x,e.y,r.z],[r.x,e.y,r.z],[e.x,r.y,r.z],[r.x,r.y,r.z]],s=new t({color:16711731});s.depthWrite=!1,s.renderOrder=3;let c=new n(.005,12,12);for(let e of i){let t=new o(c,s);t.position.set(e[0],e[1],e[2]),a.add(t)}}return r}_applyHolographicStyle(e){this._context?.objectLoader?this._context.objectLoader.applyHolographicStyle(e):this._applyHolographicStyleInline(e)}_applyHolographicStyleInline(e){let r=new s({color:62463,transparent:!0,opacity:.65,metalness:.2,roughness:.1,side:2,depthWrite:!1});r.renderOrder=1;let i=new m({color:65535,transparent:!0,opacity:.9});i.depthWrite=!1,i.renderOrder=2;let a=new t({color:16711731});a.depthWrite=!1,a.renderOrder=3;let c=new n(.005,12,12);e.traverse(e=>{if(!e.isMesh)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e&&e.dispose();e.material=r;let n=e.getObjectByName(`corner-markers`);n&&(n.parent?.remove(n),n.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&!Array.isArray(e.material)&&e.material.dispose()}));let s=new f(e.geometry),u=new l(s,i);e.add(u),e.geometry.computeBoundingBox();let p=e.geometry.boundingBox;if(p){let{min:t,max:n}=p,r=[[t.x,t.y,t.z],[n.x,t.y,t.z],[t.x,n.y,t.z],[n.x,n.y,t.z],[t.x,t.y,n.z],[n.x,t.y,n.z],[t.x,n.y,n.z],[n.x,n.y,n.z]],i=new d;i.name=`corner-markers`;for(let e of r){let t=new o(c,a);t.position.set(e[0],e[1],e[2]),i.add(t)}e.add(i)}})}_createHolographicCube(e){let r=new d;r.name=`holographic-cube-fallback`;let i=new s({color:62463,transparent:!0,opacity:.65,metalness:.2,roughness:.1,side:2,depthWrite:!1});i.renderOrder=1;let a=new o(e,i);r.add(a);let c=new m({color:65535,transparent:!0,opacity:.9});c.depthWrite=!1,c.renderOrder=2;let u=new f(e),p=new l(u,c);a.add(p),e.computeBoundingBox();let h=e.boundingBox;if(h){let{min:e,max:r}=h,i=[[e.x,e.y,e.z],[r.x,e.y,e.z],[e.x,r.y,e.z],[r.x,r.y,e.z],[e.x,e.y,r.z],[r.x,e.y,r.z],[e.x,r.y,r.z],[r.x,r.y,r.z]],s=new t({color:16711731});s.depthWrite=!1,s.renderOrder=3;let c=new n(.005,12,12);for(let e of i){let t=new o(c,s);t.position.set(e[0],e[1],e[2]),a.add(t)}}return r}};export{v as Lesson};