import{Y as g,aI as A,aD as b,w as y,J as v,z as _,y as w,H as p,aQ as F,q as C,aR as S,aS as L,k as W,e as O,t as B,x as z,aC as M,M as $}from"./three-DNXDuorN.js";const H={id:"cube",title:"3D Cube Geometry, Volume & Surface Area",description:"Interactive AR lesson demonstrating 3D cube dimensions, edge measurements, volume calculation (V = L × W × H), and total surface area (SA = 2(LW + LH + WH)).",supportedMarkerIds:[-1],defaultDimensions:{length:.1,width:.1,height:.1,unit:"cm",scaleFactor:100},modelPath:"models/cube.glb"};class D{constructor(){this._context=null,this._active=!1,this._config=H,this._cubeModel=null,this._overlaysGroup=null,this._activeAnchors=new Map,this._formulaCardEl=null,this._animAlpha=0,this._animTarget=0,this._listeners=[]}async initialize(e){this._context=e,console.log("CubeLesson: Initialized with context.")}getMetadata(){return this._config}async activate(){if(this._active)return;if(this._active=!0,console.log("CubeLesson: Activating..."),typeof document<"u"){const t=document.getElementById("cube-formula-card");t&&t.parentNode&&t.parentNode.removeChild(t)}this._subscribeEvents(),this._overlaysGroup=this._createMeasurementOverlays();const e=this._context?.anchorManager?.getAllAnchors()||[];for(const t of e)this._isSupportedTag(t.tagId)&&await this._attachToAnchor(t.tagId,t.anchor);this._animAlpha=1,this._animTarget=1}async deactivate(){this._active&&(console.log("CubeLesson: Deactivating..."),this._animTarget=0,this._unmountFormulaCard(),this._unsubscribeEvents(),this._detachFromAllAnchors(),this._overlaysGroup&&(this._disposeObject(this._overlaysGroup),this._overlaysGroup=null),this._active=!1)}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log("CubeLesson: Disposed.")}_createMeasurementOverlays(){const e=new g;e.name="cube-measurement-overlays";const t=this._config.defaultDimensions.length||.1,o=new A(t,t,t),s=new b(o),r=new y({color:6333946,transparent:!0,opacity:.8,linewidth:2}),n=new v(s,r);e.add(n);const f=new _({color:3900150,transparent:!0,opacity:.18,side:w,depthWrite:!1}),u=new p(o,f);return e.add(u),e}async _attachToAnchor(e,t){if(t)try{const o=this._createHolographicCube(new A(.1,.1,.1));o.name=`cube-model-${e}`,o.scale.setScalar(1.6),t.add(o);const s=t.getObjectByName(`cube-model-${e}-fallback`);s&&t.remove(s);const r=t.getObjectByName(`cube-model-${e}-app-fallback`);if(r&&t.remove(r),this._overlaysGroup){const f=this._overlaysGroup.clone(!0);f.name=`cube-overlays-${e}`,t.add(f)}const n=this._create3DLabels();n.name=`cube-labels-${e}`,t.add(n),this._activeAnchors.set(e,t),console.log(`CubeLesson: Attached transparent 3D outer holographic shell to Anchor ID ${e}`)}catch(o){console.warn(`CubeLesson: Failed to attach outer shell to tag ${e}:`,o.message)}}_detachFromAllAnchors(){for(const[e,t]of this._activeAnchors)if(t){const o=[];t.children.forEach(s=>{(s.name.startsWith("cube-model-")||s.name.startsWith("cube-overlays-")||s.name.startsWith("cube-labels-"))&&o.push(s)}),o.forEach(s=>{t.remove(s),this._disposeObject(s)})}this._activeAnchors.clear()}_mountFormulaCard(){if(typeof document>"u"||this._formulaCardEl)return;if(!document.getElementById("cube-lesson-styles")){const i=document.createElement("style");i.id="cube-lesson-styles",i.textContent=`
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
            `,document.head.appendChild(i)}const e=this._config.defaultDimensions,t=(e.length*e.scaleFactor).toFixed(1),o=(e.width*e.scaleFactor).toFixed(1),s=(e.height*e.scaleFactor).toFixed(1),r=Math.round(e.length*e.width*e.height*Math.pow(e.scaleFactor,3)),n=(e.length*e.width*e.height).toFixed(3),f=Math.round(2*(e.length*e.width+e.length*e.height+e.width*e.height)*Math.pow(e.scaleFactor,2)),u=(2*(e.length*e.width+e.length*e.height+e.width*e.height)).toFixed(2);this._formulaCardEl=document.createElement("div"),this._formulaCardEl.id="cube-formula-card",this._formulaCardEl.innerHTML=`
            <h3>🧊 3D Cube Geometry & Formulas</h3>
            <div class="dim-grid">
                <div class="dim-item">
                    <div class="dim-label">Length (L)</div>
                    <div class="dim-val">${t} cm</div>
                </div>
                <div class="dim-item">
                    <div class="dim-label">Width (W)</div>
                    <div class="dim-val">${o} cm</div>
                </div>
                <div class="dim-item">
                    <div class="dim-label">Height (H)</div>
                    <div class="dim-val">${s} cm</div>
                </div>
            </div>
            <div class="formula-box">
                <div class="formula-title">Volume (V)</div>
                <div class="formula-eq">V = L × W × H</div>
                <div class="formula-calc">V = 10 × 10 × 10 = <strong>${r} cm³</strong> (${n} m³)</div>
            </div>
            <div class="formula-box" style="border-left-color: #10b981;">
                <div class="formula-title">Surface Area (SA)</div>
                <div class="formula-eq">SA = 2(LW + LH + WH)</div>
                <div class="formula-calc">SA = 6 × (10 × 10) = <strong>${f} cm²</strong> (${u} m²)</div>
            </div>
        `,document.body.appendChild(this._formulaCardEl)}_unmountFormulaCard(){this._formulaCardEl&&(this._formulaCardEl.classList.add("hidden"),setTimeout(()=>{this._formulaCardEl&&this._formulaCardEl.parentNode&&this._formulaCardEl.parentNode.removeChild(this._formulaCardEl),this._formulaCardEl=null},400))}_subscribeEvents(){if(!this._context?.eventBus)return;const e=this._context.eventBus,t=async({tagId:r,anchor:n})=>{this._isSupportedTag(r)&&await this._attachToAnchor(r,n)},o=({tagId:r})=>{this._activeAnchors.delete(r)},s=r=>{this._onRenderFrame(r)};e.on("ANCHOR_CREATED",t),e.on("ANCHOR_REMOVED",o),e.on("RENDER_FRAME",s),this._listeners.push({evt:"ANCHOR_CREATED",fn:t}),this._listeners.push({evt:"ANCHOR_REMOVED",fn:o}),this._listeners.push({evt:"RENDER_FRAME",fn:s})}_unsubscribeEvents(){if(!this._context?.eventBus)return;const e=this._context.eventBus;for(const{evt:t,fn:o}of this._listeners)e.off(t,o);this._listeners=[]}_onRenderFrame(e){if(!this._active||this._activeAnchors.size===0)return;const t=(e.deltaTime||16.6)/1e3;this._animAlpha+=(this._animTarget-this._animAlpha)*Math.min(1,t*6);for(const o of this._activeAnchors.values())if(o){const s=o.userData?.tagId??42,r=o.getObjectByName(`cube-overlays-${s}`);if(r){const n=Math.max(.001,this._animAlpha);r.scale.set(n,n,n)}}}_isSupportedTag(e){return(this._config?.supportedMarkerIds||[1,2,3,4,5,-1]).includes(Number(e))}_disposeObject(e){e&&e.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){const o=Array.isArray(t.material)?t.material:[t.material];for(const s of o)if(s){for(const r of Object.keys(s)){const n=s[r];n&&typeof n=="object"&&n.isTexture&&n.dispose()}s.dispose()}}})}_create3DLabels(){const e=new g;e.name="cube-labels";const t=this._config.defaultDimensions,o=(t.length*t.scaleFactor).toFixed(0),s=(t.width*t.scaleFactor).toFixed(0),r=(t.height*t.scaleFactor).toFixed(0),n=[{text:`L=${o}cm`,position:[.07,0,0],color:"#00f3ff"},{text:`W=${s}cm`,position:[0,.07,0],color:"#00f3ff"},{text:`H=${r}cm`,position:[0,0,.07],color:"#00f3ff"},{text:`V = ${o}×${s}×${r}`,position:[0,.09,0],color:"#fbbf24",scale:.025},{text:`SA = 6×${o}²`,position:[0,-.09,0],color:"#f472b6",scale:.025}];for(const{text:f,position:u,color:i,scale:a}of n){const l=this._makeLabelSprite(f,i||"#ffffff");l.position.set(u[0],u[1],u[2]);const c=a||.03;l.scale.set(c,c*.5,1),e.add(l)}return e}_makeLabelSprite(e,t){const o=document.createElement("canvas"),s=o.getContext("2d"),r=32;s.font=`bold ${r}px system-ui, sans-serif`;const f=s.measureText(e).width,i=Math.ceil(f+12*2),a=Math.ceil(r*1.6);o.width=i,o.height=a,s.fillStyle="rgba(0, 0, 0, 0.6)",s.beginPath(),s.roundRect(0,0,i,a,a/2),s.fill(),s.font=`bold ${r}px system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillStyle=t,s.fillText(e,i/2,a/2);const l=new F(o);l.minFilter=C;const c=new S({map:l,transparent:!0,depthWrite:!1,depthTest:!0}),d=new L(c);return d.name=`label-${e.replace(/[^a-zA-Z0-9]/g,"_")}`,d}async _loadFaceMaterials(){if(this._faceMaterials)return this._faceMaterials;const e=["textures/right.svg","textures/left.svg","textures/top.svg","textures/bottom.svg","textures/front.svg","textures/back.svg"],t=new W,o=await Promise.all(e.map(s=>t.loadAsync(s)));return this._faceMaterials=o.map((s,r)=>(s.colorSpace=O,s.wrapS=s.wrapT=B,s.minFilter=C,s.magFilter=C,new z({map:s,transparent:!0,opacity:.95,roughness:.4,metalness:.1,side:w,depthWrite:!1,renderOrder:1}))),this._faceMaterials}_createTexturedCube(e,t){const o=new g;o.name="svg-textured-cube";const s=new A(e,e,e),r=new p(s,t);o.add(r);const n=new y({color:65535,transparent:!0,opacity:.9});n.depthWrite=!1,n.renderOrder=2;const f=new b(s),u=new v(f,n);r.add(u),s.computeBoundingBox();const i=s.boundingBox;if(i){const{min:a,max:l}=i,c=[[a.x,a.y,a.z],[l.x,a.y,a.z],[a.x,l.y,a.z],[l.x,l.y,a.z],[a.x,a.y,l.z],[l.x,a.y,l.z],[a.x,l.y,l.z],[l.x,l.y,l.z]],d=new _({color:16711731});d.depthWrite=!1,d.renderOrder=3;const h=new M(.005,12,12);for(const m of c){const x=new p(h,d);x.position.set(m[0],m[1],m[2]),r.add(x)}}return o}_createHolographicCube(e){const t=new g;t.name="holographic-outer-shell",e.computeBoundingBox();const o=new $({color:62463,transparent:!0,opacity:.35,metalness:.1,roughness:.2,clearcoat:.3,side:w,depthWrite:!1});o.renderOrder=1;const s=new p(e,o);t.add(s);const r=new y({color:65535,transparent:!0,opacity:.9});r.depthWrite=!1,r.renderOrder=2;const n=new b(e),f=new v(n,r);s.add(f);const u=e.boundingBox;if(u){const{min:i,max:a}=u,l=[[i.x,i.y,i.z],[a.x,i.y,i.z],[i.x,a.y,i.z],[a.x,a.y,i.z],[i.x,i.y,a.z],[a.x,i.y,a.z],[i.x,a.y,a.z],[a.x,a.y,a.z]],c=new _({color:16711731});c.depthWrite=!1,c.renderOrder=3;const d=new M(.005,12,12);for(const h of l){const m=new p(d,c);m.position.set(h[0],h[1],h[2]),s.add(m)}}return t}_applyHolographicStyle(e){this._context?.objectLoader?this._context.objectLoader.applyHolographicStyle(e):this._applyHolographicStyleInline(e)}_applyHolographicStyleInline(e){const t=new z({color:62463,transparent:!0,opacity:.65,metalness:.2,roughness:.1,side:w,depthWrite:!1});t.renderOrder=1;const o=new y({color:65535,transparent:!0,opacity:.9});o.depthWrite=!1,o.renderOrder=2;const s=new _({color:16711731});s.depthWrite=!1,s.renderOrder=3;const r=new M(.005,12,12);e.traverse(n=>{if(!n.isMesh)return;const f=Array.isArray(n.material)?n.material:[n.material];for(const c of f)c&&c.dispose();n.material=t;const u=n.getObjectByName("corner-markers");u&&(u.parent?.remove(u),u.traverse(c=>{c.geometry&&c.geometry.dispose(),c.material&&!Array.isArray(c.material)&&c.material.dispose()}));const i=new b(n.geometry),a=new v(i,o);n.add(a),n.geometry.computeBoundingBox();const l=n.geometry.boundingBox;if(l){const{min:c,max:d}=l,h=[[c.x,c.y,c.z],[d.x,c.y,c.z],[c.x,d.y,c.z],[d.x,d.y,c.z],[c.x,c.y,d.z],[d.x,c.y,d.z],[c.x,d.y,d.z],[d.x,d.y,d.z]],m=new g;m.name="corner-markers";for(const x of h){const E=new p(r,s);E.position.set(x[0],x[1],x[2]),m.add(E)}n.add(m)}})}_createHolographicCube(e){const t=new g;t.name="holographic-cube-fallback";const o=new z({color:62463,transparent:!0,opacity:.65,metalness:.2,roughness:.1,side:w,depthWrite:!1});o.renderOrder=1;const s=new p(e,o);t.add(s);const r=new y({color:65535,transparent:!0,opacity:.9});r.depthWrite=!1,r.renderOrder=2;const n=new b(e),f=new v(n,r);s.add(f),e.computeBoundingBox();const u=e.boundingBox;if(u){const{min:i,max:a}=u,l=[[i.x,i.y,i.z],[a.x,i.y,i.z],[i.x,a.y,i.z],[a.x,a.y,i.z],[i.x,i.y,a.z],[a.x,i.y,a.z],[i.x,a.y,a.z],[a.x,a.y,a.z]],c=new _({color:16711731});c.depthWrite=!1,c.renderOrder=3;const d=new M(.005,12,12);for(const h of l){const m=new p(d,c);m.position.set(h[0],h[1],h[2]),s.add(m)}}return t}}export{D as Lesson};
