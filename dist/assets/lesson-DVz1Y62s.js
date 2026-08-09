import{C as e,F as t,P as n,S as r,U as i,_ as a,g as o,j as s,m as c,s as l,v as u,y as d}from"./three-CUuU6rDp.js";var f={id:`angles_protractor`,title:`Angles & Protractor Tool`,category:`Geometry & Measurement`,description:`AR protractor tool demonstrating angle measurement (0°-360°), angle types (Acute, Right, Obtuse, Reflex), and Complementary / Supplementary angle pairs.`,supportedMarkerIds:[0,-1],defaultDimensions:{radius:.1}},p=class{constructor(){this._context=null,this._active=!1,this._config=f,this._activeAnchors=new Map,this._angle=60,this._mode=`types`,this._uiCardEl=null,this._listeners=[]}async initialize(e){this._context=e,console.log(`AnglesProtractorLesson: Initialized.`)}getMetadata(){return this._config}async activate(){if(this._active)return;this._active=!0,console.log(`AnglesProtractorLesson: Activating...`),this._mountUI(),this._subscribeEvents();let e=this._context?.anchorManager?.getAllAnchors()||[];for(let t of e)this._isSupportedTag(t.tagId)&&await this._attachToAnchor(t.tagId,t.anchor)}async deactivate(){this._active&&=(console.log(`AnglesProtractorLesson: Deactivating...`),this._unmountUI(),this._unsubscribeEvents(),this._detachFromAllAnchors(),!1)}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log(`AnglesProtractorLesson: Disposed.`)}_buildProtractorMesh(){let f=new o;f.name=`protractor-group`;let p=.1,m=this._angle*Math.PI/180,h=new s(.02,p,64,1,0,Math.PI),g=new e({color:3900150,transparent:!0,opacity:.25,side:2}),_=new r(h,g);_.rotation.x=-Math.PI/2,f.add(_);let v=new d(new c(h),new u({color:6333946}));_.add(v);let y=new u({color:15680580,linewidth:3}),b=new l().setFromPoints([new i(0,0,0),new i(p*1.15,0,0)]);f.add(new a(b,y));let x=new u({color:1096065,linewidth:3}),S=new l().setFromPoints([new i(0,0,0),new i(p*1.15*Math.cos(m),0,-.1*1.15*Math.sin(m))]);f.add(new a(S,x));let C=new n;C.moveTo(0,0),C.arc(0,0,p*.7,0,m,!1),C.lineTo(0,0);let w=new t(C);w.rotateX(-Math.PI/2);let T=new r(w,new e({color:1096065,transparent:!0,opacity:.4,side:2}));if(f.add(T),this._mode===`complementary`||this._mode===`supplementary`){let e=(this._mode===`complementary`?90:180)*Math.PI/180,t=new l().setFromPoints([new i(0,0,0),new i(p*1.15*Math.cos(e),0,-.1*1.15*Math.sin(e))]);f.add(new a(t,new u({color:16096779,linewidth:2})))}return f}async _attachToAnchor(e,t){if(!t)return;this._detachFromAnchor(e);let n=this._buildProtractorMesh();n.name=`protractor-${e}`,t.add(n),this._activeAnchors.set(e,t)}_detachFromAnchor(e){let t=this._activeAnchors.get(e);if(t){let n=t.getObjectByName(`protractor-${e}`);n&&(t.remove(n),this._disposeObject(n)),this._activeAnchors.delete(e)}}_detachFromAllAnchors(){for(let e of Array.from(this._activeAnchors.keys()))this._detachFromAnchor(e)}_updateAllAnchors(){for(let[e,t]of this._activeAnchors)if(t){let n=t.getObjectByName(`protractor-${e}`);n&&(t.remove(n),this._disposeObject(n));let r=this._buildProtractorMesh();r.name=`protractor-${e}`,t.add(r)}}_mountUI(){if(!(typeof document>`u`||this._uiCardEl)){if(!document.getElementById(`angles-styles`)){let e=document.createElement(`style`);e.id=`angles-styles`,e.textContent=`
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
            `,document.head.appendChild(e)}this._uiCardEl=document.createElement(`div`),this._uiCardEl.id=`angles-card`,this._renderUIContent(),document.body.appendChild(this._uiCardEl),this._bindUIEvents()}}_renderUIContent(){if(!this._uiCardEl)return;let e=this._angle,t=this._classifyAngle(e),n=``;this._mode===`complementary`?n=`Complementary Pair: ${e}° + ${90-e}° = 90°`:this._mode===`supplementary`&&(n=`Supplementary Pair: ${e}° + ${180-e}° = 180°`),this._uiCardEl.innerHTML=`
            <h3>📐 Interactive AR Protractor</h3>

            <div class="angle-row">
                <button class="angle-btn ${this._mode===`types`?`active`:``}" id="btn-ang-types">Angle Types</button>
                <button class="angle-btn ${this._mode===`complementary`?`active`:``}" id="btn-ang-comp">Complementary (90°)</button>
                <button class="angle-btn ${this._mode===`supplementary`?`active`:``}" id="btn-ang-supp">Supplementary (180°)</button>
            </div>

            <div style="margin-top: 8px;">
                <label style="font-size: 12px; color: #94a3b8; display: flex; justify-space: space-between;">
                    <span>Measured Angle θ:</span>
                    <strong style="color: #10b981; font-size: 14px;">${e}°</strong>
                </label>
                <input type="range" id="slider-angle" min="0" max="${this._mode===`complementary`?90:180}" value="${e}" style="width: 100%; margin-top: 4px;">
            </div>

            <div class="angle-info-box">
                <strong>Classification: <span style="color: #60a5fa;">${t}</span></strong><br/>
                ${n?`<span style="color: #f59e0b;">${n}</span>`:`<span style="color: #94a3b8; font-size: 11px;">Use slider to rotate angle ray dynamically.</span>`}
            </div>
        `}_bindUIEvents(){if(!this._uiCardEl)return;let e=this._uiCardEl.querySelector(`#btn-ang-types`),t=this._uiCardEl.querySelector(`#btn-ang-comp`),n=this._uiCardEl.querySelector(`#btn-ang-supp`),r=this._uiCardEl.querySelector(`#slider-angle`);e&&e.addEventListener(`click`,()=>{this._mode=`types`,this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),t&&t.addEventListener(`click`,()=>{this._mode=`complementary`,this._angle>90&&(this._angle=45),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),n&&n.addEventListener(`click`,()=>{this._mode=`supplementary`,this._angle>180&&(this._angle=120),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),r&&r.addEventListener(`input`,e=>{this._angle=parseInt(e.target.value),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()})}_classifyAngle(e){return e===0?`Zero Angle (0°)`:e<90?`Acute Angle (< 90°)`:e===90?`Right Angle (90°)`:e<180?`Obtuse Angle (90° - 180°)`:e===180?`Straight Angle (180°)`:`Reflex Angle (> 180°)`}_unmountUI(){this._uiCardEl&&=(this._uiCardEl.parentNode&&this._uiCardEl.parentNode.removeChild(this._uiCardEl),null)}_subscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus,t=async({tagId:e,anchor:t})=>{this._isSupportedTag(e)&&await this._attachToAnchor(e,t)},n=({tagId:e})=>this._detachFromAnchor(e);e.on(`ANCHOR_CREATED`,t),e.on(`ANCHOR_REMOVED`,n),this._listeners.push({evt:`ANCHOR_CREATED`,fn:t}),this._listeners.push({evt:`ANCHOR_REMOVED`,fn:n})}_unsubscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus;for(let{evt:t,fn:n}of this._listeners)e.off(t,n);this._listeners=[]}_isSupportedTag(e){return[0,-1].includes(Number(e))}_disposeObject(e){e&&e.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e&&e.dispose())})}};export{p as Lesson};