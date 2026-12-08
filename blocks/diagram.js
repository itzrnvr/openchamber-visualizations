(()=>{var G="openchamber.sdk",X=1;var It=`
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
`;function kt(e){let t=e.documentElement;if(t.hasAttribute("data-oc-scrollbar-activity"))return;t.setAttribute("data-oc-scrollbar-activity","");let r=new WeakMap;e.addEventListener("scroll",(s)=>{let i=s.target===e?t:s.target;if(!(i instanceof Element))return;if(!i.hasAttribute("data-oc-scrolling"))i.setAttribute("data-oc-scrolling","");let a=r.get(i);if(a!==void 0)clearTimeout(a);r.set(i,setTimeout(()=>{r.delete(i),i.removeAttribute("data-oc-scrolling")},1000))},{capture:!0,passive:!0})}var Hn=`(${kt.toString()})(document);`;var Mt=128,Ct=65536;var et=128;var tt=65536;var yt=8000,Ut=192000,Nt=120000;var yo=(e)=>{let t=[],r=0,s=0;return{push:(i)=>{t.push(i),s+=i.length;while(s-r>e&&t.length>1){let a=t.shift();s-=a?.length??0,r=0}},pull:(i)=>{let a=0;while(a<i.length&&t.length>0){let d=t[0],u=Math.min(i.length-a,d.length-r);if(i.set(d.subarray(r,r+u),a),a+=u,r+=u,r>=d.length)t.shift(),s-=d.length,r=0}i.fill(0,a)},clear:()=>{t.length=0,r=0,s=0},get size(){return s-r}}};var Lo=/^[a-z][a-z0-9-]{0,39}$/;var Uo=(e)=>Object(e)===e&&!Array.isArray(e),wt=(e,t)=>Object.keys(e).every((r)=>t.includes(r)),No=(e)=>String(e)===e&&e.length>=1&&e.length<=60,wo=(e)=>String(e)===e&&e.length>=1&&e.length<=80,Po=(e)=>{if(!Array.isArray(e)||e.length>4)return!1;let t=new Set;for(let r of e){if(!Uo(r)||!Lo.test(r.id)||!No(r.label))return!1;if(r.disabled!==void 0&&r.disabled!==!0&&r.disabled!==!1)return!1;if(t.has(r.id))return!1;if(t.add(r.id),r.kind==="button"){if(!wt(r,["kind","id","label","disabled"]))return!1;continue}if(r.kind!=="select"||!wt(r,["kind","id","label","value","options","disabled"]))return!1;if(!wo(r.value)||!Array.isArray(r.options)||r.options.length<1||r.options.length>16)return!1;let s=new Set;for(let i of r.options){if(!Uo(i)||!wt(i,["value","label"])||!wo(i.value)||!No(i.label)||s.has(i.value))return!1;s.add(i.value)}if(!s.has(r.value))return!1}return!0};var Do=["{id}","{segment}","{segments+}"];var Cr=new Set(Do);var Go=["turn-finished","turn-failed","permission-asked","question-asked","turn-started","session-created","session-archived","session-deleted"];var wr=new Set(Go);var ot=20000000,nt=256;var Lt=(e)=>("bytes"in e)?e.bytes.byteLength:e.content.length,$o=(e,t)=>{if(e.path!==t.path||e.readOnly!==t.readOnly)return!1;if(e.encoding==="text"||t.encoding==="text")return e.encoding==="text"&&t.encoding==="text"&&e.content===t.content;if(e.bytes.byteLength!==t.bytes.byteLength)return!1;for(let r=0;r<e.bytes.byteLength;r+=1)if(e.bytes[r]!==t.bytes[r])return!1;return!0};var Xo=/^[A-Za-z0-9_-]{1,80}$/;var Ho=["left","right","top","bottom"];var Vo=(e,t=0,r={remaining:16000})=>{if(--r.remaining<0||t>=32)return!1;if(e===null)return!0;let s=Array.isArray(e)?e:Object(e)===e?Object.values(e):[];for(let i of s)if(!Vo(i,t+1,r))return!1;return!0},Pt=(e)=>{if(e===null||e===!0||e===!1)return!0;if(Array.isArray(e))return Object.keys(e).every((t)=>/^(0|[1-9]\d*)$/.test(t)&&Number(t)<e.length)&&e.every(Pt);if(Object(e)===e){let t=Object.getPrototypeOf(e);return(t===null||t===Object.prototype)&&Object.values(e).every(Pt)}return String(e)===e||Number.isFinite(e)},Dt=(e)=>{try{if(String(e.id)!==e.id||!Xo.test(e.id)||!Number.isFinite(e.anchor.x)||Math.abs(e.anchor.x)>1e5||!Number.isFinite(e.anchor.y)||Math.abs(e.anchor.y)>1e5||!Number.isFinite(e.anchor.width)||!Number.isFinite(e.anchor.height)||e.anchor.width<=0||e.anchor.height<=0||e.anchor.width>1e5||e.anchor.height>1e5||!Number.isInteger(e.width)||e.width<160||e.width>640||!Number.isInteger(e.height)||e.height<48||e.height>480||e.side!==void 0&&!Ho.includes(e.side)||e.focus!==void 0&&e.focus!==!0&&e.focus!==!1||!Vo(e.data)||!Pt(e.data))return!1;return JSON.stringify(e.data).length<=16000}catch{return!1}};var zo=/^[0-9a-f]{7,64}$/i,Fo=(e)=>zo.test(e),Gt=255,Bo=(e,t,r)=>({openCommit:(s)=>Fo(s)?e({channel:G,v:X,type:"open-commit",id:t(),payload:{sha:s}}):r("Commit id must be 7 to 64 hex characters."),openWalkthrough:({base:s})=>{let i=s.trim();if(!i||i.length>Gt)return r(`Base must contain 1 to ${Gt} characters.`);return e({channel:G,v:X,type:"open-walkthrough",id:t(),payload:{base:i}})}});var Xt=2000;var Wo=["file","directory","other","missing"],Ht=(e)=>Boolean(e&&"sessionId"in e),Vt=(e)=>Boolean(e&&"sent"in e&&!("sessionId"in e));var rt=500,st=32000,jo=16000,Yo=128,Jo=200,Qo=2000,Zo=16000,qo=80,en=200,tn=16000;var on=2000;var zt=20000,it=1024,at=2000000;var ct=64000,lt=8000,Ft=4000;var Bt=960000;var nn=999,rn=1e4,Ye=500,sn=["HOST_UNAVAILABLE","HOST_TIMEOUT","HOST_REJECTED","DISCONNECTED","DISABLED","BAD_PATH","NO_INTEGRATION","NO_SERVICE","SERVICE_FAILED","REQUEST_FAILED","RESPONSE_TOO_LARGE","NO_SESSION","SESSION_BUSY","NOT_GRANTED","NO_DIRECTORY","NOT_FOUND","FILE_TOO_LARGE","DENIED","NO_MODEL","MODEL_FAILED","UNSUPPORTED"],an=["stopped","starting","ready","failed"],Fn=new Set(sn),cn=(e)=>Fn.has(e),ln=(e)=>e&&cn(e)?e:"HOST_REJECTED",He=(e)=>{if(e===void 0)return!1;if(e===null||e===!0||e===!1)return!0;if(String(e)===e)return!0;if(Number(e)===e)return Number.isFinite(e);if(Array.isArray(e))return e.every(He);if(Object(e)===e)return Object.values(e).every(He);return!1},dn=(e)=>He(e)&&JSON.stringify(e).length<=tn,Ko=(e)=>e?.trim().slice(0,en)??"",Ve=(e)=>{let t=e.id.trim().slice(0,Yo),r=e.title.trim().slice(0,Jo),s=e.url.trim().slice(0,Qo),i=e.text?.trim().slice(0,Zo),a=e.author?.trim().slice(0,qo),d=e.kind==="pull"?"pull":"issue",u={providerId:e.providerId.trim(),id:t,title:r||t,url:s,kind:d};if(i)u.text=i;if(a)u.author=a;if(d==="pull"){let S=Ko(e.branches?.head),E=Ko(e.branches?.base);if(S&&E)u.branches={head:S,base:E}}if(dn(e.data))u.data=e.data;return u},Kt=(e)=>{let t=Ve(e);if(e.projectId)t.projectId=e.projectId;if(e.navigation)t.navigation=e.navigation;if(e.worktree)t.worktree=e.worktree;return t},Wt=(e)=>{let t={text:e.text.trim().slice(0,jo)};if(e.send)t.send=!0;return t},jt=(e)=>{if(e===null||!Number.isFinite(e))return null;return Math.min(nn,Math.max(0,Math.round(e)))},Yt=(e)=>{if(!Number.isFinite(e))return 0;return Math.min(rn,Math.max(0,Math.ceil(e)))};var ze=(e)=>e.length>0&&e.length<=it&&!e.includes("\x00")&&!e.includes("\\");var dt=(e)=>{if(!e.startsWith("/")||e.includes("\x00")||e.includes("\\")||e.includes("://"))return!1;if(e.length>on)return!1;return!e.split("/").some((r)=>r==="."||r==="..")},Bn=new Set(an),Jt=(e)=>Boolean(e&&"status"in e&&Bn.has(String(e.status))&&!("body"in e)),ut=(e)=>Boolean(e&&"status"in e&&"body"in e&&Number.isInteger(e.status)),Qt=(e)=>Boolean(e&&"content"in e&&String(e.content)===e.content),Zt=(e)=>Boolean(e&&"written"in e&&e.written===!0),qt=(e)=>Boolean(e&&"entries"in e&&Array.isArray(e.entries)),Kn=new Set(Wo),eo=(e)=>Boolean(e&&"kind"in e&&"size"in e&&Kn.has(String(e.kind))&&Number.isFinite(e.size)),to=(e)=>Boolean(e&&"text"in e&&String(e.text)===e.text&&!("status"in e)),Wn=new Set(["workspace","shells","ready","directory","session","connection","settings","session-lifecycle","item","resolve","action","service-event","status-control-event","popover-closed","file-open","file-snapshot","file-saved","generate-late","microphone-audio","microphone-ended"]),jn=(e)=>Object(e)===e?e:null,$t=(e)=>String(e)===e&&e.length>0,Yn=(e)=>{if(!$t(e.id))return null;if(e.ok===!0){let t={channel:G,v:X,type:"result",id:e.id,ok:!0};if(Object(e.payload)===e.payload)t.payload=e.payload;return t}if(e.ok===!1&&$t(e.error))return{channel:G,v:X,type:"result",id:e.id,ok:!1,error:e.error,code:ln($t(e.code)?e.code:void 0)};return null},oo=(e)=>{let t=jn(e);if(!t||t.channel!==G||t.v!==X)return null;if(t.type==="result")return Yn(t);if(!Wn.has(String(t.type))||Object(t.payload)!==t.payload)return null;return t};var un=(e)=>("key"in e)&&("metaKey"in e)&&("ctrlKey"in e),Jn=(e)=>(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==="s";class g extends Error{code;constructor(e,t){super(t);this.name="HostRequestError",this.code=e}}var pn=()=>Promise.reject(new g("BAD_PATH",'Request path must start with "/" and stay on the declared origin.')),pt=()=>Promise.reject(new g("BAD_PATH",`File path must be 1 to ${it} characters without NUL or backslash.`)),_t=(e)=>{if(e===void 0)return;if(Object(e)!==e||Array.isArray(e)||e.scope!==void 0&&e.scope!=="instance"&&e.scope!=="device")throw new g("HOST_REJECTED",'Storage scope must be "instance" or "device".');return e.scope==="device"?"device":void 0},M=(e)=>(e.value+=1,`oc-${e.value}`),no=(e={})=>{let t=e.target??("window"in globalThis?window:null);if(!t)throw new g("HOST_UNAVAILABLE","No window. connectHost runs in a browser frame.");let r=e.acceptSource??((o)=>o===t.parent),s=e.requestTimeoutMs??zt,i=new Set,a=new Set,d=new Set,u=new Set,S=new Set,E=new Set,p=new Set,f=new Set,x=new Set,D=new Set,y=new Set,T=new Set,b=[],A=null,C=null,U=new Set,N=new Set,_=null,k=null,de=!1,ie=new Map,re=new Map,ue=new Map,fe=!1,v={value:0},c=null,w=null,O=!1,I=!1,L=null,P=null,z=(o)=>{if(!o)return null;return{sessionId:o.id,phase:o.busy?"started":"completed"}},B=(o)=>{t.parent.postMessage(o,"*")},ge=()=>{if(fe||t.parent===t||T.size===0||c?.features?.lateGenerateResults!==!0)return;B({channel:G,v:X,type:"generate-late-listen"})},K=(o,n)=>{for(let h of o)try{h(n)}catch(m){console.error(m)}},Ne=(o)=>{if(!(o instanceof MessageEvent))return;if(!r(o.source))return;let n=oo(o.data);if(!n)return;if(n.type==="workspace"){let m=re.get(n.payload.subscriptionId);if(m)K([m],n.payload.snapshot);return}if(n.type==="shells"){let m=ue.get(n.payload.subscriptionId);if(m)K([m],n.payload.snapshot);return}if(n.type==="microphone-audio"){P?.queue.push(n.payload.samples);return}if(n.type==="microphone-ended"){let m=P;if(!m)return;P=null,m.release(),K(m.endedListeners,n.payload.reason);return}if(n.type==="ready"){if(c=n.payload,w=z(n.payload.session),K(i,n.payload),K(a,n.payload.directory),K(d,n.payload.session),w)K(u,w);if(K(S,n.payload.connection),K(E,n.payload.settings),K(p,n.payload.item),n.payload.block)K(f,n.payload.block);ge();return}if(n.type==="service-event"){K(x,n.payload);return}if(n.type==="generate-late"){if(T.size===0)b.push(n.payload);else K(T,n.payload);return}if(n.type==="directory"){if(c)c={...c,directory:n.payload.directory};K(a,n.payload.directory);return}if(n.type==="session"){if(c)c={...c,session:n.payload.session};if(!n.payload.session)w=null;else if(w?.sessionId!==n.payload.session.id)w=z(n.payload.session);K(d,n.payload.session);return}if(n.type==="session-lifecycle"){w=n.payload,K(u,n.payload);return}if(n.type==="connection"){if(c)c={...c,connection:n.payload.connection};K(S,n.payload.connection);return}if(n.type==="settings"){if(c)c={...c,settings:n.payload.settings};K(E,n.payload.settings);return}if(n.type==="item"){if(c)c={...c,item:n.payload.item};K(p,n.payload.item);return}if(n.type==="status-control-event"){K(D,n.payload);return}if(n.type==="popover-closed"){K(y,n.payload);return}if(n.type==="action"){let m=(Y)=>{if(!fe)B({channel:G,v:X,type:"action-result",id:n.id,payload:Y})},j=C;if(!j){m({ok:!1,error:"This extension does not handle background actions."});return}Promise.resolve().then(()=>j(n.payload)).then(()=>m({ok:!0}),(Y)=>{let q=(Y instanceof Error?Y.message:String(Y)).trim();m({ok:!1,error:(q||"Action failed.").slice(0,Ye)})});return}if(n.type==="file-open"){let m=n.payload;if(k&&$o(k,m))return;k=m,K(U,n.payload);return}if(n.type==="file-saved"){K(N,n.payload.version);return}if(n.type==="file-snapshot"){let m=(q)=>{if(!fe)B({channel:G,v:X,type:"file-snapshot-result",id:n.id,payload:q})},j=(q)=>m({error:(q.trim()||"Could not read the edited file.").slice(0,Ye)}),Y=_;if(!Y){j("This extension does not edit files.");return}Promise.resolve().then(()=>Y(n.payload.purpose)).then((q)=>{if(Lt(q)>ot){j(`The file is over ${ot} ${"bytes"in q?"bytes":"characters"}.`);return}if(q.version.length>nt){j(`The snapshot version is over ${nt} characters.`);return}m({snapshot:"bytes"in q?{bytes:q.bytes,version:q.version}:{content:q.content,version:q.version}})},(q)=>j(q instanceof Error?q.message:String(q)));return}if(n.type==="resolve"){let m=(Y)=>{B({channel:G,v:X,type:"resolve-result",id:n.id,payload:Y})},j=A;if(!j){m({error:"This extension does not resolve commands."});return}Promise.resolve().then(()=>j(n.payload)).then((Y)=>m({item:Y?Ve(Y):null}),(Y)=>{let q=(Y instanceof Error?Y.message:String(Y)).trim();m({error:(q||"Command failed.").slice(0,Ye)})});return}let h=ie.get(n.id);if(!h)return;if(clearTimeout(h.timer),ie.delete(n.id),n.ok){h.resolve(n.payload);return}h.reject(new g(n.code,n.error))};t.addEventListener("message",Ne),B({channel:G,v:X,type:"hello"});let Z=(o,n=s)=>{if(fe||t.parent===t)return Promise.reject(new g("HOST_UNAVAILABLE","No host frame. This page is not in an iframe."));return new Promise((h,m)=>{let j=setTimeout(()=>{ie.delete(o.id),m(new g("HOST_TIMEOUT","Host did not answer in time."))},n);ie.set(o.id,{resolve:h,reject:m,timer:j}),B(o)})},W=(o)=>Z(o).then(()=>{return}),J={channel:G,v:X},je=(o)=>{if(!fe&&t.parent!==t)B(o)},we=()=>je({...J,type:"file-save"}),Ge=()=>{if(!fe&&t.parent!==t)B({...J,type:"microphone-close",id:M(v)})},ve=async()=>{if(P)throw new g("HOST_REJECTED","The microphone is already open in this frame.");if(c?.features?.microphone!==!0)throw new g("UNSUPPORTED","This OpenChamber cannot share the microphone with extensions.");let o=globalThis.AudioContext;if(typeof o!=="function")throw new g("UNSUPPORTED","This frame has no Web Audio.");let n=new o;if(n.sampleRate<yt||n.sampleRate>Ut)throw n.close().catch(()=>{return}),new g("UNSUPPORTED",`Audio at ${n.sampleRate} Hz is not supported.`);let h=n.state==="suspended"?n.resume().catch(()=>{return}):void 0,m=yo(Math.round(n.sampleRate/4)),j=n.createScriptProcessor(1024,1,1);j.onaudioprocess=(be)=>m.pull(be.outputBuffer.getChannelData(0));let Y=n.createMediaStreamDestination();j.connect(Y);let q=new Set,Xe={queue:m,endedListeners:q,release:()=>{j.onaudioprocess=null,j.disconnect(),m.clear();for(let be of Y.stream.getTracks())be.stop();n.close().catch(()=>{return})}};P=Xe;try{let be=await Z({...J,type:"microphone-open",id:M(v),payload:{sampleRate:n.sampleRate}},Nt);if(!be||!("opened"in be)||be.opened!==!0)throw new g("HOST_REJECTED","Host did not open the microphone.");if(await h,P!==Xe)throw new g("DISCONNECTED","The microphone closed while it was opening.")}catch(be){if(P===Xe)P=null;throw Xe.release(),Ge(),be}return{stream:Y.stream,close:()=>{if(P!==Xe)return;P=null,Xe.release(),Ge()},onEnded:(be)=>(q.add(be),()=>{q.delete(be)})}},ae=(o)=>{if(!un(o)||!Jn(o))return;o.preventDefault(),we()},se=(o)=>{if(!un(o)||o.key!=="Escape"||c?.surface!=="popover"||!c.popover)return;o.preventDefault(),Re(c.popover.id,"escape").catch(()=>{return})},Oe=()=>{let o=c?.surface==="popover"?c.popover:void 0;if(!o)return;let n=O||I;if(L===n)return;L=n,$e(o.id,n).catch(()=>{return})},Te=()=>{if(c?.surface!=="popover"||O)return;O=!0,Oe()},R=(o)=>{if(c?.surface!=="popover"||o.relatedTarget!==null||!O)return;O=!1,Oe()},V=()=>{if(c?.surface!=="popover"||I)return;I=!0,Oe()},Q=()=>{if(c?.surface!=="popover"||!I)return;I=!1,Oe()},H=(o,n=1024)=>{if(!o.trim()||o.length>n)throw new g("HOST_REJECTED",`Identity must contain 1 to ${n} characters.`)},ne=async(o)=>{if(o.kind!=="projects")H(o.projectId);let n=await Z({...J,type:"workspace-read",id:M(v),payload:o});if(!n||!("kind"in n)||!("state"in n)||n.kind!==o.kind)throw new g("HOST_REJECTED","Host did not return workspace data.");return n},ce=async(o,n)=>{if(o.kind!=="projects")H(o.projectId);let h=M(v);re.set(h,n);try{await W({...J,type:"workspace-subscribe",id:M(v),payload:{subscriptionId:h,query:o}})}catch(m){if(re.delete(h),!fe)B({...J,type:"workspace-unsubscribe",id:M(v),payload:{subscriptionId:h}});throw m}return()=>{if(!re.delete(h)||fe)return;B({...J,type:"workspace-unsubscribe",id:M(v),payload:{subscriptionId:h}})}},ke=async(o,n)=>{if(o.kind==="session")H(o.sessionId);if(o.kind==="project")H(o.projectId);let h=M(v);ue.set(h,n);try{await W({...J,type:"shells-subscribe",id:M(v),payload:{subscriptionId:h,scope:o}})}catch(m){if(ue.delete(h),!fe)B({...J,type:"shells-unsubscribe",id:M(v),payload:{subscriptionId:h}});throw m}return()=>{if(!ue.delete(h)||fe)return;B({...J,type:"shells-unsubscribe",id:M(v),payload:{subscriptionId:h}})}},me=async(o)=>{if("key"in o&&(o.key.length===0||o.key.length>Mt))throw new g("HOST_REJECTED","Storage key must contain 1 to 128 characters.");if(o.op==="set"&&!He(o.value))throw new g("HOST_REJECTED","Storage values must be JSON.");if(o.op==="set"&&new TextEncoder().encode(JSON.stringify(o.value)).length>Ct)throw new g("HOST_REJECTED","Storage value exceeds 64 KiB.");if(o.scope==="device"&&c?.features?.deviceStorage!==!0)throw new g("UNSUPPORTED","This host does not support device storage.");let n=await Z({...J,type:"storage",id:M(v),payload:o});if(!n||!("storage"in n)||n.op!==o.op)throw new g("HOST_REJECTED","Host did not return storage data.");return n},Re=(o,n)=>c?.features?.popovers!==!0&&!(c?.surface==="popover"&&c.popover?.id===o)?Promise.reject(new g("UNSUPPORTED","This host does not support popovers.")):W({...J,type:"popover-close",id:M(v),payload:n?{id:o,reason:n}:{id:o}}),$e=(o,n)=>c?.features?.popovers!==!0&&!(c?.surface==="popover"&&c.popover?.id===o)?Promise.reject(new g("UNSUPPORTED","This host does not support popovers.")):W({...J,type:"popover-anchor",id:M(v),payload:{id:o,active:n}});return t.addEventListener("keydown",se,!0),t.addEventListener("pointerover",Te),t.addEventListener("pointermove",Te),t.addEventListener("pointerout",R),t.addEventListener("focus",V),t.addEventListener("blur",Q),{onAction:(o)=>(C=o,()=>{if(C===o)C=null}),listProjects:async()=>{let o=await ne({kind:"projects"});if(o.kind!=="projects")throw new g("HOST_REJECTED","Expected projects.");return o},listWorktrees:async(o)=>{let n=await ne({kind:"worktrees",projectId:o});if(n.kind!=="worktrees")throw new g("HOST_REJECTED","Expected worktrees.");return n},listSessions:async(o)=>{let n=await ne({kind:"sessions",projectId:o});if(n.kind!=="sessions")throw new g("HOST_REJECTED","Expected sessions.");return n},onProjects:(o)=>ce({kind:"projects"},(n)=>{if(n.kind==="projects")o(n)}),onWorktrees:(o,n)=>ce({kind:"worktrees",projectId:o},(h)=>{if(h.kind==="worktrees")n(h)}),onSessions:(o,n)=>ce({kind:"sessions",projectId:o},(h)=>{if(h.kind==="sessions")n(h)}),onRunningShells:(o,n)=>ke(o,n),readShellOutput:async(o,n)=>{H(o,et);let h=n?.cursor;if(h!==void 0&&(!Number.isInteger(h)||h<0))throw new g("HOST_REJECTED","Shell output cursor must be a non-negative integer.");let m=n?.tailBytes;if(m!==void 0&&(!Number.isInteger(m)||m<1||m>tt))throw new g("HOST_REJECTED",`Shell output tailBytes must be an integer between 1 and ${tt}.`);let Y=await Z({...J,type:"shell-output",id:M(v),payload:{shellId:o,cursor:h,tailBytes:m}});if(!Y||typeof Y.output!=="string"||!Number.isFinite(Y.cursor))throw new g("HOST_REJECTED","Host did not return shell output.");return Y},stopShell:async(o)=>{if(H(o,et),(await Z({...J,type:"shell-stop",id:M(v),payload:{shellId:o}}))?.stopped!==!0)throw new g("HOST_REJECTED","Host did not stop the shell.");return{stopped:!0}},openSession:async(o)=>{H(o),await W({...J,type:"open-session",id:M(v),payload:{sessionId:o}})},storage:{get:async(o,n)=>{let h=_t(n),m={op:"get",key:o};if(h)m.scope=h;let j=await me(m);return j.op==="get"&&j.found?j.value:void 0},set:async(o,n,h)=>{let m=_t(h),j={op:"set",key:o,value:n};if(m)j.scope=m;await me(j)},delete:async(o,n)=>{let h=_t(n),m={op:"delete",key:o};if(h)m.scope=h;await me(m)},keys:async(o)=>{let n=_t(o),h={op:"keys"};if(n)h.scope=n;let m=await me(h);if(m.op!=="keys")throw new g("HOST_REJECTED","Expected storage keys.");return m.keys}},onReady:(o)=>{if(i.add(o),c)o(c);return()=>{i.delete(o)}},onDirectory:(o)=>{if(a.add(o),c)o(c.directory);return()=>{a.delete(o)}},onSession:(o)=>{if(d.add(o),c)o(c.session);return()=>{d.delete(o)}},onSessionLifecycle:(o)=>{if(u.add(o),w)o(w);return()=>{u.delete(o)}},onConnection:(o)=>{if(S.add(o),c)o(c.connection);return()=>{S.delete(o)}},onSettings:(o)=>{if(E.add(o),c)o(c.settings);return()=>{E.delete(o)}},onItem:(o)=>{if(p.add(o),c)o(c.item);return()=>{p.delete(o)}},onBlock:(o)=>{if(f.add(o),c?.block)o(c.block);return()=>{f.delete(o)}},onServiceEvent:(o)=>(x.add(o),()=>{x.delete(o)}),onStatusControl:(o)=>(D.add(o),()=>{D.delete(o)}),onPopoverClosed:(o)=>(y.add(o),()=>{y.delete(o)}),setStatusControls:(o)=>{if(c?.features?.statusControls!==!0)return Promise.reject(new g("UNSUPPORTED","This host does not support status controls."));if(!Po(o))return Promise.reject(new g("HOST_REJECTED","Status controls must have unique bounded ids and valid selected options."));return W({...J,type:"status-controls",id:M(v),payload:{controls:o}})},openPopover:(o)=>{if(c?.features?.popovers!==!0)return Promise.reject(new g("UNSUPPORTED","This host does not support popovers."));if(!Dt(o))return Promise.reject(new g("HOST_REJECTED","Popover requests need bounded geometry and JSON data."));return W({...J,type:"popover-open",id:M(v),payload:o})},closePopover:Re,setPopoverAnchorActive:$e,onResolve:(o)=>(A=o,()=>{if(A===o)A=null}),toast:(o)=>{let n=o.message.trim();if(!n||n.length>rt)return Promise.reject(new g("HOST_REJECTED",`Toast message must contain 1 to ${rt} characters.`));if(o.copy&&o.copy!==!0&&(!o.copy.text.length||o.copy.text.length>st))return Promise.reject(new g("HOST_REJECTED",`Toast copy text must contain 1 to ${st} characters.`));return W({channel:G,v:X,type:"toast",id:M(v),payload:{...o,message:n}})},openUrl:(o)=>W({channel:G,v:X,type:"open-url",id:M(v),payload:{url:o}}),...Bo(W,()=>M(v),(o)=>Promise.reject(new g("HOST_REJECTED",o))),answerBlock:(o)=>W({channel:G,v:X,type:"block-answer",id:M(v),payload:{text:o.trim().slice(0,Xt)}}),openSurface:(o)=>W({channel:G,v:X,type:"open-surface",id:M(v),payload:{surfaceId:o}}),writeClipboard:(o)=>W({channel:G,v:X,type:"clipboard-write",id:M(v),payload:{text:o}}),compose:(o)=>W({channel:G,v:X,type:"compose",id:M(v),payload:o}),attach:(o)=>W({channel:G,v:X,type:"attach",id:M(v),payload:Ve(o)}),startSession:async(o)=>{if(o.projectId!==void 0)H(o.projectId);let n=o.worktree;if(n&&n!==!0)if(n.kind==="existing")H(n.directory);else{if(n.name!==void 0)H(n.name,200);if(n.baseBranch!==void 0)H(n.baseBranch,200)}let h=await Z({channel:G,v:X,type:"start-session",id:M(v),payload:Kt(o)},e.requestTimeoutMs??180000);if(!Ht(h))throw new g("HOST_REJECTED","Host did not return a session.");return h},prompt:(o)=>Z({channel:G,v:X,type:"prompt",id:M(v),payload:Wt(o)}).then((n)=>{if(!Vt(n))throw new g("HOST_REJECTED","Host did not return a prompt result.");return n}),sessionLink:(o)=>W({channel:G,v:X,type:"session-link",id:M(v),payload:Ve(o)}),close:()=>W({channel:G,v:X,type:"close",id:M(v)}),oauthStart:()=>W({channel:G,v:X,type:"oauth-start",id:M(v)}),oauthDisconnect:()=>W({channel:G,v:X,type:"oauth-disconnect",id:M(v)}),request:(o)=>(dt(o.path)?Z({channel:G,v:X,type:"request",id:M(v),payload:o}):pn()).then((n)=>{if(!ut(n))throw new g("HOST_REJECTED","Host request result was empty.");return n}),serviceRequest:(o)=>(dt(o.path)?Z({channel:G,v:X,type:"service-request",id:M(v),payload:o}):pn()).then((n)=>{if(!ut(n))throw new g("HOST_REJECTED","Host service request result was empty.");return n}),serviceStatus:()=>Z({channel:G,v:X,type:"service-status",id:M(v)}).then((o)=>{if(!Jt(o))throw new g("HOST_REJECTED","Host did not return service status.");return o}),readFile:(o)=>(ze(o)?Z({channel:G,v:X,type:"file-read",id:M(v),payload:{path:o}}):pt()).then((n)=>{if(!Qt(n))throw new g("HOST_REJECTED","Host did not return file content.");return n}),writeFile:(o,n)=>{if(!ze(o))return pt();if(n.length>at)return Promise.reject(new g("FILE_TOO_LARGE",`Content is over ${at} characters.`));return Z({channel:G,v:X,type:"file-write",id:M(v),payload:{path:o,content:n}}).then((h)=>{if(!Zt(h))throw new g("HOST_REJECTED","Host did not confirm the write.");return h})},listDir:(o)=>(ze(o)?Z({channel:G,v:X,type:"file-list",id:M(v),payload:{path:o}}):pt()).then((n)=>{if(!qt(n))throw new g("HOST_REJECTED","Host did not return directory entries.");return n}),stat:(o)=>(ze(o)?Z({channel:G,v:X,type:"file-stat",id:M(v),payload:{path:o}}):pt()).then((n)=>{if(!eo(n))throw new g("HOST_REJECTED","Host did not return file status.");return n}),generate:(o)=>{let n=o.prompt.trim(),h=o.system?.trim();if(n.length===0||n.length>ct)return Promise.reject(new g("HOST_REJECTED",`Prompt must be 1 to ${ct} characters.`));if(h!==void 0&&(h.length===0||h.length>lt))return Promise.reject(new g("HOST_REJECTED",`System prompt must be 1 to ${lt} characters.`));let m=o.maxOutputTokens===void 0?void 0:Math.min(Ft,Math.max(1,Math.floor(o.maxOutputTokens)));if(m!==void 0&&!Number.isFinite(m))return Promise.reject(new g("HOST_REJECTED","maxOutputTokens must be a number."));let j={prompt:n};if(h!==void 0)j.system=h;if(m!==void 0)j.maxOutputTokens=m;return Z({channel:G,v:X,type:"generate",id:M(v),payload:j},e.requestTimeoutMs??Bt).then((Y)=>{if(!to(Y))throw new g("HOST_REJECTED","Host did not return generated text.");return Y})},onLateGenerateResult:(o)=>{T.add(o);for(let n of b.splice(0))K([o],n);return ge(),()=>{T.delete(o)}},openMicrophone:ve,setBadge:(o)=>W({channel:G,v:X,type:"badge",id:M(v),payload:{count:jt(o)}}),setHeight:(o)=>W({channel:G,v:X,type:"resize",id:M(v),payload:{height:Yt(o)}}),onFileOpen:(o)=>{if(U.add(o),!de)de=!0,t.addEventListener("keydown",ae,!0);if(k)o(k);return()=>{U.delete(o)}},onFileSnapshot:(o)=>(_=o,()=>{if(_===o)_=null}),onFileSaved:(o)=>(N.add(o),()=>{N.delete(o)}),reportFileChange:(o)=>je({...J,type:"file-change",payload:{dirty:o.dirty,edited:o.edited}}),requestFileSave:we,reportFileUnsupported:()=>je({...J,type:"file-unsupported"}),dispose:()=>{for(let o of re.keys())B({...J,type:"workspace-unsubscribe",id:M(v),payload:{subscriptionId:o}});re.clear();for(let o of ue.keys())B({...J,type:"shells-unsubscribe",id:M(v),payload:{subscriptionId:o}});if(ue.clear(),P)Ge(),P.release(),P=null;if(fe=!0,A=null,C=null,_=null,U.clear(),N.clear(),de)t.removeEventListener("keydown",ae,!0);t.removeEventListener("message",Ne),t.removeEventListener("keydown",se,!0),t.removeEventListener("pointerover",Te),t.removeEventListener("pointermove",Te),t.removeEventListener("pointerout",R),t.removeEventListener("focus",V),t.removeEventListener("blur",Q);for(let o of ie.values())clearTimeout(o.timer),o.reject(new g("HOST_UNAVAILABLE","Host client was disposed."));ie.clear(),i.clear(),a.clear(),d.clear(),u.clear(),S.clear(),E.clear(),p.clear(),f.clear(),x.clear(),D.clear(),y.clear(),T.clear(),b.length=0}}};var _n=["browser.open","browser.snapshot","browser.click","browser.type","browser.select","browser.scroll","browser.back","browser.forward","browser.inspect","browser.capture","browser.resize","browser.close"];var es=new Set(_n);var En=["none","agent","user"];var os=new Set(En);var Qn=[["--oc-bg","background"],["--oc-elevated","elevated"],["--oc-fg","foreground"],["--oc-muted","muted"],["--oc-subtle","subtle"],["--oc-border","border"],["--oc-hover","hover"],["--oc-selection","selection"],["--oc-focus","focus"],["--oc-primary","primary"],["--oc-muted-surface","mutedSurface"],["--oc-elevated-fg","elevatedForeground"],["--oc-active","active"],["--oc-selection-fg","selectionForeground"],["--oc-primary-fg","primaryForeground"],["--oc-primary-text","primaryText"],["--oc-success-text","successText"],["--oc-warning-text","warningText"],["--oc-error-text","errorText"],["--oc-info-text","infoText"],["--oc-success","success"],["--oc-warning","warning"],["--oc-error","error"],["--oc-info","info"],["--oc-font","font"],["--oc-mono","mono"],["--oc-radius","radius"],["--surface-background","background"],["--surface-elevated","elevated"],["--surface-foreground","foreground"],["--surface-muted-foreground","muted"],["--surface-subtle","subtle"],["--interactive-border","border"],["--interactive-hover","hover"],["--interactive-selection","selection"],["--interactive-focus-ring","focus"],["--primary","primary"],["--surface-muted","mutedSurface"],["--surface-elevated-foreground","elevatedForeground"],["--interactive-active","active"],["--interactive-selection-foreground","selectionForeground"],["--primary-foreground","primaryForeground"],["--primary-text","primaryText"],["--success-text","successText"],["--warning-text","warningText"],["--error-text","errorText"],["--info-text","infoText"],["--status-success","success"],["--status-warning","warning"],["--status-error","error"],["--status-info","info"],["--font-sans","font"],["--font-mono","mono"],["--radius","radius"]],Zn=[["--oc-syntax-keyword","--syntax-keyword","syntaxKeyword"],["--oc-syntax-string","--syntax-string","syntaxString"],["--oc-syntax-number","--syntax-number","syntaxNumber"],["--oc-syntax-function","--syntax-function","syntaxFunction"],["--oc-syntax-type","--syntax-type","syntaxType"],["--oc-syntax-comment","--syntax-comment","syntaxComment"],["--oc-syntax-variable","--syntax-variable","syntaxVariable"],["--oc-syntax-operator","--syntax-operator","syntaxOperator"]],fn=(e,t)=>{t.style.colorScheme=e.mode;for(let[r,s]of Qn)t.style.setProperty(r,e.tokens[s]);for(let[r,s,i]of Zn){let a=e.tokens[i]??"";t.style.setProperty(r,a),t.style.setProperty(s,a)}t.style.setProperty("font-family",e.tokens.font),t.style.setProperty("font-size",e.tokens.fontSize??"0.875rem"),t.style.setProperty("line-height","1.45"),t.style.setProperty("color",e.tokens.foreground)},ro=(e,t)=>{if(fn(e.theme,t),t.dataset)t.dataset.ocSurface=e.surface,t.dataset.ocTheme=e.theme.mode};var qn={"surface-background":"bg","surface-elevated":"elevated","surface-elevated-foreground":"elevated-fg","surface-foreground":"fg","surface-muted-foreground":"muted","surface-muted":"muted-surface","surface-subtle":"subtle","interactive-border":"border","interactive-hover":"hover","interactive-active":"active","interactive-selection":"selection","interactive-selection-foreground":"selection-fg","interactive-focus-ring":"focus",primary:"primary","primary-foreground":"primary-fg","primary-text":"primary-text","success-text":"success-text","warning-text":"warning-text","error-text":"error-text","info-text":"info-text","status-success":"success","status-warning":"warning","status-error":"error","status-info":"info","font-sans":"font","font-mono":"mono",radius:"radius"},ee=(e,t)=>`var(--${e}, var(--oc-${qn[e]}, ${t}))`,Ce=ee("surface-background","transparent"),ft=ee("surface-elevated","transparent"),Fe=ee("surface-elevated-foreground","inherit"),he=ee("surface-foreground","inherit"),te=ee("surface-muted-foreground","gray"),er=ee("surface-muted","transparent"),Le=ee("interactive-border","currentColor"),Se=ee("interactive-hover","transparent"),Pe=ee("interactive-active","transparent"),so=ee("interactive-selection","transparent"),io=ee("interactive-selection-foreground","inherit"),Me=ee("primary","currentColor"),ao=ee("primary-text","inherit"),co=ee("error-text","inherit"),tr=ee("font-sans","inherit"),lo=ee("font-mono","monospace"),hn=ee("radius","9px"),uo=`calc(${hn} - 2px)`,Tn=`calc(${hn} - 4px)`,oe=(e,t,r="transparent")=>`color-mix(in srgb, ${e} ${t}%, ${r})`,Sn=`background-image: linear-gradient(${Se}, ${Se});`,po=(e,t="0.5px")=>`box-shadow: inset 0 0 0 ${t} ${e}, var(--oc-sdk-field-lift);`,_o="border-color: var(--oc-sdk-edge); box-shadow: var(--oc-sdk-raised-lift);",mn="box-shadow: var(--oc-sdk-lit);",Eo=`inset 0 0.5px 0 0 ${oe(he,8)}, 0 1px 2px 0 rgb(0 0 0 / 0.4)`,or=`
:root {
  --oc-sdk-edge: ${oe(he,16)};
  --oc-sdk-field-bg: ${ft};
  --oc-sdk-raised-bg: ${Ce};
  --oc-sdk-field-lift: inset 0 1px 2px 0 rgb(0 0 0 / 0.04);
  --oc-sdk-raised-lift: 0 1px 1.5px 0 rgb(0 0 0 / 0.08);
  --oc-sdk-lit: inset 0 1px 0 0 rgb(255 255 255 / 0.2), 0 1px 1.5px 0 rgb(0 0 0 / 0.1);
  --oc-sdk-float-edge: rgb(0 0 0 / 0.14);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.7), 0 1px 2px -0.5px rgb(0 0 0 / 0.06), 0 4px 8px -2px rgb(0 0 0 / 0.08), 0 12px 20px -4px rgb(0 0 0 / 0.06);
}
:root[data-oc-theme="dark"] {
  --oc-sdk-edge: ${oe(he,14)};
  --oc-sdk-field-bg: ${oe(Ce,50,ft)};
  --oc-sdk-raised-bg: ${ft};
  --oc-sdk-field-lift: ${Eo};
  --oc-sdk-raised-lift: ${Eo};
  --oc-sdk-lit: ${Eo};
  --oc-sdk-float-edge: rgb(0 0 0 / 0.55);
  --oc-sdk-float: inset 0 1px 0 0 rgb(255 255 255 / 0.04), inset 0 0 0 0.5px rgb(255 255 255 / 0.08), 0 8px 16px 0 rgb(0 0 0 / 0.25), 0 4px 8px 0 rgb(0 0 0 / 0.25);
}`,Et=(e)=>{let t=ee(`status-${e}`,"currentColor");return`
.oc-sdk[data-tone="${e}"], .oc-sdk [data-tone="${e}"] { --oc-sdk-tone: ${t}; --oc-sdk-tone-text: ${ee(`${e}-text`,"inherit")}; }`},l=(e)=>`calc(${e}rem / 14)`,nr=`
.oc-sdk { box-sizing: border-box; font-size: 0.875rem; line-height: 1.45; }
.oc-sdk *, .oc-sdk *::before, .oc-sdk *::after { box-sizing: border-box; }
/* :where() keeps the reset at zero specificity so every primitive class below overrides it. */
:where(.oc-sdk) :where(button, input, textarea), :where(button.oc-sdk, input.oc-sdk, textarea.oc-sdk) { font: inherit; color: inherit; margin: 0; }
:where(.oc-sdk) :where(button), :where(button.oc-sdk) { cursor: pointer; background: none; border: 0; padding: 0; }
.oc-sdk button:disabled, button.oc-sdk:disabled, .oc-sdk[aria-disabled="true"], .oc-sdk [aria-disabled="true"] { opacity: .5; pointer-events: none; }

.oc-sdk-btn { display: inline-flex; align-items: center; justify-content: center; gap: ${l(8)}; height: ${l(32)}; padding: 0 ${l(12)}; border: 1px solid transparent; font-size: 0.875rem; font-weight: 500; line-height: 1; white-space: nowrap; }
.oc-sdk-btn[data-size="sm"] { gap: ${l(6)}; height: ${l(28)}; padding: 0 ${l(10)}; font-size: 0.8125rem; }
.oc-sdk-btn[data-size="xs"] { gap: ${l(4)}; height: ${l(24)}; padding: 0 ${l(8)}; font-size: 0.75rem; }
.oc-sdk-btn[data-loading="true"] { opacity: .5; pointer-events: none; }
.oc-sdk-btn > .oc-sdk-spinner-ring { width: ${l(14)}; height: ${l(14)}; }

.oc-sdk-field { display: flex; flex-direction: column; gap: ${l(4)}; min-width: 0; }
.oc-sdk-field-label { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-field-note { font-size: 0.75rem; }
.oc-sdk-input { display: block; width: 100%; min-width: 0; height: ${l(32)}; padding: 0 ${l(10)}; border: 0; font-size: 0.875rem; line-height: 1.45; appearance: none; }
textarea.oc-sdk-input { height: auto; padding: ${l(8)} ${l(10)}; resize: vertical; }

.oc-sdk-search { position: relative; min-width: 0; }
.oc-sdk-search .oc-sdk-input { padding-left: ${l(34)}; padding-right: ${l(34)}; }
.oc-sdk-search-icon { position: absolute; left: ${l(11)}; top: 50%; transform: translateY(-50%); pointer-events: none; }
.oc-sdk-search-clear { position: absolute; right: ${l(6)}; top: 50%; transform: translateY(-50%); display: none; align-items: center; justify-content: center; width: ${l(24)}; height: ${l(24)}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-clear { display: inline-flex; }

.oc-sdk-select { position: relative; display: flex; flex-direction: column; gap: ${l(4)}; min-width: 0; }
.oc-sdk-trigger { display: inline-flex; align-items: center; gap: ${l(6)}; align-self: flex-start; width: auto; max-width: 100%; min-width: 0; height: ${l(28)}; padding: 0 ${l(10)}; border: 1px solid transparent; font-size: 0.8125rem; text-align: left; }
.oc-sdk-trigger-value { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-trigger-chevron { flex: 0 0 auto; }
.oc-sdk-popup { position: fixed; z-index: 50; display: flex; flex-direction: column; gap: ${l(2)}; min-width: ${l(160)}; max-width: calc(100vw - ${l(16)}); max-height: min(${l(320)}, calc(100vh - ${l(16)})); overflow: auto; padding: ${l(4)}; border: 1px solid transparent; }
.oc-sdk-popup-search { flex: 0 0 auto; padding: ${l(2)} ${l(2)} ${l(4)}; }
.oc-sdk-popup-search .oc-sdk-input { height: ${l(28)}; font-size: 0.8125rem; }
.oc-sdk-option { display: flex; align-items: center; gap: ${l(8)}; width: 100%; padding: ${l(6)} ${l(8)}; font-size: 0.8125rem; text-align: left; }
.oc-sdk-option-label { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-option-hint { flex: 0 0 auto; font-size: 0.75rem; }
.oc-sdk-option-check { flex: 0 0 auto; display: inline-flex; width: ${l(14)}; visibility: hidden; }
.oc-sdk-option[aria-selected="true"] > .oc-sdk-option-check { visibility: visible; }
.oc-sdk-popup-empty { padding: ${l(8)}; font-size: 0.8125rem; }

.oc-sdk-check { display: inline-flex; align-items: flex-start; gap: ${l(8)}; width: 100%; text-align: left; }
.oc-sdk-check-box { flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; width: ${l(14)}; height: ${l(14)}; margin-top: ${l(3)}; border: 1px solid transparent; }
.oc-sdk-check-box > svg { display: none; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box > svg { display: block; }
.oc-sdk-check-thumb { flex: 0 0 auto; position: relative; width: ${l(36)}; height: ${l(20)}; --oc-sdk-thumb-travel: ${l(16)}; }
.oc-sdk-check-thumb::after { content: ""; position: absolute; top: ${l(2)}; left: ${l(2)}; width: ${l(16)}; height: ${l(16)}; }
.oc-sdk-check-text { display: flex; flex-direction: column; min-width: 0; }
.oc-sdk-check-label { font-size: 0.875rem; }
.oc-sdk-check-desc { font-size: 0.75rem; }

.oc-sdk-tabs { display: inline-flex; gap: ${l(2)}; padding: ${l(2)}; max-width: 100%; overflow: auto; }
.oc-sdk-tab { display: inline-flex; align-items: center; gap: ${l(6)}; height: ${l(28)}; padding: 0 ${l(10)}; border: 1px solid transparent; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; }
.oc-sdk-tab-count { font-size: 0.75rem; font-variant-numeric: tabular-nums; }

.oc-sdk-badge { display: inline-flex; align-items: center; padding: ${l(1)} ${l(6)}; font-size: ${l(11)}; font-weight: 500; line-height: ${l(16)}; white-space: nowrap; }

.oc-sdk-list { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.oc-sdk-row { display: flex; align-items: center; gap: ${l(8)}; width: 100%; padding: ${l(6)} ${l(8)}; text-align: left; }
.oc-sdk-row-lead { flex: 0 0 auto; width: ${l(64)}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; }
.oc-sdk-row-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oc-sdk-row-sub { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 0.75rem; }
.oc-sdk-row-meta { flex: 0 0 auto; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-list-empty { padding: ${l(16)} ${l(8)}; text-align: center; font-size: 0.8125rem; }

.oc-sdk-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${l(4)}; padding: ${l(40)} ${l(16)}; text-align: center; }
.oc-sdk-empty-title { margin: 0; font-size: 0.8125rem; font-weight: 600; }
.oc-sdk-empty-body { margin: 0; max-width: 32rem; font-size: 0.8125rem; }
.oc-sdk-empty-action { margin-top: ${l(12)}; }

@keyframes oc-sdk-spin { to { transform: rotate(360deg); } }
.oc-sdk-spinner { display: inline-flex; align-items: center; gap: ${l(8)}; font-size: 0.8125rem; }
.oc-sdk-spinner-ring { width: ${l(16)}; height: ${l(16)}; border: 2px solid transparent; animation: oc-sdk-spin .8s linear infinite; }
.oc-sdk-spinner[data-size="sm"] .oc-sdk-spinner-ring { width: ${l(12)}; height: ${l(12)}; }

.oc-sdk-banner { display: flex; align-items: flex-start; gap: ${l(12)}; padding: ${l(8)} ${l(12)}; border: 1px solid transparent; }
.oc-sdk-banner-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: ${l(2)}; }
.oc-sdk-banner-title { font-size: 0.8125rem; font-weight: 500; }
.oc-sdk-banner-body { font-size: 0.8125rem; }
.oc-sdk-banner-action { flex: 0 0 auto; }

.oc-sdk-separator { display: flex; align-items: center; gap: ${l(8)}; width: 100%; margin: ${l(8)} 0; font-size: 0.75rem; }
.oc-sdk-separator::before, .oc-sdk-separator::after { content: ""; flex: 1 1 auto; height: 1px; }
.oc-sdk-separator[data-labeled="false"]::after { display: none; }
.oc-sdk-popup > .oc-sdk-separator { margin: ${l(4)} 0; }

.oc-sdk-progress { display: flex; flex-direction: column; gap: ${l(4)}; min-width: 0; }
.oc-sdk-progress-label { display: flex; justify-content: space-between; font-size: 0.75rem; font-variant-numeric: tabular-nums; }
.oc-sdk-progress-track { height: ${l(6)}; overflow: hidden; }
.oc-sdk-progress-fill { height: 100%; transform-origin: left; transition: transform 200ms ease-out; }
.oc-sdk-progress-value { display: inline-flex; align-items: center; gap: ${l(2)}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { font-weight: 600; }

.oc-sdk-menu { position: relative; display: inline-flex; }

.oc-sdk-text { white-space: pre-wrap; overflow-wrap: anywhere; }
.oc-sdk-text img { display: block; max-width: 100%; margin: ${l(8)} 0; }

/* Under a finger the controls reach the app's touch sizes: rows and options 44px like its sheets, every other
   control at least 36px. Inputs keep 16px text, below which iOS zooms the page on focus. */
@media (pointer: coarse) {
  .oc-sdk-btn, .oc-sdk-input { height: ${l(40)}; }
  .oc-sdk-btn[data-size="sm"], .oc-sdk-btn[data-size="xs"], .oc-sdk-trigger, .oc-sdk-tab, .oc-sdk-popup-search .oc-sdk-input { height: ${l(36)}; }
  .oc-sdk-input, .oc-sdk-popup-search .oc-sdk-input { font-size: max(16px, 0.875rem); }
  .oc-sdk-search-clear { width: ${l(36)}; height: ${l(36)}; right: 0; }
  .oc-sdk-row, .oc-sdk-option { min-height: ${l(44)}; }
  .oc-sdk-check { min-height: ${l(36)}; padding: ${l(8)} 0; }
}
`,An=`${or}
.oc-sdk { color: ${he}; font-family: ${tr}; }
.oc-sdk :focus-visible, .oc-sdk:focus-visible { outline: none; }
.oc-sdk :where(button, a[href], [role="button"], [role="tab"], [role="option"]):focus-visible, button.oc-sdk:focus-visible { ${Sn} }
.oc-sdk-mono { font-family: ${lo}; }
.oc-sdk-muted { color: ${te}; }
${Et("success")}${Et("warning")}${Et("error")}${Et("info")}
.oc-sdk[data-tone="primary"], .oc-sdk [data-tone="primary"] { --oc-sdk-tone: ${Me}; --oc-sdk-tone-text: ${ao}; }

.oc-sdk-btn { border-radius: ${uo}; transition: background 150ms ease-out, color 150ms ease-out; }
.oc-sdk-btn[data-size="xs"] { border-radius: ${Tn}; }
.oc-sdk-btn[data-variant="default"] { color: ${ao}; background: ${oe(Me,10,Ce)}; border-color: ${oe(Me,12)}; ${mn} }
.oc-sdk-btn[data-variant="default"]:hover { background: ${oe(Me,16,Ce)}; }
.oc-sdk-btn[data-variant="default"]:active { background: ${oe(Me,22,Ce)}; box-shadow: none; }
.oc-sdk-btn[data-variant="secondary"] { background: ${er}; color: var(--oc-fg); }
.oc-sdk-btn[data-variant="secondary"]:hover { background-image: linear-gradient(${Se}, ${Se}); }
.oc-sdk-btn[data-variant="secondary"]:active { background-image: linear-gradient(${Pe}, ${Pe}); }
.oc-sdk-btn[data-variant="outline"] { background: var(--oc-sdk-raised-bg); color: ${Fe}; ${_o} }
.oc-sdk-btn[data-variant="outline"]:hover { background-image: linear-gradient(${Se}, ${Se}); }
.oc-sdk-btn[data-variant="outline"]:active { background-image: linear-gradient(${Pe}, ${Pe}); box-shadow: none; }
.oc-sdk-btn[data-variant="ghost"] { background: transparent; }
.oc-sdk-btn[data-variant="ghost"]:hover { background: ${Se}; }
.oc-sdk-btn[data-variant="ghost"]:active { background: ${Pe}; }
.oc-sdk-btn[data-variant="destructive"] { --oc-sdk-tone: ${ee("status-error","red")}; color: ${co}; background: ${oe("var(--oc-sdk-tone)",7,Ce)}; border-color: ${oe("var(--oc-sdk-tone)",12)}; ${mn} }
.oc-sdk-btn[data-variant="destructive"]:hover { background: ${oe("var(--oc-sdk-tone)",9,Ce)}; }
.oc-sdk-btn[data-variant="destructive"]:active { background: ${oe("var(--oc-sdk-tone)",11,Ce)}; box-shadow: none; }

.oc-sdk-field-note { color: ${te}; }
.oc-sdk-field[data-invalid="true"] .oc-sdk-field-note { color: ${co}; }
.oc-sdk-input { border-radius: ${uo}; background: var(--oc-sdk-field-bg); color: ${Fe}; ${po("var(--oc-sdk-edge)")} transition: background 150ms ease-out; }
.oc-sdk-input::placeholder { color: ${te}; }
.oc-sdk-input:hover:not(:focus) { background-image: linear-gradient(${Se}, ${Se}); }
.oc-sdk-input:focus, .oc-sdk-input:focus-visible { ${po(oe(he,26),"1px")} }
.oc-sdk-field[data-invalid="true"] .oc-sdk-input, .oc-sdk-field[data-invalid="true"] .oc-sdk-input:focus { ${po(ee("status-error","red"),"1px")} }
.oc-sdk-input[data-mono="true"] { font-family: ${lo}; }

.oc-sdk-search-icon { color: ${te}; }
.oc-sdk-search[data-active="true"] .oc-sdk-search-icon { color: ${Me}; }
.oc-sdk-search-clear { border-radius: ${Tn}; color: ${te}; }
.oc-sdk-search-clear:hover { background: ${Se}; color: ${he}; }

.oc-sdk-trigger { border-radius: ${uo}; background: var(--oc-sdk-raised-bg); color: ${Fe}; ${_o} transition: background 150ms ease-out; }
.oc-sdk-trigger:hover { background-image: linear-gradient(${Se}, ${Se}); }
.oc-sdk-trigger[aria-expanded="true"] { background-image: linear-gradient(${Pe}, ${Pe}); }
.oc-sdk-trigger-value[data-empty="true"] { color: ${te}; }
.oc-sdk-trigger-chevron { color: ${te}; }
/* The app's floating level: the glass edge (a hairline ring and a lit top line, dark outside and light inside in dark themes) over soft shadows. The outer ring is the border, over the page like the app's. */
.oc-sdk-popup { --surface-foreground: ${Fe}; border-color: var(--oc-sdk-float-edge); border-radius: 12px; background: ${ft}; background-clip: padding-box; color: ${Fe}; box-shadow: var(--oc-sdk-float); }
.oc-sdk-option { border-radius: 8px; }
.oc-sdk-option[data-active="true"] { background: ${Se}; }
/* A selected option shows a check mark in the text colour, like the app's own pickers. Options without the mark come
   from bundles built before it existed and keep the selection fill as their only sign of the choice. */
.oc-sdk-option[aria-selected="true"]:not([data-mark]) { background: ${so}; color: ${io}; }
.oc-sdk-option-check { color: ${he}; }
.oc-sdk-option[data-destructive="true"] { color: ${co}; }
.oc-sdk-option[data-destructive="true"][data-active="true"] { background: ${oe(ee("status-error","red"),10)}; }
.oc-sdk-option-hint { color: ${te}; }
.oc-sdk-popup-empty { color: ${te}; }

/* Checked stays neutral: the mark carries the state, and the primary colour stays with primary actions. */
.oc-sdk-check-box { border-color: ${Le}; border-radius: 4px; color: ${he}; transition: border-color 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-box { border-color: ${oe(he,60,Le)}; }
.oc-sdk-check-thumb { border-radius: 9999px; background: ${Le}; transition: background 150ms ease-out; }
.oc-sdk-check-thumb::after { border-radius: 9999px; background: ${Ce}; transition: transform 150ms ease-out; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb { background: ${Me}; }
.oc-sdk-check[aria-checked="true"] .oc-sdk-check-thumb::after { transform: translateX(var(--oc-sdk-thumb-travel, 16px)); }
.oc-sdk-check:focus-visible { box-shadow: none; }
.oc-sdk-check:focus-visible .oc-sdk-check-box, .oc-sdk-check:focus-visible .oc-sdk-check-thumb { ${Sn} }
.oc-sdk-check-desc { color: ${te}; }

.oc-sdk-tabs { border-radius: 10px; }
.oc-sdk-tabs[data-track="true"] { background: ${oe(he,4)}; box-shadow: inset 0 1px 2px 0 rgb(0 0 0 / 0.16); }
.oc-sdk-tab { border-radius: 8px; color: ${te}; transition: color 150ms ease-out, background 150ms ease-out; }
.oc-sdk-tab:hover { color: ${he}; }
.oc-sdk-tab[aria-selected="true"] { color: ${io}; background: ${so}; border-color: ${Le}; }
.oc-sdk-tabs[data-track="true"] .oc-sdk-tab[aria-selected="true"] { color: ${Fe}; background: var(--oc-sdk-raised-bg); ${_o} }
.oc-sdk-tab-count { color: ${te}; }

/* The app's neutral badge: a step of the text colour, the same in every theme. */
.oc-sdk-badge { border-radius: 9999px; background: ${oe(he,6)}; color: ${te}; }
.oc-sdk-badge[data-tone] { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); background: ${oe("var(--oc-sdk-tone)",15)}; }

.oc-sdk-row { border-radius: 6px; transition: background 120ms ease-out; }
.oc-sdk-row:hover, .oc-sdk-row[data-active="true"] { background: ${Se}; }
.oc-sdk-row[aria-selected="true"] { background: ${so}; color: ${io}; }
.oc-sdk-row-lead { font-family: ${lo}; color: ${te}; }
.oc-sdk-row-sub { color: ${te}; }
.oc-sdk-row-meta { color: ${te}; }
.oc-sdk-row[aria-selected="true"] .oc-sdk-row-lead, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-sub, .oc-sdk-row[aria-selected="true"] .oc-sdk-row-meta { color: inherit; opacity: .75; }
.oc-sdk-list-empty { color: ${te}; }

.oc-sdk-empty-body { color: ${te}; }

.oc-sdk-spinner { color: ${te}; }
.oc-sdk-spinner-ring { border-color: ${Le}; border-top-color: ${Me}; border-radius: 9999px; }

/* Set apart by its tint alone, like the app's banners. */
.oc-sdk-banner { border-color: transparent; border-radius: 8px; background: ${oe("var(--oc-sdk-tone)",10)}; }
.oc-sdk-banner-title { color: var(--oc-sdk-tone-text, var(--oc-sdk-tone)); }
.oc-sdk-banner-body { color: ${te}; }

.oc-sdk-separator { color: ${te}; }
.oc-sdk-separator::before, .oc-sdk-separator::after { background: ${oe(Le,40)}; }

.oc-sdk-progress-label { color: ${te}; }
/* The app's progress: a groove a step of the text colour, green once done. Older bundles mark done only through aria-valuenow. */
.oc-sdk-progress-track { border-radius: 9999px; background: ${oe(he,6)}; }
.oc-sdk-progress-fill { border-radius: 9999px; background: var(--oc-sdk-tone, ${Me}); }
.oc-sdk-progress-track[aria-valuenow="100"] > .oc-sdk-progress-fill:not([data-tone]) { background: ${ee("status-success","currentColor")}; }
.oc-sdk-progress[data-done="true"] .oc-sdk-progress-value { color: ${ee("success-text","inherit")}; }

.oc-sdk-text a { color: ${ao}; text-decoration: underline; text-underline-offset: 2px; }
.oc-sdk-text img { border-radius: 8px; border: 1px solid ${oe(Le,60)}; }
`,pe=`
${It}
${nr}
${An}`;var gn="oc-sdk-ui-style";var _e=(e)=>{let t=document.getElementById(gn);if(t instanceof HTMLStyleElement){if(t.textContent!==e)t.textContent=e;return}kt(document);let r=document.createElement("style");r.id=gn,r.textContent=e,document.head.appendChild(r)},Ee=(e,t)=>{let r=document.createElement(e);if(t)r.className=t;return r};var xe=(e,t)=>{let r=t??"";if(e.textContent!==r)e.textContent=r},De=(e,t,r)=>{if(r===void 0||r===null||r==="")e.removeAttribute(t);else if(e.getAttribute(t)!==r)e.setAttribute(t,r)};var fo=(e,t)=>{De(e,"data-tone",t&&t!=="neutral"?t:null)},To=(e,t)=>{_e(pe);let r=t,s=Ee("span","oc-sdk oc-sdk-badge");e.append(s);let i=()=>{xe(s,r.label),fo(s,r.tone)};return i(),{update:(a)=>{r={...r,...a},i()},dispose:()=>{s.remove()}}};var ar="http://www.w3.org/2000/svg";function On(e,t,r){let s=document.createElement(e);if(t)s.className=t;if(r!==void 0)s.textContent=r;return s}function Ue(e,t={},r){let s=document.createElementNS(ar,e);for(let[i,a]of Object.entries(t))s.setAttribute(i,String(a));if(r)s.setAttribute("class",r);return s}function Ke(e,t,r){let s=On("div","viz-alert");if(To(s,{label:t,tone:"warning"}),r)s.append(On("div","viz-alert-detail",r));e.append(s)}var mo=!1;function At(){if(mo||document.getElementById("viz-style")){mo=!0;return}let e=document.createElement("style");e.id="viz-style",e.textContent=cr,document.head.append(e),mo=!0}var cr=`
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
`;function Rn(e,t){let r=0,s=()=>{r=0;let i=Math.ceil(e.getBoundingClientRect().height);if(i>0)t.setHeight(i).catch(()=>{})};new ResizeObserver(()=>{if(r!==0)cancelAnimationFrame(r);r=requestAnimationFrame(s)}).observe(e),requestAnimationFrame(s)}function bn(e,t){if(typeof e!=="string"||e.trim()==="")return{ok:!1,name:t,message:"is missing",preview:"(empty)"};try{return{ok:!0,value:JSON.parse(e)}}catch{return{ok:!1,name:t,message:"is not valid JSON",preview:e.slice(0,80)}}}function gt(e){if(e&&typeof e==="object"&&!Array.isArray(e))return e;return null}function ye(e,t=""){return typeof e==="string"?e:t}var sE=new Intl.NumberFormat(void 0,{maximumFractionDigits:2}),iE=new Intl.NumberFormat(void 0,{maximumFractionDigits:0}),aE=new Intl.NumberFormat(void 0,{style:"currency",currency:"USD",maximumFractionDigits:0});var ho=8,xn=["neutral","transform","alt","success","warning","danger"];function wn(e){let t=gt(e);if(!t)return{ok:!1,message:"spec must be a JSON object with nodes and edges"};let r=t.nodes;if(!Array.isArray(r)||r.length===0)return{ok:!1,message:"spec.nodes must be a non-empty array of {id,label,shape}"};let s=[],i=new Set,a=[];for(let[S,E]of r.entries()){let p=gt(E);if(!p)return{ok:!1,message:`spec.nodes[${S}] must be an object`};let f=ye(p.id).trim();if(!f)return{ok:!1,message:`spec.nodes[${S}] has no id`};if(i.has(f)){s.push(`Duplicate node id "${f}" was ignored.`);continue}i.add(f);let x=ye(p.kind,"").trim().toLowerCase();if(x&&!xn.includes(x))s.push(`Node "${f}" has unknown kind "${x}"; drawn neutral.`);a.push({id:f,label:ye(p.label,f)||f,sub:ye(p.sub).trim(),shape:ye(p.shape,"rounded"),kind:xn.includes(x)?x:"neutral",emphasized:p.emphasized===!0})}if(a.length>ho)a.length=ho,s.push(`Showing the first ${ho} nodes.`);let d=t.edges,u=[];if(Array.isArray(d))for(let[S,E]of d.entries()){let p=gt(E);if(!p){s.push(`spec.edges[${S}] is not an object and was skipped.`);continue}let f=ye(p.from).trim(),x=ye(p.to).trim();if(!f||!x){s.push(`spec.edges[${S}] needs both from and to.`);continue}u.push({from:f,to:x,label:ye(p.label).trim(),muted:p.muted===!0})}return{ok:!0,spec:{nodes:a,edges:u,direction:t.direction==="column"?"column":"row"},notes:s}}var le={label:{size:12.5,line:16,weight:600},sub:{size:11,line:14,weight:450},edge:{size:10.5,line:13,weight:500}},lr=(e)=>{if(e===" ")return 0.27;if("iljtfrI.,:;'|!`".includes(e))return 0.3;if("mwMW@%".includes(e))return 0.88;if(/[A-Z0-9]/.test(e))return 0.65;return 0.53},Ln=(e,t)=>{let r=0;for(let s of e)r+=lr(s);return r*le[t].size};function xo(e){let t=null;try{t=(typeof document>"u"?null:document.createElement("canvas"))?.getContext?.("2d")??null}catch{t=null}if(!t||typeof t.measureText!=="function")return Ln;let r=e&&e.trim()?e:"sans-serif",s=new Map;return(i,a)=>{let d=`${a}\x00${i}`,u=s.get(d);if(u!==void 0)return u;t.font=`${le[a].weight} ${le[a].size}px ${r}`;let S=t.measureText(i).width;return s.set(d,S),S}}function vn(e,t,r,s){if(r(e,s)<=t)return e;let i=0,a=e.length;while(i<a){let d=Math.ceil((i+a)/2);if(r(`${e.slice(0,d)}…`,s)<=t)i=d;else a=d-1}return i===0?"…":`${e.slice(0,i)}…`}function xt(e,t,r,s,i=2){let a=e.replace(/\s+/g," ").trim();if(!a)return[];let d=Math.max(12,t+0.5);if(r(a,s)<=d)return[a];let u=[],S=(T,b)=>{u.push({text:T,glue:b})};for(let T of a.split(" ")){let b=[],A="";for(let U of T)if(A+=U,U==="-"||U==="/")b.push(A),A="";b.push(A);let C=!0;for(let U of b){if(!U)continue;if(r(U,s)<=d){S(U,!C),C=!1;continue}let N="";for(let _ of U)if(N&&r(N+_,s)>d)S(N,!C),C=!1,N=_;else N+=_;if(N)S(N,!C),C=!1}}let E=(T,b)=>{let A="";for(let C=T;C<b;C+=1){let U=u[C];if(!U)continue;A=A&&!U.glue?`${A} ${U.text}`:A+U.text}return A},p=u.length,f=Math.max(1,i),x=Array.from({length:f+1},()=>Array(p+1).fill(Number.POSITIVE_INFINITY)),D=Array.from({length:f+1},()=>Array(p+1).fill(-1));x[0][0]=0;for(let T=1;T<=f;T+=1)for(let b=1;b<=p;b+=1)for(let A=b-1;A>=0;A-=1){if(A>0&&u[A]?.glue)continue;let C=r(E(A,b),s);if(C>d&&A<b-1)break;if(C>d)continue;let U=x[T-1]?.[A];if(U===void 0||!Number.isFinite(U))continue;let N=b===p,_=d-C,k=U+(N?T>1&&_>d*0.6?_*_*0.5:0:_*_);if(k<(x[T]?.[b]??Number.POSITIVE_INFINITY))x[T][b]=k,D[T][b]=A}let y=[];if(Number.isFinite(x[f]?.[p]??Number.POSITIVE_INFINITY)){let T=p;for(let b=f;b>=1;b-=1){let A=D[b]?.[T]??0;if(y.unshift(E(A,T)),T=A,T===0)break}}else{let T="";for(let b of u){let A=T?b.glue?T+b.text:`${T} ${b.text}`:b.text;if(T&&r(A,s)>d)y.push(T),T=b.text;else T=A;if(y.length===f)return y[f-1]=vn(`${y[f-1]} ${T}`,d,r,s),y}if(T)y.push(T);if(y.length===f)y[f-1]=vn(y[f-1]??"",d,r,s)}return y.filter((T)=>T!=="")}var vo=14,dr=10,Ot=4,bo=3,Ae={length:6,half:3.4},We={min:96,naturalMax:184,columnMin:200,columnMax:320},Qe={base:30,slack:14,row:46},Ie={row:2.5,lone:1.5,ragged:0.6,wrapLabel:0.5,wrapSub:0.25,cut:3,forward:1,loop:4,skip:3,arc:0.8},Ze={base:13,step:11,maxLevel:3,labelMax:110},vt={max:92,pad:16},In=7,F=(e)=>Math.round(e*100)/100,kn=(e,t,r)=>Math.min(r,Math.max(t,e)),Je=(e)=>e.x+e.w/2,Mn=(e)=>e.y+e.h/2,Rt=(e)=>le[e].line/2+le[e].size*0.36;function Pn(e,t,r){let s=t-vo*2,i=xt(e.label,s,r,"label"),a=e.sub?xt(e.sub,s,r,"sub"):[],d=dr*2+i.length*le.label.line+(a.length?bo+a.length*le.sub.line:0);return{lines:i,subLines:a,height:d}}function ur(e,t){let r=Math.max(t(e.label.replace(/\s+/g," ").trim(),"label"),e.sub?t(e.sub,"sub"):0);return vo*2+r}function pr(e,t,r){return e.find((s)=>s.from===t&&s.to===r)}function _r(e,t,r,s){let i=pr(e,t,r);if(!i?.label)return Qe.base;return Math.max(Qe.base,Math.min(s(i.label,"edge"),vt.max)+vt.pad)}function Er(e,t,r){let s=Pn(e,t,r),i=0;if(s.lines.length>1)i+=Ie.wrapLabel;if(s.subLines.length>1)i+=Ie.wrapSub;for(let a of[...s.lines,...s.subLines])if(a.endsWith("…"))i+=Ie.cut;return i}function fr(e,t){let r=0;for(let s of e.label.split(/\s+/))r=Math.max(r,t(s,"label"));return vo*2+r}function Ao(e,t,r,s,i,a,d){let u=t-e,S=Array.from({length:u},(_,k)=>r[e+k]),E=Math.max(...S.map((_)=>ur(_,a))),p=S.map((_)=>fr(_,a)),f=[];for(let _=1;_<u;_+=1)f.push(_r(s,e+_-1,e+_,a));let x=f.reduce((_,k)=>_+k,0),D=(i-x)/u,y=u===1;if(!y&&D<We.min-0.5)return null;let[T,b]=d==="column"?[We.columnMin,We.columnMax]:[We.min,We.naturalMax],A=y?kn(E,T,Math.min(b,i)):kn(E,T,Math.min(b,D)),C=S.map((_,k)=>Math.max(A,Math.min(p[k],i))),U=C.reduce((_,k)=>_+k,0)+x;if(U>i+0.5){let _=(re)=>Math.max(d==="column"?T:We.min,p[re]),k=C.map((re,ue)=>Math.max(0,re-_(ue))),de=k.reduce((re,ue)=>re+ue,0),ie=U-i;if(ie>de+0.5)return null;C=C.map((re,ue)=>re-(de>0?ie*k[ue]/de:0)),U=C.reduce((re,ue)=>re+ue,0)+x}let N=0;if(S.forEach((_,k)=>{N+=Er(_,C[k],a)}),y&&r.length>1)N+=Ie.lone;for(let _ of s){if(_.from<e||_.from>=t||_.to<e||_.to>=t)continue;if(Math.abs(_.from-_.to)===1&&_.to===_.from+1)continue;N+=Ie.arc}return{widths:C,gaps:f,total:U,cost:N}}function Tr(e,t){let r=0;for(let s of t){let i=Math.min(s.from,s.to),a=Math.max(s.from,s.to);if(!(i<e&&e<=a))continue;if(a-i!==1)r+=Ie.skip;else r+=s.to===s.from+1?Ie.forward:Ie.loop}return r}function Sr(e,t,r,s,i){let a=e.length;if(i==="column"){let E=Array.from({length:a},(f,x)=>{let D=Ao(x,x+1,e,t,r,s,i);return{start:x,end:x+1,plan:D}}),p=Math.max(...E.map((f)=>f.plan.widths[0]??0));for(let f of E)f.plan={...f.plan,widths:[p],total:p};return E}let d=Array(a+1).fill(Number.POSITIVE_INFINITY),u=Array(a+1).fill(-1);d[0]=0;for(let E=1;E<=a;E+=1)for(let p=E-1;p>=0;p-=1){let f=Ao(p,E,e,t,r,s,i);if(!f||!Number.isFinite(d[p]))continue;let x=d[p]+f.cost;if(p>0){x+=Ie.row+Tr(p,t);let D=p-(u[p]??p);if(D>0&&Math.abs(E-p-D)>=2)x+=Ie.ragged}if(x<d[E]-0.000000001)d[E]=x,u[E]=p}let S=[];for(let E=a;E>0;){let p=u[E]??0;S.unshift({start:p,end:E,plan:Ao(p,E,e,t,r,s,i)}),E=p}return S}function Cn(e,t,r,s,i,a,d){let u=Math.max(120,r-s-i),S=Array(e.length);return{rows:Sr(e,t,u,a,d).map(({start:p,plan:f},x)=>{let D=f.gaps.length>0?Math.min(Qe.slack,Math.max(0,(u-f.total)/f.gaps.length)):0,y=s+(u-f.total-D*f.gaps.length)/2,T=f.widths.map((A,C)=>{let U=p+C;if(C>0)y+=(f.gaps[C-1]??0)+D;let N=e[U],_=Pn(N,A,a),k={id:N.id,label:N.label,lines:_.lines,sub:N.sub,subLines:_.subLines,shape:N.shape,kind:N.kind,emphasized:N.emphasized,row:x,x:y,y:0,w:A,h:_.height,node:N};return y+=A,S[U]=k,k}),b=Math.max(...T.map((A)=>A.h));for(let A of T)A.h=b;return T}),byNode:S}}function yn(e,t,r){let s=(a,d)=>{let u=r[a.row]??[];return d==="right"?u.at(-1)===a:u[0]===a},i=e.map((a)=>{let d=t[a.from],u=t[a.to],S=Math.abs(Je(d)-Je(u))<12;if(d.row===u.row){if(a.to===a.from+1)return"straight";return a.to>a.from?"over":"under"}let E=a.to-a.from;if(Math.abs(E)===1){if(S)return"straight";return E>0?"elbow-down":"elbow-up"}if(Math.abs(u.row-d.row)===1)return E>0?"jump-down":"jump-up";let p=E>0?"right":"left";return s(d,p)&&s(u,p)?`side-${p}`:`bus-${p}`});return e.forEach((a,d)=>{if(i[d]!=="straight"||a.to<a.from)return;let u=e.findIndex((p,f)=>f!==d&&p.to===a.from&&p.from===a.to);if(u<0||i[u]!=="straight")return;let S=t[e[u].from],E=t[e[u].to];i[u]=s(S,"left")&&s(E,"left")?"side-left":"bus-left"}),i}var Un=(e,t)=>e===`side-${t}`||e===`bus-${t}`;function Nn(e,t,r){let s=e.filter((f,x)=>{let D=e[x-1];return!D||Math.abs(f[0]-D[0])>0.01||Math.abs(f[1]-D[1])>0.01});if(s.length<2)return"";let i=`M${F(s[0][0])} ${F(s[0][1])}`;for(let f=1;f<s.length-1;f+=1){let[x,D]=s[f-1],[y,T]=s[f],[b,A]=s[f+1],C=Math.hypot(y-x,T-D),U=Math.hypot(b-y,A-T),N=(y-x)/C,_=(T-D)/C,k=(b-y)/U,de=(A-T)/U;if(N*k+_*de>0.999)continue;let ie=Math.min(t,C/2,U/2);i+=`L${F(y-N*ie)} ${F(T-_*ie)}Q${F(y)} ${F(T)} ${F(y+k*ie)} ${F(T+de*ie)}`}let[a,d]=s.at(-1),[u,S]=s.at(-2),E=Math.hypot(a-u,d-S),p=E>0?Math.max(0,E-r)/E:0;return`${i}L${F(u+(a-u)*p)} ${F(S+(d-S)*p)}`}function go(e){let t=e.map((i)=>[Math.min(i.from,i.to),Math.max(i.from,i.to)]),r=t.map((i,a)=>a).sort((i,a)=>t[i][1]-t[i][0]-(t[a][1]-t[a][0])),s=Array(e.length).fill(0);return r.forEach((i,a)=>{let[d,u]=t[i],S=0;for(let E of r.slice(0,a)){let[p,f]=t[E];if(p<=u&&f>=d)S=Math.max(S,(s[E]??0)+1)}s[i]=Math.min(S,Ze.maxLevel)}),s}var Oo=(e)=>Ze.base+Ze.step*e,bt=(e)=>e*0.75;function Ro(e,t,r,s,i){let a=(_)=>{let k=1-_;return[0,1].map((de)=>k*k*k*(e[de]??0)+3*k*k*_*(t[de]??0)+3*k*_*_*(r[de]??0)+_*_*_*(s[de]??0))},d=[0],u=0,S=a(0);for(let _=1;_<=40;_+=1){let k=a(_/40);u+=Math.hypot(k[0]-S[0],k[1]-S[1]),d.push(u),S=k}let E=Math.max(0,u-i),p=0;while(p<39&&(d[p+1]??0)<E)p+=1;let f=(d[p+1]??1)-(d[p]??0),x=Math.min(1,(p+(f>0?(E-(d[p]??0))/f:0))/40),D=(_,k)=>[_[0]+(k[0]-_[0])*x,_[1]+(k[1]-_[1])*x],y=D(e,t),T=D(t,r),b=D(r,s),A=D(y,T),C=D(T,b),U=D(A,C),N=(_)=>Math.round(_*10)/10;return`C${N(y[0])} ${N(y[1])} ${N(A[0])} ${N(A[1])} ${N(U[0])} ${N(U[1])}`}function Io(e,t,r={}){let s=r.measure??Ln,i=Math.max(220,Math.floor(t)),a=e.nodes,d=new Map(a.map((c,w)=>[c.id,w])),u=[],S=e.edges.length>0?e.edges:a.slice(1).map((c,w)=>({from:a[w]?.id??"",to:c.id,label:"",muted:!1})),E=[],p=new Set;for(let c of S){let w=d.get(c.from),O=d.get(c.to);if(w===void 0||O===void 0){u.push(`Edge "${c.from} → ${c.to}" names unknown node "${w===void 0?c.from:c.to}".`);continue}if(w===O){u.push(`Edge "${c.from} → ${c.to}" loops on itself and was skipped.`);continue}let I=`${w}>${O}`;if(p.has(I))continue;p.add(I),E.push({from:w,to:O,label:c.label,muted:c.muted})}let f=(c)=>Oo(c)+14,x=(c,w)=>{let O=E.filter((P,z)=>Un(c[z],w));if(O.length===0)return 0;let I=go(O),L=44;return O.forEach((P,z)=>{if(L=Math.max(L,44+10*(I[z]??0)),!P.label||c[E.indexOf(P)]?.startsWith("bus"))return;let B=Math.min(s(P.label,"edge"),vt.max);L=Math.max(L,bt(f(I[z]??0))+B+16)}),Math.ceil(L)},D=0,y=0,T=Cn(a,E,i,D,y,s,e.direction),b=yn(E,T.byNode,T.rows);for(let c=0;c<4;c+=1){let w=x(b,"left"),O=x(b,"right");if(w<=D&&O<=y)break;D=Math.max(D,w),y=Math.max(y,O),T=Cn(a,E,i,D,y,s,e.direction),b=yn(E,T.byNode,T.rows)}let{rows:A,byNode:C}=T,U=A.map(()=>Ot),N=A.map(()=>Ot),_=new Map;A.forEach((c,w)=>{for(let[O,I]of[["over",U],["under",N]]){let L=E.filter((B,ge)=>b[ge]===O&&C[B.from].row===w);if(L.length===0)continue;let P=go(L),z=0;L.forEach((B,ge)=>{_.set(B,P[ge]??0);let K=B.label?xt(B.label,Ze.labelMax,s,"edge").length:0;z=Math.max(z,bt(Oo(P[ge]??0))+(K?K*le.edge.line+6:8))}),I[w]=Math.ceil(z)}});let k=Ot;A.forEach((c,w)=>{for(let O of c)O.y=k+U[w];k+=U[w]+(c[0]?.h??0)+N[w]+Qe.row});let de=Math.round(k-Qe.row+Ot),ie=(c)=>({top:A[c][0].y+A[c][0].h+N[c],bottom:A[c+1][0].y-U[c+1]}),re=[];for(let c of C){if(!c)continue;let w=Je(c),O=c.lines.length*le.label.line+(c.subLines.length?bo+c.subLines.length*le.sub.line:0),I=c.y+(c.h-O)/2;for(let L of c.lines)re.push({text:L,x:w,y:F(I+Rt("label")),anchor:"middle",style:"label",...c.emphasized?{strong:!0}:{}}),I+=le.label.line;I+=bo;for(let L of c.subLines)re.push({text:L,x:w,y:F(I+Rt("sub")),anchor:"middle",style:"sub"}),I+=le.sub.line}let ue=(c)=>{let w=E.filter((I,L)=>Un(b[L],c)),O=go(w);return new Map(w.map((I,L)=>[I,O[L]??0]))},fe={left:ue("left"),right:ue("right")},v=E.map((c,w)=>{let O=C[c.from],I=C[c.to],L=b[w],P=Je(O),z=Je(I),B=Mn(O),ge=Mn(I),K=L==="straight"||L.startsWith("side")||L.startsWith("bus")||L.startsWith("jump"),Ne=c.label?xt(c.label,K?vt.max:Ze.labelMax,s,"edge"):[],Z=Ne.length,W=(R,V,Q,H)=>Ne.map((ne,ce)=>({text:ne,x:F(R),y:F(V+ce*le.edge.line),anchor:Q,style:"edge",...H===void 0?{}:{rotate:H}})),J=(R)=>R-6-(Z-1)*le.edge.line,je=(R)=>R+Rt("edge")+4,we=(R)=>R+Rt("edge")-le.edge.line/2-(Z-1)*le.edge.line/2,Ge=Ne.reduce((R,V)=>Math.max(R,s(V,"edge")),0),ve="",ae=0,se=0,Oe=0,Te=[];if(L==="straight"&&O.row===I.row){let R=O.x+O.w+1;ae=I.x-1,se=B,ve=`M${F(R)} ${F(B)}H${F(ae-Ae.length)}`,Te=W((R+ae)/2,J(B),"middle")}else if(L==="straight"){let R=O.y+O.h+1;ae=z,se=I.y-1;let V=Math.atan2(se-R,ae-P);Oe=V*180/Math.PI,ve=`M${F(P)} ${F(R)}L${F(ae-Math.cos(V)*Ae.length)} ${F(se-Math.sin(V)*Ae.length)}`,Te=W(Math.max(P,z)+8,we((R+se)/2),"start")}else if(L==="over"||L==="under"){let R=Oo(_.get(c)??0),V=L==="over",Q=V?O.y:O.y+O.h,H=V?Q-R:Q+R;ae=z,se=V?I.y-1:I.y+I.h+1,Oe=V?90:270,ve=`M${F(P)} ${F(Q)} ${Ro([P,Q],[P,H],[z,H],[z,se],Ae.length)}`,Te=W((P+z)/2,V?J(Q-bt(R)):je(Q+bt(R)),"middle")}else if(L==="elbow-down"||L==="elbow-up"){let R=L==="elbow-down",V=R?O.row:I.row,Q=ie(V),H=[Math.min(c.from,c.to),Math.max(c.from,c.to)].join(),ne=E.some((Re,$e)=>$e!==w&&[Math.min(Re.from,Re.to),Math.max(Re.from,Re.to)].join()===H),ce=Q.top+(Q.bottom-Q.top)*(ne?R?0.4:0.72:0.5),ke=R?O.y+O.h+1:O.y-1;ae=z,se=R?I.y-1:I.y+I.h+1,Oe=R?90:270,ve=Nn([[P,ke],[P,ce],[z,ce],[z,se]],In,Ae.length);let me=Math.abs(z-P);if(Z&&me>=Ge+16)Te=W((P+z)/2,J(ce),"middle");else if(Z){let Re=z>=P;Te=W(P+(Re?-8:8),we((ke+ce)/2),Re?"end":"start")}}else if(L==="jump-down"||L==="jump-up"){let R=L==="jump-down",V=ie(R?O.row:I.row),Q=R?O.y+O.h+1:O.y-1;ae=z,se=R?I.y-1:I.y+I.h+1,Oe=R?90:270;let H=R?V.top+(V.bottom-V.top)*0.3:V.bottom-(V.bottom-V.top)*0.3,ne=Q+(H-Q)*0.9,ce=2*(H-(Q+se)/8)/0.75-ne;if(ve=`M${F(P)} ${F(Q)} ${Ro([P,Q],[P,ne],[z,ce],[z,se],Ae.length)}`,Z){let me=i-(z+8)>=Ge;Te=W(z+(me?8:-8),we(se+(R?-13:13)),me?"start":"end")}}else if(L==="side-left"||L==="side-right"){let R=L==="side-left"?"left":"right",V=R==="left",Q=f(fe[R].get(c)??0),H=V?O.x:O.x+O.w,ne=Q*(V?-1:1);if(ae=V?I.x-1:I.x+I.w+1,se=ge,Oe=V?0:180,ve=`M${F(H)} ${F(B)} ${Ro([H,B],[H+ne,B],[ae+ne,ge],[ae,ge],Ae.length)}`,Z){let ce=(V?Math.min(H,ae):Math.max(H,ae))+ne*0.75+(V?-6:6);Te=W(ce,we((B+ge)/2),V?"end":"start")}}else{let R=L==="bus-right",Q=fe[R?"right":"left"].get(c)??0,H=ie(R?O.row:O.row-1),ne=ie(R?I.row-1:I.row),ce=R?H.top+(H.bottom-H.top)*0.3:H.bottom-(H.bottom-H.top)*0.3,ke=R?ne.bottom-(ne.bottom-ne.top)*0.3:ne.top+(ne.bottom-ne.top)*0.3,me=R?i-y/2+10*Q:D/2-10*Q,Re=R?O.y+O.h+1:O.y-1;if(ae=z,se=R?I.y-1:I.y+I.h+1,Oe=R?90:270,ve=Nn([[P,Re],[P,ce],[me,ce],[me,ke],[z,ke],[z,se]],In,Ae.length),Z){let $e=(ce+ke)/2;Te=Ne.map((o,n)=>({text:o,x:F(me+(R?4+n*le.edge.line:-4-n*le.edge.line)),y:F($e),anchor:"middle",style:"edge",rotate:R?90:-90}))}}return{from:a[c.from].id,to:a[c.to].id,label:c.label,muted:c.muted,shape:L,d:ve,tipX:F(ae),tipY:F(se),tipAngle:Oe,labels:Te}});return{direction:e.direction,width:i,height:de,boxes:C.filter((c)=>Boolean(c)).map(({node:c,...w})=>w),texts:re,arrows:v,warnings:u}}function ko(e){let t=e.clientWidth-24;return Math.max(240,Math.floor(t>0?t:600))}function $n(e){try{return getComputedStyle(e).fontFamily||void 0}catch{return}}function mr(e){let t=e.tipAngle*Math.PI/180,r=Math.cos(t),s=Math.sin(t),i=e.tipX-r*Ae.length,a=e.tipY-s*Ae.length,d=-s*Ae.half,u=r*Ae.half,S=(E)=>Math.round(E*100)/100;return Ue("polygon",{points:`${S(e.tipX)},${S(e.tipY)} ${S(i+d)},${S(a+u)} ${S(i-d)},${S(a-u)}`},"viz-arrow-head")}function Dn({text:e,x:t,y:r,anchor:s,style:i,strong:a,rotate:d}){let u={x:t,y:r,"text-anchor":s};if(a)u["data-strong"]="";if(d)u.transform=`rotate(${d} ${t} ${r})`;let S=Ue("text",u,`viz-text viz-text-${i}`);return S.textContent=e,S}function Xn(e,t){let r=Ue("svg",{viewBox:`0 0 ${t.width} ${t.height}`,width:t.width,height:t.height,role:"img","aria-label":`Diagram with ${t.boxes.length} boxes and ${t.arrows.length} arrows`},"viz-diagram");for(let s of t.arrows){let i=Ue("g",s.muted?{"data-muted":""}:{},"viz-link");i.append(Ue("path",{d:s.d},"viz-edge"),mr(s));for(let a of s.labels)i.append(Dn(a));r.append(i)}for(let s of t.boxes){let i=s.shape==="pill"?s.h/2:s.shape==="square"?3:10,a=Ue("g",s.emphasized?{"data-kind":s.kind,"data-emphasized":""}:{"data-kind":s.kind},"viz-node");a.append(Ue("rect",{x:s.x,y:s.y,width:s.w,height:s.h,rx:i},"viz-node-box")),r.append(a)}for(let s of t.texts)r.append(Dn(s));e.replaceChildren(r)}var Gn=new WeakMap;function hr(e,t,r){Gn.get(e)?.observer.disconnect();let s=ko(e),i=0,a=()=>{cancelAnimationFrame(i),i=requestAnimationFrame(()=>Xn(t,Io(r,s,{measure:xo($n(e))})))},d=new ResizeObserver(()=>{let S=ko(e);if(S===s)return;s=S,a()});d.observe(e),Gn.set(e,{observer:d,spec:r});let u=document.fonts;if(u&&u.size>0)u.ready.then(a).catch(()=>{})}function Mo(e,t){At(),e.replaceChildren();let r=bn(t.spec,"spec");if(!r.ok){Ke(e,`Could not read ${r.name}`,`${r.name} ${r.message}: ${r.preview}`);return}let s=wn(r.value);if(!s.ok){Ke(e,"Invalid diagram",s.message);return}let i=ko(e),a=Io(s.spec,i,{measure:xo($n(e))});for(let u of s.notes)Ke(e,"Diagram warning",u);for(let u of a.warnings)Ke(e,"Unknown node in edge",u);if(a.boxes.length===0){Ke(e,"Nothing to draw","spec.nodes did not contain a usable node.");return}let d=document.createElement("div");d.className="viz-diagram-frame",e.append(d),Xn(d,a),hr(e,d,s.spec)}var Co=no(),qe=document.querySelector("#root");if(qe){qe.style.padding="12px",At();let e=null,t=!1;Co.onReady((r)=>{if(ro(r,document.documentElement),e&&!t)t=!0,Mo(qe,e)}),Co.onBlock((r)=>{e=r.args,t=!0,Mo(qe,r.args)}),Rn(qe,Co)}})();
