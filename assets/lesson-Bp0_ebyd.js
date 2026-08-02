import{Y as u,x as h,w as p,aI as _,H as f,J as g,aD as m}from"./three-DNXDuorN.js";const x={id:"algebraic_identities",title:"Algebraic Identities: (a+b)² & (a+b)³",category:"Algebra & Geometry",description:"AR 3D tile and block visualizer proving algebraic identities (a+b)² = a² + 2ab + b² and (a+b)³ = a³ + 3a²b + 3ab² + b³ using physical kit blocks.",supportedMarkerIds:[1,2,3,4,5,-1],defaultDimensions:{a:3,b:2}};class A{constructor(){this._context=null,this._active=!1,this._config=x,this._activeAnchors=new Map,this._a=3,this._b=2,this._mode="2d",this._explode=.2,this._uiCardEl=null,this._listeners=[]}async initialize(t){this._context=t,console.log("AlgebraicIdentitiesLesson: Initialized.")}getMetadata(){return this._config}async activate(){if(this._active)return;this._active=!0,console.log("AlgebraicIdentitiesLesson: Activating..."),this._mountUI(),this._subscribeEvents();const t=this._context?.anchorManager?.getAllAnchors()||[];for(const e of t)this._isSupportedTag(e.tagId)&&await this._attachToAnchor(e.tagId,e.anchor);if(this._activeAnchors.size===0&&this._context?.scene){const e=new u;e.name="algebraic-fallback-anchor",e.position.set(0,0,-.3),this._context.scene.add(e),this._attachToAnchor(-1,e)}}async deactivate(){if(!this._active)return;console.log("AlgebraicIdentitiesLesson: Deactivating..."),this._unmountUI(),this._unsubscribeEvents(),this._detachFromAllAnchors();const t=this._context?.scene?.getObjectByName("algebraic-fallback-anchor");t&&(this._context.scene.remove(t),this._disposeObject(t)),this._active=!1}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log("AlgebraicIdentitiesLesson: Disposed.")}_buildIdentityBlocks(){const t=new u;t.name="algebraic-blocks-group";const e=.02,s=this._a*e,i=this._b*e,a=this._explode*.015,c=new h({color:3900150,transparent:!0,opacity:.9,roughness:.2}),l=new h({color:1096065,transparent:!0,opacity:.9,roughness:.2}),d=new h({color:16096779,transparent:!0,opacity:.9,roughness:.2}),b=new h({color:15680580,transparent:!0,opacity:.9,roughness:.2}),r=new p({color:16777215,opacity:.6,transparent:!0});if(this._mode==="2d")this._createSubBlock(t,s,s,.005,-i/2-a,-i/2-a,0,c,r,"a²"),this._createSubBlock(t,s,i,.005,-i/2-a,s/2+a,0,l,r,"ab"),this._createSubBlock(t,i,s,.005,s/2+a,-i/2-a,0,l,r,"ab"),this._createSubBlock(t,i,i,.005,s/2+a,s/2+a,0,d,r,"b²");else{const n=-i/2-a,o=s/2+a;this._createSubBlock(t,s,s,s,n,n,n,c,r,"a³"),this._createSubBlock(t,s,s,i,n,n,o,l,r,"a²b"),this._createSubBlock(t,s,i,s,n,o,n,l,r,"a²b"),this._createSubBlock(t,i,s,s,o,n,n,l,r,"a²b"),this._createSubBlock(t,s,i,i,n,o,o,d,r,"ab²"),this._createSubBlock(t,i,s,i,o,n,o,d,r,"ab²"),this._createSubBlock(t,i,i,s,o,o,n,d,r,"ab²"),this._createSubBlock(t,i,i,i,o,o,o,b,r,"b³")}return t}_createSubBlock(t,e,s,i,a,c,l,d,b,r){const n=new _(e,s,i),o=new f(n,d);o.position.set(a,c,l),o.add(new g(new m(n),b)),t.add(o)}async _attachToAnchor(t,e){if(!e)return;this._detachFromAnchor(t);const s=this._buildIdentityBlocks();s.name=`algebraic-blocks-${t}`,e.add(s),this._activeAnchors.set(t,e)}_detachFromAnchor(t){const e=this._activeAnchors.get(t);if(e){const s=e.getObjectByName(`algebraic-blocks-${t}`);s&&(e.remove(s),this._disposeObject(s)),this._activeAnchors.delete(t)}}_detachFromAllAnchors(){for(const t of Array.from(this._activeAnchors.keys()))this._detachFromAnchor(t)}_updateAllAnchors(){for(const[t,e]of this._activeAnchors)if(e){const s=e.getObjectByName(`algebraic-blocks-${t}`);s&&(e.remove(s),this._disposeObject(s));const i=this._buildIdentityBlocks();i.name=`algebraic-blocks-${t}`,e.add(i)}}_mountUI(){if(!(typeof document>"u"||this._uiCardEl)){if(!document.getElementById("algebraic-styles")){const t=document.createElement("style");t.id="algebraic-styles",t.textContent=`
                #algebraic-card {
                    position: fixed;
                    bottom: 20px;
                    left: 20px;
                    width: 320px;
                    background: rgba(15, 23, 42, 0.92);
                    border: 1px solid rgba(59, 130, 246, 0.5);
                    border-radius: 10px;
                    color: #f8fafc;
                    font-family: system-ui, sans-serif;
                    padding: 14px 16px;
                    z-index: 9999;
                    backdrop-filter: blur(8px);
                }
                #algebraic-card h3 {
                    margin: 0 0 10px 0;
                    font-size: 15px;
                    color: #60a5fa;
                }
                .algebraic-row {
                    display: flex;
                    gap: 8px;
                    margin-bottom: 8px;
                }
                .algebraic-btn {
                    flex: 1;
                    padding: 6px;
                    background: #1e293b;
                    border: 1px solid #475569;
                    color: #fff;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 12px;
                }
                .algebraic-btn.active {
                    background: #2563eb;
                    border-color: #60a5fa;
                }
                .calc-box {
                    background: rgba(30, 41, 59, 0.8);
                    border-left: 3px solid #38bdf8;
                    padding: 8px;
                    margin-top: 10px;
                    font-size: 12px;
                    border-radius: 4px;
                }
            `,document.head.appendChild(t)}this._uiCardEl=document.createElement("div"),this._uiCardEl.id="algebraic-card",this._renderUIContent(),document.body.appendChild(this._uiCardEl),this._bindUIEvents()}}_renderUIContent(){if(!this._uiCardEl)return;const t=this._a,e=this._b,s=this._mode==="2d"?Math.pow(t+e,2):Math.pow(t+e,3),i=this._mode==="2d"?`(${t} + ${e})² = ${t}² + 2(${t})(${e}) + ${e}² = ${t*t} + ${2*t*e} + ${e*e} = ${s}`:`(${t} + ${e})³ = ${t}³ + 3(${t}²)(${e}) + 3(${t})(${e}²) + ${e}³ = ${t*t*t} + ${3*t*t*e} + ${3*t*e*e} + ${e*e*e} = ${s}`;this._uiCardEl.innerHTML=`
            <h3>🧩 Algebraic Identity Visualizer</h3>
            <div class="algebraic-row">
                <button class="algebraic-btn ${this._mode==="2d"?"active":""}" id="btn-mode-2d">(a+b)² Square</button>
                <button class="algebraic-btn ${this._mode==="3d"?"active":""}" id="btn-mode-3d">(a+b)³ Cube</button>
            </div>

            <div style="margin-top: 8px;">
                <label style="font-size: 12px; color: #94a3b8; display: flex; justify-content: space-between;">
                    <span>Dimension a = <strong>${t}</strong></span>
                    <span>Dimension b = <strong>${e}</strong></span>
                </label>
                <div style="display: flex; gap: 8px; margin-top: 4px;">
                    <input type="range" id="slider-a" min="1" max="5" value="${t}" style="flex: 1;">
                    <input type="range" id="slider-b" min="1" max="5" value="${e}" style="flex: 1;">
                </div>
            </div>

            <div style="margin-top: 8px;">
                <label style="font-size: 12px; color: #94a3b8; display: flex; justify-content: space-between;">
                    <span>Explode Blocks View:</span>
                    <strong>${Math.round(this._explode*100)}%</strong>
                </label>
                <input type="range" id="slider-explode" min="0" max="1" step="0.05" value="${this._explode}" style="width: 100%; margin-top: 4px;">
            </div>

            <div class="calc-box">
                <strong>Identity Expansion:</strong><br/>
                <span style="font-family: monospace; color: #38bdf8; font-size: 11px;">${i}</span>
            </div>
        `}_bindUIEvents(){if(!this._uiCardEl)return;const t=this._uiCardEl.querySelector("#btn-mode-2d"),e=this._uiCardEl.querySelector("#btn-mode-3d");t&&t.addEventListener("click",()=>{this._mode="2d",this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),e&&e.addEventListener("click",()=>{this._mode="3d",this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()});const s=this._uiCardEl.querySelector("#slider-a"),i=this._uiCardEl.querySelector("#slider-b"),a=this._uiCardEl.querySelector("#slider-explode");s&&s.addEventListener("input",c=>{this._a=parseInt(c.target.value),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),i&&i.addEventListener("input",c=>{this._b=parseInt(c.target.value),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),a&&a.addEventListener("input",c=>{this._explode=parseFloat(c.target.value),this._updateAllAnchors()})}_unmountUI(){this._uiCardEl&&(this._uiCardEl.parentNode&&this._uiCardEl.parentNode.removeChild(this._uiCardEl),this._uiCardEl=null)}_subscribeEvents(){if(!this._context?.eventBus)return;const t=this._context.eventBus,e=async({tagId:i,anchor:a})=>{this._isSupportedTag(i)&&await this._attachToAnchor(i,a)},s=({tagId:i})=>this._detachFromAnchor(i);t.on("ANCHOR_CREATED",e),t.on("ANCHOR_REMOVED",s),this._listeners.push({evt:"ANCHOR_CREATED",fn:e}),this._listeners.push({evt:"ANCHOR_REMOVED",fn:s})}_unsubscribeEvents(){if(!this._context?.eventBus)return;const t=this._context.eventBus;for(const{evt:e,fn:s}of this._listeners)t.off(e,s);this._listeners=[]}_isSupportedTag(t){return[1,2,3,4,5,-1].includes(Number(t))}_disposeObject(t){t&&t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i&&i.dispose())})}}export{A as Lesson};
