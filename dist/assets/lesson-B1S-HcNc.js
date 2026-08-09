import{S as e,T as t,a as n,b as r,g as i,m as a,v as o}from"./three-CUuU6rDp.js";var s={id:`algebraic_identities`,title:`Algebraic Identities: (a+b)² & (a+b)³`,category:`Algebra & Geometry`,description:`AR 3D tile and block visualizer proving algebraic identities (a+b)² = a² + 2ab + b² and (a+b)³ = a³ + 3a²b + 3ab² + b³ using physical kit blocks.`,supportedMarkerIds:[1,-1],defaultDimensions:{a:3,b:2}},c=class{constructor(){this._context=null,this._active=!1,this._config=s,this._activeAnchors=new Map,this._a=3,this._b=2,this._mode=`2d`,this._explode=.2,this._uiCardEl=null,this._listeners=[]}async initialize(e){this._context=e,console.log(`AlgebraicIdentitiesLesson: Initialized.`)}getMetadata(){return this._config}async activate(){if(this._active)return;this._active=!0,console.log(`AlgebraicIdentitiesLesson: Activating...`),this._mountUI(),this._subscribeEvents();let e=this._context?.anchorManager?.getAllAnchors()||[];for(let t of e)this._isSupportedTag(t.tagId)&&await this._attachToAnchor(t.tagId,t.anchor)}async deactivate(){this._active&&=(console.log(`AlgebraicIdentitiesLesson: Deactivating...`),this._unmountUI(),this._unsubscribeEvents(),this._detachFromAllAnchors(),!1)}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log(`AlgebraicIdentitiesLesson: Disposed.`)}_buildIdentityBlocks(){let e=new i;e.name=`algebraic-blocks-group`;let n=.02,r=this._a*n,a=this._b*n,s=this._explode*.015,c=new t({color:3900150,transparent:!0,opacity:.9,roughness:.2}),l=new t({color:1096065,transparent:!0,opacity:.9,roughness:.2}),u=new t({color:16096779,transparent:!0,opacity:.9,roughness:.2}),d=new t({color:15680580,transparent:!0,opacity:.9,roughness:.2}),f=new o({color:16777215,opacity:.6,transparent:!0});if(this._mode===`2d`){let t=.005;this._createSubBlock(e,r,r,t,-a/2-s,-a/2-s,0,c,f,`a²`),this._createSubBlock(e,r,a,t,-a/2-s,r/2+s,0,l,f,`ab`),this._createSubBlock(e,a,r,t,r/2+s,-a/2-s,0,l,f,`ab`),this._createSubBlock(e,a,a,t,r/2+s,r/2+s,0,u,f,`b²`)}else{let t=-a/2-s,n=r/2+s;this._createSubBlock(e,r,r,r,t,t,t,c,f,`a³`),this._createSubBlock(e,r,r,a,t,t,n,l,f,`a²b`),this._createSubBlock(e,r,a,r,t,n,t,l,f,`a²b`),this._createSubBlock(e,a,r,r,n,t,t,l,f,`a²b`),this._createSubBlock(e,r,a,a,t,n,n,u,f,`ab²`),this._createSubBlock(e,a,r,a,n,t,n,u,f,`ab²`),this._createSubBlock(e,a,a,r,n,n,t,u,f,`ab²`),this._createSubBlock(e,a,a,a,n,n,n,d,f,`b³`)}return e}_createSubBlock(t,i,o,s,c,l,u,d,f,p){let m=new n(i,o,s),h=new e(m,d);h.position.set(c,l,u),h.add(new r(new a(m),f)),t.add(h)}async _attachToAnchor(e,t){if(!t)return;this._detachFromAnchor(e);let n=this._buildIdentityBlocks();n.name=`algebraic-blocks-${e}`,t.add(n),this._activeAnchors.set(e,t)}_detachFromAnchor(e){let t=this._activeAnchors.get(e);if(t){let n=t.getObjectByName(`algebraic-blocks-${e}`);n&&(t.remove(n),this._disposeObject(n)),this._activeAnchors.delete(e)}}_detachFromAllAnchors(){for(let e of Array.from(this._activeAnchors.keys()))this._detachFromAnchor(e)}_updateAllAnchors(){for(let[e,t]of this._activeAnchors)if(t){let n=t.getObjectByName(`algebraic-blocks-${e}`);n&&(t.remove(n),this._disposeObject(n));let r=this._buildIdentityBlocks();r.name=`algebraic-blocks-${e}`,t.add(r)}}_mountUI(){if(!(typeof document>`u`||this._uiCardEl)){if(!document.getElementById(`algebraic-styles`)){let e=document.createElement(`style`);e.id=`algebraic-styles`,e.textContent=`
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
            `,document.head.appendChild(e)}this._uiCardEl=document.createElement(`div`),this._uiCardEl.id=`algebraic-card`,this._renderUIContent(),document.body.appendChild(this._uiCardEl),this._bindUIEvents()}}_renderUIContent(){if(!this._uiCardEl)return;let e=this._a,t=this._b,n=this._mode===`2d`?(e+t)**2:(e+t)**3,r=this._mode===`2d`?`(${e} + ${t})² = ${e}² + 2(${e})(${t}) + ${t}² = ${e*e} + ${2*e*t} + ${t*t} = ${n}`:`(${e} + ${t})³ = ${e}³ + 3(${e}²)(${t}) + 3(${e})(${t}²) + ${t}³ = ${e*e*e} + ${3*e*e*t} + ${3*e*t*t} + ${t*t*t} = ${n}`;this._uiCardEl.innerHTML=`
            <h3>🧩 Algebraic Identity Visualizer</h3>
            <div class="algebraic-row">
                <button class="algebraic-btn ${this._mode===`2d`?`active`:``}" id="btn-mode-2d">(a+b)² Square</button>
                <button class="algebraic-btn ${this._mode===`3d`?`active`:``}" id="btn-mode-3d">(a+b)³ Cube</button>
            </div>

            <div style="margin-top: 8px;">
                <label style="font-size: 12px; color: #94a3b8; display: flex; justify-content: space-between;">
                    <span>Dimension a = <strong>${e}</strong></span>
                    <span>Dimension b = <strong>${t}</strong></span>
                </label>
                <div style="display: flex; gap: 8px; margin-top: 4px;">
                    <input type="range" id="slider-a" min="1" max="5" value="${e}" style="flex: 1;">
                    <input type="range" id="slider-b" min="1" max="5" value="${t}" style="flex: 1;">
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
                <span style="font-family: monospace; color: #38bdf8; font-size: 11px;">${r}</span>
            </div>
        `}_bindUIEvents(){if(!this._uiCardEl)return;let e=this._uiCardEl.querySelector(`#btn-mode-2d`),t=this._uiCardEl.querySelector(`#btn-mode-3d`);e&&e.addEventListener(`click`,()=>{this._mode=`2d`,this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),t&&t.addEventListener(`click`,()=>{this._mode=`3d`,this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()});let n=this._uiCardEl.querySelector(`#slider-a`),r=this._uiCardEl.querySelector(`#slider-b`),i=this._uiCardEl.querySelector(`#slider-explode`);n&&n.addEventListener(`input`,e=>{this._a=parseInt(e.target.value),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),r&&r.addEventListener(`input`,e=>{this._b=parseInt(e.target.value),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),i&&i.addEventListener(`input`,e=>{this._explode=parseFloat(e.target.value),this._updateAllAnchors()})}_unmountUI(){this._uiCardEl&&=(this._uiCardEl.parentNode&&this._uiCardEl.parentNode.removeChild(this._uiCardEl),null)}_subscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus,t=async({tagId:e,anchor:t})=>{this._isSupportedTag(e)&&await this._attachToAnchor(e,t)},n=({tagId:e})=>this._detachFromAnchor(e);e.on(`ANCHOR_CREATED`,t),e.on(`ANCHOR_REMOVED`,n),this._listeners.push({evt:`ANCHOR_CREATED`,fn:t}),this._listeners.push({evt:`ANCHOR_REMOVED`,fn:n})}_unsubscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus;for(let{evt:t,fn:n}of this._listeners)e.off(t,n);this._listeners=[]}_isSupportedTag(e){return[1,-1].includes(Number(e))}_disposeObject(e){e&&e.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e&&e.dispose())})}};export{c as Lesson};