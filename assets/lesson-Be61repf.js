import{Y as u,aT as w,z as _,y as m,H as g,U as C,aD as M,w as i,E as l,i as o,K as d,aU as I,aV as T}from"./three-DNXDuorN.js";const P={id:"angles_protractor",title:"Angles & Protractor Tool",category:"Geometry & Measurement",description:"AR protractor tool demonstrating angle measurement (0°-360°), angle types (Acute, Right, Obtuse, Reflex), and Complementary / Supplementary angle pairs.",supportedMarkerIds:[1,2,3,4,5,-1],defaultDimensions:{radius:.1}};class S{constructor(){this._context=null,this._active=!1,this._config=P,this._activeAnchors=new Map,this._angle=60,this._mode="types",this._uiCardEl=null,this._listeners=[]}async initialize(t){this._context=t,console.log("AnglesProtractorLesson: Initialized.")}getMetadata(){return this._config}async activate(){if(this._active)return;this._active=!0,console.log("AnglesProtractorLesson: Activating..."),this._mountUI(),this._subscribeEvents();const t=this._context?.anchorManager?.getAllAnchors()||[];for(const e of t)this._isSupportedTag(e.tagId)&&await this._attachToAnchor(e.tagId,e.anchor);if(this._activeAnchors.size===0&&this._context?.scene){const e=new u;e.name="angles-fallback-anchor",e.position.set(0,0,-.3),this._context.scene.add(e),this._attachToAnchor(-1,e)}}async deactivate(){if(!this._active)return;console.log("AnglesProtractorLesson: Deactivating..."),this._unmountUI(),this._unsubscribeEvents(),this._detachFromAllAnchors();const t=this._context?.scene?.getObjectByName("angles-fallback-anchor");t&&(this._context.scene.remove(t),this._disposeObject(t)),this._active=!1}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log("AnglesProtractorLesson: Disposed.")}_buildProtractorMesh(){const t=new u;t.name="protractor-group";const e=.1,n=this._angle*Math.PI/180,s=new w(.02,e,64,1,0,Math.PI),a=new _({color:3900150,transparent:!0,opacity:.25,side:m}),c=new g(s,a);c.rotation.x=-Math.PI/2,t.add(c);const f=new C(new M(s),new i({color:6333946}));c.add(f);const b=new i({color:15680580,linewidth:3}),y=new l().setFromPoints([new o(0,0,0),new o(e*1.15,0,0)]);t.add(new d(y,b));const A=new i({color:1096065,linewidth:3}),v=new l().setFromPoints([new o(0,0,0),new o(e*1.15*Math.cos(n),0,-e*1.15*Math.sin(n))]);t.add(new d(v,A));const r=new I;r.moveTo(0,0),r.arc(0,0,e*.7,0,n,!1),r.lineTo(0,0);const h=new T(r);h.rotateX(-Math.PI/2);const x=new g(h,new _({color:1096065,transparent:!0,opacity:.4,side:m}));if(t.add(x),this._mode==="complementary"||this._mode==="supplementary"){const p=(this._mode==="complementary"?90:180)*Math.PI/180,E=new l().setFromPoints([new o(0,0,0),new o(e*1.15*Math.cos(p),0,-e*1.15*Math.sin(p))]);t.add(new d(E,new i({color:16096779,linewidth:2})))}return t}async _attachToAnchor(t,e){if(!e)return;this._detachFromAnchor(t);const n=this._buildProtractorMesh();n.name=`protractor-${t}`,e.add(n),this._activeAnchors.set(t,e)}_detachFromAnchor(t){const e=this._activeAnchors.get(t);if(e){const n=e.getObjectByName(`protractor-${t}`);n&&(e.remove(n),this._disposeObject(n)),this._activeAnchors.delete(t)}}_detachFromAllAnchors(){for(const t of Array.from(this._activeAnchors.keys()))this._detachFromAnchor(t)}_updateAllAnchors(){for(const[t,e]of this._activeAnchors)if(e){const n=e.getObjectByName(`protractor-${t}`);n&&(e.remove(n),this._disposeObject(n));const s=this._buildProtractorMesh();s.name=`protractor-${t}`,e.add(s)}}_mountUI(){if(!(typeof document>"u"||this._uiCardEl)){if(!document.getElementById("angles-styles")){const t=document.createElement("style");t.id="angles-styles",t.textContent=`
                #angles-card {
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
                #angles-card h3 {
                    margin: 0 0 10px 0;
                    font-size: 15px;
                    color: #60a5fa;
                }
                .angle-row {
                    display: flex;
                    gap: 6px;
                    margin-bottom: 8px;
                }
                .angle-btn {
                    flex: 1;
                    padding: 6px;
                    background: #1e293b;
                    border: 1px solid #475569;
                    color: #fff;
                    border-radius: 6px;
                    cursor: pointer;
                    font-size: 11px;
                }
                .angle-btn.active {
                    background: #2563eb;
                    border-color: #60a5fa;
                }
                .angle-info-box {
                    background: rgba(30, 41, 59, 0.8);
                    border-left: 3px solid #10b981;
                    padding: 8px;
                    margin-top: 10px;
                    font-size: 12px;
                    border-radius: 4px;
                }
            `,document.head.appendChild(t)}this._uiCardEl=document.createElement("div"),this._uiCardEl.id="angles-card",this._renderUIContent(),document.body.appendChild(this._uiCardEl),this._bindUIEvents()}}_renderUIContent(){if(!this._uiCardEl)return;const t=this._angle,e=this._classifyAngle(t);let n="";if(this._mode==="complementary"){const s=90-t;n=`Complementary Pair: ${t}° + ${s}° = 90°`}else if(this._mode==="supplementary"){const s=180-t;n=`Supplementary Pair: ${t}° + ${s}° = 180°`}this._uiCardEl.innerHTML=`
            <h3>📐 Interactive AR Protractor</h3>

            <div class="angle-row">
                <button class="angle-btn ${this._mode==="types"?"active":""}" id="btn-ang-types">Angle Types</button>
                <button class="angle-btn ${this._mode==="complementary"?"active":""}" id="btn-ang-comp">Complementary (90°)</button>
                <button class="angle-btn ${this._mode==="supplementary"?"active":""}" id="btn-ang-supp">Supplementary (180°)</button>
            </div>

            <div style="margin-top: 8px;">
                <label style="font-size: 12px; color: #94a3b8; display: flex; justify-space: space-between;">
                    <span>Measured Angle θ:</span>
                    <strong style="color: #10b981; font-size: 14px;">${t}°</strong>
                </label>
                <input type="range" id="slider-angle" min="0" max="${this._mode==="complementary"?90:180}" value="${t}" style="width: 100%; margin-top: 4px;">
            </div>

            <div class="angle-info-box">
                <strong>Classification: <span style="color: #60a5fa;">${e}</span></strong><br/>
                ${n?`<span style="color: #f59e0b;">${n}</span>`:'<span style="color: #94a3b8; font-size: 11px;">Use slider to rotate angle ray dynamically.</span>'}
            </div>
        `}_bindUIEvents(){if(!this._uiCardEl)return;const t=this._uiCardEl.querySelector("#btn-ang-types"),e=this._uiCardEl.querySelector("#btn-ang-comp"),n=this._uiCardEl.querySelector("#btn-ang-supp"),s=this._uiCardEl.querySelector("#slider-angle");t&&t.addEventListener("click",()=>{this._mode="types",this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),e&&e.addEventListener("click",()=>{this._mode="complementary",this._angle>90&&(this._angle=45),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),n&&n.addEventListener("click",()=>{this._mode="supplementary",this._angle>180&&(this._angle=120),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),s&&s.addEventListener("input",a=>{this._angle=parseInt(a.target.value),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()})}_classifyAngle(t){return t===0?"Zero Angle (0°)":t<90?"Acute Angle (< 90°)":t===90?"Right Angle (90°)":t<180?"Obtuse Angle (90° - 180°)":t===180?"Straight Angle (180°)":"Reflex Angle (> 180°)"}_unmountUI(){this._uiCardEl&&(this._uiCardEl.parentNode&&this._uiCardEl.parentNode.removeChild(this._uiCardEl),this._uiCardEl=null)}_subscribeEvents(){if(!this._context?.eventBus)return;const t=this._context.eventBus,e=async({tagId:s,anchor:a})=>{this._isSupportedTag(s)&&await this._attachToAnchor(s,a)},n=({tagId:s})=>this._detachFromAnchor(s);t.on("ANCHOR_CREATED",e),t.on("ANCHOR_REMOVED",n),this._listeners.push({evt:"ANCHOR_CREATED",fn:e}),this._listeners.push({evt:"ANCHOR_REMOVED",fn:n})}_unsubscribeEvents(){if(!this._context?.eventBus)return;const t=this._context.eventBus;for(const{evt:e,fn:n}of this._listeners)t.off(e,n);this._listeners=[]}_isSupportedTag(t){return[1,2,3,4,5,-1].includes(Number(t))}_disposeObject(t){t&&t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(s=>s&&s.dispose())})}}export{S as Lesson};
