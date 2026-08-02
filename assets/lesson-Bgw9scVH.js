import{Y as u,x,aU as A,aW as y,H as E,J as C,aD as w,w as F}from"./three-DNXDuorN.js";const $={id:"fraction_kits",title:"Fraction Kits & Circle Cutouts",category:"Fractions & Decimals",description:"Interactive AR visualization of NCERT physical fraction discs, equivalent fractions (1/2 = 2/4 = 3/6), sector angles, and fraction addition.",supportedMarkerIds:[1,2,3,4,5,-1],defaultDimensions:{radius:.08}};class S{constructor(){this._context=null,this._active=!1,this._config=$,this._activeAnchors=new Map,this._selectedFraction=4,this._compareFraction=8,this._count=2,this._uiCardEl=null,this._listeners=[]}async initialize(t){this._context=t,console.log("FractionKitsLesson: Initialized.")}getMetadata(){return this._config}async activate(){if(this._active)return;this._active=!0,console.log("FractionKitsLesson: Activating..."),this._mountUI(),this._subscribeEvents();const t=this._context?.anchorManager?.getAllAnchors()||[];for(const e of t)this._isSupportedTag(e.tagId)&&await this._attachToAnchor(e.tagId,e.anchor);if(this._activeAnchors.size===0&&this._context?.scene){const e=new u;e.name="fractions-fallback-anchor",e.position.set(0,0,-.3),this._context.scene.add(e),this._attachToAnchor(-1,e)}}async deactivate(){if(!this._active)return;console.log("FractionKitsLesson: Deactivating..."),this._unmountUI(),this._unsubscribeEvents(),this._detachFromAllAnchors();const t=this._context?.scene?.getObjectByName("fractions-fallback-anchor");t&&(this._context.scene.remove(t),this._disposeObject(t)),this._active=!1}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log("FractionKitsLesson: Disposed.")}_buildFractionDiscs(){const t=new u;t.name="fraction-discs-group";const e=.08,s=.01,n=[15680580,3900150,1096065,16096779,9133302,15485081],a=new u;a.position.set(-e*1.2,0,0);const r=this._selectedFraction,m=Math.min(this._count,r),b=Math.PI*2/r;for(let i=0;i<r;i++){const l=i<m,d=i*b,_=new x({color:l?n[i%n.length]:3359061,transparent:!0,opacity:l?.9:.25,roughness:.3}),o=new A;o.moveTo(0,0),o.arc(0,0,e,d,d+b,!1),o.lineTo(0,0);const v={depth:s,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.001,bevelThickness:.001},c=new y(o,v);c.rotateX(-Math.PI/2);const h=new E(c,_);a.add(h),h.add(new C(new w(c),new F({color:16777215,opacity:.5,transparent:!0})))}t.add(a);const p=new u;p.position.set(e*1.2,0,0);const f=this._compareFraction,D=Math.round(m/r*f),g=Math.PI*2/f;for(let i=0;i<f;i++){const l=i<D,d=i*g,_=new x({color:l?1096065:3359061,transparent:!0,opacity:l?.9:.25,roughness:.3}),o=new A;o.moveTo(0,0),o.arc(0,0,e,d,d+g,!1),o.lineTo(0,0);const v={depth:s,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.001,bevelThickness:.001},c=new y(o,v);c.rotateX(-Math.PI/2);const h=new E(c,_);p.add(h),h.add(new C(new w(c),new F({color:16777215,opacity:.5,transparent:!0})))}return t.add(p),t}async _attachToAnchor(t,e){if(!e)return;this._detachFromAnchor(t);const s=this._buildFractionDiscs();s.name=`fraction-discs-${t}`,e.add(s),this._activeAnchors.set(t,e)}_detachFromAnchor(t){const e=this._activeAnchors.get(t);if(e){const s=e.getObjectByName(`fraction-discs-${t}`);s&&(e.remove(s),this._disposeObject(s)),this._activeAnchors.delete(t)}}_detachFromAllAnchors(){for(const t of Array.from(this._activeAnchors.keys()))this._detachFromAnchor(t)}_updateAllAnchors(){for(const[t,e]of this._activeAnchors)if(e){const s=e.getObjectByName(`fraction-discs-${t}`);s&&(e.remove(s),this._disposeObject(s));const n=this._buildFractionDiscs();n.name=`fraction-discs-${t}`,e.add(n)}}_mountUI(){if(!(typeof document>"u"||this._uiCardEl)){if(!document.getElementById("fraction-styles")){const t=document.createElement("style");t.id="fraction-styles",t.textContent=`
                #fraction-card {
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
                #fraction-card h3 {
                    margin: 0 0 10px 0;
                    font-size: 15px;
                    color: #60a5fa;
                }
                #fraction-card select, #fraction-card input {
                    width: 100%;
                    margin-top: 4px;
                    padding: 6px;
                    background: #1e293b;
                    border: 1px solid #475569;
                    color: #fff;
                    border-radius: 6px;
                }
                .frac-box {
                    background: rgba(30, 41, 59, 0.8);
                    border-left: 3px solid #10b981;
                    padding: 8px;
                    margin-top: 10px;
                    font-size: 12px;
                    border-radius: 4px;
                }
            `,document.head.appendChild(t)}this._uiCardEl=document.createElement("div"),this._uiCardEl.id="fraction-card",this._renderUIContent(),document.body.appendChild(this._uiCardEl),this._bindUIEvents()}}_renderUIContent(){if(!this._uiCardEl)return;const t=this._selectedFraction,e=this._count,s=this._compareFraction,n=Math.round(e/t*s),a=Math.round(e/t*100),r=Math.round(e/t*360);this._uiCardEl.innerHTML=`
            <h3>🍕 Fraction Kit & Equivalents</h3>

            <div style="display: flex; gap: 8px; margin-bottom: 8px;">
                <div style="flex: 1;">
                    <label style="font-size: 11px; color: #94a3b8;">Fraction (Slices):</label>
                    <select id="select-denom">
                        <option value="2" ${t===2?"selected":""}>1/2 Discs</option>
                        <option value="3" ${t===3?"selected":""}>1/3 Discs</option>
                        <option value="4" ${t===4?"selected":""}>1/4 Discs</option>
                        <option value="6" ${t===6?"selected":""}>1/6 Discs</option>
                        <option value="8" ${t===8?"selected":""}>1/8 Discs</option>
                        <option value="12" ${t===12?"selected":""}>1/12 Discs</option>
                    </select>
                </div>
                <div style="flex: 1;">
                    <label style="font-size: 11px; color: #94a3b8;">Compare With:</label>
                    <select id="select-compare">
                        <option value="4" ${s===4?"selected":""}>1/4 Discs</option>
                        <option value="6" ${s===6?"selected":""}>1/6 Discs</option>
                        <option value="8" ${s===8?"selected":""}>1/8 Discs</option>
                        <option value="12" ${s===12?"selected":""}>1/12 Discs</option>
                    </select>
                </div>
            </div>

            <div style="margin-top: 8px;">
                <label style="font-size: 12px; color: #94a3b8; display: flex; justify-content: space-between;">
                    <span>Active Slices Count:</span>
                    <strong>${e} / ${t}</strong>
                </label>
                <input type="range" id="slider-count" min="1" max="${t}" value="${e}">
            </div>

            <div class="frac-box">
                <strong>Equivalent Fraction Check:</strong><br/>
                <span style="font-size: 14px; font-weight: bold; color: #38bdf8;">${e}/${t} = ${n}/${s} = ${a}%</span><br/>
                <span style="color: #94a3b8; font-size: 11px;">Sector Angle: ${r}° (${e} × ${360/t}°)</span>
            </div>
        `}_bindUIEvents(){if(!this._uiCardEl)return;const t=this._uiCardEl.querySelector("#select-denom"),e=this._uiCardEl.querySelector("#select-compare"),s=this._uiCardEl.querySelector("#slider-count");t&&t.addEventListener("change",n=>{this._selectedFraction=parseInt(n.target.value),this._count=1,this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),e&&e.addEventListener("change",n=>{this._compareFraction=parseInt(n.target.value),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),s&&s.addEventListener("input",n=>{this._count=parseInt(n.target.value),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()})}_unmountUI(){this._uiCardEl&&(this._uiCardEl.parentNode&&this._uiCardEl.parentNode.removeChild(this._uiCardEl),this._uiCardEl=null)}_subscribeEvents(){if(!this._context?.eventBus)return;const t=this._context.eventBus,e=async({tagId:n,anchor:a})=>{this._isSupportedTag(n)&&await this._attachToAnchor(n,a)},s=({tagId:n})=>this._detachFromAnchor(n);t.on("ANCHOR_CREATED",e),t.on("ANCHOR_REMOVED",s),this._listeners.push({evt:"ANCHOR_CREATED",fn:e}),this._listeners.push({evt:"ANCHOR_REMOVED",fn:s})}_unsubscribeEvents(){if(!this._context?.eventBus)return;const t=this._context.eventBus;for(const{evt:e,fn:s}of this._listeners)t.off(e,s);this._listeners=[]}_isSupportedTag(t){return[1,2,3,4,5,-1].includes(Number(t))}_disposeObject(t){t&&t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(n=>n&&n.dispose())})}}export{S as Lesson};
