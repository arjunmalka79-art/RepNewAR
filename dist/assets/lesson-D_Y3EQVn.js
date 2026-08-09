import{C as e,O as t,S as n,T as r,U as i,_ as a,a as o,b as s,d as c,f as l,g as u,m as d,s as f,v as p}from"./three-CUuU6rDp.js";var m={id:`symmetry_reflection`,title:`Symmetry & Reflection (NCERT Activity)`,category:`Geometry & Patterns`,description:`AR visualization of 2D line symmetry, 3D reflection planes, mirror images, and order of rotational symmetry (Square, Hexagon, Circle).`,supportedMarkerIds:[1,6,7,8,9,-1],defaultDimensions:{size:.1}},h=class{constructor(){this._context=null,this._active=!1,this._config=m,this._activeAnchors=new Map,this._shape=`square`,this._rotAngle=0,this._showReflection=!0,this._uiCardEl=null,this._listeners=[]}async initialize(e){this._context=e,console.log(`SymmetryReflectionLesson: Initialized.`)}getMetadata(){return this._config}async activate(){if(this._active)return;this._active=!0,console.log(`SymmetryReflectionLesson: Activating...`),this._mountUI(),this._subscribeEvents();let e=this._context?.anchorManager?.getAllAnchors()||[];for(let t of e)this._isSupportedTag(t.tagId)&&await this._attachToAnchor(t.tagId,t.anchor)}async deactivate(){this._active&&=(console.log(`SymmetryReflectionLesson: Deactivating...`),this._unmountUI(),this._unsubscribeEvents(),this._detachFromAllAnchors(),!1)}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log(`SymmetryReflectionLesson: Disposed.`)}_buildSymmetryMesh(){let m=new u;m.name=`symmetry-group`;let h=.08,g;switch(this._shape){case`triangle`:g=new c(h,.005,3);break;case`square`:g=new o(h,.005,h);break;case`hexagon`:g=new l(h,h,.005,6);break;case`circle`:g=new l(h,h,.005,32);break;default:g=new o(h,.005,h)}let _=new r({color:3900150,transparent:!0,opacity:.85,roughness:.3}),v=new n(g,_);v.rotation.y=this._rotAngle*Math.PI/180,v.add(new s(new d(g),new p({color:6333946}))),m.add(v);let y=new t(h*2.2,h*1.5),b=new e({color:15680580,transparent:!0,opacity:.35,side:2}),x=new n(y,b);x.rotation.y=Math.PI/2,m.add(x);let S=new f().setFromPoints([new i(0,-.08,0),new i(0,h,0)]);if(m.add(new a(S,new p({color:15680580,linewidth:3}))),this._showReflection){let e=new r({color:1096065,transparent:!0,opacity:.4,roughness:.3}),t=new n(g,e);t.position.set(-v.position.x,v.position.y,v.position.z),t.rotation.y=-v.rotation.y,m.add(t)}return m}async _attachToAnchor(e,t){if(!t)return;this._detachFromAnchor(e);let n=this._buildSymmetryMesh();n.name=`symmetry-${e}`,t.add(n),this._activeAnchors.set(e,t)}_detachFromAnchor(e){let t=this._activeAnchors.get(e);if(t){let n=t.getObjectByName(`symmetry-${e}`);n&&(t.remove(n),this._disposeObject(n)),this._activeAnchors.delete(e)}}_detachFromAllAnchors(){for(let e of Array.from(this._activeAnchors.keys()))this._detachFromAnchor(e)}_updateAllAnchors(){for(let[e,t]of this._activeAnchors)if(t){let n=t.getObjectByName(`symmetry-${e}`);n&&(t.remove(n),this._disposeObject(n));let r=this._buildSymmetryMesh();r.name=`symmetry-${e}`,t.add(r)}}_mountUI(){if(!(typeof document>`u`||this._uiCardEl)){if(!document.getElementById(`symmetry-styles`)){let e=document.createElement(`style`);e.id=`symmetry-styles`,e.textContent=`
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
            `,document.head.appendChild(e)}this._uiCardEl=document.createElement(`div`),this._uiCardEl.id=`symmetry-card`,this._renderUIContent(),document.body.appendChild(this._uiCardEl),this._bindUIEvents()}}_renderUIContent(){if(!this._uiCardEl)return;let e=this._getSymmetryInfo(this._shape);this._uiCardEl.innerHTML=`
            <h3>🦋 Symmetry & Reflection</h3>

            <label style="font-size: 11px; color: #94a3b8;">Select Geometric Shape:</label>
            <select id="select-symm-shape">
                <option value="square" ${this._shape===`square`?`selected`:``}>Square (4 Lines of Symmetry)</option>
                <option value="triangle" ${this._shape===`triangle`?`selected`:``}>Equilateral Triangle (3 Lines)</option>
                <option value="hexagon" ${this._shape===`hexagon`?`selected`:``}>Regular Hexagon (6 Lines)</option>
                <option value="circle" ${this._shape===`circle`?`selected`:``}>Circle (Infinite Lines)</option>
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
        `}_bindUIEvents(){if(!this._uiCardEl)return;let e=this._uiCardEl.querySelector(`#select-symm-shape`),t=this._uiCardEl.querySelector(`#slider-symm-rot`);e&&e.addEventListener(`change`,e=>{this._shape=e.target.value,this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),t&&t.addEventListener(`input`,e=>{this._rotAngle=parseInt(e.target.value),this._updateAllAnchors(),this._renderUIContent()})}_getSymmetryInfo(e){switch(e){case`square`:return{lines:`4 (2 diagonals, 2 mid-lines)`,order:`Order 4`,angle:`90° step`};case`triangle`:return{lines:`3 (medians)`,order:`Order 3`,angle:`120° step`};case`hexagon`:return{lines:`6`,order:`Order 6`,angle:`60° step`};case`circle`:return{lines:`Infinite (any diameter)`,order:`Infinite Order`,angle:`Any angle`};default:return{lines:`4`,order:`Order 4`,angle:`90° step`}}}_unmountUI(){this._uiCardEl&&=(this._uiCardEl.parentNode&&this._uiCardEl.parentNode.removeChild(this._uiCardEl),null)}_subscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus,t=async({tagId:e,anchor:t})=>{this._isSupportedTag(e)&&await this._attachToAnchor(e,t)},n=({tagId:e})=>this._detachFromAnchor(e);e.on(`ANCHOR_CREATED`,t),e.on(`ANCHOR_REMOVED`,n),this._listeners.push({evt:`ANCHOR_CREATED`,fn:t}),this._listeners.push({evt:`ANCHOR_REMOVED`,fn:n})}_unsubscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus;for(let{evt:t,fn:n}of this._listeners)e.off(t,n);this._listeners=[]}_isSupportedTag(e){return[1,6,7,8,9,-1].includes(Number(e))}_disposeObject(e){e&&e.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e&&e.dispose())})}};export{h as Lesson};