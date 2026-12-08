(()=>{var F="openchamber.sdk",B=1;var wt=`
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
`;function Nt(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(s)=>{let i=s.target===e?o:s.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let a=r.get(i);if(a!==void 0)clearTimeout(a);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var jn=`(${Nt.toString()})(document);`;var Lt=128,Pt=65536;var rt=128;var st=65536;var Dt=8000,Gt=192000,$t=120000;var Do=(e)=>{let o=[],r=0,s=0;return{push:(i)=>{o.push(i),s+=i.length;while(s-r>e&&o.length>1){let a=o.shift();s-=a?.length??0,r=0}},pull:(i)=>{let a=0;while(a<i.length&&o.length>0){let E=o[0],l=Math.min(i.length-a,E.length-r);if(i.set(E.subarray(r,r+l),a),a+=l,r+=l,r>=E.length)o.shift(),s-=E.length,r=0}i.fill(0,a)},clear:()=>{o.length=0,r=0,s=0},get size(){return s-r}}};var Ho=/^[a-z][a-z0-9-]{0,39}$/;var Go=(e)=>Object(e)===e&&!Array.isArray(e),Xt=(e,o)=>Object.keys(e).every((r)=>o.includes(r)),$o=(e)=>String(e)===e&&e.length>=1&&e.length<=60,Xo=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Vo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let r of e){if(!Go(r)||!Ho.test(r.id)||!$o(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(o.has(r.id))return!1;if(o.add(r.id),r.kind==="button"){if(!Xt(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!Xt(r,["kind","id","label","value","options","disabled"]))return!1;if(!Xo(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let s=new Set;for(let i of r.options){if(!Go(i)||!Xt(i,["value","label"])||!Xo(i.value)||!$o(i.label)||s.has(i.value))return!1;s.add(i.value)}if(!s.has(r.value))return!1}return!0};var zo=["{id}","{segment}","{segments+}"];var $r=new Set(zo);var Fo=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var zr=new Set(Fo);var it=20000000,at=256;var Ht=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,Bo=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==o.bytes[r])return!1;return!0};var Ko=/^[A-Za-z0-9_-]{1,80}$/;var Wo=["left","right","top","bottom"];var jo=(e,o=0,r={remaining:16000})=>{if(--r.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of s)if(!jo(i,o+1,r))return!1;return!0},Vt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(Vt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(Vt)}return String(e)===e||Number.isFinite(e)},zt=(e)=>{try{if(String(e.id)!==e.id||!Ko.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Wo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!jo(e.data)||!Vt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var Yo=/^[0-9a-f]{7,64}$/i,Jo=(e)=>Yo.test(e),Ft=255,Qo=(e,o,r)=>({openCommit:(s)=>Jo(s)?e({channel:F,v:B,type:"open-commit",id:o(),payload:{sha:s}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let i=s.trim();if(!i||i.length>Ft)return r(`Base must contain 1 to ${Ft} characters.`);return e({channel:F,v:B,type:"open-walkthrough",id:o(),payload:{base:i}})}});var Kt=2000;var qo=["file","directory","other","missing"],Wt=(e)=>Boolean(e&&"sessionId"in e),jt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var ct=500,lt=32000,en=16000,tn=128,on=200,nn=2000,rn=16000,sn=80,an=200,cn=16000;var ln=2000;var Yt=20000,dt=1024,ut=2000000;var pt=64000,_t=8000,Jt=4000;var Qt=960000;var dn=999,un=1e4,Qe=500,pn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],_n=["stopped","starting","ready","failed"],Qn=new Set(pn),En=(e)=>Qn.has(e),fn=(e)=>e&&En(e)?e:"HOST_REJECTED",He=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(He);if(Object(e)===e)return Object.values(e).every(He);return!1},Tn=(e)=>He(e)&&JSON.stringify(e).length<=cn,Zo=(e)=>e?.trim().slice(0,an)??"",Ve=(e)=>{let o=e.id.trim().slice(0,tn),r=e.title.trim().slice(0,on),s=e.url.trim().slice(0,nn),i=e.text?.trim().slice(0,rn),a=e.author?.trim().slice(0,sn),E=e.kind==="pull"?"pull":"issue",l={providerId:e.providerId.trim(),id:o,title:r||o,url:s,kind:E};if(i)l.text=i;if(a)l.author=a;if(E==="pull"){let h=Zo(e.branches?.head),T=Zo(e.branches?.base);if(h&&T)l.branches={head:h,base:T}}if(Tn(e.data))l.data=e.data;return l},Zt=(e)=>{let o=Ve(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},qt=(e)=>{let o={text:e.text.trim().slice(0,en)};if(e.send)o.send=!0;return o},eo=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(dn,Math.max(0,Math.round(e)))},to=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(un,Math.max(0,Math.ceil(e)))};var ze=(e)=>e.length>0&&e.length<=dt&&!e.includes("\x00")&&!e.includes("\\");var Et=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>ln)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Zn=new Set(_n),oo=(e)=>Boolean(e&&"status"in e&&Zn.has(String(e.status))&&!("body"in e)),ft=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),no=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),ro=(e)=>Boolean(e&&"written"in e&&e.written===!0),so=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),qn=new Set(qo),io=(e)=>Boolean(e&&"kind"in e&&"size"in e&&qn.has(String(e.kind))&&Number.isFinite(e.size)),ao=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),er=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),tr=(e)=>Object(e)===e?e:null,Bt=(e)=>String(e)===e&&e.length>0,or=(e)=>{if(!Bt(e.id))return null;if(e.ok===!0){let o={channel:F,v:B,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&Bt(e.error))return{channel:F,v:B,type:"result",id:e.id,ok:!1,error:e.error,code:fn(Bt(e.code)?e.code:void 0)};return null},co=(e)=>{let o=tr(e);if(!o||o.channel!==F||o.v!==B)return null;if(o.type==="result")return or(o);if(!er.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Sn=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),nr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class k extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var mn=()=>Promise.reject(new k("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),Tt=()=>Promise.reject(new k("BAD_PATH",`File path must be 1 to ${dt} characters without NUL or backslash.`)),St=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new k("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},D=(e)=>(e.value+=1,`oc-${e.value}`),lo=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new k("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((t)=>t===o.parent),s=e.requestTimeoutMs??Yt,i=new Set,a=new Set,E=new Set,l=new Set,h=new Set,T=new Set,S=new Set,A=new Set,U=new Set,V=new Set,G=new Set,b=new Set,C=[],v=null,y=null,N=new Set,H=new Set,g=null,w=null,se=!1,ie=new Map,oe=new Map,te=new Map,le=!1,I={value:0},M=null,ge=null,be=!1,Ae=!1,Ye=null,fe=null,Ge=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},de=(t)=>{o.parent.postMessage(t,"*")},tt=()=>{if(le||o.parent===o||b.size===0||M?.features?.lateGenerateResults!==!0)return;de({channel:F,v:B,type:"generate-late-listen"})},W=(t,n)=>{for(let p of t)try{p(n)}catch(f){console.error(f)}},$e=(t)=>{if(!(t instanceof MessageEvent))return;if(!r(t.source))return;let n=co(t.data);if(!n)return;if(n.type==="workspace"){let f=oe.get(n.payload.subscriptionId);if(f)W([f],n.payload.snapshot);return}if(n.type==="shells"){let f=te.get(n.payload.subscriptionId);if(f)W([f],n.payload.snapshot);return}if(n.type==="microphone-audio"){fe?.queue.push(n.payload.samples);return}if(n.type==="microphone-ended"){let f=fe;if(!f)return;fe=null,f.release(),W(f.endedListeners,n.payload.reason);return}if(n.type==="ready"){if(M=n.payload,ge=Ge(n.payload.session),W(i,n.payload),W(a,n.payload.directory),W(E,n.payload.session),ge)W(l,ge);if(W(h,n.payload.connection),W(T,n.payload.settings),W(S,n.payload.item),n.payload.block)W(A,n.payload.block);tt();return}if(n.type==="service-event"){W(U,n.payload);return}if(n.type==="generate-late"){if(b.size===0)C.push(n.payload);else W(b,n.payload);return}if(n.type==="directory"){if(M)M={...M,directory:n.payload.directory};W(a,n.payload.directory);return}if(n.type==="session"){if(M)M={...M,session:n.payload.session};if(!n.payload.session)ge=null;else if(ge?.sessionId!==n.payload.session.id)ge=Ge(n.payload.session);W(E,n.payload.session);return}if(n.type==="session-lifecycle"){ge=n.payload,W(l,n.payload);return}if(n.type==="connection"){if(M)M={...M,connection:n.payload.connection};W(h,n.payload.connection);return}if(n.type==="settings"){if(M)M={...M,settings:n.payload.settings};W(T,n.payload.settings);return}if(n.type==="item"){if(M)M={...M,item:n.payload.item};W(S,n.payload.item);return}if(n.type==="status-control-event"){W(V,n.payload);return}if(n.type==="popover-closed"){W(G,n.payload);return}if(n.type==="action"){let f=(R)=>{if(!le)de({channel:F,v:B,type:"action-result",id:n.id,payload:R})},x=y;if(!x){f({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>x(n.payload)).then(()=>f({ok:!0}),(R)=>{let P=(R instanceof Error?R.message:String(R)).trim();f({ok:!1,error:(P||"Action failed.").slice(0,Qe)})});return}if(n.type==="file-open"){let f=n.payload;if(w&&Bo(w,f))return;w=f,W(N,n.payload);return}if(n.type==="file-saved"){W(H,n.payload.version);return}if(n.type==="file-snapshot"){let f=(P)=>{if(!le)de({channel:F,v:B,type:"file-snapshot-result",id:n.id,payload:P})},x=(P)=>f({error:(P.trim()||"Could not read the edited file.").slice(0,Qe)}),R=g;if(!R){x("This extension does not edit files.");return}Promise.resolve().then(()=>R(n.payload.purpose)).then((P)=>{if(Ht(P)>it){x(`The file is over ${it} ${"bytes"in P?"bytes":"characters"}.`);return}if(P.version.length>at){x(`The snapshot version is over ${at} characters.`);return}f({snapshot:"bytes"in P?{bytes:P.bytes,version:P.version}:{content:P.content,version:P.version}})},(P)=>x(P instanceof Error?P.message:String(P)));return}if(n.type==="resolve"){let f=(R)=>{de({channel:F,v:B,type:"resolve-result",id:n.id,payload:R})},x=v;if(!x){f({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>x(n.payload)).then((R)=>f({item:R?Ve(R):null}),(R)=>{let P=(R instanceof Error?R.message:String(R)).trim();f({error:(P||"Command failed.").slice(0,Qe)})});return}let p=ie.get(n.id);if(!p)return;if(clearTimeout(p.timer),ie.delete(n.id),n.ok){p.resolve(n.payload);return}p.reject(new k(n.code,n.error))};o.addEventListener("message",$e),de({channel:F,v:B,type:"hello"});let ae=(t,n=s)=>{if(le||o.parent===o)return Promise.reject(new k("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((p,f)=>{let x=setTimeout(()=>{ie.delete(t.id),f(new k("HOST_TIMEOUT","Host did not answer in time."))},n);ie.set(t.id,{resolve:p,reject:f,timer:x}),de(t)})},c=(t)=>ae(t).then(()=>{return}),d={channel:F,v:B},u=(t)=>{if(!le&&o.parent!==o)de(t)},m=()=>u({...d,type:"file-save"}),O=()=>{if(!le&&o.parent!==o)de({...d,type:"microphone-close",id:D(I)})},X=async()=>{if(fe)throw new k("HOST_REJECTED","The microphone is already open in this frame.");if(M?.features?.microphone!==!0)throw new k("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new k("UNSUPPORTED","This frame has no Web Audio.");let n=new t;if(n.sampleRate<Dt||n.sampleRate>Gt)throw n.close().catch(()=>{return}),new k("UNSUPPORTED",`Audio at ${n.sampleRate} Hz is not supported.`);let p=n.state==="suspended"?n.resume().catch(()=>{return}):void 0,f=Do(Math.round(n.sampleRate/4)),x=n.createScriptProcessor(1024,1,1);x.onaudioprocess=(Z)=>f.pull(Z.outputBuffer.getChannelData(0));let R=n.createMediaStreamDestination();x.connect(R);let P=new Set,Y={queue:f,endedListeners:P,release:()=>{x.onaudioprocess=null,x.disconnect(),f.clear();for(let Z of R.stream.getTracks())Z.stop();n.close().catch(()=>{return})}};fe=Y;try{let Z=await ae({...d,type:"microphone-open",id:D(I),payload:{sampleRate:n.sampleRate}},$t);if(!Z||!("opened"in Z)||Z.opened!==!0)throw new k("HOST_REJECTED","Host did not open the microphone.");if(await p,fe!==Y)throw new k("DISCONNECTED","The microphone closed while it was opening.")}catch(Z){if(fe===Y)fe=null;throw Y.release(),O(),Z}return{stream:R.stream,close:()=>{if(fe!==Y)return;fe=null,Y.release(),O()},onEnded:(Z)=>(P.add(Z),()=>{P.delete(Z)})}},L=(t)=>{if(!Sn(t)||!nr(t))return;t.preventDefault(),m()},z=(t)=>{if(!Sn(t)||t.key!=="Escape"||M?.surface!=="popover"||!M.popover)return;t.preventDefault(),ne(M.popover.id,"escape").catch(()=>{return})},j=()=>{let t=M?.surface==="popover"?M.popover:void 0;if(!t)return;let n=be||Ae;if(Ye===n)return;Ye=n,ve(t.id,n).catch(()=>{return})},ce=()=>{if(M?.surface!=="popover"||be)return;be=!0,j()},Ue=(t)=>{if(M?.surface!=="popover"||t.relatedTarget!==null||!be)return;be=!1,j()},Me=()=>{if(M?.surface!=="popover"||Ae)return;Ae=!0,j()},Re=()=>{if(M?.surface!=="popover"||!Ae)return;Ae=!1,j()},ue=(t,n=1024)=>{if(!t.trim()||t.length>n)throw new k("HOST_REJECTED",`Identity must contain 1 to ${n} characters.`)},Xe=async(t)=>{if(t.kind!=="projects")ue(t.projectId);let n=await ae({...d,type:"workspace-read",id:D(I),payload:t});if(!n||!("kind"in n)||!("state"in n)||n.kind!==t.kind)throw new k("HOST_REJECTED","Host did not return workspace data.");return n},Ne=async(t,n)=>{if(t.kind!=="projects")ue(t.projectId);let p=D(I);oe.set(p,n);try{await c({...d,type:"workspace-subscribe",id:D(I),payload:{subscriptionId:p,query:t}})}catch(f){if(oe.delete(p),!le)de({...d,type:"workspace-unsubscribe",id:D(I),payload:{subscriptionId:p}});throw f}return()=>{if(!oe.delete(p)||le)return;de({...d,type:"workspace-unsubscribe",id:D(I),payload:{subscriptionId:p}})}},xe=async(t,n)=>{if(t.kind==="session")ue(t.sessionId);if(t.kind==="project")ue(t.projectId);let p=D(I);te.set(p,n);try{await c({...d,type:"shells-subscribe",id:D(I),payload:{subscriptionId:p,scope:t}})}catch(f){if(te.delete(p),!le)de({...d,type:"shells-unsubscribe",id:D(I),payload:{subscriptionId:p}});throw f}return()=>{if(!te.delete(p)||le)return;de({...d,type:"shells-unsubscribe",id:D(I),payload:{subscriptionId:p}})}},Q=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>Lt))throw new k("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!He(t.value))throw new k("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>Pt)throw new k("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&M?.features?.deviceStorage!==!0)throw new k("UNSUPPORTED","This host does not support device storage.");let n=await ae({...d,type:"storage",id:D(I),payload:t});if(!n||!("storage"in n)||n.op!==t.op)throw new k("HOST_REJECTED","Host did not return storage data.");return n},ne=(t,n)=>M?.features?.popovers!==!0&&!(M?.surface==="popover"&&M.popover?.id===t)?Promise.reject(new k("UNSUPPORTED","This host does not support popovers.")):c({...d,type:"popover-close",id:D(I),payload:n?{id:t,reason:n}:{id:t}}),ve=(t,n)=>M?.features?.popovers!==!0&&!(M?.surface==="popover"&&M.popover?.id===t)?Promise.reject(new k("UNSUPPORTED","This host does not support popovers.")):c({...d,type:"popover-anchor",id:D(I),payload:{id:t,active:n}});return o.addEventListener("keydown",z,!0),o.addEventListener("pointerover",ce),o.addEventListener("pointermove",ce),o.addEventListener("pointerout",Ue),o.addEventListener("focus",Me),o.addEventListener("blur",Re),{onAction:(t)=>(y=t,()=>{if(y===t)y=null}),listProjects:async()=>{let t=await Xe({kind:"projects"});if(t.kind!=="projects")throw new k("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let n=await Xe({kind:"worktrees",projectId:t});if(n.kind!=="worktrees")throw new k("HOST_REJECTED","Expected worktrees.");return n},listSessions:async(t)=>{let n=await Xe({kind:"sessions",projectId:t});if(n.kind!=="sessions")throw new k("HOST_REJECTED","Expected sessions.");return n},onProjects:(t)=>Ne({kind:"projects"},(n)=>{if(n.kind==="projects")t(n)}),onWorktrees:(t,n)=>Ne({kind:"worktrees",projectId:t},(p)=>{if(p.kind==="worktrees")n(p)}),onSessions:(t,n)=>Ne({kind:"sessions",projectId:t},(p)=>{if(p.kind==="sessions")n(p)}),onRunningShells:(t,n)=>xe(t,n),readShellOutput:async(t,n)=>{ue(t,rt);let p=n?.cursor;if(p!==void 0&&(!Number.isInteger(p)||p<0))throw new k("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let f=n?.tailBytes;if(f!==void 0&&(!Number.isInteger(f)||f<1||f>st))throw new k("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${st}.`);let R=await ae({...d,type:"shell-output",id:D(I),payload:{shellId:t,cursor:p,tailBytes:f}});if(!R||typeof R.output!=="string"||!Number.isFinite(R.cursor))throw new k("HOST_REJECTED","Host did not return shell output.");return R},stopShell:async(t)=>{if(ue(t,rt),(await ae({...d,type:"shell-stop",id:D(I),payload:{shellId:t}}))?.stopped!==!0)throw new k("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{ue(t),await c({...d,type:"open-session",id:D(I),payload:{sessionId:t}})},storage:{get:async(t,n)=>{let p=St(n),f={op:"get",key:t};if(p)f.scope=p;let x=await Q(f);return x.op==="get"&&x.found?x.value:void 0},set:async(t,n,p)=>{let f=St(p),x={op:"set",key:t,value:n};if(f)x.scope=f;await Q(x)},delete:async(t,n)=>{let p=St(n),f={op:"delete",key:t};if(p)f.scope=p;await Q(f)},keys:async(t)=>{let n=St(t),p={op:"keys"};if(n)p.scope=n;let f=await Q(p);if(f.op!=="keys")throw new k("HOST_REJECTED","Expected storage keys.");return f.keys}},onReady:(t)=>{if(i.add(t),M)t(M);return()=>{i.delete(t)}},onDirectory:(t)=>{if(a.add(t),M)t(M.directory);return()=>{a.delete(t)}},onSession:(t)=>{if(E.add(t),M)t(M.session);return()=>{E.delete(t)}},onSessionLifecycle:(t)=>{if(l.add(t),ge)t(ge);return()=>{l.delete(t)}},onConnection:(t)=>{if(h.add(t),M)t(M.connection);return()=>{h.delete(t)}},onSettings:(t)=>{if(T.add(t),M)t(M.settings);return()=>{T.delete(t)}},onItem:(t)=>{if(S.add(t),M)t(M.item);return()=>{S.delete(t)}},onBlock:(t)=>{if(A.add(t),M?.block)t(M.block);return()=>{A.delete(t)}},onServiceEvent:(t)=>(U.add(t),()=>{U.delete(t)}),onStatusControl:(t)=>(V.add(t),()=>{V.delete(t)}),onPopoverClosed:(t)=>(G.add(t),()=>{G.delete(t)}),setStatusControls:(t)=>{if(M?.features?.statusControls!==!0)return Promise.reject(new k("UNSUPPORTED","This host does not support status controls."));if(!Vo(t))return Promise.reject(new k("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return c({...d,type:"status-controls",id:D(I),payload:{controls:t}})},openPopover:(t)=>{if(M?.features?.popovers!==!0)return Promise.reject(new k("UNSUPPORTED","This host does not support popovers."));if(!zt(t))return Promise.reject(new k("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return c({...d,type:"popover-open",id:D(I),payload:t})},closePopover:ne,setPopoverAnchorActive:ve,onResolve:(t)=>(v=t,()=>{if(v===t)v=null}),toast:(t)=>{let n=t.message.trim();if(!n||n.length>ct)return Promise.reject(new k("HOST_REJECTED",`Toast message must contain 1 to ${ct} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>lt))return Promise.reject(new k("HOST_REJECTED",`Toast copy text must contain 1 to ${lt} characters.`));return c({channel:F,v:B,type:"toast",id:D(I),payload:{...t,message:n}})},openUrl:(t)=>c({channel:F,v:B,type:"open-url",id:D(I),payload:{url:t}}),...Qo(c,()=>D(I),(t)=>Promise.reject(new k("HOST_REJECTED",t))),answerBlock:(t)=>c({channel:F,v:B,type:"block-answer",id:D(I),payload:{text:t.trim().slice(0,Kt)}}),openSurface:(t)=>c({channel:F,v:B,type:"open-surface",id:D(I),payload:{surfaceId:t}}),writeClipboard:(t)=>c({channel:F,v:B,type:"clipboard-write",id:D(I),payload:{text:t}}),compose:(t)=>c({channel:F,v:B,type:"compose",id:D(I),payload:t}),attach:(t)=>c({channel:F,v:B,type:"attach",id:D(I),payload:Ve(t)}),startSession:async(t)=>{if(t.projectId!==void 0)ue(t.projectId);let n=t.worktree;if(n&&n!==!0)if(n.kind==="existing")ue(n.directory);else{if(n.name!==void 0)ue(n.name,200);if(n.baseBranch!==void 0)ue(n.baseBranch,200)}let p=await ae({channel:F,v:B,type:"start-session",id:D(I),payload:Zt(t)},e.requestTimeoutMs??180000);if(!Wt(p))throw new k("HOST_REJECTED","Host did not return a session.");return p},prompt:(t)=>ae({channel:F,v:B,type:"prompt",id:D(I),payload:qt(t)}).then((n)=>{if(!jt(n))throw new k("HOST_REJECTED","Host did not return a prompt result.");return n}),sessionLink:(t)=>c({channel:F,v:B,type:"session-link",id:D(I),payload:Ve(t)}),close:()=>c({channel:F,v:B,type:"close",id:D(I)}),oauthStart:()=>c({channel:F,v:B,type:"oauth-start",id:D(I)}),oauthDisconnect:()=>c({channel:F,v:B,type:"oauth-disconnect",id:D(I)}),request:(t)=>(Et(t.path)?ae({channel:F,v:B,type:"request",id:D(I),payload:t}):mn()).then((n)=>{if(!ft(n))throw new k("HOST_REJECTED","Host request result was empty.");return n}),serviceRequest:(t)=>(Et(t.path)?ae({channel:F,v:B,type:"service-request",id:D(I),payload:t}):mn()).then((n)=>{if(!ft(n))throw new k("HOST_REJECTED","Host service request result was empty.");return n}),serviceStatus:()=>ae({channel:F,v:B,type:"service-status",id:D(I)}).then((t)=>{if(!oo(t))throw new k("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(ze(t)?ae({channel:F,v:B,type:"file-read",id:D(I),payload:{path:t}}):Tt()).then((n)=>{if(!no(n))throw new k("HOST_REJECTED","Host did not return file content.");return n}),writeFile:(t,n)=>{if(!ze(t))return Tt();if(n.length>ut)return Promise.reject(new k("FILE_TOO_LARGE",`Content is over ${ut} characters.`));return ae({channel:F,v:B,type:"file-write",id:D(I),payload:{path:t,content:n}}).then((p)=>{if(!ro(p))throw new k("HOST_REJECTED","Host did not confirm the write.");return p})},listDir:(t)=>(ze(t)?ae({channel:F,v:B,type:"file-list",id:D(I),payload:{path:t}}):Tt()).then((n)=>{if(!so(n))throw new k("HOST_REJECTED","Host did not return directory entries.");return n}),stat:(t)=>(ze(t)?ae({channel:F,v:B,type:"file-stat",id:D(I),payload:{path:t}}):Tt()).then((n)=>{if(!io(n))throw new k("HOST_REJECTED","Host did not return file status.");return n}),generate:(t)=>{let n=t.prompt.trim(),p=t.system?.trim();if(n.length===0||n.length>pt)return Promise.reject(new k("HOST_REJECTED",`Prompt must be 1 to ${pt} characters.`));if(p!==void 0&&(p.length===0||p.length>_t))return Promise.reject(new k("HOST_REJECTED",`System prompt must be 1 to ${_t} characters.`));let f=t.maxOutputTokens===void 0?void 0:Math.min(Jt,Math.max(1,Math.floor(t.maxOutputTokens)));if(f!==void 0&&!Number.isFinite(f))return Promise.reject(new k("HOST_REJECTED","maxOutputTokens must be a number."));let x={prompt:n};if(p!==void 0)x.system=p;if(f!==void 0)x.maxOutputTokens=f;return ae({channel:F,v:B,type:"generate",id:D(I),payload:x},e.requestTimeoutMs??Qt).then((R)=>{if(!ao(R))throw new k("HOST_REJECTED","Host did not return generated text.");return R})},onLateGenerateResult:(t)=>{b.add(t);for(let n of C.splice(0))W([t],n);return tt(),()=>{b.delete(t)}},openMicrophone:X,setBadge:(t)=>c({channel:F,v:B,type:"badge",id:D(I),payload:{count:eo(t)}}),setHeight:(t)=>c({channel:F,v:B,type:"resize",id:D(I),payload:{height:to(t)}}),onFileOpen:(t)=>{if(N.add(t),!se)se=!0,o.addEventListener("keydown",L,!0);if(w)t(w);return()=>{N.delete(t)}},onFileSnapshot:(t)=>(g=t,()=>{if(g===t)g=null}),onFileSaved:(t)=>(H.add(t),()=>{H.delete(t)}),reportFileChange:(t)=>u({...d,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:m,reportFileUnsupported:()=>u({...d,type:"file-unsupported"}),dispose:()=>{for(let t of oe.keys())de({...d,type:"workspace-unsubscribe",id:D(I),payload:{subscriptionId:t}});oe.clear();for(let t of te.keys())de({...d,type:"shells-unsubscribe",id:D(I),payload:{subscriptionId:t}});if(te.clear(),fe)O(),fe.release(),fe=null;if(le=!0,v=null,y=null,g=null,N.clear(),H.clear(),se)o.removeEventListener("keydown",L,!0);o.removeEventListener("message",$e),o.removeEventListener("keydown",z,!0),o.removeEventListener("pointerover",ce),o.removeEventListener("pointermove",ce),o.removeEventListener("pointerout",Ue),o.removeEventListener("focus",Me),o.removeEventListener("blur",Re);for(let t of ie.values())clearTimeout(t.timer),t.reject(new k("HOST_UNAVAILABLE","Host client was disposed."));ie.clear(),i.clear(),a.clear(),E.clear(),l.clear(),h.clear(),T.clear(),S.clear(),A.clear(),U.clear(),V.clear(),G.clear(),b.clear(),C.length=0}}};var hn=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var ls=new Set(hn);var gn=["none","agent","user"];var us=new Set(gn);var rr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],sr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],An=(e,o)=>{o.style.colorScheme=e.mode;for(let[r,s]of rr)o.style.setProperty(r,e.tokens[s]);for(let[r,s,i]of sr){let a=e.tokens[i]??"";o.style.setProperty(r,a),o.style.setProperty(s,a)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},uo=(e,o)=>{if(An(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var ir={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},J=(e,o)=>`var(--${e}, var(--oc-${ir[e]}, ${o}))`,Ce=J("surface-background","transparent"),ht=J("surface-elevated","transparent"),Fe=J("surface-elevated-foreground","inherit"),he=J("surface-foreground","inherit"),q=J("surface-muted-foreground","gray"),ar=J("surface-muted","transparent"),Le=J("interactive-border","currentColor"),Te=J("interactive-hover","transparent"),Pe=J("interactive-active","transparent"),po=J("interactive-selection","transparent"),_o=J("interactive-selection-foreground","inherit"),ke=J("primary","currentColor"),Eo=J("primary-text","inherit"),fo=J("error-text","inherit"),cr=J("font-sans","inherit"),To=J("font-mono","monospace"),xn=J("radius","9px"),So=`calc(${xn} - 2px)`,On=`calc(${xn} - 4px)`,ee=(e,o,r="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${r})`,bn=`background-image: linear-gradient(${Te}, ${Te});`,mo=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,ho="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",Rn="box-shadow: var(--oc-sdk-lit);",go=`inset 0 0.5px 0 0 ${ee(he,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,lr=`
:root {
  --oc-sdk-edge: ${ee(he,16)};
  --oc-sdk-field-bg: ${ht};
  --oc-sdk-raised-bg: ${Ce};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${ee(he,14)};
  --oc-sdk-field-bg: ${ee(Ce,50,ht)};
  --oc-sdk-raised-bg: ${ht};
  --oc-sdk-field-lift: ${go};
  --oc-sdk-raised-lift: ${go};
  --oc-sdk-lit: ${go};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,mt=(e)=>{let o=J(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${J(`${e}-text`,"inherit")}; }`},_=(e)=>`calc(${e}rem / 14)`,dr=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${_(8)}; height: ${_(32)}; padding: 0 ${_(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${_(6)}; height: ${_(28)}; padding: 0 ${_(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${_(4)}; height: ${_(24)}; padding: 0 ${_(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${_(14)}; height: ${_(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${_(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${_(32)}; padding: 0 ${_(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${_(8)} ${_(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${_(34)}; padding-right: ${_(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${_(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${_(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${_(24)}; height: ${_(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${_(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${_(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${_(28)}; padding: 0 ${_(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${_(2)}; min-width: ${_(160)}; max-width: calc(100vw - ${_(16)}); max-height: min(${_(320)}, calc(100vh - ${_(16)})); overflow: auto; padding: ${_(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${_(2)} ${_(2)} ${_(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${_(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${_(8)}; width: 100%; padding: ${_(6)} ${_(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${_(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${_(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${_(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${_(14)}; height: ${_(14)}; margin-top: ${_(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${_(36)}; height: ${_(20)}; --oc-sdk-thumb-travel: ${_(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${_(2)}; left: ${_(2)}; width: ${_(16)}; height: ${_(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${_(2)}; padding: ${_(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${_(6)}; height: ${_(28)}; padding: 0 ${_(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${_(1)} ${_(6)}; font-size: ${_(11)}; font-weight: 500; line-height: ${_(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${_(8)}; width: 100%; padding: ${_(6)} ${_(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${_(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${_(16)} ${_(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${_(4)}; padding: ${_(40)} ${_(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${_(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${_(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${_(16)}; height: ${_(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${_(12)}; height: ${_(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${_(12)}; padding: ${_(8)} ${_(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${_(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${_(8)}; width: 100%; margin: ${_(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${_(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${_(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${_(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${_(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${_(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${_(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${_(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${_(36)}; height: ${_(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${_(44)}; }
  .oc-sdk-check { min-height: ${_(36)}; padding: ${_(8)} 0; }
}
`,vn=`${lr}
.oc-sdk { color: ${he}; font-family: ${cr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${bn} }
.oc-sdk-mono { font-family: ${To}; }
.oc-sdk-muted { color: ${q}; }
${mt("success")}${mt("warning")}${mt("error")}${mt("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${ke}; --oc-sdk-tone-text: ${Eo}; }

.oc-sdk-btn { border-radius: ${So}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${On}; }
.oc-sdk-btn[data-variant="default"] { color: ${Eo}; background: ${ee(ke,10,Ce)}; border-color: ${ee(ke,12)}; ${Rn} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${ee(ke,16,Ce)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${ee(ke,22,Ce)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${ar}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Te}, ${Te}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Pe}, ${Pe}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Fe}; ${ho} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Te}, ${Te}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Pe}, ${Pe}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Te}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Pe}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${J("status-error","red")}; color: ${fo}; background: ${ee("var(--oc-sdk-tone)",7,Ce)}; border-color: ${ee("var(--oc-sdk-tone)",12)}; ${Rn} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${ee("var(--oc-sdk-tone)",9,Ce)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${ee("var(--oc-sdk-tone)",11,Ce)}; box-shadow: none; }

.oc-sdk-field-note { color: ${q}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${fo}; }
.oc-sdk-input { border-radius: ${So}; background: var(--oc-sdk-field-bg); color: ${Fe}; ${mo("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${q}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Te}, ${Te}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${mo(ee(he,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${mo(J("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${To}; }

.oc-sdk-search-icon { color: ${q}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${ke}; }
.oc-sdk-search-clear { border-radius: ${On}; color: ${q}; }
.oc-sdk-search-clear:hover { background: ${Te}; color: ${he}; }

.oc-sdk-trigger { border-radius: ${So}; background: var(--oc-sdk-raised-bg); color: ${Fe}; ${ho} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Te}, ${Te}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Pe}, ${Pe}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${q}; }
.oc-sdk-trigger-chevron { color: ${q}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Fe}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${ht}; background-clip: padding-box; color: ${Fe}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Te}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${po}; color: ${_o}; }
.oc-sdk-option-check { color: ${he}; }
.oc-sdk-option[data-destructive="true"] { color: ${fo}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${ee(J("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${q}; }
.oc-sdk-popup-empty { color: ${q}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Le}; border-radius: 4px; color: ${he}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${ee(he,60,Le)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Le}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ce}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${ke}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${bn} }
.oc-sdk-check-desc { color: ${q}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${ee(he,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${q}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${he}; }
.oc-sdk-tab[aria-selected="true"] { color: ${_o}; background: ${po}; border-color: ${Le}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Fe}; background: var(--oc-sdk-raised-bg); ${ho} }
.oc-sdk-tab-count { color: ${q}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${ee(he,6)}; color: ${q}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${ee("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Te}; }
.oc-sdk-row[aria-selected="true"] { background: ${po}; color: ${_o}; }
.oc-sdk-row-lead { font-family: ${To}; color: ${q}; }
.oc-sdk-row-sub { color: ${q}; }
.oc-sdk-row-meta { color: ${q}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${q}; }

.oc-sdk-empty-body { color: ${q}; }

.oc-sdk-spinner { color: ${q}; }
.oc-sdk-spinner-ring { border-color: ${Le}; border-top-color: ${ke}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${ee("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${q}; }

.oc-sdk-separator { color: ${q}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${ee(Le,40)}; }

.oc-sdk-progress-label { color: ${q}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${ee(he,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${ke}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${J("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${J("success-text","inherit")}; }

.oc-sdk-text a { color: ${Eo}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${ee(Le,60)}; }
`,pe=`
${wt}
${dr}
${vn}`;var In="oc-sdk-ui-style";var _e=(e)=>{let o=document.getElementById(In);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}Nt(document);let r=document.createElement("style");r.id=In,r.textContent=e,document.head.appendChild(r)},Ee=(e,o)=>{let r=document.createElement(e);if(o)r.className=o;return r};var Oe=(e,o)=>{let r=o??"";if(e.textContent!==r)e.textContent=r},De=(e,o,r)=>{if(r===void 0||r===null||r==="")e.removeAttribute(o);else if(e.getAttribute(o)!==r)e.setAttribute(o,r)};var Ao=(e,o)=>{De(e,"data-tone",o&&o!=="neutral"?o:null)},Oo=(e,o)=>{_e(pe);let r=o,s=Ee("span","oc-sdk oc-sdk-badge");e.append(s);let i=()=>{Oe(s,r.label),Ao(s,r.tone)};return i(),{update:(a)=>{r={...r,...a},i()},dispose:()=>{s.remove()}}};var Er="http://www.w3.org/2000/svg";function Mn(e,o,r){let s=document.createElement(e);if(o)s.className=o;if(r!==void 0)s.textContent=r;return s}function we(e,o={},r){let s=document.createElementNS(Er,e);for(let[i,a]of Object.entries(o))s.setAttribute(i,String(a));if(r)s.setAttribute("class",r);return s}function Ke(e,o,r){let s=Mn("div","viz-alert");if(Oo(s,{label:o,tone:"warning"}),r)s.append(Mn("div","viz-alert-detail",r));e.append(s)}var Ro=!1;function Rt(){if(Ro||document.getElementById("viz-style")){Ro=!0;return}let e=document.createElement("style");e.id="viz-style",e.textContent=fr,document.head.append(e),Ro=!0}var fr=`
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
  --viz-transform: #0d9488;
  --viz-transform: light-dark(#0d8577, #4cc2b1);
  --viz-alt: #8b5cf6;
  --viz-alt: light-dark(#6a58e6, #a79bff);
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

.viz-diagram-frame {
  position: relative;
}

/* An arrow and its head take one colour, so a muted link fades as a whole. */
.viz-link {
  --viz-link: color-mix(in srgb, var(--oc-fg, currentColor) 38%, transparent);
}

.viz-link[data-muted] {
  --viz-link: color-mix(in srgb, var(--oc-fg, currentColor) 19%, transparent);
}

.viz-edge {
  fill: none;
  stroke: var(--viz-link);
  stroke-width: 1.25;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.viz-arrow-head {
  fill: var(--viz-link);
  stroke: var(--viz-link);
  stroke-width: 1;
  stroke-linejoin: round;
}

.viz-text {
  font-family: var(--font-sans, inherit);
}

.viz-text-label {
  fill: var(--oc-fg, currentColor);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: -0.006em;
}

.viz-text-sub {
  fill: var(--oc-muted, #71717a);
  font-size: 11px;
  font-weight: 450;
}

.viz-text-edge {
  fill: color-mix(in srgb, var(--oc-fg, currentColor) 55%, var(--oc-muted, #71717a));
  font-size: 10.5px;
  font-weight: 450;
}

.viz-link[data-muted] .viz-text-edge {
  fill: color-mix(in srgb, var(--oc-muted, #71717a) 75%, transparent);
}

/* A box carries its kind as a thin tinted edge and a faint fill; the text stays in the theme's own colours. */
.viz-node {
  --viz-kind: var(--oc-fg, currentColor);
}

.viz-node[data-kind="transform"] { --viz-kind: var(--viz-transform, #0d9488); }
.viz-node[data-kind="alt"] { --viz-kind: var(--viz-alt, #8b5cf6); }
.viz-node[data-kind="success"] { --viz-kind: var(--oc-success, var(--status-success, #16a34a)); }
.viz-node[data-kind="warning"] { --viz-kind: var(--oc-warning, var(--status-warning, #d97706)); }
.viz-node[data-kind="danger"] { --viz-kind: var(--oc-error, var(--status-error, #dc2626)); }

.viz-node-box {
  fill: color-mix(in srgb, var(--viz-kind) 7%, transparent);
  stroke: color-mix(in srgb, var(--viz-kind) 46%, transparent);
  stroke-width: 1;
}

.viz-node[data-kind="neutral"] .viz-node-box {
  fill: color-mix(in srgb, var(--viz-kind) 4%, transparent);
  stroke: color-mix(in srgb, var(--viz-kind) 17%, transparent);
}

.viz-node[data-emphasized] .viz-node-box {
  fill: color-mix(in srgb, var(--viz-kind) 14%, transparent);
  stroke: color-mix(in srgb, var(--viz-kind) 92%, transparent);
  stroke-width: 1.5;
}

.viz-text-label[data-strong] {
  font-weight: 650;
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
`;function kn(e,o){let r=0,s=()=>{r=0;let i=Math.ceil(e.getBoundingClientRect().height);if(i>0)o.setHeight(i).catch(()=>{})};new ResizeObserver(()=>{if(r!==0)cancelAnimationFrame(r);r=requestAnimationFrame(s)}).observe(e),requestAnimationFrame(s)}function Cn(e,o){if(typeof e!=="string"||e.trim()==="")return{ok:!1,name:o,message:"is missing",preview:"(empty)"};try{return{ok:!0,value:JSON.parse(e)}}catch{return{ok:!1,name:o,message:"is not valid JSON",preview:e.slice(0,80)}}}function xt(e){if(e&&typeof e==="object"&&!Array.isArray(e))return e;return null}function ye(e,o=""){return typeof e==="string"?e:o}var EE=new Intl.NumberFormat(void 0,{maximumFractionDigits:2}),fE=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),TE=new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:0});var xo=8,yn=["neutral","transform","alt","success","warning","danger"];function Hn(e){let o=xt(e);if(!o)return{ok:!1,message:"spec must be a JSON object with nodes and edges"};let r=o.nodes;if(!Array.isArray(r)||r.length===0)return{ok:!1,message:"spec.nodes must be a non-empty array of {id,label,shape}"};let s=[],i=new Set,a=[];for(let[h,T]of r.entries()){let S=xt(T);if(!S)return{ok:!1,message:`spec.nodes[${h}] must be an object`};let A=ye(S.id).trim();if(!A)return{ok:!1,message:`spec.nodes[${h}] has no id`};if(i.has(A)){s.push(`Duplicate node id "${A}" was ignored.`);continue}i.add(A);let U=ye(S.kind,"").trim().toLowerCase();if(U&&!yn.includes(U))s.push(`Node "${A}" has unknown kind "${U}"; drawn neutral.`);a.push({id:A,label:ye(S.label,A)||A,sub:ye(S.sub).trim(),shape:ye(S.shape,"rounded"),kind:yn.includes(U)?U:"neutral",emphasized:S.emphasized===!0})}if(a.length>xo)a.length=xo,s.push(`Showing the first ${xo} nodes.`);let E=o.edges,l=[];if(Array.isArray(E))for(let[h,T]of E.entries()){let S=xt(T);if(!S){s.push(`spec.edges[${h}] is not an object and was skipped.`);continue}let A=ye(S.from).trim(),U=ye(S.to).trim();if(!A||!U){s.push(`spec.edges[${h}] needs both from and to.`);continue}l.push({from:A,to:U,label:ye(S.label).trim(),muted:S.muted===!0})}return{ok:!0,spec:{nodes:a,edges:l,direction:o.direction==="column"?"column":"row"},notes:s}}var re={label:{size:12.5,line:16,weight:600},sub:{size:11,line:14,weight:450},edge:{size:10.5,line:13,weight:500}},Tr=(e)=>{if(e===" ")return 0.27;if("iljtfrI.,:;'|!`".includes(e))return 0.3;if("mwMW@%".includes(e))return 0.88;if(/[A-Z0-9]/.test(e))return 0.65;return 0.53},Vn=(e,o)=>{let r=0;for(let s of e)r+=Tr(s);return r*re[o].size};function Co(e){let o=null;try{o=(typeof document>"u"?null:document.createElement("canvas"))?.getContext?.("2d")??null}catch{o=null}if(!o||typeof o.measureText!=="function")return Vn;let r=e&&e.trim()?e:"sans-serif",s=new Map;return(i,a)=>{let E=`${a}\x00${i}`,l=s.get(E);if(l!==void 0)return l;o.font=`${re[a].weight} ${re[a].size}px ${r}`;let h=o.measureText(i).width;return s.set(E,h),h}}function Un(e,o,r,s){if(r(e,s)<=o)return e;let i=0,a=e.length;while(i<a){let E=Math.ceil((i+a)/2);if(r(`${e.slice(0,E)}…`,s)<=o)i=E;else a=E-1}return i===0?"…":`${e.slice(0,i)}…`}function yt(e,o,r,s,i=2){let a=e.replace(/\s+/g," ").trim();if(!a)return[];let E=Math.max(12,o+0.5);if(r(a,s)<=E)return[a];let l=[],h=(b,C)=>{l.push({text:b,glue:C})};for(let b of a.split(" ")){let C=[],v="";for(let N of b)if(v+=N,N==="-"||N==="/")C.push(v),v="";C.push(v);let y=!0;for(let N of C){if(!N)continue;if(r(N,s)<=E){h(N,!y),y=!1;continue}let H="";for(let g of N)if(H&&r(H+g,s)>E)h(H,!y),y=!1,H=g;else H+=g;if(H)h(H,!y),y=!1}}let T=(b,C)=>{let v="";for(let y=b;y<C;y+=1){let N=l[y];if(!N)continue;v=v&&!N.glue?`${v} ${N.text}`:v+N.text}return v},S=l.length,A=Math.max(1,i),U=Array.from({length:A+1},()=>Array(S+1).fill(Number.POSITIVE_INFINITY)),V=Array.from({length:A+1},()=>Array(S+1).fill(-1));U[0][0]=0;for(let b=1;b<=A;b+=1)for(let C=1;C<=S;C+=1)for(let v=C-1;v>=0;v-=1){if(v>0&&l[v]?.glue)continue;let y=r(T(v,C),s);if(y>E&&v<C-1)break;if(y>E)continue;let N=U[b-1]?.[v];if(N===void 0||!Number.isFinite(N))continue;let H=C===S,g=E-y,w=N+(H?b>1&&g>E*0.6?g*g*0.5:0:g*g);if(w<(U[b]?.[C]??Number.POSITIVE_INFINITY))U[b][C]=w,V[b][C]=v}let G=[];if(Number.isFinite(U[A]?.[S]??Number.POSITIVE_INFINITY)){let b=S;for(let C=A;C>=1;C-=1){let v=V[C]?.[b]??0;if(G.unshift(T(v,b)),b=v,b===0)break}}else{let b="";for(let C of l){let v=b?C.glue?b+C.text:`${b} ${C.text}`:C.text;if(b&&r(v,s)>E)G.push(b),b=C.text;else b=v;if(G.length===A)return G[A-1]=Un(`${G[A-1]} ${b}`,E,r,s),G}if(b)G.push(b);if(G.length===A)G[A-1]=Un(G[A-1]??"",E,r,s)}return G.filter((b)=>b!=="")}var yo=14,Sr=10,vt=4,ko=3,me={length:6,half:3.4},We={min:96,naturalMax:184,columnMin:200,columnMax:320},je={base:30,slack:14,row:46},Ie={row:2.5,lone:1.5,ragged:0.6,wrapLabel:0.5,wrapSub:0.25,cut:3,forward:1,loop:4,skip:3,arc:0.8},qe={base:13,step:11,maxLevel:3,labelMax:110},Ut={max:92,pad:16},Ze=7,wn={plain:12,labelled:20},Nn=14,It={gap:14,step:12},K=(e)=>Math.round(e*100)/100,Ln=(e,o,r)=>Math.min(r,Math.max(o,e)),Se=(e)=>e.x+e.w/2,Pn=(e)=>e.y+e.h/2,Mt=(e)=>re[e].line/2+re[e].size*0.36;function zn(e,o,r){let s=o-yo*2,i=yt(e.label,s,r,"label"),a=e.sub?yt(e.sub,s,r,"sub"):[],E=Sr*2+i.length*re.label.line+(a.length?ko+a.length*re.sub.line:0);return{lines:i,subLines:a,height:E}}function mr(e,o){let r=Math.max(o(e.label.replace(/\s+/g," ").trim(),"label"),e.sub?o(e.sub,"sub"):0);return yo*2+r}function hr(e,o,r){return e.find((s)=>s.from===o&&s.to===r)}function gr(e,o,r,s){let i=hr(e,o,r);if(!i?.label)return je.base;return Math.max(je.base,Math.min(s(i.label,"edge"),Ut.max)+Ut.pad)}function Ar(e,o,r){let s=zn(e,o,r),i=0;if(s.lines.length>1)i+=Ie.wrapLabel;if(s.subLines.length>1)i+=Ie.wrapSub;for(let a of[...s.lines,...s.subLines])if(a.endsWith("…"))i+=Ie.cut;return i}function Or(e,o){let r=0;for(let s of e.label.split(/\s+/))r=Math.max(r,o(s,"label"));return yo*2+r}function vo(e,o,r,s,i,a,E){let l=o-e,h=Array.from({length:l},(g,w)=>r[e+w]),T=Math.max(...h.map((g)=>mr(g,a))),S=h.map((g)=>Or(g,a)),A=[];for(let g=1;g<l;g+=1)A.push(gr(s,e+g-1,e+g,a));let U=A.reduce((g,w)=>g+w,0),V=(i-U)/l,G=l===1;if(!G&&V<We.min-0.5)return null;let[b,C]=E==="column"?[We.columnMin,We.columnMax]:[We.min,We.naturalMax],v=G?Ln(T,b,Math.min(C,i)):Ln(T,b,Math.min(C,V)),y=h.map((g,w)=>Math.max(v,Math.min(S[w],i))),N=y.reduce((g,w)=>g+w,0)+U;if(N>i+0.5){let g=(oe)=>Math.max(E==="column"?b:We.min,S[oe]),w=y.map((oe,te)=>Math.max(0,oe-g(te))),se=w.reduce((oe,te)=>oe+te,0),ie=N-i;if(ie>se+0.5)return null;y=y.map((oe,te)=>oe-(se>0?ie*w[te]/se:0)),N=y.reduce((oe,te)=>oe+te,0)+U}let H=0;if(h.forEach((g,w)=>{H+=Ar(g,y[w],a)}),G&&r.length>1)H+=Ie.lone;for(let g of s){if(g.from<e||g.from>=o||g.to<e||g.to>=o)continue;if(Math.abs(g.from-g.to)===1&&g.to===g.from+1)continue;H+=Ie.arc}return{widths:y,gaps:A,total:N,cost:H}}function br(e,o){let r=0;for(let s of o){let i=Math.min(s.from,s.to),a=Math.max(s.from,s.to);if(!(i<e&&e<=a))continue;if(a-i!==1)r+=Ie.skip;else r+=s.to===s.from+1?Ie.forward:Ie.loop}return r}function Rr(e,o,r,s,i){let a=e.length;if(i==="column"){let T=Array.from({length:a},(A,U)=>{let V=vo(U,U+1,e,o,r,s,i);return{start:U,end:U+1,plan:V}}),S=Math.max(...T.map((A)=>A.plan.widths[0]??0));for(let A of T)A.plan={...A.plan,widths:[S],total:S};return T}let E=Array(a+1).fill(Number.POSITIVE_INFINITY),l=Array(a+1).fill(-1);E[0]=0;for(let T=1;T<=a;T+=1)for(let S=T-1;S>=0;S-=1){let A=vo(S,T,e,o,r,s,i);if(!A||!Number.isFinite(E[S]))continue;let U=E[S]+A.cost;if(S>0){U+=Ie.row+br(S,o);let V=S-(l[S]??S);if(V>0&&Math.abs(T-S-V)>=2)U+=Ie.ragged}if(U<E[T]-0.000000001)E[T]=U,l[T]=S}let h=[];for(let T=a;T>0;){let S=l[T]??0;h.unshift({start:S,end:T,plan:vo(S,T,e,o,r,s,i)}),T=S}return h}function Dn(e,o,r,s,i,a,E){let l=Math.max(120,r-s-i),h=Array(e.length);return{rows:Rr(e,o,l,a,E).map(({start:S,plan:A},U)=>{let V=A.gaps.length>0?Math.min(je.slack,Math.max(0,(l-A.total)/A.gaps.length)):0,G=s+(l-A.total-V*A.gaps.length)/2,b=A.widths.map((v,y)=>{let N=S+y;if(y>0)G+=(A.gaps[y-1]??0)+V;let H=e[N],g=zn(H,v,a),w={id:H.id,label:H.label,lines:g.lines,sub:H.sub,subLines:g.subLines,shape:H.shape,kind:H.kind,emphasized:H.emphasized,row:U,x:G,y:0,w:v,h:g.height,node:H};return G+=v,h[N]=w,w}),C=Math.max(...b.map((v)=>v.h));for(let v of b)v.h=C;return b}),byNode:h}}function Gn(e,o,r){let s=(a,E)=>{let l=r[a.row]??[];return E==="right"?l.at(-1)===a:l[0]===a},i=e.map((a)=>{let E=o[a.from],l=o[a.to],h=Math.abs(Se(E)-Se(l))<12;if(E.row===l.row){if(a.to===a.from+1)return"straight";return a.to>a.from?"over":"under"}let T=a.to-a.from;if(T<0&&l.row===0&&s(l,"left")&&Se(E)-Se(l)>(E.w+l.w)/2+20)return"rim-right";if(Math.abs(T)===1){if(h)return"straight";return T>0?"elbow-down":"elbow-up"}if(Math.abs(l.row-E.row)===1)return T>0?"jump-down":"jump-up";let S=T>0?"right":"left";return s(E,S)&&s(l,S)?`side-${S}`:`bus-${S}`});return e.forEach((a,E)=>{if(i[E]!=="straight"||a.to<a.from)return;let l=e.findIndex((S,A)=>A!==E&&S.to===a.from&&S.from===a.to);if(l<0||i[l]!=="straight")return;let h=o[e[l].from],T=o[e[l].to];i[l]=s(h,"left")&&s(T,"left")?"side-left":"bus-left"}),i}var $n=(e,o)=>e===`side-${o}`||e===`bus-${o}`||e===`rim-${o}`;function kt(e,o,r){let s=e.filter((A,U)=>{let V=e[U-1];return!V||Math.abs(A[0]-V[0])>0.01||Math.abs(A[1]-V[1])>0.01});if(s.length<2)return"";let i=`M${K(s[0][0])} ${K(s[0][1])}`;for(let A=1;A<s.length-1;A+=1){let[U,V]=s[A-1],[G,b]=s[A],[C,v]=s[A+1],y=Math.hypot(G-U,b-V),N=Math.hypot(C-G,v-b),H=(G-U)/y,g=(b-V)/y,w=(C-G)/N,se=(v-b)/N;if(H*w+g*se>0.999)continue;let ie=Math.min(o,y/2,N/2);i+=`L${K(G-H*ie)} ${K(b-g*ie)}Q${K(G)} ${K(b)} ${K(G+w*ie)} ${K(b+se*ie)}`}let[a,E]=s.at(-1),[l,h]=s.at(-2),T=Math.hypot(a-l,E-h),S=T>0?Math.max(0,T-r)/T:0;return`${i}L${K(l+(a-l)*S)} ${K(h+(E-h)*S)}`}function Io(e){let o=e.map((i)=>[Math.min(i.from,i.to),Math.max(i.from,i.to)]),r=o.map((i,a)=>a).sort((i,a)=>o[i][1]-o[i][0]-(o[a][1]-o[a][0])),s=Array(e.length).fill(0);return r.forEach((i,a)=>{let[E,l]=o[i],h=0;for(let T of r.slice(0,a)){let[S,A]=o[T];if(S<=l&&A>=E)h=Math.max(h,(s[T]??0)+1)}s[i]=Math.min(h,qe.maxLevel)}),s}var Mo=(e)=>qe.base+qe.step*e,Ct=(e)=>e*0.75;function Xn(e,o,r,s,i){let a=(g)=>{let w=1-g;return[0,1].map((se)=>w*w*w*(e[se]??0)+3*w*w*g*(o[se]??0)+3*w*g*g*(r[se]??0)+g*g*g*(s[se]??0))},E=[0],l=0,h=a(0);for(let g=1;g<=40;g+=1){let w=a(g/40);l+=Math.hypot(w[0]-h[0],w[1]-h[1]),E.push(l),h=w}let T=Math.max(0,l-i),S=0;while(S<39&&(E[S+1]??0)<T)S+=1;let A=(E[S+1]??1)-(E[S]??0),U=Math.min(1,(S+(A>0?(T-(E[S]??0))/A:0))/40),V=(g,w)=>[g[0]+(w[0]-g[0])*U,g[1]+(w[1]-g[1])*U],G=V(e,o),b=V(o,r),C=V(r,s),v=V(G,b),y=V(b,C),N=V(v,y),H=(g)=>Math.round(g*10)/10;return`C${H(G[0])} ${H(G[1])} ${H(v[0])} ${H(v[1])} ${H(N[0])} ${H(N[1])}`}function xr(e,o){let r=(s,i)=>s!==void 0&&s>i.x1+0.5&&s<i.x2-0.5;return(r(o.upper,e)?1:0)+(r(e.lower,o)?1:0)}function vr(e){let o=(l)=>{let h=0;for(let T=0;T<l.length;T+=1)for(let S=T+1;S<l.length;S+=1)h+=xr(l[T],l[S]);return h},r=(l)=>l.lower===void 0?0:l.upper===void 0?2:1,s=[...e].sort((l,h)=>r(l)-r(h)||l.x1+l.x2-(h.x1+h.x2));if(e.length<2||e.length>6)return s;let i=o(s),a=[...e],E=Array(e.length).fill(0);for(let l=0;l<a.length&&i>0;)if(E[l]<l){let h=l%2?E[l]:0;[a[l],a[h]]=[a[h],a[l]];let T=o(a);if(T<i)i=T,s.splice(0,s.length,...a);E[l]+=1,l=0}else E[l]=0,l+=1;return s}function Uo(e,o,r={}){let s=r.measure??Vn,i=Math.max(220,Math.floor(o)),a=e.nodes,E=new Map(a.map((c,d)=>[c.id,d])),l=[],h=e.edges.length>0?e.edges:a.slice(1).map((c,d)=>({from:a[d]?.id??"",to:c.id,label:"",muted:!1})),T=[],S=new Set;for(let c of h){let d=E.get(c.from),u=E.get(c.to);if(d===void 0||u===void 0){l.push(`Edge "${c.from} → ${c.to}" names unknown node "${d===void 0?c.from:c.to}".`);continue}if(d===u){l.push(`Edge "${c.from} → ${c.to}" loops on itself and was skipped.`);continue}let m=`${d}>${u}`;if(S.has(m))continue;S.add(m),T.push({from:d,to:u,label:c.label,muted:c.muted})}let A=(c)=>Mo(c)+14,U=(c,d)=>{let u=T.filter((X,L)=>$n(c[L],d));if(u.length===0)return 0;let m=Io(u),O=44;return u.forEach((X,L)=>{if(O=Math.max(O,44+10*(m[L]??0)),!X.label||!c[T.indexOf(X)]?.startsWith("side"))return;let z=Math.min(s(X.label,"edge"),Ut.max);O=Math.max(O,Ct(A(m[L]??0))+z+16)}),Math.ceil(O)},V=0,G=0,b=Dn(a,T,i,V,G,s,e.direction),C=Gn(T,b.byNode,b.rows);for(let c=0;c<4;c+=1){let d=U(C,"left"),u=U(C,"right");if(d<=V&&u<=G)break;V=Math.max(V,d),G=Math.max(G,u),b=Dn(a,T,i,V,G,s,e.direction),C=Gn(T,b.byNode,b.rows)}let{rows:v,byNode:y}=b,N=v.map(()=>vt),H=v.map(()=>vt),g=new Map;v.forEach((c,d)=>{for(let[u,m]of[["over",N],["under",H]]){let O=T.filter((z,j)=>C[j]===u&&y[z.from].row===d);if(O.length===0)continue;let X=Io(O),L=0;O.forEach((z,j)=>{g.set(z,X[j]??0);let ce=z.label?yt(z.label,qe.labelMax,s,"edge").length:0;L=Math.max(L,Ct(Mo(X[j]??0))+(ce?ce*re.edge.line+6:8))}),m[d]=Math.ceil(L)}});let w=(c)=>c.startsWith("elbow")||c.startsWith("jump"),se=(c)=>Math.abs(Se(y[c.from])-Se(y[c.to]))<Ze*2,ie=T.map((c,d)=>{let u=C[d],m=u==="straight"||u.startsWith("side")||u.startsWith("bus")||u.startsWith("rim")||w(u),O=c.label?yt(c.label,m?Ut.max:qe.labelMax,s,"edge"):[];return{lines:O,width:O.reduce((X,L)=>Math.max(X,s(L,"edge")),0)}}),oe=(c)=>{let d=T.filter((m,O)=>$n(C[O],c)),u=Io(d);return new Map(d.map((m,O)=>[m,u[O]??0]))},te={left:oe("left"),right:oe("right")},le=(c,d)=>c==="right"?i-G/2+10*d:V/2-10*d,I=new Map,M=new Map,ge=(c,d,u,m,O)=>{let X={at:c,lane:u,leaves:m,rank:O,x:Se(d)};return M.set(u,[...M.get(u)??[],X]),X};T.forEach((c,d)=>{let u=y[c.from],m=y[c.to],O=C[d],X=O.endsWith("right")?!0:O.endsWith("left")?!1:Se(m)>=Se(u),L=(j)=>ge(d,u,j,!0,X?2:0),z=(j)=>ge(d,m,j,!1,1);if(w(O)||O==="straight"&&u.row!==m.row){let j=u.row<m.row;I.set(d,{from:j?L(u.row):L(u.row-1),to:j?z(m.row-1):z(m.row)})}else if(O==="bus-right")I.set(d,{from:L(u.row),to:z(m.row-1)});else if(O==="bus-left")I.set(d,{from:L(u.row-1),to:z(m.row)});else if(O==="rim-right")I.set(d,{...v[u.row]?.at(-1)===u?{}:{from:L(u.row-1)},to:z(-1)})});for(let c of M.values()){let d=[],u=()=>{let m=[...new Set(d.map((X)=>X.at))];if(m.length<2)return;let O=(X)=>d.find((L)=>L.at===X&&L.leaves)?.rank??1;[...m].sort((X,L)=>O(X)-O(L)).forEach((X,L)=>{for(let z of d)if(z.at===X)z.x+=(L-(m.length-1)/2)*Nn})};for(let m of[...c].sort((O,X)=>O.x-X.x)){if(d.length>0&&m.x-d.at(-1).x>=Nn)u(),d=[];d.push(m)}u()}let be=[],Ae=(c,d,u,m,O,X=!1)=>{be.push({at:c,lane:d,sx:u,tx:m,x1:Math.min(u,m),x2:Math.max(u,m),...O,labelled:X,y:0,topmost:!1})};T.forEach((c,d)=>{let u=y[c.from],m=y[c.to],O=C[d],X=I.get(d);if(!X)return;let L=X.from?.x??Se(u),z=X.to?.x??Se(m);if(w(O)&&!se(c)){let j=O.endsWith("down"),{lines:ce,width:Ue}=ie[d];Ae(d,j?u.row:m.row,L,z,j?{upper:L,lower:z}:{upper:z,lower:L},ce.length>0&&Math.abs(z-L)>=Ue+16)}else if(O==="bus-right"||O==="bus-left"){let j=O==="bus-right"?"right":"left",ce=le(j,te[j].get(c)??0);if(j==="right")Ae(d,u.row,L,ce,{upper:L}),Ae(d,m.row-1,z,ce,{lower:z});else Ae(d,u.row-1,L,ce,{lower:L}),Ae(d,m.row,z,ce,{upper:z})}else if(X.from)Ae(d,u.row-1,L,le("right",te.right.get(c)??0),{lower:L})});let Ye=N[0];T.forEach((c,d)=>{if(C[d]!=="rim-right")return;let u=ie[d].lines.length;N[0]=Math.max(N[0],Math.ceil(Ye+It.gap+It.step*(te.right.get(c)??0)+(u?20+(u-1)*re.edge.line:0)))});let fe=v.map((c,d)=>{let u=be.filter((m)=>m.lane===d);if(u.length===0)return 0;return Math.max(0,Math.ceil((u.length+1)*(u.some((m)=>m.labelled)?wn.labelled:wn.plain)-je.row))}),Ge=vt;v.forEach((c,d)=>{for(let u of c)u.y=Ge+N[d];Ge+=N[d]+(c[0]?.h??0)+H[d]+je.row+fe[d]});let de=Math.round(Ge-je.row+vt),tt=(c)=>({top:v[c][0].y+v[c][0].h+H[c],bottom:v[c+1][0].y-N[c+1]});v.slice(0,-1).forEach((c,d)=>{let{top:u,bottom:m}=tt(d),O=vr(be.filter((X)=>X.lane===d));O.forEach((X,L)=>{X.y=u+(m-u)*((L+1)/(O.length+1)),X.topmost=L===0})});let W=(c,d)=>be.find((u)=>u.at===c&&u.lane===d),$e=[];for(let c of y){if(!c)continue;let d=Se(c),u=c.lines.length*re.label.line+(c.subLines.length?ko+c.subLines.length*re.sub.line:0),m=c.y+(c.h-u)/2;for(let O of c.lines)$e.push({text:O,x:d,y:K(m+Mt("label")),anchor:"middle",style:"label",...c.emphasized?{strong:!0}:{}}),m+=re.label.line;m+=ko;for(let O of c.subLines)$e.push({text:O,x:d,y:K(m+Mt("sub")),anchor:"middle",style:"sub"}),m+=re.sub.line}let ae=T.map((c,d)=>{let u=y[c.from],m=y[c.to],O=C[d],X=Se(u),L=Se(m),z=Pn(u),j=Pn(m),{lines:ce,width:Ue}=ie[d],Me=ce.length,Re=(p,f,x,R)=>ce.map((P,Y)=>({text:P,x:K(p),y:K(f+Y*re.edge.line),anchor:x,style:"edge",...R===void 0?{}:{rotate:R}})),ue=(p)=>p-6-(Me-1)*re.edge.line,Xe=(p)=>p+Mt("edge")+4,Ne=(p)=>p+Mt("edge")-re.edge.line/2-(Me-1)*re.edge.line/2,xe="",Q=0,ne=0,ve=0,t,n=[];if(O==="straight"&&u.row===m.row){let p=u.x+u.w+1;Q=m.x-1,ne=z,xe=`M${K(p)} ${K(z)}H${K(Q-me.length)}`,n=Re((p+Q)/2,ue(z),"middle")}else if(O==="straight"||w(O)&&se(c)){let p=u.row<m.row,f=I.get(d),x=f.from.x,R=f.to.x,P=p?u.y+u.h+1:u.y-1;Q=R,ne=p?m.y-1:m.y+m.h+1;let Y=Math.atan2(ne-P,Q-x);ve=Y*180/Math.PI,xe=`M${K(x)} ${K(P)}L${K(Q-Math.cos(Y)*me.length)} ${K(ne-Math.sin(Y)*me.length)}`;let Z=i-(Math.max(x,R)+8)>=Ue;n=Re(Z?Math.max(x,R)+8:Math.min(x,R)-8,Ne((P+ne)/2),Z?"start":"end")}else if(O==="over"||O==="under"){let p=Mo(g.get(c)??0),f=O==="over",x=f?u.y:u.y+u.h,R=f?x-p:x+p;Q=L,ne=f?m.y-1:m.y+m.h+1,ve=f?90:270,xe=`M${K(X)} ${K(x)} ${Xn([X,x],[X,R],[L,R],[L,ne],me.length)}`,n=Re((X+L)/2,f?ue(x-Ct(p)):Xe(x+Ct(p)),"middle")}else if(w(O)){let p=O.endsWith("down"),f=W(d,p?u.row:m.row);t=f.y;let{sx:x,tx:R}=f,P=p?u.y+u.h+1:u.y-1;Q=R,ne=p?m.y-1:m.y+m.h+1,ve=p?90:270,xe=kt([[x,P],[x,t],[R,t],[R,ne]],Ze,me.length);let Y=Math.abs(R-x);if(Me&&Y>=Ue+16)n=Re((x+R)/2,f.topmost?ue(t):Xe(t),"middle");else if(Me){let Z=x-8,ot=i-(x+8),Je=Y>0?R>=x:ot>=Z,nt=(Je?ot:Z)>=Ue?Je:!Je;n=Re(x+(nt?8:-8),Ne((P+t)/2),nt?"start":"end")}}else if(O==="rim-right"){let p=te.right.get(c)??0,f=le("right",p);t=v[0][0].y-Ye-It.gap-It.step*p,ne=m.y-1,ve=90;let x=I.get(d),R=x.to.x;Q=R;let P=x.from?W(d,u.row-1):void 0,Y=x.from?.x??0;xe=P&&x.from?kt([[Y,u.y-1],[Y,P.y],[f,P.y],[f,t],[R,t],[R,ne]],Ze,me.length):kt([[u.x+u.w+1,z],[f,z],[f,t],[R,t],[R,ne]],Ze,me.length),n=Re((f+R)/2,ue(t),"middle")}else if(O==="side-left"||O==="side-right"){let p=O==="side-left"?"left":"right",f=p==="left",x=A(te[p].get(c)??0),R=f?u.x:u.x+u.w,P=x*(f?-1:1);if(Q=f?m.x-1:m.x+m.w+1,ne=j,ve=f?0:180,xe=`M${K(R)} ${K(z)} ${Xn([R,z],[R+P,z],[Q+P,j],[Q,j],me.length)}`,Me){let Y=(f?Math.min(R,Q):Math.max(R,Q))+P*0.75+(f?-6:6);n=Re(Y,Ne((z+j)/2),f?"end":"start")}}else{let p=O==="bus-right",f=p?"right":"left",x=te[f].get(c)??0,R=le(f,x),P=W(d,p?u.row:u.row-1),Y=W(d,p?m.row-1:m.row),Z=I.get(d),ot=p?u.y+u.h+1:u.y-1;if(Q=Z.to.x,ne=p?m.y-1:m.y+m.h+1,ve=p?90:270,xe=kt([[Z.from.x,ot],[Z.from.x,P.y],[R,P.y],[R,Y.y],[Q,Y.y],[Q,ne]],Ze,me.length),Me){let Je=(P.y+Y.y)/2;n=ce.map((nt,Po)=>({text:nt,x:K(R+(p?4+Po*re.edge.line:-4-Po*re.edge.line)),y:K(Je),anchor:"middle",style:"edge",rotate:p?90:-90}))}}return{from:a[c.from].id,to:a[c.to].id,label:c.label,muted:c.muted,shape:O,d:xe,tipX:K(Q),tipY:K(ne),tipAngle:ve,...t===void 0?{}:{runY:K(t)},labels:n}});return{direction:e.direction,width:i,height:de,boxes:y.filter((c)=>Boolean(c)).map(({node:c,...d})=>d),texts:$e,arrows:ae,warnings:l}}function wo(e){let o=e.clientWidth-24;return Math.max(240,Math.floor(o>0?o:600))}function Kn(e){try{return getComputedStyle(e).fontFamily||void 0}catch{return}}function Ir(e){let o=e.tipAngle*Math.PI/180,r=Math.cos(o),s=Math.sin(o),i=e.tipX-r*me.length,a=e.tipY-s*me.length,E=-s*me.half,l=r*me.half,h=(T)=>Math.round(T*100)/100;return we("polygon",{points:`${h(e.tipX)},${h(e.tipY)} ${h(i+E)},${h(a+l)} ${h(i-E)},${h(a-l)}`},"viz-arrow-head")}function Fn({text:e,x:o,y:r,anchor:s,style:i,strong:a,rotate:E}){let l={x:o,y:r,"text-anchor":s};if(a)l["data-strong"]="";if(E)l.transform=`rotate(${E} ${o} ${r})`;let h=we("text",l,`viz-text viz-text-${i}`);return h.textContent=e,h}function Wn(e,o){let r=we("svg",{viewBox:`0 0 ${o.width} ${o.height}`,width:o.width,height:o.height,role:"img","aria-label":`Diagram with ${o.boxes.length} boxes and ${o.arrows.length} arrows`},"viz-diagram");for(let s of o.arrows){let i=we("g",s.muted?{"data-muted":""}:{},"viz-link");i.append(we("path",{d:s.d},"viz-edge"),Ir(s));for(let a of s.labels)i.append(Fn(a));r.append(i)}for(let s of o.boxes){let i=s.shape==="pill"?s.h/2:s.shape==="square"?3:10,a=we("g",s.emphasized?{"data-kind":s.kind,"data-emphasized":""}:{"data-kind":s.kind},"viz-node");a.append(we("rect",{x:s.x,y:s.y,width:s.w,height:s.h,rx:i},"viz-node-box")),r.append(a)}for(let s of o.texts)r.append(Fn(s));e.replaceChildren(r)}var Bn=new WeakMap;function Mr(e,o,r){Bn.get(e)?.observer.disconnect();let s=wo(e),i=0,a=()=>{cancelAnimationFrame(i),i=requestAnimationFrame(()=>Wn(o,Uo(r,s,{measure:Co(Kn(e))})))},E=new ResizeObserver(()=>{let h=wo(e);if(h===s)return;s=h,a()});E.observe(e),Bn.set(e,{observer:E,spec:r});let l=document.fonts;if(l&&l.size>0)l.ready.then(a).catch(()=>{})}function No(e,o){Rt(),e.replaceChildren();let r=Cn(o.spec,"spec");if(!r.ok){Ke(e,`Could not read ${r.name}`,`${r.name} ${r.message}: ${r.preview}`);return}let s=Hn(r.value);if(!s.ok){Ke(e,"Invalid diagram",s.message);return}let i=wo(e),a=Uo(s.spec,i,{measure:Co(Kn(e))});for(let l of s.notes)Ke(e,"Diagram warning",l);for(let l of a.warnings)Ke(e,"Unknown node in edge",l);if(a.boxes.length===0){Ke(e,"Nothing to draw","spec.nodes did not contain a usable node.");return}let E=document.createElement("div");E.className="viz-diagram-frame",e.append(E),Wn(E,a),Mr(e,E,s.spec)}var Lo=lo(),et=document.querySelector("#root");if(et){et.style.padding="12px",Rt();let e=null,o=!1;Lo.onReady((r)=>{if(uo(r,document.documentElement),e&&!o)o=!0,No(et,e)}),Lo.onBlock((r)=>{e=r.args,o=!0,No(et,r.args)}),kn(et,Lo)}})();
