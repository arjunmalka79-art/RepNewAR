import{P as e,S as t,T as n,b as r,g as i,h as a,m as o,v as s}from"./three-CUuU6rDp.js";var c={id:`fraction_kits`,title:`Fraction Kits & Circle Cutouts`,category:`Fractions & Decimals`,description:`Interactive AR visualization of NCERT physical fraction discs, equivalent fractions (1/2 = 2/4 = 3/6), sector angles, and fraction addition.`,supportedMarkerIds:[2,5,-1],defaultDimensions:{radius:.08}},l=class{constructor(){this._context=null,this._active=!1,this._config=c,this._activeAnchors=new Map,this._selectedFraction=4,this._compareFraction=8,this._count=2,this._uiCardEl=null,this._listeners=[]}async initialize(e){this._context=e,console.log(`FractionKitsLesson: Initialized.`)}getMetadata(){return this._config}async activate(){if(this._active)return;this._active=!0,console.log(`FractionKitsLesson: Activating...`),this._mountUI(),this._subscribeEvents();let e=this._context?.anchorManager?.getAllAnchors()||[];for(let t of e)this._isSupportedTag(t.tagId)&&await this._attachToAnchor(t.tagId,t.anchor)}async deactivate(){this._active&&=(console.log(`FractionKitsLesson: Deactivating...`),this._unmountUI(),this._unsubscribeEvents(),this._detachFromAllAnchors(),!1)}async dispose(){await this.deactivate(),this._context=null,this._config=null,console.log(`FractionKitsLesson: Disposed.`)}_buildFractionDiscs(){let c=new i;c.name=`fraction-discs-group`;let l=.08,u=.01,d=[15680580,3900150,1096065,16096779,9133302,15485081],f=new i;f.position.set(-.096,0,0);let p=this._selectedFraction,m=Math.min(this._count,p),h=Math.PI*2/p;for(let i=0;i<p;i++){let c=i<m,p=i*h,g=new n({color:c?d[i%d.length]:3359061,transparent:!0,opacity:c?.9:.25,roughness:.3}),_=new e;_.moveTo(0,0),_.arc(0,0,l,p,p+h,!1),_.lineTo(0,0);let v=new a(_,{depth:u,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.001,bevelThickness:.001});v.rotateX(-Math.PI/2);let y=new t(v,g);f.add(y),y.add(new r(new o(v),new s({color:16777215,opacity:.5,transparent:!0})))}c.add(f);let g=new i;g.position.set(l*1.2,0,0);let _=this._compareFraction,v=Math.round(m/p*_),y=Math.PI*2/_;for(let i=0;i<_;i++){let c=i<v,d=i*y,f=new n({color:c?1096065:3359061,transparent:!0,opacity:c?.9:.25,roughness:.3}),p=new e;p.moveTo(0,0),p.arc(0,0,l,d,d+y,!1),p.lineTo(0,0);let m=new a(p,{depth:u,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.001,bevelThickness:.001});m.rotateX(-Math.PI/2);let h=new t(m,f);g.add(h),h.add(new r(new o(m),new s({color:16777215,opacity:.5,transparent:!0})))}return c.add(g),c}async _attachToAnchor(e,t){if(!t)return;this._detachFromAnchor(e);let n=this._buildFractionDiscs();n.name=`fraction-discs-${e}`,t.add(n),this._activeAnchors.set(e,t)}_detachFromAnchor(e){let t=this._activeAnchors.get(e);if(t){let n=t.getObjectByName(`fraction-discs-${e}`);n&&(t.remove(n),this._disposeObject(n)),this._activeAnchors.delete(e)}}_detachFromAllAnchors(){for(let e of Array.from(this._activeAnchors.keys()))this._detachFromAnchor(e)}_updateAllAnchors(){for(let[e,t]of this._activeAnchors)if(t){let n=t.getObjectByName(`fraction-discs-${e}`);n&&(t.remove(n),this._disposeObject(n));let r=this._buildFractionDiscs();r.name=`fraction-discs-${e}`,t.add(r)}}_mountUI(){if(!(typeof document>`u`||this._uiCardEl)){if(!document.getElementById(`fraction-styles`)){let e=document.createElement(`style`);e.id=`fraction-styles`,e.textContent=`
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
            `,document.head.appendChild(e)}this._uiCardEl=document.createElement(`div`),this._uiCardEl.id=`fraction-card`,this._renderUIContent(),document.body.appendChild(this._uiCardEl),this._bindUIEvents()}}_renderUIContent(){if(!this._uiCardEl)return;let e=this._selectedFraction,t=this._count,n=this._compareFraction,r=Math.round(t/e*n),i=Math.round(t/e*100),a=Math.round(t/e*360);this._uiCardEl.innerHTML=`
            <h3>🍕 Fraction Kit & Equivalents</h3>

            <div style="display: flex; gap: 8px; margin-bottom: 8px;">
                <div style="flex: 1;">
                    <label style="font-size: 11px; color: #94a3b8;">Fraction (Slices):</label>
                    <select id="select-denom">
                        <option value="2" ${e===2?`selected`:``}>1/2 Discs</option>
                        <option value="3" ${e===3?`selected`:``}>1/3 Discs</option>
                        <option value="4" ${e===4?`selected`:``}>1/4 Discs</option>
                        <option value="6" ${e===6?`selected`:``}>1/6 Discs</option>
                        <option value="8" ${e===8?`selected`:``}>1/8 Discs</option>
                        <option value="12" ${e===12?`selected`:``}>1/12 Discs</option>
                    </select>
                </div>
                <div style="flex: 1;">
                    <label style="font-size: 11px; color: #94a3b8;">Compare With:</label>
                    <select id="select-compare">
                        <option value="4" ${n===4?`selected`:``}>1/4 Discs</option>
                        <option value="6" ${n===6?`selected`:``}>1/6 Discs</option>
                        <option value="8" ${n===8?`selected`:``}>1/8 Discs</option>
                        <option value="12" ${n===12?`selected`:``}>1/12 Discs</option>
                    </select>
                </div>
            </div>

            <div style="margin-top: 8px;">
                <label style="font-size: 12px; color: #94a3b8; display: flex; justify-content: space-between;">
                    <span>Active Slices Count:</span>
                    <strong>${t} / ${e}</strong>
                </label>
                <input type="range" id="slider-count" min="1" max="${e}" value="${t}">
            </div>

            <div class="frac-box">
                <strong>Equivalent Fraction Check:</strong><br/>
                <span style="font-size: 14px; font-weight: bold; color: #38bdf8;">${t}/${e} = ${r}/${n} = ${i}%</span><br/>
                <span style="color: #94a3b8; font-size: 11px;">Sector Angle: ${a}° (${t} × ${360/e}°)</span>
            </div>
        `}_bindUIEvents(){if(!this._uiCardEl)return;let e=this._uiCardEl.querySelector(`#select-denom`),t=this._uiCardEl.querySelector(`#select-compare`),n=this._uiCardEl.querySelector(`#slider-count`);e&&e.addEventListener(`change`,e=>{this._selectedFraction=parseInt(e.target.value),this._count=1,this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),t&&t.addEventListener(`change`,e=>{this._compareFraction=parseInt(e.target.value),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()}),n&&n.addEventListener(`input`,e=>{this._count=parseInt(e.target.value),this._updateAllAnchors(),this._renderUIContent(),this._bindUIEvents()})}_unmountUI(){this._uiCardEl&&=(this._uiCardEl.parentNode&&this._uiCardEl.parentNode.removeChild(this._uiCardEl),null)}_subscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus,t=async({tagId:e,anchor:t})=>{this._isSupportedTag(e)&&await this._attachToAnchor(e,t)},n=({tagId:e})=>this._detachFromAnchor(e);e.on(`ANCHOR_CREATED`,t),e.on(`ANCHOR_REMOVED`,n),this._listeners.push({evt:`ANCHOR_CREATED`,fn:t}),this._listeners.push({evt:`ANCHOR_REMOVED`,fn:n})}_unsubscribeEvents(){if(!this._context?.eventBus)return;let e=this._context.eventBus;for(let{evt:t,fn:n}of this._listeners)e.off(t,n);this._listeners=[]}_isSupportedTag(e){return[2,5,-1].includes(Number(e))}_disposeObject(e){e&&e.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e&&e.dispose())})}};export{l as Lesson};