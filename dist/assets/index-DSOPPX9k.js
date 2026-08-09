const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./lesson-B1S-HcNc.js","./three-CUuU6rDp.js","./lesson-DVz1Y62s.js","./lesson-DiAG6l89.js","./lesson-6Ka3Z0MC.js","./lesson-D_Y3EQVn.js","./lesson-Uf6yGy5W.js"])))=>i.map(i=>d[i]);
import{A as e,C as t,D as n,E as r,F as i,G as a,H as o,I as s,K as c,L as l,N as u,O as d,P as f,R as p,S as m,T as h,U as g,V as _,W as v,b as y,c as b,d as x,g as S,i as C,k as w,l as T,m as E,n as D,o as ee,p as te,r as O,s as ne,t as re,v as k,w as A,x as j,z as M}from"./three-CUuU6rDp.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var ie=class{constructor(){this.listeners={}}on(e,t){this.listeners[e]||(this.listeners[e]=[]),this.listeners[e].push(t)}emit(e,t){this.listeners[e]&&this.listeners[e].forEach(e=>e(t))}off(e,t){this.listeners[e]&&(this.listeners[e]=this.listeners[e].filter(e=>e!==t))}},ae=class{constructor(e){this.eventBus=e,this.currentState=`idle`}setState(e,t={}){let n=this.currentState;this.currentState=e,this.eventBus.emit(`APP_STATE_CHANGED`,{oldState:n,newState:e,payload:t})}getState(){return this.currentState}},N={video:{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}},audio:!1},oe={NotAllowedError:`permission`,NotFoundError:`notfound`,NotReadableError:`hardware`,OverconstrainedError:`unsupported`},se=class{constructor(e,t){this._eventBus=e,this._stateMgr=t,this._videoEl=document.getElementById(`camera-feed`),this._stream=null,this._activeDeviceId=null,this._devices=[],this._running=!1,this._diagLogInterval=30,this._diagFrameCount=0,console.log(`[DIAG] CameraFeed constructed. videoEl:`,!!this._videoEl,`id:`,this._videoEl?.id||`none`),this._eventBus.on(`START_CAMERA`,()=>{this.start()})}async start(e){if(console.log(`[DIAG] CameraFeed.start() called. deviceId:`,e||`(default)`,`already running:`,this._running,`activeDeviceId:`,this._activeDeviceId),this._running&&this._activeDeviceId===e)return this._stream;this._running&&this._teardownStream();try{this._stateMgr.setState(`loading`,{reason:`camera`});let t=this._buildConstraints(e);console.log(`[DIAG] CameraFeed: requesting getUserMedia with constraints:`,JSON.stringify(t));let n=await navigator.mediaDevices.getUserMedia(t);console.log(`[DIAG] CameraFeed: stream CREATED successfully. tracks:`,n.getVideoTracks().length),this._stream=n,this._activeDeviceId=e??this._resolveActiveDeviceId(n),this._running=!0;let r=n.getVideoTracks()[0]?.getSettings?.();console.log(`[DIAG] CameraFeed: video track settings:`,r?JSON.stringify(r):`unavailable`),this._videoEl?(this._videoEl.srcObject=n,console.log(`[DIAG] CameraFeed: srcObject set, before play() — readyState:`,this._videoEl.readyState,`videoWidth:`,this._videoEl.videoWidth,`videoHeight:`,this._videoEl.videoHeight),await this._videoEl.play(),console.log(`[DIAG] CameraFeed: play() resolved — readyState:`,this._videoEl.readyState,`videoWidth:`,this._videoEl.videoWidth,`videoHeight:`,this._videoEl.videoHeight,`duration:`,this._videoEl.duration)):console.error(`[DIAG] CameraFeed: videoEl is NULL — cannot attach stream!`),this._bindDeviceChange();let i=this._findDeviceLabel(this._activeDeviceId);return console.log(`[DIAG] CameraFeed: emitting CAMERA_READY. deviceId:`,this._activeDeviceId,`label:`,i),this._eventBus.emit(`CAMERA_READY`,{deviceId:this._activeDeviceId,label:i,stream:n}),this._stateMgr.setState(`active`,{camera:this._activeDeviceId}),n}catch(e){console.error(`[DIAG] CameraFeed.start() FAILED:`,e.name,e.message),this._running=!1;let t=oe[e.name]??`hardware`;throw this._eventBus.emit(`CAMERA_ERROR`,{error:e,type:t}),this._stateMgr.setState(`error`,{reason:`camera`,type:t,message:e.message}),e}}stop(){this._running&&(this._teardownStream(),this._eventBus.emit(`CAMERA_STOPPED`,{}),this._stateMgr.setState(`idle`))}async getAvailableCameras(){try{let e=await navigator.mediaDevices.enumerateDevices();return this._devices=e.filter(e=>e.kind===`videoinput`),this._devices.map(e=>({deviceId:e.deviceId,label:e.label}))}catch(e){return this._eventBus.emit(`CAMERA_ERROR`,{error:e,type:`hardware`}),[]}}async switchCamera(e){if(!e)throw Error(`CameraFeed: switchCamera requires a deviceId.`);return e===this._activeDeviceId&&this._running?this._stream:(this.stop(),this.start(e).then(t=>{let n=this._findDeviceLabel(e);return this._eventBus.emit(`CAMERA_SWITCHED`,{deviceId:e,label:n,stream:t}),t}))}getActiveDeviceId(){return this._activeDeviceId}getVideoElement(){return this._videoEl}isRunning(){return this._running}_buildConstraints(e){let t=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?`environment`:`user`;return e?{video:{deviceId:{exact:e},...N.video},audio:!1}:{video:{facingMode:{ideal:t},...N.video},audio:!1}}_resolveActiveDeviceId(e){let t=e.getVideoTracks()[0];if(t){let e=t.getSettings();if(e.deviceId)return e.deviceId}return null}_findDeviceLabel(e){let t=this._devices.find(t=>t.deviceId===e);return t?t.label:`Camera ${e?.slice(0,8)??`unknown`}`}_teardownStream(){this._stream&&=(this._stream.getTracks().forEach(e=>e.stop()),null),this._videoEl&&(this._videoEl.srcObject=null),this._activeDeviceId=null,this._running=!1}_bindDeviceChange(){navigator.mediaDevices.removeEventListener(`devicechange`,this._onDeviceChange),navigator.mediaDevices.addEventListener(`devicechange`,this._onDeviceChange)}_onDeviceChange=async()=>{if(!this._running||!this._activeDeviceId)return;let e=(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind===`videoinput`);if(e.some(e=>e.deviceId===this._activeDeviceId))this._devices=e;else{let e=this._activeDeviceId;this._teardownStream(),this._eventBus.emit(`CAMERA_DISCONNECTED`,{deviceId:e}),this._stateMgr.setState(`error`,{reason:`camera_disconnect`,deviceId:e})}}},ce=class{constructor(){this._Module=null,this._ready=!1,this._initFn=null,this._destroyFn=null,this._setOptsFn=null,this._setPoseInfoFn=null,this._setImgBufferFn=null,this._setTagSizeFn=null,this._detectFn=null,this._opt={quad_decimate:1,quad_sigma:0,nthreads:1,refine_edges:1,max_detections:0,return_pose:1,return_solutions:1}}async initialize(e=null){if(typeof window.AprilTagWasm!=`function`)throw Error(`ApriltagWrapper: window.AprilTagWasm not available — script not loaded?`);let t=await window.AprilTagWasm();this._Module=t,this._initFn=t.cwrap(`atagjs_init`,`number`,[]),this._destroyFn=t.cwrap(`atagjs_destroy`,`number`,[]),this._setOptsFn=t.cwrap(`atagjs_set_detector_options`,`number`,[`number`,`number`,`number`,`number`,`number`,`number`,`number`]),this._setPoseInfoFn=t.cwrap(`atagjs_set_pose_info`,`number`,[`number`,`number`,`number`,`number`]),this._setImgBufferFn=t.cwrap(`atagjs_set_img_buffer`,`number`,[`number`,`number`,`number`]),this._setTagSizeFn=t.cwrap(`atagjs_set_tag_size`,null,[`number`,`number`]),this._detectFn=t.cwrap(`atagjs_detect`,`number`,[]),this._initFn();let n=[`tag36h11`];console.log(`ApriltagWrapper: Initialized with tag36h11`);let r=e||`tag25h9`;r!==`tag36h11`&&this._tryAddFamily(t,r,n),this._activeFamily=n.join(`+`),console.log(`ApriltagWrapper: Active families: `+this._activeFamily),this._setOptsFn(this._opt.quad_decimate,this._opt.quad_sigma,this._opt.nthreads,this._opt.refine_edges,this._opt.max_detections,this._opt.return_pose,this._opt.return_solutions),this._ready=!0}_tryAddFamily(e,t,n){try{let r=e.cwrap(`apriltag_family_create`,`number`,[`string`])(t);if(!r){console.warn(`ApriltagWrapper: apriltag_family_create returned null for `+t);return}console.log(`ApriltagWrapper: Created family `+t+` at ptr `+r);let i=null;if(e._td!==void 0&&(i=e._td,console.log(`ApriltagWrapper: Got detector ptr from Module._td =`,i)),!i&&e._detector!==void 0&&(i=e._detector,console.log(`ApriltagWrapper: Got detector ptr from Module._detector =`,i)),!i){console.warn(`ApriltagWrapper: Could not get detector ptr — cannot add family `+t+`. Using tag36h11 only.`);return}let a=e.cwrap(`apriltag_detector_add_family`,`number`,[`number`,`number`])(i,r);a===0?(n.push(t),console.log(`ApriltagWrapper: Successfully added family `+t)):console.warn(`ApriltagWrapper: apriltag_detector_add_family returned `+a+` for `+t)}catch(e){console.warn(`ApriltagWrapper: Could not dynamically add family `+t+` (`+e.message+`). Using default tag36h11 only.`)}}getActiveFamily(){return this._activeFamily||`tag36h11`}detect(e,t,n){if(!this._ready||!this._Module)return[];let r=this._setImgBufferFn(t,n,t);if(t*n<e.length)return[];this._Module.HEAPU8.set(e,r);let i=this._detectFn(),a=this._Module.getValue(i,`i32`);if(a===0)return[];let o=this._Module.getValue(i+4,`i32`),s=new Uint8Array(this._Module.HEAP8.buffer,o,a),c=``;for(let e=0;e<a;e++)c+=String.fromCharCode(s[e]);return JSON.parse(c)}set_camera_info(e,t,n,r){this._ready&&this._setPoseInfoFn(e,t,n,r)}set_tag_size(e,t){this._ready&&this._setTagSizeFn(e,t)}set_max_detections(e){this._ready&&(this._opt.max_detections=e,this._setOptsFn(this._opt.quad_decimate,this._opt.quad_sigma,this._opt.nthreads,this._opt.refine_edges,this._opt.max_detections,this._opt.return_pose,this._opt.return_solutions))}set_return_pose(e){this._ready&&(this._opt.return_pose=e,this._setOptsFn(this._opt.quad_decimate,this._opt.quad_sigma,this._opt.nthreads,this._opt.refine_edges,this._opt.max_detections,this._opt.return_pose,this._opt.return_solutions))}set_return_solutions(e){this._ready&&(this._opt.return_solutions=e,this._setOptsFn(this._opt.quad_decimate,this._opt.quad_sigma,this._opt.nthreads,this._opt.refine_edges,this._opt.max_detections,this._opt.return_pose,this._opt.return_solutions))}destroy(){if(this._destroyFn)try{this._destroyFn()}catch{}this._Module=null,this._ready=!1}isReady(){return this._ready}},P=`https://cdn.jsdelivr.net/gh/arenaxr/apriltag-js-standalone@master/html/apriltag_wasm.js`,le=`https://cdn.jsdelivr.net/gh/arenaxr/apriltag-js-standalone@master/html/apriltag_wasm.wasm`,F=640,I=480,ue=2,de=class{constructor(e,t,n){this._eventBus=e,this._stateMgr=t,this._videoEl=n,this._wrapper=null,this._initialized=!1,this._running=!1,this._rafId=null,this._cameraParams=null,this._offscreenCanvas=document.createElement(`canvas`),this._offscreenCanvas.width=F,this._offscreenCanvas.height=I,this._offscreenCtx=this._offscreenCanvas.getContext(`2d`,{willReadFrequently:!0}),this._knownTags=new Map,this._diagFrameCount=0,this._diagLastLogFrame=0,this._diagLogInterval=60,this._startupLogged=!1}async initialize(e,t={}){if(this._initialized){console.warn(`AprilTagDetector: Already initialized. Ignoring.`);return}console.log(`[STAGE: Tracker Initialization] AprilTagDetector.initialize() called with params:`,e);try{this._stateMgr.setState(`loading`,{reason:`detector`}),console.log(`AprilTagDetector: Loading WASM module from`,P),await this._loadWasmModule(),this._wrapper=new ce,await this._wrapper.initialize(`tag25h9`);for(let e of[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,42,99])this._wrapper.set_tag_size(e,.1);let n=this._videoEl&&this._videoEl.videoWidth?this._videoEl.videoWidth:1280,r=this._videoEl&&this._videoEl.videoHeight?this._videoEl.videoHeight:720,i=F/n,a=I/r,o=e.fx*i,s=e.fy*a,c=F/2,l=I/2;this._wrapper.set_camera_info(o,s,c,l),t.maxDetections!==void 0&&this._wrapper.set_max_detections(t.maxDetections),this._initialized=!0;let u=this._wrapper.getActiveFamily(),d=u.includes(`tag25h9`),f=u.includes(`tag36h11`);console.log(`%c===== APRILTAG STARTUP =====`,`font-weight:bold`),console.log(`%c✓ WASM Module script loaded`,`color:green`),console.log(`%c✓ ApriltagWrapper Instance Created`,`color:green`),console.log(`%c✓ Detector Initialized — active families: `+u,`color:`+(d?`green`:`#ffa500`)),d&&f?console.log(`%c✓ Both tag25h9 and tag36h11 markers are supported.`,`color:green`):d?console.log(`%c✓ tag25h9 markers are supported.`,`color:green`):f&&(console.log(`%c✓ tag36h11 markers are supported.`,`color:green`),console.log(`%c  ⚠ tag25h9 could not be added dynamically. The WASM only has tag36h11.`,`color:#ffa500`),console.log(`%c  ⚠ To use tag25h9 markers, compile a WASM with tag25h9 support.`,`color:#ffa500`)),console.log(`%c✓ Tag sizes set for face tags 0-5 (0.1m)`,`color:green`),console.log(`%c✓ Camera Parameters Set: fx=`+e.fx+` fy=`+e.fy+` cx=`+e.cx+` cy=`+e.cy,`color:green`),console.log(`%c✓ Image Buffer Allocated (640×480)`,`color:green`),console.log(`%c===========================`,`font-weight:bold`),this._startupLogged=!0}catch(e){throw this._initialized=!1,this._eventBus.emit(`TRACKING_ERROR`,{error:e}),this._stateMgr.setState(`error`,{reason:`detector_init`,message:e.message}),e}}start(){if(!this._initialized)throw Error(`AprilTagDetector: Must call initialize() before start().`);this._running||(this._running=!0,this._knownTags.clear(),this._eventBus.emit(`TRACKING_STARTED`,{}),this._stateMgr.setState(`active`,{reason:`tracking`}),this._loop())}stop(){if(this._running){this._running=!1,this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null);for(let e of this._knownTags.keys())this._eventBus.emit(`TAG_LOST`,{tagId:e});this._knownTags.clear(),this._eventBus.emit(`TRACKING_STOPPED`,{}),this._stateMgr.setState(`idle`)}}detectFrame(){if(!this._running||!this._initialized)return[];let e=this._runDetection();return this._processDetections(e),e}dispose(){this.stop(),this._wrapper&&=(this._wrapper.destroy(),null),this._initialized=!1,this._cameraParams=null,this._offscreenCanvas=null,this._offscreenCtx=null}setTagSize(e,t){if(!this._initialized)throw Error(`AprilTagDetector: Must call initialize() before setTagSize().`);this._wrapper.set_tag_size(e,t)}_loadWasmModule(){return new Promise((e,t)=>{if(typeof window.AprilTagWasm==`function`){e();return}if(window.apriltag_wasm_path=le,document.getElementById(`apriltag-wasm-script`)){let t=()=>{typeof window.AprilTagWasm==`function`?e():setTimeout(t,100)};t();return}let n=document.createElement(`script`);n.id=`apriltag-wasm-script`,n.src=P,n.onerror=()=>{t(Error(`AprilTagDetector: Failed to load WASM script from CDN: https://cdn.jsdelivr.net/gh/arenaxr/apriltag-js-standalone@master/html/apriltag_wasm.js`))},n.onload=()=>{let t=()=>{typeof window.AprilTagWasm==`function`?e():setTimeout(t,50)};t()},document.head.appendChild(n)})}_loop(){this._running&&(this._rafId=requestAnimationFrame(()=>{if(this._diagFrameCount++,!(this._videoEl&&this._videoEl.readyState>=2)){this._shouldLog()&&console.log(`[DIAG] Frame `+this._diagFrameCount+`: video not ready (readyState=`+this._videoEl?.readyState+`)`),this._loop();return}let e=this._runDetection();this._processDetections(e),this._loop()}))}_runDetection(){if(!this._wrapper||!this._wrapper.isReady())return this._shouldLog()&&console.log(`[DIAG] _runDetection: wrapper not ready.`),[];let e=this._offscreenCtx;if(!e)return this._shouldLog()&&console.log(`[DIAG] _runDetection: offscreen context null.`),[];try{e.drawImage(this._videoEl,0,0,F,I)}catch(e){return this._shouldLog()&&console.log(`[DIAG] _runDetection: drawImage failed:`,e.message),[]}let t;try{t=e.getImageData(0,0,F,I)}catch(e){return this._shouldLog()&&console.log(`[DIAG] _runDetection: getImageData FAILED — canvas tainted:`,e.message),[]}let n=t.data;if(!n||n.length===0)return this._shouldLog()&&console.log(`[DIAG] _runDetection: empty pixel data.`),[];let r=new Uint8Array(F*I);for(let e=0,t=0;e<n.length;e+=4,t++)r[t]=(n[e]+n[e+1]+n[e+2])/3;let i;try{i=this._wrapper.detect(r,F,I)}catch(e){return this._shouldLog()&&console.error(`[DIAG] _runDetection: wrapper.detect() threw:`,e.message),this._eventBus.emit(`TRACKING_ERROR`,{error:e}),[]}if(this._shouldLog()){let e=Array.isArray(i)?i.length:0,t=e>0?i.map(e=>e.id).join(`, `):`none`;if(console.log(`[DIAG] Frame `+this._diagFrameCount+`:`),console.log(`[DIAG]   Image Size: 640×480`),console.log(`[DIAG]   Detection Count: `+e),e>0)console.log(`[DIAG]   Tag IDs: `+t),i.slice(0,3).forEach((e,t)=>{console.log(`[DIAG]     [`+t+`] id=`+e.id+` center=(`+(e.center?.x||`?`)+`,`+(e.center?.y||`?`)+`) pose=`+(e.pose?`yes (error=`+e.pose.e.toFixed(6)+`)`:`no`))});else{let e=this._wrapper?.getActiveFamily()||`tag36h11`;console.log(`[DIAG]   WHY: No tags visible in frame. Check:`),console.log(`[DIAG]         (1) Is an AprilTag held up to the camera?`),console.log(`[DIAG]         (2) Is the tag family correct? Active family(s): `+e),console.log(`[DIAG]         (3) Is the tag well-lit and in focus?`),console.log(`[DIAG]         (4) Is the tag large enough in the frame (>80px)?`)}}return i||[]}_shouldLog(){return this._diagFrameCount-this._diagLastLogFrame>=this._diagLogInterval&&(this._diagLastLogFrame=this._diagFrameCount,!0)}_processDetections(e){let t=this._shouldLog();if(!e||e.length===0){t&&this._knownTags.size>0&&console.log(`[DIAG] _processDetections: 0 detections, `+this._knownTags.size+` known tags aging out.`),this._incrementAllAges(),this._checkLostTags();return}console.log(`[STAGE: Marker Detection] Detected AprilTag count:`,e.length,`IDs:`,e.map(e=>e.id).join(`, `));let n=new Set;for(let t of e){let e=t.id;n.add(e),this._wrapper&&this._wrapper.set_tag_size(e,.1),e===10&&console.log(`[APRILTAG RAW]`,{tagId:t.id,hamming:t.hamming,decision_margin:t.decision_margin,hasPose:!!t.pose,pose:t.pose?{t:t.pose.t,e:t.pose.e}:null});let r=t.pose?Math.exp(-t.pose.e*100):null,i=this._normalizePose(t.pose);e===10&&console.log(`[APRILTAG NORMALIZED]`,{tagId:e,translation:i?.translation||null,rotation:i?.rotation?.euler||null,success:!!i});let a=t.corners,o=t.center,s={tagId:e,pose:i,corners:a,center:o,confidence:r,isInverted:!!(a&&o&&a[0]&&a[0].y>o.y)};if(this._knownTags.has(e)){let t=this._knownTags.get(e);t.lastSeen=performance.now(),t.age=0,t.frameCount++,s.age=t.frameCount,this._eventBus.emit(`TAG_UPDATED`,s)}else this._knownTags.set(e,{lastSeen:performance.now(),age:0,frameCount:0}),s.age=0,this._eventBus.emit(`TAG_DETECTED`,s)}this._incrementAllAges(n),this._checkLostTags()}_incrementAllAges(e=null){for(let[t,n]of this._knownTags)(!e||!e.has(t))&&n.age++}_checkLostTags(){let e=[];for(let[t,n]of this._knownTags)n.age>=ue&&e.push(t);for(let t of e)this._knownTags.delete(t),this._eventBus.emit(`TAG_LOST`,{tagId:t})}_normalizePose(e){if(!e)return null;let{R:t,t:n,e:r}=e;return{translation:{x:n[0],y:n[1],z:n[2]},rotation:{matrix:t,euler:this._rotationMatrixToEuler(t),quaternion:this._rotationMatrixToQuaternion(t)},error:r}}_rotationMatrixToEuler(e){if(!e||e.length===0)return{x:0,y:0,z:0};let t,n,r,i,a,o,s;Array.isArray(e[0])?(t=e[0][0],e[1][0],e[2][0],n=e[0][1],r=e[1][1],i=e[2][1],a=e[0][2],o=e[1][2],s=e[2][2]):(t=e[0],e[1],e[2],n=e[3],r=e[4],i=e[5],a=e[6],o=e[7],s=e[8]);let c=Math.sqrt(t*t+n*n),l=c<1e-6,u,d,f;return l?(u=Math.atan2(-i,r),d=Math.atan2(-a,c),f=0):(u=Math.atan2(o,s),d=Math.atan2(-a,c),f=Math.atan2(n,t)),{x:Number.isNaN(u)?0:u,y:Number.isNaN(d)?0:d,z:Number.isNaN(f)?0:f}}_rotationMatrixToQuaternion(e){if(!e||e.length===0)return{x:0,y:0,z:0,w:1};let t,n,r,i,a,o,s,c,l;Array.isArray(e[0])?(t=e[0][0],n=e[1][0],r=e[2][0],i=e[0][1],a=e[1][1],o=e[2][1],s=e[0][2],c=e[1][2],l=e[2][2]):(t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8]);let u=t+a+l,d,f,p,m;if(u>0){let e=.5/Math.sqrt(u+1);m=.25/e,d=(c-o)*e,f=(r-s)*e,p=(i-n)*e}else if(t>a&&t>l){let e=2*Math.sqrt(1+t-a-l);m=(c-o)/e,d=.25*e,f=(n+i)/e,p=(r+s)/e}else if(a>l){let e=2*Math.sqrt(1+a-t-l);m=(r-s)/e,d=(n+i)/e,f=.25*e,p=(o+c)/e}else{let e=2*Math.sqrt(1+l-t-a);m=(i-n)/e,d=(r+s)/e,f=(o+c)/e,p=.25*e}return{x:Number.isFinite(d)?d:0,y:Number.isFinite(f)?f:0,z:Number.isFinite(p)?p:0,w:Number.isFinite(m)?m:1}}},L=Object.freeze({translationAlpha:.35,rotationAlpha:.35,outlierDistanceThreshold:1/0,outlierRotationThreshold:1/0,enableKalman:!1}),R=class{constructor(e){this._eventBus=e,this._options={...L},this._filterStates=new Map,this._bindTagEvents()}initialize(e={}){this._options={...L,...e},console.log(`PoseFilter: Initialized with options:`,this._options)}filter(e,t){if(e===10&&console.log(`[POSE FILTER]`,{tagId:10,inputValid:!!(t&&t.translation&&t.rotation),hasTranslation:!!t?.translation,hasRotation:!!t?.rotation}),!t||!t.translation||!t.rotation)return null;console.log(`[STAGE: Pose Estimation] Filtered pose for Tag #${e}:`,t.translation),this._filterStates.has(e)||this._filterStates.set(e,{translation:{...t.translation},rotation:{...t.rotation.euler},frameCount:0,isColdStart:!0});let n=this._filterStates.get(e);if(n.frameCount++,n.isColdStart){n.isColdStart=!1;let r={translation:{...t.translation},rotation:{euler:{...t.rotation.euler}},confidence:this._poseConfidence(t.error??0)};return this._emitFiltered(e,r,!0),r}let r=t.translation.x-n.translation.x,i=t.translation.y-n.translation.y,a=t.translation.z-n.translation.z,o=Math.sqrt(r*r+i*i+a*a),s=Math.min(.95,Math.max(.25,o*25+.25)),c=this._emaTranslation(n.translation,t.translation,s),l=this._emaRotation(n.rotation,t.rotation.euler,s);n.translation=c,n.rotation=l;let u={translation:c,rotation:{euler:l},confidence:this._poseConfidence(t.error??0)};return this._emitFiltered(e,u,!0),u}reset(e){this._filterStates.delete(e),this._eventBus.emit(`POSE_RESET`,{tagId:e})}dispose(){this._filterStates.clear(),this._eventBus.off(`TAG_DETECTED`,this._onTagDetected),this._eventBus.off(`TAG_UPDATED`,this._onTagUpdated),this._eventBus.off(`TAG_LOST`,this._onTagLost)}_emitFiltered(e,t,n=!0){this._eventBus&&this._eventBus.emit(`POSE_FILTERED`,{tagId:e,pose:t,confidence:t.confidence??1,smoothed:n,isInverted:t.isInverted??!1})}_bindTagEvents(){this._diagCounter=0,this._onTagDetected=e=>{console.log(`[POSE] tagId =`,e.tagId),this._diagCounter++,this._diagCounter%60==0&&console.log(`[DIAG] PoseFilter: RECEIVED TAG_DETECTED for tag #`+e.tagId+` (event #`+this._diagCounter+`)`);let t=e.pose?{...e.pose,isInverted:e.isInverted}:null;this.filter(e.tagId,t)},this._onTagUpdated=e=>{this._diagCounter++,this._diagCounter%60==0&&console.log(`[DIAG] PoseFilter: RECEIVED TAG_UPDATED for tag #`+e.tagId+` (event #`+this._diagCounter+`)`);let t=e.pose?{...e.pose,isInverted:e.isInverted}:null;this.filter(e.tagId,t)},this._onTagLost=e=>{console.log(`[DIAG] PoseFilter: RECEIVED TAG_LOST for tag #`+e.tagId),this.reset(e.tagId)},this._eventBus.on(`TAG_DETECTED`,this._onTagDetected),this._eventBus.on(`TAG_UPDATED`,this._onTagUpdated),this._eventBus.on(`TAG_LOST`,this._onTagLost),console.log(`[DIAG] PoseFilter: subscribed to TAG_DETECTED, TAG_UPDATED, TAG_LOST`)}_emitFiltered(e,t,n){this._eventBus.emit(`POSE_FILTERED`,{tagId:e,pose:t,confidence:t?.confidence,smoothed:n,isInverted:t?.isInverted})}_emaTranslation(e,t,n){return{x:n*t.x+(1-n)*e.x,y:n*t.y+(1-n)*e.y,z:n*t.z+(1-n)*e.z}}_emaRotation(e,t,n){return{x:this._wrappedInterpolate(e.x,t.x,n),y:this._wrappedInterpolate(e.y,t.y,n),z:this._wrappedInterpolate(e.z,t.z,n)}}_wrappedInterpolate(e,t,n){let r=t-e;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;return e+n*r}_isOutlier(e,t){let n=this._filterStates.get(e);if(!n||n.isColdStart)return!1;let r=t.translation.x-n.translation.x,i=t.translation.y-n.translation.y,a=t.translation.z-n.translation.z;if(Math.sqrt(r*r+i*i+a*a)>this._options.outlierDistanceThreshold)return!0;let o=t.rotation.euler;return Math.max(Math.abs(this._angleDelta(n.rotation.x,o.x)),Math.abs(this._angleDelta(n.rotation.y,o.y)),Math.abs(this._angleDelta(n.rotation.z,o.z)))>this._options.outlierRotationThreshold}_angleDelta(e,t){let n=t-e;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return n}_poseConfidence(e){return Math.max(0,Math.min(1,Math.exp(-e*100)))}},z=Object.freeze({NEW:`NEW`,TRACKING:`TRACKING`,TEMP_LOST:`TEMP_LOST`,LOST:`LOST`,REMOVED:`REMOVED`}),B=1,V=15,H=120,U=[],W=-1,fe=[0,0,-.05],pe={0:{x:.7071068,y:0,z:0,w:.7071068},1:{x:-.7071068,y:0,z:0,w:.7071068},2:{x:0,y:0,z:0,w:1},3:{x:0,y:-1,z:0,w:0},4:{x:0,y:.7071068,z:0,w:.7071068},5:{x:0,y:-.7071068,z:0,w:.7071068}},me=class{constructor(e){this._eventBus=e,this._objects=new Map,this._diagCounter=0,this._cubeFrameEstimates=new Map,this._onPoseFiltered=this._onPoseFiltered.bind(this),this._eventBus.on(`POSE_FILTERED`,this._onPoseFiltered),this._onPoseReset=this._onPoseReset.bind(this),this._eventBus.on(`POSE_RESET`,this._onPoseReset),this._onTagDetected=e=>{U.includes(e.tagId)&&(this._cubeFrameEstimates.set(e.tagId,e.pose),this._processCubeComposite(!1))},this._onTagUpdated=e=>{U.includes(e.tagId)&&(this._cubeFrameEstimates.set(e.tagId,e.pose),this._processCubeComposite(!1))},this._eventBus.on(`TAG_DETECTED`,this._onTagDetected),this._eventBus.on(`TAG_UPDATED`,this._onTagUpdated),console.log(`[DIAG] TrackerManager: subscribed to POSE_FILTERED, POSE_RESET, TAG_DETECTED, TAG_UPDATED`)}register(e,t={}){if(this._objects.has(e))return this._objects.get(e);let n=this._createTrackedObject(e,t);if(this._objects.set(e,n),t.parentId!=null&&this._objects.has(t.parentId)){let n=this._objects.get(t.parentId);n.childTagIds.includes(e)||n.childTagIds.push(e)}return console.log(`[DIAG] TrackerManager: Emitting OBJECT_ADDED for tag #`+e),this._eventBus.emit(`OBJECT_ADDED`,{tagId:e,metadata:t,trackedObject:this._serializeObject(n)}),n}unregister(e){let t=this._objects.get(e);if(!t||t.state===z.REMOVED)return!1;t.state=z.REMOVED;let n=this._serializeObject(t);return this._objects.delete(e),this._eventBus.emit(`OBJECT_REMOVED`,{tagId:e,trackedObject:n}),!0}getTrackedObjects(){return Array.from(this._objects.values()).map(e=>this._serializeObject(e))}getObject(e){let t=this._objects.get(e);return t?this._serializeObject(t):null}update(){this._processCubeComposite(!0);for(let[e,t]of this._objects)if(e!==W&&t.state!==z.NEW){if(t.state===z.TRACKING)t.missedFrames++,t.missedFrames>=B&&(t.state=z.TEMP_LOST,this._eventBus.emit(`OBJECT_LOST`,{tagId:e,trackedObject:this._serializeObject(t),reason:`temp_lost`}));else if(t.state===z.TEMP_LOST)t.missedFrames++,t.missedFrames>=V&&(t.state=z.LOST,this._eventBus.emit(`OBJECT_LOST`,{tagId:e,trackedObject:this._serializeObject(t),reason:`lost`}));else if(t.state===z.LOST)continue}}_processCubeComposite(e){if(this._cubeFrameEstimates.size<2){this._objects.get(W)&&(this._objects.delete(W),this._eventBus.emit(`OBJECT_REMOVED`,{tagId:W})),e&&this._cubeFrameEstimates.clear();return}let t=this._computeFusedCubePose();if(!t)return;if(!this._objects.has(W)){let e=[...this._cubeFrameEstimates.keys()];this._objects.set(W,this._createTrackedObject(W,{isCubeComposite:!0,faceTags:e}));let t=this._objects.get(W);t.state=z.TRACKING,t.firstSeen=performance.now(),t.lastSeen=performance.now(),t.frameCount=0,console.log(`[DIAG] TrackerManager: Cube composite created with `+e.length+` face tag(s):`,e),this._eventBus.emit(`OBJECT_ADDED`,{tagId:W,metadata:{isCubeComposite:!0,faceTags:e},trackedObject:this._serializeObject(t)})}let n=this._objects.get(W);n.latestPose=t,n.lastSeen=performance.now(),n.missedFrames=0,n.frameCount++,n.state=z.TRACKING,n.metadata.faceTags=[...this._cubeFrameEstimates.keys()],this._eventBus.emit(`OBJECT_UPDATED`,{tagId:W,trackedObject:this._serializeObject(n)}),e&&this._cubeFrameEstimates.clear()}_computeFusedCubePose(){let e=this._cubeFrameEstimates;if(e.size===0)return null;let t=[],n=[];for(let[r,i]of e){if(!i||!i.translation||!i.rotation)continue;let e=i.rotation.quaternion,a=i.translation;if(!e||a.x===void 0)continue;let o=this._rotateVectorByQuat(fe,e);t.push({x:a.x+o.x,y:a.y+o.y,z:a.z+o.z});let s=pe[r];s?n.push(this._quatMultiply(e,s)):n.push({x:e.x,y:e.y,z:e.z,w:e.w})}if(t.length===0)return null;let r={x:t.reduce((e,t)=>e+t.x,0)/t.length,y:t.reduce((e,t)=>e+t.y,0)/t.length,z:t.reduce((e,t)=>e+t.z,0)/t.length},i=n.reduce((e,t)=>({x:e.x+t.x,y:e.y+t.y,z:e.z+t.z,w:e.w+t.w}),{x:0,y:0,z:0,w:0}),a=Math.sqrt(i.x*i.x+i.y*i.y+i.z*i.z+i.w*i.w);return{translation:r,rotation:{quaternion:a>1e-10?{x:i.x/a,y:i.y/a,z:i.z/a,w:i.w/a}:{x:0,y:0,z:0,w:1},euler:{x:0,y:0,z:0},matrix:[1,0,0,0,1,0,0,0,1]},error:0}}_rotateVectorByQuat(e,t){let n=e[0],r=e[1],i=e[2],a=t.x,o=t.y,s=t.z,c=t.w,l=2*(o*i-s*r),u=2*(s*n-a*i),d=2*(a*r-o*n);return{x:n+c*l+(o*d-s*u),y:r+c*u+(s*l-a*d),z:i+c*d+(a*u-o*l)}}_quatMultiply(e,t){return{x:e.w*t.x+e.x*t.w+e.y*t.z-e.z*t.y,y:e.w*t.y-e.x*t.z+e.y*t.w+e.z*t.x,z:e.w*t.z+e.x*t.y-e.y*t.x+e.z*t.w,w:e.w*t.w-e.x*t.x-e.y*t.y-e.z*t.z}}clear(){let e=Array.from(this._objects.keys());this._objects.clear();for(let t of e)this._eventBus.emit(`OBJECT_REMOVED`,{tagId:t})}dispose(){this.clear(),this._eventBus.off(`POSE_FILTERED`,this._onPoseFiltered),this._eventBus.off(`POSE_RESET`,this._onPoseReset),this._eventBus.off(`TAG_DETECTED`,this._onTagDetected),this._eventBus.off(`TAG_UPDATED`,this._onTagUpdated)}_onPoseFiltered(e){if(U.includes(e.tagId)){this._diagCounter%60==0&&console.log(`[DIAG] TrackerManager: POSE_FILTERED for face tag #`+e.tagId+` — handled by cube fusion (skipped individual).`);return}this._diagCounter++,e.tagId===10&&console.log(`[TRACKER]`,{tagId:10,state:this._objects.get(10)?.state||`NEW`,isRegistered:this._objects.has(10),event:this._objects.has(10)?`OBJECT_UPDATED`:`OBJECT_ADDED`});let{tagId:t,pose:n,confidence:r,isInverted:i}=e;this._objects.has(t)||(console.log(`[DIAG] TrackerManager: Auto-registering tag #`+t),this.register(t,{isInverted:i}));let a=this._objects.get(t);i!==void 0&&(a.metadata.isInverted=i),a.latestPose=n,a.lastSeen=performance.now(),a.missedFrames=0,a.frameCount++,this._pushConfidence(a,r),a.state===z.NEW&&(a.firstSeen=a.lastSeen,a.state=z.TRACKING,this._diagCounter%60==0&&console.log(`[DIAG] TrackerManager: Tag #`+t+` transitioned NEW → TRACKING`)),a.state===z.TEMP_LOST&&(a.state=z.TRACKING,console.log(`[DIAG] TrackerManager: Tag #`+t+` recovered TEMP_LOST → TRACKING`)),this._diagCounter%60==0&&console.log(`[DIAG] TrackerManager: Emitting OBJECT_UPDATED for tag #`+t+` state:`,a.state,`frameCount:`,a.frameCount),this._eventBus.emit(`OBJECT_UPDATED`,{tagId:t,trackedObject:this._serializeObject(a)})}_onPoseReset(e){let t=this._objects.get(e.tagId);t&&(t.missedFrames=0)}_createTrackedObject(e,t){return{tagId:e,state:z.NEW,metadata:t??null,latestPose:null,firstSeen:0,lastSeen:0,missedFrames:0,frameCount:0,confidenceHistory:[],parentId:t?.parentId??null,childTagIds:[]}}_pushConfidence(e,t){e.confidenceHistory.length>=H&&e.confidenceHistory.shift(),e.confidenceHistory.push(t)}_serializeObject(e){return{tagId:e.tagId,state:e.state,metadata:e.metadata,latestPose:e.latestPose,firstSeen:e.firstSeen,lastSeen:e.lastSeen,missedFrames:e.missedFrames,frameCount:e.frameCount,confidenceHistory:[...e.confidenceHistory],parentId:e.parentId,childTagIds:[...e.childTagIds]}}},he=Object.freeze({fov:60,near:.01,far:100}),ge=Object.freeze({alpha:!0,antialias:!0,powerPreference:`high-performance`}),G=2,_e=class{constructor(e){this._eventBus=e,this._scene=null,this._camera=null,this._renderer=null,this._running=!1,this._rafId=null,this._lastTime=0,this._frameCount=0,this._resizeObserver=null,this._container=null}initialize(e,t={}){if(this._renderer){console.warn(`SceneManager: Already initialized. Call dispose() first to reinitialize.`);return}if(!e)throw Error(`SceneManager: container element is required.`);this._container=e;let r={...he,...t},i={...ge,...t},a=t.maxPixelRatio??G;this._scene=new u,console.log(`[STAGE: Scene Creation] THREE.Scene created.`),this._camera=new n(r.fov,1,r.near,r.far),this._camera.position.set(0,0,0),console.log(`[STAGE: Camera Creation] THREE.PerspectiveCamera created.`),this._renderer=new v({alpha:i.alpha,antialias:i.antialias,powerPreference:i.powerPreference}),console.log(`[STAGE: Renderer Creation] THREE.WebGLRenderer created.`),this._renderer.setClearColor(0,0),this._renderer.setSize(1,1),this._renderer.setPixelRatio(Math.min(window.devicePixelRatio,a)),this._container.appendChild(this._renderer.domElement),typeof ResizeObserver<`u`&&(this._resizeObserver=new ResizeObserver(()=>{this.resize()}),this._resizeObserver.observe(this._container)),this.resize();let{width:o,height:s}=this._renderer.domElement.getBoundingClientRect();this._eventBus.emit(`SCENE_READY`,{scene:this._scene,camera:this._camera,renderer:this._renderer,width:Math.round(o),height:Math.round(s)}),console.log(`SceneManager: Initialized — ${Math.round(o)}x${Math.round(s)} @ ${this._renderer.getPixelRatio().toFixed(1)}x DPR, alpha=${i.alpha}`)}start(){if(!this._running){if(!this._renderer)throw Error(`SceneManager: Must call initialize() before start().`);this._running=!0,this._lastTime=performance.now(),this._frameCount=0,this._eventBus.emit(`RENDER_STARTED`,{}),this._loop()}}stop(){this._running&&(this._running=!1,this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null),this._eventBus.emit(`RENDER_STOPPED`,{}))}resize(){if(!this._container||!this._renderer||!this._camera)return;let e=this._container.getBoundingClientRect(),t=Math.round(e.width),n=Math.round(e.height);t!==0&&n!==0&&(this._renderer.setSize(t,n,!0),this._renderer.setPixelRatio(Math.min(window.devicePixelRatio,G)),this._camera.aspect=t/n,this._camera.updateProjectionMatrix())}setCameraFov(e){this._camera&&(this._camera.fov=e,this._camera.updateProjectionMatrix())}render(){!this._renderer||!this._scene||!this._camera||this._renderer.render(this._scene,this._camera)}dispose(){this.stop(),this._resizeObserver&&=(this._resizeObserver.disconnect(),null),this._renderer&&this._renderer.dispose(),this._container&&this._renderer?.domElement?.parentNode&&this._container.removeChild(this._renderer.domElement),this._scene=null,this._camera=null,this._renderer=null,this._container=null,console.log(`SceneManager: Disposed.`)}getCamera(){return this._camera}getScene(){return this._scene}getRenderer(){return this._renderer}_loop(){this._running&&(this._rafId=requestAnimationFrame(e=>{let t=e-this._lastTime;this._lastTime=e,this._frameCount++,(this._frameCount<=5||this._frameCount%120==0)&&console.log(`[STAGE: Animation Loop] Frame ${this._frameCount} active (dt=${t.toFixed(2)}ms)`),this._scene&&this._camera&&this._renderer&&((this._frameCount<=5||this._frameCount%120==0)&&console.log(`[STAGE: Render] renderer.render(scene, camera) executed for frame ${this._frameCount}`),this._renderer.render(this._scene,this._camera)),this._eventBus.emit(`RENDER_FRAME`,{deltaTime:t,frameCount:this._frameCount}),this._loop()}))}},ve=class{constructor(e){this._eventBus=e,this._diagCounter=0,this._scene=null,this._anchors=new Map,this._onObjectAdded=this._onObjectAdded.bind(this),this._onObjectUpdated=this._onObjectUpdated.bind(this),this._onObjectLost=this._onObjectLost.bind(this),this._onObjectRemoved=this._onObjectRemoved.bind(this),this._eventBus.on(`OBJECT_ADDED`,this._onObjectAdded),this._eventBus.on(`OBJECT_UPDATED`,this._onObjectUpdated),this._eventBus.on(`OBJECT_LOST`,this._onObjectLost),this._eventBus.on(`OBJECT_REMOVED`,this._onObjectRemoved),console.log(`[DIAG] AnchorManager: subscribed to OBJECT_ADDED, OBJECT_UPDATED, OBJECT_LOST, OBJECT_REMOVED`)}initialize(e){if(!e)throw Error(`AnchorManager: A THREE.Scene is required.`);this._scene=e,console.log(`AnchorManager: Initialized with scene.`)}getAnchor(e){let t=this._anchors.get(e);return t?t.anchor:null}getAllAnchors(){return Array.from(this._anchors.values()).map(e=>({tagId:e.tagId,anchor:e.anchor,parentId:e.parentId}))}removeAnchor(e){let t=this._anchors.get(e);if(!t)return!1;let{anchor:n,parentId:r}=t,i=this._findChildren(e);for(let e of i)this._scene?.add(e.anchor),e.parentId=null;return this._scene&&n.parent&&n.parent.remove(n),this._anchors.delete(e),r!=null&&this._anchors.get(r),this._eventBus.emit(`ANCHOR_REMOVED`,{tagId:e}),!0}clear(){let e=Array.from(this._anchors.keys());for(let t of e){let e=this._anchors.get(t);e?.anchor?.parent&&e.anchor.parent.remove(e.anchor),this._anchors.delete(t)}for(let t of e)this._eventBus.emit(`ANCHOR_REMOVED`,{tagId:t})}dispose(){this.clear(),this._eventBus.off(`OBJECT_ADDED`,this._onObjectAdded),this._eventBus.off(`OBJECT_UPDATED`,this._onObjectUpdated),this._eventBus.off(`OBJECT_LOST`,this._onObjectLost),this._eventBus.off(`OBJECT_REMOVED`,this._onObjectRemoved),this._scene=null}_onObjectAdded(e){if(this._diagCounter++,console.log(`[DIAG] AnchorManager: GOT OBJECT_ADDED for tag #`+e.tagId+` (event #`+this._diagCounter+`)`),!this._scene){console.warn(`[DIAG] AnchorManager: Scene NOT initialized — cannot create anchor for tag #`+e.tagId);return}let{tagId:t,trackedObject:n}=e,i=n?.metadata||{},a=i.parentId??null,o=new r;o.name=`anchor-${t}`,o.userData={tagId:t,metadata:i};let s=this._scene;if(a!=null){let e=this._anchors.get(a);e?s=e.anchor:console.warn(`AnchorManager: Parent tag ${a} not yet registered for child tag ${t}. Anchor attached to scene root.`)}console.log(`[STAGE: scene.add()] Adding anchor Object3D ("${o.name}") to target parent:`,s.type||`Scene`),s.add(o),this._anchors.set(t,{anchor:o,tagId:t,parentId:a}),this._anchors.has(t)||this._anchors.set(t,{anchor:o,tagId:t,parentId:a,childTagIds:[]}),t===10&&console.log(`[ANCHOR]`,{tagId:10,created:!0,position:o.position,sceneHasAnchor:!!o.parent}),this._eventBus.emit(`ANCHOR_CREATED`,{tagId:t,anchor:o,parentId:a,metadata:i}),console.log(`[DIAG] AnchorManager: Anchor created for tag ${t}${a?` (child of ${a})`:``}.`)}_onObjectUpdated(e){let{tagId:t,trackedObject:n}=e,r=this._anchors.get(t);if(!r)return;r.anchor.visible=!0;let i=n?.latestPose;if(!i)return;let{translation:a,rotation:o}=i;if(r.anchor.position.set(a.x,-a.y,-a.z+.04),o.quaternion){let e=o.quaternion;r.anchor.quaternion.set(e.x,-e.y,-e.z,e.w)}else r.anchor.rotation.set(-o.euler.x,-o.euler.y,o.euler.z,`ZYX`);r.anchor.updateMatrixWorld(!0),r.anchor.scale.setScalar(2),this._eventBus.emit(`ANCHOR_UPDATED`,{tagId:t,anchor:r.anchor})}_onObjectLost(e){let t=this._anchors.get(e.tagId);t&&t.anchor&&(t.anchor.visible=!1)}_onObjectRemoved(e){this.removeAnchor(e.tagId)}_findChildren(e){let t=[];for(let n of this._anchors.values())n.parentId===e&&t.push(n);return t}},ye=class{constructor(e=null,t={}){this._eventBus=e,this._renderer=null,this._cache=new Map,this._pending=new Map,this._gltfLoader=new O,this._dracoLoader=new D;let n=t.dracoDecoderPath||`https://www.gstatic.com/draco/versioned/decoders/1.5.6/`;this._dracoLoader.setDecoderPath(n),this._gltfLoader.setDRACOLoader(this._dracoLoader),this._ktx2Loader=new re;let r=t.ktx2TranscoderPath||`https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/basis/`;this._ktx2Loader.setTranscoderPath(r),this._gltfLoader.setKTX2Loader(this._ktx2Loader)}get loader(){return this._gltfLoader}get cache(){return this._cache}initialize(e){if(!e)return console.warn(`ObjectLoader.initialize: No WebGLRenderer provided.`),this;if(this._renderer=e,this._ktx2Loader&&typeof this._ktx2Loader.detectSupport==`function`)try{this._ktx2Loader.detectSupport(this._renderer)}catch(e){console.warn(`ObjectLoader.initialize: Could not detect KTX2 support on renderer:`,e?.message||e)}return this}async load(e){if(!e||typeof e!=`string`){let t=Error(`ObjectLoader.load: URL must be a valid non-empty string.`);throw this._emit(`MODEL_LOAD_ERROR`,{url:e,error:t}),t}if(this._cache.has(e)){let t=this._cache.get(e).clone(!0);return this._emit(`MODEL_LOADED`,{url:e,model:t,cached:!0}),t}if(this._pending.has(e)){let t=(await this._pending.get(e)).clone(!0);return this._emit(`MODEL_LOADED`,{url:e,model:t,cached:!0}),t}let t=e;try{if(!e.startsWith(`http://`)&&!e.startsWith(`https://`)&&!e.startsWith(`blob:`)&&!e.startsWith(`data:`)){let n=e.replace(/^(\.\/|\/)/,``);t=new URL(n,window.location.href).href}}catch{t=e}console.log(`[STAGE: GLTF Loading Start] Initiating GLTF load for URL: "${e}" (resolved: "${t}")`);let n=new Promise(async(n,r)=>{let i;try{let e=await fetch(t);if(!e.ok)throw Error(`HTTP ${e.status} ${e.statusText} requesting 3D model from "${t}".`);let n=e.headers.get(`content-type`)||``;if(n.includes(`text/html`))throw Error(`Server returned HTML (Content-Type: "${n}") for 3D model "${t}". Likely invalid asset path or SPA routing fallback.`);if(i=await e.arrayBuffer(),!i||i.byteLength<4)throw Error(`Empty or truncated 3D model file from "${t}" (${i?i.byteLength:0} bytes).`);let r=new DataView(i),a=r.getUint32(0,!1)===1735152710,o=r.getUint8(0)===123;if(!a&&!o){let e=new TextDecoder(`utf-8`).decode(i.slice(0,100));if(e.includes(`<!DOCTYPE`)||e.includes(`<html`)||e.includes(`<!doctype`))throw Error(`Received HTML document instead of binary GLB model for "${t}". SPA fallback served index.html.`)}}catch(n){console.error(`[STAGE: GLTF Loading Error] Pre-flight fetch validation failed for URL: "${e}" (resolved: "${t}")`,n),this._pending.delete(e);let i=n instanceof Error?n:Error(String(n));this._emit(`MODEL_LOAD_ERROR`,{url:e,error:i}),r(i);return}try{this._gltfLoader.parse(i,t,i=>{console.log(`[STAGE: GLTF Loading Success] GLTF model loaded successfully from URL: "${e}" (resolved: "${t}")`,i);let a=i.scene||i.scenes&&i.scenes[0];if(!a){let t=Error(`ObjectLoader: GLTF asset at "${e}" contains no root scene.`);this._pending.delete(e),this._emit(`MODEL_LOAD_ERROR`,{url:e,error:t}),r(t);return}this._cache.set(e,a),this._pending.delete(e),n(a)},t=>{console.error(`[STAGE: GLTF Loading Error] Failed to parse GLTF model from URL: "${e}"`,t),this._pending.delete(e);let n=t instanceof Error?t:Error(`Failed to parse model from "${e}": ${t?.message||t}`);this._emit(`MODEL_LOAD_ERROR`,{url:e,error:n}),r(n)})}catch(t){this._pending.delete(e);let n=t instanceof Error?t:Error(String(t));this._emit(`MODEL_LOAD_ERROR`,{url:e,error:n}),r(n)}});this._pending.set(e,n);try{let t=(await n).clone(!0);return this._emit(`MODEL_LOADED`,{url:e,model:t,cached:!1}),t}catch(e){throw e}}async preload(e){if(!e)return[];let t=Array.isArray(e)?e:[e];return Promise.all(t.map(e=>this.load(e)))}get(e){return this.has(e)?this._cache.get(e).clone(!0):null}has(e){return this._cache.has(e)}unload(e){if(this._cache.has(e)){let t=this._cache.get(e);return this._disposeObject(t),this._cache.delete(e),this._emit(`MODEL_UNLOADED`,{url:e}),!0}return!1}clear(){let e=Array.from(this._cache.keys());for(let t of e)this.unload(t);this._cache.clear(),this._pending.clear()}clearCache(){this.clear()}dispose(){this.clear(),this._dracoLoader&&this._dracoLoader.dispose(),this._ktx2Loader&&this._ktx2Loader.dispose(),this._renderer=null,this._eventBus=null}_emit(e,t){this._eventBus&&typeof this._eventBus.emit==`function`&&this._eventBus.emit(e,t)}_disposeObject(e){e&&e.traverse(e=>{if(e.geometry&&e.geometry.dispose(),e.material){let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)if(e){for(let t of Object.keys(e)){let n=e[t];n&&typeof n==`object`&&n.isTexture&&n.dispose()}e.dispose()}}})}applyHolographicStyle(e){let n=new h({color:62463,transparent:!0,opacity:.65,metalness:.2,roughness:.1,side:2,depthWrite:!1});n.renderOrder=1;let r=new k({color:65535,transparent:!0,opacity:.9});r.depthWrite=!1,r.renderOrder=2;let i=new t({color:16711731});i.depthWrite=!1,i.renderOrder=3;let a=new s(.005,12,12);e.traverse(e=>{if(!e.isMesh)return;let t=Array.isArray(e.material)?e.material:[e.material];for(let e of t)e&&e.dispose();e.material=n;let o=e.getObjectByName(`corner-markers`);o&&(o.parent?.remove(o),o.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&!Array.isArray(e.material)&&e.material.dispose()}));let s=new E(e.geometry),c=new y(s,r);e.add(c),e.geometry.computeBoundingBox();let l=e.geometry.boundingBox;if(l){let{min:t,max:n}=l,r=[[t.x,t.y,t.z],[n.x,t.y,t.z],[t.x,n.y,t.z],[n.x,n.y,t.z],[t.x,t.y,n.z],[n.x,t.y,n.z],[t.x,n.y,n.z],[n.x,n.y,n.z]],o=new S;o.name=`corner-markers`;for(let e of r){let t=new m(a,i);t.position.set(e[0],e[1],e[2]),o.add(t)}e.add(o)}})}},be=class{constructor(e){this.scene=e,this.ambientLight=null,this.directionalLight=null}init(){this.scene&&(console.log(`Lighting: Initializing scene lighting...`),this.ambientLight=new C(16777215,1.2),this.scene.add(this.ambientLight),this.directionalLight=new te(16777215,1.5),this.directionalLight.position.set(5,10,7),this.scene.add(this.directionalLight))}},K=class{constructor(e,t={}){if(!e||!e.rootFace)throw Error(`UnfoldableMeshController: Valid PolyhedronNetData configuration is required.`);this._netData=e,this._options={color:62463,edgeColor:65535,vertexColor:16711731,opacity:.35,...t},this._rootGroup=new S,this._rootGroup.name=`unfoldable-net-${e.name.toLowerCase().replace(/\s+/g,`-`)}`,this._nodesMap=new Map,this._hingeList=[],this._foldProgress=1,this._animationHandle=null,this._buildMaterials(),this._buildKinematicTree(this._netData.rootFace,this._rootGroup),this.setFoldProgress(1)}_buildMaterials(){this._faceMaterial=new A({color:this._options.color,transparent:!0,opacity:this._options.opacity,metalness:.1,roughness:.2,clearcoat:.3,side:2,depthWrite:!1}),this._faceMaterial.renderOrder=1,this._edgeMaterial=new k({color:this._options.edgeColor,transparent:!0,opacity:.9}),this._edgeMaterial.depthWrite=!1,this._edgeMaterial.renderOrder=2,this._vertexMaterial=new t({color:this._options.vertexColor}),this._vertexMaterial.depthWrite=!1,this._vertexMaterial.renderOrder=3,this._sphereGeometry=new s(.005,12,12)}_buildKinematicTree(e,t){let n=this._netData.unitSize||.1,r=new d(n,n),i=new S;if(i.name=`face-node-${e.id}`,e.hingeEdge){let t=e.hingeEdge.pivotPoint;i.position.set(t[0],t[1],t[2]);let n=new g(...e.hingeEdge.axis).normalize();this._hingeList.push({group:i,axis:n,maxAngle:e.hingeEdge.maxAngle,direction:e.hingeEdge.direction})}let a=e.faceOffset||[0,0,0],o=new m(r,this._faceMaterial);o.rotation.x=-Math.PI/2,o.position.set(a[0],a[1],a[2]),o.userData={elementType:`face`,elementIndex:e.id&&Number(e.id.replace(/\D/g,``))||1,originalMaterial:this._faceMaterial},i.add(o);let s=new y(new E(r),this._edgeMaterial);s.userData={elementType:`edge`,elementIndex:1,originalMaterial:this._edgeMaterial},o.add(s);let c=n/2,l=[[-c,-c,0],[c,-c,0],[-c,c,0],[c,c,0]],u=0;for(let e of l){let t=new m(this._sphereGeometry,this._vertexMaterial);t.position.set(e[0],e[1],e[2]),t.userData={elementType:`vertex`,elementIndex:++u,originalMaterial:this._vertexMaterial},o.add(t)}if(t.add(i),this._nodesMap.set(e.id,{group:i,node:e}),Array.isArray(e.children))for(let t of e.children)this._buildKinematicTree(t,i)}setFoldProgress(e){this._foldProgress=Math.max(0,Math.min(1,e));for(let e of this._hingeList){let t=this._foldProgress*e.maxAngle*e.direction,n=new w;n.setFromAxisAngle(e.axis,t),e.group.quaternion.copy(n)}}getFoldProgress(){return this._foldProgress}animateTo(e,t=1e3,n=null){let r=this._foldProgress,i=Math.max(0,Math.min(1,e)),a=performance.now(),o=()=>{let e=performance.now()-a,s=Math.min(1,e/t),c=s<.5?4*s*s*s:1-(-2*s+2)**3/2,l=r+(i-r)*c;this.setFoldProgress(l),s<1?this._animationHandle=requestAnimationFrame(o):(this._animationHandle=null,typeof n==`function`&&n())};this._animationHandle&&cancelAnimationFrame(this._animationHandle),this._animationHandle=requestAnimationFrame(o)}getGroup(){return this._rootGroup}dispose(){this._animationHandle&&=(cancelAnimationFrame(this._animationHandle),null),this._rootGroup&&(this._rootGroup.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e&&e.dispose())}),this._rootGroup.parent&&this._rootGroup.parent.remove(this._rootGroup)),this._nodesMap.clear(),this._hingeList=[]}},q={name:`Cube`,unitSize:.1,euler:{F:6,V:8,E:12},rootFace:{id:`bottom_base`,hingeEdge:null,faceOffset:[0,0,0],children:[{id:`front_face`,hingeEdge:{pivotPoint:[0,0,.05],axis:[1,0,0],direction:1,maxAngle:Math.PI/2},faceOffset:[0,0,.05],children:[]},{id:`back_face`,hingeEdge:{pivotPoint:[0,0,-.05],axis:[1,0,0],direction:-1,maxAngle:Math.PI/2},faceOffset:[0,0,-.05],children:[]},{id:`left_face`,hingeEdge:{pivotPoint:[-.05,0,0],axis:[0,0,1],direction:1,maxAngle:Math.PI/2},faceOffset:[-.05,0,0],children:[]},{id:`right_face`,hingeEdge:{pivotPoint:[.05,0,0],axis:[0,0,1],direction:-1,maxAngle:Math.PI/2},faceOffset:[.05,0,0],children:[{id:`top_lid_face`,hingeEdge:{pivotPoint:[.1,0,0],axis:[0,0,1],direction:-1,maxAngle:Math.PI/2},faceOffset:[.05,0,0],children:[]}]}]}},J=class e{static createPolygonGeometry(e){let t=new f(e),n=new i(t);return n.rotateX(-Math.PI/2),n}static createCenteredEquilateralTriangleGeometry(t){let n=Math.sqrt(3)/2*t,r=n/3,i=2*n/3,a=new o(-t/2,-r),s=new o(t/2,-r),c=new o(0,i);return e.createPolygonGeometry([a,s,c])}static createOutwardEquilateralTriangleGeometry(t){let n=Math.sqrt(3)/2*t,r=new o(-t/2,0),i=new o(t/2,0),a=new o(0,-n);return e.createPolygonGeometry([r,i,a])}static createOutwardIsoscelesTriangleGeometry(t,n){let r=new o(-t/2,0),i=new o(t/2,0),a=new o(0,-n);return e.createPolygonGeometry([r,i,a])}static createPentagonGeometry(t){let n=[];for(let e=0;e<5;e++){let r=e*Math.PI*2/5-Math.PI/2;n.push(new o(t*Math.cos(r),t*Math.sin(r)))}return e.createPolygonGeometry(n)}static createNetController(n,r=.1){console.log(`[SHAPENET] createNetController shapeId =`,n);let i=new S;i.name=`net-controller-shape-${n}`;let c=new A({color:62463,transparent:!0,opacity:.35,metalness:.1,roughness:.2,clearcoat:.3,side:2,depthWrite:!1});c.renderOrder=1;let l=new k({color:65535,opacity:.9,transparent:!0});l.depthWrite=!1,l.renderOrder=2;let u=new t({color:16711731});u.depthWrite=!1,u.renderOrder=3;let f=new s(.004,12,12),p=0,h=0,v=0,b=(e,t,r=[0,0,0],i=0)=>{let a=new m(t,c);a.position.set(r[0],r[1],r[2]),a.rotation.y=i,a.userData={elementType:`face`,elementIndex:++p,originalMaterial:c,shapeId:n},e.add(a);let o=new y(new E(t),l);return o.userData={elementType:`edge`,elementIndex:++h,originalMaterial:l,shapeId:n},a.add(o),{mesh:a,wire:o}},x=(e,t)=>{let r=new m(f,u);return r.position.set(t[0],t[1],t[2]),r.userData={elementType:`vertex`,elementIndex:++v,originalMaterial:u,shapeId:n},e.add(r),r},C=[],D=null;if(n===0||n===42||n===99){let t=r,n=Math.sqrt(3)/2*t,a=n/3,o=2*n/3;b(i,e.createCenteredEquilateralTriangleGeometry(t));let s=e.createOutwardEquilateralTriangleGeometry(t),c=Math.PI-Math.acos(1/3),l=[{pos:[0,0,a],angleY:0},{pos:[t/4,0,-a/2],angleY:2*Math.PI/3},{pos:[-t/4,0,-a/2],angleY:-2*Math.PI/3}],u=[];for(let e of l){let t=new S;t.position.set(e.pos[0],e.pos[1],e.pos[2]),t.rotation.y=e.angleY;let n=new S;t.add(n),b(n,s),i.add(t),C.push({group:n,axis:new g(1,0,0),dir:-1,maxAngle:c}),u.push(n)}x(i,[-t/2,0,a]),x(i,[t/2,0,a]),x(i,[0,0,-o]),x(u[0],[0,0,n])}else if(n===1||n===-1){let t=r,n=[new o(-t/2,-t/2),new o(t/2,-t/2),new o(t/2,t/2),new o(-t/2,t/2)],a=e.createPolygonGeometry(n);b(i,a);let s=[new o(-t/2,0),new o(t/2,0),new o(t/2,-t),new o(-t/2,-t)],c=e.createPolygonGeometry(s),l=Math.PI/2,u=new S;u.position.set(0,0,t/2),b(u,c),i.add(u),C.push({group:u,axis:new g(1,0,0),dir:-1,maxAngle:l});let d=new S;d.position.set(0,0,-t/2),d.rotation.y=Math.PI,b(d,c),i.add(d),C.push({group:d,axis:new g(1,0,0),dir:-1,maxAngle:l});let f=new S;f.position.set(0,0,-t),f.rotation.y=Math.PI,b(f,a,[0,0,-t/2]),d.add(f),C.push({group:f,axis:new g(1,0,0),dir:1,maxAngle:l});let p=new S;p.position.set(t/2,0,0),p.rotation.y=Math.PI/2,b(p,c),i.add(p),C.push({group:p,axis:new g(1,0,0),dir:-1,maxAngle:l});let m=new S;m.position.set(-t/2,0,0),m.rotation.y=-Math.PI/2,b(m,c),i.add(m),C.push({group:m,axis:new g(1,0,0),dir:-1,maxAngle:l}),x(i,[-t/2,0,-t/2]),x(i,[t/2,0,-t/2]),x(i,[t/2,0,t/2]),x(i,[-t/2,0,t/2]),x(u,[-t/2,0,-t]),x(u,[t/2,0,-t]),x(d,[t/2,0,-t]),x(d,[-t/2,0,-t])}else if(n===3){let e=r*.4,t=r*1.1,n=2*Math.PI*e,a=new d(n,t,48,1);a.rotateX(-Math.PI/2);let{wire:o}=b(i,a,[0,0,0],0),s=a.attributes.position.clone(),c=new T(e,32);c.rotateX(-Math.PI/2);let l=new S;l.position.set(0,0,-t/2),b(l,c,[0,0,-e],0),i.add(l),C.push({group:l,axis:new g(1,0,0),dir:1,maxAngle:Math.PI/2});let u=new T(e,32);u.rotateX(-Math.PI/2);let f=new S;f.position.set(0,0,t/2),b(f,u,[0,0,e],0),i.add(f),C.push({group:f,axis:new g(1,0,0),dir:-1,maxAngle:Math.PI/2}),D=t=>{let r=t,i=a.attributes.position;for(let t=0;t<i.count;t++){let a=s.getX(t),o=s.getZ(t);if(r<.001)i.setXYZ(t,a,0,o);else{let s=a/n*(2*Math.PI*r),c=e/r;i.setXYZ(t,c*Math.sin(s),c*(1-Math.cos(s)),o)}}i.needsUpdate=!0,o&&(o.geometry.dispose(),o.geometry=new E(a))}}else if(n===4){let e=r*.4,t=r*1.1,n=Math.sqrt(e*e+t*t),a=2*Math.PI*e/n,o=new T(n,32,-Math.PI/2-a/2,a);o.rotateX(-Math.PI/2);let{wire:s}=b(i,o,[0,0,0],0),c=o.attributes.position.clone(),l=new m(f,u);l.position.set(0,0,0),i.add(l);let d=new T(e,32);d.rotateX(-Math.PI/2);let p=new S;p.position.set(0,0,n),b(p,d,[0,0,e],0),i.add(p);let h=e/n;D=t=>{let r=1-t*(1-h),i=Math.sqrt(Math.max(0,1-r*r));p.position.set(0,n*i,n*r),p.rotation.x=-t*Math.PI;let a=o.attributes.position;for(let o=0;o<a.count;o++){let s=c.getX(o),l=c.getZ(o),u=Math.sqrt(s*s+l*l);if(u<1e-6){a.setXYZ(o,0,0,0);continue}let d=Math.atan2(s,l)*(1+t*(n/e-1)),f=u*r*Math.sin(d),p=u*i,m=u*r*Math.cos(d);a.setXYZ(o,f,p,m)}a.needsUpdate=!0,s&&(s.geometry.dispose(),s.geometry=new E(o))}}else if(n===5){let t=r*.8,n=r*.9,a=Math.sqrt(n*n+t/2*(t/2)),s=[new o(-t/2,-t/2),new o(t/2,-t/2),new o(t/2,t/2),new o(-t/2,t/2)];b(i,e.createPolygonGeometry(s));let c=e.createOutwardIsoscelesTriangleGeometry(t,a),l=Math.PI-Math.atan(n/(t/2)),u=[{pos:[0,0,t/2],angleY:0},{pos:[0,0,-t/2],angleY:Math.PI},{pos:[t/2,0,0],angleY:Math.PI/2},{pos:[-t/2,0,0],angleY:-Math.PI/2}],d=[];for(let e of u){let t=new S;t.position.set(e.pos[0],e.pos[1],e.pos[2]),t.rotation.y=e.angleY,i.add(t);let n=new S;t.add(n),b(n,c),C.push({group:n,axis:new g(1,0,0),dir:-1,maxAngle:l}),d.push(n)}x(i,[-t/2,0,-t/2]),x(i,[t/2,0,-t/2]),x(i,[t/2,0,t/2]),x(i,[-t/2,0,t/2]),x(d[0],[0,0,a])}else if(n===10){let t=r*1.5,n=r*.8,a=r*.5,s=[new o(-t/2,-n/2),new o(t/2,-n/2),new o(t/2,n/2),new o(-t/2,n/2)],c=e.createPolygonGeometry(s);b(i,c);let l=[new o(-t/2,0),new o(t/2,0),new o(t/2,-a),new o(-t/2,-a)],u=e.createPolygonGeometry(l),d=[new o(-n/2,0),new o(n/2,0),new o(n/2,-a),new o(-n/2,-a)],f=e.createPolygonGeometry(d),p=Math.PI-Math.PI/2,m=new S;m.position.set(0,0,n/2),i.add(m);let h=new S;m.add(h),b(h,u),C.push({group:h,axis:new g(1,0,0),dir:-1,maxAngle:p});let _=new S;_.position.set(0,0,-n/2),_.rotation.y=Math.PI,i.add(_);let v=new S;_.add(v),b(v,u),C.push({group:v,axis:new g(1,0,0),dir:-1,maxAngle:p});let y=new S;y.position.set(0,0,-a),b(y,c,[0,0,n/2]),v.add(y),C.push({group:y,axis:new g(1,0,0),dir:-1,maxAngle:p});let w=new S;w.position.set(t/2,0,0),w.rotation.y=Math.PI/2,i.add(w);let T=new S;w.add(T),b(T,f),C.push({group:T,axis:new g(1,0,0),dir:-1,maxAngle:p});let E=new S;E.position.set(-t/2,0,0),E.rotation.y=-Math.PI/2,i.add(E);let D=new S;E.add(D),b(D,f),C.push({group:D,axis:new g(1,0,0),dir:-1,maxAngle:p}),x(i,[-t/2,0,-n/2]),x(i,[t/2,0,-n/2]),x(i,[t/2,0,n/2]),x(i,[-t/2,0,n/2]),x(h,[-t/2,0,-a]),x(h,[t/2,0,-a]),x(v,[t/2,0,-a]),x(v,[-t/2,0,-a])}else if(n===11){let t=r*.9,n=r*1.1,a=Math.sqrt(3)/2*t,s=[new o(-t/2,-n/2),new o(t/2,-n/2),new o(t/2,n/2),new o(-t/2,n/2)];b(i,e.createPolygonGeometry(s));let c=e.createOutwardIsoscelesTriangleGeometry(t,a),l=Math.PI-Math.PI/3,u=Math.PI-Math.PI/2,d=new S;d.position.set(t/2,0,0),d.rotation.y=Math.PI/2,i.add(d);let f=new S;d.add(f),b(f,c),C.push({group:f,axis:new g(1,0,0),dir:-1,maxAngle:l});let p=new S;p.position.set(-t/2,0,0),p.rotation.y=-Math.PI/2,i.add(p);let m=new S;p.add(m),b(m,c),C.push({group:m,axis:new g(1,0,0),dir:-1,maxAngle:l});let h=e.createOutwardEquilateralTriangleGeometry(t),_=new S;_.position.set(0,0,n/2),i.add(_);let v=new S;_.add(v),b(v,h),C.push({group:v,axis:new g(1,0,0),dir:-1,maxAngle:u});let y=new S;y.position.set(0,0,-n/2),y.rotation.y=Math.PI,i.add(y);let w=new S;y.add(w),b(w,h),C.push({group:w,axis:new g(1,0,0),dir:-1,maxAngle:u}),x(i,[-t/2,0,-n/2]),x(i,[t/2,0,-n/2]),x(i,[t/2,0,n/2]),x(i,[-t/2,0,n/2]),x(v,[0,0,a]),x(w,[0,0,a])}else if(n===6){let t=r*.7,n=Math.sqrt(3)/2*t,a=n/3,o=2*n/3;b(i,e.createCenteredEquilateralTriangleGeometry(t));let s=e.createOutwardEquilateralTriangleGeometry(t),c=Math.PI-Math.acos(-1/3),l=[{pos:[0,0,a],angleY:0},{pos:[t/4,0,-a/2],angleY:2*Math.PI/3},{pos:[-t/4,0,-a/2],angleY:-2*Math.PI/3}],u=null,d=[];for(let e=0;e<3;e++){let r=l[e],a=new S;a.position.set(r.pos[0],r.pos[1],r.pos[2]),a.rotation.y=r.angleY,i.add(a);let o=new S;a.add(o),b(o,s),C.push({group:o,axis:new g(1,0,0),dir:-1,maxAngle:c}),d.push(o);let f=new S;f.position.set(t/4,0,n/2),f.rotation.y=Math.PI/3,o.add(f);let p=new S;f.add(p),b(p,s),C.push({group:p,axis:new g(1,0,0),dir:-1,maxAngle:c}),e===0&&(u=p)}let f=new S;f.position.set(-t/4,0,n/2),f.rotation.y=-Math.PI/3,u.add(f);let p=new S;f.add(p),b(p,s),C.push({group:p,axis:new g(1,0,0),dir:-1,maxAngle:c}),x(i,[-t/2,0,a]),x(i,[t/2,0,a]),x(i,[0,0,-o]),x(d[0],[0,0,n]),x(d[1],[0,0,n]),x(p,[0,0,n])}else if(n===7){let t=r*.4,n=e.createPentagonGeometry(t);b(i,n);let a=t*Math.cos(Math.PI/5),o=Math.acos(-Math.sqrt(5)/5),s=Math.PI-o,c=t*Math.cos(-Math.PI/10)/2,l=(t+a+t*Math.sin(Math.PI/10)+a)/2,u=Math.PI/5,d=null;for(let e=0;e<5;e++){let t=(e+.5)*(2*Math.PI/5)-Math.PI/2,r=a*Math.cos(t),o=-a*Math.sin(t),f=Math.PI/2+t,p=new S;p.position.set(r,0,o),p.rotation.y=f,i.add(p);let m=new S;p.add(m),b(m,n,[0,0,a],0),C.push({group:m,axis:new g(1,0,0),dir:-1,maxAngle:s});let h=new S;h.position.set(c,0,l),h.rotation.y=u,m.add(h);let _=new S;h.add(_),b(_,n,[0,0,a],0),C.push({group:_,axis:new g(1,0,0),dir:-1,maxAngle:s}),e===0&&(d=_)}let f=new S;f.position.set(-c,0,l),f.rotation.y=-u,d.add(f);let p=new S;f.add(p),b(p,n,[0,0,a],0),C.push({group:p,axis:new g(1,0,0),dir:-1,maxAngle:s})}else if(n===8){let e=r*.7,t=Math.sqrt(3)/2*e,n=(1+Math.sqrt(5))/2,o=[new g(0,1,n),new g(0,-1,n),new g(0,1,-n),new g(0,-1,-n),new g(1,n,0),new g(-1,n,0),new g(1,-n,0),new g(-1,-n,0),new g(n,0,1),new g(-n,0,1),new g(n,0,-1),new g(-n,0,-1)],s=o[0].distanceTo(o[1]),c=o.map(t=>t.clone().multiplyScalar(e/s)),l=[[0,1,8],[0,8,4],[0,4,5],[0,5,9],[0,9,1],[1,6,8],[8,10,4],[4,2,5],[5,11,9],[9,7,1],[8,6,10],[4,10,2],[5,2,11],[9,11,7],[1,7,6],[3,2,10],[3,10,6],[3,6,7],[3,7,11],[3,11,2]],d=[];for(let n=0;n<20;n++){let r,i,a;if(n<5){let o=(n-2)*e;r=new g(o,0,-t),i=new g(o-e/2,0,0),a=new g(o+e/2,0,0)}else if(n<10){let o=(n-5-2)*e;r=new g(o-e/2,0,0),i=new g(o+e/2,0,0),a=new g(o,0,t)}else if(n<15){let o=(n-10-2)*e+e/2;r=new g(o,0,0),i=new g(o-e/2,0,t),a=new g(o+e/2,0,t)}else{let o=(n-15-2)*e+e/2;r=new g(o-e/2,0,t),i=new g(o+e/2,0,t),a=new g(o,0,2*t)}d.push([r,i,a])}let p=[];for(let e=0;e<20;e++){let t=new ne,n=new Float32Array(9);t.setAttribute(`position`,new ee(n,3));let{mesh:r,wire:a}=b(i,t,[0,0,0],0);p.push({geo:t,wire:a,idx3D:l[e],flatVerts:d[e]})}let h=[];for(let e=0;e<12;e++){let e=new m(f,u);i.add(e),h.push(e)}D=e=>{for(let t=0;t<20;t++){let n=p[t],r=n.geo.attributes.position,i=[c[n.idx3D[0]],c[n.idx3D[1]],c[n.idx3D[2]]],o=n.flatVerts;for(let t=0;t<3;t++){let n=(1-e)*o[t].x+e*i[t].x,a=(1-e)*o[t].y+e*i[t].y,s=(1-e)*o[t].z+e*i[t].z;r.setXYZ(t,n,a,s)}r.needsUpdate=!0,n.geo.computeVertexNormals(),n.wire&&(n.wire.geometry.dispose(),n.wire.geometry=new a(n.geo))}for(let t=0;t<12;t++){let n=c[t];for(let e=0;e<20;e++){let r=l[e].indexOf(t);if(r!==-1){n=d[e][r];break}}let r=(1-e)*n.x+e*c[t].x,i=(1-e)*n.y+e*c[t].y,a=(1-e)*n.z+e*c[t].z;h[t].position.set(r,i,a)}},D(0)}else if(n===2){let e=r*.8;b(i,new s(e,24,24))}else if(n===9){let e=r*.7,t=r*.25;b(i,new _(e,t,16,32))}return n===10&&console.log(`[SHAPENET]`,{shapeId:10,created:!0,childCount:i.children.length,visible:i.visible}),{getGroup:()=>i,setFoldProgress:e=>{let t=Math.max(0,Math.min(1,e));for(let e of C){let n=t*e.maxAngle*e.dir,r=new w().setFromAxisAngle(e.axis,n);e.group.quaternion.copy(r)}typeof D==`function`&&D(t)},dispose:()=>{i.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e&&e.dispose())}),i.parent&&i.parent.remove(i)}}}},xe=class{constructor(e=null,t={}){this._eventBus=e,this._container=null,this._visible=!1,this._renderer=null,this._fps=0,this._frameTime=0,this._frameCount=0,this._lastFpsTime=performance.now(),this._fpsFrames=0,this._activeCamera=`Inactive`,this._cameraResolution=`N/A`,this._trackingStatus=`IDLE`,this._visibleTags=new Map,this._trackerStates=new Map,this._activeAnchors=new Set,this._loadedModels=new Set,this._cachedModels=new Set,this._pendingModels=new Set,this._listeners=[],this._options={enabled:!0,visible:!0,engineVersion:`1.0.0`,...t},t.autoInitialize!==!1&&this._options.enabled&&this.initialize(this._options)}initialize(e={}){return this._options={...this._options,...e},this._options.enabled?(this._createDOM(),this._subscribeEvents(),this._bindKeyboard(),this._options.visible===!1?this.hide():this.show(),this):(this.hide(),this)}show(){this._options.enabled&&(this._visible=!0,this._container&&(this._container.style.display=`block`))}hide(){this._visible=!1,this._container&&(this._container.style.display=`none`)}toggle(){this._visible?this.hide():this.show()}dispose(){this.hide(),this._unsubscribeEvents(),this._unbindKeyboard(),this._container&&this._container.parentNode&&this._container.parentNode.removeChild(this._container),this._container=null,this._renderer=null,this._visibleTags.clear(),this._trackerStates.clear(),this._activeAnchors.clear(),this._loadedModels.clear(),this._cachedModels.clear(),this._pendingModels.clear()}_createDOM(){if(!this._container){if(!document.getElementById(`ar-debug-panel-styles`)){let e=document.createElement(`style`);e.id=`ar-debug-panel-styles`,e.textContent=`
                #ar-debug-panel {
                    position: fixed;
                    top: 10px;
                    right: 10px;
                    width: 290px;
                    max-height: calc(100vh - 20px);
                    overflow-y: auto;
                    background: rgba(0, 0, 0, 0.85);
                    border: 1px solid #00ff66;
                    border-radius: 6px;
                    color: #00ff66;
                    font-family: 'Courier New', Courier, monospace;
                    font-size: 11px;
                    line-height: 1.4;
                    padding: 10px 12px;
                    box-shadow: 0 4px 16px rgba(0, 255, 102, 0.15);
                    z-index: 999999;
                    pointer-events: auto;
                    user-select: none;
                    box-sizing: border-box;
                }
                #ar-debug-panel header {
                    font-weight: bold;
                    font-size: 12px;
                    border-bottom: 1px solid rgba(0, 255, 102, 0.3);
                    padding-bottom: 4px;
                    margin-bottom: 6px;
                    display: flex;
                    justify-content: space-between;
                    color: #00ff66;
                }
                #ar-debug-panel .debug-sec {
                    margin-bottom: 6px;
                }
                #ar-debug-panel .debug-sec-title {
                    color: #88ffbb;
                    font-weight: bold;
                    margin-bottom: 2px;
                    text-transform: uppercase;
                    font-size: 10px;
                    letter-spacing: 0.5px;
                }
                #ar-debug-panel .debug-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 1px;
                }
                #ar-debug-panel .debug-label {
                    color: #aaffcc;
                }
                #ar-debug-panel .debug-val {
                    color: #00ff66;
                    font-weight: bold;
                }
            `,document.head.appendChild(e)}this._container=document.createElement(`div`),this._container.id=`ar-debug-panel`,this._container.innerHTML=`
            <header>
                <span>AR ENGINE DEBUG</span>
                <span id="dbg-ver">v${this._options.engineVersion}</span>
            </header>
            <div class="debug-sec">
                <div class="debug-sec-title">Performance</div>
                <div class="debug-row"><span class="debug-label">FPS:</span><span class="debug-val" id="dbg-fps">0</span></div>
                <div class="debug-row"><span class="debug-label">Frame Time:</span><span class="debug-val" id="dbg-ftime">0.0 ms</span></div>
                <div class="debug-row"><span class="debug-label">Memory Heap:</span><span class="debug-val" id="dbg-mem">N/A</span></div>
            </div>
            <div class="debug-sec">
                <div class="debug-sec-title">Camera & Display</div>
                <div class="debug-row"><span class="debug-label">Active Camera:</span><span class="debug-val" id="dbg-cam">Inactive</span></div>
                <div class="debug-row"><span class="debug-label">Resolution:</span><span class="debug-val" id="dbg-camres">N/A</span></div>
                <div class="debug-row"><span class="debug-label">Screen Res:</span><span class="debug-val" id="dbg-screen">0x0</span></div>
                <div class="debug-row"><span class="debug-label">DPR:</span><span class="debug-val" id="dbg-dpr">1.0</span></div>
            </div>
            <div class="debug-sec">
                <div class="debug-sec-title">Tracking & Anchors</div>
                <div class="debug-row"><span class="debug-label">Status:</span><span class="debug-val" id="dbg-trstatus">IDLE</span></div>
                <div class="debug-row"><span class="debug-label">Visible Tags:</span><span class="debug-val" id="dbg-tagcount">0</span></div>
                <div class="debug-row"><span class="debug-label">Current Tag IDs:</span><span class="debug-val" id="dbg-tagids">[]</span></div>
                <div class="debug-row"><span class="debug-label">Pose Confidence:</span><span class="debug-val" id="dbg-conf">N/A</span></div>
                <div class="debug-row"><span class="debug-label">Tracker State:</span><span class="debug-val" id="dbg-trstate">IDLE</span></div>
                <div class="debug-row"><span class="debug-label">Active Anchors:</span><span class="debug-val" id="dbg-anchors">0</span></div>
            </div>
            <div class="debug-sec">
                <div class="debug-sec-title">Asset Loading</div>
                <div class="debug-row"><span class="debug-label">Loaded Models:</span><span class="debug-val" id="dbg-loadedm">0</span></div>
                <div class="debug-row"><span class="debug-label">Cached Models:</span><span class="debug-val" id="dbg-cachedm">0</span></div>
                <div class="debug-row"><span class="debug-label">Pending Loads:</span><span class="debug-val" id="dbg-pendingm">0</span></div>
            </div>
            <div class="debug-sec">
                <div class="debug-sec-title">WebGL Renderer</div>
                <div class="debug-row"><span class="debug-label">WebGL Version:</span><span class="debug-val" id="dbg-webglver">WebGL 2.0</span></div>
                <div class="debug-row"><span class="debug-label">Draw Calls:</span><span class="debug-val" id="dbg-drawcalls">0</span></div>
                <div class="debug-row"><span class="debug-label">Triangles:</span><span class="debug-val" id="dbg-triangles">0</span></div>
                <div class="debug-row"><span class="debug-label">Geometries:</span><span class="debug-val" id="dbg-geometries">0</span></div>
                <div class="debug-row"><span class="debug-label">Textures:</span><span class="debug-val" id="dbg-textures">0</span></div>
            </div>
            <div style="font-size:9px; color:#55bb77; text-align:center; margin-top:4px;">
                Press [D] to show/hide overlay
            </div>
        `,document.body.appendChild(this._container),this._els={fps:this._container.querySelector(`#dbg-fps`),fTime:this._container.querySelector(`#dbg-ftime`),mem:this._container.querySelector(`#dbg-mem`),cam:this._container.querySelector(`#dbg-cam`),camRes:this._container.querySelector(`#dbg-camres`),screen:this._container.querySelector(`#dbg-screen`),dpr:this._container.querySelector(`#dbg-dpr`),trStatus:this._container.querySelector(`#dbg-trstatus`),tagCount:this._container.querySelector(`#dbg-tagcount`),tagIds:this._container.querySelector(`#dbg-tagids`),conf:this._container.querySelector(`#dbg-conf`),trState:this._container.querySelector(`#dbg-trstate`),anchors:this._container.querySelector(`#dbg-anchors`),loadedM:this._container.querySelector(`#dbg-loadedm`),cachedM:this._container.querySelector(`#dbg-cachedm`),pendingM:this._container.querySelector(`#dbg-pendingm`),webglVer:this._container.querySelector(`#dbg-webglver`),drawCalls:this._container.querySelector(`#dbg-drawcalls`),triangles:this._container.querySelector(`#dbg-triangles`),geometries:this._container.querySelector(`#dbg-geometries`),textures:this._container.querySelector(`#dbg-textures`)}}}_subscribeEvents(){if(!this._eventBus)return;let e=(e,t)=>{this._eventBus.on(e,t),this._listeners.push({evt:e,fn:t})};e(`RENDER_FRAME`,e=>{this._updateMetrics(e.deltaTime),this._visible&&this._renderUI()}),e(`SCENE_READY`,e=>{this._renderer=e.renderer||null}),e(`CAMERA_READY`,e=>this._onCameraStream(e)),e(`CAMERA_SWITCHED`,e=>this._onCameraStream(e)),e(`CAMERA_STOPPED`,()=>{this._activeCamera=`Inactive`,this._cameraResolution=`N/A`}),e(`TRACKING_STARTED`,()=>{this._trackingStatus=`ACTIVE`}),e(`TRACKING_STOPPED`,()=>{this._trackingStatus=`STOPPED`}),e(`TAG_DETECTED`,e=>this._onTagSeen(e)),e(`TAG_UPDATED`,e=>this._onTagSeen(e)),e(`TAG_LOST`,e=>this._onTagLost(e)),e(`OBJECT_ADDED`,e=>{e?.trackedObject&&this._trackerStates.set(e.tagId,e.trackedObject.state)}),e(`OBJECT_UPDATED`,e=>{e?.trackedObject&&this._trackerStates.set(e.tagId,e.trackedObject.state)}),e(`OBJECT_REMOVED`,e=>{this._trackerStates.delete(e.tagId)}),e(`ANCHOR_CREATED`,e=>this._activeAnchors.add(e.tagId)),e(`ANCHOR_REMOVED`,e=>this._activeAnchors.delete(e.tagId)),e(`MODEL_LOADING`,e=>{e?.url&&this._pendingModels.add(e.url)}),e(`MODEL_LOADED`,e=>{e?.url&&(this._pendingModels.delete(e.url),this._loadedModels.add(e.url),this._cachedModels.add(e.url))}),e(`MODEL_UNLOADED`,e=>{e?.url&&(this._loadedModels.delete(e.url),this._cachedModels.delete(e.url))})}_unsubscribeEvents(){if(this._eventBus){for(let{evt:e,fn:t}of this._listeners)this._eventBus.off(e,t);this._listeners=[]}}_bindKeyboard(){this._onKeyDown=e=>{let t=document.activeElement?.tagName?.toLowerCase();t===`input`||t===`textarea`||document.activeElement?.isContentEditable||(e.key===`d`||e.key===`D`)&&this.toggle()},window.addEventListener(`keydown`,this._onKeyDown)}_unbindKeyboard(){this._onKeyDown&&=(window.removeEventListener(`keydown`,this._onKeyDown),null)}_updateMetrics(e){this._frameTime=e,this._fpsFrames++;let t=performance.now(),n=t-this._lastFpsTime;n>=500&&(this._fps=Math.round(this._fpsFrames*1e3/n),this._fpsFrames=0,this._lastFpsTime=t);for(let[e,n]of this._visibleTags)t-n.lastSeen>1500&&this._visibleTags.delete(e)}_onCameraStream(e){if(this._activeCamera=e.label||`Camera ${e.deviceId?.slice(0,8)??``}`,e.stream){let t=e.stream.getVideoTracks()[0];if(t&&typeof t.getSettings==`function`){let e=t.getSettings();e.width&&e.height&&(this._cameraResolution=`${e.width}x${e.height}`)}}}_onTagSeen(e){this._visibleTags.set(e.tagId,{confidence:e.confidence??null,lastSeen:performance.now()})}_onTagLost(e){this._visibleTags.delete(e.tagId)}_renderUI(){if(!this._els)return;if(this._els.fps.textContent=this._fps,this._els.fTime.textContent=`${this._frameTime.toFixed(1)} ms`,typeof window<`u`&&window.performance&&performance.memory){let e=(performance.memory.usedJSHeapSize/1048576).toFixed(1);this._els.mem.textContent=`${e} MB`}else this._els.mem.textContent=`N/A`;this._els.cam.textContent=this._activeCamera,this._els.camRes.textContent=this._cameraResolution,typeof window<`u`&&(this._els.screen.textContent=`${window.innerWidth}x${window.innerHeight}`,this._els.dpr.textContent=window.devicePixelRatio?window.devicePixelRatio.toFixed(1):`1.0`),this._els.trStatus.textContent=this._trackingStatus;let e=Array.from(this._visibleTags.keys());this._els.tagCount.textContent=e.length,this._els.tagIds.textContent=e.length>0?`[${e.join(`, `)}]`:`[]`;let t=`N/A`;if(this._visibleTags.size>0){let e=0,n=0;for(let t of this._visibleTags.values())typeof t.confidence==`number`&&(e+=t.confidence,n++);n>0&&(t=(e/n).toFixed(2))}this._els.conf.textContent=t;let n=Array.from(this._trackerStates.entries()).map(([e,t])=>`#${e}:${t}`).join(` `);if(this._els.trState.textContent=n||`IDLE`,this._els.anchors.textContent=this._activeAnchors.size,this._els.loadedM.textContent=this._loadedModels.size,this._els.cachedM.textContent=this._cachedModels.size,this._els.pendingM.textContent=this._pendingModels.size,this._renderer&&this._renderer.info){let e=this._renderer.info;this._els.drawCalls.textContent=e.render.calls,this._els.triangles.textContent=e.render.triangles,this._els.geometries.textContent=e.memory.geometries,this._els.textures.textContent=e.memory.textures,this._renderer.capabilities&&(this._els.webglVer.textContent=this._renderer.capabilities.isWebGL2?`WebGL 2.0`:`WebGL 1.0`)}}},Se=class{constructor(e=null,n={}){this._eventBus=e,this._context={...n},e&&!this._context.eventBus&&(this._context.eventBus=e),this._initialized=!1,this._enabled=!1,this._active=!1,this._activeAnchors=new Map,this._activeObjects=new Map,this._activeLessonId=null,this._customHandlers=new Map,this._listeners=[],this._raycaster=null,this._pointerVector=new o(-999,-999),this._hoveredTarget=null,this._selectedTarget=null,this._domElement=null,this._selectedGeometryElement=null,this._highlightVertexMaterial=new t({color:16766720,depthWrite:!1}),this._highlightEdgeMaterial=new k({color:16766720,linewidth:4,transparent:!0,opacity:1}),this._highlightFaceMaterial=new A({color:16096779,transparent:!0,opacity:.85,metalness:.2,roughness:.2,clearcoat:.5,side:2,depthWrite:!1}),this._onPointerMoveBound=this._onPointerMove.bind(this),this._onPointerDownBound=this._onPointerDown.bind(this),this._onPointerUpBound=this._onPointerUp.bind(this),this._onPointerLeaveBound=this._onPointerLeave.bind(this),this._onTouchStartBound=this._onTouchStart.bind(this),this._onTouchEndBound=this._onTouchEnd.bind(this),n&&Object.keys(n).length>0&&Ce(n)&&this.initialize(n)}initialize(t={}){return this._initialized?(console.warn(`InteractionSystem: Already initialized.`),this):(this._context={...this._context,...t},this._context.eventBus&&(this._eventBus=this._context.eventBus),c!==void 0&&(this._raycaster=new e,this._raycaster.params.Line={threshold:.008},this._raycaster.params.Points={threshold:.012}),this._subscribeEvents(),this._initialized=!0,console.log(`InteractionSystem: Initialized with context.`),this)}activate(){if(!this._initialized){console.warn(`InteractionSystem: Must call initialize() before activate().`);return}this._enabled||(this._enabled=!0,this._active=!0,this._bindDOMInputListeners(),this._emit(`INTERACTION_ENABLED`,{timestamp:performance.now()}),console.log(`InteractionSystem: Activated.`))}deactivate(){this._enabled&&(this._unbindDOMInputListeners(),this._hoveredTarget&&=(this._emit(`OBJECT_HOVER`,{...this._hoveredTarget,isHovered:!1}),null),this._selectedTarget=null,this._enabled=!1,this._active=!1,this._emit(`INTERACTION_DISABLED`,{timestamp:performance.now()}),console.log(`InteractionSystem: Deactivated.`))}enable(){this.activate()}disable(){this.deactivate()}registerInteraction(e,t){if(!e||typeof t!=`function`)throw Error(`InteractionSystem.registerInteraction: valid type and callback function required.`);this._customHandlers.set(e,t),console.log(`InteractionSystem: Registered custom interaction handler for "${e}".`)}unregisterInteraction(e){let t=this._customHandlers.delete(e);return t&&console.log(`InteractionSystem: Unregistered interaction handler for "${e}".`),t}dispose(){this.deactivate(),this._unsubscribeEvents(),this._activeAnchors.clear(),this._activeObjects.clear(),this._customHandlers.clear(),this._raycaster=null,this._hoveredTarget=null,this._selectedTarget=null,this._domElement=null,this._context=null,this._eventBus=null,this._initialized=!1,console.log(`InteractionSystem: Disposed.`)}_subscribeEvents(){if(!this._eventBus)return;let e=(e,t)=>{this._eventBus.on(e,t),this._listeners.push({evt:e,fn:t})};e(`OBJECT_ADDED`,e=>this._onObjectAdded(e)),e(`OBJECT_UPDATED`,e=>this._onObjectUpdated(e)),e(`OBJECT_REMOVED`,e=>this._onObjectRemoved(e)),e(`ANCHOR_CREATED`,e=>this._onAnchorCreated(e)),e(`ANCHOR_UPDATED`,e=>this._onAnchorUpdated(e)),e(`ANCHOR_REMOVED`,e=>this._onAnchorRemoved(e)),e(`LESSON_ACTIVATED`,e=>{this._activeLessonId=e?.id||null,this._triggerCustomHandler(`lesson_activated`,e)}),e(`LESSON_DEACTIVATED`,()=>{this._activeLessonId=null,this._triggerCustomHandler(`lesson_deactivated`,{})}),e(`RENDER_FRAME`,e=>this._onRenderFrame(e))}_unsubscribeEvents(){if(this._eventBus){for(let{evt:e,fn:t}of this._listeners)this._eventBus.off(e,t);this._listeners=[]}}_onObjectAdded(e){e?.tagId!==void 0&&(this._activeObjects.set(e.tagId,e.trackedObject||{}),this._notifyOrchestration(`object_added`,e))}_onObjectUpdated(e){e?.tagId!==void 0&&(this._activeObjects.set(e.tagId,e.trackedObject||{}),this._processMarkerInteractions(e))}_onObjectRemoved(e){e?.tagId!==void 0&&(this._activeObjects.delete(e.tagId),this._selectedTarget?.tagId===e.tagId&&(this._selectedTarget=null),this._hoveredTarget?.tagId===e.tagId&&(this._hoveredTarget=null),this._notifyOrchestration(`object_removed`,e))}_onAnchorCreated(e){e?.tagId!==void 0&&e.anchor&&(this._activeAnchors.set(e.tagId,{anchor:e.anchor,parentId:e.parentId}),this._notifyOrchestration(`anchor_created`,e))}_onAnchorUpdated(e){e?.tagId!==void 0&&e.anchor&&this._activeAnchors.set(e.tagId,{anchor:e.anchor,parentId:e.parentId})}_onAnchorRemoved(e){e?.tagId!==void 0&&(this._activeAnchors.delete(e.tagId),this._notifyOrchestration(`anchor_removed`,e))}_onRenderFrame(e){this._enabled&&this._pointerVector.x!==-999&&this._context?.camera&&this._context?.scene&&this._processRaycasting()}_processRaycasting(){if(!this._raycaster||!this._context?.camera||!this._context?.scene)return;typeof this._context.scene.updateMatrixWorld==`function`&&this._context.scene.updateMatrixWorld(!0),this._raycaster.setFromCamera(this._pointerVector,this._context.camera);let e=[];for(let[t,n]of this._activeAnchors)n.anchor&&n.anchor.visible!==!1&&e.push(n.anchor);if(e.length===0){this._hoveredTarget&&=(this._emit(`OBJECT_HOVER`,{...this._hoveredTarget,isHovered:!1}),null);return}let t=this._raycaster.intersectObjects(e,!0);if(t.length>0){let e=t[0],n=this._findAnchorForObject(e.object);if(n){let r={tagId:n.tagId,anchor:n.anchor,object:e.object,point:e.point,distance:e.distance,isHovered:!0,intersects:t};!this._hoveredTarget||this._hoveredTarget.tagId!==n.tagId?(this._hoveredTarget&&this._emit(`OBJECT_HOVER`,{...this._hoveredTarget,isHovered:!1}),this._hoveredTarget=r,this._emit(`OBJECT_HOVER`,r),this._triggerCustomHandler(`hover`,r)):(this._hoveredTarget.object=e.object,this._hoveredTarget.point=e.point,this._hoveredTarget.distance=e.distance,this._hoveredTarget.intersects=t)}}else this._hoveredTarget&&=(this._emit(`OBJECT_HOVER`,{...this._hoveredTarget,isHovered:!1}),null)}_findAnchorForObject(e){let t=e;for(;t;){for(let[e,n]of this._activeAnchors)if(n.anchor===t)return{tagId:e,anchor:n.anchor};t=t.parent}return null}_processMarkerInteractions(e){let{tagId:t,trackedObject:n}=e,r=n?.latestPose;if(!r)return;let i={tagId:t,lessonId:this._activeLessonId,pose:r,state:n.state};this._emit(`LESSON_INTERACTION`,{type:`marker_update`,tagId:t,lessonId:this._activeLessonId,payload:i}),this._triggerCustomHandler(`proximity`,i)}_notifyOrchestration(e,t){this._emit(`LESSON_INTERACTION`,{type:e,tagId:t.tagId,lessonId:this._activeLessonId,payload:t}),this._triggerCustomHandler(e,t)}_triggerCustomHandler(e,t){if(this._customHandlers.has(e))try{this._customHandlers.get(e)(t)}catch(t){console.error(`InteractionSystem: Error in custom handler for "${e}":`,t)}}_bindDOMInputListeners(){if(typeof window>`u`||typeof document>`u`)return;let e=this._context?.renderer?.domElement||document.getElementById(`ar-canvas-container`)||window;this._domElement=e,e.addEventListener(`pointermove`,this._onPointerMoveBound),e.addEventListener(`pointerdown`,this._onPointerDownBound),e.addEventListener(`pointerup`,this._onPointerUpBound),e.addEventListener(`pointerleave`,this._onPointerLeaveBound),e.addEventListener(`touchstart`,this._onTouchStartBound,{passive:!0}),e.addEventListener(`touchend`,this._onTouchEndBound,{passive:!0})}_unbindDOMInputListeners(){if(!this._domElement)return;let e=this._domElement;e.removeEventListener(`pointermove`,this._onPointerMoveBound),e.removeEventListener(`pointerdown`,this._onPointerDownBound),e.removeEventListener(`pointerup`,this._onPointerUpBound),e.removeEventListener(`pointerleave`,this._onPointerLeaveBound),e.removeEventListener(`touchstart`,this._onTouchStartBound),e.removeEventListener(`touchend`,this._onTouchEndBound)}_onPointerMove(e){if(!this._enabled)return;let t=this._getDOMRect();this._pointerVector.x=(e.clientX-t.left)/t.width*2-1,this._pointerVector.y=-((e.clientY-t.top)/t.height)*2+1}_onPointerDown(e){this._enabled&&(this._onPointerMove(e),this._processRaycasting(),this._hoveredTarget?(this._selectedTarget={...this._hoveredTarget},this._emit(`OBJECT_SELECTED`,{tagId:this._selectedTarget.tagId,anchor:this._selectedTarget.anchor,object:this._selectedTarget.object}),this._triggerCustomHandler(`select`,this._selectedTarget),this._handleGeometryClick(this._hoveredTarget)):this.deselectGeometryElement())}_onPointerUp(e){if(this._enabled&&this._hoveredTarget){let e={tagId:this._hoveredTarget.tagId,anchor:this._hoveredTarget.anchor,object:this._hoveredTarget.object,point:this._hoveredTarget.point};this._emit(`OBJECT_CLICKED`,e),this._triggerCustomHandler(`click`,e)}}_handleGeometryClick(e){if(!e||!e.object)return;let t=this._findAnchorForObject(e.object)?.anchor||e.anchor,n=e.object,r=e.object.userData?.elementType||`face`,i=e.object.userData?.elementIndex||1,a=6;if(t){let o=0,s=0,c=0,l=[],u=[];t.traverse(e=>{e.userData?.elementType===`vertex`?(o++,l.push(e)):e.userData?.elementType===`edge`?(s++,u.push(e)):e.userData?.elementType===`face`&&c++});let d=e.intersects;if((!d||d.length===0)&&this._raycaster&&this._context?.camera&&(d=this._raycaster.intersectObjects([t],!0)),d&&d.length>0){let e=null,t=d.find(e=>e.object.userData?.elementType===`vertex`);if(t)e=t.object;else{let t=.025;for(let n of d)if(n.point)for(let r of l){let i=new g;r.getWorldPosition(i);let a=i.distanceTo(n.point);a<t&&(t=a,e=r)}}if(e)n=e,r=`vertex`,i=e.userData?.elementIndex||1,a=o||8;else{let e=null,t=d.find(e=>e.object.userData?.elementType===`edge`||e.object.isLineSegments||e.object.isLine);if(t)e=t.object;else{let t=.016;for(let n of d)if(n.point)for(let r of u){let i=new g;r.getWorldPosition(i);let a=i.distanceTo(n.point);a<t&&(t=a,e=r)}}if(e)n=e,r=`edge`,i=e.userData?.elementIndex||1,a=s||12;else{let e=d.find(e=>e.object.userData?.elementType===`face`||e.object.isMesh&&e.object.geometry?.type?.includes(`Plane`));e?(n=e.object,r=`face`,i=e.object.userData?.elementIndex||1,a=c||6):a=r===`vertex`?o:r===`edge`?s:c}}}else a=r===`vertex`?o:r===`edge`?s:c}if(this._selectedGeometryElement&&this._selectedGeometryElement.object===n){this.deselectGeometryElement();return}this._selectedGeometryElement&&=(this._restoreGeometryElement(this._selectedGeometryElement),null);let o=n.userData.originalMaterial||n.material,s=n.scale.clone();r===`vertex`?(n.material=this._highlightVertexMaterial,n.scale.set(1.8,1.8,1.8)):r===`edge`?n.material=this._highlightEdgeMaterial:n.material=this._highlightFaceMaterial;let c=r.charAt(0).toUpperCase()+r.slice(1);this._selectedGeometryElement={object:n,originalMaterial:o,originalScale:s,type:c,index:i,total:a},this._emit(`GEOMETRY_ELEMENT_SELECTED`,{type:c,index:i,total:a,object:n})}deselectGeometryElement(){this._selectedGeometryElement&&(this._restoreGeometryElement(this._selectedGeometryElement),this._selectedGeometryElement=null,this._emit(`GEOMETRY_ELEMENT_DESELECTED`,{}))}_restoreGeometryElement(e){!e||!e.object||(e.originalMaterial&&(e.object.material=e.originalMaterial),e.originalScale&&e.object.scale.copy(e.originalScale))}_onPointerLeave(){this._pointerVector.set(-999,-999),this._hoveredTarget&&=(this._emit(`OBJECT_HOVER`,{...this._hoveredTarget,isHovered:!1}),null)}_onTouchStart(e){if(!this._enabled||!e.touches||e.touches.length===0)return;let t=e.touches[0];this._onPointerDown({clientX:t.clientX,clientY:t.clientY}),e.touches.length>1&&this._processMultiTouch(e.touches)}_onTouchEnd(e){this._enabled&&this._onPointerUp({})}_processMultiTouch(e){this._triggerCustomHandler(`multitouch`,{count:e.length,touches:e})}_processGestures(e){this._triggerCustomHandler(`gesture`,e)}_processXRInput(e){this._triggerCustomHandler(`xr_input`,e)}_getDOMRect(){return this._domElement&&typeof this._domElement.getBoundingClientRect==`function`?this._domElement.getBoundingClientRect():{left:0,top:0,width:typeof window<`u`?window.innerWidth:1280,height:typeof window<`u`?window.innerHeight:720}}_emit(e,t){this._eventBus&&typeof this._eventBus.emit==`function`&&this._eventBus.emit(e,t)}};function Ce(e){return e.autoInitialize!==!1}var Y=(e,t,n)=>{let r=t.lastIndexOf(`?`),i=e[r===-1||r<t.lastIndexOf(`/`)?t:t.slice(0,r)];return i?typeof i==`function`?i():Promise.resolve(i):new Promise((e,r)=>{(typeof queueMicrotask==`function`?queueMicrotask:setTimeout)(r.bind(null,Error(`Unknown variable dynamic import: `+t+(t.split(`/`).length===n?``:`. Note that variables only represent file names one level deep.`))))})},we=`modulepreload`,Te=function(e,t){return new URL(e,t).href},X={},Z=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Te(t,n),t=s(t),t in X)return;X[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:we,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Ee=class{constructor(e=null,t={}){this._eventBus=e,this._context={...t},e&&!this._context.eventBus&&(this._context.eventBus=e),this._currentLesson=null,this._loadedLessons=new Map,this._availableLessons=new Map,this._initialized=!1,this._registerDefaultLessons()}initialize(e={}){return this._context={...this._context,...e},this._context.eventBus&&(this._eventBus=this._context.eventBus),this._initialized=!0,console.log(`LessonManager: Initialized with engine context.`),this}getAvailableLessons(){return Array.from(this._availableLessons.values())}getCurrentLesson(){return this._currentLesson}isTagOwnedByActiveLesson(e){return!this._currentLesson||!this._currentLesson.active||!this._currentLesson.instance?!1:typeof this._currentLesson.instance.isSupportedTag==`function`&&this._currentLesson.instance.isSupportedTag(e)}async loadLesson(e){if(!e||typeof e!=`string`){let t=Error(`LessonManager.loadLesson: id must be a valid non-empty string.`);throw this._emit(`LESSON_ERROR`,{id:e,error:t}),t}if(this._loadedLessons.has(e))return this._loadedLessons.get(e);this._emit(`LESSON_LOADING`,{id:e}),console.log(`LessonManager: Dynamically importing lesson plugin "${e}"...`);let t=null,n=null;try{try{t=await Y(Object.assign({"./lessons/algebraic_identities/lesson.js":()=>Z(()=>import(`./lesson-B1S-HcNc.js`),__vite__mapDeps([0,1]),import.meta.url),"./lessons/angles_protractor/lesson.js":()=>Z(()=>import(`./lesson-DVz1Y62s.js`),__vite__mapDeps([2,1]),import.meta.url),"./lessons/cube/lesson.js":()=>Z(()=>import(`./lesson-DiAG6l89.js`),__vite__mapDeps([3,1]),import.meta.url),"./lessons/fraction_kits/lesson.js":()=>Z(()=>import(`./lesson-6Ka3Z0MC.js`),__vite__mapDeps([4,1]),import.meta.url),"./lessons/net_folding/lesson.js":()=>Z(()=>import(`./lesson-CtFqqGo1.js`),[],import.meta.url),"./lessons/symmetry_reflection/lesson.js":()=>Z(()=>import(`./lesson-D_Y3EQVn.js`),__vite__mapDeps([5,1]),import.meta.url),"./lessons/tetrahedron/lesson.js":()=>Z(()=>import(`./lesson-Uf6yGy5W.js`),__vite__mapDeps([6,1]),import.meta.url)}),`./lessons/${e}/lesson.js`,4)}catch{t=await Y(Object.assign({"./lessons/ILesson.js":()=>Z(()=>import(`./ILesson-DyFGJGyV.js`),[],import.meta.url)}),`./lessons/${e}.js`,3)}}catch(t){let n=Error(`LessonManager: Failed to import script for lesson "${e}": ${t?.message||t}`);throw this._emit(`LESSON_ERROR`,{id:e,error:n}),n}try{let t=await Y(Object.assign({"./lessons/cube/lesson.json":()=>Z(()=>import(`./lesson-BCWNcVAi.js`),[],import.meta.url),"./lessons/tetrahedron/lesson.json":()=>Z(()=>import(`./lesson-DhjmxLsU.js`),[],import.meta.url)}),`./lessons/${e}/lesson.json`,4);n=t.default||t}catch{}let r=null;r=typeof t.Lesson==`function`?new t.Lesson:typeof t.default==`function`?new t.default:t.default&&typeof t.default==`object`?t.default:typeof t.createLesson==`function`?t.createLesson():t;let i=this._normalizeLessonInstance(r,e,n);try{await i.initialize(this._context)}catch(t){let n=Error(`LessonManager: Error during initialize() of lesson "${e}": ${t?.message||t}`);throw this._emit(`LESSON_ERROR`,{id:e,error:n}),n}let a=i.getMetadata(),o={id:e,instance:i,rawModule:t,metadata:a,active:!1};return this._loadedLessons.set(e,o),this._availableLessons.set(e,a),this._emit(`LESSON_LOADED`,{id:e,metadata:a,lesson:o}),console.log(`LessonManager: Successfully loaded lesson plugin "${e}".`),o}async activateLesson(e){if(!e)throw Error(`LessonManager.activateLesson: id is required.`);if(this._currentLesson&&this._currentLesson.id===e&&this._currentLesson.active)return this._currentLesson;await this.deactivateCurrentLesson();let t=this._loadedLessons.get(e);t||=await this.loadLesson(e);try{return console.log(`LessonManager: Activating lesson "${e}"...`),await t.instance.activate(),t.active=!0,this._currentLesson=t,this._emit(`LESSON_ACTIVATED`,{id:e,metadata:t.metadata}),console.log(`LessonManager: Lesson "${e}" activated.`),t}catch(n){t.active=!1;let r=Error(`LessonManager: Failed to activate lesson "${e}": ${n?.message||n}`);throw this._emit(`LESSON_ERROR`,{id:e,error:r}),r}}async deactivateCurrentLesson(){if(!this._currentLesson)return null;let e=this._currentLesson;if(e.active)try{console.log(`LessonManager: Deactivating lesson "${e.id}"...`),await e.instance.deactivate()}catch(t){console.error(`LessonManager: Error during deactivate() for lesson "${e.id}":`,t)}finally{e.active=!1,this._emit(`LESSON_DEACTIVATED`,{id:e.id}),console.log(`LessonManager: Lesson "${e.id}" deactivated.`)}return this._currentLesson=null,e}async unloadLesson(e){let t=this._loadedLessons.get(e);if(!t)return!1;this._currentLesson&&this._currentLesson.id===e&&await this.deactivateCurrentLesson();try{await t.instance.dispose()}catch(t){console.error(`LessonManager: Error during dispose() of lesson "${e}":`,t)}return this._loadedLessons.delete(e),this._emit(`LESSON_DISPOSED`,{id:e}),console.log(`LessonManager: Unloaded and disposed lesson "${e}".`),!0}async dispose(){await this.deactivateCurrentLesson();let e=Array.from(this._loadedLessons.keys());for(let t of e)await this.unloadLesson(t);this._currentLesson=null,this._loadedLessons.clear(),this._availableLessons.clear(),this._context=null,this._eventBus=null,this._initialized=!1,console.log(`LessonManager: Disposed.`)}_registerDefaultLessons(){for(let e of[{id:`cube`,title:`Cube Geometry & Volume`,category:`3D Geometry`,description:`Explore 3D cube properties and volume formulas.`},{id:`tetrahedron`,title:`Tetrahedron Geometry & Net Folding`,category:`3D Geometry`,description:`Explore regular 4-sided tetrahedron, 2D triangular net folding, volume (V = a³/(6√2)), and surface area (SA = √3 a²).`},{id:`net_folding`,title:`3D Net Folding & Unfolding`,category:`3D Geometry`,description:`NCERT Activity: Interactive 3D folding nets for Cubes, Pyramids & Cylinders with Euler's Formula.`},{id:`algebraic_identities`,title:`Algebraic Identities (a+b)² & (a+b)³`,category:`Algebra & Geometry`,description:`NCERT Activity: 3D AR block decomposition for algebraic expansions.`},{id:`fraction_kits`,title:`Fraction Kits & Circle Cutouts`,category:`Fractions & Decimals`,description:`NCERT Activity: Visualizing physical fraction discs, sector angles & equivalent fractions.`},{id:`angles_protractor`,title:`Angles & Protractor Tool`,category:`Geometry & Measurement`,description:`NCERT Activity: Interactive AR protractor, angle classification & complementary/supplementary pairs.`},{id:`symmetry_reflection`,title:`Symmetry & Reflection`,category:`Geometry & Patterns`,description:`NCERT Activity: 2D Line symmetry, 3D reflection planes & rotational symmetry order.`}])this._availableLessons.set(e.id,e)}_emit(e,t){this._eventBus&&typeof this._eventBus.emit==`function`&&this._eventBus.emit(e,t)}_normalizeLessonInstance(e,t,n){let r=typeof e.getMetadata==`function`?()=>e.getMetadata():()=>n||this._availableLessons.get(t)||{id:t,title:`Lesson ${t}`};return{id:t,rawInstance:e,getMetadata:r,isSupportedTag:typeof e.isSupportedTag==`function`?t=>e.isSupportedTag(t):typeof e._isSupportedTag==`function`?t=>e._isSupportedTag(t):e=>(r()?.supportedMarkerIds||[1,-1]).includes(Number(e)),initialize:typeof e.initialize==`function`?t=>e.initialize(t):typeof e.init==`function`?t=>e.init(t):async()=>{},activate:typeof e.activate==`function`?()=>e.activate():()=>{},deactivate:typeof e.deactivate==`function`?()=>e.deactivate():typeof e.cleanup==`function`?()=>e.cleanup():()=>{},dispose:typeof e.dispose==`function`?()=>e.dispose():typeof e.cleanup==`function`?()=>e.cleanup():()=>{},_updateHingeRotations:typeof e._updateHingeRotations==`function`?t=>e._updateHingeRotations(t):void 0}}},De=class{constructor(e,t={}){this._onFilterChange=e,this._options=t,this._query=``,this._category=`all`,this._difficulty=`all`,this._container=null,this._searchInput=null,this._categorySelect=null,this._difficultySelect=null,this._onInputBound=this._onInput.bind(this),this._onCategoryChangeBound=this._onCategoryChange.bind(this),this._onDifficultyChangeBound=this._onDifficultyChange.bind(this)}render(e=[],t=[]){if(this._container)return this._container;this._container=document.createElement(`div`),this._container.className=`lb-search-bar`;let n=[`all`,...e].map(e=>`<option value="${e}">${e===`all`?`All Categories`:e}</option>`).join(``),r=[`all`,...t].map(e=>`<option value="${e}">${e===`all`?`All Difficulties`:e}</option>`).join(``);return this._container.innerHTML=`
            <div class="lb-search-input-wrapper">
                <span class="lb-search-icon">🔍</span>
                <input type="text" class="lb-search-input" placeholder="Search lessons by title, topic, or tags..." value="${this._query}" />
            </div>
            <div class="lb-filter-group">
                <select class="lb-filter-select lb-category-select">
                    ${n}
                </select>
                <select class="lb-filter-select lb-difficulty-select">
                    ${r}
                </select>
            </div>
        `,this._searchInput=this._container.querySelector(`.lb-search-input`),this._categorySelect=this._container.querySelector(`.lb-category-select`),this._difficultySelect=this._container.querySelector(`.lb-difficulty-select`),this._searchInput.addEventListener(`input`,this._onInputBound),this._categorySelect.addEventListener(`change`,this._onCategoryChangeBound),this._difficultySelect.addEventListener(`change`,this._onDifficultyChangeBound),this._container}getFilters(){return{query:this._query,category:this._category,difficulty:this._difficulty}}reset(){this._query=``,this._category=`all`,this._difficulty=`all`,this._searchInput&&(this._searchInput.value=``),this._categorySelect&&(this._categorySelect.value=`all`),this._difficultySelect&&(this._difficultySelect.value=`all`),this._notifyChange()}dispose(){this._searchInput&&this._searchInput.removeEventListener(`input`,this._onInputBound),this._categorySelect&&this._categorySelect.removeEventListener(`change`,this._onCategoryChangeBound),this._difficultySelect&&this._difficultySelect.removeEventListener(`change`,this._onDifficultyChangeBound),this._container&&this._container.parentNode&&this._container.parentNode.removeChild(this._container),this._container=null,this._searchInput=null,this._categorySelect=null,this._difficultySelect=null,this._onFilterChange=null}_onInput(e){this._query=e.target.value.trim().toLowerCase(),this._notifyChange()}_onCategoryChange(e){this._category=e.target.value,this._notifyChange()}_onDifficultyChange(e){this._difficulty=e.target.value,this._notifyChange()}_notifyChange(){typeof this._onFilterChange==`function`&&this._onFilterChange(this.getFilters())}},Oe=class{constructor(e,t,n=!1){this._metadata=e||{},this._onSelect=t,this._isActive=n,this._container=null,this._btn=null,this._onBtnClickBound=this._onBtnClick.bind(this)}render(){if(this._container)return this._container;let e=this._metadata,t=e.id||`unknown`,n=e.title||`Lesson ${t}`,r=e.description||`Interactive AR educational module.`,i=e.category||`General`,a=e.difficulty||`Beginner`,o=e.supportedMarkerIds||[1,2,3,4,5,42,-1],s=e.thumbnail||e.previewImage||null,c=o.map(e=>`<span class="lc-tag-badge">Tag #${e}</span>`).join(` `);this._container=document.createElement(`div`),this._container.className=`lb-lesson-card ${this._isActive?`active`:``}`,this._container.dataset.lessonId=t;let l=s?`<img src="${s}" alt="${n}" class="lc-preview-img" />`:`<div class="lc-preview-placeholder"><span>📐 3D AR</span></div>`;return this._container.innerHTML=`
            <div class="lc-header">
                ${l}
                <span class="lc-category-badge">${i}</span>
                <span class="lc-difficulty-badge diff-${a.toLowerCase()}">${a}</span>
            </div>
            <div class="lc-body">
                <h3 class="lc-title">${n}</h3>
                <p class="lc-desc">${r}</p>
                <div class="lc-tags">
                    <span class="lc-tags-label">Marker Tags:</span> ${c}
                </div>
            </div>
            <div class="lc-footer">
                <button class="lc-action-btn ${this._isActive?`btn-active`:`btn-primary`}">
                    ${this._isActive?`Active (Deactivate)`:`Start Lesson`}
                </button>
            </div>
        `,this._btn=this._container.querySelector(`.lc-action-btn`),this._btn.addEventListener(`click`,this._onBtnClickBound),this._container}updateState(e){this._isActive=e,this._container&&(e?this._container.classList.add(`active`):this._container.classList.remove(`active`)),this._btn&&(this._btn.className=`lc-action-btn ${e?`btn-active`:`btn-primary`}`,this._btn.textContent=e?`Active (Deactivate)`:`Start Lesson`)}dispose(){this._btn&&this._btn.removeEventListener(`click`,this._onBtnClickBound),this._container&&this._container.parentNode&&this._container.parentNode.removeChild(this._container),this._container=null,this._btn=null,this._onSelect=null,this._metadata=null}_onBtnClick(e){if(e.stopPropagation(),typeof this._onSelect==`function`){let e=this._isActive?`deactivate`:`activate`;this._onSelect(this._metadata.id,e)}}},ke=class{constructor(e,t,n={}){this._eventBus=e,this._lessonMgr=t,this._options=n,this._container=null,this._overlayEl=null,this._toggleBtnEl=null,this._cardGridEl=null,this._searchComp=null,this._visible=!1,this._activeLessonId=null,this._cards=new Map,this._listeners=[],n.autoInitialize!==!1&&this.initialize(n.container)}initialize(e=null){return this._overlayEl?this:(this._injectStyles(),this._createDOM(e||(typeof document<`u`?document.body:null)),this._subscribeEvents(),console.log(`LessonBrowser: Initialized.`),this)}open(){this._visible||(this._visible=!0,this._overlayEl&&this._overlayEl.classList.remove(`hidden`),this._toggleBtnEl&&this._toggleBtnEl.classList.add(`active`),this.refresh(),this._emit(`LESSON_BROWSER_OPENED`,{timestamp:performance.now()}))}close(){this._visible&&(this._visible=!1,this._overlayEl&&this._overlayEl.classList.add(`hidden`),this._toggleBtnEl&&this._toggleBtnEl.classList.remove(`active`),this._emit(`LESSON_BROWSER_CLOSED`,{timestamp:performance.now()}))}toggle(){this._visible?this.close():this.open()}refresh(){if(!this._lessonMgr)return;let e=this._lessonMgr.getAvailableLessons()||[],t=this._lessonMgr.getCurrentLesson();this._activeLessonId=t?t.id:null,this._renderLessonList(e)}async activateLesson(e){if(this._lessonMgr)try{console.log(`LessonBrowser: Activating lesson "${e}"...`);let t=this._lessonMgr._availableLessons?.get(e)||{id:e};this._emit(`LESSON_SELECTED`,{id:e,metadata:t}),await this._lessonMgr.activateLesson(e),this._activeLessonId=e,this._updateCardStates(),this.close()}catch(t){console.error(`LessonBrowser: Failed to activate lesson "${e}":`,t)}}async deactivateCurrentLesson(){if(this._lessonMgr)try{await this._lessonMgr.deactivateCurrentLesson(),this._activeLessonId=null,this._updateCardStates()}catch(e){console.error(`LessonBrowser: Failed to deactivate current lesson:`,e)}}dispose(){this.close(),this._unsubscribeEvents();for(let e of this._cards.values())e.dispose();this._cards.clear(),this._searchComp&&=(this._searchComp.dispose(),null),this._overlayEl&&this._overlayEl.parentNode&&this._overlayEl.parentNode.removeChild(this._overlayEl),this._toggleBtnEl&&this._toggleBtnEl.parentNode&&this._toggleBtnEl.parentNode.removeChild(this._toggleBtnEl),this._overlayEl=null,this._toggleBtnEl=null,this._cardGridEl=null,this._container=null,this._lessonMgr=null,this._eventBus=null,console.log(`LessonBrowser: Disposed.`)}_injectStyles(){if(typeof document>`u`||document.getElementById(`ar-lesson-browser-styles`))return;let e=document.createElement(`style`);e.id=`ar-lesson-browser-styles`,e.textContent=`
            /* Floating Toggle Button */
            #lb-toggle-btn {
                display: none !important;
                position: fixed;
                top: 16px;
                left: 16px;
                background: rgba(15, 23, 42, 0.92);
                border: 1px solid rgba(59, 130, 246, 0.6);
                border-radius: 8px;
                color: #38bdf8;
                font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                font-size: 14px;
                font-weight: 700;
                padding: 10px 16px;
                cursor: pointer;
                z-index: 9998;
                box-shadow: 0 4px 14px rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(8px);
                transition: background 0.2s, transform 0.2s;
            }
            #lb-toggle-btn:hover {
                background: rgba(30, 41, 59, 0.95);
                transform: translateY(-1px);
            }
            #lb-toggle-btn.active {
                border-color: #10b981;
                color: #10b981;
            }

            /* Fullscreen Dark Browser Overlay */
            #lb-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100vw;
                height: 100vh;
                background: rgba(15, 23, 42, 0.94);
                backdrop-filter: blur(12px);
                z-index: 9999;
                display: flex;
                flex-direction: column;
                color: #f8fafc;
                font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                box-sizing: border-box;
                transition: opacity 0.3s ease, visibility 0.3s ease;
                opacity: 1;
                visibility: visible;
            }
            #lb-overlay.hidden {
                opacity: 0;
                visibility: hidden;
                pointer-events: none;
            }

            /* Header Section */
            .lb-header {
                padding: 20px 24px 14px 24px;
                border-bottom: 1px solid rgba(59, 130, 246, 0.2);
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .lb-title-group h2 {
                margin: 0 0 4px 0;
                font-size: 22px;
                font-weight: 800;
                color: #60a5fa;
            }
            .lb-title-group p {
                margin: 0;
                font-size: 13px;
                color: #94a3b8;
            }
            .lb-close-btn {
                background: rgba(30, 41, 59, 0.8);
                border: 1px solid rgba(148, 163, 184, 0.3);
                border-radius: 50%;
                width: 36px;
                height: 36px;
                color: #f1f5f9;
                font-size: 18px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: background 0.2s;
            }
            .lb-close-btn:hover {
                background: rgba(239, 68, 68, 0.8);
            }

            /* Search Bar */
            .lb-search-bar {
                padding: 14px 24px;
                display: flex;
                gap: 12px;
                flex-wrap: wrap;
                background: rgba(30, 41, 59, 0.4);
                border-bottom: 1px solid rgba(59, 130, 246, 0.15);
            }
            .lb-search-input-wrapper {
                flex: 1;
                min-width: 240px;
                position: relative;
                display: flex;
                align-items: center;
            }
            .lb-search-icon {
                position: absolute;
                left: 12px;
                font-size: 14px;
                color: #94a3b8;
            }
            .lb-search-input {
                width: 100%;
                background: rgba(15, 23, 42, 0.8);
                border: 1px solid rgba(59, 130, 246, 0.4);
                border-radius: 8px;
                padding: 10px 12px 10px 36px;
                color: #f8fafc;
                font-size: 13px;
                outline: none;
                transition: border-color 0.2s;
            }
            .lb-search-input:focus {
                border-color: #38bdf8;
            }
            .lb-filter-group {
                display: flex;
                gap: 8px;
            }
            .lb-filter-select {
                background: rgba(15, 23, 42, 0.8);
                border: 1px solid rgba(59, 130, 246, 0.4);
                border-radius: 8px;
                padding: 10px 12px;
                color: #f8fafc;
                font-size: 13px;
                outline: none;
                cursor: pointer;
            }

            /* Scrollable Cards Grid */
            .lb-content-body {
                flex: 1;
                overflow-y: auto;
                padding: 20px 24px;
            }
            .lb-cards-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                gap: 20px;
            }

            /* Lesson Card Styling */
            .lb-lesson-card {
                background: rgba(30, 41, 59, 0.7);
                border: 1px solid rgba(59, 130, 246, 0.3);
                border-radius: 12px;
                overflow: hidden;
                display: flex;
                flex-direction: column;
                transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
            }
            .lb-lesson-card:hover {
                transform: translateY(-3px);
                border-color: #38bdf8;
                box-shadow: 0 10px 25px -5px rgba(56, 189, 248, 0.2);
            }
            .lb-lesson-card.active {
                border-color: #10b981;
                box-shadow: 0 0 16px rgba(16, 185, 129, 0.3);
            }
            .lc-header {
                height: 120px;
                background: rgba(15, 23, 42, 0.9);
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .lc-preview-placeholder {
                color: #60a5fa;
                font-size: 18px;
                font-weight: 700;
            }
            .lc-preview-img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }
            .lc-category-badge {
                position: absolute;
                top: 10px;
                left: 10px;
                background: rgba(37, 99, 235, 0.85);
                color: #fff;
                font-size: 10px;
                font-weight: 700;
                padding: 4px 8px;
                border-radius: 4px;
                text-transform: uppercase;
            }
            .lc-difficulty-badge {
                position: absolute;
                top: 10px;
                right: 10px;
                background: rgba(16, 185, 129, 0.85);
                color: #fff;
                font-size: 10px;
                font-weight: 700;
                padding: 4px 8px;
                border-radius: 4px;
                text-transform: uppercase;
            }
            .lc-body {
                padding: 16px;
                flex: 1;
                display: flex;
                flex-direction: column;
            }
            .lc-title {
                margin: 0 0 6px 0;
                font-size: 16px;
                font-weight: 700;
                color: #f1f5f9;
            }
            .lc-desc {
                margin: 0 0 12px 0;
                font-size: 12px;
                color: #94a3b8;
                line-height: 1.4;
                flex: 1;
            }
            .lc-tags {
                font-size: 11px;
                color: #cbd5e1;
            }
            .lc-tag-badge {
                display: inline-block;
                background: rgba(51, 65, 85, 0.8);
                border: 1px solid rgba(148, 163, 184, 0.2);
                border-radius: 4px;
                padding: 2px 6px;
                margin-right: 4px;
                font-size: 10px;
                color: #38bdf8;
            }
            .lc-footer {
                padding: 12px 16px;
                background: rgba(15, 23, 42, 0.6);
                border-top: 1px solid rgba(59, 130, 246, 0.15);
            }
            .lc-action-btn {
                width: 100%;
                padding: 10px;
                border: none;
                border-radius: 8px;
                font-size: 13px;
                font-weight: 700;
                cursor: pointer;
                transition: background 0.2s;
            }
            .lc-action-btn.btn-primary {
                background: #2563eb;
                color: #fff;
            }
            .lc-action-btn.btn-primary:hover {
                background: #1d4ed8;
            }
            .lc-action-btn.btn-active {
                background: #059669;
                color: #fff;
            }
            .lc-action-btn.btn-active:hover {
                background: #dc2626;
            }
            .lb-empty-state {
                grid-column: 1 / -1;
                text-align: center;
                padding: 40px;
                color: #94a3b8;
            }
        `,document.head.appendChild(e)}_createDOM(e){this._toggleBtnEl=document.createElement(`button`),this._toggleBtnEl.id=`lb-toggle-btn`,this._toggleBtnEl.innerHTML=`📚 Browse Lessons`,this._toggleBtnEl.addEventListener(`click`,()=>this.toggle()),e.appendChild(this._toggleBtnEl),this._overlayEl=document.createElement(`div`),this._overlayEl.id=`lb-overlay`,this._overlayEl.className=`hidden`,this._overlayEl.innerHTML=`
            <div class="lb-header">
                <div class="lb-title-group">
                    <h2>AR Educational Lessons</h2>
                    <p>Select an interactive 3D lesson to launch with physical AprilTag markers.</p>
                </div>
                <button class="lb-close-btn" title="Close Browser">✕</button>
            </div>
            <div class="lb-search-container"></div>
            <div class="lb-content-body">
                <div class="lb-cards-grid"></div>
            </div>
        `,e.appendChild(this._overlayEl),this._overlayEl.querySelector(`.lb-close-btn`).addEventListener(`click`,()=>this.close());let t=this._overlayEl.querySelector(`.lb-search-container`);this._cardGridEl=this._overlayEl.querySelector(`.lb-cards-grid`),this._searchComp=new De(e=>{this._onFilterChange(e)}),t.appendChild(this._searchComp.render([`3D Geometry`,`Fractions`],[`Beginner`,`Intermediate`]))}_subscribeEvents(){if(!this._eventBus)return;let e=(e,t)=>{this._eventBus.on(e,t),this._listeners.push({evt:e,fn:t})};e(`LESSON_LOADED`,()=>this.refresh()),e(`LESSON_ACTIVATED`,e=>{this._activeLessonId=e?.id||null,this._updateCardStates()}),e(`LESSON_DEACTIVATED`,()=>{this._activeLessonId=null,this._updateCardStates()}),e(`LESSON_ERROR`,e=>{console.error(`LessonBrowser: Received LESSON_ERROR:`,e)})}_unsubscribeEvents(){if(this._eventBus){for(let{evt:e,fn:t}of this._listeners)this._eventBus.off(e,t);this._listeners=[]}}_renderLessonList(e){if(!this._cardGridEl)return;for(let e of this._cards.values())e.dispose();this._cards.clear();let t=this._searchComp?this._searchComp.getFilters():{query:``,category:`all`,difficulty:`all`},n=e.filter(e=>this._matchesFilters(e,t));if(n.length===0){this._cardGridEl.innerHTML=`
                <div class="lb-empty-state">
                    <h3>No lessons match your filter criteria.</h3>
                    <p>Try adjusting your search query or reset filters.</p>
                </div>
            `;return}this._cardGridEl.innerHTML=``,n.forEach(e=>{let t=new Oe(e,(e,t)=>{t===`activate`?this.activateLesson(e):this.deactivateCurrentLesson()},e.id===this._activeLessonId);this._cards.set(e.id,t),this._cardGridEl.appendChild(t.render())})}_updateCardStates(){for(let[e,t]of this._cards)t.updateState(e===this._activeLessonId)}_matchesFilters(e,t){let n=t.query;if(n){let t=(e.title||``).toLowerCase().includes(n),r=(e.description||``).toLowerCase().includes(n),i=(e.id||``).toLowerCase().includes(n);if(!t&&!r&&!i)return!1}return!(t.category!==`all`&&(e.category||`General`)!==t.category||t.difficulty!==`all`&&(e.difficulty||`Beginner`)!==t.difficulty)}_onFilterChange(){this.refresh()}_emit(e,t){this._eventBus&&typeof this._eventBus.emit==`function`&&this._eventBus.emit(e,t)}},Ae=class{constructor(e){this.eventBus=e,this.container=document.getElementById(`start-screen`),this.container.style.display=`flex`,this.render(),this.listenForEvents()}render(){this.container.innerHTML=`
            <div class="start-content">
                <h1>AR Educational Platform</h1>
                <p>Place your educational kit in front of the camera.</p>
                <button id="start-ar-btn">Start AR Experience</button>
            </div>
        `,document.getElementById(`start-ar-btn`).addEventListener(`click`,()=>{this.startAR()})}startAR(){this.container.style.display=`none`,this.eventBus.emit(`START_CAMERA`)}showError(e,t,n=`Retry`){this.container.innerHTML=`
            <div class="start-content">
                <div class="camera-error">
                    <h2>${e}</h2>
                    <p>${t}</p>
                    <button id="retry-ar-btn">${n}</button>
                </div>
            </div>
        `,this.container.style.display=`flex`,document.getElementById(`retry-ar-btn`).addEventListener(`click`,()=>{this.startAR()})}listenForEvents(){this.eventBus.on(`CAMERA_ERROR`,e=>{this.container.style.display=`flex`;let t={permission:{title:`Camera Access Denied`,message:`The browser blocked camera access. Please enable camera permissions in your browser settings and try again.`},notfound:{title:`No Camera Found`,message:`No camera was detected on this device. Please connect a webcam and reload the page.`},hardware:{title:`Camera Unavailable`,message:`The camera is currently in use by another application or is experiencing a hardware issue.`},unsupported:{title:`Camera Not Supported`,message:`Your browser does not support the requested camera resolution. Please try a different browser.`}},n=t[e.type]??t.hardware;this.showError(n.title,n.message)})}},je=[3580985840n,3581007984n,3581030208n,3581081248n,3581098256n,3581108384n,3581130512n,3581166784n,3581186928n,3581200928n,3581220240n,3581231648n,3581254576n,3581281008n,3581302080n,3581313776n,3581335920n,3581355584n,3581374944n,3581405088n,3581424400n],Q=class{static generateSvg(e){let t=je[e];if(t===void 0)return console.warn(`AprilTag36h11Generator: Tag ID ${e} not found in dictionary.`),``;let n=[];n.push(`<rect x="9" y="9" width="72" height="72" fill="black"/>`);for(let e=0;e<6;e++)for(let r=0;r<6;r++){let i=35-(e*6+r);if((t>>BigInt(i)&1n)==1n){let t=18+r*9,i=18+e*9;n.push(`<rect x="${t}" y="${i}" width="9" height="9" fill="white"/>`)}}return`<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 90 90"><rect width="90" height="90" fill="white"/>${n.join(``)}</svg>`}},Me=class e{static getMarkerData(){return[{id:0,name:`Tetrahedron`,ncertFig:`Fig. 12.6`,icon:`🔺`,faces:4,edges:6,vertices:4,type:`Polyhedron`,file:`/tags/tag-6.svg`},{id:1,name:`Cube`,ncertFig:`Fig. 12.1`,icon:`🧊`,faces:6,edges:12,vertices:8,type:`Polyhedron`,file:`/tags/tag-7.svg`},{id:2,name:`Sphere`,ncertFig:`Solid Shape`,icon:`🔮`,faces:1,edges:0,vertices:0,type:`Curved Solid`,file:`/tags/tag-8.svg`},{id:3,name:`Cylinder`,ncertFig:`Fig. 12.2`,icon:`🛢️`,faces:3,edges:2,vertices:0,type:`Curved Solid`,file:`/tags/tag-9.svg`},{id:4,name:`Cone`,ncertFig:`Fig. 12.4`,icon:`📐`,faces:2,edges:1,vertices:1,type:`Curved Solid`,file:`/triangle-marker.svg`},{id:5,name:`Square Pyramid`,ncertFig:`Fig. 12.7`,icon:`⛺`,faces:5,edges:8,vertices:5,type:`Polyhedron`,file:`/tags/tag-6.svg`},{id:6,name:`Octahedron`,ncertFig:`Platonic Solid`,icon:`💎`,faces:8,edges:12,vertices:6,type:`Polyhedron`,file:`/tags/tag-6.svg`},{id:7,name:`Dodecahedron`,ncertFig:`Platonic Solid`,icon:`⚽`,faces:12,edges:30,vertices:20,type:`Polyhedron`,file:`/tags/tag-7.svg`},{id:8,name:`Icosahedron`,ncertFig:`Platonic Solid`,icon:`⭐️`,faces:20,edges:30,vertices:12,type:`Polyhedron`,file:`/tags/tag-8.svg`},{id:9,name:`Torus`,ncertFig:`Surface Solid`,icon:`🍩`,faces:1,edges:0,vertices:0,type:`Curved Surface`,file:`/tags/tag-9.svg`},{id:10,name:`Cuboid`,ncertFig:`Fig. 12.3`,icon:`📦`,faces:6,edges:12,vertices:8,type:`Polyhedron`,file:`/tags/tag-7.svg`},{id:11,name:`Triangular Prism`,ncertFig:`Fig. 12.5`,icon:`🔺`,faces:5,edges:9,vertices:6,type:`Polyhedron`,file:`/tags/tag-6.svg`}].map(e=>({...e,svg:Q.generateSvg(e.id)}))}static mountTopRightButton(){if(document.getElementById(`btn-topright-view-markers`))return;let t=document.createElement(`button`);t.id=`btn-topright-view-markers`,t.innerHTML=`🖨️ View & Print Markers`,t.style.cssText=`
            position: fixed;
            top: 16px;
            right: 16px;
            z-index: 9999;
            background: rgba(15, 23, 42, 0.85);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(56, 189, 248, 0.5);
            border-radius: 12px;
            color: #f8fafc;
            font-family: system-ui, -apple-system, sans-serif;
            font-size: 13px;
            font-weight: 700;
            padding: 8px 16px;
            cursor: pointer;
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.2s ease-in-out;
        `,t.onmouseover=()=>{t.style.background=`rgba(30, 41, 59, 0.95)`,t.style.borderColor=`#00f3ff`,t.style.transform=`translateY(-2px)`},t.onmouseout=()=>{t.style.background=`rgba(15, 23, 42, 0.85)`,t.style.borderColor=`rgba(56, 189, 248, 0.5)`,t.style.transform=`translateY(0)`},t.addEventListener(`click`,()=>{e.showModal()}),document.body.appendChild(t)}static showModal(){let t=document.getElementById(`modal-apriltag-viewer`);if(t)t.style.display=`flex`;else{t=document.createElement(`div`),t.id=`modal-apriltag-viewer`,t.style.cssText=`
                position: fixed;
                top: 0; left: 0; width: 100vw; height: 100vh;
                z-index: 10000;
                background: rgba(2, 6, 23, 0.85);
                backdrop-filter: blur(16px);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: flex-start;
                padding: 24px;
                box-sizing: border-box;
                overflow-y: auto;
                font-family: system-ui, -apple-system, sans-serif;
                color: #f8fafc;
            `;let n=e.getMarkerData(),r=``;for(let e of n)r+=`
                    <div style="
                        background: rgba(15, 23, 42, 0.75);
                        border: 1px solid rgba(56, 189, 248, 0.3);
                        border-radius: 16px;
                        padding: 16px;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        gap: 12px;
                        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
                    ">
                        <div style="display: flex; align-items: center; justify-content: space-between; width: 100%;">
                            <span style="font-size: 13px; font-weight: 700; color: #38bdf8;">Tag #${e.id} (${e.ncertFig})</span>
                            <span style="font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 12px; background: rgba(16, 185, 129, 0.2); color: #34d399;">${e.type}</span>
                        </div>
                        <div style="width: 140px; height: 140px; background: #fff; padding: 8px; border-radius: 8px; display: flex; align-items: center; justify-content: center;">
                            ${e.svg}
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 15px; font-weight: 700; color: #f8fafc;">${e.icon} ${e.name}</div>
                            <div style="font-size: 11px; color: #94a3b8; margin-top: 2px;">F: ${e.faces} | E: ${e.edges} | V: ${e.vertices}</div>
                        </div>
                        <button class="download-svg-btn" data-tagid="${e.id}" style="
                            width: 100%;
                            background: rgba(56, 189, 248, 0.15);
                            border: 1px solid rgba(56, 189, 248, 0.4);
                            color: #38bdf8;
                            border-radius: 8px;
                            padding: 6px 12px;
                            font-size: 12px;
                            font-weight: 700;
                            cursor: pointer;
                            transition: all 0.2s;
                        ">📥 Download SVG</button>
                    </div>
                `;t.innerHTML=`
                <div style="width: 100%; max-width: 1100px; display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
                    <div>
                        <h2 style="margin: 0; font-size: 22px; font-weight: 800; color: #f8fafc; display: flex; align-items: center; gap: 10px;">
                            🖨️ NCERT Activity 12 - 3D Model AprilTag Markers
                        </h2>
                        <p style="margin: 4px 0 0 0; font-size: 13px; color: #94a3b8;">
                            NCERT Upper Primary Mathematics Kit Manual (Activity 12: Nets of Solid Shapes).
                        </p>
                    </div>
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <button id="btn-print-sheet-a4" style="
                            background: linear-gradient(135deg, #2563eb, #0284c7);
                            border: none;
                            color: #fff;
                            font-weight: 700;
                            font-size: 13px;
                            padding: 10px 18px;
                            border-radius: 10px;
                            cursor: pointer;
                            box-shadow: 0 4px 14px rgba(37, 99, 235, 0.4);
                        ">🖨️ Open Print Page (A4)</button>
                        <button id="btn-close-marker-modal" style="
                            background: rgba(239, 68, 68, 0.2);
                            border: 1px solid rgba(239, 68, 68, 0.5);
                            color: #f87171;
                            font-weight: 700;
                            font-size: 13px;
                            padding: 10px 16px;
                            border-radius: 10px;
                            cursor: pointer;
                        ">✖ Close</button>
                    </div>
                </div>

                <div style="
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
                    gap: 16px;
                    width: 100%;
                    max-width: 1100px;
                ">
                    ${r}
                </div>
            `,document.body.appendChild(t),t.querySelector(`#btn-close-marker-modal`).addEventListener(`click`,()=>{t.style.display=`none`}),t.querySelector(`#btn-print-sheet-a4`).addEventListener(`click`,()=>{window.open(`/ncert-activity-12-print.html`,`_blank`)}),t.querySelectorAll(`.download-svg-btn`).forEach(e=>{e.addEventListener(`click`,e=>{let t=parseInt(e.target.getAttribute(`data-tagid`),10),r=n.find(e=>e.id===t);if(r){let e=new Blob([r.svg],{type:`image/svg+xml`}),n=URL.createObjectURL(e),i=document.createElement(`a`);i.href=n,i.download=`AprilTag_${t}_${r.name}.svg`,document.body.appendChild(i),i.click(),document.body.removeChild(i),URL.revokeObjectURL(n)}})})}}},$=class{constructor(){this._el=null,this._currentShape=null,this._visible=!1,this._dimensions={a:10,h:12,r:5,L:12,W:6.4,H:4,R:6,F:6,E:12,V:8},this._selectedElement=null,this._onDimensionChange=null,this._activeAnchor=null,this.mount(),this.hide()}mount(e){if(e&&(this._onDimensionChange=e),!(typeof document>`u`)){if(!document.getElementById(`fixed-formula-hud-styles`)){let e=document.createElement(`style`);e.id=`fixed-formula-hud-styles`,e.textContent=`
                #fixed-formula-hud-card {
                    position: fixed;
                    top: 16px;
                    left: 50%;
                    transform: translateX(-50%);
                    z-index: 9999;
                    width: 420px;
                    max-width: calc(100vw - 32px);
                    background: rgba(15, 23, 42, 0.92);
                    backdrop-filter: blur(16px);
                    -webkit-backdrop-filter: blur(16px);
                    border: 1px solid rgba(56, 189, 248, 0.4);
                    border-radius: 14px;
                    padding: 12px 16px;
                    color: #f8fafc;
                    font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
                    pointer-events: auto;
                    transition: opacity 0.2s ease-in-out;
                }
                #fixed-formula-hud-card.hud-hidden {
                    display: none !important;
                }
                .hud-header {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 8px;
                    padding-bottom: 6px;
                    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
                }
                .hud-title-text {
                    font-size: 15px;
                    font-weight: 800;
                    color: #f8fafc;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                .hud-badge {
                    font-size: 11px;
                    font-weight: 700;
                    padding: 2px 8px;
                    border-radius: 10px;
                    background: rgba(56, 189, 248, 0.15);
                    color: #38bdf8;
                    border: 1px solid rgba(56, 189, 248, 0.3);
                }
                .hud-badge.curved {
                    background: rgba(251, 191, 36, 0.15);
                    color: #fbbf24;
                    border-color: rgba(251, 191, 36, 0.3);
                }
                .hud-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
                    gap: 6px 12px;
                    margin-bottom: 8px;
                }
                .hud-param-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    font-size: 12px;
                    background: rgba(30, 41, 59, 0.6);
                    border: 1px solid rgba(71, 85, 105, 0.5);
                    border-radius: 6px;
                    padding: 3px 8px;
                }
                .hud-param-label {
                    color: #94a3b8;
                    font-weight: 600;
                }
                .hud-param-input {
                    width: 48px;
                    background: transparent;
                    border: none;
                    color: #38bdf8;
                    font-weight: 700;
                    font-size: 12px;
                    text-align: right;
                    outline: none;
                }
                .hud-param-unit {
                    font-size: 10px;
                    color: #64748b;
                    font-weight: 600;
                    margin-left: 2px;
                }
                .hud-section {
                    margin-top: 6px;
                    font-size: 12px;
                    line-height: 1.4;
                }
                .hud-row {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    margin-bottom: 3px;
                }
                .hud-label { color: #94a3b8; font-weight: 600; }
                .hud-val-cyan { color: #38bdf8; font-weight: 700; }
                .hud-val-green { color: #34d399; font-weight: 700; }
                .hud-val-gold { color: #fbbf24; font-weight: 700; }
                .hud-val-pink { color: #f472b6; font-weight: 700; }
                .hud-val-white { color: #f8fafc; font-weight: 700; }
                .hud-selection-box {
                    background: rgba(245, 158, 11, 0.15);
                    border: 1px solid rgba(245, 158, 11, 0.5);
                    border-radius: 8px;
                    padding: 6px 10px;
                    margin-top: 6px;
                    font-size: 11px;
                }
                .hud-selection-title {
                    color: #fbbf24;
                    font-weight: 800;
                    margin-bottom: 2px;
                    text-transform: uppercase;
                }
                .hud-selection-desc {
                    color: #cbd5e1;
                }
            `,document.head.appendChild(e)}this._el||(this._el=document.createElement(`div`),this._el.id=`fixed-formula-hud-card`,document.body.appendChild(this._el)),this.render()}}unmount(){this._el&&this._el.parentNode&&(this._el.parentNode.removeChild(this._el),this._el=null),this._activeAnchor=null}attachToAnchor(e,t){this._activeAnchor=e,t?this.updateShape(t):this.hide()}detach(){this._activeAnchor=null,this._currentShape=null,this.hide()}show(){this._currentShape&&(this._visible=!0,this._el&&this._el.classList.remove(`hud-hidden`))}hide(){this._visible=!1,this._el&&this._el.classList.add(`hud-hidden`)}setVisible(e){e&&this._currentShape?this.show():this.hide()}setSelectedElement(e,t,n){this._selectedElement={type:e,index:t,total:n},this.render()}clearSelectedElement(){this._selectedElement=null,this.render()}updateShape(e){if(!e){this._currentShape=null,this.hide();return}this._currentShape=String(e).toLowerCase(),this._resetDefaultDimensionsForShape(this._currentShape),this.show(),this.render()}updateFrame(){}_resetDefaultDimensionsForShape(e){switch(e){case`pyramid`:case`square-pyramid`:case`5`:this._dimensions={a:10,h:12,F:5,E:8,V:5};break;case`cube`:case`1`:case`-1`:this._dimensions={a:10,F:6,E:12,V:8};break;case`cuboid`:case`10`:this._dimensions={L:12,W:6.4,H:4,F:6,E:12,V:8};break;case`prism`:case`triangular-prism`:case`11`:this._dimensions={a:10,L:12,F:5,E:9,V:6};break;case`tetrahedron`:case`0`:case`42`:case`99`:this._dimensions={a:10,F:4,E:6,V:4};break;case`cylinder`:case`3`:this._dimensions={r:5,h:12};break;case`cone`:case`4`:this._dimensions={r:5,h:12};break;case`sphere`:case`2`:this._dimensions={r:6};break;case`torus`:case`9`:this._dimensions={R:6,r:2.2};break;case`octahedron`:case`6`:this._dimensions={a:10,F:8,E:12,V:6};break;case`dodecahedron`:case`7`:this._dimensions={a:6,F:12,E:30,V:20};break;case`icosahedron`:case`8`:this._dimensions={a:8,F:20,E:30,V:12}}}render(){if(!this._el)return;if(!this._currentShape||!this._visible){this._el.classList.add(`hud-hidden`),this._el.innerHTML=`
                <div class="hud-header">
                    <div class="hud-title-text">🔍 No Shape Detected</div>
                    <div class="hud-badge">Scan AprilTag</div>
                </div>
                <div class="hud-section" style="color: #94a3b8; font-size: 12px; text-align: center; padding: 6px 0;">
                    Point camera at an AprilTag marker (Tags 0-11) to view 3D geometric net models, dimensions, and formulas.
                </div>
            `;return}let e=this._currentShape,t=this._dimensions,n=``,r=!0,i=``,a=``;if(e===`cuboid`||e===`10`){n=`📦 CUBOID`;let e=t.L||12,r=t.W||6.4,o=t.H||4,s=e*r*o,c=2*(e*r+r*o+o*e);i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Length (L):</span>
                    <div><input type="number" class="hud-param-input" data-param="L" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Width (W):</span>
                    <div><input type="number" class="hud-param-input" data-param="W" value="${r}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Height (H):</span>
                    <div><input type="number" class="hud-param-input" data-param="H" value="${o}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 6 + 8 - 12 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume (L × W × H):</span><span class="hud-val-gold">${s.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (2(LW+WH+HL)):</span><span class="hud-val-pink">${c.toFixed(1)} cm²</span></div>
            `}else if(e===`cube`||e===`1`||e===`-1`){n=`🧊 CUBE`;let e=t.a||10,r=e**3,o=6*e*e;i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Edge Length (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 6 + 8 - 12 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume (a³):</span><span class="hud-val-gold">${r.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (6a²):</span><span class="hud-val-pink">${o.toFixed(1)} cm²</span></div>
            `}else if(e===`tetrahedron`||e===`0`||e===`42`||e===`99`){n=`🔺 TETRAHEDRON`;let e=t.a||10,r=e**3/(6*Math.sqrt(2)),o=Math.sqrt(3)*e*e;i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Edge Length (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 4 + 4 - 6 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume (a³ / 6√2):</span><span class="hud-val-gold">${r.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (√3a²):</span><span class="hud-val-pink">${o.toFixed(1)} cm²</span></div>
            `}else if(e===`pyramid`||e===`square-pyramid`||e===`5`){n=`⛺ SQUARE PYRAMID`;let e=t.a||10,r=t.h||12,o=Math.sqrt(r*r+e/2*(e/2)),s=1/3*e*e*r,c=e*e+2*e*o;i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Base Edge (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Height (h):</span>
                    <div><input type="number" class="hud-param-input" data-param="h" value="${r}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 5 + 5 - 8 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume ((1/3)a²h):</span><span class="hud-val-gold">${s.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (a² + 2as):</span><span class="hud-val-pink">${c.toFixed(1)} cm²</span></div>
            `}else if(e===`prism`||e===`triangular-prism`||e===`11`){n=`🔺 TRIANGULAR PRISM`;let e=t.a||10,r=t.L||12,o=Math.sqrt(3)/2*e,s=.5*e*o*r,c=e*o+3*e*r;i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Base Edge (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Length (L):</span>
                    <div><input type="number" class="hud-param-input" data-param="L" value="${r}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 5 + 6 - 9 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume ((√3/4)a²L):</span><span class="hud-val-gold">${s.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area:</span><span class="hud-val-pink">${c.toFixed(1)} cm²</span></div>
            `}else if(e===`cylinder`||e===`3`){n=`🛢️ CYLINDER`,r=!1;let e=t.r||5,o=t.h||12,s=Math.PI*e*e*o,c=2*Math.PI*e*(e+o);i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Radius (r):</span>
                    <div><input type="number" class="hud-param-input" data-param="r" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Height (h):</span>
                    <div><input type="number" class="hud-param-input" data-param="h" value="${o}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Faces / Edges:</span><span class="hud-val-cyan">3 Faces (2 Caps + 1 Sheet) | 2 Edges</span></div>
                <div class="hud-row"><span class="hud-label">Volume (πr²h):</span><span class="hud-val-gold">${s.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (2πr(r+h)):</span><span class="hud-val-pink">${c.toFixed(1)} cm²</span></div>
            `}else if(e===`cone`||e===`4`){n=`📐 CONE`,r=!1;let e=t.r||5,o=t.h||12,s=Math.sqrt(e*e+o*o),c=1/3*Math.PI*e*e*o,l=Math.PI*e*(e+s);i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Radius (r):</span>
                    <div><input type="number" class="hud-param-input" data-param="r" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Height (h):</span>
                    <div><input type="number" class="hud-param-input" data-param="h" value="${o}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Faces / Vertices:</span><span class="hud-val-cyan">2 Faces (1 Cap + 1 Sector) | 1 Apex</span></div>
                <div class="hud-row"><span class="hud-label">Volume ((1/3)πr²h):</span><span class="hud-val-gold">${c.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (πr(r+s)):</span><span class="hud-val-pink">${l.toFixed(1)} cm²</span></div>
            `}else if(e===`octahedron`||e===`6`){n=`💎 OCTAHEDRON`;let e=t.a||10,r=Math.sqrt(2)/3*e**3,o=2*Math.sqrt(3)*e*e;i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Edge Length (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 8 + 6 - 12 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume ((√2/3)a³):</span><span class="hud-val-gold">${r.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (2√3a²):</span><span class="hud-val-pink">${o.toFixed(1)} cm²</span></div>
            `}else if(e===`dodecahedron`||e===`7`){n=`⚽ DODECAHEDRON`;let e=t.a||6,r=(15+7*Math.sqrt(5))/4*e**3,o=3*Math.sqrt(25+10*Math.sqrt(5))*e*e;i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Edge Length (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 12 + 20 - 30 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume:</span><span class="hud-val-gold">${r.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area:</span><span class="hud-val-pink">${o.toFixed(1)} cm²</span></div>
            `}else if(e===`icosahedron`||e===`8`){n=`⭐️ ICOSAHEDRON`;let e=t.a||8,r=5*(3+Math.sqrt(5))/12*e**3,o=5*Math.sqrt(3)*e*e;i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Edge Length (a):</span>
                    <div><input type="number" class="hud-param-input" data-param="a" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 20 + 12 - 30 = 2</span></div>
                <div class="hud-row"><span class="hud-label">Volume:</span><span class="hud-val-gold">${r.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (5√3a²):</span><span class="hud-val-pink">${o.toFixed(1)} cm²</span></div>
            `}else if(e===`sphere`||e===`2`){n=`🔮 SPHERE`,r=!1;let e=t.r||6,o=4/3*Math.PI*e**3,s=4*Math.PI*e*e;i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Radius (r):</span>
                    <div><input type="number" class="hud-param-input" data-param="r" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Surface:</span><span class="hud-val-cyan">Curved Smooth Solid</span></div>
                <div class="hud-row"><span class="hud-label">Volume ((4/3)πr³):</span><span class="hud-val-gold">${o.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (4πr²):</span><span class="hud-val-pink">${s.toFixed(1)} cm²</span></div>
            `}else if(e===`torus`||e===`9`){n=`🍩 TORUS`,r=!1;let e=t.R||6,o=t.r||2.2,s=2*Math.PI*Math.PI*e*o*o,c=4*Math.PI*Math.PI*e*o;i=`
                <div class="hud-param-row">
                    <span class="hud-param-label">Major R:</span>
                    <div><input type="number" class="hud-param-input" data-param="R" value="${e}" step="0.5" min="1"><span class="hud-param-unit">cm</span></div>
                </div>
                <div class="hud-param-row">
                    <span class="hud-param-label">Minor r:</span>
                    <div><input type="number" class="hud-param-input" data-param="r" value="${o}" step="0.2" min="0.5"><span class="hud-param-unit">cm</span></div>
                </div>
            `,a=`
                <div class="hud-row"><span class="hud-label">Surface:</span><span class="hud-val-cyan">Curved Ring Solid</span></div>
                <div class="hud-row"><span class="hud-label">Volume (2π²Rr²):</span><span class="hud-val-gold">${s.toFixed(1)} cm³</span></div>
                <div class="hud-row"><span class="hud-label">Surface Area (4π²Rr):</span><span class="hud-val-pink">${c.toFixed(1)} cm²</span></div>
            `}else n=`✨ ${e.toUpperCase()}`,a=`
                <div class="hud-row"><span class="hud-label">Faces / Edges / Vertices:</span><span class="hud-val-cyan">F: ${t.F||6} | E: ${t.E||12} | V: ${t.V||8}</span></div>
                <div class="hud-row"><span class="hud-label">Euler's Law:</span><span class="hud-val-green">F + V - E = 2</span></div>
            `;let o=``;if(this._selectedElement){let e=this._selectedElement.type,n=this._selectedElement.index,r=this._selectedElement.total||(e.toLowerCase()===`vertex`?t.V||8:e.toLowerCase()===`edge`?t.E||12:t.F||6),i=e.charAt(0).toUpperCase(),a=`A face is a flat surface of a polyhedron.`;e.toLowerCase()===`vertex`?a=`A vertex is a point where edges meet.`:e.toLowerCase()===`edge`&&(a=`An edge is a line segment connecting two vertices.`),o=`
                <div class="hud-selection-box">
                    <div class="hud-selection-title">📍 ${e} Selected (${i}${n})</div>
                    <div class="hud-selection-desc">Total ${e}s: <strong>${r}</strong> — ${a}</div>
                </div>
            `}this._el.innerHTML=`
            <div class="hud-header">
                <div class="hud-title-text">${n}</div>
                <div class="hud-badge ${r?``:`curved`}">${r?`Polyhedron`:`Curved Solid`}</div>
            </div>

            ${i?`<div class="hud-grid">${i}</div>`:``}

            <div class="hud-section">
                ${a}
            </div>

            ${o}
        `,this._el.querySelectorAll(`.hud-param-input`).forEach(e=>{e.addEventListener(`change`,e=>{let t=e.target.getAttribute(`data-param`),n=parseFloat(e.target.value);!isNaN(n)&&n>0&&(this._dimensions[t]=n,this.render(),typeof this._onDimensionChange==`function`&&this._onDimensionChange(this._currentShape,this._dimensions))})})}};function Ne(e){if(e==null||isNaN(Number(e)))return null;switch(Number(e)){case 0:case 42:case 99:return`tetrahedron`;case 1:case-1:return`cube`;case 2:return`sphere`;case 3:return`cylinder`;case 4:return`cone`;case 5:return`pyramid`;case 6:return`octahedron`;case 7:return`dodecahedron`;case 8:return`icosahedron`;case 9:return`torus`;case 10:return`cuboid`;case 11:return`prism`;default:return null}}var Pe=class{constructor(){this.eventBus=new ie,this.stateManager=new ae(this.eventBus),this.formulaHUD=new $,this.cameraFeed=new se(this.eventBus,this.stateManager),this.apriltagDetector=new de(this.eventBus,this.stateManager,this.cameraFeed.getVideoElement()),this.poseFilter=new R(this.eventBus),this.trackerManager=new me(this.eventBus),this.sceneManager=new _e(this.eventBus),this.anchorManager=new ve(this.eventBus),this.objectLoader=new ye(this.eventBus),this.interactionSystem=new Se(this.eventBus),this.lessonManager=new Ee(this.eventBus),this.lessonBrowser=new ke(this.eventBus,this.lessonManager),this.debugPanel=new xe(this.eventBus,{enabled:!0,visible:!1}),this.startScreen=new Ae(this.eventBus),this._bindLifecycleListeners(),this._activeControllers=new Map,this._globalFoldProgress=0,this._globalAutoAnimate=!1,this._globalAnimTime=0,this._globalFoldUIEl=null,this.start()}start(){console.log(`[STAGE: App Initialization] App.start() invoked.`),this.stateManager.setState(`idle`);let e=document.getElementById(`ar-canvas-container`);e&&(this.sceneManager.initialize(e),this.sceneManager.start()),this._mountGlobalFoldUI(),console.log(`AR Educational Platform initialized.`)}_bindLifecycleListeners(){this.eventBus.on(`CAMERA_READY`,async e=>{console.log(`App: Camera ready.`,e.label);let t=this.cameraFeed.getVideoElement(),n=t.videoWidth||1280,r=t.videoHeight||720,i=r*.95,a={fx:i,fy:i,cx:n/2,cy:r/2},o=2*Math.atan2(r/2,i)*(180/Math.PI);if(this.sceneManager.setCameraFov(o),console.log(`App: Camera FOV set to ${o.toFixed(1)}° (${n}x${r})`),!this.apriltagDetector._initialized)try{await this.apriltagDetector.initialize(a)}catch(e){console.error(`App: Failed to initialize AprilTagDetector:`,e)}this.apriltagDetector.start()}),this.eventBus.on(`CAMERA_SWITCHED`,e=>{console.log(`App: Camera switched to`,e.label)}),this.eventBus.on(`CAMERA_STOPPED`,()=>{console.log(`App: Camera stopped.`),this.apriltagDetector.stop()}),this.eventBus.on(`CAMERA_ERROR`,e=>{console.error(`App: Camera error.`,e.type,e.error?.message)}),this.eventBus.on(`CAMERA_DISCONNECTED`,e=>{console.warn(`App: Camera disconnected.`,e.deviceId)}),this.eventBus.on(`TAG_DETECTED`,e=>{console.log(`App: Tag detected — ID:`,e.tagId,`confidence:`,e.confidence?.toFixed(3))}),this.eventBus.on(`TAG_UPDATED`,e=>{e.age%60==0&&console.log(`App: Tag updated — ID:`,e.tagId,`age:`,e.age)}),this.eventBus.on(`TAG_LOST`,e=>{console.log(`App: Tag lost — ID:`,e.tagId)}),this.eventBus.on(`TRACKING_STARTED`,()=>{console.log(`App: Tracking started.`)}),this.eventBus.on(`TRACKING_STOPPED`,()=>{console.log(`App: Tracking stopped.`)}),this.eventBus.on(`TRACKING_ERROR`,e=>{console.error(`App: Tracking error.`,e.error?.message)}),this.eventBus.on(`OBJECT_ADDED`,e=>{console.log(`App: Tracked object registered — Tag ID:`,e.tagId)}),this.eventBus.on(`OBJECT_LOST`,e=>{console.log(`App: Tracked object lost — Tag ID:`,e.tagId,`reason:`,e.reason),e.reason===`lost`&&(this.trackerManager.unregister(e.tagId),(this.anchorManager?.getAllAnchors()||[]).length===0&&this.formulaHUD?.detach())}),this.eventBus.on(`OBJECT_REMOVED`,e=>{console.log(`App: Tracked object removed — Tag ID:`,e.tagId),(this.anchorManager?.getAllAnchors()||[]).length===0&&this.formulaHUD?.detach()}),this.eventBus.on(`ANCHOR_CREATED`,async({tagId:e,anchor:t})=>{console.log(`[APP] received tagId =`,e),console.log(`App: Anchor created — Tag ID ${e}`);let n=this.lessonManager?.getCurrentLesson(),r=n?.instance;n&&n.active&&r&&typeof r.isSupportedTag==`function`&&r.isSupportedTag(e)?console.log(`App: Tag ID ${e} is owned by active lesson "${n.id}". App fallback shape skipped.`):this._attachShapeToAnchor(e,t)}),this.eventBus.on(`ANCHOR_REMOVED`,({tagId:e})=>{console.log(`App: Anchor removed for Tag ID ${e}`),(this.anchorManager?.getAllAnchors()||[]).length===0&&this.formulaHUD?.detach()}),this.eventBus.on(`SCENE_READY`,async e=>{console.log(`App: Scene ready —`,e.width+`x`+e.height),this.anchorManager.initialize(e.scene),this.objectLoader.initialize(e.renderer),this.interactionSystem.initialize({scene:e.scene,camera:e.camera,renderer:e.renderer,eventBus:this.eventBus,trackerManager:this.trackerManager,anchorManager:this.anchorManager}),this.interactionSystem.activate(),this.lessonManager.initialize({scene:e.scene,camera:e.camera,renderer:e.renderer,eventBus:this.eventBus,trackerManager:this.trackerManager,anchorManager:this.anchorManager,objectLoader:this.objectLoader,debugPanel:this.debugPanel,app:this,formulaHUD:this.formulaHUD}),console.log(`App: Ready for multi-shape 3D WebAR tracking.`),this._buildShapeSelectorUI(),this._mountGlobalFoldUI(),Me.mountTopRightButton();let t=new URLSearchParams(window.location.search),n=t.get(`lesson`)||t.get(`shape`)||`cube`;try{await this.lessonManager.activateLesson(n)}catch(e){console.warn(`App: Initial lesson auto-activation for "${n}" failed, falling back to cube:`,e),await this.lessonManager.activateLesson(`cube`)}new be(e.scene).init()}),window.__app=this,this.eventBus.on(`RENDER_STARTED`,()=>{console.log(`App: Render loop started.`)}),this.eventBus.on(`RENDER_STOPPED`,()=>{console.log(`App: Render loop stopped.`)}),this.eventBus.on(`GEOMETRY_ELEMENT_SELECTED`,e=>{this.formulaHUD&&this.formulaHUD.setSelectedElement(e.type,e.index,e.total)}),this.eventBus.on(`GEOMETRY_ELEMENT_DESELECTED`,()=>{this.formulaHUD&&this.formulaHUD.clearSelectedElement()}),this.eventBus.on(`FOLD_PROGRESS_CHANGED`,({progress:e})=>{this._applyGlobalFoldProgress(e)}),this.eventBus.on(`RENDER_FRAME`,e=>{if(this.trackerManager.update(),this.formulaHUD&&typeof this.formulaHUD.updateFrame==`function`&&this.formulaHUD.updateFrame(this.sceneManager.getCamera()),this._globalAutoAnimate){let t=(e?.deltaTime||16.6)/1e3;this._globalAnimTime+=t*1.2,this._globalFoldProgress=(Math.sin(this._globalAnimTime)+1)/2;let n=this._globalFoldUIEl?.querySelector(`#slider-global-fold`);n&&(n.value=this._globalFoldProgress);let r=this._globalFoldUIEl?.querySelector(`#txt-global-fold-val`);r&&(r.textContent=`${Math.round(this._globalFoldProgress*100)}%`),this._applyGlobalFoldProgress(this._globalFoldProgress)}})}_createHolographicCube(e){let n=new S;n.name=`holographic-cube`,e.computeBoundingBox();let r=new A({color:62463,transparent:!0,opacity:.65,metalness:.1,roughness:.2,clearcoat:.3,clearcoatRoughness:.25,envMapIntensity:1,side:2,depthWrite:!1});r.renderOrder=1;let i=new m(e,r);n.add(i);let a=new k({color:62463,transparent:!0,opacity:.9});a.depthWrite=!1,a.renderOrder=2;let o=new E(e),c=new y(o,a);i.add(c);let l=e.boundingBox;if(l){let{min:e,max:n}=l,r=[[e.x,e.y,e.z],[n.x,e.y,e.z],[e.x,n.y,e.z],[n.x,n.y,e.z],[e.x,e.y,n.z],[n.x,e.y,n.z],[e.x,n.y,n.z],[n.x,n.y,n.z]],a=new t({color:16711731});a.depthWrite=!1,a.renderOrder=3;let o=new s(.005,12,12);for(let e of r){let t=new m(o,a);t.position.set(e[0],e[1],e[2]),i.add(t)}}return n}_createHolographicTetrahedron(e){let n=new S;n.name=`holographic-tetrahedron`;let r=new M(e),i=new A({color:62463,transparent:!0,opacity:.65,metalness:.1,roughness:.2,clearcoat:.3,clearcoatRoughness:.25,envMapIntensity:1,side:2,depthWrite:!1});i.renderOrder=1;let a=new m(r,i);n.add(a);let o=new k({color:62463,transparent:!0,opacity:.9});o.depthWrite=!1,o.renderOrder=2;let c=new E(r),l=new y(c,o);a.add(l);let u=new t({color:16711731});u.depthWrite=!1,u.renderOrder=3;let d=new s(.005,12,12),f=r.getAttribute(`position`),p=new Set;for(let e=0;e<f.count;e++){let t=`${f.getX(e).toFixed(4)},${f.getY(e).toFixed(4)},${f.getZ(e).toFixed(4)}`;if(p.has(t))continue;p.add(t);let n=new m(d,u);n.position.set(f.getX(e),f.getY(e),f.getZ(e)),a.add(n)}return n}_createHolographicShape(e,n=`shape`){let r=new S;r.name=`holographic-${n}`,e.computeBoundingBox();let i=new A({color:62463,transparent:!0,opacity:.65,metalness:.1,roughness:.2,clearcoat:.3,clearcoatRoughness:.25,envMapIntensity:1,side:2,depthWrite:!1});i.renderOrder=1;let a=new m(e,i);r.add(a);let o=new k({color:62463,transparent:!0,opacity:.9});o.depthWrite=!1,o.renderOrder=2;let c=new E(e),l=new y(c,o);a.add(l);let u=new t({color:16711731});u.depthWrite=!1,u.renderOrder=3;let d=new s(.004,10,10),f=e.getAttribute(`position`);if(f&&f.count<=60){let e=new Set;for(let t=0;t<f.count;t++){let n=`${f.getX(t).toFixed(3)},${f.getY(t).toFixed(3)},${f.getZ(t).toFixed(3)}`;if(e.has(n))continue;e.add(n);let r=new m(d,u);r.position.set(f.getX(t),f.getY(t),f.getZ(t)),a.add(r)}}return r}_attachShapeToAnchor(e,t,n=null){if(!t)return;let r=this.lessonManager?.getCurrentLesson();if(r&&r.active&&r.instance?.isSupportedTag?.(e)){console.log(`App._attachShapeToAnchor: Tag #${e} is owned by active lesson "${r.id}". Fallback model skipped.`);return}if(t.children.some(e=>e.name.startsWith(`net-assembly-`)||e.name.startsWith(`cube-model-`)||e.name.startsWith(`tetrahedron-model-`)||e.name.startsWith(`glb-`))){console.log(`App._attachShapeToAnchor: Anchor #${e} already contains lesson 3D model. Fallback model skipped.`);return}let i=Number(n??e),a=Ne(i);for(console.log(`[APP] shapeName =`,a),console.log(`[APP] creating shapeId =`,i);t.children.length>0;){let e=t.children[0];t.remove(e)}let o=null;o=i===1||i===-1?new K(q):J.createNetController(i,.08);let s=o.getGroup();this._activeControllers.set(i,o),i===10&&console.log(`[APP]`,{tagId:10,shapeName:a,controllerCreated:!!o,groupVisible:s?.visible,childCount:s?.children?.length}),o&&typeof o.setFoldProgress==`function`&&o.setFoldProgress(this._globalFoldProgress),s.name=`shape-model-${i}`,s.scale.setScalar(.85),s.visible=!0,t.add(s),this.formulaHUD.attachToAnchor(t,a),console.log(`App: Attached 3D Holographic shape "${s.name}" (${a}) with AR Floating Info Panel to Tag #${e}`)}_create3DLabelsForShape(e){let t=new S;t.name=`shape-3d-formula-labels`;let n=``,r=[];e===`cube`||e===`fused-cube`||e===`1`?(n=`🧊 3D Cube Geometry`,r=[{text:`Faces (F): 6  |  Edges (E): 12  |  Vertices (V): 8`,color:`#38bdf8`},{text:`Euler's Law: F + V - E = 6 + 8 - 12 = 2`,color:`#10b981`},{text:`Volume (V) = a³  |  Surface Area (SA) = 6a²`,color:`#fbbf24`}]):e===`cuboid`||e===`10`?(n=`📦 3D Cuboid (Rectangular Prism)`,r=[{text:`Faces (F): 6  |  Edges (E): 12  |  Vertices (V): 8`,color:`#38bdf8`},{text:`Euler's Law: F + V - E = 6 + 8 - 12 = 2`,color:`#10b981`},{text:`Volume (V) = L × W × H  |  SA = 2(LW + WH + HL)`,color:`#fbbf24`}]):e===`prism`||e===`triangular-prism`||e===`11`?(n=`🔺 3D Triangular Prism`,r=[{text:`Faces (F): 5 (2 Δ + 3 ▭) | Edges: 9 | Vertices: 6`,color:`#38bdf8`},{text:`Euler's Law: F + V - E = 5 + 6 - 9 = 2`,color:`#10b981`},{text:`Volume (V) = (1/2) × b × h × L`,color:`#fbbf24`}]):e===`tetrahedron`||e===`0`||e===`42`?(n=`🔺 3D Triangular Pyramid (Tetrahedron)`,r=[{text:`Faces (F): 4  |  Edges (E): 6  |  Vertices (V): 4`,color:`#38bdf8`},{text:`Euler's Law: F + V - E = 4 + 4 - 6 = 2`,color:`#10b981`},{text:`Volume = (1/3) × Base Area × h  |  SA = √3a²`,color:`#fbbf24`}]):e===`pyramid`||e===`5`?(n=`⛺ 3D Square Pyramid`,r=[{text:`Faces (F): 5 (1 square + 4 Δ) | Edges: 8 | Vertices: 5`,color:`#38bdf8`},{text:`Euler's Law: F + V - E = 5 + 5 - 8 = 2`,color:`#10b981`},{text:`Volume (V) = (1/3) × a² × h`,color:`#fbbf24`}]):e===`octahedron`||e===`6`?(n=`💎 3D Regular Octahedron`,r=[{text:`Faces (F): 8  |  Edges (E): 12  |  Vertices (V): 6`,color:`#38bdf8`},{text:`Euler's Law: F + V - E = 8 + 6 - 12 = 2`,color:`#10b981`},{text:`Volume = (√2 / 3) × a³  |  SA = 2√3a²`,color:`#fbbf24`}]):e===`dodecahedron`||e===`7`?(n=`⚽ 3D Regular Dodecahedron`,r=[{text:`Faces (F): 12 (pentagons) | Edges: 30 | Vertices: 20`,color:`#38bdf8`},{text:`Euler's Law: F + V - E = 12 + 20 - 30 = 2`,color:`#10b981`},{text:`Volume = ((15 + 7√5) / 4) × a³`,color:`#fbbf24`}]):e===`icosahedron`||e===`8`?(n=`⭐️ 3D Regular Icosahedron`,r=[{text:`Faces (F): 20 (triangles) | Edges: 30 | Vertices: 12`,color:`#38bdf8`},{text:`Euler's Law: F + V - E = 20 + 12 - 30 = 2`,color:`#10b981`},{text:`Volume = (5(3 + √5) / 12) × a³  |  SA = 5√3a²`,color:`#fbbf24`}]):e===`cylinder`||e===`3`?(n=`🛢️ 3D Cylinder (Curved Solid)`,r=[{text:`Faces: 3 (2 bases + 1 curved) | Edges: 2 | Vertices: 0`,color:`#38bdf8`},{text:`Euler's Formula: F + V - E = 1 ≠ 2 (Curved Solid)`,color:`#ef4444`},{text:`Volume (V) = πr²h  |  Total SA = 2πr(r + h)`,color:`#fbbf24`}]):e===`cone`||e===`4`?(n=`📐 3D Right Circular Cone (Curved Solid)`,r=[{text:`Faces: 2 (1 base + 1 curved) | Edges: 1 | Vertices: 1`,color:`#38bdf8`},{text:`Euler's Formula: Not for curved solids`,color:`#fbbf24`},{text:`Volume (V) = (1/3)πr²h  |  Curved SA = πrl`,color:`#f472b6`}]):e===`sphere`||e===`2`?(n=`🔮 3D Sphere (Curved Solid)`,r=[{text:`Faces: 1 (curved surface) | Edges: 0 | Vertices: 0`,color:`#38bdf8`},{text:`Volume (V) = (4/3)πr³  |  Surface Area = 4πr²`,color:`#fbbf24`}]):(n=`✨ 3D ${e.toUpperCase()} Geometry`,r=[{text:`Euler's Polyhedron Law: F + V - E = 2`,color:`#10b981`}]);let i=this._makeCardSprite(n,r);return i.position.set(0,.22,0),t.add(i),t}_makeCardSprite(e,t){let n=document.createElement(`canvas`),r=n.getContext(`2d`);r.font=`bold 26px system-ui, -apple-system, sans-serif`;let i=r.measureText(e).width;r.font=`500 20px system-ui, -apple-system, sans-serif`;for(let e of t){let t=r.measureText(e.text).width;t>i&&(i=t)}let a=Math.ceil(i+48),o=Math.ceil(70+t.length*28);n.width=a*2,n.height=o*2,r.scale(2,2),r.fillStyle=`rgba(15, 23, 42, 0.94)`,r.strokeStyle=`rgba(56, 189, 248, 0.6)`,r.lineWidth=2.5,r.beginPath(),r.roundRect(1,1,a-2,o-2,14),r.fill(),r.stroke(),r.font=`bold 26px system-ui, -apple-system, sans-serif`,r.textAlign=`center`,r.textBaseline=`top`,r.fillStyle=`#f8fafc`,r.fillText(e,a/2,16),r.strokeStyle=`rgba(255, 255, 255, 0.15)`,r.lineWidth=1,r.beginPath(),r.moveTo(24,50),r.lineTo(a-24,50),r.stroke();let s=58;r.font=`600 20px system-ui, -apple-system, sans-serif`;for(let e of t)r.fillStyle=e.color||`#38bdf8`,r.fillText(e.text,a/2,s),s+=28;let c=new b(n);c.minFilter=j,c.magFilter=j;let u=new p({map:c,transparent:!0,depthWrite:!1,depthTest:!1}),d=new l(u),f=a/o,m=.11,h=m*f;return d.scale.set(h,m,1),d}_mountGlobalFoldUI(){if(typeof document>`u`||this._globalFoldUIEl)return;if(!document.getElementById(`global-fold-ui-styles`)){let e=document.createElement(`style`);e.id=`global-fold-ui-styles`,e.textContent=`
                #global-fold-control-bar {
                    position: fixed;
                    bottom: 24px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: rgba(15, 23, 42, 0.94);
                    border: 1px solid rgba(59, 130, 246, 0.6);
                    border-radius: 12px;
                    padding: 8px 16px;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    color: #f8fafc;
                    font-family: system-ui, -apple-system, sans-serif;
                    z-index: 99999;
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.6);
                    backdrop-filter: blur(10px);
                }
                .global-fold-btn {
                    background: #2563eb;
                    border: none;
                    border-radius: 6px;
                    color: #fff;
                    font-weight: 700;
                    padding: 6px 12px;
                    cursor: pointer;
                    font-size: 12px;
                }
                .global-fold-btn:hover { background: #1d4ed8; }
            `,document.head.appendChild(e)}this._globalFoldUIEl=document.createElement(`div`),this._globalFoldUIEl.id=`global-fold-control-bar`,this._globalFoldUIEl.innerHTML=`
            <span style="font-size: 13px; font-weight: 700; color: #38bdf8; display: flex; align-items: center; gap: 4px;">📐 3D Net Fold/Unfold:</span>
            <button class="global-fold-btn" id="btn-global-autofold">${this._globalAutoAnimate?`⏸️ Pause`:`▶️ Auto-Fold`}</button>
            <input type="range" id="slider-global-fold" min="0" max="1" step="0.01" value="${this._globalFoldProgress}" style="width: 140px; cursor: pointer;">
            <span id="txt-global-fold-val" style="font-size: 12px; font-weight: 700; color: #10b981; min-width: 38px;">${Math.round(this._globalFoldProgress*100)}%</span>
        `,document.body.appendChild(this._globalFoldUIEl);let e=this._globalFoldUIEl.querySelector(`#btn-global-autofold`),t=this._globalFoldUIEl.querySelector(`#slider-global-fold`);e&&e.addEventListener(`click`,()=>{this._globalAutoAnimate=!this._globalAutoAnimate,e.textContent=this._globalAutoAnimate?`⏸️ Pause`:`▶️ Auto-Fold`}),t&&t.addEventListener(`input`,t=>{this._globalAutoAnimate=!1,e&&(e.textContent=`▶️ Auto-Fold`),this._globalFoldProgress=parseFloat(t.target.value);let n=this._globalFoldUIEl.querySelector(`#txt-global-fold-val`);n&&(n.textContent=`${Math.round(this._globalFoldProgress*100)}%`),this._applyGlobalFoldProgress(this._globalFoldProgress)})}_applyGlobalFoldProgress(e){for(let t of this._activeControllers.values())t&&typeof t.setFoldProgress==`function`&&t.setFoldProgress(e);let t=this.lessonManager?.getCurrentLesson();if(t&&t.active&&t.instance){let n=t.instance.rawInstance||t.instance;typeof n._updateHingeRotations==`function`&&(n._foldProgress=e,n._updateHingeRotations(e))}}_createCustomUnfoldableController(e,n=.08){let r=new S,i=new A({color:62463,transparent:!0,opacity:.35,metalness:.1,roughness:.2,clearcoat:.3,side:2,depthWrite:!1});i.renderOrder=1;let a=new k({color:65535,opacity:.9,transparent:!0});a.depthWrite=!1,a.renderOrder=2;let o=new t({color:16711731});o.depthWrite=!1,o.renderOrder=3;let c=new s(.005,12,12),l=[];if(e===3){let e=n*1.2,t=n*.45,o=2*Math.PI*t,s=new d(o,e),c=new m(s,i);c.rotation.x=-Math.PI/2,r.add(c),c.add(new y(new E(s),a));let u=new T(t,24),f=new S;f.position.set(0,0,-e/2);let p=new m(u,i);p.rotation.x=-Math.PI/2,p.position.set(0,0,-t),f.add(p),p.add(new y(new E(u),a)),r.add(f),l.push({group:f,axis:new g(1,0,0),dir:-1,maxAngle:Math.PI/2});let h=new S;h.position.set(0,0,e/2);let _=new m(u,i);_.rotation.x=-Math.PI/2,_.position.set(0,0,t),h.add(_),_.add(new y(new E(u),a)),r.add(h),l.push({group:h,axis:new g(1,0,0),dir:1,maxAngle:Math.PI/2})}else if(e===4){let e=n*.45,t=n*1.1,o=new T(t,24,0,Math.PI*1.2),s=new m(o,i);s.rotation.x=-Math.PI/2,r.add(s),s.add(new y(new E(o),a));let c=new T(e,24),u=new S;u.position.set(0,0,t);let d=new m(c,i);d.rotation.x=-Math.PI/2,d.position.set(0,0,e),u.add(d),d.add(new y(new E(c),a)),r.add(u),l.push({group:u,axis:new g(1,0,0),dir:1,maxAngle:Math.PI/2})}else if(e===6||e===7||e===8){let t=e===7?5:3,s=e===6?1.09:e===7?1.16:1.38,u=new T(n*.6,t),d=new m(u,i);d.rotation.x=-Math.PI/2,r.add(d),d.add(new y(new E(u),a));let f=new x(n*.6,n*.9,t);f.rotateX(-Math.PI/2);for(let e=0;e<t;e++){let u=new S,d=e*Math.PI*2/t;u.rotation.y=d,u.position.set(n*.3*Math.sin(d),0,n*.3*Math.cos(d));let p=new m(f,i);p.position.set(0,0,n*.45),u.add(p),p.add(new y(new E(f),a));for(let e=0;e<t;e++){let r=new m(c,o),i=e*Math.PI*2/t;r.position.set(n*.25*Math.cos(i),n*.25*Math.sin(i),0),p.add(r)}r.add(u),l.push({group:u,axis:new g(1,0,0),dir:1,maxAngle:s})}}return{getGroup:()=>r,setFoldProgress:e=>{let t=Math.max(0,Math.min(1,e));for(let e of l){let n=(1-t)*e.maxAngle*e.dir,r=new w().setFromAxisAngle(e.axis,n);e.group.quaternion.copy(r)}}}}_buildShapeSelectorUI(){let e=document.getElementById(`ui-container`);if(!e)return;let t=e.querySelector(`.shape-selector-bar`);t&&t.remove()}};document.addEventListener(`DOMContentLoaded`,()=>{new Pe});export{K as i,J as n,q as r,$ as t};