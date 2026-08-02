import{Y as c,aI as l,aP as h,aO as g,x as d,H as o,J as b,aD as x,w as m,aX as v,z as A,y as E,E as w,i as u,K as C}from"./three-DNXDuorN.js";const S={id:"symmetry_reflection",title:"Symmetry & Reflection (NCERT Activity)",category:"Geometry & Patterns",description:"AR visualization of 2D line symmetry, 3D reflection planes, mirror images, and order of rotational symmetry (Square, Hexagon, Circle).",supportedMarkerIds:[1,2,3,4,5,-1],defaultDimensions:{size:.1}};class I{constructor(){this._context=null,this._active=!1,this._config=S,this._activeAnchors=new Map,this._shape="square",this._rotAngle=0,this._showReflection=!0,this._uiCardEl=null,this._listeners=[]}async initialize(e){this._context=e,console.log("SymmetryReflectionLesson: Initialized.")}getMetadata(){return this._config}async activate(){if(this._active)return;this._active=!0,console.log("SymmetryReflectionLesson: Activating..."),this._mountUI(),this._subscribeEvents();const e=this._context?.anchorManager?.getAllAnchors()||[];for(const t of e)this._isSupportedTag(t.tagId)&&await this._attachToAnchor(t.tagId,t.anchor);if(this._activeAnchors.size===0&&this._context?.scene){const t=new c;t.name="symmetry-fallback-anchor",t.position.set(0,0,-.3),this._context.scene.add(t),this._attachToAnchor(-1,t)}}async deactivate(){if(!this._active)return;console.log("SymmetryReflectionLesson: Deactivating..."),this._unmountUI(),this._unsubscribeEvents(),this._detachFromAllAnchors();const e=this._context?.scene?.getObjectByName("symmetry-fallback-anchor");e&&(this._context.scene.remove(e),this._disposeObject(e)),this._active=!1}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log("SymmetryReflectionLesson: Disposed.")}_buildSymmetryMesh(){const e=new c;e.name="symmetry-group";const t=.08;let s;switch(this._shape){case"triangle":s=new g(t,.005,3);break;case"square":s=new l(t,.005,t);break;case"hexagon":s=new h(t,t,.005,6);break;case"circle":s=new h(t,t,.005,32);break;default:s=new l(t,.005,t);break}const n=new d({color:3900150,transparent:!0,opacity:.85,roughness:.3}),i=new o(s,n);i.rotation.y=this._rotAngle*Math.PI/180,i.add(new b(new x(s),new m({color:6333946}))),e.add(i);const y=new v(t*2.2,t*1.5),p=new A({color:15680580,transparent:!0,opacity:.35,side:E}),a=new o(y,p);a.rotation.y=Math.PI/2,e.add(a);const f=new w().setFromPoints([new u(0,-t,0),new u(0,t,0)]);if(e.add(new C(f,new m({color:15680580,linewidth:3}))),this._showReflection){const _=new d({color:1096065,transparent:!0,opacity:.4,roughness:.3}),r=new o(s,_);r.position.set(-i.position.x,i.position.y,i.position.z),r.rotation.y=-i.rotation.y,e.add(r)}return e}async _attachToAnchor(e,t){if(!t)return;this._detachFromAnchor(e);const s=this._buildSymmetryMesh();s.name=`symmetry-${e}`,t.add(s),this._activeAnchors.set(e,t)}_detachFromAnchor(e){const t=this._activeAnchors.get(e);if(t){const s=t.getObjectByName(`symmetry-${e}`);s&&(t.remove(s),this._disposeObject(s)),this._activeAnchors.delete(e)}}_detachFromAllAnchors(){for(const e of Array.from(this._activeAnchors.keys()))this._detachFromAnchor(e)}_updateAllAnchors(){for(const[e,t]of this._activeAnchors)if(t){const s=t.getObjectByName(`symmetry-${e}`);s&&(t.remove(s),this._disposeObject(s));const n=this._buildSymmetryMesh();n.name=`symmetry-${e}`,t.add(n)}}_mountUI(){if(!(typeof document>"u"||this._uiCardEl)){if(!document.getElementById("symmetry-styles")){const e=document.createElement("style");e.id="symmetry-styles",e.textContent=`
                #symmetry-card {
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
                #symmetry-card h3 {
                    margin: 0 0 10px 0;
                    font-size: 15px;
                    color: #60a5fa;
                }
                #symmetry-card select, #symmetry-card input {
                    width: 100%;
                    margin-top: 4px;
                    padding: 6px;
                    background: #1e293b;
                    border: 1px solid #475569;
                    color: #fff;
                    border-radius: 6px;
                }
                .symm-info-box {
                    background: rgba(30, 41, 59, 0.8);
                    border-left: 3px solid #38bdf8;
                    padding: 8px;
                    margin-top: 10px;
                    font-size: 12px;
                    border-radius: 4px;
                }
            `,document.head.appendChild(e)}this._uiCardEl=document.createElement("div"),this._uiCardEl.id="symmetry-card",this._renderUIContent(),document.body.appendChild(this._uiCardEl),this._bindUIEvents()}}_renderUIContent(){if(!this._uiCardEl)return;const e=this._getSymmetryInfo(this._shape);this._uiCardEl.innerHTML=`
            <h3>🦋 Symmetry & Reflection</h3>

            <label style="font-size: 11px; color: #94a3b8;">Select Geometric Shape:</label>
            <select id="select-symm-shape">
                <option value="square" ${this._shape==="square"?"selected":""}>Square (4 Lines of Symmetry)</option>
                <option value="triangle" ${this._shape==="triangle"?"selected":""}>Equilateral Triangle (3 Lines)</option>
                <option value="hexagon" ${this._shape==="hexagon"?"selected":""}>Regular Hexagon (6 Lines)</option>
                <option value="circle" ${this._shape==="circle"?"selected":""}>Circle (Infinite Lines)</option>
            </select>

            <div style="margin-top: 8px;">
                <label style="font-size: 12px; color: #94a3b8; display: flex; justify-space: space-between;">
                    <span>Rotate Shape:</span>
                    <strong style="color: #60a5fa;">${this._rotAngle}°</strong>
                </label>
                <input type="range" id="slider-symm-rot" min="0" max="360" value="${this._rotAngle}" style="width: 100%; margin-top: 4px;">
            </div>

            <div class="symm-info-box">
                <strong>Lines of Symmetry: <span style="color: #38bdf8;">${e.lines}</span></strong><br/>
                <strong>Rotational Order: <span style="color: #10b981;">${e.order}</span></strong> (${e.angle})
            </div>
        `}_bindUIEvents(){if(!this._uiCardEl)return;const e=this._uiCardEl.querySelector("#select-symm-shape"),t=this._uiCardEl.querySelector("#slider-symm-rot");e&&e.addEventListener("change",s=>{this._shape=s.target.value,this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),t&&t.addEventListener("input",s=>{this._rotAngle=parseInt(s.target.value),this._updateAllAnchors(),this._renderUIContent()})}_getSymmetryInfo(e){switch(e){case"square":return{lines:"4 (2 diagonals, 2 mid-lines)",order:"Order 4",angle:"90° step"};case"triangle":return{lines:"3 (medians)",order:"Order 3",angle:"120° step"};case"hexagon":return{lines:"6",order:"Order 6",angle:"60° step"};case"circle":return{lines:"Infinite (any diameter)",order:"Infinite Order",angle:"Any angle"};default:return{lines:"4",order:"Order 4",angle:"90° step"}}}_unmountUI(){this._uiCardEl&&(this._uiCardEl.parentNode&&this._uiCardEl.parentNode.removeChild(this._uiCardEl),this._uiCardEl=null)}_subscribeEvents(){if(!this._context?.eventBus)return;const e=this._context.eventBus,t=async({tagId:n,anchor:i})=>{this._isSupportedTag(n)&&await this._attachToAnchor(n,i)},s=({tagId:n})=>this._detachFromAnchor(n);e.on("ANCHOR_CREATED",t),e.on("ANCHOR_REMOVED",s),this._listeners.push({evt:"ANCHOR_CREATED",fn:t}),this._listeners.push({evt:"ANCHOR_REMOVED",fn:s})}_unsubscribeEvents(){if(!this._context?.eventBus)return;const e=this._context.eventBus;for(const{evt:t,fn:s}of this._listeners)e.off(t,s);this._listeners=[]}_isSupportedTag(e){return[1,2,3,4,5,-1].includes(Number(e))}_disposeObject(e){e&&e.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(n=>n&&n.dispose())})}}export{I as Lesson};
