(()=>{var h="openchamber.sdk",A=1;var Tt=`
:root {
  /* Quiet at rest like the app's own thumbs; hover gives a clear grab target. */
  --oc-scrollbar-thumb: color-mix(in srgb, var(--oc-muted, currentColor) 18%, transparent);
  --oc-scrollbar-thumb-hover: color-mix(in srgb, var(--oc-muted, currentColor) 36%, transparent);
  scrollbar-gutter: stable;
}
* {
  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
}
:hover, [data-oc-scrolling] {
  scrollbar-color: var(--oc-scrollbar-thumb) transparent;
}
/* Chromium's standard scrollbar properties otherwise override its pseudo-elements. */
@supports selector(::-webkit-scrollbar) {
  *, :hover, [data-oc-scrolling] { scrollbar-width: auto; scrollbar-color: auto; }
  ::-webkit-scrollbar { width: 6px; height: 6px; background: transparent; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: transparent;
    border-radius: 999px;
    min-width: 24px;
    min-height: 24px;
  }
  :hover::-webkit-scrollbar-thumb, [data-oc-scrolling]::-webkit-scrollbar-thumb { background: var(--oc-scrollbar-thumb); }
  ::-webkit-scrollbar-thumb:hover { background: var(--oc-scrollbar-thumb-hover); }
  ::-webkit-scrollbar-corner { background: transparent; }
  ::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
}
@media (forced-colors: active) {
  *, :hover, [data-oc-scrolling] { scrollbar-color: auto; }
  ::-webkit-scrollbar-thumb, ::-webkit-scrollbar-thumb:hover { background: CanvasText; }
}
`;function St(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let a=s.target===e?o:s.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let c=n.get(a);if(c!==void 0)clearTimeout(c);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var hr=`(${St.toString()})(document);`;var ft=128,mt=65536;var He=128;var Xe=65536;var ht=8000,At=192000,Ot=120000;var fo=(e)=>{let o=[],n=0,s=0;return{push:(a)=>{o.push(a),s+=a.length;while(s-n>e&&o.length>1){let c=o.shift();s-=c?.length??0,n=0}},pull:(a)=>{let c=0;while(c<a.length&&o.length>0){let l=o[0],T=Math.min(a.length-c,l.length-n);if(a.set(l.subarray(n,n+T),c),c+=T,n+=T,n>=l.length)o.shift(),s-=l.length,n=0}a.fill(0,c)},clear:()=>{o.length=0,n=0,s=0},get size(){return s-n}}};var Oo=/^[a-z][a-z0-9-]{0,39}$/;var mo=(e)=>Object(e)===e&&!Array.isArray(e),Rt=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),ho=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Ao=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Ro=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!mo(n)||!Oo.test(n.id)||!ho(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!Rt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!Rt(n,["kind","id","label","value","options","disabled"]))return!1;if(!Ao(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let a of n.options){if(!mo(a)||!Rt(a,["value","label"])||!Ao(a.value)||!ho(a.label)||s.has(a.value))return!1;s.add(a.value)}if(!s.has(n.value))return!1}return!0};var xo=["{id}","{segment}","{segments+}"];var ln=new Set(xo);var go=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var _n=new Set(go);var Ve=20000000,ze=256;var xt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,bo=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var vo=/^[A-Za-z0-9_-]{1,80}$/;var Io=["left","right","top","bottom"];var ko=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of s)if(!ko(a,o+1,n))return!1;return!0},gt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(gt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(gt)}return String(e)===e||Number.isFinite(e)},bt=(e)=>{try{if(String(e.id)!==e.id||!vo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Io.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!ko(e.data)||!gt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Mo=/^[0-9a-f]{7,64}$/i,Co=(e)=>Mo.test(e),vt=255,Uo=(e,o,n)=>({openCommit:(s)=>Co(s)?e({channel:h,v:A,type:"open-commit",id:o(),payload:{sha:s}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let a=s.trim();if(!a||a.length>vt)return n(`Base must contain 1 to ${vt} characters.`);return e({channel:h,v:A,type:"open-walkthrough",id:o(),payload:{base:a}})}});var kt=2000;var No=["file","directory","other","missing"],Mt=(e)=>Boolean(e&&"sessionId"in e),Ct=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Fe=500,Be=32000,Lo=16000,wo=128,Po=200,Do=2000,Go=16000,$o=80,Ho=200,Xo=16000;var Vo=2000;var Ut=20000,Ke=1024,We=2000000;var je=64000,Je=8000,yt=4000;var Nt=960000;var zo=999,Fo=1e4,Ne=500,Bo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Ko=["stopped","starting","ready","failed"],Rr=new Set(Bo),Wo=(e)=>Rr.has(e),jo=(e)=>e&&Wo(e)?e:"HOST_REJECTED",be=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(be);if(Object(e)===e)return Object.values(e).every(be);return!1},Jo=(e)=>be(e)&&JSON.stringify(e).length<=Xo,yo=(e)=>e?.trim().slice(0,Ho)??"",ve=(e)=>{let o=e.id.trim().slice(0,wo),n=e.title.trim().slice(0,Po),s=e.url.trim().slice(0,Do),a=e.text?.trim().slice(0,Go),c=e.author?.trim().slice(0,$o),l=e.kind==="pull"?"pull":"issue",T={providerId:e.providerId.trim(),id:o,title:n||o,url:s,kind:l};if(a)T.text=a;if(c)T.author=c;if(l==="pull"){let L=yo(e.branches?.head),w=yo(e.branches?.base);if(L&&w)T.branches={head:L,base:w}}if(Jo(e.data))T.data=e.data;return T},Lt=(e)=>{let o=ve(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},wt=(e)=>{let o={text:e.text.trim().slice(0,Lo)};if(e.send)o.send=!0;return o},Pt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(zo,Math.max(0,Math.round(e)))},Dt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Fo,Math.max(0,Math.ceil(e)))};var Ie=(e)=>e.length>0&&e.length<=Ke&&!e.includes("\x00")&&!e.includes("\\");var Ye=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>Vo)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},xr=new Set(Ko),Gt=(e)=>Boolean(e&&"status"in e&&xr.has(String(e.status))&&!("body"in e)),Qe=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),$t=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Ht=(e)=>Boolean(e&&"written"in e&&e.written===!0),Xt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),gr=new Set(No),Vt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&gr.has(String(e.kind))&&Number.isFinite(e.size)),zt=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),br=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),vr=(e)=>Object(e)===e?e:null,It=(e)=>String(e)===e&&e.length>0,Ir=(e)=>{if(!It(e.id))return null;if(e.ok===!0){let o={channel:h,v:A,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&It(e.error))return{channel:h,v:A,type:"result",id:e.id,ok:!1,error:e.error,code:jo(It(e.code)?e.code:void 0)};return null},Ft=(e)=>{let o=vr(e);if(!o||o.channel!==h||o.v!==A)return null;if(o.type==="result")return Ir(o);if(!br.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Yo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),kr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class _ extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Qo=()=>Promise.reject(new _("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Ze=()=>Promise.reject(new _("BAD_PATH",`File path must be 1 to ${Ke} characters without NUL or backslash.`)),qe=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new _("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},f=(e)=>(e.value+=1,`oc-${e.value}`),Bt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new _("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),s=e.requestTimeoutMs??Ut,a=new Set,c=new Set,l=new Set,T=new Set,L=new Set,w=new Set,H=new Set,v=new Set,I=new Set,B=new Set,G=new Set,O=new Set,j=[],F=null,k=null,Q=new Set,K=new Set,b=null,M=null,re=!1,J=new Map,ce=new Map,pe=new Map,Y=!1,E={value:0},u=null,ne=null,Se=!1,me=!1,Re=null,Z=null,S=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},m=(t)=>{o.parent.postMessage(t,"*")},z=()=>{if(Y||o.parent===o||O.size===0||u?.features?.lateGenerateResults!==!0)return;m({channel:h,v:A,type:"generate-late-listen"})},x=(t,r)=>{for(let p of t)try{p(r)}catch(d){console.error(d)}},fe=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Ft(t.data);if(!r)return;if(r.type==="workspace"){let d=ce.get(r.payload.subscriptionId);if(d)x([d],r.payload.snapshot);return}if(r.type==="shells"){let d=pe.get(r.payload.subscriptionId);if(d)x([d],r.payload.snapshot);return}if(r.type==="microphone-audio"){Z?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let d=Z;if(!d)return;Z=null,d.release(),x(d.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(u=r.payload,ne=S(r.payload.session),x(a,r.payload),x(c,r.payload.directory),x(l,r.payload.session),ne)x(T,ne);if(x(L,r.payload.connection),x(w,r.payload.settings),x(H,r.payload.item),r.payload.block)x(v,r.payload.block);z();return}if(r.type==="service-event"){x(I,r.payload);return}if(r.type==="generate-late"){if(O.size===0)j.push(r.payload);else x(O,r.payload);return}if(r.type==="directory"){if(u)u={...u,directory:r.payload.directory};x(c,r.payload.directory);return}if(r.type==="session"){if(u)u={...u,session:r.payload.session};if(!r.payload.session)ne=null;else if(ne?.sessionId!==r.payload.session.id)ne=S(r.payload.session);x(l,r.payload.session);return}if(r.type==="session-lifecycle"){ne=r.payload,x(T,r.payload);return}if(r.type==="connection"){if(u)u={...u,connection:r.payload.connection};x(L,r.payload.connection);return}if(r.type==="settings"){if(u)u={...u,settings:r.payload.settings};x(w,r.payload.settings);return}if(r.type==="item"){if(u)u={...u,item:r.payload.item};x(H,r.payload.item);return}if(r.type==="status-control-event"){x(B,r.payload);return}if(r.type==="popover-closed"){x(G,r.payload);return}if(r.type==="action"){let d=(U)=>{if(!Y)m({channel:h,v:A,type:"action-result",id:r.id,payload:U})},C=k;if(!C){d({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>C(r.payload)).then(()=>d({ok:!0}),(U)=>{let P=(U instanceof Error?U.message:String(U)).trim();d({ok:!1,error:(P||"Action failed.").slice(0,Ne)})});return}if(r.type==="file-open"){let d=r.payload;if(M&&bo(M,d))return;M=d,x(Q,r.payload);return}if(r.type==="file-saved"){x(K,r.payload.version);return}if(r.type==="file-snapshot"){let d=(P)=>{if(!Y)m({channel:h,v:A,type:"file-snapshot-result",id:r.id,payload:P})},C=(P)=>d({error:(P.trim()||"Could not read the edited file.").slice(0,Ne)}),U=b;if(!U){C("This extension does not edit files.");return}Promise.resolve().then(()=>U(r.payload.purpose)).then((P)=>{if(xt(P)>Ve){C(`The file is over ${Ve} ${"bytes"in P?"bytes":"characters"}.`);return}if(P.version.length>ze){C(`The snapshot version is over ${ze} characters.`);return}d({snapshot:"bytes"in P?{bytes:P.bytes,version:P.version}:{content:P.content,version:P.version}})},(P)=>C(P instanceof Error?P.message:String(P)));return}if(r.type==="resolve"){let d=(U)=>{m({channel:h,v:A,type:"resolve-result",id:r.id,payload:U})},C=F;if(!C){d({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>C(r.payload)).then((U)=>d({item:U?ve(U):null}),(U)=>{let P=(U instanceof Error?U.message:String(U)).trim();d({error:(P||"Command failed.").slice(0,Ne)})});return}let p=J.get(r.id);if(!p)return;if(clearTimeout(p.timer),J.delete(r.id),r.ok){p.resolve(r.payload);return}p.reject(new _(r.code,r.error))};o.addEventListener("message",fe),m({channel:h,v:A,type:"hello"});let N=(t,r=s)=>{if(Y||o.parent===o)return Promise.reject(new _("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((p,d)=>{let C=setTimeout(()=>{J.delete(t.id),d(new _("HOST_TIMEOUT","Host did not answer in time."))},r);J.set(t.id,{resolve:p,reject:d,timer:C}),m(t)})},y=(t)=>N(t).then(()=>{return}),g={channel:h,v:A},ie=(t)=>{if(!Y&&o.parent!==o)m(t)},Pe=()=>ie({...g,type:"file-save"}),ye=()=>{if(!Y&&o.parent!==o)m({...g,type:"microphone-close",id:f(E)})},xe=async()=>{if(Z)throw new _("HOST_REJECTED","The microphone is already open in this frame.");if(u?.features?.microphone!==!0)throw new _("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new _("UNSUPPORTED","This frame has no Web Audio.");let r=new t;if(r.sampleRate<ht||r.sampleRate>At)throw r.close().catch(()=>{return}),new _("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let p=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,d=fo(Math.round(r.sampleRate/4)),C=r.createScriptProcessor(1024,1,1);C.onaudioprocess=(ae)=>d.pull(ae.outputBuffer.getChannelData(0));let U=r.createMediaStreamDestination();C.connect(U);let P=new Set,ge={queue:d,endedListeners:P,release:()=>{C.onaudioprocess=null,C.disconnect(),d.clear();for(let ae of U.stream.getTracks())ae.stop();r.close().catch(()=>{return})}};Z=ge;try{let ae=await N({...g,type:"microphone-open",id:f(E),payload:{sampleRate:r.sampleRate}},Ot);if(!ae||!("opened"in ae)||ae.opened!==!0)throw new _("HOST_REJECTED","Host did not open the microphone.");if(await p,Z!==ge)throw new _("DISCONNECTED","The microphone closed while it was opening.")}catch(ae){if(Z===ge)Z=null;throw ge.release(),ye(),ae}return{stream:U.stream,close:()=>{if(Z!==ge)return;Z=null,ge.release(),ye()},onEnded:(ae)=>(P.add(ae),()=>{P.delete(ae)})}},lo=(t)=>{if(!Yo(t)||!kr(t))return;t.preventDefault(),Pe()},po=(t)=>{if(!Yo(t)||t.key!=="Escape"||u?.surface!=="popover"||!u.popover)return;t.preventDefault(),To(u.popover.id,"escape").catch(()=>{return})},De=()=>{let t=u?.surface==="popover"?u.popover:void 0;if(!t)return;let r=Se||me;if(Re===r)return;Re=r,So(t.id,r).catch(()=>{return})},Ge=()=>{if(u?.surface!=="popover"||Se)return;Se=!0,De()},uo=(t)=>{if(u?.surface!=="popover"||t.relatedTarget!==null||!Se)return;Se=!1,De()},_o=()=>{if(u?.surface!=="popover"||me)return;me=!0,De()},Eo=()=>{if(u?.surface!=="popover"||!me)return;me=!1,De()},le=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new _("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},_t=async(t)=>{if(t.kind!=="projects")le(t.projectId);let r=await N({...g,type:"workspace-read",id:f(E),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new _("HOST_REJECTED","Host did not return workspace data.");return r},Et=async(t,r)=>{if(t.kind!=="projects")le(t.projectId);let p=f(E);ce.set(p,r);try{await y({...g,type:"workspace-subscribe",id:f(E),payload:{subscriptionId:p,query:t}})}catch(d){if(ce.delete(p),!Y)m({...g,type:"workspace-unsubscribe",id:f(E),payload:{subscriptionId:p}});throw d}return()=>{if(!ce.delete(p)||Y)return;m({...g,type:"workspace-unsubscribe",id:f(E),payload:{subscriptionId:p}})}},mr=async(t,r)=>{if(t.kind==="session")le(t.sessionId);if(t.kind==="project")le(t.projectId);let p=f(E);pe.set(p,r);try{await y({...g,type:"shells-subscribe",id:f(E),payload:{subscriptionId:p,scope:t}})}catch(d){if(pe.delete(p),!Y)m({...g,type:"shells-unsubscribe",id:f(E),payload:{subscriptionId:p}});throw d}return()=>{if(!pe.delete(p)||Y)return;m({...g,type:"shells-unsubscribe",id:f(E),payload:{subscriptionId:p}})}},$e=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>ft))throw new _("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!be(t.value))throw new _("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>mt)throw new _("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&u?.features?.deviceStorage!==!0)throw new _("UNSUPPORTED","This host does not support device storage.");let r=await N({...g,type:"storage",id:f(E),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new _("HOST_REJECTED","Host did not return storage data.");return r},To=(t,r)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===t)?Promise.reject(new _("UNSUPPORTED","This host does not support popovers.")):y({...g,type:"popover-close",id:f(E),payload:r?{id:t,reason:r}:{id:t}}),So=(t,r)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===t)?Promise.reject(new _("UNSUPPORTED","This host does not support popovers.")):y({...g,type:"popover-anchor",id:f(E),payload:{id:t,active:r}});return o.addEventListener("keydown",po,!0),o.addEventListener("pointerover",Ge),o.addEventListener("pointermove",Ge),o.addEventListener("pointerout",uo),o.addEventListener("focus",_o),o.addEventListener("blur",Eo),{onAction:(t)=>(k=t,()=>{if(k===t)k=null}),listProjects:async()=>{let t=await _t({kind:"projects"});if(t.kind!=="projects")throw new _("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await _t({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new _("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await _t({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new _("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>Et({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>Et({kind:"worktrees",projectId:t},(p)=>{if(p.kind==="worktrees")r(p)}),onSessions:(t,r)=>Et({kind:"sessions",projectId:t},(p)=>{if(p.kind==="sessions")r(p)}),onRunningShells:(t,r)=>mr(t,r),readShellOutput:async(t,r)=>{le(t,He);let p=r?.cursor;if(p!==void 0&&(!Number.isInteger(p)||p<0))throw new _("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let d=r?.tailBytes;if(d!==void 0&&(!Number.isInteger(d)||d<1||d>Xe))throw new _("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Xe}.`);let U=await N({...g,type:"shell-output",id:f(E),payload:{shellId:t,cursor:p,tailBytes:d}});if(!U||typeof U.output!=="string"||!Number.isFinite(U.cursor))throw new _("HOST_REJECTED","Host did not return shell output.");return U},stopShell:async(t)=>{if(le(t,He),(await N({...g,type:"shell-stop",id:f(E),payload:{shellId:t}}))?.stopped!==!0)throw new _("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{le(t),await y({...g,type:"open-session",id:f(E),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let p=qe(r),d={op:"get",key:t};if(p)d.scope=p;let C=await $e(d);return C.op==="get"&&C.found?C.value:void 0},set:async(t,r,p)=>{let d=qe(p),C={op:"set",key:t,value:r};if(d)C.scope=d;await $e(C)},delete:async(t,r)=>{let p=qe(r),d={op:"delete",key:t};if(p)d.scope=p;await $e(d)},keys:async(t)=>{let r=qe(t),p={op:"keys"};if(r)p.scope=r;let d=await $e(p);if(d.op!=="keys")throw new _("HOST_REJECTED","Expected storage keys.");return d.keys}},onReady:(t)=>{if(a.add(t),u)t(u);return()=>{a.delete(t)}},onDirectory:(t)=>{if(c.add(t),u)t(u.directory);return()=>{c.delete(t)}},onSession:(t)=>{if(l.add(t),u)t(u.session);return()=>{l.delete(t)}},onSessionLifecycle:(t)=>{if(T.add(t),ne)t(ne);return()=>{T.delete(t)}},onConnection:(t)=>{if(L.add(t),u)t(u.connection);return()=>{L.delete(t)}},onSettings:(t)=>{if(w.add(t),u)t(u.settings);return()=>{w.delete(t)}},onItem:(t)=>{if(H.add(t),u)t(u.item);return()=>{H.delete(t)}},onBlock:(t)=>{if(v.add(t),u?.block)t(u.block);return()=>{v.delete(t)}},onServiceEvent:(t)=>(I.add(t),()=>{I.delete(t)}),onStatusControl:(t)=>(B.add(t),()=>{B.delete(t)}),onPopoverClosed:(t)=>(G.add(t),()=>{G.delete(t)}),setStatusControls:(t)=>{if(u?.features?.statusControls!==!0)return Promise.reject(new _("UNSUPPORTED","This host does not support status controls."));if(!Ro(t))return Promise.reject(new _("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return y({...g,type:"status-controls",id:f(E),payload:{controls:t}})},openPopover:(t)=>{if(u?.features?.popovers!==!0)return Promise.reject(new _("UNSUPPORTED","This host does not support popovers."));if(!bt(t))return Promise.reject(new _("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return y({...g,type:"popover-open",id:f(E),payload:t})},closePopover:To,setPopoverAnchorActive:So,onResolve:(t)=>(F=t,()=>{if(F===t)F=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Fe)return Promise.reject(new _("HOST_REJECTED",`Toast message must contain 1 to ${Fe} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>Be))return Promise.reject(new _("HOST_REJECTED",`Toast copy text must contain 1 to ${Be} characters.`));return y({channel:h,v:A,type:"toast",id:f(E),payload:{...t,message:r}})},openUrl:(t)=>y({channel:h,v:A,type:"open-url",id:f(E),payload:{url:t}}),...Uo(y,()=>f(E),(t)=>Promise.reject(new _("HOST_REJECTED",t))),answerBlock:(t)=>y({channel:h,v:A,type:"block-answer",id:f(E),payload:{text:t.trim().slice(0,kt)}}),openSurface:(t)=>y({channel:h,v:A,type:"open-surface",id:f(E),payload:{surfaceId:t}}),writeClipboard:(t)=>y({channel:h,v:A,type:"clipboard-write",id:f(E),payload:{text:t}}),compose:(t)=>y({channel:h,v:A,type:"compose",id:f(E),payload:t}),attach:(t)=>y({channel:h,v:A,type:"attach",id:f(E),payload:ve(t)}),startSession:async(t)=>{if(t.projectId!==void 0)le(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")le(r.directory);else{if(r.name!==void 0)le(r.name,200);if(r.baseBranch!==void 0)le(r.baseBranch,200)}let p=await N({channel:h,v:A,type:"start-session",id:f(E),payload:Lt(t)},e.requestTimeoutMs??180000);if(!Mt(p))throw new _("HOST_REJECTED","Host did not return a session.");return p},prompt:(t)=>N({channel:h,v:A,type:"prompt",id:f(E),payload:wt(t)}).then((r)=>{if(!Ct(r))throw new _("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>y({channel:h,v:A,type:"session-link",id:f(E),payload:ve(t)}),close:()=>y({channel:h,v:A,type:"close",id:f(E)}),oauthStart:()=>y({channel:h,v:A,type:"oauth-start",id:f(E)}),oauthDisconnect:()=>y({channel:h,v:A,type:"oauth-disconnect",id:f(E)}),request:(t)=>(Ye(t.path)?N({channel:h,v:A,type:"request",id:f(E),payload:t}):Qo()).then((r)=>{if(!Qe(r))throw new _("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Ye(t.path)?N({channel:h,v:A,type:"service-request",id:f(E),payload:t}):Qo()).then((r)=>{if(!Qe(r))throw new _("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>N({channel:h,v:A,type:"service-status",id:f(E)}).then((t)=>{if(!Gt(t))throw new _("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(Ie(t)?N({channel:h,v:A,type:"file-read",id:f(E),payload:{path:t}}):Ze()).then((r)=>{if(!$t(r))throw new _("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!Ie(t))return Ze();if(r.length>We)return Promise.reject(new _("FILE_TOO_LARGE",`Content is over ${We} characters.`));return N({channel:h,v:A,type:"file-write",id:f(E),payload:{path:t,content:r}}).then((p)=>{if(!Ht(p))throw new _("HOST_REJECTED","Host did not confirm the write.");return p})},listDir:(t)=>(Ie(t)?N({channel:h,v:A,type:"file-list",id:f(E),payload:{path:t}}):Ze()).then((r)=>{if(!Xt(r))throw new _("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(Ie(t)?N({channel:h,v:A,type:"file-stat",id:f(E),payload:{path:t}}):Ze()).then((r)=>{if(!Vt(r))throw new _("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),p=t.system?.trim();if(r.length===0||r.length>je)return Promise.reject(new _("HOST_REJECTED",`Prompt must be 1 to ${je} characters.`));if(p!==void 0&&(p.length===0||p.length>Je))return Promise.reject(new _("HOST_REJECTED",`System prompt must be 1 to ${Je} characters.`));let d=t.maxOutputTokens===void 0?void 0:Math.min(yt,Math.max(1,Math.floor(t.maxOutputTokens)));if(d!==void 0&&!Number.isFinite(d))return Promise.reject(new _("HOST_REJECTED","maxOutputTokens must be a number."));let C={prompt:r};if(p!==void 0)C.system=p;if(d!==void 0)C.maxOutputTokens=d;return N({channel:h,v:A,type:"generate",id:f(E),payload:C},e.requestTimeoutMs??Nt).then((U)=>{if(!zt(U))throw new _("HOST_REJECTED","Host did not return generated text.");return U})},onLateGenerateResult:(t)=>{O.add(t);for(let r of j.splice(0))x([t],r);return z(),()=>{O.delete(t)}},openMicrophone:xe,setBadge:(t)=>y({channel:h,v:A,type:"badge",id:f(E),payload:{count:Pt(t)}}),setHeight:(t)=>y({channel:h,v:A,type:"resize",id:f(E),payload:{height:Dt(t)}}),onFileOpen:(t)=>{if(Q.add(t),!re)re=!0,o.addEventListener("keydown",lo,!0);if(M)t(M);return()=>{Q.delete(t)}},onFileSnapshot:(t)=>(b=t,()=>{if(b===t)b=null}),onFileSaved:(t)=>(K.add(t),()=>{K.delete(t)}),reportFileChange:(t)=>ie({...g,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:Pe,reportFileUnsupported:()=>ie({...g,type:"file-unsupported"}),dispose:()=>{for(let t of ce.keys())m({...g,type:"workspace-unsubscribe",id:f(E),payload:{subscriptionId:t}});ce.clear();for(let t of pe.keys())m({...g,type:"shells-unsubscribe",id:f(E),payload:{subscriptionId:t}});if(pe.clear(),Z)ye(),Z.release(),Z=null;if(Y=!0,F=null,k=null,b=null,Q.clear(),K.clear(),re)o.removeEventListener("keydown",lo,!0);o.removeEventListener("message",fe),o.removeEventListener("keydown",po,!0),o.removeEventListener("pointerover",Ge),o.removeEventListener("pointermove",Ge),o.removeEventListener("pointerout",uo),o.removeEventListener("focus",_o),o.removeEventListener("blur",Eo);for(let t of J.values())clearTimeout(t.timer),t.reject(new _("HOST_UNAVAILABLE","Host client was disposed."));J.clear(),a.clear(),c.clear(),l.clear(),T.clear(),L.clear(),w.clear(),H.clear(),v.clear(),I.clear(),B.clear(),G.clear(),O.clear(),j.length=0}}};var Zo=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Nn=new Set(Zo);var qo=["none","agent","user"];var wn=new Set(qo);var Mr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Cr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],er=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,s]of Mr)o.style.setProperty(n,e.tokens[s]);for(let[n,s,a]of Cr){let c=e.tokens[a]??"";o.style.setProperty(n,c),o.style.setProperty(s,c)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Kt=(e,o)=>{if(er(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var Ur={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},D=(e,o)=>`var(--${e}, var(--oc-${Ur[e]}, ${o}))`,_e=D("surface-background","transparent"),tt=D("surface-elevated","transparent"),ke=D("surface-elevated-foreground","inherit"),se=D("surface-foreground","inherit"),X=D("surface-muted-foreground","gray"),yr=D("surface-muted","transparent"),he=D("interactive-border","currentColor"),oe=D("interactive-hover","transparent"),Ae=D("interactive-active","transparent"),Wt=D("interactive-selection","transparent"),jt=D("interactive-selection-foreground","inherit"),ue=D("primary","currentColor"),Jt=D("primary-text","inherit"),Yt=D("error-text","inherit"),Nr=D("font-sans","inherit"),Qt=D("font-mono","monospace"),nr=D("radius","9px"),Zt=`calc(${nr} - 2px)`,tr=`calc(${nr} - 4px)`,V=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,or=`background-image: linear-gradient(${oe}, ${oe});`,qt=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,eo="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",rr="box-shadow: var(--oc-sdk-lit);",to=`inset 0 0.5px 0 0 ${V(se,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,Lr=`
:root {
  --oc-sdk-edge: ${V(se,16)};
  --oc-sdk-field-bg: ${tt};
  --oc-sdk-raised-bg: ${_e};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${V(se,14)};
  --oc-sdk-field-bg: ${V(_e,50,tt)};
  --oc-sdk-raised-bg: ${tt};
  --oc-sdk-field-lift: ${to};
  --oc-sdk-raised-lift: ${to};
  --oc-sdk-lit: ${to};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,et=(e)=>{let o=D(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${D(`${e}-text`,"inherit")}; }`},i=(e)=>`calc(${e}rem / 14)`,wr=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${i(8)}; height: ${i(32)}; padding: 0 ${i(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${i(6)}; height: ${i(28)}; padding: 0 ${i(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${i(4)}; height: ${i(24)}; padding: 0 ${i(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${i(14)}; height: ${i(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${i(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${i(32)}; padding: 0 ${i(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${i(8)} ${i(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${i(34)}; padding-right: ${i(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${i(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${i(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${i(24)}; height: ${i(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${i(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${i(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${i(28)}; padding: 0 ${i(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${i(2)}; min-width: ${i(160)}; max-width: calc(100vw - ${i(16)}); max-height: min(${i(320)}, calc(100vh - ${i(16)})); overflow: auto; padding: ${i(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${i(2)} ${i(2)} ${i(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${i(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${i(8)}; width: 100%; padding: ${i(6)} ${i(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${i(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${i(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${i(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${i(14)}; height: ${i(14)}; margin-top: ${i(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${i(36)}; height: ${i(20)}; --oc-sdk-thumb-travel: ${i(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${i(2)}; left: ${i(2)}; width: ${i(16)}; height: ${i(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${i(2)}; padding: ${i(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${i(6)}; height: ${i(28)}; padding: 0 ${i(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${i(1)} ${i(6)}; font-size: ${i(11)}; font-weight: 500; line-height: ${i(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${i(8)}; width: 100%; padding: ${i(6)} ${i(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${i(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${i(16)} ${i(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${i(4)}; padding: ${i(40)} ${i(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${i(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${i(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${i(16)}; height: ${i(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${i(12)}; height: ${i(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${i(12)}; padding: ${i(8)} ${i(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${i(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${i(8)}; width: 100%; margin: ${i(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${i(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${i(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${i(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${i(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${i(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${i(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${i(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${i(36)}; height: ${i(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${i(44)}; }
  .oc-sdk-check { min-height: ${i(36)}; padding: ${i(8)} 0; }
}
`,sr=`${Lr}
.oc-sdk { color: ${se}; font-family: ${Nr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${or} }
.oc-sdk-mono { font-family: ${Qt}; }
.oc-sdk-muted { color: ${X}; }
${et("success")}${et("warning")}${et("error")}${et("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ue}; --oc-sdk-tone-text: ${Jt}; }

.oc-sdk-btn { border-radius: ${Zt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${tr}; }
.oc-sdk-btn[data-variant="default"] { color: ${Jt}; background: ${V(ue,10,_e)}; border-color: ${V(ue,12)}; ${rr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${V(ue,16,_e)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${V(ue,22,_e)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${yr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Ae}, ${Ae}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${ke}; ${eo} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Ae}, ${Ae}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${oe}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Ae}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${D("status-error","red")}; color: ${Yt}; background: ${V("var(--oc-sdk-tone)",7,_e)}; border-color: ${V("var(--oc-sdk-tone)",12)}; ${rr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${V("var(--oc-sdk-tone)",9,_e)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${V("var(--oc-sdk-tone)",11,_e)}; box-shadow: none; }

.oc-sdk-field-note { color: ${X}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Yt}; }
.oc-sdk-input { border-radius: ${Zt}; background: var(--oc-sdk-field-bg); color: ${ke}; ${qt("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${X}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${qt(V(se,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${qt(D("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Qt}; }

.oc-sdk-search-icon { color: ${X}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ue}; }
.oc-sdk-search-clear { border-radius: ${tr}; color: ${X}; }
.oc-sdk-search-clear:hover { background: ${oe}; color: ${se}; }

.oc-sdk-trigger { border-radius: ${Zt}; background: var(--oc-sdk-raised-bg); color: ${ke}; ${eo} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${oe}, ${oe}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Ae}, ${Ae}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${X}; }
.oc-sdk-trigger-chevron { color: ${X}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${ke}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${tt}; background-clip: padding-box; color: ${ke}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${oe}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Wt}; color: ${jt}; }
.oc-sdk-option-check { color: ${se}; }
.oc-sdk-option[data-destructive="true"] { color: ${Yt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${V(D("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${X}; }
.oc-sdk-popup-empty { color: ${X}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${he}; border-radius: 4px; color: ${se}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${V(se,60,he)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${he}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${_e}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ue}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${or} }
.oc-sdk-check-desc { color: ${X}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${V(se,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${X}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${se}; }
.oc-sdk-tab[aria-selected="true"] { color: ${jt}; background: ${Wt}; border-color: ${he}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${ke}; background: var(--oc-sdk-raised-bg); ${eo} }
.oc-sdk-tab-count { color: ${X}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${V(se,6)}; color: ${X}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${V("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${oe}; }
.oc-sdk-row[aria-selected="true"] { background: ${Wt}; color: ${jt}; }
.oc-sdk-row-lead { font-family: ${Qt}; color: ${X}; }
.oc-sdk-row-sub { color: ${X}; }
.oc-sdk-row-meta { color: ${X}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${X}; }

.oc-sdk-empty-body { color: ${X}; }

.oc-sdk-spinner { color: ${X}; }
.oc-sdk-spinner-ring { border-color: ${he}; border-top-color: ${ue}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${V("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${X}; }

.oc-sdk-separator { color: ${X}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${V(he,40)}; }

.oc-sdk-progress-label { color: ${X}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${V(se,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ue}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${D("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${D("success-text","inherit")}; }

.oc-sdk-text a { color: ${Jt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${V(he,60)}; }
`,q=`
${Tt}
${wr}
${sr}`;var ir="oc-sdk-ui-style";var ee=(e)=>{let o=document.getElementById(ir);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}St(document);let n=document.createElement("style");n.id=ir,n.textContent=e,document.head.appendChild(n)},te=(e,o)=>{let n=document.createElement(e);if(o)n.className=o;return n};var de=(e,o)=>{let n=o??"";if(e.textContent!==n)e.textContent=n},Oe=(e,o,n)=>{if(n===void 0||n===null||n==="")e.removeAttribute(o);else if(e.getAttribute(o)!==n)e.setAttribute(o,n)};var oo=(e,o)=>{Oe(e,"data-tone",o&&o!=="neutral"?o:null)},ro=(e,o)=>{ee(q);let n=o,s=te("span","oc-sdk oc-sdk-badge");e.append(s);let a=()=>{de(s,n.label),oo(s,n.tone)};return a(),{update:(c)=>{n={...n,...c},a()},dispose:()=>{s.remove()}}};var $r="http://www.w3.org/2000/svg";function R(e,o,n){let s=document.createElement(e);if(o)s.className=o;if(n!==void 0)s.textContent=n;return s}function W(e,o={},n){let s=document.createElementNS($r,e);for(let[a,c]of Object.entries(o))s.setAttribute(a,String(c));if(n)s.setAttribute("class",n);return s}function it(e,o,n=""){let s=R("div","viz-head"),a=R("div","viz-title",o),c=R("div","viz-head-value",n);return s.append(a,c),e.append(s),{el:s,setValue(l){c.textContent=l}}}function at(e,o,n){let s=R("div","viz-alert");if(ro(s,{label:o,tone:"warning"}),n)s.append(R("div","viz-alert-detail",n));e.append(s)}function Ee(e,o){let n=R("div","viz-control"),s=R("div","viz-control-top"),a=R("span",void 0,o.label),c=R("b",void 0,o.format(o.value));s.append(a,c);let l=document.createElement("input");return l.type="range",l.className="viz-range",l.min=String(o.min),l.max=String(o.max),l.step=String(o.step),l.value=String(o.value),l.setAttribute("aria-label",o.label),l.addEventListener("input",()=>{let T=Number(l.value);c.textContent=o.format(T),o.onInput(T)}),n.append(s,l),e.append(n),{input:l,setValue(T){l.value=String(T),c.textContent=o.format(T)}}}var so=!1;function ct(){if(so||document.getElementById("viz-style")){so=!0;return}let e=document.createElement("style");e.id="viz-style",e.textContent=Hr,document.head.append(e),so=!0}var Hr=`
:root {
  --viz-border: var(--interactive-border, var(--oc-border, color-mix(in srgb, currentColor 22%, transparent)));
  --viz-fg: var(--surface-foreground, var(--oc-fg, inherit));
  --viz-muted: var(--surface-muted-foreground, var(--oc-muted, #71717a));
  --viz-bg: var(--surface-background, var(--oc-bg, transparent));
  --viz-elevated: var(--surface-elevated, var(--oc-elevated, transparent));
  --viz-hover: var(--interactive-hover, var(--oc-hover, transparent));
  --viz-accent: var(--primary, var(--oc-primary, #3b82f6));
  --viz-c1: var(--chart-1, var(--primary, #3b82f6));
  --viz-c2: var(--chart-2, var(--status-success, #16a34a));
  --viz-c3: var(--chart-3, var(--status-warning, #d97706));
  --viz-c4: var(--chart-4, var(--status-info, #0284c7));
  --viz-c5: var(--chart-5, var(--status-error, #dc2626));
  --viz-c6: var(--chart-6, #8b5cf6);
}

#root {
  box-sizing: border-box;
  padding: 12px;
  color: var(--viz-fg);
  font-family: var(--font-sans, inherit);
  font-size: 0.875rem;
  line-height: 1.45;
  background: transparent;
}

#root *,
#root *::before,
#root *::after {
  box-sizing: border-box;
}

.viz-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin: 0 0 8px;
  min-height: 18px;
}

.viz-title {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.viz-head-value {
  flex: none;
  color: var(--viz-muted);
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.viz-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 14px;
  margin: 0 0 6px;
  color: var(--viz-muted);
  font-size: 0.75rem;
}

.viz-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}

.viz-legend-item span:last-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.viz-dot {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
}

.viz-dot-1 { background: var(--viz-c1); }
.viz-dot-2 { background: var(--viz-c2); }
.viz-dot-3 { background: var(--viz-c3); }
.viz-dot-4 { background: var(--viz-c4); }
.viz-dot-5 { background: var(--viz-c5); }
.viz-dot-6 { background: var(--viz-c6); }

.viz-chart {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.viz-axis {
  fill: var(--viz-muted);
  font-family: var(--font-sans, inherit);
  font-size: 10px;
  font-variant-numeric: tabular-nums;
}

.viz-grid {
  stroke: var(--viz-border);
  stroke-width: 1;
  opacity: 0.45;
}

.viz-axis-line {
  stroke: var(--viz-border);
  stroke-width: 1;
  opacity: 0.9;
}

.viz-stroke-1 { stroke: var(--viz-c1); }
.viz-stroke-2 { stroke: var(--viz-c2); }
.viz-stroke-3 { stroke: var(--viz-c3); }
.viz-stroke-4 { stroke: var(--viz-c4); }
.viz-stroke-5 { stroke: var(--viz-c5); }
.viz-stroke-6 { stroke: var(--viz-c6); }

.viz-fill-1 { fill: var(--viz-c1); }
.viz-fill-2 { fill: var(--viz-c2); }
.viz-fill-3 { fill: var(--viz-c3); }
.viz-fill-4 { fill: var(--viz-c4); }
.viz-fill-5 { fill: var(--viz-c5); }
.viz-fill-6 { fill: var(--viz-c6); }

.viz-line {
  fill: none;
  stroke-width: 1.8;
  stroke-linejoin: round;
  stroke-linecap: round;
}

.viz-area {
  stroke: none;
  fill-opacity: 0.15;
}

.viz-bar {
  stroke: none;
}

.viz-dot-point {
  stroke: var(--viz-bg);
  stroke-width: 1;
}

.viz-table-wrap {
  margin-top: 10px;
  padding-top: 6px;
  border-top: 1px solid var(--viz-border);
  overflow-x: auto;
  max-width: 100%;
}

.viz-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.viz-table th,
.viz-table td {
  padding: 3px 8px;
  border-bottom: 1px solid color-mix(in srgb, var(--viz-border) 55%, transparent);
  text-align: right;
}

.viz-table thead th {
  color: var(--viz-muted);
  font-weight: 500;
}

.viz-table th:first-child,
.viz-table td:first-child {
  position: sticky;
  left: 0;
  z-index: 1;
  max-width: 130px;
  overflow: hidden;
  text-overflow: ellipsis;
  background: var(--viz-bg);
  text-align: left;
}

.viz-table tbody th {
  font-weight: 500;
  color: var(--viz-fg);
}

.viz-table tbody tr:last-child th,
.viz-table tbody tr:last-child td {
  border-bottom: 0;
}

.viz-null {
  color: var(--viz-muted);
  opacity: 0.6;
}

.viz-alert {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 2px 0 8px;
  padding: 8px 10px;
  border: 1px solid var(--viz-border);
  border-radius: 8px;
}

.viz-alert-detail {
  max-width: 100%;
  color: var(--viz-muted);
  font-family: var(--font-mono, monospace);
  font-size: 0.7rem;
  overflow-wrap: anywhere;
}

.viz-control {
  margin: 7px 0;
}

.viz-control-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 2px;
  color: var(--viz-muted);
  font-size: 0.75rem;
}

.viz-control-top b {
  color: var(--viz-fg);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.viz-range {
  width: 100%;
  height: 18px;
  margin: 0;
  background: transparent;
  accent-color: var(--viz-accent);
  cursor: pointer;
}

.viz-btn {
  font: inherit;
  font-size: 0.75rem;
  line-height: 1;
  padding: 6px 10px;
  border: 1px solid var(--viz-border);
  border-radius: 6px;
  background: var(--viz-elevated);
  color: var(--viz-fg);
  cursor: pointer;
}

.viz-btn:hover {
  background: var(--viz-hover);
}

.viz-btn:focus-visible {
  outline: 2px solid var(--viz-accent);
  outline-offset: 2px;
}

.viz-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.viz-sim-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: 16px;
  align-items: start;
}

.viz-art {
  min-width: 0;
}

.viz-art svg {
  display: block;
  width: 100%;
  height: auto;
  max-height: 220px;
  margin: 0 auto;
}

.viz-square {
  max-width: 220px;
}

.viz-readout {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 0 0 2px;
}

.viz-readout-label {
  color: var(--viz-muted);
  font-size: 0.75rem;
}

.viz-readout-value {
  font-size: 1.3rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}

.viz-prop {
  display: grid;
  gap: 6px;
  margin-top: 10px;
}

.viz-prop-row {
  display: grid;
  grid-template-columns: 74px minmax(0, 1fr) 48px;
  align-items: center;
  gap: 8px;
  color: var(--viz-muted);
  font-size: 0.72rem;
}

.viz-prop-row b {
  color: var(--viz-fg);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.viz-track {
  height: 6px;
  border-radius: 3px;
  background: color-mix(in srgb, var(--viz-border) 55%, transparent);
  overflow: hidden;
}

.viz-track-fill {
  height: 100%;
  border-radius: 3px;
  background: var(--viz-accent);
  transition: width 0.1s linear;
}

.viz-track-fill.is-negative {
  background: var(--status-warning, #d97706);
}

.viz-canvas-wrap {
  width: 100%;
  border: 1px solid var(--viz-border);
  border-radius: 8px;
  background: var(--viz-bg);
  overflow: hidden;
}

.viz-canvas {
  display: block;
  width: 100%;
  height: 190px;
}

.viz-sliders {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 16px;
  margin-top: 2px;
}

.viz-stat {
  margin-top: 8px;
}

.viz-stat-number {
  font-size: 1.55rem;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
}

.viz-stat-caption {
  margin-top: 2px;
  color: var(--viz-muted);
  font-size: 0.75rem;
}

.viz-circle {
  fill: none;
  stroke: var(--viz-border);
  stroke-width: 1;
  opacity: 0.8;
}

.viz-angle-line {
  stroke: var(--viz-accent);
  stroke-width: 2;
  stroke-linecap: round;
  fill: none;
}

.viz-angle-arc {
  fill: none;
  stroke: var(--viz-accent);
  stroke-width: 1.5;
  opacity: 0.8;
}

.viz-angle-point {
  fill: var(--viz-accent);
}

.viz-fill-accent {
  fill: var(--viz-accent);
}

.viz-stroke-accent {
  stroke: var(--viz-accent);
}

.viz-diagram {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

.viz-node {
  fill: var(--viz-elevated);
  stroke: var(--viz-border);
  stroke-width: 1;
}

.viz-node-label {
  fill: var(--viz-fg);
  font-family: var(--font-sans, inherit);
  font-size: 11px;
  font-weight: 500;
}

.viz-edge {
  stroke: var(--viz-muted);
  stroke-width: 1.2;
  fill: none;
}

.viz-arrow-head {
  fill: var(--viz-fg);
  opacity: 0.85;
}

.viz-edge-pill {
  fill: var(--viz-bg);
}

.viz-edge-label {
  fill: var(--viz-muted);
  font-family: var(--font-sans, inherit);
  font-size: 10px;
}

.viz-note {
  margin: 4px 0 0;
  color: var(--viz-muted);
  font-size: 0.72rem;
}

@media (max-width: 520px) {
  .viz-sim-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }

  .viz-sliders {
    grid-template-columns: minmax(0, 1fr);
  }
}
`;function ar(e,o){let n=0,s=()=>{n=0;let a=Math.ceil(e.getBoundingClientRect().height);if(a>0)o.setHeight(a).catch(()=>{})};new ResizeObserver(()=>{if(n!==0)cancelAnimationFrame(n);n=requestAnimationFrame(s)}).observe(e),requestAnimationFrame(s)}function cr(e,o){if(typeof e!=="string"||e.trim()==="")return{ok:!1,name:o,message:"is missing",preview:"(empty)"};try{return{ok:!0,value:JSON.parse(e)}}catch{return{ok:!1,name:o,message:"is not valid JSON",preview:e.slice(0,80)}}}function lr(e){if(e&&typeof e==="object"&&!Array.isArray(e))return e;return null}function dr(e,o=""){return typeof e==="string"?e:o}function lt(e){if(typeof e==="number"&&Number.isFinite(e))return e;if(typeof e==="string"&&e.trim()!==""){let o=Number(e);if(Number.isFinite(o))return o}return null}function dt(e,o,n){return Math.min(n,Math.max(o,e))}function pr(e,o){if(e.length<=o)return e;return`${e.slice(0,Math.max(1,o-1))}…`}var Xr=new Intl.NumberFormat(void 0,{maximumFractionDigits:2}),Vr=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),zr=new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:0});function pt(e){if(!Number.isFinite(e))return"—";return Xr.format(e)}function ur(e){if(!Number.isFinite(e))return"—";return Vr.format(e)}function Ce(e){if(!Number.isFinite(e))return"—";return zr.format(e)}var io=["cosine","spirograph","compound-interest"];function _r(e){return io.includes(e)}function Er(e){return Math.cos(e*Math.PI/180)}function Le(e,o,n,s){let a=o-n,c=n===0?0:a/n;return{x:a*Math.cos(e)+s*Math.cos(c*e),y:a*Math.sin(e)-s*Math.sin(c*e)}}function Fr(e,o){let n=Math.abs(e),s=Math.abs(o);while(s>0.000000001){let a=n%s;n=s,s=a}return n||1}function Ue(e,o){let n=Math.max(1,Math.round(Math.abs(e))),s=Math.max(1,Math.round(Math.abs(o))),a=s/Fr(n,s);return 2*Math.PI*dt(a,1,60)}function Tr(e,o,n,s,a){let c=Math.max(2,Math.floor(a)),l=[];for(let T=0;T<=c;T+=1)l.push(Le(e*T/c,o,n,s));return l}function Sr(e,o,n){let s=Math.max(1,Math.round(n)),a=Math.max(0,o)/100,c=[];for(let l=0;l<=s;l+=1)c.push(e*Math.pow(1+a,l));return c}function Br(e,o,n,s,a){let c=dt(e??a,o,n),l=o+Math.round((c-o)/s)*s;return dt(Number(l.toFixed(6)),o,n)}function Te(e,o,n,s,a,c){return Br(lt(e[o]),n,s,a,c)}function Kr(e){let o=e.clientWidth-24;return Math.max(240,Math.floor(o>0?o:600))}function we(e,o){for(let n of o){let s=lt(e[n]);if(s!==null)return s}return null}function ao(){let e=getComputedStyle(document.documentElement);return e.getPropertyValue("--primary").trim()||e.getPropertyValue("--oc-primary").trim()||"#3b82f6"}function Wr(e){let c=W("svg",{viewBox:"0 0 200 200",role:"img","aria-label":`Angle of ${Math.round(e)} degrees on a unit circle`},"viz-chart viz-square");c.append(W("circle",{cx:100,cy:100,r:72},"viz-circle")),c.append(W("line",{x1:22,y1:100,x2:178,y2:100},"viz-axis-line")),c.append(W("line",{x1:100,y1:22,x2:100,y2:178},"viz-axis-line"));let l=e*Math.PI/180,T=100+72*Math.cos(l),L=100-72*Math.sin(l);if(c.append(W("line",{x1:100,y1:100,x2:172,y2:100},"viz-angle-line")),c.append(W("line",{x1:100,y1:100,x2:T,y2:L},"viz-angle-line")),e>0.5){let H=100+30*Math.cos(l),v=100-30*Math.sin(l);c.append(W("path",{d:`M 130 100 A 30 30 0 0 0 ${H} ${v}`},"viz-angle-arc"));let I=100+44*Math.cos(l/2),B=100-44*Math.sin(l/2),G=W("text",{x:I,y:B+3,"text-anchor":"middle"},"viz-axis");G.textContent=`${Math.round(e)}°`,c.append(G)}return c.append(W("circle",{cx:T,cy:L,r:3.2},"viz-angle-point")),c}function jr(e,o){let n=Te(o,"angle",0,180,1,25),s=it(e,"Cosine",""),a=R("div","viz-sim-grid"),c=R("div","viz-art"),l=R("div","viz-sim-side"),T=R("div","viz-readout"),L=R("span","viz-readout-label","cos θ"),w=R("strong","viz-readout-value","");T.append(L,w),l.append(T),Ee(l,{label:"Angle",min:0,max:180,step:1,value:n,format:(F)=>`${Math.round(F)}°`,onInput:(F)=>j(F)});let H=R("div","viz-prop"),v=R("div","viz-track-fill"),I=R("div","viz-track-fill"),B=R("b",void 0,"1.00"),G=R("b",void 0,""),O=(F,k,Q)=>{let K=R("div","viz-prop-row"),b=R("div","viz-track");return b.append(k),K.append(R("span",void 0,F),b,Q),K};v.style.width="100%",H.append(O("hypotenuse",v,B),O("adjacent",I,G)),l.append(H),a.append(c,l),e.append(a);function j(F){let k=Er(F);s.setValue(`${Math.round(F)}°`),w.textContent=k.toFixed(2),c.replaceChildren(Wr(F)),I.style.width=`${Math.abs(k)*100}%`,I.classList.toggle("is-negative",k<0),G.textContent=k.toFixed(2)}j(n)}function Jr(e,o){let n=Te({...o,ring:we(o,["ring","R","ringRadius"])},"ring",10,120,1,93),s=Te({...o,rolling:we(o,["rolling","r","rollingRadius"])},"rolling",5,60,1,36),a=Te({...o,pen:we(o,["pen","d","penDistance"])},"pen",0,90,1,88),c=Te({...o,speed:we(o,["speed"])},"speed",0,100,1,60),l=n,T=s,L=a,w=c,H=it(e,"Spirograph",`${l} / ${T} / ${L}`),v=R("div","viz-canvas-wrap"),I=document.createElement("canvas");I.className="viz-canvas",v.append(I),e.append(v);let B=R("div","viz-row"),G=R("button","viz-btn","Pause");G.type="button";let O=R("button","viz-btn","Restart");O.type="button",B.append(G,O),e.append(B);let j=R("div","viz-sliders");e.append(j);let F=190,k=!0,Q=!1,K=0,b=0,M=Ue(n,s)*0.12,re=M,J=null,ce=ao(),pe=0;function Y(){let S=Math.max(120,Math.floor(v.clientWidth||320)),m=F,z=Math.min(2,window.devicePixelRatio||1);if(I.width!==Math.round(S*z)||I.height!==Math.round(m*z))I.width=Math.round(S*z),I.height=Math.round(m*z);let x=I.getContext("2d");if(!x)return null;x.setTransform(z,0,0,z,0,0);let fe=Math.max(1,Math.abs(l-T)+L),N=(Math.min(S,m)/2-14)/fe,y=S/2,g=m/2;return{ctx:x,width:S,height:m,project:(ie)=>({x:y+ie.x*N,y:g+ie.y*N})}}function E(S){let m=Y();if(!m)return;let{ctx:z,width:x,height:fe,project:N}=m;if(z.clearRect(0,0,x,fe),S<=0.0001){J=N(Le(0,l,T,L)),re=0;return}let y=Math.min(30000,Math.max(2,Math.ceil(S*60))),g=Tr(S,l,T,L,y);z.strokeStyle=ce,z.lineWidth=1.3,z.lineJoin="round",z.lineCap="round",z.beginPath();for(let[Pe,ye]of g.entries()){let xe=N(ye);if(Pe===0)z.moveTo(xe.x,xe.y);else z.lineTo(xe.x,xe.y)}z.stroke();let ie=g[g.length-1];J=ie?N(ie):null,re=S}function u(S){if(!k)return;let m=Y();if(!m){K=requestAnimationFrame(u);return}let z=b===0?0.016666666666666666:Math.min(0.05,(S-b)/1000);b=S,M+=z*(w/100)*8;let x=Ue(l,T);if(M>=x)M=0,re=0,J=null,m.ctx.clearRect(0,0,m.width,m.height);let fe=m.project(Le(M,l,T,L));if(J){let N=Math.max(0,M-re),y=Math.min(10,Math.max(1,Math.ceil(N/0.08)));m.ctx.strokeStyle=ce,m.ctx.lineWidth=1.3,m.ctx.lineCap="round",m.ctx.beginPath(),m.ctx.moveTo(J.x,J.y);for(let g=1;g<=y;g+=1){let ie=m.project(Le(re+N*g/y,l,T,L));m.ctx.lineTo(ie.x,ie.y)}m.ctx.stroke()}J=fe,re=M,K=requestAnimationFrame(u)}function ne(){if(K!==0)return;b=0,K=requestAnimationFrame(u)}function Se(){if(K!==0)cancelAnimationFrame(K);K=0,b=0}function me(S){if(k=S,G.textContent=S?"Pause":"Resume",S)Q=!1,E(M),ne();else Se(),Q=!1}function Re(){if(H.setValue(`${l} / ${T} / ${L}`),M=0,re=0,J=null,k){let S=Y();if(S)S.ctx.clearRect(0,0,S.width,S.height)}else Q=!0,E(Ue(l,T))}G.addEventListener("click",()=>{me(!k)}),O.addEventListener("click",()=>{if(M=0,re=0,J=null,Q=!1,ce=ao(),!k)k=!0,G.textContent="Pause";let S=Y();if(S)S.ctx.clearRect(0,0,S.width,S.height);ne()}),Ee(j,{label:"Ring radius",min:10,max:120,step:1,value:n,format:(S)=>`${Math.round(S)}`,onInput:(S)=>{l=S,Re()}}),Ee(j,{label:"Rolling radius",min:5,max:60,step:1,value:s,format:(S)=>`${Math.round(S)}`,onInput:(S)=>{T=S,Re()}}),Ee(j,{label:"Pen distance",min:0,max:90,step:1,value:a,format:(S)=>`${Math.round(S)}`,onInput:(S)=>{L=S,Re()}}),Ee(j,{label:"Speed",min:0,max:100,step:1,value:c,format:(S)=>`${Math.round(S)}%`,onInput:(S)=>{w=S}}),pe=v.clientWidth;let Z=new ResizeObserver(()=>{let S=v.clientWidth;if(!S||Math.abs(S-pe)<1)return;if(pe=S,M=0,re=0,J=null,k){let m=Y();if(m)m.ctx.clearRect(0,0,m.width,m.height)}else E(Q?Ue(l,T):M)});return Z.observe(v),E(M),ne(),{refresh(){if(ce=ao(),k)E(M);else E(Q?Ue(l,T):M)},dispose(){k=!1,Se(),Z.disconnect()}}}function Yr(e,o,n){let s=Kr(e),a=148,c=54,l=12,T=10,L=22,w=Math.max(10,s-54-12),H=Math.max(10,116),v=Math.min(...o),I=Math.max(...o);if(I-v<0.000000001){let b=Math.abs(v)*0.02||1;v-=b,I+=b}else{let b=(I-v)*0.08;v-=b,I+=b}v=Math.max(0,v);let B=(b)=>54+b*w/Math.max(1,n),G=(b)=>10+(1-(b-v)/(I-v||1))*H,O=W("svg",{viewBox:`0 0 ${s} 148`,width:s,height:148,role:"img","aria-label":`Balance over ${n} years`},"viz-chart");for(let b of[0.25,0.5,0.75])O.append(W("line",{x1:54,x2:54+w,y1:10+H*b,y2:10+H*b},"viz-grid"));let j=W("text",{x:46,y:14,"text-anchor":"end"},"viz-axis");j.textContent=Ce(I);let F=W("text",{x:46,y:10+H+4,"text-anchor":"end"},"viz-axis");F.textContent=Ce(v),O.append(j,F);let k=o.map((b,M)=>({x:B(M),y:G(b)}));if(k.length>=2){let b=[...k.map((M)=>`${M.x},${M.y}`),`${k[k.length-1]?.x??54+w},${10+H}`,`${k[0]?.x??54},${10+H}`].join(" ");O.append(W("polygon",{points:b},"viz-area viz-fill-accent")),O.append(W("polyline",{points:k.map((M)=>`${M.x},${M.y}`).join(" ")},"viz-line viz-stroke-accent"))}let Q=W("text",{x:54,y:142,"text-anchor":"start"},"viz-axis");Q.textContent="0";let K=W("text",{x:54+w,y:142,"text-anchor":"end"},"viz-axis");K.textContent=`${n} yr`,O.append(Q,K),e.append(O)}function Qr(e,o){let n=Te(o,"principal",100,1e5,100,5000),s=Te({...o,rate:we(o,["rate","ratePercent","interestRate"])},"rate",0,20,0.5,7),a=Te(o,"years",1,50,1,10),c=n,l=s,T=a,L=it(e,"Compound interest",""),w=R("div","viz-chart-wrap");e.append(w);let H=R("div","viz-stat"),v=R("div","viz-stat-number",""),I=R("div","viz-stat-caption","");H.append(v,I),e.append(H);let B=R("div","viz-sliders");e.append(B);function G(){let O=Sr(c,l,T),j=O[O.length-1]??c;L.setValue(`${pt(l)}% / yr`),w.replaceChildren(),Yr(w,O,Math.round(T)),v.textContent=Ce(j),I.textContent=`balance after ${Math.round(T)} years · ${Ce(c)} invested`,I.title=`${ur(Math.round(T))} years at ${pt(l)}%`}Ee(B,{label:"Principal",min:100,max:1e5,step:100,value:n,format:(O)=>Ce(O),onInput:(O)=>{c=O,G()}}),Ee(B,{label:"Yearly rate",min:0,max:20,step:0.5,value:s,format:(O)=>`${pt(O)}%`,onInput:(O)=>{l=O,G()}}),Ee(B,{label:"Years",min:1,max:50,step:1,value:a,format:(O)=>`${Math.round(O)} yr`,onInput:(O)=>{T=O,G()}}),G()}function fr(e,o){ct(),e.replaceChildren();let n=dr(o.kind).trim().toLowerCase();if(!n||!_r(n))return at(e,n?`Unknown simulation "${pr(n,24)}"`:"Simulation kind is missing",`Use one of: ${io.join(", ")}.`),null;let s={};if(typeof o.params==="string"&&o.params.trim()!==""){let a=cr(o.params,"params");if(!a.ok)return at(e,`Could not read ${a.name}`,`${a.name} ${a.message}: ${a.preview}`),null;let c=lr(a.value);if(!c)return at(e,"Invalid params","params must be a JSON object of slider seeds"),null;s=c}if(n==="cosine")return jr(e,s),{refresh(){},dispose(){}};if(n==="spirograph")return Jr(e,s);return Qr(e,s),{refresh(){},dispose(){}}}var co=Bt(),ut=document.querySelector("#root");if(ut){ut.style.padding="12px",ct();let e=null;co.onReady((o)=>{Kt(o,document.documentElement),e?.refresh()}),co.onBlock((o)=>{e?.dispose(),e=fr(ut,o.args)}),ar(ut,co)}})();
