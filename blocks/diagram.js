(()=>{var f="openchamber.sdk",m=1;var tt=`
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
`;function ot(e){let o=e.documentElement;if(o.hasAttribute("data-oc-scrollbar-activity"))return;o.setAttribute("data-oc-scrollbar-activity","");let n=new WeakMap;e.addEventListener("scroll",(s)=>{let a=s.target===e?o:s.target;if(!(a instanceof Element))return;if(!a.hasAttribute("data-oc-scrolling"))a.setAttribute("data-oc-scrolling","");let c=n.get(a);if(c!==void 0)clearTimeout(c);n.set(a,setTimeout(()=>{n.delete(a),a.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var lr=`(${ot.toString()})(document);`;var rt=128,nt=65536;var Ce=128;var Me=65536;var st=8000,it=192000,at=120000;var ao=(e)=>{let o=[],n=0,s=0;return{push:(a)=>{o.push(a),s+=a.length;while(s-n>e&&o.length>1){let c=o.shift();s-=c?.length??0,n=0}},pull:(a)=>{let c=0;while(c<a.length&&o.length>0){let T=o[0],S=Math.min(a.length-c,T.length-n);if(a.set(T.subarray(n,n+S),c),c+=S,n+=S,n>=T.length)o.shift(),s-=T.length,n=0}a.fill(0,c)},clear:()=>{o.length=0,n=0,s=0},get size(){return s-n}}};var uo=/^[a-z][a-z0-9-]{0,39}$/;var co=(e)=>Object(e)===e&&!Array.isArray(e),ct=(e,o)=>Object.keys(e).every((n)=>o.includes(n)),lo=(e)=>String(e)===e&&e.length>=1&&e.length<=60,po=(e)=>String(e)===e&&e.length>=1&&e.length<=80,_o=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let o=new Set;for(let n of e){if(!co(n)||!uo.test(n.id)||!lo(n.label))return!1;if(n.disabled!==void 0&&n.disabled!==!0&&n.disabled!==!1)return!1;if(o.has(n.id))return!1;if(o.add(n.id),n.kind==="button"){if(!ct(n,["kind","id","label","disabled"]))return!1;continue}if(n.kind!=="select"||!ct(n,["kind","id","label","value","options","disabled"]))return!1;if(!po(n.value)||!Array.isArray(n.options)||n.options.length<1||n.options.length>16)return!1;let s=new Set;for(let a of n.options){if(!co(a)||!ct(a,["value","label"])||!po(a.value)||!lo(a.label)||s.has(a.value))return!1;s.add(a.value)}if(!s.has(n.value))return!1}return!0};var Eo=["{id}","{segment}","{segments+}"];var Br=new Set(Eo);var To=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var Yr=new Set(To);var Ue=20000000,ye=256;var dt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,So=(e,o)=>{if(e.path!==o.path||e.readOnly!==o.readOnly)return!1;if(e.encoding==="text"||o.encoding==="text")return e.encoding==="text"&&o.encoding==="text"&&e.content===o.content;if(e.bytes.byteLength!==o.bytes.byteLength)return!1;for(let n=0;n<e.bytes.byteLength;n+=1)if(e.bytes[n]!==o.bytes[n])return!1;return!0};var fo=/^[A-Za-z0-9_-]{1,80}$/;var mo=["left","right","top","bottom"];var Ao=(e,o=0,n={remaining:16000})=>{if(--n.remaining<0||o>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let a of s)if(!Ao(a,o+1,n))return!1;return!0},lt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((o)=>/^(0|[1-9]\d*)$/.test(o)&&Number(o)<e.length)&&e.every(lt);if(Object(e)===e){let o=Object.getPrototypeOf(e);return(o===null||o===Object.prototype)&&Object.values(e).every(lt)}return String(e)===e||Number.isFinite(e)},pt=(e)=>{try{if(String(e.id)!==e.id||!fo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!mo.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Ao(e.data)||!lt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var ho=/^[0-9a-f]{7,64}$/i,Oo=(e)=>ho.test(e),ut=255,Ro=(e,o,n)=>({openCommit:(s)=>Oo(s)?e({channel:f,v:m,type:"open-commit",id:o(),payload:{sha:s}}):n("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let a=s.trim();if(!a||a.length>ut)return n(`Base must contain 1 to ${ut} characters.`);return e({channel:f,v:m,type:"open-walkthrough",id:o(),payload:{base:a}})}});var Et=2000;var xo=["file","directory","other","missing"],Tt=(e)=>Boolean(e&&"sessionId"in e),St=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var Ne=500,we=32000,bo=16000,Io=128,vo=200,ko=2000,Co=16000,Mo=80,Uo=200,yo=16000;var No=2000;var ft=20000,Le=1024,Pe=2000000;var De=64000,Ge=8000,mt=4000;var At=960000;var wo=999,Lo=1e4,xe=500,Po=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],Do=["stopped","starting","ready","failed"],_r=new Set(Po),Go=(e)=>_r.has(e),Xo=(e)=>e&&Go(e)?e:"HOST_REJECTED",Se=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(Se);if(Object(e)===e)return Object.values(e).every(Se);return!1},$o=(e)=>Se(e)&&JSON.stringify(e).length<=yo,go=(e)=>e?.trim().slice(0,Uo)??"",fe=(e)=>{let o=e.id.trim().slice(0,Io),n=e.title.trim().slice(0,vo),s=e.url.trim().slice(0,ko),a=e.text?.trim().slice(0,Co),c=e.author?.trim().slice(0,Mo),T=e.kind==="pull"?"pull":"issue",S={providerId:e.providerId.trim(),id:o,title:n||o,url:s,kind:T};if(a)S.text=a;if(c)S.author=c;if(T==="pull"){let b=go(e.branches?.head),C=go(e.branches?.base);if(b&&C)S.branches={head:b,base:C}}if($o(e.data))S.data=e.data;return S},ht=(e)=>{let o=fe(e);if(e.projectId)o.projectId=e.projectId;if(e.navigation)o.navigation=e.navigation;if(e.worktree)o.worktree=e.worktree;return o},Ot=(e)=>{let o={text:e.text.trim().slice(0,bo)};if(e.send)o.send=!0;return o},Rt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(wo,Math.max(0,Math.round(e)))},gt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(Lo,Math.max(0,Math.ceil(e)))};var me=(e)=>e.length>0&&e.length<=Le&&!e.includes("\x00")&&!e.includes("\\");var Xe=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>No)return!1;return!e.split("/").some((n)=>n==="."||n==="..")},Er=new Set(Do),xt=(e)=>Boolean(e&&"status"in e&&Er.has(String(e.status))&&!("body"in e)),$e=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),bt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),It=(e)=>Boolean(e&&"written"in e&&e.written===!0),vt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Tr=new Set(xo),kt=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Tr.has(String(e.kind))&&Number.isFinite(e.size)),Ct=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Sr=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),fr=(e)=>Object(e)===e?e:null,_t=(e)=>String(e)===e&&e.length>0,mr=(e)=>{if(!_t(e.id))return null;if(e.ok===!0){let o={channel:f,v:m,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)o.payload=e.payload;return o}if(e.ok===!1&&_t(e.error))return{channel:f,v:m,type:"result",id:e.id,ok:!1,error:e.error,code:Xo(_t(e.code)?e.code:void 0)};return null},Mt=(e)=>{let o=fr(e);if(!o||o.channel!==f||o.v!==m)return null;if(o.type==="result")return mr(o);if(!Sr.has(String(o.type))||Object(o.payload)!==o.payload)return null;return o};var Ho=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Ar=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class p extends Error{code;constructor(e,o){super(o);this.name="HostRequestError",this.code=e}}var Vo=()=>Promise.reject(new p("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),He=()=>Promise.reject(new p("BAD_PATH",`File path must be 1 to ${Le} characters without NUL or backslash.`)),Ve=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new p("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},E=(e)=>(e.value+=1,`oc-${e.value}`),Ut=(e={})=>{let o=e.target??("window"in globalThis?window:null);if(!o)throw new p("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let n=e.acceptSource??((t)=>t===o.parent),s=e.requestTimeoutMs??ft,a=new Set,c=new Set,T=new Set,S=new Set,b=new Set,C=new Set,h=new Set,x=new Set,M=new Set,A=new Set,g=new Set,P=new Set,J=[],B=null,D=null,K=new Set,w=new Set,Z=null,W=null,ae=!1,ce=new Map,_e=new Map,Ee=new Map,q=!1,_={value:0},u=null,oe=null,Re=!1,ge=!1,Yt=null,j=null,Jt=(t)=>{if(!t)return null;return{sessionId:t.id,phase:t.busy?"started":"completed"}},z=(t)=>{o.parent.postMessage(t,"*")},Qt=()=>{if(q||o.parent===o||P.size===0||u?.features?.lateGenerateResults!==!0)return;z({channel:f,v:m,type:"generate-late-listen"})},I=(t,r)=>{for(let l of t)try{l(r)}catch(d){console.error(d)}},Zt=(t)=>{if(!(t instanceof MessageEvent))return;if(!n(t.source))return;let r=Mt(t.data);if(!r)return;if(r.type==="workspace"){let d=_e.get(r.payload.subscriptionId);if(d)I([d],r.payload.snapshot);return}if(r.type==="shells"){let d=Ee.get(r.payload.subscriptionId);if(d)I([d],r.payload.snapshot);return}if(r.type==="microphone-audio"){j?.queue.push(r.payload.samples);return}if(r.type==="microphone-ended"){let d=j;if(!d)return;j=null,d.release(),I(d.endedListeners,r.payload.reason);return}if(r.type==="ready"){if(u=r.payload,oe=Jt(r.payload.session),I(a,r.payload),I(c,r.payload.directory),I(T,r.payload.session),oe)I(S,oe);if(I(b,r.payload.connection),I(C,r.payload.settings),I(h,r.payload.item),r.payload.block)I(x,r.payload.block);Qt();return}if(r.type==="service-event"){I(M,r.payload);return}if(r.type==="generate-late"){if(P.size===0)J.push(r.payload);else I(P,r.payload);return}if(r.type==="directory"){if(u)u={...u,directory:r.payload.directory};I(c,r.payload.directory);return}if(r.type==="session"){if(u)u={...u,session:r.payload.session};if(!r.payload.session)oe=null;else if(oe?.sessionId!==r.payload.session.id)oe=Jt(r.payload.session);I(T,r.payload.session);return}if(r.type==="session-lifecycle"){oe=r.payload,I(S,r.payload);return}if(r.type==="connection"){if(u)u={...u,connection:r.payload.connection};I(b,r.payload.connection);return}if(r.type==="settings"){if(u)u={...u,settings:r.payload.settings};I(C,r.payload.settings);return}if(r.type==="item"){if(u)u={...u,item:r.payload.item};I(h,r.payload.item);return}if(r.type==="status-control-event"){I(A,r.payload);return}if(r.type==="popover-closed"){I(g,r.payload);return}if(r.type==="action"){let d=(R)=>{if(!q)z({channel:f,v:m,type:"action-result",id:r.id,payload:R})},O=D;if(!O){d({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>O(r.payload)).then(()=>d({ok:!0}),(R)=>{let v=(R instanceof Error?R.message:String(R)).trim();d({ok:!1,error:(v||"Action failed.").slice(0,xe)})});return}if(r.type==="file-open"){let d=r.payload;if(W&&So(W,d))return;W=d,I(K,r.payload);return}if(r.type==="file-saved"){I(w,r.payload.version);return}if(r.type==="file-snapshot"){let d=(v)=>{if(!q)z({channel:f,v:m,type:"file-snapshot-result",id:r.id,payload:v})},O=(v)=>d({error:(v.trim()||"Could not read the edited file.").slice(0,xe)}),R=Z;if(!R){O("This extension does not edit files.");return}Promise.resolve().then(()=>R(r.payload.purpose)).then((v)=>{if(dt(v)>Ue){O(`The file is over ${Ue} ${"bytes"in v?"bytes":"characters"}.`);return}if(v.version.length>ye){O(`The snapshot version is over ${ye} characters.`);return}d({snapshot:"bytes"in v?{bytes:v.bytes,version:v.version}:{content:v.content,version:v.version}})},(v)=>O(v instanceof Error?v.message:String(v)));return}if(r.type==="resolve"){let d=(R)=>{z({channel:f,v:m,type:"resolve-result",id:r.id,payload:R})},O=B;if(!O){d({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>O(r.payload)).then((R)=>d({item:R?fe(R):null}),(R)=>{let v=(R instanceof Error?R.message:String(R)).trim();d({error:(v||"Command failed.").slice(0,xe)})});return}let l=ce.get(r.id);if(!l)return;if(clearTimeout(l.timer),ce.delete(r.id),r.ok){l.resolve(r.payload);return}l.reject(new p(r.code,r.error))};o.addEventListener("message",Zt),z({channel:f,v:m,type:"hello"});let G=(t,r=s)=>{if(q||o.parent===o)return Promise.reject(new p("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((l,d)=>{let O=setTimeout(()=>{ce.delete(t.id),d(new p("HOST_TIMEOUT","Host did not answer in time."))},r);ce.set(t.id,{resolve:l,reject:d,timer:O}),z(t)})},L=(t)=>G(t).then(()=>{return}),U={channel:f,v:m},Qe=(t)=>{if(!q&&o.parent!==o)z(t)},qt=()=>Qe({...U,type:"file-save"}),Ze=()=>{if(!q&&o.parent!==o)z({...U,type:"microphone-close",id:E(_)})},cr=async()=>{if(j)throw new p("HOST_REJECTED","The microphone is already open in this frame.");if(u?.features?.microphone!==!0)throw new p("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let t=globalThis.AudioContext;if(typeof t!=="function")throw new p("UNSUPPORTED","This frame has no Web Audio.");let r=new t;if(r.sampleRate<st||r.sampleRate>it)throw r.close().catch(()=>{return}),new p("UNSUPPORTED",`Audio at ${r.sampleRate} Hz is not supported.`);let l=r.state==="suspended"?r.resume().catch(()=>{return}):void 0,d=ao(Math.round(r.sampleRate/4)),O=r.createScriptProcessor(1024,1,1);O.onaudioprocess=(Q)=>d.pull(Q.outputBuffer.getChannelData(0));let R=r.createMediaStreamDestination();O.connect(R);let v=new Set,Te={queue:d,endedListeners:v,release:()=>{O.onaudioprocess=null,O.disconnect(),d.clear();for(let Q of R.stream.getTracks())Q.stop();r.close().catch(()=>{return})}};j=Te;try{let Q=await G({...U,type:"microphone-open",id:E(_),payload:{sampleRate:r.sampleRate}},at);if(!Q||!("opened"in Q)||Q.opened!==!0)throw new p("HOST_REJECTED","Host did not open the microphone.");if(await l,j!==Te)throw new p("DISCONNECTED","The microphone closed while it was opening.")}catch(Q){if(j===Te)j=null;throw Te.release(),Ze(),Q}return{stream:R.stream,close:()=>{if(j!==Te)return;j=null,Te.release(),Ze()},onEnded:(Q)=>(v.add(Q),()=>{v.delete(Q)})}},eo=(t)=>{if(!Ho(t)||!Ar(t))return;t.preventDefault(),qt()},to=(t)=>{if(!Ho(t)||t.key!=="Escape"||u?.surface!=="popover"||!u.popover)return;t.preventDefault(),so(u.popover.id,"escape").catch(()=>{return})},Ie=()=>{let t=u?.surface==="popover"?u.popover:void 0;if(!t)return;let r=Re||ge;if(Yt===r)return;Yt=r,io(t.id,r).catch(()=>{return})},ve=()=>{if(u?.surface!=="popover"||Re)return;Re=!0,Ie()},oo=(t)=>{if(u?.surface!=="popover"||t.relatedTarget!==null||!Re)return;Re=!1,Ie()},ro=()=>{if(u?.surface!=="popover"||ge)return;ge=!0,Ie()},no=()=>{if(u?.surface!=="popover"||!ge)return;ge=!1,Ie()},ee=(t,r=1024)=>{if(!t.trim()||t.length>r)throw new p("HOST_REJECTED",`Identity must contain 1 to ${r} characters.`)},qe=async(t)=>{if(t.kind!=="projects")ee(t.projectId);let r=await G({...U,type:"workspace-read",id:E(_),payload:t});if(!r||!("kind"in r)||!("state"in r)||r.kind!==t.kind)throw new p("HOST_REJECTED","Host did not return workspace data.");return r},et=async(t,r)=>{if(t.kind!=="projects")ee(t.projectId);let l=E(_);_e.set(l,r);try{await L({...U,type:"workspace-subscribe",id:E(_),payload:{subscriptionId:l,query:t}})}catch(d){if(_e.delete(l),!q)z({...U,type:"workspace-unsubscribe",id:E(_),payload:{subscriptionId:l}});throw d}return()=>{if(!_e.delete(l)||q)return;z({...U,type:"workspace-unsubscribe",id:E(_),payload:{subscriptionId:l}})}},dr=async(t,r)=>{if(t.kind==="session")ee(t.sessionId);if(t.kind==="project")ee(t.projectId);let l=E(_);Ee.set(l,r);try{await L({...U,type:"shells-subscribe",id:E(_),payload:{subscriptionId:l,scope:t}})}catch(d){if(Ee.delete(l),!q)z({...U,type:"shells-unsubscribe",id:E(_),payload:{subscriptionId:l}});throw d}return()=>{if(!Ee.delete(l)||q)return;z({...U,type:"shells-unsubscribe",id:E(_),payload:{subscriptionId:l}})}},ke=async(t)=>{if("key"in t&&(t.key.length===0||t.key.length>rt))throw new p("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(t.op==="set"&&!Se(t.value))throw new p("HOST_REJECTED","Storage values must be JSON.");if(t.op==="set"&&new TextEncoder().encode(JSON.stringify(t.value)).length>nt)throw new p("HOST_REJECTED","Storage value exceeds 64 KiB.");if(t.scope==="device"&&u?.features?.deviceStorage!==!0)throw new p("UNSUPPORTED","This host does not support device storage.");let r=await G({...U,type:"storage",id:E(_),payload:t});if(!r||!("storage"in r)||r.op!==t.op)throw new p("HOST_REJECTED","Host did not return storage data.");return r},so=(t,r)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===t)?Promise.reject(new p("UNSUPPORTED","This host does not support popovers.")):L({...U,type:"popover-close",id:E(_),payload:r?{id:t,reason:r}:{id:t}}),io=(t,r)=>u?.features?.popovers!==!0&&!(u?.surface==="popover"&&u.popover?.id===t)?Promise.reject(new p("UNSUPPORTED","This host does not support popovers.")):L({...U,type:"popover-anchor",id:E(_),payload:{id:t,active:r}});return o.addEventListener("keydown",to,!0),o.addEventListener("pointerover",ve),o.addEventListener("pointermove",ve),o.addEventListener("pointerout",oo),o.addEventListener("focus",ro),o.addEventListener("blur",no),{onAction:(t)=>(D=t,()=>{if(D===t)D=null}),listProjects:async()=>{let t=await qe({kind:"projects"});if(t.kind!=="projects")throw new p("HOST_REJECTED","Expected projects.");return t},listWorktrees:async(t)=>{let r=await qe({kind:"worktrees",projectId:t});if(r.kind!=="worktrees")throw new p("HOST_REJECTED","Expected worktrees.");return r},listSessions:async(t)=>{let r=await qe({kind:"sessions",projectId:t});if(r.kind!=="sessions")throw new p("HOST_REJECTED","Expected sessions.");return r},onProjects:(t)=>et({kind:"projects"},(r)=>{if(r.kind==="projects")t(r)}),onWorktrees:(t,r)=>et({kind:"worktrees",projectId:t},(l)=>{if(l.kind==="worktrees")r(l)}),onSessions:(t,r)=>et({kind:"sessions",projectId:t},(l)=>{if(l.kind==="sessions")r(l)}),onRunningShells:(t,r)=>dr(t,r),readShellOutput:async(t,r)=>{ee(t,Ce);let l=r?.cursor;if(l!==void 0&&(!Number.isInteger(l)||l<0))throw new p("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let d=r?.tailBytes;if(d!==void 0&&(!Number.isInteger(d)||d<1||d>Me))throw new p("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${Me}.`);let R=await G({...U,type:"shell-output",id:E(_),payload:{shellId:t,cursor:l,tailBytes:d}});if(!R||typeof R.output!=="string"||!Number.isFinite(R.cursor))throw new p("HOST_REJECTED","Host did not return shell output.");return R},stopShell:async(t)=>{if(ee(t,Ce),(await G({...U,type:"shell-stop",id:E(_),payload:{shellId:t}}))?.stopped!==!0)throw new p("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(t)=>{ee(t),await L({...U,type:"open-session",id:E(_),payload:{sessionId:t}})},storage:{get:async(t,r)=>{let l=Ve(r),d={op:"get",key:t};if(l)d.scope=l;let O=await ke(d);return O.op==="get"&&O.found?O.value:void 0},set:async(t,r,l)=>{let d=Ve(l),O={op:"set",key:t,value:r};if(d)O.scope=d;await ke(O)},delete:async(t,r)=>{let l=Ve(r),d={op:"delete",key:t};if(l)d.scope=l;await ke(d)},keys:async(t)=>{let r=Ve(t),l={op:"keys"};if(r)l.scope=r;let d=await ke(l);if(d.op!=="keys")throw new p("HOST_REJECTED","Expected storage keys.");return d.keys}},onReady:(t)=>{if(a.add(t),u)t(u);return()=>{a.delete(t)}},onDirectory:(t)=>{if(c.add(t),u)t(u.directory);return()=>{c.delete(t)}},onSession:(t)=>{if(T.add(t),u)t(u.session);return()=>{T.delete(t)}},onSessionLifecycle:(t)=>{if(S.add(t),oe)t(oe);return()=>{S.delete(t)}},onConnection:(t)=>{if(b.add(t),u)t(u.connection);return()=>{b.delete(t)}},onSettings:(t)=>{if(C.add(t),u)t(u.settings);return()=>{C.delete(t)}},onItem:(t)=>{if(h.add(t),u)t(u.item);return()=>{h.delete(t)}},onBlock:(t)=>{if(x.add(t),u?.block)t(u.block);return()=>{x.delete(t)}},onServiceEvent:(t)=>(M.add(t),()=>{M.delete(t)}),onStatusControl:(t)=>(A.add(t),()=>{A.delete(t)}),onPopoverClosed:(t)=>(g.add(t),()=>{g.delete(t)}),setStatusControls:(t)=>{if(u?.features?.statusControls!==!0)return Promise.reject(new p("UNSUPPORTED","This host does not support status controls."));if(!_o(t))return Promise.reject(new p("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return L({...U,type:"status-controls",id:E(_),payload:{controls:t}})},openPopover:(t)=>{if(u?.features?.popovers!==!0)return Promise.reject(new p("UNSUPPORTED","This host does not support popovers."));if(!pt(t))return Promise.reject(new p("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return L({...U,type:"popover-open",id:E(_),payload:t})},closePopover:so,setPopoverAnchorActive:io,onResolve:(t)=>(B=t,()=>{if(B===t)B=null}),toast:(t)=>{let r=t.message.trim();if(!r||r.length>Ne)return Promise.reject(new p("HOST_REJECTED",`Toast message must contain 1 to ${Ne} characters.`));if(t.copy&&t.copy!==!0&&(!t.copy.text.length||t.copy.text.length>we))return Promise.reject(new p("HOST_REJECTED",`Toast copy text must contain 1 to ${we} characters.`));return L({channel:f,v:m,type:"toast",id:E(_),payload:{...t,message:r}})},openUrl:(t)=>L({channel:f,v:m,type:"open-url",id:E(_),payload:{url:t}}),...Ro(L,()=>E(_),(t)=>Promise.reject(new p("HOST_REJECTED",t))),answerBlock:(t)=>L({channel:f,v:m,type:"block-answer",id:E(_),payload:{text:t.trim().slice(0,Et)}}),openSurface:(t)=>L({channel:f,v:m,type:"open-surface",id:E(_),payload:{surfaceId:t}}),writeClipboard:(t)=>L({channel:f,v:m,type:"clipboard-write",id:E(_),payload:{text:t}}),compose:(t)=>L({channel:f,v:m,type:"compose",id:E(_),payload:t}),attach:(t)=>L({channel:f,v:m,type:"attach",id:E(_),payload:fe(t)}),startSession:async(t)=>{if(t.projectId!==void 0)ee(t.projectId);let r=t.worktree;if(r&&r!==!0)if(r.kind==="existing")ee(r.directory);else{if(r.name!==void 0)ee(r.name,200);if(r.baseBranch!==void 0)ee(r.baseBranch,200)}let l=await G({channel:f,v:m,type:"start-session",id:E(_),payload:ht(t)},e.requestTimeoutMs??180000);if(!Tt(l))throw new p("HOST_REJECTED","Host did not return a session.");return l},prompt:(t)=>G({channel:f,v:m,type:"prompt",id:E(_),payload:Ot(t)}).then((r)=>{if(!St(r))throw new p("HOST_REJECTED","Host did not return a prompt result.");return r}),sessionLink:(t)=>L({channel:f,v:m,type:"session-link",id:E(_),payload:fe(t)}),close:()=>L({channel:f,v:m,type:"close",id:E(_)}),oauthStart:()=>L({channel:f,v:m,type:"oauth-start",id:E(_)}),oauthDisconnect:()=>L({channel:f,v:m,type:"oauth-disconnect",id:E(_)}),request:(t)=>(Xe(t.path)?G({channel:f,v:m,type:"request",id:E(_),payload:t}):Vo()).then((r)=>{if(!$e(r))throw new p("HOST_REJECTED","Host request result was empty.");return r}),serviceRequest:(t)=>(Xe(t.path)?G({channel:f,v:m,type:"service-request",id:E(_),payload:t}):Vo()).then((r)=>{if(!$e(r))throw new p("HOST_REJECTED","Host service request result was empty.");return r}),serviceStatus:()=>G({channel:f,v:m,type:"service-status",id:E(_)}).then((t)=>{if(!xt(t))throw new p("HOST_REJECTED","Host did not return service status.");return t}),readFile:(t)=>(me(t)?G({channel:f,v:m,type:"file-read",id:E(_),payload:{path:t}}):He()).then((r)=>{if(!bt(r))throw new p("HOST_REJECTED","Host did not return file content.");return r}),writeFile:(t,r)=>{if(!me(t))return He();if(r.length>Pe)return Promise.reject(new p("FILE_TOO_LARGE",`Content is over ${Pe} characters.`));return G({channel:f,v:m,type:"file-write",id:E(_),payload:{path:t,content:r}}).then((l)=>{if(!It(l))throw new p("HOST_REJECTED","Host did not confirm the write.");return l})},listDir:(t)=>(me(t)?G({channel:f,v:m,type:"file-list",id:E(_),payload:{path:t}}):He()).then((r)=>{if(!vt(r))throw new p("HOST_REJECTED","Host did not return directory entries.");return r}),stat:(t)=>(me(t)?G({channel:f,v:m,type:"file-stat",id:E(_),payload:{path:t}}):He()).then((r)=>{if(!kt(r))throw new p("HOST_REJECTED","Host did not return file status.");return r}),generate:(t)=>{let r=t.prompt.trim(),l=t.system?.trim();if(r.length===0||r.length>De)return Promise.reject(new p("HOST_REJECTED",`Prompt must be 1 to ${De} characters.`));if(l!==void 0&&(l.length===0||l.length>Ge))return Promise.reject(new p("HOST_REJECTED",`System prompt must be 1 to ${Ge} characters.`));let d=t.maxOutputTokens===void 0?void 0:Math.min(mt,Math.max(1,Math.floor(t.maxOutputTokens)));if(d!==void 0&&!Number.isFinite(d))return Promise.reject(new p("HOST_REJECTED","maxOutputTokens must be a number."));let O={prompt:r};if(l!==void 0)O.system=l;if(d!==void 0)O.maxOutputTokens=d;return G({channel:f,v:m,type:"generate",id:E(_),payload:O},e.requestTimeoutMs??At).then((R)=>{if(!Ct(R))throw new p("HOST_REJECTED","Host did not return generated text.");return R})},onLateGenerateResult:(t)=>{P.add(t);for(let r of J.splice(0))I([t],r);return Qt(),()=>{P.delete(t)}},openMicrophone:cr,setBadge:(t)=>L({channel:f,v:m,type:"badge",id:E(_),payload:{count:Rt(t)}}),setHeight:(t)=>L({channel:f,v:m,type:"resize",id:E(_),payload:{height:gt(t)}}),onFileOpen:(t)=>{if(K.add(t),!ae)ae=!0,o.addEventListener("keydown",eo,!0);if(W)t(W);return()=>{K.delete(t)}},onFileSnapshot:(t)=>(Z=t,()=>{if(Z===t)Z=null}),onFileSaved:(t)=>(w.add(t),()=>{w.delete(t)}),reportFileChange:(t)=>Qe({...U,type:"file-change",payload:{dirty:t.dirty,edited:t.edited}}),requestFileSave:qt,reportFileUnsupported:()=>Qe({...U,type:"file-unsupported"}),dispose:()=>{for(let t of _e.keys())z({...U,type:"workspace-unsubscribe",id:E(_),payload:{subscriptionId:t}});_e.clear();for(let t of Ee.keys())z({...U,type:"shells-unsubscribe",id:E(_),payload:{subscriptionId:t}});if(Ee.clear(),j)Ze(),j.release(),j=null;if(q=!0,B=null,D=null,Z=null,K.clear(),w.clear(),ae)o.removeEventListener("keydown",eo,!0);o.removeEventListener("message",Zt),o.removeEventListener("keydown",to,!0),o.removeEventListener("pointerover",ve),o.removeEventListener("pointermove",ve),o.removeEventListener("pointerout",oo),o.removeEventListener("focus",ro),o.removeEventListener("blur",no);for(let t of ce.values())clearTimeout(t.timer),t.reject(new p("HOST_UNAVAILABLE","Host client was disposed."));ce.clear(),a.clear(),c.clear(),T.clear(),S.clear(),b.clear(),C.clear(),h.clear(),x.clear(),M.clear(),A.clear(),g.clear(),P.clear(),J.length=0}}};var zo=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var Sn=new Set(zo);var Fo=["none","agent","user"];var mn=new Set(Fo);var hr=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Or=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],Bo=(e,o)=>{o.style.colorScheme=e.mode;for(let[n,s]of hr)o.style.setProperty(n,e.tokens[s]);for(let[n,s,a]of Or){let c=e.tokens[a]??"";o.style.setProperty(n,c),o.style.setProperty(s,c)}o.style.setProperty("font-family",e.tokens.font),o.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),o.style.setProperty("line-height","1.45"),o.style.setProperty("color",e.tokens.foreground)},yt=(e,o)=>{if(Bo(e.theme,o),o.dataset)o.dataset.ocSurface=e.surface,o.dataset.ocTheme=e.theme.mode};var Rr={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},k=(e,o)=>`var(--${e}, var(--oc-${Rr[e]}, ${o}))`,ne=k("surface-background","transparent"),Fe=k("surface-elevated","transparent"),Ae=k("surface-elevated-foreground","inherit"),Y=k("surface-foreground","inherit"),y=k("surface-muted-foreground","gray"),gr=k("surface-muted","transparent"),de=k("interactive-border","currentColor"),F=k("interactive-hover","transparent"),le=k("interactive-active","transparent"),Nt=k("interactive-selection","transparent"),wt=k("interactive-selection-foreground","inherit"),re=k("primary","currentColor"),Lt=k("primary-text","inherit"),Pt=k("error-text","inherit"),xr=k("font-sans","inherit"),Dt=k("font-mono","monospace"),Yo=k("radius","9px"),Gt=`calc(${Yo} - 2px)`,Ko=`calc(${Yo} - 4px)`,N=(e,o,n="transparent")=>`color-mix(in srgb, ${e} ${o}%, ${n})`,Wo=`background-image: linear-gradient(${F}, ${F});`,Xt=(e,o="0.5px")=>`box-shadow: inset 0 0 0 ${o} ${e}, var(--oc-sdk-field-lift);`,$t="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",jo="box-shadow: var(--oc-sdk-lit);",Ht=`inset 0 0.5px 0 0 ${N(Y,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,br=`
:root {
  --oc-sdk-edge: ${N(Y,16)};
  --oc-sdk-field-bg: ${Fe};
  --oc-sdk-raised-bg: ${ne};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${N(Y,14)};
  --oc-sdk-field-bg: ${N(ne,50,Fe)};
  --oc-sdk-raised-bg: ${Fe};
  --oc-sdk-field-lift: ${Ht};
  --oc-sdk-raised-lift: ${Ht};
  --oc-sdk-lit: ${Ht};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,ze=(e)=>{let o=k(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${o}; --oc-sdk-tone-text: ${k(`${e}-text`,"inherit")}; }`},i=(e)=>`calc(${e}rem / 14)`,Ir=`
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
`,Jo=`${br}
.oc-sdk { color: ${Y}; font-family: ${xr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Wo} }
.oc-sdk-mono { font-family: ${Dt}; }
.oc-sdk-muted { color: ${y}; }
${ze("success")}${ze("warning")}${ze("error")}${ze("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${re}; --oc-sdk-tone-text: ${Lt}; }

.oc-sdk-btn { border-radius: ${Gt}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Ko}; }
.oc-sdk-btn[data-variant="default"] { color: ${Lt}; background: ${N(re,10,ne)}; border-color: ${N(re,12)}; ${jo} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${N(re,16,ne)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${N(re,22,ne)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${gr}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${le}, ${le}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Ae}; ${$t} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${le}, ${le}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${F}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${le}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${k("status-error","red")}; color: ${Pt}; background: ${N("var(--oc-sdk-tone)",7,ne)}; border-color: ${N("var(--oc-sdk-tone)",12)}; ${jo} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${N("var(--oc-sdk-tone)",9,ne)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${N("var(--oc-sdk-tone)",11,ne)}; box-shadow: none; }

.oc-sdk-field-note { color: ${y}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${Pt}; }
.oc-sdk-input { border-radius: ${Gt}; background: var(--oc-sdk-field-bg); color: ${Ae}; ${Xt("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${y}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${Xt(N(Y,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${Xt(k("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${Dt}; }

.oc-sdk-search-icon { color: ${y}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${re}; }
.oc-sdk-search-clear { border-radius: ${Ko}; color: ${y}; }
.oc-sdk-search-clear:hover { background: ${F}; color: ${Y}; }

.oc-sdk-trigger { border-radius: ${Gt}; background: var(--oc-sdk-raised-bg); color: ${Ae}; ${$t} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${F}, ${F}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${le}, ${le}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${y}; }
.oc-sdk-trigger-chevron { color: ${y}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Ae}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${Fe}; background-clip: padding-box; color: ${Ae}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${F}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${Nt}; color: ${wt}; }
.oc-sdk-option-check { color: ${Y}; }
.oc-sdk-option[data-destructive="true"] { color: ${Pt}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${N(k("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${y}; }
.oc-sdk-popup-empty { color: ${y}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${de}; border-radius: 4px; color: ${Y}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${N(Y,60,de)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${de}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${ne}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${re}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Wo} }
.oc-sdk-check-desc { color: ${y}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${N(Y,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${y}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${Y}; }
.oc-sdk-tab[aria-selected="true"] { color: ${wt}; background: ${Nt}; border-color: ${de}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Ae}; background: var(--oc-sdk-raised-bg); ${$t} }
.oc-sdk-tab-count { color: ${y}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${N(Y,6)}; color: ${y}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${N("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${F}; }
.oc-sdk-row[aria-selected="true"] { background: ${Nt}; color: ${wt}; }
.oc-sdk-row-lead { font-family: ${Dt}; color: ${y}; }
.oc-sdk-row-sub { color: ${y}; }
.oc-sdk-row-meta { color: ${y}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${y}; }

.oc-sdk-empty-body { color: ${y}; }

.oc-sdk-spinner { color: ${y}; }
.oc-sdk-spinner-ring { border-color: ${de}; border-top-color: ${re}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${N("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${y}; }

.oc-sdk-separator { color: ${y}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${N(de,40)}; }

.oc-sdk-progress-label { color: ${y}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${N(Y,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${re}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${k("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${k("success-text","inherit")}; }

.oc-sdk-text a { color: ${Lt}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${N(de,60)}; }
`,X=`
${tt}
${Ir}
${Jo}`;var Qo="oc-sdk-ui-style";var H=(e)=>{let o=document.getElementById(Qo);if(o instanceof HTMLStyleElement){if(o.textContent!==e)o.textContent=e;return}ot(document);let n=document.createElement("style");n.id=Qo,n.textContent=e,document.head.appendChild(n)},V=(e,o)=>{let n=document.createElement(e);if(o)n.className=o;return n};var te=(e,o)=>{let n=o??"";if(e.textContent!==n)e.textContent=n},pe=(e,o,n)=>{if(n===void 0||n===null||n==="")e.removeAttribute(o);else if(e.getAttribute(o)!==n)e.setAttribute(o,n)};var Vt=(e,o)=>{pe(e,"data-tone",o&&o!=="neutral"?o:null)},zt=(e,o)=>{H(X);let n=o,s=V("span","oc-sdk oc-sdk-badge");e.append(s);let a=()=>{te(s,n.label),Vt(s,n.tone)};return a(),{update:(c)=>{n={...n,...c},a()},dispose:()=>{s.remove()}}};var Mr="http://www.w3.org/2000/svg";function Zo(e,o,n){let s=document.createElement(e);if(o)s.className=o;if(n!==void 0)s.textContent=n;return s}function se(e,o={},n){let s=document.createElementNS(Mr,e);for(let[a,c]of Object.entries(o))s.setAttribute(a,String(c));if(n)s.setAttribute("class",n);return s}function Oe(e,o,n){let s=Zo("div","viz-alert");if(zt(s,{label:o,tone:"warning"}),n)s.append(Zo("div","viz-alert-detail",n));e.append(s)}var Bt=!1;function Ye(){if(Bt||document.getElementById("viz-style")){Bt=!0;return}let e=document.createElement("style");e.id="viz-style",e.textContent=Ur,document.head.append(e),Bt=!0}var Ur=`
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
`;function qo(e,o){let n=0,s=()=>{n=0;let a=Math.ceil(e.getBoundingClientRect().height);if(a>0)o.setHeight(a).catch(()=>{})};new ResizeObserver(()=>{if(n!==0)cancelAnimationFrame(n);n=requestAnimationFrame(s)}).observe(e),requestAnimationFrame(s)}function er(e,o){if(typeof e!=="string"||e.trim()==="")return{ok:!1,name:o,message:"is missing",preview:"(empty)"};try{return{ok:!0,value:JSON.parse(e)}}catch{return{ok:!1,name:o,message:"is not valid JSON",preview:e.slice(0,80)}}}function Je(e){if(e&&typeof e==="object"&&!Array.isArray(e))return e;return null}function ie(e,o=""){return typeof e==="string"?e:o}function ue(e,o){if(e.length<=o)return e;return`${e.slice(0,Math.max(1,o-1))}…`}var O_=new Intl.NumberFormat(void 0,{maximumFractionDigits:2}),R_=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),g_=new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:0});var Kt=8,tr=["neutral","transform","alt","success","warning","danger"];function nr(e){let o=Je(e);if(!o)return{ok:!1,message:"spec must be a JSON object with nodes and edges"};let n=o.nodes;if(!Array.isArray(n)||n.length===0)return{ok:!1,message:"spec.nodes must be a non-empty array of {id,label,shape}"};let s=[],a=new Set,c=[];for(let[b,C]of n.entries()){let h=Je(C);if(!h)return{ok:!1,message:`spec.nodes[${b}] must be an object`};let x=ie(h.id).trim();if(!x)return{ok:!1,message:`spec.nodes[${b}] has no id`};if(a.has(x)){s.push(`Duplicate node id "${x}" was ignored.`);continue}a.add(x);let M=ie(h.kind,"").trim().toLowerCase();if(M&&!tr.includes(M))s.push(`Node "${x}" has unknown kind "${M}"; drawn neutral.`);c.push({id:x,label:ie(h.label,x)||x,sub:ie(h.sub).trim(),shape:ie(h.shape,"rounded"),kind:tr.includes(M)?M:"neutral",emphasized:h.emphasized===!0})}if(c.length>Kt)c.length=Kt,s.push(`Showing the first ${Kt} nodes.`);let T=o.edges,S=[];if(Array.isArray(T))for(let[b,C]of T.entries()){let h=Je(C);if(!h){s.push(`spec.edges[${b}] is not an object and was skipped.`);continue}let x=ie(h.from).trim(),M=ie(h.to).trim();if(!x||!M){s.push(`spec.edges[${b}] needs both from and to.`);continue}S.push({from:x,to:M,label:ie(h.label).trim(),muted:h.muted===!0})}return{ok:!0,spec:{nodes:c,edges:S,direction:o.direction==="column"?"column":"row"},notes:s}}function or(e,o){let n=e.trim().split(/\s+/).filter(Boolean);if(n.length===0)return[""];let s=[],a="",c=!1;for(let T of n){if(s.length>=2){c=!0;break}let S=a?`${a} ${T}`:T;if(S.length<=o){a=S;continue}if(a)s.push(a),a=T;else s.push(ue(T,o)),a=""}if(s.length<2&&a)s.push(a);if(s.length===0)s.push(ue(e,o));if(c){let T=s[s.length-1]??"";s[s.length-1]=ue(T,Math.max(2,o))}return s.slice(0,2)}function rr(e,o,n){let s=e.w/2,a=e.h/2,c=o===0?Number.POSITIVE_INFINITY:s/Math.abs(o),T=n===0?Number.POSITIVE_INFINITY:a/Math.abs(n),S=Math.min(c,T);return{x:e.x+s+o*S,y:e.y+a+n*S}}function sr(e,o){let n=[],{direction:s,nodes:a}=e,c=a.length,T=[],S=Math.max(260,Math.floor(o)),b=c>0?96:24,C=34;if(s==="row"){let A=c>1?Math.max(8,Math.min(34,(S-c*48)/(c-1))):34;C=A;let g=c===1?Math.min(240,S-16):Math.max(32,(S-A*(c-1))/c),P=58,J=20,B=g*c+A*(c-1),D=(S-B)/2;for(let K=0;K<c;K+=1){let w=a[K];if(!w)continue;let Z=Math.max(5,Math.floor((g-10)/6.2)),W=w.sub?58:42;T.push({id:w.id,label:w.label,lines:or(w.label,Z),sub:ue(w.sub,Math.max(8,Math.floor((g-10)/4.9))),shape:w.shape,kind:w.kind,emphasized:w.emphasized,x:D+K*(g+A),y:J+(P-W)/2,w:g,h:W})}b=J+P+22}else{let g=Math.min(300,Math.max(160,S-16)),P=(S-g)/2,J=8;for(let B=0;B<c;B+=1){let D=a[B];if(!D)continue;let K=Math.max(8,Math.floor((g-12)/6.2)),w=D.sub?58:46;T.push({id:D.id,label:D.label,lines:or(D.label,K),sub:ue(D.sub,Math.max(10,Math.floor((g-12)/4.9))),shape:D.shape,kind:D.kind,emphasized:D.emphasized,x:P,y:J,w:g,h:w}),J+=w+34}b=J-34+10}let h=new Map(T.map((A)=>[A.id,A])),x=e.edges.length>0?e.edges:T.slice(1).map((A,g)=>({from:T[g]?.id??"",to:A.id,label:"",muted:!1})),M=[];for(let A of x){let g=h.get(A.from),P=h.get(A.to);if(!g||!P){let ce=!g?A.from:A.to;n.push(`Edge "${A.from} → ${A.to}" names unknown node "${ce}".`);continue}if(g===P){n.push(`Edge "${A.from} → ${A.to}" loops on itself and was skipped.`);continue}let J=g.x+g.w/2,B=g.y+g.h/2,D=P.x+P.w/2,K=P.y+P.h/2,w=D-J,Z=K-B;if(w===0&&Z===0)continue;let W=rr(g,w,Z),ae=rr(P,-w,-Z);M.push({from:A.from,to:A.to,label:ue(A.label,28),labelAbove:s==="row"&&A.label.length>0&&A.label.length*5.3+8>C,muted:A.muted,x1:W.x,y1:W.y,x2:ae.x,y2:ae.y,midX:(W.x+ae.x)/2,midY:(W.y+ae.y)/2})}return{direction:s,width:S,height:b,boxes:T,arrows:M,warnings:n}}var ir={neutral:"var(--muted-foreground, #64748b)",transform:"var(--viz-transform, #0d9488)",alt:"var(--viz-alt, #8b5cf6)",success:"var(--viz-c2, #16a34a)",warning:"var(--status-warning, #d97706)",danger:"var(--status-error, #dc2626)"},ar="var(--muted-foreground, #64748b)";function yr(e){let o=e.clientWidth-24;return Math.max(240,Math.floor(o>0?o:600))}function Nr(e,o,n){let s=o.x2-o.x1,a=o.y2-o.y1,c=Math.hypot(s,a)||1,T=s/c,S=a/c,b=o.x2-T*7,C=o.y2-S*7,h=-S*3.4,x=T*3.4,M=se("polygon",{points:[`${o.x2},${o.y2}`,`${b+h},${C+x}`,`${b-h},${C-x}`].join(" "),style:`fill:${ar};opacity:${n}`},"viz-arrow-head");e.append(M)}function wr(e,o){let n=se("svg",{viewBox:`0 0 ${o.width} ${o.height}`,width:o.width,height:o.height,role:"img","aria-label":`Diagram with ${o.boxes.length} boxes and ${o.arrows.length} arrows`},"viz-diagram");for(let s of o.arrows){let a=s.muted?0.65:1;if(n.append(se("line",{x1:s.x1,y1:s.y1,x2:s.x2,y2:s.y2,style:`stroke:${ar};stroke-width:1.5;opacity:${a}`},"viz-edge")),Nr(n,s,a),s.label){let c=s.labelAbove?s.midY-13:s.midY,T=se("text",{x:s.midX,y:c+3.3,"text-anchor":"middle"},"viz-edge-label");T.textContent=s.label,n.append(T)}}for(let s of o.boxes){let a=ir[s.kind]??ir.neutral,c=s.shape==="pill"?s.h/2:s.shape==="square"?2:8,T=s.emphasized?{width:2,fill:0.16,weight:700,size:12.5}:{width:1.5,fill:0.12,weight:600,size:11.5};n.append(se("rect",{x:s.x,y:s.y,width:s.w,height:s.h,rx:c,style:`fill:${a};fill-opacity:${T.fill};stroke:${a};stroke-width:${T.width}`},"viz-node"));let S=s.x+s.w/2,b=s.y+s.h/2;if(s.sub){let C=b-((s.lines.length-1)*13+15)/2+4;for(let[x,M]of s.lines.entries()){let A=se("text",{x:S,y:C+x*13,"text-anchor":"middle",style:`font-weight:${T.weight};font-size:${T.size}px`},"viz-node-label");A.textContent=M,n.append(A)}let h=se("text",{x:S,y:C+(s.lines.length-1)*13+15,"text-anchor":"middle",style:`fill:${a};font-size:10px`},"viz-node-label");h.textContent=s.sub,n.append(h)}else{let C=b-(s.lines.length-1)*12/2+4;for(let[h,x]of s.lines.entries()){let M=se("text",{x:S,y:C+h*12,"text-anchor":"middle",style:`font-weight:${T.weight}`},"viz-node-label");M.textContent=x,n.append(M)}}}e.append(n)}function Wt(e,o){Ye(),e.replaceChildren();let n=er(o.spec,"spec");if(!n.ok){Oe(e,`Could not read ${n.name}`,`${n.name} ${n.message}: ${n.preview}`);return}let s=nr(n.value);if(!s.ok){Oe(e,"Invalid diagram",s.message);return}let a=sr(s.spec,yr(e));for(let c of s.notes)Oe(e,"Diagram warning",c);for(let c of a.warnings)Oe(e,"Unknown node in edge",c);if(a.boxes.length===0){Oe(e,"Nothing to draw","spec.nodes did not contain a usable node.");return}wr(e,a)}var jt=Ut(),be=document.querySelector("#root");if(be){be.style.padding="12px",Ye();let e=null,o=!1;jt.onReady((n)=>{if(yt(n,document.documentElement),e&&!o)o=!0,Wt(be,e)}),jt.onBlock((n)=>{e=n.args,o=!0,Wt(be,n.args)}),qo(be,jt)}})();
