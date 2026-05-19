(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const d of document.querySelectorAll('link[rel="modulepreload"]'))u(d);new MutationObserver(d=>{for(const p of d)if(p.type==="childList")for(const h of p.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&u(h)}).observe(document,{childList:!0,subtree:!0});function o(d){const p={};return d.integrity&&(p.integrity=d.integrity),d.referrerPolicy&&(p.referrerPolicy=d.referrerPolicy),d.crossOrigin==="use-credentials"?p.credentials="include":d.crossOrigin==="anonymous"?p.credentials="omit":p.credentials="same-origin",p}function u(d){if(d.ep)return;d.ep=!0;const p=o(d);fetch(d.href,p)}})();function Jh(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var _c={exports:{}},co={};var nh;function wb(){if(nh)return co;nh=1;var a=Symbol.for("react.transitional.element"),l=Symbol.for("react.fragment");function o(u,d,p){var h=null;if(p!==void 0&&(h=""+p),d.key!==void 0&&(h=""+d.key),"key"in d){p={};for(var g in d)g!=="key"&&(p[g]=d[g])}else p=d;return d=p.ref,{$$typeof:a,type:u,key:h,ref:d!==void 0?d:null,props:p}}return co.Fragment=l,co.jsx=o,co.jsxs=o,co}var ih;function Sb(){return ih||(ih=1,_c.exports=wb()),_c.exports}var c=Sb(),wc={exports:{}},se={};var ah;function Eb(){if(ah)return se;ah=1;var a=Symbol.for("react.transitional.element"),l=Symbol.for("react.portal"),o=Symbol.for("react.fragment"),u=Symbol.for("react.strict_mode"),d=Symbol.for("react.profiler"),p=Symbol.for("react.consumer"),h=Symbol.for("react.context"),g=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),y=Symbol.for("react.activity"),U=Symbol.iterator;function H(w){return w===null||typeof w!="object"?null:(w=U&&w[U]||w["@@iterator"],typeof w=="function"?w:null)}var A={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,j={};function Q(w,L,K){this.props=w,this.context=L,this.refs=j,this.updater=K||A}Q.prototype.isReactComponent={},Q.prototype.setState=function(w,L){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,L,"setState")},Q.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function z(){}z.prototype=Q.prototype;function Y(w,L,K){this.props=w,this.context=L,this.refs=j,this.updater=K||A}var X=Y.prototype=new z;X.constructor=Y,C(X,Q.prototype),X.isPureReactComponent=!0;var W=Array.isArray;function F(){}var I={H:null,A:null,T:null,S:null},ue=Object.prototype.hasOwnProperty;function P(w,L,K){var $=K.ref;return{$$typeof:a,type:w,key:L,ref:$!==void 0?$:null,props:K}}function fe(w,L){return P(w.type,L,w.props)}function re(w){return typeof w=="object"&&w!==null&&w.$$typeof===a}function he(w){var L={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(K){return L[K]})}var Ke=/\/+/g;function Ye(w,L){return typeof w=="object"&&w!==null&&w.key!=null?he(""+w.key):L.toString(36)}function Ge(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(F,F):(w.status="pending",w.then(function(L){w.status==="pending"&&(w.status="fulfilled",w.value=L)},function(L){w.status==="pending"&&(w.status="rejected",w.reason=L)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function S(w,L,K,$,Z){var ne=typeof w;(ne==="undefined"||ne==="boolean")&&(w=null);var oe=!1;if(w===null)oe=!0;else switch(ne){case"bigint":case"string":case"number":oe=!0;break;case"object":switch(w.$$typeof){case a:case l:oe=!0;break;case b:return oe=w._init,S(oe(w._payload),L,K,$,Z)}}if(oe)return Z=Z(w),oe=$===""?"."+Ye(w,0):$,W(Z)?(K="",oe!=null&&(K=oe.replace(Ke,"$&/")+"/"),S(Z,L,K,"",function(Xt){return Xt})):Z!=null&&(re(Z)&&(Z=fe(Z,K+(Z.key==null||w&&w.key===Z.key?"":(""+Z.key).replace(Ke,"$&/")+"/")+oe)),L.push(Z)),1;oe=0;var _e=$===""?".":$+":";if(W(w))for(var je=0;je<w.length;je++)$=w[je],ne=_e+Ye($,je),oe+=S($,L,K,ne,Z);else if(je=H(w),typeof je=="function")for(w=je.call(w),je=0;!($=w.next()).done;)$=$.value,ne=_e+Ye($,je++),oe+=S($,L,K,ne,Z);else if(ne==="object"){if(typeof w.then=="function")return S(Ge(w),L,K,$,Z);throw L=String(w),Error("Objects are not valid as a React child (found: "+(L==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":L)+"). If you meant to render a collection of children, use an array instead.")}return oe}function G(w,L,K){if(w==null)return w;var $=[],Z=0;return S(w,$,"","",function(ne){return L.call(K,ne,Z++)}),$}function J(w){if(w._status===-1){var L=w._result;L=L(),L.then(function(K){(w._status===0||w._status===-1)&&(w._status=1,w._result=K)},function(K){(w._status===0||w._status===-1)&&(w._status=2,w._result=K)}),w._status===-1&&(w._status=0,w._result=L)}if(w._status===1)return w._result.default;throw w._result}var ce=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var L=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(L))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)},me={map:G,forEach:function(w,L,K){G(w,function(){L.apply(this,arguments)},K)},count:function(w){var L=0;return G(w,function(){L++}),L},toArray:function(w){return G(w,function(L){return L})||[]},only:function(w){if(!re(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return se.Activity=y,se.Children=me,se.Component=Q,se.Fragment=o,se.Profiler=d,se.PureComponent=Y,se.StrictMode=u,se.Suspense=x,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,se.__COMPILER_RUNTIME={__proto__:null,c:function(w){return I.H.useMemoCache(w)}},se.cache=function(w){return function(){return w.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(w,L,K){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var $=C({},w.props),Z=w.key;if(L!=null)for(ne in L.key!==void 0&&(Z=""+L.key),L)!ue.call(L,ne)||ne==="key"||ne==="__self"||ne==="__source"||ne==="ref"&&L.ref===void 0||($[ne]=L[ne]);var ne=arguments.length-2;if(ne===1)$.children=K;else if(1<ne){for(var oe=Array(ne),_e=0;_e<ne;_e++)oe[_e]=arguments[_e+2];$.children=oe}return P(w.type,Z,$)},se.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:p,_context:w},w},se.createElement=function(w,L,K){var $,Z={},ne=null;if(L!=null)for($ in L.key!==void 0&&(ne=""+L.key),L)ue.call(L,$)&&$!=="key"&&$!=="__self"&&$!=="__source"&&(Z[$]=L[$]);var oe=arguments.length-2;if(oe===1)Z.children=K;else if(1<oe){for(var _e=Array(oe),je=0;je<oe;je++)_e[je]=arguments[je+2];Z.children=_e}if(w&&w.defaultProps)for($ in oe=w.defaultProps,oe)Z[$]===void 0&&(Z[$]=oe[$]);return P(w,ne,Z)},se.createRef=function(){return{current:null}},se.forwardRef=function(w){return{$$typeof:g,render:w}},se.isValidElement=re,se.lazy=function(w){return{$$typeof:b,_payload:{_status:-1,_result:w},_init:J}},se.memo=function(w,L){return{$$typeof:v,type:w,compare:L===void 0?null:L}},se.startTransition=function(w){var L=I.T,K={};I.T=K;try{var $=w(),Z=I.S;Z!==null&&Z(K,$),typeof $=="object"&&$!==null&&typeof $.then=="function"&&$.then(F,ce)}catch(ne){ce(ne)}finally{L!==null&&K.types!==null&&(L.types=K.types),I.T=L}},se.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},se.use=function(w){return I.H.use(w)},se.useActionState=function(w,L,K){return I.H.useActionState(w,L,K)},se.useCallback=function(w,L){return I.H.useCallback(w,L)},se.useContext=function(w){return I.H.useContext(w)},se.useDebugValue=function(){},se.useDeferredValue=function(w,L){return I.H.useDeferredValue(w,L)},se.useEffect=function(w,L){return I.H.useEffect(w,L)},se.useEffectEvent=function(w){return I.H.useEffectEvent(w)},se.useId=function(){return I.H.useId()},se.useImperativeHandle=function(w,L,K){return I.H.useImperativeHandle(w,L,K)},se.useInsertionEffect=function(w,L){return I.H.useInsertionEffect(w,L)},se.useLayoutEffect=function(w,L){return I.H.useLayoutEffect(w,L)},se.useMemo=function(w,L){return I.H.useMemo(w,L)},se.useOptimistic=function(w,L){return I.H.useOptimistic(w,L)},se.useReducer=function(w,L,K){return I.H.useReducer(w,L,K)},se.useRef=function(w){return I.H.useRef(w)},se.useState=function(w){return I.H.useState(w)},se.useSyncExternalStore=function(w,L,K){return I.H.useSyncExternalStore(w,L,K)},se.useTransition=function(){return I.H.useTransition()},se.version="19.2.3",se}var oh;function Gc(){return oh||(oh=1,wc.exports=Eb()),wc.exports}var T=Gc();const Tb=Jh(T);var Sc={exports:{}},uo={},Ec={exports:{}},Tc={};var rh;function jb(){return rh||(rh=1,(function(a){function l(S,G){var J=S.length;S.push(G);e:for(;0<J;){var ce=J-1>>>1,me=S[ce];if(0<d(me,G))S[ce]=G,S[J]=me,J=ce;else break e}}function o(S){return S.length===0?null:S[0]}function u(S){if(S.length===0)return null;var G=S[0],J=S.pop();if(J!==G){S[0]=J;e:for(var ce=0,me=S.length,w=me>>>1;ce<w;){var L=2*(ce+1)-1,K=S[L],$=L+1,Z=S[$];if(0>d(K,J))$<me&&0>d(Z,K)?(S[ce]=Z,S[$]=J,ce=$):(S[ce]=K,S[L]=J,ce=L);else if($<me&&0>d(Z,J))S[ce]=Z,S[$]=J,ce=$;else break e}}return G}function d(S,G){var J=S.sortIndex-G.sortIndex;return J!==0?J:S.id-G.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var p=performance;a.unstable_now=function(){return p.now()}}else{var h=Date,g=h.now();a.unstable_now=function(){return h.now()-g}}var x=[],v=[],b=1,y=null,U=3,H=!1,A=!1,C=!1,j=!1,Q=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,Y=typeof setImmediate<"u"?setImmediate:null;function X(S){for(var G=o(v);G!==null;){if(G.callback===null)u(v);else if(G.startTime<=S)u(v),G.sortIndex=G.expirationTime,l(x,G);else break;G=o(v)}}function W(S){if(C=!1,X(S),!A)if(o(x)!==null)A=!0,F||(F=!0,he());else{var G=o(v);G!==null&&Ge(W,G.startTime-S)}}var F=!1,I=-1,ue=5,P=-1;function fe(){return j?!0:!(a.unstable_now()-P<ue)}function re(){if(j=!1,F){var S=a.unstable_now();P=S;var G=!0;try{e:{A=!1,C&&(C=!1,z(I),I=-1),H=!0;var J=U;try{t:{for(X(S),y=o(x);y!==null&&!(y.expirationTime>S&&fe());){var ce=y.callback;if(typeof ce=="function"){y.callback=null,U=y.priorityLevel;var me=ce(y.expirationTime<=S);if(S=a.unstable_now(),typeof me=="function"){y.callback=me,X(S),G=!0;break t}y===o(x)&&u(x),X(S)}else u(x);y=o(x)}if(y!==null)G=!0;else{var w=o(v);w!==null&&Ge(W,w.startTime-S),G=!1}}break e}finally{y=null,U=J,H=!1}G=void 0}}finally{G?he():F=!1}}}var he;if(typeof Y=="function")he=function(){Y(re)};else if(typeof MessageChannel<"u"){var Ke=new MessageChannel,Ye=Ke.port2;Ke.port1.onmessage=re,he=function(){Ye.postMessage(null)}}else he=function(){Q(re,0)};function Ge(S,G){I=Q(function(){S(a.unstable_now())},G)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(S){S.callback=null},a.unstable_forceFrameRate=function(S){0>S||125<S?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ue=0<S?Math.floor(1e3/S):5},a.unstable_getCurrentPriorityLevel=function(){return U},a.unstable_next=function(S){switch(U){case 1:case 2:case 3:var G=3;break;default:G=U}var J=U;U=G;try{return S()}finally{U=J}},a.unstable_requestPaint=function(){j=!0},a.unstable_runWithPriority=function(S,G){switch(S){case 1:case 2:case 3:case 4:case 5:break;default:S=3}var J=U;U=S;try{return G()}finally{U=J}},a.unstable_scheduleCallback=function(S,G,J){var ce=a.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?ce+J:ce):J=ce,S){case 1:var me=-1;break;case 2:me=250;break;case 5:me=1073741823;break;case 4:me=1e4;break;default:me=5e3}return me=J+me,S={id:b++,callback:G,priorityLevel:S,startTime:J,expirationTime:me,sortIndex:-1},J>ce?(S.sortIndex=J,l(v,S),o(x)===null&&S===o(v)&&(C?(z(I),I=-1):C=!0,Ge(W,J-ce))):(S.sortIndex=me,l(x,S),A||H||(A=!0,F||(F=!0,he()))),S},a.unstable_shouldYield=fe,a.unstable_wrapCallback=function(S){var G=U;return function(){var J=U;U=G;try{return S.apply(this,arguments)}finally{U=J}}}})(Tc)),Tc}var lh;function zb(){return lh||(lh=1,Ec.exports=jb()),Ec.exports}var jc={exports:{}},st={};var sh;function Nb(){if(sh)return st;sh=1;var a=Gc();function l(x){var v="https://react.dev/errors/"+x;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)v+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+x+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(){}var u={d:{f:o,r:function(){throw Error(l(522))},D:o,C:o,L:o,m:o,X:o,S:o,M:o},p:0,findDOMNode:null},d=Symbol.for("react.portal");function p(x,v,b){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:d,key:y==null?null:""+y,children:x,containerInfo:v,implementation:b}}var h=a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(x,v){if(x==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return st.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=u,st.createPortal=function(x,v){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(l(299));return p(x,v,null,b)},st.flushSync=function(x){var v=h.T,b=u.p;try{if(h.T=null,u.p=2,x)return x()}finally{h.T=v,u.p=b,u.d.f()}},st.preconnect=function(x,v){typeof x=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,u.d.C(x,v))},st.prefetchDNS=function(x){typeof x=="string"&&u.d.D(x)},st.preinit=function(x,v){if(typeof x=="string"&&v&&typeof v.as=="string"){var b=v.as,y=g(b,v.crossOrigin),U=typeof v.integrity=="string"?v.integrity:void 0,H=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;b==="style"?u.d.S(x,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:y,integrity:U,fetchPriority:H}):b==="script"&&u.d.X(x,{crossOrigin:y,integrity:U,fetchPriority:H,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},st.preinitModule=function(x,v){if(typeof x=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var b=g(v.as,v.crossOrigin);u.d.M(x,{crossOrigin:b,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0})}}else v==null&&u.d.M(x)},st.preload=function(x,v){if(typeof x=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var b=v.as,y=g(b,v.crossOrigin);u.d.L(x,b,{crossOrigin:y,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},st.preloadModule=function(x,v){if(typeof x=="string")if(v){var b=g(v.as,v.crossOrigin);u.d.m(x,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:b,integrity:typeof v.integrity=="string"?v.integrity:void 0})}else u.d.m(x)},st.requestFormReset=function(x){u.d.r(x)},st.unstable_batchedUpdates=function(x,v){return x(v)},st.useFormState=function(x,v,b){return h.H.useFormState(x,v,b)},st.useFormStatus=function(){return h.H.useHostTransitionStatus()},st.version="19.2.3",st}var ch;function Ab(){if(ch)return jc.exports;ch=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(l){console.error(l)}}return a(),jc.exports=Nb(),jc.exports}var uh;function Rb(){if(uh)return uo;uh=1;var a=zb(),l=Gc(),o=Ab();function u(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function p(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function h(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function g(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function x(e){if(p(e)!==e)throw Error(u(188))}function v(e){var t=e.alternate;if(!t){if(t=p(e),t===null)throw Error(u(188));return t!==e?null:e}for(var n=e,i=t;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return x(r),e;if(s===i)return x(r),t;s=s.sibling}throw Error(u(188))}if(n.return!==i.return)n=r,i=s;else{for(var f=!1,m=r.child;m;){if(m===n){f=!0,n=r,i=s;break}if(m===i){f=!0,i=r,n=s;break}m=m.sibling}if(!f){for(m=s.child;m;){if(m===n){f=!0,n=s,i=r;break}if(m===i){f=!0,i=s,n=r;break}m=m.sibling}if(!f)throw Error(u(189))}}if(n.alternate!==i)throw Error(u(190))}if(n.tag!==3)throw Error(u(188));return n.stateNode.current===n?e:t}function b(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=b(e),t!==null)return t;e=e.sibling}return null}var y=Object.assign,U=Symbol.for("react.element"),H=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),C=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),Q=Symbol.for("react.profiler"),z=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),P=Symbol.for("react.activity"),fe=Symbol.for("react.memo_cache_sentinel"),re=Symbol.iterator;function he(e){return e===null||typeof e!="object"?null:(e=re&&e[re]||e["@@iterator"],typeof e=="function"?e:null)}var Ke=Symbol.for("react.client.reference");function Ye(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ke?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case C:return"Fragment";case Q:return"Profiler";case j:return"StrictMode";case W:return"Suspense";case F:return"SuspenseList";case P:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case A:return"Portal";case Y:return e.displayName||"Context";case z:return(e._context.displayName||"Context")+".Consumer";case X:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case I:return t=e.displayName||null,t!==null?t:Ye(e.type)||"Memo";case ue:t=e._payload,e=e._init;try{return Ye(e(t))}catch{}}return null}var Ge=Array.isArray,S=l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=o.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J={pending:!1,data:null,method:null,action:null},ce=[],me=-1;function w(e){return{current:e}}function L(e){0>me||(e.current=ce[me],ce[me]=null,me--)}function K(e,t){me++,ce[me]=e.current,e.current=t}var $=w(null),Z=w(null),ne=w(null),oe=w(null);function _e(e,t){switch(K(ne,t),K(Z,e),K($,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Tp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Tp(t),e=jp(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}L($),K($,e)}function je(){L($),L(Z),L(ne)}function Xt(e){e.memoizedState!==null&&K(oe,e);var t=$.current,n=jp(t,e.type);t!==n&&(K(Z,e),K($,n))}function Ei(e){Z.current===e&&(L($),L(Z)),oe.current===e&&(L(oe),oo._currentValue=J)}var Ti,qe;function _t(e){if(Ti===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ti=t&&t[1]||"",qe=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ti+e+qe}var ti=!1;function ol(e,t){if(!e||ti)return"";ti=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var V=function(){throw Error()};if(Object.defineProperty(V.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(V,[])}catch(D){var O=D}Reflect.construct(e,[],V)}else{try{V.call()}catch(D){O=D}e.call(V.prototype)}}else{try{throw Error()}catch(D){O=D}(V=e())&&typeof V.catch=="function"&&V.catch(function(){})}}catch(D){if(D&&O&&typeof D.stack=="string")return[D.stack,O.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),f=s[0],m=s[1];if(f&&m){var _=f.split(`
`),k=m.split(`
`);for(r=i=0;i<_.length&&!_[i].includes("DetermineComponentFrameRoot");)i++;for(;r<k.length&&!k[r].includes("DetermineComponentFrameRoot");)r++;if(i===_.length||r===k.length)for(i=_.length-1,r=k.length-1;1<=i&&0<=r&&_[i]!==k[r];)r--;for(;1<=i&&0<=r;i--,r--)if(_[i]!==k[r]){if(i!==1||r!==1)do if(i--,r--,0>r||_[i]!==k[r]){var q=`
`+_[i].replace(" at new "," at ");return e.displayName&&q.includes("<anonymous>")&&(q=q.replace("<anonymous>",e.displayName)),q}while(1<=i&&0<=r);break}}}finally{ti=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?_t(n):""}function Pm(e,t){switch(e.tag){case 26:case 27:case 5:return _t(e.type);case 16:return _t("Lazy");case 13:return e.child!==t&&t!==null?_t("Suspense Fallback"):_t("Suspense");case 19:return _t("SuspenseList");case 0:case 15:return ol(e.type,!1);case 11:return ol(e.type.render,!1);case 1:return ol(e.type,!0);case 31:return _t("Activity");default:return""}}function tu(e){try{var t="",n=null;do t+=Pm(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var rl=Object.prototype.hasOwnProperty,ll=a.unstable_scheduleCallback,sl=a.unstable_cancelCallback,eg=a.unstable_shouldYield,tg=a.unstable_requestPaint,wt=a.unstable_now,ng=a.unstable_getCurrentPriorityLevel,nu=a.unstable_ImmediatePriority,iu=a.unstable_UserBlockingPriority,So=a.unstable_NormalPriority,ig=a.unstable_LowPriority,au=a.unstable_IdlePriority,ag=a.log,og=a.unstable_setDisableYieldValue,va=null,St=null;function An(e){if(typeof ag=="function"&&og(e),St&&typeof St.setStrictMode=="function")try{St.setStrictMode(va,e)}catch{}}var Et=Math.clz32?Math.clz32:sg,rg=Math.log,lg=Math.LN2;function sg(e){return e>>>=0,e===0?32:31-(rg(e)/lg|0)|0}var Eo=256,To=262144,jo=4194304;function ni(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function zo(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var r=0,s=e.suspendedLanes,f=e.pingedLanes;e=e.warmLanes;var m=i&134217727;return m!==0?(i=m&~s,i!==0?r=ni(i):(f&=m,f!==0?r=ni(f):n||(n=m&~e,n!==0&&(r=ni(n))))):(m=i&~s,m!==0?r=ni(m):f!==0?r=ni(f):n||(n=i&~e,n!==0&&(r=ni(n)))),r===0?0:t!==0&&t!==r&&(t&s)===0&&(s=r&-r,n=t&-t,s>=n||s===32&&(n&4194048)!==0)?t:r}function ba(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function cg(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ou(){var e=jo;return jo<<=1,(jo&62914560)===0&&(jo=4194304),e}function cl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xa(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ug(e,t,n,i,r,s){var f=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var m=e.entanglements,_=e.expirationTimes,k=e.hiddenUpdates;for(n=f&~n;0<n;){var q=31-Et(n),V=1<<q;m[q]=0,_[q]=-1;var O=k[q];if(O!==null)for(k[q]=null,q=0;q<O.length;q++){var D=O[q];D!==null&&(D.lane&=-536870913)}n&=~V}i!==0&&ru(e,i,0),s!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=s&~(f&~t))}function ru(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Et(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function lu(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Et(n),r=1<<i;r&t|e[i]&t&&(e[i]|=t),n&=~r}}function su(e,t){var n=t&-t;return n=(n&42)!==0?1:ul(n),(n&(e.suspendedLanes|t))!==0?0:n}function ul(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function dl(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function cu(){var e=G.p;return e!==0?e:(e=window.event,e===void 0?32:Fp(e.type))}function uu(e,t){var n=G.p;try{return G.p=e,t()}finally{G.p=n}}var Rn=Math.random().toString(36).slice(2),nt="__reactFiber$"+Rn,dt="__reactProps$"+Rn,ji="__reactContainer$"+Rn,fl="__reactEvents$"+Rn,dg="__reactListeners$"+Rn,fg="__reactHandles$"+Rn,du="__reactResources$"+Rn,ya="__reactMarker$"+Rn;function pl(e){delete e[nt],delete e[dt],delete e[fl],delete e[dg],delete e[fg]}function zi(e){var t=e[nt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[ji]||n[nt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Cp(e);e!==null;){if(n=e[nt])return n;e=Cp(e)}return t}e=n,n=e.parentNode}return null}function Ni(e){if(e=e[nt]||e[ji]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function _a(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(u(33))}function Ai(e){var t=e[du];return t||(t=e[du]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function et(e){e[ya]=!0}var fu=new Set,pu={};function ii(e,t){Ri(e,t),Ri(e+"Capture",t)}function Ri(e,t){for(pu[e]=t,e=0;e<t.length;e++)fu.add(t[e])}var pg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),hu={},mu={};function hg(e){return rl.call(mu,e)?!0:rl.call(hu,e)?!1:pg.test(e)?mu[e]=!0:(hu[e]=!0,!1)}function No(e,t,n){if(hg(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Ao(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function rn(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}function Ct(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function gu(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function mg(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var r=i.get,s=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(f){n=""+f,s.call(this,f)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(f){n=""+f},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function hl(e){if(!e._valueTracker){var t=gu(e)?"checked":"value";e._valueTracker=mg(e,t,""+e[t])}}function vu(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=gu(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function Ro(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var gg=/[\n"\\]/g;function Dt(e){return e.replace(gg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function ml(e,t,n,i,r,s,f,m){e.name="",f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.type=f:e.removeAttribute("type"),t!=null?f==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ct(t)):e.value!==""+Ct(t)&&(e.value=""+Ct(t)):f!=="submit"&&f!=="reset"||e.removeAttribute("value"),t!=null?gl(e,f,Ct(t)):n!=null?gl(e,f,Ct(n)):i!=null&&e.removeAttribute("value"),r==null&&s!=null&&(e.defaultChecked=!!s),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?e.name=""+Ct(m):e.removeAttribute("name")}function bu(e,t,n,i,r,s,f,m){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){hl(e);return}n=n!=null?""+Ct(n):"",t=t!=null?""+Ct(t):n,m||t===e.value||(e.value=t),e.defaultValue=t}i=i??r,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=m?e.checked:!!i,e.defaultChecked=!!i,f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.name=f),hl(e)}function gl(e,t,n){t==="number"&&Ro(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function ki(e,t,n,i){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&i&&(e[n].defaultSelected=!0)}else{for(n=""+Ct(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,i&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function xu(e,t,n){if(t!=null&&(t=""+Ct(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Ct(n):""}function yu(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(u(92));if(Ge(i)){if(1<i.length)throw Error(u(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=Ct(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),hl(e)}function Oi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var vg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function _u(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||vg.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function wu(e,t,n){if(t!=null&&typeof t!="object")throw Error(u(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var r in t)i=t[r],t.hasOwnProperty(r)&&n[r]!==i&&_u(e,r,i)}else for(var s in t)t.hasOwnProperty(s)&&_u(e,s,t[s])}function vl(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bg=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),xg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ko(e){return xg.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ln(){}var bl=null;function xl(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ci=null,Di=null;function Su(e){var t=Ni(e);if(t&&(e=t.stateNode)){var n=e[dt]||null;e:switch(e=t.stateNode,t.type){case"input":if(ml(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Dt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var r=i[dt]||null;if(!r)throw Error(u(90));ml(i,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&vu(i)}break e;case"textarea":xu(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ki(e,!!n.multiple,t,!1)}}}var yl=!1;function Eu(e,t,n){if(yl)return e(t,n);yl=!0;try{var i=e(t);return i}finally{if(yl=!1,(Ci!==null||Di!==null)&&(br(),Ci&&(t=Ci,e=Di,Di=Ci=null,Su(t),e)))for(t=0;t<e.length;t++)Su(e[t])}}function wa(e,t){var n=e.stateNode;if(n===null)return null;var i=n[dt]||null;if(i===null)return null;n=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(u(231,t,typeof n));return n}var sn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_l=!1;if(sn)try{var Sa={};Object.defineProperty(Sa,"passive",{get:function(){_l=!0}}),window.addEventListener("test",Sa,Sa),window.removeEventListener("test",Sa,Sa)}catch{_l=!1}var kn=null,wl=null,Oo=null;function Tu(){if(Oo)return Oo;var e,t=wl,n=t.length,i,r="value"in kn?kn.value:kn.textContent,s=r.length;for(e=0;e<n&&t[e]===r[e];e++);var f=n-e;for(i=1;i<=f&&t[n-i]===r[s-i];i++);return Oo=r.slice(e,1<i?1-i:void 0)}function Co(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Do(){return!0}function ju(){return!1}function ft(e){function t(n,i,r,s,f){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=f,this.currentTarget=null;for(var m in e)e.hasOwnProperty(m)&&(n=e[m],this[m]=n?n(s):s[m]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Do:ju,this.isPropagationStopped=ju,this}return y(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Do)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Do)},persist:function(){},isPersistent:Do}),t}var ai={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mo=ft(ai),Ea=y({},ai,{view:0,detail:0}),yg=ft(Ea),Sl,El,Ta,Uo=y({},Ea,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:jl,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ta&&(Ta&&e.type==="mousemove"?(Sl=e.screenX-Ta.screenX,El=e.screenY-Ta.screenY):El=Sl=0,Ta=e),Sl)},movementY:function(e){return"movementY"in e?e.movementY:El}}),zu=ft(Uo),_g=y({},Uo,{dataTransfer:0}),wg=ft(_g),Sg=y({},Ea,{relatedTarget:0}),Tl=ft(Sg),Eg=y({},ai,{animationName:0,elapsedTime:0,pseudoElement:0}),Tg=ft(Eg),jg=y({},ai,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),zg=ft(jg),Ng=y({},ai,{data:0}),Nu=ft(Ng),Ag={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Og(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=kg[e])?!!t[e]:!1}function jl(){return Og}var Cg=y({},Ea,{key:function(e){if(e.key){var t=Ag[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Co(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Rg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:jl,charCode:function(e){return e.type==="keypress"?Co(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Co(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Dg=ft(Cg),Mg=y({},Uo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Au=ft(Mg),Ug=y({},Ea,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:jl}),qg=ft(Ug),Lg=y({},ai,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hg=ft(Lg),Bg=y({},Uo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Vg=ft(Bg),Yg=y({},ai,{newState:0,oldState:0}),Gg=ft(Yg),Qg=[9,13,27,32],zl=sn&&"CompositionEvent"in window,ja=null;sn&&"documentMode"in document&&(ja=document.documentMode);var Xg=sn&&"TextEvent"in window&&!ja,Ru=sn&&(!zl||ja&&8<ja&&11>=ja),ku=" ",Ou=!1;function Cu(e,t){switch(e){case"keyup":return Qg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Du(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Mi=!1;function Zg(e,t){switch(e){case"compositionend":return Du(t);case"keypress":return t.which!==32?null:(Ou=!0,ku);case"textInput":return e=t.data,e===ku&&Ou?null:e;default:return null}}function Kg(e,t){if(Mi)return e==="compositionend"||!zl&&Cu(e,t)?(e=Tu(),Oo=wl=kn=null,Mi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ru&&t.locale!=="ko"?null:t.data;default:return null}}var Jg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mu(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Jg[e.type]:t==="textarea"}function Uu(e,t,n,i){Ci?Di?Di.push(i):Di=[i]:Ci=i,t=Tr(t,"onChange"),0<t.length&&(n=new Mo("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var za=null,Na=null;function Fg(e){xp(e,0)}function qo(e){var t=_a(e);if(vu(t))return e}function qu(e,t){if(e==="change")return t}var Lu=!1;if(sn){var Nl;if(sn){var Al="oninput"in document;if(!Al){var Hu=document.createElement("div");Hu.setAttribute("oninput","return;"),Al=typeof Hu.oninput=="function"}Nl=Al}else Nl=!1;Lu=Nl&&(!document.documentMode||9<document.documentMode)}function Bu(){za&&(za.detachEvent("onpropertychange",Vu),Na=za=null)}function Vu(e){if(e.propertyName==="value"&&qo(Na)){var t=[];Uu(t,Na,e,xl(e)),Eu(Fg,t)}}function Ig(e,t,n){e==="focusin"?(Bu(),za=t,Na=n,za.attachEvent("onpropertychange",Vu)):e==="focusout"&&Bu()}function $g(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return qo(Na)}function Wg(e,t){if(e==="click")return qo(t)}function Pg(e,t){if(e==="input"||e==="change")return qo(t)}function ev(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Tt=typeof Object.is=="function"?Object.is:ev;function Aa(e,t){if(Tt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!rl.call(t,r)||!Tt(e[r],t[r]))return!1}return!0}function Yu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Gu(e,t){var n=Yu(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Yu(n)}}function Qu(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Qu(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Xu(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ro(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ro(e.document)}return t}function Rl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var tv=sn&&"documentMode"in document&&11>=document.documentMode,Ui=null,kl=null,Ra=null,Ol=!1;function Zu(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ol||Ui==null||Ui!==Ro(i)||(i=Ui,"selectionStart"in i&&Rl(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ra&&Aa(Ra,i)||(Ra=i,i=Tr(kl,"onSelect"),0<i.length&&(t=new Mo("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Ui)))}function oi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var qi={animationend:oi("Animation","AnimationEnd"),animationiteration:oi("Animation","AnimationIteration"),animationstart:oi("Animation","AnimationStart"),transitionrun:oi("Transition","TransitionRun"),transitionstart:oi("Transition","TransitionStart"),transitioncancel:oi("Transition","TransitionCancel"),transitionend:oi("Transition","TransitionEnd")},Cl={},Ku={};sn&&(Ku=document.createElement("div").style,"AnimationEvent"in window||(delete qi.animationend.animation,delete qi.animationiteration.animation,delete qi.animationstart.animation),"TransitionEvent"in window||delete qi.transitionend.transition);function ri(e){if(Cl[e])return Cl[e];if(!qi[e])return e;var t=qi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Ku)return Cl[e]=t[n];return e}var Ju=ri("animationend"),Fu=ri("animationiteration"),Iu=ri("animationstart"),nv=ri("transitionrun"),iv=ri("transitionstart"),av=ri("transitioncancel"),$u=ri("transitionend"),Wu=new Map,Dl="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Dl.push("scrollEnd");function Zt(e,t){Wu.set(e,t),ii(t,[e])}var Lo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Mt=[],Li=0,Ml=0;function Ho(){for(var e=Li,t=Ml=Li=0;t<e;){var n=Mt[t];Mt[t++]=null;var i=Mt[t];Mt[t++]=null;var r=Mt[t];Mt[t++]=null;var s=Mt[t];if(Mt[t++]=null,i!==null&&r!==null){var f=i.pending;f===null?r.next=r:(r.next=f.next,f.next=r),i.pending=r}s!==0&&Pu(n,r,s)}}function Bo(e,t,n,i){Mt[Li++]=e,Mt[Li++]=t,Mt[Li++]=n,Mt[Li++]=i,Ml|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Ul(e,t,n,i){return Bo(e,t,n,i),Vo(e)}function li(e,t){return Bo(e,null,null,t),Vo(e)}function Pu(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var r=!1,s=e.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(r=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,r&&t!==null&&(r=31-Et(n),e=s.hiddenUpdates,i=e[r],i===null?e[r]=[t]:i.push(t),t.lane=n|536870912),s):null}function Vo(e){if(50<Wa)throw Wa=0,Xs=null,Error(u(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Hi={};function ov(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jt(e,t,n,i){return new ov(e,t,n,i)}function ql(e){return e=e.prototype,!(!e||!e.isReactComponent)}function cn(e,t){var n=e.alternate;return n===null?(n=jt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ed(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Yo(e,t,n,i,r,s){var f=0;if(i=e,typeof e=="function")ql(e)&&(f=1);else if(typeof e=="string")f=ub(e,n,$.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case P:return e=jt(31,n,t,r),e.elementType=P,e.lanes=s,e;case C:return si(n.children,r,s,t);case j:f=8,r|=24;break;case Q:return e=jt(12,n,t,r|2),e.elementType=Q,e.lanes=s,e;case W:return e=jt(13,n,t,r),e.elementType=W,e.lanes=s,e;case F:return e=jt(19,n,t,r),e.elementType=F,e.lanes=s,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Y:f=10;break e;case z:f=9;break e;case X:f=11;break e;case I:f=14;break e;case ue:f=16,i=null;break e}f=29,n=Error(u(130,e===null?"null":typeof e,"")),i=null}return t=jt(f,n,t,r),t.elementType=e,t.type=i,t.lanes=s,t}function si(e,t,n,i){return e=jt(7,e,i,t),e.lanes=n,e}function Ll(e,t,n){return e=jt(6,e,null,t),e.lanes=n,e}function td(e){var t=jt(18,null,null,0);return t.stateNode=e,t}function Hl(e,t,n){return t=jt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var nd=new WeakMap;function Ut(e,t){if(typeof e=="object"&&e!==null){var n=nd.get(e);return n!==void 0?n:(t={value:e,source:t,stack:tu(t)},nd.set(e,t),t)}return{value:e,source:t,stack:tu(t)}}var Bi=[],Vi=0,Go=null,ka=0,qt=[],Lt=0,On=null,$t=1,Wt="";function un(e,t){Bi[Vi++]=ka,Bi[Vi++]=Go,Go=e,ka=t}function id(e,t,n){qt[Lt++]=$t,qt[Lt++]=Wt,qt[Lt++]=On,On=e;var i=$t;e=Wt;var r=32-Et(i)-1;i&=~(1<<r),n+=1;var s=32-Et(t)+r;if(30<s){var f=r-r%5;s=(i&(1<<f)-1).toString(32),i>>=f,r-=f,$t=1<<32-Et(t)+r|n<<r|i,Wt=s+e}else $t=1<<s|n<<r|i,Wt=e}function Bl(e){e.return!==null&&(un(e,1),id(e,1,0))}function Vl(e){for(;e===Go;)Go=Bi[--Vi],Bi[Vi]=null,ka=Bi[--Vi],Bi[Vi]=null;for(;e===On;)On=qt[--Lt],qt[Lt]=null,Wt=qt[--Lt],qt[Lt]=null,$t=qt[--Lt],qt[Lt]=null}function ad(e,t){qt[Lt++]=$t,qt[Lt++]=Wt,qt[Lt++]=On,$t=t.id,Wt=t.overflow,On=e}var it=null,Me=null,ye=!1,Cn=null,Ht=!1,Yl=Error(u(519));function Dn(e){var t=Error(u(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oa(Ut(t,e)),Yl}function od(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[nt]=e,t[dt]=i,n){case"dialog":ve("cancel",t),ve("close",t);break;case"iframe":case"object":case"embed":ve("load",t);break;case"video":case"audio":for(n=0;n<eo.length;n++)ve(eo[n],t);break;case"source":ve("error",t);break;case"img":case"image":case"link":ve("error",t),ve("load",t);break;case"details":ve("toggle",t);break;case"input":ve("invalid",t),bu(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":ve("invalid",t);break;case"textarea":ve("invalid",t),yu(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||Sp(t.textContent,n)?(i.popover!=null&&(ve("beforetoggle",t),ve("toggle",t)),i.onScroll!=null&&ve("scroll",t),i.onScrollEnd!=null&&ve("scrollend",t),i.onClick!=null&&(t.onclick=ln),t=!0):t=!1,t||Dn(e,!0)}function rd(e){for(it=e.return;it;)switch(it.tag){case 5:case 31:case 13:Ht=!1;return;case 27:case 3:Ht=!0;return;default:it=it.return}}function Yi(e){if(e!==it)return!1;if(!ye)return rd(e),ye=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||rc(e.type,e.memoizedProps)),n=!n),n&&Me&&Dn(e),rd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Me=Op(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(317));Me=Op(e)}else t===27?(t=Me,Jn(e.type)?(e=dc,dc=null,Me=e):Me=t):Me=it?Vt(e.stateNode.nextSibling):null;return!0}function ci(){Me=it=null,ye=!1}function Gl(){var e=Cn;return e!==null&&(gt===null?gt=e:gt.push.apply(gt,e),Cn=null),e}function Oa(e){Cn===null?Cn=[e]:Cn.push(e)}var Ql=w(null),ui=null,dn=null;function Mn(e,t,n){K(Ql,t._currentValue),t._currentValue=n}function fn(e){e._currentValue=Ql.current,L(Ql)}function Xl(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Zl(e,t,n,i){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var s=r.dependencies;if(s!==null){var f=r.child;s=s.firstContext;e:for(;s!==null;){var m=s;s=r;for(var _=0;_<t.length;_++)if(m.context===t[_]){s.lanes|=n,m=s.alternate,m!==null&&(m.lanes|=n),Xl(s.return,n,e),i||(f=null);break e}s=m.next}}else if(r.tag===18){if(f=r.return,f===null)throw Error(u(341));f.lanes|=n,s=f.alternate,s!==null&&(s.lanes|=n),Xl(f,n,e),f=null}else f=r.child;if(f!==null)f.return=r;else for(f=r;f!==null;){if(f===e){f=null;break}if(r=f.sibling,r!==null){r.return=f.return,f=r;break}f=f.return}r=f}}function Gi(e,t,n,i){e=null;for(var r=t,s=!1;r!==null;){if(!s){if((r.flags&524288)!==0)s=!0;else if((r.flags&262144)!==0)break}if(r.tag===10){var f=r.alternate;if(f===null)throw Error(u(387));if(f=f.memoizedProps,f!==null){var m=r.type;Tt(r.pendingProps.value,f.value)||(e!==null?e.push(m):e=[m])}}else if(r===oe.current){if(f=r.alternate,f===null)throw Error(u(387));f.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(oo):e=[oo])}r=r.return}e!==null&&Zl(t,e,n,i),t.flags|=262144}function Qo(e){for(e=e.firstContext;e!==null;){if(!Tt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function di(e){ui=e,dn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function at(e){return ld(ui,e)}function Xo(e,t){return ui===null&&di(e),ld(e,t)}function ld(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},dn===null){if(e===null)throw Error(u(308));dn=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else dn=dn.next=t;return n}var rv=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},lv=a.unstable_scheduleCallback,sv=a.unstable_NormalPriority,Je={$$typeof:Y,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Kl(){return{controller:new rv,data:new Map,refCount:0}}function Ca(e){e.refCount--,e.refCount===0&&lv(sv,function(){e.controller.abort()})}var Da=null,Jl=0,Qi=0,Xi=null;function cv(e,t){if(Da===null){var n=Da=[];Jl=0,Qi=$s(),Xi={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Jl++,t.then(sd,sd),t}function sd(){if(--Jl===0&&Da!==null){Xi!==null&&(Xi.status="fulfilled");var e=Da;Da=null,Qi=0,Xi=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function uv(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(r){n.push(r)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var r=0;r<n.length;r++)(0,n[r])(t)},function(r){for(i.status="rejected",i.reason=r,r=0;r<n.length;r++)(0,n[r])(void 0)}),i}var cd=S.S;S.S=function(e,t){Kf=wt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&cv(e,t),cd!==null&&cd(e,t)};var fi=w(null);function Fl(){var e=fi.current;return e!==null?e:De.pooledCache}function Zo(e,t){t===null?K(fi,fi.current):K(fi,t.pool)}function ud(){var e=Fl();return e===null?null:{parent:Je._currentValue,pool:e}}var Zi=Error(u(460)),Il=Error(u(474)),Ko=Error(u(542)),Jo={then:function(){}};function dd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function fd(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ln,ln),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,hd(e),e;default:if(typeof t.status=="string")t.then(ln,ln);else{if(e=De,e!==null&&100<e.shellSuspendCounter)throw Error(u(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=i}},function(i){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,hd(e),e}throw hi=t,Zi}}function pi(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(hi=n,Zi):n}}var hi=null;function pd(){if(hi===null)throw Error(u(459));var e=hi;return hi=null,e}function hd(e){if(e===Zi||e===Ko)throw Error(u(483))}var Ki=null,Ma=0;function Fo(e){var t=Ma;return Ma+=1,Ki===null&&(Ki=[]),fd(Ki,e,t)}function Ua(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Io(e,t){throw t.$$typeof===U?Error(u(525)):(e=Object.prototype.toString.call(t),Error(u(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function md(e){function t(N,E){if(e){var R=N.deletions;R===null?(N.deletions=[E],N.flags|=16):R.push(E)}}function n(N,E){if(!e)return null;for(;E!==null;)t(N,E),E=E.sibling;return null}function i(N){for(var E=new Map;N!==null;)N.key!==null?E.set(N.key,N):E.set(N.index,N),N=N.sibling;return E}function r(N,E){return N=cn(N,E),N.index=0,N.sibling=null,N}function s(N,E,R){return N.index=R,e?(R=N.alternate,R!==null?(R=R.index,R<E?(N.flags|=67108866,E):R):(N.flags|=67108866,E)):(N.flags|=1048576,E)}function f(N){return e&&N.alternate===null&&(N.flags|=67108866),N}function m(N,E,R,B){return E===null||E.tag!==6?(E=Ll(R,N.mode,B),E.return=N,E):(E=r(E,R),E.return=N,E)}function _(N,E,R,B){var ie=R.type;return ie===C?q(N,E,R.props.children,B,R.key):E!==null&&(E.elementType===ie||typeof ie=="object"&&ie!==null&&ie.$$typeof===ue&&pi(ie)===E.type)?(E=r(E,R.props),Ua(E,R),E.return=N,E):(E=Yo(R.type,R.key,R.props,null,N.mode,B),Ua(E,R),E.return=N,E)}function k(N,E,R,B){return E===null||E.tag!==4||E.stateNode.containerInfo!==R.containerInfo||E.stateNode.implementation!==R.implementation?(E=Hl(R,N.mode,B),E.return=N,E):(E=r(E,R.children||[]),E.return=N,E)}function q(N,E,R,B,ie){return E===null||E.tag!==7?(E=si(R,N.mode,B,ie),E.return=N,E):(E=r(E,R),E.return=N,E)}function V(N,E,R){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return E=Ll(""+E,N.mode,R),E.return=N,E;if(typeof E=="object"&&E!==null){switch(E.$$typeof){case H:return R=Yo(E.type,E.key,E.props,null,N.mode,R),Ua(R,E),R.return=N,R;case A:return E=Hl(E,N.mode,R),E.return=N,E;case ue:return E=pi(E),V(N,E,R)}if(Ge(E)||he(E))return E=si(E,N.mode,R,null),E.return=N,E;if(typeof E.then=="function")return V(N,Fo(E),R);if(E.$$typeof===Y)return V(N,Xo(N,E),R);Io(N,E)}return null}function O(N,E,R,B){var ie=E!==null?E.key:null;if(typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint")return ie!==null?null:m(N,E,""+R,B);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case H:return R.key===ie?_(N,E,R,B):null;case A:return R.key===ie?k(N,E,R,B):null;case ue:return R=pi(R),O(N,E,R,B)}if(Ge(R)||he(R))return ie!==null?null:q(N,E,R,B,null);if(typeof R.then=="function")return O(N,E,Fo(R),B);if(R.$$typeof===Y)return O(N,E,Xo(N,R),B);Io(N,R)}return null}function D(N,E,R,B,ie){if(typeof B=="string"&&B!==""||typeof B=="number"||typeof B=="bigint")return N=N.get(R)||null,m(E,N,""+B,ie);if(typeof B=="object"&&B!==null){switch(B.$$typeof){case H:return N=N.get(B.key===null?R:B.key)||null,_(E,N,B,ie);case A:return N=N.get(B.key===null?R:B.key)||null,k(E,N,B,ie);case ue:return B=pi(B),D(N,E,R,B,ie)}if(Ge(B)||he(B))return N=N.get(R)||null,q(E,N,B,ie,null);if(typeof B.then=="function")return D(N,E,R,Fo(B),ie);if(B.$$typeof===Y)return D(N,E,R,Xo(E,B),ie);Io(E,B)}return null}function ee(N,E,R,B){for(var ie=null,we=null,te=E,pe=E=0,xe=null;te!==null&&pe<R.length;pe++){te.index>pe?(xe=te,te=null):xe=te.sibling;var Se=O(N,te,R[pe],B);if(Se===null){te===null&&(te=xe);break}e&&te&&Se.alternate===null&&t(N,te),E=s(Se,E,pe),we===null?ie=Se:we.sibling=Se,we=Se,te=xe}if(pe===R.length)return n(N,te),ye&&un(N,pe),ie;if(te===null){for(;pe<R.length;pe++)te=V(N,R[pe],B),te!==null&&(E=s(te,E,pe),we===null?ie=te:we.sibling=te,we=te);return ye&&un(N,pe),ie}for(te=i(te);pe<R.length;pe++)xe=D(te,N,pe,R[pe],B),xe!==null&&(e&&xe.alternate!==null&&te.delete(xe.key===null?pe:xe.key),E=s(xe,E,pe),we===null?ie=xe:we.sibling=xe,we=xe);return e&&te.forEach(function(Pn){return t(N,Pn)}),ye&&un(N,pe),ie}function ae(N,E,R,B){if(R==null)throw Error(u(151));for(var ie=null,we=null,te=E,pe=E=0,xe=null,Se=R.next();te!==null&&!Se.done;pe++,Se=R.next()){te.index>pe?(xe=te,te=null):xe=te.sibling;var Pn=O(N,te,Se.value,B);if(Pn===null){te===null&&(te=xe);break}e&&te&&Pn.alternate===null&&t(N,te),E=s(Pn,E,pe),we===null?ie=Pn:we.sibling=Pn,we=Pn,te=xe}if(Se.done)return n(N,te),ye&&un(N,pe),ie;if(te===null){for(;!Se.done;pe++,Se=R.next())Se=V(N,Se.value,B),Se!==null&&(E=s(Se,E,pe),we===null?ie=Se:we.sibling=Se,we=Se);return ye&&un(N,pe),ie}for(te=i(te);!Se.done;pe++,Se=R.next())Se=D(te,N,pe,Se.value,B),Se!==null&&(e&&Se.alternate!==null&&te.delete(Se.key===null?pe:Se.key),E=s(Se,E,pe),we===null?ie=Se:we.sibling=Se,we=Se);return e&&te.forEach(function(_b){return t(N,_b)}),ye&&un(N,pe),ie}function Ce(N,E,R,B){if(typeof R=="object"&&R!==null&&R.type===C&&R.key===null&&(R=R.props.children),typeof R=="object"&&R!==null){switch(R.$$typeof){case H:e:{for(var ie=R.key;E!==null;){if(E.key===ie){if(ie=R.type,ie===C){if(E.tag===7){n(N,E.sibling),B=r(E,R.props.children),B.return=N,N=B;break e}}else if(E.elementType===ie||typeof ie=="object"&&ie!==null&&ie.$$typeof===ue&&pi(ie)===E.type){n(N,E.sibling),B=r(E,R.props),Ua(B,R),B.return=N,N=B;break e}n(N,E);break}else t(N,E);E=E.sibling}R.type===C?(B=si(R.props.children,N.mode,B,R.key),B.return=N,N=B):(B=Yo(R.type,R.key,R.props,null,N.mode,B),Ua(B,R),B.return=N,N=B)}return f(N);case A:e:{for(ie=R.key;E!==null;){if(E.key===ie)if(E.tag===4&&E.stateNode.containerInfo===R.containerInfo&&E.stateNode.implementation===R.implementation){n(N,E.sibling),B=r(E,R.children||[]),B.return=N,N=B;break e}else{n(N,E);break}else t(N,E);E=E.sibling}B=Hl(R,N.mode,B),B.return=N,N=B}return f(N);case ue:return R=pi(R),Ce(N,E,R,B)}if(Ge(R))return ee(N,E,R,B);if(he(R)){if(ie=he(R),typeof ie!="function")throw Error(u(150));return R=ie.call(R),ae(N,E,R,B)}if(typeof R.then=="function")return Ce(N,E,Fo(R),B);if(R.$$typeof===Y)return Ce(N,E,Xo(N,R),B);Io(N,R)}return typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint"?(R=""+R,E!==null&&E.tag===6?(n(N,E.sibling),B=r(E,R),B.return=N,N=B):(n(N,E),B=Ll(R,N.mode,B),B.return=N,N=B),f(N)):n(N,E)}return function(N,E,R,B){try{Ma=0;var ie=Ce(N,E,R,B);return Ki=null,ie}catch(te){if(te===Zi||te===Ko)throw te;var we=jt(29,te,null,N.mode);return we.lanes=B,we.return=N,we}}}var mi=md(!0),gd=md(!1),Un=!1;function $l(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wl(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function qn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ln(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(Ee&2)!==0){var r=i.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),i.pending=t,t=Vo(e),Pu(e,null,n),t}return Bo(e,i,t,n),Vo(e)}function qa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,lu(e,n)}}function Pl(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var f={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?r=s=f:s=s.next=f,n=n.next}while(n!==null);s===null?r=s=t:s=s.next=t}else r=s=t;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var es=!1;function La(){if(es){var e=Xi;if(e!==null)throw e}}function Ha(e,t,n,i){es=!1;var r=e.updateQueue;Un=!1;var s=r.firstBaseUpdate,f=r.lastBaseUpdate,m=r.shared.pending;if(m!==null){r.shared.pending=null;var _=m,k=_.next;_.next=null,f===null?s=k:f.next=k,f=_;var q=e.alternate;q!==null&&(q=q.updateQueue,m=q.lastBaseUpdate,m!==f&&(m===null?q.firstBaseUpdate=k:m.next=k,q.lastBaseUpdate=_))}if(s!==null){var V=r.baseState;f=0,q=k=_=null,m=s;do{var O=m.lane&-536870913,D=O!==m.lane;if(D?(be&O)===O:(i&O)===O){O!==0&&O===Qi&&(es=!0),q!==null&&(q=q.next={lane:0,tag:m.tag,payload:m.payload,callback:null,next:null});e:{var ee=e,ae=m;O=t;var Ce=n;switch(ae.tag){case 1:if(ee=ae.payload,typeof ee=="function"){V=ee.call(Ce,V,O);break e}V=ee;break e;case 3:ee.flags=ee.flags&-65537|128;case 0:if(ee=ae.payload,O=typeof ee=="function"?ee.call(Ce,V,O):ee,O==null)break e;V=y({},V,O);break e;case 2:Un=!0}}O=m.callback,O!==null&&(e.flags|=64,D&&(e.flags|=8192),D=r.callbacks,D===null?r.callbacks=[O]:D.push(O))}else D={lane:O,tag:m.tag,payload:m.payload,callback:m.callback,next:null},q===null?(k=q=D,_=V):q=q.next=D,f|=O;if(m=m.next,m===null){if(m=r.shared.pending,m===null)break;D=m,m=D.next,D.next=null,r.lastBaseUpdate=D,r.shared.pending=null}}while(!0);q===null&&(_=V),r.baseState=_,r.firstBaseUpdate=k,r.lastBaseUpdate=q,s===null&&(r.shared.lanes=0),Gn|=f,e.lanes=f,e.memoizedState=V}}function vd(e,t){if(typeof e!="function")throw Error(u(191,e));e.call(t)}function bd(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)vd(n[e],t)}var Ji=w(null),$o=w(0);function xd(e,t){e=_n,K($o,e),K(Ji,t),_n=e|t.baseLanes}function ts(){K($o,_n),K(Ji,Ji.current)}function ns(){_n=$o.current,L(Ji),L($o)}var zt=w(null),Bt=null;function Hn(e){var t=e.alternate;K(Qe,Qe.current&1),K(zt,e),Bt===null&&(t===null||Ji.current!==null||t.memoizedState!==null)&&(Bt=e)}function is(e){K(Qe,Qe.current),K(zt,e),Bt===null&&(Bt=e)}function yd(e){e.tag===22?(K(Qe,Qe.current),K(zt,e),Bt===null&&(Bt=e)):Bn()}function Bn(){K(Qe,Qe.current),K(zt,zt.current)}function Nt(e){L(zt),Bt===e&&(Bt=null),L(Qe)}var Qe=w(0);function Wo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||cc(n)||uc(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var pn=0,de=null,ke=null,Fe=null,Po=!1,Fi=!1,gi=!1,er=0,Ba=0,Ii=null,dv=0;function Be(){throw Error(u(321))}function as(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Tt(e[n],t[n]))return!1;return!0}function os(e,t,n,i,r,s){return pn=s,de=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,S.H=e===null||e.memoizedState===null?af:ys,gi=!1,s=n(i,r),gi=!1,Fi&&(s=wd(t,n,i,r)),_d(e),s}function _d(e){S.H=Ga;var t=ke!==null&&ke.next!==null;if(pn=0,Fe=ke=de=null,Po=!1,Ba=0,Ii=null,t)throw Error(u(300));e===null||Ie||(e=e.dependencies,e!==null&&Qo(e)&&(Ie=!0))}function wd(e,t,n,i){de=e;var r=0;do{if(Fi&&(Ii=null),Ba=0,Fi=!1,25<=r)throw Error(u(301));if(r+=1,Fe=ke=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}S.H=of,s=t(n,i)}while(Fi);return s}function fv(){var e=S.H,t=e.useState()[0];return t=typeof t.then=="function"?Va(t):t,e=e.useState()[0],(ke!==null?ke.memoizedState:null)!==e&&(de.flags|=1024),t}function rs(){var e=er!==0;return er=0,e}function ls(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ss(e){if(Po){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Po=!1}pn=0,Fe=ke=de=null,Fi=!1,Ba=er=0,Ii=null}function ut(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fe===null?de.memoizedState=Fe=e:Fe=Fe.next=e,Fe}function Xe(){if(ke===null){var e=de.alternate;e=e!==null?e.memoizedState:null}else e=ke.next;var t=Fe===null?de.memoizedState:Fe.next;if(t!==null)Fe=t,ke=e;else{if(e===null)throw de.alternate===null?Error(u(467)):Error(u(310));ke=e,e={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},Fe===null?de.memoizedState=Fe=e:Fe=Fe.next=e}return Fe}function tr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Va(e){var t=Ba;return Ba+=1,Ii===null&&(Ii=[]),e=fd(Ii,e,t),t=de,(Fe===null?t.memoizedState:Fe.next)===null&&(t=t.alternate,S.H=t===null||t.memoizedState===null?af:ys),e}function nr(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Va(e);if(e.$$typeof===Y)return at(e)}throw Error(u(438,String(e)))}function cs(e){var t=null,n=de.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=de.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=tr(),de.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=fe;return t.index++,n}function hn(e,t){return typeof t=="function"?t(e):t}function ir(e){var t=Xe();return us(t,ke,e)}function us(e,t,n){var i=e.queue;if(i===null)throw Error(u(311));i.lastRenderedReducer=n;var r=e.baseQueue,s=i.pending;if(s!==null){if(r!==null){var f=r.next;r.next=s.next,s.next=f}t.baseQueue=r=s,i.pending=null}if(s=e.baseState,r===null)e.memoizedState=s;else{t=r.next;var m=f=null,_=null,k=t,q=!1;do{var V=k.lane&-536870913;if(V!==k.lane?(be&V)===V:(pn&V)===V){var O=k.revertLane;if(O===0)_!==null&&(_=_.next={lane:0,revertLane:0,gesture:null,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null}),V===Qi&&(q=!0);else if((pn&O)===O){k=k.next,O===Qi&&(q=!0);continue}else V={lane:0,revertLane:k.revertLane,gesture:null,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},_===null?(m=_=V,f=s):_=_.next=V,de.lanes|=O,Gn|=O;V=k.action,gi&&n(s,V),s=k.hasEagerState?k.eagerState:n(s,V)}else O={lane:V,revertLane:k.revertLane,gesture:k.gesture,action:k.action,hasEagerState:k.hasEagerState,eagerState:k.eagerState,next:null},_===null?(m=_=O,f=s):_=_.next=O,de.lanes|=V,Gn|=V;k=k.next}while(k!==null&&k!==t);if(_===null?f=s:_.next=m,!Tt(s,e.memoizedState)&&(Ie=!0,q&&(n=Xi,n!==null)))throw n;e.memoizedState=s,e.baseState=f,e.baseQueue=_,i.lastRenderedState=s}return r===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function ds(e){var t=Xe(),n=t.queue;if(n===null)throw Error(u(311));n.lastRenderedReducer=e;var i=n.dispatch,r=n.pending,s=t.memoizedState;if(r!==null){n.pending=null;var f=r=r.next;do s=e(s,f.action),f=f.next;while(f!==r);Tt(s,t.memoizedState)||(Ie=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,i]}function Sd(e,t,n){var i=de,r=Xe(),s=ye;if(s){if(n===void 0)throw Error(u(407));n=n()}else n=t();var f=!Tt((ke||r).memoizedState,n);if(f&&(r.memoizedState=n,Ie=!0),r=r.queue,hs(jd.bind(null,i,r,e),[e]),r.getSnapshot!==t||f||Fe!==null&&Fe.memoizedState.tag&1){if(i.flags|=2048,$i(9,{destroy:void 0},Td.bind(null,i,r,n,t),null),De===null)throw Error(u(349));s||(pn&127)!==0||Ed(i,t,n)}return n}function Ed(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=de.updateQueue,t===null?(t=tr(),de.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Td(e,t,n,i){t.value=n,t.getSnapshot=i,zd(t)&&Nd(e)}function jd(e,t,n){return n(function(){zd(t)&&Nd(e)})}function zd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Tt(e,n)}catch{return!0}}function Nd(e){var t=li(e,2);t!==null&&vt(t,e,2)}function fs(e){var t=ut();if(typeof e=="function"){var n=e;if(e=n(),gi){An(!0);try{n()}finally{An(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hn,lastRenderedState:e},t}function Ad(e,t,n,i){return e.baseState=n,us(e,ke,typeof i=="function"?i:hn)}function pv(e,t,n,i,r){if(rr(e))throw Error(u(485));if(e=t.action,e!==null){var s={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(f){s.listeners.push(f)}};S.T!==null?n(!0):s.isTransition=!1,i(s),n=t.pending,n===null?(s.next=t.pending=s,Rd(t,s)):(s.next=n.next,t.pending=n.next=s)}}function Rd(e,t){var n=t.action,i=t.payload,r=e.state;if(t.isTransition){var s=S.T,f={};S.T=f;try{var m=n(r,i),_=S.S;_!==null&&_(f,m),kd(e,t,m)}catch(k){ps(e,t,k)}finally{s!==null&&f.types!==null&&(s.types=f.types),S.T=s}}else try{s=n(r,i),kd(e,t,s)}catch(k){ps(e,t,k)}}function kd(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Od(e,t,i)},function(i){return ps(e,t,i)}):Od(e,t,n)}function Od(e,t,n){t.status="fulfilled",t.value=n,Cd(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Rd(e,n)))}function ps(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,Cd(t),t=t.next;while(t!==i)}e.action=null}function Cd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Dd(e,t){return t}function Md(e,t){if(ye){var n=De.formState;if(n!==null){e:{var i=de;if(ye){if(Me){t:{for(var r=Me,s=Ht;r.nodeType!==8;){if(!s){r=null;break t}if(r=Vt(r.nextSibling),r===null){r=null;break t}}s=r.data,r=s==="F!"||s==="F"?r:null}if(r){Me=Vt(r.nextSibling),i=r.data==="F!";break e}}Dn(i)}i=!1}i&&(t=n[0])}}return n=ut(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Dd,lastRenderedState:t},n.queue=i,n=ef.bind(null,de,i),i.dispatch=n,i=fs(!1),s=xs.bind(null,de,!1,i.queue),i=ut(),r={state:t,dispatch:null,action:e,pending:null},i.queue=r,n=pv.bind(null,de,r,s,n),r.dispatch=n,i.memoizedState=e,[t,n,!1]}function Ud(e){var t=Xe();return qd(t,ke,e)}function qd(e,t,n){if(t=us(e,t,Dd)[0],e=ir(hn)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Va(t)}catch(f){throw f===Zi?Ko:f}else i=t;t=Xe();var r=t.queue,s=r.dispatch;return n!==t.memoizedState&&(de.flags|=2048,$i(9,{destroy:void 0},hv.bind(null,r,n),null)),[i,s,e]}function hv(e,t){e.action=t}function Ld(e){var t=Xe(),n=ke;if(n!==null)return qd(t,n,e);Xe(),t=t.memoizedState,n=Xe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function $i(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=de.updateQueue,t===null&&(t=tr(),de.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function Hd(){return Xe().memoizedState}function ar(e,t,n,i){var r=ut();de.flags|=e,r.memoizedState=$i(1|t,{destroy:void 0},n,i===void 0?null:i)}function or(e,t,n,i){var r=Xe();i=i===void 0?null:i;var s=r.memoizedState.inst;ke!==null&&i!==null&&as(i,ke.memoizedState.deps)?r.memoizedState=$i(t,s,n,i):(de.flags|=e,r.memoizedState=$i(1|t,s,n,i))}function Bd(e,t){ar(8390656,8,e,t)}function hs(e,t){or(2048,8,e,t)}function mv(e){de.flags|=4;var t=de.updateQueue;if(t===null)t=tr(),de.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Vd(e){var t=Xe().memoizedState;return mv({ref:t,nextImpl:e}),function(){if((Ee&2)!==0)throw Error(u(440));return t.impl.apply(void 0,arguments)}}function Yd(e,t){return or(4,2,e,t)}function Gd(e,t){return or(4,4,e,t)}function Qd(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Xd(e,t,n){n=n!=null?n.concat([e]):null,or(4,4,Qd.bind(null,t,e),n)}function ms(){}function Zd(e,t){var n=Xe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&as(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function Kd(e,t){var n=Xe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&as(t,i[1]))return i[0];if(i=e(),gi){An(!0);try{e()}finally{An(!1)}}return n.memoizedState=[i,t],i}function gs(e,t,n){return n===void 0||(pn&1073741824)!==0&&(be&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Ff(),de.lanes|=e,Gn|=e,n)}function Jd(e,t,n,i){return Tt(n,t)?n:Ji.current!==null?(e=gs(e,n,i),Tt(e,t)||(Ie=!0),e):(pn&42)===0||(pn&1073741824)!==0&&(be&261930)===0?(Ie=!0,e.memoizedState=n):(e=Ff(),de.lanes|=e,Gn|=e,t)}function Fd(e,t,n,i,r){var s=G.p;G.p=s!==0&&8>s?s:8;var f=S.T,m={};S.T=m,xs(e,!1,t,n);try{var _=r(),k=S.S;if(k!==null&&k(m,_),_!==null&&typeof _=="object"&&typeof _.then=="function"){var q=uv(_,i);Ya(e,t,q,kt(e))}else Ya(e,t,i,kt(e))}catch(V){Ya(e,t,{then:function(){},status:"rejected",reason:V},kt())}finally{G.p=s,f!==null&&m.types!==null&&(f.types=m.types),S.T=f}}function gv(){}function vs(e,t,n,i){if(e.tag!==5)throw Error(u(476));var r=Id(e).queue;Fd(e,r,t,J,n===null?gv:function(){return $d(e),n(i)})}function Id(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:J,baseState:J,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hn,lastRenderedState:J},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hn,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function $d(e){var t=Id(e);t.next===null&&(t=e.alternate.memoizedState),Ya(e,t.next.queue,{},kt())}function bs(){return at(oo)}function Wd(){return Xe().memoizedState}function Pd(){return Xe().memoizedState}function vv(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=kt();e=qn(n);var i=Ln(t,e,n);i!==null&&(vt(i,t,n),qa(i,t,n)),t={cache:Kl()},e.payload=t;return}t=t.return}}function bv(e,t,n){var i=kt();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},rr(e)?tf(t,n):(n=Ul(e,t,n,i),n!==null&&(vt(n,e,i),nf(n,t,i)))}function ef(e,t,n){var i=kt();Ya(e,t,n,i)}function Ya(e,t,n,i){var r={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(rr(e))tf(t,r);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var f=t.lastRenderedState,m=s(f,n);if(r.hasEagerState=!0,r.eagerState=m,Tt(m,f))return Bo(e,t,r,0),De===null&&Ho(),!1}catch{}if(n=Ul(e,t,r,i),n!==null)return vt(n,e,i),nf(n,t,i),!0}return!1}function xs(e,t,n,i){if(i={lane:2,revertLane:$s(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},rr(e)){if(t)throw Error(u(479))}else t=Ul(e,n,i,2),t!==null&&vt(t,e,2)}function rr(e){var t=e.alternate;return e===de||t!==null&&t===de}function tf(e,t){Fi=Po=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function nf(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,lu(e,n)}}var Ga={readContext:at,use:nr,useCallback:Be,useContext:Be,useEffect:Be,useImperativeHandle:Be,useLayoutEffect:Be,useInsertionEffect:Be,useMemo:Be,useReducer:Be,useRef:Be,useState:Be,useDebugValue:Be,useDeferredValue:Be,useTransition:Be,useSyncExternalStore:Be,useId:Be,useHostTransitionStatus:Be,useFormState:Be,useActionState:Be,useOptimistic:Be,useMemoCache:Be,useCacheRefresh:Be};Ga.useEffectEvent=Be;var af={readContext:at,use:nr,useCallback:function(e,t){return ut().memoizedState=[e,t===void 0?null:t],e},useContext:at,useEffect:Bd,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ar(4194308,4,Qd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ar(4194308,4,e,t)},useInsertionEffect:function(e,t){ar(4,2,e,t)},useMemo:function(e,t){var n=ut();t=t===void 0?null:t;var i=e();if(gi){An(!0);try{e()}finally{An(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=ut();if(n!==void 0){var r=n(t);if(gi){An(!0);try{n(t)}finally{An(!1)}}}else r=t;return i.memoizedState=i.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},i.queue=e,e=e.dispatch=bv.bind(null,de,e),[i.memoizedState,e]},useRef:function(e){var t=ut();return e={current:e},t.memoizedState=e},useState:function(e){e=fs(e);var t=e.queue,n=ef.bind(null,de,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:ms,useDeferredValue:function(e,t){var n=ut();return gs(n,e,t)},useTransition:function(){var e=fs(!1);return e=Fd.bind(null,de,e.queue,!0,!1),ut().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=de,r=ut();if(ye){if(n===void 0)throw Error(u(407));n=n()}else{if(n=t(),De===null)throw Error(u(349));(be&127)!==0||Ed(i,t,n)}r.memoizedState=n;var s={value:n,getSnapshot:t};return r.queue=s,Bd(jd.bind(null,i,s,e),[e]),i.flags|=2048,$i(9,{destroy:void 0},Td.bind(null,i,s,n,t),null),n},useId:function(){var e=ut(),t=De.identifierPrefix;if(ye){var n=Wt,i=$t;n=(i&~(1<<32-Et(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=er++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=dv++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:bs,useFormState:Md,useActionState:Md,useOptimistic:function(e){var t=ut();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=xs.bind(null,de,!0,n),n.dispatch=t,[e,t]},useMemoCache:cs,useCacheRefresh:function(){return ut().memoizedState=vv.bind(null,de)},useEffectEvent:function(e){var t=ut(),n={impl:e};return t.memoizedState=n,function(){if((Ee&2)!==0)throw Error(u(440));return n.impl.apply(void 0,arguments)}}},ys={readContext:at,use:nr,useCallback:Zd,useContext:at,useEffect:hs,useImperativeHandle:Xd,useInsertionEffect:Yd,useLayoutEffect:Gd,useMemo:Kd,useReducer:ir,useRef:Hd,useState:function(){return ir(hn)},useDebugValue:ms,useDeferredValue:function(e,t){var n=Xe();return Jd(n,ke.memoizedState,e,t)},useTransition:function(){var e=ir(hn)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:Va(e),t]},useSyncExternalStore:Sd,useId:Wd,useHostTransitionStatus:bs,useFormState:Ud,useActionState:Ud,useOptimistic:function(e,t){var n=Xe();return Ad(n,ke,e,t)},useMemoCache:cs,useCacheRefresh:Pd};ys.useEffectEvent=Vd;var of={readContext:at,use:nr,useCallback:Zd,useContext:at,useEffect:hs,useImperativeHandle:Xd,useInsertionEffect:Yd,useLayoutEffect:Gd,useMemo:Kd,useReducer:ds,useRef:Hd,useState:function(){return ds(hn)},useDebugValue:ms,useDeferredValue:function(e,t){var n=Xe();return ke===null?gs(n,e,t):Jd(n,ke.memoizedState,e,t)},useTransition:function(){var e=ds(hn)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:Va(e),t]},useSyncExternalStore:Sd,useId:Wd,useHostTransitionStatus:bs,useFormState:Ld,useActionState:Ld,useOptimistic:function(e,t){var n=Xe();return ke!==null?Ad(n,ke,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:cs,useCacheRefresh:Pd};of.useEffectEvent=Vd;function _s(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:y({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ws={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=kt(),r=qn(i);r.payload=t,n!=null&&(r.callback=n),t=Ln(e,r,i),t!==null&&(vt(t,e,i),qa(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=kt(),r=qn(i);r.tag=1,r.payload=t,n!=null&&(r.callback=n),t=Ln(e,r,i),t!==null&&(vt(t,e,i),qa(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kt(),i=qn(n);i.tag=2,t!=null&&(i.callback=t),t=Ln(e,i,n),t!==null&&(vt(t,e,n),qa(t,e,n))}};function rf(e,t,n,i,r,s,f){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,s,f):t.prototype&&t.prototype.isPureReactComponent?!Aa(n,i)||!Aa(r,s):!0}function lf(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&ws.enqueueReplaceState(t,t.state,null)}function vi(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=y({},n));for(var r in e)n[r]===void 0&&(n[r]=e[r])}return n}function sf(e){Lo(e)}function cf(e){console.error(e)}function uf(e){Lo(e)}function lr(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function df(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Ss(e,t,n){return n=qn(n),n.tag=3,n.payload={element:null},n.callback=function(){lr(e,t)},n}function ff(e){return e=qn(e),e.tag=3,e}function pf(e,t,n,i){var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var s=i.value;e.payload=function(){return r(s)},e.callback=function(){df(t,n,i)}}var f=n.stateNode;f!==null&&typeof f.componentDidCatch=="function"&&(e.callback=function(){df(t,n,i),typeof r!="function"&&(Qn===null?Qn=new Set([this]):Qn.add(this));var m=i.stack;this.componentDidCatch(i.value,{componentStack:m!==null?m:""})})}function xv(e,t,n,i,r){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Gi(t,n,r,!0),n=zt.current,n!==null){switch(n.tag){case 31:case 13:return Bt===null?xr():n.alternate===null&&Ve===0&&(Ve=3),n.flags&=-257,n.flags|=65536,n.lanes=r,i===Jo?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Js(e,i,r)),!1;case 22:return n.flags|=65536,i===Jo?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Js(e,i,r)),!1}throw Error(u(435,n.tag))}return Js(e,i,r),xr(),!1}if(ye)return t=zt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=r,i!==Yl&&(e=Error(u(422),{cause:i}),Oa(Ut(e,n)))):(i!==Yl&&(t=Error(u(423),{cause:i}),Oa(Ut(t,n))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,i=Ut(i,n),r=Ss(e.stateNode,i,r),Pl(e,r),Ve!==4&&(Ve=2)),!1;var s=Error(u(520),{cause:i});if(s=Ut(s,n),$a===null?$a=[s]:$a.push(s),Ve!==4&&(Ve=2),t===null)return!0;i=Ut(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=r&-r,n.lanes|=e,e=Ss(n.stateNode,i,e),Pl(n,e),!1;case 1:if(t=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Qn===null||!Qn.has(s))))return n.flags|=65536,r&=-r,n.lanes|=r,r=ff(r),pf(r,e,n,i),Pl(n,r),!1}n=n.return}while(n!==null);return!1}var Es=Error(u(461)),Ie=!1;function ot(e,t,n,i){t.child=e===null?gd(t,null,n,i):mi(t,e.child,n,i)}function hf(e,t,n,i,r){n=n.render;var s=t.ref;if("ref"in i){var f={};for(var m in i)m!=="ref"&&(f[m]=i[m])}else f=i;return di(t),i=os(e,t,n,f,s,r),m=rs(),e!==null&&!Ie?(ls(e,t,r),mn(e,t,r)):(ye&&m&&Bl(t),t.flags|=1,ot(e,t,i,r),t.child)}function mf(e,t,n,i,r){if(e===null){var s=n.type;return typeof s=="function"&&!ql(s)&&s.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=s,gf(e,t,s,i,r)):(e=Yo(n.type,null,i,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!Os(e,r)){var f=s.memoizedProps;if(n=n.compare,n=n!==null?n:Aa,n(f,i)&&e.ref===t.ref)return mn(e,t,r)}return t.flags|=1,e=cn(s,i),e.ref=t.ref,e.return=t,t.child=e}function gf(e,t,n,i,r){if(e!==null){var s=e.memoizedProps;if(Aa(s,i)&&e.ref===t.ref)if(Ie=!1,t.pendingProps=i=s,Os(e,r))(e.flags&131072)!==0&&(Ie=!0);else return t.lanes=e.lanes,mn(e,t,r)}return Ts(e,t,n,i,r)}function vf(e,t,n,i){var r=i.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(s=s!==null?s.baseLanes|n:n,e!==null){for(i=t.child=e.child,r=0;i!==null;)r=r|i.lanes|i.childLanes,i=i.sibling;i=r&~s}else i=0,t.child=null;return bf(e,t,s,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Zo(t,s!==null?s.cachePool:null),s!==null?xd(t,s):ts(),yd(t);else return i=t.lanes=536870912,bf(e,t,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(Zo(t,s.cachePool),xd(t,s),Bn(),t.memoizedState=null):(e!==null&&Zo(t,null),ts(),Bn());return ot(e,t,r,n),t.child}function Qa(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function bf(e,t,n,i,r){var s=Fl();return s=s===null?null:{parent:Je._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&Zo(t,null),ts(),yd(t),e!==null&&Gi(e,t,i,!0),t.childLanes=r,null}function sr(e,t){return t=ur({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function xf(e,t,n){return mi(t,e.child,null,n),e=sr(t,t.pendingProps),e.flags|=2,Nt(t),t.memoizedState=null,e}function yv(e,t,n){var i=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ye){if(i.mode==="hidden")return e=sr(t,i),t.lanes=536870912,Qa(null,e);if(is(t),(e=Me)?(e=kp(e,Ht),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:On!==null?{id:$t,overflow:Wt}:null,retryLane:536870912,hydrationErrors:null},n=td(e),n.return=t,t.child=n,it=t,Me=null)):e=null,e===null)throw Dn(t);return t.lanes=536870912,null}return sr(t,i)}var s=e.memoizedState;if(s!==null){var f=s.dehydrated;if(is(t),r)if(t.flags&256)t.flags&=-257,t=xf(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(u(558));else if(Ie||Gi(e,t,n,!1),r=(n&e.childLanes)!==0,Ie||r){if(i=De,i!==null&&(f=su(i,n),f!==0&&f!==s.retryLane))throw s.retryLane=f,li(e,f),vt(i,e,f),Es;xr(),t=xf(e,t,n)}else e=s.treeContext,Me=Vt(f.nextSibling),it=t,ye=!0,Cn=null,Ht=!1,e!==null&&ad(t,e),t=sr(t,i),t.flags|=4096;return t}return e=cn(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function cr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(u(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Ts(e,t,n,i,r){return di(t),n=os(e,t,n,i,void 0,r),i=rs(),e!==null&&!Ie?(ls(e,t,r),mn(e,t,r)):(ye&&i&&Bl(t),t.flags|=1,ot(e,t,n,r),t.child)}function yf(e,t,n,i,r,s){return di(t),t.updateQueue=null,n=wd(t,i,n,r),_d(e),i=rs(),e!==null&&!Ie?(ls(e,t,s),mn(e,t,s)):(ye&&i&&Bl(t),t.flags|=1,ot(e,t,n,s),t.child)}function _f(e,t,n,i,r){if(di(t),t.stateNode===null){var s=Hi,f=n.contextType;typeof f=="object"&&f!==null&&(s=at(f)),s=new n(i,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=ws,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=i,s.state=t.memoizedState,s.refs={},$l(t),f=n.contextType,s.context=typeof f=="object"&&f!==null?at(f):Hi,s.state=t.memoizedState,f=n.getDerivedStateFromProps,typeof f=="function"&&(_s(t,n,f,i),s.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(f=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),f!==s.state&&ws.enqueueReplaceState(s,s.state,null),Ha(t,i,s,r),La(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){s=t.stateNode;var m=t.memoizedProps,_=vi(n,m);s.props=_;var k=s.context,q=n.contextType;f=Hi,typeof q=="object"&&q!==null&&(f=at(q));var V=n.getDerivedStateFromProps;q=typeof V=="function"||typeof s.getSnapshotBeforeUpdate=="function",m=t.pendingProps!==m,q||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(m||k!==f)&&lf(t,s,i,f),Un=!1;var O=t.memoizedState;s.state=O,Ha(t,i,s,r),La(),k=t.memoizedState,m||O!==k||Un?(typeof V=="function"&&(_s(t,n,V,i),k=t.memoizedState),(_=Un||rf(t,n,_,i,O,k,f))?(q||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=k),s.props=i,s.state=k,s.context=f,i=_):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{s=t.stateNode,Wl(e,t),f=t.memoizedProps,q=vi(n,f),s.props=q,V=t.pendingProps,O=s.context,k=n.contextType,_=Hi,typeof k=="object"&&k!==null&&(_=at(k)),m=n.getDerivedStateFromProps,(k=typeof m=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(f!==V||O!==_)&&lf(t,s,i,_),Un=!1,O=t.memoizedState,s.state=O,Ha(t,i,s,r),La();var D=t.memoizedState;f!==V||O!==D||Un||e!==null&&e.dependencies!==null&&Qo(e.dependencies)?(typeof m=="function"&&(_s(t,n,m,i),D=t.memoizedState),(q=Un||rf(t,n,q,i,O,D,_)||e!==null&&e.dependencies!==null&&Qo(e.dependencies))?(k||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,D,_),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,D,_)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||f===e.memoizedProps&&O===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&O===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=D),s.props=i,s.state=D,s.context=_,i=q):(typeof s.componentDidUpdate!="function"||f===e.memoizedProps&&O===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||f===e.memoizedProps&&O===e.memoizedState||(t.flags|=1024),i=!1)}return s=i,cr(e,t),i=(t.flags&128)!==0,s||i?(s=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&i?(t.child=mi(t,e.child,null,r),t.child=mi(t,null,n,r)):ot(e,t,n,r),t.memoizedState=s.state,e=t.child):e=mn(e,t,r),e}function wf(e,t,n,i){return ci(),t.flags|=256,ot(e,t,n,i),t.child}var js={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function zs(e){return{baseLanes:e,cachePool:ud()}}function Ns(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Rt),e}function Sf(e,t,n){var i=t.pendingProps,r=!1,s=(t.flags&128)!==0,f;if((f=s)||(f=e!==null&&e.memoizedState===null?!1:(Qe.current&2)!==0),f&&(r=!0,t.flags&=-129),f=(t.flags&32)!==0,t.flags&=-33,e===null){if(ye){if(r?Hn(t):Bn(),(e=Me)?(e=kp(e,Ht),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:On!==null?{id:$t,overflow:Wt}:null,retryLane:536870912,hydrationErrors:null},n=td(e),n.return=t,t.child=n,it=t,Me=null)):e=null,e===null)throw Dn(t);return uc(e)?t.lanes=32:t.lanes=536870912,null}var m=i.children;return i=i.fallback,r?(Bn(),r=t.mode,m=ur({mode:"hidden",children:m},r),i=si(i,r,n,null),m.return=t,i.return=t,m.sibling=i,t.child=m,i=t.child,i.memoizedState=zs(n),i.childLanes=Ns(e,f,n),t.memoizedState=js,Qa(null,i)):(Hn(t),As(t,m))}var _=e.memoizedState;if(_!==null&&(m=_.dehydrated,m!==null)){if(s)t.flags&256?(Hn(t),t.flags&=-257,t=Rs(e,t,n)):t.memoizedState!==null?(Bn(),t.child=e.child,t.flags|=128,t=null):(Bn(),m=i.fallback,r=t.mode,i=ur({mode:"visible",children:i.children},r),m=si(m,r,n,null),m.flags|=2,i.return=t,m.return=t,i.sibling=m,t.child=i,mi(t,e.child,null,n),i=t.child,i.memoizedState=zs(n),i.childLanes=Ns(e,f,n),t.memoizedState=js,t=Qa(null,i));else if(Hn(t),uc(m)){if(f=m.nextSibling&&m.nextSibling.dataset,f)var k=f.dgst;f=k,i=Error(u(419)),i.stack="",i.digest=f,Oa({value:i,source:null,stack:null}),t=Rs(e,t,n)}else if(Ie||Gi(e,t,n,!1),f=(n&e.childLanes)!==0,Ie||f){if(f=De,f!==null&&(i=su(f,n),i!==0&&i!==_.retryLane))throw _.retryLane=i,li(e,i),vt(f,e,i),Es;cc(m)||xr(),t=Rs(e,t,n)}else cc(m)?(t.flags|=192,t.child=e.child,t=null):(e=_.treeContext,Me=Vt(m.nextSibling),it=t,ye=!0,Cn=null,Ht=!1,e!==null&&ad(t,e),t=As(t,i.children),t.flags|=4096);return t}return r?(Bn(),m=i.fallback,r=t.mode,_=e.child,k=_.sibling,i=cn(_,{mode:"hidden",children:i.children}),i.subtreeFlags=_.subtreeFlags&65011712,k!==null?m=cn(k,m):(m=si(m,r,n,null),m.flags|=2),m.return=t,i.return=t,i.sibling=m,t.child=i,Qa(null,i),i=t.child,m=e.child.memoizedState,m===null?m=zs(n):(r=m.cachePool,r!==null?(_=Je._currentValue,r=r.parent!==_?{parent:_,pool:_}:r):r=ud(),m={baseLanes:m.baseLanes|n,cachePool:r}),i.memoizedState=m,i.childLanes=Ns(e,f,n),t.memoizedState=js,Qa(e.child,i)):(Hn(t),n=e.child,e=n.sibling,n=cn(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(f=t.deletions,f===null?(t.deletions=[e],t.flags|=16):f.push(e)),t.child=n,t.memoizedState=null,n)}function As(e,t){return t=ur({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function ur(e,t){return e=jt(22,e,null,t),e.lanes=0,e}function Rs(e,t,n){return mi(t,e.child,null,n),e=As(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Ef(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Xl(e.return,t,n)}function ks(e,t,n,i,r,s){var f=e.memoizedState;f===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r,treeForkCount:s}:(f.isBackwards=t,f.rendering=null,f.renderingStartTime=0,f.last=i,f.tail=n,f.tailMode=r,f.treeForkCount=s)}function Tf(e,t,n){var i=t.pendingProps,r=i.revealOrder,s=i.tail;i=i.children;var f=Qe.current,m=(f&2)!==0;if(m?(f=f&1|2,t.flags|=128):f&=1,K(Qe,f),ot(e,t,i,n),i=ye?ka:0,!m&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ef(e,n,t);else if(e.tag===19)Ef(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"forwards":for(n=t.child,r=null;n!==null;)e=n.alternate,e!==null&&Wo(e)===null&&(r=n),n=n.sibling;n=r,n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),ks(t,!1,r,n,s,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Wo(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}ks(t,!0,n,null,s,i);break;case"together":ks(t,!1,null,null,void 0,i);break;default:t.memoizedState=null}return t.child}function mn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gn|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Gi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(u(153));if(t.child!==null){for(e=t.child,n=cn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=cn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Os(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Qo(e)))}function _v(e,t,n){switch(t.tag){case 3:_e(t,t.stateNode.containerInfo),Mn(t,Je,e.memoizedState.cache),ci();break;case 27:case 5:Xt(t);break;case 4:_e(t,t.stateNode.containerInfo);break;case 10:Mn(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,is(t),null;break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(Hn(t),t.flags|=128,null):(n&t.child.childLanes)!==0?Sf(e,t,n):(Hn(t),e=mn(e,t,n),e!==null?e.sibling:null);Hn(t);break;case 19:var r=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(Gi(e,t,n,!1),i=(n&t.childLanes)!==0),r){if(i)return Tf(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),K(Qe,Qe.current),i)break;return null;case 22:return t.lanes=0,vf(e,t,n,t.pendingProps);case 24:Mn(t,Je,e.memoizedState.cache)}return mn(e,t,n)}function jf(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ie=!0;else{if(!Os(e,n)&&(t.flags&128)===0)return Ie=!1,_v(e,t,n);Ie=(e.flags&131072)!==0}else Ie=!1,ye&&(t.flags&1048576)!==0&&id(t,ka,t.index);switch(t.lanes=0,t.tag){case 16:e:{var i=t.pendingProps;if(e=pi(t.elementType),t.type=e,typeof e=="function")ql(e)?(i=vi(e,i),t.tag=1,t=_f(null,t,e,i,n)):(t.tag=0,t=Ts(null,t,e,i,n));else{if(e!=null){var r=e.$$typeof;if(r===X){t.tag=11,t=hf(null,t,e,i,n);break e}else if(r===I){t.tag=14,t=mf(null,t,e,i,n);break e}}throw t=Ye(e)||e,Error(u(306,t,""))}}return t;case 0:return Ts(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,r=vi(i,t.pendingProps),_f(e,t,i,r,n);case 3:e:{if(_e(t,t.stateNode.containerInfo),e===null)throw Error(u(387));i=t.pendingProps;var s=t.memoizedState;r=s.element,Wl(e,t),Ha(t,i,null,n);var f=t.memoizedState;if(i=f.cache,Mn(t,Je,i),i!==s.cache&&Zl(t,[Je],n,!0),La(),i=f.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:f.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=wf(e,t,i,n);break e}else if(i!==r){r=Ut(Error(u(424)),t),Oa(r),t=wf(e,t,i,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Me=Vt(e.firstChild),it=t,ye=!0,Cn=null,Ht=!0,n=gd(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ci(),i===r){t=mn(e,t,n);break e}ot(e,t,i,n)}t=t.child}return t;case 26:return cr(e,t),e===null?(n=qp(t.type,null,t.pendingProps,null))?t.memoizedState=n:ye||(n=t.type,e=t.pendingProps,i=jr(ne.current).createElement(n),i[nt]=t,i[dt]=e,rt(i,n,e),et(i),t.stateNode=i):t.memoizedState=qp(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Xt(t),e===null&&ye&&(i=t.stateNode=Dp(t.type,t.pendingProps,ne.current),it=t,Ht=!0,r=Me,Jn(t.type)?(dc=r,Me=Vt(i.firstChild)):Me=r),ot(e,t,t.pendingProps.children,n),cr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ye&&((r=i=Me)&&(i=$v(i,t.type,t.pendingProps,Ht),i!==null?(t.stateNode=i,it=t,Me=Vt(i.firstChild),Ht=!1,r=!0):r=!1),r||Dn(t)),Xt(t),r=t.type,s=t.pendingProps,f=e!==null?e.memoizedProps:null,i=s.children,rc(r,s)?i=null:f!==null&&rc(r,f)&&(t.flags|=32),t.memoizedState!==null&&(r=os(e,t,fv,null,null,n),oo._currentValue=r),cr(e,t),ot(e,t,i,n),t.child;case 6:return e===null&&ye&&((e=n=Me)&&(n=Wv(n,t.pendingProps,Ht),n!==null?(t.stateNode=n,it=t,Me=null,e=!0):e=!1),e||Dn(t)),null;case 13:return Sf(e,t,n);case 4:return _e(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=mi(t,null,i,n):ot(e,t,i,n),t.child;case 11:return hf(e,t,t.type,t.pendingProps,n);case 7:return ot(e,t,t.pendingProps,n),t.child;case 8:return ot(e,t,t.pendingProps.children,n),t.child;case 12:return ot(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,Mn(t,t.type,i.value),ot(e,t,i.children,n),t.child;case 9:return r=t.type._context,i=t.pendingProps.children,di(t),r=at(r),i=i(r),t.flags|=1,ot(e,t,i,n),t.child;case 14:return mf(e,t,t.type,t.pendingProps,n);case 15:return gf(e,t,t.type,t.pendingProps,n);case 19:return Tf(e,t,n);case 31:return yv(e,t,n);case 22:return vf(e,t,n,t.pendingProps);case 24:return di(t),i=at(Je),e===null?(r=Fl(),r===null&&(r=De,s=Kl(),r.pooledCache=s,s.refCount++,s!==null&&(r.pooledCacheLanes|=n),r=s),t.memoizedState={parent:i,cache:r},$l(t),Mn(t,Je,r)):((e.lanes&n)!==0&&(Wl(e,t),Ha(t,null,null,n),La()),r=e.memoizedState,s=t.memoizedState,r.parent!==i?(r={parent:i,cache:i},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),Mn(t,Je,i)):(i=s.cache,Mn(t,Je,i),i!==r.cache&&Zl(t,[Je],n,!0))),ot(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(u(156,t.tag))}function gn(e){e.flags|=4}function Cs(e,t,n,i,r){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(Pf())e.flags|=8192;else throw hi=Jo,Il}else e.flags&=-16777217}function zf(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Yp(t))if(Pf())e.flags|=8192;else throw hi=Jo,Il}function dr(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?ou():536870912,e.lanes|=t,ta|=t)}function Xa(e,t){if(!ye)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&65011712,i|=r.flags&65011712,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function wv(e,t,n){var i=t.pendingProps;switch(Vl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Ue(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),fn(Je),je(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Yi(t)?gn(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Gl())),Ue(t),null;case 26:var r=t.type,s=t.memoizedState;return e===null?(gn(t),s!==null?(Ue(t),zf(t,s)):(Ue(t),Cs(t,r,null,i,n))):s?s!==e.memoizedState?(gn(t),Ue(t),zf(t,s)):(Ue(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&gn(t),Ue(t),Cs(t,r,e,i,n)),null;case 27:if(Ei(t),n=ne.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&gn(t);else{if(!i){if(t.stateNode===null)throw Error(u(166));return Ue(t),null}e=$.current,Yi(t)?od(t):(e=Dp(r,i,n),t.stateNode=e,gn(t))}return Ue(t),null;case 5:if(Ei(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&gn(t);else{if(!i){if(t.stateNode===null)throw Error(u(166));return Ue(t),null}if(s=$.current,Yi(t))od(t);else{var f=jr(ne.current);switch(s){case 1:s=f.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:s=f.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":s=f.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":s=f.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":s=f.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?f.createElement("select",{is:i.is}):f.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?f.createElement(r,{is:i.is}):f.createElement(r)}}s[nt]=t,s[dt]=i;e:for(f=t.child;f!==null;){if(f.tag===5||f.tag===6)s.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;f=f.return}f.sibling.return=f.return,f=f.sibling}t.stateNode=s;e:switch(rt(s,r,i),r){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&gn(t)}}return Ue(t),Cs(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&gn(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(u(166));if(e=ne.current,Yi(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,r=it,r!==null)switch(r.tag){case 27:case 5:i=r.memoizedProps}e[nt]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Sp(e.nodeValue,n)),e||Dn(t,!0)}else e=jr(e).createTextNode(i),e[nt]=t,t.stateNode=e}return Ue(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Yi(t),n!==null){if(e===null){if(!i)throw Error(u(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(u(557));e[nt]=t}else ci(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),e=!1}else n=Gl(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Nt(t),t):(Nt(t),null);if((t.flags&128)!==0)throw Error(u(558))}return Ue(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Yi(t),i!==null&&i.dehydrated!==null){if(e===null){if(!r)throw Error(u(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(u(317));r[nt]=t}else ci(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),r=!1}else r=Gl(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(Nt(t),t):(Nt(t),null)}return Nt(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,r=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(r=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==r&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),dr(t,t.updateQueue),Ue(t),null);case 4:return je(),e===null&&tc(t.stateNode.containerInfo),Ue(t),null;case 10:return fn(t.type),Ue(t),null;case 19:if(L(Qe),i=t.memoizedState,i===null)return Ue(t),null;if(r=(t.flags&128)!==0,s=i.rendering,s===null)if(r)Xa(i,!1);else{if(Ve!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=Wo(e),s!==null){for(t.flags|=128,Xa(i,!1),e=s.updateQueue,t.updateQueue=e,dr(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ed(n,e),n=n.sibling;return K(Qe,Qe.current&1|2),ye&&un(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&wt()>gr&&(t.flags|=128,r=!0,Xa(i,!1),t.lanes=4194304)}else{if(!r)if(e=Wo(s),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,dr(t,e),Xa(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!ye)return Ue(t),null}else 2*wt()-i.renderingStartTime>gr&&n!==536870912&&(t.flags|=128,r=!0,Xa(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(e=i.last,e!==null?e.sibling=s:t.child=s,i.last=s)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=wt(),e.sibling=null,n=Qe.current,K(Qe,r?n&1|2:n&1),ye&&un(t,i.treeForkCount),e):(Ue(t),null);case 22:case 23:return Nt(t),ns(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),n=t.updateQueue,n!==null&&dr(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&L(fi),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),fn(Je),Ue(t),null;case 25:return null;case 30:return null}throw Error(u(156,t.tag))}function Sv(e,t){switch(Vl(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return fn(Je),je(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ei(t),null;case 31:if(t.memoizedState!==null){if(Nt(t),t.alternate===null)throw Error(u(340));ci()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Nt(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(u(340));ci()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return L(Qe),null;case 4:return je(),null;case 10:return fn(t.type),null;case 22:case 23:return Nt(t),ns(),e!==null&&L(fi),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return fn(Je),null;case 25:return null;default:return null}}function Nf(e,t){switch(Vl(t),t.tag){case 3:fn(Je),je();break;case 26:case 27:case 5:Ei(t);break;case 4:je();break;case 31:t.memoizedState!==null&&Nt(t);break;case 13:Nt(t);break;case 19:L(Qe);break;case 10:fn(t.type);break;case 22:case 23:Nt(t),ns(),e!==null&&L(fi);break;case 24:fn(Je)}}function Za(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var r=i.next;n=r;do{if((n.tag&e)===e){i=void 0;var s=n.create,f=n.inst;i=s(),f.destroy=i}n=n.next}while(n!==r)}}catch(m){Ae(t,t.return,m)}}function Vn(e,t,n){try{var i=t.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var s=r.next;i=s;do{if((i.tag&e)===e){var f=i.inst,m=f.destroy;if(m!==void 0){f.destroy=void 0,r=t;var _=n,k=m;try{k()}catch(q){Ae(r,_,q)}}}i=i.next}while(i!==s)}}catch(q){Ae(t,t.return,q)}}function Af(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{bd(t,n)}catch(i){Ae(e,e.return,i)}}}function Rf(e,t,n){n.props=vi(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Ae(e,t,i)}}function Ka(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(r){Ae(e,t,r)}}function Pt(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(r){Ae(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(r){Ae(e,t,r)}else n.current=null}function kf(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(r){Ae(e,e.return,r)}}function Ds(e,t,n){try{var i=e.stateNode;Xv(i,e.type,n,t),i[dt]=t}catch(r){Ae(e,e.return,r)}}function Of(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Jn(e.type)||e.tag===4}function Ms(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Of(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Jn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Us(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ln));else if(i!==4&&(i===27&&Jn(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Us(e,t,n),e=e.sibling;e!==null;)Us(e,t,n),e=e.sibling}function fr(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&Jn(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(fr(e,t,n),e=e.sibling;e!==null;)fr(e,t,n),e=e.sibling}function Cf(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);rt(t,i,n),t[nt]=e,t[dt]=n}catch(s){Ae(e,e.return,s)}}var vn=!1,$e=!1,qs=!1,Df=typeof WeakSet=="function"?WeakSet:Set,tt=null;function Ev(e,t){if(e=e.containerInfo,ac=Cr,e=Xu(e),Rl(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var f=0,m=-1,_=-1,k=0,q=0,V=e,O=null;t:for(;;){for(var D;V!==n||r!==0&&V.nodeType!==3||(m=f+r),V!==s||i!==0&&V.nodeType!==3||(_=f+i),V.nodeType===3&&(f+=V.nodeValue.length),(D=V.firstChild)!==null;)O=V,V=D;for(;;){if(V===e)break t;if(O===n&&++k===r&&(m=f),O===s&&++q===i&&(_=f),(D=V.nextSibling)!==null)break;V=O,O=V.parentNode}V=D}n=m===-1||_===-1?null:{start:m,end:_}}else n=null}n=n||{start:0,end:0}}else n=null;for(oc={focusedElem:e,selectionRange:n},Cr=!1,tt=t;tt!==null;)if(t=tt,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,tt=e;else for(;tt!==null;){switch(t=tt,s=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)r=e[n],r.ref.impl=r.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&s!==null){e=void 0,n=t,r=s.memoizedProps,s=s.memoizedState,i=n.stateNode;try{var ee=vi(n.type,r);e=i.getSnapshotBeforeUpdate(ee,s),i.__reactInternalSnapshotBeforeUpdate=e}catch(ae){Ae(n,n.return,ae)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)sc(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":sc(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(u(163))}if(e=t.sibling,e!==null){e.return=t.return,tt=e;break}tt=t.return}}function Mf(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:xn(e,n),i&4&&Za(5,n);break;case 1:if(xn(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(f){Ae(n,n.return,f)}else{var r=vi(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(f){Ae(n,n.return,f)}}i&64&&Af(n),i&512&&Ka(n,n.return);break;case 3:if(xn(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{bd(e,t)}catch(f){Ae(n,n.return,f)}}break;case 27:t===null&&i&4&&Cf(n);case 26:case 5:xn(e,n),t===null&&i&4&&kf(n),i&512&&Ka(n,n.return);break;case 12:xn(e,n);break;case 31:xn(e,n),i&4&&Lf(e,n);break;case 13:xn(e,n),i&4&&Hf(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Cv.bind(null,n),Pv(e,n))));break;case 22:if(i=n.memoizedState!==null||vn,!i){t=t!==null&&t.memoizedState!==null||$e,r=vn;var s=$e;vn=i,($e=t)&&!s?yn(e,n,(n.subtreeFlags&8772)!==0):xn(e,n),vn=r,$e=s}break;case 30:break;default:xn(e,n)}}function Uf(e){var t=e.alternate;t!==null&&(e.alternate=null,Uf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&pl(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Le=null,pt=!1;function bn(e,t,n){for(n=n.child;n!==null;)qf(e,t,n),n=n.sibling}function qf(e,t,n){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(va,n)}catch{}switch(n.tag){case 26:$e||Pt(n,t),bn(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:$e||Pt(n,t);var i=Le,r=pt;Jn(n.type)&&(Le=n.stateNode,pt=!1),bn(e,t,n),no(n.stateNode),Le=i,pt=r;break;case 5:$e||Pt(n,t);case 6:if(i=Le,r=pt,Le=null,bn(e,t,n),Le=i,pt=r,Le!==null)if(pt)try{(Le.nodeType===9?Le.body:Le.nodeName==="HTML"?Le.ownerDocument.body:Le).removeChild(n.stateNode)}catch(s){Ae(n,t,s)}else try{Le.removeChild(n.stateNode)}catch(s){Ae(n,t,s)}break;case 18:Le!==null&&(pt?(e=Le,Ap(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ca(e)):Ap(Le,n.stateNode));break;case 4:i=Le,r=pt,Le=n.stateNode.containerInfo,pt=!0,bn(e,t,n),Le=i,pt=r;break;case 0:case 11:case 14:case 15:Vn(2,n,t),$e||Vn(4,n,t),bn(e,t,n);break;case 1:$e||(Pt(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Rf(n,t,i)),bn(e,t,n);break;case 21:bn(e,t,n);break;case 22:$e=(i=$e)||n.memoizedState!==null,bn(e,t,n),$e=i;break;default:bn(e,t,n)}}function Lf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ca(e)}catch(n){Ae(t,t.return,n)}}}function Hf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ca(e)}catch(n){Ae(t,t.return,n)}}function Tv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Df),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Df),t;default:throw Error(u(435,e.tag))}}function pr(e,t){var n=Tv(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var r=Dv.bind(null,e,i);i.then(r,r)}})}function ht(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i],s=e,f=t,m=f;e:for(;m!==null;){switch(m.tag){case 27:if(Jn(m.type)){Le=m.stateNode,pt=!1;break e}break;case 5:Le=m.stateNode,pt=!1;break e;case 3:case 4:Le=m.stateNode.containerInfo,pt=!0;break e}m=m.return}if(Le===null)throw Error(u(160));qf(s,f,r),Le=null,pt=!1,s=r.alternate,s!==null&&(s.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Bf(t,e),t=t.sibling}var Kt=null;function Bf(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ht(t,e),mt(e),i&4&&(Vn(3,e,e.return),Za(3,e),Vn(5,e,e.return));break;case 1:ht(t,e),mt(e),i&512&&($e||n===null||Pt(n,n.return)),i&64&&vn&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var r=Kt;if(ht(t,e),mt(e),i&512&&($e||n===null||Pt(n,n.return)),i&4){var s=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){e:{i=e.type,n=e.memoizedProps,r=r.ownerDocument||r;t:switch(i){case"title":s=r.getElementsByTagName("title")[0],(!s||s[ya]||s[nt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=r.createElement(i),r.head.insertBefore(s,r.querySelector("head > title"))),rt(s,i,n),s[nt]=e,et(s),i=s;break e;case"link":var f=Bp("link","href",r).get(i+(n.href||""));if(f){for(var m=0;m<f.length;m++)if(s=f[m],s.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&s.getAttribute("rel")===(n.rel==null?null:n.rel)&&s.getAttribute("title")===(n.title==null?null:n.title)&&s.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){f.splice(m,1);break t}}s=r.createElement(i),rt(s,i,n),r.head.appendChild(s);break;case"meta":if(f=Bp("meta","content",r).get(i+(n.content||""))){for(m=0;m<f.length;m++)if(s=f[m],s.getAttribute("content")===(n.content==null?null:""+n.content)&&s.getAttribute("name")===(n.name==null?null:n.name)&&s.getAttribute("property")===(n.property==null?null:n.property)&&s.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&s.getAttribute("charset")===(n.charSet==null?null:n.charSet)){f.splice(m,1);break t}}s=r.createElement(i),rt(s,i,n),r.head.appendChild(s);break;default:throw Error(u(468,i))}s[nt]=e,et(s),i=s}e.stateNode=i}else Vp(r,e.type,e.stateNode);else e.stateNode=Hp(r,i,e.memoizedProps);else s!==i?(s===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):s.count--,i===null?Vp(r,e.type,e.stateNode):Hp(r,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Ds(e,e.memoizedProps,n.memoizedProps)}break;case 27:ht(t,e),mt(e),i&512&&($e||n===null||Pt(n,n.return)),n!==null&&i&4&&Ds(e,e.memoizedProps,n.memoizedProps);break;case 5:if(ht(t,e),mt(e),i&512&&($e||n===null||Pt(n,n.return)),e.flags&32){r=e.stateNode;try{Oi(r,"")}catch(ee){Ae(e,e.return,ee)}}i&4&&e.stateNode!=null&&(r=e.memoizedProps,Ds(e,r,n!==null?n.memoizedProps:r)),i&1024&&(qs=!0);break;case 6:if(ht(t,e),mt(e),i&4){if(e.stateNode===null)throw Error(u(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(ee){Ae(e,e.return,ee)}}break;case 3:if(Ar=null,r=Kt,Kt=zr(t.containerInfo),ht(t,e),Kt=r,mt(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ca(t.containerInfo)}catch(ee){Ae(e,e.return,ee)}qs&&(qs=!1,Vf(e));break;case 4:i=Kt,Kt=zr(e.stateNode.containerInfo),ht(t,e),mt(e),Kt=i;break;case 12:ht(t,e),mt(e);break;case 31:ht(t,e),mt(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,pr(e,i)));break;case 13:ht(t,e),mt(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(mr=wt()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,pr(e,i)));break;case 22:r=e.memoizedState!==null;var _=n!==null&&n.memoizedState!==null,k=vn,q=$e;if(vn=k||r,$e=q||_,ht(t,e),$e=q,vn=k,mt(e),i&8192)e:for(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,r&&(n===null||_||vn||$e||bi(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){_=n=t;try{if(s=_.stateNode,r)f=s.style,typeof f.setProperty=="function"?f.setProperty("display","none","important"):f.display="none";else{m=_.stateNode;var V=_.memoizedProps.style,O=V!=null&&V.hasOwnProperty("display")?V.display:null;m.style.display=O==null||typeof O=="boolean"?"":(""+O).trim()}}catch(ee){Ae(_,_.return,ee)}}}else if(t.tag===6){if(n===null){_=t;try{_.stateNode.nodeValue=r?"":_.memoizedProps}catch(ee){Ae(_,_.return,ee)}}}else if(t.tag===18){if(n===null){_=t;try{var D=_.stateNode;r?Rp(D,!0):Rp(_.stateNode,!1)}catch(ee){Ae(_,_.return,ee)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,pr(e,n))));break;case 19:ht(t,e),mt(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,pr(e,i)));break;case 30:break;case 21:break;default:ht(t,e),mt(e)}}function mt(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(Of(i)){n=i;break}i=i.return}if(n==null)throw Error(u(160));switch(n.tag){case 27:var r=n.stateNode,s=Ms(e);fr(e,s,r);break;case 5:var f=n.stateNode;n.flags&32&&(Oi(f,""),n.flags&=-33);var m=Ms(e);fr(e,m,f);break;case 3:case 4:var _=n.stateNode.containerInfo,k=Ms(e);Us(e,k,_);break;default:throw Error(u(161))}}catch(q){Ae(e,e.return,q)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Vf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Vf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xn(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Mf(e,t.alternate,t),t=t.sibling}function bi(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Vn(4,t,t.return),bi(t);break;case 1:Pt(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Rf(t,t.return,n),bi(t);break;case 27:no(t.stateNode);case 26:case 5:Pt(t,t.return),bi(t);break;case 22:t.memoizedState===null&&bi(t);break;case 30:bi(t);break;default:bi(t)}e=e.sibling}}function yn(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,r=e,s=t,f=s.flags;switch(s.tag){case 0:case 11:case 15:yn(r,s,n),Za(4,s);break;case 1:if(yn(r,s,n),i=s,r=i.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(k){Ae(i,i.return,k)}if(i=s,r=i.updateQueue,r!==null){var m=i.stateNode;try{var _=r.shared.hiddenCallbacks;if(_!==null)for(r.shared.hiddenCallbacks=null,r=0;r<_.length;r++)vd(_[r],m)}catch(k){Ae(i,i.return,k)}}n&&f&64&&Af(s),Ka(s,s.return);break;case 27:Cf(s);case 26:case 5:yn(r,s,n),n&&i===null&&f&4&&kf(s),Ka(s,s.return);break;case 12:yn(r,s,n);break;case 31:yn(r,s,n),n&&f&4&&Lf(r,s);break;case 13:yn(r,s,n),n&&f&4&&Hf(r,s);break;case 22:s.memoizedState===null&&yn(r,s,n),Ka(s,s.return);break;case 30:break;default:yn(r,s,n)}t=t.sibling}}function Ls(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ca(n))}function Hs(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ca(e))}function Jt(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Yf(e,t,n,i),t=t.sibling}function Yf(e,t,n,i){var r=t.flags;switch(t.tag){case 0:case 11:case 15:Jt(e,t,n,i),r&2048&&Za(9,t);break;case 1:Jt(e,t,n,i);break;case 3:Jt(e,t,n,i),r&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ca(e)));break;case 12:if(r&2048){Jt(e,t,n,i),e=t.stateNode;try{var s=t.memoizedProps,f=s.id,m=s.onPostCommit;typeof m=="function"&&m(f,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(_){Ae(t,t.return,_)}}else Jt(e,t,n,i);break;case 31:Jt(e,t,n,i);break;case 13:Jt(e,t,n,i);break;case 23:break;case 22:s=t.stateNode,f=t.alternate,t.memoizedState!==null?s._visibility&2?Jt(e,t,n,i):Ja(e,t):s._visibility&2?Jt(e,t,n,i):(s._visibility|=2,Wi(e,t,n,i,(t.subtreeFlags&10256)!==0||!1)),r&2048&&Ls(f,t);break;case 24:Jt(e,t,n,i),r&2048&&Hs(t.alternate,t);break;default:Jt(e,t,n,i)}}function Wi(e,t,n,i,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,f=t,m=n,_=i,k=f.flags;switch(f.tag){case 0:case 11:case 15:Wi(s,f,m,_,r),Za(8,f);break;case 23:break;case 22:var q=f.stateNode;f.memoizedState!==null?q._visibility&2?Wi(s,f,m,_,r):Ja(s,f):(q._visibility|=2,Wi(s,f,m,_,r)),r&&k&2048&&Ls(f.alternate,f);break;case 24:Wi(s,f,m,_,r),r&&k&2048&&Hs(f.alternate,f);break;default:Wi(s,f,m,_,r)}t=t.sibling}}function Ja(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,r=i.flags;switch(i.tag){case 22:Ja(n,i),r&2048&&Ls(i.alternate,i);break;case 24:Ja(n,i),r&2048&&Hs(i.alternate,i);break;default:Ja(n,i)}t=t.sibling}}var Fa=8192;function Pi(e,t,n){if(e.subtreeFlags&Fa)for(e=e.child;e!==null;)Gf(e,t,n),e=e.sibling}function Gf(e,t,n){switch(e.tag){case 26:Pi(e,t,n),e.flags&Fa&&e.memoizedState!==null&&db(n,Kt,e.memoizedState,e.memoizedProps);break;case 5:Pi(e,t,n);break;case 3:case 4:var i=Kt;Kt=zr(e.stateNode.containerInfo),Pi(e,t,n),Kt=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Fa,Fa=16777216,Pi(e,t,n),Fa=i):Pi(e,t,n));break;default:Pi(e,t,n)}}function Qf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ia(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];tt=i,Zf(i,e)}Qf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xf(e),e=e.sibling}function Xf(e){switch(e.tag){case 0:case 11:case 15:Ia(e),e.flags&2048&&Vn(9,e,e.return);break;case 3:Ia(e);break;case 12:Ia(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,hr(e)):Ia(e);break;default:Ia(e)}}function hr(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];tt=i,Zf(i,e)}Qf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Vn(8,t,t.return),hr(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,hr(t));break;default:hr(t)}e=e.sibling}}function Zf(e,t){for(;tt!==null;){var n=tt;switch(n.tag){case 0:case 11:case 15:Vn(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Ca(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,tt=i;else e:for(n=e;tt!==null;){i=tt;var r=i.sibling,s=i.return;if(Uf(i),i===n){tt=null;break e}if(r!==null){r.return=s,tt=r;break e}tt=s}}}var jv={getCacheForType:function(e){var t=at(Je),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return at(Je).controller.signal}},zv=typeof WeakMap=="function"?WeakMap:Map,Ee=0,De=null,ge=null,be=0,Ne=0,At=null,Yn=!1,ea=!1,Bs=!1,_n=0,Ve=0,Gn=0,xi=0,Vs=0,Rt=0,ta=0,$a=null,gt=null,Ys=!1,mr=0,Kf=0,gr=1/0,vr=null,Qn=null,We=0,Xn=null,na=null,wn=0,Gs=0,Qs=null,Jf=null,Wa=0,Xs=null;function kt(){return(Ee&2)!==0&&be!==0?be&-be:S.T!==null?$s():cu()}function Ff(){if(Rt===0)if((be&536870912)===0||ye){var e=To;To<<=1,(To&3932160)===0&&(To=262144),Rt=e}else Rt=536870912;return e=zt.current,e!==null&&(e.flags|=32),Rt}function vt(e,t,n){(e===De&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)&&(ia(e,0),Zn(e,be,Rt,!1)),xa(e,n),((Ee&2)===0||e!==De)&&(e===De&&((Ee&2)===0&&(xi|=n),Ve===4&&Zn(e,be,Rt,!1)),en(e))}function If(e,t,n){if((Ee&6)!==0)throw Error(u(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||ba(e,t),r=i?Rv(e,t):Ks(e,t,!0),s=i;do{if(r===0){ea&&!i&&Zn(e,t,0,!1);break}else{if(n=e.current.alternate,s&&!Nv(n)){r=Ks(e,t,!1),s=!1;continue}if(r===2){if(s=t,e.errorRecoveryDisabledLanes&s)var f=0;else f=e.pendingLanes&-536870913,f=f!==0?f:f&536870912?536870912:0;if(f!==0){t=f;e:{var m=e;r=$a;var _=m.current.memoizedState.isDehydrated;if(_&&(ia(m,f).flags|=256),f=Ks(m,f,!1),f!==2){if(Bs&&!_){m.errorRecoveryDisabledLanes|=s,xi|=s,r=4;break e}s=gt,gt=r,s!==null&&(gt===null?gt=s:gt.push.apply(gt,s))}r=f}if(s=!1,r!==2)continue}}if(r===1){ia(e,0),Zn(e,t,0,!0);break}e:{switch(i=e,s=r,s){case 0:case 1:throw Error(u(345));case 4:if((t&4194048)!==t)break;case 6:Zn(i,t,Rt,!Yn);break e;case 2:gt=null;break;case 3:case 5:break;default:throw Error(u(329))}if((t&62914560)===t&&(r=mr+300-wt(),10<r)){if(Zn(i,t,Rt,!Yn),zo(i,0,!0)!==0)break e;wn=t,i.timeoutHandle=zp($f.bind(null,i,n,gt,vr,Ys,t,Rt,xi,ta,Yn,s,"Throttled",-0,0),r);break e}$f(i,n,gt,vr,Ys,t,Rt,xi,ta,Yn,s,null,-0,0)}}break}while(!0);en(e)}function $f(e,t,n,i,r,s,f,m,_,k,q,V,O,D){if(e.timeoutHandle=-1,V=t.subtreeFlags,V&8192||(V&16785408)===16785408){V={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ln},Gf(t,s,V);var ee=(s&62914560)===s?mr-wt():(s&4194048)===s?Kf-wt():0;if(ee=fb(V,ee),ee!==null){wn=s,e.cancelPendingCommit=ee(op.bind(null,e,t,s,n,i,r,f,m,_,q,V,null,O,D)),Zn(e,s,f,!k);return}}op(e,t,s,n,i,r,f,m,_)}function Nv(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Tt(s(),r))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Zn(e,t,n,i){t&=~Vs,t&=~xi,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var r=t;0<r;){var s=31-Et(r),f=1<<s;i[s]=-1,r&=~f}n!==0&&ru(e,n,t)}function br(){return(Ee&6)===0?(Pa(0),!1):!0}function Zs(){if(ge!==null){if(Ne===0)var e=ge.return;else e=ge,dn=ui=null,ss(e),Ki=null,Ma=0,e=ge;for(;e!==null;)Nf(e.alternate,e),e=e.return;ge=null}}function ia(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,Jv(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),wn=0,Zs(),De=e,ge=n=cn(e.current,null),be=t,Ne=0,At=null,Yn=!1,ea=ba(e,t),Bs=!1,ta=Rt=Vs=xi=Gn=Ve=0,gt=$a=null,Ys=!1,(t&8)!==0&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var r=31-Et(i),s=1<<r;t|=e[r],i&=~s}return _n=t,Ho(),n}function Wf(e,t){de=null,S.H=Ga,t===Zi||t===Ko?(t=pd(),Ne=3):t===Il?(t=pd(),Ne=4):Ne=t===Es?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,At=t,ge===null&&(Ve=1,lr(e,Ut(t,e.current)))}function Pf(){var e=zt.current;return e===null?!0:(be&4194048)===be?Bt===null:(be&62914560)===be||(be&536870912)!==0?e===Bt:!1}function ep(){var e=S.H;return S.H=Ga,e===null?Ga:e}function tp(){var e=S.A;return S.A=jv,e}function xr(){Ve=4,Yn||(be&4194048)!==be&&zt.current!==null||(ea=!0),(Gn&134217727)===0&&(xi&134217727)===0||De===null||Zn(De,be,Rt,!1)}function Ks(e,t,n){var i=Ee;Ee|=2;var r=ep(),s=tp();(De!==e||be!==t)&&(vr=null,ia(e,t)),t=!1;var f=Ve;e:do try{if(Ne!==0&&ge!==null){var m=ge,_=At;switch(Ne){case 8:Zs(),f=6;break e;case 3:case 2:case 9:case 6:zt.current===null&&(t=!0);var k=Ne;if(Ne=0,At=null,aa(e,m,_,k),n&&ea){f=0;break e}break;default:k=Ne,Ne=0,At=null,aa(e,m,_,k)}}Av(),f=Ve;break}catch(q){Wf(e,q)}while(!0);return t&&e.shellSuspendCounter++,dn=ui=null,Ee=i,S.H=r,S.A=s,ge===null&&(De=null,be=0,Ho()),f}function Av(){for(;ge!==null;)np(ge)}function Rv(e,t){var n=Ee;Ee|=2;var i=ep(),r=tp();De!==e||be!==t?(vr=null,gr=wt()+500,ia(e,t)):ea=ba(e,t);e:do try{if(Ne!==0&&ge!==null){t=ge;var s=At;t:switch(Ne){case 1:Ne=0,At=null,aa(e,t,s,1);break;case 2:case 9:if(dd(s)){Ne=0,At=null,ip(t);break}t=function(){Ne!==2&&Ne!==9||De!==e||(Ne=7),en(e)},s.then(t,t);break e;case 3:Ne=7;break e;case 4:Ne=5;break e;case 7:dd(s)?(Ne=0,At=null,ip(t)):(Ne=0,At=null,aa(e,t,s,7));break;case 5:var f=null;switch(ge.tag){case 26:f=ge.memoizedState;case 5:case 27:var m=ge;if(f?Yp(f):m.stateNode.complete){Ne=0,At=null;var _=m.sibling;if(_!==null)ge=_;else{var k=m.return;k!==null?(ge=k,yr(k)):ge=null}break t}}Ne=0,At=null,aa(e,t,s,5);break;case 6:Ne=0,At=null,aa(e,t,s,6);break;case 8:Zs(),Ve=6;break e;default:throw Error(u(462))}}kv();break}catch(q){Wf(e,q)}while(!0);return dn=ui=null,S.H=i,S.A=r,Ee=n,ge!==null?0:(De=null,be=0,Ho(),Ve)}function kv(){for(;ge!==null&&!eg();)np(ge)}function np(e){var t=jf(e.alternate,e,_n);e.memoizedProps=e.pendingProps,t===null?yr(e):ge=t}function ip(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=yf(n,t,t.pendingProps,t.type,void 0,be);break;case 11:t=yf(n,t,t.pendingProps,t.type.render,t.ref,be);break;case 5:ss(t);default:Nf(n,t),t=ge=ed(t,_n),t=jf(n,t,_n)}e.memoizedProps=e.pendingProps,t===null?yr(e):ge=t}function aa(e,t,n,i){dn=ui=null,ss(t),Ki=null,Ma=0;var r=t.return;try{if(xv(e,r,t,n,be)){Ve=1,lr(e,Ut(n,e.current)),ge=null;return}}catch(s){if(r!==null)throw ge=r,s;Ve=1,lr(e,Ut(n,e.current)),ge=null;return}t.flags&32768?(ye||i===1?e=!0:ea||(be&536870912)!==0?e=!1:(Yn=e=!0,(i===2||i===9||i===3||i===6)&&(i=zt.current,i!==null&&i.tag===13&&(i.flags|=16384))),ap(t,e)):yr(t)}function yr(e){var t=e;do{if((t.flags&32768)!==0){ap(t,Yn);return}e=t.return;var n=wv(t.alternate,t,_n);if(n!==null){ge=n;return}if(t=t.sibling,t!==null){ge=t;return}ge=t=e}while(t!==null);Ve===0&&(Ve=5)}function ap(e,t){do{var n=Sv(e.alternate,e);if(n!==null){n.flags&=32767,ge=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ge=e;return}ge=e=n}while(e!==null);Ve=6,ge=null}function op(e,t,n,i,r,s,f,m,_){e.cancelPendingCommit=null;do _r();while(We!==0);if((Ee&6)!==0)throw Error(u(327));if(t!==null){if(t===e.current)throw Error(u(177));if(s=t.lanes|t.childLanes,s|=Ml,ug(e,n,s,f,m,_),e===De&&(ge=De=null,be=0),na=t,Xn=e,wn=n,Gs=s,Qs=r,Jf=i,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Mv(So,function(){return up(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=S.T,S.T=null,r=G.p,G.p=2,f=Ee,Ee|=4;try{Ev(e,t,n)}finally{Ee=f,G.p=r,S.T=i}}We=1,rp(),lp(),sp()}}function rp(){if(We===1){We=0;var e=Xn,t=na,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=S.T,S.T=null;var i=G.p;G.p=2;var r=Ee;Ee|=4;try{Bf(t,e);var s=oc,f=Xu(e.containerInfo),m=s.focusedElem,_=s.selectionRange;if(f!==m&&m&&m.ownerDocument&&Qu(m.ownerDocument.documentElement,m)){if(_!==null&&Rl(m)){var k=_.start,q=_.end;if(q===void 0&&(q=k),"selectionStart"in m)m.selectionStart=k,m.selectionEnd=Math.min(q,m.value.length);else{var V=m.ownerDocument||document,O=V&&V.defaultView||window;if(O.getSelection){var D=O.getSelection(),ee=m.textContent.length,ae=Math.min(_.start,ee),Ce=_.end===void 0?ae:Math.min(_.end,ee);!D.extend&&ae>Ce&&(f=Ce,Ce=ae,ae=f);var N=Gu(m,ae),E=Gu(m,Ce);if(N&&E&&(D.rangeCount!==1||D.anchorNode!==N.node||D.anchorOffset!==N.offset||D.focusNode!==E.node||D.focusOffset!==E.offset)){var R=V.createRange();R.setStart(N.node,N.offset),D.removeAllRanges(),ae>Ce?(D.addRange(R),D.extend(E.node,E.offset)):(R.setEnd(E.node,E.offset),D.addRange(R))}}}}for(V=[],D=m;D=D.parentNode;)D.nodeType===1&&V.push({element:D,left:D.scrollLeft,top:D.scrollTop});for(typeof m.focus=="function"&&m.focus(),m=0;m<V.length;m++){var B=V[m];B.element.scrollLeft=B.left,B.element.scrollTop=B.top}}Cr=!!ac,oc=ac=null}finally{Ee=r,G.p=i,S.T=n}}e.current=t,We=2}}function lp(){if(We===2){We=0;var e=Xn,t=na,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=S.T,S.T=null;var i=G.p;G.p=2;var r=Ee;Ee|=4;try{Mf(e,t.alternate,t)}finally{Ee=r,G.p=i,S.T=n}}We=3}}function sp(){if(We===4||We===3){We=0,tg();var e=Xn,t=na,n=wn,i=Jf;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?We=5:(We=0,na=Xn=null,cp(e,e.pendingLanes));var r=e.pendingLanes;if(r===0&&(Qn=null),dl(n),t=t.stateNode,St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(va,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=S.T,r=G.p,G.p=2,S.T=null;try{for(var s=e.onRecoverableError,f=0;f<i.length;f++){var m=i[f];s(m.value,{componentStack:m.stack})}}finally{S.T=t,G.p=r}}(wn&3)!==0&&_r(),en(e),r=e.pendingLanes,(n&261930)!==0&&(r&42)!==0?e===Xs?Wa++:(Wa=0,Xs=e):Wa=0,Pa(0)}}function cp(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ca(t)))}function _r(){return rp(),lp(),sp(),up()}function up(){if(We!==5)return!1;var e=Xn,t=Gs;Gs=0;var n=dl(wn),i=S.T,r=G.p;try{G.p=32>n?32:n,S.T=null,n=Qs,Qs=null;var s=Xn,f=wn;if(We=0,na=Xn=null,wn=0,(Ee&6)!==0)throw Error(u(331));var m=Ee;if(Ee|=4,Xf(s.current),Yf(s,s.current,f,n),Ee=m,Pa(0,!1),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(va,s)}catch{}return!0}finally{G.p=r,S.T=i,cp(e,t)}}function dp(e,t,n){t=Ut(n,t),t=Ss(e.stateNode,t,2),e=Ln(e,t,2),e!==null&&(xa(e,2),en(e))}function Ae(e,t,n){if(e.tag===3)dp(e,e,n);else for(;t!==null;){if(t.tag===3){dp(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Qn===null||!Qn.has(i))){e=Ut(n,e),n=ff(2),i=Ln(t,n,2),i!==null&&(pf(n,i,t,e),xa(i,2),en(i));break}}t=t.return}}function Js(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new zv;var r=new Set;i.set(t,r)}else r=i.get(t),r===void 0&&(r=new Set,i.set(t,r));r.has(n)||(Bs=!0,r.add(n),e=Ov.bind(null,e,t,n),t.then(e,e))}function Ov(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,De===e&&(be&n)===n&&(Ve===4||Ve===3&&(be&62914560)===be&&300>wt()-mr?(Ee&2)===0&&ia(e,0):Vs|=n,ta===be&&(ta=0)),en(e)}function fp(e,t){t===0&&(t=ou()),e=li(e,t),e!==null&&(xa(e,t),en(e))}function Cv(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),fp(e,n)}function Dv(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(u(314))}i!==null&&i.delete(t),fp(e,n)}function Mv(e,t){return ll(e,t)}var wr=null,oa=null,Fs=!1,Sr=!1,Is=!1,Kn=0;function en(e){e!==oa&&e.next===null&&(oa===null?wr=oa=e:oa=oa.next=e),Sr=!0,Fs||(Fs=!0,qv())}function Pa(e,t){if(!Is&&Sr){Is=!0;do for(var n=!1,i=wr;i!==null;){if(e!==0){var r=i.pendingLanes;if(r===0)var s=0;else{var f=i.suspendedLanes,m=i.pingedLanes;s=(1<<31-Et(42|e)+1)-1,s&=r&~(f&~m),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,gp(i,s))}else s=be,s=zo(i,i===De?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(s&3)===0||ba(i,s)||(n=!0,gp(i,s));i=i.next}while(n);Is=!1}}function Uv(){pp()}function pp(){Sr=Fs=!1;var e=0;Kn!==0&&Kv()&&(e=Kn);for(var t=wt(),n=null,i=wr;i!==null;){var r=i.next,s=hp(i,t);s===0?(i.next=null,n===null?wr=r:n.next=r,r===null&&(oa=n)):(n=i,(e!==0||(s&3)!==0)&&(Sr=!0)),i=r}We!==0&&We!==5||Pa(e),Kn!==0&&(Kn=0)}function hp(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,r=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var f=31-Et(s),m=1<<f,_=r[f];_===-1?((m&n)===0||(m&i)!==0)&&(r[f]=cg(m,t)):_<=t&&(e.expiredLanes|=m),s&=~m}if(t=De,n=be,n=zo(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Ne===2||Ne===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&sl(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||ba(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&sl(i),dl(n)){case 2:case 8:n=iu;break;case 32:n=So;break;case 268435456:n=au;break;default:n=So}return i=mp.bind(null,e),n=ll(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&sl(i),e.callbackPriority=2,e.callbackNode=null,2}function mp(e,t){if(We!==0&&We!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(_r()&&e.callbackNode!==n)return null;var i=be;return i=zo(e,e===De?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(If(e,i,t),hp(e,wt()),e.callbackNode!=null&&e.callbackNode===n?mp.bind(null,e):null)}function gp(e,t){if(_r())return null;If(e,t,!0)}function qv(){Fv(function(){(Ee&6)!==0?ll(nu,Uv):pp()})}function $s(){if(Kn===0){var e=Qi;e===0&&(e=Eo,Eo<<=1,(Eo&261888)===0&&(Eo=256)),Kn=e}return Kn}function vp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ko(""+e)}function bp(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function Lv(e,t,n,i,r){if(t==="submit"&&n&&n.stateNode===r){var s=vp((r[dt]||null).action),f=i.submitter;f&&(t=(t=f[dt]||null)?vp(t.formAction):f.getAttribute("formAction"),t!==null&&(s=t,f=null));var m=new Mo("action","action",null,i,r);e.push({event:m,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Kn!==0){var _=f?bp(r,f):new FormData(r);vs(n,{pending:!0,data:_,method:r.method,action:s},null,_)}}else typeof s=="function"&&(m.preventDefault(),_=f?bp(r,f):new FormData(r),vs(n,{pending:!0,data:_,method:r.method,action:s},s,_))},currentTarget:r}]})}}for(var Ws=0;Ws<Dl.length;Ws++){var Ps=Dl[Ws],Hv=Ps.toLowerCase(),Bv=Ps[0].toUpperCase()+Ps.slice(1);Zt(Hv,"on"+Bv)}Zt(Ju,"onAnimationEnd"),Zt(Fu,"onAnimationIteration"),Zt(Iu,"onAnimationStart"),Zt("dblclick","onDoubleClick"),Zt("focusin","onFocus"),Zt("focusout","onBlur"),Zt(nv,"onTransitionRun"),Zt(iv,"onTransitionStart"),Zt(av,"onTransitionCancel"),Zt($u,"onTransitionEnd"),Ri("onMouseEnter",["mouseout","mouseover"]),Ri("onMouseLeave",["mouseout","mouseover"]),Ri("onPointerEnter",["pointerout","pointerover"]),Ri("onPointerLeave",["pointerout","pointerover"]),ii("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ii("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ii("onBeforeInput",["compositionend","keypress","textInput","paste"]),ii("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ii("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ii("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var eo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(eo));function xp(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],r=i.event;i=i.listeners;e:{var s=void 0;if(t)for(var f=i.length-1;0<=f;f--){var m=i[f],_=m.instance,k=m.currentTarget;if(m=m.listener,_!==s&&r.isPropagationStopped())break e;s=m,r.currentTarget=k;try{s(r)}catch(q){Lo(q)}r.currentTarget=null,s=_}else for(f=0;f<i.length;f++){if(m=i[f],_=m.instance,k=m.currentTarget,m=m.listener,_!==s&&r.isPropagationStopped())break e;s=m,r.currentTarget=k;try{s(r)}catch(q){Lo(q)}r.currentTarget=null,s=_}}}}function ve(e,t){var n=t[fl];n===void 0&&(n=t[fl]=new Set);var i=e+"__bubble";n.has(i)||(yp(t,e,2,!1),n.add(i))}function ec(e,t,n){var i=0;t&&(i|=4),yp(n,e,i,t)}var Er="_reactListening"+Math.random().toString(36).slice(2);function tc(e){if(!e[Er]){e[Er]=!0,fu.forEach(function(n){n!=="selectionchange"&&(Vv.has(n)||ec(n,!1,e),ec(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Er]||(t[Er]=!0,ec("selectionchange",!1,t))}}function yp(e,t,n,i){switch(Fp(t)){case 2:var r=mb;break;case 8:r=gb;break;default:r=gc}n=r.bind(null,t,n,e),r=void 0,!_l||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),i?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function nc(e,t,n,i,r){var s=i;if((t&1)===0&&(t&2)===0&&i!==null)e:for(;;){if(i===null)return;var f=i.tag;if(f===3||f===4){var m=i.stateNode.containerInfo;if(m===r)break;if(f===4)for(f=i.return;f!==null;){var _=f.tag;if((_===3||_===4)&&f.stateNode.containerInfo===r)return;f=f.return}for(;m!==null;){if(f=zi(m),f===null)return;if(_=f.tag,_===5||_===6||_===26||_===27){i=s=f;continue e}m=m.parentNode}}i=i.return}Eu(function(){var k=s,q=xl(n),V=[];e:{var O=Wu.get(e);if(O!==void 0){var D=Mo,ee=e;switch(e){case"keypress":if(Co(n)===0)break e;case"keydown":case"keyup":D=Dg;break;case"focusin":ee="focus",D=Tl;break;case"focusout":ee="blur",D=Tl;break;case"beforeblur":case"afterblur":D=Tl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":D=zu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":D=wg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":D=qg;break;case Ju:case Fu:case Iu:D=Tg;break;case $u:D=Hg;break;case"scroll":case"scrollend":D=yg;break;case"wheel":D=Vg;break;case"copy":case"cut":case"paste":D=zg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":D=Au;break;case"toggle":case"beforetoggle":D=Gg}var ae=(t&4)!==0,Ce=!ae&&(e==="scroll"||e==="scrollend"),N=ae?O!==null?O+"Capture":null:O;ae=[];for(var E=k,R;E!==null;){var B=E;if(R=B.stateNode,B=B.tag,B!==5&&B!==26&&B!==27||R===null||N===null||(B=wa(E,N),B!=null&&ae.push(to(E,B,R))),Ce)break;E=E.return}0<ae.length&&(O=new D(O,ee,null,n,q),V.push({event:O,listeners:ae}))}}if((t&7)===0){e:{if(O=e==="mouseover"||e==="pointerover",D=e==="mouseout"||e==="pointerout",O&&n!==bl&&(ee=n.relatedTarget||n.fromElement)&&(zi(ee)||ee[ji]))break e;if((D||O)&&(O=q.window===q?q:(O=q.ownerDocument)?O.defaultView||O.parentWindow:window,D?(ee=n.relatedTarget||n.toElement,D=k,ee=ee?zi(ee):null,ee!==null&&(Ce=p(ee),ae=ee.tag,ee!==Ce||ae!==5&&ae!==27&&ae!==6)&&(ee=null)):(D=null,ee=k),D!==ee)){if(ae=zu,B="onMouseLeave",N="onMouseEnter",E="mouse",(e==="pointerout"||e==="pointerover")&&(ae=Au,B="onPointerLeave",N="onPointerEnter",E="pointer"),Ce=D==null?O:_a(D),R=ee==null?O:_a(ee),O=new ae(B,E+"leave",D,n,q),O.target=Ce,O.relatedTarget=R,B=null,zi(q)===k&&(ae=new ae(N,E+"enter",ee,n,q),ae.target=R,ae.relatedTarget=Ce,B=ae),Ce=B,D&&ee)t:{for(ae=Yv,N=D,E=ee,R=0,B=N;B;B=ae(B))R++;B=0;for(var ie=E;ie;ie=ae(ie))B++;for(;0<R-B;)N=ae(N),R--;for(;0<B-R;)E=ae(E),B--;for(;R--;){if(N===E||E!==null&&N===E.alternate){ae=N;break t}N=ae(N),E=ae(E)}ae=null}else ae=null;D!==null&&_p(V,O,D,ae,!1),ee!==null&&Ce!==null&&_p(V,Ce,ee,ae,!0)}}e:{if(O=k?_a(k):window,D=O.nodeName&&O.nodeName.toLowerCase(),D==="select"||D==="input"&&O.type==="file")var we=qu;else if(Mu(O))if(Lu)we=Pg;else{we=$g;var te=Ig}else D=O.nodeName,!D||D.toLowerCase()!=="input"||O.type!=="checkbox"&&O.type!=="radio"?k&&vl(k.elementType)&&(we=qu):we=Wg;if(we&&(we=we(e,k))){Uu(V,we,n,q);break e}te&&te(e,O,k),e==="focusout"&&k&&O.type==="number"&&k.memoizedProps.value!=null&&gl(O,"number",O.value)}switch(te=k?_a(k):window,e){case"focusin":(Mu(te)||te.contentEditable==="true")&&(Ui=te,kl=k,Ra=null);break;case"focusout":Ra=kl=Ui=null;break;case"mousedown":Ol=!0;break;case"contextmenu":case"mouseup":case"dragend":Ol=!1,Zu(V,n,q);break;case"selectionchange":if(tv)break;case"keydown":case"keyup":Zu(V,n,q)}var pe;if(zl)e:{switch(e){case"compositionstart":var xe="onCompositionStart";break e;case"compositionend":xe="onCompositionEnd";break e;case"compositionupdate":xe="onCompositionUpdate";break e}xe=void 0}else Mi?Cu(e,n)&&(xe="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(xe="onCompositionStart");xe&&(Ru&&n.locale!=="ko"&&(Mi||xe!=="onCompositionStart"?xe==="onCompositionEnd"&&Mi&&(pe=Tu()):(kn=q,wl="value"in kn?kn.value:kn.textContent,Mi=!0)),te=Tr(k,xe),0<te.length&&(xe=new Nu(xe,e,null,n,q),V.push({event:xe,listeners:te}),pe?xe.data=pe:(pe=Du(n),pe!==null&&(xe.data=pe)))),(pe=Xg?Zg(e,n):Kg(e,n))&&(xe=Tr(k,"onBeforeInput"),0<xe.length&&(te=new Nu("onBeforeInput","beforeinput",null,n,q),V.push({event:te,listeners:xe}),te.data=pe)),Lv(V,e,k,n,q)}xp(V,t)})}function to(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Tr(e,t){for(var n=t+"Capture",i=[];e!==null;){var r=e,s=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||s===null||(r=wa(e,n),r!=null&&i.unshift(to(e,r,s)),r=wa(e,t),r!=null&&i.push(to(e,r,s))),e.tag===3)return i;e=e.return}return[]}function Yv(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _p(e,t,n,i,r){for(var s=t._reactName,f=[];n!==null&&n!==i;){var m=n,_=m.alternate,k=m.stateNode;if(m=m.tag,_!==null&&_===i)break;m!==5&&m!==26&&m!==27||k===null||(_=k,r?(k=wa(n,s),k!=null&&f.unshift(to(n,k,_))):r||(k=wa(n,s),k!=null&&f.push(to(n,k,_)))),n=n.return}f.length!==0&&e.push({event:t,listeners:f})}var Gv=/\r\n?/g,Qv=/\u0000|\uFFFD/g;function wp(e){return(typeof e=="string"?e:""+e).replace(Gv,`
`).replace(Qv,"")}function Sp(e,t){return t=wp(t),wp(e)===t}function Oe(e,t,n,i,r,s){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||Oi(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&Oi(e,""+i);break;case"className":Ao(e,"class",i);break;case"tabIndex":Ao(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Ao(e,n,i);break;case"style":wu(e,i,s);break;case"data":if(t!=="object"){Ao(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ko(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(t!=="input"&&Oe(e,t,"name",r.name,r,null),Oe(e,t,"formEncType",r.formEncType,r,null),Oe(e,t,"formMethod",r.formMethod,r,null),Oe(e,t,"formTarget",r.formTarget,r,null)):(Oe(e,t,"encType",r.encType,r,null),Oe(e,t,"method",r.method,r,null),Oe(e,t,"target",r.target,r,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ko(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ln);break;case"onScroll":i!=null&&ve("scroll",e);break;case"onScrollEnd":i!=null&&ve("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(u(61));if(n=i.__html,n!=null){if(r.children!=null)throw Error(u(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=ko(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ve("beforetoggle",e),ve("toggle",e),No(e,"popover",i);break;case"xlinkActuate":rn(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":rn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":rn(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":rn(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":rn(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":rn(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":rn(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":rn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":rn(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":No(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=bg.get(n)||n,No(e,n,i))}}function ic(e,t,n,i,r,s){switch(n){case"style":wu(e,i,s);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(u(61));if(n=i.__html,n!=null){if(r.children!=null)throw Error(u(60));e.innerHTML=n}}break;case"children":typeof i=="string"?Oi(e,i):(typeof i=="number"||typeof i=="bigint")&&Oi(e,""+i);break;case"onScroll":i!=null&&ve("scroll",e);break;case"onScrollEnd":i!=null&&ve("scrollend",e);break;case"onClick":i!=null&&(e.onclick=ln);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!pu.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(r=n.endsWith("Capture"),t=n.slice(2,r?n.length-7:void 0),s=e[dt]||null,s=s!=null?s[n]:null,typeof s=="function"&&e.removeEventListener(t,s,r),typeof i=="function")){typeof s!="function"&&s!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,r);break e}n in e?e[n]=i:i===!0?e.setAttribute(n,""):No(e,n,i)}}}function rt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ve("error",e),ve("load",e);var i=!1,r=!1,s;for(s in n)if(n.hasOwnProperty(s)){var f=n[s];if(f!=null)switch(s){case"src":i=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Oe(e,t,s,f,n,null)}}r&&Oe(e,t,"srcSet",n.srcSet,n,null),i&&Oe(e,t,"src",n.src,n,null);return;case"input":ve("invalid",e);var m=s=f=r=null,_=null,k=null;for(i in n)if(n.hasOwnProperty(i)){var q=n[i];if(q!=null)switch(i){case"name":r=q;break;case"type":f=q;break;case"checked":_=q;break;case"defaultChecked":k=q;break;case"value":s=q;break;case"defaultValue":m=q;break;case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(u(137,t));break;default:Oe(e,t,i,q,n,null)}}bu(e,s,m,_,k,f,r,!1);return;case"select":ve("invalid",e),i=f=s=null;for(r in n)if(n.hasOwnProperty(r)&&(m=n[r],m!=null))switch(r){case"value":s=m;break;case"defaultValue":f=m;break;case"multiple":i=m;default:Oe(e,t,r,m,n,null)}t=s,n=f,e.multiple=!!i,t!=null?ki(e,!!i,t,!1):n!=null&&ki(e,!!i,n,!0);return;case"textarea":ve("invalid",e),s=r=i=null;for(f in n)if(n.hasOwnProperty(f)&&(m=n[f],m!=null))switch(f){case"value":i=m;break;case"defaultValue":r=m;break;case"children":s=m;break;case"dangerouslySetInnerHTML":if(m!=null)throw Error(u(91));break;default:Oe(e,t,f,m,n,null)}yu(e,i,r,s);return;case"option":for(_ in n)n.hasOwnProperty(_)&&(i=n[_],i!=null)&&(_==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Oe(e,t,_,i,n,null));return;case"dialog":ve("beforetoggle",e),ve("toggle",e),ve("cancel",e),ve("close",e);break;case"iframe":case"object":ve("load",e);break;case"video":case"audio":for(i=0;i<eo.length;i++)ve(eo[i],e);break;case"image":ve("error",e),ve("load",e);break;case"details":ve("toggle",e);break;case"embed":case"source":case"link":ve("error",e),ve("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(k in n)if(n.hasOwnProperty(k)&&(i=n[k],i!=null))switch(k){case"children":case"dangerouslySetInnerHTML":throw Error(u(137,t));default:Oe(e,t,k,i,n,null)}return;default:if(vl(t)){for(q in n)n.hasOwnProperty(q)&&(i=n[q],i!==void 0&&ic(e,t,q,i,n,void 0));return}}for(m in n)n.hasOwnProperty(m)&&(i=n[m],i!=null&&Oe(e,t,m,i,n,null))}function Xv(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,s=null,f=null,m=null,_=null,k=null,q=null;for(D in n){var V=n[D];if(n.hasOwnProperty(D)&&V!=null)switch(D){case"checked":break;case"value":break;case"defaultValue":_=V;default:i.hasOwnProperty(D)||Oe(e,t,D,null,i,V)}}for(var O in i){var D=i[O];if(V=n[O],i.hasOwnProperty(O)&&(D!=null||V!=null))switch(O){case"type":s=D;break;case"name":r=D;break;case"checked":k=D;break;case"defaultChecked":q=D;break;case"value":f=D;break;case"defaultValue":m=D;break;case"children":case"dangerouslySetInnerHTML":if(D!=null)throw Error(u(137,t));break;default:D!==V&&Oe(e,t,O,D,i,V)}}ml(e,f,m,_,k,q,s,r);return;case"select":D=f=m=O=null;for(s in n)if(_=n[s],n.hasOwnProperty(s)&&_!=null)switch(s){case"value":break;case"multiple":D=_;default:i.hasOwnProperty(s)||Oe(e,t,s,null,i,_)}for(r in i)if(s=i[r],_=n[r],i.hasOwnProperty(r)&&(s!=null||_!=null))switch(r){case"value":O=s;break;case"defaultValue":m=s;break;case"multiple":f=s;default:s!==_&&Oe(e,t,r,s,i,_)}t=m,n=f,i=D,O!=null?ki(e,!!n,O,!1):!!i!=!!n&&(t!=null?ki(e,!!n,t,!0):ki(e,!!n,n?[]:"",!1));return;case"textarea":D=O=null;for(m in n)if(r=n[m],n.hasOwnProperty(m)&&r!=null&&!i.hasOwnProperty(m))switch(m){case"value":break;case"children":break;default:Oe(e,t,m,null,i,r)}for(f in i)if(r=i[f],s=n[f],i.hasOwnProperty(f)&&(r!=null||s!=null))switch(f){case"value":O=r;break;case"defaultValue":D=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(u(91));break;default:r!==s&&Oe(e,t,f,r,i,s)}xu(e,O,D);return;case"option":for(var ee in n)O=n[ee],n.hasOwnProperty(ee)&&O!=null&&!i.hasOwnProperty(ee)&&(ee==="selected"?e.selected=!1:Oe(e,t,ee,null,i,O));for(_ in i)O=i[_],D=n[_],i.hasOwnProperty(_)&&O!==D&&(O!=null||D!=null)&&(_==="selected"?e.selected=O&&typeof O!="function"&&typeof O!="symbol":Oe(e,t,_,O,i,D));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ae in n)O=n[ae],n.hasOwnProperty(ae)&&O!=null&&!i.hasOwnProperty(ae)&&Oe(e,t,ae,null,i,O);for(k in i)if(O=i[k],D=n[k],i.hasOwnProperty(k)&&O!==D&&(O!=null||D!=null))switch(k){case"children":case"dangerouslySetInnerHTML":if(O!=null)throw Error(u(137,t));break;default:Oe(e,t,k,O,i,D)}return;default:if(vl(t)){for(var Ce in n)O=n[Ce],n.hasOwnProperty(Ce)&&O!==void 0&&!i.hasOwnProperty(Ce)&&ic(e,t,Ce,void 0,i,O);for(q in i)O=i[q],D=n[q],!i.hasOwnProperty(q)||O===D||O===void 0&&D===void 0||ic(e,t,q,O,i,D);return}}for(var N in n)O=n[N],n.hasOwnProperty(N)&&O!=null&&!i.hasOwnProperty(N)&&Oe(e,t,N,null,i,O);for(V in i)O=i[V],D=n[V],!i.hasOwnProperty(V)||O===D||O==null&&D==null||Oe(e,t,V,O,i,D)}function Ep(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Zv(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var r=n[i],s=r.transferSize,f=r.initiatorType,m=r.duration;if(s&&m&&Ep(f)){for(f=0,m=r.responseEnd,i+=1;i<n.length;i++){var _=n[i],k=_.startTime;if(k>m)break;var q=_.transferSize,V=_.initiatorType;q&&Ep(V)&&(_=_.responseEnd,f+=q*(_<m?1:(m-k)/(_-k)))}if(--i,t+=8*(s+f)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ac=null,oc=null;function jr(e){return e.nodeType===9?e:e.ownerDocument}function Tp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function jp(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function rc(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var lc=null;function Kv(){var e=window.event;return e&&e.type==="popstate"?e===lc?!1:(lc=e,!0):(lc=null,!1)}var zp=typeof setTimeout=="function"?setTimeout:void 0,Jv=typeof clearTimeout=="function"?clearTimeout:void 0,Np=typeof Promise=="function"?Promise:void 0,Fv=typeof queueMicrotask=="function"?queueMicrotask:typeof Np<"u"?function(e){return Np.resolve(null).then(e).catch(Iv)}:zp;function Iv(e){setTimeout(function(){throw e})}function Jn(e){return e==="head"}function Ap(e,t){var n=t,i=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(r),ca(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")no(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,no(n);for(var s=n.firstChild;s;){var f=s.nextSibling,m=s.nodeName;s[ya]||m==="SCRIPT"||m==="STYLE"||m==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=f}}else n==="body"&&no(e.ownerDocument.body);n=r}while(n);ca(t)}function Rp(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function sc(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":sc(n),pl(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function $v(e,t,n,i){for(;e.nodeType===1;){var r=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[ya])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=Vt(e.nextSibling),e===null)break}return null}function Wv(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Vt(e.nextSibling),e===null))return null;return e}function kp(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Vt(e.nextSibling),e===null))return null;return e}function cc(e){return e.data==="$?"||e.data==="$~"}function uc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Pv(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Vt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var dc=null;function Op(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Vt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Cp(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Dp(e,t,n){switch(t=jr(n),e){case"html":if(e=t.documentElement,!e)throw Error(u(452));return e;case"head":if(e=t.head,!e)throw Error(u(453));return e;case"body":if(e=t.body,!e)throw Error(u(454));return e;default:throw Error(u(451))}}function no(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);pl(e)}var Yt=new Map,Mp=new Set;function zr(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Sn=G.d;G.d={f:eb,r:tb,D:nb,C:ib,L:ab,m:ob,X:lb,S:rb,M:sb};function eb(){var e=Sn.f(),t=br();return e||t}function tb(e){var t=Ni(e);t!==null&&t.tag===5&&t.type==="form"?$d(t):Sn.r(e)}var ra=typeof document>"u"?null:document;function Up(e,t,n){var i=ra;if(i&&typeof t=="string"&&t){var r=Dt(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof n=="string"&&(r+='[crossorigin="'+n+'"]'),Mp.has(r)||(Mp.add(r),e={rel:e,crossOrigin:n,href:t},i.querySelector(r)===null&&(t=i.createElement("link"),rt(t,"link",e),et(t),i.head.appendChild(t)))}}function nb(e){Sn.D(e),Up("dns-prefetch",e,null)}function ib(e,t){Sn.C(e,t),Up("preconnect",e,t)}function ab(e,t,n){Sn.L(e,t,n);var i=ra;if(i&&e&&t){var r='link[rel="preload"][as="'+Dt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(r+='[imagesrcset="'+Dt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(r+='[imagesizes="'+Dt(n.imageSizes)+'"]')):r+='[href="'+Dt(e)+'"]';var s=r;switch(t){case"style":s=la(e);break;case"script":s=sa(e)}Yt.has(s)||(e=y({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Yt.set(s,e),i.querySelector(r)!==null||t==="style"&&i.querySelector(io(s))||t==="script"&&i.querySelector(ao(s))||(t=i.createElement("link"),rt(t,"link",e),et(t),i.head.appendChild(t)))}}function ob(e,t){Sn.m(e,t);var n=ra;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+Dt(i)+'"][href="'+Dt(e)+'"]',s=r;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=sa(e)}if(!Yt.has(s)&&(e=y({rel:"modulepreload",href:e},t),Yt.set(s,e),n.querySelector(r)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ao(s)))return}i=n.createElement("link"),rt(i,"link",e),et(i),n.head.appendChild(i)}}}function rb(e,t,n){Sn.S(e,t,n);var i=ra;if(i&&e){var r=Ai(i).hoistableStyles,s=la(e);t=t||"default";var f=r.get(s);if(!f){var m={loading:0,preload:null};if(f=i.querySelector(io(s)))m.loading=5;else{e=y({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Yt.get(s))&&fc(e,n);var _=f=i.createElement("link");et(_),rt(_,"link",e),_._p=new Promise(function(k,q){_.onload=k,_.onerror=q}),_.addEventListener("load",function(){m.loading|=1}),_.addEventListener("error",function(){m.loading|=2}),m.loading|=4,Nr(f,t,i)}f={type:"stylesheet",instance:f,count:1,state:m},r.set(s,f)}}}function lb(e,t){Sn.X(e,t);var n=ra;if(n&&e){var i=Ai(n).hoistableScripts,r=sa(e),s=i.get(r);s||(s=n.querySelector(ao(r)),s||(e=y({src:e,async:!0},t),(t=Yt.get(r))&&pc(e,t),s=n.createElement("script"),et(s),rt(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(r,s))}}function sb(e,t){Sn.M(e,t);var n=ra;if(n&&e){var i=Ai(n).hoistableScripts,r=sa(e),s=i.get(r);s||(s=n.querySelector(ao(r)),s||(e=y({src:e,async:!0,type:"module"},t),(t=Yt.get(r))&&pc(e,t),s=n.createElement("script"),et(s),rt(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(r,s))}}function qp(e,t,n,i){var r=(r=ne.current)?zr(r):null;if(!r)throw Error(u(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=la(n.href),n=Ai(r).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=la(n.href);var s=Ai(r).hoistableStyles,f=s.get(e);if(f||(r=r.ownerDocument||r,f={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,f),(s=r.querySelector(io(e)))&&!s._p&&(f.instance=s,f.state.loading=5),Yt.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Yt.set(e,n),s||cb(r,e,n,f.state))),t&&i===null)throw Error(u(528,""));return f}if(t&&i!==null)throw Error(u(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=sa(n),n=Ai(r).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(u(444,e))}}function la(e){return'href="'+Dt(e)+'"'}function io(e){return'link[rel="stylesheet"]['+e+"]"}function Lp(e){return y({},e,{"data-precedence":e.precedence,precedence:null})}function cb(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),rt(t,"link",n),et(t),e.head.appendChild(t))}function sa(e){return'[src="'+Dt(e)+'"]'}function ao(e){return"script[async]"+e}function Hp(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Dt(n.href)+'"]');if(i)return t.instance=i,et(i),i;var r=y({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),et(i),rt(i,"style",r),Nr(i,n.precedence,e),t.instance=i;case"stylesheet":r=la(n.href);var s=e.querySelector(io(r));if(s)return t.state.loading|=4,t.instance=s,et(s),s;i=Lp(n),(r=Yt.get(r))&&fc(i,r),s=(e.ownerDocument||e).createElement("link"),et(s);var f=s;return f._p=new Promise(function(m,_){f.onload=m,f.onerror=_}),rt(s,"link",i),t.state.loading|=4,Nr(s,n.precedence,e),t.instance=s;case"script":return s=sa(n.src),(r=e.querySelector(ao(s)))?(t.instance=r,et(r),r):(i=n,(r=Yt.get(s))&&(i=y({},n),pc(i,r)),e=e.ownerDocument||e,r=e.createElement("script"),et(r),rt(r,"link",i),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(u(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Nr(i,n.precedence,e));return t.instance}function Nr(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=i.length?i[i.length-1]:null,s=r,f=0;f<i.length;f++){var m=i[f];if(m.dataset.precedence===t)s=m;else if(s!==r)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function fc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function pc(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ar=null;function Bp(e,t,n){if(Ar===null){var i=new Map,r=Ar=new Map;r.set(n,i)}else r=Ar,i=r.get(n),i||(i=new Map,r.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),r=0;r<n.length;r++){var s=n[r];if(!(s[ya]||s[nt]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var f=s.getAttribute(t)||"";f=e+f;var m=i.get(f);m?m.push(s):i.set(f,[s])}}return i}function Vp(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function ub(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Yp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function db(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var r=la(i.href),s=t.querySelector(io(r));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Rr.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=s,et(s);return}s=t.ownerDocument||t,i=Lp(i),(r=Yt.get(r))&&fc(i,r),s=s.createElement("link"),et(s);var f=s;f._p=new Promise(function(m,_){f.onload=m,f.onerror=_}),rt(s,"link",i),n.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Rr.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var hc=0;function fb(e,t){return e.stylesheets&&e.count===0&&Or(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Or(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&hc===0&&(hc=62500*Zv());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Or(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>hc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(r)}}:null}function Rr(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Or(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var kr=null;function Or(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,kr=new Map,t.forEach(pb,e),kr=null,Rr.call(e))}function pb(e,t){if(!(t.state.loading&4)){var n=kr.get(e);if(n)var i=n.get(null);else{n=new Map,kr.set(e,n);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<r.length;s++){var f=r[s];(f.nodeName==="LINK"||f.getAttribute("media")!=="not all")&&(n.set(f.dataset.precedence,f),i=f)}i&&n.set(null,i)}r=t.instance,f=r.getAttribute("data-precedence"),s=n.get(f)||i,s===i&&n.set(null,r),n.set(f,r),this.count++,i=Rr.bind(this),r.addEventListener("load",i),r.addEventListener("error",i),s?s.parentNode.insertBefore(r,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var oo={$$typeof:Y,Provider:null,Consumer:null,_currentValue:J,_currentValue2:J,_threadCount:0};function hb(e,t,n,i,r,s,f,m,_){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=cl(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=cl(0),this.hiddenUpdates=cl(null),this.identifierPrefix=i,this.onUncaughtError=r,this.onCaughtError=s,this.onRecoverableError=f,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=_,this.incompleteTransitions=new Map}function Gp(e,t,n,i,r,s,f,m,_,k,q,V){return e=new hb(e,t,n,f,_,k,q,V,m),t=1,s===!0&&(t|=24),s=jt(3,null,null,t),e.current=s,s.stateNode=e,t=Kl(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:t},$l(s),e}function Qp(e){return e?(e=Hi,e):Hi}function Xp(e,t,n,i,r,s){r=Qp(r),i.context===null?i.context=r:i.pendingContext=r,i=qn(t),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=Ln(e,i,t),n!==null&&(vt(n,e,t),qa(n,e,t))}function Zp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function mc(e,t){Zp(e,t),(e=e.alternate)&&Zp(e,t)}function Kp(e){if(e.tag===13||e.tag===31){var t=li(e,67108864);t!==null&&vt(t,e,67108864),mc(e,67108864)}}function Jp(e){if(e.tag===13||e.tag===31){var t=kt();t=ul(t);var n=li(e,t);n!==null&&vt(n,e,t),mc(e,t)}}var Cr=!0;function mb(e,t,n,i){var r=S.T;S.T=null;var s=G.p;try{G.p=2,gc(e,t,n,i)}finally{G.p=s,S.T=r}}function gb(e,t,n,i){var r=S.T;S.T=null;var s=G.p;try{G.p=8,gc(e,t,n,i)}finally{G.p=s,S.T=r}}function gc(e,t,n,i){if(Cr){var r=vc(i);if(r===null)nc(e,t,i,Dr,n),Ip(e,i);else if(bb(r,e,t,n,i))i.stopPropagation();else if(Ip(e,i),t&4&&-1<vb.indexOf(e)){for(;r!==null;){var s=Ni(r);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var f=ni(s.pendingLanes);if(f!==0){var m=s;for(m.pendingLanes|=2,m.entangledLanes|=2;f;){var _=1<<31-Et(f);m.entanglements[1]|=_,f&=~_}en(s),(Ee&6)===0&&(gr=wt()+500,Pa(0))}}break;case 31:case 13:m=li(s,2),m!==null&&vt(m,s,2),br(),mc(s,2)}if(s=vc(i),s===null&&nc(e,t,i,Dr,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else nc(e,t,i,null,n)}}function vc(e){return e=xl(e),bc(e)}var Dr=null;function bc(e){if(Dr=null,e=zi(e),e!==null){var t=p(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=h(t),e!==null)return e;e=null}else if(n===31){if(e=g(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Dr=e,null}function Fp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ng()){case nu:return 2;case iu:return 8;case So:case ig:return 32;case au:return 268435456;default:return 32}default:return 32}}var xc=!1,Fn=null,In=null,$n=null,ro=new Map,lo=new Map,Wn=[],vb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ip(e,t){switch(e){case"focusin":case"focusout":Fn=null;break;case"dragenter":case"dragleave":In=null;break;case"mouseover":case"mouseout":$n=null;break;case"pointerover":case"pointerout":ro.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":lo.delete(t.pointerId)}}function so(e,t,n,i,r,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},t!==null&&(t=Ni(t),t!==null&&Kp(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function bb(e,t,n,i,r){switch(t){case"focusin":return Fn=so(Fn,e,t,n,i,r),!0;case"dragenter":return In=so(In,e,t,n,i,r),!0;case"mouseover":return $n=so($n,e,t,n,i,r),!0;case"pointerover":var s=r.pointerId;return ro.set(s,so(ro.get(s)||null,e,t,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,lo.set(s,so(lo.get(s)||null,e,t,n,i,r)),!0}return!1}function $p(e){var t=zi(e.target);if(t!==null){var n=p(t);if(n!==null){if(t=n.tag,t===13){if(t=h(n),t!==null){e.blockedOn=t,uu(e.priority,function(){Jp(n)});return}}else if(t===31){if(t=g(n),t!==null){e.blockedOn=t,uu(e.priority,function(){Jp(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Mr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=vc(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);bl=i,n.target.dispatchEvent(i),bl=null}else return t=Ni(n),t!==null&&Kp(t),e.blockedOn=n,!1;t.shift()}return!0}function Wp(e,t,n){Mr(e)&&n.delete(t)}function xb(){xc=!1,Fn!==null&&Mr(Fn)&&(Fn=null),In!==null&&Mr(In)&&(In=null),$n!==null&&Mr($n)&&($n=null),ro.forEach(Wp),lo.forEach(Wp)}function Ur(e,t){e.blockedOn===t&&(e.blockedOn=null,xc||(xc=!0,a.unstable_scheduleCallback(a.unstable_NormalPriority,xb)))}var qr=null;function Pp(e){qr!==e&&(qr=e,a.unstable_scheduleCallback(a.unstable_NormalPriority,function(){qr===e&&(qr=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],r=e[t+2];if(typeof i!="function"){if(bc(i||n)===null)continue;break}var s=Ni(n);s!==null&&(e.splice(t,3),t-=3,vs(s,{pending:!0,data:r,method:n.method,action:i},i,r))}}))}function ca(e){function t(_){return Ur(_,e)}Fn!==null&&Ur(Fn,e),In!==null&&Ur(In,e),$n!==null&&Ur($n,e),ro.forEach(t),lo.forEach(t);for(var n=0;n<Wn.length;n++){var i=Wn[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Wn.length&&(n=Wn[0],n.blockedOn===null);)$p(n),n.blockedOn===null&&Wn.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var r=n[i],s=n[i+1],f=r[dt]||null;if(typeof s=="function")f||Pp(n);else if(f){var m=null;if(s&&s.hasAttribute("formAction")){if(r=s,f=s[dt]||null)m=f.formAction;else if(bc(r)!==null)continue}else m=f.action;typeof m=="function"?n[i+1]=m:(n.splice(i,3),i-=3),Pp(n)}}}function eh(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(f){return r=f})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function yc(e){this._internalRoot=e}Lr.prototype.render=yc.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(u(409));var n=t.current,i=kt();Xp(n,i,e,t,null,null)},Lr.prototype.unmount=yc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Xp(e.current,2,null,e,null,null),br(),t[ji]=null}};function Lr(e){this._internalRoot=e}Lr.prototype.unstable_scheduleHydration=function(e){if(e){var t=cu();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Wn.length&&t!==0&&t<Wn[n].priority;n++);Wn.splice(n,0,e),n===0&&$p(e)}};var th=l.version;if(th!=="19.2.3")throw Error(u(527,th,"19.2.3"));G.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(u(188)):(e=Object.keys(e).join(","),Error(u(268,e)));return e=v(t),e=e!==null?b(e):null,e=e===null?null:e.stateNode,e};var yb={bundleType:0,version:"19.2.3",rendererPackageName:"react-dom",currentDispatcherRef:S,reconcilerVersion:"19.2.3"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hr.isDisabled&&Hr.supportsFiber)try{va=Hr.inject(yb),St=Hr}catch{}}return uo.createRoot=function(e,t){if(!d(e))throw Error(u(299));var n=!1,i="",r=sf,s=cf,f=uf;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError)),t=Gp(e,1,!1,null,null,n,i,null,r,s,f,eh),e[ji]=t.current,tc(e),new yc(t)},uo.hydrateRoot=function(e,t,n){if(!d(e))throw Error(u(299));var i=!1,r="",s=sf,f=cf,m=uf,_=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(m=n.onRecoverableError),n.formState!==void 0&&(_=n.formState)),t=Gp(e,1,!0,t,n??null,i,r,_,s,f,m,eh),t.context=Qp(null),n=t.current,i=kt(),i=ul(i),r=qn(i),r.callback=null,Ln(n,r,i),n=i,t.current.lanes=n,xa(t,n),en(t),e[ji]=t.current,tc(e),new Lr(t)},uo.version="19.2.3",uo}var dh;function kb(){if(dh)return Sc.exports;dh=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(l){console.error(l)}}return a(),Sc.exports=Rb(),Sc.exports}var Ob=kb();const Cb=Jh(Ob);var fh="popstate";function Db(a={}){function l(u,d){let{pathname:p,search:h,hash:g}=u.location;return Mc("",{pathname:p,search:h,hash:g},d.state&&d.state.usr||null,d.state&&d.state.key||"default")}function o(u,d){return typeof d=="string"?d:ho(d)}return Ub(l,o,null,a)}function He(a,l){if(a===!1||a===null||typeof a>"u")throw new Error(l)}function Ft(a,l){if(!a){typeof console<"u"&&console.warn(l);try{throw new Error(l)}catch{}}}function Mb(){return Math.random().toString(36).substring(2,10)}function ph(a,l){return{usr:a.state,key:a.key,idx:l}}function Mc(a,l,o=null,u){return{pathname:typeof a=="string"?a:a.pathname,search:"",hash:"",...typeof l=="string"?pa(l):l,state:o,key:l&&l.key||u||Mb()}}function ho({pathname:a="/",search:l="",hash:o=""}){return l&&l!=="?"&&(a+=l.charAt(0)==="?"?l:"?"+l),o&&o!=="#"&&(a+=o.charAt(0)==="#"?o:"#"+o),a}function pa(a){let l={};if(a){let o=a.indexOf("#");o>=0&&(l.hash=a.substring(o),a=a.substring(0,o));let u=a.indexOf("?");u>=0&&(l.search=a.substring(u),a=a.substring(0,u)),a&&(l.pathname=a)}return l}function Ub(a,l,o,u={}){let{window:d=document.defaultView,v5Compat:p=!1}=u,h=d.history,g="POP",x=null,v=b();v==null&&(v=0,h.replaceState({...h.state,idx:v},""));function b(){return(h.state||{idx:null}).idx}function y(){g="POP";let j=b(),Q=j==null?null:j-v;v=j,x&&x({action:g,location:C.location,delta:Q})}function U(j,Q){g="PUSH";let z=Mc(C.location,j,Q);v=b()+1;let Y=ph(z,v),X=C.createHref(z);try{h.pushState(Y,"",X)}catch(W){if(W instanceof DOMException&&W.name==="DataCloneError")throw W;d.location.assign(X)}p&&x&&x({action:g,location:C.location,delta:1})}function H(j,Q){g="REPLACE";let z=Mc(C.location,j,Q);v=b();let Y=ph(z,v),X=C.createHref(z);h.replaceState(Y,"",X),p&&x&&x({action:g,location:C.location,delta:0})}function A(j){return qb(j)}let C={get action(){return g},get location(){return a(d,h)},listen(j){if(x)throw new Error("A history only accepts one active listener");return d.addEventListener(fh,y),x=j,()=>{d.removeEventListener(fh,y),x=null}},createHref(j){return l(d,j)},createURL:A,encodeLocation(j){let Q=A(j);return{pathname:Q.pathname,search:Q.search,hash:Q.hash}},push:U,replace:H,go(j){return h.go(j)}};return C}function qb(a,l=!1){let o="http://localhost";typeof window<"u"&&(o=window.location.origin!=="null"?window.location.origin:window.location.href),He(o,"No window.location.(origin|href) available to create URL");let u=typeof a=="string"?a:ho(a);return u=u.replace(/ $/,"%20"),!l&&u.startsWith("//")&&(u=o+u),new URL(u,o)}function Fh(a,l,o="/"){return Lb(a,l,o,!1)}function Lb(a,l,o,u){let d=typeof l=="string"?pa(l):l,p=Nn(d.pathname||"/",o);if(p==null)return null;let h=Ih(a);Hb(h);let g=null;for(let x=0;g==null&&x<h.length;++x){let v=Ib(p);g=Jb(h[x],v,u)}return g}function Ih(a,l=[],o=[],u="",d=!1){let p=(h,g,x=d,v)=>{let b={relativePath:v===void 0?h.path||"":v,caseSensitive:h.caseSensitive===!0,childrenIndex:g,route:h};if(b.relativePath.startsWith("/")){if(!b.relativePath.startsWith(u)&&x)return;He(b.relativePath.startsWith(u),`Absolute route path "${b.relativePath}" nested under path "${u}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),b.relativePath=b.relativePath.slice(u.length)}let y=zn([u,b.relativePath]),U=o.concat(b);h.children&&h.children.length>0&&(He(h.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${y}".`),Ih(h.children,l,U,y,x)),!(h.path==null&&!h.index)&&l.push({path:y,score:Zb(y,h.index),routesMeta:U})};return a.forEach((h,g)=>{if(h.path===""||!h.path?.includes("?"))p(h,g);else for(let x of $h(h.path))p(h,g,!0,x)}),l}function $h(a){let l=a.split("/");if(l.length===0)return[];let[o,...u]=l,d=o.endsWith("?"),p=o.replace(/\?$/,"");if(u.length===0)return d?[p,""]:[p];let h=$h(u.join("/")),g=[];return g.push(...h.map(x=>x===""?p:[p,x].join("/"))),d&&g.push(...h),g.map(x=>a.startsWith("/")&&x===""?"/":x)}function Hb(a){a.sort((l,o)=>l.score!==o.score?o.score-l.score:Kb(l.routesMeta.map(u=>u.childrenIndex),o.routesMeta.map(u=>u.childrenIndex)))}var Bb=/^:[\w-]+$/,Vb=3,Yb=2,Gb=1,Qb=10,Xb=-2,hh=a=>a==="*";function Zb(a,l){let o=a.split("/"),u=o.length;return o.some(hh)&&(u+=Xb),l&&(u+=Yb),o.filter(d=>!hh(d)).reduce((d,p)=>d+(Bb.test(p)?Vb:p===""?Gb:Qb),u)}function Kb(a,l){return a.length===l.length&&a.slice(0,-1).every((u,d)=>u===l[d])?a[a.length-1]-l[l.length-1]:0}function Jb(a,l,o=!1){let{routesMeta:u}=a,d={},p="/",h=[];for(let g=0;g<u.length;++g){let x=u[g],v=g===u.length-1,b=p==="/"?l:l.slice(p.length)||"/",y=Jr({path:x.relativePath,caseSensitive:x.caseSensitive,end:v},b),U=x.route;if(!y&&v&&o&&!u[u.length-1].route.index&&(y=Jr({path:x.relativePath,caseSensitive:x.caseSensitive,end:!1},b)),!y)return null;Object.assign(d,y.params),h.push({params:d,pathname:zn([p,y.pathname]),pathnameBase:ex(zn([p,y.pathnameBase])),route:U}),y.pathnameBase!=="/"&&(p=zn([p,y.pathnameBase]))}return h}function Jr(a,l){typeof a=="string"&&(a={path:a,caseSensitive:!1,end:!0});let[o,u]=Fb(a.path,a.caseSensitive,a.end),d=l.match(o);if(!d)return null;let p=d[0],h=p.replace(/(.)\/+$/,"$1"),g=d.slice(1);return{params:u.reduce((v,{paramName:b,isOptional:y},U)=>{if(b==="*"){let A=g[U]||"";h=p.slice(0,p.length-A.length).replace(/(.)\/+$/,"$1")}const H=g[U];return y&&!H?v[b]=void 0:v[b]=(H||"").replace(/%2F/g,"/"),v},{}),pathname:p,pathnameBase:h,pattern:a}}function Fb(a,l=!1,o=!0){Ft(a==="*"||!a.endsWith("*")||a.endsWith("/*"),`Route path "${a}" will be treated as if it were "${a.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${a.replace(/\*$/,"/*")}".`);let u=[],d="^"+a.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(h,g,x)=>(u.push({paramName:g,isOptional:x!=null}),x?"/?([^\\/]+)?":"/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return a.endsWith("*")?(u.push({paramName:"*"}),d+=a==="*"||a==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):o?d+="\\/*$":a!==""&&a!=="/"&&(d+="(?:(?=\\/|$))"),[new RegExp(d,l?void 0:"i"),u]}function Ib(a){try{return a.split("/").map(l=>decodeURIComponent(l).replace(/\//g,"%2F")).join("/")}catch(l){return Ft(!1,`The URL path "${a}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${l}).`),a}}function Nn(a,l){if(l==="/")return a;if(!a.toLowerCase().startsWith(l.toLowerCase()))return null;let o=l.endsWith("/")?l.length-1:l.length,u=a.charAt(o);return u&&u!=="/"?null:a.slice(o)||"/"}var $b=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;function Wb(a,l="/"){let{pathname:o,search:u="",hash:d=""}=typeof a=="string"?pa(a):a,p;return o?(o=o.replace(/\/\/+/g,"/"),o.startsWith("/")?p=mh(o.substring(1),"/"):p=mh(o,l)):p=l,{pathname:p,search:tx(u),hash:nx(d)}}function mh(a,l){let o=l.replace(/\/+$/,"").split("/");return a.split("/").forEach(d=>{d===".."?o.length>1&&o.pop():d!=="."&&o.push(d)}),o.length>1?o.join("/"):"/"}function zc(a,l,o,u){return`Cannot include a '${a}' character in a manually specified \`to.${l}\` field [${JSON.stringify(u)}].  Please separate it out to the \`to.${o}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Pb(a){return a.filter((l,o)=>o===0||l.route.path&&l.route.path.length>0)}function Qc(a){let l=Pb(a);return l.map((o,u)=>u===l.length-1?o.pathname:o.pathnameBase)}function Xc(a,l,o,u=!1){let d;typeof a=="string"?d=pa(a):(d={...a},He(!d.pathname||!d.pathname.includes("?"),zc("?","pathname","search",d)),He(!d.pathname||!d.pathname.includes("#"),zc("#","pathname","hash",d)),He(!d.search||!d.search.includes("#"),zc("#","search","hash",d)));let p=a===""||d.pathname==="",h=p?"/":d.pathname,g;if(h==null)g=o;else{let y=l.length-1;if(!u&&h.startsWith("..")){let U=h.split("/");for(;U[0]==="..";)U.shift(),y-=1;d.pathname=U.join("/")}g=y>=0?l[y]:"/"}let x=Wb(d,g),v=h&&h!=="/"&&h.endsWith("/"),b=(p||h===".")&&o.endsWith("/");return!x.pathname.endsWith("/")&&(v||b)&&(x.pathname+="/"),x}var zn=a=>a.join("/").replace(/\/\/+/g,"/"),ex=a=>a.replace(/\/+$/,"").replace(/^\/*/,"/"),tx=a=>!a||a==="?"?"":a.startsWith("?")?a:"?"+a,nx=a=>!a||a==="#"?"":a.startsWith("#")?a:"#"+a,ix=class{constructor(a,l,o,u=!1){this.status=a,this.statusText=l||"",this.internal=u,o instanceof Error?(this.data=o.toString(),this.error=o):this.data=o}};function ax(a){return a!=null&&typeof a.status=="number"&&typeof a.statusText=="string"&&typeof a.internal=="boolean"&&"data"in a}function ox(a){return a.map(l=>l.route.path).filter(Boolean).join("/").replace(/\/\/*/g,"/")||"/"}var Wh=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";function Ph(a,l){let o=a;if(typeof o!="string"||!$b.test(o))return{absoluteURL:void 0,isExternal:!1,to:o};let u=o,d=!1;if(Wh)try{let p=new URL(window.location.href),h=o.startsWith("//")?new URL(p.protocol+o):new URL(o),g=Nn(h.pathname,l);h.origin===p.origin&&g!=null?o=g+h.search+h.hash:d=!0}catch{Ft(!1,`<Link to="${o}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:u,isExternal:d,to:o}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var em=["POST","PUT","PATCH","DELETE"];new Set(em);var rx=["GET",...em];new Set(rx);var ha=T.createContext(null);ha.displayName="DataRouter";var Wr=T.createContext(null);Wr.displayName="DataRouterState";var lx=T.createContext(!1),tm=T.createContext({isTransitioning:!1});tm.displayName="ViewTransition";var sx=T.createContext(new Map);sx.displayName="Fetchers";var cx=T.createContext(null);cx.displayName="Await";var Ot=T.createContext(null);Ot.displayName="Navigation";var mo=T.createContext(null);mo.displayName="Location";var an=T.createContext({outlet:null,matches:[],isDataRoute:!1});an.displayName="Route";var Zc=T.createContext(null);Zc.displayName="RouteError";var nm="REACT_ROUTER_ERROR",ux="REDIRECT",dx="ROUTE_ERROR_RESPONSE";function fx(a){if(a.startsWith(`${nm}:${ux}:{`))try{let l=JSON.parse(a.slice(28));if(typeof l=="object"&&l&&typeof l.status=="number"&&typeof l.statusText=="string"&&typeof l.location=="string"&&typeof l.reloadDocument=="boolean"&&typeof l.replace=="boolean")return l}catch{}}function px(a){if(a.startsWith(`${nm}:${dx}:{`))try{let l=JSON.parse(a.slice(40));if(typeof l=="object"&&l&&typeof l.status=="number"&&typeof l.statusText=="string")return new ix(l.status,l.statusText,l.data)}catch{}}function hx(a,{relative:l}={}){He(ma(),"useHref() may be used only in the context of a <Router> component.");let{basename:o,navigator:u}=T.useContext(Ot),{hash:d,pathname:p,search:h}=vo(a,{relative:l}),g=p;return o!=="/"&&(g=p==="/"?o:zn([o,p])),u.createHref({pathname:g,search:h,hash:d})}function ma(){return T.useContext(mo)!=null}function on(){return He(ma(),"useLocation() may be used only in the context of a <Router> component."),T.useContext(mo).location}var im="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function am(a){T.useContext(Ot).static||T.useLayoutEffect(a)}function go(){let{isDataRoute:a}=T.useContext(an);return a?zx():mx()}function mx(){He(ma(),"useNavigate() may be used only in the context of a <Router> component.");let a=T.useContext(ha),{basename:l,navigator:o}=T.useContext(Ot),{matches:u}=T.useContext(an),{pathname:d}=on(),p=JSON.stringify(Qc(u)),h=T.useRef(!1);return am(()=>{h.current=!0}),T.useCallback((x,v={})=>{if(Ft(h.current,im),!h.current)return;if(typeof x=="number"){o.go(x);return}let b=Xc(x,JSON.parse(p),d,v.relative==="path");a==null&&l!=="/"&&(b.pathname=b.pathname==="/"?l:zn([l,b.pathname])),(v.replace?o.replace:o.push)(b,v.state,v)},[l,o,p,d,a])}T.createContext(null);function vo(a,{relative:l}={}){let{matches:o}=T.useContext(an),{pathname:u}=on(),d=JSON.stringify(Qc(o));return T.useMemo(()=>Xc(a,JSON.parse(d),u,l==="path"),[a,d,u,l])}function gx(a,l){return om(a,l)}function om(a,l,o,u,d){He(ma(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:p}=T.useContext(Ot),{matches:h}=T.useContext(an),g=h[h.length-1],x=g?g.params:{},v=g?g.pathname:"/",b=g?g.pathnameBase:"/",y=g&&g.route;{let z=y&&y.path||"";lm(v,!y||z.endsWith("*")||z.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${v}" (under <Route path="${z}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${z}"> to <Route path="${z==="/"?"*":`${z}/*`}">.`)}let U=on(),H;if(l){let z=typeof l=="string"?pa(l):l;He(b==="/"||z.pathname?.startsWith(b),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${b}" but pathname "${z.pathname}" was given in the \`location\` prop.`),H=z}else H=U;let A=H.pathname||"/",C=A;if(b!=="/"){let z=b.replace(/^\//,"").split("/");C="/"+A.replace(/^\//,"").split("/").slice(z.length).join("/")}let j=Fh(a,{pathname:C});Ft(y||j!=null,`No routes matched location "${H.pathname}${H.search}${H.hash}" `),Ft(j==null||j[j.length-1].route.element!==void 0||j[j.length-1].route.Component!==void 0||j[j.length-1].route.lazy!==void 0,`Matched leaf route at location "${H.pathname}${H.search}${H.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let Q=_x(j&&j.map(z=>Object.assign({},z,{params:Object.assign({},x,z.params),pathname:zn([b,p.encodeLocation?p.encodeLocation(z.pathname.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:z.pathname]),pathnameBase:z.pathnameBase==="/"?b:zn([b,p.encodeLocation?p.encodeLocation(z.pathnameBase.replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:z.pathnameBase])})),h,o,u,d);return l&&Q?T.createElement(mo.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",...H},navigationType:"POP"}},Q):Q}function vx(){let a=jx(),l=ax(a)?`${a.status} ${a.statusText}`:a instanceof Error?a.message:JSON.stringify(a),o=a instanceof Error?a.stack:null,u="rgba(200,200,200, 0.5)",d={padding:"0.5rem",backgroundColor:u},p={padding:"2px 4px",backgroundColor:u},h=null;return console.error("Error handled by React Router default ErrorBoundary:",a),h=T.createElement(T.Fragment,null,T.createElement("p",null,"💿 Hey developer 👋"),T.createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",T.createElement("code",{style:p},"ErrorBoundary")," or"," ",T.createElement("code",{style:p},"errorElement")," prop on your route.")),T.createElement(T.Fragment,null,T.createElement("h2",null,"Unexpected Application Error!"),T.createElement("h3",{style:{fontStyle:"italic"}},l),o?T.createElement("pre",{style:d},o):null,h)}var bx=T.createElement(vx,null),rm=class extends T.Component{constructor(a){super(a),this.state={location:a.location,revalidation:a.revalidation,error:a.error}}static getDerivedStateFromError(a){return{error:a}}static getDerivedStateFromProps(a,l){return l.location!==a.location||l.revalidation!=="idle"&&a.revalidation==="idle"?{error:a.error,location:a.location,revalidation:a.revalidation}:{error:a.error!==void 0?a.error:l.error,location:l.location,revalidation:a.revalidation||l.revalidation}}componentDidCatch(a,l){this.props.onError?this.props.onError(a,l):console.error("React Router caught the following error during render",a)}render(){let a=this.state.error;if(this.context&&typeof a=="object"&&a&&"digest"in a&&typeof a.digest=="string"){const o=px(a.digest);o&&(a=o)}let l=a!==void 0?T.createElement(an.Provider,{value:this.props.routeContext},T.createElement(Zc.Provider,{value:a,children:this.props.component})):this.props.children;return this.context?T.createElement(xx,{error:a},l):l}};rm.contextType=lx;var Nc=new WeakMap;function xx({children:a,error:l}){let{basename:o}=T.useContext(Ot);if(typeof l=="object"&&l&&"digest"in l&&typeof l.digest=="string"){let u=fx(l.digest);if(u){let d=Nc.get(l);if(d)throw d;let p=Ph(u.location,o);if(Wh&&!Nc.get(l))if(p.isExternal||u.reloadDocument)window.location.href=p.absoluteURL||p.to;else{const h=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(p.to,{replace:u.replace}));throw Nc.set(l,h),h}return T.createElement("meta",{httpEquiv:"refresh",content:`0;url=${p.absoluteURL||p.to}`})}}return a}function yx({routeContext:a,match:l,children:o}){let u=T.useContext(ha);return u&&u.static&&u.staticContext&&(l.route.errorElement||l.route.ErrorBoundary)&&(u.staticContext._deepestRenderedBoundaryId=l.route.id),T.createElement(an.Provider,{value:a},o)}function _x(a,l=[],o=null,u=null,d=null){if(a==null){if(!o)return null;if(o.errors)a=o.matches;else if(l.length===0&&!o.initialized&&o.matches.length>0)a=o.matches;else return null}let p=a,h=o?.errors;if(h!=null){let b=p.findIndex(y=>y.route.id&&h?.[y.route.id]!==void 0);He(b>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(h).join(",")}`),p=p.slice(0,Math.min(p.length,b+1))}let g=!1,x=-1;if(o)for(let b=0;b<p.length;b++){let y=p[b];if((y.route.HydrateFallback||y.route.hydrateFallbackElement)&&(x=b),y.route.id){let{loaderData:U,errors:H}=o,A=y.route.loader&&!U.hasOwnProperty(y.route.id)&&(!H||H[y.route.id]===void 0);if(y.route.lazy||A){g=!0,x>=0?p=p.slice(0,x+1):p=[p[0]];break}}}let v=o&&u?(b,y)=>{u(b,{location:o.location,params:o.matches?.[0]?.params??{},unstable_pattern:ox(o.matches),errorInfo:y})}:void 0;return p.reduceRight((b,y,U)=>{let H,A=!1,C=null,j=null;o&&(H=h&&y.route.id?h[y.route.id]:void 0,C=y.route.errorElement||bx,g&&(x<0&&U===0?(lm("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),A=!0,j=null):x===U&&(A=!0,j=y.route.hydrateFallbackElement||null)));let Q=l.concat(p.slice(0,U+1)),z=()=>{let Y;return H?Y=C:A?Y=j:y.route.Component?Y=T.createElement(y.route.Component,null):y.route.element?Y=y.route.element:Y=b,T.createElement(yx,{match:y,routeContext:{outlet:b,matches:Q,isDataRoute:o!=null},children:Y})};return o&&(y.route.ErrorBoundary||y.route.errorElement||U===0)?T.createElement(rm,{location:o.location,revalidation:o.revalidation,component:C,error:H,children:z(),routeContext:{outlet:null,matches:Q,isDataRoute:!0},onError:v}):z()},null)}function Kc(a){return`${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function wx(a){let l=T.useContext(ha);return He(l,Kc(a)),l}function Sx(a){let l=T.useContext(Wr);return He(l,Kc(a)),l}function Ex(a){let l=T.useContext(an);return He(l,Kc(a)),l}function Jc(a){let l=Ex(a),o=l.matches[l.matches.length-1];return He(o.route.id,`${a} can only be used on routes that contain a unique "id"`),o.route.id}function Tx(){return Jc("useRouteId")}function jx(){let a=T.useContext(Zc),l=Sx("useRouteError"),o=Jc("useRouteError");return a!==void 0?a:l.errors?.[o]}function zx(){let{router:a}=wx("useNavigate"),l=Jc("useNavigate"),o=T.useRef(!1);return am(()=>{o.current=!0}),T.useCallback(async(d,p={})=>{Ft(o.current,im),o.current&&(typeof d=="number"?await a.navigate(d):await a.navigate(d,{fromRouteId:l,...p}))},[a,l])}var gh={};function lm(a,l,o){!l&&!gh[a]&&(gh[a]=!0,Ft(!1,o))}T.memo(Nx);function Nx({routes:a,future:l,state:o,onError:u}){return om(a,void 0,o,u,l)}function vh({to:a,replace:l,state:o,relative:u}){He(ma(),"<Navigate> may be used only in the context of a <Router> component.");let{static:d}=T.useContext(Ot);Ft(!d,"<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");let{matches:p}=T.useContext(an),{pathname:h}=on(),g=go(),x=Xc(a,Qc(p),h,u==="path"),v=JSON.stringify(x);return T.useEffect(()=>{g(JSON.parse(v),{replace:l,state:o,relative:u})},[g,v,u,l,o]),null}function Gt(a){He(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function Ax({basename:a="/",children:l=null,location:o,navigationType:u="POP",navigator:d,static:p=!1,unstable_useTransitions:h}){He(!ma(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let g=a.replace(/^\/*/,"/"),x=T.useMemo(()=>({basename:g,navigator:d,static:p,unstable_useTransitions:h,future:{}}),[g,d,p,h]);typeof o=="string"&&(o=pa(o));let{pathname:v="/",search:b="",hash:y="",state:U=null,key:H="default"}=o,A=T.useMemo(()=>{let C=Nn(v,g);return C==null?null:{location:{pathname:C,search:b,hash:y,state:U,key:H},navigationType:u}},[g,v,b,y,U,H,u]);return Ft(A!=null,`<Router basename="${g}"> is not able to match the URL "${v}${b}${y}" because it does not start with the basename, so the <Router> won't render anything.`),A==null?null:T.createElement(Ot.Provider,{value:x},T.createElement(mo.Provider,{children:l,value:A}))}function Rx({children:a,location:l}){return gx(Uc(a),l)}function Uc(a,l=[]){let o=[];return T.Children.forEach(a,(u,d)=>{if(!T.isValidElement(u))return;let p=[...l,d];if(u.type===T.Fragment){o.push.apply(o,Uc(u.props.children,p));return}He(u.type===Gt,`[${typeof u.type=="string"?u.type:u.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),He(!u.props.index||!u.props.children,"An index route cannot have child routes.");let h={id:u.props.id||p.join("-"),caseSensitive:u.props.caseSensitive,element:u.props.element,Component:u.props.Component,index:u.props.index,path:u.props.path,middleware:u.props.middleware,loader:u.props.loader,action:u.props.action,hydrateFallbackElement:u.props.hydrateFallbackElement,HydrateFallback:u.props.HydrateFallback,errorElement:u.props.errorElement,ErrorBoundary:u.props.ErrorBoundary,hasErrorBoundary:u.props.hasErrorBoundary===!0||u.props.ErrorBoundary!=null||u.props.errorElement!=null,shouldRevalidate:u.props.shouldRevalidate,handle:u.props.handle,lazy:u.props.lazy};u.props.children&&(h.children=Uc(u.props.children,p)),o.push(h)}),o}var Gr="get",Qr="application/x-www-form-urlencoded";function Pr(a){return typeof HTMLElement<"u"&&a instanceof HTMLElement}function kx(a){return Pr(a)&&a.tagName.toLowerCase()==="button"}function Ox(a){return Pr(a)&&a.tagName.toLowerCase()==="form"}function Cx(a){return Pr(a)&&a.tagName.toLowerCase()==="input"}function Dx(a){return!!(a.metaKey||a.altKey||a.ctrlKey||a.shiftKey)}function Mx(a,l){return a.button===0&&(!l||l==="_self")&&!Dx(a)}var Br=null;function Ux(){if(Br===null)try{new FormData(document.createElement("form"),0),Br=!1}catch{Br=!0}return Br}var qx=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function Ac(a){return a!=null&&!qx.has(a)?(Ft(!1,`"${a}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Qr}"`),null):a}function Lx(a,l){let o,u,d,p,h;if(Ox(a)){let g=a.getAttribute("action");u=g?Nn(g,l):null,o=a.getAttribute("method")||Gr,d=Ac(a.getAttribute("enctype"))||Qr,p=new FormData(a)}else if(kx(a)||Cx(a)&&(a.type==="submit"||a.type==="image")){let g=a.form;if(g==null)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let x=a.getAttribute("formaction")||g.getAttribute("action");if(u=x?Nn(x,l):null,o=a.getAttribute("formmethod")||g.getAttribute("method")||Gr,d=Ac(a.getAttribute("formenctype"))||Ac(g.getAttribute("enctype"))||Qr,p=new FormData(g,a),!Ux()){let{name:v,type:b,value:y}=a;if(b==="image"){let U=v?`${v}.`:"";p.append(`${U}x`,"0"),p.append(`${U}y`,"0")}else v&&p.append(v,y)}}else{if(Pr(a))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');o=Gr,u=null,d=Qr,h=a}return p&&d==="text/plain"&&(h=p,p=void 0),{action:u,method:o.toLowerCase(),encType:d,formData:p,body:h}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function Fc(a,l){if(a===!1||a===null||typeof a>"u")throw new Error(l)}function Hx(a,l,o,u){let d=typeof a=="string"?new URL(a,typeof window>"u"?"server://singlefetch/":window.location.origin):a;return o?d.pathname.endsWith("/")?d.pathname=`${d.pathname}_.${u}`:d.pathname=`${d.pathname}.${u}`:d.pathname==="/"?d.pathname=`_root.${u}`:l&&Nn(d.pathname,l)==="/"?d.pathname=`${l.replace(/\/$/,"")}/_root.${u}`:d.pathname=`${d.pathname.replace(/\/$/,"")}.${u}`,d}async function Bx(a,l){if(a.id in l)return l[a.id];try{let o=await import(a.module);return l[a.id]=o,o}catch(o){return console.error(`Error loading route module \`${a.module}\`, reloading page...`),console.error(o),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Vx(a){return a==null?!1:a.href==null?a.rel==="preload"&&typeof a.imageSrcSet=="string"&&typeof a.imageSizes=="string":typeof a.rel=="string"&&typeof a.href=="string"}async function Yx(a,l,o){let u=await Promise.all(a.map(async d=>{let p=l.routes[d.route.id];if(p){let h=await Bx(p,o);return h.links?h.links():[]}return[]}));return Zx(u.flat(1).filter(Vx).filter(d=>d.rel==="stylesheet"||d.rel==="preload").map(d=>d.rel==="stylesheet"?{...d,rel:"prefetch",as:"style"}:{...d,rel:"prefetch"}))}function bh(a,l,o,u,d,p){let h=(x,v)=>o[v]?x.route.id!==o[v].route.id:!0,g=(x,v)=>o[v].pathname!==x.pathname||o[v].route.path?.endsWith("*")&&o[v].params["*"]!==x.params["*"];return p==="assets"?l.filter((x,v)=>h(x,v)||g(x,v)):p==="data"?l.filter((x,v)=>{let b=u.routes[x.route.id];if(!b||!b.hasLoader)return!1;if(h(x,v)||g(x,v))return!0;if(x.route.shouldRevalidate){let y=x.route.shouldRevalidate({currentUrl:new URL(d.pathname+d.search+d.hash,window.origin),currentParams:o[0]?.params||{},nextUrl:new URL(a,window.origin),nextParams:x.params,defaultShouldRevalidate:!0});if(typeof y=="boolean")return y}return!0}):[]}function Gx(a,l,{includeHydrateFallback:o}={}){return Qx(a.map(u=>{let d=l.routes[u.route.id];if(!d)return[];let p=[d.module];return d.clientActionModule&&(p=p.concat(d.clientActionModule)),d.clientLoaderModule&&(p=p.concat(d.clientLoaderModule)),o&&d.hydrateFallbackModule&&(p=p.concat(d.hydrateFallbackModule)),d.imports&&(p=p.concat(d.imports)),p}).flat(1))}function Qx(a){return[...new Set(a)]}function Xx(a){let l={},o=Object.keys(a).sort();for(let u of o)l[u]=a[u];return l}function Zx(a,l){let o=new Set;return new Set(l),a.reduce((u,d)=>{let p=JSON.stringify(Xx(d));return o.has(p)||(o.add(p),u.push({key:p,link:d})),u},[])}function sm(){let a=T.useContext(ha);return Fc(a,"You must render this element inside a <DataRouterContext.Provider> element"),a}function Kx(){let a=T.useContext(Wr);return Fc(a,"You must render this element inside a <DataRouterStateContext.Provider> element"),a}var Ic=T.createContext(void 0);Ic.displayName="FrameworkContext";function cm(){let a=T.useContext(Ic);return Fc(a,"You must render this element inside a <HydratedRouter> element"),a}function Jx(a,l){let o=T.useContext(Ic),[u,d]=T.useState(!1),[p,h]=T.useState(!1),{onFocus:g,onBlur:x,onMouseEnter:v,onMouseLeave:b,onTouchStart:y}=l,U=T.useRef(null);T.useEffect(()=>{if(a==="render"&&h(!0),a==="viewport"){let C=Q=>{Q.forEach(z=>{h(z.isIntersecting)})},j=new IntersectionObserver(C,{threshold:.5});return U.current&&j.observe(U.current),()=>{j.disconnect()}}},[a]),T.useEffect(()=>{if(u){let C=setTimeout(()=>{h(!0)},100);return()=>{clearTimeout(C)}}},[u]);let H=()=>{d(!0)},A=()=>{d(!1),h(!1)};return o?a!=="intent"?[p,U,{}]:[p,U,{onFocus:fo(g,H),onBlur:fo(x,A),onMouseEnter:fo(v,H),onMouseLeave:fo(b,A),onTouchStart:fo(y,H)}]:[!1,U,{}]}function fo(a,l){return o=>{a&&a(o),o.defaultPrevented||l(o)}}function Fx({page:a,...l}){let{router:o}=sm(),u=T.useMemo(()=>Fh(o.routes,a,o.basename),[o.routes,a,o.basename]);return u?T.createElement($x,{page:a,matches:u,...l}):null}function Ix(a){let{manifest:l,routeModules:o}=cm(),[u,d]=T.useState([]);return T.useEffect(()=>{let p=!1;return Yx(a,l,o).then(h=>{p||d(h)}),()=>{p=!0}},[a,l,o]),u}function $x({page:a,matches:l,...o}){let u=on(),{future:d,manifest:p,routeModules:h}=cm(),{basename:g}=sm(),{loaderData:x,matches:v}=Kx(),b=T.useMemo(()=>bh(a,l,v,p,u,"data"),[a,l,v,p,u]),y=T.useMemo(()=>bh(a,l,v,p,u,"assets"),[a,l,v,p,u]),U=T.useMemo(()=>{if(a===u.pathname+u.search+u.hash)return[];let C=new Set,j=!1;if(l.forEach(z=>{let Y=p.routes[z.route.id];!Y||!Y.hasLoader||(!b.some(X=>X.route.id===z.route.id)&&z.route.id in x&&h[z.route.id]?.shouldRevalidate||Y.hasClientLoader?j=!0:C.add(z.route.id))}),C.size===0)return[];let Q=Hx(a,g,d.unstable_trailingSlashAwareDataRequests,"data");return j&&C.size>0&&Q.searchParams.set("_routes",l.filter(z=>C.has(z.route.id)).map(z=>z.route.id).join(",")),[Q.pathname+Q.search]},[g,d.unstable_trailingSlashAwareDataRequests,x,u,p,b,l,a,h]),H=T.useMemo(()=>Gx(y,p),[y,p]),A=Ix(y);return T.createElement(T.Fragment,null,U.map(C=>T.createElement("link",{key:C,rel:"prefetch",as:"fetch",href:C,...o})),H.map(C=>T.createElement("link",{key:C,rel:"modulepreload",href:C,...o})),A.map(({key:C,link:j})=>T.createElement("link",{key:C,nonce:o.nonce,...j,crossOrigin:j.crossOrigin??o.crossOrigin})))}function Wx(...a){return l=>{a.forEach(o=>{typeof o=="function"?o(l):o!=null&&(o.current=l)})}}var Px=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u";try{Px&&(window.__reactRouterVersion="7.13.0")}catch{}function e0({basename:a,children:l,unstable_useTransitions:o,window:u}){let d=T.useRef();d.current==null&&(d.current=Db({window:u,v5Compat:!0}));let p=d.current,[h,g]=T.useState({action:p.action,location:p.location}),x=T.useCallback(v=>{o===!1?g(v):T.startTransition(()=>g(v))},[o]);return T.useLayoutEffect(()=>p.listen(x),[p,x]),T.createElement(Ax,{basename:a,children:l,location:h.location,navigationType:h.action,navigator:p,unstable_useTransitions:o})}var um=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Re=T.forwardRef(function({onClick:l,discover:o="render",prefetch:u="none",relative:d,reloadDocument:p,replace:h,state:g,target:x,to:v,preventScrollReset:b,viewTransition:y,unstable_defaultShouldRevalidate:U,...H},A){let{basename:C,unstable_useTransitions:j}=T.useContext(Ot),Q=typeof v=="string"&&um.test(v),z=Ph(v,C);v=z.to;let Y=hx(v,{relative:d}),[X,W,F]=Jx(u,H),I=a0(v,{replace:h,state:g,target:x,preventScrollReset:b,relative:d,viewTransition:y,unstable_defaultShouldRevalidate:U,unstable_useTransitions:j});function ue(fe){l&&l(fe),fe.defaultPrevented||I(fe)}let P=T.createElement("a",{...H,...F,href:z.absoluteURL||Y,onClick:z.isExternal||p?l:ue,ref:Wx(A,W),target:x,"data-discover":!Q&&o==="render"?"true":void 0});return X&&!Q?T.createElement(T.Fragment,null,P,T.createElement(Fx,{page:Y})):P});Re.displayName="Link";var t0=T.forwardRef(function({"aria-current":l="page",caseSensitive:o=!1,className:u="",end:d=!1,style:p,to:h,viewTransition:g,children:x,...v},b){let y=vo(h,{relative:v.relative}),U=on(),H=T.useContext(Wr),{navigator:A,basename:C}=T.useContext(Ot),j=H!=null&&c0(y)&&g===!0,Q=A.encodeLocation?A.encodeLocation(y).pathname:y.pathname,z=U.pathname,Y=H&&H.navigation&&H.navigation.location?H.navigation.location.pathname:null;o||(z=z.toLowerCase(),Y=Y?Y.toLowerCase():null,Q=Q.toLowerCase()),Y&&C&&(Y=Nn(Y,C)||Y);const X=Q!=="/"&&Q.endsWith("/")?Q.length-1:Q.length;let W=z===Q||!d&&z.startsWith(Q)&&z.charAt(X)==="/",F=Y!=null&&(Y===Q||!d&&Y.startsWith(Q)&&Y.charAt(Q.length)==="/"),I={isActive:W,isPending:F,isTransitioning:j},ue=W?l:void 0,P;typeof u=="function"?P=u(I):P=[u,W?"active":null,F?"pending":null,j?"transitioning":null].filter(Boolean).join(" ");let fe=typeof p=="function"?p(I):p;return T.createElement(Re,{...v,"aria-current":ue,className:P,ref:b,style:fe,to:h,viewTransition:g},typeof x=="function"?x(I):x)});t0.displayName="NavLink";var n0=T.forwardRef(({discover:a="render",fetcherKey:l,navigate:o,reloadDocument:u,replace:d,state:p,method:h=Gr,action:g,onSubmit:x,relative:v,preventScrollReset:b,viewTransition:y,unstable_defaultShouldRevalidate:U,...H},A)=>{let{unstable_useTransitions:C}=T.useContext(Ot),j=l0(),Q=s0(g,{relative:v}),z=h.toLowerCase()==="get"?"get":"post",Y=typeof g=="string"&&um.test(g),X=W=>{if(x&&x(W),W.defaultPrevented)return;W.preventDefault();let F=W.nativeEvent.submitter,I=F?.getAttribute("formmethod")||h,ue=()=>j(F||W.currentTarget,{fetcherKey:l,method:I,navigate:o,replace:d,state:p,relative:v,preventScrollReset:b,viewTransition:y,unstable_defaultShouldRevalidate:U});C&&o!==!1?T.startTransition(()=>ue()):ue()};return T.createElement("form",{ref:A,method:z,action:Q,onSubmit:u?x:X,...H,"data-discover":!Y&&a==="render"?"true":void 0})});n0.displayName="Form";function i0(a){return`${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function dm(a){let l=T.useContext(ha);return He(l,i0(a)),l}function a0(a,{target:l,replace:o,state:u,preventScrollReset:d,relative:p,viewTransition:h,unstable_defaultShouldRevalidate:g,unstable_useTransitions:x}={}){let v=go(),b=on(),y=vo(a,{relative:p});return T.useCallback(U=>{if(Mx(U,l)){U.preventDefault();let H=o!==void 0?o:ho(b)===ho(y),A=()=>v(a,{replace:H,state:u,preventScrollReset:d,relative:p,viewTransition:h,unstable_defaultShouldRevalidate:g});x?T.startTransition(()=>A()):A()}},[b,v,y,o,u,l,a,d,p,h,g,x])}var o0=0,r0=()=>`__${String(++o0)}__`;function l0(){let{router:a}=dm("useSubmit"),{basename:l}=T.useContext(Ot),o=Tx(),u=a.fetch,d=a.navigate;return T.useCallback(async(p,h={})=>{let{action:g,method:x,encType:v,formData:b,body:y}=Lx(p,l);if(h.navigate===!1){let U=h.fetcherKey||r0();await u(U,o,h.action||g,{unstable_defaultShouldRevalidate:h.unstable_defaultShouldRevalidate,preventScrollReset:h.preventScrollReset,formData:b,body:y,formMethod:h.method||x,formEncType:h.encType||v,flushSync:h.flushSync})}else await d(h.action||g,{unstable_defaultShouldRevalidate:h.unstable_defaultShouldRevalidate,preventScrollReset:h.preventScrollReset,formData:b,body:y,formMethod:h.method||x,formEncType:h.encType||v,replace:h.replace,state:h.state,fromRouteId:o,flushSync:h.flushSync,viewTransition:h.viewTransition})},[u,d,l,o])}function s0(a,{relative:l}={}){let{basename:o}=T.useContext(Ot),u=T.useContext(an);He(u,"useFormAction must be used inside a RouteContext");let[d]=u.matches.slice(-1),p={...vo(a||".",{relative:l})},h=on();if(a==null){p.search=h.search;let g=new URLSearchParams(p.search),x=g.getAll("index");if(x.some(b=>b==="")){g.delete("index"),x.filter(y=>y).forEach(y=>g.append("index",y));let b=g.toString();p.search=b?`?${b}`:""}}return(!a||a===".")&&d.route.index&&(p.search=p.search?p.search.replace(/^\?/,"?index&"):"?index"),o!=="/"&&(p.pathname=p.pathname==="/"?o:zn([o,p.pathname])),ho(p)}function c0(a,{relative:l}={}){let o=T.useContext(tm);He(o!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:u}=dm("useViewTransitionState"),d=vo(a,{relative:l});if(!o.isTransitioning)return!1;let p=Nn(o.currentLocation.pathname,u)||o.currentLocation.pathname,h=Nn(o.nextLocation.pathname,u)||o.nextLocation.pathname;return Jr(d.pathname,h)!=null||Jr(d.pathname,p)!=null}function fm(a,l){return function(){return a.apply(l,arguments)}}const{toString:u0}=Object.prototype,{getPrototypeOf:$c}=Object,{iterator:el,toStringTag:pm}=Symbol,tl=(a=>l=>{const o=u0.call(l);return a[o]||(a[o]=o.slice(8,-1).toLowerCase())})(Object.create(null)),It=a=>(a=a.toLowerCase(),l=>tl(l)===a),nl=a=>l=>typeof l===a,{isArray:ga}=Array,fa=nl("undefined");function bo(a){return a!==null&&!fa(a)&&a.constructor!==null&&!fa(a.constructor)&&xt(a.constructor.isBuffer)&&a.constructor.isBuffer(a)}const hm=It("ArrayBuffer");function d0(a){let l;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?l=ArrayBuffer.isView(a):l=a&&a.buffer&&hm(a.buffer),l}const f0=nl("string"),xt=nl("function"),mm=nl("number"),xo=a=>a!==null&&typeof a=="object",p0=a=>a===!0||a===!1,Xr=a=>{if(tl(a)!=="object")return!1;const l=$c(a);return(l===null||l===Object.prototype||Object.getPrototypeOf(l)===null)&&!(pm in a)&&!(el in a)},h0=a=>{if(!xo(a)||bo(a))return!1;try{return Object.keys(a).length===0&&Object.getPrototypeOf(a)===Object.prototype}catch{return!1}},m0=It("Date"),g0=It("File"),v0=It("Blob"),b0=It("FileList"),x0=a=>xo(a)&&xt(a.pipe),y0=a=>{let l;return a&&(typeof FormData=="function"&&a instanceof FormData||xt(a.append)&&((l=tl(a))==="formdata"||l==="object"&&xt(a.toString)&&a.toString()==="[object FormData]"))},_0=It("URLSearchParams"),[w0,S0,E0,T0]=["ReadableStream","Request","Response","Headers"].map(It),j0=a=>a.trim?a.trim():a.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function yo(a,l,{allOwnKeys:o=!1}={}){if(a===null||typeof a>"u")return;let u,d;if(typeof a!="object"&&(a=[a]),ga(a))for(u=0,d=a.length;u<d;u++)l.call(null,a[u],u,a);else{if(bo(a))return;const p=o?Object.getOwnPropertyNames(a):Object.keys(a),h=p.length;let g;for(u=0;u<h;u++)g=p[u],l.call(null,a[g],g,a)}}function gm(a,l){if(bo(a))return null;l=l.toLowerCase();const o=Object.keys(a);let u=o.length,d;for(;u-- >0;)if(d=o[u],l===d.toLowerCase())return d;return null}const yi=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,vm=a=>!fa(a)&&a!==yi;function qc(){const{caseless:a,skipUndefined:l}=vm(this)&&this||{},o={},u=(d,p)=>{const h=a&&gm(o,p)||p;Xr(o[h])&&Xr(d)?o[h]=qc(o[h],d):Xr(d)?o[h]=qc({},d):ga(d)?o[h]=d.slice():(!l||!fa(d))&&(o[h]=d)};for(let d=0,p=arguments.length;d<p;d++)arguments[d]&&yo(arguments[d],u);return o}const z0=(a,l,o,{allOwnKeys:u}={})=>(yo(l,(d,p)=>{o&&xt(d)?Object.defineProperty(a,p,{value:fm(d,o),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(a,p,{value:d,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:u}),a),N0=a=>(a.charCodeAt(0)===65279&&(a=a.slice(1)),a),A0=(a,l,o,u)=>{a.prototype=Object.create(l.prototype,u),Object.defineProperty(a.prototype,"constructor",{value:a,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(a,"super",{value:l.prototype}),o&&Object.assign(a.prototype,o)},R0=(a,l,o,u)=>{let d,p,h;const g={};if(l=l||{},a==null)return l;do{for(d=Object.getOwnPropertyNames(a),p=d.length;p-- >0;)h=d[p],(!u||u(h,a,l))&&!g[h]&&(l[h]=a[h],g[h]=!0);a=o!==!1&&$c(a)}while(a&&(!o||o(a,l))&&a!==Object.prototype);return l},k0=(a,l,o)=>{a=String(a),(o===void 0||o>a.length)&&(o=a.length),o-=l.length;const u=a.indexOf(l,o);return u!==-1&&u===o},O0=a=>{if(!a)return null;if(ga(a))return a;let l=a.length;if(!mm(l))return null;const o=new Array(l);for(;l-- >0;)o[l]=a[l];return o},C0=(a=>l=>a&&l instanceof a)(typeof Uint8Array<"u"&&$c(Uint8Array)),D0=(a,l)=>{const u=(a&&a[el]).call(a);let d;for(;(d=u.next())&&!d.done;){const p=d.value;l.call(a,p[0],p[1])}},M0=(a,l)=>{let o;const u=[];for(;(o=a.exec(l))!==null;)u.push(o);return u},U0=It("HTMLFormElement"),q0=a=>a.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(o,u,d){return u.toUpperCase()+d}),xh=(({hasOwnProperty:a})=>(l,o)=>a.call(l,o))(Object.prototype),L0=It("RegExp"),bm=(a,l)=>{const o=Object.getOwnPropertyDescriptors(a),u={};yo(o,(d,p)=>{let h;(h=l(d,p,a))!==!1&&(u[p]=h||d)}),Object.defineProperties(a,u)},H0=a=>{bm(a,(l,o)=>{if(xt(a)&&["arguments","caller","callee"].indexOf(o)!==-1)return!1;const u=a[o];if(xt(u)){if(l.enumerable=!1,"writable"in l){l.writable=!1;return}l.set||(l.set=()=>{throw Error("Can not rewrite read-only method '"+o+"'")})}})},B0=(a,l)=>{const o={},u=d=>{d.forEach(p=>{o[p]=!0})};return ga(a)?u(a):u(String(a).split(l)),o},V0=()=>{},Y0=(a,l)=>a!=null&&Number.isFinite(a=+a)?a:l;function G0(a){return!!(a&&xt(a.append)&&a[pm]==="FormData"&&a[el])}const Q0=a=>{const l=new Array(10),o=(u,d)=>{if(xo(u)){if(l.indexOf(u)>=0)return;if(bo(u))return u;if(!("toJSON"in u)){l[d]=u;const p=ga(u)?[]:{};return yo(u,(h,g)=>{const x=o(h,d+1);!fa(x)&&(p[g]=x)}),l[d]=void 0,p}}return u};return o(a,0)},X0=It("AsyncFunction"),Z0=a=>a&&(xo(a)||xt(a))&&xt(a.then)&&xt(a.catch),xm=((a,l)=>a?setImmediate:l?((o,u)=>(yi.addEventListener("message",({source:d,data:p})=>{d===yi&&p===o&&u.length&&u.shift()()},!1),d=>{u.push(d),yi.postMessage(o,"*")}))(`axios@${Math.random()}`,[]):o=>setTimeout(o))(typeof setImmediate=="function",xt(yi.postMessage)),K0=typeof queueMicrotask<"u"?queueMicrotask.bind(yi):typeof process<"u"&&process.nextTick||xm,J0=a=>a!=null&&xt(a[el]),M={isArray:ga,isArrayBuffer:hm,isBuffer:bo,isFormData:y0,isArrayBufferView:d0,isString:f0,isNumber:mm,isBoolean:p0,isObject:xo,isPlainObject:Xr,isEmptyObject:h0,isReadableStream:w0,isRequest:S0,isResponse:E0,isHeaders:T0,isUndefined:fa,isDate:m0,isFile:g0,isBlob:v0,isRegExp:L0,isFunction:xt,isStream:x0,isURLSearchParams:_0,isTypedArray:C0,isFileList:b0,forEach:yo,merge:qc,extend:z0,trim:j0,stripBOM:N0,inherits:A0,toFlatObject:R0,kindOf:tl,kindOfTest:It,endsWith:k0,toArray:O0,forEachEntry:D0,matchAll:M0,isHTMLForm:U0,hasOwnProperty:xh,hasOwnProp:xh,reduceDescriptors:bm,freezeMethods:H0,toObjectSet:B0,toCamelCase:q0,noop:V0,toFiniteNumber:Y0,findKey:gm,global:yi,isContextDefined:vm,isSpecCompliantForm:G0,toJSONObject:Q0,isAsyncFn:X0,isThenable:Z0,setImmediate:xm,asap:K0,isIterable:J0};let le=class ym extends Error{static from(l,o,u,d,p,h){const g=new ym(l.message,o||l.code,u,d,p);return g.cause=l,g.name=l.name,h&&Object.assign(g,h),g}constructor(l,o,u,d,p){super(l),this.name="AxiosError",this.isAxiosError=!0,o&&(this.code=o),u&&(this.config=u),d&&(this.request=d),p&&(this.response=p,this.status=p.status)}toJSON(){return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:M.toJSONObject(this.config),code:this.code,status:this.status}}};le.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";le.ERR_BAD_OPTION="ERR_BAD_OPTION";le.ECONNABORTED="ECONNABORTED";le.ETIMEDOUT="ETIMEDOUT";le.ERR_NETWORK="ERR_NETWORK";le.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";le.ERR_DEPRECATED="ERR_DEPRECATED";le.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";le.ERR_BAD_REQUEST="ERR_BAD_REQUEST";le.ERR_CANCELED="ERR_CANCELED";le.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";le.ERR_INVALID_URL="ERR_INVALID_URL";const F0=null;function Lc(a){return M.isPlainObject(a)||M.isArray(a)}function _m(a){return M.endsWith(a,"[]")?a.slice(0,-2):a}function yh(a,l,o){return a?a.concat(l).map(function(d,p){return d=_m(d),!o&&p?"["+d+"]":d}).join(o?".":""):l}function I0(a){return M.isArray(a)&&!a.some(Lc)}const $0=M.toFlatObject(M,{},null,function(l){return/^is[A-Z]/.test(l)});function il(a,l,o){if(!M.isObject(a))throw new TypeError("target must be an object");l=l||new FormData,o=M.toFlatObject(o,{metaTokens:!0,dots:!1,indexes:!1},!1,function(C,j){return!M.isUndefined(j[C])});const u=o.metaTokens,d=o.visitor||b,p=o.dots,h=o.indexes,x=(o.Blob||typeof Blob<"u"&&Blob)&&M.isSpecCompliantForm(l);if(!M.isFunction(d))throw new TypeError("visitor must be a function");function v(A){if(A===null)return"";if(M.isDate(A))return A.toISOString();if(M.isBoolean(A))return A.toString();if(!x&&M.isBlob(A))throw new le("Blob is not supported. Use a Buffer instead.");return M.isArrayBuffer(A)||M.isTypedArray(A)?x&&typeof Blob=="function"?new Blob([A]):Buffer.from(A):A}function b(A,C,j){let Q=A;if(A&&!j&&typeof A=="object"){if(M.endsWith(C,"{}"))C=u?C:C.slice(0,-2),A=JSON.stringify(A);else if(M.isArray(A)&&I0(A)||(M.isFileList(A)||M.endsWith(C,"[]"))&&(Q=M.toArray(A)))return C=_m(C),Q.forEach(function(Y,X){!(M.isUndefined(Y)||Y===null)&&l.append(h===!0?yh([C],X,p):h===null?C:C+"[]",v(Y))}),!1}return Lc(A)?!0:(l.append(yh(j,C,p),v(A)),!1)}const y=[],U=Object.assign($0,{defaultVisitor:b,convertValue:v,isVisitable:Lc});function H(A,C){if(!M.isUndefined(A)){if(y.indexOf(A)!==-1)throw Error("Circular reference detected in "+C.join("."));y.push(A),M.forEach(A,function(Q,z){(!(M.isUndefined(Q)||Q===null)&&d.call(l,Q,M.isString(z)?z.trim():z,C,U))===!0&&H(Q,C?C.concat(z):[z])}),y.pop()}}if(!M.isObject(a))throw new TypeError("data must be an object");return H(a),l}function _h(a){const l={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+","%00":"\0"};return encodeURIComponent(a).replace(/[!'()~]|%20|%00/g,function(u){return l[u]})}function Wc(a,l){this._pairs=[],a&&il(a,this,l)}const wm=Wc.prototype;wm.append=function(l,o){this._pairs.push([l,o])};wm.toString=function(l){const o=l?function(u){return l.call(this,u,_h)}:_h;return this._pairs.map(function(d){return o(d[0])+"="+o(d[1])},"").join("&")};function W0(a){return encodeURIComponent(a).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function Sm(a,l,o){if(!l)return a;const u=o&&o.encode||W0,d=M.isFunction(o)?{serialize:o}:o,p=d&&d.serialize;let h;if(p?h=p(l,d):h=M.isURLSearchParams(l)?l.toString():new Wc(l,d).toString(u),h){const g=a.indexOf("#");g!==-1&&(a=a.slice(0,g)),a+=(a.indexOf("?")===-1?"?":"&")+h}return a}class wh{constructor(){this.handlers=[]}use(l,o,u){return this.handlers.push({fulfilled:l,rejected:o,synchronous:u?u.synchronous:!1,runWhen:u?u.runWhen:null}),this.handlers.length-1}eject(l){this.handlers[l]&&(this.handlers[l]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(l){M.forEach(this.handlers,function(u){u!==null&&l(u)})}}const Em={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1},P0=typeof URLSearchParams<"u"?URLSearchParams:Wc,ey=typeof FormData<"u"?FormData:null,ty=typeof Blob<"u"?Blob:null,ny={isBrowser:!0,classes:{URLSearchParams:P0,FormData:ey,Blob:ty},protocols:["http","https","file","blob","url","data"]},Pc=typeof window<"u"&&typeof document<"u",Hc=typeof navigator=="object"&&navigator||void 0,iy=Pc&&(!Hc||["ReactNative","NativeScript","NS"].indexOf(Hc.product)<0),ay=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",oy=Pc&&window.location.href||"http://localhost",ry=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:Pc,hasStandardBrowserEnv:iy,hasStandardBrowserWebWorkerEnv:ay,navigator:Hc,origin:oy},Symbol.toStringTag,{value:"Module"})),ct={...ry,...ny};function ly(a,l){return il(a,new ct.classes.URLSearchParams,{visitor:function(o,u,d,p){return ct.isNode&&M.isBuffer(o)?(this.append(u,o.toString("base64")),!1):p.defaultVisitor.apply(this,arguments)},...l})}function sy(a){return M.matchAll(/\w+|\[(\w*)]/g,a).map(l=>l[0]==="[]"?"":l[1]||l[0])}function cy(a){const l={},o=Object.keys(a);let u;const d=o.length;let p;for(u=0;u<d;u++)p=o[u],l[p]=a[p];return l}function Tm(a){function l(o,u,d,p){let h=o[p++];if(h==="__proto__")return!0;const g=Number.isFinite(+h),x=p>=o.length;return h=!h&&M.isArray(d)?d.length:h,x?(M.hasOwnProp(d,h)?d[h]=[d[h],u]:d[h]=u,!g):((!d[h]||!M.isObject(d[h]))&&(d[h]=[]),l(o,u,d[h],p)&&M.isArray(d[h])&&(d[h]=cy(d[h])),!g)}if(M.isFormData(a)&&M.isFunction(a.entries)){const o={};return M.forEachEntry(a,(u,d)=>{l(sy(u),d,o,0)}),o}return null}function uy(a,l,o){if(M.isString(a))try{return(l||JSON.parse)(a),M.trim(a)}catch(u){if(u.name!=="SyntaxError")throw u}return(o||JSON.stringify)(a)}const _o={transitional:Em,adapter:["xhr","http","fetch"],transformRequest:[function(l,o){const u=o.getContentType()||"",d=u.indexOf("application/json")>-1,p=M.isObject(l);if(p&&M.isHTMLForm(l)&&(l=new FormData(l)),M.isFormData(l))return d?JSON.stringify(Tm(l)):l;if(M.isArrayBuffer(l)||M.isBuffer(l)||M.isStream(l)||M.isFile(l)||M.isBlob(l)||M.isReadableStream(l))return l;if(M.isArrayBufferView(l))return l.buffer;if(M.isURLSearchParams(l))return o.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),l.toString();let g;if(p){if(u.indexOf("application/x-www-form-urlencoded")>-1)return ly(l,this.formSerializer).toString();if((g=M.isFileList(l))||u.indexOf("multipart/form-data")>-1){const x=this.env&&this.env.FormData;return il(g?{"files[]":l}:l,x&&new x,this.formSerializer)}}return p||d?(o.setContentType("application/json",!1),uy(l)):l}],transformResponse:[function(l){const o=this.transitional||_o.transitional,u=o&&o.forcedJSONParsing,d=this.responseType==="json";if(M.isResponse(l)||M.isReadableStream(l))return l;if(l&&M.isString(l)&&(u&&!this.responseType||d)){const h=!(o&&o.silentJSONParsing)&&d;try{return JSON.parse(l,this.parseReviver)}catch(g){if(h)throw g.name==="SyntaxError"?le.from(g,le.ERR_BAD_RESPONSE,this,null,this.response):g}}return l}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:ct.classes.FormData,Blob:ct.classes.Blob},validateStatus:function(l){return l>=200&&l<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};M.forEach(["delete","get","head","post","put","patch"],a=>{_o.headers[a]={}});const dy=M.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),fy=a=>{const l={};let o,u,d;return a&&a.split(`
`).forEach(function(h){d=h.indexOf(":"),o=h.substring(0,d).trim().toLowerCase(),u=h.substring(d+1).trim(),!(!o||l[o]&&dy[o])&&(o==="set-cookie"?l[o]?l[o].push(u):l[o]=[u]:l[o]=l[o]?l[o]+", "+u:u)}),l},Sh=Symbol("internals");function po(a){return a&&String(a).trim().toLowerCase()}function Zr(a){return a===!1||a==null?a:M.isArray(a)?a.map(Zr):String(a)}function py(a){const l=Object.create(null),o=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let u;for(;u=o.exec(a);)l[u[1]]=u[2];return l}const hy=a=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(a.trim());function Rc(a,l,o,u,d){if(M.isFunction(u))return u.call(this,l,o);if(d&&(l=o),!!M.isString(l)){if(M.isString(u))return l.indexOf(u)!==-1;if(M.isRegExp(u))return u.test(l)}}function my(a){return a.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(l,o,u)=>o.toUpperCase()+u)}function gy(a,l){const o=M.toCamelCase(" "+l);["get","set","has"].forEach(u=>{Object.defineProperty(a,u+o,{value:function(d,p,h){return this[u].call(this,l,d,p,h)},configurable:!0})})}let yt=class{constructor(l){l&&this.set(l)}set(l,o,u){const d=this;function p(g,x,v){const b=po(x);if(!b)throw new Error("header name must be a non-empty string");const y=M.findKey(d,b);(!y||d[y]===void 0||v===!0||v===void 0&&d[y]!==!1)&&(d[y||x]=Zr(g))}const h=(g,x)=>M.forEach(g,(v,b)=>p(v,b,x));if(M.isPlainObject(l)||l instanceof this.constructor)h(l,o);else if(M.isString(l)&&(l=l.trim())&&!hy(l))h(fy(l),o);else if(M.isObject(l)&&M.isIterable(l)){let g={},x,v;for(const b of l){if(!M.isArray(b))throw TypeError("Object iterator must return a key-value pair");g[v=b[0]]=(x=g[v])?M.isArray(x)?[...x,b[1]]:[x,b[1]]:b[1]}h(g,o)}else l!=null&&p(o,l,u);return this}get(l,o){if(l=po(l),l){const u=M.findKey(this,l);if(u){const d=this[u];if(!o)return d;if(o===!0)return py(d);if(M.isFunction(o))return o.call(this,d,u);if(M.isRegExp(o))return o.exec(d);throw new TypeError("parser must be boolean|regexp|function")}}}has(l,o){if(l=po(l),l){const u=M.findKey(this,l);return!!(u&&this[u]!==void 0&&(!o||Rc(this,this[u],u,o)))}return!1}delete(l,o){const u=this;let d=!1;function p(h){if(h=po(h),h){const g=M.findKey(u,h);g&&(!o||Rc(u,u[g],g,o))&&(delete u[g],d=!0)}}return M.isArray(l)?l.forEach(p):p(l),d}clear(l){const o=Object.keys(this);let u=o.length,d=!1;for(;u--;){const p=o[u];(!l||Rc(this,this[p],p,l,!0))&&(delete this[p],d=!0)}return d}normalize(l){const o=this,u={};return M.forEach(this,(d,p)=>{const h=M.findKey(u,p);if(h){o[h]=Zr(d),delete o[p];return}const g=l?my(p):String(p).trim();g!==p&&delete o[p],o[g]=Zr(d),u[g]=!0}),this}concat(...l){return this.constructor.concat(this,...l)}toJSON(l){const o=Object.create(null);return M.forEach(this,(u,d)=>{u!=null&&u!==!1&&(o[d]=l&&M.isArray(u)?u.join(", "):u)}),o}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([l,o])=>l+": "+o).join(`
`)}getSetCookie(){return this.get("set-cookie")||[]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(l){return l instanceof this?l:new this(l)}static concat(l,...o){const u=new this(l);return o.forEach(d=>u.set(d)),u}static accessor(l){const u=(this[Sh]=this[Sh]={accessors:{}}).accessors,d=this.prototype;function p(h){const g=po(h);u[g]||(gy(d,h),u[g]=!0)}return M.isArray(l)?l.forEach(p):p(l),this}};yt.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);M.reduceDescriptors(yt.prototype,({value:a},l)=>{let o=l[0].toUpperCase()+l.slice(1);return{get:()=>a,set(u){this[o]=u}}});M.freezeMethods(yt);function kc(a,l){const o=this||_o,u=l||o,d=yt.from(u.headers);let p=u.data;return M.forEach(a,function(g){p=g.call(o,p,d.normalize(),l?l.status:void 0)}),d.normalize(),p}function jm(a){return!!(a&&a.__CANCEL__)}let wo=class extends le{constructor(l,o,u){super(l??"canceled",le.ERR_CANCELED,o,u),this.name="CanceledError",this.__CANCEL__=!0}};function zm(a,l,o){const u=o.config.validateStatus;!o.status||!u||u(o.status)?a(o):l(new le("Request failed with status code "+o.status,[le.ERR_BAD_REQUEST,le.ERR_BAD_RESPONSE][Math.floor(o.status/100)-4],o.config,o.request,o))}function vy(a){const l=/^([-+\w]{1,25})(:?\/\/|:)/.exec(a);return l&&l[1]||""}function by(a,l){a=a||10;const o=new Array(a),u=new Array(a);let d=0,p=0,h;return l=l!==void 0?l:1e3,function(x){const v=Date.now(),b=u[p];h||(h=v),o[d]=x,u[d]=v;let y=p,U=0;for(;y!==d;)U+=o[y++],y=y%a;if(d=(d+1)%a,d===p&&(p=(p+1)%a),v-h<l)return;const H=b&&v-b;return H?Math.round(U*1e3/H):void 0}}function xy(a,l){let o=0,u=1e3/l,d,p;const h=(v,b=Date.now())=>{o=b,d=null,p&&(clearTimeout(p),p=null),a(...v)};return[(...v)=>{const b=Date.now(),y=b-o;y>=u?h(v,b):(d=v,p||(p=setTimeout(()=>{p=null,h(d)},u-y)))},()=>d&&h(d)]}const Fr=(a,l,o=3)=>{let u=0;const d=by(50,250);return xy(p=>{const h=p.loaded,g=p.lengthComputable?p.total:void 0,x=h-u,v=d(x),b=h<=g;u=h;const y={loaded:h,total:g,progress:g?h/g:void 0,bytes:x,rate:v||void 0,estimated:v&&g&&b?(g-h)/v:void 0,event:p,lengthComputable:g!=null,[l?"download":"upload"]:!0};a(y)},o)},Eh=(a,l)=>{const o=a!=null;return[u=>l[0]({lengthComputable:o,total:a,loaded:u}),l[1]]},Th=a=>(...l)=>M.asap(()=>a(...l)),yy=ct.hasStandardBrowserEnv?((a,l)=>o=>(o=new URL(o,ct.origin),a.protocol===o.protocol&&a.host===o.host&&(l||a.port===o.port)))(new URL(ct.origin),ct.navigator&&/(msie|trident)/i.test(ct.navigator.userAgent)):()=>!0,_y=ct.hasStandardBrowserEnv?{write(a,l,o,u,d,p,h){if(typeof document>"u")return;const g=[`${a}=${encodeURIComponent(l)}`];M.isNumber(o)&&g.push(`expires=${new Date(o).toUTCString()}`),M.isString(u)&&g.push(`path=${u}`),M.isString(d)&&g.push(`domain=${d}`),p===!0&&g.push("secure"),M.isString(h)&&g.push(`SameSite=${h}`),document.cookie=g.join("; ")},read(a){if(typeof document>"u")return null;const l=document.cookie.match(new RegExp("(?:^|; )"+a+"=([^;]*)"));return l?decodeURIComponent(l[1]):null},remove(a){this.write(a,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function wy(a){return/^([a-z][a-z\d+\-.]*:)?\/\//i.test(a)}function Sy(a,l){return l?a.replace(/\/?\/$/,"")+"/"+l.replace(/^\/+/,""):a}function Nm(a,l,o){let u=!wy(l);return a&&(u||o==!1)?Sy(a,l):l}const jh=a=>a instanceof yt?{...a}:a;function Si(a,l){l=l||{};const o={};function u(v,b,y,U){return M.isPlainObject(v)&&M.isPlainObject(b)?M.merge.call({caseless:U},v,b):M.isPlainObject(b)?M.merge({},b):M.isArray(b)?b.slice():b}function d(v,b,y,U){if(M.isUndefined(b)){if(!M.isUndefined(v))return u(void 0,v,y,U)}else return u(v,b,y,U)}function p(v,b){if(!M.isUndefined(b))return u(void 0,b)}function h(v,b){if(M.isUndefined(b)){if(!M.isUndefined(v))return u(void 0,v)}else return u(void 0,b)}function g(v,b,y){if(y in l)return u(v,b);if(y in a)return u(void 0,v)}const x={url:p,method:p,data:p,baseURL:h,transformRequest:h,transformResponse:h,paramsSerializer:h,timeout:h,timeoutMessage:h,withCredentials:h,withXSRFToken:h,adapter:h,responseType:h,xsrfCookieName:h,xsrfHeaderName:h,onUploadProgress:h,onDownloadProgress:h,decompress:h,maxContentLength:h,maxBodyLength:h,beforeRedirect:h,transport:h,httpAgent:h,httpsAgent:h,cancelToken:h,socketPath:h,responseEncoding:h,validateStatus:g,headers:(v,b,y)=>d(jh(v),jh(b),y,!0)};return M.forEach(Object.keys({...a,...l}),function(b){const y=x[b]||d,U=y(a[b],l[b],b);M.isUndefined(U)&&y!==g||(o[b]=U)}),o}const Am=a=>{const l=Si({},a);let{data:o,withXSRFToken:u,xsrfHeaderName:d,xsrfCookieName:p,headers:h,auth:g}=l;if(l.headers=h=yt.from(h),l.url=Sm(Nm(l.baseURL,l.url,l.allowAbsoluteUrls),a.params,a.paramsSerializer),g&&h.set("Authorization","Basic "+btoa((g.username||"")+":"+(g.password?unescape(encodeURIComponent(g.password)):""))),M.isFormData(o)){if(ct.hasStandardBrowserEnv||ct.hasStandardBrowserWebWorkerEnv)h.setContentType(void 0);else if(M.isFunction(o.getHeaders)){const x=o.getHeaders(),v=["content-type","content-length"];Object.entries(x).forEach(([b,y])=>{v.includes(b.toLowerCase())&&h.set(b,y)})}}if(ct.hasStandardBrowserEnv&&(u&&M.isFunction(u)&&(u=u(l)),u||u!==!1&&yy(l.url))){const x=d&&p&&_y.read(p);x&&h.set(d,x)}return l},Ey=typeof XMLHttpRequest<"u",Ty=Ey&&function(a){return new Promise(function(o,u){const d=Am(a);let p=d.data;const h=yt.from(d.headers).normalize();let{responseType:g,onUploadProgress:x,onDownloadProgress:v}=d,b,y,U,H,A;function C(){H&&H(),A&&A(),d.cancelToken&&d.cancelToken.unsubscribe(b),d.signal&&d.signal.removeEventListener("abort",b)}let j=new XMLHttpRequest;j.open(d.method.toUpperCase(),d.url,!0),j.timeout=d.timeout;function Q(){if(!j)return;const Y=yt.from("getAllResponseHeaders"in j&&j.getAllResponseHeaders()),W={data:!g||g==="text"||g==="json"?j.responseText:j.response,status:j.status,statusText:j.statusText,headers:Y,config:a,request:j};zm(function(I){o(I),C()},function(I){u(I),C()},W),j=null}"onloadend"in j?j.onloadend=Q:j.onreadystatechange=function(){!j||j.readyState!==4||j.status===0&&!(j.responseURL&&j.responseURL.indexOf("file:")===0)||setTimeout(Q)},j.onabort=function(){j&&(u(new le("Request aborted",le.ECONNABORTED,a,j)),j=null)},j.onerror=function(X){const W=X&&X.message?X.message:"Network Error",F=new le(W,le.ERR_NETWORK,a,j);F.event=X||null,u(F),j=null},j.ontimeout=function(){let X=d.timeout?"timeout of "+d.timeout+"ms exceeded":"timeout exceeded";const W=d.transitional||Em;d.timeoutErrorMessage&&(X=d.timeoutErrorMessage),u(new le(X,W.clarifyTimeoutError?le.ETIMEDOUT:le.ECONNABORTED,a,j)),j=null},p===void 0&&h.setContentType(null),"setRequestHeader"in j&&M.forEach(h.toJSON(),function(X,W){j.setRequestHeader(W,X)}),M.isUndefined(d.withCredentials)||(j.withCredentials=!!d.withCredentials),g&&g!=="json"&&(j.responseType=d.responseType),v&&([U,A]=Fr(v,!0),j.addEventListener("progress",U)),x&&j.upload&&([y,H]=Fr(x),j.upload.addEventListener("progress",y),j.upload.addEventListener("loadend",H)),(d.cancelToken||d.signal)&&(b=Y=>{j&&(u(!Y||Y.type?new wo(null,a,j):Y),j.abort(),j=null)},d.cancelToken&&d.cancelToken.subscribe(b),d.signal&&(d.signal.aborted?b():d.signal.addEventListener("abort",b)));const z=vy(d.url);if(z&&ct.protocols.indexOf(z)===-1){u(new le("Unsupported protocol "+z+":",le.ERR_BAD_REQUEST,a));return}j.send(p||null)})},jy=(a,l)=>{const{length:o}=a=a?a.filter(Boolean):[];if(l||o){let u=new AbortController,d;const p=function(v){if(!d){d=!0,g();const b=v instanceof Error?v:this.reason;u.abort(b instanceof le?b:new wo(b instanceof Error?b.message:b))}};let h=l&&setTimeout(()=>{h=null,p(new le(`timeout of ${l}ms exceeded`,le.ETIMEDOUT))},l);const g=()=>{a&&(h&&clearTimeout(h),h=null,a.forEach(v=>{v.unsubscribe?v.unsubscribe(p):v.removeEventListener("abort",p)}),a=null)};a.forEach(v=>v.addEventListener("abort",p));const{signal:x}=u;return x.unsubscribe=()=>M.asap(g),x}},zy=function*(a,l){let o=a.byteLength;if(o<l){yield a;return}let u=0,d;for(;u<o;)d=u+l,yield a.slice(u,d),u=d},Ny=async function*(a,l){for await(const o of Ay(a))yield*zy(o,l)},Ay=async function*(a){if(a[Symbol.asyncIterator]){yield*a;return}const l=a.getReader();try{for(;;){const{done:o,value:u}=await l.read();if(o)break;yield u}}finally{await l.cancel()}},zh=(a,l,o,u)=>{const d=Ny(a,l);let p=0,h,g=x=>{h||(h=!0,u&&u(x))};return new ReadableStream({async pull(x){try{const{done:v,value:b}=await d.next();if(v){g(),x.close();return}let y=b.byteLength;if(o){let U=p+=y;o(U)}x.enqueue(new Uint8Array(b))}catch(v){throw g(v),v}},cancel(x){return g(x),d.return()}},{highWaterMark:2})},Nh=64*1024,{isFunction:Vr}=M,Ry=(({Request:a,Response:l})=>({Request:a,Response:l}))(M.global),{ReadableStream:Ah,TextEncoder:Rh}=M.global,kh=(a,...l)=>{try{return!!a(...l)}catch{return!1}},ky=a=>{a=M.merge.call({skipUndefined:!0},Ry,a);const{fetch:l,Request:o,Response:u}=a,d=l?Vr(l):typeof fetch=="function",p=Vr(o),h=Vr(u);if(!d)return!1;const g=d&&Vr(Ah),x=d&&(typeof Rh=="function"?(A=>C=>A.encode(C))(new Rh):async A=>new Uint8Array(await new o(A).arrayBuffer())),v=p&&g&&kh(()=>{let A=!1;const C=new o(ct.origin,{body:new Ah,method:"POST",get duplex(){return A=!0,"half"}}).headers.has("Content-Type");return A&&!C}),b=h&&g&&kh(()=>M.isReadableStream(new u("").body)),y={stream:b&&(A=>A.body)};d&&["text","arrayBuffer","blob","formData","stream"].forEach(A=>{!y[A]&&(y[A]=(C,j)=>{let Q=C&&C[A];if(Q)return Q.call(C);throw new le(`Response type '${A}' is not supported`,le.ERR_NOT_SUPPORT,j)})});const U=async A=>{if(A==null)return 0;if(M.isBlob(A))return A.size;if(M.isSpecCompliantForm(A))return(await new o(ct.origin,{method:"POST",body:A}).arrayBuffer()).byteLength;if(M.isArrayBufferView(A)||M.isArrayBuffer(A))return A.byteLength;if(M.isURLSearchParams(A)&&(A=A+""),M.isString(A))return(await x(A)).byteLength},H=async(A,C)=>{const j=M.toFiniteNumber(A.getContentLength());return j??U(C)};return async A=>{let{url:C,method:j,data:Q,signal:z,cancelToken:Y,timeout:X,onDownloadProgress:W,onUploadProgress:F,responseType:I,headers:ue,withCredentials:P="same-origin",fetchOptions:fe}=Am(A),re=l||fetch;I=I?(I+"").toLowerCase():"text";let he=jy([z,Y&&Y.toAbortSignal()],X),Ke=null;const Ye=he&&he.unsubscribe&&(()=>{he.unsubscribe()});let Ge;try{if(F&&v&&j!=="get"&&j!=="head"&&(Ge=await H(ue,Q))!==0){let w=new o(C,{method:"POST",body:Q,duplex:"half"}),L;if(M.isFormData(Q)&&(L=w.headers.get("content-type"))&&ue.setContentType(L),w.body){const[K,$]=Eh(Ge,Fr(Th(F)));Q=zh(w.body,Nh,K,$)}}M.isString(P)||(P=P?"include":"omit");const S=p&&"credentials"in o.prototype,G={...fe,signal:he,method:j.toUpperCase(),headers:ue.normalize().toJSON(),body:Q,duplex:"half",credentials:S?P:void 0};Ke=p&&new o(C,G);let J=await(p?re(Ke,fe):re(C,G));const ce=b&&(I==="stream"||I==="response");if(b&&(W||ce&&Ye)){const w={};["status","statusText","headers"].forEach(Z=>{w[Z]=J[Z]});const L=M.toFiniteNumber(J.headers.get("content-length")),[K,$]=W&&Eh(L,Fr(Th(W),!0))||[];J=new u(zh(J.body,Nh,K,()=>{$&&$(),Ye&&Ye()}),w)}I=I||"text";let me=await y[M.findKey(y,I)||"text"](J,A);return!ce&&Ye&&Ye(),await new Promise((w,L)=>{zm(w,L,{data:me,headers:yt.from(J.headers),status:J.status,statusText:J.statusText,config:A,request:Ke})})}catch(S){throw Ye&&Ye(),S&&S.name==="TypeError"&&/Load failed|fetch/i.test(S.message)?Object.assign(new le("Network Error",le.ERR_NETWORK,A,Ke),{cause:S.cause||S}):le.from(S,S&&S.code,A,Ke)}}},Oy=new Map,Rm=a=>{let l=a&&a.env||{};const{fetch:o,Request:u,Response:d}=l,p=[u,d,o];let h=p.length,g=h,x,v,b=Oy;for(;g--;)x=p[g],v=b.get(x),v===void 0&&b.set(x,v=g?new Map:ky(l)),b=v;return v};Rm();const eu={http:F0,xhr:Ty,fetch:{get:Rm}};M.forEach(eu,(a,l)=>{if(a){try{Object.defineProperty(a,"name",{value:l})}catch{}Object.defineProperty(a,"adapterName",{value:l})}});const Oh=a=>`- ${a}`,Cy=a=>M.isFunction(a)||a===null||a===!1;function Dy(a,l){a=M.isArray(a)?a:[a];const{length:o}=a;let u,d;const p={};for(let h=0;h<o;h++){u=a[h];let g;if(d=u,!Cy(u)&&(d=eu[(g=String(u)).toLowerCase()],d===void 0))throw new le(`Unknown adapter '${g}'`);if(d&&(M.isFunction(d)||(d=d.get(l))))break;p[g||"#"+h]=d}if(!d){const h=Object.entries(p).map(([x,v])=>`adapter ${x} `+(v===!1?"is not supported by the environment":"is not available in the build"));let g=o?h.length>1?`since :
`+h.map(Oh).join(`
`):" "+Oh(h[0]):"as no adapter specified";throw new le("There is no suitable adapter to dispatch the request "+g,"ERR_NOT_SUPPORT")}return d}const km={getAdapter:Dy,adapters:eu};function Oc(a){if(a.cancelToken&&a.cancelToken.throwIfRequested(),a.signal&&a.signal.aborted)throw new wo(null,a)}function Ch(a){return Oc(a),a.headers=yt.from(a.headers),a.data=kc.call(a,a.transformRequest),["post","put","patch"].indexOf(a.method)!==-1&&a.headers.setContentType("application/x-www-form-urlencoded",!1),km.getAdapter(a.adapter||_o.adapter,a)(a).then(function(u){return Oc(a),u.data=kc.call(a,a.transformResponse,u),u.headers=yt.from(u.headers),u},function(u){return jm(u)||(Oc(a),u&&u.response&&(u.response.data=kc.call(a,a.transformResponse,u.response),u.response.headers=yt.from(u.response.headers))),Promise.reject(u)})}const Om="1.13.3",al={};["object","boolean","number","function","string","symbol"].forEach((a,l)=>{al[a]=function(u){return typeof u===a||"a"+(l<1?"n ":" ")+a}});const Dh={};al.transitional=function(l,o,u){function d(p,h){return"[Axios v"+Om+"] Transitional option '"+p+"'"+h+(u?". "+u:"")}return(p,h,g)=>{if(l===!1)throw new le(d(h," has been removed"+(o?" in "+o:"")),le.ERR_DEPRECATED);return o&&!Dh[h]&&(Dh[h]=!0,console.warn(d(h," has been deprecated since v"+o+" and will be removed in the near future"))),l?l(p,h,g):!0}};al.spelling=function(l){return(o,u)=>(console.warn(`${u} is likely a misspelling of ${l}`),!0)};function My(a,l,o){if(typeof a!="object")throw new le("options must be an object",le.ERR_BAD_OPTION_VALUE);const u=Object.keys(a);let d=u.length;for(;d-- >0;){const p=u[d],h=l[p];if(h){const g=a[p],x=g===void 0||h(g,p,a);if(x!==!0)throw new le("option "+p+" must be "+x,le.ERR_BAD_OPTION_VALUE);continue}if(o!==!0)throw new le("Unknown option "+p,le.ERR_BAD_OPTION)}}const Kr={assertOptions:My,validators:al},tn=Kr.validators;let wi=class{constructor(l){this.defaults=l||{},this.interceptors={request:new wh,response:new wh}}async request(l,o){try{return await this._request(l,o)}catch(u){if(u instanceof Error){let d={};Error.captureStackTrace?Error.captureStackTrace(d):d=new Error;const p=d.stack?d.stack.replace(/^.+\n/,""):"";try{u.stack?p&&!String(u.stack).endsWith(p.replace(/^.+\n.+\n/,""))&&(u.stack+=`
`+p):u.stack=p}catch{}}throw u}}_request(l,o){typeof l=="string"?(o=o||{},o.url=l):o=l||{},o=Si(this.defaults,o);const{transitional:u,paramsSerializer:d,headers:p}=o;u!==void 0&&Kr.assertOptions(u,{silentJSONParsing:tn.transitional(tn.boolean),forcedJSONParsing:tn.transitional(tn.boolean),clarifyTimeoutError:tn.transitional(tn.boolean)},!1),d!=null&&(M.isFunction(d)?o.paramsSerializer={serialize:d}:Kr.assertOptions(d,{encode:tn.function,serialize:tn.function},!0)),o.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?o.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:o.allowAbsoluteUrls=!0),Kr.assertOptions(o,{baseUrl:tn.spelling("baseURL"),withXsrfToken:tn.spelling("withXSRFToken")},!0),o.method=(o.method||this.defaults.method||"get").toLowerCase();let h=p&&M.merge(p.common,p[o.method]);p&&M.forEach(["delete","get","head","post","put","patch","common"],A=>{delete p[A]}),o.headers=yt.concat(h,p);const g=[];let x=!0;this.interceptors.request.forEach(function(C){typeof C.runWhen=="function"&&C.runWhen(o)===!1||(x=x&&C.synchronous,g.unshift(C.fulfilled,C.rejected))});const v=[];this.interceptors.response.forEach(function(C){v.push(C.fulfilled,C.rejected)});let b,y=0,U;if(!x){const A=[Ch.bind(this),void 0];A.unshift(...g),A.push(...v),U=A.length,b=Promise.resolve(o);let C=o;for(;y<U;)b=b.then(A[y++]).then(j=>{C=j!==void 0?j:C}).catch(A[y++]).then(()=>C);return b}U=g.length;let H=o;for(;y<U;){const A=g[y++],C=g[y++];try{H=A(H)}catch(j){C.call(this,j);break}}try{b=Ch.call(this,H)}catch(A){return Promise.reject(A)}for(y=0,U=v.length;y<U;)b=b.then(v[y++]).catch(v[y++]);return b}getUri(l){l=Si(this.defaults,l);const o=Nm(l.baseURL,l.url,l.allowAbsoluteUrls);return Sm(o,l.params,l.paramsSerializer)}};M.forEach(["delete","get","head","options"],function(l){wi.prototype[l]=function(o,u){return this.request(Si(u||{},{method:l,url:o,data:(u||{}).data}))}});M.forEach(["post","put","patch"],function(l){function o(u){return function(p,h,g){return this.request(Si(g||{},{method:l,headers:u?{"Content-Type":"multipart/form-data"}:{},url:p,data:h}))}}wi.prototype[l]=o(),wi.prototype[l+"Form"]=o(!0)});let Uy=class Cm{constructor(l){if(typeof l!="function")throw new TypeError("executor must be a function.");let o;this.promise=new Promise(function(p){o=p});const u=this;this.promise.then(d=>{if(!u._listeners)return;let p=u._listeners.length;for(;p-- >0;)u._listeners[p](d);u._listeners=null}),this.promise.then=d=>{let p;const h=new Promise(g=>{u.subscribe(g),p=g}).then(d);return h.cancel=function(){u.unsubscribe(p)},h},l(function(p,h,g){u.reason||(u.reason=new wo(p,h,g),o(u.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(l){if(this.reason){l(this.reason);return}this._listeners?this._listeners.push(l):this._listeners=[l]}unsubscribe(l){if(!this._listeners)return;const o=this._listeners.indexOf(l);o!==-1&&this._listeners.splice(o,1)}toAbortSignal(){const l=new AbortController,o=u=>{l.abort(u)};return this.subscribe(o),l.signal.unsubscribe=()=>this.unsubscribe(o),l.signal}static source(){let l;return{token:new Cm(function(d){l=d}),cancel:l}}};function qy(a){return function(o){return a.apply(null,o)}}function Ly(a){return M.isObject(a)&&a.isAxiosError===!0}const Bc={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(Bc).forEach(([a,l])=>{Bc[l]=a});function Dm(a){const l=new wi(a),o=fm(wi.prototype.request,l);return M.extend(o,wi.prototype,l,{allOwnKeys:!0}),M.extend(o,l,null,{allOwnKeys:!0}),o.create=function(d){return Dm(Si(a,d))},o}const Ze=Dm(_o);Ze.Axios=wi;Ze.CanceledError=wo;Ze.CancelToken=Uy;Ze.isCancel=jm;Ze.VERSION=Om;Ze.toFormData=il;Ze.AxiosError=le;Ze.Cancel=Ze.CanceledError;Ze.all=function(l){return Promise.all(l)};Ze.spread=qy;Ze.isAxiosError=Ly;Ze.mergeConfig=Si;Ze.AxiosHeaders=yt;Ze.formToJSON=a=>Tm(M.isHTMLForm(a)?new FormData(a):a);Ze.getAdapter=km.getAdapter;Ze.HttpStatusCode=Bc;Ze.default=Ze;const{Axios:G1,AxiosError:Q1,CanceledError:X1,isCancel:Z1,CancelToken:K1,VERSION:J1,all:F1,Cancel:I1,isAxiosError:$1,spread:W1,toFormData:P1,AxiosHeaders:e_,HttpStatusCode:t_,formToJSON:n_,getAdapter:i_,mergeConfig:a_}=Ze,Hy={};let ei=null,En=null,nn=null;const Pe={token:"eco_token",user:"eco_user",userId:"eco_userId",lang:"appLang"},da={token:"agri_token",user:"agri_user",userId:"agri_userId"},By=Hy?.VITE_API_BASE_URL||"/api",Qt=a=>{try{return localStorage.getItem(a)}catch(l){return console.warn(`EcoVision API: не удалось прочитать localStorage key="${a}"`,l),null}},_i=(a,l)=>{try{if(l==null){localStorage.removeItem(a);return}localStorage.setItem(a,String(l))}catch(o){console.warn(`EcoVision API: не удалось записать localStorage key="${a}"`,o)}},Tn=a=>{try{localStorage.removeItem(a)}catch(l){console.warn(`EcoVision API: не удалось удалить localStorage key="${a}"`,l)}},Mm=(a,l=null)=>{if(!a)return l;try{return JSON.parse(a)}catch(o){return console.warn("EcoVision API: не удалось распарсить JSON из localStorage",o),l}},Mh=a=>{try{window.dispatchEvent(new Event(a)),window.dispatchEvent(new Event("auth-changed"))}catch(l){console.warn(`EcoVision API: не удалось отправить событие "${a}"`,l)}},Uh=()=>{Tn(da.token),Tn(da.user),Tn(da.userId),Tn("token"),Tn("user"),Tn("userId")},Ir=a=>a?.user_id||a?.userId||a?.id||a?._id||a?.user?.id||a?.user?._id||a?.user?.user_id||null,qh=(a={})=>{const l=a?.user&&typeof a.user=="object"?a.user:{},o=Ir(a);return{...l,...a,id:o,user_id:a?.user_id||l?.user_id||o,email:l?.email||a?.email||"",name:l?.name||a?.name||a?.full_name||a?.username||a?.email||"",role:l?.role||a?.role||"user"}},Vy=()=>{try{const a=Qt(Pe.token),l=Qt(Pe.user),o=Qt(Pe.userId),u=Qt(da.token),d=Qt(da.user),p=Qt(da.userId),h=a||u,g=l||d,x=o||p;h&&(ei=h),g&&(En=Mm(g,null)),x?nn=x:En&&(nn=Ir(En)),!a&&u&&_i(Pe.token,u),!l&&d&&_i(Pe.user,d),!o&&x&&_i(Pe.userId,x),console.info("EcoVision API: сессия восстановлена",{hasToken:!!ei,userId:nn||null})}catch(a){console.error("EcoVision API: ошибка восстановления сессии",a)}};Vy();const ze={BASE_URL:By,ENDPOINTS:{REGISTER:"/register",LOGIN:"/login",USER_PROFILE:a=>`/user/${a}`,ANALYZE:a=>`/user/${a}/analyze`,ANALYZE_TREE:a=>`/user/${a}/analyze`,ANALYZE_WASTE:a=>`/user/${a}/analyze/waste`,ANALYZE_BY_MODE:(a,l)=>`/user/${a}/analyze/${l}`,PUBLIC_ANALYZE:"/analyze",PUBLIC_ANALYZE_TREE:"/analyze",PUBLIC_ANALYZE_WASTE:"/analyze/waste",PUBLIC_ANALYZE_BY_MODE:a=>`/analyze/${a}`,HISTORY:a=>`/user/${a}/history`,SERVICE_REQUEST:a=>`/user/${a}/service-request`,DRONE_REQUEST:a=>`/user/${a}/service-request`,SERVICES_LIST:a=>`/user/${a}/services`,PUBLIC_SERVICE_REQUEST:"/service-request",PUBLIC_DRONE_REQUEST:"/service-request",DASHBOARD:a=>`/user/${a}/dashboard`,DETECTIONS:a=>`/user/${a}/detections`,ECO_ALERTS:a=>`/user/${a}/eco-alerts`,REPORTS:a=>`/user/${a}/reports`,PUBLIC_DASHBOARD:"/dashboard",PUBLIC_DETECTIONS:"/detections",PUBLIC_ECO_ALERTS:"/eco-alerts",PUBLIC_REPORTS:"/reports",LIBRARY:"/library",LIBRARY_ITEM:a=>`/library/${a}`,SAVE_FAVORITE:(a,l)=>`/user/${a}/save/${l}`,FAVORITES:a=>`/user/${a}/favorites`}},Te=Ze.create({baseURL:ze.BASE_URL,timeout:2e4});Te.interceptors.request.use(a=>{const l=ei||Qt(Pe.token),o=Qt(Pe.lang)||"ru";return a.headers||(a.headers={}),l&&(a.headers.Authorization=`Bearer ${l}`),a.headers["Accept-Language"]||(a.headers["Accept-Language"]=o),a},a=>Promise.reject(a));Te.interceptors.response.use(a=>a,a=>(a?.response?.status===401&&console.warn("EcoVision API: 401 Unauthorized. Сессия может быть устаревшей."),Promise.reject(a)));const lt={saveSession(a,l){const o=qh(l),u=Ir(o);return ei=a||null,En=o||null,nn=u||null,a&&_i(Pe.token,a),o&&_i(Pe.user,JSON.stringify(o)),u&&_i(Pe.userId,u),Uh(),console.info("EcoVision API: сессия сохранена",{email:o?.email||null,userId:nn}),Mh("user-login"),o},clear(){ei=null,En=null,nn=null,Tn(Pe.token),Tn(Pe.user),Tn(Pe.userId),Uh(),console.info("EcoVision API: сессия очищена"),Mh("user-logout")},getToken(){if(ei)return ei;const a=Qt(Pe.token);return a&&(ei=a),a},getUser(){if(En)return En;const a=Qt(Pe.user);if(!a)return null;const l=Mm(a,null);return l?(En=qh(l),En):null},getUserId(){if(nn)return nn;const a=Qt(Pe.userId);if(a&&a!=="undefined"&&a!=="null")return nn=a,a;const l=this.getUser(),o=Ir(l);return o&&(nn=o,_i(Pe.userId,o)),o},isAuthenticated(){return!!this.getToken()}},Um=a=>a||Qt(Pe.lang)||"ru",bt=()=>{const a=lt.getUserId();return!a||a==="undefined"||a==="null"?null:a},ua=()=>{const a=bt();if(!a)throw new Error("EcoVision API: пользователь не авторизован или userId отсутствует.");return a},Yy=(a,l="tree",o={})=>{if(!a)throw new Error("EcoVision API: файл для анализа не передан.");const u=new FormData;return u.append("file",a),u.append("mode",l),Object.entries(o).forEach(([d,p])=>{if(!(p==null||p==="")){if(Array.isArray(p)||typeof p=="object"){u.append(d,JSON.stringify(p));return}u.append(d,String(p))}}),u},qm=async({file:a,mode:l,privateEndpoint:o,publicEndpoint:u,lang:d,extraData:p={}})=>{const h=bt(),g=Yy(a,l,p),x={"Accept-Language":Um(d)};return h&&typeof o=="function"?Te.post(o(h),g,{headers:x}):Te.post(u,g,{headers:x})},Vc=(a,l={})=>qm({file:a,mode:"tree",privateEndpoint:ze.ENDPOINTS.ANALYZE_TREE,publicEndpoint:ze.ENDPOINTS.PUBLIC_ANALYZE_TREE,lang:l.lang,extraData:{source:l.source||"upload",areaType:l.areaType||"urban_green_zone",latitude:l.latitude,longitude:l.longitude,locationName:l.locationName}}),Lm=(a,l={})=>qm({file:a,mode:"waste",privateEndpoint:ze.ENDPOINTS.ANALYZE_WASTE,publicEndpoint:ze.ENDPOINTS.PUBLIC_ANALYZE_WASTE,lang:l.lang,extraData:{source:l.source||"upload",areaType:l.areaType||"urban_area",latitude:l.latitude,longitude:l.longitude,locationName:l.locationName}}),Gy=(a,l="tree",o={})=>{const u=String(l||"").toLowerCase();if(u==="waste"||u==="trash"||u==="garbage")return Lm(a,o);if(u==="tree"||u==="plant"||u==="leaf"||u==="greenery")return Vc(a,o);throw new Error(`EcoVision API: неизвестный режим анализа "${l}".`)},Hm=(a={})=>({...a,project:a.project||"EcoVision",source:a.source||"ecovision_frontend",language:a.language||Um(),created_at:a.created_at||new Date().toISOString()}),Qy=(a,l=bt())=>{const o=Hm(a);return l?Te.post(ze.ENDPOINTS.SERVICE_REQUEST(l),o):Te.post(ze.ENDPOINTS.PUBLIC_SERVICE_REQUEST,o)},Xy=(a,l=bt())=>{const o=Hm({...a,type:a?.type||"environmental_inspection"});return l?Te.post(ze.ENDPOINTS.DRONE_REQUEST(l),o):Te.post(ze.ENDPOINTS.PUBLIC_DRONE_REQUEST,o)},jn={register:a=>Te.post(ze.ENDPOINTS.REGISTER,a),login:a=>Te.post(ze.ENDPOINTS.LOGIN,a),getUserProfile:(a=bt())=>{const l=a||ua();return Te.get(ze.ENDPOINTS.USER_PROFILE(l))},updateUserProfile:(a,l=bt())=>{const o=l||ua();return Te.patch(ze.ENDPOINTS.USER_PROFILE(o),a)},analyzeTree:Vc,analyzeWaste:Lm,analyzeByMode:Gy,analyzeLeaf:Vc,getHistory:(a=bt())=>{const l=a||ua();return Te.get(ze.ENDPOINTS.HISTORY(l))},createServiceRequest:Qy,createDroneRequest:Xy,getServices:(a=bt())=>{const l=a||ua();return Te.get(ze.ENDPOINTS.SERVICES_LIST(l))},getDashboard:(a=bt())=>a?Te.get(ze.ENDPOINTS.DASHBOARD(a)):Te.get(ze.ENDPOINTS.PUBLIC_DASHBOARD),getDetections:(a=bt())=>a?Te.get(ze.ENDPOINTS.DETECTIONS(a)):Te.get(ze.ENDPOINTS.PUBLIC_DETECTIONS),getEcoAlerts:(a=bt())=>a?Te.get(ze.ENDPOINTS.ECO_ALERTS(a)):Te.get(ze.ENDPOINTS.PUBLIC_ECO_ALERTS),getReports:(a=bt())=>a?Te.get(ze.ENDPOINTS.REPORTS(a)):Te.get(ze.ENDPOINTS.PUBLIC_REPORTS),getLibrary:()=>Te.get(ze.ENDPOINTS.LIBRARY),getLibraryItem:a=>Te.get(ze.ENDPOINTS.LIBRARY_ITEM(a)),saveFavorite:(a,l=bt())=>{const o=l||ua();return Te.post(ze.ENDPOINTS.SAVE_FAVORITE(o,a))},getFavorites:(a=bt())=>{const l=a||ua();return Te.get(ze.ENDPOINTS.FAVORITES(l))}},Bm={ru:{home:"Главная",analysis:"ИИ-анализ",dashboard:"Панель",services:"Услуги",request:"Заявка",about:"О проекте",login:"Войти",register:"Регистрация",profile:"Мой профиль",logout:"Выйти",logoSubtitle:"Городской ИИ-мониторинг",notifications:"Эко-уведомления",noNotifications:"Нет новых уведомлений",unread:"непрочитанных",notificationWaste:"ИИ обнаружил возможную зону загрязнения",notificationTree:"Анализ дерева завершён: требуется проверка",notificationReport:"Сформирован новый экологический отчёт",time10Min:"10 мин назад",time1Hour:"1 час назад",time2Hours:"2 часа назад",openMenu:"Открыть меню",closeMenu:"Закрыть меню",openNotifications:"Открыть уведомления",openProfile:"Открыть профиль",navigationLabel:"Навигация EcoVision",userFallback:"Пользователь"},en:{home:"Home",analysis:"AI Analysis",dashboard:"Dashboard",services:"Services",request:"Request",about:"About",login:"Login",register:"Register",profile:"My Profile",logout:"Logout",logoSubtitle:"Urban AI Monitoring",notifications:"Eco Alerts",noNotifications:"No new alerts",unread:"unread",notificationWaste:"AI detected a possible pollution zone",notificationTree:"Tree analysis completed: review required",notificationReport:"New environmental report generated",time10Min:"10 min ago",time1Hour:"1 hour ago",time2Hours:"2 hours ago",openMenu:"Open menu",closeMenu:"Close menu",openNotifications:"Open notifications",openProfile:"Open profile",navigationLabel:"EcoVision navigation",userFallback:"User"}},Zy=a=>Bm[a]?a:"ru",Ky=({lang:a="ru",setLang:l,onOpenRegister:o,onOpenLogin:u})=>{const d=go(),p=on(),h=Zy(a),g=Bm[h],x=[{id:"home",label:g.home,href:"/"},{id:"analysis",label:g.analysis,path:"/analysis"},{id:"dashboard",label:g.dashboard,path:"/dashboard"},{id:"services",label:g.services,hash:"services"},{id:"drone-request",label:g.request,path:"/drone-request"},{id:"about",label:g.about,hash:"about"}],v=[{id:1,icon:"♻️",text:g.notificationWaste,time:g.time10Min,read:!1},{id:2,icon:"🌳",text:g.notificationTree,time:g.time1Hour,read:!1},{id:3,icon:"📍",text:g.notificationReport,time:g.time2Hours,read:!0}],[b,y]=T.useState(!1),[U,H]=T.useState(null),[A,C]=T.useState(!1),[j,Q]=T.useState(!1),[z,Y]=T.useState(v);T.useEffect(()=>{Y(S=>{const G=S.reduce((J,ce)=>(J[ce.id]=ce.read,J),{});return[{id:1,icon:"♻️",text:g.notificationWaste,time:g.time10Min,read:G[1]??!1},{id:2,icon:"🌳",text:g.notificationTree,time:g.time1Hour,read:G[2]??!1},{id:3,icon:"📍",text:g.notificationReport,time:g.time2Hours,read:G[3]??!0}]})},[h,g.notificationWaste,g.notificationTree,g.notificationReport,g.time10Min,g.time1Hour,g.time2Hours]);const X=()=>{y(!1),C(!1),Q(!1)},W=()=>{try{return lt.getUser()}catch(S){return console.warn("EcoVision Header: не удалось получить пользователя",S),null}},F=S=>{if(S==="home"){window.scrollTo({top:0,behavior:"smooth"});return}const G=document.getElementById(S);if(!G)return;const me=G.getBoundingClientRect().top+window.pageYOffset-82;window.scrollTo({top:me,behavior:"smooth"})};T.useEffect(()=>{const S=()=>{const ce=W();H(ce||null)},G=ce=>{const me=ce.target;if(!(me instanceof Element))return;const w=me.closest(".ecovision-notifications"),L=me.closest(".ecovision-profile");!w&&!L&&(Q(!1),C(!1))},J=ce=>{ce.key==="Escape"&&X()};return S(),window.addEventListener("storage",S),window.addEventListener("user-login",S),window.addEventListener("user-logout",S),window.addEventListener("auth-changed",S),document.addEventListener("mousedown",G),document.addEventListener("keydown",J),()=>{window.removeEventListener("storage",S),window.removeEventListener("user-login",S),window.removeEventListener("user-logout",S),window.removeEventListener("auth-changed",S),document.removeEventListener("mousedown",G),document.removeEventListener("keydown",J)}},[]),T.useEffect(()=>{if(!p.hash)return;const S=decodeURIComponent(p.hash.replace("#","")),G=window.setTimeout(()=>{F(S)},80);return()=>{window.clearTimeout(G)}},[p.pathname,p.hash]);const I=S=>S.id==="home"?"/":S.path?S.path:`/#${S.hash}`,ue=S=>S.id==="home"?p.pathname==="/"&&!p.hash:S.path?p.pathname===S.path||p.pathname.startsWith(`${S.path}/`):p.pathname==="/"&&p.hash===`#${S.hash}`,P=(S,G)=>{if(G.preventDefault(),X(),S.id==="home"){p.pathname!=="/"?(d("/"),window.requestAnimationFrame(()=>F("home"))):F("home");return}if(S.path){d(S.path);return}const J=S.hash||S.id;if(p.pathname==="/"&&p.hash===`#${J}`){F(J);return}d(`/#${J}`)},fe=S=>{typeof l=="function"&&l(S);try{localStorage.setItem("appLang",S)}catch(G){console.warn("EcoVision Header: не удалось сохранить язык",G)}},re=()=>{if(X(),typeof u=="function"){u();return}d("/login")},he=()=>{if(X(),typeof o=="function"){o();return}d("/register")},Ke=()=>{try{lt.clear()}catch(S){console.warn("EcoVision Header: не удалось очистить сессию",S)}H(null),X(),d("/")},Ye=S=>{Y(G=>G.map(J=>J.id!==S?J:{...J,read:!0}))},Ge=z.filter(S=>!S.read).length;return c.jsxs("header",{className:"ecovision-header",children:[c.jsxs("div",{className:"ecovision-header__container",children:[c.jsx(Re,{to:"/",className:"ecovision-logo",onClick:S=>P(x[0],S),"aria-label":"EcoVision",children:c.jsxs("span",{className:"ecovision-logo__text",children:[c.jsx("span",{className:"ecovision-logo__name",children:"EcoVision"}),c.jsx("span",{className:"ecovision-logo__subtitle",children:g.logoSubtitle})]})}),c.jsxs("button",{type:"button",className:`ecovision-burger ${b?"is-active":""}`,onClick:()=>y(S=>!S),"aria-label":b?g.closeMenu:g.openMenu,"aria-expanded":b,children:[c.jsx("span",{}),c.jsx("span",{}),c.jsx("span",{})]}),c.jsx("nav",{className:`ecovision-nav ${b?"is-open":""}`,"aria-label":g.navigationLabel,children:c.jsx("ul",{className:"ecovision-nav__list",children:x.map(S=>c.jsx("li",{className:"ecovision-nav__item",children:c.jsx("a",{href:I(S),className:`ecovision-nav__link ${ue(S)?"is-active":""}`,onClick:G=>P(S,G),children:S.label})},S.id))})}),c.jsxs("div",{className:"ecovision-header__right",children:[c.jsxs("div",{className:"ecovision-lang",children:[c.jsx("button",{type:"button",className:`ecovision-lang__btn ${h==="ru"?"is-active":""}`,onClick:()=>fe("ru"),children:"RU"}),c.jsx("button",{type:"button",className:`ecovision-lang__btn ${h==="en"?"is-active":""}`,onClick:()=>fe("en"),children:"EN"})]}),U&&c.jsxs("div",{className:"ecovision-notifications",children:[c.jsxs("button",{type:"button",className:"ecovision-icon-btn",onClick:S=>{S.stopPropagation(),Q(G=>!G),C(!1)},"aria-label":g.openNotifications,"aria-expanded":j,children:[c.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"}),c.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),Ge>0&&c.jsx("span",{className:"ecovision-icon-btn__badge",children:Ge})]}),j&&c.jsxs("div",{className:"ecovision-dropdown ecovision-notifications__dropdown",children:[c.jsxs("div",{className:"ecovision-dropdown__header",children:[c.jsx("strong",{children:g.notifications}),Ge>0&&c.jsxs("span",{children:[Ge," ",g.unread]})]}),c.jsx("div",{className:"ecovision-notifications__list",children:z.length>0?z.map(S=>c.jsxs("button",{type:"button",className:`ecovision-notification ${S.read?"":"is-unread"}`,onClick:()=>Ye(S.id),children:[c.jsx("span",{className:"ecovision-notification__icon",children:S.icon}),c.jsxs("span",{className:"ecovision-notification__content",children:[c.jsx("span",{className:"ecovision-notification__text",children:S.text}),c.jsx("span",{className:"ecovision-notification__time",children:S.time})]}),!S.read&&c.jsx("span",{className:"ecovision-notification__dot"})]},S.id)):c.jsx("div",{className:"ecovision-empty-state",children:g.noNotifications})})]})]}),U?c.jsxs("div",{className:"ecovision-profile",children:[c.jsxs("button",{type:"button",className:"ecovision-profile__btn",onClick:S=>{S.stopPropagation(),C(G=>!G),Q(!1)},"aria-label":g.openProfile,"aria-expanded":A,children:[c.jsx("span",{className:"ecovision-profile__avatar",children:U?.name?U.name.charAt(0).toUpperCase():"U"}),c.jsx("span",{className:"ecovision-profile__name",children:U?.name||g.userFallback}),c.jsx("span",{className:"ecovision-profile__arrow",children:A?"▲":"▼"})]}),A&&c.jsxs("div",{className:"ecovision-dropdown ecovision-profile__dropdown",children:[c.jsxs(Re,{to:"/profile",className:"ecovision-dropdown__item",onClick:X,children:[c.jsx("span",{children:"👤"}),g.profile]}),c.jsxs("button",{type:"button",className:"ecovision-dropdown__item ecovision-dropdown__item--danger",onClick:Ke,children:[c.jsx("span",{children:"↪"}),g.logout]})]})]}):c.jsxs("div",{className:"ecovision-auth",children:[c.jsx("button",{type:"button",className:"ecovision-auth__btn ecovision-auth__btn--ghost",onClick:re,children:g.login}),c.jsx("button",{type:"button",className:"ecovision-auth__btn ecovision-auth__btn--primary",onClick:he,children:g.register})]})]})]}),c.jsx("style",{children:`
        .ecovision-header {
          --eco-bg: #061713;
          --eco-bg-light: #0b2721;
          --eco-border: rgba(255, 255, 255, 0.14);
          --eco-text: #f4fffb;
          --eco-muted: rgba(244, 255, 251, 0.68);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-danger: #ef4444;

          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          background:
            radial-gradient(circle at top left, rgba(46, 229, 157, 0.16), transparent 34%),
            linear-gradient(90deg, rgba(6, 23, 19, 0.96), rgba(8, 35, 30, 0.96));
          border-bottom: 1px solid var(--eco-border);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.22);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .ecovision-header__container {
          width: min(1240px, 100%);
          height: 74px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        .ecovision-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: var(--eco-text);
          min-width: 220px;
        }

        .ecovision-logo__icon {
          width: 44px;
          height: 44px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(46, 229, 157, 0.95), rgba(54, 214, 255, 0.85));
          box-shadow: 0 12px 28px rgba(46, 229, 157, 0.22);
          font-size: 24px;
        }

        .ecovision-logo__text {
          display: flex;
          flex-direction: column;
          line-height: 1.05;
        }

        .ecovision-logo__name {
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .ecovision-logo__subtitle {
          margin-top: 4px;
          color: var(--eco-muted);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ecovision-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 1;
        }

        .ecovision-nav__list {
          display: flex;
          align-items: center;
          justify-content: center;
          list-style: none;
          gap: 8px;
          margin: 0;
          padding: 0;
        }

        .ecovision-nav__link {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 38px;
          padding: 9px 13px;
          border-radius: 999px;
          color: var(--eco-muted);
          text-decoration: none;
          font-size: 14px;
          font-weight: 650;
          transition:
            color 0.22s ease,
            background 0.22s ease,
            transform 0.22s ease;
        }

        .ecovision-nav__link:hover {
          color: var(--eco-text);
          background: rgba(255, 255, 255, 0.08);
          transform: translateY(-1px);
        }

        .ecovision-nav__link.is-active {
          color: #071713;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          box-shadow: 0 10px 24px rgba(46, 229, 157, 0.22);
        }

        .ecovision-header__right {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          min-width: fit-content;
        }

        .ecovision-lang {
          display: flex;
          align-items: center;
          padding: 4px;
          gap: 2px;
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
        }

        .ecovision-lang__btn {
          border: none;
          border-radius: 999px;
          background: transparent;
          color: var(--eco-muted);
          padding: 6px 9px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 800;
          transition:
            background 0.2s ease,
            color 0.2s ease;
        }

        .ecovision-lang__btn:hover {
          color: var(--eco-text);
        }

        .ecovision-lang__btn.is-active {
          background: var(--eco-accent);
          color: #061713;
        }

        .ecovision-auth {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .ecovision-auth__btn {
          border: none;
          border-radius: 999px;
          padding: 10px 16px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 750;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease,
            background 0.2s ease;
        }

        .ecovision-auth__btn:hover {
          transform: translateY(-1px);
        }

        .ecovision-auth__btn--ghost {
          color: var(--eco-text);
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--eco-border);
        }

        .ecovision-auth__btn--ghost:hover {
          background: rgba(255, 255, 255, 0.12);
        }

        .ecovision-auth__btn--primary {
          color: #061713;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          box-shadow: 0 12px 28px rgba(46, 229, 157, 0.2);
        }

        .ecovision-auth__btn--primary:hover {
          box-shadow: 0 16px 32px rgba(46, 229, 157, 0.28);
        }

        .ecovision-icon-btn {
          position: relative;
          width: 42px;
          height: 42px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--eco-border);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.06);
          color: var(--eco-text);
          cursor: pointer;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease;
        }

        .ecovision-icon-btn:hover {
          transform: translateY(-1px);
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(46, 229, 157, 0.42);
        }

        .ecovision-icon-btn__badge {
          position: absolute;
          top: -4px;
          right: -3px;
          min-width: 18px;
          height: 18px;
          padding: 0 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          background: #ef4444;
          color: #ffffff;
          border: 2px solid #061713;
          font-size: 10px;
          font-weight: 800;
          line-height: 1;
        }

        .ecovision-notifications,
        .ecovision-profile {
          position: relative;
        }

        .ecovision-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          width: 310px;
          overflow: hidden;
          border-radius: 18px;
          background: #ffffff;
          color: #10211d;
          border: 1px solid rgba(6, 23, 19, 0.08);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.22);
          z-index: 1100;
        }

        .ecovision-dropdown__header {
          padding: 16px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          border-bottom: 1px solid rgba(6, 23, 19, 0.08);
        }

        .ecovision-dropdown__header strong {
          font-size: 16px;
        }

        .ecovision-dropdown__header span {
          color: #64756f;
          font-size: 12px;
          font-weight: 650;
        }

        .ecovision-notifications__list {
          max-height: 360px;
          overflow-y: auto;
          padding: 8px;
        }

        .ecovision-notification {
          position: relative;
          width: 100%;
          display: grid;
          grid-template-columns: 34px 1fr 10px;
          align-items: center;
          gap: 10px;
          padding: 12px;
          border: none;
          border-radius: 14px;
          background: transparent;
          color: #10211d;
          text-align: left;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .ecovision-notification:hover {
          background: rgba(46, 229, 157, 0.1);
        }

        .ecovision-notification.is-unread {
          background: rgba(46, 229, 157, 0.12);
        }

        .ecovision-notification__icon {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #eefbf5;
          font-size: 18px;
        }

        .ecovision-notification__content {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .ecovision-notification__text {
          font-size: 13px;
          font-weight: 700;
          line-height: 1.25;
        }

        .ecovision-notification__time {
          color: #6f7f79;
          font-size: 11px;
          font-weight: 600;
        }

        .ecovision-notification__dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10b981;
        }

        .ecovision-empty-state {
          padding: 32px 16px;
          color: #6f7f79;
          text-align: center;
          font-size: 14px;
        }

        .ecovision-profile__btn {
          display: flex;
          align-items: center;
          gap: 9px;
          min-height: 42px;
          padding: 5px 12px 5px 5px;
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
          color: var(--eco-text);
          cursor: pointer;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease;
        }

        .ecovision-profile__btn:hover {
          transform: translateY(-1px);
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(46, 229, 157, 0.42);
        }

        .ecovision-profile__avatar {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          font-size: 14px;
          font-weight: 900;
        }

        .ecovision-profile__name {
          max-width: 120px;
          overflow: hidden;
          color: var(--eco-text);
          font-size: 14px;
          font-weight: 700;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ecovision-profile__arrow {
          color: var(--eco-muted);
          font-size: 9px;
        }

        .ecovision-profile__dropdown {
          width: 230px;
          padding: 8px;
        }

        .ecovision-dropdown__item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 13px;
          border: none;
          border-radius: 12px;
          background: transparent;
          color: #10211d;
          text-decoration: none;
          text-align: left;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition:
            background 0.2s ease,
            color 0.2s ease;
        }

        .ecovision-dropdown__item:hover {
          background: rgba(46, 229, 157, 0.12);
          color: #047857;
        }

        .ecovision-dropdown__item--danger {
          color: var(--eco-danger);
        }

        .ecovision-dropdown__item--danger:hover {
          background: rgba(239, 68, 68, 0.1);
          color: #b91c1c;
        }

        .ecovision-burger {
          display: none;
          position: relative;
          width: 42px;
          height: 42px;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--eco-border);
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.06);
          cursor: pointer;
        }

        .ecovision-burger span {
          position: absolute;
          width: 20px;
          height: 2px;
          border-radius: 999px;
          background: var(--eco-text);
          transition:
            transform 0.24s ease,
            opacity 0.24s ease,
            top 0.24s ease;
        }

        .ecovision-burger span:nth-child(1) {
          top: 14px;
        }

        .ecovision-burger span:nth-child(2) {
          top: 20px;
        }

        .ecovision-burger span:nth-child(3) {
          top: 26px;
        }

        .ecovision-burger.is-active span:nth-child(1) {
          top: 20px;
          transform: rotate(45deg);
        }

        .ecovision-burger.is-active span:nth-child(2) {
          opacity: 0;
        }

        .ecovision-burger.is-active span:nth-child(3) {
          top: 20px;
          transform: rotate(-45deg);
        }

        @media (max-width: 1120px) {
          .ecovision-header__container {
            padding: 0 18px;
            gap: 12px;
          }

          .ecovision-logo {
            min-width: 190px;
          }

          .ecovision-nav__link {
            padding: 9px 10px;
            font-size: 13px;
          }
        }

        @media (max-width: 980px) {
          .ecovision-burger {
            display: inline-flex;
            order: 3;
          }

          .ecovision-nav {
            position: fixed;
            top: 74px;
            left: 0;
            right: 0;
            height: calc(100vh - 74px);
            display: block;
            padding: 22px;
            background:
              radial-gradient(circle at top left, rgba(46, 229, 157, 0.16), transparent 36%),
              linear-gradient(180deg, rgba(6, 23, 19, 0.98), rgba(8, 35, 30, 0.98));
            transform: translateX(-100%);
            opacity: 0;
            pointer-events: none;
            transition:
              transform 0.28s ease,
              opacity 0.28s ease;
          }

          .ecovision-nav.is-open {
            transform: translateX(0);
            opacity: 1;
            pointer-events: auto;
          }

          .ecovision-nav__list {
            width: min(680px, 100%);
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
          }

          .ecovision-nav__link {
            width: 100%;
            min-height: 52px;
            justify-content: flex-start;
            padding: 15px 16px;
            border-radius: 16px;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.1);
            font-size: 15px;
          }

          .ecovision-header__right {
            margin-left: auto;
          }
        }

        @media (max-width: 720px) {
          .ecovision-header__container {
            height: 70px;
            padding: 0 12px;
          }

          .ecovision-nav {
            top: 70px;
            height: calc(100vh - 70px);
          }

          .ecovision-logo {
            min-width: auto;
          }

          .ecovision-logo__subtitle {
            display: none;
          }

          .ecovision-logo__name {
            font-size: 19px;
          }

          .ecovision-header__right {
            gap: 8px;
          }

          .ecovision-auth {
            gap: 6px;
          }

          .ecovision-auth__btn {
            padding: 9px 11px;
            font-size: 12px;
          }

          .ecovision-profile__name {
            display: none;
          }

          .ecovision-dropdown {
            right: -48px;
          }
        }

        @media (max-width: 520px) {
          .ecovision-logo__text {
            display: none;
          }

          .ecovision-logo__icon {
            width: 40px;
            height: 40px;
            border-radius: 14px;
            font-size: 22px;
          }

          .ecovision-lang__btn {
            padding: 6px 7px;
          }

          .ecovision-auth__btn {
            padding: 8px 9px;
          }

          .ecovision-icon-btn,
          .ecovision-burger {
            width: 40px;
            height: 40px;
          }

          .ecovision-dropdown {
            width: min(310px, calc(100vw - 24px));
            right: -58px;
          }

          .ecovision-profile__dropdown {
            width: 220px;
          }
        }
      `})]})},Vm={ru:{eyebrow:"Платформа экологического мониторинга",title:"EcoVision помогает городам быстрее находить экологические проблемы",subtitle:"Система использует дроны, компьютерное зрение и ГИС-карты, чтобы обнаруживать мусор, зоны загрязнения и визуальные признаки стресса у городских деревьев.",primaryCta:"Протестировать ИИ",secondaryCta:"Заказать обследование",dashboardCta:"Открыть панель",statArea:"км² территории в демо-мониторинге",statWaste:"зон загрязнения найдено",statTrees:"деревьев отмечено пилотным модулем",statAlerts:"активных эко-уведомлений",problemEyebrow:"Проблема",problemTitle:"Ручной экологический мониторинг слишком медленный",problemSubtitle:"Городские службы часто узнают о мусоре, загрязнённых участках и проблемах зелёных зон слишком поздно. Большие территории сложно регулярно проверять вручную.",problem1Title:"Разрозненные данные",problem1Text:"Фотографии, жалобы и отчёты часто хранятся отдельно и не дают полной картины состояния территории.",problem2Title:"Медленная реакция",problem2Text:"Инспекторам нужно много времени, чтобы объехать парки, дворы, промышленные зоны и окраины города.",problem3Title:"Нет карты рисков",problem3Text:"Без привязки к карте сложно понять, где проблемы повторяются и какие зоны требуют приоритетной проверки.",solutionEyebrow:"Решение",solutionTitle:"EcoVision превращает изображения в экологическую аналитику",solutionSubtitle:"Платформа анализирует фото с дронов или загруженные изображения, направляет их в нужную AI-ветку и отображает результат в формате, удобном для городского оператора.",featureWasteTitle:"Детекция мусора",featureWasteText:"Отдельная AI-ветка предназначена для поиска мусора, скоплений отходов и потенциальных стихийных свалок.",featureTreeTitle:"Анализ деревьев",featureTreeText:"MVP использует модель, обученную на листьях яблони, как пилот для декоративных яблонь и визуально похожих городских деревьев. В дальнейшем будут добавлены ии-модели для других видов деревьев.",featureMapTitle:"ГИС-карта",featureMapText:"Результаты анализа можно отображать на карте как маркеры, зоны риска и тепловые участки.",featureAlertsTitle:"Эко-уведомления",featureAlertsText:"Система помогает быстро выделять участки, которые требуют проверки или реагирования городских служб.",howEyebrow:"Как это работает",howTitle:"От снимка до решения — за несколько шагов",step1Title:"Сбор данных",step1Text:"Дрон или пользователь загружает фото городской территории: парка, двора, зелёной зоны, мусора или дерева.",step2Title:"Выбор AI-модуля",step2Text:"Backend направляет изображение в нужную ветку: анализ мусора или пилотный анализ декоративной яблони.",step3Title:"Карта и уведомления",step3Text:"Результаты появляются в панели: оператор видит карту, статистику, проблемные зоны и эко-уведомления.",step4Title:"Реагирование",step4Text:"Городская служба получает приоритетный список участков для проверки, уборки или повторного обследования.",servicesEyebrow:"Услуги",servicesTitle:"Что можно заказать через EcoVision",servicesSubtitle:"EcoVision можно использовать как цифровую платформу и как сервис обследования территорий с помощью дронов.",service1Title:"Обследование территории дроном",service1Text:"Сбор фото и видео с городской территории: парки, дворы, промышленные зоны, окраины и зелёные участки.",service2Title:"ИИ-анализ изображений",service2Text:"Проверка изображений на наличие мусора, зон загрязнения и визуальных признаков стресса у деревьев.",service3Title:"Экологический отчёт",service3Text:"Формирование отчёта с проблемными зонами, приоритетами, статистикой и рекомендациями для городской службы.",service4Title:"Городская панель мониторинга",service4Text:"Демонстрационная панель с картой, уведомлениями, фильтрами и аналитикой по экологическим событиям.",requestService:"Оставить заявку",audienceEyebrow:"Для кого",audienceTitle:"EcoVision подходит для городских и экологических команд",audienceMunicipal:"Муниципалитеты",audienceMunicipalText:"Мониторинг парков, дворов, окраин и общественных пространств.",audienceEco:"Экологические службы",audienceEcoText:"Быстрое выявление загрязнённых участков и зон риска.",audienceSmart:"Проекты умного города",audienceSmartText:"Интеграция экологических данных в городскую цифровую инфраструктуру.",audienceOperators:"Операторы инфраструктуры",audienceOperatorsText:"Контроль состояния территорий, зелёных зон и объектов обслуживания.",aboutEyebrow:"О проекте",aboutTitle:"EcoVision — это не просто детектор мусора",aboutText1:"EcoVision позиционируется как платформа городской экологической аналитики. Её задача — не заменить специалистов, а ускорить обнаружение проблем и помочь принимать решения на основе данных.",aboutText2:"В демонстрационной версии проект показывает две AI-ветки: модуль детекции мусора и пилотный анализ декоративных яблонь. Такой подход позволяет показать работающий MVP сейчас и расширить систему позже.",aboutPoint1:"Дроны для быстрого сбора данных",aboutPoint2:"Две AI-ветки: мусор и пилотный анализ деревьев",aboutPoint3:"ГИС-карта для отображения проблемных зон",aboutPoint4:"Отчёты и уведомления для городских служб",finalTitle:"Город видит экологические проблемы раньше",finalSubtitle:"Запустите демонстрационный анализ или оставьте заявку на обследование территории.",finalPrimary:"Перейти к анализу",finalSecondary:"Заказать обследование"},en:{eyebrow:"Environmental monitoring platform",title:"EcoVision helps cities detect environmental issues faster",subtitle:"The system uses drones, computer vision and GIS maps to detect waste, pollution zones and visual stress signs in urban trees.",primaryCta:"Test AI",secondaryCta:"Request inspection",dashboardCta:"Open dashboard",statArea:"km² in demo monitoring",statWaste:"pollution zones detected",statTrees:"trees marked by pilot module",statAlerts:"active eco alerts",problemEyebrow:"Problem",problemTitle:"Manual environmental monitoring is too slow",problemSubtitle:"City services often learn about waste, polluted areas and green zone issues too late. Large territories are difficult to inspect manually on a regular basis.",problem1Title:"Fragmented data",problem1Text:"Photos, complaints and reports are often stored separately and do not provide a complete picture of the territory.",problem2Title:"Slow response",problem2Text:"Inspectors need a lot of time to cover parks, courtyards, industrial zones and city outskirts.",problem3Title:"No risk map",problem3Text:"Without map-based data, it is difficult to understand where problems repeat and which zones require priority inspection.",solutionEyebrow:"Solution",solutionTitle:"EcoVision turns images into environmental intelligence",solutionSubtitle:"The platform analyzes drone photos or uploaded images, routes them to the correct AI branch and displays results in a city-operator-friendly format.",featureWasteTitle:"Waste detection",featureWasteText:"A separate AI branch is designed to detect litter, waste clusters and possible illegal dumping areas.",featureTreeTitle:"Pilot ornamental apple tree analysis",featureTreeText:"The MVP uses an existing model trained on apple leaves as a pilot for ornamental apple trees and visually similar urban trees.",featureMapTitle:"GIS map",featureMapText:"Analysis results can be displayed on the map as markers, risk zones and heat areas.",featureAlertsTitle:"Eco alerts",featureAlertsText:"The system helps highlight areas that require inspection or response from city services.",howEyebrow:"How it works",howTitle:"From image to decision in a few steps",step1Title:"Data collection",step1Text:"A drone or user uploads a photo of an urban area: park, courtyard, green zone, waste or tree.",step2Title:"AI module selection",step2Text:"The backend routes the image to the correct branch: waste analysis or pilot tree analysis.",step3Title:"Map and alerts",step3Text:"Results appear in the dashboard: the operator sees a map, statistics, problem zones and eco alerts.",step4Title:"Response",step4Text:"The city service receives a prioritized list of areas for inspection, cleanup or repeated monitoring.",servicesEyebrow:"Services",servicesTitle:"What can be ordered through EcoVision",servicesSubtitle:"EcoVision can be used as a digital platform and as a drone-based inspection service.",service1Title:"Drone territory inspection",service1Text:"Photo and video collection from urban areas: parks, courtyards, industrial zones, outskirts and green areas.",service2Title:"AI image analysis",service2Text:"Image analysis for waste, pollution zones and visual stress signs in urban trees.",service3Title:"Environmental report",service3Text:"Report generation with problem zones, priorities, statistics and recommendations for city services.",service4Title:"City monitoring dashboard",service4Text:"Demo dashboard with a map, alerts, filters and analytics for environmental events.",requestService:"Submit request",audienceEyebrow:"For whom",audienceTitle:"EcoVision is built for city and environmental teams",audienceMunicipal:"Municipalities",audienceMunicipalText:"Monitoring of parks, courtyards, outskirts and public spaces.",audienceEco:"Environmental services",audienceEcoText:"Fast detection of polluted areas and risk zones.",audienceSmart:"Smart city programs",audienceSmartText:"Integration of environmental data into urban digital infrastructure.",audienceOperators:"Infrastructure operators",audienceOperatorsText:"Control of territories, green zones and service areas.",aboutEyebrow:"About the project",aboutTitle:"EcoVision is more than a trash detector",aboutText1:"EcoVision is positioned as an urban environmental intelligence platform. Its goal is not to replace specialists, but to speed up issue detection and support data-driven decisions.",aboutText2:"The demo version shows two AI branches: a future waste detection module and a pilot ornamental apple tree analysis based on an already trained apple leaf model. This makes it possible to show a working MVP now and expand the system later.",aboutPoint1:"Drones for fast data collection",aboutPoint2:"Two AI branches: waste and pilot tree analysis",aboutPoint3:"GIS map for displaying problem zones",aboutPoint4:"Reports and alerts for city services",finalTitle:"The city sees environmental issues earlier",finalSubtitle:"Start the demo analysis or request a territory inspection.",finalPrimary:"Go to analysis",finalSecondary:"Request inspection"}},Jy=a=>Vm[a]?a:"ru",Fy=({lang:a="ru"})=>{const l=Jy(a),o=Vm[l],u=[{value:l==="ru"?"3,2":"3.2",label:o.statArea},{value:"14",label:o.statWaste},{value:"8",label:o.statTrees},{value:"5",label:o.statAlerts}],d=[{icon:"🧩",title:o.problem1Title,text:o.problem1Text},{icon:"⏱️",title:o.problem2Title,text:o.problem2Text},{icon:"🗺️",title:o.problem3Title,text:o.problem3Text}],p=[{icon:"♻️",title:o.featureWasteTitle,text:o.featureWasteText},{icon:"🌳",title:o.featureTreeTitle,text:o.featureTreeText},{icon:"📍",title:o.featureMapTitle,text:o.featureMapText},{icon:"⚠️",title:o.featureAlertsTitle,text:o.featureAlertsText}],h=[{number:"01",title:o.step1Title,text:o.step1Text},{number:"02",title:o.step2Title,text:o.step2Text},{number:"03",title:o.step3Title,text:o.step3Text},{number:"04",title:o.step4Title,text:o.step4Text}],g=[{icon:"🛰️",title:o.service1Title,text:o.service1Text},{icon:"🧠",title:o.service2Title,text:o.service2Text},{icon:"📄",title:o.service3Title,text:o.service3Text},{icon:"📊",title:o.service4Title,text:o.service4Text}],x=[{icon:"🏛️",title:o.audienceMunicipal,text:o.audienceMunicipalText},{icon:"🌿",title:o.audienceEco,text:o.audienceEcoText},{icon:"🏙️",title:o.audienceSmart,text:o.audienceSmartText},{icon:"🔧",title:o.audienceOperators,text:o.audienceOperatorsText}],v=[o.aboutPoint1,o.aboutPoint2,o.aboutPoint3,o.aboutPoint4];return c.jsxs("main",{className:"ecovision-home",children:[c.jsxs("section",{className:"ecovision-hero",id:"home",children:[c.jsx("div",{className:"ecovision-hero__grid"}),c.jsxs("div",{className:"ecovision-container ecovision-hero__content",children:[c.jsxs("div",{className:"ecovision-hero__left",children:[c.jsxs("div",{className:"ecovision-eyebrow",children:[c.jsx("span",{}),o.eyebrow]}),c.jsx("h1",{children:o.title}),c.jsx("p",{className:"ecovision-hero__subtitle",children:o.subtitle}),c.jsxs("div",{className:"ecovision-hero__actions",children:[c.jsx(Re,{to:"/analysis",className:"ecovision-btn ecovision-btn--primary",children:o.primaryCta}),c.jsx(Re,{to:"/drone-request",className:"ecovision-btn ecovision-btn--ghost",children:o.secondaryCta}),c.jsx(Re,{to:"/dashboard",className:"ecovision-btn ecovision-btn--soft",children:o.dashboardCta})]})]}),c.jsx("div",{className:"ecovision-hero__visual","aria-hidden":"true",children:c.jsxs("div",{className:"ecovision-map-card",children:[c.jsxs("div",{className:"ecovision-map-card__top",children:[c.jsx("span",{children:"EcoVision"}),c.jsx("b",{children:l==="ru"?"Мониторинг":"Monitoring"})]}),c.jsxs("div",{className:"ecovision-map-card__map",children:[c.jsx("div",{className:"ecovision-map-card__lines"}),c.jsx("span",{className:"ecovision-map-marker ecovision-map-marker--one",children:"♻️"}),c.jsx("span",{className:"ecovision-map-marker ecovision-map-marker--two",children:"🌳"}),c.jsx("span",{className:"ecovision-map-marker ecovision-map-marker--three",children:"⚠️"}),c.jsx("div",{className:"ecovision-map-heat ecovision-map-heat--one"}),c.jsx("div",{className:"ecovision-map-heat ecovision-map-heat--two"})]}),c.jsxs("div",{className:"ecovision-map-card__bottom",children:[c.jsxs("div",{children:[c.jsx("strong",{children:"14"}),c.jsx("span",{children:l==="ru"?"событий":"events"})]}),c.jsxs("div",{children:[c.jsx("strong",{children:"87%"}),c.jsx("span",{children:l==="ru"?"приоритет":"priority"})]})]})]})})]}),c.jsx("div",{className:"ecovision-container",children:c.jsx("div",{className:"ecovision-stats",children:u.map(b=>c.jsxs("article",{className:"ecovision-stat",children:[c.jsx("strong",{children:b.value}),c.jsx("span",{children:b.label})]},b.label))})})]}),c.jsx("section",{className:"ecovision-section ecovision-section--light",children:c.jsxs("div",{className:"ecovision-container",children:[c.jsxs("div",{className:"ecovision-section-heading",children:[c.jsxs("div",{className:"ecovision-eyebrow ecovision-eyebrow--dark",children:[c.jsx("span",{}),o.problemEyebrow]}),c.jsx("h2",{children:o.problemTitle}),c.jsx("p",{children:o.problemSubtitle})]}),c.jsx("div",{className:"ecovision-card-grid ecovision-card-grid--three",children:d.map(b=>c.jsxs("article",{className:"ecovision-info-card",children:[c.jsx("div",{className:"ecovision-info-card__icon",children:b.icon}),c.jsx("h3",{children:b.title}),c.jsx("p",{children:b.text})]},b.title))})]})}),c.jsx("section",{className:"ecovision-section ecovision-section--dark",children:c.jsx("div",{className:"ecovision-container",children:c.jsxs("div",{className:"ecovision-split",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"ecovision-eyebrow",children:[c.jsx("span",{}),o.solutionEyebrow]}),c.jsx("h2",{children:o.solutionTitle}),c.jsx("p",{children:o.solutionSubtitle})]}),c.jsx("div",{className:"ecovision-feature-list",children:p.map(b=>c.jsxs("article",{className:"ecovision-feature",children:[c.jsx("div",{className:"ecovision-feature__icon",children:b.icon}),c.jsxs("div",{children:[c.jsx("h3",{children:b.title}),c.jsx("p",{children:b.text})]})]},b.title))})]})})}),c.jsx("section",{className:"ecovision-section ecovision-section--light",children:c.jsxs("div",{className:"ecovision-container",children:[c.jsxs("div",{className:"ecovision-section-heading",children:[c.jsxs("div",{className:"ecovision-eyebrow ecovision-eyebrow--dark",children:[c.jsx("span",{}),o.howEyebrow]}),c.jsx("h2",{children:o.howTitle})]}),c.jsx("div",{className:"ecovision-steps",children:h.map(b=>c.jsxs("article",{className:"ecovision-step",children:[c.jsx("span",{children:b.number}),c.jsx("h3",{children:b.title}),c.jsx("p",{children:b.text})]},b.number))})]})}),c.jsx("section",{className:"ecovision-section ecovision-section--soft",id:"services",children:c.jsxs("div",{className:"ecovision-container",children:[c.jsxs("div",{className:"ecovision-section-heading",children:[c.jsxs("div",{className:"ecovision-eyebrow ecovision-eyebrow--dark",children:[c.jsx("span",{}),o.servicesEyebrow]}),c.jsx("h2",{children:o.servicesTitle}),c.jsx("p",{children:o.servicesSubtitle})]}),c.jsx("div",{className:"ecovision-card-grid ecovision-card-grid--four",children:g.map(b=>c.jsxs("article",{className:"ecovision-service-card",children:[c.jsx("div",{className:"ecovision-service-card__icon",children:b.icon}),c.jsx("h3",{children:b.title}),c.jsx("p",{children:b.text})]},b.title))}),c.jsx("div",{className:"ecovision-center-action",children:c.jsx(Re,{to:"/drone-request",className:"ecovision-btn ecovision-btn--primary-dark",children:o.requestService})})]})}),c.jsx("section",{className:"ecovision-section ecovision-section--light",children:c.jsxs("div",{className:"ecovision-container",children:[c.jsxs("div",{className:"ecovision-section-heading",children:[c.jsxs("div",{className:"ecovision-eyebrow ecovision-eyebrow--dark",children:[c.jsx("span",{}),o.audienceEyebrow]}),c.jsx("h2",{children:o.audienceTitle})]}),c.jsx("div",{className:"ecovision-card-grid ecovision-card-grid--four",children:x.map(b=>c.jsxs("article",{className:"ecovision-audience-card",children:[c.jsx("div",{children:b.icon}),c.jsx("h3",{children:b.title}),c.jsx("p",{children:b.text})]},b.title))})]})}),c.jsx("section",{className:"ecovision-section ecovision-section--dark",id:"about",children:c.jsx("div",{className:"ecovision-container",children:c.jsxs("div",{className:"ecovision-about",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"ecovision-eyebrow",children:[c.jsx("span",{}),o.aboutEyebrow]}),c.jsx("h2",{children:o.aboutTitle}),c.jsx("p",{children:o.aboutText1}),c.jsx("p",{children:o.aboutText2})]}),c.jsx("div",{className:"ecovision-about__panel",children:v.map(b=>c.jsxs("div",{className:"ecovision-about__point",children:[c.jsx("span",{children:"✓"}),c.jsx("p",{children:b})]},b))})]})})}),c.jsx("section",{className:"ecovision-final",children:c.jsxs("div",{className:"ecovision-container ecovision-final__content",children:[c.jsx("h2",{children:o.finalTitle}),c.jsx("p",{children:o.finalSubtitle}),c.jsxs("div",{className:"ecovision-final__actions",children:[c.jsx(Re,{to:"/analysis",className:"ecovision-btn ecovision-btn--primary",children:o.finalPrimary}),c.jsx(Re,{to:"/drone-request",className:"ecovision-btn ecovision-btn--ghost",children:o.finalSecondary})]})]})}),c.jsx("style",{children:`
        .ecovision-home {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-bg-3: #0f3b31;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);

          min-height: 100vh;
          background: #f5fbf8;
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 48px;
          background:
            radial-gradient(circle at 18% 18%, rgba(46, 229, 157, 0.24), transparent 32%),
            radial-gradient(circle at 82% 10%, rgba(54, 214, 255, 0.18), transparent 30%),
            linear-gradient(135deg, #061713 0%, #0b2721 58%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-hero__grid {
          position: absolute;
          inset: 0;
          opacity: 0.17;
          background-image:
            linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(180deg, black, transparent 82%);
          pointer-events: none;
        }

        .ecovision-hero__content {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: minmax(0, 1.08fr) minmax(380px, 0.92fr);
          gap: 54px;
          align-items: center;
        }

        .ecovision-eyebrow {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 14px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white-muted);
          font-size: 13px;
          font-weight: 850;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          backdrop-filter: blur(12px);
        }

        .ecovision-eyebrow span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-eyebrow--dark {
          border-color: rgba(6, 23, 19, 0.09);
          background: rgba(46, 229, 157, 0.1);
          color: #047857;
        }

        .ecovision-hero h1 {
          margin: 24px 0 0;
          max-width: 760px;
          font-size: clamp(44px, 7vw, 78px);
          line-height: 0.94;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-hero__subtitle {
          max-width: 680px;
          margin: 26px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.68;
          font-weight: 500;
        }

        .ecovision-hero__actions,
        .ecovision-final__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 34px;
        }

        .ecovision-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 50px;
          padding: 14px 22px;
          border-radius: 999px;
          text-decoration: none;
          border: none;
          cursor: pointer;
          font-size: 15px;
          font-weight: 850;
          transition:
            transform 0.22s ease,
            box-shadow 0.22s ease,
            background 0.22s ease;
        }

        .ecovision-btn:hover {
          transform: translateY(-2px);
        }

        .ecovision-btn--primary,
        .ecovision-btn--primary-dark {
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 18px 38px rgba(46, 229, 157, 0.23);
        }

        .ecovision-btn--ghost {
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white);
        }

        .ecovision-btn--soft {
          border: 1px solid rgba(46, 229, 157, 0.28);
          background: rgba(46, 229, 157, 0.12);
          color: var(--eco-white);
        }

        .ecovision-btn--primary-dark {
          width: fit-content;
        }

        .ecovision-hero__visual {
          position: relative;
        }

        .ecovision-map-card {
          position: relative;
          overflow: hidden;
          padding: 18px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 34px;
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 34px 100px rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(18px);
        }

        .ecovision-map-card__top,
        .ecovision-map-card__bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
        }

        .ecovision-map-card__top {
          margin-bottom: 16px;
        }

        .ecovision-map-card__top span {
          color: var(--eco-white);
          font-size: 22px;
          font-weight: 950;
          letter-spacing: -0.04em;
        }

        .ecovision-map-card__top b {
          padding: 8px 11px;
          border-radius: 999px;
          background: rgba(46, 229, 157, 0.16);
          color: var(--eco-accent);
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-map-card__map {
          position: relative;
          overflow: hidden;
          min-height: 360px;
          border-radius: 26px;
          background:
            radial-gradient(circle at 30% 32%, rgba(46, 229, 157, 0.17), transparent 24%),
            radial-gradient(circle at 72% 70%, rgba(54, 214, 255, 0.14), transparent 24%),
            linear-gradient(135deg, #09231d, #0f3b31);
        }

        .ecovision-map-card__lines {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px);
          background-size: 42px 42px;
        }

        .ecovision-map-marker {
          position: absolute;
          z-index: 3;
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 16px 34px rgba(0, 0, 0, 0.24);
          font-size: 23px;
        }

        .ecovision-map-marker--one {
          top: 24%;
          left: 20%;
        }

        .ecovision-map-marker--two {
          top: 56%;
          left: 56%;
        }

        .ecovision-map-marker--three {
          top: 34%;
          left: 76%;
        }

        .ecovision-map-heat {
          position: absolute;
          z-index: 1;
          border-radius: 50%;
          filter: blur(8px);
          opacity: 0.62;
        }

        .ecovision-map-heat--one {
          width: 160px;
          height: 160px;
          top: 18%;
          left: 12%;
          background: rgba(245, 158, 11, 0.38);
        }

        .ecovision-map-heat--two {
          width: 210px;
          height: 210px;
          right: 10%;
          bottom: 10%;
          background: rgba(46, 229, 157, 0.32);
        }

        .ecovision-map-card__bottom {
          margin-top: 16px;
        }

        .ecovision-map-card__bottom div {
          flex: 1;
          padding: 16px;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .ecovision-map-card__bottom strong {
          display: block;
          color: var(--eco-white);
          font-size: 28px;
          line-height: 1;
          font-weight: 950;
        }

        .ecovision-map-card__bottom span {
          display: block;
          margin-top: 7px;
          color: var(--eco-white-muted);
          font-size: 13px;
          font-weight: 700;
        }

        .ecovision-stats {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-top: 58px;
        }

        .ecovision-stat {
          padding: 22px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(14px);
        }

        .ecovision-stat strong {
          display: block;
          color: var(--eco-white);
          font-size: 34px;
          line-height: 1;
          font-weight: 950;
          letter-spacing: -0.05em;
        }

        .ecovision-stat span {
          display: block;
          margin-top: 8px;
          color: var(--eco-white-muted);
          font-size: 13px;
          line-height: 1.45;
          font-weight: 700;
        }

        .ecovision-section {
          padding: 92px 0;
        }

        .ecovision-section--light {
          background: #f5fbf8;
        }

        .ecovision-section--soft {
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.12), transparent 32%),
            #eef7f2;
        }

        .ecovision-section--dark {
          background:
            radial-gradient(circle at 18% 20%, rgba(46, 229, 157, 0.16), transparent 34%),
            linear-gradient(135deg, #061713, #0b2721);
          color: var(--eco-white);
        }

        .ecovision-section-heading {
          max-width: 820px;
          margin: 0 auto 42px;
          text-align: center;
        }

        .ecovision-section-heading h2,
        .ecovision-split h2,
        .ecovision-about h2,
        .ecovision-final h2 {
          margin: 20px 0 0;
          font-size: clamp(34px, 5vw, 56px);
          line-height: 1;
          font-weight: 950;
          letter-spacing: -0.065em;
        }

        .ecovision-section-heading p,
        .ecovision-split p,
        .ecovision-about p,
        .ecovision-final p {
          margin: 20px 0 0;
          color: var(--eco-muted);
          font-size: 17px;
          line-height: 1.75;
          font-weight: 500;
        }

        .ecovision-section--dark .ecovision-split p,
        .ecovision-section--dark .ecovision-about p,
        .ecovision-section--dark .ecovision-section-heading p {
          color: var(--eco-white-muted);
        }

        .ecovision-card-grid {
          display: grid;
          gap: 22px;
        }

        .ecovision-card-grid--three {
          grid-template-columns: repeat(3, 1fr);
        }

        .ecovision-card-grid--four {
          grid-template-columns: repeat(4, 1fr);
        }

        .ecovision-info-card,
        .ecovision-service-card,
        .ecovision-audience-card {
          padding: 26px;
          border: 1px solid var(--eco-border);
          border-radius: 28px;
          background: #ffffff;
          box-shadow: 0 18px 50px rgba(9, 35, 29, 0.08);
        }

        .ecovision-info-card__icon,
        .ecovision-service-card__icon,
        .ecovision-audience-card div {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          border-radius: 18px;
          background: #eefbf5;
          font-size: 26px;
        }

        .ecovision-info-card h3,
        .ecovision-service-card h3,
        .ecovision-audience-card h3,
        .ecovision-feature h3,
        .ecovision-step h3 {
          margin: 0;
          color: var(--eco-text);
          font-size: 21px;
          line-height: 1.18;
          font-weight: 900;
          letter-spacing: -0.035em;
        }

        .ecovision-info-card p,
        .ecovision-service-card p,
        .ecovision-audience-card p,
        .ecovision-feature p,
        .ecovision-step p {
          margin: 12px 0 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.7;
          font-weight: 500;
        }

        .ecovision-split {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
          gap: 46px;
          align-items: start;
        }

        .ecovision-section--dark .ecovision-split h2,
        .ecovision-section--dark .ecovision-feature h3,
        .ecovision-section--dark .ecovision-about h2 {
          color: var(--eco-white);
        }

        .ecovision-feature-list {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        .ecovision-feature {
          display: grid;
          grid-template-columns: 54px 1fr;
          gap: 16px;
          padding: 20px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.08);
        }

        .ecovision-feature__icon {
          width: 54px;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: rgba(46, 229, 157, 0.14);
          font-size: 26px;
        }

        .ecovision-feature p {
          color: var(--eco-white-muted);
        }

        .ecovision-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          counter-reset: steps;
        }

        .ecovision-step {
          position: relative;
          padding: 26px;
          overflow: hidden;
          border: 1px solid var(--eco-border);
          border-radius: 28px;
          background: #ffffff;
          box-shadow: 0 18px 50px rgba(9, 35, 29, 0.08);
        }

        .ecovision-step span {
          display: inline-flex;
          margin-bottom: 24px;
          color: #047857;
          font-size: 36px;
          font-weight: 950;
          letter-spacing: -0.07em;
        }

        .ecovision-center-action {
          display: flex;
          justify-content: center;
          margin-top: 38px;
        }

        .ecovision-audience-card {
          text-align: left;
        }

        .ecovision-about {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(360px, 0.95fr);
          gap: 52px;
          align-items: center;
        }

        .ecovision-about__panel {
          padding: 28px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 30px;
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 26px 70px rgba(0, 0, 0, 0.2);
        }

        .ecovision-about__point {
          display: grid;
          grid-template-columns: 34px 1fr;
          gap: 13px;
          align-items: center;
          padding: 16px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .ecovision-about__point:last-child {
          border-bottom: none;
        }

        .ecovision-about__point span {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          font-weight: 950;
        }

        .ecovision-about__point p {
          margin: 0;
          color: var(--eco-white);
          font-size: 15px;
          line-height: 1.5;
          font-weight: 750;
        }

        .ecovision-final {
          padding: 96px 0;
          background:
            radial-gradient(circle at 20% 20%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 80% 20%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713, #0b2721);
          color: var(--eco-white);
          text-align: center;
        }

        .ecovision-final__content {
          max-width: 820px;
        }

        .ecovision-final h2 {
          margin: 0;
        }

        .ecovision-final p {
          max-width: 620px;
          margin: 20px auto 0;
          color: var(--eco-white-muted);
        }

        .ecovision-final__actions {
          justify-content: center;
        }

        @media (max-width: 1040px) {
          .ecovision-hero__content,
          .ecovision-split,
          .ecovision-about {
            grid-template-columns: 1fr;
          }

          .ecovision-card-grid--four {
            grid-template-columns: repeat(2, 1fr);
          }

          .ecovision-steps {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 760px) {
          .ecovision-container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-hero {
            padding: 126px 0 40px;
          }

          .ecovision-hero__content {
            gap: 38px;
          }

          .ecovision-hero__actions,
          .ecovision-final__actions {
            flex-direction: column;
          }

          .ecovision-btn {
            width: 100%;
          }

          .ecovision-stats {
            grid-template-columns: repeat(2, 1fr);
            margin-top: 38px;
          }

          .ecovision-card-grid--three,
          .ecovision-card-grid--four,
          .ecovision-steps {
            grid-template-columns: 1fr;
          }

          .ecovision-section {
            padding: 72px 0;
          }

          .ecovision-map-card__map {
            min-height: 300px;
          }
        }

        @media (max-width: 480px) {
          .ecovision-stats {
            grid-template-columns: 1fr;
          }

          .ecovision-map-card {
            padding: 12px;
            border-radius: 26px;
          }

          .ecovision-map-card__bottom {
            flex-direction: column;
          }

          .ecovision-map-card__bottom div {
            width: 100%;
          }
        }
      `})]})},Ym={ru:{loading:"Загрузка материалов...",eyebrow:"База знаний EcoVision",title:"Экологические материалы и отчёты",subtitle:"Материалы о городском экологическом мониторинге, ИИ-распознавании мусора, состоянии зелёных зон, ГИС-картах и обследованиях с помощью дронов.",backendError:"Не удалось загрузить материалы с сервера. Сейчас показаны демонстрационные материалы для проекта.",fallbackNotice:"Материалы с сервера пока не добавлены. Показаны базовые материалы EcoVision для демонстрации.",readMore:"Открыть материал",close:"Закрыть",updated:"Обновлено",minutes:"мин чтения",featured:"Демо-материал",noArticles:"Материалы пока не найдены",noArticlesSub:"Позже здесь появятся экологические отчёты, инструкции по ИИ-анализу и аналитика по городским территориям.",all:"Все",categoryWaste:"Мусор",categoryTrees:"Деревья",categoryGis:"ГИС",categoryDrone:"Дроны",categoryAi:"ИИ",categoryReports:"Отчёты",testAI:"Протестировать ИИ",openDashboard:"Открыть панель",pageHint:"Эта страница показывает, что EcoVision — не просто детектор мусора, а городская платформа экологической аналитики."},en:{loading:"Loading materials...",eyebrow:"EcoVision Knowledge Base",title:"Environmental Insights & Reports",subtitle:"Materials about urban environmental monitoring, AI waste detection, tree health, GIS maps and drone inspections.",backendError:"Could not load materials from the server. Demo project materials are shown instead.",fallbackNotice:"No server materials have been added yet. Basic EcoVision materials are shown for the demo.",readMore:"Open material",close:"Close",updated:"Updated",minutes:"min read",featured:"Demo material",noArticles:"No materials found yet",noArticlesSub:"Environmental reports, AI guides and urban analytics will appear here later.",all:"All",categoryWaste:"Waste",categoryTrees:"Trees",categoryGis:"GIS",categoryDrone:"Drones",categoryAi:"AI",categoryReports:"Reports",testAI:"Test AI",openDashboard:"Open dashboard",pageHint:"This page shows that EcoVision is not just a trash detector, but a full urban environmental intelligence platform."}},Lh={ru:[{id:"fallback-waste-detection",title:"Как EcoVision обнаруживает мусор и стихийные свалки",description:"ИИ-модуль анализирует изображения городской территории и находит признаки мусора, скоплений отходов и потенциальных зон загрязнения.",content:"Модуль распознавания мусора использует компьютерное зрение для поиска объектов, связанных с загрязнением городской среды. В демонстрационной версии система может анализировать загруженные изображения и выделять зоны, где заметны пластиковый мусор, смешанные отходы, крупные объекты или потенциальные свалки. Для городского оператора это превращается не просто в картинку с рамками, а в понятный экологический сигнал: где находится проблема, насколько она приоритетна и нужно ли отправить участок на проверку.",category:"waste",readTime:4,date:"2026-05-17",tags:["ИИ-распознавание","Мусор","Городской мониторинг"]},{id:"fallback-tree-health",title:"Мониторинг состояния городских деревьев",description:"Пилотный ИИ-модуль анализирует визуальные признаки стресса, пятнистости, ржавчинных поражений и налёта на листьях городских деревьев.",content:"В демонстрационной версии EcoVision можно использовать уже обученный модуль анализа листьев как пилотный инструмент для декоративных городских деревьев. Система не заменяет специалиста по озеленению, но помогает быстрее найти визуальные признаки проблемы: пятнистость, ржавчинные поражения, налёт или общее ухудшение состояния листа. Такой подход хорошо подходит для демонстрации идеи: город получает ранний сигнал и может быстрее направить инспектора или арбориста на проверку.",category:"trees",readTime:5,date:"2026-05-17",tags:["Деревья","Зелёные зоны","Пилотный ИИ"]},{id:"fallback-gis-dashboard",title:"Зачем EcoVision нужна ГИС-панель",description:"Карта превращает отдельные результаты анализа в понятную систему мониторинга: тепловые зоны, уведомления, районы риска и историю обследований.",content:"ГИС-панель — ключевая часть EcoVision. Без карты ИИ-анализ остаётся отдельным результатом по одной фотографии. С картой городская служба видит распределение проблем по территории: где чаще появляется мусор, какие зоны требуют повторной проверки, где ухудшается состояние зелёных насаждений. В демонстрационной версии можно использовать тестовые данные, маркеры и тепловые зоны, чтобы показать полный сценарий работы платформы.",category:"gis",readTime:3,date:"2026-05-17",tags:["ГИС","Тепловые зоны","Эко-уведомления"]},{id:"fallback-drone-monitoring",title:"Обследование городских территорий с помощью дронов",description:"Дроны помогают быстро обследовать парки, дворы, промышленные зоны и окраины города без постоянных ручных инспекций.",content:"Обследование с помощью дронов — это сервисная часть EcoVision. Город или организация может заказать проверку территории, после чего дрон собирает фото, видео и координаты. Затем данные проходят через ИИ-анализ и отображаются на карте. Такой сценарий хорошо подходит для работы с городскими структурами: заказчик получает не просто фотографии, а структурированный экологический отчёт с проблемными зонами и приоритетами.",category:"drone",readTime:4,date:"2026-05-17",tags:["Дроны","Умный город","Обследование"]},{id:"fallback-ai-pipeline",title:"Как работает ИИ-анализ EcoVision",description:"Изображение загружается в систему, ИИ определяет объекты, интерфейс показывает результат, а панель добавляет событие на карту.",content:"Базовый процесс EcoVision можно объяснить просто: пользователь или дрон загружает изображение, сервер отправляет его в модель компьютерного зрения, модель возвращает класс, уверенность и координаты объектов, интерфейс отображает результат, а панель превращает найденную проблему в эко-уведомление. Даже если часть данных в демонстрационной версии тестовая, архитектура выглядит масштабируемой и понятной для развития проекта.",category:"ai",readTime:4,date:"2026-05-17",tags:["ИИ","Компьютерное зрение","Серверный анализ"]},{id:"fallback-reports",title:"Экологические отчёты для городских служб",description:"EcoVision может формировать отчёты по районам: количество проблемных зон, типы рисков, динамика и приоритеты реагирования.",content:"Отчётность делает EcoVision полезным не только как техническую демонстрацию, но и как продукт для городских структур. Система может показывать количество найденных зон загрязнения, проблемных деревьев, уровень риска по районам и историю изменений. Для демонстрационной версии достаточно показать карточки статистики и пример отчёта, чтобы объяснить ценность платформы.",category:"reports",readTime:3,date:"2026-05-17",tags:["Отчёты","Аналитика","Городские службы"]}],en:[{id:"fallback-waste-detection",title:"How EcoVision detects waste and illegal dumping",description:"The AI module analyzes urban images and detects visible signs of litter, waste clusters and possible pollution zones.",content:"The waste detection module uses computer vision to identify pollution-related objects in urban environments. In the demo version, the system can analyze uploaded images and highlight zones with plastic waste, mixed trash, bulky objects or possible dumping areas. For an urban operator, this becomes more than a detection result: it becomes a clear environmental signal with priority and suggested action.",category:"waste",readTime:4,date:"2026-05-17",tags:["AI Detection","Waste","Urban Monitoring"]},{id:"fallback-tree-health",title:"Tree health monitoring for urban green areas",description:"The pilot AI module analyzes visual signs of stress, leaf spots, rust-like symptoms and powdery coating on city trees.",content:"In the EcoVision demo version, the existing leaf analysis model can be positioned as a pilot module for ornamental urban trees. The system does not replace a tree specialist, but helps detect visual symptoms earlier and route suspicious cases for review.",category:"trees",readTime:5,date:"2026-05-17",tags:["Tree Health","Urban Greenery","Pilot AI"]},{id:"fallback-gis-dashboard",title:"Why EcoVision needs a GIS dashboard",description:"A map turns separate AI outputs into a monitoring system with heat zones, alerts, risk areas and inspection history.",content:"The GIS dashboard is a core part of EcoVision. Without a map, AI analysis is just a result for a single image. With a map, city teams can see where problems are concentrated, which areas require attention and how the situation changes over time.",category:"gis",readTime:3,date:"2026-05-17",tags:["GIS","Heat Zones","Eco Alerts"]},{id:"fallback-drone-monitoring",title:"Drone monitoring as a city service",description:"Drones help inspect parks, courtyards, industrial zones and city outskirts faster than manual inspections.",content:"Drone monitoring services represent the service layer of EcoVision. A city or organization can request an inspection, drone data is collected, AI analyzes it and the results appear on the map as structured environmental intelligence.",category:"drone",readTime:4,date:"2026-05-17",tags:["Drones","Smart City","Inspection"]},{id:"fallback-ai-pipeline",title:"How EcoVision AI analysis works",description:"An image is uploaded, AI detects objects, the interface shows the result and the dashboard adds the event to the map.",content:"The basic EcoVision process is simple: the user or drone uploads an image, backend sends it to the computer vision model, the model returns class, confidence and coordinates, the frontend displays the result and the dashboard turns the detection into an eco alert.",category:"ai",readTime:4,date:"2026-05-17",tags:["AI","Computer Vision","Backend Analysis"]},{id:"fallback-reports",title:"Environmental reports for city teams",description:"EcoVision can generate district-level reports: problem zones, risk types, dynamics and response priorities.",content:"Reporting makes EcoVision useful not only as a technical demo, but also as a product for city operators. The system can show detected pollution zones, tree health issues, risk levels and historical changes.",category:"reports",readTime:3,date:"2026-05-17",tags:["Reports","Analytics","City Teams"]}]},$r=["waste","trees","gis","drone","ai","reports"],Hh={ru:[[/AI/gi,"ИИ"],[/Dashboard/gi,"Панель"],[/Eco Alerts/gi,"Эко-уведомления"],[/Reports/gi,"Отчёты"],[/Insights/gi,"Материалы"],[/MVP/gi,"демонстрационная версия"],[/Demo/gi,"демо"],[/GIS/gi,"ГИС"],[/Drone/gi,"Дрон"],[/Drones/gi,"Дроны"],[/Waste Detection/gi,"Распознавание мусора"],[/Tree Health/gi,"Состояние деревьев"],[/Computer Vision/gi,"Компьютерное зрение"],[/Smart City/gi,"Умный город"],[/сельском хозяйстве/gi,"городской экологии"],[/сельского хозяйства/gi,"городской среды"],[/сельское хозяйство/gi,"городская экология"],[/сельскохозяйственн[а-яё]*/gi,"экологический"],[/фермерск[а-яё]*/gi,"городской"],[/фермеров/gi,"городских операторов"],[/фермеры/gi,"городские службы"],[/фермер/gi,"городской оператор"],[/агрономов/gi,"экологических инспекторов"],[/агрономы/gi,"экологические инспекторы"],[/агроном/gi,"экологический инспектор"],[/садов/gi,"зелёных зон"],[/сады/gi,"зелёные зоны"],[/сада/gi,"зелёной зоны"],[/сад/gi,"зелёная зона"],[/полей/gi,"городских территорий"],[/поля/gi,"территории"],[/поле/gi,"территория"],[/урожая/gi,"состояния среды"],[/урожай/gi,"состояние среды"],[/растений/gi,"городских деревьев"],[/растения/gi,"городские деревья"],[/растение/gi,"городское дерево"],[/яблонь/gi,"декоративных городских деревьев"],[/яблони/gi,"городского дерева"],[/яблоня/gi,"городское дерево"],[/болезнях растений/gi,"экологических рисках"],[/болезни растений/gi,"проблемы зелёных зон"],[/болезней растений/gi,"экологических рисков"]],en:[[/agriculture/gi,"urban ecology"],[/agricultural/gi,"environmental"],[/farmers/gi,"city operators"],[/farmer/gi,"city operator"],[/farming/gi,"urban monitoring"],[/agronomists/gi,"environmental inspectors"],[/agronomist/gi,"environmental inspector"],[/orchards/gi,"green zones"],[/orchard/gi,"green zone"],[/fields/gi,"urban areas"],[/field/gi,"urban area"],[/crops/gi,"urban greenery"],[/crop/gi,"urban greenery"],[/plant diseases/gi,"environmental risks"],[/plants/gi,"city trees"],[/plant/gi,"city tree"],[/apple trees/gi,"ornamental city trees"],[/apple tree/gi,"ornamental city tree"]]},Iy=a=>Ym[a]?a:"ru",Yr=(a,l)=>typeof a!="string"?"":(Hh[l]||Hh.ru).reduce((u,[d,p])=>u.replace(d,p),a).trim(),$y=(a,l=0)=>{const o=[a?.category,a?.type,a?.title,a?.description,a?.content,a?.body].filter(Boolean).join(" ").toLowerCase();return o.includes("мусор")||o.includes("свал")||o.includes("отход")||o.includes("trash")||o.includes("waste")||o.includes("dump")?"waste":o.includes("дерев")||o.includes("лист")||o.includes("зелён")||o.includes("зелен")||o.includes("tree")||o.includes("leaf")||o.includes("green")?"trees":o.includes("гис")||o.includes("gis")||o.includes("карта")||o.includes("map")||o.includes("гео")||o.includes("координат")?"gis":o.includes("дрон")||o.includes("drone")||o.includes("uav")||o.includes("бпла")?"drone":o.includes("ии")||o.includes("ai")||o.includes("yolo")||o.includes("opencv")||o.includes("computer vision")||o.includes("нейро")?"ai":o.includes("отчёт")||o.includes("отчет")||o.includes("report")||o.includes("analytics")||o.includes("аналит")?"reports":$r[l%$r.length]},Bh=(a,l)=>{if(!a)return"";const o=new Date(a);return Number.isNaN(o.getTime())?String(a):new Intl.DateTimeFormat(l==="ru"?"ru-RU":"en-US",{day:"2-digit",month:"short",year:"numeric"}).format(o)},Yc=a=>(Lh[a]||Lh.ru).map(o=>({...o,isFallback:!0})),Wy=(a,l,o)=>{const u=Yc(o),d=u[l%u.length],p=Yr(a?.title||a?.name||a?.heading||d.title,o),h=Yr(a?.description||a?.summary||a?.excerpt||a?.content||a?.body||d.description,o),g=Yr(a?.content||a?.body||a?.text||a?.description||a?.summary||d.content,o),x=$y(a,l),v=Array.isArray(a?.tags)&&a.tags.length>0?a.tags.map(b=>Yr(String(b),o)).filter(Boolean):d.tags;return{id:a?.id||a?._id||`backend-article-${l}`,title:p||d.title,description:h||d.description,content:g||d.content,category:x,readTime:Number(a?.readTime||a?.read_time||d.readTime||4),date:a?.date||a?.created_at||a?.updated_at||d.date,tags:v,isFallback:!1}},Cc=({lang:a="ru"})=>{const l=Iy(a),o=Ym[l],[u,d]=T.useState([]),[p,h]=T.useState(!0),[g,x]=T.useState(!1),[v,b]=T.useState(!1),[y,U]=T.useState("all"),[H,A]=T.useState(null);T.useEffect(()=>{let z=!0;return(async()=>{h(!0),x(!1);try{const X=await Te.get("/library"),W=Array.isArray(X.data)?X.data:[];if(!z)return;if(W.length>0){const F=W.map((I,ue)=>Wy(I,ue,l));d(F),b(!1)}else d(Yc(l)),b(!0)}catch(X){if(!z)return;console.warn("EcoVision Library: не удалось загрузить /library",X),d(Yc(l)),x(!0),b(!0)}finally{z&&h(!1)}})(),()=>{z=!1}},[l]),T.useEffect(()=>{if(!H)return;const z=Y=>{Y.key==="Escape"&&A(null)};return document.addEventListener("keydown",z),document.body.style.overflow="hidden",()=>{document.removeEventListener("keydown",z),document.body.style.overflow=""}},[H]);const C=T.useMemo(()=>{const z=u.map(X=>X.category).filter(Boolean),Y=Array.from(new Set(z));return Y.sort((X,W)=>$r.indexOf(X)-$r.indexOf(W)),["all",...Y]},[u]),j=T.useMemo(()=>y==="all"?u:u.filter(z=>z.category===y),[u,y]),Q=z=>({all:o.all,waste:o.categoryWaste,trees:o.categoryTrees,gis:o.categoryGis,drone:o.categoryDrone,ai:o.categoryAi,reports:o.categoryReports})[z]||z;return p?c.jsxs("div",{className:"ecovision-library-loading",children:[c.jsx("div",{className:"ecovision-loader"}),c.jsx("p",{children:o.loading}),c.jsx("style",{children:`
          .ecovision-library-loading {
            min-height: 100vh;
            padding-top: 160px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            gap: 18px;
            background: #061713;
            color: #f4fffb;
            font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }

          .ecovision-loader {
            width: 46px;
            height: 46px;
            border-radius: 50%;
            border: 4px solid rgba(255, 255, 255, 0.14);
            border-top-color: #2ee59d;
            animation: ecovisionSpin 0.8s linear infinite;
          }

          .ecovision-library-loading p {
            margin: 0;
            color: rgba(244, 255, 251, 0.76);
            font-size: 16px;
            font-weight: 600;
          }

          @keyframes ecovisionSpin {
            to {
              transform: rotate(360deg);
            }
          }
        `})]}):c.jsxs("main",{className:"ecovision-library",children:[c.jsxs("section",{className:"ecovision-library__hero",children:[c.jsx("div",{className:"ecovision-library__hero-grid"}),c.jsxs("div",{className:"ecovision-library__container ecovision-library__hero-content",children:[c.jsxs("div",{className:"ecovision-library__eyebrow",children:[c.jsx("span",{className:"ecovision-library__pulse"}),o.eyebrow]}),c.jsx("h1",{children:o.title}),c.jsx("p",{className:"ecovision-library__subtitle",children:o.subtitle}),c.jsxs("div",{className:"ecovision-library__actions",children:[c.jsx(Re,{to:"/analysis",className:"ecovision-library__action ecovision-library__action--primary",children:o.testAI}),c.jsx(Re,{to:"/dashboard",className:"ecovision-library__action ecovision-library__action--ghost",children:o.openDashboard})]}),c.jsx("p",{className:"ecovision-library__hint",children:o.pageHint})]})]}),c.jsx("section",{className:"ecovision-library__content",children:c.jsxs("div",{className:"ecovision-library__container",children:[(g||v)&&c.jsxs("div",{className:`ecovision-library__notice ${g?"is-error":""}`,children:[c.jsx("span",{children:g?"⚠️":"💡"}),c.jsx("p",{children:g?o.backendError:o.fallbackNotice})]}),c.jsx("div",{className:"ecovision-library__filters","aria-label":"EcoVision categories",children:C.map(z=>c.jsx("button",{type:"button",className:`ecovision-library__filter ${y===z?"is-active":""}`,onClick:()=>U(z),children:Q(z)},z))}),j.length>0?c.jsx("div",{className:"ecovision-library__grid",children:j.map(z=>c.jsxs("article",{className:"ecovision-card",children:[c.jsxs("div",{className:"ecovision-card__top",children:[c.jsx("span",{className:`ecovision-card__category ecovision-card__category--${z.category}`,children:Q(z.category)}),z.isFallback&&c.jsx("span",{className:"ecovision-card__featured",children:o.featured})]}),c.jsx("h2",{children:z.title}),c.jsx("p",{className:"ecovision-card__description",children:z.description}),c.jsx("div",{className:"ecovision-card__tags",children:z.tags.slice(0,3).map(Y=>c.jsx("span",{children:Y},`${z.id}-${Y}`))}),c.jsxs("div",{className:"ecovision-card__footer",children:[c.jsxs("div",{className:"ecovision-card__meta",children:[z.date&&c.jsxs("span",{children:[o.updated,": ",Bh(z.date,l)]}),c.jsxs("span",{children:[z.readTime," ",o.minutes]})]}),c.jsxs("button",{type:"button",className:"ecovision-card__button",onClick:()=>A(z),children:[o.readMore,c.jsx("span",{children:"→"})]})]})]},z.id))}):c.jsxs("div",{className:"ecovision-library__empty",children:[c.jsx("div",{className:"ecovision-library__empty-icon",children:c.jsxs("svg",{width:"64",height:"64",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[c.jsx("path",{d:"M4 19.5A2.5 2.5 0 0 1 6.5 17H20"}),c.jsx("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"}),c.jsx("path",{d:"M8 7h8"}),c.jsx("path",{d:"M8 11h8"}),c.jsx("path",{d:"M8 15h5"})]})}),c.jsx("h2",{children:o.noArticles}),c.jsx("p",{children:o.noArticlesSub})]})]})}),H&&c.jsx("div",{className:"ecovision-modal",role:"dialog","aria-modal":"true","aria-labelledby":"ecovision-modal-title",onMouseDown:()=>A(null),children:c.jsxs("div",{className:"ecovision-modal__content",onMouseDown:z=>z.stopPropagation(),children:[c.jsx("button",{type:"button",className:"ecovision-modal__close",onClick:()=>A(null),"aria-label":o.close,children:"×"}),c.jsx("span",{className:`ecovision-card__category ecovision-card__category--${H.category}`,children:Q(H.category)}),c.jsx("h2",{id:"ecovision-modal-title",children:H.title}),c.jsxs("div",{className:"ecovision-modal__meta",children:[H.date&&c.jsxs("span",{children:[o.updated,": ",Bh(H.date,l)]}),c.jsxs("span",{children:[H.readTime," ",o.minutes]})]}),c.jsx("p",{className:"ecovision-modal__lead",children:H.description}),c.jsx("div",{className:"ecovision-modal__body",children:H.content}),c.jsx("div",{className:"ecovision-modal__tags",children:H.tags.map(z=>c.jsx("span",{children:z},`modal-${H.id}-${z}`))})]})}),c.jsx("style",{children:`
        .ecovision-library {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-surface: #ffffff;
          --eco-surface-soft: #f4fbf8;
          --eco-border: rgba(6, 23, 19, 0.09);
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;

          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.1), transparent 34%),
            linear-gradient(180deg, #f5fbf8 0%, #eef7f2 45%, #f8fafb 100%);
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-library__container {
          width: min(1120px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-library__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 78px;
          background:
            radial-gradient(circle at 18% 12%, rgba(46, 229, 157, 0.24), transparent 32%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 58%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-library__hero::after {
          content: '';
          position: absolute;
          inset: auto -10% -120px -10%;
          height: 220px;
          background: #f5fbf8;
          border-radius: 50% 50% 0 0;
          z-index: 0;
        }

        .ecovision-library__hero-grid {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(180deg, black, transparent 82%);
          pointer-events: none;
        }

        .ecovision-library__hero-content {
          position: relative;
          z-index: 1;
          max-width: 920px;
          text-align: center;
        }

        .ecovision-library__eyebrow {
          width: fit-content;
          margin: 0 auto 18px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 14px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white-muted);
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          backdrop-filter: blur(12px);
        }

        .ecovision-library__pulse {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-library__hero h1 {
          margin: 0;
          font-size: clamp(42px, 7vw, 76px);
          line-height: 0.95;
          font-weight: 900;
          letter-spacing: -0.07em;
        }

        .ecovision-library__subtitle {
          max-width: 780px;
          margin: 24px auto 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.65;
          font-weight: 500;
        }

        .ecovision-library__actions {
          margin-top: 34px;
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 14px;
        }

        .ecovision-library__action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 48px;
          padding: 13px 22px;
          border-radius: 999px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 800;
          transition:
            transform 0.22s ease,
            box-shadow 0.22s ease,
            background 0.22s ease;
        }

        .ecovision-library__action:hover {
          transform: translateY(-2px);
        }

        .ecovision-library__action--primary {
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 18px 38px rgba(46, 229, 157, 0.23);
        }

        .ecovision-library__action--ghost {
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white);
        }

        .ecovision-library__hint {
          max-width: 760px;
          margin: 26px auto 0;
          color: rgba(244, 255, 251, 0.58);
          font-size: 14px;
          line-height: 1.7;
        }

        .ecovision-library__content {
          position: relative;
          z-index: 2;
          padding: 30px 0 90px;
        }

        .ecovision-library__notice {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 24px;
          padding: 16px 18px;
          border-radius: 18px;
          border: 1px solid rgba(46, 229, 157, 0.26);
          background: rgba(46, 229, 157, 0.1);
          color: #105842;
        }

        .ecovision-library__notice.is-error {
          border-color: rgba(245, 158, 11, 0.32);
          background: rgba(245, 158, 11, 0.1);
          color: #7a4b05;
        }

        .ecovision-library__notice p {
          margin: 0;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 650;
        }

        .ecovision-library__filters {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin-bottom: 30px;
        }

        .ecovision-library__filter {
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.76);
          color: var(--eco-muted);
          padding: 10px 16px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 800;
          transition:
            transform 0.2s ease,
            color 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-library__filter:hover {
          transform: translateY(-1px);
          color: var(--eco-text);
          border-color: rgba(46, 229, 157, 0.4);
        }

        .ecovision-library__filter.is-active {
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          border-color: transparent;
          box-shadow: 0 12px 28px rgba(46, 229, 157, 0.22);
        }

        .ecovision-library__grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .ecovision-card {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-height: 390px;
          padding: 26px;
          border-radius: 26px;
          border: 1px solid var(--eco-border);
          background:
            linear-gradient(180deg, rgba(255,255,255,0.96), rgba(255,255,255,0.88)),
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.16), transparent 30%);
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
          transition:
            transform 0.24s ease,
            box-shadow 0.24s ease,
            border-color 0.24s ease;
        }

        .ecovision-card:hover {
          transform: translateY(-6px);
          border-color: rgba(46, 229, 157, 0.36);
          box-shadow: 0 26px 70px rgba(9, 35, 29, 0.14);
        }

        .ecovision-card__top {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 22px;
        }

        .ecovision-card__category,
        .ecovision-card__featured {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 900;
          line-height: 1;
          white-space: nowrap;
        }

        .ecovision-card__category {
          padding: 9px 12px;
          background: rgba(46, 229, 157, 0.12);
          color: #047857;
        }

        .ecovision-card__category--waste {
          background: rgba(245, 158, 11, 0.13);
          color: #a15c00;
        }

        .ecovision-card__category--trees {
          background: rgba(16, 185, 129, 0.13);
          color: #047857;
        }

        .ecovision-card__category--gis {
          background: rgba(14, 165, 233, 0.13);
          color: #0369a1;
        }

        .ecovision-card__category--drone {
          background: rgba(99, 102, 241, 0.13);
          color: #4f46e5;
        }

        .ecovision-card__category--ai {
          background: rgba(168, 85, 247, 0.13);
          color: #7e22ce;
        }

        .ecovision-card__category--reports {
          background: rgba(15, 23, 42, 0.08);
          color: #334155;
        }

        .ecovision-card__featured {
          padding: 8px 10px;
          background: #061713;
          color: var(--eco-white);
        }

        .ecovision-card h2 {
          position: relative;
          z-index: 1;
          margin: 0 0 14px;
          color: var(--eco-text);
          font-size: 22px;
          line-height: 1.18;
          font-weight: 900;
          letter-spacing: -0.035em;
        }

        .ecovision-card__description {
          position: relative;
          z-index: 1;
          margin: 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.7;
          font-weight: 500;
        }

        .ecovision-card__tags {
          position: relative;
          z-index: 1;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 22px;
        }

        .ecovision-card__tags span,
        .ecovision-modal__tags span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 7px 10px;
          border-radius: 999px;
          background: #eef7f3;
          color: #31544a;
          font-size: 12px;
          font-weight: 800;
        }

        .ecovision-card__footer {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-top: auto;
          padding-top: 28px;
        }

        .ecovision-card__meta {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 14px;
          color: #7b8a85;
          font-size: 12px;
          font-weight: 700;
        }

        .ecovision-card__button {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: none;
          border-radius: 999px;
          background: #061713;
          color: var(--eco-white);
          padding: 12px 16px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 850;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-card__button:hover {
          transform: translateY(-1px);
          background: #0b2721;
          box-shadow: 0 12px 28px rgba(6, 23, 19, 0.18);
        }

        .ecovision-library__empty {
          padding: 80px 20px;
          text-align: center;
        }

        .ecovision-library__empty-icon {
          width: 132px;
          height: 132px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 28px;
          border-radius: 50%;
          background:
            radial-gradient(circle at 30% 20%, rgba(46, 229, 157, 0.18), transparent 42%),
            #eef7f3;
          color: #8aa098;
        }

        .ecovision-library__empty h2 {
          margin: 0 0 10px;
          color: var(--eco-text);
          font-size: 32px;
          font-weight: 900;
          letter-spacing: -0.04em;
        }

        .ecovision-library__empty p {
          max-width: 520px;
          margin: 0 auto;
          color: var(--eco-muted);
          font-size: 17px;
          line-height: 1.65;
        }

        .ecovision-modal {
          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: rgba(6, 23, 19, 0.72);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .ecovision-modal__content {
          position: relative;
          width: min(780px, 100%);
          max-height: min(760px, calc(100vh - 48px));
          overflow-y: auto;
          padding: 34px;
          border-radius: 30px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.12), transparent 34%),
            #ffffff;
          color: var(--eco-text);
          box-shadow: 0 34px 100px rgba(0, 0, 0, 0.34);
        }

        .ecovision-modal__close {
          position: absolute;
          top: 18px;
          right: 18px;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 50%;
          background: #eef7f3;
          color: #10211d;
          cursor: pointer;
          font-size: 28px;
          line-height: 1;
          transition:
            background 0.2s ease,
            transform 0.2s ease;
        }

        .ecovision-modal__close:hover {
          transform: rotate(8deg);
          background: #dff7ee;
        }

        .ecovision-modal h2 {
          margin: 22px 42px 14px 0;
          color: var(--eco-text);
          font-size: clamp(28px, 4vw, 42px);
          line-height: 1.05;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-modal__meta {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 16px;
          margin-bottom: 22px;
          color: #7b8a85;
          font-size: 13px;
          font-weight: 750;
        }

        .ecovision-modal__lead {
          margin: 0 0 22px;
          color: #31544a;
          font-size: 18px;
          line-height: 1.65;
          font-weight: 650;
        }

        .ecovision-modal__body {
          color: #33413d;
          font-size: 16px;
          line-height: 1.85;
          font-weight: 500;
          white-space: pre-line;
        }

        .ecovision-modal__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 28px;
        }

        @media (max-width: 760px) {
          .ecovision-library__container {
            width: min(100% - 28px, 1120px);
          }

          .ecovision-library__hero {
            padding: 128px 0 66px;
          }

          .ecovision-library__subtitle {
            font-size: 16px;
          }

          .ecovision-library__actions {
            flex-direction: column;
          }

          .ecovision-library__action {
            width: 100%;
          }

          .ecovision-library__grid {
            grid-template-columns: 1fr;
          }

          .ecovision-card {
            min-height: auto;
            padding: 22px;
            border-radius: 22px;
          }

          .ecovision-card__top {
            flex-direction: column;
            align-items: flex-start;
          }

          .ecovision-modal {
            padding: 14px;
          }

          .ecovision-modal__content {
            padding: 26px 22px;
            border-radius: 24px;
          }
        }
      `})]})},Gm={ru:{title:"Регистрация в EcoVision",subtitle:"Создайте аккаунт, чтобы сохранять результаты ИИ-анализа, заявки на обследование и историю экологического мониторинга.",badge:"Новый аккаунт",name:"Имя",namePlaceholder:"Ваше имя",email:"Email",emailPlaceholder:"example@mail.com",phone:"Телефон",phonePlaceholder:"+996 ...",organization:"Организация",organizationPlaceholder:"Например: мэрия, школа, ЖК, эко-служба",location:"Город или район",locationPlaceholder:"Например: Бишкек, Октябрьский район",password:"Пароль",passwordPlaceholder:"Минимум 6 символов",confirmPassword:"Повторите пароль",confirmPasswordPlaceholder:"Введите пароль ещё раз",submit:"Зарегистрироваться",loading:"Создаём аккаунт...",close:"Закрыть",requiredError:"Пожалуйста, заполните обязательные поля.",emailError:"Введите корректный email.",passwordLengthError:"Пароль должен содержать минимум 6 символов.",passwordMatchError:"Пароли не совпадают.",tokenError:"Аккаунт создан, но сервер не вернул токен. Теперь можно войти через форму входа.",serverError:"Ошибка сервера. Попробуйте позже.",networkError:"Не удалось подключиться к серверу.",unknownError:"Ошибка регистрации.",alreadyExists:"Пользователь с таким email уже существует.",successTitle:"Аккаунт создан",successText:"Регистрация прошла успешно. Теперь вы можете использовать функции EcoVision.",accountType:"Тип аккаунта",accountTypeUser:"Городской оператор",accountTypeEco:"Экологическая служба",accountTypeMunicipality:"Муниципалитет",hintTitle:"Что даёт аккаунт?",hint1:"История ИИ-анализов изображений",hint2:"Сохранение заявок на обследование",hint3:"Доступ к панели мониторинга",hint4:"Эко-уведомления и отчёты"},en:{title:"Create an EcoVision account",subtitle:"Create an account to save AI analysis results, inspection requests and environmental monitoring history.",badge:"New account",name:"Name",namePlaceholder:"Your name",email:"Email",emailPlaceholder:"example@mail.com",phone:"Phone",phonePlaceholder:"+996 ...",organization:"Organization",organizationPlaceholder:"For example: municipality, school, housing complex, eco service",location:"City or district",locationPlaceholder:"For example: Bishkek, Oktyabrsky district",password:"Password",passwordPlaceholder:"At least 6 characters",confirmPassword:"Confirm password",confirmPasswordPlaceholder:"Enter password again",submit:"Register",loading:"Creating account...",close:"Close",requiredError:"Please fill in the required fields.",emailError:"Enter a valid email.",passwordLengthError:"Password must contain at least 6 characters.",passwordMatchError:"Passwords do not match.",tokenError:"Account was created, but the server did not return a token. You can now log in using the login form.",serverError:"Server error. Please try again later.",networkError:"Could not connect to the server.",unknownError:"Registration error.",alreadyExists:"A user with this email already exists.",successTitle:"Account created",successText:"Registration was successful. You can now use EcoVision features.",accountType:"Account type",accountTypeUser:"City operator",accountTypeEco:"Environmental service",accountTypeMunicipality:"Municipality",hintTitle:"What does an account provide?",hint1:"AI image analysis history",hint2:"Saved inspection requests",hint3:"Access to the monitoring dashboard",hint4:"Eco alerts and reports"}},Py=a=>Gm[a]?a:"ru",e1=a=>a?.access_token||a?.accessToken||a?.token||a?.jwt||null,t1=a=>a?.user_id||a?.userId||a?.id||a?._id||a?.user?.id||a?.user?._id||a?.user?.user_id||null,n1=(a,l)=>{const o=a?.user&&typeof a.user=="object"?a.user:{},u=t1(a);return{...o,...a,name:o.name||a?.name||l.name,email:o.email||a?.email||l.email,phone:o.phone||a?.phone||l.phone,organization:o.organization||a?.organization||l.organization,location:o.location||a?.location||l.location,role:o.role||a?.role||l.role||"user",id:u,user_id:a?.user_id||o.user_id||u}},i1=(a,l)=>{if(a?.response){const o=a.response.status,u=a.response.data?.message||a.response.data?.error||a.response.data?.detail;return o===409?u||l.alreadyExists:o===400||o===422?u||l.requiredError:o>=500?l.serverError:u||l.unknownError}return a?.request?l.networkError:a?.message||l.unknownError},a1=({lang:a="ru",onClose:l})=>{const o=Py(a),u=Gm[o],[d,p]=T.useState({name:"",email:"",phone:"",organization:"",location:"",role:"user",password:"",confirmPassword:""}),[h,g]=T.useState(!1),[x,v]=T.useState(""),[b,y]=T.useState(""),U=[u.hint1,u.hint2,u.hint3,u.hint4],H=[{value:"user",label:u.accountTypeUser,icon:"👤"},{value:"eco_service",label:u.accountTypeEco,icon:"🌿"},{value:"municipality",label:u.accountTypeMunicipality,icon:"🏛️"}],A=()=>{h||typeof l=="function"&&l()},C=X=>W=>{p(F=>({...F,[X]:W.target.value})),x&&v(""),b&&y("")},j=X=>{p(W=>({...W,role:X})),x&&v(""),b&&y("")},Q=()=>{const X=d.email.trim(),W=d.password.trim(),F=d.confirmPassword.trim();return!d.name.trim()||!X||!W||!F?(v(u.requiredError),!1):/^\S+@\S+\.\S+$/.test(X)?W.length<6?(v(u.passwordLengthError),!1):W!==F?(v(u.passwordMatchError),!1):!0:(v(u.emailError),!1)},z=()=>({name:d.name.trim(),email:d.email.trim(),phone:d.phone.trim(),organization:d.organization.trim(),location:d.location.trim(),role:d.role,password:d.password.trim(),city:d.location.trim(),user_type:d.role,project:"EcoVision",language:o}),Y=async X=>{if(X.preventDefault(),v(""),y(""),!Q())return;g(!0);const W=z();try{const I=(await jn.register(W))?.data||{},ue=e1(I);if(ue){const P=n1(I,W);lt.saveSession(ue,P),window.dispatchEvent(new Event("user-login")),window.dispatchEvent(new Event("auth-changed")),y(u.successText),typeof l=="function"&&l();return}y(u.tokenError)}catch(F){console.error("EcoVision Register: ошибка регистрации",F),v(i1(F,u))}finally{g(!1)}};return c.jsxs("div",{className:"ecovision-register",role:"dialog","aria-modal":"true","aria-labelledby":"ecovision-register-title",onMouseDown:A,children:[c.jsxs("div",{className:"ecovision-register__modal",onMouseDown:X=>X.stopPropagation(),children:[c.jsx("button",{type:"button",className:"ecovision-register__close",onClick:A,disabled:h,"aria-label":u.close,children:"×"}),c.jsxs("div",{className:"ecovision-register__content",children:[c.jsxs("section",{className:"ecovision-register__main",children:[c.jsxs("div",{className:"ecovision-register__badge",children:[c.jsx("span",{children:"🌍"}),u.badge]}),c.jsx("h2",{id:"ecovision-register-title",children:u.title}),c.jsx("p",{className:"ecovision-register__subtitle",children:u.subtitle}),x&&c.jsxs("div",{className:"ecovision-register__error",children:["⚠️ ",x]}),b&&c.jsxs("div",{className:"ecovision-register__success",children:[c.jsx("strong",{children:u.successTitle}),c.jsx("p",{children:b})]}),c.jsxs("form",{className:"ecovision-register__form",onSubmit:Y,children:[c.jsxs("div",{className:"ecovision-register__fields",children:[c.jsxs("label",{children:[c.jsx("span",{children:u.name}),c.jsx("input",{type:"text",placeholder:u.namePlaceholder,value:d.name,onChange:C("name"),required:!0,disabled:h,autoComplete:"name"})]}),c.jsxs("label",{children:[c.jsx("span",{children:u.email}),c.jsx("input",{type:"email",placeholder:u.emailPlaceholder,value:d.email,onChange:C("email"),required:!0,disabled:h,autoComplete:"email"})]}),c.jsxs("label",{children:[c.jsx("span",{children:u.phone}),c.jsx("input",{type:"tel",placeholder:u.phonePlaceholder,value:d.phone,onChange:C("phone"),disabled:h,autoComplete:"tel"})]}),c.jsxs("label",{children:[c.jsx("span",{children:u.organization}),c.jsx("input",{type:"text",placeholder:u.organizationPlaceholder,value:d.organization,onChange:C("organization"),disabled:h,autoComplete:"organization"})]}),c.jsxs("label",{className:"is-wide",children:[c.jsx("span",{children:u.location}),c.jsx("input",{type:"text",placeholder:u.locationPlaceholder,value:d.location,onChange:C("location"),disabled:h})]})]}),c.jsxs("div",{className:"ecovision-register__account-type",children:[c.jsx("span",{children:u.accountType}),c.jsx("div",{children:H.map(X=>c.jsxs("button",{type:"button",className:d.role===X.value?"is-active":"",onClick:()=>j(X.value),disabled:h,children:[c.jsx("b",{children:X.icon}),X.label]},X.value))})]}),c.jsxs("div",{className:"ecovision-register__fields",children:[c.jsxs("label",{children:[c.jsx("span",{children:u.password}),c.jsx("input",{type:"password",placeholder:u.passwordPlaceholder,value:d.password,onChange:C("password"),required:!0,disabled:h,autoComplete:"new-password"})]}),c.jsxs("label",{children:[c.jsx("span",{children:u.confirmPassword}),c.jsx("input",{type:"password",placeholder:u.confirmPasswordPlaceholder,value:d.confirmPassword,onChange:C("confirmPassword"),required:!0,disabled:h,autoComplete:"new-password"})]})]}),c.jsx("button",{type:"submit",className:"ecovision-register__submit",disabled:h,children:h?u.loading:u.submit})]})]}),c.jsxs("aside",{className:"ecovision-register__side",children:[c.jsxs("div",{className:"ecovision-register__visual",children:[c.jsx("div",{className:"ecovision-register__visual-grid"}),c.jsx("span",{className:"marker marker--one",children:"♻️"}),c.jsx("span",{className:"marker marker--two",children:"🌳"}),c.jsx("span",{className:"marker marker--three",children:"📍"}),c.jsx("div",{className:"heat heat--one"}),c.jsx("div",{className:"heat heat--two"})]}),c.jsxs("div",{className:"ecovision-register__hint",children:[c.jsx("h3",{children:u.hintTitle}),c.jsx("ul",{children:U.map(X=>c.jsxs("li",{children:[c.jsx("span",{children:"✓"}),X]},X))})]})]})]})]}),c.jsx("style",{children:`
        .ecovision-register {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);
          --eco-danger: #ef4444;

          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 22px;
          background: rgba(6, 23, 19, 0.72);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-register__modal {
          position: relative;
          width: min(940px, 100%);
          max-height: calc(100vh - 44px);
          overflow-y: auto;
          border-radius: 32px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: #ffffff;
          color: var(--eco-text);
          box-shadow: 0 34px 100px rgba(0, 0, 0, 0.34);
        }

        .ecovision-register__modal::before {
          content: '';
          position: absolute;
          inset: 0;
          height: 7px;
          background: linear-gradient(90deg, var(--eco-accent), var(--eco-accent-2));
          z-index: 2;
        }

        .ecovision-register__close {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 10;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 50%;
          background: #eef7f3;
          color: var(--eco-text);
          cursor: pointer;
          font-size: 28px;
          line-height: 1;
          transition:
            background 0.2s ease,
            transform 0.2s ease,
            opacity 0.2s ease;
        }

        .ecovision-register__close:hover {
          transform: rotate(8deg);
          background: #dff7ee;
        }

        .ecovision-register__close:disabled {
          opacity: 0.55;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-register__content {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(320px, 0.85fr);
          min-height: 620px;
        }

        .ecovision-register__main {
          padding: 38px;
        }

        .ecovision-register__side {
          padding: 38px 30px;
          background:
            radial-gradient(circle at 18% 12%, rgba(46, 229, 157, 0.22), transparent 34%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 62%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-register__badge {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 13px;
          border-radius: 999px;
          background: rgba(46, 229, 157, 0.12);
          color: #047857;
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .ecovision-register h2 {
          margin: 22px 42px 0 0;
          color: var(--eco-text);
          font-size: 36px;
          line-height: 1.05;
          font-weight: 950;
          letter-spacing: -0.06em;
        }

        .ecovision-register__subtitle {
          margin: 14px 0 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.65;
          font-weight: 500;
        }

        .ecovision-register__error,
        .ecovision-register__success {
          margin-top: 18px;
          padding: 14px 16px;
          border-radius: 18px;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 750;
        }

        .ecovision-register__error {
          border: 1px solid rgba(239, 68, 68, 0.24);
          background: rgba(239, 68, 68, 0.1);
          color: #b91c1c;
        }

        .ecovision-register__success {
          border: 1px solid rgba(46, 229, 157, 0.28);
          background: rgba(46, 229, 157, 0.12);
          color: #105842;
        }

        .ecovision-register__success strong,
        .ecovision-register__success p {
          display: block;
          margin: 0;
        }

        .ecovision-register__success p {
          margin-top: 6px;
        }

        .ecovision-register__form {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-top: 24px;
        }

        .ecovision-register__fields {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
        }

        .ecovision-register__fields label {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ecovision-register__fields label.is-wide {
          grid-column: 1 / -1;
        }

        .ecovision-register__fields label span,
        .ecovision-register__account-type > span {
          color: var(--eco-text);
          font-size: 13px;
          font-weight: 850;
        }

        .ecovision-register__fields input {
          width: 100%;
          border: 1px solid var(--eco-border);
          border-radius: 16px;
          background: #f8fbfa;
          color: var(--eco-text);
          padding: 14px 15px;
          outline: none;
          font: inherit;
          font-size: 14px;
          font-weight: 650;
          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease,
            background 0.2s ease,
            opacity 0.2s ease;
        }

        .ecovision-register__fields input:focus {
          border-color: rgba(46, 229, 157, 0.65);
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(46, 229, 157, 0.1);
        }

        .ecovision-register__fields input:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .ecovision-register__account-type {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .ecovision-register__account-type div {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
        }

        .ecovision-register__account-type button {
          min-height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: 1px solid var(--eco-border);
          border-radius: 16px;
          background: #f8fbfa;
          color: var(--eco-muted);
          cursor: pointer;
          font: inherit;
          font-size: 13px;
          font-weight: 850;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            color 0.2s ease,
            border-color 0.2s ease,
            opacity 0.2s ease;
        }

        .ecovision-register__account-type button:hover {
          transform: translateY(-1px);
        }

        .ecovision-register__account-type button.is-active {
          border-color: transparent;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
        }

        .ecovision-register__account-type button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-register__submit {
          min-height: 52px;
          border: none;
          border-radius: 999px;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          padding: 13px 18px;
          cursor: pointer;
          font-size: 15px;
          font-weight: 950;
          box-shadow: 0 16px 36px rgba(46, 229, 157, 0.22);
          transition:
            transform 0.2s ease,
            opacity 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-register__submit:hover {
          transform: translateY(-1px);
          box-shadow: 0 20px 42px rgba(46, 229, 157, 0.28);
        }

        .ecovision-register__submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-register__visual {
          position: relative;
          overflow: hidden;
          min-height: 260px;
          border-radius: 28px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background:
            radial-gradient(circle at 30% 32%, rgba(46, 229, 157, 0.17), transparent 24%),
            radial-gradient(circle at 72% 70%, rgba(54, 214, 255, 0.14), transparent 24%),
            linear-gradient(135deg, #09231d, #0f3b31);
          box-shadow: 0 22px 70px rgba(0, 0, 0, 0.24);
        }

        .ecovision-register__visual-grid {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px);
          background-size: 36px 36px;
        }

        .ecovision-register__visual .marker {
          position: absolute;
          z-index: 3;
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 14px 28px rgba(0, 0, 0, 0.24);
          font-size: 21px;
        }

        .marker--one {
          top: 26%;
          left: 18%;
        }

        .marker--two {
          top: 56%;
          left: 58%;
        }

        .marker--three {
          top: 34%;
          left: 74%;
        }

        .ecovision-register__visual .heat {
          position: absolute;
          z-index: 1;
          border-radius: 50%;
          filter: blur(8px);
          opacity: 0.62;
        }

        .heat--one {
          width: 120px;
          height: 120px;
          top: 18%;
          left: 10%;
          background: rgba(245, 158, 11, 0.38);
        }

        .heat--two {
          width: 170px;
          height: 170px;
          right: 8%;
          bottom: 8%;
          background: rgba(46, 229, 157, 0.32);
        }

        .ecovision-register__hint {
          margin-top: 22px;
          padding: 22px;
          border-radius: 26px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(12px);
        }

        .ecovision-register__hint h3 {
          margin: 0;
          color: var(--eco-white);
          font-size: 24px;
          line-height: 1.1;
          font-weight: 950;
          letter-spacing: -0.05em;
        }

        .ecovision-register__hint ul {
          display: grid;
          gap: 12px;
          margin: 18px 0 0;
          padding: 0;
          list-style: none;
        }

        .ecovision-register__hint li {
          display: grid;
          grid-template-columns: 24px 1fr;
          gap: 10px;
          align-items: center;
          color: var(--eco-white-muted);
          font-size: 14px;
          line-height: 1.45;
          font-weight: 700;
        }

        .ecovision-register__hint li span {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          font-size: 12px;
          font-weight: 950;
        }

        @media (max-width: 860px) {
          .ecovision-register__content {
            grid-template-columns: 1fr;
          }

          .ecovision-register__side {
            display: none;
          }
        }

        @media (max-width: 560px) {
          .ecovision-register {
            padding: 14px;
          }

          .ecovision-register__modal {
            border-radius: 24px;
          }

          .ecovision-register__main {
            padding: 28px 22px;
          }

          .ecovision-register h2 {
            font-size: 30px;
          }

          .ecovision-register__fields,
          .ecovision-register__account-type div {
            grid-template-columns: 1fr;
          }
        }
      `})]})},Qm={ru:{title:"Вход в EcoVision",subtitle:"Войдите в аккаунт, чтобы сохранять историю ИИ-анализов, заявки на обследование и эко-уведомления.",email:"Email",emailPlaceholder:"example@mail.com",password:"Пароль",passwordPlaceholder:"Введите пароль",submit:"Войти",loading:"Входим...",close:"Закрыть",requiredError:"Введите email и пароль.",tokenError:"Сервер не вернул токен авторизации.",invalidCredentials:"Неверный email или пароль.",serverError:"Ошибка сервера. Попробуйте позже.",networkError:"Не удалось подключиться к серверу.",unknownError:"Ошибка входа.",demoHint:"После входа вы сможете сохранять результаты анализа, заявки и данные мониторинга.",secure:"Защищённый вход",accountHint:"Используйте аккаунт EcoVision"},en:{title:"Login to EcoVision",subtitle:"Log in to save AI analysis history, inspection requests and eco alerts.",email:"Email",emailPlaceholder:"example@mail.com",password:"Password",passwordPlaceholder:"Enter password",submit:"Login",loading:"Logging in...",close:"Close",requiredError:"Enter email and password.",tokenError:"The server did not return an authorization token.",invalidCredentials:"Invalid email or password.",serverError:"Server error. Please try again later.",networkError:"Could not connect to the server.",unknownError:"Login error.",demoHint:"After login, you can save analysis results, requests and monitoring data.",secure:"Secure login",accountHint:"Use your EcoVision account"}},o1=a=>Qm[a]?a:"ru",r1=a=>a?.access_token||a?.accessToken||a?.token||a?.jwt||null,l1=a=>a?.user_id||a?.userId||a?.id||a?._id||a?.user?.id||a?.user?._id||a?.user?.user_id||null,s1=(a,l)=>{const o=a?.user&&typeof a.user=="object"?a.user:{},u=l1(a);return{...o,...a,email:o.email||a?.email||l,name:o.name||a?.name||a?.full_name||a?.username||l,id:u,user_id:a?.user_id||o.user_id||u,role:o.role||a?.role||"user"}},c1=(a,l)=>{if(a?.response){const o=a.response.status,u=a.response.data?.message||a.response.data?.error||a.response.data?.detail;return o===401||o===403?u||l.invalidCredentials:o>=500?l.serverError:u||l.unknownError}return a?.request?l.networkError:a?.message||l.unknownError},u1=({lang:a="ru",onClose:l})=>{const o=o1(a),u=Qm[o],[d,p]=T.useState({email:"",password:""}),[h,g]=T.useState(!1),[x,v]=T.useState(""),b=()=>{h||typeof l=="function"&&l()},y=H=>A=>{p(C=>({...C,[H]:A.target.value})),x&&v("")},U=async H=>{H.preventDefault();const A=d.email.trim(),C=d.password.trim();if(!A||!C){v(u.requiredError);return}g(!0),v("");try{const Q=(await jn.login({email:A,password:C}))?.data||{},z=r1(Q);if(!z)throw new Error(u.tokenError);const Y=s1(Q,A);lt.saveSession(z,Y),window.dispatchEvent(new Event("user-login")),window.dispatchEvent(new Event("auth-changed")),typeof l=="function"&&l()}catch(j){console.error("EcoVision Login: ошибка входа",j),v(c1(j,u))}finally{g(!1)}};return c.jsxs("div",{className:"ecovision-login",role:"dialog","aria-modal":"true","aria-labelledby":"ecovision-login-title",onMouseDown:b,children:[c.jsxs("div",{className:"ecovision-login__modal",onMouseDown:H=>H.stopPropagation(),children:[c.jsx("button",{type:"button",className:"ecovision-login__close",onClick:b,disabled:h,"aria-label":u.close,children:"×"}),c.jsxs("div",{className:"ecovision-login__badge",children:[c.jsx("span",{children:"🔐"}),u.secure]}),c.jsx("h2",{id:"ecovision-login-title",children:u.title}),c.jsx("p",{className:"ecovision-login__subtitle",children:u.subtitle}),x&&c.jsxs("div",{className:"ecovision-login__error",children:["⚠️ ",x]}),c.jsxs("form",{className:"ecovision-login__form",onSubmit:U,children:[c.jsxs("label",{children:[c.jsx("span",{children:u.email}),c.jsx("input",{type:"email",placeholder:u.emailPlaceholder,value:d.email,onChange:y("email"),required:!0,disabled:h,autoComplete:"email"})]}),c.jsxs("label",{children:[c.jsx("span",{children:u.password}),c.jsx("input",{type:"password",placeholder:u.passwordPlaceholder,value:d.password,onChange:y("password"),required:!0,disabled:h,autoComplete:"current-password"})]}),c.jsx("button",{type:"submit",className:"ecovision-login__submit",disabled:h,children:h?u.loading:u.submit})]}),c.jsxs("div",{className:"ecovision-login__hint",children:[c.jsx("strong",{children:u.accountHint}),c.jsx("p",{children:u.demoHint})]})]}),c.jsx("style",{children:`
        .ecovision-login {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);
          --eco-danger: #ef4444;

          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 22px;
          background: rgba(6, 23, 19, 0.72);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-login__modal {
          position: relative;
          width: min(460px, 100%);
          overflow: hidden;
          padding: 34px;
          border-radius: 30px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.14), transparent 36%),
            #ffffff;
          color: var(--eco-text);
          box-shadow: 0 34px 100px rgba(0, 0, 0, 0.34);
        }

        .ecovision-login__modal::before {
          content: '';
          position: absolute;
          inset: 0;
          height: 7px;
          background: linear-gradient(90deg, var(--eco-accent), var(--eco-accent-2));
        }

        .ecovision-login__close {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 50%;
          background: #eef7f3;
          color: var(--eco-text);
          cursor: pointer;
          font-size: 28px;
          line-height: 1;
          transition:
            background 0.2s ease,
            transform 0.2s ease,
            opacity 0.2s ease;
        }

        .ecovision-login__close:hover {
          transform: rotate(8deg);
          background: #dff7ee;
        }

        .ecovision-login__close:disabled {
          opacity: 0.55;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-login__badge {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 13px;
          border-radius: 999px;
          background: rgba(46, 229, 157, 0.12);
          color: #047857;
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .ecovision-login__badge span {
          font-size: 15px;
        }

        .ecovision-login h2 {
          margin: 22px 42px 0 0;
          color: var(--eco-text);
          font-size: 34px;
          line-height: 1.05;
          font-weight: 950;
          letter-spacing: -0.06em;
        }

        .ecovision-login__subtitle {
          margin: 14px 0 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.65;
          font-weight: 500;
        }

        .ecovision-login__error {
          margin-top: 18px;
          padding: 14px 16px;
          border-radius: 18px;
          border: 1px solid rgba(239, 68, 68, 0.24);
          background: rgba(239, 68, 68, 0.1);
          color: #b91c1c;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 750;
        }

        .ecovision-login__form {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 24px;
        }

        .ecovision-login__form label {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ecovision-login__form label span {
          color: var(--eco-text);
          font-size: 13px;
          font-weight: 850;
        }

        .ecovision-login__form input {
          width: 100%;
          border: 1px solid var(--eco-border);
          border-radius: 16px;
          background: #f8fbfa;
          color: var(--eco-text);
          padding: 14px 15px;
          outline: none;
          font: inherit;
          font-size: 15px;
          font-weight: 650;
          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease,
            background 0.2s ease,
            opacity 0.2s ease;
        }

        .ecovision-login__form input:focus {
          border-color: rgba(46, 229, 157, 0.65);
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(46, 229, 157, 0.1);
        }

        .ecovision-login__form input:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .ecovision-login__submit {
          min-height: 50px;
          margin-top: 4px;
          border: none;
          border-radius: 999px;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          padding: 13px 18px;
          cursor: pointer;
          font-size: 15px;
          font-weight: 950;
          box-shadow: 0 16px 36px rgba(46, 229, 157, 0.22);
          transition:
            transform 0.2s ease,
            opacity 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-login__submit:hover {
          transform: translateY(-1px);
          box-shadow: 0 20px 42px rgba(46, 229, 157, 0.28);
        }

        .ecovision-login__submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-login__hint {
          margin-top: 22px;
          padding: 16px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-login__hint strong {
          display: block;
          color: var(--eco-text);
          font-size: 14px;
          font-weight: 900;
        }

        .ecovision-login__hint p {
          margin: 7px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          line-height: 1.55;
          font-weight: 600;
        }

        @media (max-width: 520px) {
          .ecovision-login {
            padding: 14px;
          }

          .ecovision-login__modal {
            padding: 28px 22px;
            border-radius: 24px;
          }

          .ecovision-login h2 {
            font-size: 30px;
          }
        }
      `})]})},Xm={ru:{loading:"Загрузка профиля...",loadError:"Ошибка загрузки профиля",notFoundTitle:"Профиль не найден",notFoundText:"Пожалуйста, войдите в систему, чтобы открыть личный кабинет.",loginButton:"На главную",title:"Мой профиль",subtitle:"Личный кабинет EcoVision для истории ИИ-анализов, заявок на экологическое обследование и городских эко-уведомлений.",badge:"Аккаунт EcoVision",name:"Имя",email:"Email",phone:"Телефон",location:"Город или район",organization:"Организация",role:"Тип аккаунта",notSpecified:"Не указано",edit:"Редактировать",save:"Сохранить",saving:"Сохраняем...",cancel:"Отмена",saved:"Профиль успешно обновлён",saveError:"Ошибка сохранения профиля",overview:"Обзор активности",analyses:"ИИ-анализов",requests:"Заявок",alerts:"Эко-уведомлений",since:"С нами с",historyTitle:"Последняя активность",historySubtitle:"Здесь хранятся результаты двух AI-веток EcoVision: анализ мусора и пилотный анализ декоративных яблонь или похожих городских деревьев.",noHistory:"История пока пустая",demoHistory:"Демо-история",backendHistory:"История backend",analysisWaste:"Анализ мусора",analysisWasteText:"Обнаружена потенциальная зона загрязнения в городской территории.",analysisTree:"Пилотный анализ декоративной яблони",analysisTreeText:"Найдены визуальные признаки стресса декоративной яблони или похожего городского дерева.",requestDrone:"Заявка на обследование",requestDroneText:"Создана заявка на экологическое обследование территории дроном.",alertReport:"Экологический отчёт",alertReportText:"Сформирован демонстрационный отчёт по району.",statusCompleted:"Завершено",statusPending:"В обработке",statusGenerated:"Сформировано",quickActions:"Быстрые действия",testAI:"Протестировать ИИ",requestInspection:"Заказать обследование",openDashboard:"Открыть панель",openMaterials:"Материалы",accountInfo:"Информация аккаунта",securityHint:"Данные аккаунта используются для сохранения истории анализов, заявок и отчётов EcoVision.",refresh:"Обновить",logout:"Выйти"},en:{loading:"Loading profile...",loadError:"Profile loading error",notFoundTitle:"Profile not found",notFoundText:"Please log in to open your personal account.",loginButton:"Go home",title:"My Profile",subtitle:"EcoVision personal account for AI analysis history, environmental inspection requests and urban eco alerts.",badge:"EcoVision account",name:"Name",email:"Email",phone:"Phone",location:"City or district",organization:"Organization",role:"Account type",notSpecified:"Not specified",edit:"Edit",save:"Save",saving:"Saving...",cancel:"Cancel",saved:"Profile updated successfully",saveError:"Profile saving error",overview:"Activity overview",analyses:"AI analyses",requests:"Requests",alerts:"Eco alerts",since:"Member since",historyTitle:"Latest activity",historySubtitle:"This section stores results from two EcoVision AI branches: waste analysis and pilot ornamental apple tree analysis.",noHistory:"History is empty yet",demoHistory:"Demo history",backendHistory:"Backend history",analysisWaste:"Waste analysis",analysisWasteText:"A possible pollution zone was detected in an urban area.",analysisTree:"Pilot ornamental apple tree analysis",analysisTreeText:"Visual stress signs were found in an ornamental apple tree or a similar urban tree.",requestDrone:"Inspection request",requestDroneText:"A drone-based environmental inspection request was created.",alertReport:"Environmental report",alertReportText:"A demo district report was generated.",statusCompleted:"Completed",statusPending:"Pending",statusGenerated:"Generated",quickActions:"Quick actions",testAI:"Test AI",requestInspection:"Request inspection",openDashboard:"Open dashboard",openMaterials:"Materials",accountInfo:"Account information",securityHint:"Account data is used to save EcoVision analysis history, requests and reports.",refresh:"Refresh",logout:"Logout"}},d1=a=>Xm[a]?a:"ru",Vh=(a,l)=>{if(!a)return l==="ru"?"Неизвестно":"Unknown";const o=new Date(a);return Number.isNaN(o.getTime())?String(a):new Intl.DateTimeFormat(l==="ru"?"ru-RU":"en-US",{day:"2-digit",month:"short",year:"numeric"}).format(o)},Yh=a=>a?.name||a?.full_name||a?.username||"",f1=(a,l)=>{const o=String(a||"").toLowerCase(),p=l==="ru"?{user:"Городской оператор",eco_service:"Экологическая служба",municipality:"Муниципалитет",admin:"Администратор"}:{user:"City operator",eco_service:"Environmental service",municipality:"Municipality",admin:"Administrator"};return p[o]||a||p.user},p1=a=>{const l=[a?.mode,a?.type,a?.analysis_type,a?.analysisType,a?.label,a?.displayLabel,a?.display_label].filter(Boolean).join(" ").toLowerCase();return l.includes("waste")||l.includes("trash")||l.includes("garbage")||l.includes("pollution")||l.includes("мусор")||l.includes("загряз")},h1=(a,l,o)=>{const u=String(a||"").trim();if(!u)return o;const d=u.toLowerCase();if(l==="ru"){const h={scab:"Тёмная пятнистость листа декоративной яблони.",rust:"Ржавчинные признаки на листе декоративной яблони.",powdery_mildew:"Белый налёт на листе декоративной яблони.",frog_eye_leaf_spot:"Круговая пятнистость листа декоративной яблони.",complex:"Смешанные визуальные признаки стресса декоративного городского дерева.",healthy:"Серьёзных визуальных отклонений не обнаружено."};return h[d]?h[d]:u.replace(/городского дерева/gi,"декоративной яблони или похожего городского дерева").replace(/городское дерево/gi,"декоративная яблоня или похожее городское дерево").replace(/дерева/gi,"декоративной яблони").replace(/яблони/gi,"декоративной яблони")}const p={scab:"Dark leaf spotting on an ornamental apple tree.",rust:"Rust-like signs on an ornamental apple tree leaf.",powdery_mildew:"White powder-like coating on an ornamental apple tree leaf.",frog_eye_leaf_spot:"Circular leaf spotting on an ornamental apple tree.",complex:"Mixed visual stress signs in an ornamental urban tree.",healthy:"No serious visual anomalies detected."};return p[d]?p[d]:u.replace(/urban tree/gi,"ornamental apple tree or similar urban tree").replace(/tree stress/gi,"ornamental apple tree stress")},m1=(a,l,o,u)=>{const d=a?.diagnosis_text||a?.displayLabel||a?.display_label||a?.description||a?.symptom_description||a?.result||a?.label||"";return l?d||o.analysisWasteText:h1(d,u,o.analysisTreeText)},g1=({lang:a="ru"})=>{const l=d1(a),o=Xm[l],u=go(),[d,p]=T.useState(null),[h,g]=T.useState([]),[x,v]=T.useState("demo"),[b,y]=T.useState(!0),[U,H]=T.useState(!1),[A,C]=T.useState(!1),[j,Q]=T.useState(""),[z,Y]=T.useState(""),[X,W]=T.useState(!1),[F,I]=T.useState({name:"",phone:"",location:"",organization:""}),ue=T.useMemo(()=>[{id:"demo-waste",icon:"♻️",title:o.analysisWaste,text:o.analysisWasteText,status:o.statusCompleted,type:"analysis",date:new Date().toISOString()},{id:"demo-tree",icon:"🌳",title:o.analysisTree,text:o.analysisTreeText,status:o.statusCompleted,type:"analysis",date:new Date(Date.now()-864e5).toISOString()},{id:"demo-request",icon:"🛰️",title:o.requestDrone,text:o.requestDroneText,status:o.statusPending,type:"request",date:new Date(Date.now()-2*864e5).toISOString()},{id:"demo-report",icon:"📊",title:o.alertReport,text:o.alertReportText,status:o.statusGenerated,type:"report",date:new Date(Date.now()-3*864e5).toISOString()}],[o]),P=T.useMemo(()=>{const Z=d?.analyses_count||d?.analysis_count||h.filter(_e=>_e.type==="analysis").length||2,ne=d?.requests_count||d?.services_count||h.filter(_e=>_e.type==="request").length||1,oe=d?.alerts_count||h.filter(_e=>_e.type==="report").length||1;return[{icon:"🧠",value:Z,label:o.analyses},{icon:"🛰️",value:ne,label:o.requests},{icon:"⚠️",value:oe,label:o.alerts},{icon:"📅",value:d?.created_at?Vh(d.created_at,l):"2026",label:o.since}]},[d,h,o,l]),fe=Z=>{I({name:Yh(Z),phone:Z?.phone||"",location:Z?.location||Z?.address||Z?.city||"",organization:Z?.organization||Z?.company||""})},re=async()=>{const Z=lt.getUserId();if(!Z||Z==="undefined"){g(ue),v("demo");return}H(!0);try{const[ne,oe]=await Promise.allSettled([Te.get(ze.ENDPOINTS.HISTORY(Z)),Te.get(ze.ENDPOINTS.SERVICES_LIST(Z))]),_e=ne.status==="fulfilled"&&Array.isArray(ne.value.data)?ne.value.data:[],je=oe.status==="fulfilled"&&Array.isArray(oe.value.data)?oe.value.data:[],Xt=_e.map((qe,_t)=>{const ti=p1(qe);return{id:qe.id||qe._id||`history-${_t}`,icon:ti?"♻️":"🌳",title:ti?o.analysisWaste:o.analysisTree,text:m1(qe,ti,o,l),status:o.statusCompleted,type:"analysis",date:qe.created_at||qe.date||qe.timestamp||new Date().toISOString()}}),Ei=je.map((qe,_t)=>({id:qe.id||qe._id||`service-${_t}`,icon:"🛰️",title:o.requestDrone,text:qe.location||qe.address||qe.comment||qe.additional_info||o.requestDroneText,status:qe.status==="completed"?o.statusCompleted:qe.status==="approved"?o.statusGenerated:o.statusPending,type:"request",date:qe.created_at||qe.date||qe.preferred_date||new Date().toISOString()})),Ti=[...Xt,...Ei].sort((qe,_t)=>new Date(_t.date)-new Date(qe.date));Ti.length>0?(g(Ti),v("backend")):(g(ue),v("demo"))}catch(ne){console.warn("EcoVision Profile: не удалось загрузить историю",ne),g(ue),v("demo")}finally{H(!1)}},he=async()=>{y(!0),Q(""),Y("");try{const Z=lt.getUserId(),ne=lt.getUser();if(!Z||Z==="undefined"){if(ne){p(ne),fe(ne),g(ue),v("demo");return}throw new Error(l==="ru"?"Пользователь не авторизован или ID потерян":"User is not authenticated or ID is missing")}try{const oe=ze.ENDPOINTS.USER_PROFILE(Z),_e=await Te.get(oe),je={...ne,..._e.data};p(je),fe(je);const Xt=lt.getToken();Xt&&lt.saveSession(Xt,je)}catch(oe){if(ne)p(ne),fe(ne);else throw oe}await re()}catch(Z){console.error("EcoVision Profile: ошибка профиля",Z),Q(Z.message||o.loadError)}finally{y(!1)}};T.useEffect(()=>{he()},[l]);const Ke=Z=>{const{name:ne,value:oe}=Z.target;I(_e=>({..._e,[ne]:oe})),z&&Y("")},Ye=()=>{d&&fe(d),W(!1),Y("")},Ge=async()=>{if(!d)return;C(!0),Y("");const Z=lt.getUserId(),ne={name:F.name.trim(),phone:F.phone.trim(),location:F.location.trim(),organization:F.organization.trim()};try{let oe={};Z&&Z!=="undefined"&&(oe=(await Te.patch(`/user/${Z}`,ne))?.data||{});const _e={...d,...oe,...ne},je=lt.getToken();je&&lt.saveSession(je,_e),p(_e),W(!1),Y(o.saved),window.dispatchEvent(new Event("auth-changed")),window.dispatchEvent(new Event("user-login"))}catch(oe){console.error("EcoVision Profile: ошибка сохранения",oe);const _e=oe?.response?.data?.message||oe?.response?.data?.error||oe?.response?.data?.detail||o.saveError;Y(_e)}finally{C(!1)}},S=()=>{lt.clear(),window.dispatchEvent(new Event("user-logout")),window.dispatchEvent(new Event("auth-changed")),u("/")},G=Z=>Z||o.notSpecified;if(b)return c.jsxs("main",{className:"ecovision-profile ecovision-profile--loading",children:[c.jsx("div",{className:"ecovision-profile__loader"}),c.jsx("p",{children:o.loading}),c.jsx("style",{children:`
          .ecovision-profile--loading {
            min-height: 100vh;
            padding-top: 160px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 18px;
            background: #061713;
            color: #f4fffb;
            font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }

          .ecovision-profile__loader {
            width: 46px;
            height: 46px;
            border-radius: 50%;
            border: 4px solid rgba(255, 255, 255, 0.14);
            border-top-color: #2ee59d;
            animation: ecovisionSpin 0.8s linear infinite;
          }

          @keyframes ecovisionSpin {
            to {
              transform: rotate(360deg);
            }
          }
        `})]});if(j)return c.jsxs("main",{className:"ecovision-profile ecovision-profile--error",children:[c.jsxs("section",{children:[c.jsx("div",{children:"⚠️"}),c.jsx("h1",{children:o.loadError}),c.jsx("p",{children:j}),c.jsx(Re,{to:"/",children:o.loginButton})]}),c.jsx("style",{children:`
          .ecovision-profile--error {
            min-height: 100vh;
            padding: 150px 20px 80px;
            display: flex;
            justify-content: center;
            background: #f5fbf8;
            color: #10211d;
            font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }

          .ecovision-profile--error section {
            width: min(520px, 100%);
            padding: 34px;
            border-radius: 28px;
            background: #ffffff;
            text-align: center;
            box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
          }

          .ecovision-profile--error div {
            font-size: 44px;
          }

          .ecovision-profile--error h1 {
            margin: 16px 0 0;
            font-size: 32px;
          }

          .ecovision-profile--error p {
            color: #64756f;
            line-height: 1.6;
          }

          .ecovision-profile--error a {
            display: inline-flex;
            margin-top: 16px;
            padding: 12px 18px;
            border-radius: 999px;
            background: #061713;
            color: #f4fffb;
            text-decoration: none;
            font-weight: 850;
          }
        `})]});if(!d)return c.jsx("main",{className:"ecovision-profile ecovision-profile--error",children:c.jsxs("section",{children:[c.jsx("div",{children:"👤"}),c.jsx("h1",{children:o.notFoundTitle}),c.jsx("p",{children:o.notFoundText}),c.jsx(Re,{to:"/",children:o.loginButton})]})});const J=Yh(d)||o.notSpecified,ce=d?.email||o.notSpecified,me=d?.phone||o.notSpecified,w=d?.location||d?.address||d?.city||o.notSpecified,L=d?.organization||d?.company||o.notSpecified,K=f1(d?.role,l),$=J&&J!==o.notSpecified?J.charAt(0).toUpperCase():"E";return c.jsxs("main",{className:"ecovision-profile",children:[c.jsxs("section",{className:"ecovision-profile__hero",children:[c.jsx("div",{className:"ecovision-profile__grid"}),c.jsxs("div",{className:"ecovision-profile__container",children:[c.jsxs("div",{className:"ecovision-profile__badge",children:[c.jsx("span",{}),o.badge]}),c.jsxs("div",{className:"ecovision-profile__hero-content",children:[c.jsx("div",{className:"ecovision-profile__avatar",children:$}),c.jsxs("div",{children:[c.jsx("h1",{children:o.title}),c.jsx("p",{children:o.subtitle})]})]})]})]}),c.jsx("section",{className:"ecovision-profile__content",children:c.jsxs("div",{className:"ecovision-profile__container",children:[c.jsx("div",{className:"ecovision-profile__stats",children:P.map(Z=>c.jsxs("article",{children:[c.jsx("span",{children:Z.icon}),c.jsx("strong",{children:Z.value}),c.jsx("p",{children:Z.label})]},Z.label))}),c.jsxs("div",{className:"ecovision-profile__layout",children:[c.jsxs("section",{className:"ecovision-profile__card",children:[c.jsxs("div",{className:"ecovision-profile__card-header",children:[c.jsxs("div",{children:[c.jsx("h2",{children:o.accountInfo}),c.jsx("p",{children:o.securityHint})]}),c.jsxs("div",{className:"ecovision-profile__header-actions",children:[c.jsx("button",{type:"button",className:"ecovision-profile__mini-btn",onClick:he,disabled:A,children:o.refresh}),X?c.jsxs(c.Fragment,{children:[c.jsxs("button",{type:"button",className:"ecovision-profile__edit-btn",onClick:Ge,disabled:A,children:["💾 ",A?o.saving:o.save]}),c.jsx("button",{type:"button",className:"ecovision-profile__mini-btn",onClick:Ye,disabled:A,children:o.cancel})]}):c.jsxs("button",{type:"button",className:"ecovision-profile__edit-btn",onClick:()=>W(!0),children:["✏️ ",o.edit]})]})]}),z&&c.jsx("div",{className:"ecovision-profile__notice",children:z}),c.jsxs("div",{className:"ecovision-profile__info-grid",children:[c.jsxs("label",{children:[c.jsx("span",{children:o.name}),X?c.jsx("input",{type:"text",name:"name",value:F.name,onChange:Ke}):c.jsx("strong",{children:G(J)})]}),c.jsxs("label",{children:[c.jsx("span",{children:o.email}),c.jsx("strong",{children:G(ce)})]}),c.jsxs("label",{children:[c.jsx("span",{children:o.phone}),X?c.jsx("input",{type:"tel",name:"phone",value:F.phone,onChange:Ke}):c.jsx("strong",{children:G(me)})]}),c.jsxs("label",{children:[c.jsx("span",{children:o.location}),X?c.jsx("input",{type:"text",name:"location",value:F.location,onChange:Ke}):c.jsx("strong",{children:G(w)})]}),c.jsxs("label",{children:[c.jsx("span",{children:o.organization}),X?c.jsx("input",{type:"text",name:"organization",value:F.organization,onChange:Ke}):c.jsx("strong",{children:G(L)})]}),c.jsxs("label",{children:[c.jsx("span",{children:o.role}),c.jsx("strong",{children:K})]})]}),c.jsx("button",{type:"button",className:"ecovision-profile__logout",onClick:S,children:o.logout})]}),c.jsxs("aside",{className:"ecovision-profile__actions-card",children:[c.jsx("h2",{children:o.quickActions}),c.jsxs("div",{children:[c.jsxs(Re,{to:"/analysis",children:[c.jsx("span",{children:"🧠"}),o.testAI]}),c.jsxs(Re,{to:"/drone-request",children:[c.jsx("span",{children:"🛰️"}),o.requestInspection]}),c.jsxs(Re,{to:"/dashboard",children:[c.jsx("span",{children:"📊"}),o.openDashboard]}),c.jsxs(Re,{to:"/library",children:[c.jsx("span",{children:"📚"}),o.openMaterials]})]})]})]}),c.jsxs("section",{className:"ecovision-profile__history",children:[c.jsxs("div",{className:"ecovision-profile__history-header",children:[c.jsxs("div",{children:[c.jsx("h2",{children:o.historyTitle}),c.jsx("p",{children:o.historySubtitle})]}),c.jsx("span",{children:x==="backend"?o.backendHistory:o.demoHistory})]}),U?c.jsx("div",{className:"ecovision-profile__history-empty",children:o.loading}):h.length>0?c.jsx("div",{className:"ecovision-profile__timeline",children:h.map(Z=>c.jsxs("article",{children:[c.jsx("div",{className:"ecovision-profile__timeline-icon",children:Z.icon}),c.jsxs("div",{children:[c.jsxs("div",{className:"ecovision-profile__timeline-top",children:[c.jsx("h3",{children:Z.title}),c.jsx("span",{children:Z.status})]}),c.jsx("p",{children:Z.text}),c.jsx("time",{children:Vh(Z.date,l)})]})]},Z.id))}):c.jsx("div",{className:"ecovision-profile__history-empty",children:o.noHistory})]})]})}),c.jsx("style",{children:`
        .ecovision-profile {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);
          --eco-danger: #ef4444;

          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.09), transparent 34%),
            #f5fbf8;
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-profile__container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-profile__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 76px;
          background:
            radial-gradient(circle at 20% 18%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 60%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-profile__grid {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(180deg, black, transparent 82%);
          pointer-events: none;
        }

        .ecovision-profile__badge {
          position: relative;
          z-index: 1;
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 14px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white-muted);
          font-size: 13px;
          font-weight: 850;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ecovision-profile__badge span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-profile__hero-content {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 24px;
          margin-top: 28px;
        }

        .ecovision-profile__avatar {
          width: 112px;
          height: 112px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 34px;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          font-size: 54px;
          font-weight: 950;
          box-shadow: 0 24px 60px rgba(46, 229, 157, 0.22);
        }

        .ecovision-profile__hero h1 {
          margin: 0;
          font-size: clamp(42px, 7vw, 74px);
          line-height: 0.95;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-profile__hero p {
          max-width: 720px;
          margin: 18px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 20px);
          line-height: 1.65;
        }

        .ecovision-profile__content {
          padding: 36px 0 90px;
        }

        .ecovision-profile__stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 24px;
        }

        .ecovision-profile__stats article,
        .ecovision-profile__card,
        .ecovision-profile__actions-card,
        .ecovision-profile__history {
          border: 1px solid var(--eco-border);
          background: #ffffff;
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
        }

        .ecovision-profile__stats article {
          padding: 22px;
          border-radius: 24px;
        }

        .ecovision-profile__stats span {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          border-radius: 16px;
          background: #eefbf5;
          font-size: 24px;
        }

        .ecovision-profile__stats strong {
          display: block;
          color: var(--eco-text);
          font-size: 28px;
          line-height: 1;
          font-weight: 950;
        }

        .ecovision-profile__stats p {
          margin: 7px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          font-weight: 750;
        }

        .ecovision-profile__layout {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.65fr);
          gap: 24px;
          align-items: start;
        }

        .ecovision-profile__card,
        .ecovision-profile__actions-card,
        .ecovision-profile__history {
          border-radius: 30px;
        }

        .ecovision-profile__card,
        .ecovision-profile__actions-card {
          padding: 28px;
        }

        .ecovision-profile__card-header,
        .ecovision-profile__history-header {
          display: flex;
          justify-content: space-between;
          gap: 18px;
          align-items: flex-start;
        }

        .ecovision-profile__card-header h2,
        .ecovision-profile__actions-card h2,
        .ecovision-profile__history-header h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 28px;
          line-height: 1.08;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-profile__card-header p,
        .ecovision-profile__history-header p {
          margin: 10px 0 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.6;
          font-weight: 600;
        }

        .ecovision-profile__header-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 8px;
        }

        .ecovision-profile__edit-btn,
        .ecovision-profile__mini-btn,
        .ecovision-profile__logout {
          border: none;
          border-radius: 999px;
          padding: 11px 15px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 900;
          transition:
            transform 0.2s ease,
            opacity 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-profile__edit-btn {
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 14px 32px rgba(46, 229, 157, 0.18);
        }

        .ecovision-profile__mini-btn {
          background: #eef7f3;
          color: var(--eco-text);
        }

        .ecovision-profile__edit-btn:hover,
        .ecovision-profile__mini-btn:hover,
        .ecovision-profile__logout:hover {
          transform: translateY(-1px);
        }

        .ecovision-profile__edit-btn:disabled,
        .ecovision-profile__mini-btn:disabled {
          opacity: 0.62;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-profile__notice {
          margin-top: 18px;
          padding: 14px 16px;
          border-radius: 18px;
          background: rgba(46, 229, 157, 0.1);
          border: 1px solid rgba(46, 229, 157, 0.24);
          color: #105842;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.55;
        }

        .ecovision-profile__info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-top: 24px;
        }

        .ecovision-profile__info-grid label {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 16px;
          border-radius: 18px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-profile__info-grid span {
          color: var(--eco-muted);
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .ecovision-profile__info-grid strong {
          color: var(--eco-text);
          font-size: 15px;
          line-height: 1.45;
          font-weight: 850;
          word-break: break-word;
        }

        .ecovision-profile__info-grid input {
          width: 100%;
          border: 1px solid var(--eco-border);
          border-radius: 14px;
          background: #ffffff;
          color: var(--eco-text);
          padding: 12px 13px;
          outline: none;
          font: inherit;
          font-size: 14px;
          font-weight: 650;
        }

        .ecovision-profile__info-grid input:focus {
          border-color: rgba(46, 229, 157, 0.65);
          box-shadow: 0 0 0 4px rgba(46, 229, 157, 0.1);
        }

        .ecovision-profile__logout {
          margin-top: 22px;
          background: rgba(239, 68, 68, 0.1);
          color: #b91c1c;
        }

        .ecovision-profile__actions-card {
          position: sticky;
          top: 96px;
        }

        .ecovision-profile__actions-card > div {
          display: grid;
          gap: 12px;
          margin-top: 20px;
        }

        .ecovision-profile__actions-card a {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 54px;
          padding: 12px 14px;
          border-radius: 18px;
          background: #f8fbfa;
          color: var(--eco-text);
          text-decoration: none;
          border: 1px solid var(--eco-border);
          font-size: 14px;
          font-weight: 900;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease;
        }

        .ecovision-profile__actions-card a:hover {
          transform: translateY(-1px);
          background: #eefbf5;
          border-color: rgba(46, 229, 157, 0.35);
        }

        .ecovision-profile__actions-card a span {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #ffffff;
          font-size: 18px;
        }

        .ecovision-profile__history {
          margin-top: 24px;
          padding: 28px;
        }

        .ecovision-profile__history-header > span {
          display: inline-flex;
          padding: 8px 11px;
          border-radius: 999px;
          background: #eefbf5;
          color: #047857;
          font-size: 12px;
          font-weight: 900;
          white-space: nowrap;
        }

        .ecovision-profile__timeline {
          display: grid;
          gap: 14px;
          margin-top: 24px;
        }

        .ecovision-profile__timeline article {
          display: grid;
          grid-template-columns: 46px 1fr;
          gap: 14px;
          padding: 18px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-profile__timeline-icon {
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: #ffffff;
          font-size: 24px;
          box-shadow: 0 10px 24px rgba(9, 35, 29, 0.06);
        }

        .ecovision-profile__timeline-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ecovision-profile__timeline h3 {
          margin: 0;
          color: var(--eco-text);
          font-size: 17px;
          line-height: 1.25;
          font-weight: 950;
          letter-spacing: -0.03em;
        }

        .ecovision-profile__timeline-top span {
          padding: 7px 10px;
          border-radius: 999px;
          background: #eefbf5;
          color: #047857;
          font-size: 12px;
          font-weight: 900;
          white-space: nowrap;
        }

        .ecovision-profile__timeline p {
          margin: 9px 0 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.6;
          font-weight: 600;
        }

        .ecovision-profile__timeline time {
          display: block;
          margin-top: 10px;
          color: #8aa098;
          font-size: 12px;
          font-weight: 800;
        }

        .ecovision-profile__history-empty {
          margin-top: 20px;
          padding: 30px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
          color: var(--eco-muted);
          text-align: center;
          font-weight: 700;
        }

        @media (max-width: 960px) {
          .ecovision-profile__stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .ecovision-profile__layout {
            grid-template-columns: 1fr;
          }

          .ecovision-profile__actions-card {
            position: static;
          }
        }

        @media (max-width: 660px) {
          .ecovision-profile__container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-profile__hero {
            padding: 126px 0 58px;
          }

          .ecovision-profile__hero-content {
            flex-direction: column;
            align-items: flex-start;
          }

          .ecovision-profile__avatar {
            width: 92px;
            height: 92px;
            border-radius: 28px;
            font-size: 44px;
          }

          .ecovision-profile__stats,
          .ecovision-profile__info-grid {
            grid-template-columns: 1fr;
          }

          .ecovision-profile__card,
          .ecovision-profile__actions-card,
          .ecovision-profile__history {
            padding: 20px;
            border-radius: 24px;
          }

          .ecovision-profile__card-header,
          .ecovision-profile__history-header,
          .ecovision-profile__timeline-top {
            flex-direction: column;
            align-items: flex-start;
          }

          .ecovision-profile__header-actions {
            justify-content: flex-start;
          }
        }
      `})]})},Zm={ru:{loading:"Загрузка панели администратора...",accessDeniedTitle:"Доступ запрещён",accessDeniedText:"Эта страница доступна только администратору EcoVision.",goHome:"На главную",badge:"Админ-панель EcoVision",title:"Управление платформой экологического мониторинга",subtitle:"Здесь можно просматривать пользователей, заявки на обследование, материалы базы знаний, ИИ-анализы и эко-уведомления.",users:"Пользователи",analyses:"ИИ-анализы",requests:"Заявки",alerts:"Эко-уведомления",overview:"Обзор",requestList:"Заявки",materials:"Материалы",monitoring:"Мониторинг",latestRequests:"Последние заявки на обследование",latestMaterials:"Материалы базы знаний",monitoringEvents:"События мониторинга",organization:"Организация",location:"Локация",type:"Тип",status:"Статус",date:"Дата",requestPark:"Обследование парковой зоны",requestYard:"Проверка двора и контейнерной зоны",requestIndustrial:"Мониторинг промышленной территории",materialWaste:"Как EcoVision обнаруживает мусор",materialTrees:"Мониторинг состояния городских деревьев",materialGis:"ГИС-карта экологических рисков",eventWaste:"Обнаружена зона загрязнения",eventTree:"Отмечено проблемное дерево",eventReport:"Сформирован экологический отчёт",completed:"Завершено",pending:"В обработке",high:"Высокий риск",medium:"Средний риск",low:"Низкий риск",quickActions:"Быстрые действия",openDashboard:"Открыть панель",openAnalysis:"Открыть ИИ-анализ",openLibrary:"Открыть материалы",openRequest:"Создать заявку",adminHint:"Это демонстрационная админ-панель. Позже сюда можно подключить реальные endpoint-ы для пользователей, заявок, отчётов и материалов.",currentAdmin:"Текущий администратор",role:"Роль",email:"Email",refresh:"Обновить данные"},en:{loading:"Loading admin panel...",accessDeniedTitle:"Access denied",accessDeniedText:"This page is available only to the EcoVision administrator.",goHome:"Go home",badge:"EcoVision Admin Panel",title:"Environmental monitoring platform management",subtitle:"Here you can view users, inspection requests, knowledge base materials, AI analyses and eco alerts.",users:"Users",analyses:"AI analyses",requests:"Requests",alerts:"Eco alerts",overview:"Overview",requestList:"Requests",materials:"Materials",monitoring:"Monitoring",latestRequests:"Latest inspection requests",latestMaterials:"Knowledge base materials",monitoringEvents:"Monitoring events",organization:"Organization",location:"Location",type:"Type",status:"Status",date:"Date",requestPark:"Park area inspection",requestYard:"Courtyard and container zone check",requestIndustrial:"Industrial territory monitoring",materialWaste:"How EcoVision detects waste",materialTrees:"Urban tree health monitoring",materialGis:"GIS map of environmental risks",eventWaste:"Pollution zone detected",eventTree:"Problem tree marked",eventReport:"Environmental report generated",completed:"Completed",pending:"Pending",high:"High risk",medium:"Medium risk",low:"Low risk",quickActions:"Quick actions",openDashboard:"Open dashboard",openAnalysis:"Open AI analysis",openLibrary:"Open materials",openRequest:"Create request",adminHint:"This is a demo admin panel. Later, real endpoints for users, requests, reports and materials can be connected here.",currentAdmin:"Current administrator",role:"Role",email:"Email",refresh:"Refresh data"}},v1=a=>Zm[a]?a:"ru",Gh=()=>{try{const a=lt.getUser();if(a)return a;const l=localStorage.getItem("eco_user");if(l)return JSON.parse(l);const o=localStorage.getItem("currentUser");return o?JSON.parse(o):null}catch(a){return console.warn("EcoVision Admin: не удалось прочитать пользователя",a),null}},Dc=(a,l)=>{const o=new Date(a);return Number.isNaN(o.getTime())?a:new Intl.DateTimeFormat(l==="ru"?"ru-RU":"en-US",{day:"2-digit",month:"short",year:"numeric"}).format(o)},b1=({lang:a="ru"})=>{const l=v1(a),o=Zm[l],u=go(),[d,p]=T.useState(!0),[h,g]=T.useState(!1),[x,v]=T.useState(null),[b,y]=T.useState("overview"),U=T.useMemo(()=>[{id:"users",icon:"👥",label:o.users,value:"12"},{id:"analyses",icon:"🧠",label:o.analyses,value:"34"},{id:"requests",icon:"🛰️",label:o.requests,value:"8"},{id:"alerts",icon:"⚠️",label:o.alerts,value:"5"}],[o]),H=T.useMemo(()=>[{id:"REQ-001",organization:l==="ru"?"Городская служба озеленения":"City Greenery Service",location:l==="ru"?"Парк Ататюрк":"Atatürk Park",type:o.requestPark,status:o.pending,date:new Date().toISOString()},{id:"REQ-002",organization:l==="ru"?"Жилой комплекс GreenLine":"GreenLine Residential Complex",location:l==="ru"?"12 микрорайон":"12th microdistrict",type:o.requestYard,status:o.completed,date:new Date(Date.now()-864e5).toISOString()},{id:"REQ-003",organization:l==="ru"?"Эко-инспекция города":"City Eco Inspection",location:l==="ru"?"Промышленная зона":"Industrial zone",type:o.requestIndustrial,status:o.pending,date:new Date(Date.now()-2*864e5).toISOString()}],[l,o]),A=T.useMemo(()=>[{id:"MAT-001",title:o.materialWaste,category:l==="ru"?"Мусор":"Waste",status:o.completed,date:new Date().toISOString()},{id:"MAT-002",title:o.materialTrees,category:l==="ru"?"Деревья":"Trees",status:o.completed,date:new Date(Date.now()-864e5).toISOString()},{id:"MAT-003",title:o.materialGis,category:l==="ru"?"ГИС":"GIS",status:o.completed,date:new Date(Date.now()-3*864e5).toISOString()}],[l,o]),C=T.useMemo(()=>[{id:"EV-001",icon:"♻️",title:o.eventWaste,risk:o.high,location:l==="ru"?"Парк Ататюрк":"Atatürk Park",date:new Date().toISOString()},{id:"EV-002",icon:"🌳",title:o.eventTree,risk:o.medium,location:l==="ru"?"Бульвар Эркиндик":"Erkindik Boulevard",date:new Date(Date.now()-864e5).toISOString()},{id:"EV-003",icon:"📊",title:o.eventReport,risk:o.low,location:l==="ru"?"Октябрьский район":"Oktyabrsky district",date:new Date(Date.now()-2*864e5).toISOString()}],[l,o]),j=[{id:"overview",label:o.overview},{id:"requests",label:o.requestList},{id:"materials",label:o.materials},{id:"monitoring",label:o.monitoring}];T.useEffect(()=>{const z=window.setTimeout(()=>{const Y=Gh();if(!Y||Y.role!=="admin"){g(!0),p(!1);return}v(Y),p(!1)},600);return()=>{window.clearTimeout(z)}},[]);const Q=()=>{p(!0),window.setTimeout(()=>{const z=Gh();if(!z||z.role!=="admin"){g(!0),p(!1);return}v(z),g(!1),p(!1)},500)};return d?c.jsxs("main",{className:"ecovision-admin ecovision-admin--loading",children:[c.jsx("div",{className:"ecovision-admin__loader"}),c.jsx("p",{children:o.loading}),c.jsx("style",{children:`
          .ecovision-admin--loading {
            min-height: 100vh;
            padding-top: 160px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 18px;
            background: #061713;
            color: #f4fffb;
            font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }

          .ecovision-admin__loader {
            width: 46px;
            height: 46px;
            border-radius: 50%;
            border: 4px solid rgba(255, 255, 255, 0.14);
            border-top-color: #2ee59d;
            animation: ecovisionSpin 0.8s linear infinite;
          }

          @keyframes ecovisionSpin {
            to {
              transform: rotate(360deg);
            }
          }
        `})]}):h?c.jsxs("main",{className:"ecovision-admin ecovision-admin--denied",children:[c.jsxs("section",{children:[c.jsx("div",{children:"🔒"}),c.jsx("h1",{children:o.accessDeniedTitle}),c.jsx("p",{children:o.accessDeniedText}),c.jsx("button",{type:"button",onClick:()=>u("/"),children:o.goHome})]}),c.jsx("style",{children:`
          .ecovision-admin--denied {
            min-height: 100vh;
            padding: 150px 20px 80px;
            display: flex;
            justify-content: center;
            background: #f5fbf8;
            color: #10211d;
            font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }

          .ecovision-admin--denied section {
            width: min(520px, 100%);
            padding: 34px;
            border-radius: 28px;
            background: #ffffff;
            text-align: center;
            box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
          }

          .ecovision-admin--denied div {
            font-size: 46px;
          }

          .ecovision-admin--denied h1 {
            margin: 16px 0 0;
            color: #10211d;
            font-size: 34px;
            font-weight: 950;
            letter-spacing: -0.05em;
          }

          .ecovision-admin--denied p {
            margin: 14px 0 0;
            color: #64756f;
            line-height: 1.6;
            font-weight: 600;
          }

          .ecovision-admin--denied button {
            margin-top: 22px;
            border: none;
            border-radius: 999px;
            background: #061713;
            color: #f4fffb;
            padding: 13px 20px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 900;
          }
        `})]}):c.jsxs("main",{className:"ecovision-admin",children:[c.jsxs("section",{className:"ecovision-admin__hero",children:[c.jsx("div",{className:"ecovision-admin__grid"}),c.jsxs("div",{className:"ecovision-admin__container",children:[c.jsxs("div",{className:"ecovision-admin__badge",children:[c.jsx("span",{}),o.badge]}),c.jsx("h1",{children:o.title}),c.jsx("p",{children:o.subtitle}),c.jsxs("div",{className:"ecovision-admin__admin-card",children:[c.jsxs("div",{children:[c.jsx("strong",{children:o.currentAdmin}),c.jsx("span",{children:x?.name||x?.email||"Admin"})]}),c.jsxs("div",{children:[c.jsx("strong",{children:o.email}),c.jsx("span",{children:x?.email||"admin@ecovision.local"})]}),c.jsxs("div",{children:[c.jsx("strong",{children:o.role}),c.jsx("span",{children:x?.role||"admin"})]}),c.jsx("button",{type:"button",onClick:Q,children:o.refresh})]})]})]}),c.jsx("section",{className:"ecovision-admin__content",children:c.jsxs("div",{className:"ecovision-admin__container",children:[c.jsx("div",{className:"ecovision-admin__stats",children:U.map(z=>c.jsxs("article",{children:[c.jsx("span",{children:z.icon}),c.jsx("strong",{children:z.value}),c.jsx("p",{children:z.label})]},z.id))}),c.jsx("div",{className:"ecovision-admin__tabs",children:j.map(z=>c.jsx("button",{type:"button",className:b===z.id?"is-active":"",onClick:()=>y(z.id),children:z.label},z.id))}),c.jsxs("div",{className:"ecovision-admin__layout",children:[c.jsxs("section",{className:"ecovision-admin__panel",children:[b==="overview"&&c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"ecovision-admin__panel-header",children:c.jsx("h2",{children:o.latestRequests})}),c.jsx("div",{className:"ecovision-admin__table",children:H.map(z=>c.jsxs("article",{children:[c.jsxs("div",{children:[c.jsx("strong",{children:z.type}),c.jsx("span",{children:z.id})]}),c.jsxs("div",{children:[c.jsx("small",{children:o.organization}),c.jsx("span",{children:z.organization})]}),c.jsxs("div",{children:[c.jsx("small",{children:o.location}),c.jsx("span",{children:z.location})]}),c.jsxs("div",{children:[c.jsx("small",{children:o.status}),c.jsx("b",{children:z.status})]})]},z.id))})]}),b==="requests"&&c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"ecovision-admin__panel-header",children:c.jsx("h2",{children:o.latestRequests})}),c.jsx("div",{className:"ecovision-admin__table ecovision-admin__table--full",children:H.map(z=>c.jsxs("article",{children:[c.jsxs("div",{children:[c.jsx("strong",{children:z.type}),c.jsx("span",{children:z.id})]}),c.jsxs("div",{children:[c.jsx("small",{children:o.organization}),c.jsx("span",{children:z.organization})]}),c.jsxs("div",{children:[c.jsx("small",{children:o.location}),c.jsx("span",{children:z.location})]}),c.jsxs("div",{children:[c.jsx("small",{children:o.date}),c.jsx("span",{children:Dc(z.date,l)})]}),c.jsxs("div",{children:[c.jsx("small",{children:o.status}),c.jsx("b",{children:z.status})]})]},z.id))})]}),b==="materials"&&c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"ecovision-admin__panel-header",children:c.jsx("h2",{children:o.latestMaterials})}),c.jsx("div",{className:"ecovision-admin__table ecovision-admin__table--full",children:A.map(z=>c.jsxs("article",{children:[c.jsxs("div",{children:[c.jsx("strong",{children:z.title}),c.jsx("span",{children:z.id})]}),c.jsxs("div",{children:[c.jsx("small",{children:o.type}),c.jsx("span",{children:z.category})]}),c.jsxs("div",{children:[c.jsx("small",{children:o.date}),c.jsx("span",{children:Dc(z.date,l)})]}),c.jsxs("div",{children:[c.jsx("small",{children:o.status}),c.jsx("b",{children:z.status})]})]},z.id))})]}),b==="monitoring"&&c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"ecovision-admin__panel-header",children:c.jsx("h2",{children:o.monitoringEvents})}),c.jsx("div",{className:"ecovision-admin__events",children:C.map(z=>c.jsxs("article",{children:[c.jsx("div",{className:"ecovision-admin__event-icon",children:z.icon}),c.jsxs("div",{children:[c.jsx("h3",{children:z.title}),c.jsx("p",{children:z.location}),c.jsx("time",{children:Dc(z.date,l)})]}),c.jsx("b",{children:z.risk})]},z.id))})]})]}),c.jsxs("aside",{className:"ecovision-admin__side",children:[c.jsxs("section",{className:"ecovision-admin__quick",children:[c.jsx("h2",{children:o.quickActions}),c.jsxs("div",{children:[c.jsxs(Re,{to:"/dashboard",children:[c.jsx("span",{children:"📊"}),o.openDashboard]}),c.jsxs(Re,{to:"/analysis",children:[c.jsx("span",{children:"🧠"}),o.openAnalysis]}),c.jsxs(Re,{to:"/library",children:[c.jsx("span",{children:"📚"}),o.openLibrary]}),c.jsxs(Re,{to:"/drone-request",children:[c.jsx("span",{children:"🛰️"}),o.openRequest]})]})]}),c.jsxs("section",{className:"ecovision-admin__hint",children:[c.jsx("h2",{children:"EcoVision"}),c.jsx("p",{children:o.adminHint})]})]})]})]})}),c.jsx("style",{children:`
        .ecovision-admin {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);

          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.09), transparent 34%),
            #f5fbf8;
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-admin__container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-admin__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 74px;
          background:
            radial-gradient(circle at 20% 18%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 60%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-admin__grid {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(180deg, black, transparent 82%);
          pointer-events: none;
        }

        .ecovision-admin__badge {
          position: relative;
          z-index: 1;
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 14px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white-muted);
          font-size: 13px;
          font-weight: 850;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ecovision-admin__badge span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-admin__hero h1 {
          position: relative;
          z-index: 1;
          max-width: 880px;
          margin: 24px 0 0;
          font-size: clamp(42px, 7vw, 74px);
          line-height: 0.95;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-admin__hero p {
          position: relative;
          z-index: 1;
          max-width: 760px;
          margin: 24px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.65;
        }

        .ecovision-admin__admin-card {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-top: 34px;
          padding: 16px;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(14px);
        }

        .ecovision-admin__admin-card div {
          padding: 14px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.08);
        }

        .ecovision-admin__admin-card strong,
        .ecovision-admin__admin-card span {
          display: block;
        }

        .ecovision-admin__admin-card strong {
          color: var(--eco-white-muted);
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .ecovision-admin__admin-card span {
          margin-top: 6px;
          color: var(--eco-white);
          font-size: 14px;
          font-weight: 850;
          word-break: break-word;
        }

        .ecovision-admin__admin-card button {
          border: none;
          border-radius: 18px;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          cursor: pointer;
          font-size: 14px;
          font-weight: 900;
        }

        .ecovision-admin__content {
          padding: 36px 0 90px;
        }

        .ecovision-admin__stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 24px;
        }

        .ecovision-admin__stats article {
          padding: 22px;
          border: 1px solid var(--eco-border);
          border-radius: 24px;
          background: #ffffff;
          box-shadow: 0 18px 50px rgba(9, 35, 29, 0.08);
        }

        .ecovision-admin__stats article > span {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          border-radius: 16px;
          background: #eefbf5;
          font-size: 24px;
        }

        .ecovision-admin__stats strong {
          display: block;
          color: var(--eco-text);
          font-size: 32px;
          line-height: 1;
          font-weight: 950;
        }

        .ecovision-admin__stats p {
          margin: 7px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          font-weight: 750;
        }

        .ecovision-admin__tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 24px;
        }

        .ecovision-admin__tabs button {
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: #ffffff;
          color: var(--eco-muted);
          padding: 11px 16px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 900;
          transition:
            background 0.2s ease,
            color 0.2s ease,
            transform 0.2s ease;
        }

        .ecovision-admin__tabs button:hover {
          transform: translateY(-1px);
          color: var(--eco-text);
        }

        .ecovision-admin__tabs button.is-active {
          border-color: transparent;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
        }

        .ecovision-admin__layout {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.65fr);
          gap: 24px;
          align-items: start;
        }

        .ecovision-admin__panel,
        .ecovision-admin__quick,
        .ecovision-admin__hint {
          border: 1px solid var(--eco-border);
          border-radius: 30px;
          background: #ffffff;
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
        }

        .ecovision-admin__panel,
        .ecovision-admin__quick,
        .ecovision-admin__hint {
          padding: 28px;
        }

        .ecovision-admin__panel-header h2,
        .ecovision-admin__quick h2,
        .ecovision-admin__hint h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 28px;
          line-height: 1.08;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-admin__table,
        .ecovision-admin__events {
          display: grid;
          gap: 14px;
          margin-top: 22px;
        }

        .ecovision-admin__table article {
          display: grid;
          grid-template-columns: 1.25fr 1fr 1fr 0.8fr;
          gap: 14px;
          align-items: center;
          padding: 18px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-admin__table--full article {
          grid-template-columns: 1.35fr 1fr 1fr 0.7fr 0.7fr;
        }

        .ecovision-admin__table strong,
        .ecovision-admin__table span,
        .ecovision-admin__table small,
        .ecovision-admin__table b {
          display: block;
        }

        .ecovision-admin__table strong {
          color: var(--eco-text);
          font-size: 15px;
          font-weight: 950;
          line-height: 1.3;
        }

        .ecovision-admin__table small {
          margin-bottom: 5px;
          color: var(--eco-muted);
          font-size: 11px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .ecovision-admin__table span {
          color: var(--eco-muted);
          font-size: 13px;
          line-height: 1.45;
          font-weight: 700;
        }

        .ecovision-admin__table b {
          width: fit-content;
          padding: 7px 10px;
          border-radius: 999px;
          background: #eefbf5;
          color: #047857;
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-admin__events article {
          display: grid;
          grid-template-columns: 48px 1fr auto;
          gap: 14px;
          align-items: center;
          padding: 18px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-admin__event-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: #ffffff;
          font-size: 24px;
          box-shadow: 0 10px 24px rgba(9, 35, 29, 0.06);
        }

        .ecovision-admin__events h3 {
          margin: 0;
          color: var(--eco-text);
          font-size: 17px;
          font-weight: 950;
          letter-spacing: -0.03em;
        }

        .ecovision-admin__events p,
        .ecovision-admin__events time {
          display: block;
          margin: 6px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          line-height: 1.45;
          font-weight: 700;
        }

        .ecovision-admin__events b {
          padding: 8px 11px;
          border-radius: 999px;
          background: #061713;
          color: var(--eco-white);
          font-size: 12px;
          font-weight: 900;
          white-space: nowrap;
        }

        .ecovision-admin__side {
          display: grid;
          gap: 24px;
          position: sticky;
          top: 96px;
        }

        .ecovision-admin__quick > div {
          display: grid;
          gap: 12px;
          margin-top: 20px;
        }

        .ecovision-admin__quick a {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 54px;
          padding: 12px 14px;
          border-radius: 18px;
          background: #f8fbfa;
          color: var(--eco-text);
          text-decoration: none;
          border: 1px solid var(--eco-border);
          font-size: 14px;
          font-weight: 900;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease;
        }

        .ecovision-admin__quick a:hover {
          transform: translateY(-1px);
          background: #eefbf5;
          border-color: rgba(46, 229, 157, 0.35);
        }

        .ecovision-admin__quick a span {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #ffffff;
          font-size: 18px;
        }

        .ecovision-admin__hint p {
          margin: 14px 0 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.65;
          font-weight: 650;
        }

        @media (max-width: 1040px) {
          .ecovision-admin__admin-card {
            grid-template-columns: repeat(2, 1fr);
          }

          .ecovision-admin__layout {
            grid-template-columns: 1fr;
          }

          .ecovision-admin__side {
            position: static;
          }
        }

        @media (max-width: 860px) {
          .ecovision-admin__stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .ecovision-admin__table article,
          .ecovision-admin__table--full article {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 620px) {
          .ecovision-admin__container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-admin__hero {
            padding: 126px 0 58px;
          }

          .ecovision-admin__stats,
          .ecovision-admin__admin-card {
            grid-template-columns: 1fr;
          }

          .ecovision-admin__panel,
          .ecovision-admin__quick,
          .ecovision-admin__hint {
            padding: 20px;
            border-radius: 24px;
          }

          .ecovision-admin__events article {
            grid-template-columns: 1fr;
          }
        }
      `})]})},Km={ru:{eyebrow:"ИИ-анализ EcoVision",title:"Проверьте изображение городской среды",subtitle:"Выберите один из двух AI-модулей: анализ мусора и зон загрязнения или городских деревьев.",wasteMode:"Анализ мусора",treeMode:"Пилот: деревья",wasteTitle:"Распознавание мусора и зон загрязнения",wasteDescription:"Загрузите фото городской территории: парка, двора, улицы, окраины или зоны возможного загрязнения.",treeTitle:"Пилотный анализ декоративной яблони",treeDescription:"MVP-модуль использует модель, обученную на листьях яблони. В EcoVision она применяется как пилот для декоративных яблонь и визуально похожих городских деревьев.",treePilotNotice:"Важно: этот модуль не ставит окончательный диагноз. Он помогает отметить дерево для проверки специалистом по озеленению или арбористом.",uploadTitle:"Загрузите изображение",uploadSubtitle:"Поддерживаются JPG, PNG и WEBP",chooseFile:"Выбрать файл",replaceFile:"Заменить файл",selectedFile:"Выбранный файл",fileSize:"Размер",analyze:"Запустить анализ",analyzing:"Идёт анализ...",reset:"Сбросить",wastePilotNotice:"После загрузки фото ии-модель определит возможные объекты мусора, оценит уровень экологического риска и сформирует рекомендации для городской службы.",loginNotice:"Для сохранения результата в истории лучше войти в аккаунт. Демонстрационный анализ можно запустить и без сохранения.",noFileError:"Сначала выберите изображение для анализа.",unsupportedError:"Пожалуйста, выберите изображение в формате JPG, PNG или WEBP.",serverError:"Сервер анализа сейчас недоступен или модель временно недоступна. Показан демонстрационный результат для презентации проекта.",resultTitle:"Результат анализа",resultDemo:"Демонстрационный результат",resultFallback:"Fallback-результат модели",resultFromServer:"Результат от сервера",confidence:"Уверенность",riskLevel:"Уровень риска",objectsFound:"Объектов / признаков",recommendation:"Рекомендации",detectedCategory:"Категория",preliminary:"Предварительный вывод",modelUsed:"AI-модуль",riskLow:"Низкий",riskMedium:"Средний",riskHigh:"Высокий",wasteResultTitle:"Обнаружены признаки загрязнения",wasteResultText:"На изображении заметны объекты, похожие на мусор или скопление отходов. Участок стоит отметить на карте и передать на проверку городской службе.",wasteCategory:"Потенциальная зона загрязнения",wasteRecommendation1:"Добавить точку на карту экологических рисков.",wasteRecommendation2:"Передать участок на проверку ответственной городской службе.",wasteRecommendation3:"Повторно обследовать территорию после уборки.",treeResultTitle:"Найдены визуальные признаки стресса дерева",treeResultText:"На изображении заметны визуальные признаки возможного стресса декоративной яблони или похожего городского дерева. Результат является предварительным и требует проверки специалистом.",treeCategory:"Пилотный модуль: декоративная яблоня",treeRecommendation1:"Зафиксировать дерево на карте мониторинга.",treeRecommendation2:"Передать фото специалисту по озеленению или арбористу.",treeRecommendation3:"Повторить наблюдение через 7–14 дней.",healthyTitle:"Серьёзных признаков проблемы не обнаружено",healthyText:"Система не нашла выраженных визуальных признаков риска. Изображение можно сохранить как контрольную точку мониторинга городской зелёной зоны.",howItWorksTitle:"Как работает анализ",step1:"Выберите режим: мусор или пилотный анализ дерева.",step2:"Загрузите изображение городской территории, мусора, листа или кроны.",step3:"Backend направляет изображение в нужную AI-ветку: waste или tree.",step4:"Результат можно использовать для карты, отчёта или заявки на обследование.",openDashboard:"Открыть панель",requestInspection:"Заказать обследование"},en:{eyebrow:"EcoVision AI Analysis",title:"Check an urban environment image",subtitle:"Choose one of two AI modules: waste and pollution analysis or pilot analysis for urban trees.",wasteMode:"Waste analysis",treeMode:"Pilot: trees",wasteTitle:"Waste and pollution zone detection",wasteDescription:"Upload a photo of an urban area: park, courtyard, street, outskirts or possible pollution zone.",treeTitle:"Pilot ornamental apple tree analysis",treeDescription:"The MVP module uses an model trained on apple leaves. In EcoVision, it is used as a pilot for ornamental apple trees and visually similar urban trees.",treePilotNotice:"Important: this module does not provide a final diagnosis. It helps mark a tree for review by a greenery specialist or arborist.",uploadTitle:"Upload image",uploadSubtitle:"JPG, PNG and WEBP are supported",chooseFile:"Choose file",replaceFile:"Replace file",selectedFile:"Selected file",fileSize:"Size",analyze:"Start analysis",analyzing:"Analyzing...",reset:"Reset",wastePilotNotice:"After uploading a photo, EcoVision will detect possible waste objects, estimate the environmental risk level and generate recommendations for city services.",loginNotice:"To save the result in history, it is better to log in. Demo analysis can be started without saving.",noFileError:"Choose an image first.",unsupportedError:"Please choose a JPG, PNG or WEBP image.",serverError:"The analysis server or model is currently unavailable. A demo result is shown for the project presentation.",resultTitle:"Analysis result",resultDemo:"Demo result",resultFallback:"Model fallback result",resultFromServer:"Server result",confidence:"Confidence",riskLevel:"Risk level",objectsFound:"Objects / signs",recommendation:"Recommendations",detectedCategory:"Category",preliminary:"Preliminary conclusion",modelUsed:"AI module",riskLow:"Low",riskMedium:"Medium",riskHigh:"High",wasteResultTitle:"Signs of pollution detected",wasteResultText:"The image contains objects that look like waste or a waste cluster. The area should be marked on the map and sent for city service review.",wasteCategory:"Potential pollution zone",wasteRecommendation1:"Add the point to the environmental risk map.",wasteRecommendation2:"Send the area for responsible city service inspection.",wasteRecommendation3:"Inspect the territory again after cleanup.",treeResultTitle:"Visual signs of tree stress found",treeResultText:"The image contains visual signs of possible stress in an ornamental apple tree or a similar urban tree. The result is preliminary and requires specialist review.",treeCategory:"Pilot module: ornamental apple tree",treeRecommendation1:"Mark the tree on the monitoring map.",treeRecommendation2:"Send the photo to a greenery specialist or arborist.",treeRecommendation3:"Repeat observation in 7–14 days.",healthyTitle:"No serious issue signs detected",healthyText:"The system did not find strong visual risk signs. The image can be saved as a baseline monitoring point for the urban green area.",howItWorksTitle:"How analysis works",step1:"Choose the mode: waste or pilot tree analysis.",step2:"Upload an image of an urban area, waste, leaf or crown.",step3:"The backend routes the image to the correct AI branch: waste or tree.",step4:"The result can be used for a map, report or inspection request.",openDashboard:"Open dashboard",requestInspection:"Request inspection"}},x1=a=>Km[a]?a:"ru",y1=["image/jpeg","image/png","image/webp"],_1=a=>!a&&a!==0?"":a<1024*1024?`${Math.max(1,Math.round(a/1024))} KB`:`${(a/(1024*1024)).toFixed(1)} MB`,w1=(a,l)=>{const o=String(a).toLowerCase();return o.includes("high")||o.includes("выс")?l.riskHigh:o.includes("low")||o.includes("низ")?l.riskLow:l.riskMedium},S1=a=>{const l=Number(a);return Number.isNaN(l)?86:l<=1?Math.round(l*100):Math.round(l)},E1=a=>{const l=String(a||"").toLowerCase();return a?l.includes("декоратив")||l.includes("яблон")||l.includes("пятнист")||l.includes("налёт")||l.includes("стресс")?a:l.includes("healthy")?"Серьёзных визуальных отклонений не обнаружено":l.includes("scab")?"Тёмная пятнистость листа декоративной яблони":l.includes("rust")?"Ржавчинные признаки на листе декоративной яблони":l.includes("mildew")?"Белый налёт на листе декоративной яблони":l.includes("frog")||l.includes("spot")?"Круговая пятнистость листа декоративной яблони":l.includes("complex")?"Смешанные визуальные признаки стресса дерева":a||"Визуальные признаки стресса декоративной яблони":"Анализ декоративной яблони"},T1=a=>a?.meta?.fallback||a?.prediction?.fallback?"fallback":"server",j1=(a,l)=>a==="server"?l.resultFromServer:a==="fallback"?l.resultFallback:l.resultDemo,z1=(a,l,o)=>Array.isArray(a)&&a.length>0?a.filter(Boolean):typeof a=="string"&&a.trim()?a.split(/\n|;/).map(u=>u.trim()).filter(Boolean):l==="waste"?[o.wasteRecommendation1,o.wasteRecommendation2,o.wasteRecommendation3]:[o.treeRecommendation1,o.treeRecommendation2,o.treeRecommendation3],N1=({data:a,mode:l,t:o,lang:u})=>{const d=a?.prediction||a?.result||a||{},p=a?.summary||{},h=a?.meta||{},g=l==="tree",x=d?.displayLabel||d?.display_label||d?.label||d?.class||a?.displayLabel||a?.display_label||a?.label||p?.label||"",v=u==="ru"&&g?E1(x):x||(g?o.treeCategory:o.wasteCategory),b=S1(d?.confidence||d?.probability||p?.confidence||a?.confidence||.86),y=p?.objectsCount||p?.objects_count||a?.objectsCount||a?.objects_count||a?.detections?.length||(l==="waste"?6:1),U=d?.riskLevel||d?.risk_level||p?.riskLevel||p?.risk_level||a?.riskLevel||a?.risk_level||"medium",H=a?.recommendations||d?.recommendations||p?.recommendations||a?.recommendation||[],A=z1(H,l,o),C=String(x||a?.label||"").toLowerCase(),j=g&&C.includes("healthy"),Q=p?.description||a?.symptom_description||a?.description||d?.description||(j?o.healthyText:l==="waste"?o.wasteResultText:o.treeResultText),z=d?.model||h?.model||(l==="waste"?"waste_detection_model / demo fallback":"ornamental_apple_tree_pilot");return{source:T1(a),title:j?o.healthyTitle:l==="waste"?o.wasteResultTitle:o.treeResultTitle,text:Q,category:v,confidence:b,riskLabel:j?o.riskLow:w1(U,o),objectsCount:y,recommendations:A,modelName:z,modelNote:g?o.treePilotNotice:o.wastePilotNotice,raw:a}},A1=(a,l)=>a==="waste"?{source:"demo",title:l.wasteResultTitle,text:l.wasteResultText,category:l.wasteCategory,confidence:88,riskLabel:l.riskHigh,objectsCount:6,recommendations:[l.wasteRecommendation1,l.wasteRecommendation2,l.wasteRecommendation3],modelName:"waste_detection_demo",modelNote:l.wastePilotNotice}:{source:"demo",title:l.treeResultTitle,text:l.treeResultText,category:l.treeCategory,confidence:84,riskLabel:l.riskMedium,objectsCount:1,recommendations:[l.treeRecommendation1,l.treeRecommendation2,l.treeRecommendation3],modelName:"ornamental_apple_tree_pilot",modelNote:l.treePilotNotice},R1=({lang:a="ru"})=>{const l=x1(a),o=Km[l],u=T.useRef(null),[d,p]=T.useState("waste"),[h,g]=T.useState(null),[x,v]=T.useState(""),[b,y]=T.useState(null),[U,H]=T.useState(""),[A,C]=T.useState(""),[j,Q]=T.useState(!1),z=lt.isAuthenticated(),Y=T.useMemo(()=>d==="tree"?{icon:"🌳",title:o.treeTitle,description:o.treeDescription,notice:o.treePilotNotice}:{icon:"♻️",title:o.wasteTitle,description:o.wasteDescription,notice:o.wastePilotNotice},[d,o]),X=[o.step1,o.step2,o.step3,o.step4],W=()=>{u.current?.click()},F=()=>{x&&URL.revokeObjectURL(x)},I=re=>{const he=re.target.files?.[0];if(H(""),C(""),y(null),!!he){if(!y1.includes(he.type)){g(null),F(),v(""),H(o.unsupportedError);return}F(),g(he),v(URL.createObjectURL(he))}},ue=re=>{p(re),y(null),H(""),C("")},P=()=>{F(),g(null),v(""),y(null),H(""),C(""),Q(!1),u.current&&(u.current.value="")},fe=async()=>{if(H(""),C(""),y(null),!h){H(o.noFileError);return}Q(!0);try{const re=d==="waste"?await jn.analyzeWaste(h,{lang:l}):await jn.analyzeTree(h,{lang:l}),he=N1({data:re.data,mode:d,t:o,lang:l});y(he)}catch(re){console.warn("EcoVision Analysis: backend недоступен или endpoint не готов",re),C(o.serverError),y(A1(d,o))}finally{Q(!1)}};return c.jsxs("main",{className:"ecovision-analysis",children:[c.jsxs("section",{className:"ecovision-analysis__hero",children:[c.jsx("div",{className:"ecovision-analysis__grid"}),c.jsxs("div",{className:"ecovision-analysis__container",children:[c.jsxs("div",{className:"ecovision-analysis__eyebrow",children:[c.jsx("span",{}),o.eyebrow]}),c.jsx("h1",{children:o.title}),c.jsx("p",{children:o.subtitle})]})]}),c.jsx("section",{className:"ecovision-analysis__content",children:c.jsxs("div",{className:"ecovision-analysis__container",children:[c.jsxs("div",{className:"ecovision-analysis__layout",children:[c.jsxs("section",{className:"ecovision-analysis__panel",children:[c.jsxs("div",{className:"ecovision-analysis__mode-switch",children:[c.jsxs("button",{type:"button",className:d==="waste"?"is-active":"",onClick:()=>ue("waste"),children:[c.jsx("span",{children:"♻️"}),o.wasteMode]}),c.jsxs("button",{type:"button",className:d==="tree"?"is-active":"",onClick:()=>ue("tree"),children:[c.jsx("span",{children:"🌳"}),o.treeMode]})]}),c.jsxs("div",{className:"ecovision-analysis__mode-card",children:[c.jsx("div",{className:"ecovision-analysis__mode-icon",children:Y.icon}),c.jsxs("div",{children:[c.jsx("h2",{children:Y.title}),c.jsx("p",{children:Y.description})]})]}),c.jsxs("div",{className:"ecovision-analysis__model-note",children:["💡 ",Y.notice]}),!z&&c.jsxs("div",{className:"ecovision-analysis__notice",children:["💡 ",o.loginNotice]}),c.jsxs("div",{className:"ecovision-analysis__upload",children:[c.jsx("input",{ref:u,type:"file",accept:"image/jpeg,image/png,image/webp",onChange:I,hidden:!0}),x?c.jsxs("div",{className:"ecovision-analysis__preview",children:[c.jsx("img",{src:x,alt:h?.name||o.selectedFile}),c.jsxs("div",{className:"ecovision-analysis__file-info",children:[c.jsxs("div",{children:[c.jsx("strong",{children:o.selectedFile}),c.jsx("span",{children:h?.name}),c.jsxs("small",{children:[o.fileSize,": ",_1(h?.size)]})]}),c.jsx("button",{type:"button",onClick:W,children:o.replaceFile})]})]}):c.jsxs("button",{type:"button",className:"ecovision-analysis__upload-empty",onClick:W,children:[c.jsx("span",{children:"⬆️"}),c.jsx("strong",{children:o.uploadTitle}),c.jsx("small",{children:o.uploadSubtitle}),c.jsx("b",{children:o.chooseFile})]})]}),U&&c.jsx("div",{className:"ecovision-analysis__error",children:U}),A&&c.jsx("div",{className:"ecovision-analysis__warning",children:A}),c.jsxs("div",{className:"ecovision-analysis__actions",children:[c.jsx("button",{type:"button",className:"ecovision-analysis__primary",onClick:fe,disabled:j,children:j?o.analyzing:o.analyze}),c.jsx("button",{type:"button",className:"ecovision-analysis__secondary",onClick:P,disabled:j,children:o.reset})]})]}),c.jsx("aside",{className:"ecovision-analysis__result-panel",children:b?c.jsxs("div",{className:"ecovision-analysis__result",children:[c.jsxs("div",{className:"ecovision-analysis__result-top",children:[c.jsx("span",{children:j1(b.source,o)}),c.jsx("b",{children:b.riskLabel})]}),c.jsx("h2",{children:o.resultTitle}),c.jsx("h3",{children:b.title}),c.jsx("p",{children:b.text}),c.jsxs("div",{className:"ecovision-analysis__metrics",children:[c.jsxs("div",{children:[c.jsxs("strong",{children:[b.confidence,"%"]}),c.jsx("span",{children:o.confidence})]}),c.jsxs("div",{children:[c.jsx("strong",{children:b.objectsCount}),c.jsx("span",{children:o.objectsFound})]})]}),c.jsxs("div",{className:"ecovision-analysis__category",children:[c.jsx("span",{children:o.detectedCategory}),c.jsx("strong",{children:b.category})]}),c.jsxs("div",{className:"ecovision-analysis__model-box",children:[c.jsx("span",{children:o.modelUsed}),c.jsx("strong",{children:b.modelName}),c.jsx("p",{children:b.modelNote})]}),c.jsxs("div",{className:"ecovision-analysis__recommendations",children:[c.jsx("h4",{children:o.recommendation}),c.jsx("ul",{children:b.recommendations.map(re=>c.jsx("li",{children:re},re))})]}),c.jsxs("div",{className:"ecovision-analysis__result-actions",children:[c.jsx(Re,{to:"/dashboard",children:o.openDashboard}),c.jsx(Re,{to:"/drone-request",children:o.requestInspection})]})]}):c.jsxs("div",{className:"ecovision-analysis__empty-result",children:[c.jsx("div",{children:"🧠"}),c.jsx("h2",{children:o.preliminary}),c.jsx("p",{children:d==="waste"?o.wasteDescription:o.treeDescription})]})})]}),c.jsxs("section",{className:"ecovision-analysis__how",children:[c.jsx("h2",{children:o.howItWorksTitle}),c.jsx("div",{children:X.map((re,he)=>c.jsxs("article",{children:[c.jsx("span",{children:String(he+1).padStart(2,"0")}),c.jsx("p",{children:re})]},re))})]})]})}),c.jsx("style",{children:`
        .ecovision-analysis {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);
          --eco-danger: #ef4444;
          --eco-warning: #f59e0b;

          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.09), transparent 34%),
            #f5fbf8;
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-analysis__container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-analysis__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 74px;
          background:
            radial-gradient(circle at 20% 18%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 60%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-analysis__grid {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(180deg, black, transparent 82%);
          pointer-events: none;
        }

        .ecovision-analysis__eyebrow {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 14px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white-muted);
          font-size: 13px;
          font-weight: 850;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ecovision-analysis__eyebrow span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-analysis__hero h1 {
          position: relative;
          z-index: 1;
          max-width: 900px;
          margin: 24px 0 0;
          font-size: clamp(42px, 7vw, 74px);
          line-height: 0.95;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-analysis__hero p {
          position: relative;
          z-index: 1;
          max-width: 790px;
          margin: 24px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.65;
        }

        .ecovision-analysis__content {
          padding: 36px 0 90px;
        }

        .ecovision-analysis__layout {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(360px, 0.9fr);
          gap: 24px;
          align-items: start;
        }

        .ecovision-analysis__panel,
        .ecovision-analysis__result-panel,
        .ecovision-analysis__how {
          border: 1px solid var(--eco-border);
          border-radius: 30px;
          background: #ffffff;
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
        }

        .ecovision-analysis__panel {
          padding: 26px;
        }

        .ecovision-analysis__mode-switch {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-bottom: 18px;
        }

        .ecovision-analysis__mode-switch button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 48px;
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: #f5fbf8;
          color: var(--eco-muted);
          cursor: pointer;
          font-size: 14px;
          font-weight: 850;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            color 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-analysis__mode-switch button:hover {
          transform: translateY(-1px);
        }

        .ecovision-analysis__mode-switch button.is-active {
          border-color: transparent;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 14px 32px rgba(46, 229, 157, 0.2);
        }

        .ecovision-analysis__mode-card {
          display: grid;
          grid-template-columns: 62px 1fr;
          gap: 16px;
          align-items: center;
          padding: 20px;
          border-radius: 24px;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.13), transparent 40%),
            #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-analysis__mode-icon {
          width: 62px;
          height: 62px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          background: #ffffff;
          font-size: 32px;
          box-shadow: 0 12px 30px rgba(9, 35, 29, 0.08);
        }

        .ecovision-analysis__mode-card h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 24px;
          line-height: 1.1;
          font-weight: 950;
          letter-spacing: -0.045em;
        }

        .ecovision-analysis__mode-card p {
          margin: 10px 0 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.6;
        }

        .ecovision-analysis__model-note,
        .ecovision-analysis__notice,
        .ecovision-analysis__warning,
        .ecovision-analysis__error {
          margin-top: 18px;
          padding: 14px 16px;
          border-radius: 18px;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 700;
        }

        .ecovision-analysis__model-note {
          color: #0f5132;
          background: rgba(54, 214, 255, 0.09);
          border: 1px solid rgba(54, 214, 255, 0.22);
        }

        .ecovision-analysis__notice {
          color: #105842;
          background: rgba(46, 229, 157, 0.1);
          border: 1px solid rgba(46, 229, 157, 0.24);
        }

        .ecovision-analysis__warning {
          color: #7a4b05;
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.28);
        }

        .ecovision-analysis__error {
          color: #b91c1c;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.24);
        }

        .ecovision-analysis__upload {
          margin-top: 20px;
        }

        .ecovision-analysis__upload-empty {
          width: 100%;
          min-height: 300px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 2px dashed rgba(6, 23, 19, 0.16);
          border-radius: 26px;
          background: #f8fbfa;
          color: var(--eco-text);
          cursor: pointer;
          transition:
            border-color 0.2s ease,
            background 0.2s ease,
            transform 0.2s ease;
        }

        .ecovision-analysis__upload-empty:hover {
          transform: translateY(-2px);
          border-color: rgba(46, 229, 157, 0.55);
          background: #f1fbf6;
        }

        .ecovision-analysis__upload-empty span {
          font-size: 38px;
        }

        .ecovision-analysis__upload-empty strong {
          font-size: 24px;
          font-weight: 950;
          letter-spacing: -0.04em;
        }

        .ecovision-analysis__upload-empty small {
          color: var(--eco-muted);
          font-size: 14px;
          font-weight: 700;
        }

        .ecovision-analysis__upload-empty b {
          margin-top: 10px;
          padding: 11px 16px;
          border-radius: 999px;
          background: #061713;
          color: var(--eco-white);
          font-size: 14px;
        }

        .ecovision-analysis__preview {
          overflow: hidden;
          border: 1px solid var(--eco-border);
          border-radius: 26px;
          background: #f8fbfa;
        }

        .ecovision-analysis__preview img {
          width: 100%;
          height: 340px;
          display: block;
          object-fit: cover;
          background: #e5e7eb;
        }

        .ecovision-analysis__file-info {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          align-items: center;
          padding: 18px;
        }

        .ecovision-analysis__file-info strong,
        .ecovision-analysis__file-info span,
        .ecovision-analysis__file-info small {
          display: block;
        }

        .ecovision-analysis__file-info strong {
          color: var(--eco-text);
          font-size: 14px;
          font-weight: 900;
        }

        .ecovision-analysis__file-info span {
          max-width: 360px;
          overflow: hidden;
          margin-top: 5px;
          color: var(--eco-muted);
          font-size: 13px;
          font-weight: 700;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ecovision-analysis__file-info small {
          margin-top: 4px;
          color: #8aa098;
          font-size: 12px;
          font-weight: 700;
        }

        .ecovision-analysis__file-info button {
          border: none;
          border-radius: 999px;
          background: #061713;
          color: var(--eco-white);
          padding: 11px 15px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 850;
        }

        .ecovision-analysis__actions {
          display: flex;
          gap: 12px;
          margin-top: 20px;
        }

        .ecovision-analysis__primary,
        .ecovision-analysis__secondary {
          min-height: 50px;
          border: none;
          border-radius: 999px;
          padding: 13px 18px;
          cursor: pointer;
          font-size: 15px;
          font-weight: 900;
          transition:
            transform 0.2s ease,
            opacity 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-analysis__primary {
          flex: 1;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 16px 36px rgba(46, 229, 157, 0.22);
        }

        .ecovision-analysis__secondary {
          background: #eef7f3;
          color: var(--eco-text);
        }

        .ecovision-analysis__primary:hover,
        .ecovision-analysis__secondary:hover {
          transform: translateY(-1px);
        }

        .ecovision-analysis__primary:disabled,
        .ecovision-analysis__secondary:disabled {
          opacity: 0.62;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-analysis__result-panel {
          position: sticky;
          top: 96px;
          min-height: 520px;
          padding: 26px;
        }

        .ecovision-analysis__empty-result {
          min-height: 460px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: var(--eco-muted);
        }

        .ecovision-analysis__empty-result div {
          width: 86px;
          height: 86px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          border-radius: 28px;
          background: #eefbf5;
          font-size: 42px;
        }

        .ecovision-analysis__empty-result h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 26px;
          font-weight: 950;
          letter-spacing: -0.04em;
        }

        .ecovision-analysis__empty-result p {
          max-width: 360px;
          margin: 14px auto 0;
          font-size: 15px;
          line-height: 1.65;
        }

        .ecovision-analysis__result-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 18px;
        }

        .ecovision-analysis__result-top span,
        .ecovision-analysis__result-top b {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px 11px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-analysis__result-top span {
          background: #eefbf5;
          color: #047857;
        }

        .ecovision-analysis__result-top b {
          background: #061713;
          color: var(--eco-white);
        }

        .ecovision-analysis__result h2 {
          margin: 0 0 14px;
          color: var(--eco-muted);
          font-size: 14px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .ecovision-analysis__result h3 {
          margin: 0;
          color: var(--eco-text);
          font-size: 30px;
          line-height: 1.05;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-analysis__result p {
          margin: 16px 0 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.75;
          font-weight: 500;
        }

        .ecovision-analysis__metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 22px;
        }

        .ecovision-analysis__metrics div {
          padding: 18px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-analysis__metrics strong {
          display: block;
          color: var(--eco-text);
          font-size: 28px;
          line-height: 1;
          font-weight: 950;
        }

        .ecovision-analysis__metrics span {
          display: block;
          margin-top: 7px;
          color: var(--eco-muted);
          font-size: 12px;
          font-weight: 800;
        }

        .ecovision-analysis__category,
        .ecovision-analysis__model-box {
          margin-top: 14px;
          padding: 18px;
          border-radius: 20px;
          background: rgba(46, 229, 157, 0.1);
          border: 1px solid rgba(46, 229, 157, 0.22);
        }

        .ecovision-analysis__model-box {
          background: rgba(54, 214, 255, 0.08);
          border-color: rgba(54, 214, 255, 0.22);
        }

        .ecovision-analysis__category span,
        .ecovision-analysis__category strong,
        .ecovision-analysis__model-box span,
        .ecovision-analysis__model-box strong {
          display: block;
        }

        .ecovision-analysis__category span,
        .ecovision-analysis__model-box span {
          color: #047857;
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .ecovision-analysis__category strong,
        .ecovision-analysis__model-box strong {
          margin-top: 7px;
          color: var(--eco-text);
          font-size: 17px;
          line-height: 1.35;
          font-weight: 900;
        }

        .ecovision-analysis__model-box p {
          margin-top: 9px;
          font-size: 13px;
          line-height: 1.6;
        }

        .ecovision-analysis__recommendations {
          margin-top: 22px;
        }

        .ecovision-analysis__recommendations h4 {
          margin: 0 0 12px;
          color: var(--eco-text);
          font-size: 18px;
          font-weight: 950;
          letter-spacing: -0.03em;
        }

        .ecovision-analysis__recommendations ul {
          display: grid;
          gap: 10px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .ecovision-analysis__recommendations li {
          position: relative;
          padding-left: 28px;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.55;
          font-weight: 650;
        }

        .ecovision-analysis__recommendations li::before {
          content: '✓';
          position: absolute;
          top: 0;
          left: 0;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          font-size: 12px;
          font-weight: 950;
        }

        .ecovision-analysis__result-actions {
          display: flex;
          gap: 10px;
          margin-top: 24px;
        }

        .ecovision-analysis__result-actions a {
          flex: 1;
          min-height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 900;
        }

        .ecovision-analysis__result-actions a:first-child {
          background: #061713;
          color: var(--eco-white);
        }

        .ecovision-analysis__result-actions a:last-child {
          background: #eef7f3;
          color: var(--eco-text);
        }

        .ecovision-analysis__how {
          margin-top: 24px;
          padding: 26px;
        }

        .ecovision-analysis__how h2 {
          margin: 0 0 20px;
          color: var(--eco-text);
          font-size: 28px;
          font-weight: 950;
          letter-spacing: -0.045em;
        }

        .ecovision-analysis__how > div {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        .ecovision-analysis__how article {
          padding: 18px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-analysis__how article span {
          display: block;
          margin-bottom: 12px;
          color: #047857;
          font-size: 26px;
          font-weight: 950;
          letter-spacing: -0.06em;
        }

        .ecovision-analysis__how article p {
          margin: 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.55;
          font-weight: 650;
        }

        @media (max-width: 980px) {
          .ecovision-analysis__layout {
            grid-template-columns: 1fr;
          }

          .ecovision-analysis__result-panel {
            position: static;
          }

          .ecovision-analysis__how > div {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .ecovision-analysis__container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-analysis__hero {
            padding: 126px 0 58px;
          }

          .ecovision-analysis__panel,
          .ecovision-analysis__result-panel,
          .ecovision-analysis__how {
            padding: 20px;
            border-radius: 24px;
          }

          .ecovision-analysis__mode-switch,
          .ecovision-analysis__metrics,
          .ecovision-analysis__how > div {
            grid-template-columns: 1fr;
          }

          .ecovision-analysis__mode-card {
            grid-template-columns: 1fr;
          }

          .ecovision-analysis__actions,
          .ecovision-analysis__result-actions {
            flex-direction: column;
          }

          .ecovision-analysis__preview img {
            height: 260px;
          }

          .ecovision-analysis__file-info {
            flex-direction: column;
            align-items: flex-start;
          }

          .ecovision-analysis__file-info button {
            width: 100%;
          }
        }
      `})]})},Jm={ru:{eyebrow:"Заявка на обследование",title:"Закажите экологическое обследование территории",subtitle:"Оставьте заявку на мониторинг парка, двора, промышленной зоны, зелёной территории или другого городского участка. Команда EcoVision сможет провести обследование с помощью дрона и ИИ-анализа.",formTitle:"Данные заявки",formSubtitle:"Заполните информацию о территории и типе проверки. Для демонстрации проекта заявка может быть отправлена даже без активного сервера.",organization:"Организация",organizationPlaceholder:"Например: мэрия, школа, ЖК, эко-служба",contactName:"Контактное лицо",contactNamePlaceholder:"Ваше имя",phone:"Телефон",phonePlaceholder:"+996 ...",email:"Email",emailPlaceholder:"example@mail.com",territoryType:"Тип территории",territoryTypePlaceholder:"Выберите тип территории",district:"Район или локация",districtPlaceholder:"Например: парк, район, улица",address:"Адрес или ориентир",addressPlaceholder:"Опишите место обследования",areaSize:"Площадь территории",areaSizePlaceholder:"Например: 2 га, 500 м², 1 квартал",preferredDate:"Желаемая дата",comment:"Комментарий",commentPlaceholder:"Опишите проблему: мусор, сухие деревья, загрязнение, необходимость регулярного мониторинга...",goalsTitle:"Что нужно проверить",goalWaste:"Мусор и зоны загрязнения",goalTrees:"Состояние деревьев и зелёных зон",goalIllegalDump:"Потенциальные стихийные свалки",goalReport:"Экологический отчёт",goalMap:"Отображение результатов на карте",servicePackage:"Формат услуги",packageBasic:"Базовый осмотр",packageBasicText:"Фотофиксация, ИИ-анализ и краткое заключение.",packageDrone:"Обследование дроном",packageDroneText:"Сбор фото/видео, координаты, карта проблемных зон.",packageFull:"Полный отчёт",packageFullText:"Дрон, ИИ-анализ, карта, рекомендации и отчёт для городской службы.",territoryPark:"Парк или зелёная зона",territoryYard:"Двор или жилой район",territoryStreet:"Улица или общественное пространство",territoryIndustrial:"Промышленная зона",territoryOutskirts:"Окраина города",territoryOther:"Другое",submit:"Отправить заявку",submitting:"Отправляем...",reset:"Очистить",goAnalysis:"Протестировать ИИ",goDashboard:"Открыть панель",requiredError:"Пожалуйста, заполните обязательные поля.",contactError:"Укажите телефон или email для связи.",successTitle:"Заявка принята",successText:"Спасибо! Заявка на экологическое обследование сохранена. В демонстрационной версии результат может отображаться без реального сервера.",serverWarning:"Сервер заявок сейчас недоступен. Заявка показана как демонстрационная, чтобы не прерывать сценарий презентации.",infoTitle:"Что произойдёт после заявки",info1Title:"1. Уточнение территории",info1Text:"Команда согласует границы участка, формат обследования и приоритетные экологические проблемы.",info2Title:"2. Сбор данных",info2Text:"Дрон или оператор собирает изображения территории, зелёных зон и потенциальных зон загрязнения.",info3Title:"3. ИИ-анализ и карта",info3Text:"EcoVision анализирует изображения, отмечает проблемные зоны и готовит данные для панели мониторинга.",info4Title:"4. Отчёт и рекомендации",info4Text:"Заказчик получает список проблемных участков, уровень риска и рекомендации для дальнейших действий.",authHint:"Если вы войдёте в аккаунт, заявка сможет сохраниться в истории профиля. Без входа будет создана демонстрационная заявка.",requiredMark:"*"},en:{eyebrow:"Inspection request",title:"Request an environmental territory inspection",subtitle:"Submit a request for monitoring a park, courtyard, industrial zone, green area or another urban territory. The EcoVision team can inspect it using drones and AI analysis.",formTitle:"Request details",formSubtitle:"Fill in the territory and inspection details. For the project demo, the request can be submitted even without an active server.",organization:"Organization",organizationPlaceholder:"For example: municipality, school, housing complex, eco service",contactName:"Contact person",contactNamePlaceholder:"Your name",phone:"Phone",phonePlaceholder:"+996 ...",email:"Email",emailPlaceholder:"example@mail.com",territoryType:"Territory type",territoryTypePlaceholder:"Choose territory type",district:"District or location",districtPlaceholder:"For example: park, district, street",address:"Address or landmark",addressPlaceholder:"Describe the inspection location",areaSize:"Territory size",areaSizePlaceholder:"For example: 2 ha, 500 m², 1 block",preferredDate:"Preferred date",comment:"Comment",commentPlaceholder:"Describe the issue: waste, dry trees, pollution, need for regular monitoring...",goalsTitle:"What should be checked",goalWaste:"Waste and pollution zones",goalTrees:"Tree and green area condition",goalIllegalDump:"Possible illegal dumping",goalReport:"Environmental report",goalMap:"Map-based results",servicePackage:"Service format",packageBasic:"Basic inspection",packageBasicText:"Photo evidence, AI analysis and short conclusion.",packageDrone:"Drone inspection",packageDroneText:"Photo/video collection, coordinates and map of problem zones.",packageFull:"Full report",packageFullText:"Drone, AI analysis, map, recommendations and report for city services.",territoryPark:"Park or green area",territoryYard:"Courtyard or residential district",territoryStreet:"Street or public space",territoryIndustrial:"Industrial zone",territoryOutskirts:"City outskirts",territoryOther:"Other",submit:"Submit request",submitting:"Submitting...",reset:"Reset",goAnalysis:"Test AI",goDashboard:"Open dashboard",requiredError:"Please fill in the required fields.",contactError:"Please provide a phone number or email.",successTitle:"Request submitted",successText:"Thank you! The environmental inspection request has been saved. In the demo version, the result may be displayed without a real server.",serverWarning:"The request server is currently unavailable. The request is shown as a demo result to keep the presentation flow working.",infoTitle:"What happens after the request",info1Title:"1. Territory clarification",info1Text:"The team clarifies the territory boundaries, inspection format and priority environmental issues.",info2Title:"2. Data collection",info2Text:"A drone or operator collects images of the territory, green areas and possible pollution zones.",info3Title:"3. AI analysis and map",info3Text:"EcoVision analyzes images, marks problem zones and prepares data for the monitoring dashboard.",info4Title:"4. Report and recommendations",info4Text:"The client receives a list of problem areas, risk level and recommendations for next steps.",authHint:"If you log in, the request can be saved in your profile history. Without login, a demo request will be created.",requiredMark:"*"}},k1=a=>Jm[a]?a:"ru",Qh=()=>({organization:"",contactName:"",phone:"",email:"",territoryType:"",district:"",address:"",areaSize:"",preferredDate:"",packageType:"drone",goals:["waste","trees"],comment:""}),O1=({lang:a="ru"})=>{const l=k1(a),o=Jm[l],[u,d]=T.useState(Qh),[p,h]=T.useState(!1),[g,x]=T.useState(""),[v,b]=T.useState(""),[y,U]=T.useState(null),H=lt.isAuthenticated(),A=T.useMemo(()=>[{value:"park",label:o.territoryPark},{value:"yard",label:o.territoryYard},{value:"street",label:o.territoryStreet},{value:"industrial",label:o.territoryIndustrial},{value:"outskirts",label:o.territoryOutskirts},{value:"other",label:o.territoryOther}],[o]),C=T.useMemo(()=>[{value:"waste",label:o.goalWaste,icon:"♻️"},{value:"trees",label:o.goalTrees,icon:"🌳"},{value:"illegal_dump",label:o.goalIllegalDump,icon:"⚠️"},{value:"report",label:o.goalReport,icon:"📄"},{value:"map",label:o.goalMap,icon:"📍"}],[o]),j=T.useMemo(()=>[{value:"basic",title:o.packageBasic,text:o.packageBasicText,icon:"📷"},{value:"drone",title:o.packageDrone,text:o.packageDroneText,icon:"🛰️"},{value:"full",title:o.packageFull,text:o.packageFullText,icon:"📊"}],[o]),Q=[{title:o.info1Title,text:o.info1Text},{title:o.info2Title,text:o.info2Text},{title:o.info3Title,text:o.info3Text},{title:o.info4Title,text:o.info4Text}],z=P=>{const{name:fe,value:re}=P.target;d(he=>({...he,[fe]:re})),x(""),b("")},Y=P=>{d(fe=>{const re=fe.goals.includes(P);return{...fe,goals:re?fe.goals.filter(he=>he!==P):[...fe.goals,P]}}),x(""),b("")},X=P=>{d(fe=>({...fe,packageType:P})),x(""),b("")},W=()=>[u.organization,u.contactName,u.territoryType,u.district,u.address].some(re=>!String(re||"").trim())||u.goals.length===0?(x(o.requiredError),!1):!String(u.phone||"").trim()&&!String(u.email||"").trim()?(x(o.contactError),!1):!0,F=()=>{const P=A.find(re=>re.value===u.territoryType),fe=j.find(re=>re.value===u.packageType);return{project:"EcoVision",type:"environmental_inspection",organization:u.organization.trim(),contact_name:u.contactName.trim(),phone:u.phone.trim(),email:u.email.trim(),territory_type:u.territoryType,territory_type_label:P?.label||u.territoryType,district:u.district.trim(),address:u.address.trim(),area_size:u.areaSize.trim(),preferred_date:u.preferredDate,package_type:u.packageType,package_label:fe?.title||u.packageType,goals:u.goals,goals_labels:u.goals.map(re=>C.find(he=>he.value===re)?.label).filter(Boolean),comment:u.comment.trim(),source:"ecovision_frontend",language:l,created_at:new Date().toISOString()}},I=async P=>{if(P.preventDefault(),x(""),b(""),U(null),!W())return;h(!0);const fe=F();try{const re=await jn.createDroneRequest(fe);U({source:"server",requestId:re?.data?.id||re?.data?.request_id||`ECO-${Date.now()}`,payload:fe})}catch(re){console.warn("EcoVision DroneRequest: сервер заявок недоступен",re),b(o.serverWarning),U({source:"demo",requestId:`ECO-DEMO-${Date.now()}`,payload:fe})}finally{h(!1)}},ue=()=>{d(Qh()),x(""),b(""),U(null)};return c.jsxs("main",{className:"ecovision-request",children:[c.jsxs("section",{className:"ecovision-request__hero",children:[c.jsx("div",{className:"ecovision-request__grid"}),c.jsxs("div",{className:"ecovision-request__container",children:[c.jsxs("div",{className:"ecovision-request__eyebrow",children:[c.jsx("span",{}),o.eyebrow]}),c.jsx("h1",{children:o.title}),c.jsx("p",{children:o.subtitle}),c.jsxs("div",{className:"ecovision-request__hero-actions",children:[c.jsx(Re,{to:"/analysis",children:o.goAnalysis}),c.jsx(Re,{to:"/dashboard",children:o.goDashboard})]})]})]}),c.jsx("section",{className:"ecovision-request__content",children:c.jsx("div",{className:"ecovision-request__container",children:c.jsxs("div",{className:"ecovision-request__layout",children:[c.jsxs("section",{className:"ecovision-request__form-card",children:[c.jsx("div",{className:"ecovision-request__form-header",children:c.jsxs("div",{children:[c.jsx("h2",{children:o.formTitle}),c.jsx("p",{children:o.formSubtitle})]})}),!H&&c.jsxs("div",{className:"ecovision-request__notice",children:["💡 ",o.authHint]}),g&&c.jsx("div",{className:"ecovision-request__error",children:g}),v&&c.jsx("div",{className:"ecovision-request__warning",children:v}),y&&c.jsxs("div",{className:"ecovision-request__success",children:[c.jsx("strong",{children:o.successTitle}),c.jsx("p",{children:o.successText}),c.jsxs("span",{children:["№ ",y.requestId]})]}),c.jsxs("form",{className:"ecovision-request__form",onSubmit:I,children:[c.jsxs("div",{className:"ecovision-request__fields",children:[c.jsxs("label",{children:[c.jsxs("span",{children:[o.organization," ",c.jsx("b",{children:o.requiredMark})]}),c.jsx("input",{type:"text",name:"organization",value:u.organization,onChange:z,placeholder:o.organizationPlaceholder})]}),c.jsxs("label",{children:[c.jsxs("span",{children:[o.contactName," ",c.jsx("b",{children:o.requiredMark})]}),c.jsx("input",{type:"text",name:"contactName",value:u.contactName,onChange:z,placeholder:o.contactNamePlaceholder})]}),c.jsxs("label",{children:[c.jsx("span",{children:o.phone}),c.jsx("input",{type:"tel",name:"phone",value:u.phone,onChange:z,placeholder:o.phonePlaceholder})]}),c.jsxs("label",{children:[c.jsx("span",{children:o.email}),c.jsx("input",{type:"email",name:"email",value:u.email,onChange:z,placeholder:o.emailPlaceholder})]}),c.jsxs("label",{children:[c.jsxs("span",{children:[o.territoryType," ",c.jsx("b",{children:o.requiredMark})]}),c.jsxs("select",{name:"territoryType",value:u.territoryType,onChange:z,children:[c.jsx("option",{value:"",children:o.territoryTypePlaceholder}),A.map(P=>c.jsx("option",{value:P.value,children:P.label},P.value))]})]}),c.jsxs("label",{children:[c.jsxs("span",{children:[o.district," ",c.jsx("b",{children:o.requiredMark})]}),c.jsx("input",{type:"text",name:"district",value:u.district,onChange:z,placeholder:o.districtPlaceholder})]}),c.jsxs("label",{className:"is-wide",children:[c.jsxs("span",{children:[o.address," ",c.jsx("b",{children:o.requiredMark})]}),c.jsx("input",{type:"text",name:"address",value:u.address,onChange:z,placeholder:o.addressPlaceholder})]}),c.jsxs("label",{children:[c.jsx("span",{children:o.areaSize}),c.jsx("input",{type:"text",name:"areaSize",value:u.areaSize,onChange:z,placeholder:o.areaSizePlaceholder})]}),c.jsxs("label",{children:[c.jsx("span",{children:o.preferredDate}),c.jsx("input",{type:"date",name:"preferredDate",value:u.preferredDate,onChange:z})]})]}),c.jsxs("div",{className:"ecovision-request__block",children:[c.jsx("h3",{children:o.goalsTitle}),c.jsx("div",{className:"ecovision-request__goals",children:C.map(P=>c.jsxs("button",{type:"button",className:u.goals.includes(P.value)?"is-active":"",onClick:()=>Y(P.value),children:[c.jsx("span",{children:P.icon}),P.label]},P.value))})]}),c.jsxs("div",{className:"ecovision-request__block",children:[c.jsx("h3",{children:o.servicePackage}),c.jsx("div",{className:"ecovision-request__packages",children:j.map(P=>c.jsxs("button",{type:"button",className:u.packageType===P.value?"is-active":"",onClick:()=>X(P.value),children:[c.jsx("span",{children:P.icon}),c.jsx("strong",{children:P.title}),c.jsx("small",{children:P.text})]},P.value))})]}),c.jsxs("label",{className:"ecovision-request__comment",children:[c.jsx("span",{children:o.comment}),c.jsx("textarea",{name:"comment",value:u.comment,onChange:z,placeholder:o.commentPlaceholder,rows:5})]}),c.jsxs("div",{className:"ecovision-request__actions",children:[c.jsx("button",{type:"submit",className:"ecovision-request__submit",disabled:p,children:p?o.submitting:o.submit}),c.jsx("button",{type:"button",className:"ecovision-request__reset",onClick:ue,disabled:p,children:o.reset})]})]})]}),c.jsxs("aside",{className:"ecovision-request__info-card",children:[c.jsx("h2",{children:o.infoTitle}),c.jsx("div",{className:"ecovision-request__steps",children:Q.map(P=>c.jsxs("article",{children:[c.jsx("div",{}),c.jsx("h3",{children:P.title}),c.jsx("p",{children:P.text})]},P.title))})]})]})})}),c.jsx("style",{children:`
        .ecovision-request {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);
          --eco-danger: #ef4444;
          --eco-warning: #f59e0b;

          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.09), transparent 34%),
            #f5fbf8;
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-request__container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-request__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 74px;
          background:
            radial-gradient(circle at 20% 18%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 60%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-request__grid {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(180deg, black, transparent 82%);
          pointer-events: none;
        }

        .ecovision-request__eyebrow {
          position: relative;
          z-index: 1;
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 14px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white-muted);
          font-size: 13px;
          font-weight: 850;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ecovision-request__eyebrow span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-request__hero h1 {
          position: relative;
          z-index: 1;
          max-width: 880px;
          margin: 24px 0 0;
          font-size: clamp(42px, 7vw, 74px);
          line-height: 0.95;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-request__hero p {
          position: relative;
          z-index: 1;
          max-width: 760px;
          margin: 24px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.65;
        }

        .ecovision-request__hero-actions {
          position: relative;
          z-index: 1;
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 34px;
        }

        .ecovision-request__hero-actions a {
          min-height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          padding: 13px 22px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 850;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-request__hero-actions a:first-child {
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 18px 38px rgba(46, 229, 157, 0.23);
        }

        .ecovision-request__hero-actions a:last-child {
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white);
        }

        .ecovision-request__hero-actions a:hover {
          transform: translateY(-2px);
        }

        .ecovision-request__content {
          padding: 36px 0 90px;
        }

        .ecovision-request__layout {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(330px, 0.65fr);
          gap: 24px;
          align-items: start;
        }

        .ecovision-request__form-card,
        .ecovision-request__info-card {
          border: 1px solid var(--eco-border);
          border-radius: 30px;
          background: #ffffff;
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
        }

        .ecovision-request__form-card {
          padding: 28px;
        }

        .ecovision-request__info-card {
          position: sticky;
          top: 96px;
          padding: 26px;
        }

        .ecovision-request__form-header h2,
        .ecovision-request__info-card h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 30px;
          line-height: 1.05;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-request__form-header p {
          margin: 12px 0 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.65;
        }

        .ecovision-request__notice,
        .ecovision-request__warning,
        .ecovision-request__error,
        .ecovision-request__success {
          margin-top: 18px;
          padding: 14px 16px;
          border-radius: 18px;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 700;
        }

        .ecovision-request__notice {
          color: #105842;
          background: rgba(46, 229, 157, 0.1);
          border: 1px solid rgba(46, 229, 157, 0.24);
        }

        .ecovision-request__warning {
          color: #7a4b05;
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.28);
        }

        .ecovision-request__error {
          color: #b91c1c;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.24);
        }

        .ecovision-request__success {
          color: #105842;
          background: rgba(46, 229, 157, 0.12);
          border: 1px solid rgba(46, 229, 157, 0.28);
        }

        .ecovision-request__success strong,
        .ecovision-request__success span {
          display: block;
        }

        .ecovision-request__success p {
          margin: 7px 0;
        }

        .ecovision-request__success span {
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-request__form {
          margin-top: 24px;
        }

        .ecovision-request__fields {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .ecovision-request__fields label,
        .ecovision-request__comment {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ecovision-request__fields label.is-wide {
          grid-column: 1 / -1;
        }

        .ecovision-request__fields label span,
        .ecovision-request__comment span {
          color: var(--eco-text);
          font-size: 13px;
          font-weight: 850;
        }

        .ecovision-request__fields label b {
          color: var(--eco-danger);
          font-weight: 950;
        }

        .ecovision-request__fields input,
        .ecovision-request__fields select,
        .ecovision-request__comment textarea {
          width: 100%;
          border: 1px solid var(--eco-border);
          border-radius: 16px;
          background: #f8fbfa;
          color: var(--eco-text);
          padding: 13px 14px;
          outline: none;
          font: inherit;
          font-size: 14px;
          font-weight: 600;
          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease,
            background 0.2s ease;
        }

        .ecovision-request__fields input:focus,
        .ecovision-request__fields select:focus,
        .ecovision-request__comment textarea:focus {
          border-color: rgba(46, 229, 157, 0.65);
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(46, 229, 157, 0.1);
        }

        .ecovision-request__comment {
          margin-top: 22px;
        }

        .ecovision-request__comment textarea {
          resize: vertical;
          min-height: 130px;
        }

        .ecovision-request__block {
          margin-top: 24px;
        }

        .ecovision-request__block h3 {
          margin: 0 0 14px;
          color: var(--eco-text);
          font-size: 20px;
          font-weight: 950;
          letter-spacing: -0.04em;
        }

        .ecovision-request__goals {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .ecovision-request__goals button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 42px;
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: #f8fbfa;
          color: var(--eco-muted);
          padding: 10px 13px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 850;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            color 0.2s ease,
            border-color 0.2s ease;
        }

        .ecovision-request__goals button:hover,
        .ecovision-request__packages button:hover {
          transform: translateY(-1px);
        }

        .ecovision-request__goals button.is-active {
          border-color: transparent;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
        }

        .ecovision-request__packages {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .ecovision-request__packages button {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 9px;
          min-height: 170px;
          border: 1px solid var(--eco-border);
          border-radius: 22px;
          background: #f8fbfa;
          color: var(--eco-text);
          padding: 18px;
          cursor: pointer;
          text-align: left;
          transition:
            transform 0.2s ease,
            border-color 0.2s ease,
            background 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-request__packages button.is-active {
          border-color: rgba(46, 229, 157, 0.48);
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.18), transparent 42%),
            #ffffff;
          box-shadow: 0 14px 34px rgba(46, 229, 157, 0.14);
        }

        .ecovision-request__packages button span {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: #eefbf5;
          font-size: 23px;
        }

        .ecovision-request__packages button strong {
          color: var(--eco-text);
          font-size: 16px;
          font-weight: 950;
          line-height: 1.2;
        }

        .ecovision-request__packages button small {
          color: var(--eco-muted);
          font-size: 13px;
          line-height: 1.55;
          font-weight: 600;
        }

        .ecovision-request__actions {
          display: flex;
          gap: 12px;
          margin-top: 24px;
        }

        .ecovision-request__submit,
        .ecovision-request__reset {
          min-height: 50px;
          border: none;
          border-radius: 999px;
          padding: 13px 18px;
          cursor: pointer;
          font-size: 15px;
          font-weight: 900;
          transition:
            transform 0.2s ease,
            opacity 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-request__submit {
          flex: 1;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 16px 36px rgba(46, 229, 157, 0.22);
        }

        .ecovision-request__reset {
          background: #eef7f3;
          color: var(--eco-text);
        }

        .ecovision-request__submit:hover,
        .ecovision-request__reset:hover {
          transform: translateY(-1px);
        }

        .ecovision-request__submit:disabled,
        .ecovision-request__reset:disabled {
          opacity: 0.62;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-request__steps {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-top: 24px;
        }

        .ecovision-request__steps article {
          position: relative;
          padding-left: 34px;
        }

        .ecovision-request__steps article::before {
          content: '';
          position: absolute;
          left: 11px;
          top: 28px;
          bottom: -20px;
          width: 2px;
          background: #d8eee5;
        }

        .ecovision-request__steps article:last-child::before {
          display: none;
        }

        .ecovision-request__steps article > div {
          position: absolute;
          left: 0;
          top: 2px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          box-shadow: 0 0 0 6px rgba(46, 229, 157, 0.12);
        }

        .ecovision-request__steps h3 {
          margin: 0;
          color: var(--eco-text);
          font-size: 17px;
          font-weight: 950;
          letter-spacing: -0.03em;
        }

        .ecovision-request__steps p {
          margin: 8px 0 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.65;
          font-weight: 600;
        }

        @media (max-width: 980px) {
          .ecovision-request__layout {
            grid-template-columns: 1fr;
          }

          .ecovision-request__info-card {
            position: static;
          }

          .ecovision-request__packages {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 680px) {
          .ecovision-request__container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-request__hero {
            padding: 126px 0 58px;
          }

          .ecovision-request__fields {
            grid-template-columns: 1fr;
          }

          .ecovision-request__form-card,
          .ecovision-request__info-card {
            padding: 20px;
            border-radius: 24px;
          }

          .ecovision-request__actions,
          .ecovision-request__hero-actions {
            flex-direction: column;
          }

          .ecovision-request__submit,
          .ecovision-request__reset,
          .ecovision-request__hero-actions a {
            width: 100%;
          }
        }
      `})]})},Fm={ru:{eyebrow:"Панель мониторинга EcoVision",title:"Городская экологическая аналитика",subtitle:"Демонстрационная панель показывает зоны загрязнения, пилотные сигналы по декоративным яблоням, эко-уведомления и отчёты для городских служб.",scannedArea:"Обследовано территории",pollutionZones:"Зон загрязнения",pilotTrees:"Пилотных сигналов по деревьям",activeAlerts:"Активных уведомлений",mapTitle:"Карта экологических событий",mapSubtitle:"Маркеры показывают демонстрационные точки, которые могут быть получены после анализа фото с дрона или загруженных изображений.",wasteMarker:"Зона загрязнения",treeMarker:"Пилот: декоративная яблоня",reportMarker:"Отчёт по району",riskZonesTitle:"Зоны риска",riskHigh:"Высокий",riskMedium:"Средний",riskLow:"Низкий",detectionsTitle:"AI detections",detectionsSubtitle:"MVP разделяет результаты на две ветки: мусор и анализ деревьев.",wasteDetection:"Потенциальная зона загрязнения",treeDetection:"Декоративная яблоня: визуальные признаки стресса",confidence:"Уверенность",alertsTitle:"Эко-уведомления",alertsSubtitle:"События, которые требуют проверки или реагирования.",wasteAlert:"Обнаружена потенциальная зона загрязнения",treeAlert:"Пилотный модуль отметил признаки стресса декоративной яблони",reportsTitle:"Отчёты",reportsSubtitle:"Сводка для городских служб: загрязнение, деревья, риски и приоритеты.",reportName:"Демонстрационный экологический отчёт",generated:"Сформирован",aiModulesTitle:"AI-модули",wasteModuleTitle:"Waste AI",wasteModuleText:"Ветка для детекции мусора.",treeModuleTitle:"Tree Pilot AI",treeModuleText:"Ветка на базе модели листьев яблони.",actionsTitle:"Быстрые действия",testAI:"Протестировать ИИ",requestInspection:"Заказать обследование",openMaterials:"Материалы",refresh:"Обновить",loading:"Загрузка панели...",demoMode:"Если backend недоступен, панель показывает демонстрационные данные для презентации MVP.",backendWarning:"Не удалось получить часть данных с backend. Показана демонстрационная аналитика."},en:{eyebrow:"EcoVision Monitoring Dashboard",title:"Urban environmental analytics",subtitle:"The demo dashboard shows pollution zones, pilot ornamental apple tree signals, eco alerts and reports for city services.",scannedArea:"Scanned area",pollutionZones:"Pollution zones",pilotTrees:"Pilot tree signals",activeAlerts:"Active alerts",mapTitle:"Environmental event map",mapSubtitle:"Markers show demo points that may come from drone photos or uploaded images.",wasteMarker:"Pollution zone",treeMarker:"Pilot: ornamental apple tree",reportMarker:"District report",riskZonesTitle:"Risk zones",riskHigh:"High",riskMedium:"Medium",riskLow:"Low",detectionsTitle:"AI detections",detectionsSubtitle:"MVP separates results into two branches: waste and tree analysis.",wasteDetection:"Potential pollution zone",treeDetection:"Ornamental apple tree: visual stress signs",confidence:"Confidence",alertsTitle:"Eco alerts",alertsSubtitle:"Events that require inspection or response.",wasteAlert:"Potential pollution zone detected",treeAlert:"Pilot module marked stress signs in an ornamental apple tree",reportsTitle:"Reports",reportsSubtitle:"Summary for city services: pollution, trees, risks and priorities.",reportName:"Demo environmental report",generated:"Generated",aiModulesTitle:"AI modules",wasteModuleTitle:"Waste AI",wasteModuleText:"Branch for the waste detection model.",treeModuleTitle:"Tree Pilot AI",treeModuleText:"Branch based on an apple leaf model.",actionsTitle:"Quick actions",testAI:"Test AI",requestInspection:"Request inspection",openMaterials:"Materials",refresh:"Refresh",loading:"Loading dashboard...",demoMode:"If the backend is unavailable, the dashboard shows demo data for MVP presentation.",backendWarning:"Could not load some backend data. Demo analytics are shown."}},C1=a=>Fm[a]?a:"ru",Im=a=>{const l=String(a||"").toLowerCase();return l.includes("high")||l.includes("выс")?"high":l.includes("low")||l.includes("низ")?"low":"medium"},Xh=(a,l)=>{const o=Im(a);return o==="high"?l.riskHigh:o==="low"?l.riskLow:l.riskMedium},Zh=a=>`risk-${Im(a)}`,Kh=(a,l)=>({stats:{scanned_area:3.2,pollution_zones:14,problem_trees:8,active_alerts:5},risk_zones:[{id:1,name:l==="ru"?"Парк Ататюрк":"Atatürk Park",risk:"high",value:87,type:"waste"},{id:2,name:l==="ru"?"Аллея декоративных яблонь":"Ornamental apple tree alley",risk:"medium",value:64,type:"tree"},{id:3,name:l==="ru"?"Промышленная зона":"Industrial zone",risk:"low",value:32,type:"report"}],detections:[{id:1,type:"waste",label:a.wasteDetection,confidence:.88,lat:42.8746,lng:74.5698},{id:2,type:"tree",label:a.treeDetection,confidence:.84,lat:42.8791,lng:74.6042},{id:3,type:"waste",label:a.wasteDetection,confidence:.79,lat:42.8661,lng:74.5903}],alerts:[{id:1,type:"waste",risk:"high",message:a.wasteAlert,location:l==="ru"?"Парк Ататюрк":"Atatürk Park",created_at:new Date().toISOString()},{id:2,type:"tree",risk:"medium",message:a.treeAlert,location:l==="ru"?"Аллея декоративных яблонь":"Ornamental apple tree alley",created_at:new Date(Date.now()-864e5).toISOString()}],reports:[{id:1,title:a.reportName,district:l==="ru"?"Октябрьский район":"Oktyabrsky district",pollution_zones:14,problem_trees:8,status:"generated",created_at:new Date().toISOString()}]}),D1=(a,l)=>{if(!a)return"";const o=new Date(a);return Number.isNaN(o.getTime())?String(a):new Intl.DateTimeFormat(l==="ru"?"ru-RU":"en-US",{day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"}).format(o)},M1=a=>{const l=Number(a);return Number.isNaN(l)?0:l<=1?Math.round(l*100):Math.round(l)},U1=({lang:a="ru"})=>{const l=C1(a),o=Fm[l],[u,d]=T.useState(()=>Kh(o,l)),[p,h]=T.useState(!0),[g,x]=T.useState(""),v=T.useMemo(()=>Kh(o,l),[o,l]),b=T.useMemo(()=>{const j=u?.stats||v.stats;return[{icon:"🗺️",value:`${String(j.scanned_area||3.2).replace(".",",")} км²`,label:o.scannedArea},{icon:"♻️",value:j.pollution_zones||14,label:o.pollutionZones},{icon:"🌳",value:j.problem_trees||8,label:o.pilotTrees},{icon:"⚠️",value:j.active_alerts||5,label:o.activeAlerts}]},[u,v,o]),y=async()=>{h(!0),x("");try{const[j,Q,z,Y]=await Promise.allSettled([jn.getDashboard(),jn.getDetections(),jn.getEcoAlerts(),jn.getReports()]),X={...v};if(j.status==="fulfilled"){const F=j.value.data||{};X.stats=F.stats||v.stats,X.risk_zones=F.risk_zones||F.riskZones||v.risk_zones}if(Q.status==="fulfilled"){const F=Q.value.data||{};X.detections=F.detections||v.detections}if(z.status==="fulfilled"){const F=z.value.data||{};X.alerts=F.alerts||v.alerts}if(Y.status==="fulfilled"){const F=Y.value.data||{};X.reports=F.reports||v.reports}[j,Q,z,Y].some(F=>F.status==="rejected")&&x(o.backendWarning),d(X)}catch(j){console.warn("EcoVision Dashboard: ошибка загрузки данных",j),d(v),x(o.backendWarning)}finally{h(!1)}};T.useEffect(()=>{y()},[l]);const U=u?.risk_zones||v.risk_zones,H=u?.detections||v.detections,A=u?.alerts||v.alerts,C=u?.reports||v.reports;return c.jsxs("main",{className:"ecovision-dashboard",children:[c.jsxs("section",{className:"ecovision-dashboard__hero",children:[c.jsx("div",{className:"ecovision-dashboard__grid"}),c.jsx("div",{className:"ecovision-dashboard__container",children:c.jsxs("div",{className:"ecovision-dashboard__hero-top",children:[c.jsxs("div",{children:[c.jsxs("div",{className:"ecovision-dashboard__eyebrow",children:[c.jsx("span",{}),o.eyebrow]}),c.jsx("h1",{children:o.title}),c.jsx("p",{children:o.subtitle})]}),c.jsx("button",{type:"button",className:"ecovision-dashboard__refresh",onClick:y,disabled:p,children:p?o.loading:o.refresh})]})})]}),c.jsx("section",{className:"ecovision-dashboard__content",children:c.jsxs("div",{className:"ecovision-dashboard__container",children:[g&&c.jsxs("div",{className:"ecovision-dashboard__warning",children:["⚠️ ",g]}),c.jsxs("div",{className:"ecovision-dashboard__demo-note",children:["💡 ",o.demoMode]}),c.jsx("div",{className:"ecovision-dashboard__stats",children:b.map(j=>c.jsxs("article",{children:[c.jsx("span",{children:j.icon}),c.jsx("strong",{children:j.value}),c.jsx("p",{children:j.label})]},j.label))}),c.jsxs("div",{className:"ecovision-dashboard__layout",children:[c.jsxs("section",{className:"ecovision-dashboard__map-card",children:[c.jsx("div",{className:"ecovision-dashboard__section-head",children:c.jsxs("div",{children:[c.jsx("h2",{children:o.mapTitle}),c.jsx("p",{children:o.mapSubtitle})]})}),c.jsxs("div",{className:"ecovision-dashboard__map",children:[c.jsx("div",{className:"ecovision-dashboard__map-grid"}),c.jsx("div",{className:"ecovision-dashboard__heat ecovision-dashboard__heat--one"}),c.jsx("div",{className:"ecovision-dashboard__heat ecovision-dashboard__heat--two"}),c.jsx("div",{className:"ecovision-dashboard__heat ecovision-dashboard__heat--three"}),c.jsxs("button",{className:"ecovision-dashboard__marker ecovision-dashboard__marker--waste",children:[c.jsx("span",{children:"♻️"}),c.jsx("b",{children:o.wasteMarker})]}),c.jsxs("button",{className:"ecovision-dashboard__marker ecovision-dashboard__marker--tree",children:[c.jsx("span",{children:"🌳"}),c.jsx("b",{children:o.treeMarker})]}),c.jsxs("button",{className:"ecovision-dashboard__marker ecovision-dashboard__marker--report",children:[c.jsx("span",{children:"📊"}),c.jsx("b",{children:o.reportMarker})]})]})]}),c.jsxs("aside",{className:"ecovision-dashboard__side",children:[c.jsxs("section",{className:"ecovision-dashboard__panel",children:[c.jsx("h2",{children:o.riskZonesTitle}),c.jsx("div",{className:"ecovision-dashboard__risk-list",children:U.map(j=>c.jsxs("article",{children:[c.jsxs("div",{children:[c.jsx("strong",{children:j.name}),c.jsx("span",{children:Xh(j.risk,o)})]}),c.jsx("div",{className:"ecovision-dashboard__risk-bar",children:c.jsx("i",{className:Zh(j.risk),style:{width:`${Math.min(Number(j.value)||0,100)}%`}})})]},j.id))})]}),c.jsxs("section",{className:"ecovision-dashboard__panel",children:[c.jsx("h2",{children:o.aiModulesTitle}),c.jsxs("div",{className:"ecovision-dashboard__module-list",children:[c.jsxs("article",{children:[c.jsx("span",{children:"♻️"}),c.jsxs("div",{children:[c.jsx("strong",{children:o.wasteModuleTitle}),c.jsx("p",{children:o.wasteModuleText})]})]}),c.jsxs("article",{children:[c.jsx("span",{children:"🌳"}),c.jsxs("div",{children:[c.jsx("strong",{children:o.treeModuleTitle}),c.jsx("p",{children:o.treeModuleText})]})]})]})]})]})]}),c.jsxs("div",{className:"ecovision-dashboard__bottom-grid",children:[c.jsxs("section",{className:"ecovision-dashboard__panel",children:[c.jsx("div",{className:"ecovision-dashboard__section-head",children:c.jsxs("div",{children:[c.jsx("h2",{children:o.detectionsTitle}),c.jsx("p",{children:o.detectionsSubtitle})]})}),c.jsx("div",{className:"ecovision-dashboard__detections",children:H.map(j=>c.jsxs("article",{children:[c.jsx("span",{children:j.type==="waste"?"♻️":"🌳"}),c.jsxs("div",{children:[c.jsx("strong",{children:j.label}),c.jsxs("p",{children:[o.confidence,": ",M1(j.confidence),"%"]})]})]},j.id))})]}),c.jsxs("section",{className:"ecovision-dashboard__panel",children:[c.jsx("div",{className:"ecovision-dashboard__section-head",children:c.jsxs("div",{children:[c.jsx("h2",{children:o.alertsTitle}),c.jsx("p",{children:o.alertsSubtitle})]})}),c.jsx("div",{className:"ecovision-dashboard__alerts",children:A.map(j=>c.jsxs("article",{children:[c.jsxs("div",{children:[c.jsx("strong",{children:j.message}),c.jsx("p",{children:j.location}),c.jsx("time",{children:D1(j.created_at,l)})]}),c.jsx("b",{className:Zh(j.risk),children:Xh(j.risk,o)})]},j.id))})]}),c.jsxs("section",{className:"ecovision-dashboard__panel",children:[c.jsx("div",{className:"ecovision-dashboard__section-head",children:c.jsxs("div",{children:[c.jsx("h2",{children:o.reportsTitle}),c.jsx("p",{children:o.reportsSubtitle})]})}),c.jsx("div",{className:"ecovision-dashboard__reports",children:C.map(j=>c.jsxs("article",{children:[c.jsx("span",{children:"📄"}),c.jsxs("div",{children:[c.jsx("strong",{children:j.title}),c.jsx("p",{children:j.district}),c.jsxs("small",{children:[o.pollutionZones,": ",j.pollution_zones||0," · ",o.pilotTrees,": ",j.problem_trees||0]})]}),c.jsx("b",{children:o.generated})]},j.id))})]}),c.jsxs("section",{className:"ecovision-dashboard__panel ecovision-dashboard__actions-panel",children:[c.jsx("h2",{children:o.actionsTitle}),c.jsxs("div",{children:[c.jsxs(Re,{to:"/analysis",children:[c.jsx("span",{children:"🧠"}),o.testAI]}),c.jsxs(Re,{to:"/drone-request",children:[c.jsx("span",{children:"🛰️"}),o.requestInspection]}),c.jsxs(Re,{to:"/library",children:[c.jsx("span",{children:"📚"}),o.openMaterials]})]})]})]})]})}),c.jsx("style",{children:`
        .ecovision-dashboard {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);
          --eco-warning: #f59e0b;
          --eco-danger: #ef4444;

          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.09), transparent 34%),
            #f5fbf8;
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-dashboard__container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-dashboard__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 74px;
          background:
            radial-gradient(circle at 20% 18%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 60%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-dashboard__grid {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(180deg, black, transparent 82%);
          pointer-events: none;
        }

        .ecovision-dashboard__hero-top {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: space-between;
          gap: 24px;
          align-items: flex-start;
        }

        .ecovision-dashboard__eyebrow {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 14px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white-muted);
          font-size: 13px;
          font-weight: 850;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ecovision-dashboard__eyebrow span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-dashboard__hero h1 {
          max-width: 850px;
          margin: 24px 0 0;
          font-size: clamp(42px, 7vw, 74px);
          line-height: 0.95;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-dashboard__hero p {
          max-width: 760px;
          margin: 24px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.65;
        }

        .ecovision-dashboard__refresh {
          min-height: 46px;
          border: none;
          border-radius: 999px;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          padding: 12px 18px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 950;
          box-shadow: 0 16px 36px rgba(46, 229, 157, 0.22);
          white-space: nowrap;
        }

        .ecovision-dashboard__refresh:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .ecovision-dashboard__content {
          padding: 36px 0 90px;
        }

        .ecovision-dashboard__warning,
        .ecovision-dashboard__demo-note {
          margin-bottom: 16px;
          padding: 14px 16px;
          border-radius: 18px;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 700;
        }

        .ecovision-dashboard__warning {
          color: #7a4b05;
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.28);
        }

        .ecovision-dashboard__demo-note {
          color: #105842;
          background: rgba(46, 229, 157, 0.1);
          border: 1px solid rgba(46, 229, 157, 0.24);
        }

        .ecovision-dashboard__stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 24px;
        }

        .ecovision-dashboard__stats article {
          padding: 22px;
          border: 1px solid var(--eco-border);
          border-radius: 24px;
          background: #ffffff;
          box-shadow: 0 18px 50px rgba(9, 35, 29, 0.08);
        }

        .ecovision-dashboard__stats article > span {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          border-radius: 16px;
          background: #eefbf5;
          font-size: 24px;
        }

        .ecovision-dashboard__stats strong {
          display: block;
          color: var(--eco-text);
          font-size: 30px;
          line-height: 1;
          font-weight: 950;
        }

        .ecovision-dashboard__stats p {
          margin: 7px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          font-weight: 750;
        }

        .ecovision-dashboard__layout {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(320px, 0.65fr);
          gap: 24px;
          align-items: stretch;
        }

        .ecovision-dashboard__map-card,
        .ecovision-dashboard__panel {
          border: 1px solid var(--eco-border);
          border-radius: 30px;
          background: #ffffff;
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
        }

        .ecovision-dashboard__map-card,
        .ecovision-dashboard__panel {
          padding: 26px;
        }

        .ecovision-dashboard__section-head {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .ecovision-dashboard__section-head h2,
        .ecovision-dashboard__panel h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 28px;
          line-height: 1.08;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-dashboard__section-head p {
          margin: 10px 0 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.6;
          font-weight: 600;
        }

        .ecovision-dashboard__map {
          position: relative;
          overflow: hidden;
          min-height: 500px;
          border-radius: 26px;
          background:
            radial-gradient(circle at 30% 32%, rgba(46, 229, 157, 0.17), transparent 24%),
            radial-gradient(circle at 72% 70%, rgba(54, 214, 255, 0.14), transparent 24%),
            linear-gradient(135deg, #09231d, #0f3b31);
        }

        .ecovision-dashboard__map-grid {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px);
          background-size: 42px 42px;
        }

        .ecovision-dashboard__heat {
          position: absolute;
          border-radius: 50%;
          filter: blur(8px);
          opacity: 0.62;
        }

        .ecovision-dashboard__heat--one {
          width: 170px;
          height: 170px;
          top: 18%;
          left: 12%;
          background: rgba(245, 158, 11, 0.38);
        }

        .ecovision-dashboard__heat--two {
          width: 220px;
          height: 220px;
          right: 12%;
          bottom: 12%;
          background: rgba(46, 229, 157, 0.3);
        }

        .ecovision-dashboard__heat--three {
          width: 140px;
          height: 140px;
          top: 44%;
          left: 48%;
          background: rgba(54, 214, 255, 0.18);
        }

        .ecovision-dashboard__marker {
          position: absolute;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 8px;
          border: none;
          border-radius: 999px;
          background: #ffffff;
          color: var(--eco-text);
          padding: 8px 12px 8px 8px;
          box-shadow: 0 16px 34px rgba(0, 0, 0, 0.24);
          cursor: pointer;
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-dashboard__marker span {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #eefbf5;
          font-size: 18px;
        }

        .ecovision-dashboard__marker--waste {
          top: 22%;
          left: 16%;
        }

        .ecovision-dashboard__marker--tree {
          top: 58%;
          left: 52%;
        }

        .ecovision-dashboard__marker--report {
          top: 36%;
          left: 68%;
        }

        .ecovision-dashboard__side {
          display: grid;
          gap: 24px;
        }

        .ecovision-dashboard__risk-list,
        .ecovision-dashboard__module-list,
        .ecovision-dashboard__detections,
        .ecovision-dashboard__alerts,
        .ecovision-dashboard__reports {
          display: grid;
          gap: 14px;
          margin-top: 20px;
        }

        .ecovision-dashboard__risk-list article {
          padding: 16px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-dashboard__risk-list article > div:first-child {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: center;
        }

        .ecovision-dashboard__risk-list strong {
          color: var(--eco-text);
          font-size: 14px;
          font-weight: 950;
        }

        .ecovision-dashboard__risk-list span {
          color: var(--eco-muted);
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-dashboard__risk-bar {
          overflow: hidden;
          height: 9px;
          margin-top: 14px;
          border-radius: 999px;
          background: #e5eee9;
        }

        .ecovision-dashboard__risk-bar i {
          display: block;
          height: 100%;
          border-radius: inherit;
        }

        .risk-high {
          background: #ef4444 !important;
        }

        .risk-medium {
          background: #f59e0b !important;
        }

        .risk-low {
          background: #2ee59d !important;
        }

        .ecovision-dashboard__module-list article,
        .ecovision-dashboard__detections article,
        .ecovision-dashboard__alerts article,
        .ecovision-dashboard__reports article {
          display: grid;
          gap: 14px;
          padding: 16px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-dashboard__module-list article,
        .ecovision-dashboard__detections article {
          grid-template-columns: 46px 1fr;
          align-items: start;
        }

        .ecovision-dashboard__module-list article > span,
        .ecovision-dashboard__detections article > span,
        .ecovision-dashboard__reports article > span {
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: #ffffff;
          font-size: 22px;
          box-shadow: 0 10px 24px rgba(9, 35, 29, 0.06);
        }

        .ecovision-dashboard__module-list strong,
        .ecovision-dashboard__detections strong,
        .ecovision-dashboard__alerts strong,
        .ecovision-dashboard__reports strong {
          display: block;
          color: var(--eco-text);
          font-size: 15px;
          line-height: 1.35;
          font-weight: 950;
        }

        .ecovision-dashboard__module-list p,
        .ecovision-dashboard__detections p,
        .ecovision-dashboard__alerts p,
        .ecovision-dashboard__reports p,
        .ecovision-dashboard__reports small {
          display: block;
          margin: 7px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          line-height: 1.55;
          font-weight: 650;
        }

        .ecovision-dashboard__bottom-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-top: 24px;
        }

        .ecovision-dashboard__alerts article {
          grid-template-columns: 1fr auto;
          align-items: center;
        }

        .ecovision-dashboard__alerts time {
          display: block;
          margin-top: 7px;
          color: #8aa098;
          font-size: 12px;
          font-weight: 800;
        }

        .ecovision-dashboard__alerts b {
          padding: 8px 11px;
          border-radius: 999px;
          color: #061713;
          font-size: 12px;
          font-weight: 950;
          white-space: nowrap;
        }

        .ecovision-dashboard__reports article {
          grid-template-columns: 46px 1fr auto;
          align-items: center;
        }

        .ecovision-dashboard__reports b {
          padding: 8px 11px;
          border-radius: 999px;
          background: #eefbf5;
          color: #047857;
          font-size: 12px;
          font-weight: 950;
          white-space: nowrap;
        }

        .ecovision-dashboard__actions-panel > div {
          display: grid;
          gap: 12px;
          margin-top: 20px;
        }

        .ecovision-dashboard__actions-panel a {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 54px;
          padding: 12px 14px;
          border-radius: 18px;
          background: #f8fbfa;
          color: var(--eco-text);
          text-decoration: none;
          border: 1px solid var(--eco-border);
          font-size: 14px;
          font-weight: 900;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease;
        }

        .ecovision-dashboard__actions-panel a:hover {
          transform: translateY(-1px);
          background: #eefbf5;
          border-color: rgba(46, 229, 157, 0.35);
        }

        .ecovision-dashboard__actions-panel a span {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #ffffff;
          font-size: 18px;
        }

        @media (max-width: 1060px) {
          .ecovision-dashboard__layout,
          .ecovision-dashboard__bottom-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 760px) {
          .ecovision-dashboard__container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-dashboard__hero {
            padding: 126px 0 58px;
          }

          .ecovision-dashboard__hero-top {
            flex-direction: column;
          }

          .ecovision-dashboard__refresh {
            width: 100%;
          }

          .ecovision-dashboard__stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .ecovision-dashboard__map-card,
          .ecovision-dashboard__panel {
            padding: 20px;
            border-radius: 24px;
          }

          .ecovision-dashboard__map {
            min-height: 420px;
          }

          .ecovision-dashboard__marker {
            max-width: 190px;
          }

          .ecovision-dashboard__marker b {
            white-space: normal;
            text-align: left;
          }

          .ecovision-dashboard__alerts article,
          .ecovision-dashboard__reports article {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 520px) {
          .ecovision-dashboard__stats {
            grid-template-columns: 1fr;
          }

          .ecovision-dashboard__map {
            min-height: 380px;
          }

          .ecovision-dashboard__marker--waste {
            top: 18%;
            left: 8%;
          }

          .ecovision-dashboard__marker--tree {
            top: 58%;
            left: 30%;
          }

          .ecovision-dashboard__marker--report {
            top: 36%;
            left: 38%;
          }
        }
      `})]})},$m=["ru","en"],q1=()=>{try{const a=localStorage.getItem("appLang");return $m.includes(a)?a:"ru"}catch(a){return console.warn("EcoVision App: не удалось прочитать язык из localStorage",a),"ru"}},L1=()=>{const a=on();return T.useEffect(()=>{const l=()=>{if(!a.hash){window.scrollTo({top:0,behavior:"smooth"});return}const u=decodeURIComponent(a.hash.replace("#","")),d=document.getElementById(u);if(!d)return;const g=d.getBoundingClientRect().top+window.pageYOffset-82;window.scrollTo({top:g,behavior:"smooth"})},o=window.setTimeout(l,120);return()=>{window.clearTimeout(o)}},[a.pathname,a.hash]),null};function H1(){const[a,l]=T.useState(q1),[o,u]=T.useState(!1),[d,p]=T.useState(!1),h=o||d;T.useEffect(()=>{try{localStorage.setItem("appLang",a),document.documentElement.lang=a,document.body.dataset.lang=a}catch(y){console.warn("EcoVision App: не удалось сохранить язык",y)}},[a]),T.useEffect(()=>{if(!h)return;const y=U=>{U.key==="Escape"&&(p(!1),u(!1))};return document.addEventListener("keydown",y),()=>{document.removeEventListener("keydown",y)}},[h]);const g=y=>{const U=$m.includes(y)?y:"ru";l(U)},x=()=>{u(!1),p(!0)},v=()=>{p(!1),u(!0)},b=()=>{p(!1),u(!1)};return c.jsxs(e0,{children:[c.jsx(L1,{}),c.jsxs("div",{className:"app-wrapper ecovision-app",children:[c.jsx(Ky,{lang:a,setLang:g,onOpenLogin:x,onOpenRegister:v}),d&&c.jsx(u1,{lang:a,onClose:b}),o&&c.jsx(a1,{lang:a,onClose:b}),c.jsx("main",{className:"ecovision-main",children:c.jsxs(Rx,{children:[c.jsx(Gt,{path:"/",element:c.jsx(Fy,{lang:a})}),c.jsx(Gt,{path:"/analysis",element:c.jsx(R1,{lang:a})}),c.jsx(Gt,{path:"/dashboard",element:c.jsx(U1,{lang:a})}),c.jsx(Gt,{path:"/profile",element:c.jsx(g1,{lang:a})}),c.jsx(Gt,{path:"/admin",element:c.jsx(b1,{lang:a})}),c.jsx(Gt,{path:"/library",element:c.jsx(Cc,{lang:a})}),c.jsx(Gt,{path:"/insights",element:c.jsx(Cc,{lang:a})}),c.jsx(Gt,{path:"/reports",element:c.jsx(Cc,{lang:a})}),c.jsx(Gt,{path:"/drone-request",element:c.jsx(O1,{lang:a})}),c.jsx(Gt,{path:"/request",element:c.jsx(vh,{to:"/drone-request",replace:!0})}),c.jsx(Gt,{path:"*",element:c.jsx(vh,{to:"/",replace:!0})})]})})]})]})}const Wm=document.getElementById("root");if(!Wm)throw new Error('EcoVision: root element with id="root" was not found.');Cb.createRoot(Wm).render(c.jsx(Tb.StrictMode,{children:c.jsx(H1,{})}));
