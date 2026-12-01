(()=>{var f="openchamber.sdk",m=1;var rt=`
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
`;function nt(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(a)=>{let i=a.target===e?o:a.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let c=n.get(i);if(c!==void 0)clearTimeout(c);n.set(i,setTimeout(()=>{n.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var ur=`(${nt.toString()})(document);`;var st=128,it=65536;var Ue=128;var ye=65536;var at=8000,ct=192000,lt=120000;var To=(e)=>{let o=[],n=0,a=0;return{push:(i)=>{o.push(i),a+=i.length;while(a-n>e&&o.length>1){let c=o.shift();a-=c?.length??0,n=0}},pull:(i)=>{let c=0;while(c<i.length&&o.length>0){let S=o[0],A=Math.min(i.length-c,S.length-n);if(i.set(S.subarray(n,n+A),c),c+=A,n+=A,n>=S.length)o.shift(),a-=S.length,n=0}i.fill(0,c)},clear:()=>{o.length=0,n=0,a=0},get size(){return a-n}}};var Ao=/^[a-z][a-z0-9-]{0,39}$/;var So=(e)=>Object(e)===e&&!Array.isArray(e),dt=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),fo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,mo=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Oo=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!So(n)||!Ao.test(n.id)||!fo(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!dt(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!dt(n,["kind","id","label","value","options","disabled"]))return!1;if(!mo(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let a=new Set;for(let i of n.options){if(!So(i)||!dt(i,["value","label"])||!mo(i.value)||!fo(i.label)||a.has(i.value))return!1;a.add(i.value)}if(!a.has(n.value))return!1}return!0};var ho=["{id}","{segment}","{segments+}"];var Qr=new Set(ho);var Ro=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var tn=new Set(Ro);var Ne=20000000,Le=256;var pt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,go=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var xo=/^[A-Za-z0-9_-]{1,80}$/;var bo=["left","right","top","bottom"];var Io=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let a=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of a)if(!Io(i,o+1,n))return!1;return!0},ut=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(ut);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(ut)}return String(e)===e||Number.isFinite(e)},_t=(e)=>{try{if(String(e.id)!==e.id||!xo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!bo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Io(e.data)||!ut(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var vo=/^[0-9a-f]{7,64}$/i,ko=(e)=>vo.test(e),Et=255,Co=(e,o,n)=>({openCommit:(a)=>ko(a)?e({channel:f,v:m,type:"open-commit",id:o(),payload:{sha:a}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:a})=>{let i=a.trim();if(!i||i.length>Et)return n(`Base must contain 1 to ${Et} characters.`);return e({channel:f,v:m,type:"open-walkthrough",id:o(),payload:{base:i}})}});var St=2000;var Uo=["file","directory","other","missing"],ft=(e)=>Boolean(e&&"sessionId"in e),mt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Pe=500,we=32000,yo=16000,No=128,Lo=200,Po=2000,wo=16000,Do=80,Go=200,Xo=16000;var $o=2000;var At=20000,De=1024,Ge=2000000;var Xe=64000,$e=8000,Ot=4000;var ht=960000;var Ho=999,Vo=1e4,xe=500,zo=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Fo=["stopped","starting","ready","failed"],Tr=new Set(zo),Bo=(e)=>Tr.has(e),Ko=(e)=>e&&Bo(e)?e:"HOST_REJECTED",Te=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Te);if(Object(e)===e)return Object.values(e).every(Te);return!1},Wo=(e)=>Te(e)&&JSON.stringify(e).length<=Xo,Mo=(e)=>e?.trim().slice(0,Go)??"",Se=(e)=>{let o=e.id.trim().slice(0,No),n=e.title.trim().slice(0,Lo),a=e.url.trim().slice(0,Po),i=e.text?.trim().slice(0,wo),c=e.author?.trim().slice(0,Do),S=e.kind==="pull"?"pull":"issue",A={providerId:e.providerId.trim(),id:o,title:n||o,url:a,kind:S};if(i)A.text=i;if(c)A.author=c;if(S==="pull"){let O=Mo(e.branches?.head),p=Mo(e.branches?.base);if(O&&p)A.branches={head:O,base:p}}if(Wo(e.data))A.data=e.data;return A},Rt=(e)=>{let o=Se(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},gt=(e)=>{let o={text:e.text.trim().slice(0,yo)};if(e.send)o.send=!0;return o},xt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(Ho,Math.max(0,Math.round(e)))},bt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Vo,Math.max(0,Math.ceil(e)))};var fe=(e)=>e.length>0&&e.length<=De&&!e.includes("\x00")&&!e.includes("\\");var He=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>$o)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Sr=new Set(Fo),It=(e)=>Boolean(e&&"status"in e&&Sr.has(String(e.status))&&!("body"in e)),Ve=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),vt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),kt=(e)=>Boolean(e&&"written"in e&&e.written===!0),Ct=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),fr=new Set(Uo),Mt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&fr.has(String(e.kind))&&Number.isFinite(e.size)),Ut=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),mr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),Ar=(e)=>Object(e)===e?e:null,Tt=(e)=>String(e)===e&&e.length>0,Or=(e)=>{if(!Tt(e.id))return null;if(e.ok===!0){let o={channel:f,v:m,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&Tt(e.error))return{channel:f,v:m,type:"result",id:e.id,ok:!1,error:e.error,code:Ko(Tt(e.code)?e.code:void 0)};return null},yt=(e)=>{let o=Ar(e);if(!o||o.channel!==f||o.v!==m)return null;if(o.type==="result")return Or(o);if(!mr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var jo=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),hr=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class u extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Jo=()=>Promise.reject(new u("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),ze=()=>Promise.reject(new u("BAD_PATH",`File path must be 1 to ${De} characters without NUL or backslash.`)),Fe=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new u("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},T=(e)=>(e.value+=1,`oc-${e.value}`),Nt=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new u("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),a=e.requestTimeoutMs??At,i=new Set,c=new Set,S=new Set,A=new Set,O=new Set,p=new Set,g=new Set,L=new Set,y=new Set,x=new Set,b=new Set,P=new Set,B=[],te=null,w=null,V=new Set,Q=new Set,le=null,se=null,de=!1,pe=new Map,ue=new Map,_e=new Map,Z=!1,E={value:0},_=null,oe=null,Re=!1,ge=!1,oo=null,K=null,ro=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},z=(t)=>{o.parent.postMessage(t,"*")},no=()=>{if(Z||o.parent===o||P.size===0||_?.features?.lateGenerateResults!==!0)return;z({channel:f,v:m,type:"generate-late-listen"})},I=(t,r)=>{for(let d of t)try{d(r)}catch(l){console.error(l)}},so=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=yt(t.data);if(!r)return;if(r.type==="workspace"){let l=ue.get(r.payload.subscriptionId);if(l)I([l],r.payload.snapshot);return}if(r.type==="shells"){let l=_e.get(r.payload.subscriptionId);if(l)I([l],r.payload.snapshot);return}if(r.type==="microphone-audio"){K?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let l=K;if(!l)return;K=null,l.release(),I(l.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(_=r.payload,oe=ro(r.payload.session),I(i,r.payload),I(c,r.payload.directory),I(S,r.payload.session),oe)I(A,oe);if(I(O,r.payload.connection),I(p,r.payload.settings),I(g,r.payload.item),r.payload.block)I(L,r.payload.block);no();return}if(r.type==="service-event"){I(y,r.payload);return}if(r.type==="generate-late"){if(P.size===0)B.push(r.payload);else I(P,r.payload);return}if(r.type==="directory"){if(_)_={..._,directory:r.payload.directory};I(c,r.payload.directory);return}if(r.type==="session"){if(_)_={..._,session:r.payload.session};if(!r.payload.session)oe=null;else if(oe?.sessionId!==r.payload.session.id)oe=ro(r.payload.session);I(S,r.payload.session);return}if(r.type==="session-lifecycle"){oe=r.payload,I(A,r.payload);return}if(r.type==="connection"){if(_)_={..._,connection:r.payload.connection};I(O,r.payload.connection);return}if(r.type==="settings"){if(_)_={..._,settings:r.payload.settings};I(p,r.payload.settings);return}if(r.type==="item"){if(_)_={..._,item:r.payload.item};I(g,r.payload.item);return}if(r.type==="status-control-event"){I(x,r.payload);return}if(r.type==="popover-closed"){I(b,r.payload);return}if(r.type==="action"){let l=(R)=>{if(!Z)z({channel:f,v:m,type:"action-result",id:r.id,payload:R})},h=w;if(!h){l({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>h(r.payload)).then(()=>l({ok:!0}),(R)=>{let v=(R instanceof Error?R.message:String(R)).trim();l({ok:!1,error:(v||"Action failed.").slice(0,xe)})});return}if(r.type==="file-open"){let l=r.payload;if(se&&go(se,l))return;se=l,I(V,r.payload);return}if(r.type==="file-saved"){I(Q,r.payload.version);return}if(r.type==="file-snapshot"){let l=(v)=>{if(!Z)z({channel:f,v:m,type:"file-snapshot-result",id:r.id,payload:v})},h=(v)=>l({error:(v.trim()||"Could not read the edited file.").slice(0,xe)}),R=le;if(!R){h("This extension does not edit files.");return}Promise.resolve().then(()=>R(r.payload.purpose)).then((v)=>{if(pt(v)>Ne){h(`The file is over ${Ne} ${"bytes"in v?"bytes":"characters"}.`);return}if(v.version.length>Le){h(`The snapshot version is over ${Le} characters.`);return}l({snapshot:"bytes"in v?{bytes:v.bytes,version:v.version}:{content:v.content,version:v.version}})},(v)=>h(v instanceof Error?v.message:String(v)));return}if(r.type==="resolve"){let l=(R)=>{z({channel:f,v:m,type:"resolve-result",id:r.id,payload:R})},h=te;if(!h){l({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>h(r.payload)).then((R)=>l({item:R?Se(R):null}),(R)=>{let v=(R instanceof Error?R.message:String(R)).trim();l({error:(v||"Command failed.").slice(0,xe)})});return}let d=pe.get(r.id);if(!d)return;if(clearTimeout(d.timer),pe.delete(r.id),r.ok){d.resolve(r.payload);return}d.reject(new u(r.code,r.error))};o.addEventListener("message",so),z({channel:f,v:m,type:"hello"});let D=(t,r=a)=>{if(Z||o.parent===o)return Promise.reject(new u("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((d,l)=>{let h=setTimeout(()=>{pe.delete(t.id),l(new u("HOST_TIMEOUT","Host did not answer in time."))},r);pe.set(t.id,{resolve:d,reject:l,timer:h}),z(t)})},N=(t)=>D(t).then(()=>{return}),C={channel:f,v:m},qe=(t)=>{if(!Z&&o.parent!==o)z(t)},io=()=>qe({...C,type:"file-save"}),et=()=>{if(!Z&&o.parent!==o)z({...C,type:"microphone-close",id:T(E)})},dr=async()=>{if(K)throw new u("HOST_REJECTED","The microphone is already open in this frame.");if(_?.features?.microphone!==!0)throw new u("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new u("UNSUPPORTED","This frame has no Web Audio.");let r=new t;if(r.sampleRate<at||r.sampleRate>ct)throw r.close().catch(()=>{return}),new u("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let d=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,l=To(Math.round(r.sampleRate/4)),h=r.createScriptProcessor(1024,1,1);h.onaudioprocess=(J)=>l.pull(J.outputBuffer.getChannelData(0));let R=r.createMediaStreamDestination();h.connect(R);let v=new Set,Ee={queue:l,endedListeners:v,release:()=>{h.onaudioprocess=null,h.disconnect(),l.clear();for(let J of R.stream.getTracks())J.stop();r.close().catch(()=>{return})}};K=Ee;try{let J=await D({...C,type:"microphone-open",id:T(E),payload:{sampleRate:r.sampleRate}},lt);if(!J||!("opened"in J)||J.opened!==!0)throw new u("HOST_REJECTED","Host did not open the microphone.");if(await d,K!==Ee)throw new u("DISCONNECTED","The microphone closed while it was opening.")}catch(J){if(K===Ee)K=null;throw Ee.release(),et(),J}return{stream:R.stream,close:()=>{if(K!==Ee)return;K=null,Ee.release(),et()},onEnded:(J)=>(v.add(J),()=>{v.delete(J)})}},ao=(t)=>{if(!jo(t)||!hr(t))return;t.preventDefault(),io()},co=(t)=>{if(!jo(t)||t.key!=="Escape"||_?.surface!=="popover"||!_.popover)return;t.preventDefault(),_o(_.popover.id,"escape").catch(()=>{return})},ke=()=>{let t=_?.surface==="popover"?_.popover:void 0;if(!t)return;let r=Re||ge;if(oo===r)return;oo=r,Eo(t.id,r).catch(()=>{return})},Ce=()=>{if(_?.surface!=="popover"||Re)return;Re=!0,ke()},lo=(t)=>{if(_?.surface!=="popover"||t.relatedTarget!==null||!Re)return;Re=!1,ke()},po=()=>{if(_?.surface!=="popover"||ge)return;ge=!0,ke()},uo=()=>{if(_?.surface!=="popover"||!ge)return;ge=!1,ke()},q=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new u("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},tt=async(t)=>{if(t.kind!=="projects")q(t.projectId);let r=await D({...C,type:"workspace-read",id:T(E),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new u("HOST_REJECTED","Host did not return workspace data.");return r},ot=async(t,r)=>{if(t.kind!=="projects")q(t.projectId);let d=T(E);ue.set(d,r);try{await N({...C,type:"workspace-subscribe",id:T(E),payload:{subscriptionId:d,query:t}})}catch(l){if(ue.delete(d),!Z)z({...C,type:"workspace-unsubscribe",id:T(E),payload:{subscriptionId:d}});throw l}return()=>{if(!ue.delete(d)||Z)return;z({...C,type:"workspace-unsubscribe",id:T(E),payload:{subscriptionId:d}})}},pr=async(t,r)=>{if(t.kind==="session")q(t.sessionId);if(t.kind==="project")q(t.projectId);let d=T(E);_e.set(d,r);try{await N({...C,type:"shells-subscribe",id:T(E),payload:{subscriptionId:d,scope:t}})}catch(l){if(_e.delete(d),!Z)z({...C,type:"shells-unsubscribe",id:T(E),payload:{subscriptionId:d}});throw l}return()=>{if(!_e.delete(d)||Z)return;z({...C,type:"shells-unsubscribe",id:T(E),payload:{subscriptionId:d}})}},Me=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>st))throw new u("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!Te(t.value))throw new u("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>it)throw new u("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&_?.features?.deviceStorage!==!0)throw new u("UNSUPPORTED","This host does not support device storage.");let r=await D({...C,type:"storage",id:T(E),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new u("HOST_REJECTED","Host did not return storage data.");return r},_o=(t,r)=>_?.features?.popovers!==!0&&!(_?.surface==="popover"&&_.popover?.id===t)?Promise.reject(new u("UNSUPPORTED","This host does not support popovers.")):N({...C,type:"popover-close",id:T(E),payload:r?{id:t,reason:r}:{id:t}}),Eo=(t,r)=>_?.features?.popovers!==!0&&!(_?.surface==="popover"&&_.popover?.id===t)?Promise.reject(new u("UNSUPPORTED","This host does not support popovers.")):N({...C,type:"popover-anchor",id:T(E),payload:{id:t,active:r}});return o.addEventListener("keydown",co,!0),o.addEventListener("pointerover",Ce),o.addEventListener("pointermove",Ce),o.addEventListener("pointerout",lo),o.addEventListener("focus",po),o.addEventListener("blur",uo),{onAction:(t)=>(w=t,()=>{if(w===t)w=null}),listProjects:async()=>{let t=await tt({kind:"projects"});if(t.kind!=="projects")throw new u("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await tt({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new u("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await tt({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new u("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>ot({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>ot({kind:"worktrees",projectId:t},(d)=>{if(d.kind==="worktrees")r(d)}),onSessions:(t,r)=>ot({kind:"sessions",projectId:t},(d)=>{if(d.kind==="sessions")r(d)}),onRunningShells:(t,r)=>pr(t,r),readShellOutput:async(t,r)=>{q(t,Ue);let d=r?.cursor;if(d!==void 0&&(!Number.isInteger(d)||d<0))throw new u("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let l=r?.tailBytes;if(l!==void 0&&(!Number.isInteger(l)||l<1||l>ye))throw new u("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${ye}.`);let R=await D({...C,type:"shell-output",id:T(E),payload:{shellId:t,cursor:d,tailBytes:l}});if(!R||typeof R.output!=="string"||!Number.isFinite(R.cursor))throw new u("HOST_REJECTED","Host did not return shell output.");return R},stopShell:async(t)=>{if(q(t,Ue),(await D({...C,type:"shell-stop",id:T(E),payload:{shellId:t}}))?.stopped!==!0)throw new u("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{q(t),await N({...C,type:"open-session",id:T(E),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let d=Fe(r),l={op:"get",key:t};if(d)l.scope=d;let h=await Me(l);return h.op==="get"&&h.found?h.value:void 0},set:async(t,r,d)=>{let l=Fe(d),h={op:"set",key:t,value:r};if(l)h.scope=l;await Me(h)},delete:async(t,r)=>{let d=Fe(r),l={op:"delete",key:t};if(d)l.scope=d;await Me(l)},keys:async(t)=>{let r=Fe(t),d={op:"keys"};if(r)d.scope=r;let l=await Me(d);if(l.op!=="keys")throw new u("HOST_REJECTED","Expected storage keys.");return l.keys}},onReady:(t)=>{if(i.add(t),_)t(_);return()=>{i.delete(t)}},onDirectory:(t)=>{if(c.add(t),_)t(_.directory);return()=>{c.delete(t)}},onSession:(t)=>{if(S.add(t),_)t(_.session);return()=>{S.delete(t)}},onSessionLifecycle:(t)=>{if(A.add(t),oe)t(oe);return()=>{A.delete(t)}},onConnection:(t)=>{if(O.add(t),_)t(_.connection);return()=>{O.delete(t)}},onSettings:(t)=>{if(p.add(t),_)t(_.settings);return()=>{p.delete(t)}},onItem:(t)=>{if(g.add(t),_)t(_.item);return()=>{g.delete(t)}},onBlock:(t)=>{if(L.add(t),_?.block)t(_.block);return()=>{L.delete(t)}},onServiceEvent:(t)=>(y.add(t),()=>{y.delete(t)}),onStatusControl:(t)=>(x.add(t),()=>{x.delete(t)}),onPopoverClosed:(t)=>(b.add(t),()=>{b.delete(t)}),setStatusControls:(t)=>{if(_?.features?.statusControls!==!0)return Promise.reject(new u("UNSUPPORTED","This host does not support status controls."));if(!Oo(t))return Promise.reject(new u("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return N({...C,type:"status-controls",id:T(E),payload:{controls:t}})},openPopover:(t)=>{if(_?.features?.popovers!==!0)return Promise.reject(new u("UNSUPPORTED","This host does not support popovers."));if(!_t(t))return Promise.reject(new u("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return N({...C,type:"popover-open",id:T(E),payload:t})},closePopover:_o,setPopoverAnchorActive:Eo,onResolve:(t)=>(te=t,()=>{if(te===t)te=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Pe)return Promise.reject(new u("HOST_REJECTED",`Toast message must contain 1 to ${Pe} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>we))return Promise.reject(new u("HOST_REJECTED",`Toast copy text must contain 1 to ${we} characters.`));return N({channel:f,v:m,type:"toast",id:T(E),payload:{...t,message:r}})},openUrl:(t)=>N({channel:f,v:m,type:"open-url",id:T(E),payload:{url:t}}),...Co(N,()=>T(E),(t)=>Promise.reject(new u("HOST_REJECTED",t))),answerBlock:(t)=>N({channel:f,v:m,type:"block-answer",id:T(E),payload:{text:t.trim().slice(0,St)}}),openSurface:(t)=>N({channel:f,v:m,type:"open-surface",id:T(E),payload:{surfaceId:t}}),writeClipboard:(t)=>N({channel:f,v:m,type:"clipboard-write",id:T(E),payload:{text:t}}),compose:(t)=>N({channel:f,v:m,type:"compose",id:T(E),payload:t}),attach:(t)=>N({channel:f,v:m,type:"attach",id:T(E),payload:Se(t)}),startSession:async(t)=>{if(t.projectId!==void 0)q(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")q(r.directory);else{if(r.name!==void 0)q(r.name,200);if(r.baseBranch!==void 0)q(r.baseBranch,200)}let d=await D({channel:f,v:m,type:"start-session",id:T(E),payload:Rt(t)},e.requestTimeoutMs??180000);if(!ft(d))throw new u("HOST_REJECTED","Host did not return a session.");return d},prompt:(t)=>D({channel:f,v:m,type:"prompt",id:T(E),payload:gt(t)}).then((r)=>{if(!mt(r))throw new u("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>N({channel:f,v:m,type:"session-link",id:T(E),payload:Se(t)}),close:()=>N({channel:f,v:m,type:"close",id:T(E)}),oauthStart:()=>N({channel:f,v:m,type:"oauth-start",id:T(E)}),oauthDisconnect:()=>N({channel:f,v:m,type:"oauth-disconnect",id:T(E)}),request:(t)=>(He(t.path)?D({channel:f,v:m,type:"request",id:T(E),payload:t}):Jo()).then((r)=>{if(!Ve(r))throw new u("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(He(t.path)?D({channel:f,v:m,type:"service-request",id:T(E),payload:t}):Jo()).then((r)=>{if(!Ve(r))throw new u("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>D({channel:f,v:m,type:"service-status",id:T(E)}).then((t)=>{if(!It(t))throw new u("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(fe(t)?D({channel:f,v:m,type:"file-read",id:T(E),payload:{path:t}}):ze()).then((r)=>{if(!vt(r))throw new u("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!fe(t))return ze();if(r.length>Ge)return Promise.reject(new u("FILE_TOO_LARGE",`Content is over ${Ge} characters.`));return D({channel:f,v:m,type:"file-write",id:T(E),payload:{path:t,content:r}}).then((d)=>{if(!kt(d))throw new u("HOST_REJECTED","Host did not confirm the write.");return d})},listDir:(t)=>(fe(t)?D({channel:f,v:m,type:"file-list",id:T(E),payload:{path:t}}):ze()).then((r)=>{if(!Ct(r))throw new u("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(fe(t)?D({channel:f,v:m,type:"file-stat",id:T(E),payload:{path:t}}):ze()).then((r)=>{if(!Mt(r))throw new u("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),d=t.system?.trim();if(r.length===0||r.length>Xe)return Promise.reject(new u("HOST_REJECTED",`Prompt must be 1 to ${Xe} characters.`));if(d!==void 0&&(d.length===0||d.length>$e))return Promise.reject(new u("HOST_REJECTED",`System prompt must be 1 to ${$e} characters.`));let l=t.maxOutputTokens===void 0?void 0:Math.min(Ot,Math.max(1,Math.floor(t.maxOutputTokens)));if(l!==void 0&&!Number.isFinite(l))return Promise.reject(new u("HOST_REJECTED","maxOutputTokens must be a number."));let h={prompt:r};if(d!==void 0)h.system=d;if(l!==void 0)h.maxOutputTokens=l;return D({channel:f,v:m,type:"generate",id:T(E),payload:h},e.requestTimeoutMs??ht).then((R)=>{if(!Ut(R))throw new u("HOST_REJECTED","Host did not return generated text.");return R})},onLateGenerateResult:(t)=>{P.add(t);for(let r of B.splice(0))I([t],r);return no(),()=>{P.delete(t)}},openMicrophone:dr,setBadge:(t)=>N({channel:f,v:m,type:"badge",id:T(E),payload:{count:xt(t)}}),setHeight:(t)=>N({channel:f,v:m,type:"resize",id:T(E),payload:{height:bt(t)}}),onFileOpen:(t)=>{if(V.add(t),!de)de=!0,o.addEventListener("keydown",ao,!0);if(se)t(se);return()=>{V.delete(t)}},onFileSnapshot:(t)=>(le=t,()=>{if(le===t)le=null}),onFileSaved:(t)=>(Q.add(t),()=>{Q.delete(t)}),reportFileChange:(t)=>qe({...C,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:io,reportFileUnsupported:()=>qe({...C,type:"file-unsupported"}),dispose:()=>{for(let t of ue.keys())z({...C,type:"workspace-unsubscribe",id:T(E),payload:{subscriptionId:t}});ue.clear();for(let t of _e.keys())z({...C,type:"shells-unsubscribe",id:T(E),payload:{subscriptionId:t}});if(_e.clear(),K)et(),K.release(),K=null;if(Z=!0,te=null,w=null,le=null,V.clear(),Q.clear(),de)o.removeEventListener("keydown",ao,!0);o.removeEventListener("message",so),o.removeEventListener("keydown",co,!0),o.removeEventListener("pointerover",Ce),o.removeEventListener("pointermove",Ce),o.removeEventListener("pointerout",lo),o.removeEventListener("focus",po),o.removeEventListener("blur",uo);for(let t of pe.values())clearTimeout(t.timer),t.reject(new u("HOST_UNAVAILABLE","Host client was disposed."));pe.clear(),i.clear(),c.clear(),S.clear(),A.clear(),O.clear(),p.clear(),g.clear(),L.clear(),y.clear(),x.clear(),b.clear(),P.clear(),B.length=0}}};var Yo=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Rn=new Set(Yo);var Qo=["none","agent","user"];var xn=new Set(Qo);var Rr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],gr=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Zo=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,a]of Rr)o.style.setProperty(n,e.tokens[a]);for(let[n,a,i]of gr){let c=e.tokens[i]??"";o.style.setProperty(n,c),o.style.setProperty(a,c)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},Lt=(e,o)=>{if(Zo(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var xr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},k=(e,o)=>`var(--${e}, var(--oc-${xr[e]}, ${o}))`,ne=k("surface-background","transparent"),Ke=k("surface-elevated","transparent"),me=k("surface-elevated-foreground","inherit"),W=k("surface-foreground","inherit"),M=k("surface-muted-foreground","gray"),br=k("surface-muted","transparent"),ie=k("interactive-border","currentColor"),F=k("interactive-hover","transparent"),ae=k("interactive-active","transparent"),Pt=k("interactive-selection","transparent"),wt=k("interactive-selection-foreground","inherit"),re=k("primary","currentColor"),Dt=k("primary-text","inherit"),Gt=k("error-text","inherit"),Ir=k("font-sans","inherit"),Xt=k("font-mono","monospace"),or=k("radius","9px"),$t=`calc(${or} - 2px)`,qo=`calc(${or} - 4px)`,U=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,er=`background-image: linear-gradient(${F}, ${F});`,Ht=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,Vt="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",tr="box-shadow: var(--oc-sdk-lit);",zt=`inset 0 0.5px 0 0 ${U(W,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,vr=`
:root {
  --oc-sdk-edge: ${U(W,16)};
  --oc-sdk-field-bg: ${Ke};
  --oc-sdk-raised-bg: ${ne};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${U(W,14)};
  --oc-sdk-field-bg: ${U(ne,50,Ke)};
  --oc-sdk-raised-bg: ${Ke};
  --oc-sdk-field-lift: ${zt};
  --oc-sdk-raised-lift: ${zt};
  --oc-sdk-lit: ${zt};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Be=(e)=>{let o=k(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${k(`${e}-text`,"inherit")}; }`},s=(e)=>`calc(${e}rem / 14)`,kr=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${s(8)}; height: ${s(32)}; padding: 0 ${s(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${s(6)}; height: ${s(28)}; padding: 0 ${s(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${s(4)}; height: ${s(24)}; padding: 0 ${s(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${s(14)}; height: ${s(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${s(32)}; padding: 0 ${s(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${s(8)} ${s(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${s(34)}; padding-right: ${s(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${s(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${s(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${s(24)}; height: ${s(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${s(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${s(28)}; padding: 0 ${s(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${s(2)}; min-width: ${s(160)}; max-width: calc(100vw - ${s(16)}); max-height: min(${s(320)}, calc(100vh - ${s(16)})); overflow: auto; padding: ${s(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${s(2)} ${s(2)} ${s(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${s(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${s(8)}; width: 100%; padding: ${s(6)} ${s(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${s(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${s(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${s(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${s(14)}; height: ${s(14)}; margin-top: ${s(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${s(36)}; height: ${s(20)}; --oc-sdk-thumb-travel: ${s(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${s(2)}; left: ${s(2)}; width: ${s(16)}; height: ${s(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${s(2)}; padding: ${s(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${s(6)}; height: ${s(28)}; padding: 0 ${s(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${s(1)} ${s(6)}; font-size: ${s(11)}; font-weight: 500; line-height: ${s(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${s(8)}; width: 100%; padding: ${s(6)} ${s(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${s(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${s(16)} ${s(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${s(4)}; padding: ${s(40)} ${s(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${s(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${s(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${s(16)}; height: ${s(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${s(12)}; height: ${s(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${s(12)}; padding: ${s(8)} ${s(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${s(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${s(8)}; width: 100%; margin: ${s(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${s(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${s(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${s(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${s(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${s(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${s(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${s(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${s(36)}; height: ${s(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${s(44)}; }
  .oc-sdk-check { min-height: ${s(36)}; padding: ${s(8)} 0; }
}
`,rr=`${vr}
.oc-sdk { color: ${W}; font-family: ${Ir}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${er} }
.oc-sdk-mono { font-family: ${Xt}; }
.oc-sdk-muted { color: ${M}; }
${Be("success")}${Be("warning")}${Be("error")}${Be("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${re}; --oc-sdk-tone-text: ${Dt}; }

.oc-sdk-btn { border-radius: ${$t}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${qo}; }
.oc-sdk-btn[data-variant="default"] { color: ${Dt}; background: ${U(re,10,ne)}; border-color: ${U(re,12)}; ${tr} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${U(re,16,ne)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${U(re,22,ne)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${br}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${ae}, ${ae}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${me}; ${Vt} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${ae}, ${ae}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${F}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${ae}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${k("status-error","red")}; color: ${Gt}; background: ${U("var(--oc-sdk-tone)",7,ne)}; border-color: ${U("var(--oc-sdk-tone)",12)}; ${tr} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${U("var(--oc-sdk-tone)",9,ne)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${U("var(--oc-sdk-tone)",11,ne)}; box-shadow: none; }

.oc-sdk-field-note { color: ${M}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Gt}; }
.oc-sdk-input { border-radius: ${$t}; background: var(--oc-sdk-field-bg); color: ${me}; ${Ht("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${M}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Ht(U(W,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Ht(k("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Xt}; }

.oc-sdk-search-icon { color: ${M}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${re}; }
.oc-sdk-search-clear { border-radius: ${qo}; color: ${M}; }
.oc-sdk-search-clear:hover { background: ${F}; color: ${W}; }

.oc-sdk-trigger { border-radius: ${$t}; background: var(--oc-sdk-raised-bg); color: ${me}; ${Vt} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${ae}, ${ae}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${M}; }
.oc-sdk-trigger-chevron { color: ${M}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${me}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Ke}; background-clip: padding-box; color: ${me}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${F}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Pt}; color: ${wt}; }
.oc-sdk-option-check { color: ${W}; }
.oc-sdk-option[data-destructive="true"] { color: ${Gt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${U(k("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${M}; }
.oc-sdk-popup-empty { color: ${M}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${ie}; border-radius: 4px; color: ${W}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${U(W,60,ie)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${ie}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ne}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${re}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${er} }
.oc-sdk-check-desc { color: ${M}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${U(W,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${M}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${W}; }
.oc-sdk-tab[aria-selected="true"] { color: ${wt}; background: ${Pt}; border-color: ${ie}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${me}; background: var(--oc-sdk-raised-bg); ${Vt} }
.oc-sdk-tab-count { color: ${M}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${U(W,6)}; color: ${M}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${U("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${F}; }
.oc-sdk-row[aria-selected="true"] { background: ${Pt}; color: ${wt}; }
.oc-sdk-row-lead { font-family: ${Xt}; color: ${M}; }
.oc-sdk-row-sub { color: ${M}; }
.oc-sdk-row-meta { color: ${M}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${M}; }

.oc-sdk-empty-body { color: ${M}; }

.oc-sdk-spinner { color: ${M}; }
.oc-sdk-spinner-ring { border-color: ${ie}; border-top-color: ${re}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${U("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${M}; }

.oc-sdk-separator { color: ${M}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${U(ie,40)}; }

.oc-sdk-progress-label { color: ${M}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${U(W,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${re}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${k("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${k("success-text","inherit")}; }

.oc-sdk-text a { color: ${Dt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${U(ie,60)}; }
`,G=`
${rt}
${kr}
${rr}`;var nr="oc-sdk-ui-style";var X=(e)=>{let o=document.getElementById(nr);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}nt(document);let n=document.createElement("style");n.id=nr,n.textContent=e,document.head.appendChild(n)},H=(e,o)=>{let n=document.createElement(e);if(o)n.className=o;return n};var ee=(e,o)=>{let n=o??"";if(e.textContent!==n)e.textContent=n},ce=(e,o,n)=>{if(n===void 0||n===null||n==="")e.removeAttribute(o);else if(e.getAttribute(o)!==n)e.setAttribute(o,n)};var Ft=(e,o)=>{ce(e,"data-tone",o&&o!=="neutral"?o:null)},Bt=(e,o)=>{X(G);let n=o,a=H("span","oc-sdk oc-sdk-badge");e.append(a);let i=()=>{ee(a,n.label),Ft(a,n.tone)};return i(),{update:(c)=>{n={...n,...c},i()},dispose:()=>{a.remove()}}};var yr="http://www.w3.org/2000/svg";function j(e,o,n){let a=document.createElement(e);if(o)a.className=o;if(n!==void 0)a.textContent=n;return a}function Y(e,o={},n){let a=document.createElementNS(yr,e);for(let[i,c]of Object.entries(o))a.setAttribute(i,String(c));if(n)a.setAttribute("class",n);return a}function sr(e,o,n=""){let a=j("div","viz-head"),i=j("div","viz-title",o),c=j("div","viz-head-value",n);return a.append(i,c),e.append(a),{el:a,setValue(S){c.textContent=S}}}function Oe(e,o,n){let a=j("div","viz-alert");if(Bt(a,{label:o,tone:"warning"}),n)a.append(j("div","viz-alert-detail",n));e.append(a)}var Wt=!1;function Qe(){if(Wt||document.getElementById("viz-style")){Wt=!0;return}let e=document.createElement("style");e.id="viz-style",e.textContent=Nr,document.head.append(e),Wt=!0}var Nr=`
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
`;function ir(e,o){let n=0,a=()=>{n=0;let i=Math.ceil(e.getBoundingClientRect().height);if(i>0)o.setHeight(i).catch(()=>{})};new ResizeObserver(()=>{if(n!==0)cancelAnimationFrame(n);n=requestAnimationFrame(a)}).observe(e),requestAnimationFrame(a)}function jt(e,o){if(typeof e!=="string"||e.trim()==="")return{ok:!1,name:o,message:"is missing",preview:"(empty)"};try{return{ok:!0,value:JSON.parse(e)}}catch{return{ok:!1,name:o,message:"is not valid JSON",preview:e.slice(0,80)}}}function be(e){if(e&&typeof e==="object"&&!Array.isArray(e))return e;return null}function he(e,o=""){return typeof e==="string"?e:o}function ar(e){if(typeof e==="number"&&Number.isFinite(e))return e;if(typeof e==="string"&&e.trim()!==""){let o=Number(e);if(Number.isFinite(o))return o}return null}function Ie(e,o){if(e.length<=o)return e;return`${e.slice(0,Math.max(1,o-1))}…`}var Lr=new Intl.NumberFormat(void 0,{maximumFractionDigits:2}),v_=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),k_=new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:0});function Ze(e){if(!Number.isFinite(e))return"—";return Lr.format(e)}var Zt=["line","bar","area"],Jt=6,Yt=40;function qt(e){return Zt.includes(e)}function cr(e){let o=be(e);if(!o)return{ok:!1,message:'data must be a JSON object like {"labels":[…],"series":[…]}'};let n=o.labels;if(!Array.isArray(n)||n.length===0)return{ok:!1,message:"data.labels must be a non-empty array of labels"};let a=[],i=n.map((A)=>typeof A==="string"?A:String(A));if(i.length>Yt)i=i.slice(0,Yt),a.push(`Showing the first ${Yt} labels.`);let c=o.series;if(!Array.isArray(c)||c.length===0)return{ok:!1,message:"data.series must be a non-empty array of series"};let S=[];for(let[A,O]of c.slice(0,Jt).entries()){let p=be(O);if(!p)return{ok:!1,message:`data.series[${A}] must be an object with name and values`};let g=p.values;if(!Array.isArray(g))return{ok:!1,message:`data.series[${A}].values must be an array`};let L=g.slice(0,i.length).map((y)=>ar(y));while(L.length<i.length)L.push(null);S.push({name:he(p.name,`Series ${A+1}`)||`Series ${A+1}`,values:L})}if(c.length>Jt)a.push(`Showing the first ${Jt} series.`);return{ok:!0,data:{labels:i,series:S},notes:a}}function Pr(e,o){return{left:46,right:12,top:10,bottom:24,width:Math.max(10,e-46-12),height:Math.max(10,o-10-24)}}function Qt(e,o,n){let[a,i]=o,c=i-a||1;return n.top+(1-(e-a)/c)*n.height}function wr(e,o,n){if(o<=1)return n.left+n.width/2;return n.left+e*n.width/(o-1)}function Dr(e,o){let{POSITIVE_INFINITY:n,NEGATIVE_INFINITY:a}=Number;for(let i of e.series)for(let c of i.values){if(c===null)continue;if(c<n)n=c;if(c>a)a=c}if(!Number.isFinite(n)||!Number.isFinite(a))return[0,1];if(o==="bar")n=Math.min(n,0),a=Math.max(a,0);if(n===a){if(n===0)return[0,1];let i=Math.abs(n)*0.1||1;return[n-i,a+i]}return[n,a]}function lr(e,o,n,a){let i=Pr(n,a),c=Dr(e,o),S=e.labels.length,A=e.series.length,O=i.width/Math.max(1,S),p=O*0.72,g=p/Math.max(1,A),L=e.series.map((y,x)=>{let b=[],P=[],B=[];for(let w=0;w<y.values.length;w+=1){let V=y.values[w]??null;if(V===null){if(B.length>0)b.push(B);B=[];continue}let Q={i:w,value:V,x:wr(w,S,i),y:Qt(V,c,i)};B.push(Q),P.push(Q)}if(B.length>0)b.push(B);let te=[];if(o==="bar"){let w=Qt(0,c,i);for(let V=0;V<y.values.length;V+=1){let Q=y.values[V]??null;if(Q===null)continue;let se=i.left+V*O+(O-p)/2+x*g,de=Qt(Q,c,i);te.push({i:V,value:Q,x:se,y:Math.min(de,w),w:Math.max(1,g-1),h:Math.abs(de-w)})}}return{name:y.name,colorIndex:x%6,segments:b,points:P,bars:te}});return{kind:o,width:n,height:a,area:i,labels:e.labels,series:L,domain:c,barWidth:g}}function Gr(e){let o=e.clientWidth-24;return Math.max(240,Math.floor(o>0?o:600))}function Xr(e,o,n,a){if(!a.ok)return;let i=Gr(e),c=i>=420?168:148,S=lr(a.data,n,i,c),A=`${o||"Chart"}: ${n} chart with ${a.data.series.length} series`,O=Y("svg",{viewBox:`0 0 ${i} ${c}`,width:i,height:c,role:"img","aria-label":A},"viz-chart"),{area:p,domain:g}=S;for(let x of[0.25,0.5,0.75])O.append(Y("line",{x1:p.left,x2:p.left+p.width,y1:p.top+p.height*x,y2:p.top+p.height*x},"viz-grid"));let L=Y("text",{x:p.left-8,y:p.top+4,"text-anchor":"end"},"viz-axis");L.textContent=Ze(g[1]);let y=Y("text",{x:p.left-8,y:p.top+p.height+4,"text-anchor":"end"},"viz-axis");if(y.textContent=Ze(g[0]),O.append(L,y),S.labels.length===1){let x=Y("text",{x:p.left+p.width/2,y:c-6,"text-anchor":"middle"},"viz-axis");x.textContent=Ie(S.labels[0]??"",22),O.append(x)}else{let x=Y("text",{x:p.left,y:c-6,"text-anchor":"start"},"viz-axis");x.textContent=Ie(S.labels[0]??"",22);let b=Y("text",{x:p.left+p.width,y:c-6,"text-anchor":"end"},"viz-axis");b.textContent=Ie(S.labels[S.labels.length-1]??"",22),O.append(x,b)}if(n==="line"||n==="area"){if(n==="area")for(let x of S.series)for(let b of x.segments){if(b.length<2)continue;let P=b[0],B=b[b.length-1];if(!P||!B)continue;let te=[...b.map((w)=>`${w.x},${w.y}`),`${B.x},${p.top+p.height}`,`${P.x},${p.top+p.height}`].join(" ");O.append(Y("polygon",{points:te},`viz-area viz-fill-${x.colorIndex+1}`))}for(let x of S.series)for(let b of x.segments){if(b.length>=2)O.append(Y("polyline",{points:b.map((P)=>`${P.x},${P.y}`).join(" ")},`viz-line viz-stroke-${x.colorIndex+1}`));for(let P of b)O.append(Y("circle",{cx:P.x,cy:P.y,r:2.4},`viz-dot-point viz-fill-${x.colorIndex+1}`))}}else for(let x of S.series)for(let b of x.bars)O.append(Y("rect",{x:b.x,y:b.y,width:b.w,height:b.h,rx:2},`viz-bar viz-fill-${x.colorIndex+1}`));e.append(O)}function $r(e,o){if(!o.ok)return;let n=j("div","viz-table-wrap"),a=j("table","viz-table"),i=document.createElement("thead"),c=document.createElement("tr"),S=document.createElement("th");S.scope="col",S.textContent="Series",c.append(S);for(let O of o.data.labels){let p=document.createElement("th");p.scope="col",p.textContent=O,p.title=O,c.append(p)}i.append(c);let A=document.createElement("tbody");for(let O of o.data.series){let p=document.createElement("tr"),g=document.createElement("th");g.scope="row",g.textContent=O.name,g.title=O.name,p.append(g);for(let L of O.values){let y=document.createElement("td");if(L===null)y.textContent="—",y.className="viz-null";else y.textContent=Ze(L),y.title=String(L);p.append(y)}A.append(p)}a.append(i,A),n.append(a),e.append(n)}function eo(e,o){Qe(),e.replaceChildren();let n=he(o.kind).trim().toLowerCase(),a=n===""?"line":qt(n)?n:"line";if(n!==""&&!qt(n)){Oe(e,`Unknown chart kind "${Ie(n,24)}"`,`Use one of: ${Zt.join(", ")}.`);return}let i=jt(o.data,"data");if(!i.ok){Oe(e,`Could not read ${i.name}`,`${i.name} ${i.message}: ${i.preview}`);return}let c=cr(i.value);if(!c.ok){Oe(e,"Invalid data",c.message);return}let S="Plot",A="";if(typeof o.options==="string"&&o.options.trim()!==""){let p=jt(o.options,"options");if(!p.ok){Oe(e,`Could not read ${p.name}`,`${p.name} ${p.message}: ${p.preview}`);return}let g=be(p.value);if(!g){Oe(e,"Invalid options",'options must be a JSON object like {"title":"Requests","unit":"req"}');return}S=he(g.title,"").trim()||S,A=he(g.unit,"").trim()}sr(e,S,A||`${c.data.series.length} series`);let O=j("div","viz-legend");for(let[p,g]of c.data.series.entries()){let L=j("div","viz-legend-item");L.append(j("span",`viz-dot viz-dot-${p%6+1}`),j("span",void 0,g.name)),O.append(L)}e.append(O),Xr(e,S,a,c),$r(e,c);for(let p of c.notes)e.append(j("p","viz-note",p))}var to=Nt(),ve=document.querySelector("#root");if(ve){ve.style.padding="12px",Qe();let e=null,o=!1;to.onReady((n)=>{if(Lt(n,document.documentElement),e&&!o)o=!0,eo(ve,e)}),to.onBlock((n)=>{e=n.args,o=!0,eo(ve,n.args)}),ir(ve,to)}})();
