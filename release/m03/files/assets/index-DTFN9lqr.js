var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var x=ee.prototype=new b;x.constructor=ee,_(x,y.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function te(){}var C={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function E(e,t){return T(e.type,t,e.props)}function ne(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function D(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var re=/\/+/g;function ie(e,t){return typeof e==`object`&&e&&e.key!=null?D(``+e.key):t.toString(36)}function ae(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(te,te):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function O(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,O(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ie(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(re,`$&/`)+`/`),O(o,r,i,``,function(e){return e})):o!=null&&(ne(o)&&(o=E(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(re,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ie(a,u),c+=O(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ie(a,u++),c+=O(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return O(ae(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function k(e,t,n){if(e==null)return e;var r=[],i=0;return O(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function oe(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var se=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ce(e){var t=C.T,n={};n.types=t===null?null:t.types,C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(te,se)}catch(e){se(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}}function le(e){var t=C.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ce(le.bind(null,e))}var A={map:k,forEach:function(e,t,n){k(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return k(e,function(){t++}),t},toArray:function(e){return k(e,function(e){return e})||[]},only:function(e){if(!ne(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=A,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.addTransitionType=le,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!w.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)w.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ne,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:oe}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ce,e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,x||(x=!0,E());else{var t=n(l);t!==null&&re(ee,t.startTime-e)}}}var x=!1,S=-1,te=5,C=-1;function w(){return g?!0:!(e.unstable_now()-C<te)}function T(){if(g=!1,x){var t=e.unstable_now();C=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(S),S=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&w());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&re(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?E():x=!1}}}var E;if(typeof y==`function`)E=function(){y(T)};else if(typeof MessageChannel<`u`){var ne=new MessageChannel,D=ne.port2;ne.port1.onmessage=T,E=function(){D.postMessage(null)}}else E=function(){_(T,0)};function re(t,n){S=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):te=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(S),S=-1):h=!0,re(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,x||(x=!0,E()))),r},e.unstable_shouldYield=w,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var ee=null,x=null;function S(e,t,n){return e===n||e===t&&(ee=e,!0)}function te(e,t,n){return e===n?(x=e,!1):e===t&&(x!==null&&(ee=e),!0)}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function w(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var T=Object.assign,E=Symbol.for(`react.element`),ne=Symbol.for(`react.transitional.element`),D=Symbol.for(`react.portal`),re=Symbol.for(`react.fragment`),ie=Symbol.for(`react.strict_mode`),ae=Symbol.for(`react.profiler`),O=Symbol.for(`react.consumer`),k=Symbol.for(`react.context`),oe=Symbol.for(`react.forward_ref`),se=Symbol.for(`react.suspense`),ce=Symbol.for(`react.suspense_list`),le=Symbol.for(`react.memo`),A=Symbol.for(`react.lazy`),ue=Symbol.for(`react.activity`),de=Symbol.for(`react.legacy_hidden`),fe=Symbol.for(`react.memo_cache_sentinel`),pe=Symbol.for(`react.view_transition`),me=Symbol.for(`react.recoverable`),he=Symbol.iterator;function ge(e){return typeof e!=`object`||!e?null:(e=he&&e[he]||e[`@@iterator`],typeof e==`function`?e:null)}var _e=Symbol.for(`react.client.reference`);function ve(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===_e?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case re:return`Fragment`;case ae:return`Profiler`;case ie:return`StrictMode`;case se:return`Suspense`;case ce:return`SuspenseList`;case ue:return`Activity`;case pe:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case D:return`Portal`;case k:return e.displayName||`Context`;case O:return(e._context.displayName||`Context`)+`.Consumer`;case oe:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case le:return t=e.displayName||null,t===null?ve(e.type)||`Memo`:t;case A:t=e._payload,e=e._init;try{return ve(e(t))}catch{}}return null}var ye=Array.isArray,j=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,M=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,be={pending:!1,data:null,method:null,action:null},xe=[],Se=-1;function Ce(e){return{current:e}}function we(e){0>Se||(e.current=xe[Se],xe[Se]=null,Se--)}function N(e,t){Se++,xe[Se]=e.current,e.current=t}var Te=Ce(null),Ee=Ce(null),De=Ce(null),Oe=Ce(null);function ke(e,t){switch(N(De,t),N(Ee,e),N(Te,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}we(Te),N(Te,e)}function Ae(){we(Te),we(Ee),we(De)}function je(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,N(Oe,e)),t=Te.current;var n=dp(t,e.type);t!==n&&(N(Ee,e),N(Te,n))}function Me(e){Ee.current===e&&(we(Te),we(Ee)),Oe.current===e&&(we(Oe),sh._currentValue=be)}var Ne,Pe;function Fe(e){if(Ne===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ne=t&&t[1]||``,Pe=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ne+e+Pe}var Ie=!1;function Le(e,t){if(!e||Ie)return``;Ie=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ie=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Fe(n):``}function Re(e,t){switch(e.tag){case 26:case 27:case 5:return Fe(e.type);case 16:return Fe(`Lazy`);case 13:return e.child!==t&&t!==null?Fe(`Suspense Fallback`):Fe(`Suspense`);case 19:return Fe(`SuspenseList`);case 0:case 15:return Le(e.type,!1);case 11:return Le(e.type.render,!1);case 1:return Le(e.type,!0);case 31:return Fe(`Activity`);case 30:return Fe(`ViewTransition`);default:return``}}function ze(e){try{var t=``,n=null;do t+=Re(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Be=Object.prototype.hasOwnProperty,Ve=t.unstable_scheduleCallback,He=t.unstable_cancelCallback,Ue=t.unstable_shouldYield,We=t.unstable_requestPaint,P=t.unstable_now,Ge=t.unstable_getCurrentPriorityLevel,Ke=t.unstable_ImmediatePriority,qe=t.unstable_UserBlockingPriority,Je=t.unstable_NormalPriority,Ye=t.unstable_LowPriority,Xe=t.unstable_IdlePriority,Ze=t.log,Qe=t.unstable_setDisableYieldValue,$e=null,et=null;function tt(e){if(typeof Ze==`function`&&Qe(e),et&&typeof et.setStrictMode==`function`)try{et.setStrictMode($e,e)}catch{}}var F=Math.clz32?Math.clz32:it,nt=Math.log,rt=Math.LN2;function it(e){return e>>>=0,e===0?32:31-(nt(e)/rt|0)|0}var at=256,ot=262144,st=4194304;function ct(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function lt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ct(n))):i=ct(o):i=ct(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ct(n))):i=ct(o)):i=ct(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function ut(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function dt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-F(n),i=1<<r;t|=e[r],n&=~i}return t}function ft(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function pt(){var e=st;return st<<=1,!(st&62914560)&&(st=4194304),e}function mt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ht(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function gt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-F(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&_t(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function _t(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-F(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function vt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-F(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function yt(e,t){var n=t&-t;return n=n&42?1:bt(n),(n&(e.suspendedLanes|t))===0?n:0}function bt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function xt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function St(){var e=M.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Ct(e,t){var n=M.p;try{return M.p=e,t()}finally{M.p=n}}var wt=Math.random().toString(36).slice(2),I=`__reactFiber$`+wt,Tt=`__reactProps$`+wt,Et=`__reactContainer$`+wt,Dt=`__reactEvents$`+wt,Ot=`__reactListeners$`+wt,kt=`__reactHandles$`+wt,At=`__reactResources$`+wt,jt=`__reactMarker$`+wt,Mt=`__reactLoad$`+wt;function Nt(e){delete e[I],delete e[Tt],delete e[Ot],delete e[kt]}function Pt(e){var t;if(t=e[I])return t;for(var n=e.parentNode;n;){if(t=n[Et]||n[I]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[I])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ft(e){if(e=e[I]||e[Et]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function It(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Lt(e){var t=e[At];return t||=e[At]={hoistableStyles:new Map,hoistableScripts:new Map}}function Rt(e){e[jt]=!0}function zt(e){e[Mt]=void 0}var Bt=new Set,Vt={};function Ht(e,t){Ut(e,t),Ut(e+`Capture`,t)}function Ut(e,t){for(Vt[e]=t,e=0;e<t.length;e++)Bt.add(t[e])}var Wt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Gt={},Kt={};function qt(e){return Be.call(Kt,e)?!0:Be.call(Gt,e)?!1:Wt.test(e)?Kt[e]=!0:(Gt[e]=!0,!1)}var L=!1;function Jt(){var e=L;return L=!1,e}function Yt(e,t,n){if(qt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Xt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Zt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Qt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function $t(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function en(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function tn(e){if(!e._valueTracker){var t=$t(e)?`checked`:`value`;e._valueTracker=en(e,t,``+e[t])}}function nn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=$t(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var rn=/[\n"\\]/g;function an(e){return e.replace(rn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function on(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Qt(t)):e.value!==``+Qt(t)&&(e.value=``+Qt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):cn(e,Qt(n)):o===`number`&&e.value==t?cn(e,Qt(e.value)):cn(e,Qt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Qt(s):e.removeAttribute(`name`)}function sn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){tn(e);return}n=n==null?``:``+Qt(n),t=t==null?n:``+Qt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),tn(e)}function cn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function ln(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Qt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function un(e,t,n){t!=null&&(t=``+Qt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Qt(n)}function dn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(ye(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Qt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),tn(e)}function fn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var pn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function mn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||pn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function hn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,L=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(mn(e,a,r),L=!0)}else for(var o in t)t.hasOwnProperty(o)&&mn(e,o,t[o])}function gn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var _n=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),vn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yn(e){return vn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function bn(){}var xn=null;function Sn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Cn=null,wn=null;function Tn(e){var t=Ft(e);if(t&&(e=t.stateNode)){var n=e[Tt]||null;switch(e=t.stateNode,t.type){case`input`:if(on(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+an(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Tt]||null;if(!a)throw Error(i(90));on(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&nn(r)}break;case`textarea`:un(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&ln(e,!!n.multiple,t,!1)}}}var En=!1;function Dn(e,t,n){if(En)return e(t,n);En=!0;try{return e(t)}finally{if(En=!1,(Cn!==null||wn!==null)&&(zd(),Cn&&(t=Cn,e=wn,wn=Cn=null,Tn(t),e)))for(t=0;t<e.length;t++)Tn(e[t])}}function On(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Tt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var kn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,An=!1;if(kn)try{var jn={};Object.defineProperty(jn,"passive",{get:function(){An=!0}}),window.addEventListener(`test`,jn,jn),window.removeEventListener(`test`,jn,jn)}catch{An=!1}var Mn=null,Nn=null,Pn=null;function Fn(){if(Pn)return Pn;var e,t=Nn,n=t.length,r,i=`value`in Mn?Mn.value:Mn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Pn=i.slice(e,1<r?1-r:void 0)}function In(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ln(){return!0}function Rn(){return!1}function zn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Ln:Rn,this.isPropagationStopped=Rn,this}return T(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Ln)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Ln)},persist:function(){},isPersistent:Ln}),t}var Bn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vn=zn(Bn),Hn=T({},Bn,{view:0,detail:0}),Un=zn(Hn),Wn,Gn,Kn,qn=T({},Hn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ir,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Kn&&(Kn&&e.type===`mousemove`?(Wn=e.screenX-Kn.screenX,Gn=e.screenY-Kn.screenY):Gn=Wn=0,Kn=e),Wn)},movementY:function(e){return`movementY`in e?e.movementY:Gn}}),Jn=zn(qn),Yn=zn(T({},qn,{dataTransfer:0})),Xn=zn(T({},Hn,{relatedTarget:0})),Zn=zn(T({},Bn,{animationName:0,elapsedTime:0,pseudoElement:0})),Qn=zn(T({},Bn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),$n=zn(T({},Bn,{data:0})),er={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},tr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},nr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function rr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=nr[e])?!!t[e]:!1}function ir(){return rr}var ar=zn(T({},Hn,{key:function(e){if(e.key){var t=er[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=In(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?tr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ir,charCode:function(e){return e.type===`keypress`?In(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?In(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),or=zn(T({},qn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),sr=zn(T({},Bn,{submitter:0})),cr=zn(T({},Hn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ir})),lr=zn(T({},Bn,{propertyName:0,elapsedTime:0,pseudoElement:0})),ur=zn(T({},qn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),dr=zn(T({},Bn,{newState:0,oldState:0,source:0})),fr=[9,13,27,32],pr=kn&&`CompositionEvent`in window,mr=null;kn&&`documentMode`in document&&(mr=document.documentMode);var hr=kn&&`TextEvent`in window&&!mr,gr=kn&&(!pr||mr&&8<mr&&11>=mr),_r=` `,vr=!1;function yr(e,t){switch(e){case`keyup`:return fr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function br(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var xr=!1;function Sr(e,t){switch(e){case`compositionend`:return br(t);case`keypress`:return t.which===32?(vr=!0,_r):null;case`textInput`:return e=t.data,e===_r&&vr?null:e;default:return null}}function Cr(e,t){if(xr)return e===`compositionend`||!pr&&yr(e,t)?(e=Fn(),Pn=Nn=Mn=null,xr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return gr&&t.locale!==`ko`?null:t.data;default:return null}}var wr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!wr[e.type]:t===`textarea`}function Er(e,t,n,r){Cn?wn?wn.push(r):wn=[r]:Cn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Vn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Dr=null,Or=null;function kr(e){Vf(e,0)}function Ar(e){if(nn(It(e)))return e}function jr(e,t){if(e===`change`)return t}var Mr=!1;if(kn){var Nr;if(kn){var Pr=`oninput`in document;if(!Pr){var Fr=document.createElement(`div`);Fr.setAttribute(`oninput`,`return;`),Pr=typeof Fr.oninput==`function`}Nr=Pr}else Nr=!1;Mr=Nr&&(!document.documentMode||9<document.documentMode)}function Ir(){Dr&&(Dr.detachEvent(`onpropertychange`,Lr),Or=Dr=null)}function Lr(e){if(e.propertyName===`value`&&Ar(Or)){var t=[];Er(t,Or,e,Sn(e)),Dn(kr,t)}}function Rr(e,t,n){e===`focusin`?(Ir(),Dr=t,Or=n,Dr.attachEvent(`onpropertychange`,Lr)):e===`focusout`&&Ir()}function zr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Ar(Or)}function Br(e,t){if(e===`click`)return Ar(t)}function Vr(e,t){if(e===`input`||e===`change`)return Ar(t)}function Hr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Ur=typeof Object.is==`function`?Object.is:Hr;function Wr(e,t){if(Ur(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Be.call(t,i)||!Ur(e[i],t[i]))return!1}return!0}function Gr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Kr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qr(e,t){var n=Kr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Kr(n)}}function Jr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Jr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Gr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Gr(e.document)}return t}function Xr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Zr=kn&&`documentMode`in document&&11>=document.documentMode,Qr=null,$r=null,ei=null,ti=!1;function ni(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ti||Qr==null||Qr!==Gr(r)||(r=Qr,`selectionStart`in r&&Xr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ei&&Wr(ei,r)||(ei=r,r=Jf($r,`onSelect`),0<r.length&&(t=new Vn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Qr)))}function ri(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ii={animationend:ri(`Animation`,`AnimationEnd`),animationiteration:ri(`Animation`,`AnimationIteration`),animationstart:ri(`Animation`,`AnimationStart`),transitionrun:ri(`Transition`,`TransitionRun`),transitionstart:ri(`Transition`,`TransitionStart`),transitioncancel:ri(`Transition`,`TransitionCancel`),transitionend:ri(`Transition`,`TransitionEnd`)},ai={},oi={};kn&&(oi=document.createElement(`div`).style,`AnimationEvent`in window||(delete ii.animationend.animation,delete ii.animationiteration.animation,delete ii.animationstart.animation),`TransitionEvent`in window||delete ii.transitionend.transition);function si(e){if(ai[e])return ai[e];if(!ii[e])return e;var t=ii[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in oi)return ai[e]=t[n];return e}var ci=si(`animationend`),li=si(`animationiteration`),ui=si(`animationstart`),di=si(`transitionrun`),fi=si(`transitionstart`),pi=si(`transitioncancel`),mi=si(`transitionend`),hi=new Map,gi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);gi.push(`scrollEnd`);function _i(e,t){hi.set(e,t),Ht(t,[e])}var vi=0;function yi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=vi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function bi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function xi(e,t){return e=bi(e),t=bi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Si=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ci=[],wi=0,Ti=0;function Ei(){for(var e=wi,t=Ti=wi=0;t<e;){var n=Ci[t];Ci[t++]=null;var r=Ci[t];Ci[t++]=null;var i=Ci[t];Ci[t++]=null;var a=Ci[t];if(Ci[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ai(n,i,a)}}function Di(e,t,n,r){Ci[wi++]=e,Ci[wi++]=t,Ci[wi++]=n,Ci[wi++]=r,Ti|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Oi(e,t,n,r){return Di(e,t,n,r),ji(e)}function ki(e,t){return Di(e,null,null,t),ji(e)}function Ai(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-F(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ji(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Mi={};function Ni(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pi(e,t,n,r){return new Ni(e,t,n,r)}function Fi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ii(e,t){var n=e.alternate;return n===null?(n=Pi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Li(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ri(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Fi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,Te.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ue:return e=Pi(31,n,t,a),e.elementType=ue,e.lanes=o,e;case re:return zi(n.children,a,o,t);case ie:s=8,a|=24;break;case ae:return e=Pi(12,n,t,a|2),e.elementType=ae,e.lanes=o,e;case se:return e=Pi(13,n,t,a),e.elementType=se,e.lanes=o,e;case ce:return e=Pi(19,n,t,a),e.elementType=ce,e.lanes=o,e;case de:case pe:return e=a|32,e=Pi(30,n,t,e),e.elementType=pe,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case k:s=10;break e;case O:s=9;break e;case oe:s=11;break e;case le:s=14;break e;case A:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Pi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function zi(e,t,n,r){return e=Pi(7,e,r,t),e.lanes=n,e}function Bi(e,t,n){return e=Pi(6,e,null,t),e.lanes=n,e}function Vi(e){var t=Pi(18,null,null,0);return t.stateNode=e,t}function Hi(e,t,n){return t=Pi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ui=new WeakMap;function Wi(e,t){if(typeof e==`object`&&e){var n=Ui.get(e);return n===void 0?(t={value:e,source:t,stack:ze(t)},Ui.set(e,t),t):n}return{value:e,source:t,stack:ze(t)}}var Gi=[],Ki=0,qi=null,Ji=0,Yi=[],Xi=0,Zi=null,Qi=1,$i=``;function ea(e,t){Gi[Ki++]=Ji,Gi[Ki++]=qi,qi=e,Ji=t}function ta(e,t,n){Yi[Xi++]=Qi,Yi[Xi++]=$i,Yi[Xi++]=Zi,Zi=e;var r=Qi;e=$i;var i=32-F(r)-1;r&=~(1<<i),n+=1;var a=32-F(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Qi=1<<32-F(t)+i|n<<i|r,$i=a+e}else Qi=1<<a|n<<i|r,$i=e}function na(e){e.return!==null&&(ea(e,1),ta(e,1,0))}function ra(e){for(;e===qi;)qi=Gi[--Ki],Gi[Ki]=null,Ji=Gi[--Ki],Gi[Ki]=null;for(;e===Zi;)Zi=Yi[--Xi],Yi[Xi]=null,$i=Yi[--Xi],Yi[Xi]=null,Qi=Yi[--Xi],Yi[Xi]=null}function ia(e,t){Yi[Xi++]=Qi,Yi[Xi++]=$i,Yi[Xi++]=Zi,Qi=t.id,$i=t.overflow,Zi=e}var aa=null,R=null,z=!1,oa=null,sa=!1,ca=Error(i(519));function la(e){throw ha(Wi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ca}function ua(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[I]=e,t[Tt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),sn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),dn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=bn),t=!0):t=!1,t||la(e,!0)}function da(e){for(aa=e.return;aa;)switch(aa.tag){case 5:case 31:case 13:sa=!1;return;case 27:case 3:sa=!0;return;default:aa=aa.return}}function fa(e){if(e!==aa)return!1;if(!z)return da(e),z=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&R&&la(e),da(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));R=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));R=dm(e)}else t===27?(t=R,Sp(e.type)?(e=um,um=null,R=e):R=t):R=aa?lm(e.stateNode.nextSibling):null;return!0}function pa(){R=aa=null,z=!1}function ma(){var e=oa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),oa=null),e}function ha(e){oa===null?oa=[e]:oa.push(e)}var ga=Ce(null),_a=null,va=null;function ya(e,t,n){N(ga,t._currentValue),t._currentValue=n}function ba(e){e._currentValue=ga.current,we(ga)}function xa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Sa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),xa(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),xa(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),xa(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Ca(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Ur(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Oe.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Sa(t,e,n,r),t.flags|=262144,e!==null}function wa(e){for(e=e.firstContext;e!==null;){if(!Ur(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ta(e){_a=e,va=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ea(e){return Oa(_a,e)}function Da(e,t){return _a===null&&Ta(e),Oa(e,t)}function Oa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},va===null){if(e===null)throw Error(i(308));va=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else va=va.next=t;return n}var ka=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Aa=t.unstable_scheduleCallback,ja=t.unstable_NormalPriority,Ma={$$typeof:k,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Na(){return{controller:new ka,data:new Map,refCount:0}}function Pa(e){e.refCount--,e.refCount===0&&Aa(ja,function(){e.controller.abort()})}function Fa(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ia=null;function La(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ra=null,za=0,Ba=0,Va=null;function Ha(e,t){if(Ra===null){var n=Ra=[];za=0,Ba=Pf(),Va={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return za++,t.then(Ua,Ua),t}function Ua(){if(--za===0&&(Ia=null,Ra!==null)){Va!==null&&(Va.status=`fulfilled`);var e=Ra;Ra=null,Ba=0,Va=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Wa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ga=j.S;j.S=function(e,t){if(gd=P(),typeof t==`object`&&t&&typeof t.then==`function`&&Ha(e,t),Ia!==null)for(var n=bf;n!==null;)Fa(n,Ia),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Fa(r,n),r=r.next;if(Ba!==0){r=Ia,r===null&&(r=Ia=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ga!==null&&Ga(e,t)};var Ka=Ce(null);function qa(){var e=Ka.current;return e===null?K.pooledCache:e}function Ja(e,t){t===null?N(Ka,Ka.current):N(Ka,t.pool)}function Ya(){var e=qa();return e===null?null:{parent:Ma._currentValue,pool:e}}var Xa=Error(i(460)),Za=Error(i(474)),Qa=Error(i(542)),$a={then:function(){}};function eo(e){return e=e.status,e===`fulfilled`||e===`rejected`}function to(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(bn,bn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(bn,bn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e}throw ro=t,Xa}}function no(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ro=e,Xa):e}}var ro=null;function io(){if(ro===null)throw Error(i(459));var e=ro;return ro=null,e}function ao(e){if(e===Xa||e===Qa)throw Error(i(483))}var oo=null,so=0;function co(e){var t=so;return so+=1,oo===null&&(oo=[]),to(oo,e,t)}function lo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function uo(e,t){throw t.$$typeof===E?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function fo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ii(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Bi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===re?(e=d(e,t,n.props.children,r,n.key),lo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===A&&no(i)===t.type)?(t=a(t,n.props),lo(t,n),t.return=e,t):(t=Ri(n.type,n.key,n.props,null,e.mode,r),lo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Hi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=zi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Bi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ne:return n=Ri(t.type,t.key,t.props,null,e.mode,n),lo(n,t),n.return=e,n;case D:return t=Hi(t,e.mode,n),t.return=e,t;case A:return t=no(t),f(e,t,n)}if(ye(t)||ge(t))return t=zi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,co(t),n);if(t.$$typeof===k)return f(e,Da(e,t),n);uo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ne:return n.key===i?l(e,t,n,r):null;case D:return n.key===i?u(e,t,n,r):null;case A:return n=no(n),p(e,t,n,r)}if(ye(n)||ge(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,co(n),r);if(n.$$typeof===k)return p(e,t,Da(e,n),r);uo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ne:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case D:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case A:return r=no(r),m(e,t,n,r,i)}if(ye(r)||ge(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,co(r),i);if(r.$$typeof===k)return m(e,t,n,Da(t,r),i);uo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),z&&ea(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return z&&ea(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),z&&ea(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),z&&ea(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return z&&ea(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),z&&ea(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===re&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ne:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===re){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),lo(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===A&&no(l)===r.type){n(e,r.sibling),c=a(r,o.props),lo(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===re?(c=zi(o.props.children,e.mode,c,o.key),lo(c,o),c.return=e,e=c):(c=Ri(o.type,o.key,o.props,null,e.mode,c),lo(c,o),c.return=e,e=c)}return s(e);case D:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Hi(o,e.mode,c),c.return=e,e=c}return s(e);case A:return o=no(o),_(e,r,o,c)}if(ye(o))return h(e,r,o,c);if(ge(o)){if(l=ge(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,co(o),c);if(o.$$typeof===k)return _(e,r,Da(e,o),c);uo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Bi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{so=0;var i=_(e,t,n,r);return oo=null,i}catch(t){if(t===Xa||t===Qa)throw t;var a=Pi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var po=fo(!0),mo=fo(!1),ho=!1;function go(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _o(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function vo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function yo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ji(e),Ai(e,null,n),t}return Di(e,r,t,n),ji(e)}function bo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,vt(e,n)}}function xo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var So=!1;function Co(){if(So){var e=Va;if(e!==null)throw e}}function wo(e,t,n,r){So=!1;var i=e.updateQueue;ho=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===Ba&&(So=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=T({},d,f);break e;case 2:ho=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function To(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Eo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)To(n[e],t)}var Do=Ce(null),Oo=Ce(0);function ko(e,t){e=ad,N(Oo,e),N(Do,t),ad=e|t.baseLanes}function Ao(){N(Oo,ad),N(Do,Do.current)}function jo(){ad=Oo.current,we(Do),we(Oo)}var Mo=Ce(null),No=null;function Po(e){var t=e.alternate;N(zo,zo.current&1),N(Mo,e),No===null&&(t===null||Do.current!==null||t.memoizedState!==null)&&(No=e)}function Fo(e){N(zo,zo.current),N(Mo,e),No===null&&(No=e)}function Io(e){e.tag===22?(N(zo,zo.current),N(Mo,e),No===null&&(No=e)):Lo()}function Lo(){N(zo,zo.current),N(Mo,Mo.current)}function Ro(e){we(Mo),No===e&&(No=null),we(zo)}var zo=Ce(0);function Bo(e,t){N(Mo,Mo.current),N(zo,t)}function Vo(e){we(zo),we(Mo),No===e&&(No=null)}function Ho(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Uo=0,B=null,V=null,Wo=null,Go=!1,Ko=!1,qo=!1,Jo=0,Yo=0,Xo=null,Zo=0;function Qo(){throw Error(i(321))}function $o(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ur(e[n],t[n]))return!1;return!0}function es(e,t,n,r,i,a){return Uo=a,B=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,j.H=e===null||e.memoizedState===null?_c:vc,qo=!1,a=n(r,i),qo=!1,Ko&&(a=ns(t,n,r,i)),ts(e),a}function ts(e){j.H=gc;var t=V!==null&&V.next!==null;if(Uo=0,Wo=V=B=null,Go=!1,Yo=0,Xo=null,t)throw Error(i(300));e===null||Fc||(e=e.dependencies,e!==null&&wa(e)&&(Fc=!0))}function ns(e,t,n,r){B=e;var a=0;do{if(Ko&&(Xo=null),Yo=0,Ko=!1,25<=a)throw Error(i(301));if(a+=1,Wo=V=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}j.H=yc,o=t(n,r)}while(Ko);return o}function rs(){var e=j.H,t=e.useState()[0];return t=typeof t.then==`function`?us(t):t,e=e.useState()[0],(V===null?null:V.memoizedState)!==e&&(B.flags|=1024),t}function is(){var e=Jo!==0;return Jo=0,e}function as(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function os(e){if(Go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Go=!1}Uo=0,Wo=V=B=null,Ko=!1,Yo=Jo=0,Xo=null}function ss(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e,Wo}function cs(){if(V===null){var e=B.alternate;e=e===null?null:e.memoizedState}else e=V.next;var t=Wo===null?B.memoizedState:Wo.next;if(t!==null)Wo=t,V=e;else{if(e===null)throw B.alternate===null?Error(i(467)):Error(i(310));V=e,e={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e}return Wo}function ls(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function us(e){var t=Yo;return Yo+=1,Xo===null&&(Xo=[]),e=to(Xo,e,t),t=B,(Wo===null?t.memoizedState:Wo.next)===null&&(t=t.alternate,j.H=t===null||t.memoizedState===null?_c:vc),e}function ds(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return us(e);if(e.$$typeof===me)return;if(e.$$typeof===k)return Ea(e)}throw Error(i(438,String(e)))}function fs(e){var t=null,n=B.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=B.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ls(),B.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=fe;return t.index++,n}function ps(e,t){return typeof t==`function`?t(e):t}function ms(e){return hs(cs(),V,e)}function hs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Uo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ba&&(d=!0);else if((Uo&p)===p){u=u.next,p===Ba&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,B.lanes|=p,sd|=p;f=u.action,qo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,B.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Ur(o,e.memoizedState)&&(Fc=!0,d&&(n=Va,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function gs(e){var t=cs(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Ur(o,t.memoizedState)||(Fc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function _s(e,t,n){var r=B,a=cs(),o=z;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Ur((V||a).memoizedState,n);if(s&&(a.memoizedState=n,Fc=!0),a=a.queue,Hs(bs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Wo!==null&&!!(Wo.memoizedState.tag&1),Ls(e?9:8,{destroy:void 0},ys.bind(null,r,a,n,t),null),e){if(r.flags|=2048,K===null)throw Error(i(349));o||Uo&127||vs(r,t,n)}return n}function vs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=B.updateQueue,t===null?(t=ls(),B.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ys(e,t,n,r){t.value=n,t.getSnapshot=r,xs(t)&&Ss(e)}function bs(e,t,n){return n(function(){xs(t)&&Ss(e)})}function xs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ur(e,n)}catch{return!0}}function Ss(e){var t=ki(e,2);t!==null&&Pd(t,e,2)}function Cs(e){var t=ss();if(typeof e==`function`){var n=e;if(e=n(),qo){tt(!0);try{n()}finally{tt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:e},t}function ws(e,t,n,r){return e.baseState=n,hs(e,V,typeof r==`function`?r:ps)}function Ts(e,t,n,r,a){if(pc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};j.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Es(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Es(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=j.T,o={};o.types=a===null?null:a.types,j.T=o;try{var s=n(i,r),c=j.S;c!==null&&c(o,s),Ds(e,t,s)}catch(n){ks(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),j.T=a}}else try{a=n(i,r),Ds(e,t,a)}catch(n){ks(e,t,n)}}function Ds(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Os(e,t,n)},function(n){return ks(e,t,n)}):Os(e,t,n)}function Os(e,t,n){t.status=`fulfilled`,t.value=n,As(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Es(e,n)))}function ks(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,As(t),t=t.next;while(t!==r)}e.action=null}function As(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function js(e,t){return t}function Ms(e,t){if(z){var n=K.formState;if(n!==null){e:{var r=B;if(z){if(R){t:{for(var i=R,a=sa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){R=lm(i.nextSibling),r=i.data===`F!`;break e}}la(r)}r=!1}r&&(t=n[0])}}return n=ss(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:js,lastRenderedState:t},n.queue=r,n=uc.bind(null,B,r),r.dispatch=n,r=Cs(!1),a=fc.bind(null,B,!1,r.queue),r=ss(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ts.bind(null,B,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ns(e){return Ps(cs(),V,e)}function Ps(e,t,n){if(t=hs(e,t,js)[0],e=ms(ps)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=us(t)}catch(e){throw e===Xa?Qa:e}else r=t;t=cs();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(B.flags|=2048,Ls(9,{destroy:void 0},Fs.bind(null,i,n),null)),[r,a,e]}function Fs(e,t){e.action=t}function Is(e){var t=cs(),n=V;if(n!==null)return Ps(t,n,e);cs(),t=t.memoizedState,n=cs();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ls(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=B.updateQueue,t===null&&(t=ls(),B.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Rs(){return cs().memoizedState}function zs(e,t,n,r){var i=ss();B.flags|=e,i.memoizedState=Ls(1|t,{destroy:void 0},n,r===void 0?null:r)}function Bs(e,t,n,r){var i=cs();r=r===void 0?null:r;var a=i.memoizedState.inst;V!==null&&r!==null&&$o(r,V.memoizedState.deps)?i.memoizedState=Ls(t,a,n,r):(B.flags|=e,i.memoizedState=Ls(1|t,a,n,r))}function Vs(e,t){zs(8390656,8,e,t)}function Hs(e,t){Bs(2048,8,e,t)}function Us(e){B.flags|=4;var t=B.updateQueue;if(t===null)t=ls(),B.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ws(e){var t=cs().memoizedState;return Us({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Gs(e,t){return Bs(4,2,e,t)}function Ks(e,t){return Bs(4,4,e,t)}function qs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Js(e,t,n){n=n==null?null:n.concat([e]),Bs(4,4,qs.bind(null,t,e),n)}function Ys(){}function Xs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&$o(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Zs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&$o(t,r[1]))return r[0];if(r=e(),qo){tt(!0);try{e()}finally{tt(!1)}}return n.memoizedState=[r,t],r}function Qs(e,t,n){return n===void 0||Uo&0x40000000&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),B.lanes|=e,sd|=e,n)}function $s(e,t,n,r){return Ur(n,t)?n:Do.current===null?!(Uo&106)||Uo&0x40000000&&!(J&261930)?(Fc=!0,e.memoizedState=n):(e=Md(),B.lanes|=e,sd|=e,t):(e=Qs(e,n,r),Ur(e,t)||(Fc=!0),e)}function ec(e,t,n,r,i){var a=M.p;M.p=a!==0&&8>a?a:8;var o=j.T,s={};s.types=o===null?null:o.types,j.T=s,fc(e,!1,t,n);try{var c=i(),l=j.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?dc(e,t,Wa(c,r),jd(e)):dc(e,t,r,jd(e))}catch(n){dc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{M.p=a,o!==null&&s.types!==null&&(o.types=s.types),j.T=o}}function tc(){}function nc(e,t,n,r){if(e.tag!==5)throw Error(i(476));ec(e,rc(e).queue,t,be,n===null?tc:function(){return ic(e),n(r)})}function rc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:be,baseState:be,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:be},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ic(e){var t=rc(e);t.next===null&&(t=e.alternate.memoizedState),dc(e,t.next.queue,{},jd())}function ac(){return Ea(sh)}function oc(){return cs().memoizedState}function sc(){return cs().memoizedState}function cc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=vo(n);var r=yo(t,e,n);r!==null&&(Pd(r,t,n),bo(r,t,n)),t={cache:Na()},e.payload=t;return}t=t.return}}function lc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},pc(e)?mc(t,n):(n=Oi(e,t,n,r),n!==null&&(Pd(n,e,r),hc(n,t,r)))}function uc(e,t,n){dc(e,t,n,jd())}function dc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(pc(e))mc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Ur(s,o))return Di(e,t,i,0),K===null&&Ei(),!1}catch{}if(n=Oi(e,t,i,r),n!==null)return Pd(n,e,r),hc(n,t,r),!0}return!1}function fc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pc(e)){if(t)throw Error(i(479))}else t=Oi(e,n,r,2),t!==null&&Pd(t,e,2)}function pc(e){var t=e.alternate;return e===B||t!==null&&t===B}function mc(e,t){Ko=Go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function hc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,vt(e,n)}}var gc={readContext:Ea,use:ds,useCallback:Qo,useContext:Qo,useEffect:Qo,useImperativeHandle:Qo,useLayoutEffect:Qo,useInsertionEffect:Qo,useMemo:Qo,useReducer:Qo,useRef:Qo,useState:Qo,useDebugValue:Qo,useDeferredValue:Qo,useTransition:Qo,useSyncExternalStore:Qo,useId:Qo,useHostTransitionStatus:Qo,useFormState:Qo,useActionState:Qo,useOptimistic:Qo,useMemoCache:Qo,useCacheRefresh:Qo,useEffectEvent:Qo},_c={readContext:Ea,use:ds,useCallback:function(e,t){return ss().memoizedState=[e,t===void 0?null:t],e},useContext:Ea,useEffect:Vs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),zs(4194308,4,qs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zs(4194308,4,e,t)},useInsertionEffect:function(e,t){zs(4,2,e,t)},useMemo:function(e,t){var n=ss();t=t===void 0?null:t;var r=e();if(qo){tt(!0);try{e()}finally{tt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ss();if(n!==void 0){var i=n(t);if(qo){tt(!0);try{n(t)}finally{tt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=lc.bind(null,B,e),[r.memoizedState,e]},useRef:function(e){var t=ss();return e={current:e},t.memoizedState=e},useState:function(e){e=Cs(e);var t=e.queue,n=uc.bind(null,B,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ys,useDeferredValue:function(e,t){return Qs(ss(),e,t)},useTransition:function(){var e=Cs(!1);return e=ec.bind(null,B,e.queue,!0,!1),ss().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=B,a=ss();if(z){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||vs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Vs(bs.bind(null,r,o,e),[e]),r.flags|=2048,Ls(9,{destroy:void 0},ys.bind(null,r,o,n,t),null),n},useId:function(){var e=ss(),t=K.identifierPrefix;if(z){var n=$i,r=Qi;n=(r&~(1<<32-F(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Jo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Zo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ac,useFormState:Ms,useActionState:Ms,useOptimistic:function(e){var t=ss();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=fc.bind(null,B,!0,n),n.dispatch=t,[e,t]},useMemoCache:fs,useCacheRefresh:function(){return ss().memoizedState=cc.bind(null,B)},useEffectEvent:function(e){var t=ss(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},vc={readContext:Ea,use:ds,useCallback:Xs,useContext:Ea,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:ms,useRef:Rs,useState:function(){return ms(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){return $s(cs(),V.memoizedState,e,t)},useTransition:function(){var e=ms(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){return ws(cs(),V,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws},yc={readContext:Ea,use:ds,useCallback:Xs,useContext:Ea,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:gs,useRef:Rs,useState:function(){return gs(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){var n=cs();return V===null?Qs(n,e,t):$s(n,V.memoizedState,e,t)},useTransition:function(){var e=gs(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Is,useActionState:Is,useOptimistic:function(e,t){var n=cs();return V===null?(n.baseState=e,[e,n.queue.dispatch]):ws(n,V,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws};function bc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:T({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=vo(r);i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Pd(t,e,r),bo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=vo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Pd(t,e,r),bo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=vo(n);r.tag=2,t!=null&&(r.callback=t),t=yo(e,r,n),t!==null&&(Pd(t,e,n),bo(t,e,n))}};function Sc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Wr(n,r)||!Wr(i,a):!0}function Cc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&xc.enqueueReplaceState(t,t.state,null)}function wc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=T({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Tc(e){Si(e)}function Ec(e){console.error(e)}function Dc(e){Si(e)}function Oc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function kc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){return n=vo(n),n.tag=3,n.payload={element:null},n.callback=function(){Oc(e,t)},n}function jc(e){return e=vo(e),e.tag=3,e}function Mc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){kc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){kc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Nc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ca(t,n,a,!0),n=Mo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return No===null?Kd():n.alternate===null&&od===0&&(od=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(z)return t=Mo.current,t===null?(r!==ca&&(t=Error(i(423),{cause:r}),ha(Wi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Wi(r,n),a=Ac(e.stateNode,r,a),xo(e,a),od!==4&&(od=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ca&&(e=Error(i(422),{cause:r}),ha(Wi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Wi(o,n),fd===null?fd=[o]:fd.push(o),od!==4&&(od=2),t===null)return!0;r=Wi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Ac(n.stateNode,r,e),xo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=jc(a),Mc(a,e,n,r),xo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Pc=Error(i(461)),Fc=!1;function Ic(e,t,n,r){t.child=e===null?mo(t,null,n,r):po(t,e.child,n,r)}function Lc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ta(t),r=es(e,t,n,o,a,i),s=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(z&&s&&na(t),t.flags|=1,Ic(e,t,r,i),t.child)}function Rc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Fi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,zc(e,t,a,r,i)):(e=Ri(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!fl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Wr:n,n(o,r)&&e.ref===t.ref)return dl(e,t,i)}return t.flags|=1,e=Ii(a,r),e.ref=t.ref,e.return=t,t.child=e}function zc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Wr(a,r)&&e.ref===t.ref){if(Fc=!1,t.pendingProps=r=a,fl(e,i))e.flags&131072&&(Fc=!0);else return t.lanes=e.lanes,dl(e,t,i)}}return qc(e,t,n,r,i)}function Bc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Hc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ja(t,a===null?null:a.cachePool),a===null?Ao():ko(t,a),Io(t);else return r=t.lanes=536870912,Hc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ja(t,null),Ao(),Lo()):(Ja(t,a.cachePool),ko(t,a),Lo(),t.memoizedState=null);return Ic(e,t,i,n),t.child}function Vc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hc(e,t,n,r,i){var a=qa();return a=a===null?null:{parent:Ma._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ja(t,null),Ao(),Io(t),e!==null&&Ca(e,t,r,!0),t.childLanes=i,null}function Uc(e,t){return t=nl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wc(e,t,n){return po(t,e.child,null,n),e=Uc(t,t.pendingProps),e.flags|=2,Ro(t),t.memoizedState=null,e}function Gc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(z){if(r.mode===`hidden`)return e=Uc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vc(null,e);if(Fo(t),(e=R)?(e=am(e,sa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Zi===null?null:{id:Qi,overflow:$i},retryLane:536870912,hydrationErrors:null},n=Vi(e),n.return=t,t.child=n,aa=t,R=null)):e=null,e===null)throw la(t);return t.lanes=536870912,null}return Uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Fo(t),a){if(t.flags&256)t.flags&=-257,t=Wc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Fc||Ca(e,t,n,!1),a=(n&e.childLanes)!==0,Fc||a){if(Do.current===null){if(r=K,r!==null&&(s=yt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ki(e,s),Pd(r,e,s),Pc;Kd()}t=Wc(e,t,n)}else e=o.treeContext,R=lm(s.nextSibling),aa=t,z=!0,oa=null,sa=!1,e!==null&&ia(t,e),t=Uc(t,r),t.flags|=0x8001000;return t}return e=Ii(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function qc(e,t,n,r,i){return Ta(t),n=es(e,t,n,r,void 0,i),r=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(z&&r&&na(t),t.flags|=1,Ic(e,t,n,i),t.child)}function Jc(e,t,n,r,i,a){return Ta(t),t.updateQueue=null,n=ns(t,r,n,i),ts(e),r=is(),e!==null&&!Fc?(as(e,t,a),dl(e,t,a)):(z&&r&&na(t),t.flags|=1,Ic(e,t,n,a),t.child)}function Yc(e,t,n,r,i){if(Ta(t),t.stateNode===null){var a=Mi,o=n.contextType;typeof o==`object`&&o&&(a=Ea(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=xc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},go(t),o=n.contextType,a.context=typeof o==`object`&&o?Ea(o):Mi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(bc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&xc.enqueueReplaceState(a,a.state,null),wo(t,r,a,i),Co(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=wc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Mi,typeof u==`object`&&u&&(o=Ea(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Cc(t,a,r,o),ho=!1;var f=t.memoizedState;a.state=f,wo(t,r,a,i),Co(),l=t.memoizedState,s||f!==l||ho?(typeof d==`function`&&(bc(t,n,d,r),l=t.memoizedState),(c=ho||Sc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,_o(e,t),o=t.memoizedProps,u=wc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Mi,typeof l==`object`&&l&&(c=Ea(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Cc(t,a,r,c),ho=!1,f=t.memoizedState,a.state=f,wo(t,r,a,i),Co();var p=t.memoizedState;o!==d||f!==p||ho||e!==null&&e.dependencies!==null&&wa(e.dependencies)?(typeof s==`function`&&(bc(t,n,s,r),p=t.memoizedState),(u=ho||Sc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&wa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Kc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=po(t,e.child,null,i),t.child=po(t,null,n,i)):Ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=dl(e,t,i),e}function Xc(e,t,n,r){return pa(),t.flags|=256,Ic(e,t,n,r),t.child}var Zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:Ya()}}function $c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function el(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(zo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(z){if(i?Po(t):Lo(),(e=R)?(e=am(e,sa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Zi===null?null:{id:Qi,overflow:$i},retryLane:536870912,hydrationErrors:null},n=Vi(e),n.return=t,t.child=n,aa=t,R=null)):e=null,e===null)throw la(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Lo(),i=t.mode,a=nl({mode:`hidden`,children:a},i),r=zi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Qc(n),r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(null,r)):(Po(t),tl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return il(e,t,a,o,r,c,s,n)}return i?(Lo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ii(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=zi(i,a,n,null),i.flags|=2):i=Ii(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Vc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Qc(n):(a=i.cachePool,a===null?a=Ya():(s=Ma._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(e.child,r)):(Po(t),n=e.child,e=n.sibling,n=Ii(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function tl(e,t){return t=nl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function nl(e,t){return e=Pi(22,e,null,t),e.lanes=0,e}function rl(e,t,n){return po(t,e.child,null,n),e=tl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function il(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Po(t),t.flags&=-257,rl(e,t,c)):t.memoizedState===null?(Lo(),o=a.fallback,s=t.mode,a=nl({mode:`visible`,children:a.children},s),o=zi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,po(t,e.child,null,c),a=t.child,a.memoizedState=Qc(c),a.childLanes=$c(e,r,c),t.memoizedState=Zc,Vc(null,a)):(Lo(),t.child=e.child,t.flags|=128,null);if(Po(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,ha({value:a,source:null,stack:null})),rl(e,t,c)}if(Fc||Ca(e,t,c,!1),r=(c&e.childLanes)!==0,Fc||r){if(Do.current!==null)return rl(e,t,c);if(r=K,r!==null&&(a=yt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,ki(e,a),Pd(r,e,a),Pc;return om(o)||Kd(),rl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,R=lm(o.nextSibling),aa=t,z=!0,oa=null,sa=!1,e!==null&&ia(t,e),t=tl(t,a.children),t.flags|=0x8001000,t)}function al(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),xa(e.return,t,n)}function ol(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ho(n)===null&&(t=e),e=e.sibling}return t}function sl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function cl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ll(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=zo.current;if(t.flags&128)return Bo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Bo(t,o),i===`backwards`&&e!==null?(cl(e),Ic(e,t,r,n),cl(e)):Ic(e,t,r,n),r=z?Ji:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&al(e,n,t);else if(e.tag===19)al(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,cl(t)),sl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ho(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}sl(t,!0,n,null,a,r);break;case`together`:sl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),sl(t,!1,i,n,a,r)}return t.child}function ul(e,t,n){var r=t.pendingProps;return ya(t,t.type,r.value),Ic(e,t,r.children,n),t.child}function dl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ca(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ii(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ii(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function fl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&wa(e)))}function pl(e,t,n){switch(t.tag){case 3:ke(t,t.stateNode.containerInfo),ya(t,Ma,e.memoizedState.cache),pa();break;case 27:case 5:je(t);break;case 4:ke(t,t.stateNode.containerInfo);break;case 10:ya(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Fo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Po(t),t.flags|=128,null;r=Ca(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?el(e,t,n):(Po(t),e=dl(e,t,n),e===null?null:e.sibling)}Po(t);break;case 19:if(t.flags&128)return ll(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ca(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ll(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Bo(t,zo.current),r)break;return null;case 22:return t.lanes=0,Bc(e,t,n,t.pendingProps);case 24:ya(t,Ma,e.memoizedState.cache)}return dl(e,t,n)}function ml(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Fc=!0;else{if(!fl(e,n)&&!(t.flags&128))return Fc=!1,pl(e,t,n);Fc=!!(e.flags&131072)}}else Fc=!1,z&&t.flags&1048576&&ta(t,Ji,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=no(t.elementType),t.type=e,typeof e==`function`)Fi(e)?(r=wc(e,r),t.tag=1,t=Yc(null,t,e,r,n)):(t.tag=0,t=qc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===oe){t.tag=11,t=Lc(null,t,e,r,n);break e}if(a===le){t.tag=14,t=Rc(null,t,e,r,n);break e}if(a===k){t.tag=10,t.type=e,t=ul(null,t,n);break e}}throw t=ve(e)||e,Error(i(306,t,``))}}return t;case 0:return qc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=wc(r,t.pendingProps),Yc(e,t,r,a,n);case 3:e:{if(ke(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,_o(e,t),wo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ya(t,Ma,r),r!==o.cache&&Sa(t,[Ma],n,!0),Co(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Xc(e,t,r,n);break e}if(r!==a){a=Wi(Error(i(424)),t),ha(a),t=Xc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,R=lm(e.firstChild),aa=t,z=!0,oa=null,sa=!0,n=mo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(pa(),r===a){t=dl(e,t,n);break e}Ic(e,t,r,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:z||(t.stateNode=fp(t.type,t.pendingProps,De.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return je(t),e===null&&z&&(r=t.stateNode=hm(t.type,t.pendingProps,De.current),aa=t,sa=!0,a=R,Sp(t.type)?(um=a,R=lm(r.firstChild)):R=a),Ic(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&z&&((a=r=R)&&(r=rm(r,t.type,t.pendingProps,sa),r===null?a=!1:(t.stateNode=r,aa=t,R=lm(r.firstChild),sa=!1,a=!0)),a||la(t)),je(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=es(e,t,rs,null,null,n),sh._currentValue=a),Kc(e,t),Ic(e,t,r,n),t.child;case 6:return e===null&&z&&((e=n=R)&&(n=im(n,t.pendingProps,sa),n===null?e=!1:(t.stateNode=n,aa=t,R=null,e=!0)),e||la(t)),null;case 13:return el(e,t,n);case 4:return ke(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=po(t,null,r,n):Ic(e,t,r,n),t.child;case 11:return Lc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Kc(e,t),Ic(e,t,r,n),t.child;case 8:case 12:return Ic(e,t,t.pendingProps.children,n),t.child;case 10:return ul(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Ta(t),a=Ea(a),r=r(a),t.flags|=1,Ic(e,t,r,n),t.child;case 14:return Rc(e,t,t.type,t.pendingProps,n);case 15:return zc(e,t,t.type,t.pendingProps,n);case 19:return ll(e,t,n);case 31:return Gc(e,t,n);case 22:return Bc(e,t,n,t.pendingProps);case 24:return Ta(t),r=Ea(Ma),e===null?(a=qa(),a===null&&(a=K,o=Na(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},go(t),ya(t,Ma,a)):((e.lanes&n)!==0&&(_o(e,t),wo(t,null,null,n),Co()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ya(t,Ma,r),r!==a.cache&&Sa(t,[Ma],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ya(t,Ma,r))),Ic(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:z&&na(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Kc(e,t),Ic(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function hl(e){e.flags|=4}function gl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw ro=$a,Za}}else e.flags&=-16777217}function _l(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw ro=$a,Za}}function vl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:pt(),e.lanes|=t,dd|=t)}function yl(e,t){if(!z)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bl(e,t,n){var r=t.pendingProps;switch(ra(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ba(Ma),Ae(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(fa(t)?hl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ma())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(hl(t),o===null?(H(t),gl(t,a,null,r,n)):(H(t),_l(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(hl(t),H(t),_l(t,o)):(e=e.memoizedProps,e!==r&&hl(t),H(t),gl(t,a,e,r,n)),null;case 27:if(Me(t),n=De.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}e=Te.current,fa(t)?ua(t,e):(e=hm(a,r,n),t.stateNode=e,hl(t))}return H(t),t.subtreeFlags&=-33554433,null;case 5:if(Me(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}if(o=Te.current,fa(t))ua(t,o);else{var s=lp(De.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[I]=t,o[Tt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&hl(t)}}return H(t),t.subtreeFlags&=-33554433,gl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=De.current,fa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=aa,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[I]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||la(t,!0)}else e=lp(e).createTextNode(r),e[I]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=fa(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[I]=t}else pa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=ma(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ro(t),t):(Ro(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=fa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[I]=t}else pa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=ma(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ro(t),t):(Ro(t),null)}return Ro(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),vl(t,t.updateQueue),H(t),null);case 4:return Ae(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,H(t),null;case 10:return ba(t.type),H(t),null;case 19:if(Vo(t),r=t.memoizedState,r===null)return H(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)yl(r,!1);else{if(od!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Ho(e),o!==null){for(t.flags|=128,yl(r,!1),e=o.updateQueue,t.updateQueue=e,vl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Li(n,e),n=n.sibling;return Bo(t,zo.current&1|2),z&&ea(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&P()>_d&&(t.flags|=128,a=!0,yl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Ho(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,vl(t,e),yl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!z)return H(t),null}else 2*P()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,yl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=P(),e.sibling=null,o=zo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||z?Bo(t,o):(n=o,N(Mo,t),N(zo,n),No===null&&(No=t)),z&&ea(t,r.treeForkCount),e}return H(t),null;case 22:case 23:return Ro(t),jo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&vl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&we(Ka),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ba(Ma),H(t),null;case 25:return null;case 30:return t.flags|=33554432,H(t),null}throw Error(i(156,t.tag))}function xl(e,t){switch(ra(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ba(Ma),Ae(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Me(t),null;case 31:if(t.memoizedState!==null){if(Ro(t),t.alternate===null)throw Error(i(340));pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ro(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Vo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ae(),null;case 10:return ba(t.type),null;case 22:case 23:return Ro(t),jo(),e!==null&&we(Ka),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ba(Ma),null;default:return null}}function Sl(e,t){switch(ra(t),t.tag){case 3:ba(Ma),Ae();break;case 26:case 27:case 5:Me(t);break;case 4:Ae();break;case 31:t.memoizedState!==null&&Ro(t);break;case 13:Ro(t);break;case 19:Vo(t);break;case 10:ba(t.type);break;case 22:case 23:Ro(t),jo(),e!==null&&we(Ka);break;case 24:ba(Ma)}}function Cl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function wl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Tl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Eo(t,n)}catch(t){Z(e,e.return,t)}}}function El(e,t,n){n.props=wc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=yi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Ol(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function kl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Al(e){for(var t=e.return;t!==null&&(Nl(t)&&em(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function jl(e){for(var t=e.return;t!==null&&(Nl(t)&&tm(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function Ml(e){return e.tag===5||e.tag===3||e.tag===27}function Nl(e){return e&&e.tag===7&&e.stateNode!==null}function Pl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Fl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Tt]=t}catch(t){Z(e,e.return,t)}}function Il(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Ll(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Il(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=bn)),kl(e,r),L=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),kl(e,r),L=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[I]=e,t[Tt]=n}catch(t){Z(e,e.return,t)}}var Vl=!1,Hl=null;function Ul(e){(e.tag===30||e.subtreeFlags&33554432)&&(Vl=!0)}var Wl=null;function Gl(){var e=Wl;return Wl=null,e}var Kl=0;function ql(e,t,n,r,i){return Kl=0,Jl(e.child,t,n,r,i)}function Jl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Vl=!0,Tp(o,Kl===0?t:t+`_`+Kl,n),Kl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Jl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Yl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Yl(e.child,t),e=e.sibling}function Xl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=xi(t.default,t.share),t!==`none`&&(ql(e,n,t,null,!1)||Yl(e.child,!1))}e=e.sibling}}function Zl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=yi(r,n),a=xi(r.default,n.paired?r.share:r.enter);a===`none`?Xl(e):ql(e,i,a,null,!1)?(Xl(e),n.paired||t||Nd(e,r.onEnter)):Yl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e,t),e=e.sibling;else Xl(e)}function Ql(e){if(Hl!==null&&Hl.size!==0){var t=Hl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=xi(n.default,n.share);if(a!==`none`&&(ql(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Yl(e.child,!1)),t.delete(r),t.size===0)break}}}Ql(e)}e=e.sibling}}}function $l(e){if(e.tag===30){var t=e.memoizedProps,n=yi(t,e.stateNode),r=Hl===null?void 0:Hl.get(n),i=xi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(ql(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Hl.delete(n),Nd(e,t.onShare)):Yl(e.child,!1)),Hl!==null&&Ql(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Hl!==null&&Ql(e)}function eu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=yi(t,e.stateNode);t=xi(t.default,t.update),e.flags&=-5,t!==`none`&&ql(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&eu(e);e=e.sibling}}function tu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Yl(e.child,!1))}tu(e)}e=e.sibling}}function nu(e){if(e.tag===30)e.stateNode.paired=null,Yl(e.child,!1),tu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nu(e),e=e.sibling;else tu(e)}function ru(e){for(e=e.child;e!==null;)e.tag===30?Yl(e.child,!1):e.subtreeFlags&33554432&&ru(e),e=e.sibling}function iu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Kl<a.length){var l=a[Kl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Kl===0?n:n+`_`+Kl,i),s&&e.flags&4||(Wl===null&&(Wl=[]),Wl.push(c,Kl===0?r:r+`_`+Kl,t.memoizedProps)),Kl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:iu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function au(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=yi(n,r),a=xi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Kl=0,i=iu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&au(e,t);e=e.sibling}}var ou=!1,U=!1,su=!1,cu=!1,lu=typeof WeakSet==`function`?WeakSet:Set,uu=null,du=!1,fu=!1,pu=!1,mu=!1;function hu(e,t,n){if(e=e.containerInfo,sp=gh,e=Yr(e),Xr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,uu=t,t=n?9270:1024;uu!==null;){if(e=uu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&$l(r[a]);if(e.alternate===null&&e.flags&2)n&&Ul(e),gu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&$l(r),gu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Ul(e),gu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,uu=r):(n&&eu(e),gu(n))}}Hl=null}function gu(e){for(;uu!==null;){var t=uu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=wc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=yi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=xi(a.default,a.update),a!==`none`&&ql(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,uu=r;break}uu=t.return}}function _u(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Iu(e,n),r&4&&Cl(5,n);break;case 1:if(Iu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=wc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Tl(n),r&512&&Dl(n,n.return);break;case 3:if(Iu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Eo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Bl(n);case 26:case 5:Iu(e,n),t===null&&r&4&&Pl(n),r&512&&Dl(n,n.return);break;case 12:Iu(e,n);break;case 31:Iu(e,n),r&4&&Tu(e,n);break;case 13:Iu(e,n),r&4&&Eu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ou,!r){var a=t!==null&&t.memoizedState!==null||U;t=ou,i=U,ou=r,(U=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Ru(e,n,r)):Iu(e,n),ou=t,U=i}break;case 30:Iu(e,n),r&512&&Dl(n,n.return);break;case 7:r&512&&Dl(n,n.return);default:Iu(e,n)}}function vu(e,t){for(e=e.child;e!==null;)yu(e,t),e=e.sibling}function yu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}bu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,L=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&vu(e,t);break;default:vu(e,t)}}function bu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:yu(n,r);break e;case 22:n.memoizedState===null&&bu(n,r);break e;default:bu(n,r)}}e=e.sibling}}function xu(e){var t=e.alternate;t!==null&&(e.alternate=null,xu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Nt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,Su=!1;function Cu(e,t,n){for(n=n.child;n!==null;)wu(e,t,n),n=n.sibling}function wu(e,t,n){if(et&&typeof et.onCommitFiberUnmount==`function`)try{et.onCommitFiberUnmount($e,n)}catch{}switch(n.tag){case 26:U||Ol(n,t),Cu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!U&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Ol(n,t),jl(n);var r=W,i=Su;Sp(n.type)&&(W=n.stateNode,Su=!1),Cu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),W=r,Su=i;break;case 5:U||Ol(n,t),jl(n);case 6:if(n.tag===6&&jl(n),r=W,i=Su,W=null,Cu(e,t,n),W=r,Su=i,W!==null){if(Su)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode),L=!0}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode),L=!0}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(Su?(e=W,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(W,n.stateNode));break;case 4:r=W,i=Su,W=n.stateNode.containerInfo,Su=!0,Cu(e,t,n),W=r,Su=i;break;case 0:case 11:case 14:case 15:wl(2,n,t),U||wl(4,n,t),Cu(e,t,n);break;case 1:U||(Ol(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&El(n,t,r)),Cu(e,t,n);break;case 21:Cu(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,Cu(e,t,n),U=r;break;case 30:Ol(n,t),Cu(e,t,n);break;case 7:U||Ol(n,t),Cu(e,t,n);break;default:Cu(e,t,n)}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Du(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new lu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new lu),t;default:throw Error(i(435,e.tag))}}function Ou(e,t){var n=Du(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function ku(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){W=l.stateNode,Su=!1;break e}break;case 5:W=l.stateNode,Su=!1;break e;case 3:case 4:W=l.stateNode.containerInfo,Su=!0;break e}l=l.return}if(W===null)throw Error(i(160));wu(s,c,o),W=null,Su=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ju(t,e,n),t=t.sibling}var Au=null;function ju(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}ku(t,e,n),Mu(e),a&4&&(wl(3,e,e.return),Cl(3,e),wl(5,e,e.return));break;case 1:ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),a&64&&ou&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Au,ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ou)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[jt]||r[I]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[I]=e,Rt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[I]=e,Rt(r),t=r}e.stateNode=t}}else ou||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Fl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||U||t.parentNode.removeChild(t)):a.count--,n===null?ou||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),r!==null&&a&4&&Fl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=su,su=!1,ku(t,e,n),su=o,Mu(e),a&512&&(U||r===null||Ol(r,r.return)),e.flags&32){t=e.stateNode;try{fn(t,``),L=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Fl(e,t,r===null?t:r.memoizedProps)),a&1024&&(cu=!0);break;case 6:if(ku(t,e,n),Mu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,L=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(L=!1,Wm=null,o=Au,Au=bm(t.containerInfo),ku(t,e,n),Au=o,Mu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}cu&&(cu=!1,Nu(e)),L=!1;break;case 4:a=su,su=ou,r=Jt(),o=Au,Au=bm(e.stateNode.containerInfo),ku(t,e,n),Mu(e),Au=o,L&&fu&&(pu=!0),L=r,su=a;break;case 12:ku(t,e,n),Mu(e);break;case 31:ku(t,e,n),Mu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 13:ku(t,e,n),Mu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=P()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=ou,l=U,u=su;ou=c||o,su=u||o,U=l||s,ku(t,e,n),U=l,su=u,ou=c,Mu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||ou||U||(t=s||U,n=ou,r=U,ou=o||ou,U=t,Lu(e,2),ou=n,U=r),!o&&su||vu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ou(e,n))));break;case 19:ku(t,e,n),Mu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 30:a&512&&(U||r===null||Ol(r,r.return)),a=Jt(),o=fu,s=(n&335544064)===n,c=e.memoizedProps,fu=s&&xi(c.default,c.update)!==`none`,ku(t,e,n),Mu(e),s&&r!==null&&L&&(e.flags|=4),fu=o,L=a;break;case 21:break;case 7:a&512&&(U||r===null||Ol(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ku(t,e,n),Mu(e)}}function Mu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Il(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Nl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Ml(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;zl(e,Ll(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(fn(l,``),n.flags&=-33),zl(e,Ll(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Rl(e,Ll(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Nu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Nu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Pu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Fu(t,e),t=t.sibling;else au(t,!1)}function Fu(e,t){var n=e.alternate;if(n===null)Zl(e,!1);else switch(e.tag){case 3:if(mu=du=!1,Gl(),Pu(t,e),!du&&!pu){if(e=Wl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),mu=!0}Wl=null;break;case 5:Pu(t,e);break;case 4:r=du,du=!1,Pu(t,e),du&&(pu=!0),du=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Pu(t,e):Zl(e,!1));break;case 30:r=du,i=Gl(),du=!1,Pu(t,e),du&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=yi(a,o),o=yi(n.memoizedProps,o);var s=xi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kl=0,t=iu(e,n,t,o,s,a,!0),Kl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Wl=i):i!==null&&(i.push.apply(i,Wl),Wl=i),du=e.flags&32?!0:r;break;default:Pu(t,e)}}function Iu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_u(e,t.alternate,t),t=t.sibling}function Lu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:wl(4,n,n.return),Lu(n,r);break;case 1:Ol(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&El(n,n.return,i),Lu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Ol(n,n.return),n.tag!==5&&n.tag!==27||jl(n),Lu(n,r);break;case 6:jl(n);break;case 26:Ol(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||U||i.parentNode.removeChild(i),Lu(n,r);break;case 22:n.memoizedState===null&&Lu(n,r);break;case 30:Ol(n,n.return),Lu(n,r);break;case 7:Ol(n,n.return);default:Lu(n,r)}e=e.sibling}}function Ru(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Ru(i,a,n),Cl(4,a);break;case 1:if(Ru(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)To(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Tl(a),Dl(a,a.return);break;case 27:n&2&&Bl(a);case 5:a.tag!==5&&a.tag!==27||Al(a),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 6:Al(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ou||Km(bm(c.ownerDocument),a.type,c),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 12:Ru(i,a,n);break;case 31:Ru(i,a,n),s&&o&4&&Tu(i,a);break;case 13:Ru(i,a,n),s&&o&4&&Eu(i,a);break;case 22:a.memoizedState===null&&Ru(i,a,n),Dl(a,a.return);break;case 30:Ru(i,a,n),Dl(a,a.return);break;case 7:Dl(a,a.return);default:Ru(i,a,n)}t=t.sibling}}function zu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Pa(n))}function Bu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Pa(e))}function Vu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Hu(e,t,n,r),t=t.sibling;else i&&ru(t)}function Hu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&nu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Vu(e,t,n,r),a&2048&&Cl(9,t);break;case 1:Vu(e,t,n,r);break;case 3:Vu(e,t,n,r),i&&mu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Pa(a)));break;case 12:if(a&2048){Vu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Vu(e,t,n,r);break;case 31:case 13:Vu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&nu(t),o._visibility&2?Vu(e,t,n,r):(o._visibility|=2,Uu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&nu(s),o._visibility&2?Vu(e,t,n,r):Wu(e,t)),a&2048&&zu(s,t);break;case 24:Vu(e,t,n,r),a&2048&&Bu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Yl(a.child,!0),Yl(t.child,!0))),Vu(e,t,n,r);break;default:Vu(e,t,n,r)}}function Uu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Uu(a,o,s,c,i),Cl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Uu(a,o,s,c,i)):u._visibility&2?Uu(a,o,s,c,i):Wu(a,o),i&&l&2048&&zu(o.alternate,o);break;case 24:Uu(a,o,s,c,i),i&&l&2048&&Bu(o.alternate,o);break;default:Uu(a,o,s,c,i)}t=t.sibling}}function Wu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Wu(n,r),i&2048&&zu(r.alternate,r);break;case 24:Wu(n,r),i&2048&&Bu(r.alternate,r);break;default:Wu(n,r)}t=t.sibling}}var Gu=8192;function Ku(e,t,n){if(e.subtreeFlags&Gu)for(e=e.child;e!==null;)qu(e,t,n),e=e.sibling}function qu(e,t,n){switch(e.tag){case 26:Ku(e,t,n),e.flags&Gu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Au,e.memoizedState,e.memoizedProps));break;case 5:Ku(e,t,n),e.flags&Gu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Au;Au=bm(e.stateNode.containerInfo),Ku(e,t,n),Au=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Gu,Gu=16777216,Ku(e,t,n),Gu=r):Ku(e,t,n));break;case 30:if((e.flags&Gu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Hl===null&&(Hl=new Map),Hl.set(r,i)}Ku(e,t,n);break;default:Ku(e,t,n)}}function Ju(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xu(e),e=e.sibling}function Xu(e){switch(e.tag){case 0:case 11:case 15:Yu(e),e.flags&2048&&wl(9,e,e.return);break;case 3:case 12:Yu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Zu(e)):Yu(e);break;default:Yu(e)}}function Zu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wl(8,t,t.return),Zu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Zu(t));break;default:Zu(t)}e=e.sibling}}function Qu(e,t){for(;uu!==null;){var n=uu;switch(n.tag){case 0:case 11:case 15:wl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Pa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,uu=r;else for(n=e;uu!==null;){r=uu;var i=r.sibling,a=r.return;if(xu(r),r===n){uu=null;break}if(i!==null){i.return=a,uu=i;break}uu=a}}}var $u={getCacheForType:function(e){var t=Ea(Ma),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ea(Ma).controller.signal}},ed=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,td=null,nd=!1,rd=!1,id=!1,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return G&2&&J!==0?J&-J:j.T===null?St():Pf()}function Md(){if(ud===0){if(!(J&536870912)||z){var e=ot;ot<<=1,!(ot&3932160)&&(ot=262144),ud=e}else ud=536870912}return e=Mo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(yi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,J,ud,!1)),ht(e,n),G&2&&e===K||(e===K&&(!(G&2)&&(cd|=n),od===4&&Rd(e,J,ud,!1)),Ef(e))}function Fd(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||ut(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){rd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(id&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break e}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!nd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-P(),10<a)){if(Rd(r,t,ud,!nd),lt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,nd,o,`Throttled`,-0,0),a);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,nd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:bn},Hl=null,qu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-P():(a&4194048)===a?gd-P():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Ur(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=dt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-F(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&_t(e,n,t)}function zd(){return G&6?!0:(Df(0,!1),!1)}function Bd(){if(q!==null){if(Y===0)var e=q.return;else e=q,va=_a=null,os(e),oo=null,so=0,e=q;for(;e!==null;)Sl(e.alternate,e),e=e.return;q=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),K=e,q=n=Ii(e.current,null),J=t,Y=0,td=null,nd=!1,rd=ut(e,t),id=!1,dd=ud=ld=cd=sd=od=0,pd=fd=null,md=!1,ad=dt(e,t),Ei(),n}function Hd(e,t){B=null,j.H=gc,t===Xa||t===Qa?(t=io(),Y=3):t===Za?(t=io(),Y=4):Y=t===Pc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,td=t,q===null&&(od=1,Oc(e,Wi(t,e.current)))}function Ud(){var e=Mo.current;return e===null?!0:(J&4194048)===J?No===null:(J&62914560)===J||J&536870912?e===No:!1}function Wd(){var e=j.H;return j.H=gc,e===null?gc:e}function Gd(){var e=j.A;return j.A=$u,e}function Kd(){od=4,nd||(J&4194048)!==J&&Mo.current!==null||(rd=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||K===null||Rd(K,J,ud,!1)}function qd(e,t,n){var r=G;G|=2;var i=Wd(),a=Gd();(K!==e||J!==t)&&(vd=null,Vd(e,t)),t=!1;var o=od;e:do try{if(Y!==0&&q!==null){var s=q,c=td;switch(Y){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Mo.current===null&&(t=!0);var l=Y;if(Y=0,td=null,$d(e,s,c,l),n&&rd){o=0;break e}break;default:l=Y,Y=0,td=null,$d(e,s,c,l)}}Jd(),o=od;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,va=_a=null,G=r,j.H=i,j.A=a,q===null&&(K=null,J=0,Ei()),o}function Jd(){for(;q!==null;)Zd(q)}function Yd(e,t){var n=G;G|=2;var r=Wd(),a=Gd();K!==e||J!==t?(vd=null,_d=P()+500,Vd(e,t)):rd=ut(e,t);e:do try{if(Y!==0&&q!==null){t=q;var o=td;t:switch(Y){case 1:Y=0,td=null,$d(e,t,o,1);break;case 2:case 9:if(eo(o)){Y=0,td=null,Qd(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),Ef(e)},o.then(t,t);break e;case 3:Y=7;break e;case 4:Y=5;break e;case 7:eo(o)?(Y=0,td=null,Qd(t)):(Y=0,td=null,$d(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Ym(s):c.stateNode.complete){Y=0,td=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,ef(u))}break t}}Y=0,td=null,$d(e,t,o,5);break;case 6:Y=0,td=null,$d(e,t,o,6);break;case 8:Bd(),od=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return va=_a=null,j.H=r,j.A=a,G=n,q===null?(K=null,J=0,Ei(),od):0}function Xd(){for(;q!==null&&!Ue();)Zd(q)}function Zd(e){var t=ml(e.alternate,e,ad);e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=Jc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:os(t);var r=t;r===aa&&(z?(da(r),r.tag===5&&r.stateNode!=null&&(R=r.stateNode)):(da(r),z=!0));default:Sl(n,t),t=q=Li(t,ad),t=ml(n,t,ad)}e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function $d(e,t,n,r){va=_a=null,os(t),oo=null,so=0;var i=t.return;try{if(Nc(e,i,t,n,J)){od=1,Oc(e,Wi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;od=1,Oc(e,Wi(n,e.current)),q=null;return}t.flags&32768?(z||r===1?e=!0:rd||J&536870912?e=!1:(nd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Mo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,nd);return}e=t.return;var n=bl(t.alternate,t,ad);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);od===0&&(od=5)}function tf(e,t){do{var n=xl(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);od=6,q=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===K&&(q=K=null,J=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ti,gt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=La(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Je,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Vl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=j.T,j.T=null,i=M.p,M.p=2,a=G,G|=4;try{hu(e,t,n)}finally{G=a,M.p=i,j.T=r}}X=1,Vl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Fu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=j.T,j.T=null;var i=M.p;M.p=2;var a=G;G|=4;try{fu=pu=!1,ju(t,e,n),n=cp;var o=Yr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Jr(s.ownerDocument.documentElement,s)){if(c!==null&&Xr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=qr(s,h),v=qr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{G=a,M.p=i,j.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=j.T,j.T=null;var r=M.p;M.p=2;var i=G;G|=4;try{_u(e,t.alternate,t)}finally{G=i,M.p=r,j.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,We();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),xt(r),n=n.stateNode,et&&typeof et.onCommitFiberRoot==`function`)try{et.onCommitFiberRoot($e,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=j.T,a=M.p,M.p=2,j.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{j.T=n,M.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Pa(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=xt(Sd),r=j.T,a=M.p;try{M.p=32>n?32:n,j.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,G&6)throw Error(i(331));var c=G;if(G|=4,Xu(o.current),Hu(o,o.current,s,n),G=c,Df(0,!1),et&&typeof et.onPostCommitFiberRoot==`function`)try{et.onPostCommitFiberRoot($e,o)}catch{}return!0}finally{M.p=a,j.T=r,uf(e,t)}}function pf(e,t,n){t=Wi(n,t),t=Ac(e.stateNode,t,2),e=yo(e,t,2),e!==null&&(ht(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Wi(n,e),n=jc(2),r=yo(t,n,2),r!==null&&(Mc(n,r,t,e),ht(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ed;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(id=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(od===4||od===3&&(J&62914560)===J&&300>P()-hd?G&2?ld|=n:Vd(e,0):ld|=n,dd===J&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=pt()),e=ki(e,t),e!==null&&(ht(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ve(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-F(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=J,a=lt(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||ut(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=P(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-F(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ft(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=lt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&He(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||ut(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&He(r),xt(n)){case 2:case 8:n=qe;break;case 32:n=Je;break;case 268435456:n=Xe;break;default:n=Je}return r=jf.bind(null,e),n=Ve(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&He(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=J;return r=lt(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,P()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){G&6?Ve(Ke,Of):kf()})}function Pf(){if(Tf===0){var e=Ba;e===0&&(e=at,at<<=1,!(at&261888)&&(at=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:yn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Tt]||null).action),o=r.submitter;o&&(t=(t=o[Tt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Vn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);nc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),nc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<gi.length;Lf++){var Rf=gi[Lf];_i(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}_i(ci,`onAnimationEnd`),_i(li,`onAnimationIteration`),_i(ui,`onAnimationStart`),_i(`dblclick`,`onDoubleClick`),_i(`focusin`,`onFocus`),_i(`focusout`,`onBlur`),_i(di,`onTransitionRun`),_i(fi,`onTransitionStart`),_i(pi,`onTransitionCancel`),_i(mi,`onTransitionEnd`),Ut(`onMouseEnter`,[`mouseout`,`mouseover`]),Ut(`onMouseLeave`,[`mouseout`,`mouseover`]),Ut(`onPointerEnter`,[`pointerout`,`pointerover`]),Ut(`onPointerLeave`,[`pointerout`,`pointerover`]),Ht(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ht(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ht(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ht(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ht(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ht(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Si(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Si(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Dt];n===void 0&&(n=t[Dt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Bt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!An||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Pt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}Dn(function(){var r=a,i=Sn(n),s=[];e:{var c=hi.get(e);if(c!==void 0){var l=Vn,u=e;switch(e){case`keypress`:if(In(n)===0)break e;case`keydown`:case`keyup`:l=ar;break;case`focusin`:u=`focus`,l=Xn;break;case`focusout`:u=`blur`,l=Xn;break;case`beforeblur`:case`afterblur`:l=Xn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Jn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Yn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=cr;break;case ci:case li:case ui:l=Zn;break;case mi:l=lr;break;case`scroll`:case`scrollend`:l=Un;break;case`wheel`:l=ur;break;case`copy`:case`cut`:case`paste`:l=Qn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=or;break;case`submit`:l=sr;break;case`toggle`:case`beforetoggle`:l=dr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=On(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==xn&&(u=n.relatedTarget||n.fromElement)&&(Pt(u)||u[Et]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Pt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Jn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=or,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:It(c),h=l==null?u:It(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Pt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?w(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?It(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=jr;else if(Tr(c)){if(Mr)_=Vr;else{_=zr;var v=Rr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&gn(r.elementType)&&(_=jr):_=Br;if(_&&=_(e,r)){Er(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?It(r):window,e){case`focusin`:(Tr(v)||v.contentEditable===`true`)&&(Qr=v,$r=r,ei=null);break;case`focusout`:ei=$r=Qr=null;break;case`mousedown`:ti=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ti=!1,ni(s,n,i);break;case`selectionchange`:if(Zr)break;case`keydown`:case`keyup`:ni(s,n,i)}var y;if(pr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else xr?yr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(gr&&n.locale!==`ko`&&(xr||b!==`onCompositionStart`?b===`onCompositionEnd`&&xr&&(y=Fn()):(Mn=i,Nn=`value`in Mn?Mn.value:Mn.textContent,xr=!0)),v=Jf(r,b),0<v.length&&(b=new $n(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=br(n),y!==null&&(b.data=y)))),(y=hr?Sr(e,n):Cr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new $n(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=On(e,n),i!=null&&r.unshift(qf(e,i,a)),i=On(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=On(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=On(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||fn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&fn(e,``+r);else return;break;case`className`:Xt(e,`class`,r);break;case`tabIndex`:Xt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Xt(e,n,r);break;case`style`:hn(e,r,o);return;case`data`:if(t!==`object`){Xt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=yn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=yn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=bn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=yn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Yt(e,`popover`,r);break;case`xlinkActuate`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Zt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Zt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Yt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=_n.get(n)||n,Yt(e,n,r);else return}L=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:hn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)fn(e,r);else if(typeof r==`number`||typeof r==`bigint`)fn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=bn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Vt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Tt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}L=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Yt(e,n,r)}return}L=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}sn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&ln(e,!!r,n,!0):ln(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}dn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(gn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(L=!0),o=m;break;case`name`:m!==f&&(L=!0),a=m;break;case`checked`:m!==f&&(L=!0),u=m;break;case`defaultChecked`:m!==f&&(L=!0),d=m;break;case`value`:m!==f&&(L=!0),s=m;break;case`defaultValue`:m!==f&&(L=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}on(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(L=!0),p=o;break;case`defaultValue`:o!==l&&(L=!0),c=o;break;case`multiple`:o!==l&&(L=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?ln(e,!!n,n?[]:``,!1):ln(e,!!n,t,!0)):ln(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(L=!0),p=a;break;case`defaultValue`:a!==o&&(L=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}un(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(L=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(gn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[I]=r,n[Tt]=t,np(n,e,t),Rt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[jt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:T({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Pt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=w(n,a,C),t===null?t=!1:(h(t,!0,S,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=w(r,a,C),t===null?t=!1:(h(t,!0,te,a,r),a=ee,x=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Nt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[jt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===bn&&(e.onclick=null),Nt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Nt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=M.d;M.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Ft(e);t!==null&&t.tag===5&&t.type===`form`?ic(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=an(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Rt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+an(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+an(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+an(n.imageSizes)+`"]`)):i+=`[href="`+an(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=T({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Mt]=!0,o.onload=o.onerror=function(){zt(o)}),Rt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+an(r)+`"][href="`+an(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=T({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Rt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Lt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=T({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Rt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Lt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Rt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Lt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Rt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=De.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Lt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Lt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Lt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+an(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Mt]){r.loading=1;return}}else t=e.createElement(`link`),t[Mt]=!0,t.onload=t.onerror=zt.bind(null,t),np(t,`link`,n),Rt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+an(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+an(n.href)+`"]`);if(r)return t.instance=r,Rt(r),r;var a=T({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Rt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Rt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Rt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Rt(a),a):(r=n,(a=vm.get(o))&&(r=T({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Rt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[jt]||a[I]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Rt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Rt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:k,Provider:null,Consumer:null,_currentValue:be,_currentValue2:be,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mt(0),this.hiddenUpdates=mt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Pi(3,null,null,t),e.current=a,a.stateNode=e,t=Na(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},go(a),e}function uh(e){return e?e=Mi:Mi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=vo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=yo(e,r,t),n!==null&&(Pd(n,e,t),bo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=ki(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=bt(t);var n=ki(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=2,yh(e,t,n,r)}finally{M.p=a,j.T=i}}function vh(e,t,n,r){var i=j.T;j.T=null;var a=M.p;try{M.p=8,yh(e,t,n,r)}finally{M.p=a,j.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ft(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ct(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-F(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(G&6)&&(_d=P()+500,Df(0,!1))}}break;case 31:case 13:s=ki(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=Sn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Pt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ge()){case Ke:return 2;case qe:return 8;case Je:case Ye:return 32;case Xe:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ft(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Pt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Ct(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Ct(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);xn=r,n.target.dispatchEvent(r),xn=null}else return t=Ft(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ft(n);a!==null&&(e.splice(t,3),t-=3,nc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Tt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Tt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Et]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=St();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));M.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:j,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{$e=Jh.inject(qh),et=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Tc,s=Ec,c=Dc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Et]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=_.createContext(void 0),y=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),b=o(((e,t)=>{t.exports=y()}))(),ee=function(e){let{direction:t=`ltr`}=e,n=_.useMemo(()=>({direction:t}),[t]);return(0,b.jsx)(v.Provider,{value:n,children:e.children})},x={outline:{xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},filled:{xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`currentColor`,stroke:`none`}},S=(e,t,n,r)=>{let i=(0,_.forwardRef)(({color:n=`currentColor`,size:i=24,stroke:a=2,title:o,className:s,children:c,...l},u)=>(0,_.createElement)(`svg`,{ref:u,...x[e],width:i,height:i,className:[`tabler-icon`,`tabler-icon-${t}`,s].filter(Boolean).join(` `),...e===`filled`?{fill:n}:{strokeWidth:a,stroke:n},...l},[o&&(0,_.createElement)(`title`,{key:`svg-title`},o),...r.map(([e,t])=>(0,_.createElement)(e,t)),...Array.isArray(c)?c:[c]]));return i.displayName=`${n}`,i},te=S(`outline`,`arrow-left`,`ArrowLeft`,[[`path`,{d:`M5 12l14 0`,key:`svg-0`}],[`path`,{d:`M5 12l6 6`,key:`svg-1`}],[`path`,{d:`M5 12l6 -6`,key:`svg-2`}]]),C=S(`outline`,`arrow-up-left`,`ArrowUpLeft`,[[`path`,{d:`M7 7l10 10`,key:`svg-0`}],[`path`,{d:`M16 7l-9 0l0 9`,key:`svg-1`}]]),w=S(`outline`,`book-2`,`Book2`,[[`path`,{d:`M19 4v16h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12`,key:`svg-0`}],[`path`,{d:`M19 16h-12a2 2 0 0 0 -2 2`,key:`svg-1`}],[`path`,{d:`M9 8h6`,key:`svg-2`}]]),T=S(`outline`,`chart-bar`,`ChartBar`,[[`path`,{d:`M3 13a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -6`,key:`svg-0`}],[`path`,{d:`M15 9a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -10`,key:`svg-1`}],[`path`,{d:`M9 5a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1l0 -14`,key:`svg-2`}],[`path`,{d:`M4 20h14`,key:`svg-3`}]]),E=S(`outline`,`check`,`Check`,[[`path`,{d:`M5 12l5 5l10 -10`,key:`svg-0`}]]),ne=S(`outline`,`chevron-down`,`ChevronDown`,[[`path`,{d:`M6 9l6 6l6 -6`,key:`svg-0`}]]),D=S(`outline`,`circle-check`,`CircleCheck`,[[`path`,{d:`M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0`,key:`svg-0`}],[`path`,{d:`M9 12l2 2l4 -4`,key:`svg-1`}]]),re=S(`outline`,`flag`,`Flag`,[[`path`,{d:`M5 5a5 5 0 0 1 7 0a5 5 0 0 0 7 0v9a5 5 0 0 1 -7 0a5 5 0 0 0 -7 0v-9`,key:`svg-0`}],[`path`,{d:`M5 21v-7`,key:`svg-1`}]]),ie=S(`outline`,`focus-2`,`Focus2`,[[`path`,{d:`M11.5 12a.5 .5 0 1 0 1 0a.5 .5 0 1 0 -1 0`,fill:`currentColor`,key:`svg-0`}],[`path`,{d:`M5 12a7 7 0 1 0 14 0a7 7 0 1 0 -14 0`,key:`svg-1`}],[`path`,{d:`M12 3l0 2`,key:`svg-2`}],[`path`,{d:`M3 12l2 0`,key:`svg-3`}],[`path`,{d:`M12 19l0 2`,key:`svg-4`}],[`path`,{d:`M19 12l2 0`,key:`svg-5`}]]),ae=S(`outline`,`home-2`,`Home2`,[[`path`,{d:`M5 12l-2 0l9 -9l9 9l-2 0`,key:`svg-0`}],[`path`,{d:`M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7`,key:`svg-1`}],[`path`,{d:`M10 12h4v4h-4l0 -4`,key:`svg-2`}]]),O=S(`outline`,`layout`,`Layout`,[[`path`,{d:`M4 6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v1a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -1`,key:`svg-0`}],[`path`,{d:`M4 15a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -3`,key:`svg-1`}],[`path`,{d:`M14 6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2l0 -12`,key:`svg-2`}]]),k=S(`outline`,`menu-2`,`Menu2`,[[`path`,{d:`M4 6l16 0`,key:`svg-0`}],[`path`,{d:`M4 12l16 0`,key:`svg-1`}],[`path`,{d:`M4 18l16 0`,key:`svg-2`}]]),oe=S(`outline`,`moon`,`Moon`,[[`path`,{d:`M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008`,key:`svg-0`}]]),se=S(`outline`,`pencil`,`Pencil`,[[`path`,{d:`M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4`,key:`svg-0`}],[`path`,{d:`M13.5 6.5l4 4`,key:`svg-1`}]]),ce=S(`outline`,`route`,`Route`,[[`path`,{d:`M3 19a2 2 0 1 0 4 0a2 2 0 0 0 -4 0`,key:`svg-0`}],[`path`,{d:`M19 7a2 2 0 1 0 0 -4a2 2 0 0 0 0 4`,key:`svg-1`}],[`path`,{d:`M11 19h5.5a3.5 3.5 0 0 0 0 -7h-8a3.5 3.5 0 0 1 0 -7h4.5`,key:`svg-2`}]]),le=S(`outline`,`sun`,`Sun`,[[`path`,{d:`M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`,key:`svg-0`}],[`path`,{d:`M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7`,key:`svg-1`}]]),A=S(`outline`,`target`,`Target`,[[`path`,{d:`M11 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0`,key:`svg-0`}],[`path`,{d:`M7 12a5 5 0 1 0 10 0a5 5 0 1 0 -10 0`,key:`svg-1`}],[`path`,{d:`M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0`,key:`svg-2`}]]),ue=S(`outline`,`trophy`,`Trophy`,[[`path`,{d:`M8 21l8 0`,key:`svg-0`}],[`path`,{d:`M12 17l0 4`,key:`svg-1`}],[`path`,{d:`M7 4l10 0`,key:`svg-2`}],[`path`,{d:`M17 4v8a5 5 0 0 1 -10 0v-8`,key:`svg-3`}],[`path`,{d:`M3 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,key:`svg-4`}],[`path`,{d:`M17 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0`,key:`svg-5`}]]),de=g(),fe=new URL(`prototype-lockup-light-Dntn-XHT.png`,import.meta.url).href,pe=new URL(`prototype-lockup-dark-DOVF9EiV.png`,import.meta.url).href;function me({darkMode:e}){return(0,b.jsx)(`img`,{className:`brand-lockup-image`,src:e?pe:fe,alt:`Design Academy`,width:521,height:191})}function he(){return typeof window<`u`}function ge(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function _e(e){return he()?e instanceof HTMLElement||e instanceof ge(e).HTMLElement:!1}var ve={..._},ye={};function j(e,t){let n=_.useRef(ye);return n.current===ye&&(n.current=e(t)),n}var M=ve.useInsertionEffect,be=M&&M!==ve.useLayoutEffect?M:e=>e();function xe(e){let t=j(Se).current;return t.next=e,be(t.effect),t.trampoline}function Se(){let e={next:void 0,callback:Ce,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function Ce(){}var we=typeof document<`u`?_.useLayoutEffect:()=>{};function N(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var Te={};function Ee(e,t,n,r,i){if(!n&&!r&&!i&&!e)return Oe(t);let a=Oe(e);return t&&(a=ke(a,t)),n&&(a=ke(a,n)),r&&(a=ke(a,r)),i&&(a=ke(a,i)),a}function De(e){if(e.length===0)return Te;if(e.length===1)return Oe(e[0]);let t=Oe(e[0]);for(let n=1;n<e.length;n+=1)t=ke(t,e[n]);return t}function Oe(e){return Ne(e)?{...e(Te)}:Ae(e)}function ke(e,t){return Ne(t)?t(e):je(e,t)}function Ae(e){let t={...e};for(let e in t){let n=t[e];Me(e,n)&&(t[e]=Fe(n))}return t}function je(e,t){if(!t)return e;for(let n in t){let r=t[n];switch(n){case`style`:e[n]=N(e.style,r);break;case`className`:e[n]=Le(e.className,r);break;default:e[n]=Me(n,r)?Pe(e[n],r):r}}return e}function Me(e,t){let n=e.charCodeAt(0),r=e.charCodeAt(1),i=e.charCodeAt(2);return n===111&&r===110&&i>=65&&i<=90&&(typeof t==`function`||t===void 0)}function Ne(e){return typeof e==`function`}function Pe(e,t){return t?e?(...n)=>{let r=n[0];if(Re(r)){let i=r;Ie(i);let a=t(...n);return i.baseUIHandlerPrevented||e?.(...n),a}let i=t(...n);return e?.(...n),i}:Fe(t):e}function Fe(e){return e&&((...t)=>{let n=t[0];return Re(n)&&Ie(n),e(...t)})}function Ie(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Le(e,t){return t?e?t+` `+e:t:e}function Re(e){return typeof e==`object`&&!!e&&`nativeEvent`in e}function ze(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set(`code`,n.toString()),r.forEach(e=>i.searchParams.append(`args[]`,e)),`${t} error #${n}; visit ${i} for the full message.`}}var Be=ze(`https://base-ui.com/production-error`,`Base UI`),Ve=_.createContext(void 0);function He(e=!1){let t=_.useContext(Ve);if(t===void 0&&!e)throw Error(Be(16));return t}function Ue(e){let{focusableWhenDisabled:t,disabled:n,composite:r=!1,tabIndex:i=0,isNativeButton:a}=e,o=r&&t!==!1,s=r&&t===!1;return{props:_.useMemo(()=>{let e={onKeyDown(e){n&&t&&e.key!==`Tab`&&e.preventDefault()}};return r||(e.tabIndex=i,!a&&n&&(e.tabIndex=t?i:-1)),(a&&(t||o)||!a&&n)&&(e[`aria-disabled`]=n),a&&(!t||s)&&(e.disabled=n),e},[r,n,t,o,s,a,i])}}function We(e,t,{detail:n=0,pointerType:r=``}={}){e.dispatchEvent(new(ge(e)).PointerEvent(`click`,{bubbles:!0,cancelable:!0,composed:!0,detail:n,pointerType:r,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}function P(e={}){let{disabled:t=!1,focusableWhenDisabled:n,tabIndex:r=0,native:i=!0,composite:a}=e,o=_.useRef(null),s=He(!0),c=a??s!==void 0,{props:l}=Ue({focusableWhenDisabled:n,disabled:t,composite:c,tabIndex:r,isNativeButton:i}),u=_.useCallback(()=>{let e=o.current;Ge(e)&&c&&t&&l.disabled===void 0&&e.disabled&&(e.disabled=!1)},[t,l.disabled,c]);return we(u,[u]),{getButtonProps:_.useCallback((e={})=>{let{onClick:n,onMouseDown:r,onKeyUp:a,onKeyDown:o,onPointerDown:s,...u}=e;return Ee({onClick(e){t?e.preventDefault():n?.(e)},onMouseDown(e){t||r?.(e)},onKeyDown(e){if(t||(Ie(e),o?.(e),e.baseUIHandlerPrevented))return;let n=e.target===e.currentTarget,r=e.currentTarget,a=Ge(r),s=!i&&Ke(r),l=n&&(i?a:!s),u=e.key===`Enter`,d=e.key===` `,f=r.getAttribute(`role`),p=f?.startsWith(`menuitem`)||f===`option`||f===`gridcell`;if(n&&c&&d){if(e.defaultPrevented&&p)return;e.preventDefault(),(!i||a)&&(e.preventBaseUIHandler(),We(r,e))}else!l||i||!d&&!u?n&&s&&d&&e.preventDefault():e.defaultPrevented||(e.preventDefault(),u&&(e.preventBaseUIHandler(),We(r,e)))},onKeyUp(e){t||(Ie(e),a?.(e),e.target===e.currentTarget&&i&&c&&Ge(e.currentTarget)&&e.key===` `?e.preventDefault():e.baseUIHandlerPrevented||e.target!==e.currentTarget||i||c||e.defaultPrevented||e.key!==` `||(e.preventBaseUIHandler(),We(e.currentTarget,e)))},onPointerDown(e){t?e.preventDefault():s?.(e)}},i?{type:`button`}:{role:`button`},l,u)},[t,l,c,i]),buttonRef:xe(e=>{o.current=e,u()})}}function Ge(e){return _e(e)&&e.tagName===`BUTTON`}function Ke(e){return _e(e)&&e.tagName===`A`&&!!e.href}function qe(e,t,n,r){let i=j(Ye).current;return Xe(i,e,t,n,r)&&Qe(i,[e,t,n,r]),i.callback}function Je(e){let t=j(Ye).current;return Ze(t,e)&&Qe(t,e),t.callback}function Ye(){return{callback:null,cleanup:null,refs:[]}}function Xe(e,t,n,r,i){return e.refs[0]!==t||e.refs[1]!==n||e.refs[2]!==r||e.refs[3]!==i}function Ze(e,t){return e.refs.length!==t.length||e.refs.some((e,n)=>e!==t[n])}function Qe(e,t){e.refs=t,e.callback=t.every(e=>e==null)?null:n=>{if(e.cleanup&&=(e.cleanup(),null),n!=null){let r=Array(t.length).fill(null);for(let e=0;e<t.length;e+=1){let i=t[e];if(i!=null)switch(typeof i){case`function`:{let t=i(n);typeof t==`function`&&(r[e]=t);break}case`object`:i.current=n}}e.cleanup=()=>{for(let e=0;e<t.length;e+=1){let n=t[e];if(n!=null)switch(typeof n){case`function`:{let t=r[e];typeof t==`function`?t():n(null);break}case`object`:n.current=null}}}}}}var $e=19;function et(e){return $e>=e}function tt(e){if(!_.isValidElement(e))return null;let t=e,n=t.props;return(et(19)?n?.ref:t.ref)??null}Object.freeze([]);var F=Object.freeze({});function nt(e,t){let n={};for(let r in e){let i=e[r];if(t?.hasOwnProperty(r)){let e=t[r](i);e!=null&&Object.assign(n,e)}else i===!0?n[`data-${r.toLowerCase()}`]=``:i&&(n[`data-${r.toLowerCase()}`]=i.toString())}return n}function rt(e,t){return typeof e==`function`?e(t):e}function it(e,t){return typeof e==`function`?e(t):e}function at(e,t,n={}){let r=t.render;n.enabled!==!1&&(r=lt(r));let i=ot(t,n,r);if(n.enabled===!1)return null;let a=n.state??F;return ut(e,r,i,a)}function ot(e,t,n){let{className:r,style:i}=e,{state:a=F,ref:o,props:s,stateAttributesMapping:c,enabled:l=!0}=t,u=l?rt(r,a):void 0,d=l?it(i,a):void 0,f=l?nt(a,c):F,p=l&&s?st(s):void 0,m=l?N(f,p)??{}:F;return typeof document<`u`&&(l?m.ref=Array.isArray(o)?Je([m.ref,tt(n),...o]):qe(m.ref,tt(n),o):qe(null,null)),l?(u!==void 0&&(m.className=Le(m.className,u)),d!==void 0&&(m.style=N(m.style,d)),m):F}function st(e){return Array.isArray(e)?De(e):Ee(void 0,e)}var ct=Symbol.for(`react.lazy`);function lt(e){if(e?.$$typeof!==ct)return e;let t=_.Children.toArray(e)[0];return _.isValidElement(t)?t:e}function ut(e,t,n,r){if(t){if(typeof t==`function`)return t(n,r);let e=Ee(n,t.props);return e.ref=n.ref,_.cloneElement(t,e)}return dt(e,n)}function dt(e,t){return e===`button`?(0,_.createElement)(`button`,{type:`button`,...t,key:t.key}):e===`img`?(0,_.createElement)(`img`,{alt:``,...t,key:t.key}):_.createElement(e,t)}var ft=_.forwardRef(function(e,t){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:a=!1,nativeButton:o=!0,style:s,...c}=e,{getButtonProps:l,buttonRef:u}=P({disabled:i,focusableWhenDisabled:a,native:o});return at(`button`,e,{state:{disabled:i},ref:[t,u],props:[c,l]})});function pt(e){var t,n,r=``;if(typeof e==`string`||typeof e==`number`)r+=e;else if(typeof e==`object`){if(Array.isArray(e)){var i=e.length;for(t=0;t<i;t++)e[t]&&(n=pt(e[t]))&&(r&&(r+=` `),r+=n)}else for(n in e)e[n]&&(r&&(r+=` `),r+=n)}return r}function mt(){for(var e,t,n=0,r=``,i=arguments.length;n<i;n++)(e=arguments[n])&&(t=pt(e))&&(r&&(r+=` `),r+=t);return r}var ht=e=>typeof e==`boolean`?`${e}`:e===0?`0`:e,gt=mt,_t=(e,t)=>n=>{if(t?.variants==null)return gt(e,n?.class,n?.className);let{variants:r,defaultVariants:i}=t,a=Object.keys(r).map(e=>{let t=n?.[e],a=i?.[e];if(t===null)return null;let o=ht(t)||ht(a);return r[e][o]}),o=n&&Object.entries(n).reduce((e,t)=>{let[n,r]=t;return r===void 0||(e[n]=r),e},{});return gt(e,a,t?.compoundVariants?.reduce((e,t)=>{let{class:n,className:r,...a}=t;return Object.entries(a).every(e=>{let[t,n]=e;return Array.isArray(n)?n.includes({...i,...o}[t]):{...i,...o}[t]===n})?[...e,n,r]:e},[]),n?.class,n?.className)},vt=48,yt=(e,t=0)=>{let n=new Int32Array(e.length);for(let r=0;r<e.length;r++)n[r]=e.charCodeAt(r)-vt-t;return n},bt=e=>{let t=new Int32Array(e.length+1);for(let n=0;n<e.length;n++)t[n+1]=t[n]+e[n];return t},xt=e=>{let t=new Int32Array(e.length),n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r)-vt;n+=i>>>1^-(i&1),t[r]=n}return t},St=384,Ct=[],wt=bt(yt(`E0500002005282000000002000150000020021820000011200000003022202000300004200120000200420001200021200301200010400162000010000220021010:2192001200220012000220012000200200200400010200040000000000400200108200110100000022010313000162002000020020012020080213000228200000000082000000000120002000120020020040101020300130001001010`)),I=bt(yt(`:11111111211111119311546544411119731869:671397415686432441111111111161114151214313433415:78311132233313187211117221449443411141111151152226611131111112212518142224214215421421542142424242516171151615616347111111111197911327451111111111111111111113134714133513411111311111111111111111111112444411111342312715245411117:3`)),Tt=`@containerabcdefghinlmoprstunderlineviawzccentlignnimatespectuto-colsrowsaglorightnessckdrop-sisbcontrastfiltergrayscalehue-rotateinvertopacityslurrightnessaturateepia-coniclinearpositionradialsizeockurrderttom-belrstxyespacing-xyaretoursorlnt-umnsendspantartainentrasteividerop-shadowurationcorationlay-xyasendillexontromlter-featuresstretchapr-xyayscaleidow-colsrowsue-rotatedentlinesetvert-beringsxyeshadoweiadingftnest-clamp-imageabein-lrstxyskx--b-coniclpositionrsizet-x-y-fromto-fromto-inearfromto-fromto-adialfromto-fromtofromtofromtofromtoblockhinlinew-screenesblockhinlinewbjectpacityrutlinederigin-offsetbelrstxyesrspective-originaceholderioghtng-offsettateundedw-xyz-belrstlreseslr-endspantartaturatecepiahizekewpace-taleroll-xyz-barmpbelrstxyesbelrstxyes-thumbrackadowrink-xyxyartrokeabextora-shadowpckingnsformitionlate-xyz-offsetill-changeoom`,Et=(()=>{let e=wt.length-1,t=new Int32Array(e);for(let n=e-1;n>=0;n--){let e=1,r=n+1;for(let i=wt[n];i<wt[n+1];i++)e+=t[r],r+=t[r];t[n]=e}let n=new Int32Array(wt[e]),r=0;for(let i=0;i<e;i++){let e=i+1;for(let a=wt[i];a<wt[i+1];a++)n[r++]=e,e+=t[e]}return n})(),Dt=yt(`02000000000000900<=0?000B000F00F00ŏI0J0LNPRTVX0000]_a00000000000000000000000rst0000000zŏ00000000000ŏ0000000ŏ00000000000000000000000000000000000000000000000000000000000000Ë000000000000000000000Þ000000000000000000ð0000000ø0ùúûüýþÿĀāĂăĄąĆ000000000000000000000000000000000000000000ħ0ĨĪ00000000000000000000ļĽ00000Ŭ000000`,1),Ot=bt(yt(`123333359346463635126536711576`)),kt=yt(`93203242332583253248325D>E?F@03263243255B:032523853:0325B:8GA032542H<C=12727B:0328432553;D>E?3257D>032585:0325B:;0328B:032`),At=yt(`012113445661666666789111:5;;;;;;;;444;;;:62999<1161=62>>?61:21@ABCD4446996:64E:::;:?::64:F114GHHIHHHHIHH1HH1HH1HHHHHH::EEJ4444::EE4444441691;644444114244444:;K6666555555555555555999666664444444444444444444444226?6:66644L9M?D:111::::6DE199`),jt=xt(`020200202020020020020020020020200200200200200200200002020202001003040106000200200200200200200200200200200200200200200200200200200200200200200200200200200200020020020020020020002020200202002002002002002002002002002020002002020020200220200200200200200200200200200200020020020000200020002000200200200020020020002000200200200020020202002020202000200200020022000200200020020002002000200220002002000200W0Z00020020002002020002002000200g0j0002002000200200020020002002000200200020020002000200002000002002002002002000200020000200002002002002002002002020020020200200200200200200200200202020020020020020020020020002002002020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020020002002002002002002000200200200200200200200200200020202020002000200020002002002002000020200200`),Mt=(()=>{let e=new Int32Array(319).fill(-1),t=xt(`02422242:222222242224222242442222222422222244442242226224222426222422442462222422622222222626222462242622422622422424242422222222422222222242422222222222222222622442224222222222222224424442262222222222222222222226224222424242422224422422422222`),n=xt(`02222222222222222222202222222222222222222222221422222222222222222222222222222222222Y\\222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222221422222222222222222222222222222222222222Ŀł222222222222222222`);for(let r=0;r<t.length;r++)e[t[r]]=n[r];return e})(),Nt=`container |break-after- all auto avoid avoid-page column left page right|break-before- all auto avoid avoid-page column left page right|break-inside-a uto void void-column void-page|box-decoration- clone slice|box- border content| contents flow-root hidden table table-caption table-cell table-column table-column-group table-footer-group table-header-group table-row table-row-group| not-sr-only sr-only|float- end left none right start|clear- both end left none right start|isolat e ion-auto|overflow- auto clip hidden scroll visible|overflow-x- auto clip hidden scroll visible|overflow-y- auto clip hidden scroll visible|overscroll- auto contain none|overscroll-x- auto contain none|overscroll-y- auto contain none| absolute fixed relative static sticky| collapse invisible visible|justify- around baseline between center center-safe end end-safe evenly normal start stretch|justify-items- center center-safe end end-safe normal start stretch|justify-self- auto center center-safe end end-safe start stretch|items- baseline baseline-last center center-safe end end-safe start stretch|self- auto baseline baseline-last center center-safe end end-safe start stretch|place-content- around baseline between center center-safe end end-safe evenly start stretch|place-items- baseline center center-safe end end-safe start stretch|place-self- auto center center-safe end end-safe start stretch| antialiased subpixel-antialiased| italic not-italic|normal-nums |ordinal |slashed-zero | lining-nums oldstyle-nums| proportional-nums tabular-nums| diagonal-fractions stacked-fractions| no-underline overline| capitalize lowercase normal-case uppercase|truncate |whitespace- break-spaces normal nowrap pre pre-line pre-wrap|break- all keep normal words|wrap- anywhere break-word normal|hyphens- auto manual none|mix-blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay plus-darker plus-lighter saturation screen soft-light|table- auto fixed|caption- bottom top|backface- hidden visible|appearance- auto none|scheme- dark light light-dark normal only-dark only-light|field-sizing- content fixed|pointer-events- auto none|resize  -none -x -y|snap- align-none center end start|snap- always normal|snap- both none x y|snap- mandatory proximity|touch- auto manipulation none|touch-pan- left right x|touch-pan- down up y|touch-pinch-zoom |select- all auto none text|forced-color-adjust- auto none| normal size| baseline bottom middle sub super text-bottom text-top top| bounce none ping pulse spin| auto square video| auto fr max min px|none | auto full px| fixed local scroll|clip- border content padding text|origin- border content padding| bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| no-repeat repeat repeat-round repeat-space repeat-x repeat-y| auto contain cover|blend- color color-burn color-dodge darken difference exclusion hard-light hue lighten luminosity multiply normal overlay saturation screen soft-light|to- b bl br l r t tl tr| auto dvh fit full lh lvh max min px screen svh| dashed dotted double hidden none solid| collapse separate|px |auto |full | content none strict| inline-size size|layout |paint |style | around baseline between center center-safe end end-safe evenly normal start stretch| alias all-scroll auto cell col-resize context-menu copy crosshair default e-resize ew-resize grab grabbing help move n-resize ne-resize nesw-resize no-drop none not-allowed ns-resize nw-resize nwse-resize pointer progress row-resize s-resize se-resize sw-resize text vertical-text w-resize wait zoom-in zoom-out| dashed dotted double solid wavy| auto from-font|reverse |initial | in in-out initial linear out| col col-reverse row row-reverse| nowrap wrap wrap-reverse| auto initial none| black bold extrabold extralight light medium normal semibold thin| condensed expanded extra-condensed extra-expanded normal semi-condensed semi-expanded ultra-condensed ultra-expanded|flow- col col-dense dense row row-dense| none subgrid| auto dvh dvw fit full lh lvh lvw max min px screen svh svw| block flex grid table| auto dvw fit full lvw max min px screen svw| loose none normal px relaxed snug tight|through |item | inside outside| decimal disc none| auto px| clip-border clip-content clip-fill clip-padding clip-stroke clip-view no-clip| add exclude intersect subtract| alpha luminance match|origin- border content fill padding stroke view|type- alpha luminance| circle ellipse| closest-corner closest-side farthest-corner farthest-side|at- bottom bottom-left bottom-right center left left-bottom left-top right right-bottom right-top top top-left top-right| dvh fit full lh lvh max min none px screen svh| auto dvh dvw fit full lh lvh lvw max min none px screen svh svw| dvw fit full lvw max min none px screen svw| auto dvh dvw fit full lvh lvw max min none prose px svh svw| auto dvh dvw fit full lvh lvw max min none px screen svh svw| contain cover fill none scale-down| first last none| distant dramatic midrange near none normal|inset | full none|3d | auto smooth|gutter- auto both stable| auto none thin| inner none| auto dvh dvw fit full lvh lvw max min px svh svw|base | center end justify left right start| clip ellipsis| balance nowrap pretty wrap| normal tight tighter wide wider widest| cpu gpu none| 3d flat| all colors none opacity shadow transform| discrete normal| full px| auto dvh dvw fit full lvh lvw max min px screen svh svw| auto contents scroll transform`.split(`|`).map(e=>{let t=e.split(` `),n=t.shift();for(let e=0;e<t.length;e++)t[e]=n+t[e];return t}),Pt=xt(`0000000000000000000000000000000000000000000000000000000000000262242:6@200000006:240B428:4422400002046044222426220026642642462026224222824220022400000000\\00N222422242222222224062242222222422226264222422222222222222442804222422222222222222222222220<4<0204260002444020204224422`),Ft=xt(`ɠ222222222222222222222222222222222222222222222222222222222222˕4222226>6ʰ22ʷʺʷʺʷ42ʴ2ʓ22>621422ɶ222ɹɼɷɺɷɺ22ɱ42222ɨ2ɧ26622ɘɓ244ƸƵ222]d24242ǖǓƚÄȫ2263ȨȥȨ2222222ǣ222222222222222222ǂƽ2ƾƵ2222222422222ƜƑ22222222222222222222144Ŧţ22Ţş222222222222222222222ĸ2ı68ĦģĦɡŰ4Ġ«®ĝ822ĔđĔ2ē2222622`),It=xt(`02222222222222222222222222222222222222222222222222222222222222222202021422222222CF2200GJ021042222WZ222IL0ad2c10h2222U00X202[^2w0000120zy|}22:22z22222222222G000qOVI00000{2<40000@00000G¦§000ª00000000000000021K¬«00®000000000000000000000222HGH_1¸222½2¾2222ÇÊ000­°2±`),Lt=new Int32Array(987),Rt=new Int32Array(987),zt=new Int32Array(987),Bt=``,Vt=new Int32Array(1022);{let e=new Map,t=0,n=0;for(let r=0;r<Pt.length;r++)for(let i of Nt[It[r]]){let a=e.get(i);a===void 0&&(a=t++,e.set(i,a),Vt[a*2]=Bt.length,Vt[a*2+1]=i.length,Bt+=i),Lt[n]=Pt[r],Rt[n]=Ft[r],zt[n]=a,n++}}var Ht=xt(`0b2N:222@R>F@286¦2@H2D266226FB22B2>BD\\6N22222Z222D222p`),Ut=bt(yt(`1::24444432:442:44:44>222222:44:4421322511111311111114`)),Wt=xt(`24A;33N=C@H4A;33N=C@<27;83:;8393NQ:3NQʰ222ˉºŴŽ2R2=18cƴÅŇ=cĞÛC1ƈǝȈ:ħ25=11D3A@4=<1;1DEr25;11B3?<6;:371BCn9@7=<8192>2E121@9@EHE@9>2T25511<398454131<=V25511<398454131<=ƧNž2Đå242L222290000f22500ɛ000ǘ222`),Gt=yt(`ĳ`),Kt=yt(``),qt=yt(`1`),L={GROUP_COUNT:St,customValidatorNames:Ct,edgeStart:wt,labelStart:I,labelText:Tt,edgeTarget:Et,nodeGroup:Dt,nodeVlist:Mt,vlistPat:Ot,vlistOps:kt,vlistRef:At,vlistGroup:jt,litAnchor:Lt,litGroup:Rt,litPool:zt,poolOffsets:Vt,poolText:Bt,adjGid:Ht,adjStart:Ut,adjTgt:Wt,patGid:Gt,patTgt:Kt,postfixLookupGroups:qt,orderSensitiveModifiers:`* ** after backdrop before details-content file first-letter first-line marker placeholder selection`},Jt=`line`in Error(),Yt=-1,Xt=-1,Zt=(e,t,n)=>{let r=0x811c9dc5;for(let i=t;i<n;i++)r=Math.imul(r^e.charCodeAt(i),16777619);return r},Qt=(e,t,n)=>{let r=n-t,i=Math.imul(r,0x9e3779b1)^e.charCodeAt(t);if(r>3){let a=r>>2,o=r>>1;i=Math.imul(i^e.charCodeAt(t+1)<<8^e.charCodeAt(t+2)<<16^e.charCodeAt(t+a),0x85ebca6b),i=Math.imul(i^e.charCodeAt(t+o)<<8^e.charCodeAt(t+o+a)<<16^e.charCodeAt(n-3),0xc2b2ae35),i^=e.charCodeAt(n-2)<<8^e.charCodeAt(n-1)<<16;for(let r=t+3,a=n-4;r<t+8&&r<a;r++,a--)i=Math.imul(i^e.charCodeAt(r)^e.charCodeAt(a)<<8,16777619)}return i^i>>>15},$t=(e,t,n={})=>{let{GROUP_COUNT:r,edgeStart:i,labelStart:a,labelText:o,edgeTarget:s,nodeGroup:c,nodeVlist:l,vlistPat:u,vlistOps:d,vlistRef:f,vlistGroup:p,litAnchor:m,litGroup:h,litPool:g,poolOffsets:_,poolText:v,adjGid:y,adjStart:b,adjTgt:ee,patGid:x,patTgt:S,postfixLookupGroups:te,customValidatorNames:C,orderSensitiveModifiers:w}=e,T=new Int32Array(r).fill(-1);for(let e=0;e<y.length;e++)T[y[e]]=e;let E=0;for(let e=0;e+1<b.length;e++){let t=b[e+1]-b[e];t>E&&(E=t)}let ne=32;for(;ne<2*(1+E+x.length);)ne<<=1;let D=new Int32Array(f.length+1);for(let e=0;e<f.length;e++)D[e+1]=D[e]+u[f[e]+1]-u[f[e]];let re=new Uint8Array(r);for(let e=0;e<te.length;e++)re[te[e]]=1;let ie=i.length-1,ae=new Uint8Array(ie),O=0,k=!0;for(let e=0;e<m.length;e++){ae[m[e]]=1;let t=_[g[e]*2+1];t>O&&(O=t);let n=v.charCodeAt(_[g[e]*2]);(n===91||n===40)&&(k=!1)}let oe=1;for(;oe<m.length*2;)oe<<=1;let se=new Int32Array(oe).fill(-1);for(let e=0;e<m.length;e++){let t=_[g[e]*2],n=(Zt(v,t,t+_[g[e]*2+1])^Math.imul(m[e],0x9e3779b1)|0)&oe-1;for(;se[n]!==-1;)n=n+1&oe-1;se[n]=e}let ce=(e,t,n,r)=>{let i=(Zt(t,n,r)^Math.imul(e,0x9e3779b1)|0)&oe-1,a=r-n;for(;;){let r=se[i];if(r===-1)return-1;if(m[r]===e&&_[g[r]*2+1]===a){let e=_[g[r]*2],i=!0;for(let r=0;r<a;r++)if(v.charCodeAt(e+r)!==t.charCodeAt(n+r)){i=!1;break}if(i)return h[r]}i=i+1&oe-1}},le=n.cacheSize??8192,A=n.prefix??e.prefix??``,ue=A===``?``:A+`:`,de=ue.length,fe=(C??[]).map(e=>{let n=t&&t[e];if(!n)throw Error(`cn: missing validator `+e);return n}),pe=/\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,me=/^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,he=/^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,ge=/^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,_e=0,ve=-1,ye=-1,j=-1,M=-1,be=e=>e>=97&&e<=122||e>=65&&e<=90||e>=48&&e<=57||e===95,xe=e=>/\s/.test(String.fromCharCode(e)),Se=(e,t,n)=>{if(_e=0,ve=-1,n-t<3)return;let r=e.charCodeAt(t),i=e.charCodeAt(n-1);if(r===91&&i===93)_e=1;else if(r===40&&i===41)_e=2;else return;j=t+1,M=n-1;let a=t+1;if(be(e.charCodeAt(a))){for(a++;a<n-1;){let t=e.charCodeAt(a);if(!be(t)&&t!==45)break;a++}a<n-2&&e.charCodeAt(a)===58&&(ve=t+1,ye=a,j=a+1)}},Ce=(e,t,n,r)=>{if(n-t!==r.length)return!1;for(let n=0;n<r.length;n++)if(e.charCodeAt(t+n)!==r.charCodeAt(n))return!1;return!0},we=/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,N=/^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,Te=e=>!!e&&!Number.isNaN(Number(e)),Ee=(e,t,n)=>{if(n-t<11||!Ce(e,t,t+10,`@container`))return!1;if(e.charCodeAt(t+10)===47)return n-t>=12;let r=e.charCodeAt(t+11);return r===115&&n-t>=17&&Ce(e,t+10,t+16,`-size/`)||r===110&&n-t>=19&&Ce(e,t+10,t+18,`-normal/`)},De=[1,1,1,1,1,1,1,1,2,2,2,2,2,2,2],Oe=`length|number|number weight|family-name|position percentage|length size bg-size|image url|shadow|length|family-name|position percentage|length size bg-size|image url|shadow|number weight`.split(`|`).map(e=>e.split(` `)),ke=[2,3,1,0,0,0,4,5,0,0,0,0,0,1,1],Ae=(e,t,n,r)=>{if(e>=10){if(e>=25)return fe[e-25](t.slice(n,r));let i=e-10;if(_e!==De[i])return!1;if(ve>=0){for(let e of Oe[i])if(Ce(t,ve,ye,e))return!0;return!1}switch(ke[i]){case 0:return!1;case 1:return!0;case 2:{let e=t.slice(j,M);return pe.test(e)&&!me.test(e)}case 3:return Te(t.slice(j,M));case 4:return ge.test(t.slice(j,M));default:return he.test(t.slice(j,M))}}switch(e){case 0:return!0;case 1:return _e===0;case 2:return _e===1;case 3:return _e===2;case 4:return we.test(t.slice(n,r));case 5:return Te(t.slice(n,r));case 6:{let e=t.slice(n,r);return!!e&&Number.isInteger(Number(e))}case 7:return r>n&&t.charCodeAt(r-1)===37&&Te(t.slice(n,r-1));case 8:return N.test(t.slice(n,r));default:return Ee(t,n,r)}},je=new Set(typeof w==`string`?w.split(` `):w),Me=(e,t,n,r,i,a)=>{let o=Zt(t,n,r)^(i?0x9e3779b9:0),s=e.get(o);if(s!==void 0)e:for(let e=0;e<s.length;e++){let a=s[e];if(a.imp===i&&a.k.length===r-n){for(let e=0;e<a.k.length;e++)if(a.k.charCodeAt(e)!==t.charCodeAt(n+e))continue e;return a.id}}else e.set(o,s=[]);let c=t.slice(n,r),l=a(c);return s.push({k:c,imp:i,id:l}),l},Ne=new Map,Pe=new Map,Fe=2,Ie=4096,Le=(e,t)=>{let n=[],r=0,i=0,a=0;for(let t=0;t<e.length;t++){let o=e.charCodeAt(t);r===0&&i===0&&o===58?(n.push(e.slice(a,t)),a=t+1):o===91?r++:o===93?r--:o===40?i++:o===41&&i--}n.push(e.slice(a));let o=n[0];if(n.length>1){let e=[],t=[];for(let r of n)r.charCodeAt(0)===91||je.has(r)?(t.length&&(e.push(...t.sort()),t=[]),e.push(r)):t.push(r);t.length&&e.push(...t.sort()),o=e.join(`:`)}let s=t?o+` !`:o,c=Pe.get(s);return c===void 0&&Pe.set(s,c=Fe++),c},Re=new Map,ze=r,Be=r+4096,Ve=()=>ze++,He=2097152,Ue=8192,We=new Int32Array(Ue),P=Array(Ue).fill(null),Ge=new Int32Array(Ue),Ke=new Int32Array(Ue),qe=new Uint8Array(Ue),Je=0,Ye=(e,t,n,r,i,a,o,s)=>{let c=e;if(P[e]!==null){if(P[e|1]===null)c=e|1;else if(!(Je++&3))c=e|Je>>2&1;else return}P[c]=t.slice(n,r),We[c]=i,Ge[c]=a,Ke[c]=o,qe[c]=s},Xe=()=>P.fill(null),Ze=256,Qe=[new Int32Array(Ze),new Int32Array(Ze),new Int32Array(Ze),new Int32Array(Ze)],[$e,et,tt,F]=Qe,nt=new Uint8Array(Ze),rt=new Uint8Array(Ze),it=()=>{Ze*=2,Qe=Qe.map(e=>{let t=new Int32Array(Ze);return t.set(e),t}),[$e,et,tt,F]=Qe;let e=new Uint8Array(Ze);e.set(nt),nt=e,rt=new Uint8Array(Ze)},at=64,ot=new Int32Array(at),st=new Int32Array(at),ct=new Int32Array(r),lt=2048,ut=21,dt=new Float64Array(lt),ft=new Int32Array(lt),pt=0,mt=(e,t)=>{if(e===0&&t<r)return ct[t]===pt?1:(ct[t]=pt,0);let n=e*2097152+t+1,i=Math.imul(n,0x9e3779b1)>>>ut;for(;ft[i]===pt;){if(dt[i]===n)return 1;i=i+1&lt-1}return dt[i]=n,ft[i]=pt,0},ht=(e,t,n,r,i)=>{if(n-t>=2&&e.charCodeAt(t)===91&&e.charCodeAt(n-1)===93){let r=-1;for(let i=t+1;i<n-1;i++)if(e.charCodeAt(i)===58){r=i;break}return r===-1||r===t+1?Yt:Me(Re,e,t+1,r,0,Ve)}if(r>=0&&c[r]>=0)return c[r];for(let t=i-1;t>=0;t--){let r=st[t];if(r>n)continue;let i=ot[t],a=n-r;if(ae[i]===1&&a>0&&a<=O){let t=e.charCodeAt(r);if(k===!1||t!==91&&t!==40){let t=ce(i,e,r,n);if(t>=0)return t}}let o=l[i];if(o<0)continue;let s=f[o],c=u[s],m=u[s+1];if(c===m)continue;Se(e,r,n);let h=D[o]-c;for(let t=c;t<m;t++)if(Ae(d[t],e,r,n))return p[h+t]}return Yt},gt=e=>{let t=e.length,n=0,c=0,u=!1;(Fe>Ie||Ne.size>Ie)&&(Ne=new Map,Pe=new Map,Fe=2,Xe()),ze>Be&&(Re=new Map,ze=r,Xe());let d=0;for(;d<t;){let f=e.charCodeAt(d);if(f===32||f>=9&&f<=13||f>=160&&xe(f)){f!==32&&(u=!0),d++;continue}let p=d,m=0;for(;d<t;){if(f=e.charCodeAt(d),f<=32){if(f===32)break;if(f>=9&&f<=13){u=!0;break}}else if(f>=160&&xe(f)){u=!0;break}m=Math.imul(m^f,16777619),d++}let h=d,g=h-p;n===Ze&&it();let _=n++;$e[_]=p,et[_]=h,c+=g,m^=Math.imul(g,0x9e3779b1);let v=m^m>>>15,y=v&8190;{let t=-1;if(We[y]===v&&P[y]!==null&&P[y].length===g?t=y:We[y|1]===v&&P[y|1]!==null&&P[y|1].length===g&&(t=y|1),t>=0){let n=P[t],r=!0;for(let t=0;t<g;t++)if(n.charCodeAt(t)!==e.charCodeAt(p+t)){r=!1;break}if(r){tt[_]=Ge[t],F[_]=Ke[t],nt[_]=qe[t];continue}}}let b=p;if(de!==0){if(h-p<=de||!e.startsWith(ue,p)){tt[_]=Yt,Ye(y,e,p,h,v,Yt,0,0);continue}b=p+de}let ee=0,x=0,S=-1,te=-1;for(let t=b;t<h;t++){let n=e.charCodeAt(t);if(ee===0&&x===0){if(n===58){S=t;continue}if(n===47){te=t;continue}}n===91?ee++:n===93?ee--:n===40?x++:n===41&&x--}let C=S>=b?S+1:b,w=C,T=h,E=!1,ne=0;T>w&&e.charCodeAt(T-1)===33?(E=!0,T--):T>w&&e.charCodeAt(w)===33&&(E=!0,w++,ne=1);let D=-1;te>C&&(D=te+ne,D>=T&&(D=-1));let ie=w;T-w>1&&e.charCodeAt(w)===45&&(ie=w+1);let O=0,k=0,oe=0,se=-1,ce=0;(l[0]>=0||ae[0]===1)&&(ot[0]=0,st[0]=ie,ce=1);let le=Xt,A=0;for(let t=ie;t<T;t++)if(t===D&&(le=k<oe?Xt:O,A=ce),O!==Xt){let n=e.charCodeAt(t),r=-1;if(k<oe)o.charCodeAt(k)===n?(k++,k===oe&&(r=O=se)):O=Xt;else{let e=i[O],t=i[O+1],c=Xt;for(let i=e;i<t;i++){let e=a[i];if(o.charCodeAt(e)===n){a[i+1]-e===1?r=c=s[i]:(k=e+1,oe=a[i+1],se=s[i],c=O);break}}O=c}if(r>=0&&(l[r]>=0||ae[r]===1)&&t+1<T&&e.charCodeAt(t+1)===45){if(ce===at){at*=2;let e=new Int32Array(at);e.set(ot),ot=e;let t=new Int32Array(at);t.set(st),st=t}ot[ce]=r,st[ce]=t+2,ce++}}D===T&&(le=k<oe?Xt:O,A=ce);let fe=k<oe?Xt:O,pe,me=!1;if(D>=0){if(me=!0,pe=ht(e,w,D,le,A),pe!==Yt&&pe<r&&re[pe]){let t=ht(e,w,T,fe,ce);t!==Yt&&t!==pe&&(pe=t,me=!1)}else pe===Yt&&(pe=ht(e,w,T,fe,ce),me=!1)}else pe=ht(e,w,T,fe,ce);let he=0,ge=0;pe===Yt?tt[_]=Yt:(ge=+!!me,he=b>=S?+!!E:Me(Ne,e,b,S,+!!E,e=>Le(e,E)),tt[_]=pe,nt[_]=ge,F[_]=he),Ye(y,e,p,h,v,pe,he,ge)}if(n===0)return``;if(n===1)return $e[0]===0&&et[0]===t?e:e.slice($e[0],et[0]);if(n*ne>lt){for(;n*ne>lt;)lt<<=1,ut--;dt=new Float64Array(lt),ft=new Int32Array(lt)}if(Fe>=He||ze>=He)throw Error(`cn: too many distinct classes in one merge`);pt=pt+1|0,pt===0&&(ct.fill(0),ft.fill(0),pt=1);let f=!1;for(let e=n-1;e>=0;e--){let t=tt[e];if(t===Yt){rt[e]=1;continue}let n=F[e];if(mt(n,t)===1)rt[e]=0,f=!0;else if(rt[e]=1,t<r){let r=T[t];if(r>=0)for(let e=b[r];e<b[r+1];e++)mt(n,ee[e]);if(nt[e]&1)for(let e=0;e<x.length;e++)x[e]===t&&mt(n,S[e])}}if(!f&&!u&&t===c+n-1)return e;let p=``,m=0;for(;m<n;){if(!rt[m]){m++;continue}let t=$e[m],r=et[m],i=m+1;for(;i<n&&rt[i]&&$e[i]===r+1&&e.charCodeAt(r)===32;)r=et[i],i++;p.length>0&&(p+=` `),p+=e.slice(t,r),m=i}return p},_t=16384,vt=new Int32Array(_t*2),yt=0,bt=1,xt=Object.create(null),St=Object.create(null),Ct=new Map,wt=new Map,I=0,Tt=0,Et=()=>{yt^=_t,bt=bt+1|0,Tt=0},Dt=e=>{let t=xt[e];if(t!==void 0)return t;let n=Qt(e,0,e.length),r=(n&16383)+yt,i=vt[r]===(n^bt)||vt[r^_t]===(n^bt-1);return i&&(t=St[e],t!==void 0)?(xt[e]=t,t):(t=gt(e),i?(xt[e]=t,++I>le&&(I=0,St=xt,xt=Object.create(null),Et())):(vt[r]=n^bt,++Tt>_t&&Et()),t)},Ot=e=>{let t=Ct.get(e);if(t!==void 0)return t;let n=Qt(e,0,e.length),r=(n&16383)+yt,i=vt[r]===(n^bt)||vt[r^_t]===(n^bt-1);return i&&(t=wt.get(e),t!==void 0)?(Ct.set(e,t),t):(t=gt(e),i?(Ct.set(e,t),++I>le&&(I=0,wt=Ct,Ct=new Map,Et())):(vt[r]=n^bt,++Tt>_t&&Et()),t)},kt=e=>{let t=Qt(e,0,e.length),n=(t&16383)+yt;return vt[n]===(t^bt)||vt[n^_t]===(t^bt-1)||(vt[n]=t^bt,++Tt>_t&&Et(),!1)},At=le===0?gt:Jt?e=>{let t=Ct.get(e);return t===void 0?Ot(e):t}:Dt;return{merge:function(){return arguments.length===1&&typeof arguments[0]==`string`?At(arguments[0]):At(nn.apply(null,arguments))},mergeString:At,seenBefore:le===0?()=>!1:kt,mergeUncached:gt}},en=(e,t)=>{if(!e)return``;if(typeof e==`string`)return e;let n=``;if(typeof e.length==`number`&&(!t||Array.isArray(e))){let r=e;for(let e=0;e<r.length;e++){let i=r[e];if(!i)continue;let a=typeof i==`string`?i:en(i,t);a&&(n&&(n+=` `),n+=a)}return n}if(t){if(typeof e==`number`)return``+e;if(typeof e==`object`)for(let t in e)e[t]&&(n&&(n+=` `),n+=t)}return n},tn=(e,t)=>{let n=``;for(let r=0;r<e.length;r++){let i=e[r];if(!i)continue;let a=typeof i==`string`?i:en(i,t);a&&(n&&(n+=` `),n+=a)}return n},nn=function(){return tn(arguments,!1)},rn=256,an=16,on=1024,sn=4096,cn=(e,t)=>{let n=t===void 0?()=>!0:t.seenBefore,r=t===void 0?e:t.mergeUncached,i=new Map,a=new Map,o=0,s=null,c=null,l=[],u=[],d=0,f=(t,n,r)=>{c===null&&(c=Array(sn).fill(``),l=Array(sn).fill(``),u=Array(sn).fill(``));let i=Qt(t,0,t.length)&4094;if(c[i]===t&&l[i]===n)return u[i];if(c[i|1]===t&&l[i|1]===n)return u[i|1];let a=e(r?n+` `+t:t),o=c[i]===``?i:i|(c[i|1]===``?1:d++&1);return c[o]=t,l[o]=n,u[o]=a,a},p=(e,t,n,r)=>{let i=0;if(t){if(t!==e.a0)return!1;i=1}if(n){if(n!==(i===0?e.a0:e.a1))return!1;i++}if(r){if(r!==(i===0?e.a0:i===1?e.a1:e.a2))return!1;i++}return i===e.t},m=(e,t)=>{let n=e.a,r=0;for(let e=0;e<t.length;e++){let i=t[e];if(i){if(i!==n[r])return!1;r++}}return r===e.t},h=(t,c)=>{let l=t.length,u=s===null?null:s.n;if(!c){if(u!==null&&m(u,t))return s=u,u.r;if(s!==null&&s!==u&&m(s,t))return s.r}let d=``,p=-1,h=0,g=!1;for(let e=0;e<l;e++){let n=t[e];if(n){if(typeof n!=`string`){if(n=t[e]=en(n,!0),!n)continue;g=!0}p<0&&(d=n,p=e),h++}}if(h===0)return``;if(h===1)return e(d);if(g){if(u!==null&&m(u,t))return s=u,u.r;if(s!==null&&s!==u&&m(s,t))return s.r}let _=i.get(d);_===void 0&&(_=a.get(d),_!==void 0&&i.set(d,_));let v=null;if(_!==void 0){if(_.skip>0){_.skip--,s=null;let e=d;for(let n=p+1;n<l;n++){let r=t[n];r&&(e+=` `+r)}return f(e,``,!1)}let e=_.e;e:for(let n=0;n<e.length;n++){let r=e[n];if(r.t!==h)continue;let i=r.a,a=1;for(let e=p+1;e<l;e++){let n=t[e];if(n&&n!==i[a++])continue e}v=r;break}v!==null&&(_.miss=0)}if(v===null){let s=d,c=[d];for(let e=p+1;e<l;e++){let n=t[e];n&&(s+=` `+n,c.push(n))}if(!n(s))return r(s);v={r:e(s),t:c.length,a0:c[0],a1:c[1],a2:c[2]??``,a:c,n:null},_===void 0?i.set(d,_={e:[],miss:0,skip:0,at:0}):++_.miss>an&&(_.miss=an,_.skip=on,_.e.length=0,_.at=0);let u=_.e;u.length<rn?u.push(v):(u[_.at]=v,_.at=_.at+1&255),++o>1e3&&(o=0,a=i,i=new Map)}return s!==null&&s!==v&&(s.n=v),s=v,v.r},g=t=>Array.isArray(t)?h(t.slice(),!1):e(en(t,!0));return function(t,n,r){let a=arguments.length;if((a|1)==3){let e=s;if(e!==null){let i=e.n;if(i!==null&&p(i,t,n,r))return s=i,i.r;if(e!==i&&p(e,t,n,r))return e.r}if(a===2&&typeof n==`string`&&n!==``){let e=i.get(t);if(e!==void 0&&e.skip>0)return e.skip--,s=null,f(n,t,!0)}return h([t,n,r],!0)}if(a===1)return typeof t==`string`?e(t):g(t);let o=s;if(o!==null){let e=o.n;if(e!==null){let t=e.a,n=0,r=!0;for(let e=0;e<a;e++){let i=arguments[e];if(i){if(i!==t[n]){r=!1;break}n++}}if(r&&n===e.t)return s=e,e.r}if(o!==e){let e=o.a,t=0,n=!0;for(let r=0;r<a;r++){let i=arguments[r];if(i){if(i!==e[t]){n=!1;break}t++}}if(n&&t===o.t)return o.r}}let c=[];for(let e=0;e<a;e++)c.push(arguments[e]);return h(c,!0)}},ln=$t(L),un=cn(ln.mergeString,ln);ln.merge;var dn=_t(`group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,{variants:{variant:{default:`bg-primary text-primary-foreground hover:bg-primary-hover`,outline:`border-input bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground`,secondary:`bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground`,ghost:`hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50`,destructive:`bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40`,link:`text-primary underline-offset-4 hover:underline`},size:{default:`min-h-11 gap-2 px-4 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2`,xs:`h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3`,sm:`h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&_svg:not([class*='size-'])]:size-3.5`,lg:`min-h-12 gap-2 px-4 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2`,icon:`size-8`,"icon-xs":`size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3`,"icon-sm":`size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg`,"icon-lg":`size-9`}},defaultVariants:{variant:`default`,size:`default`}});function fn({className:e,variant:t=`default`,size:n=`default`,...r}){return(0,b.jsx)(ft,{"data-slot":`button`,className:un(dn({variant:t,size:n,className:e})),...r})}var pn=class extends _.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}render(){return this.state.failed?(0,b.jsxs)(`div`,{role:`alert`,className:`learning-figure-fallback`,children:[(0,b.jsx)(`p`,{children:`לא ניתן לטעון את תוכן הקריאה. אפשר לרענן את העמוד ולנסות שוב; נתוני ההתקדמות לא נמחקים.`}),(0,b.jsx)(fn,{variant:`outline`,onClick:()=>window.location.reload(),children:`רענון העמוד`})]}):this.props.children}},mn={clipPath:`inset(50%)`,overflow:`hidden`,whiteSpace:`nowrap`,border:0,padding:0,width:1,height:1,margin:-1},hn={...mn,position:`fixed`,margin:0,top:0,left:0};({...mn});function gn(e){return Array.isArray(e)?e.map(e=>gn(e)).join(`,`):e==null?``:String(e)}var _n=new Map;function vn(e,t){let n=JSON.stringify({locale:gn(e),options:t}),r=_n.get(n);if(r)return r;let i=new Intl.NumberFormat(e,t);return _n.set(n,i),i}function yn(e,t,n){return e==null?``:vn(t,n).format(e)}function bn(e,t=-(2**53-1),n=2**53-1){return Math.max(t,Math.min(e,n))}function xn(e,t,n){return(e-t)*100/(n-t)}var Sn=_.createContext(void 0);function Cn(){let e=_.useContext(Sn);if(e===void 0)throw Error(Be(51));return e}var wn=`data-complete`,Tn=`data-indeterminate`,En=`data-progressing`,Dn={status(e){return e===`progressing`?{[En]:``}:e===`complete`?{[wn]:``}:e===`indeterminate`?{[Tn]:``}:null}},On=_.forwardRef(function(e,t){let{format:n,getAriaValueText:r,locale:i,max:a=100,min:o=0,value:s,render:c,className:l,children:u,style:d,...f}=e,[p,m]=_.useState(),h=`indeterminate`,g=null,v=null,y=``,ee=`indeterminate progress`;if(s!=null&&Number.isFinite(s)){let e=xn(s,o,a);g=bn(Number.isNaN(e)?0:e,0,100),v=bn(s,o,a),h=v===a?`complete`:`progressing`,y=n?yn(v,i,n):yn(g/100,i,{style:`percent`}),ee=y}let x=_.useMemo(()=>({status:h}),[h]),S={"aria-labelledby":p,"aria-valuemax":a,"aria-valuemin":o,"aria-valuenow":v??void 0,"aria-valuetext":r?r(y,s):ee,role:`progressbar`,children:(0,b.jsxs)(_.Fragment,{children:[u,(0,b.jsx)(`span`,{role:`presentation`,style:hn,children:`x`})]})},te=_.useMemo(()=>({formattedValue:y,percentageValue:g,setLabelId:m,state:x,value:s}),[y,g,m,x,s]),C=at(`div`,e,{state:x,ref:t,props:[S,f],stateAttributesMapping:Dn});return(0,b.jsx)(Sn.Provider,{value:te,children:C})}),kn=_.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{state:o}=Cn();return at(`div`,e,{state:o,ref:t,props:a,stateAttributesMapping:Dn})}),An=_.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{percentageValue:o,state:s}=Cn();return at(`div`,e,{state:s,ref:t,props:[{style:o==null?{}:{insetInlineStart:0,height:`inherit`,width:`${o}%`}},a],stateAttributesMapping:Dn})});function jn({className:e,children:t,value:n,...r}){return(0,b.jsxs)(On,{value:n,"data-slot":`progress`,className:un(`flex flex-wrap gap-3`,e),...r,children:[t,(0,b.jsx)(Mn,{children:(0,b.jsx)(Nn,{})})]})}function Mn({className:e,...t}){return(0,b.jsx)(kn,{className:un(`relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted`,e),"data-slot":`progress-track`,...t})}function Nn({className:e,...t}){return(0,b.jsx)(An,{"data-slot":`progress-indicator`,className:un(`h-full bg-primary transition-all`,e),...t})}var Pn=e=>`#`+e.route,Fn=[`מקצוע, מעבר מגרפיקה, אבחון, Figma בסיס`,`Visual craft ו-Figma גמיש`,`דפוסי ממשק, אינטראקציה, נגישות וכתיבה`,`מחקר, סינתזה והגדרת בעיה`,`IA, flows, חלופות ואבטיפוס`,`Design Systems, רכיבים וטוקנים`,`חשיבה מערכתית וישויות, הרשאות וסטטוסים`,`Data UX וממשקים מורכבים`,`פרויקט מסכם, בדיקות ומסירה`],In=e=>e.unit.slice(0,3),Ln=e=>e===`M01`?`יסודות UX/UI ועיצוב מוצר`:e===`M02`?`עיצוב חזותי ו-Figma לפריסה גמישה`:`UI ועיצוב אינטראקציה`,Rn=e=>[...new Set(e.map(In))],zn=(e,t)=>e?.filter(e=>t.some(t=>t.route===e)).length??null,Bn=[`אבחון וכניסה להכשרה`,`מגרפיקה לחשיבה מוצרית`,`Figma מהבסיס`,`תפיסה ושימושיות`];function Vn({done:e,total:t,label:n=`תחנות ליבה שסומנו כהושלמו`}){return e===null||t===0?(0,b.jsx)(`p`,{className:`pex-muted`,children:`התקדמות לא זמינה כרגע`}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`div`,{className:`pex-count`,children:[(0,b.jsx)(`span`,{children:n}),(0,b.jsx)(`b`,{children:(0,b.jsxs)(`bdi`,{dir:`ltr`,children:[e,`/`,t]})})]}),(0,b.jsx)(jn,{className:`pex-progress`,value:e/t*100,"aria-label":n})]})}function Hn(){let[e,t]=(0,_.useState)(!1);return(0,b.jsxs)(`div`,{className:`pex-canvas-wrap`,children:[(0,b.jsxs)(`div`,{className:`pex-canvas`,"data-aligned":e,"aria-hidden":`true`,children:[(0,b.jsx)(`div`,{className:`pex-canvas-grid`}),(0,b.jsxs)(`div`,{className:`pex-canvas-window`,children:[(0,b.jsxs)(`div`,{className:`pex-window-top`,children:[(0,b.jsx)(`i`,{}),(0,b.jsx)(`i`,{}),(0,b.jsx)(`i`,{})]}),(0,b.jsxs)(`div`,{className:`pex-window-body`,children:[(0,b.jsxs)(`div`,{className:`pex-canvas-block`,children:[(0,b.jsx)(`span`,{}),(0,b.jsx)(`span`,{}),(0,b.jsx)(`span`,{})]}),(0,b.jsxs)(`div`,{className:`pex-canvas-photo`,children:[(0,b.jsx)(`div`,{}),(0,b.jsx)(`div`,{})]}),(0,b.jsx)(`div`,{className:`pex-canvas-pill`}),(0,b.jsx)(`div`,{className:`pex-canvas-line`})]})]}),(0,b.jsx)(`div`,{className:`pex-canvas-orbit`}),(0,b.jsx)(`div`,{className:`pex-canvas-spark`,children:`✳`}),(0,b.jsx)(`span`,{className:`pex-canvas-cursor`,children:(0,b.jsx)(C,{size:18})})]}),(0,b.jsxs)(`button`,{className:`pex-art-toggle`,type:`button`,onClick:()=>t(e=>!e),"aria-pressed":e,children:[(0,b.jsx)(O,{size:17,"aria-hidden":!0}),e?`להחזיר את הפריסה`:`נסו ליישר את האלמנטים`]}),(0,b.jsx)(`span`,{className:`sr-only`,role:`status`,children:e?`האלמנטים מיושרים לפי רשת`:`האלמנטים מפוזרים`})]})}function Un({units:e,stations:t,done:n,current:r}){return(0,b.jsx)(`ol`,{className:`pex-unit-line`,children:e.map((e,i)=>{let a=t.filter(t=>t.unit===e.unit),o=n?.filter(e=>a.some(t=>t.route===e)).length,s=o===a.length;return(0,b.jsx)(`li`,{"data-current":r?.unit===e.unit,"data-complete":s,children:(0,b.jsxs)(`a`,{href:Pn(e),children:[(0,b.jsx)(`span`,{className:`pex-node`,"aria-hidden":!0,children:s?(0,b.jsx)(E,{size:19}):i===2?(0,b.jsx)(O,{size:21}):i===3?(0,b.jsx)(ie,{size:21}):(0,b.jsx)(w,{size:21})}),(0,b.jsxs)(`span`,{className:`pex-node-label`,children:[(0,b.jsx)(`strong`,{children:e.unit.startsWith(`M01-`)?Bn[Number(e.unit.slice(-1))-1]??e.unitTitle:e.unitTitle}),(0,b.jsx)(`small`,{children:o===void 0?`מידע לא זמין`:s?`הושלמה`:r?.unit===e.unit?`במוקד הלמידה`:o?`${o} מתוך ${a.length} פעילויות`:`זמינה`})]})]})},e.unit)})})}function Wn({state:e,onSave:t}){let[n,r]=(0,_.useState)(!1),[i,a]=(0,_.useState)(e.goal),[o,s]=(0,_.useState)(``);return(0,_.useEffect)(()=>{a(e.goal),r(!1),s(``)},[e.scenario,e.goal]),(0,b.jsxs)(`div`,{className:`pex-goal`,children:[(0,b.jsxs)(`div`,{className:`pex-goal-head`,children:[(0,b.jsx)(`span`,{className:`pex-small-icon pex-goal-icon`,children:(0,b.jsx)(A,{size:22,"aria-hidden":!0})}),(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`h3`,{children:`היעד שלי השבוע`}),(0,b.jsx)(`p`,{className:`pex-muted`,children:`בקצב שמתאים לך`})]})]}),n?(0,b.jsxs)(`form`,{onSubmit:e=>{e.preventDefault(),t(i.trim())?r(!1):s(`לא ניתן לשמור כרגע.`)},children:[(0,b.jsx)(`label`,{className:`pex-muted`,htmlFor:`pex-goal`,children:`מה ארצה להשיג?`}),(0,b.jsx)(`input`,{id:`pex-goal`,value:i,maxLength:160,onChange:e=>a(e.target.value),placeholder:`למשל: לתרגל ניתוח ממשק`,autoFocus:!0}),(0,b.jsxs)(`div`,{className:`pex-inline-actions`,children:[(0,b.jsx)(fn,{type:`submit`,disabled:!i.trim(),children:`שמירה`}),(0,b.jsx)(fn,{variant:`ghost`,onClick:()=>r(!1),type:`button`,children:`ביטול`})]})]}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(`p`,{className:`pex-goal-text`,children:e.goal||`אפשר לבחור יעד קטן ומשמעותי ללמידה.`}),(0,b.jsxs)(`div`,{className:`pex-inline-actions`,children:[(0,b.jsxs)(fn,{variant:`outline`,onClick:()=>{a(e.goal),r(!0)},children:[(0,b.jsx)(se,{size:16,"aria-hidden":!0}),e.goal?`עריכת יעד`:`בחירת יעד`]}),e.goal&&(0,b.jsx)(fn,{variant:`ghost`,onClick:()=>{t(``)||s(`לא ניתן להסיר יעד כרגע.`)},children:`דילוג`})]})]}),o&&(0,b.jsx)(`p`,{role:`status`,children:o})]})}function Gn({state:e,done:t,stations:n,units:r,next:i,onGoal:a}){let o=e.scenario===`guest`,s=t===null,c=i,l=s?void 0:r.find(e=>e.unit===c?.unit),u=n.filter(e=>e.unit===l?.unit);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`div`,{className:`pex-home-intro`,children:[(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`h1`,{id:`main-heading`,tabIndex:-1,children:o?`ברוכים הבאים לסטודיו ללמידה`:s?`בואו נבחר מאיפה להמשיך`:`טוב לראות אותך!`}),(0,b.jsx)(`p`,{children:o?`הצעד הראשון במסע שלך לעיצוב מוצר.`:s?`אפשר לעיין בכל התוכן גם כשההתקדמות אינה זמינה.`:`עוד צעד קטן בדרך לחשיבה עיצובית.`})]}),(0,b.jsxs)(`span`,{className:`pex-home-module`,children:[(0,b.jsx)(ce,{size:18,"aria-hidden":!0}),`מסלול UX/UI ועיצוב מוצר`]})]}),(0,b.jsxs)(`div`,{className:`pex-next-card`,children:[(0,b.jsxs)(`div`,{className:`pex-next-content`,children:[(0,b.jsxs)(`span`,{className:`pex-context`,children:[(0,b.jsx)(`span`,{className:`pex-context-dot`}),o?`מתחילים כאן`:s?`בחירה חופשית`:c?`הצעד הבא שלך`:`כל המודולים הזמינים הושלמו`]}),(0,b.jsx)(`h2`,{children:s?`לא נמצאה התקדמות שניתן להציג`:c?.title??`כל תחנות הליבה סומנו כהושלמו`}),(0,b.jsx)(`p`,{children:s?`המסלול פתוח. בחרו יחידה או פעילות שחוזרים אליה.`:c?`${In(c)} · ${c.unitTitle} · ${c.slot===`practice`?`תרגול מעשי`:`שיעור`}`:`אפשר לחזור לתרגולים, לחזק נקודות ולבקש ביקורת מקצועית.`}),!s&&c&&!o&&(0,b.jsx)(`p`,{className:`pex-next-reason`,children:e.started===c.route?`הפעילות האחרונה שפתחת במכשיר הזה.`:`תחנת הליבה הבאה במסלול שטרם סומנה.`}),(0,b.jsxs)(`a`,{className:dn({className:`pex-primary`,size:`lg`}),href:s||!c?`#/path`:Pn(c),children:[s?`בחירת פעילות`:o?`מתחילים ללמוד`:c?`המשך למידה`:`חזרה למסלול`,(0,b.jsx)(te,{size:20,"aria-hidden":!0})]})]}),(0,b.jsx)(Hn,{})]}),(0,b.jsxs)(`div`,{className:`pex-home-lower`,children:[(0,b.jsxs)(`div`,{className:`pex-journey-summary`,children:[(0,b.jsxs)(`div`,{className:`pex-section-heading`,children:[(0,b.jsx)(`h2`,{children:`המסע שלך`}),(0,b.jsxs)(`a`,{href:`#/path`,children:[`למסלול המלא `,(0,b.jsx)(te,{size:16,"aria-hidden":!0})]})]}),(0,b.jsx)(`div`,{className:`pex-module-stack`,children:Rn(r).map(e=>{let i=r.filter(t=>In(t)===e),a=n.filter(t=>In(t)===e);return(0,b.jsxs)(`div`,{className:`pex-path-card`,children:[(0,b.jsxs)(`div`,{className:`pex-path-top`,children:[(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`span`,{className:`pex-muted`,dir:`ltr`,children:e}),(0,b.jsx)(`h3`,{children:Ln(e)})]}),(0,b.jsx)(`span`,{className:`pex-module-art`,"aria-hidden":!0,children:(0,b.jsx)(ce,{size:32})})]}),(0,b.jsx)(Vn,{done:zn(t,a),total:a.length}),(0,b.jsx)(Un,{units:i,stations:a,done:t,current:l}),l&&In(l)===e&&u.length>0&&(0,b.jsxs)(`p`,{className:`pex-path-note`,children:[l.unitTitle,`: `,t===null?`מידע לא זמין`:`${u.filter(e=>t.includes(e.route)).length} מתוך ${u.length} פעילויות סומנו`]})]},e)})})]}),(0,b.jsxs)(`div`,{className:`pex-side-stack`,children:[(0,b.jsx)(Wn,{state:e,onSave:a}),(0,b.jsxs)(`div`,{className:`pex-recognition`,children:[(0,b.jsx)(`span`,{className:`pex-small-icon pex-recognition-icon`,children:(0,b.jsx)(ue,{size:23,"aria-hidden":!0})}),(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`h3`,{children:`כל צעד בונה מיומנות`}),(0,b.jsx)(`p`,{className:`pex-muted`,children:`הישג מקצועי מבוסס על תוצר ומשוב, לא על כמות סימוני ההשלמה.`}),(0,b.jsxs)(`a`,{href:`#/progress`,children:[`ההתקדמות שלי `,(0,b.jsx)(te,{size:15,"aria-hidden":!0})]})]})]})]})]})]})}function Kn({units:e,stations:t,all:n,done:r,current:i}){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`div`,{className:`pex-page-heading`,children:[(0,b.jsx)(`h1`,{id:`main-heading`,tabIndex:-1,children:`מסלול הלמידה`}),(0,b.jsx)(`p`,{children:`מסע מקצועי בתשעה מודולים. אפשר לחזור לכל פעילות שזמינה.`})]}),(0,b.jsxs)(`div`,{className:`pex-journey-full`,children:[(0,b.jsx)(`div`,{className:`pex-module-stack`,children:Rn(e).map(a=>{let o=e.filter(e=>In(e)===a),s=t.filter(e=>In(e)===a);return(0,b.jsxs)(`div`,{className:`pex-active-module`,children:[(0,b.jsxs)(`div`,{className:`pex-module-header`,children:[(0,b.jsxs)(`div`,{children:[(0,b.jsxs)(`p`,{className:`pex-context`,children:[a,` · זמין ללמידה`]}),(0,b.jsx)(`h2`,{children:Ln(a)})]}),(0,b.jsx)(`span`,{className:`pex-module-art`,"aria-hidden":!0,children:(0,b.jsx)(ce,{size:36})})]}),(0,b.jsx)(Vn,{done:zn(r,s),total:s.length}),(0,b.jsx)(`div`,{className:`pex-unit-accordion`,children:o.map((e,a)=>{let o=t.filter(t=>t.unit===e.unit),s=r?.filter(e=>o.some(t=>t.route===e)).length;return(0,b.jsxs)(`details`,{open:i?.unit===e.unit,className:`pex-path-unit`,"data-current":i?.unit===e.unit,children:[(0,b.jsxs)(`summary`,{children:[(0,b.jsx)(`span`,{className:`pex-node`,"data-complete":s===o.length,"aria-hidden":!0,children:s===o.length?(0,b.jsx)(E,{}):(0,b.jsx)(w,{})}),(0,b.jsxs)(`span`,{children:[(0,b.jsx)(`strong`,{children:e.unitTitle}),(0,b.jsx)(`small`,{children:s===void 0?`התקדמות לא זמינה`:`${s} מתוך ${o.length} תחנות ליבה`})]}),(0,b.jsx)(ne,{className:`pex-disclosure-icon`,size:19,"aria-hidden":!0})]}),(0,b.jsxs)(`a`,{className:`pex-unit-entry`,href:Pn(e),children:[`פתיחת היחידה `,(0,b.jsx)(te,{size:16,"aria-hidden":!0})]}),(0,b.jsx)(`ol`,{children:n.filter(t=>t.unit===e.unit&&t!==e&&t.slot!==`comparison`).map(e=>(0,b.jsx)(`li`,{children:(0,b.jsxs)(`a`,{href:Pn(e),"data-next":i?.route===e.route,children:[(0,b.jsx)(`span`,{className:`pex-station-marker`,"data-done":r?.includes(e.route),"aria-hidden":!0,children:r?.includes(e.route)?(0,b.jsx)(E,{size:16}):e.slot===`practice`?(0,b.jsx)(se,{size:16}):(0,b.jsx)(w,{size:16})}),(0,b.jsx)(`span`,{children:e.title}),(0,b.jsx)(`small`,{children:r?.includes(e.route)?`הושלמה`:i?.route===e.route?`הצעד הבא`:t.some(t=>t.route===e.route)?`זמינה`:`חומר עזר`})]})},e.route))})]},e.unit)})})]},a)})}),(0,b.jsxs)(`div`,{className:`pex-future`,children:[(0,b.jsx)(`h2`,{children:`בהמשך המסע`}),Fn.slice(Rn(e).length).map((t,n)=>(0,b.jsxs)(`div`,{className:`pex-future-row`,children:[(0,b.jsx)(`span`,{className:`pex-future-node`,"aria-hidden":!0,children:String(n+Rn(e).length+1).padStart(2,`0`)}),(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`strong`,{children:t}),(0,b.jsx)(`small`,{children:`מתוכנן`})]})]},t))]})]})]})}function qn({state:e,done:t,units:n,stations:r,onGoal:i}){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`div`,{className:`pex-page-heading`,children:[(0,b.jsx)(`h1`,{id:`main-heading`,tabIndex:-1,children:`ההתקדמות שלי`}),(0,b.jsx)(`p`,{children:`מה למדתי, מה תרגלתי ומה עדיין כדאי לחזק.`})]}),(0,b.jsxs)(`div`,{className:`pex-progress-layout`,children:[(0,b.jsxs)(`div`,{className:`pex-progress-main`,children:[(0,b.jsxs)(`div`,{className:`pex-card pex-progress-overview`,children:[(0,b.jsxs)(`div`,{className:`pex-section-heading`,children:[(0,b.jsx)(`h2`,{children:`השלמת פעילויות`}),(0,b.jsx)(D,{size:26,"aria-hidden":!0})]}),(0,b.jsx)(Vn,{done:t?.length??null,total:r.length}),(0,b.jsx)(`p`,{className:`pex-muted`,children:`פעילויות הליבה במודולים הזמינים. הסימון הוא דיווח אישי, ולא הערכת יכולת.`}),Rn(n).map(e=>(0,b.jsxs)(`section`,{className:`pex-module-progress-group`,children:[(0,b.jsxs)(`h3`,{children:[e,` · `,Ln(e)]}),(0,b.jsx)(Vn,{done:zn(t,r.filter(t=>In(t)===e)),total:r.filter(t=>In(t)===e).length}),n.filter(t=>In(t)===e).map(e=>{let n=r.filter(t=>t.unit===e.unit);return(0,b.jsxs)(`div`,{className:`pex-unit-progress`,children:[(0,b.jsx)(`strong`,{children:e.unitTitle}),(0,b.jsx)(Vn,{done:t?.filter(e=>n.some(t=>t.route===e)).length??null,total:n.length,label:`תחנות ליבה`})]},e.unit)})]},e))]}),(0,b.jsxs)(`div`,{className:`pex-card pex-feedback`,children:[(0,b.jsx)(`h2`,{children:`משוב מקצועי`}),(0,b.jsxs)(`div`,{className:`pex-status`,children:[(0,b.jsx)(se,{size:20,"aria-hidden":!0}),(0,b.jsx)(`strong`,{children:`לא מנוהל באתר`})]}),(0,b.jsx)(`p`,{className:`pex-muted`,children:`משוב על תוצרים מתקבל בנפרד מהאתר. סימון השלמה אינו משוב.`})]}),(0,b.jsxs)(`div`,{className:`pex-card`,children:[(0,b.jsx)(`h2`,{children:`יכולת מקצועית`}),(0,b.jsxs)(`p`,{className:`pex-status`,children:[(0,b.jsx)(re,{size:20,"aria-hidden":!0}),(0,b.jsx)(`strong`,{children:`לא מנוהלת באתר`})]}),(0,b.jsx)(`p`,{className:`pex-muted`,children:`הערכת יכולת דורשת ראיה מקצועית מתאימה. האתר אינו מעניק ציונים או מסמיך מעצבים.`})]})]}),(0,b.jsxs)(`aside`,{className:`pex-side-stack`,children:[(0,b.jsx)(Wn,{state:e,onSave:i}),(0,b.jsxs)(`div`,{className:`pex-recognition pex-recognition-large`,children:[(0,b.jsx)(`span`,{className:`pex-small-icon pex-recognition-icon`,children:(0,b.jsx)(ue,{size:28,"aria-hidden":!0})}),(0,b.jsx)(`h3`,{children:`הישג מקצועי`}),(0,b.jsx)(`p`,{children:`הישגים מקצועיים`}),(0,b.jsx)(`p`,{className:`pex-muted`,children:`עדיין אין תיעוד הישגים באתר. אפשר לשמור תוצרים ולדון בהם עם החונכת.`})]})]})]})]})}function Jn({station:e,done:t,total:n,unitDone:r,allDone:i,next:a,onDismiss:o,onNavigate:s,onUndo:c}){let l=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let e=l.current;return e&&!e.open&&e.showModal(),()=>{e?.open&&e.close()}},[]),(0,b.jsxs)(`dialog`,{className:`pex-completion`,ref:l,onCancel:e=>{e.preventDefault(),o()},"aria-labelledby":`pex-completion-title`,children:[(0,b.jsxs)(`div`,{className:`pex-completion-art`,"aria-hidden":!0,children:[(0,b.jsx)(`span`,{}),(0,b.jsx)(`span`,{}),(0,b.jsx)(`span`,{}),(0,b.jsx)(`div`,{children:(0,b.jsx)(E,{size:48,stroke:2.6})})]}),(0,b.jsx)(`h2`,{id:`pex-completion-title`,children:i?`הגעת לסיום המודול!`:r?`יחידה שלמה מאחוריך!`:`עוד צעד קדימה!`}),(0,b.jsxs)(`p`,{children:[e.title,` — סומן כהושלם.`]}),(0,b.jsx)(Vn,{done:t,total:n}),(0,b.jsx)(`p`,{className:`pex-muted`,children:`ההשלמה נשמרה בדפדפן הזה. היא אינה הערכת כשירות.`}),r&&(0,b.jsx)(`p`,{className:`pex-reflection`,children:`רגע להסתכל אחורה: מה הבנת טוב יותר? באיזו נקודה תרצה להתנסות שוב?`}),a&&(0,b.jsxs)(`p`,{className:`pex-next-caption`,children:[`הצעד הבא: `,a.title]}),(0,b.jsxs)(`a`,{className:dn({className:`pex-primary`,size:`lg`}),href:a?Pn(a):`#/path`,onClick:s,children:[a?`לפעילות הבאה`:`חזרה למסלול`,(0,b.jsx)(te,{size:18,"aria-hidden":!0})]}),(0,b.jsxs)(`div`,{className:`pex-inline-actions`,children:[(0,b.jsx)(fn,{variant:`ghost`,onClick:o,children:`חזרה לשיעור`}),(0,b.jsx)(fn,{variant:`ghost`,onClick:c,children:`ביטול סימון`})]})]})}var Yn=`design-academy:m01-learner:65a8449-a216c5f6`,Xn=`design-academy:m01-learner:pex-v2:prefs`,Zn=`design-academy:m02-learner:v1`,Qn=`design-academy:learner:m01-m02:resume:v1`,$n=`design-academy:m03-learner:v1`,er=e=>e.startsWith(`/path/entry/m02-`),tr=e=>e.startsWith(`/path/entry/m03-`),nr=e=>tr(e)?3:er(e)?2:1,rr=(e,t)=>e.filter(e=>nr(e)===t);function ir(e,t){try{let n=localStorage.getItem(e);if(n===null)return[];let r=JSON.parse(n);return!Array.isArray(r)||r.some(e=>typeof e!=`string`||!t.includes(e))||new Set(r).size!==r.length?null:r}catch{return null}}function ar(e){let t=ir(Yn,rr(e,1)),n=ir(Zn,rr(e,2)),r=ir($n,rr(e,3));return t===null||n===null||r===null?null:[...t,...n,...r]}function or(e){try{let t=localStorage.getItem(Xn);if(t===null)return{goal:``,started:null};let n=JSON.parse(t);return typeof n.goal!=`string`||n.goal.length>160||!(n.started===null||rr(e,1).includes(n.started))?null:n}catch{return null}}function sr(e,t=Qn){try{let n=localStorage.getItem(t);if(n===null)return null;let r=JSON.parse(n);return typeof r==`string`&&e.includes(r)?r:null}catch{return null}}function cr(e){let t=ar(e),n=or(e),r=sr(rr(e,3),`design-academy:learner:m01-m02-m03:resume:v1`)??sr(e.filter(e=>!tr(e)))??n?.started??null;return{scenario:t===null?`unknown`:t.length||r||n?.goal?`returning`:`guest`,done:t,goal:n?.goal??``,started:r}}function lr(e,t){try{let n=JSON.stringify(t);return localStorage.setItem(e,n),localStorage.getItem(e)===n}catch{return!1}}function ur(e,t,n){if(ar(e)===null||!e.includes(t))return!1;let r=tr(t)?$n:er(t)?Zn:Yn,i=ir(r,rr(e,nr(t)));return i!==null&&lr(r,n?[...new Set([...i,t])]:i.filter(e=>e!==t))}function dr(e,t){let n=or(e);if(n===null)return!1;if(t.started!==void 0){if(t.started!==null&&!e.includes(t.started))return!1;if(t.started!==null&&tr(t.started))return lr(`design-academy:learner:m01-m02-m03:resume:v1`,t.started)?t.goal===void 0||lr(`design-academy:m01-learner:pex-v2:prefs`,{...n,goal:t.goal}):!1;if(!lr(`design-academy:learner:m01-m02-m03:resume:v1`,null)||t.started!==null&&!er(t.started)&&!lr(`design-academy:m01-learner:pex-v2:prefs`,{...n,started:t.started})||!lr(`design-academy:learner:m01-m02:resume:v1`,t.started))return!1}return t.goal===void 0||lr(`design-academy:m01-learner:pex-v2:prefs`,{...n,goal:t.goal})}function fr({unit:e,slot:t,body:n}){let r=(0,_.useRef)(null);return(0,_.useEffect)(()=>{let n=r.current,i=e=>{let t=n.querySelector(`#`+e);if(!t)throw Error(`Missing M02 control `+e);return t},a=e=>i(e),o=e=>i(e),s=[],c=(e,t,n)=>{let r=i(e);r.addEventListener(t,n),s.push(()=>r.removeEventListener(t,n))};if(e===`M02-U02`&&t===`l02`){let e=e=>(e=e.trim().replace(/^#/,``),/^[0-9a-f]{6}$/i.test(e)?[0,2,4].map(t=>parseInt(e.slice(t,t+2),16)/255).map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4).reduce((e,t,n)=>e+t*[.2126,.7152,.0722][n],0):null);c(`calc`,`click`,()=>{let t=e(a(`fg`).value),n=e(a(`bg`).value);if(t===null||n===null){i(`result`).textContent=`יש להזין שני ערכי HEX בני שש ספרות.`;return}let r=(Math.max(t,n)+.05)/(Math.min(t,n)+.05);i(`result`).textContent=`יחס: `+(Math.floor(r*1e3)/1e3).toFixed(3)+`:1 · טקסט רגיל 4.5:1: `+(r>=4.5?`עומד בסף`:`מתחת לסף`)+` · טקסט גדול / רכיב נחוץ 3:1: `+(r>=3?`עומד בסף`:`מתחת לסף`)})}if(e===`M02-U03`){if(t===`l01`){let e=i(`nested-list`),t=i(`nested-extra`),n=()=>{i(`nest-status`).textContent=e.children.length+` כרטיסים ברשימה`,i(`remove-card`).disabled=e.children.length<=2,i(`add-card`).disabled=e.children.length>=5};c(`add-info`,`change`,()=>t.hidden=!a(`add-info`).checked),c(`add-card`,`click`,()=>{if(e.children.length>=5)return;let t=e.children[1].cloneNode(!0);t.querySelector(`.title`).textContent=`פעילות נוספת `+(e.children.length-1),e.appendChild(t),n()}),c(`remove-card`,`click`,()=>{e.children.length>2&&e.lastElementChild.remove(),n()}),n()}if(t===`l02`){let e=(e,t,n)=>{i(t).style.width=a(e).value+`px`,i(n).textContent=a(e).value+`px`};c(`size-width`,`input`,()=>e(`size-width`,`size-frame`,`size-out`)),c(`badge-edit`,`input`,()=>i(`badge-preview`).textContent=a(`badge-edit`).value),c(`constraint-width`,`input`,()=>e(`constraint-width`,`constraint-frame`,`constraint-out`)),c(`constraint-side`,`change`,()=>{let e=o(`constraint-side`).value===`right`;i(`constraint-dot`).className=`constraint-dot `+(e?`constraint-right`:`constraint-left`),i(`constraint-label`).textContent=`16px מהקצה `+(e?`הימני`:`השמאלי`)+` ו-16px מלמעלה`})}if(t===`l03`){let e=()=>{let e=o(`resp-state`).value,t=e===`A`?640:360,n=a(`resp-bad`).checked;i(`resp-frame`).style.width=t+`px`,i(`resp-title`).textContent=a(`resp-edit`).value,i(`resp-title`).className=n?`badfixed`:``,i(`resp-note`).textContent=e+` · רוחב מבוקש `+t+`px · `+(n?`קיטום מכוון; השווה לכותרת הקלט`:`גובה מותאם לתוכן`)};c(`resp-state`,`change`,()=>{a(`resp-edit`).value=o(`resp-state`).value===`C`?`סדנת צילום דיגיטלית למתחילים ולמשפחות`:`סדנת צילום`,e()}),c(`resp-edit`,`input`,e),c(`resp-bad`,`change`,e),e()}}return()=>s.forEach(e=>e())},[e,t,n]),(0,b.jsx)(`article`,{ref:r,className:`learning-prose pilot-prose m02-prose`,"data-unit":e,"data-pilot-page":t,dangerouslySetInnerHTML:{__html:n}})}function pr({unit:e,slot:t,body:n}){let r=(0,_.useRef)(null);return(0,_.useEffect)(()=>{if(e!==`M03-U04`||t!==`l02`)return;let n=r.current.querySelector(`#l02-demo-save`),i=n?.closest(`.screen`)?.querySelector(`[role=status]`);if(!n||!i)throw Error(`Missing M03 keyboard demo`);let a=()=>{i.textContent=`בוצעה לחיצה בדמו; לא נשלח דבר.`};return n.addEventListener(`click`,a),()=>n.removeEventListener(`click`,a)},[e,t,n]),(0,b.jsx)(`article`,{ref:r,className:`learning-prose pilot-prose m03-prose`,"data-unit":e,"data-pilot-page":t,dangerouslySetInnerHTML:{__html:n}})}var mr=(e,t=`start`)=>`/path/entry/`+e.toLowerCase()+(t===`start`?``:`/`+t),hr=(e,t)=>`#`+e.route+(t?`?anchor=`+encodeURIComponent(t):``),gr=e=>[`l01`,`l02`,`l03`,`practice`].includes(e.slot)&&(e.unit!==`M01-U03`||e.slot!==`practice`),_r=new Set(`a aside bdi blockquote br caption code col colgroup details div em figcaption figure h1 h2 h3 h4 h5 h6 hr img li nav ol p pre section span strong summary table tbody td th thead tr ul`.split(` `)),vr=new Set([`br`,`hr`,`img`,`col`]),yr=new Set([`build.png`,`export.png`,`nesting.png`,`where.png`,`wrap.png`]),br=e=>`./m01-assets/`+e;function xr(e,t,n){if(e.startsWith(`https://`))return e;if(e.startsWith(`#`)){let r=e.slice(1),i=n.find(e=>e.unit===t.unit&&e.slot===r)??[t,...n.filter(e=>e.unit===t.unit&&e!==t)].find(e=>e.headingAnchor===r||e.nodes.some(e=>e.id===r||[...e.querySelectorAll(`[id]`)].some(e=>e.id===r)));if(!i)throw Error(`Unresolved anchor `+e);return hr(i,i.slot===r||i.headingAnchor===r?void 0:r)}let r=e.split(`/`).at(-1),i=/^(M01-U0[1-4])-L(0[1-3])\.md$/.exec(r),a=i?n.find(e=>e.unit===i[1]&&e.slot===`l`+i[2]):n.find(e=>e.unit===t.unit&&e.slot==={"README.md":`start`,"practice.md":`practice`,"glossary.md":`glossary`,"comparison.html":`comparison`}[r]);if(!a)throw Error(`Unresolved learner link `+e);return hr(a)}function Sr(e){let t={};for(let n of e.split(`;`).filter(e=>e.trim())){let[e,r]=n.split(`:`).map(e=>e.trim());if(e===`width`&&/^\d+%$/.test(r))t.width=r;else if(e===`position`&&[`relative`,`absolute`].includes(r))t.position=r;else if(e===`inset`&&r===`12px`)t.inset=r;else if(e===`text-align`&&[`left`,`right`,`center`].includes(r))t.textAlign=r;else if(e===`color`&&r===`#124b91`)t.color=r;else if(e===`text-decoration`&&r===`underline`)t.textDecoration=r;else throw Error(`Unrecognized source style `+n)}return t}function Cr(e,t,n,r){if(e.nodeType===Node.TEXT_NODE)return e.textContent;if(e.nodeType!==Node.ELEMENT_NODE)return null;let i=e,a=i.localName;if(!_r.has(a))throw Error(`Unsupported learner tag `+a);let o={key:t};for(let e of i.attributes)if(e.name===`class`)o.className=e.value.split(/\s+/).map(e=>`pilot-`+e).join(` `);else if(e.name===`href`)o.href=xr(e.value,n,r);else if(e.name===`src`&&a===`img`&&n.unit===`M01-U03`&&yr.has(e.value))o.src=br(e.value);else if(e.name===`style`)o.style=Sr(e.value);else if(e.name===`tabindex`)o.tabIndex=Number(e.value);else if([`id`,`role`,`scope`,`type`,`alt`,`dir`,`aria-label`,`aria-hidden`].includes(e.name))o[e.name]=e.value;else throw Error(`Unsupported learner attribute `+e.name);if(i.id&&(o.tabIndex=-1),a===`img`&&!o.alt)throw Error(`Missing learner image alt`);let s=/^h([1-6])$/.exec(a),c=s?`h`+Math.max(2,Number(s[1])-(n.unit===`M01-U03`?0:1)):a,l=Array.from(i.childNodes).map((e,i)=>Cr(e,t+`-`+i,n,r));return a===`ul`&&(i.parentElement?.id===`self-check`||i.previousElementSibling?.textContent?.trim().match(/^(בדיקה עצמית|צ׳קליסט לבדיקה עצמית)$/))?(0,b.jsx)(`ul`,{...o,className:`pilot-checklist`,children:Array.from(i.children).map((e,i)=>(0,b.jsx)(`li`,{children:(0,b.jsxs)(`label`,{children:[(0,b.jsx)(`input`,{type:`checkbox`}),(0,b.jsx)(`span`,{children:Array.from(e.childNodes).map((e,a)=>Cr(e,t+`-`+i+`-`+a,n,r))})]})},i))}):a===`table`&&!i.parentElement?.classList.contains(`table-region`)&&!i.parentElement?.classList.contains(`table-wrap`)&&!i.parentElement?.classList.contains(`scroll`)?(0,b.jsx)(`div`,{className:`pilot-table-region`,role:`region`,tabIndex:0,"aria-label":`טבלה לגלילה`,children:(0,_.createElement)(a,o,l)},t):vr.has(a)?(0,_.createElement)(a,o):(0,_.createElement)(c,o,l)}function wr({projection:e}){let t=(0,_.useMemo)(()=>e.pages.map(e=>({...e,route:mr(e.unit,e.slot),nodes:Array.from(new DOMParser().parseFromString(`<main>`+e.body+`</main>`,`text/html`).querySelector(`main`).children)})),[e]),n=t.filter(e=>e.slot===`start`),r=(0,_.useMemo)(()=>t.filter(gr),[t]),i=(0,_.useMemo)(()=>r.map(e=>e.route),[r]),[a,o]=(0,_.useState)(()=>cr(i)),s=a.done,[c,l]=(0,_.useState)(location.hash),[u,d]=(0,_.useState)(!1),[f,p]=(0,_.useState)(!1),[m,h]=(0,_.useState)(!1),[g,v]=(0,_.useState)(``),[y,x]=(0,_.useState)(null),S=(0,_.useRef)(null),C=(0,_.useRef)(null),w=(0,_.useRef)(!0),[D,re]=c.slice(1).split(`?`),ie=!D||D===`/`,O=D===`/path`,se=D===`/progress`,A=t.find(e=>e.route===D),ue=n.find(e=>e.unit===A?.unit),de=t.filter(e=>e.unit===A?.unit&&e.slot!==`comparison`),fe=t.filter(e=>e.slot!==`comparison`&&e.slot!==`glossary`),pe=A?fe.indexOf(A):-1,he=pe>=0?fe[pe+1]:void 0,ge=pe>0?fe[pe-1]:void 0,_e=new URLSearchParams(re).get(`anchor`),ve=r.find(e=>e.route===a.started&&!s?.includes(e.route))??r.find(e=>!s?.includes(e.route));function ye(e){return dr(i,{goal:e})?(o(cr(i)),v(``),!0):(v(`לא ניתן לאמת שמירת יעד בדפדפן. ההתקדמות לא שונתה.`),!1)}function j(e){if(!s)return;let t=s.includes(e.route);ur(i,e.route,!t)?(o(cr(i)),v(``),x(t?null:e),t&&setTimeout(()=>document.getElementById(`pex-mark`)?.focus(),0)):(o(cr(i)),v(`לא ניתן לאמת שמירה בדפדפן. בדקו את הסימון לפני שתמשיכו.`))}function M(){x(null),setTimeout(()=>document.getElementById(`pex-mark`)?.focus(),0)}return(0,_.useEffect)(()=>{let e=()=>{l(location.hash),p(!1),h(!1),x(null),v(``)};return window.addEventListener(`hashchange`,e),()=>window.removeEventListener(`hashchange`,e)},[]),(0,_.useEffect)(()=>(document.documentElement.classList.add(`pex-review`),()=>document.documentElement.classList.remove(`pex-review`)),[]),(0,_.useEffect)(()=>(document.documentElement.classList.toggle(`dark`,u),()=>document.documentElement.classList.remove(`dark`)),[u]),(0,_.useEffect)(()=>{document.title=(A?.title??(ie?`דף הבית`:se?`ההתקדמות שלי`:`מסלול הלמידה`))+` | Design Academy`;let e=_e&&document.getElementById(_e);if(e){let t=e.parentElement;for(;t;)t instanceof HTMLDetailsElement&&(t.open=!0),t=t.parentElement;e.focus(),e.scrollIntoView({block:`start`})}else w.current||(document.getElementById(`main-heading`)?.focus(),window.scrollTo({top:0,behavior:`instant`}));w.current=!1},[c,A,_e,ie,se]),(0,_.useEffect)(()=>{A&&gr(A)&&s&&!s.includes(A.route)&&a.started!==A.route&&dr(i,{started:A.route})&&o(cr(i))},[A?.route]),(0,_.useEffect)(()=>{let e=e=>{(e.key===null||e.key===`design-academy:m01-learner:65a8449-a216c5f6`||e.key===`design-academy:m01-learner:pex-v2:prefs`||e.key===`design-academy:m02-learner:v1`||e.key===`design-academy:learner:m01-m02:resume:v1`||e.key===`design-academy:m03-learner:v1`||e.key===`design-academy:learner:m01-m02-m03:resume:v1`)&&(o(cr(i)),x(null))};return window.addEventListener(`storage`,e),()=>window.removeEventListener(`storage`,e)},[i]),(0,b.jsx)(ee,{direction:`rtl`,children:(0,b.jsxs)(`div`,{className:`pex-app`,children:[(0,b.jsx)(`a`,{className:`skip-link`,href:`#main-heading`,onClick:e=>{e.preventDefault(),document.getElementById(`main-heading`)?.focus()},children:`דילוג לתוכן`}),(0,b.jsx)(`div`,{className:`pex-header-wrap`,children:(0,b.jsxs)(`header`,{className:`academy-header pex-header`,onKeyDown:e=>{e.key===`Escape`&&m&&(h(!1),C.current?.focus())},children:[(0,b.jsx)(`a`,{className:`brand-home-link`,href:`#/`,dir:`ltr`,children:(0,b.jsx)(me,{darkMode:u})}),(0,b.jsxs)(fn,{variant:`ghost`,className:`mobile-menu`,ref:C,"aria-expanded":m,"aria-controls":`pex-global-nav`,onClick:()=>h(e=>!e),children:[(0,b.jsx)(k,{size:22,"aria-hidden":!0}),`תפריט`]}),(0,b.jsx)(`nav`,{id:`pex-global-nav`,"aria-label":`ניווט ראשי`,"data-open":m,children:[{path:`/`,label:`בית`,icon:ae},{path:`/path`,label:`מסלול הלמידה`,icon:ce},{path:`/progress`,label:`ההתקדמות שלי`,icon:T}].map(e=>(0,b.jsxs)(`a`,{href:`#`+e.path,"aria-current":ie&&e.path===`/`||O&&e.path===`/path`||se&&e.path===`/progress`?`page`:void 0,"data-active":ie&&e.path===`/`||(O||!!A)&&e.path===`/path`||se&&e.path===`/progress`,children:[(0,b.jsx)(e.icon,{size:19,"aria-hidden":!0}),e.label]},e.path))}),(0,b.jsx)(fn,{variant:`ghost`,className:`pex-theme`,"aria-label":u?`מעבר למצב בהיר`:`מעבר למצב כהה`,"aria-pressed":u,onClick:()=>d(e=>!e),children:u?(0,b.jsx)(le,{size:22,"aria-hidden":!0}):(0,b.jsx)(oe,{size:22,"aria-hidden":!0})})]})}),g&&(0,b.jsx)(`p`,{className:`pex-global-notice`,role:`alert`,children:g}),ie?(0,b.jsx)(`main`,{className:`pex-workspace`,children:(0,b.jsx)(Gn,{state:a,done:s,stations:r,units:n,next:ve,onGoal:ye})}):O?(0,b.jsx)(`main`,{className:`pex-workspace`,children:(0,b.jsx)(Kn,{units:n,stations:r,all:t,done:s,current:s===null?void 0:ve})}):se?(0,b.jsx)(`main`,{className:`pex-workspace`,children:(0,b.jsx)(qn,{state:a,done:s,units:n,stations:r,onGoal:ye})}):(0,b.jsxs)(`div`,{className:`academy-layout pex-reading-layout`,"data-context":`true`,children:[(0,b.jsxs)(`aside`,{className:`course-context pex-reading-sidebar`,onKeyDown:e=>{e.key===`Escape`&&f&&(p(!1),S.current?.focus())},children:[(0,b.jsxs)(fn,{className:`mobile-menu`,variant:`outline`,ref:S,"aria-expanded":f,"aria-controls":`module-nav`,onClick:()=>p(e=>!e),children:[(0,b.jsx)(ne,{"aria-hidden":!0,size:16}),`מסלול היחידה`]}),(0,b.jsxs)(`nav`,{id:`module-nav`,"aria-label":`מסלול היחידה`,"data-open":f,children:[(0,b.jsxs)(`a`,{className:`pex-back-path`,href:`#/path`,children:[(0,b.jsx)(ce,{size:18,"aria-hidden":!0}),`כל יחידות המסלול`]}),n.map(e=>(0,b.jsxs)(`div`,{className:`m01-unit-nav`,children:[(0,b.jsxs)(`a`,{href:hr(e),"aria-current":A===e?`page`:void 0,children:[(0,b.jsx)(`span`,{className:`muted`,children:e.unit}),(0,b.jsx)(`span`,{children:e.unitTitle})]}),e===ue&&de.filter(t=>t!==e).map(e=>(0,b.jsxs)(`a`,{className:`m01-activity-link`,href:hr(e),"aria-current":A===e?`page`:void 0,children:[s?.includes(e.route)&&(0,b.jsx)(E,{size:16,"aria-label":`סומן כהושלם`}),e.title]},e.route))]},e.unit))]})]}),(0,b.jsxs)(`main`,{className:`academy-main pilot-main pex-reading`,"data-reading":`true`,children:[(0,b.jsxs)(`nav`,{className:`academy-breadcrumb`,"aria-label":`מיקום במסלול`,children:[(0,b.jsxs)(`a`,{href:`#/path`,children:[`מודול `,ue?.unit.slice(0,3)??`M01`]}),ue&&(0,b.jsxs)(b.Fragment,{children:[` / `,(0,b.jsx)(`a`,{href:hr(ue),children:ue.unitTitle})]})]}),(0,b.jsx)(`h1`,{id:`main-heading`,tabIndex:-1,children:A?.title??`עמוד לא נמצא`}),A?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(`div`,{className:`pex-reading-meta`,children:[(0,b.jsxs)(`span`,{children:[A.unit,` · גרסת תוכן `,A.version]}),gr(A)&&(0,b.jsx)(Vn,{done:s?.filter(e=>r.some(t=>t.route===e&&t.unit===A.unit)).length??null,total:r.filter(e=>e.unit===A.unit).length,label:`התקדמות ביחידה`})]}),(0,b.jsx)(`section`,{className:`pilot-reading`,"aria-label":`תוכן הפעילות`,children:(0,b.jsx)(pn,{children:A.unit.startsWith(`M03-`)?(0,b.jsx)(pr,{unit:A.unit,slot:A.slot,body:A.body}):A.unit.startsWith(`M02-`)?(0,b.jsx)(fr,{unit:A.unit,slot:A.slot,body:A.body}):(0,b.jsx)(`article`,{className:`learning-prose pilot-prose m01-prose`,"data-unit":A.unit,"data-pilot-page":A.slot,children:A.nodes.map((e,n)=>Cr(e,String(n),A,t))})},A.route)}),A.unit===`M01-U03`&&A.slot===`l03`&&(0,b.jsxs)(`aside`,{className:`pex-lesson-play`,"aria-labelledby":`pex-play-heading`,children:[(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`h2`,{id:`pex-play-heading`,children:`הדגמה קצרה: יישור אלמנטים`}),(0,b.jsx)(`p`,{children:`נסו לשנות את הקומפוזיציה ולהשוות בין המצבים. המחשה אינטראקטיבית קצרה, ללא סימון השלמה.`})]}),(0,b.jsx)(Hn,{})]}),gr(A)&&(0,b.jsxs)(`section`,{className:`pex-mark-panel`,children:[(0,b.jsx)(`span`,{className:`pex-small-icon pex-goal-icon`,children:(0,b.jsx)(E,{size:24,"aria-hidden":!0})}),(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`h2`,{children:`סימון אישי`}),(0,b.jsx)(`p`,{className:`muted`,children:`סימון השלמה אינו הגשה, ציון או אישור כשירות. סימוני הצ׳קליסט בגוף התרגול אינם נשמרים במעבר או ברענון.`}),s?(0,b.jsx)(fn,{id:`pex-mark`,variant:s.includes(A.route)?`outline`:`default`,"aria-pressed":s.includes(A.route),onClick:()=>j(A),children:s.includes(A.route)?`סומן כהושלם — בטל סימון`:`סמן כהושלם`}):(0,b.jsx)(`p`,{role:`status`,children:`לא ניתן לשמור סימון במצב זה.`})]})]}),(0,b.jsxs)(`nav`,{className:`lesson-next`,"aria-label":`המשך במסלול`,children:[(0,b.jsx)(`a`,{href:hr(ue),children:`מפת היחידה`}),A.slot===`comparison`&&(0,b.jsx)(`a`,{href:`#`+mr(A.unit,`l02`),children:`חזרה לשיעור השני`}),ge&&(0,b.jsxs)(`a`,{href:hr(ge),children:[`הקודם: `,ge.title]}),he&&(0,b.jsxs)(`a`,{className:dn({variant:`default`,className:`pilot-next`}),href:hr(he),children:[`הבא: `,he.title,(0,b.jsx)(te,{size:18,"aria-hidden":!0})]}),!he&&(0,b.jsx)(`a`,{href:`#/path`,children:`חזרה למסלול המודול`})]})]}):(0,b.jsx)(`a`,{href:`#/path`,children:`חזרה למסלול המודול`})]})]}),y&&s&&(0,b.jsx)(Jn,{station:y,done:s.filter(e=>e.startsWith(`/path/entry/`+y.unit.slice(0,3).toLowerCase())).length,total:r.filter(e=>e.unit.slice(0,3)===y.unit.slice(0,3)).length,unitDone:r.filter(e=>e.unit===y.unit).every(e=>s.includes(e.route)),allDone:r.filter(e=>e.unit.slice(0,3)===y.unit.slice(0,3)).every(e=>s.includes(e.route)),next:r.find(e=>!s.includes(e.route)),onDismiss:M,onNavigate:()=>x(null),onUndo:()=>j(y)})]})})}(0,de.createRoot)(document.getElementById(`root`)).render((0,b.jsx)(_.StrictMode,{children:(0,b.jsx)(wr,{projection:{pages:[{unit:`M01-U01`,version:`0.2`,unitTitle:`אבחון וכניסה להכשרה`,slot:`start`,title:`אבחון וכניסה להכשרה`,body:`<blockquote>
<p>הדוגמאות ביחידה דמיוניות.</p>
</blockquote><p>אתה כבר מביא איתך ניסיון בעיצוב גרפי. בהכשרה הזאת תשתמש בו כדי לעצב
מוצרים דיגיטליים שאנשים יכולים להבין, להשתמש בהם ולהשיג באמצעותם מטרה.
לא נתחיל בהנחה שאתה אמור לדעת UX/UI או Figma, וגם לא ננסה ללמד אותך הכול
ביחידה הראשונה.</p><h3 id="start-מה-תוכל-לעשות-בסיום">מה תוכל לעשות בסיום?</h3><ul>
<li>לתאר את תפקיד מעצב המוצר ואת שיתוף הפעולה שלו עם יתר צוות המוצר
והפיתוח.</li>
<li>להסביר מה נוסף כשמעצבים מוצר אינטראקטיבי לעומת תוצר גרפי סטטי.</li>
<li>למפות את נקודות החוזק והנושאים שתרצה לחזק בעיצוב חזותי, באמצעות
דוגמה ולא רק תחושה.</li>
<li>לזהות אם יש לך סביבת עבודה מתאימה ב-Figma, ומה הצעד הבא אם אין לך
גישה.</li>
</ul><h3 id="start-איך-עובדים-כאן">איך עובדים כאן?</h3><p>אם תרצה למפות את הידע הקודם שלך לפני חשיפה לחומר, התחל ב<a href="#a02">תרגול ב׳, חלק 1</a> בלי לפתוח דוגמאות, הסברים או
AI. לאחר הניסיון חזור לכאן. אם כבר נחשפת לחומר, התרגול עדיין מועיל אך
אינו מתאר נקודת פתיחה לפני למידה. לאחר מכן למד את שלושת השיעורים ונסה את
תרגולי הליבה. בשיעורים 1 ו־3 יש מקטע חיצוני שנבחר עבורך או הסבר מקומי
בעברית; בחר באחד וחזור להמשך המשותף. אפשר לכתוב, לסמן או לשרטט על דף או
בקובץ מקומי. השווה לקריטריונים ולדוגמאות אחרי הניסיון. אין צורך להגיש את
התשובות, לקבל ציון או להמתין לאישור. אם דילגת על פעילות, אפשר לחזור אליה
כשיתאים. תרגול שדילגת עליו עדיין לא בוצע.</p><p>השתמש ב-AI רק אם הוא עוזר לך ללמוד: נסה קודם לבד, אחר כך בקש שאלה
מנחה או משוב על מה שעשית. באבחון הידע הגרפי חשוב לראות את מה שאתה יודע
כרגע, לכן עדיף לשמור את הניסיון הראשון ללא AI או דוגמה פתוחה. אין צורך
לשתף מידע אישי, תוצרים פנימיים, פרטי חשבון או קבצים של אחרים.</p><h3 id="start-השיעורים">השיעורים</h3><ol type="1">
<li><a href="#l01">תפקידים ותהליך מוצר</a></li>
<li><a href="#l02">אבחון ידע גרפי</a></li>
<li><a href="#l03">הקמת סביבת Figma</a></li>
</ol><p><a href="#practice">תרגולי הליבה והרפלקציה</a> · <a href="#glossary">מילון מושגים</a></p><p>אם Figma עדיין אינו זמין, המשך בתרגול המושגים על דף או בקובץ מקומי.
הדבר אינו מוכיח יכולת עבודה ב-Figma, אבל הוא מאפשר לך להמשיך ללמוד.
ביחידה הבאה (M01-U02) תלמד לחשוב דרך המשתמש, המשימה והבעיה, בלי צורך
ב-Figma.</p>`,headingAnchor:`start-אבחון-וכניסה-להכשרה`},{unit:`M01-U01`,version:`0.2`,unitTitle:`אבחון וכניסה להכשרה`,slot:`l01`,title:`תפקידים ותהליך מוצר`,body:`<h3 id="l01-למה-הנושא-חשוב">למה הנושא חשוב?</h3><p>דמיין שמרכז תרבות שכונתי מבקש ממך שני תוצרים: כרזה על סדנת צילום
ומערכת הרשמה לסדנה. בשני המקרים עיצוב חזותי טוב יכול לעזור להבין מה
מוצע. אבל במערכת ההרשמה תצטרך גם להחליט עם הצוות מה קורה כשמישהו מנסה
להירשם, מה המערכת מציגה כשאין מקום, ואיך המשתמש יודע שההרשמה הצליחה.</p><h3 id="l01-מה-תלמד">מה תלמד?</h3><ul>
<li>להבחין בין עיצוב גרפי, ממשק משתמש, חוויית משתמש ועיצוב מוצר, בלי
להתייחס אליהם כמקצועות מנותקים.</li>
<li>לתאר את עבודת מעצב המוצר בצוות ואת תרומתם של השותפים.</li>
<li>להסביר איך החלטת עיצוב מתפתחת דרך הבנת מצב, בחינת חלופות, בדיקה
ושיפור.</li>
</ul><p>לא נדרש ידע מוקדם ב-UX/UI.</p><h3 id="l01-מעיצוב-מסר-לעיצוב-פעולה">מעיצוב מסר לעיצוב פעולה</h3><p><strong>עיצוב גרפי (Graphic Design)</strong> עוסק בין היתר בתקשורת
חזותית: היררכיה, קומפוזיציה, טיפוגרפיה, צבע, דימוי וזהות. הוא יכול לעסוק
גם בממשקים ובאינטראקציה.</p><p><strong>ממשק משתמש (UI — User Interface)</strong> הוא נקודת המגע עם
מערכת. בממשק דיגיטלי זה כולל למשל טקסטים, שדות, כפתורים ומצבי הממשק.
מעצב UI חושב איך המידע מוצג ואיך פעולות מיוצגות; הוא לא עוסק רק
בקישוט.</p><p><strong>חוויית משתמש (UX — User Experience)</strong> היא החוויה הרחבה
שנוצרת במפגש של אדם עם מוצר או שירות. אפשר להתייחס למשל לדרך בה הוא מבין
מה מוצע, מצליח להשלים את המשימה ומגיב לתוצאה. מסך יפה או משימה מהירה
אינם לבדם עדות לחוויה טובה.</p><p><strong>עיצוב מוצר (Product Design)</strong> במוצר דיגיטלי כולל הבנת
צרכים, חשיבה על הפתרון והתנהגות המערכת, ויזואליות, בדיקה ושיתוף פעולה עם
בעלי תפקידים נוספים. השמות והאחריות משתנים בין צוותים. אין סדר דרגות שבו
מקצוע אחד חשוב יותר מהאחר.</p><p><a href="#v01">המחשה 1 — כרזה מול מערכת
הרשמה</a></p><figure id="v01"><h3>כרזה ומערכת הרשמה: מידע לעומת מידע ופעולה</h3>
<div class="pair">
<div class="panel"><h4>כרזה</h4><div class="poster"><strong>סדנת צילום</strong><p>יום ד׳ · 17:00</p><p>מרכז תרבות שכונתי</p><p>להרשמה פנו למרכז</p></div></div>
<div class="panel"><h4>מערכת הרשמה</h4><div class="mock"><h5>סדנת צילום</h5><p>יום ד׳ · 17:00</p><p>מרכז תרבות שכונתי</p><p>נשארו 2 מקומות</p><span class="action">הרשמה</span></div><p class="label">שתי תוצאות אפשריות אחרי הפעולה:</p><div class="status">ההרשמה אושרה</div><div class="status closed">אין יותר מקומות — בחרו סדנה אחרת</div></div>
</div><figcaption>הכרזה מציגה מידע ודרך לפנות למרכז. המערכת מציגה מידע וזמינות, מאפשרת בקשת הרשמה, ויכולה להציג תוצאה בהתאם למצב בפועל. שתי התוצאות בהמחשה הן חלופות, לא רצף של הודעות ולא הבטחה ששירות קיים מתנהג כך.</figcaption></figure><p>בכרזה יש שם אירוע, מועד, מקום והנחיה לפעולה. במערכת יש מידע דומה, אבל
מצב המידע יכול להשתנות: התפוסה, בחירות המשתמש ותוצאת ההרשמה. דוגמת
המצבים בהמחשה אינה מתארת שירות קיים. זו דרך להראות למה צריך לחשוב גם על
התנהגות, מעבר לבחירת צבע ופריסה.</p><h3 id="l01-מי-עובד-איתך">מי עובד איתך?</h3><p>בחר דרך אחת להכיר את עבודת הצוות: - <strong>סרטון בעברית:</strong> <a href="https://app.campus.gov.il/learning/course/course-v1:DigitalTech+GOV_UX_HE+2025_1/block-v1:DigitalTech+GOV_UX_HE+2025_1+type@sequential+block@1ee82286a9b9487f8f80d8868bc6030d/block-v1:DigitalTech+GOV_UX_HE+2025_1+type@vertical+block@73ce5499d6fb4afdb3fd125a17bc07ab">יום בחיי מעצבת UX —
קמפוס IL</a> (ייתכן שתידרש כניסה לחשבון קמפוס IL; אפשר לבחור בחלופה בעברית כאן ללא חשבון). צפה בסרטון הנקוב בלבד מתחילתו ועד סופו. חפש עם מי המעצבת
מתייעצת ומה היא מבררת לפני החלטה. אין צורך להשלים את הקורס כולו.
חזור ל״איך התפקידים מתחברים?״. - <strong>במקום הסרטון:</strong> פתח את
דוגמת הצוות כאן. היא כוללת את המידע הדרוש לתרגול.</p><details>
<summary>
הסבר חלופי בעברית: צוות הרשמה לסדנה
</summary>
<p>במסגרת ההכשרה נחשוב על המעצב כחבר בצוות המוצר שעובד בשיתוף פעולה עם
אנשי הפיתוח. האחריות הסופית בכל צוות תלויה בארגון ובהסכמות.</p>
<div class="table-region" role="region" aria-label="טבלת מידע 1" tabindex="0"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>תפקיד</th>
<th>תרומה אופיינית</th>
<th>שאלה בדוגמת הסדנה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>משתמש (User)</td>
<td>מביא צרכים, הקשר וניסיון בפועל; אינו בהכרח מי שמממן או מזמין את
המוצר</td>
<td>איך אני יודע שיש מקום בסדנה שמתאימה לי?</td>
</tr>
<tr class="even">
<td>מנהל מוצר (Product Manager, PM)</td>
<td>מחדד מטרות, צרכים, היקף ועדיפויות עם הצוות</td>
<td>מה חיוני בהשקה ומה אפשר לדחות?</td>
</tr>
<tr class="odd">
<td>מעצב מוצר (Product Designer)</td>
<td>בוחן צרכים, מציע ומנמק פתרונות, מתכנן ממשק והתנהגות ובודק את
העיצוב</td>
<td>מה צריך להציג כדי שאדם יוכל להירשם ולהבין מה קרה?</td>
</tr>
<tr class="even">
<td>מפתח (Developer)</td>
<td>בוחן היתכנות, מגבלות טכניות ומממש את המוצר עם הצוות</td>
<td>איך מוודאים שלא אשרנו הרשמה למקום שכבר נתפס?</td>
</tr>
<tr class="odd">
<td>בודק תוכנה (QA)</td>
<td>מסייע באימות ההתנהגות בפועל מול התנאים הצפויים</td>
<td>האם הודעת הצלחה מופיעה רק לאחר הרשמה מוצלחת?</td>
</tr>
</tbody>
</table>
</div><p>בצוותים מסוימים יש חוקרי משתמשים, כותבי UX ובעלי תפקידים נוספים;
בצוות קטן חלק מהאחריות מתחלקת או חופפת. מעצב אינו חייב לדעת לכתוב את
הקוד, אך חשוב שיבין את השאלות הטכניות שמשפיעות על המוצר. גם האחרים
תורמים לחשיבה העיצובית.</p>
</details><h3 id="l01-איך-התפקידים-מתחברים">איך התפקידים מתחברים?</h3><p>מעצב מוצר לא עובד לבד. מנהל מוצר עוזר להגדיר מטרות ועדיפויות, מפתחים
בוחנים ומממשים את ההתנהגות, ובדיקות תוכנה עוזרות לבדוק שהמוצר פועל לפי
המצופה. המשתמשים עצמם מספקים מידע על הצרכים והחוויה. הסרטון והדוגמה
מתארים צוותים אפשריים, לא חלוקת תפקידים מחייבת.</p><h3 id="l01-איך-עובדים-על-מוצר">איך עובדים על מוצר?</h3><p>נניח שאחראית הסדנה מבקשת ״תוסיף כפתור הרשמה גדול״. לפני בחירת עיצוב
כדאי לברר: מה האדם צריך להשיג? מה מקשה עליו היום? האם יש עדות לקושי?
איזה אילוץ יש — לדוגמה מספר המקומות? ייתכן שכפתור גדול יותר יעזור,
וייתכן שחסר מידע על המועד או על זמינות.</p><p>אפשר לחשוב על תהליך במונחים הבאים:</p><div class="table-region" role="region" aria-label="טבלת מידע 2" tabindex="0"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>פעולה</th>
<th>מה מנסים לברר או לעשות</th>
<th>דוגמה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>להבין (Discover)</td>
<td>להרחיב את ההבנה, לדבר עם אנשים, להסתכל על מידע קיים</td>
<td>האם לא מוצאים את הסדנה או מתקשים להירשם?</td>
</tr>
<tr class="even">
<td>למקד (Define)</td>
<td>להגדיר את הקושי ואת מה שרוצים להשיג</td>
<td>האדם צריך לדעת אם הסדנה פתוחה להרשמה.</td>
</tr>
<tr class="odd">
<td>לפתח חלופות (Develop)</td>
<td>להציע, להמחיש ולהשוות דרכי פתרון</td>
<td>טקסט זמינות ברשימה או תצוגת פרטים מתאימה.</td>
</tr>
<tr class="even">
<td>לבדוק ולשפר (Deliver &amp; iterate)</td>
<td>לבחון את ההתאמה, לממש בשיתוף הצוות ולשפר לפי ראיות</td>
<td>לבדוק שההרשמה והתוצאה ברורות גם כשהמקום האחרון נתפס.</td>
</tr>
</tbody>
</table>
</div><p><a href="#v02">המחשה 2 — התהליך כחזרה בין שאלות,
לא פס ייצור</a></p><figure id="v02"><h3>תהליך מוצר: ארבע פעולות ואפשרות לחזור</h3><ol class="steps"><li><strong>1 · להבין</strong>מה מנסים להשיג?</li><li><strong>2 · למקד</strong>מה מפריע?</li><li><strong>3 · לפתח חלופות</strong>מה עשוי לעזור?</li><li><strong>4 · לבדוק ולשפר</strong>מה למדנו?</li></ol><div class="note">מידע חדש בשלב 4 יכול להחזיר אותנו לשלב 1, 2 או 3. אין חובה לעבוד פעם אחת בכל שלב.</div><figcaption>ההמחשה המקורית מציגה רצף אפשרי, עם משוב וחזרה להבנה או לחלופות בהתאם למידע חדש. זו מפה מושגית בהשראת תיאור התהליך שנלמד, לא העתק של תרשים מקור ולא תהליך חובה.</figcaption></figure><p>אפשר לחזור להבנת הבעיה כשמתגלה מידע חדש. לא בכל שינוי נדרש מחקר מלא,
ולא תמיד יש אדם אחד לכל שלב. התהליך הוא כלי לחשוב באמצעותו, לא רשימת
משימות קשיחה. גם לאחר השקה אפשר לזהות צורך בשיפור.</p><h4 id="l01-דוגמה-מונחית">דוגמה מונחית</h4><p>נמסר לך שההרשמה לסדנה מחייבת אישור מפורש של המערכת. במסך דמיוני יש
כפתור ״הרשמה״; לאחר הלחיצה מופיע ״ממתין לאישור״. האם צריך להציג ״נרשמת
בהצלחה״ מיד?</p><p>לא בהכרח. נרצה שהממשק יאמר את מה שאנחנו באמת יודעים. מנהל המוצר
והמעצב צריכים להבין את ציפיית המשתמש ואת הכלל, המפתח יסביר מתי האישור
ודאי, והצוות יבדוק את ההתנהגות. כך אפשר לנמק עיצוב של מצב ממתין, בלי
להמציא הרשמה מוצלחת.</p><h3 id="l01-בדיקת-הבנה-עצמית">בדיקת הבנה עצמית</h3><p>לפני שחוזרים להסבר, נסה לענות: מה חסר בהחלטה ״המעצב יבחר צבע לכפתור
והמפתח יסיים את העבודה״? מה היית שואל לפני שינוי הכפתור?</p><details>
<summary>
דוגמה להסבר — אחרי ניסיון
</summary>
<p>בחירה חזותית היא רק חלק מהשאלה. לא ידוע אם הכפתור משרת את מטרת
המשתמש, מה קורה בעקבות הלחיצה ואילו אילוצים קיימים. כדאי לברר מה מנסים
להשיג, מה לא עובד כיום ואיזה מידע נחוץ. המעצב והצוות צריכים לבדוק חלופות
ולהבין מה ניתן לממש. אפשר לנמק גם שאלות אחרות.</p>
</details><h3 id="l01-נקודות-לזכור">נקודות לזכור</h3><ul>
<li>UI, UX ועיצוב מוצר חופפים; החלוקה משתנה בין צוותים.</li>
<li>הידע הגרפי שלך שימושי, ובמוצר מצטרפים אליו שיקולים של משימה
והתנהגות.</li>
<li>החלטה מקצועית מתפתחת עם הצוות; פתרון הוא אפשרות לבדיקה, לא עובדה
מוכחת.</li>
</ul><p><a href="#a01">תרגול א׳</a> · <a href="#l02">השיעור הבא — אבחון ידע גרפי</a> · <a href="#glossary">מילון</a></p><p>להרחבה בלבד: <a href="https://www.designcouncil.org.uk/resources/framework-for-innovation">Design
Council — Framework for Innovation</a>, <a href="https://www.theicod.org/en/professional-design/what-is-a-designer/design-disciplines">Ico-D
— The design disciplines</a>. אין חובה לקרוא באנגלית.</p>`,headingAnchor:`l01-תפקידים-ותהליך-מוצר`},{unit:`M01-U01`,version:`0.2`,unitTitle:`אבחון וכניסה להכשרה`,slot:`l02`,title:`אבחון ידע גרפי`,body:`<h3 id="l02-למה-מתחילים-באבחון">למה מתחילים באבחון?</h3><p>ייתכן שאתה מיומן בטיפוגרפיה ובקומפוזיציה מכרזות, או שאתה יודע לזהות
מראה לא מאוזן אבל קשה לך להסביר מה בדיוק צריך לתקן. המטרה היא להכיר את
נקודת הפתיחה שלך, לא למדוד מי מעצב טוב יותר. מה שאתה כבר יודע ישמש אותך
בהמשך; מה שעדיין לא מוכר הוא נושא לחיזוק.</p><h3 id="l02-מה-תלמד">מה תלמד?</h3><ul>
<li>לזהות דוגמאות להיררכיה, יישור, ריווח, טיפוגרפיה, צבע ועקביות.</li>
<li>לנמק בחירה חזותית לפי המידע שהאדם צריך להבין, ולא רק לפי טעם.</li>
<li>לבחור נושא חיזוק אחד לפי ניסיון בפועל.</li>
</ul><h4 id="l02-לפני-השיעור-ניסיון-ראשון">לפני השיעור: ניסיון ראשון</h4><p>פתח את <a href="#a02">תרגול ב׳ — חלק 1</a>. הסתכל בכרטיסי
הסדנה ונסה לנתח אותם לפני שתקרא את ההסבר בשיעור. אל תצפה בדוגמת המשוב
עדיין. אפשר להמשיך מכאן גם אם אינך יודע את שמות העקרונות. אם כבר קראת את
החומר, אין בעיה; אל תציג את הניתוח כאילו נעשה לפני הלמידה.</p><h3 id="l02-מה-משותף-לגרפיקה-ול-ui">מה משותף לגרפיקה ול-UI?</h3><div class="table-region" role="region" aria-label="טבלת מידע 3" tabindex="0"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>עיקרון</th>
<th>מה הוא עוזר לנו לבדוק</th>
<th>בקשר למשימה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>היררכיה חזותית (Visual Hierarchy)</td>
<td>מה בולט יותר ומה משני באמצעות גודל, משקל, צבע ומיקום</td>
<td>האם ברור מה האירוע ומה צריך לעשות?</td>
</tr>
<tr class="even">
<td>יישור (Alignment)</td>
<td>האם לפריטים קשורים יש קווי התחלה, סיום או צירים משותפים</td>
<td>האם קל להשוות בין מידע דומה?</td>
</tr>
<tr class="odd">
<td>קרבה וריווח (Proximity &amp; Spacing)</td>
<td>האם המרחקים מבהירים אילו חלקים שייכים יחד</td>
<td>האם המועד והמיקום מזוהים כפרטי אותה סדנה?</td>
</tr>
<tr class="even">
<td>טיפוגרפיה (Typography)</td>
<td>בחירות אות, גודל, משקל וריווח שמאפשרות זיהוי והבנה</td>
<td>האם כותרת, גוף מידע והערות מובחנים ונוחים לקריאה?</td>
</tr>
<tr class="odd">
<td>ניגודיות (Contrast)</td>
<td>ההבדל החזותי בין מידע לרקע או בין פריטים</td>
<td>האם הטקסט החשוב ניתן להבחנה?</td>
</tr>
<tr class="even">
<td>עקביות (Consistency)</td>
<td>האם מידע ופעולות דומים מוצגים לפי שפה דומה, ושינוי מקבל משמעות</td>
<td>האם שני כרטיסים דומים מאפשרים לזהות את אותה פעולה באותה דרך?</td>
</tr>
</tbody>
</table>
</div><p>העקרונות קשורים זה לזה. לא כל ריווח זהה ולא כל כותרת חייבת להיות
גדולה פי שניים. החלטה טובה תלויה בתוכן, במטרה ובהקשר. לעיתים פריסה צפופה
מנומקת מתאימה יותר מפריסה מרווחת — צריך לבדוק שהמידע נשאר ברור.</p><h3 id="l02-מה-משתנה-בממשק">מה משתנה בממשק?</h3><p>בכרזה אפשר ליצור מוקד חזותי אחד חזק. בממשק גם חשוב להציג היררכיה, אך
אנשים עשויים לחפש מידע, להשוות, לקבל החלטה או לחזור על פעולות רבות.
פריסה צריכה להתמודד עם מידע שמשתנה, למשל שם סדנה ארוך, מועד אחר, או מצב
״אין מקום״. אפשר להשתמש בצבע כדי לעזור לזהות מצב, אבל לא להסתמך רק עליו:
גם תווית כמו ״ההרשמה סגורה״ מוסיפה הבהרה.</p><p><a href="#a02">חזור לכרטיסי ההשוואה בתרגול ב׳</a></p><p>הכרטיסים נוצרו לצורך הלמידה. הם מציגים אותו תוכן. אפשר להסתכל עליהם,
לקרוא את התיאור המבני או להשתמש בשניהם. מטרתך אינה לבחור את הכרטיס
ה״יפה״; אלא להבין מה עוזר לזהות את פרטי הסדנה והמשך הפעולה. אין כאן
תוצאות של ניסוי עם משתמשים.</p><h3 id="l02-דרך-פשוטה-לביקורת-עצמית">דרך פשוטה לביקורת עצמית</h3><ol type="1">
<li>הגדר מה צריך להבין או למצוא: למשל שם האירוע, תאריך ופעולה.</li>
<li>הצבע על פרט מדויק שניתן לראות: ״שם הסדנה והמיקום באותו משקל״, ולא
״העיצוב לא טוב״.</li>
<li>קשר אותו למטרה: ״אולי יהיה קשה לזהות את שם האירוע במהירות״.</li>
<li>הצע שינוי קטן ושמור על אותו מידע כדי להשוות.</li>
<li>בדוק שוב מול כל הקריטריונים, לא רק את השינוי שביצעת.</li>
</ol><h4 id="l02-ניגודיות-ונגישות">ניגודיות ונגישות</h4><p>היכולת לזהות טקסט חשובה יותר מדעה על צבע. אפשר לבדוק ניגודיות באמצעות
כלים מתאימים כאשר יש ערכי צבע בפועל. בדיקה בעין לבדה אינה מאשרת עמידה
בתקן נגישות. בהמשך נלמד את הכללים והבדיקות הנדרשים. כאן נסמן מה נראה קשה
לקריאה, בלי לקבוע שהוא עומד או אינו עומד בתקן רק על סמך הרושם.</p><h4 id="l02-סמלים-ועקביות">סמלים ועקביות</h4><p>אם משתמשים באיקונים, כדאי שסמלים בתפקיד דומה ייראו עקביים בגודלם
ובסגנונם, ושהמשמעות תהיה ברורה במצב שבו משתמשים בהם. סמל לא מוכר אינו
בהכרח מובן רק משום שהוא יפה; אפשר לשלב לידו מילה. אין צורך להוסיף
איקונים לתרגיל הזה אם אינם משרתים את המידע.</p><h3 id="l02-מה-אני-כבר-יודע">מה אני כבר יודע?</h3><p>חזור לניתוח הראשון שלך. סמן ליד כל עיקרון אחת משלוש אפשרויות: ״הצלחתי
לזהות ולנמק״, ״הצלחתי בעזרת הסבר״, או ״עוד לא ברור לי״. אפשר גם להשאיר
״לא ניסיתי״. אלו תיאורים שלך, לא ציונים או דירוג יכולת. עכשיו בצע את
החלק השני של תרגול ב׳ ותכנן חיזוק אחד. אם נתקעת, אפשר לבקש ביקורת על
דוגמה לאחר ניסיון.</p><h3 id="l02-נקודות-לזכור">נקודות לזכור</h3><ul>
<li>המטרה של העיצוב מסייעת להחליט מה צריך לבלוט ולהיות ברור.</li>
<li>עין עיצובית מתפתחת כשמתבוננים, מתארים, מנמקים ומשנים.</li>
<li>בבדיקת הפתיחה אין צורך להוכיח יכולת מתקדמת או להשתמש בתוכנה
חדשה.</li>
</ul><p><a href="#a02">תרגול ב׳</a> · <a href="#l03">השיעור הבא — סביבת Figma</a> · <a href="#glossary">מילון</a></p><p>להרחבה בלבד: <a href="https://www.nngroup.com/articles/principles-visual-design/">NN/g —
Principles of Visual Design in UX</a>, <a href="https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html">W3C
— Understanding Use of Color</a>.</p>`,headingAnchor:`l02-אבחון-ידע-גרפי`},{unit:`M01-U01`,version:`0.2`,unitTitle:`אבחון וכניסה להכשרה`,slot:`l03`,title:`הקמת סביבת Figma`,body:`<h3 id="l03-מה-נרצה-להשיג">מה נרצה להשיג?</h3><p>לפני שנלמד לצייר ולארגן ממשק, נוודא שיש לך מקום בטוח לעבוד בו ושאתה
יכול לחזור לקובץ. אין צורך להכיר את Figma או ליצור ממשק ביחידה הזאת.</p><p>בסיום תוכל לזהות את סוג הקובץ הדרוש, לפתוח קובץ עיצוב אישי שניתן
לערוך ולבדוק שהגישה עובדת — או לדעת לדווח על החסם ולתכנן חלופה.</p><h3 id="l03-מה-זה-figma">מה זה Figma?</h3><p>Figma Design הוא כלי לעבודה על קובצי עיצוב דיגיטליים. אפשר לעבוד בו
דרך דפדפן או יישום מחשב נתמך. הקובץ הוא סביבת עבודה לעריכה, לא רק תמונה
של תוצאה. נלמד בהמשך מהן שכבות (Layers), צורות, טקסט ופריימים (Frames),
ואיך הן יוצרות מסך שניתן לשנות.</p><p>אל תבלבל בין Figma Design לבין מוצרי Figma אחרים כגון FigJam או Figma
Make. לשיעורי היסוד נשתמש בקובצי Design ידניים. אין צורך ב-AI, ספריית
רכיבים בתשלום או Dev Mode. מסלול Starter כולל גישה בסיסית ל-Figma
Design; האפשרויות המדויקות תלויות במסלול ובהרשאות. אם יש לך חשבון מתאים
שניתן לך, השתמש בו לפי ההנחיות ולא תיצור רכישה נוספת.</p><h3 id="l03-לפני-שפותחים-קובץ">לפני שפותחים קובץ</h3><ul>
<li>השתמש במחשב עם דפדפן נתמך וחיבור לרשת שמותר לך להשתמש בה.</li>
<li>היכנס לחשבון מורשה או השתמש בחשבון אישי שמותר לך לפתוח לפי כללי
הסביבה. אל תכניס פרטי חשבון, סיסמה, קוד חד-פעמי או צילום שלהם
לתרגיל.</li>
<li>עבוד במרחב שבו מותר ליצור קובץ דמיוני לתרגול ושאינך משנה בו קבצים של
אחרים. אין צורך להעלות מסכים קיימים, לייבא נכסים או לשתף קובץ
לציבור.</li>
<li>אם מופיעה בקשת שדרוג, הרשאה או שינוי חשבון, עצור את הפעולה הזאת
ובדוק עם החונכת; אין צורך לשלם.</li>
</ul><h3 id="l03-לומדים-ופותחים-קובץ">לומדים ופותחים קובץ</h3><p>בחר דרך אחת. בשתיהן תעבוד רק במרחב האימון שלך. לא נדרש ליצור דמות,
להעלות תמונה או לשתף קובץ.</p><ul>
<li><strong>מדריך רשמי באנגלית:</strong> <a href="https://help.figma.com/hc/en-us/articles/30848209492887-Course-overview-Figma-Design-for-beginners-2025">Figma
Design for beginners — Course overview</a>, רק דרישות הקורס; לאחר מכן <a href="https://help.figma.com/hc/en-us/articles/30926129986199-FD4B-Create-your-first-design-file">Create
your first design file</a>, רק הסעיף Create a design file. עצור לפני
המשך משימת הקורס. בצע את יצירת הקובץ בעצמך תוך כדי הקריאה. חזור לכאן
לבדיקת הגישה והשמירה.</li>
<li><strong>במקום המדריך:</strong> פתח את ההוראות בעברית ובצע אותן לפי
הסדר. אם ממשק הכלי שונה, חפש את הפעולה לפי משמעותה ולא לפי מיקום
קבוע.</li>
</ul><details>
<summary>
הוראות בעברית: פתיחת קובץ עיצוב
</summary>
<div class="table-region" role="region" aria-label="טבלת מידע 4" tabindex="0"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>שלב</th>
<th>מה לעשות</th>
<th>איך תדע שהצליח?</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>1</td>
<td>היכנס דרך <a href="https://www.figma.com/">figma.com</a> בחשבון
המורשה שלך.</td>
<td>אתה רואה את מרחב הקבצים שלך.</td>
</tr>
<tr class="even">
<td>2</td>
<td>חפש פעולה ליצירת קובץ Figma Design חדש במרחב המותר לעריכה, למשל
טיוטות. אל תבחר מוצר אחר או תבנית ציבורית.</td>
<td>נפתח קובץ עיצוב עם אזור עבודה, לא רק קובץ של אדם אחר לצפייה.</td>
</tr>
</tbody>
</table>
</div></details><h3 id="l03-בדיקת-הגישה-והשמירה-לשני-הנתיבים">בדיקת הגישה והשמירה (לשני
הנתיבים)</h3><p>תן לקובץ את השם Design Academy — Practice. שנה את השם, חזור לרשימת
הקבצים, פתח שנית וודא שהשם נשמר ושיש לך הרשאת עריכה. אם נפתח לצפייה
בלבד, זו אינה סביבת עריכה. אין צורך לשנות הרשאות בעצמך. בצע פעם אחת, לא
שוב אם כבר השלמת במהלך החלופה.</p><p><a href="#v04">המחשה 4 — מפת סביבת עבודה
מושגית</a></p><figure id="v04"><h3>מפה מושגית של סביבת עבודה ב-Figma Design</h3><p>האזורים מוצגים ככרטיסי הסבר, לא לפי מיקום קבוע בממשק.</p><div class="workspace"><div><strong>אזור עבודה · Canvas</strong>המקום שבו רואים ומארגנים את העיצוב.</div><div><strong>סרגל כלים · Toolbar</strong>בחירת כלים לביצוע פעולות.</div><div><strong>חלונית שכבות · Layers</strong>רשימה של מה שנמצא בקובץ והמבנה שלו.</div><div><strong>חלונית מאפיינים · Properties</strong>הגדרות שעשויות להשתנות לפי מה שבוחרים.</div></div><figcaption>ארבעה אזורים, שמטרתם להכיר את השמות והתפקידים. הפריסה במוצר עצמו יכולה להשתנות. אין צורך להפעיל שום כלי ציור כדי לזהות אותם.</figcaption></figure><p>זהה את אזור העבודה (Canvas), סרגל הכלים (Toolbar), חלונית הניווט
והשכבות (Layers) וחלונית מאפייני העיצוב (Properties). אין צורך לשלוט בהם
עדיין. זו מפה סכמטית של אזורי עבודה, לא צילום של גרסת Figma מסוימת.
בהמשך נלמד ליצור אובייקטים, לבחור שכבות ולשנות מאפיינים.</p><h3 id="l03-אם-משהו-לא-עובד">אם משהו לא עובד</h3><div class="table-region" role="region" aria-label="טבלת מידע 5" tabindex="0"><table>
<colgroup>
<col style="width: 50%">
<col style="width: 50%">
</colgroup>
<thead>
<tr class="header">
<th>מה קרה?</th>
<th>מה אפשר לבדוק?</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>אין גישה לאתר</td>
<td>האם הרשת והדפדפן מותרים ותומכים בכלי; לא לעקוף מגבלות גישה.</td>
</tr>
<tr class="even">
<td>אין חשבון מורשה / אינך מצליח להיכנס</td>
<td>בקש עזרה מהחונכת או עקוב אחר הליך התמיכה של השירות. אל תשלח פרטי
התחברות.</td>
</tr>
<tr class="odd">
<td>אי אפשר ליצור קובץ או לשנות שם</td>
<td>אולי אתה במרחב לצפייה בלבד או הגעת למגבלה. בדוק אם יש מרחב אישי
מורשה לעריכה; אל תשנה הרשאות או מסלול בעצמך.</td>
</tr>
<tr class="even">
<td>נפתח FigJam או מוצר אחר</td>
<td>חזור לקבצים ובחר קובץ Figma Design.</td>
</tr>
<tr class="odd">
<td>אינך מוצא את הקובץ לאחר פתיחה מחדש</td>
<td>בדוק שאתה באותו חשבון ומרחב עבודה; אם עדיין לא נמצא, שמור לעצמך
תיאור קצר של מה שקרה ובקש עזרה.</td>
</tr>
</tbody>
</table>
</div><p>אפשר לעשות בינתיים את <a href="#a03">תרגול ג׳ במסלול ללא
גישה</a> על דף, וללמוד M01-U02 בלי הכלי. פעולה זו עוזרת להכיר מושגים,
אבל לא מוכיחה פתיחה או עריכה של קובץ Figma. לפני יחידת Figma מהבסיס כדאי
להשלים את הגישה.</p><h3 id="l03-נקודות-לזכור">נקודות לזכור</h3><ul>
<li>סביבת עבודה תקינה היא הכנה טכנית, לא ציון בעיצוב.</li>
<li>קובץ Design עריך הוא מקום העבודה שלך; אין צורך לייצא תמונה בשלב
הזה.</li>
<li>לא קונים, לא משנים הרשאות ולא משתפים מידע פרטי כדי להשלים את
התרגול.</li>
</ul><p><a href="#a03">תרגול ג׳</a> · <a href="#glossary">מילון</a> · <a href="#reflect">סיכום
ובחירת המשך</a></p><p>מקורות עזר רשמיים: <a href="https://help.figma.com/hc/en-us/articles/30925881896727-FD4B-Navigate-Figma-Design-files">ניווט
בקובצי Figma Design</a>, <a href="https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview">Starter
plan</a>. הקריאה באנגלית אופציונלית, והצעדים בעברית מספיקים לניסיון
הראשוני.</p>`,headingAnchor:`l03-הקמת-סביבת-figma`},{unit:`M01-U01`,version:`0.2`,unitTitle:`אבחון וכניסה להכשרה`,slot:`practice`,title:`תרגולי הליבה והרפלקציה`,body:`<p>התרגולים נועדו לגלות מה כבר מובן לך ולתרגל הסבר ובדיקה, לא לבחון אותך
בציון. כתוב לעצמך, שרטט על נייר או הסבר בקול. אפשר להשתמש בתיאור
הטקסטואלי במקום בהמחשה. בצע את הניסיון לפני פתיחת דוגמת המשוב, ובחר מה
תרצה לחזק.</p><p><a id="a01"></a></p><h3 id="practice-תרגול-א-לתכנן-את-העבודה-כמעצב">תרגול א׳ — לתכנן את העבודה
כמעצב</h3><p><strong>תרחיש:</strong> ספרייה שכונתית רוצה לאפשר הרשמה למפגש קריאה
לילדים. ההורה צריך לדעת את מועד המפגש ואת זמינות המקומות. כרגע הספרייה
מוסרת מידע בכרזה. היא שוקלת מערכת הרשמה, אך עוד לא ידוע איך מתנהל
האישור. אין צורך לעצב את המסך.</p><p><strong>מה תעשה?</strong></p><ol type="1">
<li>כתוב התייחסות אחת שרלוונטית הן לכרזה והן למערכת, ואחת שנדרשת במיוחד
במערכת.</li>
<li>רשום שאלה אחת שהיית מברר עם המשתמש או המידע הקיים, ושאלה אחת לכל אחד
מהשותפים: מנהל המוצר והמפתח.</li>
<li>כתוב הצעה איך הצוות יכול לברר אם שינוי אחד עוזר, לפני או אחרי
מימושו. אין צורך לתכנן מחקר מלא.</li>
</ol><p><strong>לפני ניסיון — מה לבדוק בעצמי?</strong></p><ul>
<li>זיהיתי גם שיקול חזותי וגם התנהגות או מצב שמשתנה.</li>
<li>תיארתי שאלות או אחריות של שותפים, לא הצגתי את המעצב כאדם שפועל
לבד.</li>
<li>הצעתי דרך לברר או לבדוק קושי במקום להבטיח פתרון מראש.</li>
</ul><details>
<summary>
דוגמה חלקית אחרי ניסיון
</summary>
<p>גם הכרזה וגם המערכת צריכות להציג בצורה ברורה את שם המפגש והמועד.
במערכת צריך לדעת גם מה קורה אם המקום האחרון נתפס או אם ההרשמה טרם אושרה.
שאלה למשתמש: איך הוא מבין שיש מקום? שאלה למנהל המוצר: מה חיוני שהמשתמש
יוכל לעשות? שאלה למפתח: כיצד המערכת יודעת שהמקום נשמר?</p>
<p>אפשר למשל להמחיש שני מצבי הרשמה ולבקש מאדם להסביר מה הוא חושב שקרה
ומה יעשה הלאה. אלה כיווני בדיקה, לא ראיות לכך שאנשים אכן מתקשים. בדוק
אילו שאלות שונות בחרת ומה הן יעזרו לברר. אין תשובה עיצובית אחת.</p>
</details><p>אם נתקעת, נסה להתחיל בתיאור התפקידים מהשיעור, ורק אחר כך לבקש רמז
מתייחס לניסיון שלך.</p><p><a id="a02"></a></p><h3 id="practice-תרגול-ב-לזהות-ולנמק-ידע-גרפי">תרגול ב׳ — לזהות ולנמק ידע
גרפי</h3><p><strong>תרחיש:</strong> דמיין שהורה בודק אם סדנת צילום בקהילה מתאימה
לו. עליו לאתר במהירות את שם הסדנה, מועד, מיקום ומה הפעולה הבאה. נתונים
זהים מופיעים בשתי חלופות תצוגה.</p><p><a href="#v03">כרטיסי ההשוואה</a></p><figure id="v03"><h3>אבחון חזותי: שתי תצוגות של אותו מידע</h3><p>המטרה: לזהות את שם הסדנה, המועד, המיקום והפעולה הבאה. נסה לתאר הבדלים לפני פתיחת המשוב בתרגול.</p><div class="pair"><div class="panel"><h4>כרטיס א׳</h4><div class="cardA"><p class="date">יום ד׳ · 17:00</p><p class="title">סדנת צילום</p><p class="place">מרכז תרבות שכונתי</p><span class="next">הרשמה</span></div></div><div class="panel"><h4>כרטיס ב׳</h4><div class="cardB"><p class="title">סדנת צילום</p><p class="date">יום ד׳ · 17:00</p><p class="place">מרכז תרבות שכונתי</p><span class="next">הרשמה</span></div></div></div><figcaption><details><summary>תיאור מבני שקול (לפי הצורך)</summary><p>בשני הכרטיסים מופיע אותו תוכן: סדנת צילום, יום ד׳ בשעה 17:00, מרכז תרבות שכונתי, הרשמה. בא׳ המועד גדול ובמרכז, שם האירוע קטן יותר ומיושר לצד אחר, המיקום בצד הנגדי והפעולה בתוך מסגרת קטנה; המרחקים שונים. בב׳ שם הסדנה גדול ובולט, פרטי הזמן והמקום מיושרים יחד, והפעולה מופיעה במשטח כחול לרוחב הכרטיס. לא מוצגת כאן קביעה איזה כרטיס מצליח יותר במחקר; בדוק ביחס למטרה. התיאורים מאפשרים ניתוח מושגי, לא מדידה של דיוק חזותי.</p></details></figcaption></figure><h4 id="practice-חלק-1-נקודת-הפתיחה-לפני-קריאת-שיעור-2-אם-אפשר">חלק 1 — נקודת
הפתיחה (לפני קריאת שיעור 2, אם אפשר)</h4><p>הבט בשתי החלופות. אם קשה להשתמש בהמחשה החזותית, קרא את התיאורים
המבניים המצורפים לה (הדבר מאפשר תרגול הבנת יחסים, לא הערכה של דיוק
חזותי). ללא דוגמה או AI בשלב הזה, זהה מה קל או קשה להבין. אם כבר נחשפת
להסבר או שאינך בטוח אם נחשפת, אל תתייחס לניסיון כאל אבחון לפני
חשיפה.</p><ul>
<li>סמן על נייר או רשום עד שלושה הבדלים שמצאת. נסה לתאר למשל גודל טקסט,
יישור, מרחק, שימוש בצבע או עקביות.</li>
<li>כתוב ליד כל הבדל כיצד הוא עשוי להשפיע על קריאת המידע.</li>
<li>בחר שינוי קטן אחד בכרטיס א׳ ושרטט אותו או תאר אותו במילים, בלי לשנות
את התוכן.</li>
</ul><p>אין צורך לדעת שמות מקצועיים. אם נתקעת, רשום מה לא ברור ועבור לשיעור.
שמור את הניסיון כפי שהוא אם תרצה להשוות לאחר הלמידה. אין צורך בשיתוף.
לאחר הניסיון <a href="#l02">עבור לשיעור 2</a> ואז חזור לחלק 2
של התרגול.</p><h4 id="practice-חלק-2-אחרי-הלמידה">חלק 2 — אחרי הלמידה</h4><p>קרא את <a href="#l02">שיעור 2</a>. חזור לניסיון הראשון, או
בצע עכשיו ניסיון אם לא עשית זאת. חפש אם ההבחנות שלך מדויקות ומבוססות על
משהו שמופיע בכרטיס. בדוק אם השינוי שהצעת שומר על שם, מועד, מיקום ופעולה.
סמן נושא אחד לחיזוק ובחר דרך לתרגל אותו שוב. אפשר להשתמש בשמות
המקצועיים, אבל אין חובה לזכור את האיות באנגלית.</p><p><strong>צ׳קליסט לבדיקה עצמית</strong></p><ul>
<li>תיארתי פרט נראה ומדויק ולא רק ״יפה/מכוער״.</li>
<li>הסברתי קשר אפשרי למטרה של קריאת המידע.</li>
<li>ניסיתי שינוי אחד ששומר על המידע ומשרת את אותה מטרה.</li>
<li>סימנתי מה ביצעתי בעצמי, מה הבנתי בסיוע ומה דרוש לחיזוק.</li>
</ul><details>
<summary>
דוגמת ניתוח אחרי שני חלקי התרגול
</summary>
<p>בכרטיס א׳ התאריך דומיננטי מאוד, הכותרת קטנה יחסית, ופרטי הסדנה
והפעולה אינם מאורגנים על ציר משותף. ייתכן שיהיה קשה לזהות תחילה מה מוצע
או לסרוק את הפרטים. בכרטיס ב׳ בולט שם הסדנה, הפרטים מסודרים יחד והפעולה
מופיעה בבירור. הסדר מתאים למטרה שבתרגיל, אך לא נבדק עם משתמשים. בכרטיס
א׳ עדיין יש פרטים שימושיים: התאריך כתוב במפורש ופעולת ההרשמה מתוארת
במילה.</p>
<p>שינוי אפשרי: להעלות את שם הסדנה ברמת ההיררכיה ולבדוק שהמועד נשאר קל
לקריאה. אם זיהית גם בעיית יישור או קרבה, תאר אותה במדויק. אין חובה שכל
הפריטים יהיו גדולים או שווים בגודלם. בתיאור טקסטואלי אפשר להבין יחסים,
אבל לא לאמת דיוק ריווח, משקל או נראות בפועל.</p>
</details><p><strong>עזרה אחרי ניסיון:</strong> אפשר להשוות להסבר, לבקש צעד אחד
לשיפור או לשאול AI ״איזו תצפית שלי אינה מבוססת על מה שרואים? שאל אותי
לפני שתציע תיקון״. אל תבקש ממנו לתת ציון או להחליט במקומך מה אתה
יודע.</p><p><a id="a03"></a></p><h3 id="practice-תרגול-ג-להכין-מקום-עבודה-ודרך-לחזור-אליו">תרגול ג׳ — להכין מקום
עבודה ודרך לחזור אליו</h3><p><strong>אם יש גישה ל-Figma:</strong> בצע את השלבים בשיעור 3. פתח קובץ
Design דמיוני חדש בשם Design Academy — Practice, זהה את ארבעת האזורים
העיקריים, נסה לחזור לרשימת הקבצים ולפתוח אותו שוב. אין צורך לצייר; בדוק
שאפשר לערוך (למשל שינוי השם ושמירתו). אל תשתף צילום עם חשבון, שמות
צוותים או פרטים אישיים.</p><p><strong>אם אין גישה:</strong> על דף צור ארבעה אזורים עם השמות Canvas,
Toolbar, Layers ו-Properties. ליד כל אחד כתוב מה עושים בו, ורשום לעצמך
מה מונע פתיחה או עריכה והפעולה הבאה הבטוחה (למשל בדיקת גישה מורשית עם
החונכת). זו חלופת הכנה מושגית — לא תחליף לראיית פתיחה/עריכה.</p><p><strong>בדוק את עצמך</strong></p><ul>
<li>זיהיתי את סוג הקובץ וסביבת העבודה המתאימים בלי לרכוש דבר.</li>
<li>אם הצלחתי לפתוח, הקובץ נקרא בשם ברור ואני יכול למצוא אותו שוב
ולערוך.</li>
<li>אם לא הצלחתי, אני יודע מה ניסיתי ומה עוד צריך לבדוק. אינני מסמן את
הגישה כתקינה.</li>
<li>אינני צריך למסור פרטי חשבון או לשתף קובץ לציבור כדי לעשות זאת.</li>
</ul><details>
<summary>
דוגמת משוב אחרי ניסיון
</summary>
<p>״פתחתי קובץ Design חדש ושיניתי את שמו. לאחר שחזרתי לרשימה מצאתי אותו
בשם החדש, והצלחתי לשנות את השם שוב. אינני מכיר עדיין את כלי הציור — זה
בדיוק מה שנלמד בהמשך.״</p>
<p>אם במקום זאת הצלחתי רק לפתוח קובץ לצפייה: ״מצאתי קובץ, אבל אין לי
אפשרות לשנות את שמו. נדרש לברר הרשאת יצירה/עריכה.״ הבדל זה חשוב יותר
מלסמן שהתרגיל הושלם.</p>
</details><p><a id="reflect"></a></p><h3 id="practice-רפלקציה-ובחירת-צעד-הבא">רפלקציה ובחירת צעד הבא</h3><p>נסה לענות בלי לפתוח את החומר:</p><ul>
<li>מה מתווסף לשיקול החזותי כאשר מערכת מגיבה לפעולה?</li>
<li>עם מי בצוות היית בודק שאלת מוצר או מגבלה טכנית?</li>
<li>איזה עיקרון גרפי הייתי רוצה לחזק, ומה זיהיתי בעצמי בדוגמה?</li>
<li>האם סביבת Figma שלי מוכנה, ואם לא — מה כדאי לעשות בהמשך?</li>
</ul><p>אם תרצה, בחר דוגמה ושוחח עם החונכת: הראה פרט שבחרת, הסבר למה הוא
משמעותי, ובקש התייחסות לחוזקה אחת ולצעד שיפור אחד. אפשר לחזור ולנסות
בעצמך. לא צריך להגיש באופן שוטף או לקבל אישור כדי להמשיך.</p><p>אפשר להמשיך ל-M01-U02 עם ההבחנה בין תוצר גרפי למערכת והבנה ראשונית של
תפקיד המעצב. אם ההבחנה עדיין לא ברורה, חזור לדוגמת הסדנה. Figma נדרש
בהמשך ב-M01-U03; אם עוד אין גישה, המשך בחומר שאינו תלוי בכלי ובקש עזרה
בהקמת הסביבה.</p><p><a href="#start">חזרה ליחידה</a> · <a href="#glossary">מילון
מושגים</a></p>`,headingAnchor:`practice-תרגולי-הליבה-והרפלקציה`},{unit:`M01-U01`,version:`0.2`,unitTitle:`אבחון וכניסה להכשרה`,slot:`glossary`,title:`מילון מושגים`,body:`<p>המילון נועד לעזרה בזמן הלמידה, לא לשינון חובה.</p><div class="table-region" role="region" aria-label="טבלת מידע 6" tabindex="0"><table>
<colgroup>
<col style="width: 25%">
<col style="width: 25%">
<col style="width: 25%">
<col style="width: 25%">
</colgroup>
<thead>
<tr class="header">
<th>עברית</th>
<th>English</th>
<th>הסבר קצר</th>
<th>שיעור</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>עיצוב גרפי</td>
<td>Graphic Design</td>
<td>תקשורת חזותית באמצעות קומפוזיציה, טיפוגרפיה, צבע ועוד.</td>
<td>1</td>
</tr>
<tr class="even">
<td>ממשק משתמש</td>
<td>User Interface (UI)</td>
<td>נקודת המגע של אדם עם המערכת.</td>
<td>1</td>
</tr>
<tr class="odd">
<td>חוויית משתמש</td>
<td>User Experience (UX)</td>
<td>החוויה הרחבה במפגש עם מוצר או שירות.</td>
<td>1</td>
</tr>
<tr class="even">
<td>עיצוב מוצר</td>
<td>Product Design</td>
<td>הבנה ועיצוב של פתרון מוצרי, כולל צרכים, ממשק, התנהגות ובדיקה.</td>
<td>1</td>
</tr>
<tr class="odd">
<td>משתמש</td>
<td>User</td>
<td>אדם המשתמש במוצר או בשירות.</td>
<td>1</td>
</tr>
<tr class="even">
<td>מנהל מוצר</td>
<td>Product Manager (PM)</td>
<td>תפקיד העוסק במטרות, היקף ועדיפויות המוצר עם הצוות.</td>
<td>1</td>
</tr>
<tr class="odd">
<td>איטרציה</td>
<td>Iteration</td>
<td>חזרה ושיפור בעקבות למידה על הבעיה או הפתרון.</td>
<td>1</td>
</tr>
<tr class="even">
<td>בקרת איכות</td>
<td>Quality Assurance (QA)</td>
<td>בדיקה ושיפור של איכות ההתנהגות או התוצר ביחס למה שנדרש.</td>
<td>1</td>
</tr>
<tr class="odd">
<td>היררכיה חזותית</td>
<td>Visual Hierarchy</td>
<td>דגשים שמסמנים רמות חשיבות.</td>
<td>2</td>
</tr>
<tr class="even">
<td>יישור</td>
<td>Alignment</td>
<td>הצבה ביחס לציר או קו משותף.</td>
<td>2</td>
</tr>
<tr class="odd">
<td>קרבה וריווח</td>
<td>Proximity &amp; Spacing</td>
<td>מרחקים שעוזרים להבחין בקבוצות וביחסים.</td>
<td>2</td>
</tr>
<tr class="even">
<td>טיפוגרפיה</td>
<td>Typography</td>
<td>בחירה וסידור של טקסט ואותיות.</td>
<td>2</td>
</tr>
<tr class="odd">
<td>ניגודיות</td>
<td>Contrast</td>
<td>הבדל חזותי, למשל בין טקסט לרקע.</td>
<td>2</td>
</tr>
<tr class="even">
<td>עקביות</td>
<td>Consistency</td>
<td>שימוש בשפה דומה לתפקידים דומים ושינויים מנומקים.</td>
<td>2</td>
</tr>
<tr class="odd">
<td>קובץ עיצוב</td>
<td>Design file</td>
<td>סביבת עבודה ליצירה ועריכה של עיצובים ב-Figma Design.</td>
<td>3</td>
</tr>
<tr class="even">
<td>אזור עבודה</td>
<td>Canvas</td>
<td>המרחב שבו מוצגים אובייקטים ופריימים.</td>
<td>3</td>
</tr>
<tr class="odd">
<td>סרגל כלים</td>
<td>Toolbar</td>
<td>אזור בחירת כלים ופעולות.</td>
<td>3</td>
</tr>
<tr class="even">
<td>שכבות</td>
<td>Layers</td>
<td>אובייקטים או קבוצות המאורגנים בקובץ העיצוב.</td>
<td>3</td>
</tr>
<tr class="odd">
<td>מאפיינים</td>
<td>Properties</td>
<td>הגדרות שאפשר לראות או לשנות לפי האובייקט שנבחר.</td>
<td>3</td>
</tr>
<tr class="even">
<td>פריים</td>
<td>Frame</td>
<td>מיכל עריך שמארגן תוכן; נלמד לבנות אותו ביחידה 3.</td>
<td>3</td>
</tr>
</tbody>
</table>
</div><p><a href="#start">חזרה ליחידה</a></p>`,headingAnchor:`glossary-מילון-מושגים`},{unit:`M01-U02`,version:`0.6`,unitTitle:`מגרפיקה לחשיבה מוצרית`,slot:`start`,title:`התחלת היחידה`,body:`<h3 id="start-לפני-שמתחילים" class="lesson-subheading">לפני שמתחילים</h3><p>כדאי להכיר את ההבדל הבסיסי בין עיצוב גרפי לעיצוב מוצר. עיצוב גרפי
מעביר מידע ומסר; בעיצוב מוצר דיגיטלי חשוב גם להבין מה המשתמש מנסה לעשות
וכיצד המערכת מגיבה לפעולותיו. אם זה חדש לך, אפשר להתחיל כאן ולחזור
ליחידה הקודמת בהמשך. אין צורך להכיר Figma. במסגרת ההכשרה החונכת עשויה
להציע ניסיון פתיחה לפני קריאת החומר; אפשר לבחור שלא להשתתף ולהמשיך
ללמוד. אם תבחר להשתתף, נסה ללא חומרי לימוד או AI; אפשר לבקש הבהרה
ניטרלית והתאמת נגישות.</p><h3 id="start-פתיחה" class="lesson-subheading">פתיחה</h3><h4 id="start-מה-נלמד-ולמה">מה נלמד ולמה?</h4><p>ביחידה הזאת תחבר את מה שאתה מכיר מעיצוב גרפי לחשיבה על מוצרים
דיגיטליים. תלמד להסתכל על ממשק לא רק דרך המראה שלו, אלא גם דרך המטרה של
האדם שמשתמש בו.</p><p>בסיום היחידה תוכל לתאר משתמש ומשימה, לנסח בעיה בלי לקבוע פתרון מראש,
ולזהות שלושה פרטים שונים בממשק שעשויים להקשות על ביצוע המשימה. תוכל
להסביר מדוע הם חשובים, בלי לטעון שראית התנהגות שלא נצפתה בפועל.</p><h4 id="start-איך-לומדים">איך לומדים?</h4><ul>
<li>מומלץ להתחיל בשלושת השיעורים לפי הסדר. אם תרצה, אפשר לחזור לכל חלק
או להמשיך ולחזור אליו בהמשך. הדוגמאות דמיוניות.</li>
<li>נסה לענות על שאלות ההבנה לפני שחוזרים להסבר. כתוב לעצמך בקובץ מקומי
או על דף, או אמור בקול את התשובה.</li>
<li>שלושת תרגולי הליבה נועדו לבנות את היכולת שלך, מהכוונה מפורטת ועד
ליישום עצמאי. כדאי לבצע את כולם; אם דילגת על תרגול, הוא עדיין מחכה לך.
אפשר להמשיך ולחזור אליו.</li>
<li>השתמש בצ׳קליסט ובדוגמאות לאחר ניסיון. התוצרים נשארים אצלך; אין צורך
לשלוח אותם או להמתין לבדיקה. אפשר לבחור תוצר לשיחה מקצועית עם
החונכת.</li>
<li>אם מונח אינו מוכר, פתח את <a href="#glossary">מילון המושגים</a>.
בשיעורים 2 ו־3 תלמד באמצעות סרטון עברי שנבחר עבורך, או באמצעות הסבר
מלא כאן. בחר דרך אחת, לא את שתיהן. אחרי הסרטון חזור להמשך השיעור ולתרגול
המקומי; החלופה המקומית זמינה ללא הרשמה לקורס חיצוני.</li>
</ul><p>אין צורך לעצב ב-Figma, להתקין תוכנה או לייצר ממשק חדש. אם משהו אינו
ברור, כדאי לשאול. השתמש רק בדוגמאות דמיוניות או במידע ציבורי שמותר
להשתמש בו.</p><h4 id="start-השיעורים">השיעורים</h4><ol type="1">
<li><a href="#l01">משתמש, מטרה והקשר</a></li>
<li><a href="#l02">ההבדל בין בעיה לפתרון</a></li>
<li><a href="#l03">ניתוח ממשק מול תוצר סטטי</a></li>
</ol><h3 id="start-המשך-הדרך" class="lesson-subheading">המשך הדרך</h3><ul>
<li><a href="#practice">תרגולי ליבה א׳–ג׳</a> לצד צ׳קליסט
ודוגמאות.</li>
<li>שיחה מקצועית ושיפור לפי הצורך.</li>
<li>סיכום וחיזוק לקראת ההמשך.</li>
</ul><p><a href="#v06">להמחשה הראשונה</a> — קובץ HTML
שניתן לשמור ולפתוח בדפדפן. בכל שיעור קיים תיאור טקסטואלי של תוכן
ההמחשות. לחלק מהתרחישים יש כמה חלופות; אין תשובה עיצובית יחידה.</p>`,headingAnchor:null},{unit:`M01-U02`,version:`0.6`,unitTitle:`מגרפיקה לחשיבה מוצרית`,slot:`l01`,title:`שיעור 1 · משתמש, מטרה והקשר`,body:`<h3 id="l01-למה-הנושא-חשוב" class="lesson-subheading">למה הנושא חשוב?</h3><p>דמיין שקיבלת משימה לעצב מסך לקביעת תור במרכז קהילתי. כבר יש לך ידע
בבחירת צבעים, טיפוגרפיה וקומפוזיציה. אפשר להתחיל לעצב מסך יפה, אך לפני
כן כדאי להבין: מי אמור להשתמש בו, מה הוא מנסה להשיג ובאיזו סיטואציה הוא
עושה זאת?</p><p>המסך הוא אמצעי, לא בהכרח המטרה. אדם בדרך כלל לא נכנס למערכת רק כדי
להפעיל כפתורים: הוא מנסה לבצע משהו שמועיל לו או לעבודתו. לכן ההחלטות
החזותיות שלנו צריכות לשרת גם את המשימה. אין בכך הפחתה מערך העיצוב הגרפי
— גם הוא מבוסס על קהל, מסר והקשר. במוצר אינטראקטיבי נוסף הצורך לחשוב
כיצד הממשק מסייע לאדם לפעול ומה קורה בתגובה לפעולה.</p><p>בסיום השיעור תוכל: - לזהות משתמש, מטרה ומשימה בתרחיש נתון. - להסביר
איך התנאים שבהם משתמשים במוצר עשויים להשפיע על העיצוב. - להפריד בין מידע
שניתן בתרחיש לבין הנחה שצריך לבדוק.</p><h3 id="l01-אותו-תור-מצב-אחר" class="lesson-subheading">אותו תור, מצב אחר</h3><p>דמיין תושבת המזמינה תור ביום ב׳ ב־15:30 מהטלפון שלה. בפעם הראשונה היא
יכולה להמשיך בלי הפרעה. בפעם השנייה היא מקבלת שיחה מיד לאחר שבחרה שעה
ולפני שלחצה על אישור. היא חוזרת למסך התורים כשהשיחה מסתיימת.</p><p><a href="#v06">השוואה: אותה הזמנה עם ובלי
הפרעה</a></p><figure id="v06"><h4>אותו תור, מצב אחר</h4><div class="visual" aria-hidden="true"><div class="panel"><p class="kicker">ללא הפרעה</p><div class="mock"><div class="bar">בחירת תור</div><div class="screen"><h4>יום ב׳</h4><div class="field">14:00</div><div class="field selected">נבחר · 15:30</div><div class="btn">קבע תור</div></div></div><p>ממשיכה ישירות לאישור.</p></div><div class="panel"><p class="kicker">עם הפרעה</p><div class="mock"><div class="bar">בחירת תור</div><div class="screen"><h4>יום ב׳</h4><div class="field">14:00</div><div class="field selected">נבחר · 15:30</div><div class="btn">קבע תור</div></div></div><p>שיחת טלפון → חוזרת למסך. האם הבחירה תישמר?</p></div></div><figcaption>שני המצבים זהים עד רגע ההפרעה: אותה תושבת, טלפון, בחירה ביום ב׳ ב־15:30 ולפני אישור. משמאל או מימין מוצג מצב ללא הפרעה ומצב עם שיחה. לאחר החזרה, שמירת הבחירה או אובדנה הן אפשרויות שצריך לבדוק; אין כאן תוצאת בדיקה.</figcaption></figure><p>בשני המצבים אותה תושבת, אותו טלפון, אותה שעה ואותה משימה. <strong>רק
ההפרעה השתנתה.</strong> אם הבחירה נשמרת, ייתכן שיהיה קל יותר לחזור
ולהמשיך; אם אינה נשמרת, יהיה עליה לבחור שוב. עדיין איננו יודעים איך
המערכת מתנהגת בפועל.</p><p>לנסיבות שבהן משתמשים במוצר קוראים <strong>הקשר השימוש (Context of
Use)</strong>: מי משתמש, מה מטרתו ומה עליו לעשות, אילו משאבים עומדים
לרשותו (למשל מכשיר), ובאיזו סביבה או נסיבות הוא פועל. אין מדובר בתנאי
שימוש משפטיים. גם ללא שינוי במטרה, שינוי בהקשר עשוי לשנות איזה עיצוב
יעזור.</p><h3 id="l01-ארבע-שאלות-שמקדימות-את-העיצוב" class="lesson-subheading">ארבע שאלות שמקדימות את
העיצוב</h3><div class="table-wrap" role="region" tabindex="0" aria-label="טבלה בשיעור"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>מושג</th>
<th>שאלה</th>
<th>דוגמה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>משתמש (User)</td>
<td>מי משתמש במוצר?</td>
<td>תושבת שקובעת תור לעצמה</td>
</tr>
<tr class="even">
<td>מטרה (Goal)</td>
<td>מה היא רוצה להשיג?</td>
<td>לקבל שירות במועד מתאים</td>
</tr>
<tr class="odd">
<td>משימה (Task)</td>
<td>מה עליה לבצע לשם כך?</td>
<td>למצוא מועד פנוי ולהזמין אותו</td>
</tr>
<tr class="even">
<td>הקשר השימוש (Context of Use)</td>
<td>מי פועל, באיזו משימה, עם אילו משאבים ובאילו נסיבות?</td>
<td>אותה תושבת בטלפון, פעם ברצף ופעם לאחר הפרעה</td>
</tr>
</tbody>
</table>
</div><p>בחירת שעה או לחיצה על אישור הן פעולות (Actions), צעדים אפשריים בדרך
למטרה. המטרה אינה הכפתור: היא התוצאה שאותה האדם רוצה להשיג.</p><p>חשוב לתאר מאפיינים שמשפיעים על המשימה — ידע, יכולות, מכשיר, זמן,
הפרעות או נגישות — ולא להמציא תיאור אישיות. עכשיו נרחיב את הדוגמה: מה
קורה כשגם האדם והתפקיד משתנים?</p><h3 id="l01-דוגמה-מונחית-מרכז-קהילתי" class="lesson-subheading">דוגמה מונחית: מרכז קהילתי</h3><p>נניח שבמרכז קהילתי אפשר לקבוע תור בשתי דרכים: לבד דרך הטלפון, או
בעזרת עובד הקבלה במרכז. בשני המקרים משתמשים באותו יומן תורים. ביום ב׳
פנויים שני מועדים: 14:00 ו־15:30. תושבת יכולה להגיע רק אחרי 15:00. היא
מזמינה לעצמה בטלפון ולעיתים דעתה מוסחת. עובד הקבלה מזמין עבור תושב
שממתין מולו ומבקש את 15:30. הוא עובד במחשב וצריך לוודא עבור מי נקבע התור
ובאיזו שעה. זהו תרחיש דמיוני.</p><div class="table-wrap" role="region" tabindex="0" aria-label="טבלה בשיעור"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th></th>
<th>תושבת</th>
<th>עובד קבלה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>משתמש</td>
<td>מי שקובעת תור לעצמה</td>
<td>מי שקובע תור עבור אדם אחר</td>
</tr>
<tr class="even">
<td>מטרה</td>
<td>לקבל שירות במועד שמתאים לה</td>
<td>לסייע לתושב לקבל תור נכון</td>
</tr>
<tr class="odd">
<td>משימה</td>
<td>למצוא שעה פנויה מתאימה ולהזמין</td>
<td>להזין פרטי הזמנה, לבחור מועד ולוודא אישור</td>
</tr>
<tr class="even">
<td>הקשר</td>
<td>טלפון, הפרעות, יכולה להגיע רק אחרי 15:00</td>
<td>מחשב בעמדת קבלה, אדם ממתין</td>
</tr>
</tbody>
</table>
</div><p>בהמחשה למטה, שני המסכים מציגים את אותו יומן ואותן שעות. לתושבת חשוב
למצוא את 15:30, כי 14:00 מוקדם מדי. לעובד חשוב לראות גם עבור מי הוא
מזמין, כדי שהתור לא ישויך לאדם אחר. לאחר ההזמנה צריך לוודא שהיא הצליחה.
כדאי לבדוק גם אם התושבת יכולה להמשיך אחרי הפרעה. המסכים מדגימים כיוון
עיצוב אפשרי, לא דרישה שנבדקה. אין הכרח ליצור שני מסכים נפרדים: ייתכן
שמסך אחד יתאים לשני המצבים.</p><p><a href="#v01">פתח את ההמחשה החזותית</a> (מסכי
דמה; תיאור שקול מופיע בגוף השיעור).</p><figure id="v01"><h4>אותה מערכת, שני הקשרי שימוש</h4><p><strong>יומן משותף של המרכז הקהילתי:</strong> יום ב׳, 14:00 ו־15:30 פנויים.</p><div class="visual" aria-hidden="true"><div class="panel"><p class="kicker">תושבת · מזמינה לעצמה בטלפון</p><div class="mock"><div class="bar">מערכת התורים · המרכז הקהילתי</div><div class="screen"><p class="mock-title">יום ב׳ — בחירת שעה</p><div class="field"><bdi>14:00</bdi></div><div class="field selected">נבחר · <bdi>15:30</bdi></div><div class="btn">קביעת תור</div></div></div><p class="small">יכולה להגיע רק אחרי 15:00. לכן 15:30 מתאים לה.</p></div><div class="panel"><p class="kicker">עובד קבלה · מזמין במחשב עבור תושב</p><div class="mock"><div class="bar">מערכת התורים · המרכז הקהילתי</div><div class="screen"><p class="mock-title">יום ב׳ — קביעת תור עבור תושב</p><div class="field">עבור: תושב לדוגמה</div><div class="field"><bdi>14:00</bdi></div><div class="field selected">נבחר · <bdi>15:30</bdi></div><div class="btn">קביעת תור</div></div></div><p class="small">התושב ביקש 15:30. העובד צריך לבדוק גם עבור מי התור.</p></div></div><figcaption>בשני המסכים אותו יומן ואותם מועדים. התושבת בוחרת 15:30 כי 14:00 מוקדם מדי; העובד בוחר 15:30 עבור התושב ומזהה את מי שעבורו הוא מזמין. בשניהם נדרש אישור מהמערכת לאחר קביעת התור; עצם הלחיצה אינה אישור. הפרעות אינן מוצגות במסכים, וצריך לבדוק את השפעתן בנפרד. אלה כיווני עיצוב אפשריים, לא דרישה לשני מסכים ולא תוצאות בדיקה.</figcaption></figure><p><strong>המחשה טקסטואלית — מטרה אינה פעולה:</strong></p><p>מטרה: לקבל שירות בשעה מתאימה<br>
↓<br>
משימה: לקבוע תור<br>
↓<br>
פעולות אפשריות בממשק: בדיקת מועדים → בחירת מועד → אישור</p><p>המבנה מציג דרך אפשרית בלבד. אם השירות מאפשר לקבל את אותה תוצאה בדרך
אחרת, הפעולות עשויות להשתנות והמטרה להישאר זהה.</p><h3 id="l01-מה-אנחנו-יודעים-ומה-אנחנו-מניחים" class="lesson-subheading">מה אנחנו יודעים ומה אנחנו
מניחים?</h3><p>בדוגמה נתון שהתושבת יכולה להגיע רק אחרי 15:00. לא נתון שהיא מעדיפה
לוח שנה על פני רשימת שעות, שהיא חסרת סבלנות או שהיא תנטוש את המערכת אם
תצטרך לחזור למסך קודם. אלה הנחות (Assumptions). במוצר אמיתי צריך לאסוף
ראיות כדי לברר אם הן מתאימות למשתמשים הרלוונטיים. למשל, אפשר לשוחח עם
משתמשים, לצפות במשימה או לבדוק מידע קיים. בהמשך ההכשרה נלמד כיצד עושים
זאת.</p><p>טעות נפוצה: לתאר את המשתמש כ״כל מי שיש לו טלפון״. זו הגדרה רחבה מדי
כשיש הבדל משמעותי בין תושבים לעובדים במשימה שלהם. עם זאת, לא צריך להמציא
קבוצת משתמשים חדשה לכל הבדל קטן. החלוקה מועילה כשהיא משנה צורך, משימה או
הבדל משמעותי בהקשר השימוש.</p><p>טעות נוספת: להסיק שהמטרה היא ״ללחוץ על הכפתור הכחול״. כפתור הוא אמצעי
אפשרי לביצוע משימה. אפשר לבדוק תחילה מה האדם צריך להשיג, ורק אחר כך
לשקול את הפעולה המתאימה.</p><p>יש מצבים שבהם המטרה כבר ברורה ומתועדת, ואין צורך להתחיל מחקר מלא בכל
שינוי קטן. גם אז כדאי לוודא שהמידע הקיים מתאים לשינוי ולתעד מה עדיין לא
ידוע. אין כלל שלפיו חייבים להשתמש בשיטה אחת או במספר קבוע של שאלות בכל
משימה.</p><h3 id="l01-בדוק-את-עצמך-מצב-חדש" class="lesson-subheading">בדוק את עצמך — מצב חדש</h3><p>אדם מזמין ציוד במחשב בספרייה. פעם הוא ממשיך ברצף ופעם עליו להפסיק
ולחזור. בלי להסתכל בדוגמה, הסבר מה נשאר זהה, מה השתנה, מה עשוי לעזור ומה
אינך יודע. השווה לאחר מכן לרעיון של הדוגמה הראשונה: שינוי בנסיבות אינו
בהכרח שינוי במטרה.</p><h3 id="l01-תרגול-הבנה-עצמי-וסיכום" class="lesson-subheading">תרגול הבנה עצמי וסיכום</h3><p>חזור לדוגמת התושבת. כתוב במילים שלך את המטרה, המשימה ומאפיין אחד של
הקשר השימוש; סמן בנפרד דבר אחד שלא ידוע לך ותרצה לבדוק. לאחר הניסיון,
חזור לטבלת הדוגמה ובדוק: האם תיארת תוצאה ולא כפתור? האם המאפיין באמת
ניתן בתרחיש? האם סימנת את מה שאינך יודע במקום להציגו כעובדה? אין צורך
להציע עיצוב, ואפשר להיעזר בחומר השיעור. זו הזדמנות לחזק את ההבנה על
דוגמה שכבר למדת.</p><p>נקודות לזכור: משתמש אינו בהכרח רק הלקוח הסופי; מטרה היא תוצאה רצויה;
משימה מתארת מה צריך לבצע; הקשר השימוש כולל את האדם, המטרה, המשימה,
המשאבים והסביבה. הנחות נשארות הנחות עד שנבדקו.</p><h3 id="l01-המשך-ומקורות" class="lesson-subheading">המשך ומקורות</h3><p>בשיעור הבא, M01-U02-L02, נשתמש בהבנת המשתמש והמשימה כדי להגדיר בעיה
לפני שנבחר פתרון. בהמשך תיישם את ההבנה בתרגולים א׳–ג׳.</p><p><a href="#glossary">מילון היחידה</a> · <a href="#l02">השיעור הבא</a>. מושגים במילון: User, Goal, Task,
Action, Context of Use, Assumption. הקישורים הבאים הם להעמקה למי
שמעוניין, לא קריאת חובה נוספת; תוכן הליבה בעברית: - GOV.UK, <a href="https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs">Learning
about users and their needs</a>. - GOV.UK, <a href="https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works">How
the discovery phase works</a>. - GOV.UK, <a href="https://www.gov.uk/service-manual/service-standard/point-1-understand-user-needs">Understand
users and their needs</a>.</p>`,headingAnchor:null},{unit:`M01-U02`,version:`0.6`,unitTitle:`מגרפיקה לחשיבה מוצרית`,slot:`l02`,title:`שיעור 2 · ההבדל בין בעיה לפתרון`,body:`<h3 id="l02-למה-הנושא-חשוב" class="lesson-subheading">למה הנושא חשוב?</h3><p>נמשיך עם המרכז הקהילתי מהשיעור הקודם. מנהלת המרכז מבקשת: ״תוסיף למסך
התורים לוח שנה גדול״. זו בקשה לגיטימית, וייתכן שלוח שנה אכן יעזור. אבל
עדיין איננו יודעים איזה קושי היא מנסה לפתור. האם תושבים מתקשים למצוא
תורים אחר הצהריים? האם עובדים אינם מצליחים לראות כמה פגישות יש ביום? האם
לוח השנה הנוכחי פשוט אינו מציג מידע מעודכן?</p><p>כל אחד מהקשיים האלה עשוי להוביל לפתרון שונה. תפקידך כמעצב בצוות המוצר
הוא להבין מה נדרש יחד עם מנהלת המוצר, המשתמשים ועמיתים נוספים, ולא רק
לעצב את הפיצ’ר הראשון שהוצע.</p><p>בסיום השיעור תוכל להבחין בין צורך, בעיה ופתרון, לנסח בעיה ממוקדת
בתרחיש נתון ולהפריד אילוץ אמיתי מהחלטה עיצובית שעדיין פתוחה.</p><h3 id="l02-לומדים-קודם-מבינים-מה-מקשה" class="lesson-subheading">לומדים: קודם מבינים מה מקשה</h3><p>בחר דרך אחת:</p><ul>
<li><strong>סרטון בעברית:</strong> <a href="https://app.campus.gov.il/learning/course/course-v1:DigitalTech+GOV_UX_HE+2025_1/block-v1:DigitalTech+GOV_UX_HE+2025_1+type@sequential+block@e9295a6d61b74f14b64ec648e07cefdf/block-v1:DigitalTech+GOV_UX_HE+2025_1+type@vertical+block@1f1369c5b08a49ee9edf5ef7cc69bbf4">שיטת Design Thinking
— קמפוס IL</a> (ייתכן שתידרש כניסה לחשבון קמפוס IL; אפשר לבחור בחלופה בעברית כאן ללא חשבון). צפה בסרטון הזה בלבד מתחילתו ועד סופו, באתר החיצוני. חפש:
למה לא כדאי להחליט על פתרון לפני שמבינים מה מקשה על האדם? אל תמשיך לקורס
או לבחנים. חזור כאן ל״מחברים למרכז הקהילתי״.</li>
<li><strong>במקום הסרטון:</strong> קרא את ההסבר הבא בעברית. אין צורך
לצפות בנוסף.</li>
</ul><details class="example">
<summary>
הסבר חלופי בעברית: מהבעיה אל הרעיון
</summary>
<p>במרכז תרבות אנשים רוצים להירשם לסדנה. מנהל מציע להגדיל את כפתור
ההרשמה. לפני שנגדיל אותו, נבדוק מה ידוע: האם הכפתור קשה למציאה, או
שהאנשים לא יודעים אם הסדנה מתאימה להם? אם נשים לב שחסר תאריך, כפתור גדול
לא בהכרח יסייע. אפשר לברר את הקושי עם אנשים או מידע קיים, לנסח אותו
במילים ברורות, להציע כמה רעיונות ולבדוק איזה מהם מתאים. אם הבדיקה מגלה
מידע חדש, נחזור להבנת הבעיה. זהו אופן חשיבה בתהליך עיצוב (Design
Thinking), לא סדר קשיח ולא הבטחה להצלחה.</p>
</details><h3 id="l02-מחברים-למרכז-הקהילתי" class="lesson-subheading">מחברים למרכז הקהילתי</h3><p>הרעיון מהסרטון או מההסבר: בקשה לפתרון אינה בהכרח תיאור הקושי. כדי
שנוכל להשוות חלופות, נבדיל בין חמישה דברים.</p><div class="table-wrap" role="region" tabindex="0" aria-label="טבלה בשיעור"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>מושג</th>
<th>משמעות</th>
<th>דוגמה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>צורך (User Need)</td>
<td>מה נדרש לאדם כדי להגיע למטרה שלו</td>
<td>לזהות מועד שאפשר להגיע אליו</td>
</tr>
<tr class="even">
<td>בעיה (Problem)</td>
<td>מה שמקשה עליו להשיג את המטרה</td>
<td>יש לפתוח כל תאריך כדי לראות שעות</td>
</tr>
<tr class="odd">
<td>פתרון (Solution)</td>
<td>דרך אפשרית להתמודד עם הבעיה</td>
<td>קיבוץ מועדים לפי חלקי היום</td>
</tr>
<tr class="even">
<td>פיצ’ר (Feature)</td>
<td>יכולת מוגדרת של המוצר</td>
<td>סינון לשעות אחר הצהריים</td>
</tr>
<tr class="odd">
<td>אילוץ (Constraint)</td>
<td>מגבלה שיש להביא בחשבון</td>
<td>המרכז סגור בימי שישי</td>
</tr>
</tbody>
</table>
</div><p>״אין לוח שנה״ מתאר ממשק, לא בהכרח בעיה. גם סינון מצוין לא יועיל אם
אין תורים בשעות הרצויות. נבדוק עכשיו את אותו קושי מול כמה פתרונות
אפשריים.</p><h3 id="l02-דוגמה-מונחית-חיפוש-תור-מתאים" class="lesson-subheading">דוגמה מונחית: חיפוש תור מתאים</h3><p><strong>נתוני התרחיש הדמיוני:</strong> תושבת יכולה להגיע למרכז רק
אחרי 15:00. ברשימת המועדים מופיעים תאריכים בלבד, ויש לפתוח כל תאריך כדי
לראות את השעות. למשל, ביום ב׳ פנויים 14:00 ו־15:30 וביום ג׳ 15:45. אותה
רשימת מועדים תשמש בכל החלופות בהמחשה. התושבת צריכה לפתוח כל תאריך כדי
למצוא שעה מתאימה, ולכן החיפוש עלול להימשך יותר זמן. זהו תרחיש דמיוני, לא
תוצאה של מחקר.</p><div class="table-wrap" role="region" tabindex="0" aria-label="טבלה בשיעור"><table>
<colgroup>
<col style="width: 50%">
<col style="width: 50%">
</colgroup>
<thead>
<tr class="header">
<th>ניסוח</th>
<th>מה טוב או חסר בו</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>צריך להוסיף לוח שנה</td>
<td>פתרון שנבחר מראש; לא ברור איזה צורך הוא משרת</td>
</tr>
<tr class="even">
<td>מערכת התורים לא נוחה</td>
<td>רחב ולא ממוקד; לא ברור מי מתקשה ומה מקשה עליו</td>
</tr>
<tr class="odd">
<td>תושבים צריכים לזהות מועד מתאים</td>
<td>מבטא צורך, אך חסר המכשול הנוכחי</td>
</tr>
<tr class="even">
<td>תושבת שיכולה להגיע רק אחרי 15:00 נדרשת לפתוח כל תאריך בנפרד כדי
לזהות אם יש מועד מתאים; הדבר עלול להקשות על מציאת תור</td>
<td>כולל משתמש, צורך, מכשול והשלכה אפשרית; משאיר את הפתרון פתוח</td>
</tr>
</tbody>
</table>
</div><p>שים לב שהניסוח האחרון אינו טוען שהמשתמשת נכשלה או שנטשה. הוא מתאר את
מבנה המסך ואת הקושי האפשרי שנובע ממנו. במוצר אמיתי נרצה לברר אם הקושי
מתרחש, למי ובאילו נסיבות.</p><p>אפשר להיעזר בתבנית שלנו: <strong>[מי] צריך [להשיג מה] בהקשר
[רלוונטי], אך [המכשול הידוע]; הדבר עלול [להשפיע כיצד].</strong> אין חובה
למלא כל חלק באופן מלאכותי. אם המכשול או ההשפעה עדיין לא ידועים, כתוב מה
צריך לברר במקום להמציא אותם.</p><h4 id="l02-בעיה-אחת-מספר-כיוונים">בעיה אחת, מספר כיוונים</h4><div class="table-wrap" role="region" tabindex="0" aria-label="טבלה בשיעור"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>כיוון פתרון</th>
<th>מתי עשוי להתאים</th>
<th>מה צריך לבדוק</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>הצגת שעות ליד כל תאריך</td>
<td>מעט מועדים, מקום מספיק במסך</td>
<td>האם הרשימה נשארת קריאה כשיש מועדים רבים</td>
</tr>
<tr class="even">
<td>סינון לפי שעה</td>
<td>הרבה מועדים וחיפוש לפי מגבלת זמן</td>
<td>האם המשתמש מבין מה סונן ואיך לחזור לכל המועדים</td>
</tr>
<tr class="odd">
<td>הצעת המועד הקרוב שעומד בתנאים</td>
<td>המשתמש הגדיר תנאים ברורים</td>
<td>האם עדיין אפשר לעיין בחלופות ולבחור בעצמו</td>
</tr>
</tbody>
</table>
</div><p>אין כאן פתרון מנצח. בחירה תלויה במידע על הבעיה, במגבלות השירות
ובבדיקה של החלופות. שלושת הכיוונים הם הצעות דמיוניות, לא פתרונות
שנבדקו.</p><p><a href="#v02">פתח את ההמחשה החזותית</a> (מסכי
דמה; תיאור שקול מופיע בגוף השיעור).</p><figure id="v02"><h4>בעיה אחת, שלוש דרכי פתרון אפשריות</h4><p>התושבת יכולה להגיע רק אחרי 15:00. ביומן: יום ב׳ 14:00 ו־15:30; יום ג׳ 15:45. בכל החלופות אותם מועדים.</p><div class="visual" aria-hidden="true"><div class="panel"><p class="kicker">המצב הנתון · שעות מוסתרות</p><div class="mock"><div class="bar">מועדים</div><div class="screen"><div class="field">יום ב׳ · פתיחת מועדים</div><div class="field">יום ג׳ · פתיחת מועדים</div></div></div><p class="small">כדי לראות שעה צריך לפתוח כל יום בנפרד.</p></div></div><div class="visual" aria-hidden="true"><div class="panel"><p class="kicker">חלופה א׳ · שעות גלויות</p><div class="mock"><div class="bar">מועדים</div><div class="screen"><p class="mock-title">יום ב׳</p><div class="field"><bdi>14:00</bdi></div><div class="field"><bdi>15:30</bdi></div><p class="mock-title">יום ג׳</p><div class="field"><bdi>15:45</bdi></div></div></div><p class="small">אפשר לסרוק שעות בלי לפתוח ימים. ברשימה ארוכה כדאי לבדוק עומס.</p></div><div class="panel"><p class="kicker">חלופה ב׳ · סינון</p><div class="mock"><div class="bar">מועדים</div><div class="screen"><div class="field selected">אחרי <bdi>15:00</bdi></div><p>הסרת הסינון</p><div class="field">יום ב׳ · <bdi>15:30</bdi></div><div class="field">יום ג׳ · <bdi>15:45</bdi></div></div></div><p class="small">14:00 לא מוצג כי אינו מתאים. צריך לבדוק אם הסינון ברור.</p></div><div class="panel"><p class="kicker">חלופה ג׳ · הצעת מועד</p><div class="mock"><div class="bar">מועדים</div><div class="screen"><p>המועד הקרוב ביותר אחרי 15:00</p><div class="field selected">יום ב׳ · <bdi>15:30</bdi></div><div class="btn">בחירת המועד</div><p>כל המועדים</p></div></div><p class="small">מציע שעה מתאימה, עם אפשרות לראות מועדים אחרים.</p></div></div><figcaption>במצב הנתון רואים רק את הימים. בחלופה א׳ מופיעות כל שלוש השעות; ב׳ מסתירה את 14:00 ומציגה 15:30 ו־15:45; ג׳ מציעה 15:30, המועד הקרוב ביותר שמתאים, עם גישה לכל המועדים. האפשרויות מדגימות דרכים שונות לאותה מטרה. אין חלופה שנבדקה או שנבחרה.</figcaption></figure><h3 id="l02-מתי-לא-מתחילים-מאפס" class="lesson-subheading">מתי לא מתחילים מאפס?</h3><p>לפעמים בקשה מגיעה לאחר מחקר והחלטה שכבר התקבלה. אם קיימת דרישה מחייבת
או בעיה שנבדקה היטב, אין צורך להתעלם מהידע הזה. אפשר לוודא שההקשר ברור
ולהתקדם לעיצוב. לדוגמה, אם המרכז חייב להציג רק שעות שניתן להזמין בפועל,
זוהי מגבלה אמיתית ולא העדפה אסתטית. היא צריכה להישאר בתמונה גם כשאנחנו
בוחנים חלופות.</p><p>לעומת זאת, ״לוח השנה חייב להיות גדול״ עשוי להיות העדפה או החלטה שכבר
התקבלה מסיבה מקצועית. שאל מה הבסיס שלה לפני שאתה מבטל אותה או מקבל אותה.
אפשר גם לבחון רעיון מוקדם כדי ללמוד על הבעיה; תהליך העיצוב אינו סדר קשיח
שבו לעולם אסור לחשוב על פתרונות לפני שמסיימים מחקר.</p><p>טעויות שכדאי להימנע מהן: להחליף את המילה ״פתרון״ במילה ״בעיה״ בלי
לשנות את הניסוח; לנסח צורך של המנהלת כאילו הוא צורך של כל משתמש; להבטיח
שיפור שלא נמדד; או להתעלם ממגבלה לגיטימית של השירות. הבדל נוסף הוא בין
התוצר שאנו מספקים לבין התוצאה הרצויה. הוספת סינון היא תוצר; מציאת תור
מתאים היא תוצאה שנרצה לבדוק.</p><h3 id="l02-תרגול-הבנה-עצמי-וסיכום" class="lesson-subheading">תרגול הבנה עצמי וסיכום</h3><p>חזור לבקשת ״תוסיף לוח שנה גדול״. לפני קריאת הדוגמה המונחית שוב, נסח
במילים שלך מה צריך לברר, מהו המכשול הידוע בתרחיש ומהי תוצאה רצויה. לאחר
מכן בדוק: האם אפשר להציע לפחות שתי דרכים שונות להתמודד עם אותו ניסוח?
האם השארת את האילוצים הידועים? האם ייחסת למשתמשים רק מידע שניתן?</p><p>לסיכום: צורך אינו פיצ’ר; בעיה אינה בהכרח העדר רכיב; פתרון הוא דרך
אפשרית להגיע לתוצאה. תיעוד הבעיה אינו תחליף לבדיקה עם משתמשים. השלב הבא
הוא לבחון ממשק דרך המשימות שהוא מאפשר או מקשה לבצע.</p><h3 id="l02-המשך-ומקורות" class="lesson-subheading">המשך ומקורות</h3><ul>
<li><a href="#glossary">מילון היחידה</a>, <a href="#l03">השיעור הבא</a>. בהמשך תיישם את ההבנה בתרגולים
א׳–ג׳.</li>
<li>GOV.UK, <a href="https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs">Learning
about users and their needs</a>.</li>
</ul><p>הרחבה אופציונלית בלבד; אין חובה לקרוא באנגלית.</p>`,headingAnchor:null},{unit:`M01-U02`,version:`0.6`,unitTitle:`מגרפיקה לחשיבה מוצרית`,slot:`l03`,title:`שיעור 3 · ניתוח ממשק מול תוצר סטטי`,body:`<h3 id="l03-למה-הנושא-חשוב" class="lesson-subheading">למה הנושא חשוב?</h3><p>כשמעצבים כרזה למרכז קהילתי, חושבים מה הקהל צריך להבין, באיזה סדר
יבחין במידע וכיצד השפה החזותית תתאים למסר. בעיצוב ממשק דיגיטלי משתמשים
בידע הזה, ובנוסף בודקים מה הממשק מאפשר לאדם לעשות, כיצד המידע משתנה
בעקבות פעולה ומה קורה אם משהו אינו מסתדר.</p><p>גם תוצר גרפי יכול להוביל לפעולה — למשל כרזה עם כתובת אתר — וגם ממשק
יכול לשמש רק להצגת מידע. ההבדל כאן הוא בין תוצר סטטי נתון לבין מערכת
אינטראקטיבית שמקבלת קלט ומגיבה, לא בין מקצוע טוב למקצוע פחות טוב.</p><p>בסיום השיעור תוכל להבחין בין ממשק, חוויית משתמש ושימושיות, להסביר למה
חשוב להתייחס להתנהגות ולא רק למראה, ולנסח שלוש תצפיות עם השפעות אפשריות
על המשימה.</p><h3 id="l03-לומדים-ממשק-הוא-גם-דרך-לפעול" class="lesson-subheading">לומדים: ממשק הוא גם דרך לפעול</h3><p>בחר דרך אחת:</p><ul>
<li><strong>סרטון בעברית:</strong> <a href="https://app.campus.gov.il/learning/course/course-v1:DigitalTech+GOV_UI_HE+2025_1/block-v1:DigitalTech+GOV_UI_HE+2025_1+type@sequential+block@e457be1213b04bf7bbca366a20d9198d/block-v1:DigitalTech+GOV_UI_HE+2025_1+type@vertical+block@fbda1f4ab35a425dbfc58fad0844d91d">מהו ממשק משתמש —
קמפוס IL</a> (ייתכן שתידרש כניסה לחשבון קמפוס IL; אפשר לבחור בחלופה בעברית כאן ללא חשבון). צפה רק בסרטון הזה, מתחילתו ועד סופו. חפש דוגמה שבה אדם
עושה פעולה באמצעות ממשק ומה הוא מנסה להשיג. אין צורך להמשיך לסרטון הבא
או לבחנים; חזור ל״שלושה מושגים״.</li>
<li><strong>במקום הסרטון:</strong> קרא את ההסבר הבא בעברית.</li>
</ul><details class="example">
<summary>
הסבר חלופי בעברית: מידע, פעולה ותגובה
</summary>
<p>ליד חדר חוגים יש שלט עם השעות. הוא עוזר להבין מתי החוג מתקיים. במסך
הזמנה מופיעות אותן שעות, אבל אפשר גם לבחור שעה, לשלוח בקשה ולקבל תשובה.
האדם מתקשר עם מערכת באמצעות ממשק: הוא רואה מידע, פועל ומקבל תגובה. אם
השעה כבר נתפסה, הממשק עשוי להציג הודעה ולאפשר בחירה אחרת. עיצוב גרפי
יכול גם הוא לעודד פעולה, ומסך יכול להציג מידע בלבד; ההבדל במקרה שלנו הוא
היכולת של מערכת להגיב לפעולה.</p>
</details><h3 id="l03-שלושה-מושגים-מהמסך-לחוויה" class="lesson-subheading">שלושה מושגים — מהמסך לחוויה</h3><p><strong>ממשק משתמש (UI — User Interface):</strong> נקודת המגע לקבלת
מידע ולפעולה מול המערכת, למשל טקסטים, שדות, כפתורים והתגובות שלהם.</p><p><strong>חוויית משתמש (UX — User Experience):</strong> רחבה מהממשק.
למשל, איך התושבת מוצאת תור, מה קורה בהזמנה והאם השירות שקיבלה מתאים
לצורך שלה.</p><p><strong>שימושיות (Usability):</strong> האם התושבת הצליחה לקבוע את
התור הנכון (Effectiveness), כמה זמן ומאמץ נדרשו ביחס לתוצאה
(Efficiency), והאם הייתה מרוצה מהשימוש (Satisfaction). בודקים זאת ביחס
למשתמשים, מטרות והקשר שימוש מוגדרים. הזמנה מהירה של תור שגוי אינה בהכרח
שימושית. אין סף זמן אחיד לכל מוצר.</p><p><strong>העיקר:</strong> ממשק הוא אמצעי; התוצאה והחוויה תלויות גם
בתגובה לפעולה ובשירות כולו. נבחן עכשיו איך הממשק משתנה בעקבות פעולה.</p><h3 id="l03-המחשה-1-מראה-מול-התנהגות" class="lesson-subheading">המחשה 1: מראה מול התנהגות</h3><p><strong>כרזה דמיונית:</strong> כותרת ״מרכז קהילתי״; שעות פתיחה
08:00–16:00, ימים א׳–ה׳; טקסט ״לקביעת תור פנו למרכז״. הכרזה מציגה מידע
קבוע. אם שעות הפעילות משתנות, צריך לעדכן אותה.</p><p><strong>ממשק דמיוני לקביעת תור:</strong> שני מועדים פנויים ביום ב׳:
14:00 ו-15:30. המשתמשת בוחרת 15:30 ולוחצת ״קבע תור״. במערכת, המידע יכול
להשתנות.</p><div class="table-wrap" role="region" tabindex="0" aria-label="טבלה בשיעור"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>מצב (State)</th>
<th>מה מופיע</th>
<th>מה המשתמש צריך להבין</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>לפני פעולה</td>
<td>מועדים וכפתור קביעת תור</td>
<td>מה אפשר לבחור ומה צריך לעשות</td>
</tr>
<tr class="even">
<td>בזמן עיבוד</td>
<td>״בודק זמינות…״</td>
<td>הפעולה עדיין בתהליך; לא מדובר באישור</td>
</tr>
<tr class="odd">
<td>הצלחה</td>
<td>״התור נקבע ליום ב׳, 15:30״</td>
<td>ההזמנה הצליחה, ומה נקבע</td>
</tr>
<tr class="even">
<td>מועד נתפס</td>
<td>״המועד כבר אינו פנוי. בחר מועד אחר״</td>
<td>הפעולה לא הסתיימה, ואפשר להמשיך</td>
</tr>
</tbody>
</table>
</div><p><strong>מסלול טקסטואלי אפשרי:</strong> בחירה → בקשה לקביעת תור →
בדיקת זמינות → אישור או בחירת מועד אחר.</p><p>המצבים בדוגמה הומצאו לצורך המחשה; הם אינם תיאור של מערכת קיימת. לא
בכל פעולה נדרש מצב טעינה נפרד או הודעה גדולה: אם הפעולה מהירה והמשתמש
רואה מיד את השינוי, תגובה מקומית עשויה להספיק. העיקר הוא שהמשתמש יוכל
להבין מה קרה ולהמשיך בהתאם לסיכון ולמשימה.</p><p><a href="#v03">פתח את ההמחשה החזותית</a> (מסכי
דמה; תיאור שקול מופיע בגוף השיעור).</p><figure id="v03"><h4>כרזה לעומת ממשק: מידע ופעולה</h4><div class="visual" aria-hidden="true"><div class="panel"><p class="kicker">תוצר סטטי</p><div class="poster"><strong>המרכז הקהילתי</strong><span>שעות פתיחה</span><bdi class="big">08:00–16:00</bdi><span>ימים א׳–ה׳</span><span>לקביעת תור פנו למרכז</span></div></div><div class="panel"><p class="kicker">ממשק דיגיטלי</p><div class="mock"><div class="bar">קביעת תור</div><div class="screen"><p class="mock-title">יום ב׳</p><div class="field"><bdi>14:00</bdi></div><div class="field selected">נבחר · <bdi>15:30</bdi></div><div class="btn">קבע תור</div></div></div></div></div><figcaption>הכרזה מציגה את שעות הפעילות והפניה למרכז. מסך התורים מציג שני מועדים ומאפשר לבחור 15:30 ולבקש לקבוע תור. גם הכרזה יכולה להניע לפעולה; בממשק זה נדרש להביא בחשבון את תגובת המערכת.</figcaption></figure><p><a href="#v04">המחשת מצבי מערכת</a></p><figure id="v04"><h4>מה קורה בעקבות פעולה?</h4><div class="visual" aria-hidden="true"><div class="panel"><p class="kicker">1 · בחירה</p><div class="mock"><div class="bar">קביעת תור</div><div class="screen"><div class="field"><bdi>14:00</bdi></div><div class="field selected">נבחר · <bdi>15:30</bdi></div><div class="btn">קבע תור</div></div></div></div><div class="panel"><p class="kicker">2 · בדיקת זמינות</p><div class="mock"><div class="bar">קביעת תור</div><div class="screen"><p class="big">בודק זמינות...</p><p>יום ב׳ · <bdi>15:30</bdi></p><p class="small">עדיין אין אישור להזמנה</p></div></div></div></div><p class="branch">לאחר הבדיקה — אחת משתי תוצאות אפשריות:</p><div class="visual" aria-hidden="true"><div class="panel"><p class="kicker">3א · הצלחה</p><div class="mock"><div class="bar">קביעת תור</div><div class="screen"><div class="status">התור נקבע</div><p>יום ב׳ · <bdi>15:30</bdi></p></div></div></div><div class="panel"><p class="kicker">3ב · מועד נתפס</p><div class="mock"><div class="bar">קביעת תור</div><div class="screen"><div class="status issue">המועד כבר אינו פנוי</div><p>התור לא נקבע</p><div class="btn">בחירת מועד אחר</div></div></div></div></div><figcaption>המשתמשת בוחרת 15:30 ומבקשת לקבוע תור. בזמן העיבוד אין עדיין אישור. אם הזמינות אושרה, מופיעים פרטי התור; אם המועד נתפס, מופיע הסבר שהתור לא נקבע ופעולה לבחירה מחדש. אלו שני ענפים, לא שלבים שמתרחשים ברצף אחד. לא בכל ממשק חייבים מסך המתנה נפרד.</figcaption></figure><h3 id="l03-המחשה-2-ביקורת-ממשק-מונחית" class="lesson-subheading">המחשה 2: ביקורת ממשק מונחית</h3><p>כעת נשתמש בהבנה של פעולה ותגובה כדי לבדוק מה בממשק עלול להקשות על
המשימה.</p><p><strong>הקשר:</strong> תושבת יכולה להגיע רק אחרי 15:00. היא מבקשת
לקבוע תור ביום ב׳. התרחיש נותן את הממשק הבא ואת תגובתו ללחיצה, אך אין
תצפית על משתמש אמיתי.</p><h4 id="l03-מסך-נתון-בחירת-תור">מסך נתון — בחירת תור</h4><div class="table-wrap" role="region" tabindex="0" aria-label="טבלה בשיעור"><table>
<thead>
<tr class="header">
<th>יום</th>
<th>שעה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>ב׳</td>
<td>14:00</td>
</tr>
<tr class="even">
<td>ב׳</td>
<td>15:30</td>
</tr>
<tr class="odd">
<td>ב׳</td>
<td>16:00</td>
</tr>
</tbody>
</table>
</div><p>כל שלושת המועדים נראים כניתנים לבחירה. ליד 15:30 מופיע סימון ״נבחר״.
אין תאריך מלא, ואין מידע אם 16:00 הוא סוף שעות השירות או מועד שניתן
להזמין. בתחתית כפתור ״המשך״.</p><p><strong>אחרי לחיצה:</strong> מופיעה הודעה ״בוצע״ בלבד, ללא פירוט איזה
תור נקבע או אם מדובר רק במעבר לשלב אחר. לא ידוע מה נשמר במערכת.</p><p>כדי לבצע ביקורת (Design Review), התחל בפרט שאפשר לראות או שנמסר
במפורש. שאל כיצד הוא קשור למשימה, ואז נסח השפעה אפשרית. אל תתחיל מהעדפה
אישית לצבע או לסגנון.</p><div class="table-wrap" role="region" tabindex="0" aria-label="טבלה בשיעור"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>תצפית (מה נתון)</th>
<th>השפעה אפשרית על המשימה</th>
<th>מה עדיין לא ידוע</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>מופיע יום ב׳ ללא תאריך מלא</td>
<td>אם יש כמה ימי ב׳ אפשריים, המשתמשת לא תדע בוודאות לאיזה תאריך היא
מזמינה</td>
<td>האם המערכת מוגבלת לשבוע אחד והאם מידע אחר מבהיר זאת</td>
</tr>
<tr class="even">
<td>הכפתור נקרא ״המשך״ בלי לציין אם זו הזמנה סופית</td>
<td>המשתמשת עלולה לצפות לשלב בדיקה נוסף ולא להבין אם הפעולה מחייבת</td>
<td>מה היא מצפה שיקרה ומה הכפתור מבצע בפועל</td>
</tr>
<tr class="odd">
<td>אחרי הלחיצה מופיע ״בוצע״ ללא פירוט התור</td>
<td>המשתמשת עלולה לא לדעת אם התור נקבע, ובאיזו שעה ותאריך</td>
<td>מה נשמר בפועל והאם אישור נוסף מגיע בערוץ אחר</td>
</tr>
</tbody>
</table>
</div><p>שתי התצפיות האחרונות שונות: הראשונה עוסקת בציפייה לפני הפעולה, השנייה
ביכולת להבין את התוצאה אחריה. לא נכון לכתוב פעמיים ״הכפתור לא ברור״
ולהתייחס לכך כשתי בעיות.</p><p>כדאי להזכיר גם מה שעובד: השעות עצמן מוצגות כטקסט, ו-15:30 מסומן במילה
״נבחר״. אין צורך לפסול כל פרט במסך. העובדה ש-14:00 אינו מתאים לתושבת
אינה בהכרח תקלה; הוא עשוי להתאים למשתמש אחר. היעדר מידע על 16:00 הוא
שאלה פתוחה, לא הוכחה שהמערכת מאפשרת להזמין מחוץ לשעות הפעילות.</p><p><a href="#v05">השוואה חזותית בין הממשק הנתון
לשיפור אפשרי</a></p><figure id="v05"><h4>ביקורת מונחית: לפני שיפור אפשרי</h4><p>התושבת מבקשת תור ביום ב׳ אחרי 15:00. בדוגמה אין מידע על תאריך מלא או על מה נשמר בפועל.</p><div class="visual" aria-hidden="true"><div class="panel"><p class="kicker">המסך הנתון · לפני לחיצה</p><div class="mock"><div class="bar">בחירת תור</div><div class="screen"><p class="mock-title">יום ב׳ (1)</p><div class="field"><bdi>14:00</bdi></div><div class="field selected">נבחר · <bdi>15:30</bdi></div><div class="field"><bdi>16:00</bdi></div><div class="btn">המשך (2)</div></div></div></div><div class="panel"><p class="kicker">המסך הנתון · אחרי לחיצה</p><div class="mock"><div class="bar">בחירת תור</div><div class="screen"><div class="status">בוצע (3)</div></div></div></div></div><p class="small">שלוש הערות ביקורת על המסך הנתון (המספרים הם סימוני ההמחשה, לא חלק מהממשק): (1) יום ב׳ ללא תאריך מלא — קשה לוודא באיזה שבוע מדובר. (2) ״המשך״ — לא ברור אם זו קביעת תור סופית. (3) ״בוצע״ אחרי לחיצה — לא ברור מה נקבע. 15:30 עדיין מסומן כנבחר לפני הלחיצה. לא ידוע אם נשמר תור, אם 16:00 זמין או מהו התאריך. אלו פרטים נצפים, ולא עדות על משתמשים.</p><p class="mock-title">דוגמה לשיפור אפשרי, בתנאי שהמידע נכון</p><div class="visual" aria-hidden="true"><div class="panel"><p class="kicker">לפני אישור</p><div class="mock"><div class="bar">בחירת תור</div><div class="screen"><p class="mock-title">יום ב׳, <bdi>14.12.2026</bdi></p><div class="field"><bdi>14:00</bdi></div><div class="field selected">נבחר · <bdi>15:30</bdi></div><div class="field"><bdi>16:00</bdi></div><div class="btn">קביעת התור</div></div></div></div><div class="panel"><p class="kicker">לאחר הצלחה מאומתת</p><div class="mock"><div class="bar">אישור תור</div><div class="screen"><div class="status">התור נקבע</div><p>יום ב׳, <bdi>14.12.2026</bdi></p><p>שעה <bdi>15:30</bdi></p></div></div></div></div><figcaption>בדוגמה המשופרת מוצג תאריך מלא דמיוני (14.12.2026), אותם שלושה מועדים, שם פעולה המציין קביעת תור ואישור עם פרטים — רק לאחר הצלחה בפועל. הצגת המועדים נשמרה להשוואה; זמינותם בפועל ושעות השירות עדיין דורשות בירור. השיפור הוא הצעה, לא תוצאה של בדיקת משתמשים.</figcaption></figure><h4 id="l03-מדוע-לא-כל-ביקורת-היא-עובדה">מדוע לא כל ביקורת היא עובדה?</h4><p>״אין תאריך במסך הנתון״ היא תצפית. ״משתמשת עלולה לבחור בשבוע הלא נכון״
היא השפעה אפשרית. ״משתמשים בחרו בשבוע הלא נכון״ הוא תיאור של התנהגות
שנצפתה, שאפשר לטעון רק אם יש ראיה לכך. בתרגיל שלנו אין ראיה כזאת. ביקורת
מומחה יכולה להעלות נקודות לבדיקה, אך אינה שקולה לבדיקת שימושיות עם אנשים
אמיתיים.</p><p>אם אתה מבחין בריווח או בצבע שנראים לא עקביים, שאל מהי ההשפעה בהקשר
המשימה, או ציין שזו הערת איכות חזותית מסוג אחר. בהמשך נלמד לנתח גם את
האיכות החזותית בצורה מדויקת. כאן נתרכז במשימה.</p><h3 id="l03-תרגול-הבנה-עצמי-וסיכום" class="lesson-subheading">תרגול הבנה עצמי וסיכום</h3><p>לפני שתחזור לטבלת הניתוח, הסבר במילים שלך את ההבדל בין ״הכפתור נקרא
המשך״ לבין ״המשתמשת לא תבין אם הזמינה תור״. נסח את המשפט השני כאפשרות
ולא כעובדה. חזור לדוגמה ובדוק אם אתה יכול להסביר את שלושת הקשרים בין פרט
בממשק לבין המשימה, ולזהות פרט אחד שמועיל בה.</p><p>נקודות לזכור: מראה הוא חלק מהמוצר, לא כולו; פעולה יכולה לשנות מצב;
ביקורת טובה מפרידה בין מה שנתון לבין מה שעשוי לקרות; שלוש תצפיות צריכות
להיות שונות ומנומקות. בתרגול הבא תיישם זאת על תרחישים חדשים, ללא צורך
לעצב מסכים.</p><h3 id="l03-המשך-ומקורות" class="lesson-subheading">המשך ומקורות</h3><ul>
<li><p><a href="#glossary">מילון היחידה</a>, <a href="#start">רצף
היחידה</a>, <a href="#practice">תרגולי היחידה</a>.</p></li>
<li><p>GOV.UK, <a href="https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing">Using
moderated usability testing</a> — העשרה בנושא בדיקות עם
משתמשים.</p></li>
</ul><p>אין חובת קריאה באנגלית.</p>`,headingAnchor:null},{unit:`M01-U02`,version:`0.6`,unitTitle:`מגרפיקה לחשיבה מוצרית`,slot:`practice`,title:`תרגולי ליבה`,body:`<p>נסה את שלושת תרגולי הליבה לפי הסדר. לפני כל תרגול, קרא את התרחיש ואת השאלות הבאות. לאחר ניסיון, השתמש בהן כדי לבדוק את עצמך ולבחור מה לחזק. אפשר להשאיר את התשובה אצלך.</p><section id="self-check"><h3>צ׳קליסט לבדיקה עצמית</h3><ul><li>האם תיארתי מי המשתמש, מה הוא רוצה להשיג, מה עליו לעשות ובאיזה הקשר? האם הסתמכתי על התרחיש ולא המצאתי עובדות?</li><li>האם ניסחתי את הצורך ואת מה שמקשה עליו להשיג את מטרתו, בלי לקבוע מראש כפתור, מסך או פתרון אחר?</li><li>האם זיהיתי שלוש תצפיות מהותיות, שונות ומבוססות שאפשר להצביע על המקור שלהן במסך או במצב הנתון? אם שתי תצפיות מתארות את אותו קושי במילים אחרות, ספרתי אותו פעם אחת. אם יש שני קשיים נפרדים באותו רכיב, הסברתי כל אחד בנפרד.</li><li>האם לכל תצפית הסברתי איך ולמה היא עלולה להשפיע על המשימה של המשתמש? האם הבחנתי בין מה שמופיע במסך לבין השפעה אפשרית או דבר שעדיין צריך לברר?</li></ul><p>אם משהו עדיין חסר, חזור לתרחיש, חפש ראיה נוספת ושפר נקודה אחת. ציין גם מה עובד ומה צריך לברר. בדיקה עצמית עוזרת לך להשתפר; היא אינה אימות של יכולת מקצועית.</p></section><h3>איך להיעזר ב-AI?</h3><p>אפשר להיעזר ב-AI, אבל אין צורך בכלי כזה. בתרגול א׳–ב׳, רק אחרי ניסיון משלך, בקש רמז, שאלה מנחה או ביקורת מנומקת על הניסיון (למשל: ״על איזה פרט במסך מסתמכת התצפית שלי?״). אל תבקש שיכתוב עבורך תשובה. הבחֵן בין עובדה, השערה והעדפה, ובדוק טענות מקצועיות מול המקורות. השתמש רק בתרחישים הדמיוניים כאן, ללא מידע אישי או פנימי. בתרגול ג׳ נסה ללא רמזי פתרון או תשובות AI; לאחר שסיימת, אפשר לבקש ביקורת על הניסיון שלך לצורך שיפור, בנפרד מהניסיון העצמאי.</p><h3>תרגול מודרך: השאלת ציוד קהילתית</h3><p><strong>תרחיש:</strong> עובד בדלפק בסניף מערב מקבל פנייה להשאלת מקרן היום. הוא צריך לוודא שיש מקרן פנוי בסניף ושהוא כולל כבל מתאים. <strong>מסך נתון — קטלוג ציוד</strong></p><div class="table-wrap" tabindex="0" role="region" aria-label="טבלה"><table><thead><tr><th scope="col">פריט</th><th scope="col">כמות</th><th scope="col">סוג</th></tr></thead><tbody><tr><td>מקרן</td><td>14</td><td>אלקטרוניקה</td></tr><tr><td>כבל</td><td>8</td><td>אביזר</td></tr><tr><td>מסך</td><td>3</td><td>אביזר</td></tr></tbody></table></div><p>לכל שורה פעולה ״פרטים״; התנהגות לאחר לחיצה לא סופקה. זה כל המידע הנתון במסך.</p><p>בחר ייצוג אחד, ללא תרגול כפול.</p><details class="representation" id="a03"><summary>הצג מסך דמה חזותי — אותם נתונים</summary><section class="practice-visual"><h4>א׳ — השאלת ציוד</h4><div class="mock"><div class="scroll" tabindex="0" role="region" aria-label="קטלוג ציוד"><table><caption>קטלוג ציוד</caption><thead><tr><th scope="col">פריט</th><th scope="col">כמות</th><th scope="col">סוג</th><th scope="col">פעולה</th></tr></thead><tbody><tr><td>מקרן</td><td>14</td><td>אלקטרוניקה</td><td><span class="action">פרטים</span></td></tr><tr><td>כבל</td><td>8</td><td>אביזר</td><td><span class="action">פרטים</span></td></tr><tr><td>מסך</td><td>3</td><td>אביזר</td><td><span class="action">פרטים</span></td></tr></tbody></table></div></div><p>התנהגות לאחר לחיצה לא סופקה. זה כל המידע הנתון במסך.</p></section></details><ol><li>נסה תחילה לתאר את המשתמש, המטרה וההקשר, ולנסח בעיה ותצפית משלך. לאחר מכן פתח את הדוגמה המונחית להשוואה.<details class="example"><summary>דוגמה מונחית — לאחר ניסיון</summary><p>העובד בדלפק צריך לוודא שמקרן עם כבל מתאים פנוי להשאלה היום בסניף מערב. הוא מתקשה לאמת זמינות לפי המידע שמוצג; אין צורך להתחיל ב״תוסיפו שדה זמינות״. עמודת ״כמות״ אינה מבדילה בין מלאי כולל למלאי פנוי; העובד עלול להתייחס למלאי הכולל כזמין. איננו יודעים שזה אכן קרה. לפי הצ׳קליסט, ״צריך להוסיף שדה זמינות״ הוא פתרון, ואילו ״העובד מתקשה לאמת זמינות״ מתאר את הבעיה. הקושי מבוסס על עמודת הכמות ומתייחס למשימת העובד. בדוק אם גם הניסוח שלך מתאר קושי לפני פתרון, ובחר תצפית אחת שלך לחדד; קרא שוב את שאלת הצ׳קליסט המתאימה ובדוק אם התיקון עונה עליה. מצא שני קשיים אחרים.</p></details></li><li>חזור לניסוח הבעיה שלך וחדד אותו לפי הצורך, בלי להציע פתרון.</li><li>מצא שתי תצפיות נוספות מעבר לזו שהודגמה והסבר השפעה אפשרית של כל אחת על המשימה. סמן גם פרט אחד שעוזר למשתמש, אם מצאת.</li><li>כתוב מה עוד צריך לברר לפני בחירת פתרון.</li></ol><p>אפשר להיעזר בחומר ובהכוונה של החונכת, או לבקש הבהרה ורמז מ-AI לאחר ניסיון עצמי. השווה את שלוש התצפיות לצ׳קליסט: הדוגמה היא התחלה, לא תשובה מלאה. אם שתיים מתארות אותו מכשול, חפש פרט אחר.</p><hr><h3>השלמת ניתוח: פתיחת פניית תחזוקה בפארק</h3><p><strong>תרחיש:</strong> תושב רואה ברז דולף בפארק עירוני ליד הכניסה הצפונית. הוא צריך לדווח לעירייה ולתאר את התקלה והמיקום כדי שצוות התחזוקה יוכל לאתר אותה. לאחר השליחה הוא רוצה לדעת אם הדיווח התקבל. <strong>מסך נתון — דיווח על תקלה</strong></p><aside class="note"><p>שם הפארק: [בחירת פארק]</p><p>סוג התקלה: [תאורה / ספסל / אחר]</p><p>הערות: [שדה קצר]</p><p>[שליחת דיווח]</p></aside><p><strong>מצב אחרי לחיצה:</strong> מופיע מחדש אותו טופס ריק, ללא טקסט נוסף. אין מידע על מה שנשמר בפועל.</p><p>בחר ייצוג אחד, ללא תרגול כפול.</p><details class="representation" id="a04"><summary>הצג מסך דמה חזותי — אותם נתונים</summary><section class="practice-visual"><h4>ב׳ — דיווח על תקלה בפארק</h4><div class="views"><div><h5>הטופס הנתון</h5><div class="mock"><div class="form"><p class="mock-title">דיווח על תקלה</p><p class="fieldlabel">שם הפארק</p><div class="field">בחירת פארק</div><p class="fieldlabel">סוג התקלה</p><div class="field">תאורה / ספסל / אחר</div><p class="fieldlabel">הערות</p><div class="field">[שדה קצר]</div><p><span class="action">שליחת דיווח</span></p></div></div></div><div><h5>מצב אחרי שליחה</h5><div class="mock"><div class="form"><p class="mock-title">דיווח על תקלה</p><p class="fieldlabel">שם הפארק</p><div class="field">בחירת פארק</div><p class="fieldlabel">סוג התקלה</p><div class="field">תאורה / ספסל / אחר</div><p class="fieldlabel">הערות</p><div class="field">[שדה קצר]</div><p><span class="action">שליחת דיווח</span></p></div></div></div></div><p>אחרי הלחיצה מופיע מחדש אותו טופס ריק, ללא טקסט נוסף. אין מידע על מה שנשמר בפועל.</p></section></details><ol><li>השלימו: המשתמש הוא ___; מטרתו ___; הקשר השימוש ___.</li><li>נסחו בעיה: ___ מתקשה ב־___ משום ש־___; אל תכתיבו פתרון.</li><li>השלימו שלוש שורות: מה רואים או מה קורה | כיצד זה עלול להקשות על המשימה. רמז מבני: חשבו מה התושב צריך למסור ומה הוא צריך לדעת לאחר הפעולה.</li><li>כתבו פרט שעוזר לתושב, ודבר אחד שלא ניתן להסיק מהמידע.</li></ol><p>אפשר להיעזר בחומר וברמזים לאחר ניסיון עצמי. AI יכול להבהיר אך לא לכתוב תשובות. אחרי ניסיון, פתח את הדוגמה והשווה את ההיגיון שלה לתשובה שלך.</p><details class="example"><summary>דוגמה להשוואה — לאחר ניסיון</summary><p>לאחר לחיצה מופיע שוב טופס ריק בלי הודעה. התושב עלול לא לדעת אם הפנייה התקבלה ולנסות לשלוח שוב; אין לנו ראיה שהפנייה לא נשמרה. לפי הצ׳קליסט, ״הדיווח לא נשמר״ היא קביעה שאי אפשר להסיק. הדוגמה מפרידה בין מה שנצפה (טופס ריק ללא הודעה) לבין ההשפעה האפשרית (התושב לא יודע אם הדיווח התקבל). חפש בתשובתך קביעה לא מבוססת, ואם יש כזו נסח אותה מחדש ובדוק שוב מול שאלת הצ׳קליסט על השפעה והבחנה בין נתון להשערה. בדוק ששני הזוגות האחרים שלך מצביעים על קשיים שונים ולא רק חוזרים על אי-הוודאות הזאת.</p></details><hr><h3>יישום בתרחיש חדש: מערכת ניהול חדרי לימוד</h3><p><strong>תרחיש:</strong> אחראי מרכז לימודים צריך למצוא חדר פנוי היום בשעה 15:00 לקבוצה של 12 משתתפים הזקוקה למקרן ולחדר בסניף מרכז. <strong>מסך נתון — חדרים | היום</strong></p><div class="table-wrap" tabindex="0" role="region" aria-label="טבלה"><table><thead><tr><th scope="col">חדר</th><th scope="col">קיבולת</th><th scope="col">מצב כעת</th><th scope="col">ציוד</th></tr></thead><tbody><tr><td>אורן</td><td>20</td><td>תפוס</td><td>מחשב</td></tr><tr><td>אלה</td><td>10</td><td>פנוי</td><td>מקרן</td></tr><tr><td>ברוש</td><td>15</td><td>פנוי</td><td>—</td></tr></tbody></table></div><p>ליד כל חדר כפתור ״הזמנה״. מעל הרשימה מופיע שדה ״שעה״ שאינו ניתן לעריכה ומציג 12:00. אין פרטים נוספים על התנהגות הכפתור או משמעות המקף. זה כל המידע הנתון במסך.</p><p>בחר ייצוג אחד, ללא תרגול כפול.</p><details class="representation" id="a05"><summary>הצג מסך דמה חזותי — אותם נתונים</summary><section class="practice-visual"><h4>ג׳ — ניהול חדרי לימוד</h4><div class="mock"><p>שעה: <span class="field inactive"><bdi>12:00</bdi></span> (לא ניתן לעריכה)</p><div class="scroll" tabindex="0" role="region" aria-label="חדרים | היום"><table><caption>חדרים | היום</caption><thead><tr><th scope="col">חדר</th><th scope="col">קיבולת</th><th scope="col">מצב כעת</th><th scope="col">ציוד</th><th scope="col">פעולה</th></tr></thead><tbody><tr><td>אורן</td><td>20</td><td>תפוס</td><td>מחשב</td><td><span class="action">הזמנה</span></td></tr><tr><td>אלה</td><td>10</td><td>פנוי</td><td>מקרן</td><td><span class="action">הזמנה</span></td></tr><tr><td>ברוש</td><td>15</td><td>פנוי</td><td>—</td><td><span class="action">הזמנה</span></td></tr></tbody></table></div></div><p>אין פרטים נוספים על התנהגות הכפתור או משמעות המקף. זה כל המידע הנתון במסך.</p></section></details><p><strong>משימה:</strong> כתוב מי המשתמש ומה הוא צריך להשיג. נסח מה מקשה עליו להשיג את מטרתו, בלי להציע פתרון. מצא שלושה פרטים שונים במסך; ליד כל פרט הסבר כיצד הוא עלול להקשות על המשימה. אפשר לתאר גם נתון לא ברור או מכשול בתהליך. מגבלה לגיטימית אינה בהכרח תקלה. לבסוף ציין מה עוזר למשתמש ומה עדיין לא ידוע. אין צורך לעצב פתרון.</p><p>נסה באופן עצמאי, בעזרת חומר הלימוד והנחיות כלליות בלבד, בלי רמזי פתרון או תשובות AI. לאחר ניסיון מלא, פתח את הדוגמה והשווה לצ׳קליסט. שמור את הניסיון המקורי לעצמך אם תרצה לחזור אליו; תיקון בעקבות משוב נפרד מהניסיון העצמאי.</p><details class="example"><summary>דוגמה חלקית — לאחר ניסיון עצמאי</summary><p>בשדה השעה מוצגת 12:00 ללא אפשרות עריכה, בעוד שהמשימה היא למצוא חדר בשעה 15:00. אחראי המרכז עלול להתקשות לוודא שהמידע רלוונטי לשעה הדרושה. איננו יודעים מה קורה לאחר לחיצה על ״הזמנה״. השווה את הניתוח שלך: האם כל הסבר מתייחס למשימה ולא רק לרכיב?</p><p>דוגמה למשוב עצמי: ״זיהיתי למה השעה חשובה, אבל שני סעיפים שלי מתארים אותו קושי. אאחד אותם ואחפש תצפית נוספת שמבוססת על פרט אחר. אחר כך אסביר מה ההשפעה האפשרית שלה.״</p><p>בדוק איזו שאלה בצ׳קליסט מתאימה לתצפית שבחרת. השווה שורה אחת שלך להיגיון שבדוגמה: איזה פרט תומך בה ולמה הוא משנה למשימה בשעה הדרושה? בחר תיקון אחד ובדוק שוב, או הסבר לעצמך למה אין צורך בתיקון. אין צורך להשתמש בניסוח של הדוגמה.</p></details><p><a href="#self-check">חזרה לצ׳קליסט</a> · <a href="#start">חזרה ליחידה</a></p>`,headingAnchor:null},{unit:`M01-U02`,version:`0.6`,unitTitle:`מגרפיקה לחשיבה מוצרית`,slot:`assessment`,title:`שיחה מקצועית ושיפור`,body:`<p>אם תרצה, בחר דוגמה אחת לשיחה מקצועית עם החונכת: מה שמת לב אליו, איך הוא קשור למשימת המשתמש ומה היית בודק לפני שינוי? בקש משוב על חוזקה אחת ועל נקודה לשיפור. נסה לתקן נקודה אחת והסבר לעצמך מה השתנה ולמה. אם אתה נתקע שוב ושוב, כדאי לפנות לעזרה כבר במהלך הלמידה.</p><p>במסגרת ההכשרה, החונכת עשויה להזמין אותך גם לשיחה על תרחיש חדש, כדי להבין מה למדת. ההשתתפות לבחירתך ואפשר להמשיך ללמוד גם בלעדיה. אם תבחר להשתתף, נסה את התרחיש ללא חומר פתוח, רמזי פתרון או AI; אפשר לבקש הבהרה ניטרלית והתאמת נגישות.</p>`,headingAnchor:null},{unit:`M01-U02`,version:`0.6`,unitTitle:`מגרפיקה לחשיבה מוצרית`,slot:`summary`,title:`סיכום`,body:`<p>מבלי לפתוח את החומר, נסה להסביר לעצמך: מה ההבדל בין מטרה לפעולה? בין בעיה לפיצ׳ר? בין תצפית לבין השפעה אפשרית? חזור לנקודה שלא הצלחת להסביר וקרא אותה שוב. בחר דבר אחד שתרצה לחזק או לנסות בביקורת הבאה. אפשר לחזור לכל שיעור ולהמשיך הלאה לפי הסילבוס; אם חסר לך ידע מקדים, כדאי לחזק אותו.</p>`,headingAnchor:null},{unit:`M01-U02`,version:`0.6`,unitTitle:`מגרפיקה לחשיבה מוצרית`,slot:`glossary`,title:`מילון מושגים`,body:`<blockquote>
<p>הגדרות למתחילים בעברית לצד שמות מקצועיים
באנגלית, לא ציטוטי תקן ולא חומר לשינון חובה.</p>
</blockquote><div class="table-wrap" role="region" tabindex="0" aria-label="טבלה בשיעור"><table>
<colgroup>
<col style="width: 25%">
<col style="width: 25%">
<col style="width: 25%">
<col style="width: 25%">
</colgroup>
<thead>
<tr class="header">
<th>מונח בעברית</th>
<th>English</th>
<th>הסבר קצר ודוגמה</th>
<th>שיעור</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>משתמש</td>
<td>User</td>
<td>אדם המשתמש במוצר או בשירות; תושבת או עובד קבלה.</td>
<td>L01</td>
</tr>
<tr class="even">
<td>מטרה</td>
<td>Goal</td>
<td>תוצאה רצויה: לקבל שירות במועד מתאים.</td>
<td>L01</td>
</tr>
<tr class="odd">
<td>משימה</td>
<td>Task</td>
<td>מה שהאדם מנסה לבצע לשם התוצאה: למצוא ולהזמין מועד.</td>
<td>L01</td>
</tr>
<tr class="even">
<td>פעולה</td>
<td>Action</td>
<td>צעד אפשרי במשימה: בחירת שעה.</td>
<td>L01</td>
</tr>
<tr class="odd">
<td>הקשר שימוש</td>
<td>Context of Use</td>
<td>מי משתמש, מה מטרתו ומה עליו לעשות, באילו משאבים ובאיזו סביבה או
נסיבות. למשל אותה הזמנה בטלפון עם הפרעה או בלעדיה. לא תנאי שימוש
משפטיים.</td>
<td>L01</td>
</tr>
<tr class="even">
<td>הנחה</td>
<td>Assumption</td>
<td>טענה שעדיין לא אומתה, למשל העדפה ללוח שנה.</td>
<td>L01</td>
</tr>
<tr class="odd">
<td>צורך משתמש</td>
<td>User Need</td>
<td>מה שנדרש כדי להשיג מטרה; לדעת אילו מועדים זמינים אחרי 15:00.</td>
<td>L02</td>
</tr>
<tr class="even">
<td>בעיה</td>
<td>Problem</td>
<td>מה שמקשה להשיג מטרה; צריך לפתוח כל תאריך כדי לראות את שעות
התורים.</td>
<td>L02</td>
</tr>
<tr class="odd">
<td>פתרון</td>
<td>Solution</td>
<td>דרך אפשרית להתמודדות עם בעיה, למשל הצגת שעות ברשימה.</td>
<td>L02</td>
</tr>
<tr class="even">
<td>פיצ’ר</td>
<td>Feature</td>
<td>יכולת מוגדרת של מוצר, למשל סינון לפי שעה.</td>
<td>L02</td>
</tr>
<tr class="odd">
<td>אילוץ</td>
<td>Constraint</td>
<td>מגבלה שיש להביא בחשבון, למשל שעות פתיחה.</td>
<td>L02</td>
</tr>
<tr class="even">
<td>ממשק משתמש</td>
<td>User Interface (UI)</td>
<td>נקודת המגע לקבלת מידע ולפעולה מול מערכת, למשל מסך תורים.</td>
<td>L03</td>
</tr>
<tr class="odd">
<td>חוויית משתמש</td>
<td>User Experience (UX)</td>
<td>החוויה הרחבה במפגש עם מוצר או שירות, כולל התוצאה והתהליך.</td>
<td>L03</td>
</tr>
<tr class="even">
<td>שימושיות</td>
<td>Usability</td>
<td>האם האדם הצליח במשימה, כמה זמן ומאמץ נדרשו ביחס לתוצאה, והאם היה
מרוצה — בהקשר שימוש מוגדר.</td>
<td>L03</td>
</tr>
<tr class="odd">
<td>מצב</td>
<td>State</td>
<td>מצב נוכחי של מערכת או ממשק, למשל תור שנקבע או אינו פנוי.</td>
<td>L03</td>
</tr>
<tr class="even">
<td>ביקורת עיצוב</td>
<td>Design Review</td>
<td>בחינה מנומקת של עיצוב ביחס למטרה, כולל מגבלות הראיות.</td>
<td>L03</td>
</tr>
<tr class="odd">
<td>תצפית</td>
<td>Observation</td>
<td>פרט שניתן לראות או שנמסר בתרחיש; למשל הודעת ״בוצע״. אינה כשלעצמה
התנהגות משתמש שנצפתה.</td>
<td>L03</td>
</tr>
</tbody>
</table>
</div>`,headingAnchor:null},{unit:`M01-U03`,version:`0.2`,unitTitle:`Figma מהבסיס`,slot:`start`,title:`Figma מהבסיס • מסך שאפשר לשנות`,body:`<p>מחר בבוקר המרכז הקהילתי עשוי להחליף אולם. האם תוכל לעדכן את שם המקום בלי לבנות את המסך מחדש? הניסיון שלך בטיפוגרפיה יעזור לך להבליט את שם הסדנה ולחבר בין המועד למקום. גם לסדר השכבות יש תפקיד. מי שיפתח את הקובץ מחר יצטרך למצוא מיד את השורה שצריך לעדכן.</p><p>מי שמתעניין בסדנה ירצה לברר אם יוכל להגיע ואיפה נרשמים. נבנה עיצוב סטטי. לחיצה על צורת הכפתור לא תרשום איש לאירוע.</p><h2 id="לפני-שפותחים-קובץ">לפני שפותחים קובץ</h2><p>עבוד ב־Figma Design בקובץ תרגול משלך עם הרשאת עריכה. אם אין לך גישה, אפשר <a href="../../M01-U01/learner/M01-U01-L03.md">לבדוק את סביבת העבודה</a>, לשרטט את המסך על נייר ולכתוב לידו רשימת שכבות. כך תוכל לתרגל החלטות חזותיות. את פעולות הכלי תוכל לבדוק כשתהיה גישה.</p><table>
<thead>
<tr class="header">
<th>מסלול מוצע</th>
<th>איך תדע שהפעולה הצליחה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td><a href="M01-U03-L01.md">ממשק, ניווט וקבצים</a></td>
<td>פתחת שוב את הקובץ ומצאת את המלבן בעמוד הנכון.</td>
</tr>
<tr class="even">
<td><a href="M01-U03-L02.md">Shapes/Text/Frames ולשוניות</a></td>
<td>המסך זז כיחידה אחת וכל טקסט נשאר ניתן לעריכה בנפרד.</td>
</tr>
<tr class="odd">
<td><a href="M01-U03-L03.md">שכבות, בחירה, גדלים וייצוא</a></td>
<td>ייצאת מסך שלם וחזרת לערוך את המקור.</td>
</tr>
<tr class="even">
<td><a href="practice.md">בדיקה עצמית</a></td>
<td>אתה יכול להצביע על בעיה בקריאה, לתקן ולבדוק שוב.</td>
</tr>
</tbody>
</table><h2 id="איך-להשתמש-במקורות">איך להשתמש במקורות</h2><p>בשני השיעורים הראשונים נצפה במקטעים קצרים בעברית מקמפוס IL. בשיעור השלישי ניעזר בסעיפים מתוך מדריכי Figma באנגלית. ייתכן שקמפוס יבקש כניסה לחשבון. אפשר לבחור בכל שלב בהסבר העברי שנפתח בלחיצה ולחזור לאותו תרגיל. התרשימים מדגימים את הפעולה, ומיקום הכלים אצלך עשוי להשתנות.</p><p>שלושת תרגילי הליבה משולבים בשיעורים. מומלץ לבצע אותם או לתרגל אותן פעולות במסך דומה. אפשר לעבור בחופשיות בין השיעורים. לתרגול השלישי כדאי להכין את המסך מהשיעור השני או מסך עריך דומה שמתאים לתנאי הכניסה ולהתאמות המפורטות ב<a href="M01-U03-L03.md">שיעור השלישי</a>. העבודה יכולה להישאר אצלך. <a href="glossary.md">מילון ומקורות</a> זמינים לאורך הדרך.</p>`,headingAnchor:`figma-מהבסיס--מסך-שאפשר-לשנות`},{unit:`M01-U03`,version:`0.2`,unitTitle:`Figma מהבסיס`,slot:`l01`,title:`ממשק, ניווט וקבצים`,body:`<p>בכרזה אפשר להצביע על הכותרת. בקובץ עיצוב תרצה למצוא אותה גם כשהמסך קטן מכדי לקרוא. נתחיל במלבן אחד שנוכל לאתר לפי השם.</p><p><strong>ליבה א</strong> • פתח את קובץ התרגול שלך ב־Figma Design. בסוף תוכל לפתוח אותו מחדש, למצוא את המלבן ולבדוק את רוחבו. <a href="practice.md">מה לבדוק בדרך</a></p><h2 id="איפה-בוחרים-ואיפה-עורכים">איפה בוחרים ואיפה עורכים?</h2><p>פתח את <a href="https://app.campus.gov.il/learning/course/course-v1:DigitalTech+GOV_FIGMA_HE+2025_1/block-v1:DigitalTech+GOV_FIGMA_HE+2025_1+type@sequential+block@fe08305e9e5e46e58d4a058a2785a91c/block-v1:DigitalTech+GOV_FIGMA_HE+2025_1+type@vertical+block@e1a7fb39b74d49bbaab43aa600131da6">היכרות עם הממשק • קמפוס IL, פרק 1</a> (ייתכן שתידרש כניסה לחשבון קמפוס IL; אפשר לבחור בחלופה בעברית כאן ללא חשבון). צפה בעברית מההיכרות עם משטח העבודה (Canvas) עד סוף ההסבר על Design והמאפיינים מימין. שים לב מה משתנה כשבוחרים פריט. עצור לפני השיתוף והתוספים וחזור לכאן, לסעיף ״למצוא את העמוד״.</p><details>
<summary>במקום הסרטון • סיור קצר בעברית</summary>

<p>במרכז העורך נמצא ה־Canvas, המשטח שעליו מציירים. אפשר לסדר עליו כמה מסכים זה לצד זה. בסרגל הכלים (Toolbar) בוחרים מה לעשות על המשטח. כלי המלבן מצייר צורה וכלי החץ (Move) בוחר אותה ומאפשר להזיז אותה.</p>
<p>לכל צורה יש שורה ברשימת השכבות (Layers). בחירה בשורה מסמנת את אותה צורה על המשטח. אם אתה רואה ספריית פריטים לשימוש חוזר (Assets), עבור ל־File כדי לחזור לשכבות.</p>
<p>בצד ימין חפש את לשונית העיצוב (Design). המאפיינים (Properties) משתנים לפי הבחירה. כשמלבן נבחר אפשר לקרוא את הרוחב שלו בשדה W ואת הגובה בשדה H. בלחיצה על שטח ריק הבחירה מתבטלת והמידות של המלבן נעלמות. נסה זאת עם המלבן שנצייר מיד.</p>
</details><h2 id="למצוא-את-העמוד">למצוא את העמוד</h2><ol type="1">
<li>בדוק ששם הקובץ הוא השם שבחרת בתרגול הקודם. אם חסר קובץ משלך או שיש לך רק הרשאת צפייה (View), <a href="../../M01-U01/learner/M01-U01-L03.md">חזור לשלב פתיחת הקובץ</a>. לתרגול צריך אפשרות עריכה (Edit).</li>
<li>חפש בסרגל הניווט את <strong>File</strong>. כשפותחים את הלשונית מופיעים בסרגל הצד העמודים (Pages) והשכבות (Layers). אם רואים רק את שם העמוד, פתח את רשימת העמודים לידו. בגרסה שבה הרשימה כבר גלויה אפשר לבחור בה ישירות.</li>
<li>בקובץ התרגול בחר עמוד ריק. אם כל העמודים מכילים עבודה, לחץ על הפלוס ליד Pages (New page) כדי ליצור עמוד ריק. אל תמחק או תשנה את העבודה הקיימת. לחץ פעמיים על שם העמוד הריק, הקלד ״אירועים״ ואשר ב־Enter. אם אי אפשר ליצור עמוד בגלל הרשאה או מגבלה, אל תשנה עמוד מלא ואל תשדרג את החשבון. השתמש בעמוד ריק בקובץ תרגול עריך משלך, או חזור לתרגול כשיש גישה כזו. <a href="https://help.figma.com/hc/en-us/articles/360038511293-Create-and-manage-pages">עזרה ביצירת עמוד • New page</a></li>
</ol><p><strong>בדיקה</strong> • האם ״אירועים״ מופיע כעמוד הפעיל בתוך הקובץ? אם ההדגמה שונה מהמסך שלך, היעזר ב<a href="https://help.figma.com/hc/en-us/articles/360039831974-Explore-the-navigation-bar-and-left-sidebar">מדריך הניווט של Figma</a> באנגלית. עבור בין Navigation bar, Left sidebar ו־File tab בלבד וחזור למלבן. בסיור הישן של Figma תצוגת הניווט שונה.</p><h2 id="לבחור-מלבן-ולזהות-אותו">לבחור מלבן ולזהות אותו</h2><ol type="1">
<li>בסרגל הכלים פתח את כלי הצורות ובחר Rectangle. גרור על שטח ריק ושחרר.</li>
<li>ב־Layers לחץ פעמיים על שם המלבן, כתוב ״סימן דרך״ ואשר. אם השם אינו משתנה, בדוק שאתה עורך את השורה של המלבן ושהיא אינה נעולה. בקובץ שלך אפשר להסיר את הנעילה דרך סמל המנעול ליד שם השכבה.</li>
<li>בחר בחץ Move. לחץ על שטח ריק ואז על השורה ״סימן דרך״. חפש את קווי הבחירה סביב המלבן וקרא את W ב־Design. מה הרוחב שקיבלת?</li>
</ol><p><img src="where.png" alt="מפת העורך. ב־File נבחר העמוד אירועים ובתוכו השכבה סימן דרך. אותו מלבן מסומן על המשטח וב־Design מופיעות מידות לדוגמה, רוחב 96 וגובה 48. בסרגל הכלים אפשר לבחור חץ, מלבן או טקסט."></p><p><strong>בדיקה</strong> • השם ברשימה, קווי הבחירה והמידות מתייחסים לאותו מלבן. אם מסומנים כמה פריטים, לחץ בשטח ריק ובחר שוב רק בשורה שלו. המספרים בתרשים הם דוגמה.</p><h2 id="להתרחק-ולחזור">להתרחק ולחזור</h2><ul>
<li>זכור את W. הקטן את התצוגה בבקרת Zoom. החזק את מקש הרווח וגרור את המשטח הצידה. שחרר את המקש.</li>
<li>בחר שוב ב״סימן דרך״ דרך הרשימה. בתפריט התקריב בחר Zoom to selection. השווה את W לערך שזכרת.</li>
<li>פתח את רשימת Pages דרך File. אם ״אירועים״ הוא העמוד היחיד, נסה ליצור עמוד ריק נוסף באמצעות הפלוס ליד Pages. אם נוצר עמוד חדש, אתה כבר יכול לבחור שוב ב״אירועים״. אם יש עמוד נוסף, בחר בשמו, בדוק את שם העמוד הפעיל וחזור ל״אירועים״. מצא שוב את ״סימן דרך״ ב־Layers ובדוק את W. לכל עמוד משטח ורשימת שכבות משלו. אם לא ניתן ליצור עמוד נוסף, מעבר בין עמודים נשאר פעולה שטרם בדקת; אפשר להמשיך בשאר התרגול ללא שדרוג.</li>
<li>כשהשינויים נשמרו, חזור לדפדפן הקבצים ופתח שוב את הקובץ בשמו. מצא את המלבן. אם הוא חסר, בדוק לפי הסדר את שם הקובץ, את העמוד ואת שם השכבה. כשהשורה קיימת, התמקד בבחירה. אפשר להשאיר את המלבן לצד שטח העבודה.</li>
</ul><details>
<summary>שאלה לעצמך • המלבן נראה קטן בחצי. האם גם התמונה שתייצא תהיה קטנה בחצי?</summary>

<p>שינוי התקריב משאיר את W קבוע. גודל התמונה תלוי במידות האובייקט ובקנה המידה שתבחר בייצוא. אם W השתנה, ייתכן שגררת ידית שינוי גודל. נסה שוב באמצעות בקרת התקריב בלבד.</p>
</details><p>כדי לחזור לפריט, בחר אותו בשמו ובדוק את הסימון על המשטח. <a href="M01-U03-L02.md">בשיעור הבא נבנה מסך מכמה שכבות</a> · <a href="README.md">מפת היחידה</a></p>`,headingAnchor:`ממשק-ניווט-וקבצים`},{unit:`M01-U03`,version:`0.2`,unitTitle:`Figma מהבסיס`,slot:`l02`,title:`Shapes/Text/Frames ולשוניות`,body:`<p>אורח במרכז הקהילתי רוצה לדעת מה מציעים, מתי ואיפה. איך תעזור לו לקרוא את הזמן והמקום יחד ולמצוא אחר כך את פרטי ההרשמה? נסה לסדר את ארבעת הפרטים על דף לפני שתפתח את הדוגמה.</p><p><strong>ליבה ב</strong> • בעמוד ״אירועים״ בקובץ שלך בנה מסך אחד. נרצה להזיז אותו בשלמותו ולהחליף כל שורת טקסט בנפרד. <a href="practice.md">מה לבדוק בדרך</a></p><h2 id="איך-לעבוד-עם-ההדגמה">איך לעבוד עם ההדגמה</h2><p>פתח את <a href="https://app.campus.gov.il/learning/course/course-v1:DigitalTech+GOV_FIGMA_HE+2025_1/block-v1:DigitalTech+GOV_FIGMA_HE+2025_1+type@sequential+block@fc4f292212314600a5b04552179fcac2/block-v1:DigitalTech+GOV_FIGMA_HE+2025_1+type@vertical+block@2f6599d407eb4d289faef9e7fc4ed8ba">יוצרים Wireframe • קמפוס IL, פרק 2</a> (ייתכן שתידרש כניסה לחשבון קמפוס IL; אפשר לבחור בחלופה בעברית כאן ללא חשבון). Wireframe הוא שלד המסך שמראה איפה יופיע כל פרט. חפש בסרטון בעברית איך יוצרים מסגרת ונותנים לה שם, איך מוסיפים צורה וטקסט ואיך משנים מילוי ומידות. עצור אחרי כל פעולה ועבור לשלב המתאים כאן. דלג על ייבוא תמונות, תוספים ותרגיל הקורס. נשתמש בתוכן של הסדנה שלנו.</p><p>אפשר לבחור בהסבר הכתוב בכל שלב במקום לצפות בסרטון. הקישורים למדריכי Figma באנגלית מיועדים לעזרה נקודתית.</p><p><img src="build.png" alt="שלבי הבנייה מימין לשמאל. מסגרת לבנה בגודל 360 על 640, כותרת ומועד ומקום מיושרים לימין, ואז מלבן כחול ועליו תווית לבנה."></p><h2 id="ליצור-מסגרת-למסך">ליצור מסגרת למסך</h2><details>
<summary>במקום ההדגמה • יצירה ושינוי שם</summary>

<p>בחר Frame בסרגל הכלים או הקש F כשהסמן מחוץ לטקסט. גרור באלכסון בשטח פנוי ושחרר. ברשימת השכבות לחץ פעמיים על שם המסגרת, הקלד שם ואשר ב־Enter. בחר בשורה שלה כדי לשנות מידות.</p>
</details><ol type="1">
<li>צור Frame בשם ״פרטי סדנה״, הרחק מהמלבן הזמני. מסגרת היא שכבה שיכולה להכיל שכבות אחרות. אפשר לתת לה מידות קבועות של מסך. בקבוצה (Group) גבולות הקבוצה מתאימים את עצמם לפריטים שבתוכה.</li>
<li>בלשונית <strong>Design</strong> בחר בשדה הרוחב W, הקלד 360 ואשר. קבע את הגובה H ל־640. אם הערכים משתנים יחד, שחרר את נעילת היחס ביניהם. כל שינויי המראה בתרגיל נעשים ב־Design. לשונית Prototype מיועדת להגדרת התנהגות של אבטיפוס.</li>
<li>בדוק שהמילוי (Fill) לבן. כדי לשנות צבע, לחץ על דוגמית הצבע ב־Fill, בחר צבע אחיד (Solid) והקלד בשדה Hex את הקוד <code>FFFFFF</code>. אם חסר מילוי, הוסף אחד בלחיצה על הפלוס לצד Fill.</li>
</ol><p><strong>בדיקה</strong> • בחר בשם שמעל המסגרת. האם הגבול מקיף את כל המסך ומופיעות המידות שקבעת? אם ברשימה נוצר Rectangle, צייר מסגרת חדשה בעזרת <a href="https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma-Design">Create a frame</a>.</p><h2 id="להוסיף-כותרת-בעברית">להוסיף כותרת בעברית</h2><details>
<summary>במקום ההדגמה • הוספת שכבת טקסט</summary>

<p>בחר Text בסרגל או הקש T. לחץ פעם אחת בתוך המסגרת והקלד את הכותרת. הקש Esc כדי לצאת מעריכת האותיות ובחר את השורה עם סמל הטקסט ברשימה. ב־Design חפש את אזור Typography. בחר שם גופן, משקל וגודל. כדי לשנות את המילים עצמן לחץ פעמיים על הטקסט במשטח.</p>
</details><ol type="1">
<li>הוסף ״סדנת יצירה״ בתוך המסגרת. בחר גופן זמין שתומך בעברית, משקל Bold וגודל 28. ב־Fill של הטקסט בחר <code>16243A</code>.</li>
<li>ב־Typography בחר יישור לימין (Align right). כך האותיות ייצמדו לצד הימני של התיבה.</li>
<li>בדוק שהכיוון הוא מימין לשמאל (RTL). אם העורך לא זיהה את הכיוון לפי המילה הראשונה, בחר את שכבת הטקסט בעברית. חפש את בקרת כיוון הטקסט באזור Text בחלונית העיצוב, או פתח את התפריט הראשי ובחר Text → Text direction → Right to left. כיוון הטקסט נפרד מיישור הטקסט לתיבה. <a href="https://help.figma.com/hc/en-us/articles/4972283635863-Add-right-to-left-text">עזרה בכיוון הפסקה</a></li>
</ol><p><strong>בדיקה</strong> • האם האותיות מוצגות בעברית? אם מופיעים ריבועים, נסה גופן אחר שכולל אותיות עבריות.</p><h2 id="למקם-את-הטקסט">למקם את הטקסט</h2><ol type="1">
<li>בחר בתיבת הכותרת וקבע W של 312. בבקרת שינוי ממדי התיבה (Text resizing) בחר <strong>Auto height</strong>. חפש את שם האפשרות בריחוף על סמלי שינוי הגודל. שינוי ידני של ממדי התיבה עלול להעביר אותה לגודל קבוע (Fixed size). בדוק שוב את מצב הגובה אחרי שינוי רוחב. <a href="https://help.figma.com/hc/en-us/articles/27378154668951-Adjust-text-dimensions-and-resizing">עזרה בהתאמת גובה</a></li>
<li>מקם את הכותרת בעזרת השדות X ו־Y. בתוך המסגרת X נמדד מהקצה השמאלי ו־Y מהקצה העליון. קבע X של 24 ו־Y של 48. ברוחב 312 נשארים 24 גם מימין.</li>
<li>הוסף את המועד ואת המקום כשתי שכבות טקסט נפרדות בתוך המסגרת. השתמש באותו גופן בגודל 18 ובמשקל רגיל, באותו צבע, רוחב ויישור. תן לכל שכבה את השם שבטבלה.</li>
</ol><table>
<thead>
<tr class="header">
<th>שם השכבה</th>
<th>תוכן</th>
<th style="text-align: right;">X</th>
<th style="text-align: right;">Y</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>כותרת</td>
<td>סדנת יצירה</td>
<td style="text-align: right;">24</td>
<td style="text-align: right;">48</td>
</tr>
<tr class="even">
<td>מועד</td>
<td>יום ג׳ · 16:00</td>
<td style="text-align: right;">24</td>
<td style="text-align: right;">112</td>
</tr>
<tr class="odd">
<td>מקום</td>
<td>אולם הפעילות</td>
<td style="text-align: right;">24</td>
<td style="text-align: right;">144</td>
</tr>
</tbody>
</table><p><strong>בדיקה</strong> • ודא שהיום מופיע מימין לשעה ושהספרות נקראות 16:00. אם כל השורה צמודה לימין אבל סדר המילים שגוי, בדוק את כיוון הפסקה. אם שורה נשברת מוקדם, בדוק את W ואת גודל הגופן. אם סוף הטקסט חסר, בדוק את Auto height. <a href="https://help.figma.com/hc/en-us/articles/30938465113751-FD4B-Build-your-bio-using-text-layers">עזרה ב־Add text layers וב־Text resizing</a></p><p><img src="wrap.png" alt="תיבת מקום ברוחב קבוע של 312 מתארכת כלפי מטה כשנוספת שורה. הכיוון קובע את סדר המילים והמספרים, והיישור מצמיד את השורה לימין."></p><h2 id="להבליט-את-הפעולה">להבליט את הפעולה</h2><details>
<summary>במקום ההדגמה • ציור צורה ומילוי</summary>

<p>פתח את כלי הצורות (Shape), בחר Rectangle וגרור בתוך המסגרת מתחת למקום. בחר במלבן דרך הרשימה. השתמש בשדות המיקום והמידות ובדוגמית Fill כפי שעשית במסגרת. כדי לכתוב עליו הוסף שכבת Text נפרדת מעליו.</p>
</details><ul>
<li>צייר מלבן בשם ״רקע פעולה״. קבע X של 24, Y של 208, רוחב 312 וגובה 48. בחר מילוי אחיד בצבע <code>174A75</code>. <a href="https://help.figma.com/hc/en-us/articles/30928855233175-FD4B-Create-your-avatar-using-shapes-and-fills">לעזרה בכלי הצורות</a> אפשר להסתכל על בחירת צורה ותחילת Change the ellipse’s fill בלבד. בדוגמה שם מציירים אליפסה. כאן משתמשים במלבן.</li>
<li>בחר שוב בכלי Text והוסף מעל המלבן שכבה בשם ״תווית״ עם הטקסט ״פרטי הרשמה״ בלבן, מודגש בגודל 18. קבע X של 24 ורוחב 312. בחר יישור למרכז בתוך התיבה.</li>
<li>כדי למרכז לגובה, קרא את H של הרקע ושל התווית ואת Y של הרקע. ודא ששניהם שכבות באותה מסגרת. הפחת את גובה התווית מגובה הרקע, חלק בשניים <strong>והוסף את התוצאה ל־Y של הרקע</strong>. זה הערך להזנה בשדה Y של התווית. לדוגמה: כשהרקע ב־Y=208 ובגובה 48 והתווית בגובה 24, החישוב הוא <code>208 + (48 − 24) / 2 = 220</code>. אם גובה התווית 22, התוצאה היא 221. השתמש בגבהים בפועל ובדוק שהרווח מעל לתווית ומתחתיה שווה. אם התווית גבוהה מהרקע, הגדל את הרקע או התאם את הפריסה במקום ליצור רווח שלילי.</li>
</ul><p><strong>בדיקה</strong> • ב־Layers פתח את החץ ליד ״פרטי סדנה״. חפש חמש שורות בהזחה מתחתיו. התווית צריכה להיות מעל הרקע ברשימה כדי להיראות. סגירת החץ מסתירה את השורות ברשימה ומשאירה את העיצוב גלוי.</p><h2 id="האם-התוכן-זז-יחד">האם התוכן זז יחד?</h2><p>בחר רק במסגרת והזז אותה מעט. אם פריט נשאר מאחור, נסה להסביר מה קרה לפני שתפתח את ההמחשה.</p><details>
<summary>רמז ותיקון • איך מזהים שכבה מחוץ למסגרת?</summary>

<p><img src="nesting.png" alt="בשני המצבים רק המסגרת פרטי סדנה נבחרת: שורת המסגרת והגבול שלה כחולים. מימין, לפני התיקון, החץ מצביע על המועד שאינו מוזח ונשאר במקומו כשהמסגרת זזה. משמאל, אחרי הקינון, החץ מצביע על המועד המוזח כמו הכותרת ונע עם המסגרת."></p>
<p>שכבה יכולה להיראות בתוך המסך גם כשהיא נמצאת מחוץ לו ברשימה. גרור את השורה אל שם המסגרת עד שתופיע בהזחה כמו הכותרת. השיוך הזה נקרא קינון (Nesting). בדוק שוב את X ו־Y בתוך המסגרת ונסה להזיז אותה לבדה. <a href="https://help.figma.com/hc/en-us/articles/30954388121495-FD4B-Add-your-layers-to-a-frame">עזרה בקינון ובשמות • Add your layers to a frame</a></p>
</details><p><a href="comparison.html">השווה בין שתי חלופות הריווח</a> אחרי הניסיון. אם הקישור מציג קוד, הזז רק את שם המקום מטה ב־32. האם האולם נראה עכשיו כמו מקום ההרשמה או מקום הסדנה? בטל את ההזזה והשווה. מרווח קטן בין המועד למקום עוזר להציג אותם כזוג. אם הגופן שלך גבוה יותר, השאר רווח נראה בין השורות והתאם את מיקום הפעולה.</p><p>שמור את המסגרת העריכה. <a href="M01-U03-L03.md">בשיעור הבא נבדוק מה קורה כששם המקום מתארך</a> · <a href="README.md">מפת היחידה</a></p>`,headingAnchor:`shapestextframes-ולשוניות`},{unit:`M01-U03`,version:`0.2`,unitTitle:`Figma מהבסיס`,slot:`l03`,title:`שכבות, בחירה, גדלים וייצוא`,body:`<p>המרכז העביר את הסדנה לאולם אחר. יש לך תמונה של המסך וקובץ עיצוב. איפה תוכל לשנות שורה אחת ולהשאיר את כל השאר במקומו?</p><p>פתח ב־Figma את קובץ העיצוב העריך ששמרת. אם עדיין אין לך מסך, <a href="M01-U03-L02.md">חזור להוראות בניית המסך</a>. אפשר גם להשתמש במסך דומה משלך לפי תנאי הכניסה הבאים. נעבוד על עותק של המסך. בסוף נרצה לראות את שם המקום במלואו בתמונה ולחזור לערוך את המקור. <a href="practice.md">מה לבדוק בדרך</a></p><p><strong>אם בחרת מסך דומה:</strong> ודא שיש בו מסגרת עריכה עם כותרת, מועד ומקום כשכבות טקסט נפרדות, וכן מלבן פעולה ותווית נפרדת מעליו. צור עותק תרגול של המסגרת אם נדרשת התאמה, כדי לשמור על המקור. מצא את העמוד ואת השכבות המקבילות ותן להן בעותק התרגול את השמות שבשיעור: ״פרטי סדנה״, ״כותרת״, ״מועד״, ״מקום״, ״רקע פעולה״ ו״תווית״. כדי לבצע את אותו שינוי, ודא שמידות המסגרת הן 360 על 640 ושגובה רקע הפעולה הוא 48 לפני השכפול של ליבה ג. אם המידות שונות או חסרות שכבות, התאם את עותק התרגול לפי <a href="M01-U03-L02.md">השיעור השני</a>. כך התרגיל ומידות הייצוא נשארים זהים בשני המסלולים.</p><p>בכל שלב אפשר לבחור בין סעיף קצר במדריך Figma באנגלית לבין ההסבר בעברית שמתחתיו. אחרי כל פעולה חזור לקובץ שלך.</p><h2 id="למצוא-את-הגרסה-הנכונה">למצוא את הגרסה הנכונה</h2><p>פתח את <a href="https://help.figma.com/hc/en-us/articles/360038511293-Create-and-manage-pages">המדריך לעמודים</a>. ב־View pages חפש איך מזהים את העמוד הפעיל. רק אם חסר עמוד או כשצריך לשנות שם, היעזר ב־New page או ב־Rename pages. עצור שם.</p><details>
<summary>בעברית • איתור עמוד ומתן שם</summary>

<p>פתח את File והרחב את Pages. בחר את העמוד שבו בנית את המסך. אם השתמשת בשם ברירת המחדל, לחץ פעמיים על השם, כתוב ״אירועים״ ואשר. יצירת עמוד חדש באמצעות הפלוס ליד Pages נותנת משטח ריק. אם יצרת עמוד והמסך נעלם, חזור לעמוד הקודם.</p>
</details><p><strong>בדיקה</strong> • בחר ב״אירועים״ (או בעמוד המקביל במסך שלך). האם ״פרטי סדנה״ או המסגרת המקבילה מופיעה ב־Layers? אם הרשימה ריקה, בדוק קודם את העמוד ואת שם הקובץ.</p><h2 id="לבחור-את-מה-שרוצים-לשנות">לבחור את מה שרוצים לשנות</h2><ol type="1">
<li>לחץ על ״אולם הפעילות״ (או על הטקסט של המקום במסך שלך) במשטח. בדוק איזו שורה מודגשת ברשימה. אם המסגרת כולה נבחרה, הרחב אותה ברשימה ובחר ב״מקום״. <a href="https://help.figma.com/hc/en-us/articles/360040449873-Select-layers-and-objects">עזרה בבחירת שכבה</a></li>
<li>לחץ פעמיים על הטקסט במשטח כדי להיכנס לעריכת אותיות. הקש Esc וחזור לשורת ״מקום״. עכשיו אפשר לשנות את רוחב התיבה בשדה W. אם השכבה נעולה, בדוק את סמל המנעול גם במסגרת שמכילה אותה.</li>
<li>לחץ על ״רקע פעולה״ ברשימה. החזק Shift ולחץ על ״תווית״ הצמודה אליו. אם סומנו שכבות נוספות ביניהן, נקה את הבחירה ובחר כל אחת משתי השורות עם Ctrl במחשב Windows או Command ב־Mac.</li>
</ol><p><strong>בדיקה</strong> • כששתי השכבות נבחרות, הגבול על המשטח מקיף את אזור הפעולה. אם המלבן מסתיר את המילים, בדוק ששתי השכבות גלויות וגרור את שורת התווית מעל הרקע באותה הזחה. אם התווית נמצאת מחוץ למלבן, תקן את המיקום שלה בעזרת X ו־Y.</p><h2 id="ליבה-ג--שינוי-עצמאי">ליבה ג • שינוי עצמאי</h2><p>לחץ לחיצה ימנית על שם המסגרת ברשימה. בחר Duplicate, הזז את העותק לצד המקור ותן לו את השם ״פרטי סדנה מעודכן״. בדוק שיש שתי מסגרות ושרק העותק נבחר. נסה לבצע את השינוי בעצמך לפני פתיחת הרמז.</p><ul>
<li>בעותק, החלף את שם המקום ב״אולם הפעילות בקומה השנייה, ליד הכניסה לספרייה העירונית״. שמור על כל המידע ועל גודל קריא. בדוק היכן מסתיימת השורה האחרונה.</li>
<li>הגדל את גובה רקע הפעולה מ־48 ל־56 בלי לשנות את רוחבו. החזר את התווית למרכז.</li>
<li>שמור על קו ימין משותף לכותרת, למועד ולמקום ועל הפרדה ברורה בין פרטי האירוע לפעולה.</li>
<li>השווה למקור. תאר דבר אחד שניתן לראות, מה הוא עלול לגרום לקורא ומה שינית. אם הכול נכנס, נסה לצמצם זמנית את רוחב תיבת המקום ולגלות מתי יידרש תיקון. החזר אותה לרוחב הרצוי.</li>
</ul><details>
<summary>חיזוק אחרי ניסיון • איך מתמודדים עם שורה נוספת?</summary>

<p>בחר את שכבת המקום. בדוק שהגובה מגיב לתוכן ושהרוחב נשמר. חבר את Y של התיבה לגובה שלה. אם התקבל 216 והרקע מתחיל ב־208, התיבות חופפות ב־8.</p>
<p>בחר יחד את הרקע ואת התווית ברשימה כמו שתרגלת קודם. ודא שרק שניהם נבחרו וגרור מטה. לדוגמה, ב־Y של 240 יישאר רווח של 24 אחרי התיבה. אם התווית בגובה 24, מקם אותה ב־256. בדוק את הגבהים בקובץ שלך. אפשר גם להזיז את קבוצת הפרטים כלפי מעלה אם נשמרת ההפרדה מהכותרת.</p>
</details><h2 id="לבדוק-את-היישור">לבדוק את היישור</h2><p>חזור לעותק שערכת. ב<a href="https://help.figma.com/hc/en-us/articles/30938465113751-FD4B-Build-your-bio-using-text-layers">מדריך לשכבות טקסט</a> קרא רק את Align your layers. חפש מה מסמנים לפני שמיישרים כמה שכבות זו לזו. חזור לכאן ובדוק את שלוש תיבות הטקסט של פרטי הסדנה.</p><details>
<summary>בעברית • בדיקת הקצה הימני</summary>

<p>בחר כל תיבה בנפרד. חבר את X לרוחב W. בדוגמה, 24 ועוד 312 נותנים קצה ימני ב־336. אם תיבה אחת בולטת ימינה, תקן קודם את המיקום או את הרוחב שלה. כשהקצה הימני ביותר כבר במיקום הרצוי, אפשר לבחור את שלוש התיבות יחד ולהפעיל Align right בבקרות היישור של הבחירה. ודא שהמועד והמקום נשארו בשורות שונות.</p>
</details><p><strong>בדיקה</strong> • אם התיבות מסתיימות באותו קו אבל השורות מתחילות במקומות שונים, בדוק את יישור האותיות בתוך כל תיבה. התבונן גם ברווח שבין השורה האחרונה לפעולה.</p><h2 id="לייצא-מסך-אחד">לייצא מסך אחד</h2><p>בחר רק ב״פרטי סדנה מעודכן״ דרך שם המסגרת ברשימה. בדוק שהגבול מקיף מסך שלם ושמידותיו 360 על 640.</p><p><img src="export.png" alt="מימין נבחר רק רקע הפעולה בגודל 312 על 56. משמאל נבחרה מסגרת המסך, 360 על 640. לייצוא כל המסך בחר במסגרת והגדר PNG בקנה מידה 1x."></p><p>ב<a href="https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma">מדריך הייצוא</a> עבור ל־Locate the export settings ובחר את ההסבר של Design Mode. המשך עד סוף Add an export configuration. בצע את הפעולות על המסגרת שבחרת, בפורמט PNG ובקנה מידה 1x. חזור לכאן לבדיקת הקובץ.</p><details>
<summary>בעברית • הוספת הגדרת ייצוא</summary>

<p>כשהמסגרת מסומנת, גלול בחלונית Design אל Export. אם אין שורת הגדרות, לחץ על הפלוס ליד הכותרת. בחר PNG ובדוק שכתוב 1x. חפש את שם המסגרת בכפתור הייצוא ולחץ עליו. אם Export חסר, בדוק שבחרת שכבה ושמותר לייצא מהקובץ.</p>
</details><ol type="1">
<li><strong>מצא את התמונה.</strong> בדפדפן פתח את רשימת ההורדות ובחר הצגה בתיקייה, או בדוק את התיקייה שבחרת אם הופיעה בקשת שמירה. ביישום למחשב בחר יעד בחלון השמירה ואשר. אם אין קובץ, בדוק אם ההורדה נחסמה או אם חלון השמירה עדיין פתוח.</li>
<li><strong>פתח את ה־PNG בנפרד.</strong> בדוק במאפייני התמונה שמידותיה 360 על 640 פיקסלים. אם קיבלת מידות כפולות, בדוק אם בחרת 2x. חפש את סוף שם המקום, את השעה ואת התווית. אם קיבלת פס כחול בלבד, חזור לרשימה ובחר במסגרת שמכילה את הרקע. אם הייצוא חסום, המשך לעריכה וחזור לייצוא בקובץ מורשה.</li>
<li><strong>חזור למקור.</strong> אחרי שהשינויים נשמרו, פתח מחדש את קובץ העיצוב. בעותק שנה רק את נוסח התווית ל״מידע על הרשמה״ ובדוק את המרכוז. מה צריך לעשות כדי שגם התמונה תציג את הנוסח החדש?</li>
</ol><details>
<summary>משוב אחרי ניסיון • מה נשמר בכל קובץ?</summary>

<p>התמונה הישנה נשארת כפי שהייתה בעת הייצוא. כדי לקבל את הנוסח החדש ייצא שוב בשם אחר. גם אם מייבאים את התמונה חזרה ל־Figma, השורות שבתוכה אינן חוזרות להיות שכבות טקסט.</p>
</details><p>היכולת לשנות תווית אחת ולהשאיר את שאר המסך במקומו היא סימן לכך ששמרת על מבנה עריך. <a href="practice.md">לבדיקה ולשיפור</a> · <a href="README.md">מפת היחידה</a></p>`,headingAnchor:`שכבות-בחירה-גדלים-וייצוא`},{unit:`M01-U03`,version:`0.2`,unitTitle:`Figma מהבסיס`,slot:`practice`,title:`מבט נוסף על המסך`,body:`<p>הנח את ההוראות בצד. נסה להראות בקובץ איך משנים מקום ואיך מוצאים את פרטי ההרשמה. אפשר להיעזר בשאלות הבאות לפי הצורך ולחזור ישירות לכל שלב.</p><table>
<thead>
<tr class="header">
<th>שאלה לבדיקה עצמית</th>
<th>אם משהו עדיין לא מסתדר</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>האם אני מוצא את העמוד ואת שכבת המקום אחרי פתיחה מחדש?</td>
<td><a href="M01-U03-L01.md">חזור לניווט</a> ותן לשכבה שם שתזהה גם אם המלל יתחלף.</td>
</tr>
<tr class="even">
<td>האם כל הפריטים זזים עם המסגרת ואפשר לשנות רק את השעה?</td>
<td><a href="M01-U03-L02.md">בדוק את ההזחה</a> ואת סוג השכבה. נסה לערוך תו אחד ובטל את השינוי.</td>
</tr>
<tr class="odd">
<td>האם התמונה מכילה מסך אחד בגודל הרצוי והמקור נשאר עריך?</td>
<td><a href="M01-U03-L03.md">השווה בין הבחירה לתוצאה</a>. אתר את שם המסגרת לפני הייצוא.</td>
</tr>
<tr class="even">
<td>מה בולט ראשון, מה נקרא יחד והיכן העין נעצרת?</td>
<td>עקוב אחר הקצה הימני, השווה את הרווח בתוך צמד הפרטים לרווח לפני הפעולה וחפש טקסט שנחתך. תקן דבר אחד והשווה.</td>
</tr>
</tbody>
</table><h2 id="בוחן-חוזר--נסה-בלי-ההדגמה">בוחן חוזר • נסה בלי ההדגמה</h2><details>
<summary>אחרי שהקטנת את התצוגה ל־50%, מה יהיה רוחב התמונה בייצוא מסגרת ברוחב 360 בקנה מידה 1x?</summary>

<p>360 פיקסלים. אם חשבת על 180, נסה לשנות רק את Zoom ובדוק את W. קנה המידה בייצוא נשאר 1x.</p>
</details><details>
<summary>הכותרת והמסגרת זזות יחד כששתיהן מסומנות. האם כבר ברור שהכותרת נמצאת בתוכה?</summary>

<p>עדיין יש שני הסברים אפשריים. גם בחירה משותפת יכולה להזיז אותן יחד. בחר רק את המסגרת, הזז אותה ובדוק גם את ההזחה ברשימה.</p>
</details><details>
<summary>המקום קריא במקור ובתמונה נעלם סוף השורה. האם כדאי להקטין מיד את הגופן?</summary>

<p>תחילה בדוק אם הטקסט חורג מגבולות המסגרת ומה נבחר לייצוא. נסה רוחב מוגדר, גובה לפי התוכן ומרווח נוסף לפני הפעולה. אם תיקנת את המקור, הפק תמונה חדשה ובדוק אותה. יכולות להיות כמה סיבות לקיטום.</p>
</details><h2 id="איך-מדברים-על-תיקון">איך מדברים על תיקון?</h2><p>נסה לנסח לעצמך מה ראית ומה עדיין צריך לברר. אפשר להשוות לדוגמה אחרי הניסיון.</p><details>
<summary>דוגמה לביקורת ממוקדת</summary>

<p>״בגרסה הראשונה המילה ‘העירונית’ נגעה ברקע הכהה. ייתכן שיקראו אותה כחלק מהפעולה. הזזתי את הרקע והתווית יחד והשארתי את שם המקום קרוב למועד. עכשיו רואים רווח מתחת לכל השורה. כדי לדעת איך אחרים מבינים את המסך, אפשר לשאול אדם נוסף איפה הסדנה ומה לדעתו יקרה בלחיצה.״</p>
<p>המגע בין המילה לרקע הוא תצפית. הפירוש של הקורא הוא השערה. חיבה לכפתור עגול יותר היא העדפה.</p>
</details><p><strong>העשרה לבחירה</strong> • כשתחזור לקובץ, נסה להפוך את המסך למפגש ספרייה עם כותרת ארוכה ומקום קצר. לפני הפתיחה נבא איזו שכבה תצטרך להזיז. בדוק מה קרה בפועל. מה נשאר שימושי מהפתרון הקודם?</p><p>אם תרצה רמז אחרי ניסיון, אפשר לתאר לחונכת או לכלי AI את הבעיה במילים בלי לשתף קבצים או פרטים אישיים. למשל ״שיניתי רוחב והשורה נשברה. הצע שתי סיבות ושאלה שתבדיל ביניהן, עם מקור רשמי ומגבלה של ההסבר״. בדוק את ההצעה בעותק. גם משוב משכנע דורש בדיקה במקור העריך.</p><p><a href="README.md">מפת היחידה</a> · <a href="glossary.md">מילון ומקורות</a></p>`,headingAnchor:`מבט-נוסף-על-המסך`},{unit:`M01-U03`,version:`0.2`,unitTitle:`Figma מהבסיס`,slot:`glossary`,title:`מילון עבודה ומקורות`,body:`<table>
<thead>
<tr class="header">
<th>מונח</th>
<th>איך מזהים אותו בתרגיל</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>File • קובץ</td>
<td>מסמך העיצוב שפותחים מחדש כדי לשנות את האירוע.</td>
</tr>
<tr class="even">
<td>Page • עמוד</td>
<td>אזור בשם ״אירועים״ בקובץ. יכול להכיל כמה מסכים.</td>
</tr>
<tr class="odd">
<td>Canvas • משטח עבודה</td>
<td>השטח שעליו רואים את המסכים זה לצד זה.</td>
</tr>
<tr class="even">
<td>Toolbar • סרגל כלים</td>
<td>כאן בוחרים בין ציור מלבן, הוספת טקסט ובחירה.</td>
</tr>
<tr class="odd">
<td>Properties • מאפיינים</td>
<td>הגדרות שתלויות בבחירה, כמו רוחב ומילוי.</td>
</tr>
<tr class="even">
<td>Layer • שכבה</td>
<td>שורה ברשימה שאפשר לבחור ולתת לה שם.</td>
</tr>
<tr class="odd">
<td>Frame • מסגרת</td>
<td>שכבה שיכולה להכיל את כל פריטי המסך.</td>
</tr>
<tr class="even">
<td>Nesting • קינון</td>
<td>שיוך שכבה לשכבת אב, נראה כהזחה ברשימה.</td>
</tr>
<tr class="odd">
<td>Shape • צורה</td>
<td>למשל המלבן שמאחורי התווית.</td>
</tr>
<tr class="even">
<td>Text • טקסט</td>
<td>שכבה שבה אפשר להחליף תווים.</td>
</tr>
<tr class="odd">
<td>Fill • מילוי</td>
<td>הצבע בתוך הצורה או באותיות.</td>
</tr>
<tr class="even">
<td>Zoom • תקריב</td>
<td>כמה גדול נראה המשטח בזמן העבודה.</td>
</tr>
<tr class="odd">
<td>Export • ייצוא</td>
<td>יצירת קובץ מהבחירה. PNG משמר את המראה כתמונה.</td>
</tr>
</tbody>
</table><h2 id="מילים-שתפגוש-בזמן-העריכה">מילים שתפגוש בזמן העריכה</h2><ul>
<li><strong>Group</strong> • קבוצה שגבולותיה משתנים לפי הפריטים שבתוכה.</li>
<li><strong>X ו־Y</strong> • מיקום. בתוך המסגרת שלנו מודדים מהשפה השמאלית ומלמעלה.</li>
<li><strong>W ו־H</strong> • רוחב וגובה. כשמשנים את גובה הרקע בודקים שהרוחב נשאר קבוע.</li>
<li><strong>Auto height</strong> • גובה שמתעדכן כשהטקסט גולש לשורה נוספת.</li>
<li><strong>RTL</strong> • כיוון קריאה מימין לשמאל. כדאי לבדוק אותו במיוחד כשיש שעה בתוך משפט בעברית.</li>
</ul><h2 id="עזרה-לפי-פעולה-בfigma-learn">עזרה לפי פעולה ב־Figma Learn</h2><p>בחר רק את הנושא שבו אתה צריך עזרה. בסיור הישן אפשר להיעזר בהסבר על משטח העבודה וסרגל הכלים. לניווט בין עמודים ושכבות חזור ל<a href="M01-U03-L01.md">שיעור הראשון</a> ולמדריך העדכני של File.</p><ul>
<li><a href="https://help.figma.com/hc/en-us/articles/30848209492887-Course-overview-Figma-Design-for-beginners-2025">Course overview: Figma Design for beginners (2025)</a></li>
<li><a href="https://help.figma.com/hc/en-us/articles/30925881896727-FD4B-Navigate-Figma-Design-files">FD4B: Navigate Figma Design files</a></li>
<li><a href="https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma-Design">Frames in Figma Design</a></li>
<li><a href="https://help.figma.com/hc/en-us/articles/360038511293-Create-and-manage-pages">Create and manage pages</a></li>
<li><a href="https://help.figma.com/hc/en-us/articles/360040028114-Export-static-designs-from-Figma">Export static designs from Figma</a></li>
</ul><p><a href="README.md">מפת היחידה</a></p>`,headingAnchor:`מילון-עבודה-ומקורות`},{unit:`M01-U03`,version:`0.2`,unitTitle:`Figma מהבסיס`,slot:`comparison`,title:`למה שייך שם האולם?`,body:`<p>השווה את הרווח מעל שם האולם לרווח שמתחתיו. בשתי הסקיצות התוכן, הצבע וגודל האותיות זהים. הפס הכחול מדגים פעולה בעיצוב סטטי.</p><section aria-label="שתי חלופות למסך האירוע">
<figure>
<div class="screen before">
<h2>סדנת יצירה</h2>
<div class="when">יום ג׳ · <bdi dir="ltr">16:00</bdi></div>
<div class="place">אולם הפעילות</div>
<div class="action">פרטי הרשמה</div>
</div>
<figcaption>א • שם האולם קרוב לפעולה. אפשר לפרש אותו כמקום ההרשמה.</figcaption>
</figure>
<figure>
<div class="screen after">
<h2>סדנת יצירה</h2>
<div class="when">יום ג׳ · <bdi dir="ltr">16:00</bdi></div>
<div class="place">אולם הפעילות</div>
<div class="action">פרטי הרשמה</div>
</div>
<figcaption>ב • השעה והמקום קרובים זה לזה. הרווח הגדול מפריד את פרטי האירוע מהפעולה.</figcaption>
</figure>
</section><p>העדפנו את ב כדי שאדם שבודק אם יוכל להגיע ימצא יחד את המועד ואת המקום. זו השערה עיצובית. מה יקרה לקשר הזה כשהמקום יגלוש לשורה נוספת?</p><p>ברוחב צר או בהגדלת כתב ההמחשות מתאימות את עצמן לקריאה. המידות לתרגיל מופיעות בשיעור השני.</p>`,headingAnchor:null},{unit:`M01-U04`,version:`0.1`,unitTitle:`תפיסה ושימושיות`,slot:`start`,title:`תפיסה ושימושיות`,body:`<blockquote>

</blockquote><p>ביחידה M01-U02 בחנת מה האדם מנסה להשיג ומה בממשק עשוי להקשות עליו.
עכשיו נלמד מדוע פרטים חזותיים, רמזים ותגובות של המערכת יכולים להשפיע על
הדרך שבה הוא מבין ופועל.</p><p>בסיום תוכל לזהות שלושה קשיים שונים בממשק נתון, להסביר את ההשפעה
האפשרית של כל אחד על משימת המשתמש ולהציע שינוי שאפשר לבדוק.</p><ul>
<li><a href="#l01">גשטאלט ותפיסה</a> — כיצד אנו מזהים קבוצות
של מידע.</li>
<li><a href="#l02">מודלים מנטליים וסימנים לפעולה</a> — כיצד
נוצרות ציפיות לפני פעולה.</li>
<li><a href="#l03">משוב, עקביות והיוריסטיקות</a> — כיצד הממשק
עוזר לפעול, להבין תוצאה ולהתאושש מטעות.</li>
</ul><p>כדאי לקרוא את השיעורים לפי הסדר, לבצע את הניסיונות הקטנים לאורך הדרך
ולסיים ב<a href="#practice">ביקורת מסך</a>. אפשר לקרוא הסבר בעברית
במקום כל מקור חיצוני; לא צריך לבצע את שני הנתיבים. אין צורך ב-Figma,
בהגשה או בציון. הדוגמאות דמיוניות והמסכים אינם פעילים.</p><p><a href="#glossary">מילון מושגים</a></p>`,headingAnchor:`start-תפיסה-ושימושיות`},{unit:`M01-U04`,version:`0.1`,unitTitle:`תפיסה ושימושיות`,slot:`l01`,title:`גשטאלט ותפיסה`,body:`<h3 id="l01-למה-זה-חשוב">למה זה חשוב?</h3><p>בספרייה דמיונית אדם רוצה לברר באיזה יום מתקיימת שעת סיפור והיכן. כל
המידע נמצא במסך, אך המרווחים בין הכותרות לפרטים יכולים לגרום לו לשייך את
השעה לאירוע הלא נכון. ידע גרפי על קומפוזיציה הופך כאן לכלי לסיוע
במשימה.</p><h3 id="l01-לראות-קבוצה">לראות קבוצה</h3><p><a href="#v01">המחשה 1 — אותו מידע, מרווחים
אחרים</a></p><figure id="v01"><h3>קירבה בין כותרת לפרטים</h3><div class="visual" aria-hidden="true"><div class="panel"><h4>א׳ · המרווח מקשה על שיוך</h4><div class="events group-bad"><div class="event-title">שעת סיפור</div><div class="event-time">יום א׳ · 16:00 · חדר שקד</div><div class="event-title">סדנת בובות</div><div class="event-time">יום ב׳ · 17:00 · חדר אלון</div></div></div><div class="panel"><h4>ב׳ · מרווח בין האירועים</h4><div class="events group-good"><div class="event-title">שעת סיפור</div><div class="event-time">יום א׳ · 16:00 · חדר שקד</div><div class="event-title">סדנת בובות</div><div class="event-time">יום ב׳ · 17:00 · חדר אלון</div></div></div></div><figcaption>בשתי הגרסאות: שעת סיפור ביום א׳ 16:00 חדר שקד; סדנת בובות ביום ב׳ 17:00 חדר אלון. בא׳ מרווח גדול בין הכותרת לפרטים ומרווח קטן בין הפרטים לכותרת הבאה. בב׳ המרווח קטן בתוך הקבוצה וגדול בין קבוצות. רק המרווח השתנה. ייתכן שב׳ תקל על שיוך המידע; לא נבדק.</figcaption></figure><p>בגרסה א׳ יום ושעה קרובים לכותרת האירוע הבא; בגרסה ב׳ כל זוג פרטים
צמוד לכותרת שלו. הטקסט, הסדר והעיצוב הכללי זהים. רק הריווח השתנה. ייתכן
שיהיה קל יותר לשייך פרטים בגרסה ב׳. כדי לדעת אם כך קורה בפועל צריך לבדוק
עם אנשים.</p><p>בחר דרך אחת ללמוד מדוע: - <strong>מאמר באנגלית:</strong> <a href="https://www.nngroup.com/articles/principles-visual-design/">5
Principles of Visual Design in UX</a> — קרא רק סעיף 5, Gestalt
Principles, כולל ההמחשות. עצור לפני Why Visual-Design Principles are
Important. חפש איך פרטים נהפכים לקבוצה. חזור ל״דמות ורקע״. -
<strong>במקום המאמר:</strong> קרא את ההסבר בעברית.</p><details>
<summary>
הסבר חלופי בעברית: קירבה ודמיון
</summary>
<p>עקרונות גשטאלט (Gestalt Principles) מתארים כיצד תפיסה מארגנת פרטים
לכדי מערך בעל משמעות. <strong>קירבה (Proximity):</strong> פריטים קרובים
נוטים להיתפס כשייכים יחד. למשל, כותרת ושעה שנמצאות ליד זו את זו.
<strong>דמיון (Similarity):</strong> פריטים בעלי מאפיין חזותי משותף,
כגון צורת תווית, נוטים להיתפס כקבוצה. אם שתי קבוצות שונות נראות זהות,
הדמיון עלול גם להטעות. בקיבוץ ברור חשוב שמרווחים, תוויות וסגנון יתמכו
באותה משמעות. אין ערך ריווח או צבע יחיד שעובד בכל מצב.</p>
</details><h3 id="l01-גם-דמיון-יוצר-קשר">גם דמיון יוצר קשר</h3><p>נניח ששמות שני האירועים מודגשים באותו משקל, והזמנים מוצגים בסגנון
אחר. הדמיון (Similarity) בין הכותרות עוזר לזהות שהן מאותו סוג מידע;
הקירבה (Proximity) עוזרת לשייך כל שעה לכותרת שלה. אם הדמיון והריווח
סותרים זה את זה, נרצה לבדוק מה האדם מבין.</p><h3 id="l01-דמות-ורקע">דמות ורקע</h3><p>הפרט שאנו ממקדים בו את תשומת הלב עשוי להיתפס כדמות (Figure) על פני
רקע (Ground). חלונית שמופיעה מעל המסך, למשל, עשויה להבליט פעולה מסוימת.
אבל הדגשה חזותית לבדה לא מבטיחה שהפעולה מובנת או נגישה.</p><p><a href="#v02">המחשה 2 — חלונית מעל רקע</a></p><figure id="v02"><h3>דמות ורקע</h3><div class="visual" aria-hidden="true"><div class="panel"><h4>רשימת אירועים</h4><div class="events">שעת סיפור<br>סדנת בובות<br>מפגש יצירה</div></div><div class="panel"><h4>חלונית מעל הרשימה</h4><div class="stage"><div class="dim" style="position:absolute;inset:12px">שעת סיפור<br>סדנת בובות<br>מפגש יצירה</div><div class="dialog" style="position:relative"><strong>פרטי האירוע</strong><p>יום א׳ · חדר שקד</p><div class="btn">סגירה</div></div></div></div></div><figcaption>בגרסה השנייה, רקע אפור וחלונית בהירה עם מסגרת מבליטים את פרטי האירוע. זו המחשה תפיסתית, לא בדיקה של מיקוד, מקלדת או נגישות.</figcaption></figure><p><strong>נסו:</strong> ברשימת שני אירועים, שרטטו שתי גרסאות עם אותו
טקסט וצבע. שנו רק את המרווח שבין הכותרת לפרטים. שאלו איזו קבוצה קל לזהות
ולמה. אם אינכם רואים את ההמחשה, השתמשו בתיאור ובדקו את היחסים המילוליים;
אין בכך בדיקה של העיצוב החזותי בפועל.</p><p>לאחר הניסיון, בדקו: האם כל פריט משויך לאירוע הנכון? האם שיניתם רק
משתנה אחד? האם ניסחתם השפעה אפשרית ולא תוצאה מוכחת?</p><p><strong>מה לקחת:</strong> קרבה ודמיון יכולים לכוון את הדרך שבה מידע
מתארגן בתפיסה. הם עוזרים לעצב לפי משימה ולא רק לפי טעם. בשיעור הבא נראה
כיצד אנשים גם מצפים שפרטים בממשק יפעלו בדרך מסוימת.</p><p><a href="#l02">השיעור הבא</a></p>`,headingAnchor:`l01-גשטאלט-ותפיסה`},{unit:`M01-U04`,version:`0.1`,unitTitle:`תפיסה ושימושיות`,slot:`l02`,title:`מודלים מנטליים וסימנים
לפעולה`,body:`<h3 id="l02-מה-המשתמש-חושב-שיקרה">מה המשתמש חושב שיקרה?</h3><p>נניח שאדם בחר אירוע בספרייה. הוא רוצה לראות את הפרטים לפני הרשמה. הוא
רואה כרטיס עם שם האירוע. באחת הגרסאות יש קישור ״לפרטי האירוע״; באחרת אין
שום רמז שאפשר לפתוח את הכרטיס.</p><p><a href="#v03">המחשה 3 — אותו כרטיס, רמז
אחר</a></p><figure id="v03"><h3>סימן לפעולה</h3><div class="visual" aria-hidden="true"><div class="panel"><h4>אין רמז ברור</h4><div class="events"><strong>שעת סיפור</strong><p>יום א׳ · 16:00</p></div></div><div class="panel"><h4>רמז מפורש</h4><div class="events"><strong>שעת סיפור</strong><p>יום א׳ · 16:00</p><p style="color:#124b91;text-decoration:underline">לפרטי האירוע</p></div></div></div><figcaption>אותו שם ואותה שעה. בגרסה השנייה נוסף כיתוב המדגיש מעבר לפרטים. ייתכן שיקל לזהות אפשרות פעולה. שני המסכים סטטיים, והתנהגות אינה נבדקת כאן.</figcaption></figure><p>כשהאדם רואה את הקישור, ייתכן שיצפה להגיע לפרטים. הכרטיס האחר עשוי
להיראות כמו טקסט קבוע. לא בדקנו אם אדם מסוים אכן הבין כך.</p><h3 id="l02-ציפייה-מול-רמז">ציפייה מול רמז</h3><p><strong>מודל מנטלי (Mental Model)</strong> הוא ההבנה או האמונה שאדם
בנה לגבי אופן הפעולה של דבר. היא נשענת על ניסיון קודם, ולעיתים אינה
מתאימה לאופן הפעולה בפועל. למשל, אדם עשוי לצפות שכפתור ״חזרה״ יחזיר אותו
למסך הקודם בלי למחוק בחירה, כי כך פעלו מערכות אחרות שבהן השתמש.</p><p><strong>סימן לפעולה (Signifier)</strong> הוא רמז שאפשר להבחין בו,
למשל כיתוב ״לפרטי האירוע״, שמצביע על פעולה אפשרית. אפשרות הפעולה עצמה
(Affordance) והרמז לכך אינם אותו דבר: רכיב יכול להיות לחיץ בלי שהאדם
יבין זאת, ורכיב עשוי להיראות לחיץ בלי לפעול.</p><p>המודל המנטלי נמצא אצל האדם; הרמז נמצא בממשק. כשנוצר פער בין ציפייה
לתגובה בפועל, נרצה להבין אם ההסבר, הרמז או ההתנהגות דורשים שינוי. לא כל
המשתמשים מצפים לאותו דבר.</p><p>אם תרצה לעיין ברעיון באנגלית במקום לחזור על ההסבר: <a href="https://www.nngroup.com/articles/mental-models/">Mental Models</a>
— What Are Mental Models?, A Mental Model Is Based on Belief, Not Facts
ודוגמת Back Button בלבד. השאלה היא מה המשתמש מצפה שיקרה; חזור לתרגול.
אין צורך לקרוא את כל המאמר.</p><h3 id="l02-ניסיון-קצר">ניסיון קצר</h3><p>במסך דמיוני, פעולה בשם ״חזרה״ מוחקת בחירת אירוע שלא אושרה. נסה
להסביר: למה עשוי לצפות האדם? מה קורה לפי התרחיש? איזה רמז או שינוי
התנהגות היית בודק?</p><details>
<summary>
כיוון להשוואה אחרי ניסיון
</summary>
<p>אדם עשוי לצפות לחזור למסך קודם בלי לאבד מידע. אפשר לבחון שימור הבחירה
או להבהיר לפני יציאה שהיא תימחק. ההחלטה תלויה בצרכים ובמידע שאפשר לשמור.
לא ידוע אם משתמשים מצפים לשימור או אם מחיקה היא הכרחית; כדאי לברר.</p>
</details><p><strong>מה לקחת:</strong> לפני לחיצה הממשק יוצר ציפייה. בשיעור הבא
נלמד מה עליו לספר אחרי הלחיצה ומה עוזר לזהות ולתקן שגיאות.</p><p><a href="#l03">השיעור הבא</a></p>`,headingAnchor:`l02-מודלים-מנטליים-וסימנים-לפעולה`},{unit:`M01-U04`,version:`0.1`,unitTitle:`תפיסה ושימושיות`,slot:`l03`,title:`משוב, עקביות והיוריסטיקות`,body:`<h3 id="l03-אחרי-שאדם-פועל">אחרי שאדם פועל</h3><p>אדם שולח בקשה להירשם למפגש בספרייה. אם המסך אינו משתנה, קשה לדעת אם
הבקשה בתהליך, נשלחה או נכשלה. כבר ראינו ביחידה הקודמת שממשק יכול להשתנות
אחרי פעולה; עכשיו נלמד איך לבקר שינוי כזה.</p><p>בחר דרך אחת: - <strong>סרטון בעברית:</strong> <a href="https://app.campus.gov.il/learning/course/course-v1:DigitalTech+GOV_UI_HE+2025_1/block-v1:DigitalTech+GOV_UI_HE+2025_1+type@sequential+block@e457be1213b04bf7bbca366a20d9198d/block-v1:DigitalTech+GOV_UI_HE+2025_1+type@vertical+block@fbda1f4ab35a425dbfc58fad0844d91d">עקרונות מפתח לעיצוב
ממשק מוצלח — קמפוס IL</a> (ייתכן שתידרש כניסה לחשבון קמפוס IL; אפשר לבחור בחלופה בעברית כאן ללא חשבון). צפה בסרטון הזה בלבד, מתחילתו עד סופו. חפש
כיצד עקביות ומשוב עוזרים להבין מה לעשות ומה קרה. חזור ל״מחברים לביקורת״.
אין צורך לענות על בחני הקורס. - <strong>במקום הסרטון:</strong> קרא את
ההסבר הבא.</p><details>
<summary>
הסבר חלופי בעברית: ממשק שמסביר מה קורה
</summary>
<p>כאשר אדם שולח בקשה, המערכת יכולה להציג שהבקשה נבדקת. אחרי הצלחה
מאומתת אפשר להציג אישור ברור עם הפרטים; אם יש בעיה, להסביר מה ניתן
לעשות. זהו <strong>משוב (Feedback)</strong>: תגובה שנותנת מידע על הפעולה
או מצב המערכת. <strong>עקביות (Consistency)</strong> פירושה שדפוס בעל
אותה משמעות מתנהג ומוצג באופן דומה במקומות שבהם אותה משמעות נדרשת.
לדוגמה, ״שלח בקשה״ לא אמור לאשר פעולה אחת ולמחוק בחירה אחרת בלי הסבר.
פשטות, נגישות ושיפור בעקבות בדיקות יכולים לסייע לאנשים שונים לבצע
משימות. אין תמונת מסך אחת שמוכיחה שמוצר נגיש או שימושי.</p>
</details><h3 id="l03-מחברים-לביקורת">מחברים לביקורת</h3><p>היוריסטיקות (Heuristics) הן כללי אצבע שעוזרים לזהות קשיים אפשריים
ולחשוב על שיפור. הן אינן בדיקת משתמשים או תקן. נתרכז בכמה שמתחברות
למשימה: משוב הוא מידע על הפעולה או מצב המערכת; עקביות מסייעת לאדם להבין
שמשמעות ותגובה מוכרות נשמרות במקומות רלוונטיים. לדוגמה, אם ״שליחה״ משמעה
בקשה ולא אישור מיידי במסך אחד, כדאי להבחין באותה צורה גם במסך אחר שבו זה
המצב.</p><div class="table-region" role="region" aria-label="טבלת מידע 1" tabindex="0"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>רגע</th>
<th>שאלה מנחה</th>
<th>דוגמה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>לפני שליחה</td>
<td>אפשר לזהות את הבחירה בלי לזכור פרטים ממסך קודם?</td>
<td>הצגת שם האירוע והמועד לפני אישור (Recognition rather than
recall).</td>
</tr>
<tr class="even">
<td>לפני שליחה</td>
<td>אפשר למנוע טעות צפויה?</td>
<td>אם נבחר מועד שכבר אינו זמין, להסביר ולהציע בחירה מחדש (Error
prevention).</td>
</tr>
<tr class="odd">
<td>אחרי שליחה</td>
<td>האם ברור מה מצב הפעולה?</td>
<td>״הבקשה נבדקת״ מול ״ההרשמה אושרה״ רק אם אושרה.</td>
</tr>
<tr class="even">
<td>אם נכשל</td>
<td>האם אפשר להבין מה קרה ולהתאושש?</td>
<td>״אין מקומות במועד הזה. בחר מועד אחר״ במקום קוד שגיאה בלבד.</td>
</tr>
</tbody>
</table>
</div><p><a href="#v04">המחשה 4 — משוב מעורפל לעומת מצב
מפורש</a></p><figure id="v04"><h3>משוב לאחר כשל</h3><div class="visual" aria-hidden="true"><div class="panel"><h4>הודעה שאינה מסבירה</h4><div class="mock"><div class="bar">הרשמה</div><div class="screen"><div class="status issue">שגיאה</div></div></div></div><div class="panel"><h4>הודעה המסבירה איך להמשיך</h4><div class="mock"><div class="bar">הרשמה</div><div class="screen"><div class="status issue">אין מקום במועד הזה</div><div class="btn">בחר מועד אחר</div></div></div></div></div><figcaption>באותו מצב כשל דמיוני: בא׳ כתוב שגיאה. בב׳ מצוין שאין מקום ומוצעת דרך להמשיך. אין ראיה שהשינוי עוזר בפועל.</figcaption></figure><p>שני מסכים מציגים הודעות שונות לאותה תוצאה בתרחיש. הודעה מדויקת יכולה
להסביר מה לא קרה ומה אפשר לעשות, אבל לא נצפה משתמש בפועל. עקביות, מניעה,
זיהוי ותיקון אינם תירוצים להוסיף עוד רכיבים ללא צורך.</p><h3 id="l03-גודל-יעד-ומרחק-מספר-בחירות-והקשר">גודל יעד ומרחק, מספר בחירות
והקשר</h3><p>שני רעיונות נוספים מתחום האינטראקציה מסייעים לשאול שאלות, לא לקבוע
מידות קבועות:</p><ul>
<li>חוק פיטס (Fitts’s Law): כשהאדם מצביע על יעד באמצעות אמצעי קלט מתאים,
גודל היעד ומרחק התנועה אליו משפיעים על קושי הפגיעה בו. למשל, כפתור קטן
ורחוק מאזור הפעולה הקודם עשוי לדרוש יותר דיוק. תלוי במכשיר, במשתמש
ובמשימה; זה אינו סף נגישות.</li>
<li>חוק היק (Hick’s Law): במשימות בחירה מסוימות, זמן הבחירה מושפע מהיקף
האפשרויות וממידת הוודאות לגביהן. למשל, רשימת סוגי מפגשים ללא סדר או הסבר
עשויה להכביד יותר מרשימה מאורגנת. לא נובע מכך שתמיד צריך להסתיר
אפשרויות; לפעמים אפשרויות רבות וארגון טוב חיוניים.</li>
</ul><p><a href="#v05">המחשה 5 — מטרה קטנה ורחוקה;
אפשרויות מאורגנות</a></p><figure id="v05"><h3>מטרות בחירה ולחיצה</h3><div class="visual" aria-hidden="true"><div class="panel"><h4>מרחק וגודל יעד</h4><div class="target-box"><span class="origin">נקודת התחלה</span><span class="target small-target">אישור א׳</span><span class="target big-target">אישור ב׳</span></div></div><div class="panel"><h4>אפשרויות מאורגנות</h4><div class="events"><strong>ילדים</strong><p>סיפור · יצירה</p><strong>מבוגרים</strong><p>בישול · אפייה</p></div></div></div><figcaption>מצד אחד שני יעדי לחיצה דמיוניים שונים בגודל ובמרחק מנקודת ההתחלה; יעד ב׳ גדול וקרוב יותר. אי אפשר לבודד איזה גורם משפיע בלי לשנות אחד בכל פעם. מצד שני ארבע אפשרויות, מאורגנות לפי סוג קהל. לא נובע מכך שיש להפחית אפשרויות או לקבוע כלל גודל מוחלט.</figcaption></figure><p><strong>בדוק את עצמך:</strong> רשום שינוי אחד שיכול להקל על בחירת סוג
אירוע בלי להסתיר אפשרויות נחוצות, ושינוי אחד שיכול לעזור להגיע לפעולת
אישור. הסבר למה עשוי לעזור ומה היית בודק במכשיר המתאים.</p><p><strong>מה לקחת:</strong> השתמש בעקרונות כדי לזהות נקודה לבדיקה,
לקשור אותה למשימה ולהציע שיפור; לא כדי להוכיח שמוצר נכשל. כעת תיישם את
ההבחנות ב<a href="#practice">ביקורת מסך חדש</a>.</p>`,headingAnchor:`l03-משוב-עקביות-והיוריסטיקות`},{unit:`M01-U04`,version:`0.1`,unitTitle:`תפיסה ושימושיות`,slot:`practice`,title:`ביקורת מסך — תרגול ליבה`,body:`<p><strong>תרחיש דמיוני:</strong> אדם מחפש סדנת בישול ביום ג׳ אחרי 17:00
במרכז שכונתי. הוא משתמש בטלפון; הוא רוצה לראות את הפרטים לפני שיבצע
הרשמה ולהבין אם היא הושלמה.</p><p><a href="#v06">מסך ומצב אחרי פעולה — כולל תיאור
טקסטואלי שקול</a></p><figure id="v06"><h3>מסך לתרגול — סדנאות</h3><div class="visual" aria-hidden="true"><div class="panel"><h4>רשימה</h4><div class="mock"><div class="bar">סדנאות</div><div class="screen"><strong>סדנת בישול　→</strong><div class="weak-space">יום ג׳ · 18:00</div><strong>סדנת אפייה　→</strong><div class="clear-space">יום ג׳ · 16:00</div></div></div></div><div class="panel"><h4>פרטים והתגובה שניתנה</h4><div class="mock"><div class="bar">פרטים</div><div class="screen"><div class="btn">המשך</div><p>לאחר לחיצה:</p><div class="status">בוצע</div></div></div></div></div><figcaption><p>בתרחיש הזה לחיצה על החץ פותחת פרטים. לאחר לחיצה על ״המשך״ מוצג ״בוצע״ בלבד. לא ידוע אם ההרשמה נשמרה או אם נשלח אישור נוסף.</p><details><summary>תיאור טקסטואלי שקול</summary><p>המסך מציג כותרת ״סדנאות״. ברשימה: סדנת בישול, יום ג׳ 18:00; סדנת אפייה, יום ג׳ 16:00. השעה 18:00 ממוקמת קרוב יותר לכותרת ״סדנת אפייה״ מאשר לכותרת ״סדנת בישול״. ליד כל סדנה מופיע ״→״ ללא כיתוב. במסך הפרטים יש כפתור ״המשך״.</p></details></figcaption></figure><p>בחר ייצוג אחד. התיאור הטקסטואלי מאפשר ניתוח של אותם נתונים ויחסים;
הוא אינו ראיה לגילוי חזותי עצמאי.</p><p><a id="criteria"></a></p><h3 id="practice-בדיקה-עצמית">בדיקה עצמית</h3><ul>
<li>שלוש התצפיות מבוססות על פרטים שונים, ולא על טעם בלבד.</li>
<li>בכל תצפית קישרתי את ההשפעה האפשרית להקשר ולמשימת האדם.</li>
<li>לכל תצפית הצעתי שינוי אפשרי ובדיקה רלוונטית.</li>
<li>סימנתי היטב מה נתון ומה השערה, ולא טענתי שתיקון בהכרח משפר
שימושיות.</li>
</ul><h3 id="practice-המשימה">המשימה</h3><p>לפני שמתחילים, קרא את ארבע הנקודות לבדיקה עצמית שמעל המשימה. נסה
תחילה לבד, עם חומר הלימוד וללא פתרון פתוח. אפשר לתאר במילים או לסמן
בצילום הדמיוני; אין צורך לעצב. בחר שלוש תצפיות שונות המבוססות על המסך או
על ההתנהגות הנתונה. לכל אחת משלוש התצפיות כתוב בשורה נפרדת: פרט שנתון |
השפעה אפשרית על המשימה | שינוי אפשרי ובדיקה.</p><ul>
<li>מה בדיוק רואים או נמסר?</li>
<li>איך ולמה זה עלול להקשות על משימת האדם?</li>
<li>מה היית משנה ומה היית בודק כדי לברר אם השינוי עוזר?</li>
</ul><p>שתי תצפיות יכולות להתייחס לאותו רכיב אם מדובר בשני קשיים שונים באמת,
ולא בחזרה על אותו קושי. בנפרד משלוש שורות התצפית, ציין פרט שעשוי לעזור
ומה עוד לא ידוע. השתמש בשמות העקרונות כשזה מחדד את ההסבר, לא במקום
נימוק. לאחר ניסיון, אפשר לבקש ביקורת על התשובה או רמז לשיפור, גם מ-AI על
הדוגמה הדמיונית בלבד. אין צורך לשלוח את התוצר.</p><details>
<summary>
דוגמה חלקית לאחר ניסיון
</summary>
<p>הכיתוב ״בוצע״ אינו מציין אם נקבעה הרשמה ובאיזה מועד. האדם עלול לא
לדעת אם הפעולה הסתיימה ולהתחיל מחדש. אם אכן נשמרה הרשמה, אפשר להציג
אישור עם שם ומועד; אם אינה סופית, לסמן במפורש שהיא ממתינה. הייתי בודק עם
אנשים האם הם מבינים מה קרה ומה הצעד הבא, ומשווה לנתון על מה שנשמר בפועל.
״הכיתוב לא טוב״ אינו מספיק: מה חסר בהודעה ואיך זה מקשה על ההחלטה אם
להמשיך? ״ההרשמה נכשלה״ היא השערה שלא הוכחה. השינוי תלוי במצב שנשמר,
והבדיקה עוסקת במה שהאדם מבין. השווה גם את שתי התצפיות האחרות שכבר כתבת;
אם הן חסרות, חזור לניסיון שלך. בחר תצפית אחת וחדד פרט, השפעה או דרך
בדיקה, ואז חזור ל<a href="#criteria">ארבע נקודות הבדיקה העצמית</a>. אין
כאן פתרון מלא.</p>
</details><h3 id="practice-לפני-שממשיכים">לפני שממשיכים</h3><p>נסה להסביר בלי להסתכל: כיצד קיבוץ חזותי עוזר לקרוא מידע? מה ההבדל בין
ציפייה לרמז? כיצד בוחנים תגובה לפעולה בלי לטעון שראינו משתמש? בחר תצפית
אחת מהתרגול וחזק את הנימוק. אפשר להביא אותה לשיחה מקצועית עם החונכת,
לבקש משוב ולתקן. אפשר להתקדם ליחידת הקומפוזיציה והפריסה לאחר שנלמדה גם
יחידת Figma מהבסיס; אם משהו חסר, חזור לנקודה המתאימה.</p><p><a href="#start">חזרה ליחידה</a></p>`,headingAnchor:`practice-ביקורת-מסך-תרגול-ליבה`},{unit:`M01-U04`,version:`0.1`,unitTitle:`תפיסה ושימושיות`,slot:`glossary`,title:`מילון מושגים`,body:`<div class="table-region" role="region" aria-label="טבלת מידע 2" tabindex="0"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>מונח</th>
<th>English</th>
<th>הסבר</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>גשטאלט</td>
<td>Gestalt</td>
<td>אופן ארגון תפיסתי של פרטים לכדי קבוצות וצורות.</td>
</tr>
<tr class="even">
<td>קירבה</td>
<td>Proximity</td>
<td>פריטים קרובים נוטים להיתפס כשייכים יחד.</td>
</tr>
<tr class="odd">
<td>דמיון</td>
<td>Similarity</td>
<td>מאפיין חזותי משותף עשוי לסמן שייכות.</td>
</tr>
<tr class="even">
<td>דמות ורקע</td>
<td>Figure–Ground</td>
<td>הפרדה תפיסתית בין הדבר הממוקד לרקע שסביבו.</td>
</tr>
<tr class="odd">
<td>מודל מנטלי</td>
<td>Mental Model</td>
<td>ההבנה או הציפייה של אדם לגבי אופן פעולה.</td>
</tr>
<tr class="even">
<td>סימן לפעולה</td>
<td>Signifier</td>
<td>רמז המצביע על פעולה אפשרית.</td>
</tr>
<tr class="odd">
<td>אפשרות פעולה</td>
<td>Affordance</td>
<td>אפשרות של האדם לפעול ביחס לדבר, לא הרמז עצמו.</td>
</tr>
<tr class="even">
<td>משוב</td>
<td>Feedback</td>
<td>מידע שהמערכת נותנת על פעולה או מצב.</td>
</tr>
<tr class="odd">
<td>עקביות</td>
<td>Consistency</td>
<td>דפוסים דומים למשמעות דומה במצבים רלוונטיים.</td>
</tr>
<tr class="even">
<td>היוריסטיקה</td>
<td>Heuristic</td>
<td>כלל אצבע שמכוון ביקורת, לא הוכחת קושי.</td>
</tr>
<tr class="odd">
<td>חוק פיטס</td>
<td>Fitts’s Law</td>
<td>קשר בין גודל ומרחק של יעד לבין קושי/זמן הצבעה בהקשר מתאים.</td>
</tr>
<tr class="even">
<td>חוק היק</td>
<td>Hick’s Law</td>
<td>קשר בין אפשרויות ומידת ודאות לבין זמן בחירה בתנאים מסוימים.</td>
</tr>
</tbody>
</table>
</div>`,headingAnchor:`glossary-מילון-מושגים`},{unit:`M02-U01`,unitTitle:`קומפוזיציה ופריסה`,version:`0.1`,slot:`start`,title:`M02-U01 — קומפוזיציה ופריסה`,headingAnchor:`start-m02-u01-קומפוזיציה-ופריסה`,body:`<p>בסיום היחידה תבנה פריסה עקבית ותתקן סטיות בלי לשנות את מטרת
המשימה.</p>
<p>מומלץ להכיר את M01-U03 ו-M01-U04. אם חסר ידע, אפשר לחזור אליו תוך
כדי; אין נעילת התקדמות. נשתמש בשירות עירוני דמיוני לפעילויות קהילתיות
ובנתונים סינתטיים בלבד. את התרגולים בצע ב-Figma בקובץ מקומי/אישי עריך
במושב הקיים.</p>
<h2 id="start-מסלול-הלמידה" tabindex="-1">מסלול הלמידה</h2>
<ol type="1">
<li><a href="#/path/entry/m02-u01/l01">היררכיה, קרבה ואיזון</a> ו<a href="#/path/entry/m02-u01/practice?anchor=a01">תרגול א׳</a>.</li>
<li><a href="#/path/entry/m02-u01/l02">גרידים, ריווחים ויישור אופטי</a> ו<a href="#/path/entry/m02-u01/practice?anchor=a02">תרגול ב׳</a>.</li>
<li><a href="#/path/entry/m02-u01/l03">Padding, Gap ויישום בפריים</a> ו<a href="#/path/entry/m02-u01/practice?anchor=a03">תרגול ג׳</a>.</li>
</ol>
<p>בחר את מקטע המקור או את החלופה המקומית שמחליפה אותו בלבד. בכל מסלול
המשך גם לגשר, להסברים המשותפים ולתרגול. אפשר לבחור בחלופה ללא סרטון,
חשבון נוסף או תשלום. את דוגמאות המשוב פתח אחרי ניסיון. אין צורך להגיש את
התרגולים; מומלץ לשמור לעצמך גרסאות ולבחון מה השתפר.</p>
<p><a href="#/path/entry/m02-u01/glossary">מילון מונחים</a> · <a href="#/path/entry/m02-u01/practice?anchor=reflect">סיכום ורפלקציה</a></p>
`},{unit:`M02-U01`,unitTitle:`קומפוזיציה ופריסה`,version:`0.1`,slot:`l01`,title:`היררכיה, קרבה ואיזון`,headingAnchor:`l01-היררכיה-קרבה-ואיזון`,body:`<p>כשמישהו רוצה להירשם לפעילות במתנ״ס, הוא לא קורא את המסך כמו כרזה. הוא
מחפש מה מוצע, האם מתאים לו ומה עליו לעשות. הפריסה יכולה להקל על המשימה
או להסתיר אותה גם אם כל המידע קיים.</p>
<p><strong>בסיום:</strong> תוכל לקבוע שלוש דרגות חשיבות, לקבץ מידע קשור
ולנמק שינוי בפריסה לפי מטרת המשתמש.</p>
<p><a href="#/path/entry/m02-u01/l01?anchor=hierarchy">התבונן בשתי גרסאות של כרטיס
פעילות</a>. לפני קריאה: מה תפסת ראשון בכל גרסה? האם זה המידע שהמשתמש
צריך קודם?</p>
<figure id="hierarchy" aria-labelledby="hierarchy-t" tabindex="-1"><h2 id="hierarchy-t" tabindex="-1">אותו תוכן, מוקד שונה</h2><div class="pair"><div class="panel"><h3>א׳ — מוקדים מתחרים</h3><div class="mock "><p class="sub">סדנת קרמיקה</p><p style="font-size:31px;font-weight:bold;text-align:center;margin:12px 0">אולם 3</p><p style="text-align:left">יום רביעי · 18:00</p><p style="margin-top:24px">נותרו 4 מקומות</p><p>מתאים למתחילים</p><span class="action" style="font-size:22px">הרשמה</span></div></div><div class="panel"><h3>ב׳ — סדר חשיבות וקבוצות</h3><div class="mock "><p class="over">מתאים למתחילים</p><p class="head">סדנת קרמיקה</p><div style="display:grid;gap:6px"><p>יום רביעי · 18:00</p><p>אולם 3</p><p><span class="tag">נותרו 4 מקומות</span></p></div><span class="action">הרשמה</span></div></div></div><figcaption>בא׳ האולם גדול, שם הפעילות קטן והזמן קופץ שמאלה. בב׳ הכותרת מזוהה, זמן ומקום קרובים והפעולה מובחנת. התוכן זהה; סדר החשיבות והקשרים משתנים.</figcaption></figure><h2 id="l01-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>פתח את <a href="https://www.nngroup.com/articles/principles-visual-design/">5
Principles of Visual Design — NN/g</a>. קרא את שלושת הסעיפים הראשונים:
Scale, Visual hierarchy, Balance. עצור לפני Contrast. חפש איך שינוי
בגודל ובמיקום משפיע על סדר תשומת הלב. חזור לכאן ובחר פרט אחד ששינוי
גודלו משנה את סדר הקריאה. אם האנגלית או הגישה מקשות, השתמש בהסבר הבא
במקום הקריאה.</p>
<h2 id="l01-החלופה-בעברית-איך-מכוונים-את-העין" tabindex="-1">החלופה בעברית: איך מכוונים את
העין?</h2>
<ul>
<li><strong>קנה מידה (Scale):</strong> גודל הוא יחס. שם הפעילות ב-24
יחידות ליד פרטים ב-14 יוצר הבדל; אם כל הטקסט ב-24, אין יתרון יחסי. הדגש
לא חייב להיות גדול: גם מרחב נקי סביב פעולה יכול לתת לה בולטות.</li>
<li><strong>היררכיה (Visual hierarchy):</strong> סדר החשיבות שהממשק
מציע. החליט מראש: ראשי — זיהוי הפעילות והפעולה; משני — מועד, מקום
וזמינות; תומך — פרטים משלימים. המועד יכול להפוך לראשי אם מטרת המשימה היא
בחירת מועד. לא קיים סדר שמתאים לכל מסך.</li>
<li><strong>איזון (Balance):</strong> משקל חזותי נובע מגודל, שטח, צבע
וצפיפות. אלמנט גדול בצד אחד יכול להתאזן עם קבוצת פרטים בצד אחר. איזון
אינו חובה לסימטריה. הימנע מכמה מוקדים המתחרים זה בזה.</li>
</ul>
<h2 id="l01-גשר-ליישום-בעברית" tabindex="-1">גשר ליישום בעברית</h2>
<p><strong>קרבה (Proximity)</strong> היא כלי ארגון: הצמד תווית לערך שלה,
והשאר יותר שטח בין שתי קבוצות שונות. בדוגמה, ״יום רביעי״ ו״18:00״ נקראים
כמידע אחד אם הם קרובים, ואילו הפעולה נפרדת מהם. ב-RTL נקודת התחלה
טיפוסית לטקסט היא הקצה הימני; מיקום פעולה והיררכיה עדיין נקבעים לפי
המשימה, לא בהיפוך מכני של כל דבר.</p>
<p>בדוק גם איזון בעין: הגדלת כפתור אינה פתרון אוטומטי. נסה לטשטש קלות את
המסך (או להתרחק ממנו) ולבחון אילו גושים שולטים. זו בדיקה חזותית עצמית,
לא בדיקת משתמשים.</p>
<h2 id="l01-עצור-ונסה" tabindex="-1">עצור ונסה</h2>
<p>אם הכותרת, המועד והפעולה באותו גודל ובאותו משקל, איזה שינוי אחד תעשה
כשמטרת המשתמש היא לזהות את הפעילות ולהירשם?</p>
<details>
<summary>
משוב אחרי מחשבה
</summary>
<p>אפשר להעלות את בולטות שם הפעילות ולהבדיל את הפעולה באמצעות סגנון
פעולה אחד. אם הופכים את כל שלושת הפריטים לגדולים ובולטים, התחרות נשארת.
בדוק שהמועד עדיין קריא ושהמידע נשמר. אין חובה להעתיק גודל מהדוגמה.</p>
</details>
<p>עבור ל<a href="#/path/entry/m02-u01/practice?anchor=a01">תרגול א׳</a> לפני השיעור הבא. זכור:
בוחרים סדר חשיבות לפי משימה, ואז משתמשים בגודל, מרחק ומשקל כדי להמחיש
אותו.</p>
<p>בשיעור הבא נתרגם את סדר החשיבות לגריד ולריווחים עקביים.</p>
`},{unit:`M02-U01`,unitTitle:`קומפוזיציה ופריסה`,version:`0.1`,slot:`l02`,title:`גרידים, ריווחים ויישור אופטי`,headingAnchor:`l02-גרידים-ריווחים-ויישור-אופטי`,body:`<p>פריסה טובה לא מסתמכת על גרירה עד שמשהו ״מרגיש בסדר״. כללים חוזרים
עוזרים לסרוק פרטים ומאפשרים למעצב להסביר ולתקן חריגות.</p>
<p><strong>בסיום:</strong> תוכל להגדיר שוליים, עמודות ומרווחים, לבחור
סולם ריווח ולזהות מקרה של יישור אופטי.</p>
<p><a href="#/path/entry/m02-u01/l02?anchor=grid">השווה קצוות ומרווחים, כולל שתי
תצורות גריד ויישור סמל</a>. עקוב בעין אחרי הקצה הימני של הכותרות
והפרטים.</p>
<figure id="grid" aria-labelledby="grid-t" tabindex="-1"><h2 id="grid-t" tabindex="-1">גריד, מרווחים ויישור אופטי</h2><div class="pair"><div class="panel"><h3>קצוות לא עקביים</h3><div class="mock "><p style="margin-right:13px;font-weight:bold">פעילויות במרכז</p><div class="card-row" style="margin-left:17px"><p>קרמיקה</p><p style="margin-right:12px;margin-top:15px">רביעי · 18:00</p></div><div class="card-row" style="margin-right:17px;margin-top:3px"><p style="margin-right:7px">ציור</p><p>חמישי · 17:00</p></div></div></div><div class="panel"><h3>ציר משותף וקבוצות</h3><div class="mock "><div class="axis"><p style="font-weight:bold;margin-bottom:16px">פעילויות במרכז</p><div class="card-row"><p><b>קרמיקה</b></p><p class="sub">רביעי · 18:00</p></div><div class="card-row" style="margin-top:16px"><p><b>ציור</b></p><p class="sub">חמישי · 17:00</p></div></div></div></div></div><div class="pair"><div class="panel"><h3>4 עמודות · שוליים 24 · gutter 12</h3><div class="grid-demo" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p class="measure">סולם לדוגמה: 4 / 8 / 12 / 16 / 24 / 32</p></div><div class="panel"><h3>6 עמודות · שוליים 30 · gutter 15</h3><div class="grid-demo six" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div><p class="measure">סולם לדוגמה: 5 / 10 / 15 / 20 / 30</p></div></div><div class="pair"><div class="panel"><h3>מרכז התיבה</h3><div class="optic"><div class="symbol-box" aria-hidden="true"><div class="triangle"></div></div><span>משולש — משקל נוטה שמאלה</span></div></div><div class="panel"><h3>תיקון אופטי אפשרי</h3><div class="optic"><div class="symbol-box" aria-hidden="true"><div class="triangle correct"></div></div><span>הזזה קטנה ימינה בתוך אותה תיבה</span></div></div></div><figcaption>הקו הכחול מסמן קצה משותף. סכמות העמודות מציגות שני מספרי עמודות אפשריים (האיור אינו בקנה מידה). המשולש אינו סימטרי סביב הקו האנכי: הזזה בתוך תיבתו יכולה לשפר איזון נתפס; החלטה אופטית, לא ערך קבוע.</figcaption></figure><h2 id="l02-ללמוד-מהמקורות" tabindex="-1">ללמוד מהמקורות</h2>
<ul>
<li><a href="https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview">Carbon
Spacing</a>: Spacing scale ויישום spacing בין רכיבים וקבוצות. חפש הבחנה
בין מרווח קטן בתוך קבוצה למרווח גדול בין קבוצות.</li>
<li><a href="https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview">Carbon
2x Grid</a>: בתוך 2x Grid fundamentals, קרא Columns and Rows
ו-Margins/Padding בלבד. עצור שם; דלג על טבלאות breakpoints, חישובי
fixed/hybrid והטמעה ב-IBM.</li>
</ul>
<p>אם נוח לך בעברית, אפשר במקום חלק הגריד בלבד לעיין במקטע הגריד של <a href="https://app.campus.gov.il/learning/course/course-v1:DigitalTech+GOV_UI_HE+2025_1/block-v1:DigitalTech+GOV_UI_HE+2025_1+type@sequential+block@46d0a087ad1c475c8cd14f0e18627477/block-v1:DigitalTech+GOV_UI_HE+2025_1+type@vertical+block@1e106d02bf7b434ab1181ba84d12711f">פריסת
UI — קמפוס IL</a>, מהצגת הגריד עד מעבר לנושא הבא. אם לא מצאת בקלות, אין
צורך בחשבון או בצפייה; ההסבר המקומי מחליף את שני מקטעי הקריאה.</p>
<h2 id="l02-החלופה-בעברית" tabindex="-1">החלופה בעברית</h2>
<p><strong>גריד (Grid)</strong> הוא מערכת ייחוס לקצוות ולחלוקת שטח. הוא
לא תוכן מוצג למשתמש. - <strong>Margin</strong> — מרחק מהקצה החיצוני של
המסך אל אזור התוכן. - <strong>Column</strong> — רצועה שעל פיה אפשר לקבוע
רוחב והתחלה/סיום של תוכן. - <strong>Gutter</strong> — הרווח בין עמודות.
רכיב יכול להשתרע על יותר מעמודה אחת. - <strong>Spacing scale</strong> —
קבוצה קטנה של ערכי מרווח לשימוש חוזר; לא מספר העמודות בגריד.</p>
<p>לדוגמה, על משטח ברוחב 360, שוליים של 24 מכל צד ו-3 רווחים של 12
משאירים 276 ל-4 עמודות (69 לעמודה). סולם מרווח אפשרי: 4, 8, 12, 16, 24,
32. במסך אחר אפשר לבחור 6 עמודות, שוליים 30 ורווח 15, עם סולם 5, 10, 15,
20, 30. אלה החלטות לדוגמה, לא תקן או טוקנים של המוצר. בחר יחסים שמתאימים
לתוכן.</p>
<h2 id="l02-גשר-יישור-גאומטרי-ואופטי" tabindex="-1">גשר: יישור גאומטרי ואופטי</h2>
<p>קו משותף לרכיבים מונע קפיצות לא מוסברות. אבל הצורה הנראית אינה תמיד
ממלאת את התיבה שלה. במשלוש, למשל, המסה יכולה להיראות מוזחת אף שתיבת
הגבולות ממורכזת. בדוק את הצורה יחד עם הסמלים הסמוכים; תיקון קטן בתוך
התיבה עשוי להיות מוצדק. אין להזיז כל רכיב בנפרד כדי להסתיר גריד לא עקבי.
תעד מה החריגה ולמה.</p>
<p>בדיקה מעשית: מדוד מרחק בין כותרת ותיאור, לעומת מרחק בין שני כרטיסים.
האם הקשרים משתקפים במרווחים? אם הכותרת מתחילה בקצה שונה מהפרטים, בדוק אם
זו משפחת תוכן נפרדת או טעות.</p>
<details>
<summary>
משוב אחרי בדיקה
</summary>
<p>אם בין כותרת לתיאור יש 24 ובין שתי קבוצות יש 8, הקרבה עשויה להציע קשר
הפוך לזה שהתכוונת. נסה מרווח 8 בתוך קבוצה ו-24 בין קבוצות, והשווה. אם
יישור אייקון נראה לא מאוזן, בדוק קודם את תיבת האייקון ולא את עמודת
הטקסט.</p>
</details>
<p>עבור ל<a href="#/path/entry/m02-u01/practice?anchor=a02">תרגול ב׳</a>. זכור: גריד מארגן את
השטח; סולם ריווח מארגן את היחסים.</p>
<p>בשיעור הבא ניישם את הריווחים בתוך פריים עריך.</p>
`},{unit:`M02-U01`,unitTitle:`קומפוזיציה ופריסה`,version:`0.1`,slot:`l03`,title:`Padding, Gap ויישום בפריים`,headingAnchor:`l03-padding-gap-ויישום-בפריים`,body:`<p>כרטיס יכול להיראות נכון במקרה אחד ולאבד סדר כשמשנים את התוכן. במקום
למקם כל שכבה ידנית, נשתמש במסגרת ששומרת על מרחקים קבועים בין
הפריטים.</p>
<p><strong>בסיום:</strong> תוכל להבחין בין מרווח פנימי, מרחק בין פריטים
ומרחק חיצוני, ולהגדיר Padding ו-Gap בפריים עריך ב-Figma.</p>
<p><a href="#/path/entry/m02-u01/l03?anchor=padding">התבונן בכרטיס עם סימון שלושת
המרחקים</a>. מה יזוז כאשר מגדילים את המרווח הפנימי? מה יזוז כאשר מגדילים
רק את הרווח בין הפריטים?</p>
<figure id="padding" aria-labelledby="padding-t" tabindex="-1"><h2 id="padding-t" tabindex="-1">שלושה מרחקים בכרטיס</h2><div class="pair"><div class="panel"><h3>ערכים לא עקביים</h3><div class="mock "><p style="margin-right:0">סדנת קרמיקה</p><p style="margin-right:15px;margin-top:28px">יום רביעי · 18:00</p><p style="margin-top:3px">אולם 3</p></div></div><div class="panel"><h3>פריים עם ערכים מוגדרים</h3><div class="outside"><div class="annotated"><div class="inside"><b>סדנת קרמיקה</b></div><div class="inside">יום רביעי · 18:00</div><div class="inside">אולם 3</div></div></div><p class="measure">Margin — אפור בחוץ · Padding — תכלת מהקצה פנימה · Gap — כתום בין האחים</p></div></div><figcaption>בכרטיס המסומן תכלת מדגים מרחב פנימי, כתום מסמן את רווח 12 היחידות בין שני ילדים סמוכים, ללא ילד נוסף, ואפור מסמן שטח מחוץ לכרטיס. הסימון סכמטי: ב-Figma ערכי ההגדרות נשארים נפרדים. שינוי Padding משפיע על הקצוות הפנימיים; שינוי Gap על היחס בין הפריטים.</figcaption></figure><h2 id="l03-ללמוד-ולעשות" tabindex="-1">ללמוד ולעשות</h2>
<p>פתח את <a href="https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma">Guide
to auto layout in Figma</a>. קרא How to add auto layout (הפעולה הבסיסית)
ו-Set padding and gap. בצע תוך כדי על כרטיס דמה. עצור לפני sizing,
nesting וגמישות מתקדמת. אפשר לעבוד גם לפי ההנחיה המקומית להלן במקום
המקור.</p>
<h2 id="l03-החלופה-בעברית-ניסיון-קטן-ב-figma" tabindex="-1">החלופה בעברית — ניסיון קטן
ב-Figma</h2>
<ol type="1">
<li>פתח קובץ Design עריך במושב הקיים. צור שתי שכבות טקסט: ״סדנת קרמיקה״
ו״יום רביעי · 18:00״. השאר אותן כשכבות טקסט נפרדות.</li>
<li>סמן אותן יחד ולחץ Shift+A (או בחר Add auto layout מהפקודה הזמינה).
בחר את הפריים שנוצר, לא את אחת משכבות הטקסט.</li>
<li>באזור Auto layout בלוח המאפיינים, בחר זרימה אנכית ויישור כרצונך לקצה
הימני. אם שמות או מיקום פקדים שונים, השתמש בהדרכה הרשמית לעיל וחפש לפי
התפקיד: כיוון, מרווח פנימי ומרחק בין פריטים.</li>
<li>קבע Padding של 16 לכל הצדדים ו-Gap של 8. אפשר להוסיף Fill בהיר
לפריים כדי לראות את גבולותיו. בדוק בתצוגה שהכותרת מעל הפרטים וששניהם
מיושרים לימין; אם סדר השכבות הפוך, סדר אותן בתוך הפריים. בדוק בפועל טקסט
עברי ומספרים, בלי להניח שיש פקודת RTL אוטומטית.</li>
<li>שנה רק Padding ל-24; חזור ל-16 ואז שנה רק Gap ל-16. השווה את
התוצאות. החזר לערכים שמתאימים לכרטיס שלך.</li>
</ol>
<h2 id="l03-גשר-שלושה-מרחקים-שלוש-שאלות" tabindex="-1">גשר: שלושה מרחקים, שלוש שאלות</h2>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>מרחק</th>
<th>נמדד בין</th>
<th>מה הוא מסביר</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Padding</td>
<td>גבול הפריים ותוכנו</td>
<td>נשימה סביב התוכן בתוך הכרטיס</td>
</tr>
<tr class="even">
<td>Gap</td>
<td>פריטים אחים בתוך הפריים</td>
<td>קשר ומרחק בין פריטים</td>
</tr>
<tr class="odd">
<td>Margin חיצוני</td>
<td>גבול הכרטיס וגבול/פריט אחר בחוץ</td>
<td>מיקום הכרטיס בהקשר הרחב</td>
</tr>
</tbody>
</table>
</div><p>בשינוי Gap המרווח הפנימי לקצה לא אמור להשתנות כערך שהוגדר; בשינוי
Padding ערך ה-Gap נשאר. ממדי הפריים עשויים להשתנות בהתאם להגדרותיו.
בשיעור זה אין צורך לשנות הגדרות גודל מורכבות; נלמד אותן בהמשך.</p>
<p>אם אין הרשאת עריכה, תוכל לשרטט את שלבי הפעולה ולהבין את התוצאה
מההמחשה. זה חיזוק זמני, לא תחליף לבניית פריים עריך. אין צורך לרכוש
שירות; חזור ל-Figma כשהגישה תתאפשר.</p>
<h2 id="l03-עכשיו-לבד" tabindex="-1">עכשיו לבד</h2>
<p>עבור ל<a href="#/path/entry/m02-u01/practice?anchor=a03">תרגול ג׳</a>, תרחיש חדש שבו תכנן מסך,
ולא רק כרטיס מההדגמה. בנה ושמור Before/After, גריד וסולם ריווח, והסבר מה
תיקנת. זכור: משתמש לא רואה את ערכי המרווחים, אלא את הסדר שהם יוצרים.</p>
`},{unit:`M02-U01`,unitTitle:`קומפוזיציה ופריסה`,version:`0.1`,slot:`practice`,title:`תרגול ומשוב עצמי`,headingAnchor:`practice-תרגול-ומשוב-עצמי`,body:`<p>שמור את העבודות בקובץ Figma אישי. אין צורך לשלוח או לקבל ציון. פתח
דוגמאות משוב רק לאחר ניסיון. בכל תרגול, בצע שינוי אחד ובדוק מה השתפר. אם
נתקעת בתרגול העצמאי, תעד את החלק שעשית לבד לפני שתבקש עזרה.</p>
<p><a id="a01" tabindex="-1"></a></p>
<h2 id="practice-א-מודרך-לשנות-סדר-חשיבות" tabindex="-1">א׳ — מודרך: לשנות סדר חשיבות</h2>
<p>תושבת רוצה להירשם לשיעור יוגה במרכז קהילתי. היא צריכה לזהות את שם
הפעילות, לבדוק מועד וזמינות, וללחוץ על הרשמה.</p>
<p><strong>נתונים:</strong> יוגה למתחילים; יום שני · 17:00; מרכז נחל,
אולם 2; נותרו 4 מקומות; מתאים למתחילים; הרשמה. צור כרטיס ב-Figma. לגרסת
Before, סדר את הנתונים ברצף אחד עם גודל דומה והגדל באופן מופרז את המקום.
שכפל את הכרטיס.</p>
<ol type="1">
<li>סמן ליד כל פריט דרגה: ראשי, משני, תומך.</li>
<li>ב-After שנה את הגודל/משקל של פרט אחד, קבץ את המועד, המקום והזמינות,
והבדל את הפעולה.</li>
<li>השווה במבט ראשון: מה מופיע כמוקד? כתוב מה השתנה ולמה ביחס
למטרה.</li>
</ol>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>שם הפעילות ופעולת ההרשמה מובחנים.</span></label></li>
<li><label><input type="checkbox"><span>פרטים הקשורים זה לזה קרובים; אין תחרות מיותרת.</span></label></li>
<li><label><input type="checkbox"><span>כל ששת פריטי התוכן נשמרו, ומטרת המשימה לא השתנתה.</span></label></li>
</ul>
<details>
<summary>
דוגמת השוואה ומשוב אחרי ניסיון
</summary>
<p><a href="#/path/entry/m02-u01/l01?anchor=hierarchy">השווה בדוגמה המקבילה של
קרמיקה</a>. בגרסה א׳ האולם והפעולה תופסים משקל רב, אבל שם הפעילות כמעט
נעלם. בגרסה ב׳ הכותרת מקבלת קדימות, המידע נקרא כרצף והפעולה מובחנת. אצלך
בדוק מה הצלחת למצוא בלי לקרוא את כל הכרטיס. אם הגדלת גם את המיקום וגם את
השם, נסה להקטין את המיקום ולשמור אותו קריא. אם שכחת זמינות, החזר אותה
לפני שתשפר מראה.</p>
</details>
<p><a id="a02" tabindex="-1"></a></p>
<h2 id="practice-ב-חלקי-לבנות-כללי-ריווח" tabindex="-1">ב׳ — חלקי: לבנות כללי ריווח</h2>
<p>המשך עם After של היוגה. הוסף לצד הכרטיס השני כרטיס ״יוגה מתקדמים״,
יום חמישי · 18:30, מרכז נחל אולם 1, אין מקום, למנוסים, פעולה ״הצטרפות
להמתנה״. אתה בוחר את היחסים ואת המידות. בנה גריד, סמן margin ו-gutter,
ובחר 4–6 ערכי ריווח. צור שתי גרסאות בריווח שונה.</p>
<ul>
<li>מדוד שלושה מרחקים: בתוך קבוצה, בין קבוצות, ובין כרטיסים. בדוק שההבדל
ביניהם מובן.</li>
<li>הוסף סמל משולש קטן בשתי תיבות זהות, פעם ממורכז גאומטרית ופעם עם
תיקון מזערי; בחן ליד טקסט. תעד אם נדרש תיקון.</li>
<li>כתוב מה כלל קבוע ומה חריגה מנומקת.</li>
</ul>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>סימנתי עמודות, שוליים ורווחים; הגריד תואם את קצות הכרטיסים.</span></label></li>
<li><label><input type="checkbox"><span>המרווחים נשענים על סולם עקבי ומתאימים לקרבה.</span></label></li>
<li><label><input type="checkbox"><span>איני מזיז טקסט שרירותית כדי לתקן סמל.</span></label></li>
</ul>
<details>
<summary>
דוגמת משוב אחרי ניסיון
</summary>
<p><a href="#/path/entry/m02-u01/l02?anchor=grid">השווה את הפריסה והיישור
האופטי</a>. דוגמה טובה מיישרת שני כרטיסים לקצוות משותפים. אם אחד
הכרטיסים סוטה ב-3 יחידות, בדוק האם זו שגיאה במדידה או צורך אמיתי. תיקון
אופטי לסמל שונה מתיקון קצה כרטיס: הוא מותר בתוך התיבה כאשר משקלו נראה לא
מאוזן, ונימוקו צריך להתייחס לצורה. אם כל מרווח אצלך שונה, נסה לבחור ערך
קיים קרוב, ולבדוק שהקשר עדיין ברור.</p>
</details>
<p><a id="a03" tabindex="-1"></a></p>
<h2 id="practice-ג-עצמאי-מסך-חדש-של-פעילויות" tabindex="-1">ג׳ — עצמאי: מסך חדש של
פעילויות</h2>
<p>בתרגול העצמאי אפשר להיעזר בחומר הלימוד, בתיעוד הכלים ובכללים שכבר
ניסחת. נסה לבנות ולבדוק את התוצר בעצמך, ללא רמזים לעיצוב או פתרון מותאם
מ-AI או מהחונכת. שמור את הניסיון הראשון לפני פתיחת המשוב. אם נתקעת, אפשר
לעצור ולבקש עזרה; סמן לעצמך מה טרם הושלם ומה נעשה בסיוע. תיקון לאחר
המשוב אינו מחליף את הניסיון העצמאי. סיוע נגישות או טכני שאינו פותר את
המשימה מותר.</p>
<p><strong>תרחיש חדש:</strong> משפחה בוחרת פעילות בסוף השבוע. המטרה:
להשוות מועד וזמינות ואז לפתוח פרטי פעילות מתאימה.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<colgroup>
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
</colgroup>
<thead>
<tr class="header">
<th>פעילות</th>
<th>מועד</th>
<th>מקום</th>
<th>זמינות</th>
<th>פעולה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>גינת תבלינים למשפחות</td>
<td>שישי · 10:00</td>
<td>גן שכונתי</td>
<td>נותרו 6 מקומות</td>
<td>פרטי פעילות</td>
</tr>
<tr class="even">
<td>סיור צפרות</td>
<td>שישי · 11:30</td>
<td>פארק הנחל</td>
<td>אין מקום</td>
<td>הצטרפות להמתנה</td>
</tr>
<tr class="odd">
<td>הכנת עפיפונים</td>
<td>שבת · 09:30</td>
<td>מרכז קהילתי</td>
<td>נותרו 2 מקומות</td>
<td>פרטי פעילות</td>
</tr>
</tbody>
</table>
</div><p>צור מסך רשימה חדש ב-Figma עם כותרת מסך, שלוש פעילויות וכל הנתונים.
שמור את הסקיצה הראשונית שלך כ-Before (אין צורך לפגום בה בכוונה). בלי
להעתיק את הדוגמאות, צור After עריך כחלק מהניסיון העצמאי. שמור אותו לפני
פתיחת המשוב. אם לא מצאת פער, השווה חלופה ונמק מדוע השארת את התכנון. בחר
גריד וסולם ריווח משלך, השתמש בפריים עם Padding ו-Gap, וסמן על עותק את
היררכיית המידע, השוליים והמרווחים. רשום מה תיקנת, מדוע ואם קיימת חריגה
מנומקת. אין פתרון חזותי נתון לתרחיש הזה.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>ה-After שומר את כל הנתונים והיעד; הפעולות מתאימות לזמינות.</span></label></li>
<li><label><input type="checkbox"><span>סדר תשומת הלב מאפשר להשוות פעילויות, לא רק להבחין באחת.</span></label></li>
<li><label><input type="checkbox"><span>הקצוות עקביים מול הגריד, וסולם הריווח מובחן ביישום בפועל.</span></label></li>
<li><label><input type="checkbox"><span>לפחות פריים אחד עריך עם Padding ו-Gap שניתנים לבדיקה.</span></label></li>
<li><label><input type="checkbox"><span>אין סטייה בלתי מנומקת; השוויתי Before/After ותיקנתי לפי ראיה
חזותית.</span></label></li>
</ul>
<details>
<summary>
משוב אחרי ניסיון — דרך לבקר מסך אחר
</summary>
<p>במסך דמיוני להזמנת חדרי לימוד, אם המועד מתפצל לקצוות שונים בכרטיסים,
השוואה בין חדרים נעשית קשה. אפשר ליישר את עמודת המועדים לקצה משותף, ואז
לבדוק שגם שם החדר והפעולה לא נחלשו. אם הרווח בתוך הכרטיס משתנה בין
פריטים זהים, בחר ערך אחד מסולם המרווחים ובדוק מחדש. אין צורך לשנות את
סגנון המסך כולו. אצלך מצא תצפית מקבילה בתוצר, תקן אותה והשווה את שתי
הגרסאות. <a href="#/path/entry/m02-u01/l03?anchor=padding">חזור להמחשת
Padding/Gap</a> אם זו נקודת הקושי.</p>
</details>
<p><a id="reflect" tabindex="-1"></a></p>
<h2 id="practice-רפלקציה-וצעד-הבא" tabindex="-1">רפלקציה וצעד הבא</h2>
<p>מה השתפר — היררכיה, קרבה, קצוות או מרווחים? כתוב שינוי אחד עם
לפני/אחרי ואחד שעדיין דורש חיזוק. סמן לעצמך מה עשית עצמאית ומה בסיוע.
צ׳קליסט אינו מדידה אוטומטית של יכולת. אם אין פריים עריך, חזור אליו
כשהגישה מתאפשרת.</p>
<p>אפשר אחרי ניסיון לבקש מהחונכת ביקורת על צילום של מסך דמה או לשאול AI:
״הנה תיאור הפריסה שלי, מה מקשה על מציאת הפעולה? הצע בדיקה אחת, לא פתרון
מלא״. אל תשתף מידע אישי או ארגוני. אין צורך להגיש. בשלב הבא M02-U02
תוסיף לפריסות תפקידי טיפוגרפיה, צבע ואייקונים.</p>
`},{unit:`M02-U01`,unitTitle:`קומפוזיציה ופריסה`,version:`0.1`,slot:`glossary`,title:`מילון קצר`,headingAnchor:`glossary-מילון-קצר`,body:`<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>מונח</th>
<th>פירוש</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Scale</td>
<td>יחס גודל בין פריטים</td>
</tr>
<tr class="even">
<td>Visual hierarchy</td>
<td>סדר החשיבות הנתפס</td>
</tr>
<tr class="odd">
<td>Proximity</td>
<td>קיבוץ לפי קרבה</td>
</tr>
<tr class="even">
<td>Balance</td>
<td>פיזור משקל חזותי</td>
</tr>
<tr class="odd">
<td>Grid / Column / Gutter</td>
<td>מערכת ייחוס / עמודה / רווח בין עמודות</td>
</tr>
<tr class="even">
<td>Margin</td>
<td>שוליים חיצוניים</td>
</tr>
<tr class="odd">
<td>Spacing scale</td>
<td>קבוצת ערכי ריווח חוזרים</td>
</tr>
<tr class="even">
<td>Optical alignment</td>
<td>יישור לפי התפיסה החזותית</td>
</tr>
<tr class="odd">
<td>Frame</td>
<td>מסגרת עריכה ב-Figma</td>
</tr>
<tr class="even">
<td>Auto layout</td>
<td>מרווחים וסדר בין פריטים במסגרת</td>
</tr>
<tr class="odd">
<td>Padding / Gap</td>
<td>מרווח מהקצה הפנימי / בין פריטים אחים</td>
</tr>
</tbody>
</table>
</div>`},{unit:`M02-U02`,unitTitle:`טיפוגרפיה, צבע ואייקונים`,version:`0.1`,slot:`start`,title:`M02-U02 — טיפוגרפיה, צבע ואייקונים`,headingAnchor:`start-m02-u02-טיפוגרפיה-צבע-ואייקונים`,body:`<p>בסיום היחידה תיישם סולם טקסט, פלטה סמנטית ושפת אייקונים עקבית ותתקן
כשלים בניגודיות.</p>
<p>מומלץ להכיר את M02-U01. אם חסר ידע, אפשר לחזור אליו תוך כדי; אין
נעילת התקדמות. נשתמש בשירות עירוני דמיוני לפעילויות קהילתיות ובנתונים
סינתטיים בלבד. את התרגולים בצע ב-Figma בקובץ מקומי/אישי עריך במושב
הקיים.</p>
<h2 id="start-מסלול-הלמידה" tabindex="-1">מסלול הלמידה</h2>
<ol type="1">
<li><a href="#/path/entry/m02-u02/l01">סולם טיפוגרפי וקריאות בעברית</a> ו<a href="#/path/entry/m02-u02/practice?anchor=a01">תרגול א׳</a>.</li>
<li><a href="#/path/entry/m02-u02/l02">פלטה, צבע סמנטי וניגודיות</a> ו<a href="#/path/entry/m02-u02/practice?anchor=a02">תרגול ב׳</a>.</li>
<li><a href="#/path/entry/m02-u02/l03">אייקונים, דימויים ושפה אחידה</a> ו<a href="#/path/entry/m02-u02/practice?anchor=a03">תרגול ג׳</a>.</li>
</ol>
<p>בחר את מקטע המקור או את החלופה המקומית שמחליפה אותו בלבד. בכל מסלול
המשך גם לגשר, להסברים המשותפים ולתרגול. אפשר לבחור בחלופה ללא סרטון,
חשבון נוסף או תשלום. את דוגמאות המשוב פתח אחרי ניסיון. אין צורך להגיש את
התרגולים; מומלץ לשמור לעצמך גרסאות ולבחון מה השתפר.</p>
<p><a href="#/path/entry/m02-u02/glossary">מילון מונחים</a> · <a href="#/path/entry/m02-u02/practice?anchor=reflect">סיכום ורפלקציה</a></p>
`},{unit:`M02-U02`,unitTitle:`טיפוגרפיה, צבע ואייקונים`,version:`0.1`,slot:`l01`,title:`סולם טיפוגרפי וקריאות בעברית`,headingAnchor:`l01-סולם-טיפוגרפי-וקריאות-בעברית`,body:`<p>אותו מסך יכול להכיל את כל המידע ועדיין להקשות על הקריאה. טיפוגרפיה
(Typography) יוצרת הבחנה בין מה שקוראים ראשון, מה שסורקים ומה שמסייע
להבין פרט.</p>
<p><strong>בסיום:</strong> תוכל להגדיר 3–5 סגנונות לפי תפקיד, לבחון גובה
שורה ולהתאים סגנונות לטקסט עברי ארוך ומעורב.</p>
<p><a href="#/path/entry/m02-u02/l01?anchor=type">השווה שני מסכים באותו תוכן עברי,
כולל תווית ארוכה</a>. איזה טקסט אתה מצליח לסרוק בלי לעצור? שים לב לגובה
השורה ולסדר החשיבות.</p>
<figure id="type" aria-labelledby="type-t" tabindex="-1"><h2 id="type-t" tabindex="-1">אותו טקסט, תפקידים וקריאות שונים</h2><div class="pair"><div class="panel"><h3>א׳ — רשימה ופרטים ללא סולם</h3><div class="screen-list"><div class="mock type-bad"><p class="head">פעילויות השבוע</p><p class="body">סדנת צילום DSLR</p><p class="sub">יום רביעי · <bdi>18:30</bdi></p><span class="action">פרטים</span></div><div class="mock type-bad"><p class="head">סדנת צילום DSLR</p><p class="body">לומדים לצלם באור טבעי ולהרכיב תמונה מעניינת גם ללא ניסיון קודם.</p><p class="sub">מידע על נגישות וכניסה למשתתפים</p><p class="body">יום רביעי · <bdi>18:30</bdi></p><span class="action">הרשמה</span></div></div></div><div class="panel"><h3>ב׳ — רשימה ופרטים עם סולם</h3><div class="screen-list"><div class="mock type-good"><p class="head">פעילויות השבוע</p><p class="body">סדנת צילום DSLR</p><p class="sub">יום רביעי · <bdi>18:30</bdi></p><span class="action">פרטים</span></div><div class="mock type-good"><p class="head">סדנת צילום DSLR</p><p class="body">לומדים לצלם באור טבעי ולהרכיב תמונה מעניינת גם ללא ניסיון קודם.</p><p class="sub">מידע על נגישות וכניסה למשתתפים</p><p class="body">יום רביעי · <bdi>18:30</bdi></p><span class="action">הרשמה</span></div></div></div></div><figcaption>הטקסט נשמר בשתי החלופות. בגרסה א׳ הכותרות דומות לטקסטים האחרים, והגוף בגובה שורה צפוף. בגרסה ב׳ כותרת 24/32, גוף 16/24 ותווית 14/20; השורות נפרדות והסגנונות חוזרים בשני המסכים. בדקו גם ברוחב צר.</figcaption></figure><h2 id="l01-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>פתח <a href="https://www.carbondesignsystem.com/building-blocks/foundations/typography/style-strategies">Carbon
Typography — Style strategies</a>. קרא Overview ו-Productive style,
והשווה בקצרה ל-Expressive style. חפש למה מערכת עבודה צפופה עשויה להזדקק
לשפה אחרת מדף תדמיתי. עצור לפני רשימות הטוקנים המפורטות. אם לא נוח לקרוא
באנגלית, השתמש בחלופה המקומית.</p>
<h2 id="l01-החלופה-בעברית" tabindex="-1">החלופה בעברית</h2>
<ul>
<li><strong>תפקיד טקסט (Text role):</strong> כותרת מזהה תוכן, גוף מוסר
פרטים, תווית מסבירה שדה/ערך, וטקסט עזר מוסיף הקשר. אותו תפקיד צריך
להיראות מוכר בשני מסכים.</li>
<li><strong>גודל (Font size)</strong> ו<strong>משקל (Weight)</strong>
מבדילים בין רמות. לא צריך לכל שורה גודל חדש. גוף מודגש בכל מקום מבטל את
ההבדלה.</li>
<li><strong>גובה שורה (Line height)</strong> הוא המרחק האנכי בין שורות
עוקבות; הוא שונה מרווח בין פסקאות. גובה צפוף מקשה להפריד שורות, במיוחד
כשיש סימנים וניקוד; גובה גדול מדי עלול לפגוע בקשר בין שורות.</li>
<li><strong>אורך שורה:</strong> שורה ארוכה מקשה לחזור לתחילת השורה הבאה;
שורה צרה מאוד יוצרת שבירות תכופות. בדוק בפועל לפי הטקסט, הגופן
והמסך.</li>
</ul>
<p>מערכת עבודה נעזרת בתפקידים חוזרים ובסגנונות יעילים לסריקה. מסך סיפורי
עשוי להוביל בכותרת גדולה יותר ומרחב נדיב; גם שם צריך קריאות. אין גופן או
סולם יחיד שהוא נכון תמיד. נסה סולם הדגמה: כותרת מסך 24/32, כותרת כרטיס
18/26, גוף 16/24, תווית 14/20 (גודל/גובה שורה ביחידות מסך). בדוק אותו
ולאחר מכן התאם לפי הצורך.</p>
<h2 id="l01-גשר-לעברית" tabindex="-1">גשר לעברית</h2>
<p>יישר פסקאות עבריות לימין, אך בדוק את כיוון הפסקה ולא רק את היישור.
כתוב למשל ״סדנת צילום DSLR · 18:30״ ובדוק אם הספרות, הסימן והמונח האנגלי
מופיעים בסדר הגיוני. אל תהפוך ידנית את האותיות או הספרות. בדוק תווית כמו
״מידע על נגישות וכניסה למשתתפים״ כשהיא נשברת לשתי שורות. שמור רווח לפסקה
הבאה ומנע חפיפה. במוצר אינטרנטי נדרש גם שטקסט לא יאבד בתנאי שינוי ריווח
בידי המשתמש; אין ערך ברירת מחדל אחד שנכפה על כל עיצוב.</p>
<h2 id="l01-עצור-ונסה" tabindex="-1">עצור ונסה</h2>
<p>אם כותרת קטנה ועבה ותווית גדולה ודקה מתחרות על תשומת הלב, איך תדע
איזה סגנון לשנות?</p>
<details>
<summary>
משוב אחרי מחשבה
</summary>
<p>בדוק את תפקיד הטקסט לפני שינוי גודל. אם הכותרת צריכה להיקרא ראשונה,
הענק לה הבדל ברור בגודל או במשקל. בדוק שהתווית נשארת קריאה ולא נקטמת. אם
אותו תפקיד מופיע בעוד מסך, החל עליו אותו כלל.</p>
</details>
<p>המשך ל<a href="#/path/entry/m02-u02/practice?anchor=a01">תרגול א׳</a>. זכור: סולם טיפוגרפי הוא
מערכת של תפקידים, לא אוסף מידות.</p>
<p>בשיעור הבא נוסיף לתפקידי הטקסט תפקידי צבע וניגודיות.</p>
`},{unit:`M02-U02`,unitTitle:`טיפוגרפיה, צבע ואייקונים`,version:`0.1`,slot:`l02`,title:`פלטה, צבע סמנטי וניגודיות`,headingAnchor:`l02-פלטה-צבע-סמנטי-וניגודיות`,body:`<p>צבע עוזר לזהות פעולה ומצב. צבע זהה לכפתור הרשמה ולהודעת שגיאה, או
טקסט שנבלע ברקע, עלולים לגרום לפרשנות שגויה. פלטה יפה אינה בהכרח פלטה
שימושית.</p>
<p><strong>בסיום:</strong> תוכל להקצות תפקידי צבע, לבדוק ניגודיות לפי
סוג רכיב ולתקן כשל בלי להסתמך על צבע בלבד.</p>
<p><a href="#/path/entry/m02-u02/l02?anchor=color">השווה הודעות זמינות ורכיבים
לפני ואחרי תיקון</a>. האם אפשר להבין את מצב ההרשמה גם בלי להבחין בין
ירוק לאדום?</p>
<figure id="color" aria-labelledby="color-t" tabindex="-1"><h2 id="color-t" tabindex="-1">ניגודיות וסטטוס — לפני/אחרי</h2><div class="pair"><div class="panel"><h3>א׳ — צבע חלש, מצב לא מפורש</h3><div class="mock "><p class="head">פעילויות</p><div class="searchbox bad">חיפוש פעילות</div><p class="badtext">סדנת קרמיקה · רביעי</p><p class="status"><i class="dot" style="background:#8ac991"></i> קרמיקה</p><p class="status"><i class="dot" style="background:#e69b9b"></i> צילום</p><span class="action softbad">פרטים</span></div></div><div class="panel"><h3>ב׳ — צבע מדוד ותווית מצב</h3><div class="mock "><p class="head">פעילויות</p><div class="searchbox">חיפוש פעילות</div><p class="sub">סדנת קרמיקה · רביעי</p><p class="status"><i class="dot" style="background:#166534"></i> קרמיקה · יש מקום</p><p class="status"><i class="dot" style="background:#991b1b"></i> צילום · אין מקום</p><span class="action" style="background:#1d4ed8">פרטים</span></div></div></div><div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table><thead><tr><th>זוג (על לבן)</th><th>יחס</th><th>החלטה</th></tr></thead><tbody><tr><td><bdi>#999999</bdi></td><td>2.85:1</td><td>לא לטקסט רגיל</td></tr><tr><td><bdi>#475569</bdi></td><td>7.58:1</td><td>טקסט רגיל</td></tr><tr><td><bdi>#CBD5E1</bdi></td><td>1.48:1</td><td>חלש לגבול נחוץ</td></tr><tr><td><bdi>#64748B</bdi></td><td>4.76:1</td><td>גבול נחוץ</td></tr><tr><td><bdi>#1D4ED8</bdi></td><td>6.70:1</td><td>לבן על פעולה</td></tr></tbody></table></div><figcaption>בגרסה א׳ הסטטוסים מקודדים בצבע בלבד; בב׳ הטקסט חושף את אותה משמעות גם בלי גוון. גבול החיפוש מתחזק משום שהוא נחוץ לזיהוי השדה. לצורות החלשות בדוגמה תפקיד לימודי בלבד; מסקנת המדידה מוצגת כטקסט קריא.</figcaption></figure><h2 id="l02-ללמוד-מהמקורות" tabindex="-1">ללמוד מהמקורות</h2>
<ol type="1">
<li><a href="https://www.carbondesignsystem.com/building-blocks/foundations/color/overview">Carbon
Color</a>: Color anatomy, Layering, Implementing color — רק תפקידי צבע
ושימוש ראשוני, לא theming או ארכיטקטורת tokens. זהה צבע לפעולה וצבע
למשטח.</li>
<li><a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">WCAG
Contrast Minimum</a>: קרא SC ואת תחילת Intent. <a href="https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html">WCAG
Non-text Contrast</a>: SC ו-UI component boundaries. השווה דרישות טקסט
לאלה של סימנים ורכיבים. עצור לפני יתר הדוגמאות. אפשר להשתמש בטבלה
המקומית במקום קריאת שני דפי W3C.</li>
</ol>
<h2 id="l02-החלופה-בעברית" tabindex="-1">החלופה בעברית</h2>
<p>צבע מותג מבטא זהות, צבע פעולה מזהה מה אפשר לעשות, צבע סמנטי (Semantic
color) נושא משמעות כמו הצלחה או שגיאה, וצבעי משטח (Surface) מבדילים
אזורי תוכן. בחר פלטה מצומצמת לפי תפקידים ולא ״צבע אחר לכל כרטיס״. אותו
כחול עשוי לשמש פעולה בשני מסכים, בעוד ירוק יכול לתמוך בסטטוס ״יש מקום״.
אל תשאיר סטטוס כנקודה צבעונית בלבד — הוסף טקסט או סימן ברור.</p>
<p><strong>ניגודיות (Contrast)</strong> היא היחס בין בהירויות של שני
צבעים, לא מידת השוני בגוון. אלו ספי WCAG AA בממשק אינטרנטי, לפי
העניין:</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<colgroup>
<col style="width: 50%">
<col style="width: 50%">
</colgroup>
<thead>
<tr class="header">
<th>מה בודקים</th>
<th>יחס מזערי</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>טקסט רגיל מול רקע</td>
<td>4.5:1</td>
</tr>
<tr class="even">
<td>טקסט גדול (18pt לפחות, או 14pt מודגש לפחות; בקירוב 24 CSS px או
18.67 CSS px מודגש)</td>
<td>3:1</td>
</tr>
<tr class="odd">
<td>מידע חזותי לא-טקסטואלי הנדרש לזיהוי רכיב פעיל/מצבו או להבנת
גרפיקה</td>
<td>3:1 מול הצבע הסמוך הרלוונטי</td>
</tr>
</tbody>
</table>
</div><p>לא כל מסגרת דקורטיבית נדרשת לעמוד ב-3:1, וקיימים חריגים בהוראות התקן
(למשל רכיב לא פעיל). כשלא בטוח אם הטקסט נחשב גדול, השתמש ב-4.5:1. בדיקת
זוגות ב-Figma אינה הוכחה לתאימות נגישות מלאה.</p>
<h2 id="l02-גשר-למדוד-ולא-לנחש" tabindex="-1">גשר: למדוד ולא לנחש</h2>
<p>פתח <a href="https://webaim.org/resources/contrastchecker/">WebAIM
Contrast Checker</a>. הזן Foreground ו-Background כערכי HEX. קרא את
היחס, והשווה לסף המתאים. לדוגמה, בדוק #999999 מול #FFFFFF ולאחר מכן
#475569 מול אותו רקע. הראשון חלש לטקסט רגיל; השני נותן מרווח ביטחון.
עבור גבול שדה נחוץ, בדוק את הגבול מול המשטח הסמוך — לא את הטקסט
בגבול.</p>
<p>אם הכלי אינו זמין, השתמש ב<a href="#/path/entry/m02-u02/l02?anchor=contrast-tool">כלי חישוב מקומי ובזוגות
לדוגמה</a>. הוא מחשב יחס עבור שני צבעים אטומים (sRGB) ואינו בודק
gradient, שקיפות או תמונות; במקרים כאלה יש לבדוק את הצבע הסופי באזור
הרלוונטי. לא מעגלים יחס כלפי מעלה כדי לעבור סף.</p>
<figure id="contrast-tool" aria-labelledby="contrast-tool-t" tabindex="-1"><h2 id="contrast-tool-t" tabindex="-1">מחשבון ניגודיות מקומי</h2><div class="tool" id="calculator" tabindex="-1"><label for="fg">צבע קדמי (HEX)</label><input id="fg" value="#999999" autocomplete="off"><label for="bg">צבע רקע (HEX)</label><input id="bg" value="#FFFFFF" autocomplete="off"><br><button id="calc" type="button">חשב יחס</button><p id="result" role="status" aria-live="polite" tabindex="-1">דוגמה: 2.849:1 — מתחת לספי הטקסט והרכיב הנחוץ.</p></div><figcaption>הזינו בדיוק שש ספרות HEX, עם # או בלעדיו. החישוב מקומי, ללא משיכת נתונים. התוצאה היא יחס לצבעים אטומים בלבד, לא קביעה של נגישות מלאה. אם JavaScript אינו זמין, השתמשו בזוגות המדודים בטבלה.</figcaption></figure><h2 id="l02-עצור-ונסה" tabindex="-1">עצור ונסה</h2>
<p>אם יחס של 3.2:1 מתקבל לטקסט גוף, האם די בכך?</p>
<details>
<summary>
משוב אחרי מחשבה
</summary>
<p>לא לטקסט רגיל. הסף הוא 4.5:1. אפשר להכהות את הטקסט או להבהיר את הרקע
ולחשב שוב, תוך שמירה על תפקיד הצבע. 3.2:1 עשוי להספיק לרכיב חזותי נחוץ
או לטקסט גדול, לפי התנאים המתאימים. בכל מקרה צבע אינו תחליף לתווית
ברורה.</p>
</details>
<p>עבור ל<a href="#/path/entry/m02-u02/practice?anchor=a02">תרגול ב׳</a>. זכור: תפקיד קודם לגוון,
ומדידה קודמת להחלטה על קריאות.</p>
<p>בשיעור הבא נחבר את הצבע והטקסט לשפת אייקונים ומשטחים עקבית.</p>
`},{unit:`M02-U02`,unitTitle:`טיפוגרפיה, צבע ואייקונים`,version:`0.1`,slot:`l03`,title:`אייקונים, דימויים, רדיוסים, מסגרות, שכבות ושפה אחידה`,headingAnchor:`l03-אייקונים-דימויים-רדיוסים-מסגרות-שכבות-ושפה-אחידה`,body:`<p>כשמסך רשימה ומסך פרטים נראים כמו שני מוצרים, המשתמש צריך ללמוד מחדש
מה מסמן פעולה. שפה חזותית משותפת מחזקת היכרות, בלי להפוך כל מסך
לזהה.</p>
<p><strong>בסיום:</strong> תוכל לבחור אייקונים עקביים, להחליט מתי דימוי
תורם, להשתמש במסגרות וברדיוס לפי תפקיד, וליישם את אותה השפה בשני
מסכים.</p>
<p><a href="#/path/entry/m02-u02/l03?anchor=language">השווה שפה חזותית מעורבת לשפה
עקבית; ראה גם דימוי ביחסי חיתוך שונים</a>. חפש אילו משתנים השתנו, ומה
נשאר זהה בתוכן ובמשימה.</p>
<figure id="language" aria-labelledby="language-t" tabindex="-1"><h2 id="language-t" tabindex="-1">שפה עקבית בשני מסכים</h2><div class="pair"><div class="panel"><h3>א׳ — משפחות וצורות מתחרות</h3><div class="screen-list"><div class="mock "><p class="head">פעילויות</p><div class="wild"><p><span style="color:#9a3d8a;font-size:27px">★</span> סדנת ציור</p><p>חמישי · 17:00</p><p style="color:#a44700">■ פרטים</p></div><div class="wild"><p>✦ סדנת קרמיקה</p><p>רביעי · 18:00</p><p style="color:#005d75">☞ פרטים</p></div></div><div class="mock "><p class="head">סדנת קרמיקה</p><div class="wild"><p>✦ רביעי · 18:00</p><p>יצירה בחמר</p><span class="action" style="background:#a44700;border-radius:25px">הרשמה</span></div></div></div></div><div class="panel"><h3>ב׳ — כללי צורה, צבע ותווית משותפים</h3><div class="screen-list"><div class="mock "><p class="head">פעילויות</p><div class="card-row"><p><b>סדנת ציור</b></p><p><span class="iconcell" aria-hidden="true">□</span> חמישי · 17:00</p><p style="color:#174b94">פרטים ‹</p></div><div class="card-row"><p><b>סדנת קרמיקה</b></p><p><span class="iconcell" aria-hidden="true">□</span> רביעי · 18:00</p><p style="color:#174b94">פרטים ‹</p></div></div><div class="mock "><p class="head">סדנת קרמיקה</p><div class="card-row"><p><span class="iconcell" aria-hidden="true">□</span> רביעי · 18:00</p><p>יצירה בחמר</p><span class="action">הרשמה</span></div></div></div></div></div><div class="pair"><div class="panel"><h3>חיתוך שמאבד את הצורה</h3><div class="image-sample cropped" role="img" aria-label="כלי חמר חתוך, חלקו העליון והתחתון אינם נראים"><div class="pot"></div></div></div><div class="panel"><h3>חיתוך שמציג את מוקד הדימוי</h3><div class="image-sample" role="img" aria-label="כלי חמר שלם במרכז הרקע"><div class="pot"></div></div></div></div><figcaption>בדוגמה א׳ צללים, רדיוסים וסמלים משתנים ללא תפקיד. בב׳ הרדיוס, קו הגבול, צבע הפעולה והסמל לצד המועד חוזרים. הסמל סכמטי בלבד ואינו תחליף לטקסט. איור החמר המקורי מדגים כיצד חיתוך משנה מידע; אם התצלום לא מסייע למשימה, אפשר לוותר עליו.</figcaption></figure><h2 id="l03-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>פתח <a href="https://www.carbondesignsystem.com/building-blocks/foundations/icons/guidelines">Carbon
Icons guidelines</a>. קרא Size, Color, Alignment בלבד. בדוק כיצד משפחה
משתמשת בקנה מידה, צבע ויישור באופן עקבי. הכללים הם החלטות של מערכת
Carbon, לא חוק לכל מוצר. אם לא קראת את המקור, ההסבר על משפחת האייקונים
להלן מחליף אותו. בכל מקרה קרא את כל ההסבר המשותף והמשך לתרגול.</p>
<h2 id="l03-לשני-המסלולים-גשר-לשפה-מלאה" tabindex="-1">לשני המסלולים — גשר לשפה מלאה</h2>
<ul>
<li><strong>אייקון פעולה:</strong> למשל חיפוש. כשהמשמעות אינה ברורה,
הוסף תווית כמו ״פרטים״. אייקון לחיץ צריך שם נגיש במימוש. <strong>אייקון
מידע:</strong> סמל לוח שנה ליד תאריך. <strong>דקורציה:</strong> אינה
מוסרת מידע, ולא צריך להציג אותה כאילו היא פעולה. אל תסתמך על אייקון יחיד
למידע חיוני.</li>
<li><strong>משפחת אייקונים:</strong> בחר קווי מתאר (Stroke) או סגנון מלא
(Fill) בהתאם למוצר; שמור על עובי ונפח חזותי דומים. תיבה שווה אינה מבטיחה
יישור אופטי מושלם. בדוק על אותה שורה ולא כל אייקון בנפרד. אם שינית סגנון
כדי לסמן מצב נבחר, תן לו כלל ברור.</li>
<li><strong>דימוי (Imagery):</strong> בחר תמונה רק אם היא מסייעת להחליט
או להבין. לדוגמה, צילום תוצר קרמיקה יכול לתת מושג על הסדנה, אבל במסך
סיכום הרשמה הוא עשוי להסיח. יחס גובה-רוחב (Aspect ratio) וחיתוך (Crop)
צריכים להשאיר את מוקד הדימוי נראה. אם הדימוי מעביר מידע, תאר את משמעותו
בחלופה טקסטואלית; אם הוא רק דקורציה, אל תכפה תיאור מיותר.</li>
<li><strong>רדיוס (Corner radius):</strong> פינות עגולות הן מאפיין עקבי,
לא עיצוב שרירותי לכל רכיב. לדוגמה, 12 לכרטיס ו-8 לכפתור; אלה מידות
הדגמה. בחירת רדיוס שונה לתגית יכולה להיות מנומקת לפי תפקיד.</li>
<li><strong>מסגרת (Border)</strong> יכולה להגדיר גבול, <strong>שכבה
(Layer)</strong> מבדילה משטח מהסביבה. רקע חלופי או מסגרת אחת עשויים
להספיק במקום צל כבד לכל רכיב. אין צורך בכל שלושת האפקטים יחד.</li>
</ul>
<p>השוואה טובה מבודדת משתנה: אם אתה בודק את עקביות האייקונים, השאר טקסט
ופריסה ללא שינוי. לאחר מכן בדוק פינות ומסגרות באותו אופן. בסיום בחן את
המכלול.</p>
<h2 id="l03-עצור-ונסה" tabindex="-1">עצור ונסה</h2>
<p>במסך אחד כפתור ״פרטים״ מלווה באייקון קווי, ובמסך אחר אותה פעולה
בצלמית צבעונית מלאה ללא תווית. מה תבדוק לפני שתשנה?</p>
<details>
<summary>
משוב אחרי מחשבה
</summary>
<p>בדוק אם זו באמת אותה פעולה. אם כן, כדאי לשמור על אותה משפחה, תווית
ותפקיד צבע, ובכך למנוע למידה מחדש. אם האייקון המלא מייצג מצב נבחר, תעד
את הכלל והוסף סימן נוסף במידת הצורך. לא מצדיקים חריגה רק מפני שהיא
יפה.</p>
</details>
<p>עבור ל<a href="#/path/entry/m02-u02/practice?anchor=a03">תרגול ג׳</a>. זכור: שפה חזותית חוזרת
מייצרת ציפייה; חריגה מוצדקת כאשר יש לה תפקיד.</p>
`},{unit:`M02-U02`,unitTitle:`טיפוגרפיה, צבע ואייקונים`,version:`0.1`,slot:`practice`,title:`תרגול ומשוב עצמי`,headingAnchor:`practice-תרגול-ומשוב-עצמי`,body:`<p>עבוד על קובץ Figma עריך עם נתוני דמה בלבד. המטרה היא להבחין בהחלטות
עיצוב ולשפר אותן; אין ציון או הגשה. פתח משוב אחרי ניסיון. שמור גרסה לפני
תיקון וגרסה אחריו.</p>
<p><a id="a01" tabindex="-1"></a></p>
<h2 id="practice-א-מודרך-סולם-טיפוגרפי" tabindex="-1">א׳ — מודרך: סולם טיפוגרפי</h2>
<p>תושב רוצה לבדוק פרטים על סדנת רישום. צור כרטיס רשימה: ״רישום
למתחילים״, ״יום חמישי · 17:30״, ״סטודיו קהילתי״, ״פרטים״; ומסך פרטים: שם
זהה, ״סדנה מעשית בנושא רישום מהתבוננות״, ״מידע על נגישות וכניסה
למשתתפים״, ״ציוד: Pencil HB״ ומועד זהה, ״הרשמה״.</p>
<ol type="1">
<li>בנה לפני: השתמש בגודל ובמשקל דומים לכל הטקסטים.</li>
<li>חלק את הטקסט ל-3–5 תפקידים. הגדר סגנון עם גודל, משקל וגובה שורה לכל
תפקיד, והחל בשני המסכים.</li>
<li>שבור את התווית הארוכה לשתי שורות על ידי צמצום תיבת הטקסט. בדוק שאין
חפיפה ושסדר עברית, מספרים ואנגלית ברור.</li>
</ol>
<p><strong>לפני ניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>אותו תפקיד מקבל אותו סגנון בשני המסכים.</span></label></li>
<li><label><input type="checkbox"><span>הכותרת מובחנת, והגוף והתוויות קריאים.</span></label></li>
<li><label><input type="checkbox"><span>טקסט שגולש נשאר קריא; אין חיתוך לא מתוכנן וסדר הטקסט המעורב
הגיוני.</span></label></li>
</ul>
<details>
<summary>
השוואה אחרי ניסיון
</summary>
<p><a href="#/path/entry/m02-u02/l01?anchor=type">דוגמת טיפוגרפיה בשני מסכי פעילות
אחרים</a>. הטקסטים בגרסה הצפופה כמעט זהים בבולטות, ושורות התיאור נוגעות
זו בזו. בדוגמה המתוקנת הכותרת, התיאור והתווית נבדלים, וגובה השורה מאפשר
לקרוא גם כשהתווית מתארכת. אם אצלך שני סגנונות שונים משמשים לאותו תפקיד,
איחד אותם ובדוק שוב. אל תקטין תווית רק כדי שתיכנס בשורה אחת.</p>
</details>
<p><a id="a02" tabindex="-1"></a></p>
<h2 id="practice-ב-חלקי-צבע-ותיקון-ניגודיות" tabindex="-1">ב׳ — חלקי: צבע ותיקון ניגודיות</h2>
<p>המשך עם סדנת הרישום. הוסף סטטוס ״נותרו 3 מקומות״ לרשימה ו״אין מקום״
לגרסה נוספת. בחר פלטה בעצמך: משטח, טקסט, פעולה, שני סטטוסים. בנה מצב
לפני שבו צבע טקסט משני #999999 על לבן; בחר גבול נחוץ לשדה חיפוש או סימן
חיוני נוסף.</p>
<ul>
<li>מדוד לפחות זוג טקסט/משטח, טקסט/כפתור, סימן או גבול חיוני/משטח. רשום
את שני ערכי ה-HEX, היחס, סוג הרכיב והסף.</li>
<li>תקן את הכשל בטקסט המשני. אם מצאת כשלים נוספים, תקן ומדוד שוב.</li>
<li>הצג שני מצבי זמינות עם תוויות ברורות, לא רק צבע. בדוק אם ניתן להבין
אותם גם בלי גוון.</li>
</ul>
<p><strong>לפני ניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>לכל צבע תפקיד עקבי; הטקסט אינו נבלע במשטח.</span></label></li>
<li><label><input type="checkbox"><span>בדקתי לפי 4.5:1 לטקסט רגיל, ו-3:1 לרכיב חיוני ולצבע סמוכה רלוונטית,
או סף טקסט גדול אם רלוונטי.</span></label></li>
<li><label><input type="checkbox"><span>תיעדתי מדידה לפני ואחרי; משמעות הסטטוס נשמרת ללא צבע.</span></label></li>
</ul>
<details>
<summary>
השוואה ומשוב אחרי ניסיון
</summary>
<p><a href="#/path/entry/m02-u02/l02?anchor=color">פתח את דוגמת הצבע והכלי
המקומי</a>. #999999 על לבן נותן כ-2.85:1 בלבד, ולכן אינו מתאים לטקסט
רגיל; #475569 על לבן נותן כ-7.58:1. בדוגמה מסגרת שחיונית לזיהוי שדה
חיפוש נבדקת בנפרד מהטקסט. אם הצבע המתוקן הופך לכחול פעולה בטעות, נסה צבע
טקסט כהה ששומר את תפקידו. אם מצב ״אין מקום״ ניכר רק בנקודה, הוסף את
המילים. בדוק מחדש את הזוג אחרי כל שינוי, גם אם הוא נראה טוב.</p>
</details>
<p><a id="a03" tabindex="-1"></a></p>
<h2 id="practice-ג-עצמאי-שפה-משותפת-בשני-מסכים" tabindex="-1">ג׳ — עצמאי: שפה משותפת בשני
מסכים</h2>
<p>בתרגול העצמאי אפשר להיעזר בחומר הלימוד, בתיעוד הכלים ובכללים שכבר
ניסחת. נסה לבנות ולבדוק את התוצר בעצמך, ללא רמזים לעיצוב או פתרון מותאם
מ-AI או מהחונכת. שמור את הניסיון הראשון לפני פתיחת המשוב. אם נתקעת, אפשר
לעצור ולבקש עזרה; סמן לעצמך מה טרם הושלם ומה נעשה בסיוע. תיקון לאחר
המשוב אינו מחליף את הניסיון העצמאי. סיוע נגישות או טכני שאינו פותר את
המשימה מותר.</p>
<p>תרחיש חדש: תושבת בוחרת פעילות מוזיקה לילדים ורוצה לבדוק התאמה וזמינות
לפני הרשמה. צור מסך רשימה ומסך פרטים לאחת הפעילויות.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<colgroup>
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
</colgroup>
<thead>
<tr class="header">
<th>פעילות</th>
<th>מועד</th>
<th>מקום</th>
<th>מצב</th>
<th>פעולה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>כלי הקשה לילדים</td>
<td>שלישי · 16:30</td>
<td>בית התרבות</td>
<td>נותרו 5 מקומות</td>
<td>פרטים</td>
</tr>
<tr class="even">
<td>קצב ותנועה</td>
<td>רביעי · 17:00</td>
<td>אולם קשת</td>
<td>אין מקום</td>
<td>פרטים</td>
</tr>
</tbody>
</table>
</div><p>למסך הפרטים של ״כלי הקשה לילדים״ הוסף: ״התנסות בקצב ובכלי הקשה לקבוצת
מתחילים״, ״להביא בקבוק מים״, ״הכניסה דרך שער הגינה״, מועד ומקום, זמינות
ופעולת ״הרשמה״. הכן את המסכים ללא שימוש בדוגמה כפתרון. החלט אם יש צורך
בדימוי, ואם כן צור דימוי מקורי או השתמש בדימוי שאתה רשאי להשתמש בו. תעד
את ההחלטה גם אם בחרת לוותר.</p>
<p>הגדר את סגנונות הטקסט, הפלטה הסמנטית, משפחת האייקונים, רדיוס, מסגרות
ושכבות. בחר כללים לפי התוכן. יישם בפועל לפחות שני תפקידי אייקון
משמעותיים מתוך התוכן הקיים, למשל מידע או פעולה. בדוק עקביות סגנון,
גודל/משקל חזותי, יישור ומיקום בתפקידים חוזרים בין שני המסכים; נמק חריגה
ושמור משמעות חיונית גם בטקסט. אין צורך באייקון דקורטיבי או בנכסים
בתשלום. מדוד זוגות מייצגים של טקסט רגיל / טקסט על פעולה / רכיב או סימן
נחוץ, כולל המצבים הרלוונטיים. התאם את הסף לפי סוג הרכיב, תעד ותקן. שמור
את המסכים העריכים ואת גרסת לפני/אחרי תיקון.</p>
<p><strong>לפני ניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>שני המסכים באותה שפה: תפקידי טקסט וצבע עקביים; תוויות ארוכות
קריאות.</span></label></li>
<li><label><input type="checkbox"><span>תיעדתי HEX, יחס וסף לזוגות רלוונטיים, ואין כשל משמעותי בלתי
פתור.</span></label></li>
<li><label><input type="checkbox"><span>שני מצבי זמינות מובנים בלי צבע בלבד.</span></label></li>
<li><label><input type="checkbox"><span>יישמתי אייקונים לפי שני תפקידים משמעותיים לפחות; בדקתי עקביות של
סגנון, גודל/משקל חזותי ויישור בין המסכים. אין מידע חיוני באייקון בלבד;
חריגה מנומקת.</span></label></li>
<li><label><input type="checkbox"><span>הסברתי בחירה בדימוי או בהיעדרו, ובמסגרות/רדיוס/שכבות.</span></label></li>
<li><label><input type="checkbox"><span>תיקנתי בעצמי סטייה במעבר בין המסכים או בדקתי חלופה ונימקתי מדוע
השארתי את התכנון, לפני בקשת סיוע.</span></label></li>
</ul>
<details>
<summary>
משוב אחרי ניסיון — ביקורת על תרחיש אחר
</summary>
<p>נניח שבשירות השאלת ספרים מופיעה פעולה כחולה ברשימה וכתומה בפרטים,
ותווית הזמינות בירוק בלבד. התיקון אינו לבחור כחול ״יפה יותר״: בדוק אם
אותה פעולה צריכה לקבל אותו תפקיד צבע ותווית. הוסף ״זמין להשאלה״ והצלב את
הניגודיות עם הרקע שלה. אם צל גדול מפריד כל שורה, בדוק אם משטח אחיד
ומסגרת עדינה מייצרים אותה הבחנה בלי עומס. <a href="#/path/entry/m02-u02/l03?anchor=language">חזור לדוגמת השפה החזותית</a> כדי
לבדוק משתנה אחד בכל פעם. אם אייקונים בתפקיד חוזר נבדלים במשקל או בגודל,
השווה אותם בתיבת גבולות זהה, בדוק איזון אופטי, שנה משתנה אחד וקרא שוב
בהקשר. בתוצר שלך מצא פער אחד לפי הצ׳קליסט, בצע תיקון ותעד מה השתפר; אם
לא מצאת פער, השווה חלופה ונמק מדוע השארת את התכנון.</p>
</details>
<p><a id="reflect" tabindex="-1"></a></p>
<h2 id="practice-רפלקציה-וצעד-הבא" tabindex="-1">רפלקציה וצעד הבא</h2>
<p>איזה כלל יישמת בשני המסכים? ציין זוג צבעים שתיקנת ואת המדידה, והחלטה
טיפוגרפית שנבדקה עם תוכן ארוך. סמן מה עשית לבד ומה בסיוע. אם יש כשל
פתוח, בחר תיקון אחד לתרגול נוסף. סימון עצמי אינו הוכחת כשירות.</p>
<p>אפשר לבקש ביקורת אחרי ניסיון: ״זה תיאור שני מסכי הדמה שלי והזוגות
שמדדתי. שאל אותי על חריגה אחת לפני שתציע תיקון״. אל תשתף מידע אישי או
ארגוני. השלב הבא M02-U03 יעסוק בפריסה גמישה ב-Figma.</p>
`},{unit:`M02-U02`,unitTitle:`טיפוגרפיה, צבע ואייקונים`,version:`0.1`,slot:`glossary`,title:`מילון קצר`,headingAnchor:`glossary-מילון-קצר`,body:`<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>מונח</th>
<th>פירוש</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Typography</td>
<td>ארגון ומראה הטקסט</td>
</tr>
<tr class="even">
<td>Text role</td>
<td>תפקיד טקסט, כגון כותרת או תווית</td>
</tr>
<tr class="odd">
<td>Weight / Line height</td>
<td>משקל גופן / גובה שורה</td>
</tr>
<tr class="even">
<td>Semantic color</td>
<td>צבע הנושא משמעות ותפקיד</td>
</tr>
<tr class="odd">
<td>Surface / Layer</td>
<td>משטח / שכבה</td>
</tr>
<tr class="even">
<td>Contrast ratio</td>
<td>יחס בהירות בין צבעים</td>
</tr>
<tr class="odd">
<td>HEX</td>
<td>ייצוג צבע בערכי RGB</td>
</tr>
<tr class="even">
<td>Stroke / Fill</td>
<td>קו מתאר / מילוי</td>
</tr>
<tr class="odd">
<td>Aspect ratio / Crop</td>
<td>יחס גובה-רוחב / חיתוך דימוי</td>
</tr>
<tr class="even">
<td>Corner radius</td>
<td>מידת עיגול הפינה</td>
</tr>
<tr class="odd">
<td>Border</td>
<td>קו גבול</td>
</tr>
</tbody>
</table>
</div>`},{unit:`M02-U03`,unitTitle:`Figma לפריסה גמישה`,version:`0.1`,slot:`start`,title:`M02-U03 — Figma לפריסה גמישה`,headingAnchor:`start-m02-u03-figma-לפריסה-גמישה`,body:`<p>בסיום היחידה תבנה מסך עריך שנשאר שימושי בשני רוחבים ובתוכן משתנה.</p>
<p>מומלץ להכיר את M02-U01; זו המלצה ולא נעילה. השתמש בקובץ Figma אישי
עריך במושב הקיים ובנתוני דמה בלבד. אם אין גישת עריכה, אפשר להתכונן
באמצעות ההמחשות, אך נדרשת חזרה לתוצר עריך לצורך ראיית ביצוע.</p>
<h2 id="start-מסלול-הלמידה" tabindex="-1">מסלול הלמידה</h2>
<ol type="1">
<li><a href="#/path/entry/m02-u03/l01">Auto Layout וקינון</a> ו<a href="#/path/entry/m02-u03/practice?anchor=a01">תרגול 1</a>.</li>
<li><a href="#/path/entry/m02-u03/l02">Hug, Fill, Fixed ו-Constraints</a> ו<a href="#/path/entry/m02-u03/practice?anchor=a02">תרגול 2</a>.</li>
<li><a href="#/path/entry/m02-u03/l03">שינוי רוחב, תוכן ארוך ו-Overflow</a> ו<a href="#/path/entry/m02-u03/practice?anchor=a03">תרגול 3</a>.</li>
</ol>
<p>בחר מקטע מקור או חלופה בעברית שמחליפה אותו בלבד; בכל מסלול קרא גם את
ההסברים והגשר המשותפים ובצע את התרגול. פתח משוב אחרי ניסיון. אין ציון,
חובת הגשה או נעילה.</p>
<p><a href="#/path/entry/m02-u03/glossary">מילון מונחים</a> · <a href="#/path/entry/m02-u03/practice?anchor=reflect">רפלקציה</a></p>
`},{unit:`M02-U03`,unitTitle:`Figma לפריסה גמישה`,version:`0.1`,slot:`l01`,title:`Auto Layout וקינון — לבנות מבנה שמגיב לתוכן`,headingAnchor:`l01-auto-layout-וקינון-לבנות-מבנה-שמגיב-לתוכן`,body:`<p>כרטיס פעילות נראה מסודר כשהנתונים קצרים. מה קורה כשנוסיף פעילות
נוספת? אם כל מרכיב עומד בפני עצמו, נצטרך להזיז ידנית כל מה שמתחתיו.
ב-Figma אפשר לתכנן את היחסים, ולא רק את המיקום.</p>
<p><strong>בסיום:</strong> תוכל לבנות רשימה עם כרטיס מקונן, להבדיל בין
כיוון הזרימה ליישור, ולהוסיף או להסיר פריט בלי לסדר את כל הרשימה
מחדש.</p>
<p><a href="#/path/entry/m02-u03/l01?anchor=nesting">המחשה: שלוש שכבות ארגון
בכרטיס פעילות</a>. שים לב למה שקורה לכרטיס השני כשגוף הראשון מתארך.
ההמחשה היא דגם מקומי של התוצאה, לא צילום של ממשק Figma.</p>
<figure id="nesting" aria-labelledby="nesting-t" tabindex="-1"><h2 id="nesting-t" tabindex="-1">רשימה, כרטיס וקבוצות ילדים</h2><div class="pair"><div class="panel"><h3>עץ השכבות</h3><pre class="tree">Activities · V
  Card · V
    Header · H
      Square · Fixed
      Title
    Info · V
      Date
      Place
    Availability
  Card · V</pre><p class="measure">V = זרימה אנכית; H = אופקית</p></div><div class="panel"><h3>דגם עריך של התוצאה</h3><div class="frame-demo card-list" id="nested-list" tabindex="-1"><div class="card"><div class="header-row"><span class="square" aria-hidden="true"></span><span class="title">סדנת צילום</span></div><div class="info"><div>יום שני · <bdi>16:00</bdi></div><div>מרכז קהילתי נחל</div><div id="nested-extra" hidden tabindex="-1">מתאים למתחילים</div></div><span class="tag mini-tag">יש מקום</span></div><div class="card"><div class="header-row"><span class="square" aria-hidden="true"></span><span class="title">סדנת גינון</span></div><div class="info"><div>יום רביעי · <bdi>18:00</bdi></div><div>גינה קהילתית</div></div><span class="tag mini-tag">יש מקום</span></div></div><div class="demo-controls"><label><input type="checkbox" id="add-info"> להוסיף שורה לכרטיס הראשון</label><button type="button" id="add-card">הוסף כרטיס</button><button type="button" id="remove-card">הסר כרטיס נוסף</button></div><p id="nest-status" class="lesson-status" role="status" tabindex="-1">2 כרטיסים ברשימה</p></div></div><figcaption>כל מסגרת מנהלת את הילדים הישירים שלה. הוספת שורה לכרטיס הראשון מאריכה את גוף הכרטיס; הרשימה דוחפת את הבא. השכבות והשמות הם המחשה מושגית, לא תצוגת לוח Figma.</figcaption></figure><h2 id="l01-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>פתח את <a href="https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma">Guide
to auto layout — Figma</a>. בחר Choose an auto layout flow והתמקד רק
בכיוון horizontal ו-vertical. אם נדרש, חזור ל-How to add auto layout.
עצור לפני grid או sizing. שאל: מה נשאר בשורה ומה צריך להופיע מתחת? אפשר
לבחור בחלופה בעברית במקום הקריאה.</p>
<h2 id="l01-החלופה-בעברית-להבין-את-המשפחה" tabindex="-1">החלופה בעברית — להבין את
המשפחה</h2>
<p>Frame הוא מסגרת שאפשר לארגן בתוכה שכבות. ב-Auto Layout המסגרת
(Parent) קובעת סידור של הילדים הישירים (Children). כל ילד יכול להיות
טקסט, צורה, או Parent נוסף. זהו קינון (Nesting).</p>
<ul>
<li><strong>Horizontal:</strong> הילדים בשורה. למשל ריבוע סימון
וכותרת.</li>
<li><strong>Vertical:</strong> הילדים בטור. למשל כותרת, תוכן
ופעולה.</li>
<li><strong>Alignment:</strong> מיקום הילדים לרוחב או לאורך השטח הזמין.
יישור לימין אינו משנה בעצמו את סדר הילדים; כיוון הזרימה אינו זהה לכיוון
הטקסט.</li>
<li><strong>Padding / Gap:</strong> חוזרים מהיחידה הקודמת — מרווח בתוך
המסגרת, ורווח בין ילדים.</li>
</ul>
<p>בנה עץ קטן: רשימת פעילויות (טור) ← כרטיס (טור) ← שורת כותרת (שורה),
גוף (טור). שורת הכותרת מכילה סימון וכותרת. הגוף מכיל מקום ומועד. אין
צורך לעטוף כל שכבה סתם; צור Frame כשיש קבוצת ילדים שהקשר ביניהם
נדרש.</p>
<h2 id="l01-גשר-ל-figma-בנה-כרטיס-מודרך" tabindex="-1">גשר ל-Figma — בנה כרטיס מודרך</h2>
<ol type="1">
<li>צור קובץ Design אישי שהגישה אליו עריכה. צור שכבות נפרדות: ריבוע
16×16, טקסט „סדנת צילום”, „יום שני · 16:00”, „מרכז קהילתי נחל”.</li>
<li>בחר את הריבוע והכותרת, הפעל Add auto layout (Shift+A), ובחר זרימה
אופקית באזור Auto layout בלוח המאפיינים. קרא למסגרת Header. הגדר gap 8.
סדר את הילדים לפי התוצאה הרצויה על הקנבס: סימון מימין לכותרת. אם הסדר
הפוך, סדר את השכבות מחדש ובדוק שוב. אין להסתמך על פקודת RTL כללית.</li>
<li>בחר את שני הטקסטים של המידע, החל Auto Layout אנכי. קרא למסגרת Info,
gap 4. בחר יישור לימין. בדוק גם שהטקסט עצמו מיושר לימין ונקרא נכון.</li>
<li>בחר Header ו-Info, הפעל Auto Layout אנכי, קרא Card, קבע padding 16
ו-gap 12. אפשר להוסיף מילוי ומסגרת עדינה להבחנה. בחר את הכרטיס כולו, לא
את הטקסט, ושכפל.</li>
<li>בחר את שני הכרטיסים והפעל Auto Layout אנכי עם gap 12. קרא למסגרת
Activities. שנה את שם הפעילות השנייה ל„סדנת גינון”. הוסף עוד כרטיס על
ידי שכפול ואז הסר אותו. בדוק שהרווחים נשמרים ושאין שטח ריק בגובה הפריט
שהוסר.</li>
</ol>
<p>המיקומים והמספרים בדוגמה נועדו להמחיש, לא לקבוע תקן. שמות ותצוגת
הפקדים עשויים להשתנות; אם אינך רואה Auto layout, בדוק שנבחר Frame או
אוסף שכבות ולא טקסט לעריכה. אין צורך ב-Grid או ביכולות מתקדמות.</p>
<h2 id="l01-עצור-ונסה" tabindex="-1">עצור ונסה</h2>
<p>אם רק שורת Header אופקית, מה יקרה כשתוסיף עוד שורת מידע תחת המועד
בתוך Info?</p>
<details>
<summary>
משוב אחרי מחשבה
</summary>
<p>Info אנכי, ולכן השורה נוספת מתחת למועד; Header נשאר שורה נפרדת. אם
הגובה של ההורה גדל, הכרטיס הבא יזוז בעקבותיו. אם התוכן חופף, בדוק את
מבנה הקינון ואת הגובה של המסגרות ולא רק את המרווח. בשיעור הבא תלמד מה
קובע את הגודל.</p>
</details>
<p>המשך ל<a href="#/path/entry/m02-u03/practice?anchor=a01">תרגול א׳</a>. זכור: כל מסגרת אחראית
לסידור הילדים הישירים שלה.</p>
<p>בשיעור הבא נבחר כיצד כל מסגרת וילד קובעים את גודלם.</p>
`},{unit:`M02-U03`,unitTitle:`Figma לפריסה גמישה`,version:`0.1`,slot:`l02`,title:`Hug, Fill, Fixed ו-Constraints — מי קובע את הגודל?`,headingAnchor:`l02-hug-fill-fixed-ו-constraints-מי-קובע-את-הגודל`,body:`<p>יצרת את מבנה הכרטיס. עכשיו שם הפעילות מתארך והמידע צריך להישאר קריא.
האם הילד קובע את גודל ההורה, או שההורה קובע את השטח לילד?</p>
<p><strong>בסיום:</strong> תוכל לבחור גודל לפי תפקיד, לחזות תוצאה של
שינוי רוחב, ולהבחין בין sizing ב-Auto Layout לבין constraints במסגרת
רגילה.</p>
<p><a href="#/path/entry/m02-u03/l02?anchor=sizing">המחשה: גודל לפי תוכן, שטח
וקיבוע</a>. שנה רוחב וטקסט בדגם. שים לב מי מתרחב עם מי.</p>
<figure id="sizing" aria-labelledby="sizing-t" tabindex="-1"><h2 id="sizing-t" tabindex="-1">Hug, Fill ו-Fixed — שלוש החלטות</h2><div class="demo-controls"><div><label for="size-width">רוחב הדגם</label><input type="range" id="size-width" min="260" max="440" step="20" value="360"> <output id="size-out" for="size-width">360px</output></div><div><label for="badge-edit">טקסט תגית</label><input type="text" id="badge-edit" value="יש מקום" maxlength="65"></div></div><div class="demo-stage"><div id="size-frame" class="frame-demo" style="width:360px" tabindex="-1"><div class="hstack"><span class="square" aria-hidden="true"></span><div class="fill"><div class="over">Fill · אזור תוכן</div><b>סדנת צילום דיגיטלית</b><div class="sub">יום שני · <bdi>16:00</bdi></div><span id="badge-preview" class="tag mini-tag" tabindex="-1">יש מקום</span></div></div></div></div><div class="rules"><span class="rule">Fixed · ריבוע 24×24</span><span class="rule">Fill · התוכן מנצל מקום זמין</span><span class="rule">Hug · תגית קצרה לפי טקסט</span></div><div class="pair"><div class="panel"><h3>טעות מכוונת: רוחב קבוע</h3><div class="mock"><div class="badfixed" aria-label="כותרת מלאה: סדנת צילום דיגיטלית למתחילים ולמשפחות">סדנת צילום דיגיטלית למתחילים ולמשפחות</div><p class="warning">טקסט נחתך</p></div></div><div class="panel"><h3>תיקון: רוחב מוגבל להורה וגובה גדל</h3><div class="mock"><div class="fill">סדנת צילום דיגיטלית למתחילים ולמשפחות</div><p class="success">הכותרת נשארת זמינה</p></div></div></div><figcaption>שינוי רוחב מדגים תלות בשטח. ריבוע שומר גודל, התוכן גמיש, תגית מתאימה לתוכן כל עוד יש שטח. קיטום בדגם התקול מסומן בכוונה. הרוחב בפועל לא עולה על שטח התצוגה.</figcaption></figure><h2 id="l02-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<ol type="1">
<li><a href="https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma">Guide
to auto layout — Figma</a> — Use hug contents, fill container, and fixed
sizing בלבד. חפש מה קובע את הרוחב בכל מצב. עצור לפני נושאים
מתקדמים.</li>
<li><a href="https://help.figma.com/hc/en-us/articles/360039957734-Apply-constraints-to-define-how-layers-resize">Apply
constraints — Figma</a> — Horizontal/Vertical constraints ו-Apply
constraints. חפש כיצד עצם נשאר מוצמד לקצה בזמן שינוי גודל Parent רגיל.
עצור לאחר הדוגמה הבסיסית. התנסה בשני המצבים בנפרד. החלופה המקומית הבאה
מכסה את שניהם.</li>
</ol>
<h2 id="l02-החלופה-בעברית-לבחור-כלל-לפי-מטרה" tabindex="-1">החלופה בעברית — לבחור כלל לפי
מטרה</h2>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>כלל</th>
<th>משמעות</th>
<th>דוגמה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Hug contents</td>
<td>גודל המסגרת מתאים לתוכן, כולל padding ו-gap</td>
<td>תגית „יש מקום” מתרחבת כשכותבים „נותרו שני מקומות”</td>
</tr>
<tr class="even">
<td>Fill container</td>
<td>ילד מנצל את השטח הזמין בכיוון שנבחר בתוך Parent מסוג Auto
Layout</td>
<td>אזור המידע מתרחב עם הכרטיס</td>
</tr>
<tr class="odd">
<td>Fixed</td>
<td>ממד נשאר לפי ערך שהוגדר</td>
<td>ריבוע סימון בגודל 24×24</td>
</tr>
</tbody>
</table>
</div><p>כל ממד נקבע בנפרד. כרטיס יכול להיות Fixed ברוחב ו-Hug בגובה; גוף
הטקסט יכול להיות Fill ברוחב וגובה מותאם לטקסט. Fill תלוי בהורה שמספק
שטח. אם ההורה מתרחב לפי הילד באותו ממד, אין בסיס יציב למילוי; בדוק איזו
מסגרת קובעת את הרוחב. אם Fill אינו זמין, בדוק את סוג ההורה, מיקום הילד
והממד — לא מדובר בתקלה שחייבים לפתור בכוח.</p>
<h2 id="l02-גשר-ניסוי-auto-layout-ב-figma" tabindex="-1">גשר — ניסוי Auto Layout
ב-Figma</h2>
<ol type="1">
<li>צור Frame עם Auto Layout אופקי, רוחב 360 קבוע, גובה Hug, padding 16
ו-gap 12. בחר את המסגרת בכל שינוי רוחב.</li>
<li>צור ריבוע סימון 24×24 Fixed, וטקסט „סדנת צילום”. הכנס אותם למסגרת.
ודא שהסימון מימין ושהטקסט נקרא כראוי.</li>
<li>הוסף שורת מידע חדשה, ובחר אותה ואת שכבת הכותרת הקיימת (לא כותרת
חדשה). הפעל Auto Layout אנכי כמו בשיעור 1 כדי ליצור מסגרת תוכן משותפת.
אם נוצרה מחוץ להורה האופקי, העבר אותה לתוכו. בדוק ב-Layers שיש בדיוק שני
ילדים ישירים בהורה האופקי: הריבוע ומסגרת התוכן, שבתוכה הכותרת מופיעה פעם
אחת ושורת המידע. מיין את הילדים לפי סדר הקריאה. בחר את מסגרת התוכן בתוך
ההורה האופקי: הגדר רוחב Fill, גובה Hug. בחר בטקסט עצמו, הגדר רוחב התואם
לשטח התוכן (Fill אם זמין), וגובה טקסט שמתאים את עצמו לשורות (Auto height
/ Text resizing לפי הממשק). ודא שאין קיטום.</li>
<li>בנה תגית בנפרד: טקסט „יש מקום”, הוסף Auto Layout עם padding אופקי 8
ואנכי 4 ו-Hug בשני הממדים; לטקסט עצמו אפשר רוחב אוטומטי. מקם בתוך אזור
המידע. שנה ל„נותרו שני מקומות”. אם היא אינה נכנסת בשטח הזמין, בדוק אותה
בשיעור השלישי.</li>
<li>לפני גרירה, רשום מה אתה מצפה שיקרה לסימון, לתגית ולתוכן. שנה את רוחב
ההורה מ-360 ל-280 ואחר כך ל-440 דרך שדה Width או ידית שינוי גודל. אל
תשתמש ב-Scale. השווה לחיזוי. נסה זמנית רוחב Fixed שאינו מתאים לאזור
הטקסט; אם המידע נחתך או חורג, החזר Fill, בדוק שוב את גובה הטקסט.</li>
</ol>
<h2 id="l02-גשר-ניסוי-constraints-בנפרד" tabindex="-1">גשר — ניסוי Constraints בנפרד</h2>
<p><a href="#/path/entry/m02-u03/l02?anchor=constraints">המחשה: עצם מוצמד במסגרת
רגילה</a>. כאן ההורה אינו Auto Layout.</p>
<figure id="constraints" aria-labelledby="constraints-t" tabindex="-1"><h2 id="constraints-t" tabindex="-1">Constraints במסגרת רגילה</h2><div class="demo-controls"><div><label for="constraint-width">רוחב ההורה</label><input type="range" id="constraint-width" min="240" max="420" step="20" value="320"> <output id="constraint-out" for="constraint-width">320px</output></div><div><label for="constraint-side">הצמדה אופקית</label><select id="constraint-side"><option value="right">Right</option><option value="left">Left</option></select></div></div><div class="demo-stage"><div id="constraint-frame" class="constraint-board" style="width:320px" tabindex="-1"><span id="constraint-dot" class="constraint-dot constraint-right" aria-hidden="true" tabindex="-1"></span></div><p class="measure" id="constraint-label" tabindex="-1">16px מהקצה הימני ו-16px מלמעלה</p></div><figcaption>שנה רוחב בלבד או החלף את צד ההצמדה. המרחק מהקצה שנבחר נשמר; אין כאן זרימה או שינוי סדר. זהו דגם מסגרת רגילה, לא Auto Layout.</figcaption></figure><ol type="1">
<li>צור Frame רגיל 320×120 (לא Auto Layout), ובתוכו מלבן 24×24 במרחק 16
מהקצה הימני והעליון. ודא שהמלבן ילד ישיר של ה-Frame.</li>
<li>בחר את המלבן והגדר באזור Constraints את ההצמדה האופקית Right והאנכית
Top. שנה רק את רוחב ה-Frame ל-400; בדוק שהמרחק מהקצה הימני נשאר 16.</li>
<li>נסה Left במקום Right וחזור לרוחב 320, ואז שנה שוב ל-400. שים לב:
הפעם המרחק מהצד השמאלי נשמר. התוצאה אינה תלויה ב-RTL.</li>
<li>החזר Right. ב-Auto Layout ילד רגיל נשלט בעיקר דרך flow, alignment
ו-sizing. אל תבחר Ignore auto layout כפתרון שגרתי.</li>
</ol>
<h2 id="l02-עצור-ונסה" tabindex="-1">עצור ונסה</h2>
<p>למה לא להגדיר Fixed לכל מה שנראה כרגע במידה הנכונה?</p>
<details>
<summary>
משוב אחרי מחשבה
</summary>
<p>גודל קבוע יכול להתאים לסימון, אך טקסט ותוכן שמשתנים עלולים לצאת
מהשטח. אם משאירים כרטיס בגובה Fixed, אפשר להסתיר שורה נוספת בלי לשים לב;
הגודל צריך לקיים את תפקיד הילד ואת גבולות ההורה. לא כל Fill רצוי: תגית
קצרה שממלאת את הכרטיס כולו עשויה לפגוע בהבחנה בין מידע לפעולה.</p>
</details>
<p>המשך ל<a href="#/path/entry/m02-u03/practice?anchor=a02">תרגול ב׳</a>. זכור: מצב גודל הוא כלל
ביחסים, לא רק מספר.</p>
<p>בשיעור הבא נבדוק את הכללים ברוחב צר ובתוכן ארוך.</p>
`},{unit:`M02-U03`,unitTitle:`Figma לפריסה גמישה`,version:`0.1`,slot:`l03`,title:`שינוי רוחב, תוכן ארוך ו-Overflow — לבדוק את התוצאה`,headingAnchor:`l03-שינוי-רוחב-תוכן-ארוך-ו-overflow-לבדוק-את-התוצאה`,body:`<p>Auto Layout אינו מבטיח שהמסך מתאים לכל רוחב. התוצאה תלויה בכללים
שבחרנו ובתוכן אמיתי. במקום להסתפק בדוגמה שנראית טוב, ננסה לשבור אותה
ולתקן.</p>
<p><strong>בסיום:</strong> תוכל לבדוק שלושה מצבי רוחב ותוכן, להבדיל בין
שבירת שורה לגלישה, ולתקן אובדן מידע בלי להקטין את הטקסט רק כדי
שייכנס.</p>
<p><a href="#/path/entry/m02-u03/l03?anchor=responsive">המחשה: רחב, צר וצר עם טקסט
ארוך</a>. נסה לשנות את הרוחב והתוכן בדגם המקומי. מה נשאר קריא? איפה
נדרשת החלטת פריסה?</p>
<figure id="responsive" aria-labelledby="responsive-t" tabindex="-1"><h2 id="responsive-t" tabindex="-1">שלושה מצבי בדיקה ודגם שניתן לערוך</h2><div class="panel"><h3>A · רחב, תוכן רגיל</h3><div class="static-wide"><div class="card"><span class="over">פעילות קהילתית</span><div class="fill" style="font-size:18px;font-weight:bold">סדנת צילום</div><div class="info"><div>יום שני · <bdi>16:00</bdi></div><div>מרכז קהילתי <bdi>Studio B</bdi></div></div><div><span class="tag">נותרו 4 מקומות</span></div><div><span class="action">פרטים</span></div></div></div></div><div class="pair"><div class="panel"><h3>B · צר, תוכן רגיל</h3><div class="static-narrow"><div class="card"><span class="over">פעילות קהילתית</span><div class="fill" style="font-size:18px;font-weight:bold">סדנת צילום</div><div class="info"><div>יום שני · <bdi>16:00</bdi></div><div>מרכז קהילתי <bdi>Studio B</bdi></div></div><div><span class="tag">נותרו 4 מקומות</span></div><div><span class="action">פרטים</span></div></div></div></div><div class="panel"><h3>C · צר, תוכן ארוך</h3><div class="static-narrow"><div class="card"><span class="over">פעילות קהילתית</span><div class="fill" style="font-size:18px;font-weight:bold">סדנת צילום דיגיטלית למתחילים ולמשפחות</div><div class="info"><div>יום שני · <bdi>16:00</bdi></div><div>מרכז קהילתי <bdi>Studio B</bdi></div></div><div><span class="tag">נותרו 4 מקומות</span></div><div><span class="action">פרטים</span></div></div></div></div></div><p class="measure">דגמים ברוחבים 640/360 ככל ששטח המסך מאפשר; אין מדובר בנקודות מעבר מחייבות.</p><div class="demo-controls"><div><label for="resp-state">מצב הדוגמה</label><select id="resp-state"><option value="A">A — רחב רגיל</option><option value="B">B — צר רגיל</option><option value="C">C — צר ארוך</option></select></div><div><label for="resp-edit">עריכת כותרת</label><input type="text" id="resp-edit" value="סדנת צילום" maxlength="150"></div><label><input type="checkbox" id="resp-bad"> הדגם התקול (קיטום מכוון)</label></div><div class="demo-stage"><div class="frame-demo" id="resp-frame" style="width:640px" tabindex="-1"><div class="card"><span class="over">פעילות קהילתית</span><b id="resp-title" tabindex="-1">סדנת צילום</b><div class="info">יום שני · <bdi>16:00</bdi><div>מרכז קהילתי <bdi>Studio B</bdi></div></div><span class="tag mini-tag">נותרו 4 מקומות</span><div><span class="action">פרטים</span></div></div></div><p class="lesson-status" id="resp-note" role="status" tabindex="-1">A · רוחב מבוקש 640px · גובה מותאם לתוכן</p></div><figcaption>שלושת המצבים שומרים אותה מטרה ומידע. החלף מצבים, ערוך את הכותרת ובדוק דגם תקול ומתוקן. בדגם המקומי מופעלת פריסת CSS; יש לבצע את בדיקת Figma בנפרד. הדגם אינו בודק נגישות אתר.</figcaption></figure><h2 id="l03-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>פתח <a href="https://help.figma.com/hc/en-us/articles/18894664907287-Create-a-responsive-card-with-auto-layout-and-constraints">Create
a responsive card with auto layout and constraints — Figma</a>. התמקד
ב-Add auto layout to album art and metadata וב-Apply minimum and maximum
dimensions ובהדגמת שינוי הרוחב. דלג על עיצוב תמונה, gradient, כפתור
ניגון והקמת component. שאל: איזה תוכן צריך מינימום שטח, ומתי הוא יכול
להתכווץ? הגובה בדוגמת המקור אינו כלל לתוכן ארוך בעברית. אם המקטע אינו
נגיש, הניסוי המקומי מחליף אותו. בשני המסלולים קרא את ההסברים המשותפים
הבאים ובצע את הבדיקה.</p>
<h2 id="l03-לשני-המסלולים-מה-נשבר-כשאין-מקום" tabindex="-1">לשני המסלולים — מה נשבר כשאין
מקום?</h2>
<ul>
<li><strong>Wrap (שבירת שורה):</strong> טקסט עובר לשורה הבאה כשהרוחב
מוגבל; גובהו צריך לאפשר את כל השורות. אפשר גם לקבוע שבירת ילדים בשורה
ב-Auto Layout כשזה נדרש, אך לא חייבים להשתמש בפיצ’ר Wrap כדי לבנות פריסה
אנכית טובה.</li>
<li><strong>Overflow (גלישה):</strong> תוכן יוצא מגבולות השטח. לפעמים
גלילה היא החלטה מתוכננת; הסתרת מידע חיוני אינה פתרון. Clip content יכול
להסתיר חלק שיוצא מה-Frame, אבל אינו מתקן אותו.</li>
<li><strong>Min/Max:</strong> גבולות ממד מתאימים לתוכן ולמטרה. אם
מינימום לילד גדול מהשטח הזמין של ההורה, הוא עלול לחרוג. ערך מרבי יכול
למנוע שורת טקסט ארוכה מדי. הם אינם נקודת מעבר כללית.</li>
<li><strong>נקודת מעבר (Breakpoint):</strong> החלטה לשנות מבנה כשאין
מקום לתוכן באופן שימושי; לא מספר קסם. ב-Figma אפשר להציג שני מצבי פריסה
או להשתנות בעזרת wrap וכללי sizing. שינוי כיוון ידני בין שני Frames אינו
הוכחה לשינוי אוטומטי.</li>
</ul>
<h2 id="l03-גשר-שלוש-בדיקות-ב-figma" tabindex="-1">גשר — שלוש בדיקות ב-Figma</h2>
<ol type="1">
<li>בנה כרטיס פעילות אנכי עם רוחב שניתן לשנות וגובה Hug. בתוך הכרטיס:
כותרת, פרטי מועד ומקום, מצב זמינות, פעולה. הגדר רוחב Fill לילדים רחבים
וגובה מותאם לתוכן. יישר את הילדים והטקסט לימין, וודא שכל שורה נקראת
נכון, גם אם יש מספרים ואנגלית.</li>
<li>עטוף שני כרטיסים ברשימה אנכית עם Padding ו-Gap מבוקרים. הגדר לרשימה
רוחב 640 ולכרטיסים Fill. זהו A. ודא שהכרטיסים אינם מתרחבים מעבר
להורה.</li>
<li>שכפל את הרשימה, וקרא לה B. שנה רק את רוחבה ל-360. בדוק אם כל הטקסטים
והפעולות נראים. אל תקטין את הגופן כדי לעבור את הבדיקה.</li>
<li>שכפל את B ל-C. החלף את הכותרת ב„סדנת אנימציה דיגיטלית למתחילים
ולמשפחות”, ואת המועד ב„יום חמישי · 18:30 · Studio B”. בדוק את סדר הטקסט
בפועל; אין להפוך אותיות או ספרות ידנית. ודא ששורות מתווספות וגובה הרשימה
גדל.</li>
<li>אם דרוש, בחר מסגרת או ילד שתומך ב-Min/Max dimensions, ונסה גבול
מינימום או מקסימום דרך הגדרות הרוחב/גובה הזמינות בלוח המאפיינים. בדוק
מול רוחב ההורה. אם השדה אינו זמין, בחן קודם את סוג השכבה וההורה; ניתן
להגיע לתוצאה בעזרת רוחב מוגדר להורה, Fill לילדים וגובה Hug. אל תאלץ
מינימום שרחב מההורה.</li>
<li>תקן כשל אחד, חזור על A–C ותעד אם השינוי פתר את הכשל בלי ליצור אחר.
בדוק גם את הסטטוס והפעולה, לא רק את הכותרת.</li>
</ol>
<h2 id="l03-עצור-ונסה" tabindex="-1">עצור ונסה</h2>
<p>ברוחב צר נראה רק חצי מהכותרת. האם להפעיל Clip content?</p>
<details>
<summary>
משוב אחרי מחשבה
</summary>
<p>לא כתיקון ראשון. בדוק אם הטקסט במצב שמאפשר שורות, את רוחבו ביחס להורה
ואת הגובה של ההורים. נסה Fill לרוחב וגובה מותאם לתוכן, או שינוי מבנה
מנומק. רק כשגלילה או קיטום מכוון מתאים למטרה, תעד אותו ובדוק איך יגיע
המשתמש למידע.</p>
</details>
<p>המשך ל<a href="#/path/entry/m02-u03/practice?anchor=a03">תרגול ג׳</a>, על מסך חדש ולא על
הדוגמה. דגם HTML עוזר להבין את הרעיון, אך מסך עריך ב-Figma ובדיקת שלושת
המצבים הם הראיה ליישום עצמאי. התאמה ב-Figma עדיין אינה בדיקת נגישות או
התנהגות אתר.</p>
`},{unit:`M02-U03`,unitTitle:`Figma לפריסה גמישה`,version:`0.1`,slot:`practice`,title:`תרגול ומשוב עצמי`,headingAnchor:`practice-תרגול-ומשוב-עצמי`,body:`<p>השתמש בקובץ Figma אישי עריך ובנתוני דמה. שמור גרסאות לפני ואחרי
תיקון. אין צורך להגיש או לקבל ציון. אם אין גישה לעריכה, <a href="#/path/entry/m02-u03/l01?anchor=nesting">דגמי ההמחשה</a> מאפשרים לתרגל חיזוי
ובחירה בינתיים; הם אינם ראיה שהצלחת לבנות תוצר ב-Figma.</p>
<p><a id="a01" tabindex="-1"></a></p>
<h2 id="practice-א-מודרך-רשימת-פעילויות-מקוננת" tabindex="-1">א׳ — מודרך: רשימת פעילויות
מקוננת</h2>
<p>תושב מחפש פעילות במרכז קהילתי. צור כרטיסי דמה: „סדנת פיסול”, יום
שלישי · 17:00, אולם רקפת; „סדנת תיפוף”, יום רביעי · 18:00, אולם נחל. בכל
כרטיס סימון מרובע ליד הכותרת ושתי שורות מידע. בנה רשימה לפי שלבי שיעור
1, עם שני Frames בתוך כרטיס וכמה כרטיסים ברשימה.</p>
<ol type="1">
<li>תן שמות לרשימה, לכרטיס, לשורת הכותרת ולמידע. בדוק את עץ השכבות.</li>
<li>הוסף לכרטיס הראשון שורת מידע „מגיל 12 ומעלה”. חזה מה יזוז. ודא שאין
חפיפה.</li>
<li>שכפל את הכרטיס השני ואז הסר את הכרטיס החדש. השווה את מרווחי
הרשימה.</li>
</ol>
<p><strong>לפני ניסיון — מה לבדוק</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>הכרטיסים ילדים של רשימה אנכית; Header ו-Info ילדים של הכרטיס.</span></label></li>
<li><label><input type="checkbox"><span>שורת הכותרת אופקית, המידע אנכי; סדר התוכן מימין וקריאות הטקסט נכונים
בפועל.</span></label></li>
<li><label><input type="checkbox"><span>הוספה והסרה משנות את הזרימה; המרווחים נשארים עקביים.</span></label></li>
<li><label><input type="checkbox"><span>השכבות עריכות ובעלות שמות מובנים.</span></label></li>
</ul>
<details>
<summary>
משוב אחרי ניסיון
</summary>
<p><a href="#/path/entry/m02-u03/l01?anchor=nesting">נסה את הדגם המקביל</a>. כאשר
מוסיפים מידע בכרטיס הראשון, התוצאה הרצויה היא שהגוף מתרחב והכרטיס הבא
יורד בלי חפיפה. אם הטקסט החדש מופיע לצד הכותרת, ייתכן שהוספת אותו
ל-Header האופקי במקום ל-Info האנכי. בדוק את עץ השכבות לפני שתשנה פקדים.
אם יש חפיפה בגובה, בדוק אם גוף או הורה קובעים גובה שלא מאפשר גדילה. תעד
מה תיקנת.</p>
</details>
<p><a id="a02" tabindex="-1"></a></p>
<h2 id="practice-ב-חלקי-חיזוי-גודל-ובדיקת-עיגון" tabindex="-1">ב׳ — חלקי: חיזוי גודל ובדיקת
עיגון</h2>
<p>המשך בכרטיסים מתרגול א׳. הוסף לכל אחד תגית זמינות „יש מקום” או „אין
מקום”. בחר את ההגדרות בעצמך; דרוש שהכותרת תוכל להתארך, שסימון יישאר קבוע
ושתגית קצרה תתאים לתוכן.</p>
<ol type="1">
<li>רשום מראש טבלה: רכיב | ממד רוחב | ממד גובה | מי קובע | מה יקרה
כשההורה קטן.</li>
<li>שנה את רוחב הרשימה מ-440 ל-280, והחלף את הזמינות ב„נותרו שני מקומות
בלבד”. בדוק מה קרה לחיזוי.</li>
<li>צור כשל מכוון בעותק: רוחב Fixed שאינו מתאים לתוכן, וכתוב מה נשבר.
תקן לפי הגודל והתפקיד.</li>
<li>בפריים רגיל נפרד, מקם צורה בפינה ימנית עליונה, הגדל את ההורה, ובדוק
הצמדה לימין ולמעלה. נסה גם הצמדת Left והשווה.</li>
</ol>
<p><strong>לפני ניסיון — מה לבדוק</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>רוחב/גובה נבחרים בנפרד לפי התפקיד; אין דרישה ל-Fill ללא הורה
מתאים.</span></label></li>
<li><label><input type="checkbox"><span>יש חיזוי והשוואה אחרי שינוי רוחב וטקסט; כשל מתועד ותיקון נבדק.</span></label></li>
<li><label><input type="checkbox"><span>דוגמת Constraints במסגרת רגילה, לא בתור תחליף ל-sizing של ילד Auto
Layout.</span></label></li>
<li><label><input type="checkbox"><span>סימון קבוע ותגית קצרה אינם מעוותים; מידע חיוני נשאר קריא.</span></label></li>
</ul>
<details>
<summary>
משוב אחרי ניסיון
</summary>
<p><a href="#/path/entry/m02-u03/l02?anchor=sizing">ראה דגם sizing</a> ו<a href="#/path/entry/m02-u03/l02?anchor=constraints">דגם constraints</a>. אם תגית
קצרה תופסת את כל השורה, ייתכן ש-Fill נבחר במקום Hug. אם תוכן רחב לא
מתכווץ, בדוק איזה ממד של ההורה קבוע, את רוחב הילד ואת הגובה המותאם של
הטקסט. בפריים רגיל, Right אמור לשמור את מרחק הקצה הימני כאשר הרוחב
משתנה. אם שינית את גודל הצורה במקום את ההורה, לא בדקת את ההצמדה. תקן את
ההגדרה ובדוק שוב.</p>
</details>
<p><a id="a03" tabindex="-1"></a></p>
<h2 id="practice-ג-עצמאי-רשימה-גמישה-בהקשר-חדש" tabindex="-1">ג׳ — עצמאי: רשימה גמישה בהקשר
חדש</h2>
<p>בתרגול העצמאי אפשר להיעזר בחומר הלימוד, בתיעוד הכלים ובכללים שכבר
ניסחת. נסה לבנות ולבדוק את התוצר בעצמך, ללא רמזים לעיצוב או פתרון מותאם
מ-AI או מהחונכת. שמור את הניסיון הראשון לפני פתיחת המשוב. אם נתקעת, אפשר
לעצור ולבקש עזרה; סמן לעצמך מה טרם הושלם ומה נעשה בסיוע. תיקון לאחר
המשוב אינו מחליף את הניסיון העצמאי. סיוע נגישות או טכני שאינו פותר את
המשימה מותר.</p>
<p>תושבת בוחרת פעילות לחופשת בית הספר לפי מקום, מועד וזמינות ורוצה לפתוח
פרטים. בנה מסך רשימה חדש, לא עותק של הכרטיס המודרך.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>פעילות</th>
<th>מועד</th>
<th>מקום</th>
<th>מצב</th>
<th>פעולה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>תיאטרון בובות</td>
<td>ראשון · 10:30</td>
<td>בית התרבות</td>
<td>נותרו 3 מקומות</td>
<td>פרטים</td>
</tr>
<tr class="even">
<td>מדע בגינה</td>
<td>שני · 09:00</td>
<td>גינת השכונה</td>
<td>אין מקום</td>
<td>פרטים</td>
</tr>
<tr class="odd">
<td>קצב וכלי הקשה</td>
<td>שלישי · 12:30</td>
<td>Studio A</td>
<td>נותר מקום אחד</td>
<td>פרטים</td>
</tr>
</tbody>
</table>
</div><p>בנה מסך עריך עם כותרת ומידע קריא. תכנן יחסי Parent/Child, sizing
ומרווחים לפי המשימה. לא נדרש עיצוב יחיד. בדוק שלושה מצבים באותו הורה
עריך, או בעותקים השומרים על אותם יחסי הורה/ילד וכללי sizing:</p>
<ul>
<li>A — רוחב רחב, תוכן רגיל.</li>
<li>B — רוחב צר, אותו תוכן.</li>
<li>C — אותו רוחב צר, החלף את אחת הכותרות ב„סדנת מדע וניסויים בגינה
לילדים ולמשפחות לקראת החופש”, ואת המקום ב„מרכז קהילתי Studio B · קומה
2”.</li>
</ul>
<p>מ-A ל-B שנה רק את רוחב ההורה עם אותם נתונים; מ-B ל-C ערוך רק את התוכן
המצוין. צפה בתגובת הילדים לכללים ובדוק עריכות לפני כל התאמה ידנית. אל
תסדר מחדש קואורדינטות של כל פריט בכל מצב. אם שינוי מבנה מכוון בנקודת
מעבר נדרש, תעד בנפרד מדוע, והראה שגם המבנה החלופי מגיב לשינוי רוחב ותוכן
בתוך הגרסה שלו; אל תציג מעבר ידני כאוטומטי.</p>
<p>אפשר לבחור 640 ו-360 יחידות לצורך הבדיקה; אלה ערכי הדגמה, לא תקן. תעד
את הרוחבים שבחרת. בדוק כל מצב בפועל ושמור Before/After של תיקון אחד
לפחות. אם אין פער נראה, בדוק גם שינוי זמני של הגדרה אחת ותעד מדוע החזרת
אותה.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<colgroup>
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
</colgroup>
<thead>
<tr class="header">
<th>מצב</th>
<th>רוחב שנבדק</th>
<th>מה בדקתי</th>
<th>תצפית (חפיפה/קיטום/תקין)</th>
<th>תיקון ובדיקה נוספת</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>A</td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr class="even">
<td>B</td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr class="odd">
<td>C</td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
</tbody>
</table>
</div><p><strong>לפני ניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>יש מסך עריך עם שלושה פריטים, שמות מסגרות ויחסי קינון ברורים.</span></label></li>
<li><label><input type="checkbox"><span>שיניתי רוחב בהורה עריך והחלפתי תוכן; ראיתי כיצד הילדים מגיבים
לכללים, לא סידרתי מחדש כל פריט כדי לייצר שלוש תמונות. שינוי מבנה ידני
מכוון, אם נדרש, תועד ונבדק בנפרד.</span></label></li>
<li><label><input type="checkbox"><span>אין חפיפה או קיטום לא מתוכנן; תוכן מעורב, סטטוס ופעולה קריאים.</span></label></li>
<li><label><input type="checkbox"><span>החלטות sizing נומקו; תיקון אחד נבדק מחדש בלי לפגוע במצבים
אחרים.</span></label></li>
<li><label><input type="checkbox"><span>התוצאה עצמאית; נשמרה הבחנה בין מה שבוצע לבד לבין מה שבוצע
בסיוע.</span></label></li>
</ul>
<details>
<summary>
משוב אחרי ניסיון — בדיקה על דוגמה אחרת
</summary>
<p><a href="#/path/entry/m02-u03/l03?anchor=responsive">בדוק את דגם הגמישות של
סדנת צילום</a>. בדגם התקול הכותרת נשארת בשורה ברוחב קבוע והמשך המידע
מוסתר. בדגם המתוקן רוחב התוכן מוגבל לשטח ההורה וגובהו יכול לגדול. אם
אצלך מופיע אותו סוג פער, בחר שכבת טקסט, בדוק את ההורה ואת גובה הטקסט,
תקן — ואז בדוק מחדש A, B ו-C. אם הפער דווקא בעומס הפעולות, בדוק מבנה
וזרימה. אין כאן פתרון למסך החופשה שלך.</p>
</details>
<p><a id="reflect" tabindex="-1"></a></p>
<h2 id="practice-רפלקציה" tabindex="-1">רפלקציה</h2>
<p>מה גילית שלא היה אפשר לראות ברוחב הרחב? מהו הילד שקובע את גודלו ומהו
הילד שתלוי בהורה? כתוב תיקון אחד והראיה שהוא עובד. אם נדרש סיוע, אפשר
לאחר ניסיון לבקש מהחונכת או מ-AI לבחון נימוק או להציע בדיקה אחת — בלי
לשתף מידע אישי או ארגוני. אין צורך להגיש. ב-M02-U04 תנתח כללים במקור
פתוח ותיישם אותם בעיצוב אחר.</p>
`},{unit:`M02-U03`,unitTitle:`Figma לפריסה גמישה`,version:`0.1`,slot:`glossary`,title:`מילון קצר`,headingAnchor:`glossary-מילון-קצר`,body:`<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>מונח</th>
<th>פירוש</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Auto Layout</td>
<td>פריסה אוטומטית לפי יחסי הילדים</td>
</tr>
<tr class="even">
<td>Parent / Child</td>
<td>מסגרת הורה / שכבה ילד ישיר</td>
</tr>
<tr class="odd">
<td>Nesting</td>
<td>קינון מסגרות</td>
</tr>
<tr class="even">
<td>Flow / Alignment</td>
<td>כיוון זרימה / יישור</td>
</tr>
<tr class="odd">
<td>Hug / Fill / Fixed</td>
<td>גודל לפי תוכן / מילוי שטח / גודל קבוע</td>
</tr>
<tr class="even">
<td>Constraints</td>
<td>הצמדה ביחס למסגרת רגילה</td>
</tr>
<tr class="odd">
<td>Wrap / Overflow</td>
<td>מעבר שורה / גלישה</td>
</tr>
<tr class="even">
<td>Min / Max</td>
<td>גבולות ממד</td>
</tr>
<tr class="odd">
<td>Breakpoint</td>
<td>נקודת שינוי מבנה לפי צורך</td>
</tr>
</tbody>
</table>
</div>`},{unit:`M02-U04`,unitTitle:`Reverse Engineering והעברת ידע`,version:`0.1`,slot:`start`,title:`M02-U04 — Reverse Engineering והעברת ידע`,headingAnchor:`start-m02-u04-reverse-engineering-והעברת-ידע`,body:`<p>בסיום היחידה תפרק ותשחזר פריסת תוכן ממקור מורשה, ותיישם לפחות ארבעה
כללים על מסך אחר.</p>
<p>מומלץ להכיר את M02-U02 ו-M02-U03; זו המלצה ולא נעילה. השתמש בקובץ
Figma אישי עריך במושב הקיים ובנתוני דמה בלבד. אם אין גישת עריכה, אפשר
להתכונן באמצעות ההמחשות, אך נדרשת חזרה לתוצר עריך לצורך ראיית ביצוע.</p>
<h2 id="start-מסלול-הלמידה" tabindex="-1">מסלול הלמידה</h2>
<ol type="1">
<li><a href="#/path/entry/m02-u04/l01">פירוק מסך והסקת כללים</a> ו<a href="#/path/entry/m02-u04/practice?anchor=a01">תרגול 1</a>.</li>
<li><a href="#/path/entry/m02-u04/l02">שחזור מדויק וביקורת</a> ו<a href="#/path/entry/m02-u04/practice?anchor=a02">תרגול 2</a>.</li>
<li><a href="#/path/entry/m02-u04/l03">העברת ידע לעיצוב עצמאי</a> ו<a href="#/path/entry/m02-u04/practice?anchor=a03">תרגול 3</a>.</li>
</ol>
<p>בשיעורים 1–2 בחר מקור תצפית אחד: הדוגמה הציבורית המורשית או החלופה
המקורית. בשני המסלולים קרא את שיטת ההתבוננות, קריטריוני השחזור והגשר
המשותפים, ובצע את התרגול. שיעור 3 הוא מקומי. פתח משוב אחרי ניסיון. אין
ציון, חובת הגשה או נעילה.</p>
<p><a href="#/path/entry/m02-u04/glossary">מילון מונחים</a> · <a href="#/path/entry/m02-u04/practice?anchor=reflect">רפלקציה</a></p>
`},{unit:`M02-U04`,unitTitle:`Reverse Engineering והעברת ידע`,version:`0.1`,slot:`l01`,title:`Reverse Engineering — לפרק מסך כדי להבין כללים`,headingAnchor:`l01-reverse-engineering-לפרק-מסך-כדי-להבין-כללים`,body:`<p>מעצב מקצועי יכול ללמוד ממסך קיים בלי להעתיק את המוצר. ננסה להבין אילו
החלטות הופכות מידע לקל לקריאה, ונבדוק אם אפשר להעביר את העקרונות להקשר
חדש.</p>
<p><strong>בסיום:</strong> תוכל להבחין בין תצפית להשערה, למדוד יחסים
חזותיים ולנסח לפחות ארבעה כללים אפשריים עם ראיה.</p>
<p><a href="#/path/entry/m02-u04/l01?anchor=analysis">המחשה מודרכת: שכבת מדידה על
כרטיס ספרייה דמיוני</a>. כרטיס זה אינו המקור לתרגיל. הסתכל על קצה הכותרת
וקצה התיאור: מה אפשר למדוד? מה לא ניתן לדעת רק מהתמונה?</p>
<figure id="analysis" aria-labelledby="analysis-t" tabindex="-1"><h2 id="analysis-t" tabindex="-1">מדידה על כרטיס דמה נפרד</h2><div class="pair"><div class="panel"><h3>כרטיס המקור הדמיוני</h3><div class="mock"><p class="over">ספרייה קהילתית</p><p class="head">פגישת היכרות</p><p><b>יום שני · <bdi>16:00</bdi></b></p><p class="sub">חדר קריאה 2</p><div style="margin-top:16px"><span class="action">שמירת תור</span></div></div></div><div class="panel"><h3>שכבת קווי עזר</h3><div class="mock analysis-guides"><p class="over">ספרייה קהילתית</p><p class="head">פגישת היכרות</p><p><b>יום שני · <bdi>16:00</bdi></b></p><p class="sub">חדר קריאה 2</p><div class="measurement-gap" style="margin-top:16px"><span class="action">שמירת תור</span></div></div></div></div><div class="rules"><span class="rule">תצפית · קצה משותף</span><span class="rule">כלל משוער · יישור וקיבוץ</span><span class="rule">ראיה · קווי העזר</span><span class="rule">מגבלה · מסך יחיד</span></div><figcaption>הקו הכחול המקווקו לצד הקצה המשותף והסימון האנכי של 16 היחידות לפני הפעולה אינם מזיזים את התוכן; מרחק נמדד בין גבולות. האיור מסביר את השיטה על דוגמה אחרת, ואינו מספק את ניתוח המקור הנבחר.</figcaption></figure><h2 id="l01-ללמוד-מהמקור-התבוננות-בפועל" tabindex="-1">ללמוד מהמקור — התבוננות בפועל</h2>
<p>פתח את <a href="https://design-system.service.gov.uk/patterns/check-answers/">GOV.UK
— Check answers</a>, ובחר Open this example in a new tab, או היכנס ל<a href="https://design-system.service.gov.uk/patterns/check-answers/default/">דוגמה
המדויקת</a>. התבונן <strong>רק באזור התוכן</strong> של מסך בדיקת תשובות:
כותרת, קבוצות מידע, שורות ערך ופעולה, ופעולה מסכמת. אל תנתח
header/footer או מותג, ואל תפתח HTML/CSS או כלי מפתחים כדי למצוא את
הערכים לפני ניסיון.</p>
<p>זהו מקור ציבורי פתוח שנבחר לתרגיל: דף הדוגמה נושא הודעת Open
Government Licence v3.0 למעט חריגים; קוד מערכת העיצוב פתוח MIT. איננו
משכפלים את האתר, הלוגו, הגופן או נתוני הדוגמה. התרגיל הוא פרטי ותחום
לפריסת תוכן.</p>
<p>אם הדוגמה לא נפתחת בקלות או אין גישה, השתמש רק ב<a href="#/path/entry/m02-u04/l01?anchor=licensed-fixture">מסך המקורי המורשה — בדיקת
פרטי השתתפות</a> במקום המקור. הוא מסך בדיוני שנוצר כאן, עם היתר מפורש
לשחזור לימודי. אל תעבוד על שניהם. שמור אותו מקור לשני השיעורים הראשונים.
אין צורך בתשלום או בהרשמה למקור. בכל בחירה קרא את השיטה המשותפת
הבאה.</p>
<figure id="licensed-fixture" aria-labelledby="licensed-fixture-t" tabindex="-1"><h2 id="licensed-fixture-t" tabindex="-1">חלופה מקורית מורשית — בדיקת פרטי השתתפות</h2><div class="license"><b>היתר לימודי מפורש:</b> הדוגמה והטקסט הבדיוני נוצרו עבור Design Academy. מותר לצפות בהם ולשחזר את אזור התוכן לצורך התרגול האישי, להשוות ולשנות. אין כאן נכסים, לוגו או נתונים של צד שלישי. מותר להציג את השחזור לחונכת באופן פרטי; אין צורך בפרסום.</div><div class="fixture"><p class="over">מרכז פעילות דמיוני</p><p class="head">בדיקת פרטי השתתפות</p><p>לפני אישור, בדקו שהפרטים מתאימים לבקשה.</p><h3>הפעילות</h3><div class="summary-row"><b>שם הפעילות</b><span>סדנת אריגה על נול קטן</span><span class="linklike">עריכה</span></div><div class="summary-row"><b>מועד</b><span>שלישי · <bdi>15:30</bdi></span><span class="linklike">עריכה</span></div><div class="summary-row"><b>מקום</b><span>סטודיו שכונתי, חדר תכלת</span><span class="linklike">עריכה</span></div><h3>פרטי הבקשה</h3><div class="summary-row"><b>משתתפים</b><span>שני מבוגרים</span><span class="linklike">עריכה</span></div><div class="summary-row"><b>אופן הגעה</b><span>ברגל</span><span class="linklike">עריכה</span></div><div class="summary-row"><b>ציוד</b><span>ערכת אריגה בהשאלה</span><span class="linklike">עריכה</span></div><h3>אישור הפרטים</h3><p>אפשר לעדכן את הפרטים לפני אישור.</p><div style="margin-top:14px"><span class="action">אישור והמשך</span></div></div><figcaption>זהו מקור עצמאי מורשה לתרגיל, לא צילום של GOV.UK ולא שחזור של מוצר קיים. השתמש בו רק אם המקור הרשמי אינו זמין. מדוד בעצמך והתבונן באותו רוחב בשני השלבים. אין כאן כללים מסומנים או פתרון.</figcaption></figure><h2 id="l01-לשני-המקורות-שיטת-ההתבוננות" tabindex="-1">לשני המקורות — שיטת ההתבוננות</h2>
<p>Reverse Engineering עיצובי הוא פירוק של תוצר נצפה כדי להציע כללים
שאפשר לבחון. זהו לא גילוי ודאי של הכוונות או הקוד של המעצב.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>שלב</th>
<th>דוגמה נפרדת: כרטיס ספרייה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>תצפית</td>
<td>כותרת ופרטי זמן מתחילים באותו קצה</td>
</tr>
<tr class="even">
<td>השערת כלל</td>
<td>קצה משותף עוזר לסרוק מידע קשור</td>
</tr>
<tr class="odd">
<td>ראיה</td>
<td>סמן קו עזר; מדוד את מיקום שני הקצוות ביחס למסגרת</td>
</tr>
<tr class="even">
<td>ביטחון וחריגה</td>
<td>גבוה לגבי המיקום הנראה; לא ידוע אם זה כלל בכל המערכת</td>
</tr>
</tbody>
</table>
</div><p>כדי למדוד מרווח, בחר שתי קצוות נראות וסמן את המרחק ביניהן. כדי לבחון
היררכיה, השווה גודל, משקל ומיקום. כדי לזהות קיבוץ, השווה מרווח בתוך
קבוצה ומרווח בין קבוצות. אין צורך לנחש ערך „אמיתי” של token: אפשר לציין
אומדן וטווח. בדיקה חזותית מעלה השערה על שימושיות; היא אינה מחקר
משתמשים.</p>
<h2 id="l01-גשר-לפני-שמתחילים" tabindex="-1">גשר — לפני שמתחילים</h2>
<p>קבע רוחב תצוגה אחד וחזור אליו בבדיקה. אפשר להשתמש בקווים ובמלבנים
שקופים על שכבת עבודה פרטית ב-Figma או לסמן על נייר. אם בחרת במקור
הציבורי, תעד שם וקישור; אין להעלות צילום שלו לריפו. אם משתמשים בחומר
ברישיון מעבר להתבוננות, יש לשמור ייחוס והודעות רישיון רלוונטיות; אין
לטעון לבעלות עליו.</p>
<h2 id="l01-עצור-ונסה" tabindex="-1">עצור ונסה</h2>
<p>אם בשתי שורות המרווח נראה דומה, האם זה מוכיח שמערכת העיצוב משתמשת
באותו token?</p>
<details>
<summary>
משוב אחרי מחשבה
</summary>
<p>לא. אפשר לתעד דמיון ולהציע שימוש במרווח עקבי; דרך צילום בלבד אי אפשר
לזהות בהכרח את הטוקן, תלות במידע או כלל של המערכת כולה. ציין את הרוחב
שבו צפית ואת אי-הוודאות.</p>
</details>
<p>המשך ל<a href="#/path/entry/m02-u04/practice?anchor=a01">תרגול א׳</a> עם טבלת תצפיות ריקה. אל
תפתח את דוגמת המשוב לפני ניסיון.</p>
<p>בשיעור הבא נבדוק את הכללים שהסקנו באמצעות שחזור.</p>
`},{unit:`M02-U04`,unitTitle:`Reverse Engineering והעברת ידע`,version:`0.1`,slot:`l02`,title:`שחזור מדויק וביקורת — לבדוק את ההשערות דרך בנייה`,headingAnchor:`l02-שחזור-מדויק-וביקורת-לבדוק-את-ההשערות-דרך-בנייה`,body:`<p>אחרי שמזהים כללים, קל לחשוב שהבנו אותם. רק כאשר בונים מחדש ומנסים
להשוות, מתגלים פערים: כותרת דומה אבל קבוצות צפופות מדי, או קווים מיושרים
אך פעולות בולטות מדי.</p>
<p><strong>בסיום:</strong> תוכל ליצור שחזור עריך של אזור תוכן מורשה,
להשוות לפי ארבעה כללים שניסחת, לתקן אי-התאמה ולהסביר סטייה מכוונת.</p>
<p><a href="#/path/entry/m02-u04/l02?anchor=reconstruction">המחשה: שלושה כרטיסי
תור לספרייה — מקור בדיוני, ניסיון ותיקון</a>. זו הדגמה נפרדת ולא פתרון
של המקור שבחרת.</p>
<figure id="reconstruction" aria-labelledby="reconstruction-t" tabindex="-1"><h2 id="reconstruction-t" tabindex="-1">מקור דמה, ניסיון ותיקון</h2><div class="trio"><div class="panel"><h3>מקור הדגמה</h3><div class="mock"><p class="over">ספרייה קהילתית</p><p class="head">פגישת היכרות</p><p><b>יום שני · <bdi>16:00</bdi></b></p><p class="sub">חדר קריאה 2</p><div style="margin-top:16px"><span class="action">שמירת תור</span></div></div></div><div class="panel"><h3>ניסיון: קצוות ומרווחים לא תואמים</h3><div class="mock"><p class="over">ספרייה קהילתית</p><p class="head" style="text-align:center">פגישת היכרות</p><p style="margin-right:12px"><b>יום שני · <bdi>16:00</bdi></b></p><p class="sub" style="margin:22px 0 3px">חדר קריאה 2</p><div><span class="action">שמירת תור</span></div></div></div><div class="panel"><h3>תיקון: קצה וקבוצות</h3><div class="mock"><p class="over">ספרייה קהילתית</p><p class="head">פגישת היכרות</p><p><b>יום שני · <bdi>16:00</bdi></b></p><p class="sub">חדר קריאה 2</p><div style="margin-top:16px"><span class="action">שמירת תור</span></div></div></div></div><figcaption>אותו תוכן בשלוש תצוגות. הניסיון מפצל את הקצוות ומרחיק את המקום מהזמן; התיקון משיב קשר ואחידות. זו המחשה של ביקורת לפי ראיה, לא הפתרון לתרגיל המקור.</figcaption></figure><h2 id="l02-לחזור-למקור-לא-לקרוא-שיעור-נוסף" tabindex="-1">לחזור למקור, לא לקרוא שיעור
נוסף</h2>
<p>השתמש באותו מקור משיעור 1: <a href="https://design-system.service.gov.uk/patterns/check-answers/default/">דוגמת
Check answers</a> או <a href="#/path/entry/m02-u04/l01?anchor=licensed-fixture">החלופה המורשית</a>. שמור
את אותו רוחב צפייה שרשמת. התבונן באזור התוכן בלבד, לפני ואחרי הבנייה.
אין להשתמש בקוד האתר, צילום שהודבק כשכבת השחזור, תוסף שממיר אתר לעיצוב,
או AI שיוצר את השחזור במקומך. בשתי האפשרויות קרא את קריטריוני הדיוק
והגשר הבאים.</p>
<h2 id="l02-לשני-המקורות-מה-נחשב-דיוק" tabindex="-1">לשני המקורות — מה נחשב דיוק?</h2>
<p>הדיוק הוא ביחסים שאפשר לבחון:</p>
<ul>
<li><strong>היררכיה:</strong> מהו המידע הראשי, ואילו גדלים ומשקלים
יחסיים מבדילים אותו?</li>
<li><strong>יישור וגריד:</strong> האם קצוות מרכזיים נפגשים גם כשערכים
שונים באורכם?</li>
<li><strong>קצב ריווח:</strong> האם קשרים דומים מקבלים מרווחים דומים?
האם חלוקה לקבוצות ניכרת?</li>
<li><strong>עקביות:</strong> האם רכיבים בתפקיד זהה מקבלים טיפול
דומה?</li>
</ul>
<p>דיוק אינו שווה זהות פיקסל-לפיקסל. כאן משחזרים פריסה מורשית, לא את
המותג. השתמש בגופן חופשי רגיל ובנתוני דמה חדשים בעלי אורכים דומים.
מכיוון שהחלפת תוכן וגופן משפיעה על מדידה, הסבר סטייה ולא „הכרח” את התוכן
להיכנס.</p>
<h2 id="l02-גשר-תהליך-עבודה" tabindex="-1">גשר — תהליך עבודה</h2>
<ol type="1">
<li>ב-Figma צור Frame ברוחב התצפית, בחר את הכותרות, הקבוצות, השורות
והפעולות שזיהית, ורק אז בנה. שמור שכבות עריכות ושמות לפי תפקיד. אם
הדוגמה באנגלית, אפשר לבנות את השחזור באותו כיוון כדי לבחון את היחסים; אם
החלופה בעברית, שמור RTL. את מסך ההעברה הבא בנה בעברית.</li>
<li>השתמש בטבלת הכללים שלך. בחר ערכים משוערים שמייצרים את אותם יחסים. אל
תחליף את היעד בעיצוב חדש בשלב זה.</li>
<li>שמור עותק Before. השווה ליד המקור או בעזרת קווי מדידה על שכבה פרטית
נפרדת (Overlay). יישר את מסגרות ההשוואה לרוחב זהה, לא תוך מתיחה. בדוק
ארבעה כללים בפועל, למשל קצוות, יחס גדלים, מרווחים בין קבוצות וטיפול
בפעולה.</li>
<li>תקן לפחות פער אחד שמצאת ושמור After. תעד מה היה שונה, מה תיקנת ומה
השארת במכוון. אם לא מצאת פער, שנה תכונה אחת באופן ניסויי, השווה והסבר
למה החזרת אותה או אימצת אותה.</li>
</ol>
<h2 id="l02-עצור-ונסה" tabindex="-1">עצור ונסה</h2>
<p>במקור ובשחזור הכותרת באותו גודל, אך הערכים בשורות קצרים אצלך. האם זו
בהכרח טעות?</p>
<details>
<summary>
משוב אחרי מחשבה
</summary>
<p>לא בהכרח. אם החלפת נתונים אישיים או תוכן מקור בדמה, אורכי השורות
עשויים להשתנות בכוונה. בדוק שהטיפול ביחסי גודל, סדר וקצוות נשמר, ותעד את
ההחלפה. לעומת זאת, אם פעולות באותו תפקיד מיושרות במקור ובשחזור כל פעולה
מתחילה במקום מקרי, יש פער שאפשר לתקן.</p>
</details>
<p>המשך ל<a href="#/path/entry/m02-u04/practice?anchor=a02">תרגול ב׳</a>. זכור: השחזור נועד לבחון
את הכללים שהסקת, לא לקבל ציון על העתקה.</p>
<p>בשיעור הבא נשתמש בכללים כדי לפתור משימה אחרת.</p>
`},{unit:`M02-U04`,unitTitle:`Reverse Engineering והעברת ידע`,version:`0.1`,slot:`l03`,title:`העברת ידע — לעצב פתרון עצמאי, לא לשכפל תבנית`,headingAnchor:`l03-העברת-ידע-לעצב-פתרון-עצמאי-לא-לשכפל-תבנית`,body:`<p>אם הבנת עיקרון, הוא אמור לעזור לך גם כשמשימת המשתמש משתנה. נניח שבמסך
אחד משתמש צריך לוודא פרטים לפני שליחה, ובמסך אחר הוא צריך להבין החלטה
שכבר התקבלה. אלה מטרות שונות; אין סיבה שהפריסות יהיו זהות.</p>
<p><strong>בסיום:</strong> תוכל להחיל לפחות ארבעה כללים שניסחת על מסך
אחר, להבחין בין מה לשמר למה לשנות, ולבדוק את העיצוב לפי המשימה
החדשה.</p>
<h2 id="l03-לומדים-מקומית-ללא-מקור-חיצוני-חדש" tabindex="-1">לומדים מקומית — ללא מקור
חיצוני חדש</h2>
<p>בשלב זה אין קריאה נוספת או חזרה על דוגמת GOV.UK. פתח רק את טבלת
הכללים האישית שלך מתרגול א׳. כתוב מהו הצורך שהכלל עשוי לשרת, לא רק איך
הוא נראה. אל תפתח עדיין את דוגמת המשוב.</p>
<ul>
<li><strong>עיקרון שניתן להעברה:</strong> החלטה המשרתת מטרה חוזרת, כגון
הפחתת מאמץ בסריקה.</li>
<li><strong>פרט תלוי הקשר:</strong> החלטת מראה או מבנה שמשרתת תוכן, שפה,
מותג או פעולה מסוימת.</li>
<li><strong>העברה (Transfer):</strong> שימוש בעיקרון כדי לקבל החלטות
חדשות, לא החלפת מלל וצבע בתבנית ישנה.</li>
</ul>
<h2 id="l03-גשר-לבנות-מסך-חדש" tabindex="-1">גשר — לבנות מסך חדש</h2>
<p>התחל ממטרת המשתמש ומהנתונים בתרגיל ג׳. בחר מה יופיע ראשון, מה צריך
להיות קרוב, איזו פעולה נדרשת, ואילו כללים מהתצפית ישימים. אין צורך
להכריח כלל שלא מתאים להקשר; בחר לפחות ארבעה כללים שתוכל ליישם בפועל
ולהסביר.</p>
<p>בנה מסך עריך ב-Figma ב-RTL. השתמש במה שלמדת על קריאות, ניגודיות
ופריסה גמישה. בדוק רוחב נוסף ותוכן ארוך, ומדוד ניגודיות של טקסט ורכיב
נחוץ לפי U02. אם אין לך גישת עריכה, אפשר לתכנן את ההחלטות זמנית, אבל זה
אינו תחליף לתוצר עריך ולבדיקה בפועל.</p>
<h2 id="l03-עצור-ונסה" tabindex="-1">עצור ונסה</h2>
<p>מה ההבדל בין נימוק „עשיתי כך כי ראיתי את זה במקור” לבין נימוק שמראה
הבנה? הצע נימוק במילים שלך, לאחר מכן המשך לתרגול.</p>
<p>המשך ל<a href="#/path/entry/m02-u04/practice?anchor=a03">תרגול ג׳</a>. אל תבקש פתרון מ-AI או
מהחונכת לפני הניסיון העצמאי. אחרי התרגיל, פתח את דוגמת המשוב הסגורה,
השווה לקריטריונים ותקן. את המחשת ההעברה הנפרדת תמצא בתוך המשוב הסגור של
התרגול.</p>
<p>זכור: תוצר שנראה כמו המקור אינו מוכיח הבנה. תוצר אחר עם כללים
שמותאמים למטרתו, ראיות ונימוק — הוא עדות שימושית יותר להעברה.</p>
`},{unit:`M02-U04`,unitTitle:`Reverse Engineering והעברת ידע`,version:`0.1`,slot:`practice`,title:`תרגול ומשוב עצמי`,headingAnchor:`practice-תרגול-ומשוב-עצמי`,body:`<p>עבוד על חומר פתוח או מקורי מורשה בלבד. את התוצר העריך, קווי ההשוואה
והמסכים הפרטיים שמור לעצמך. אין להעלות צילומי מקור, קוד מקור, מותגים,
תוצרים אישיים או נתונים מזהים לריפו. אין חובה להגיש או לקבל ציון.</p>
<p><a id="a01" tabindex="-1"></a></p>
<h2 id="practice-א-מודרך-לפרק-מקור-מורשה" tabindex="-1">א׳ — מודרך: לפרק מקור מורשה</h2>
<p>בחר פעם אחת: <a href="https://design-system.service.gov.uk/patterns/check-answers/default/">GOV.UK
Check answers — הדוגמה המדויקת</a> (אזור התוכן בלבד) או, אם אינה זמינה,
<a href="#/path/entry/m02-u04/l01?anchor=licensed-fixture">החלופה המקורית
המורשית</a>. תעד שם, מקור ורוחב צפייה. אל תפתח קוד או פתרון לפני
ניסיון.</p>
<ol type="1">
<li>צייר קווי עזר לקצוות, סמן קבוצות מידע והערך מרווחים יחסיים. השתמש
בשיטת הדוגמה המודרכת של שיעור 1, לא בתוכן שלה.</li>
<li>מלא לפחות ארבע שורות עם תצפיות שונות. כלל משוער צריך להישען על מה
שנראה, לא על ניחוש של כוונה או token.</li>
<li>לכל שורה בחר ראיה: זוג קצוות/יחס/מרחק/דפוס חוזר. רשום אומדן אם
מתאים, ביטחון וחריגה אפשרית.</li>
</ol>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<colgroup>
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
<col style="width: 20%">
</colgroup>
<thead>
<tr class="header">
<th>תצפית</th>
<th>כלל משוער</th>
<th>ראיה/מיקום</th>
<th>ערך משוער (אם רלוונטי)</th>
<th>ביטחון/חריגה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr class="even">
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr class="odd">
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr class="even">
<td></td>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
</tbody>
</table>
</div><p><strong>לפני ניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>נבחר מקור אחד מורשה, אזור תוכן ורוחב קבוע.</span></label></li>
<li><label><input type="checkbox"><span>ארבעה כללים שונים לפחות, עם תצפית, ראיה והסתייגות.</span></label></li>
<li><label><input type="checkbox"><span>לא הצגתי אומדן כטוקן מוכח או השערת שימושיות כעובדה.</span></label></li>
</ul>
<details>
<summary>
משוב אחרי ניסיון
</summary>
<p><a href="#/path/entry/m02-u04/l01?anchor=analysis">השווה לשכבת המדידה על כרטיס
הספרייה הדמיוני</a>. אם רשמת „הם משתמשים ב-16”, חסר מיקום וראיה. נסח
למשל „בדוגמה המודרכת מרחק בין קצוות נראה דומה בשתי שורות, ולכן כלל אפשרי
הוא מרווח חוזר; נמדד ברוחב אחד”. אם כתבת „המסך נגיש”, זה אינו דבר שניתן
להסיק מפריסה יחידה. החלף זאת בתצפית שאפשר לבדוק.</p>
</details>
<p><a id="a02" tabindex="-1"></a></p>
<h2 id="practice-ב-חלקי-לשחזר-ולתקן" tabindex="-1">ב׳ — חלקי: לשחזר ולתקן</h2>
<p>השתמש במקור ובטבלה מתרגול א׳. צור Frame עריך ברוחב התצפית. שחזר את
אזור התוכן בלבד; אין צורך בעיצוב המעטפת. השתמש בנתוני דמה חדשים באורכים
דומים ובגופן רגיל חופשי. שמור את כיוון המקור. אל תשתמש בצילומים כשכבת
פתרון או בקוד האתר. השווה מול המקור באותו רוחב בעזרת קווים או מדידה.
שמור שתי גרסאות.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>כלל מהטבלה</th>
<th>ראיה בהשוואה</th>
<th>פער/סטייה מכוונת</th>
<th>תיקון ובדיקה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr class="even">
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr class="odd">
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr class="even">
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
</tbody>
</table>
</div><p><strong>לפני ניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>שחזור עריך, מבנה תוכן בלבד, ללא העתקת branding, גופן או נתוני
מקור.</span></label></li>
<li><label><input type="checkbox"><span>ארבעה כללים נבדקו מול המקור ברוחב זהה.</span></label></li>
<li><label><input type="checkbox"><span>תוקן פער מבוסס אחד לפחות, או נבדקה ונומקה חלופה זמנית שלא
שיפרה.</span></label></li>
<li><label><input type="checkbox"><span>סטייה מכוונת מתועדת; לא טענתי זהות מוחלטת או גילוי טוקנים.</span></label></li>
</ul>
<details>
<summary>
משוב אחרי ניסיון
</summary>
<p><a href="#/path/entry/m02-u04/l02?anchor=reconstruction">שלוש גרסאות של כרטיס
ספרייה נפרד</a> מציגות תיקון אחד: קצה משותף של טקסטים וקיבוץ זמן ומקום.
אם בשחזור שלך נוצר קצב ריווח אחר מהמקור, התאם את המרווח ביחס לקבוצות ולא
בהכרח את כל המידות. אם יש הבדל מכוון בגופן או בתוכן, תעד למה. השווה שוב
באותו רוחב; אם התיקון פוגע בקריאות הוא אינו בהכרח שיפור.</p>
</details>
<p><a id="a03" tabindex="-1"></a></p>
<h2 id="practice-ג-עצמאי-מסך-חדש-לאישור-השאלת-ציוד" tabindex="-1">ג׳ — עצמאי: מסך חדש לאישור
השאלת ציוד</h2>
<p>בתרגול העצמאי אפשר להיעזר בחומר הלימוד, בתיעוד הכלים ובכללים שכבר
ניסחת. נסה לבנות ולבדוק את התוצר בעצמך, ללא רמזים לעיצוב או פתרון מותאם
מ-AI או מהחונכת. שמור את הניסיון הראשון לפני פתיחת המשוב. אם נתקעת, אפשר
לעצור ולבקש עזרה; סמן לעצמך מה טרם הושלם ומה נעשה בסיוע. תיקון לאחר
המשוב אינו מחליף את הניסיון העצמאי. סיוע נגישות או טכני שאינו פותר את
המשימה מותר.</p>
<p>תושב כבר קיבל אישור להשאלת ציוד מהמתנ״ס. עליו להבין מה אושר, מתי
והיכן לאסוף, מה נדרש בהגעה, ומה אפשר לעשות אם אינו יכול להגיע.</p>
<p><strong>נתוני דמה:</strong></p>
<ul>
<li>פריט: ערכת כלי גינון משפחתית.</li>
<li>מצב: אושר להשאלה.</li>
<li>תקופה: 8–10 בינואר.</li>
<li>איסוף: מרכז קהילתי נחל, מחסן ציוד; יום חמישי · 16:30.</li>
<li>להביא אישור השאלה דיגיטלי.</li>
<li>פעולה: שינויים באיסוף.</li>
</ul>
<p>תכנן מסך אישור חדש ב-Figma ב-RTL. אל תעתיק את פריסת בדיקת התשובות ואל
תבקש פתרון לפני הניסיון. בחר ארבעה כללים לפחות מהטבלה שלך והחל אותם לפי
המטרה החדשה. שמור תוצר עריך. תעד מה שמרת, מה שינית ולמה, ובדוק בפועל
רוחב נוסף ותוכן ארוך (למשל שם מקום מורחב). מדוד ניגודיות לטקסט רגיל
ולרכיב חזותי נחוץ בהתאם ל-U02. תקן לפחות פער אחד ובדוק מחדש; אם לא מצאת
פער, בדוק חלופה ונמק מדוע השארת את העיצוב. אם אין גישת עריכה, תכנון זמני
אינו ראיה ל-CF4.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>כלל שבחרתי</th>
<th>כיצד יישמתי במסך החדש</th>
<th>מה השתנה ולמה</th>
<th>ראיה מהמסך</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr class="even">
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr class="odd">
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
<tr class="even">
<td></td>
<td></td>
<td></td>
<td></td>
</tr>
</tbody>
</table>
</div><p><strong>לפני ניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>עיצוב חדש לפי מטרה שונה, ולא תבנית המקור עם טקסט או צבע אחרים.</span></label></li>
<li><label><input type="checkbox"><span>ארבעה כללים לפחות הוחלו ונומקו עם ראיה.</span></label></li>
<li><label><input type="checkbox"><span>מצב, מידע חיוני ופעולה מובנים גם בלי צבע; RTL וטקסט מעורב
נבדקו.</span></label></li>
<li><label><input type="checkbox"><span>תועדה בדיקת רוחב/תוכן ארוך וניגודיות של זוגות רלוונטיים.</span></label></li>
<li><label><input type="checkbox"><span>תועד שינוי לפני/אחרי; הבחנתי במה שעשיתי עצמאית ומה נעשה בסיוע.</span></label></li>
</ul>
<details>
<summary>
משוב אחרי ניסיון — דוגמת העברה על הקשר אחר
</summary>
<p><a href="#/path/entry/m02-u04/practice?anchor=transfer">ראה דוגמת העברה מכרטיס
ספרייה למסך הודעה על איסוף מארז זרעים</a>. הדוגמה אינה מסך השאלת ציוד.
כלל של קצוות משותפים נשמר אך סדר המידע משתנה בגלל מטרה חדשה. אם אצלך
נשמרה תבנית בדיקת תשובות רק מפני שהמקור נראה מסודר, חזור למטרה והסבר מהו
המסר הראשי; תקן את הארגון ובדוק שוב ברוחב צר. אם כלל ישים אבל הנימוק הוא
„ככה המקור עשה”, החלף בנימוק הקשור למשימה וראיה.</p>
<figure id="transfer" aria-labelledby="transfer-t" tabindex="-1"><h2 id="transfer-t" tabindex="-1">להעביר עיקרון, לא את המבנה</h2><div class="pair"><div class="panel"><h3>דוגמת המקור הנפרדת</h3><div class="mock"><p class="over">ספרייה קהילתית</p><p class="head">פגישת היכרות</p><p><b>יום שני · <bdi>16:00</bdi></b></p><p class="sub">חדר קריאה 2</p><div style="margin-top:16px"><span class="action">שמירת תור</span></div></div></div><div class="panel"><h3>משימה חדשה — הודעת איסוף מארז זרעים</h3><div class="mock"><span class="tag">המארז מוכן</span><p class="head">מארז זרעים לבית</p><div class="measure-box"><p><b>יום שישי · <bdi>09:00–12:00</bdi></b></p><p>גינה קהילתית, שער מערבי</p></div><p class="sub" style="margin:10px 0">יש להביא שקית נשיאה.</p><span class="action">פרטי הגעה</span></div></div></div><figcaption>הקצה המשותף והקיבוץ נשמרים; מצב האיסוף מודגש ראשון כי המשימה השתנתה. הערכים, הפעולה והמבנה מתאימים להקשר החדש. זו דוגמה אחרי ניסיון בלבד, לא מסך השאלת ציוד.</figcaption></figure></details>
<p><a id="reflect" tabindex="-1"></a></p>
<h2 id="practice-רפלקציה-וצעד-הבא" tabindex="-1">רפלקציה וצעד הבא</h2>
<p>איזה כלל גילית במקור? מה יכולת להעביר, ואיזו החלטה השתנתה בגלל המשימה
או השפה? באיזה חלק נזקקת לסיוע? אפשר אחרי ניסיון לבקש מהחונכת או מ-AI
לשאול שאלה על הנימוק או להציע בדיקה אחת נוספת, בלי להעביר צילומי מקור או
מידע אישי. צ׳קליסט הוא כלי שיפור ולא מדידת יכולת אוטומטית. ביחידות הבאות
תשתמש בעקרונות במצבי מוצר נוספים.</p>
`},{unit:`M02-U04`,unitTitle:`Reverse Engineering והעברת ידע`,version:`0.1`,slot:`glossary`,title:`מילון קצר`,headingAnchor:`glossary-מילון-קצר`,body:`<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>מונח</th>
<th>פירוש</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Reverse Engineering</td>
<td>פירוק תוצר קיים כדי להבין כללים</td>
</tr>
<tr class="even">
<td>Observation</td>
<td>תצפית נראית</td>
</tr>
<tr class="odd">
<td>Hypothesis</td>
<td>השערה לבחינה</td>
</tr>
<tr class="even">
<td>Evidence</td>
<td>ראיה המבססת טענה</td>
</tr>
<tr class="odd">
<td>Overlay</td>
<td>שכבת קווי עזר מעל תצוגה</td>
</tr>
<tr class="even">
<td>Viewport</td>
<td>שטח התצוגה ברוחב נתון</td>
</tr>
<tr class="odd">
<td>Reconstruction</td>
<td>שחזור עריך בתחום ההיתר</td>
</tr>
<tr class="even">
<td>Transfer</td>
<td>יישום ידע בהקשר אחר</td>
</tr>
<tr class="odd">
<td>Before / After</td>
<td>גרסה לפני תיקון / אחרי תיקון</td>
</tr>
</tbody>
</table>
</div>`},{unit:`M03-U01`,unitTitle:`רכיבים ופעולות`,version:`0.1`,slot:`start`,title:`רכיבים ופעולות`,headingAnchor:`start-רכיבים-ופעולות`,body:`<p>בסיום היחידה: בוחר רכיב לפי משימה ובונה רכיב רב-פעמי עריך עם מצבים
ונימוק.</p>
<p>קדם מומלץ: M02-U03; אין נעילת ניווט. נשתמש בשירות פעילויות קהילתי
דמיוני, ובתרגול החדש נעביר את העיקרון להקשר אזרחי אחר. בכל שיעור בחר
מקור או חלופה מקומית, קרא את הגשר המשותף, נסה את התרגול ורק אז פתח
משוב.</p>
<h2 id="start-מסלול-הלמידה" tabindex="-1">מסלול הלמידה</h2>
<ol type="1">
<li><a href="#/path/entry/m03-u01/l01">כפתורים והיררכיית פעולות</a> — הבחנה בין
יעד לפעולה; <a href="#/path/entry/m03-u01/practice?anchor=a01">תרגול 1</a></li>
<li><a href="#/path/entry/m03-u01/l02">בחירה וקלט</a> — בחירה לפי סוג הנתון; <a href="#/path/entry/m03-u01/practice?anchor=a02">תרגול 2</a></li>
<li><a href="#/path/entry/m03-u01/l03">Components/Instances ומצבי רכיב</a> — שינוי
מקור וניסוי במופעים; <a href="#/path/entry/m03-u01/practice?anchor=a03">תרגול 3</a></li>
</ol>
<p><a href="#/path/entry/m03-u01/practice">תרגולים ורפלקציה</a> · <a href="#/path/entry/m03-u01/glossary">מילון</a></p>
`},{unit:`M03-U01`,unitTitle:`רכיבים ופעולות`,version:`0.1`,slot:`l01`,title:`כפתורים והיררכיית פעולות`,headingAnchor:`l01-כפתורים-והיררכיית-פעולות`,body:`<p>תושב פותח פרטי סדנת צילום כדי להירשם. שלושה פריטים נראים ככפתורים
צבעוניים: פרטי המועד, חזרה לרשימה והרשמה. באיזה מהם מתבצעת פעולה? הבחירה
ברכיב היא חוזה עם המשתמש, לא קישוט.</p>
<p><strong>בסיום:</strong> תוכל לבחור כפתור או קישור לפי התוצאה, לקבוע
סדר פעולות ולנסח תווית שמסבירה אותה.</p>
<p><a href="#/path/entry/m03-u01/l01?anchor=example-1">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-1" tabindex="-1"><div class="compare"><div class="sample bad"><h3>לקוי — שלושה מוקדים</h3><div class="screen"><h2>סדנת צילום</h2><p>יום ג׳ · 18:00 · 3 מקומות</p><div class="bar"><span class="act">חזרה</span><span class="act">אישור</span><span class="act">מועד</span></div></div></div><div class="sample good"><h3>מוצלח — פעולה ויעדים מובחנים</h3><div class="screen"><h2>סדנת צילום</h2><p>יום ג׳ · 18:00 · 3 מקומות</p><div class="bar"><span class="act">הרשמה לסדנה</span><span style="text-decoration:underline;color:#174d8b">כל הפעילויות</span><span style="text-decoration:underline;color:#174d8b">פרטי המועד</span></div></div></div></div><figcaption>אותה משימה ואותם פרטי פעילות. בגרסה המוצלחת תווית הפעולה מגדירה תוצאה, והקישורים נבדלים. המחשה חזותית בלבד, לא רכיבים פעילים.</figcaption></figure><h2 id="l01-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>פתח את <a href="https://design-system.service.gov.uk/components/button/">GOV.UK
Button (R180)</a>. קרא Button text, דוגמה ראשונה לכפתור ראשי/משני ואת
Warning buttons; עצור לפני הקוד. שאל: מה המשתמש מצפה שיקרה אחרי לחיצה,
ובאיזו פעולה נדרשת הבחנה מפעולה רגילה? חזור עם שני פעלים מתאימים. סגנון
GOV.UK אינו כלל צבע או מיקום לכל מוצר.</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l01-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<ul>
<li>אם המטרה היא הרשמה, הפעולה העיקרית בולטת פעם אחת; מעבר לרשימה
משני.</li>
<li>אם הפעולה גורמת לאובדן הרשמה, תווית מפורשת ועדיפות מתאימה לסיכון
עדיפות על ״אישור״ כללי. אזהרה או אישור נוסף נקבעים לפי ההשלכה, לא לפי
צבע בלבד.</li>
</ul>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>תווית</th>
<th>תוצאה</th>
<th>רכיב</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>כל הפעילויות</td>
<td>מסך רשימה</td>
<td>קישור</td>
</tr>
<tr class="even">
<td>הרשמה לסדנה</td>
<td>שליחת בקשה</td>
<td>כפתור</td>
</tr>
<tr class="odd">
<td>ביטול הרשמה</td>
<td>שינוי מצב קיים</td>
<td>כפתור</td>
</tr>
</tbody>
</table>
</div><h2 id="l01-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<p>כפתור (Button) מפעיל פעולה: ״הרשמה לסדנה״ שולח בקשת הרשמה; ״ביטול
הרשמה״ משנה מצב. קישור (Link) מוביל ליעד: ״כל הפעילויות״ פותח רשימה,
״פרטי המקום״ פותח מידע. מראה יכול להיות דומה, אך תפקידם והתנהגות המקלדת
שונים. אין להפוך קישור לכפתור רק כי הוא כחול.</p>
<p>מיישמים את ההיררכיה מ-M02 לפי יעד המשתמש, לא לפי רצון שכל פעולה
תבלוט. כשכפתור מושבת (Disabled), המשתמש צריך להבין לפי ההקשר למה ומה
אפשר לעשות (למשל ״ההרשמה סגורה — אפשר לראות מועדים אחרים״). צבע לבדו
אינו מוסר תפקיד. מראה disabled אינו הוכחה שחסימה אכן מומשה.</p>
<p><strong>עצור ובדוק:</strong> ״לפרטי הספרייה״ פותח מידע; ״הזמנת ספר״
מבצע פעולה. מה יקרה אחרי כל אחד? אם אינך יכול לענות מהתווית, חדד אותה.
זכור: סוג לפי תוצאה, עדיפות לפי משימה.</p>
<p>עבור ל<a href="#/path/entry/m03-u01/practice?anchor=a01">תרגול 1</a> לפני ההמשך.</p>
<p>בשיעור הבא: בחירה וקלט.</p>
`},{unit:`M03-U01`,unitTitle:`רכיבים ופעולות`,version:`0.1`,slot:`l02`,title:`בחירה וקלט`,headingAnchor:`l02-בחירה-וקלט`,body:`<p>בטופס הרשמה, שדה טקסט אחד בשם ״בחירות״ מאפשר לכתוב כל דבר. המערכת
מתקשה לזהות אם התושב בחר מועד אחד או כמה תחומי עניין.</p>
<p><strong>בסיום:</strong> תוכל לבחור רכיב לפי סוג וכמות ערכים, ולהבדיל
מצב נבחר ממיקוד.</p>
<p><a href="#/path/entry/m03-u01/l02?anchor=example-2">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-2" tabindex="-1"><div class="compare"><div class="sample bad"><h3>לקוי — קלט לא מוגבל</h3><div class="screen"><b>מועד אחד</b><div class="field">א׳ וב׳</div><b>תחומי עניין</b><div class="field">צילום</div><b>מקום</b><div class="field">אולם?</div><b>הערה</b><div class="field">—</div></div></div><div class="sample good"><h3>מוצלח — רכיב לפי ערך</h3><div class="screen"><b>מועד אחד</b><div>◉ א׳  ○ ב׳  ○ ג׳</div><div class="divider"></div><b>תחומי עניין</b><div>☑ צילום ☑ יצירה ☐ מוזיקה</div><div class="divider"></div><b>מקום</b><div class="field">אולם 2 ▾</div><b>הערה</b><div class="field">—</div></div></div></div><figcaption>אותם סוגי נתונים; הבחירה היחידה והמרובה מובחנות גם בצורת הסימון. הפעולות כאן הן תרשים ולא טופס עובד.</figcaption></figure><h2 id="l02-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>פתח את <a href="https://design-system.service.gov.uk/components/radios/">Radios
(G1a)</a>, <a href="https://design-system.service.gov.uk/components/checkboxes/">Checkboxes
(G1b)</a> ו-<a href="https://design-system.service.gov.uk/components/select/">Select
(G1c)</a>. קרא בכל אחד When to use / When not to use; ב-Radios
וב-Checkboxes רק פתיחת How it works. ב-<a href="https://design-system.service.gov.uk/components/text-input/">Text
input (R181)</a> קרא רק How it works לגבי קלט חופשי. עצור לפני הקוד
וכללי השגיאות. חזור עם תשובה: מה מייצר בחירה בלעדית ומה מרובה? מיעוט
שימוש ב-Select ב-GOV.UK אינו איסור גורף.</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l02-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>צורך</th>
<th>רכיב</th>
<th>למה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>מועד אחד מתוך שלושה</td>
<td>Radio</td>
<td>בחירה אחת, האפשרויות גלויות</td>
</tr>
<tr class="even">
<td>תחומי עניין רבים</td>
<td>Checkbox</td>
<td>כל אפשרות מסומנת בפני עצמה</td>
</tr>
<tr class="odd">
<td>מקום מתוך רשימה ארוכה ומוכרת</td>
<td>Select</td>
<td>חסכון במקום; האפשרויות נפתחות לפי צורך</td>
</tr>
<tr class="even">
<td>הערה על נגישות המקום</td>
<td>Text input</td>
<td>טקסט פתוח, לא רשימת ערכים סגורה</td>
</tr>
</tbody>
</table>
</div><p>Radio מרובים לא מתאימים ל״סמן את כל הפעילויות שמעניינות אותך״;
Checkbox מרובים לא מבטיחים מועד יחיד. Select עלול להקשות על השוואה בין
מעט חלופות חשובות. אין מספר קסם של אפשרויות.</p>
<h2 id="l02-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<p>Switch יכול לשמש הפעלה/כיבוי כאשר הפעולה אכן משנה הגדרה, לא תחליף לכל
checkbox.</p>
<p>Label הוא שם השדה, ערך הוא הבחירה; Placeholder אינו השם. מצב נבחר
מציין ערך, Focus מציין יעד אינטראקציה נוכחי, Disabled מציין חוסר זמינות.
הוסף סימן בחירה וצורה ולא צבע בלבד. ברירת מחדל אפשרית אם היא סבירה ונוחה
לשינוי, אבל לא הסכמה רגישה מראש. ב-U02 נלמד הודעות ותלות.</p>
<p><strong>בדוק:</strong> אם יש מקום אחד בלבד ואין בחירה, האם בכלל צריך
Select? לרוב הצג את המקום כמידע והסבר אם אי אפשר לשנותו.</p>
<p>עבור ל<a href="#/path/entry/m03-u01/practice?anchor=a02">תרגול 2</a> לפני ההמשך.</p>
<p>בשיעור הבא: Components/Instances ומצבי רכיב.</p>
`},{unit:`M03-U01`,unitTitle:`רכיבים ופעולות`,version:`0.1`,slot:`l03`,title:`Components/Instances ומצבי רכיב`,headingAnchor:`l03-componentsinstances-ומצבי-רכיב`,body:`<p>אם שינוי עיצוב כפתור מחייב לגעת בכל 20 ההעתקים בנפרד, קל לפספס אחד.
רכיב חוזר מאפשר לנהל מקור עיצובי ולשמור שונות מכוונת.</p>
<p><strong>בסיום:</strong> תוכל ליצור Main component, מופעים מקושרים
ו-Variants למצבים, ולהדגים עדכון מקור בלי לאבד תווית מקומית.</p>
<p><a href="#/path/entry/m03-u01/l03?anchor=example-3">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-3" tabindex="-1"><div class="sample"><h3>קשר מקור–מופעים (תרשים שכבות מקורי)</h3><div class="screen"><b>◆ Main · State</b><div class="bar"><span class="act">Default · הרשמה</span><span class="act focus">Focus · הרשמה</span><span class="act disabled">Disabled · הרשמה</span></div><div class="divider"></div><div class="steps"><span>שינוי רדיוס מקור</span> ← <span>◇ Instance A</span><span>◇ Instance B · Override</span></div><div class="compare"><div><p>לפני</p><span class="act" style="border-radius:2px">הרשמה</span> <span class="act" style="border-radius:2px">שמירת מקום</span></div><div><p>אחרי · רדיוס 14</p><span class="act" style="border-radius:14px">הרשמה</span> <span class="act" style="border-radius:14px">שמירת מקום</span></div></div></div></div><figcaption>שני מופעי Default משתנים באותה תכונה; טקסט שונה נשמר. זו המחשת המטרה, לא צילום Figma או ראיה לקשר עריך.</figcaption></figure><h2 id="l03-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>פתח <a href="https://help.figma.com/hc/en-us/articles/39635555294743-Components-collection-Components-fundamentals">Figma
Components fundamentals (R211)</a>: Main component/Instance, About
creating components, instances/overrides עד אזהרת detach. דלג על quiz
וקובץ Community. פתח <a href="https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants">Create
and use variants (R213)</a>, Create new variants ו-Use variants בלבד.
חפש איך נוצר מופע ואיך בוחרים Variant. עצור לפני פרסום ספרייה. חזור עם
ההבדל בין מקור למופע. הטקסט מספיק, אין צורך בסרטון.</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l03-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<p>Main component הוא מקור; Instance הוא מופע המחובר אליו. שינוי מאפיין
מקור שלא הוחלף מקומית מתעדכן במופעים, כגון רדיוס; Override ייחודי (למשל
תווית) נשמר כל עוד הוא תואם למבנה הרכיב. Detach הופך מופע לעותק שאינו
מקושר.</p>
<p>Variant הוא גרסה בתוך Component set. לדוגמה State=Default, Focus,
Disabled. בחירת מצב ב-Figma אינה מפעילה מעצמה לוגיקה, מקלדת או תנאי
עסקי.</p>
<h2 id="l03-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<h3 id="l03-הכנה-מעשית-ב-figma" tabindex="-1">הכנה מעשית ב-Figma</h3>
<p>נדרש קובץ Design עם הרשאת עריכה במושב הקיים. אם אין גישה, צייר על
נייר את המקור, שני מופעים ושלושת המצבים; חזור לביצוע העריך כשמתאפשר.
הוראות מבוססות המקטעים שנבחרו; לא נבדקו בעורך בפועל.</p>
<ol type="1">
<li>השתמש בפריים כפתור עם Auto Layout מ-M02 והתאמה לתווית. בחר את הפריים
עצמו, לא שכבת הטקסט. בתפריט הבחירה או סרגל הכלים חפש Create component.
ודא שסמל ה-main component מופיע ב-Layers.</li>
<li>עם המקור מסומן, חפש Add variant בחלונית Design או בפעולות הרכיב. ודא
שנוצר Component set עם שני רכיבים. לחלופין צור שני components ובחר
Combine as variants. הגדר שם property אחד State וערכים Default/Focus;
הוסף Variant שלישי Disabled. בכל גרסה שמור אותה תווית ומידות; שים טבעת
Focus נראית סביב הכפתור, ו-Disabled מובחן.</li>
<li>מתוך Assets המקומיים גרור את הרכיב למסך פעמיים. בחר כל Instance,
ובחלונית Design בחר State. בדוק שהמופע עדיין מקושר ולא עותק מנותק.</li>
<li>שנה תוכן שכבת טקסט במופע השני (Override) מ״הרשמה״ ל״שמירת מקום״. בחר
שני מופעי Default. שנה את רדיוס ה-Default במקור; ודא שבשני המופעים
הרדיוס משתנה והתווית השנייה נשמרת. Variant אחר אינו בהכרח מוריש את אותה
עריכה; עדכן את יתר המצבים לפי צורך.</li>
<li>עבור במופע נוסף בין Focus ל-Disabled ובדוק מה נראה. אם הפקודה לא
מופיעה, בדוק הרשאה וסוג שכבה; היעזר במקטע הרשמי, לא ב-Detach
כפתרון.</li>
</ol>
<h3 id="l03-גבולות-הראיה" tabindex="-1">גבולות הראיה</h3>
<p>Focus חזותי לא מוכיח ניווט במקלדת, Disabled חזותי לא מוכיח חסימה.
תכנן אותם לפי התנהגות נדרשת. אין צורך בפרסום Library, ב-Variables או
ב-Component properties מתקדמים. הניסוי הקטן מראה קשר עיצובי, לא יישום
בקוד. זכור: מקור אחד, שונות מכוונת, מצב גלוי.</p>
<p>עבור ל<a href="#/path/entry/m03-u01/practice?anchor=a03">תרגול 3</a> לפני ההמשך.</p>
<p>ביחידה הבאה: טפסים, כתיבה ומניעת שגיאות.</p>
`},{unit:`M03-U01`,unitTitle:`רכיבים ופעולות`,version:`0.1`,slot:`practice`,title:`תרגול ומשוב עצמי`,headingAnchor:`practice-תרגול-ומשוב-עצמי`,body:`<p>בצע תרגולים בקובץ דמה אישי, ללא הגשה או ציון. השתמש בנתוני הדמה
בלבד.</p>
<p><a id="a01" tabindex="-1"></a></p>
<h2 id="practice-תרגול-1-מודרך" tabindex="-1">תרגול 1 — מודרך</h2>
<p>נסה את הפעולה לפי ההנחיה; אפשר להיעזר ברמזים שבשיעור. שמור את הניסיון
לפני פתיחת הדוגמה.</p>
<p>בנה ב-Figma מסך פרטי פעילות: בישול משפחתי, יום רביעי 17:00, נותרו 3
מקומות. המשתמש רוצה להירשם או לחזור לרשימה. הצג גם ״שינוי מועד״ כאשר
קיימת הרשמה.</p>
<ol type="1">
<li>כתוב מה יקרה אחרי כל פעולה לפני שאתה מצייר.</li>
<li>בחר button/link, סגנון ראשי/משני ותווית. גרסת הרשום נפרדת מגרסת הלא
רשום.</li>
<li>סמן היכן פעולה עלולה לבטל נתון קיים ואיך מנעת בלבול.</li>
</ol>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>תוצאה צפויה לפני לחיצה; קישור ליעד וכפתור לפעולה.</span></label></li>
<li><label><input type="checkbox"><span>פעולה ראשית אחת כאשר מתאימה למשימה; התוויות מפורשות.</span></label></li>
<li><label><input type="checkbox"><span>מצבי זמינות והשלכה מוסברים, לא רק צבע.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>בדף השאלת ספר, ״המשך״ ו״הבא״ אינם מגלים אם הזמנה תישלח. ״הזמנת הספר״
נותן תוצאה צפויה, ו״חזרה לקטלוג״ הוא קישור. אם שני הפריטים נראים ראשיים,
החלף את סגנון החזרה לסגנון משני. בדוק מחדש אם ניתן לזהות מיד מה יקרה בכל
לחיצה. אם התוויות כבר ברורות, השווה חלופה במקום להמציא פגם.</p>
<div class="compare">
<div class="sample bad">
<h3>
השאלת ספר · לפני
</h3>
<div class="screen">
המשך · הבא
</div>
</div>
<div class="sample good">
<h3>
השאלת ספר · אחרי
</h3>
<div class="screen">
הזמנת הספר / חזרה לקטלוג
</div>
</div>
</div>
</details>
<p><a id="a02" tabindex="-1"></a></p>
<h2 id="practice-תרגול-2-חלקי" tabindex="-1">תרגול 2 — חלקי</h2>
<p>נסה את הפעולה לפי ההנחיה; אפשר להיעזר ברמזים שבשיעור. שמור את הניסיון
לפני פתיחת הדוגמה.</p>
<p>קיבלת טופס הרשמה עם ארבעה שדות טקסט חופשיים. החלף אותם: מועד אחד (א׳
09:00/ב׳ 12:00/ג׳ 16:30), תחומי עניין (מוזיקה/צילום/יצירה, אפשר כמה),
מקום מתוך רשימה של 12 אולמות דמה, הערה פתוחה. צור את הטופס ב-Figma והראה
מצב שבו נבחרו שני תחומי עניין ומועד יחיד. הסבר את ארבע ההחלטות, ואת
ברירת המחדל או היעדרה.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>מספר וסוג ערכים מתאימים לרכיב.</span></label></li>
<li><label><input type="checkbox"><span>ניתן להבדיל בחירה, מיקוד וחוסר זמינות גם ללא צבע.</span></label></li>
<li><label><input type="checkbox"><span>שום תשובה רגישה לא נבחרה מראש; תוויות ברורות.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>בטופס ספרייה, שתי תיבות סימון ל״איסוף ביום א׳״ ו״איסוף ביום ב׳״
מאפשרות לבחור שניהם אף שיש משבצת אחת להזמנה. החלף ל-Radio, בדוק שרק
אפשרות אחת מסומנת; אם המשתמש יכול לבחור כמה ספרים, השאר Checkbox ליד כל
ספר. בחן גם מצב שלא נבחר דבר ומצב Focus נפרד. השווה שוב את התוצאה
למגבלה, לא לסגנון האייקון.</p>
<div class="compare">
<div class="sample bad">
<h3>
איסוף ספר · לפני
</h3>
<div class="screen">
☑ א׳ ☑ ב׳ (מועד אחד)
</div>
</div>
<div class="sample good">
<h3>
איסוף ספר · אחרי
</h3>
<div class="screen">
◉ א׳ ○ ב׳ (מועד אחד)
</div>
</div>
</div>
</details>
<p><a id="a03" tabindex="-1"></a></p>
<h2 id="practice-תרגול-3-עצמאי" tabindex="-1">תרגול 3 — עצמאי</h2>
<p>אפשר להיעזר בחומר, בתיעוד כלי ובסיוע טכני או נגישות שאינם פותרים את
המשימה. לפני משוב מותאם או פתרון מ-AI/חונכת, שמור גרסה ראשונה עצמאית. אם
נתקעת שמור מה הצלחת ומה חסר; לאחר מכן בקש עזרה, וסמן בנפרד גרסה שנעשתה
בסיוע. אין צורך להמציא פגם אם לא מצאת; בדוק חלופה ונמק.</p>
<p>תרחיש עצמאי: מערכת השאלת ציוד. המשתמש רואה ״מקרן נייד״ זמין ו״מסך
מתקפל״ לא זמין. צור מסך פעולות, בחר סוגי פעולה, צייר כפתור לשינוי מצב
ודרך חזרה לקטלוג, וצור Component set מקומי עם מאפיין State ומצבי
Default/Focus/Disabled לפי הצורך. רשום מה אומר כל מצב. לניסוי שינוי
המקור השתמש בשני Instances מקושרים של אותו Variant (Default), הראה אותם
לפני/אחרי שינוי במקור עם תווית Override שמורה. בנפרד, באותו Instance,
החלף את State בחלונית Design בין המצבים הרלוונטיים ובדוק שהמופע נשאר
מקושר ל-Component set, בלי Detach. תעד את המעבר (למשל צילומי מצב
לפני/אחרי). אם אין גישה לעורך, תעד מה צפוי לקרות (expected) ומה לא נבדק
(not_checked); ציור סטטי אינו ראיה למעבר Variant בפועל. בלי להעתיק את
מסך הפעילות.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>מסך עריך, התאמת כפתור/קישור ותווית מוסברת.</span></label></li>
<li><label><input type="checkbox"><span>Main component ושני Instances מקושרים, לא עותקים.</span></label></li>
<li><label><input type="checkbox"><span>שינוי מקור נראה בשניהם ותווית מקומית נשמרת.</span></label></li>
<li><label><input type="checkbox"><span>Component set מקומי עם State; עברתי בפועל בין ה-Variants הרלוונטיים
באותו Instance דרך State בלי Detach, והמופע נשאר מקושר. אם אין גישה
לעורך, סימנתי expected/not_checked.</span></label></li>
<li><label><input type="checkbox"><span>Focus/Disabled מובחנים חזותית; מפרט התנהגות נפרד.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>במערכת חדרי לימוד נוצרו שני כפתורים זהים כפריימים נפרדים. שינוי רדיוס
במקור לא משפיע על השני — ראיה שאין קשר. גרור מופע מתוך Assets, החלף את
תוויתו ושנה מאפיין שלא הוחלף. בדוק שינוי בשניהם ושימור טקסט. אם שלושת
המצבים מצוירים כפריימים נפרדים, זו ראיה חזותית בלבד: בדוק שאפשר לבחור
State באותו Instance ולעבור בין המצבים בלי לנתק אותו. אם Focus לא ניכר
על הרקע, שפר את הטבעת ובדוק בנפרד מול צבעי הרקע. אין בכך הוכחה למקלדת
אמיתית.</p>
<div class="compare">
<div class="sample bad">
<h3>
חדר לימוד · לפני
</h3>
<div class="screen">
▢ העתק עצמאי → ללא עדכון
</div>
</div>
<div class="sample good">
<h3>
חדר לימוד · אחרי
</h3>
<div class="screen">
◆ מקור → ◇ מופע, ◇ מופע
</div>
</div>
</div>
</details>
<p><a id="reflect" tabindex="-1"></a></p>
<h2 id="practice-רפלקציה" tabindex="-1">רפלקציה</h2>
<p>מה הייתה הראיה שהובילה לשינוי? מה עוד לא נבדק? תעד מה עצמאי ומה
בסיוע, ומה תבדוק מחדש. אפשר לבקש ביקורת אחרי ניסיון, בלי לשתף מידע אישי
או ארגוני.</p>
`},{unit:`M03-U01`,unitTitle:`רכיבים ופעולות`,version:`0.1`,slot:`glossary`,title:`מילון בהקשר`,headingAnchor:`glossary-מילון-בהקשר`,body:`<ul>
<li><strong>Button</strong> — פעולה שמשנה מצב או מבצעת פקודה.</li>
<li><strong>Link</strong> — מעבר ליעד.</li>
<li><strong>Radio / Checkbox</strong> — בחירה יחידה מקבוצה / אפשרות
עצמאית או בחירה מרובה.</li>
<li><strong>Select / Input</strong> — בחירה מרשימה / קלט חופשי.</li>
<li><strong>Main component / Instance</strong> — מקור חוזר ומופע
מקושר.</li>
<li><strong>Variant / Override</strong> — גרסה מוגדרת ותכונה ששונתה
במופע.</li>
<li><strong>Focus / Disabled</strong> — מיקוד נוכחי / פעולה שאינה
זמינה.</li>
</ul>
`},{unit:`M03-U02`,unitTitle:`טפסים, כתיבה ומניעת שגיאות`,version:`0.1`,slot:`start`,title:`טפסים, כתיבה ומניעת שגיאות`,headingAnchor:`start-טפסים-כתיבה-ומניעת-שגיאות`,body:`<p>בסיום היחידה: מעצב יצירה ועריכה עם תיקון, שימור קלט, הצלחה
וביטול.</p>
<p>קדם מומלץ: M03-U01; אין נעילת ניווט. נשתמש בשירות פעילויות קהילתי
דמיוני, ובתרגול החדש נעביר את העיקרון להקשר אזרחי אחר. בכל שיעור בחר
מקור או חלופה מקומית, קרא את הגשר המשותף, נסה את התרגול ורק אז פתח
משוב.</p>
<h2 id="start-מסלול-הלמידה" tabindex="-1">מסלול הלמידה</h2>
<ol type="1">
<li><a href="#/path/entry/m03-u02/l01">Labels, helper text, פורמטים ושפה עקבית לפי
הקשר</a> — תווית ופורמט לפני קלט; <a href="#/path/entry/m03-u02/practice?anchor=a01">תרגול
1</a></li>
<li><a href="#/path/entry/m03-u02/l02">Validation ותלות בשדות</a> — מה נבדק ומתי;
<a href="#/path/entry/m03-u02/practice?anchor=a02">תרגול 2</a></li>
<li><a href="#/path/entry/m03-u02/l03">הודעות שגיאה, אישור וביטול</a> — התאוששות
והחלטת יציאה; <a href="#/path/entry/m03-u02/practice?anchor=a03">תרגול 3</a></li>
</ol>
<p><a href="#/path/entry/m03-u02/practice">תרגולים ורפלקציה</a> · <a href="#/path/entry/m03-u02/glossary">מילון</a></p>
`},{unit:`M03-U02`,unitTitle:`טפסים, כתיבה ומניעת שגיאות`,version:`0.1`,slot:`l01`,title:`Labels, helper text, פורמטים ושפה עקבית לפי הקשר`,headingAnchor:`l01-labels-helper-text-פורמטים-ושפה-עקבית-לפי-הקשר`,body:`<p>רכזת במרכז קהילתי פותחת טופס יצירת פעילות. בשדה ״הזן כאן״ היא לא
יודעת אם נדרש שם הפעילות או שם המקום; לאחר הקלדה ההנחיה נעלמת. ניסוח הוא
חלק מהעיצוב.</p>
<p><strong>בסיום:</strong> תוכל לנסח תווית קבועה, הסבר שימושי, חובה/רשות
ופורמט בהתאם להקשר.</p>
<p><a href="#/path/entry/m03-u02/l01?anchor=example-1">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-1" tabindex="-1"><div class="compare"><div class="sample bad"><h3>לקוי — אחרי הזנה</h3><div class="screen"><h2>יצירה</h2><div class="field">צילום</div><div class="field">21.01.2027</div><div class="field">60</div><span class="act">אישור</span></div></div><div class="sample good"><h3>מוצלח — ההקשר נשמר</h3><div class="screen"><h2>יצירת פעילות</h2><b>שם הפעילות (חובה)</b><div class="field">צילום</div><b>תאריך (חובה)</b><div class="hint">לדוגמה 21.01.2027</div><div class="field" dir="ltr">21.01.2027</div><b>משך (דקות, חובה)</b><div class="field">60</div><span class="act">שמירת פעילות</span></div></div></div><figcaption>אותם ערכים: בגרסה הלקויה התוויות נעלמו, ובגרסה השנייה משמעות הערכים והפעולה גלויה. בתוצר אמיתי יש להתאים את פורמט התאריך לרכיב.</figcaption></figure><h2 id="l01-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>ב-<a href="https://design-system.service.gov.uk/components/text-input/">GOV.UK
Text input (R181)</a> קרא How it works, התווית הקבועה, דוגמת Hint
ו-Prefixes and suffixes. עצור לפני שגיאות וקוד. ב-<a href="https://learn.microsoft.com/en-us/windows/apps/design/style/writing-style">Microsoft
Writing style (R175)</a> קרא Style conventions רק ניסוח בהיר, פעיל
ועקבי; דלג על כללי אותיות גדולות ופיסוק אנגלי. שאל: מה צריך להישאר נראה
אחרי הקלדה, ומה צריך לדעת מראש? חזור עם ניסוח משלך.</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l01-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<p>Label הוא שם הנתון: ״שם הפעילות״. Helper text נותן מידע הדרוש להשלמת
השדה: ״השם יופיע בלוח הפעילויות״. Placeholder יכול להציג דוגמה קצרה
(״סדנת צילום״) ונעלם בהקלדה, ולכן אינו תחליף לתווית. כשנדרשת יחידה, הצג
אותה לצד הערך, למשל ״משך הפעילות (דקות)״.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>מצב</th>
<th>ניסוח</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>שם נדרש</td>
<td>שם הפעילות (חובה)</td>
</tr>
<tr class="even">
<td>מועד</td>
<td>תאריך הפעילות (חובה) · דוגמה: 21.01.2027</td>
</tr>
<tr class="odd">
<td>נתון שאינו נדרש</td>
<td>הערה (רשות)</td>
</tr>
<tr class="even">
<td>פורמט</td>
<td>שעה · 24 שעות, למשל 18:30</td>
</tr>
</tbody>
</table>
</div><p>הפורמט נקבע לפי ההקשר והיכולת של הרכיב לקלוט אותו; אין לכפות פורמט רק
בגלל מערכת אחרת. תוויות קצרות אך מובנות, ניסוח פעיל וטבעי, ללא מידע
מגדרי שאינו נדרש.</p>
<h2 id="l01-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<p>השתמש באותו מונח לאותה ישות: ״פעילות״ גם בכותרת, גם בטופס, גם בהודעת
שמירה. אל תחליף ל״אירוע״ באותה פעולה ללא צורך. ״שמירת פעילות״ במקרה
יצירה/עריכה מבהירה מה נשמר; אם המשמעות שונה, שנה את התווית בהתאם. סימון
חובה/רשות עקבי בטקסט; אם משתמשים בכוכבית, הסבר את משמעותה. אל תעמיס
Helper החוזר על Label. בצע בדיקה חזותית כשהטקסט כבר הוזן: האם שם השדה
נשאר? זכור: שפה מונעת טעויות עוד לפני Validation.</p>
<p>עבור ל<a href="#/path/entry/m03-u02/practice?anchor=a01">תרגול 1</a> לפני ההמשך.</p>
<p>בשיעור הבא: Validation ותלות בשדות.</p>
`},{unit:`M03-U02`,unitTitle:`טפסים, כתיבה ומניעת שגיאות`,version:`0.1`,slot:`l02`,title:`Validation ותלות בשדות`,headingAnchor:`l02-validation-ותלות-בשדות`,body:`<p>פעילות יכולה להתקיים במרכז הקהילתי או במפגש מקוון. אם הטופס דורש אולם
גם במפגש מקוון, המשתמש עלול להזין מידע שגוי רק כדי להתקדם.</p>
<p><strong>בסיום:</strong> תוכל להגדיר שדה תלוי, מועד בדיקה, התנהגות
בשינוי ערך ומסלול תיקון.</p>
<p><a href="#/path/entry/m03-u02/l02?anchor=example-2">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-2" tabindex="-1"><div class="compare"><div class="sample bad"><h3>לקוי — תנאי לא מסונכרן</h3><div class="screen"><b>סוג פעילות</b><p>○ פרונטלי ◉ מקוון</p><b>אולם (חובה)</b><div class="field">—</div><p class="err">חובה לבחור אולם</p><b>קישור</b><div class="field" dir="ltr">example.org/meet</div><span class="act disabled">שמירה</span></div></div><div class="sample good"><h3>מוצלח — הקלט הרלוונטי בלבד</h3><div class="screen"><b>סוג פעילות</b><p>○ פרונטלי ◉ מקוון</p><b>קישור מפגש (חובה)</b><div class="field" dir="ltr">https://example.org/meet</div><p class="hint">אולם לא נדרש ולא יישלח במצב מקוון.</p><span class="act">שמירת פעילות</span></div></div></div><figcaption>באותו מצב ״מקוון״ השדה הלא רלוונטי אינו חוסם. ההסבר כאן מיועד ללומד ומייצג מפרט; לא חובה להציגו למשתמש בכל טופס.</figcaption></figure><h2 id="l02-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>קרא ב-<a href="https://design-system.service.gov.uk/patterns/validation/">Recover
from validation errors (R296)</a> את החלק timing of validation /
recovery, שימור קלט ותיקון; עצור לפני הרחבות. ב-<a href="https://design-system.service.gov.uk/components/radios/">Radios
(G1a)</a> קרא רק Conditionally revealing a related question. שאל: איזה
מידע נהיה רלוונטי אחרי הבחירה, ומתי אפשר לגלות טעות בלי להפריע?</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l02-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<p>Validation הוא בדיקת תקינות, לא רק צבע: שדה חובה חסר, פורמט לא תקין,
תנאי עסקי (מועד תפוס) או כשל שירות הם מצבים שונים. הצגה של שגיאה לפני
שהמשתמש הספיק להקליד אינה מועילה; בדיקה ביציאה משדה/בשמירה לפי מטרת
הבדיקה והאפשרות לתקן. למשל בדיקת פורמט אחרי ערך מלא, זמינות במהלך בקשת
השמירה, לפני אישור ההצלחה — לא תמיד אפשר לבדוק מראש.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>בחירת סוג</th>
<th>שדה נדרש</th>
<th>לא רלוונטי</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>פרונטלי</td>
<td>אולם</td>
<td>קישור לא נשלח</td>
</tr>
<tr class="even">
<td>מקוון</td>
<td>קישור מפגש</td>
<td>אולם לא נשלח</td>
</tr>
</tbody>
</table>
</div><h2 id="l02-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<p>אם שינו לפרונטלי ואז חזרו למקוון, ניתן לשמר קישור דמה בזיכרון הטופס
ולהחזירו כששוב רלוונטי, אך לא לשלוח ערך מוסתר בטעות. אם יש סיבה להסירו,
הסבר מה יקרה. זו החלטת מוצר, לא הבטחה לשמירה תמידית.</p>
<p>לפני ציור, כתוב תנאי → אירוע → מה מוצג → מה נבדק. שדה מוסתר לא יחסום
שמירה בגלל חובה שאינה חלה; נדרשת לוגיקה במימוש. אם כשל שרת אינו קשור
לקלט אל תצבע שדה שרירותי. שימור נתונים צריך להיות בטוח; בדוגמה אין מידע
אישי. כשמגדירים מתי Validate, הבחן בין עזרה לפני טעות לבין הודעה אחרי
ניסיון. זכור: לשנות תנאי בלי לייצר מלכודת.</p>
<p>עבור ל<a href="#/path/entry/m03-u02/practice?anchor=a02">תרגול 2</a> לפני ההמשך.</p>
<p>בשיעור הבא: הודעות שגיאה, אישור וביטול.</p>
`},{unit:`M03-U02`,unitTitle:`טפסים, כתיבה ומניעת שגיאות`,version:`0.1`,slot:`l03`,title:`הודעות שגיאה, אישור וביטול`,headingAnchor:`l03-הודעות-שגיאה-אישור-וביטול`,body:`<p>רכזת משנה מועד פעילות ולוחצת שמירה. הודעת ״אירעה שגיאה״ אינה אומרת אם
המועד לא תקין, השירות לא זמין או שהשינוי נשמר. היא צריכה לדעת מה קרה
ואיך להמשיך.</p>
<p><strong>בסיום:</strong> תוכל לתכנן שגיאה מקומית, כשל מערכת, הצלחה
וביטול בלי אובדן לא מוסבר של הקלט.</p>
<p><a href="#/path/entry/m03-u02/l03?anchor=example-3">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-3" tabindex="-1"><div class="compare"><div class="sample bad"><h3>לקוי — הודעה כללית</h3><div class="screen"><h2>עריכת פעילות</h2><p class="err">שגיאה!</p><b>שם</b><div class="field">—</div><b>שעה</b><div class="field">—</div><span class="act">אישור</span></div></div><div class="sample good"><h3>מוצלח — כשל שירות ושימור</h3><div class="screen"><h2>עריכת פעילות</h2><p class="err">לא הצלחנו לשמור. הפרטים נשארו בטופס.</p><b>שם</b><div class="field">סדנת צילום</div><b>שעה</b><div class="field" dir="ltr">18:30</div><div class="bar"><span class="act">נסה שוב</span><span class="act secondary">המשך עריכה</span></div></div></div></div><figcaption>אותו ניסיון שמירה שנכשל; בגרסה הלקויה הנתונים נעלמו, בשנייה נשמר ערך השעה והצעד הבא ברור. אם אין שימור בפועל אסור להבטיח אותו.</figcaption></figure><h2 id="l03-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>ב-<a href="https://design-system.service.gov.uk/components/error-message/">Error
message (R030)</a> קרא Match up error messages to labels; ב-<a href="https://design-system.service.gov.uk/components/error-summary/">Error
summary (R126)</a> קרא Validation וקישור כל שגיאה לשדה. עצור לפני הקוד
והקטעים האחרים. שאל: האם ברור איזה נתון לתקן, ובאיזה שדה? חזור עם תווית
והודעה תואמת.</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l03-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<p>הודעת שגיאה טובה מזהה את השדה, מתארת מה לא תקין אם ידוע, ומציעה תיקון
אפשרי. ״שעת התחלה: הזינו שעה ב-24 שעות, למשל 18:30״ עדיפה על ״ערך שגוי״.
הצמד את ההודעה לשדה, וכאשר יש כמה שגיאות או טופס ארוך, סיכום עם קישורים
לשדות יכול לעזור; אינו חובה לכל טעות.</p>
<p>כשל מערכת: ״לא הצלחנו לשמור את הפעילות. הפרטים שהזנת עדיין כאן. נסה
שוב״ (רק אם הקלט באמת נשמר במסך). אין להמציא סיבה. הצלחה: ״הפעילות
נשמרה״ רק לאחר אישור. ביטול נקי: חזרה לרשימה. ביטול אחרי שינוי שלא נשמר:
לפי סיכון להציע ״המשך עריכה״ או ״יציאה בלי לשמור״; אם Undo נתמך אפשר
לשקול אותו, לא להבטיח.</p>
<h2 id="l03-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>אירוע</th>
<th>מצב הבא</th>
<th>צעד</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>שמירה עם שעה לא תקינה</td>
<td>שדה עם שגיאה, ערכים נשמרים</td>
<td>תיקון שעה</td>
</tr>
<tr class="even">
<td>תיקון ושליחה, שירות נכשל</td>
<td>טופס עם הודעת מערכת</td>
<td>ניסיון חוזר</td>
</tr>
<tr class="odd">
<td>אישור השמירה</td>
<td>הצלחה</td>
<td>חזרה לפרטים</td>
</tr>
<tr class="even">
<td>יציאה עם שינוי</td>
<td>החלטה על שינויים</td>
<td>המשך עריכה/יציאה</td>
</tr>
</tbody>
</table>
</div><p>הימנע מהאשמה, אל תציג הצלחה מתוך תקווה, ואל תדרוש אישור כפול לכל
קליק. אם לא ברור האם ניסיון הגיע לשרת, מפרט המימוש צריך למנוע פעולה
כפולה או לאמת מצב לפני retry. זכור: שמור הקשר ותן נתיב יציאה.</p>
<p>עבור ל<a href="#/path/entry/m03-u02/practice?anchor=a03">תרגול 3</a> לפני ההמשך.</p>
<p>ביחידה הבאה: ניווט ודפוסי משוב.</p>
`},{unit:`M03-U02`,unitTitle:`טפסים, כתיבה ומניעת שגיאות`,version:`0.1`,slot:`practice`,title:`תרגול ומשוב עצמי`,headingAnchor:`practice-תרגול-ומשוב-עצמי`,body:`<p>בצע תרגולים בקובץ דמה אישי, ללא הגשה או ציון. השתמש בנתוני הדמה
בלבד.</p>
<p><a id="a01" tabindex="-1"></a></p>
<h2 id="practice-תרגול-1-מודרך" tabindex="-1">תרגול 1 — מודרך</h2>
<p>נסה את הפעולה לפי ההנחיה; אפשר להיעזר ברמזים שבשיעור. שמור את הניסיון
לפני פתיחת הדוגמה.</p>
<p>עצב ב-Figma מסך יצירת פעילות עם שם, מקום, תאריך, שעה, משך בדקות
והערה. הפעילות דמיונית. קבע איזה מידע חובה ולמה. צור שני מצבים של אותו
שדה, לפני ואחרי הזנה. הוסף רק Helper נחוץ; שמור על אותו מינוח.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>Label קבוע לכל שדה; דוגמה זמנית אינה Label.</span></label></li>
<li><label><input type="checkbox"><span>חובה/רשות מובן מראש, ופורמט/יחידה גלויים לפני טעות.</span></label></li>
<li><label><input type="checkbox"><span>פעולה ומונחים עקביים, ללא איסוף נתונים לא נחוצים.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>בטופס הזמנת חדר, ״מספר״ בתוך שדה ריק אינו אומר אם מדובר בחדר או בכמות
משתתפים. גם אחרי הזנת 12 המידע חסר. החלף ל״מספר משתתפים (חובה)״ עם
Helper ״יש להזין מספר שלם״ כשנדרש. בדוק את המסך עם הערך 12; ודא שמובנת
משמעותו ושאם קיימת מגבלת קיבולת היא מוסברת מראש ולא מומצאת.</p>
<div class="compare">
<div class="sample bad">
<h3>
הזמנת חדר · לפני
</h3>
<div class="screen">
12
</div>
</div>
<div class="sample good">
<h3>
הזמנת חדר · אחרי
</h3>
<div class="screen">
מספר משתתפים (חובה): 12
</div>
</div>
</div>
</details>
<p><a id="a02" tabindex="-1"></a></p>
<h2 id="practice-תרגול-2-חלקי" tabindex="-1">תרגול 2 — חלקי</h2>
<p>נסה את הפעולה לפי ההנחיה; אפשר להיעזר ברמזים שבשיעור. שמור את הניסיון
לפני פתיחת הדוגמה.</p>
<p>בטופס פעילות מקוונת/פרונטלית בחר מדיניות שימור מקומית. בנה טבלת תנאים
וארבעה מצבים חזותיים: פרונטלי→מקוון אחרי ערך אולם, מקוון ללא קישור,
מקוון עם ״לא כתובת״, מקוון עם כתובת דמה https://example.org/meet. הצג גם
ניסיון שמירה שנכשל מסיבה מערכתית והשאר את הערכים הרלוונטיים. לכל מצב
כתוב מה נשלח ומה לא, מתי ההודעה מופיעה וכיצד ממשיכים.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>לכל תנאי תוצאה מוגדרת; שדה לא רלוונטי אינו חוסם.</span></label></li>
<li><label><input type="checkbox"><span>ערך מוסתר אינו נשלח; שינוי בחירה אינו מאבד קלט בלי מדיניות.</span></label></li>
<li><label><input type="checkbox"><span>שגיאה אחרי הזדמנות להזין; תיקון אפשרי באותו טופס.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>בבקשת השאלת ספר, משלוח דורש כתובת ואיסוף אינו דורש אותה. אם בעת שינוי
לאיסוף כפתור השמירה נשאר חסום בגלל כתובת ריקה, התנאי אינו מסונכרן. הגדר
חובה רק למסלול משלוח, שמור ערך דמה זמני אם מוצדק, והשמט אותו מבקשת
איסוף. בדוק את שני המעברים הלוך ושוב, לא רק התחלה ריקה.</p>
<div class="compare">
<div class="sample bad">
<h3>
השאלת ספר · לפני
</h3>
<div class="screen">
איסוף · כתובת חובה ✕
</div>
</div>
<div class="sample good">
<h3>
השאלת ספר · אחרי
</h3>
<div class="screen">
איסוף · כתובת לא רלוונטית
</div>
</div>
</div>
</details>
<p><a id="a03" tabindex="-1"></a></p>
<h2 id="practice-תרגול-3-עצמאי" tabindex="-1">תרגול 3 — עצמאי</h2>
<p>אפשר להיעזר בחומר, בתיעוד כלי ובסיוע טכני או נגישות שאינם פותרים את
המשימה. לפני משוב מותאם או פתרון מ-AI/חונכת, שמור גרסה ראשונה עצמאית. אם
נתקעת שמור מה הצלחת ומה חסר; לאחר מכן בקש עזרה, וסמן בנפרד גרסה שנעשתה
בסיוע. אין צורך להמציא פגם אם לא מצאת; בדוק חלופה ונמק.</p>
<p>תרחיש עצמאי: סדנת יצירה בחלל ציבורי. פרטים: שם, תאריך ושעה,
פרונטלי/מקוון, אולם/קישור, הערה. עצב מצב יצירה ריק ומצב עריכה עם דוגמה
מלאה. קבע כללי חובה, תלות ופורמט; הצג שגיאת שדה, תיקון, ניסיון שמירה
שנכשל (קלט רלוונטי נשאר), אישור הצלחה ויציאה. השווה ביטול ללא שינוי
וביטול עם שינוי. תעד ברצף מסכים וחצים לפחות נתיב שגיאה→תיקון→שמירה,
ונתיב ביטול. נדרשת הדמיה עריכה, לא backend.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>יצירה שונה מעריכה; חובה/רשות ותלות ברורים.</span></label></li>
<li><label><input type="checkbox"><span>השגיאה מסבירה מה לתקן ליד השדה; סיכום מתאים אם נדרש.</span></label></li>
<li><label><input type="checkbox"><span>שימור קלט בכשל, הצלחה רק מאושרת, Retry מוגדר.</span></label></li>
<li><label><input type="checkbox"><span>ביטול ויציאה עם שינוי מטופלים בהתאם להשלכה.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>בטופס הזמנת חדר, אחרי תקלה המשתמש רואה תוכן ריק. ראיה: המועד שהיה
10:30 נעלם, ולכן אינו יכול לנסות שוב. החזר אותו ומסר ״השמירה לא הושלמה;
הפרטים נשארו״ אם זה אכן נכון. הצג נתיב תיקון לבדיקה, כולל אישור מערכת
לפני הצלחה, וודא שביטול לא מוצג כשמירה. אם הכשל שלך שונה, בחר שינוי אחד
הנוגע להשלכה ולא לצבע; בדוק שוב את כל הנתיב.</p>
<div class="compare">
<div class="sample bad">
<h3>
הזמנת חדר · לפני
</h3>
<div class="screen">
שגיאה · מועד ריק
</div>
</div>
<div class="sample good">
<h3>
הזמנת חדר · אחרי
</h3>
<div class="screen">
שמירה נכשלה · 10:30 · נסה שוב
</div>
</div>
</div>
</details>
<p><a id="reflect" tabindex="-1"></a></p>
<h2 id="practice-רפלקציה" tabindex="-1">רפלקציה</h2>
<p>מה הייתה הראיה שהובילה לשינוי? מה עוד לא נבדק? תעד מה עצמאי ומה
בסיוע, ומה תבדוק מחדש. אפשר לבקש ביקורת אחרי ניסיון, בלי לשתף מידע אישי
או ארגוני.</p>
`},{unit:`M03-U02`,unitTitle:`טפסים, כתיבה ומניעת שגיאות`,version:`0.1`,slot:`glossary`,title:`מילון בהקשר`,headingAnchor:`glossary-מילון-בהקשר`,body:`<ul>
<li><strong>Label / Helper text</strong> — שם נתון גלוי / הסבר לפני
הזנה.</li>
<li><strong>Placeholder</strong> — דוגמה זמנית בתוך שדה, לא תווית.</li>
<li><strong>Validation</strong> — בדיקת תקינות של קלט או תנאי.</li>
<li><strong>Conditional field</strong> — שדה שתלוי בערך אחר.</li>
<li><strong>Error summary</strong> — סיכום שגיאות שמכוון לשדות.</li>
<li><strong>Undo</strong> — ביטול פעולה שבוצעה כאשר המערכת תומכת
בכך.</li>
</ul>
`},{unit:`M03-U03`,unitTitle:`ניווט ודפוסי משוב`,version:`0.1`,slot:`start`,title:`ניווט ודפוסי משוב`,headingAnchor:`start-ניווט-ודפוסי-משוב`,body:`<p>בסיום היחידה: בוחר דפוס ומפרט מעבר בין מצבים באמצעות אבטיפוס קצר.</p>
<p>קדם מומלץ: M03-U01; אין נעילת ניווט. נשתמש בשירות פעילויות קהילתי
דמיוני, ובתרגול החדש נעביר את העיקרון להקשר אזרחי אחר. בכל שיעור בחר
מקור או חלופה מקומית, קרא את הגשר המשותף, נסה את התרגול ורק אז פתח
משוב.</p>
<h2 id="start-מסלול-הלמידה" tabindex="-1">מסלול הלמידה</h2>
<ol type="1">
<li><a href="#/path/entry/m03-u03/l01">Tabs, תפריטים וניווט</a> — מיקום והקשר; <a href="#/path/entry/m03-u03/practice?anchor=a01">תרגול 1</a></li>
<li><a href="#/path/entry/m03-u03/l02">Modal/Drawer/Popover ומתי להשתמש</a> —
הפרעה מול המשך משימה; <a href="#/path/entry/m03-u03/practice?anchor=a02">תרגול 2</a></li>
<li><a href="#/path/entry/m03-u03/l03">Loading/Empty/Error/Success</a> — אירועים,
מצבים ו-Recovery; <a href="#/path/entry/m03-u03/practice?anchor=a03">תרגול 3</a></li>
</ol>
<p><a href="#/path/entry/m03-u03/practice">תרגולים ורפלקציה</a> · <a href="#/path/entry/m03-u03/glossary">מילון</a></p>
`},{unit:`M03-U03`,unitTitle:`ניווט ודפוסי משוב`,version:`0.1`,slot:`l01`,title:`Tabs, תפריטים וניווט`,headingAnchor:`l01-tabs-תפריטים-וניווט`,body:`<p>רכז פעילות רוצה לראות את פרטי הסדנה ואת רשימת המשתתפים, לעבור לפעילות
אחרת ולבטל פרסום. אם כל האפשרויות מופיעות כטאבים, קשה להבין מהו מקום
ומהי פעולה.</p>
<p><strong>בסיום:</strong> תוכל להבדיל ניווט, Tabs ותפריט פעולות ולהראות
מצב נוכחי ונקודת חזרה.</p>
<p><a href="#/path/entry/m03-u03/l01?anchor=example-1">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-1" tabindex="-1"><div class="compare"><div class="sample bad"><h3>לקוי — פעולות מתחזות ליעדים</h3><div class="screen"><h2>סדנת גינון</h2><div class="bar"><span class="tag">פרטים</span><span class="tag">משתתפים</span><span class="tag">כל הפעילויות</span><span class="tag">ביטול פרסום</span></div><p>יום ב׳ · 17:00 · 8 משתתפים</p></div></div><div class="sample good"><h3>מוצלח — הקשר ותפקיד</h3><div class="screen"><div class="hint">‹ כל הפעילויות</div><h2>סדנת גינון</h2><div class="bar"><span style="border-bottom:3px solid #174d8b;font-weight:bold">פרטים</span><span>משתתפים</span><span class="tag">⋯ פעולות</span></div><div class="divider"></div><p>יום ב׳ · 17:00 · 8 משתתפים</p></div></div></div><figcaption>אותם יעדים ופעולות; בגרסה המוצלחת אפשר לזהות הקשר, מצב נוכחי ותפריט משני. התרשים אינו אבטיפוס פעיל.</figcaption></figure><h2 id="l01-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>ב-<a href="https://design-system.service.gov.uk/components/tabs/">GOV.UK Tabs
(G2a)</a> קרא When to use / When not to use ו-Decide between tabs,
accordion and details. ב-<a href="https://design-system.service.gov.uk/components/service-navigation/">Service
navigation (G2b)</a> קרא When to use ופתיחת How it works, עד דוגמה
ראשונה. <a href="https://www.w3.org/WAI/ARIA/apg/patterns/tabs/">APG
Tabs (G2c)</a> ו-<a href="https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/">Menu Button
(G2d)</a> — About This Pattern בלבד לעיון קצר. עצור לפני מקלדת וקוד.
שאל: מתי חלופה מוסתרת מפריעה להשוואה, ומתי המשתמש עובר ליעד חדש?</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l01-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<p>ניווט ראשי או מקומי מחבר בין מקומות: ״לוח פעילויות״, ״הזמנות״. Tabs
מחליפים אזור תוכן בתוך הקשר שמור, למשל פרטים ומשתתפים של אותה סדנה. אם
על המשתמש להשוות זמינות מול רשימת המשתתפים בו זמנית, שני אזורים גלויים
יכולים להתאים יותר. שלבים שחייבים לקרות בסדר אינם בהכרח Tabs.</p>
<p>תפריט פעולות (Menu) מרכז פקודות משניות כמו שכפול והסרה; ניווט קישורים
גם יכול להיפתח ברשימה, אך לא כל dropdown הוא ARIA menu. בדפוס ממשי יש
לבחור סמנטיקה בהתאמה להתנהגות. אין מספר טאבים שחייבים לעבור בו
לתפריט.</p>
<h2 id="l01-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<p>מיקום נוכחי (Current או Selected) שונה מ-Focus. הצג טקסט ברור,
סימן/קו וגם משקל, ולא צבע בלבד. ודא שהכותרת מתאימה לתוכן שנפתח, והקישור
חזרה מביא להקשר הגיוני (למשל הרשימה עם המסנן). בדוק מה קורה אם חוזרים
מהפרטים: האם ברור איזו פעילות נבחרה? זכור: ניווט עונה ״איפה אני״, Tabs
מחליפים תוכן, תפריט פעולות מפעיל פקודה.</p>
<p>עבור ל<a href="#/path/entry/m03-u03/practice?anchor=a01">תרגול 1</a> לפני ההמשך.</p>
<p>בשיעור הבא: Modal/Drawer/Popover ומתי להשתמש.</p>
`},{unit:`M03-U03`,unitTitle:`ניווט ודפוסי משוב`,version:`0.1`,slot:`l02`,title:`Modal/Drawer/Popover ומתי להשתמש`,headingAnchor:`l02-modaldrawerpopover-ומתי-להשתמש`,body:`<p>מנהל לוח פעילויות רוצה לדעת למה סדנה סומנה ״מלאה״, לערוך שעה, ואולי
למחוק פעילות. שלוש משימות שונות אינן דורשות אותו חלון.</p>
<p><strong>בסיום:</strong> תוכל לבחור Modal, Drawer, Popover או מסך מלא
לפי צורך, ולצייר התנהגות פתיחה וסגירה.</p>
<p><a href="#/path/entry/m03-u03/l02?anchor=example-2">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-2" tabindex="-1"><div class="compare"><div class="sample"><h3>Popover · בירור קצר</h3><div class="screen"><p>צילום <span class="tag">מלא ⓘ</span></p><div class="sample"><b>לא נותרו מקומות</b><p>אפשר להצטרף לרשימת המתנה.</p><span class="act secondary">סגירה</span></div><p>גינון · פנוי</p></div></div><div class="sample"><h3>Drawer · עריכת שעה</h3><div class="screen" style="display:grid;grid-template-columns:1fr 1.4fr;gap:8px"><div class="hint">צילום<br>גינון<br>ציור</div><div class="screen"><b>עריכת שעה ×</b><div class="field">18:00</div><span class="act">שמירה</span></div></div></div><div class="sample"><h3>Modal · החלטה קשה להפיכה</h3><div class="dim"><div class="screen"><b>מחיקת פעילות?</b><p>אי אפשר לשחזר אותה.</p><div class="bar"><span class="act secondary focus">ביטול</span><span class="act danger">מחיקה</span></div></div></div></div><div class="sample"><h3>עמוד מלא · עריכה מורכבת</h3><div class="screen"><p class="hint">‹ רשימת פעילויות</p><h2>עריכת פעילות</h2><div class="field">פרטים כלליים</div><div class="field">מועדים ומיקום</div><span class="act">שמירה</span></div></div></div><figcaption>ארבעה דפוסים מקוריים מאותו שירות. מיקוד מסומן ב-Modal, וההבדלים הבדלים בהקשר ובחסימה; התנהגות בפועל דורשת מימוש.</figcaption></figure><h2 id="l02-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>ב-<a href="https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/">APG Dialog
(Modal) (R152)</a> קרא About This Pattern ו-Keyboard Interaction, רק
פתיחה, מיקוד, סגירה וחזרה. ב-<a href="https://ant.design/components/drawer/">Ant Drawer (G3a)</a> ו-<a href="https://ant.design/components/popover/">Ant Popover (G3b)</a> קרא
When To Use ו-Basic example אם זמין, ללא API או קוד. שאל: מה נשאר ברקע
ואילו פעולות זמינות בו? הדוגמאות אינן בחירת ספרייה או הוכחת נגישות.</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l02-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>צורך</th>
<th>דפוס אפשרי</th>
<th>התנהגות</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>בירור קצר ״למה מלא?״</td>
<td>Popover מעוגן</td>
<td>מידע/פעולה קצרה ליד הטריגר</td>
</tr>
<tr class="even">
<td>עריכת פרטים בהקשר רשימה</td>
<td>Drawer</td>
<td>פנל צדדי; הגדר אם הרקע פעיל</td>
</tr>
<tr class="odd">
<td>אישור פעולה קשה להפיכה</td>
<td>Modal</td>
<td>חוסם אינטראקציה ברקע עד סיום או סגירה</td>
</tr>
<tr class="even">
<td>תהליך עריכה ארוך</td>
<td>מסך מלא</td>
<td>מרחב נפרד, חזרה ברורה</td>
</tr>
</tbody>
</table>
</div><p>Drawer אינו בהכרח Modal; מה שמבדיל הוא התנהגות, לא הצורה. Tooltip הוא
תיאור קצר ולא מקום לפעולה או מידע חיוני התלוי ב-hover בלבד.</p>
<h2 id="l02-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<p>לכל דפוס רשום trigger, מה נפתח, היכן Initial focus (לפי תוכן וסיכון;
לפעולה קשה להפיכה אפשר למקד בביטול), מה עושה Escape, דרך סגירה גלויה ומה
קורה אחרי סגירה. Modal צריך להגביל Tab לרכיבים בתוכו עד יציאה נגישה;
החזרה בדרך כלל לטריגר, או ליעד הגיוני אם הטריגר נעלם. ב-Drawer לא חוסם
אין מלכודת כזו. ב-Popover עם פעולה צריך דרך גישה גם במקלדת. בתוכן לא
שמור, השתמש בהחלטה מ-U02. מפרט זה עדיין אינו בדיקת runtime. זכור: הפרעה
מוצדקת לפי המשימה.</p>
<p>עבור ל<a href="#/path/entry/m03-u03/practice?anchor=a02">תרגול 2</a> לפני ההמשך.</p>
<p>בשיעור הבא: Loading/Empty/Error/Success.</p>
`},{unit:`M03-U03`,unitTitle:`ניווט ודפוסי משוב`,version:`0.1`,slot:`l03`,title:`Loading/Empty/Error/Success`,headingAnchor:`l03-loadingemptyerrorsuccess`,body:`<p>משתמש פותח רשימת פעילויות ורואה מסך לבן. האם הרשימה נטענת, אין
פעילויות, מסנן הסתיר אותן או שהשירות נכשל? כל מצב דורש מסר ופעולה
אחרים.</p>
<p><strong>בסיום:</strong> תוכל לבנות מפת מצבים ולהדגים נתיב תקין
וכשל/התאוששות באבטיפוס קצר.</p>
<p><a href="#/path/entry/m03-u03/l03?anchor=example-3">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-3" tabindex="-1"><div class="compare"><div class="sample"><h3>Loading</h3><div class="screen"><h2>פעילויות</h2><p class="hint">◌ טוען פעילויות…</p><div style="height:12px;background:#dae4ef;border-radius:5px"></div></div></div><div class="sample"><h3>Empty · אין נתונים</h3><div class="screen"><h2>פעילויות</h2><p>אין פעילויות עדיין.</p><span class="act secondary">יצירת פעילות (אם מורשה)</span></div></div><div class="sample"><h3>Empty · אין תוצאות מסנן</h3><div class="screen"><h2>פעילויות</h2><span class="tag">מסנן: צילום</span><p>אין תוצאות לצילום.</p><span class="act secondary">ניקוי מסנן</span></div></div><div class="sample"><h3>Error</h3><div class="screen"><h2>פעילויות</h2><p class="err">לא הצלחנו לטעון את הרשימה.</p><span class="act">נסה שוב</span></div></div><div class="sample"><h3>Success</h3><div class="screen"><h2>פעילויות</h2><p style="color:#237454">✓ הפעילות נשמרה</p><span class="act secondary">חזרה לרשימה</span></div></div></div><div class="steps" dir="rtl" style="display:flex;flex-direction:row;flex-wrap:wrap"><span>כשל</span> ← <span>נסה שוב</span> ← <span>טעינה</span></div><figcaption>מצבים שונים באותו הקשר. תרשים Retry חוזר לטעינה, לא להצלחה אוטומטית. הדגמה חזותית אינה אבטיפוס פעיל.</figcaption></figure><h2 id="l03-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>ב-<a href="https://www.carbondesignsystem.com/building-blocks/core/patterns/empty-states">Carbon
Empty states (R179)</a> קרא Type/use cases, No data ו-error management.
ב-<a href="https://www.carbondesignsystem.com/building-blocks/core/patterns/notifications">Carbon
Notifications (R177)</a> קרא Notification priority, General user action,
Notification message; ב-<a href="https://www.nngroup.com/articles/designing-for-waits-and-interruptions/">NN/g
waits (R131)</a> פתיחה וחמש ההנחיות רק בקשר להמתנה ולשמירת הקשר. עצור
לאחריהם, בלי סקירת העמודים המלאים. איזה מסר שייך להמתנה, ואיזה לפעולה
שאושרה? <a href="https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma">Figma
Guide to prototyping (R217)</a> — Create connections ו-Create
interactions and animations רק hotspot, trigger/action, preview. דלג על
אנימציה ולוגיקה מורכבת.</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l03-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>מצב</th>
<th>משמעות</th>
<th>מסר/פעולה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Loading</td>
<td>הבקשה עדיין בתהליך</td>
<td>״טוען פעילויות״, לא ETA מומצא</td>
</tr>
<tr class="even">
<td>Empty</td>
<td>אין פעילויות</td>
<td>״אין פעילויות עדיין״ + יצירה אם מורשה</td>
</tr>
<tr class="odd">
<td>Filter empty</td>
<td>אין התאמה למסנן</td>
<td>״אין תוצאות״ + שינוי/ניקוי מסנן</td>
</tr>
<tr class="even">
<td>Error</td>
<td>השירות נכשל</td>
<td>״לא הצלחנו לטעון״ + Retry/חזרה</td>
</tr>
<tr class="odd">
<td>Success</td>
<td>הפעולה אושרה</td>
<td>״הפעילות נשמרה״ + יעד מתאים</td>
</tr>
</tbody>
</table>
</div><p>הצג התקדמות אמיתית כשיש מדד אמין, אחרת אינדיקציה לא קצובה. אל תחשוף
מידע שאין הרשאה לראות. משוב קצר מתאים לפעולה קלה עם תוצאה גלויה; תקלה
שדורשת טיפול עדיף שתישאר גלויה. אין חובה לאיור או Toast.</p>
<h2 id="l03-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<p>צור מפת מעבר: רשימה בטעינה → (התקבלו נתונים) רשימה → (מסנן) ריק מסונן
→ ניקוי → רשימה; או טעינה → (כשל) שגיאה → Retry → טעינה; פעולה → תשובה
מאושרת → הצלחה. שמור את המסנן והקשר לפי הצורך.</p>
<h2 id="l03-הכנה-מעשית-prototype-ב-figma" tabindex="-1">הכנה מעשית: Prototype ב-Figma</h2>
<p>נדרשת הרשאת עריכה לקובץ Design. ההוראות מבוססות על המקור שנבחר; הממשק
לא אומת בפועל בעורך. אם אין גישה, סדר כרטיסים עם חצים ידנית; זה מכין
לתרגיל אך אינו אבטיפוס עריך.</p>
<ol type="1">
<li>צור Frames נפרדים בשמות Loading, List, Empty, Filter empty, Error,
Success. העתק את כותרת הרשימה והמסנן למצבים שבהם הם רלוונטיים; הוסף
מסרים ופעולות. סמן ״הדמיה״ ליד בקרים שמייצגים תשובת שרת.</li>
<li>בחר שכבת פעולה בתוך Loading (למשל ״הדמיית תשובה תקינה״). עבור
ללשונית Prototype. צור חיבור מה-handle של השכבה לפריים List. בחלונית
Interaction בחר On click / Navigate to ואת היעד; בלי אנימציה
מיוחדת.</li>
<li>שחזר ל״הדמיית כשל״→Error, ״נסה שוב״→Loading, מסנן→Filter empty,
ניקוי→List, הדמיית ״אין נתונים״→Empty, ופעולה עם תגובה מאושרת→Success.
צור חזרה לרשימה. בדוק כל יעד בשמות הפריימים.</li>
<li>בחר Loading כנקודת התחלה של flow (אם נדרש) ופתח Present/Preview
באמצעות כפתור ההצגה. הפעל כל קישור לפי הרצף; אם לחיצה לא עובדת, חזור
ובדוק את השכבה, ה-trigger והיעד. אין backend או טיימר: אתה מדמה אירועים
ידנית.</li>
</ol>
<p>זכור: מסר מספר מה קרה, פעולה מאפשרת להמשיך, ופרוטוטייפ מציג קשרי
מסכים בלבד.</p>
<p>עבור ל<a href="#/path/entry/m03-u03/practice?anchor=a03">תרגול 3</a> לפני ההמשך.</p>
<p>ביחידה הבאה: נגישות ו־RTL בפועל.</p>
`},{unit:`M03-U03`,unitTitle:`ניווט ודפוסי משוב`,version:`0.1`,slot:`practice`,title:`תרגול ומשוב עצמי`,headingAnchor:`practice-תרגול-ומשוב-עצמי`,body:`<p>בצע תרגולים בקובץ דמה אישי, ללא הגשה או ציון. השתמש בנתוני הדמה
בלבד.</p>
<p><a id="a01" tabindex="-1"></a></p>
<h2 id="practice-תרגול-1-מודרך" tabindex="-1">תרגול 1 — מודרך</h2>
<p>נסה את הפעולה לפי ההנחיה; אפשר להיעזר ברמזים שבשיעור. שמור את הניסיון
לפני פתיחת הדוגמה.</p>
<p>צור מסך ״סדנת גינון״ עם שם פעילות, שעה, מספר משתתפים וסטטוס. הראה
מעבר לרשימת פעילויות, Tabs לפרטים ומשתתפים, ותפריט לפעולות שכפול וביטול
פרסום. צור גרסה חלופית שבה המשתמש חייב להשוות שעת פעילות למשתתפים יחד.
סמן מצב נוכחי וחזרה.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>אפשר למצוא את המיקום הנוכחי גם בלי צבע.</span></label></li>
<li><label><input type="checkbox"><span>Tabs שומרים הקשר; מעבר לרשימה מובחן מפעולה.</span></label></li>
<li><label><input type="checkbox"><span>צורך בהשוואה מטופל; יש נקודת חזרה ברורה.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>בניהול ספרייה, ״פרטים״, ״קוראים״ ו״מחיקת ספר״ באותה שורת Tabs מרמזים
שכל השלוש מציגות תוכן. העבר מחיקה לפעולת תפריט והגדר תגובה וסיכון. אם
זמינות וקוראים נדרשים להשוואה, הצג שניהם יחד. בדוק את הכותרת והנתיב
חזרה. זו בדיקה עצמית, לא מחקר שימושיות.</p>
<div class="compare">
<div class="sample bad">
<h3>
קטלוג ספרייה · לפני
</h3>
<div class="screen">
פרטים | קוראים | מחיקה
</div>
</div>
<div class="sample good">
<h3>
קטלוג ספרייה · אחרי
</h3>
<div class="screen">
פרטים | קוראים | ⋯ פעולות
</div>
</div>
</div>
</details>
<p><a id="a02" tabindex="-1"></a></p>
<h2 id="practice-תרגול-2-חלקי" tabindex="-1">תרגול 2 — חלקי</h2>
<p>נסה את הפעולה לפי ההנחיה; אפשר להיעזר ברמזים שבשיעור. שמור את הניסיון
לפני פתיחת הדוגמה.</p>
<p>בנה שלושה מצבי פתיחה מעל רשימת פעילויות: מידע קצר על זמינות, עריכת
שעה ומחיקה שאינה הפיכה. בחר דפוס לכל אחד ונמק למה לא חלופה. סמן בחצים
trigger→פתיחה→מיקוד→סגירה→חזרה. ציין האם הרקע זמין ואיך נוהגים בשינוי לא
שמור. עבור עריכה ארוכה שקול מסך מלא.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>חסימה רק כשהיא מוצדקת; דרך סגירה גלויה.</span></label></li>
<li><label><input type="checkbox"><span>סדר מיקוד וחזרה מפורשים, Escape לפי התנהגות.</span></label></li>
<li><label><input type="checkbox"><span>שינויים לא שמורים מטופלים; מפרט רקע עקבי.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>במערכת השאלת ציוד, פרטי ״זמינות״ מוצגים בתוך Modal שמונע השוואה
לשורות אחרות. הפוך למידע מעוגן קצר או פנל לא חוסם; בדוק שהטריגר נשאר
מזוהה, שהמידע נגיש גם בלי hover, ושסגירה מחזירה למקום הגיוני. לחלופין
פעולה בלתי הפיכה יכולה להצדיק Modal; בדוק מה קורה לרקע וליציאה.</p>
<div class="compare">
<div class="sample bad">
<h3>
השאלת ציוד · לפני
</h3>
<div class="screen">
חלון חוסם: זמינות
</div>
</div>
<div class="sample good">
<h3>
השאלת ציוד · אחרי
</h3>
<div class="screen">
מידע מעוגן: זמינות · סגירה
</div>
</div>
</div>
</details>
<p><a id="a03" tabindex="-1"></a></p>
<h2 id="practice-תרגול-3-מודרך" tabindex="-1">תרגול 3 — מודרך</h2>
<p>נסה את הפעולה לפי ההנחיה; אפשר להיעזר ברמזים שבשיעור. שמור את הניסיון
לפני פתיחת הדוגמה.</p>
<p>הכן פרוטוטייפ מודרך לרשימת פעילויות לפי מפת המצבים למעלה. נתוני דמה:
יוגה, קרמיקה, גינון. מסנן ״צילום״ אינו מחזיר תוצאות. בחר ״גינון״ והדגם
תשובת הצלחה לאחר שמירה. לפני חיבור קישורים אפשר לבקש רמז לבניית חיבור;
תעד אם נעזרת בו. נסה נתיב תקין ונתיב כשל→Retry→הצלחה; רשום מאיזה Frame
לאיזה Frame עבר כל אירוע ומצב שלא נבדק.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>טעינה, ריק ראשוני וריק מסונן מובחנים.</span></label></li>
<li><label><input type="checkbox"><span>כשל מסביר מה אפשר לעשות; אין הצלחה מזויפת.</span></label></li>
<li><label><input type="checkbox"><span>מעבר תקין וחזרה אחת לפחות, ובדיקת קישורים בעורך אם זמין.</span></label></li>
<li><label><input type="checkbox"><span>סימון Simulation; לא לטעון שזה מימוש או בדיקת משתמשים.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>בדוגמת קטלוג ספרים, חיפוש שאין לו התאמה מוצג ״אין ספרים״, ופעולת
היצירה אינה רלוונטית לקורא. הראיה: הסרת מסנן מחזירה עשרה ספרים. שנה
ל״אין תוצאות לחיפוש״ והוסף ניקוי חיפוש. בדוק גם מסלול שבו בקשת השירות
נכשלת; שם Retry מתאים. הצג הצלחה רק לאחר אירוע דמה מאושר, ואז בדוק את
החזרה.</p>
<div class="compare">
<div class="sample bad">
<h3>
קטלוג ספרים · לפני
</h3>
<div class="screen">
אין ספרים
</div>
</div>
<div class="sample good">
<h3>
קטלוג ספרים · אחרי
</h3>
<div class="screen">
אין תוצאות לחיפוש · ניקוי
</div>
</div>
</div>
</details>
<p><a id="reflect" tabindex="-1"></a></p>
<h2 id="practice-רפלקציה" tabindex="-1">רפלקציה</h2>
<p>מה הייתה הראיה שהובילה לשינוי? מה עוד לא נבדק? תעד מה עצמאי ומה
בסיוע, ומה תבדוק מחדש. אפשר לבקש ביקורת אחרי ניסיון, בלי לשתף מידע אישי
או ארגוני.</p>
`},{unit:`M03-U03`,unitTitle:`ניווט ודפוסי משוב`,version:`0.1`,slot:`glossary`,title:`מילון בהקשר`,headingAnchor:`glossary-מילון-בהקשר`,body:`<ul>
<li><strong>Tabs</strong> — אזורים חלופיים בתוך הקשר אחד.</li>
<li><strong>Menu</strong> — רשימת פעולות או אפשרויות; לא כל dropdown הוא
תפריט סמנטי.</li>
<li><strong>Modal / Drawer</strong> — חלון חוסם רקע / פנל צדדי שיכול
לחסום או לא.</li>
<li><strong>Popover / Tooltip</strong> — מידע או פעולה מעוגנים / תיאור
קצר בלבד.</li>
<li><strong>Loading / Empty / Error / Success</strong> — המתנה, ריק,
תקלה, הצלחה מאושרת.</li>
<li><strong>Prototype / Hotspot</strong> — הדמיית מעברים / אזור שמתחיל
אינטראקציה.</li>
</ul>
`},{unit:`M03-U04`,unitTitle:`נגישות ו־RTL בפועל`,version:`0.1`,slot:`start`,title:`נגישות ו־RTL בפועל`,headingAnchor:`start-נגישות-וrtl-בפועל`,body:`<p>בסיום היחידה: מתקן טופס בשני כיוונים ומפריד ראיה חזותית ממפרט ובדיקת
מימוש.</p>
<p>קדם מומלץ: M03-U02/U03; אין נעילת ניווט. נשתמש בשירות פעילויות קהילתי
דמיוני, ובתרגול החדש נעביר את העיקרון להקשר אזרחי אחר. בכל שיעור בחר
מקור או חלופה מקומית, קרא את הגשר המשותף, נסה את התרגול ורק אז פתח
משוב.</p>
<h2 id="start-מסלול-הלמידה" tabindex="-1">מסלול הלמידה</h2>
<ol type="1">
<li><a href="#/path/entry/m03-u04/l01">WCAG ו-POUR ברמת מעצב, כולל כותרות, חלופות
טקסט וגבולות בדיקה</a> — איתור חסמים וסיווג ראיות; <a href="#/path/entry/m03-u04/practice?anchor=a01">תרגול 1</a></li>
<li><a href="#/path/entry/m03-u04/l02">מקלדת, focus, מטרות לחיצה וסמנטיקה</a> —
רצף מיקוד ומפרט מטרות; <a href="#/path/entry/m03-u04/practice?anchor=a02">תרגול 2</a></li>
<li><a href="#/path/entry/m03-u04/l03">RTL/LTR, טקסט מעורב ו-reflow</a> — כיוון,
תוכן ארוך ורוחב צר; <a href="#/path/entry/m03-u04/practice?anchor=a03">תרגול 3</a></li>
</ol>
<p><a href="#/path/entry/m03-u04/practice">תרגולים ורפלקציה</a> · <a href="#/path/entry/m03-u04/glossary">מילון</a></p>
`},{unit:`M03-U04`,unitTitle:`נגישות ו־RTL בפועל`,version:`0.1`,slot:`l01`,title:`WCAG ו-POUR ברמת מעצב, כולל כותרות, חלופות טקסט וגבולות בדיקה`,headingAnchor:`l01-wcag-ו-pour-ברמת-מעצב-כולל-כותרות-חלופות-טקסט-וגבולות-בדיקה`,body:`<p>בטופס רישום לפעילות נראית כותרת גדולה, סמל לוח שנה ללא שם ושדה שקשה
לקרוא. אדם עם קורא מסך או ראייה מוגבלת עלול לפגוש מסך שונה לחלוטין
מהמראה ב-Figma.</p>
<p><strong>בסיום:</strong> תוכל להבחין בין ארבעת עקרונות הנגישות, לבדוק
כמה חסמים חזותיים ולנסח דרישות מימוש בלי להכריז תאימות.</p>
<p><a href="#/path/entry/m03-u04/l01?anchor=example-1">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-1" tabindex="-1"><div class="compare"><div class="sample bad"><h3>לקוי — מידע תלוי במראה</h3><div class="screen"><p style="font-size:21px;font-weight:bold">רישום לפעילות</p><div style="background:#dce8f2;height:35px;border-radius:6px">▧</div><p style="color:#bfc7d1">צילום</p><div class="field">—</div><span class="tag">▣</span><p style="color:#bfc7d1">נדרש אישור</p></div></div><div class="sample good"><h3>מוצלח — מידע ודרישה</h3><div class="screen"><h2>רישום לפעילות</h2><div style="background:#dce8f2;height:35px;border-radius:6px">▧ תמונת מקום</div><p>צילום</p><b>תאריך הפעילות</b><div class="field">—</div><span class="tag">▣ בחירת תאריך</span><p>נדרש אישור</p></div></div></div><figcaption>בגרסה המתוקנת מידע קריא ותווית קבועה; במפרט קבע H1 למסך, תמונה דקורטיבית או תיאור מידע לפי תפקידה, ושם ״בחירת תאריך״. המחשה אינה ראיה לסמנטיקה אמיתית.</figcaption></figure><h2 id="l01-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>ב-<a href="https://www.w3.org/WAI/fundamentals/accessibility-principles/">W3C
Accessibility Principles (R148)</a> קרא Web accessibility standards
ופתיחת ארבעה סעיפי POUR, דוגמה מכל סעיף ובפרט Text alternatives for
non-text content. ב-<a href="https://www.w3.org/WAI/tutorials/images/decision-tree/">WAI alt
Decision Tree (R155)</a> עבור על עץ ההחלטה בלבד. ב-<a href="https://www.w3.org/WAI/test-evaluate/preliminary/">Easy Checks
(R153)</a> קרא Introduction, Headings ו-Image text alternatives, לא
הוראות ישנות לתוספים. שאל: מה אפשר להבין בלי לראות תמונה? מה צריך להגדיר
מעבר לציור? עצור אחרי הדוגמאות.</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l01-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<p>A, AA, AAA הן רמות דרישות מצטברות; רשימת בדיקות קצרה אינה מכסה את
התקן כולו.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<colgroup>
<col style="width: 33%">
<col style="width: 33%">
<col style="width: 33%">
</colgroup>
<thead>
<tr class="header">
<th>עיקרון</th>
<th>פירוש</th>
<th>דוגמה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Perceivable — ניתן לתפיסה</td>
<td>מידע מגיע גם בדרך חלופית</td>
<td>טקסט ״מלא״ לצד צבע</td>
</tr>
<tr class="even">
<td>Operable — ניתן להפעלה</td>
<td>ניתן להגיע ולפעול</td>
<td>פקד פתיחת תאריך נגיש במקלדת</td>
</tr>
<tr class="odd">
<td>Understandable — ניתן להבנה</td>
<td>תפקיד והתנהגות צפויים</td>
<td>תווית ״תאריך פעילות״, לא ״כאן״</td>
</tr>
<tr class="even">
<td>Robust — איתן</td>
<td>מידע סמנטי ניתן לפירוש במימוש</td>
<td>שם, תפקיד ומצב לפקד</td>
</tr>
</tbody>
</table>
</div><p>כותרת סמנטית אינה רק טקסט גדול; דרגה וסדר נקבעים לפי מבנה המסמך.
לתמונה מידעית ספק משמעות, לתמונה דקורטיבית אין צורך בהקראה (ב-HTML
לעיתים alt ריק), ולסמל שהוא פעולה ספק שם לפעולה (למשל ״בחירת תאריך״); אל
תכפיל אותו עם תווית סמוכה. תרשים מורכב עשוי לדרוש תיאור מפורט או נתונים
מקבילים, מדיה חלופות לפי סוגה.</p>
<h2 id="l01-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<p>WCAG 2.2 ברמה AA הוא יעד הפרויקט, לא אישור משפטי או הצהרת התאמה.</p>
<p>בדוק זוג צבעים אחד בעיצוב החדש בעזרת שיטת M02: טקסט רגיל לפחות 4.5:1
לפי WCAG AA (טקסט גדול 3:1 לפי הגדרת התקן, בכפוף לחריגים). בדוגמה,
#BFC7D1 על #FFFFFF נותן יחס 1.71:1 ולכן אינו מתאים לטקסט רגיל; #182C40
על #FFFFFF נותן 14.26:1. הבדיקה מתייחסת לזוג הצבעים בלבד. אין צורך לשחזר
את שיעור הצבע. רשום בנפרד מה נראה בעיצוב (טקסט/ניגודיות), מהו מפרט
(heading level, name, alt, order), ומה ידרוש בדפדפן ובטכנולוגיה מסייעת.
לא כל חסם נגישות ניתן למדידה אוטומטית. זכור: עיצוב נגיש הוא החלטות
ובדיקות, לא תווית תאימות.</p>
<p>עבור ל<a href="#/path/entry/m03-u04/practice?anchor=a01">תרגול 1</a> לפני ההמשך.</p>
<p>בשיעור הבא: מקלדת, focus, מטרות לחיצה וסמנטיקה.</p>
`},{unit:`M03-U04`,unitTitle:`נגישות ו־RTL בפועל`,version:`0.1`,slot:`l02`,title:`מקלדת, focus, מטרות לחיצה וסמנטיקה`,headingAnchor:`l02-מקלדת-focus-מטרות-לחיצה-וסמנטיקה`,body:`<p>משתמש ממלא טופס במקלדת. הוא מגיע ל״שמירה״ לפני השדות, או שהמיקוד נעלם
מאחורי שכבה צפה. משתמש מצביע מתקשה ללחוץ על אייקון זעיר.</p>
<p><strong>בסיום:</strong> תוכל להגדיר סדר מיקוד, שמות ותפקידים, אזור
לחיצה ותכנית בדיקה.</p>
<p><a href="#/path/entry/m03-u04/l02?anchor=example-2">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-2" tabindex="-1"><div class="compare"><div class="sample bad"><h3>לקוי — סדר לא תואם משימה</h3><div class="screen"><div class="field">3 · שם פעילות</div><p>2 · ☐ תזכורת</p><div class="bar"><span class="act">1 · שמירה</span><span>4 · חזרה</span></div></div></div><div class="sample good"><h3>מוצלח — רצף מוצע</h3><div class="screen"><div class="field focus">1 · שם פעילות</div><p>2 · ☐ תזכורת</p><div class="bar"><span class="act">3 · שמירה</span><span>4 · חזרה</span></div></div></div></div><div class="screen" style="margin-top:12px"><div class="bar"><span style="display:inline-flex;width:32px;height:32px;align-items:center;justify-content:center;border:1px dashed #174d8b"><span style="display:inline-flex;width:16px;height:16px;font:16px/16px Arial;align-items:center;justify-content:center">×</span></span><span>32×32 אזור מטרה · 16×16 סמל (CSS בדמו)</span></div></div><figcaption>אותן תחנות, מספרים מציינים מפרט סדר ולא חלק מהתוויות עצמן. מסגרת מקווקוות מציגה את גבול אזור המטרה, בלי להגדיל את הסמל. דוגמת אזור סטטית אינה כפתור אמיתי.</figcaption></figure><h2 id="l02-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>ב-<a href="https://www.w3.org/WAI/test-evaluate/preliminary/">Easy
Checks (R153)</a> קרא Keyboard access and visual focus / What to check
for, וב-Forms, labels, and errors רק Labels ו-Required fields. ב-<a href="https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html">W3C
Target Size Minimum (R289)</a> קרא SC, Intent ו-Exceptions. בדוק האם
גודל האייקון שווה לאזור הלחיצה. עצור לפני מעבר למסמך התקן כולו. אפשר
לתרגל על <a href="https://www.w3.org/WAI/demos/bad/after/survey">WAI BAD
after survey</a> אם נפתח; המקור לא נבדק בפועל בעורך המקומי. החלופה
המקומית להלן.</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l02-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<p>Tab ו-Shift+Tab עוברים בין יעדי מיקוד; Enter/Space וחיצים לפי סוג
הרכיב (למשל בחירות בתוך קבוצת Radio או Tabs). לא כל פריט ב-widget הוא
תחנת Tab. אין מלכודת מקלדת; ב-Modal המיקוד מוגבל זמנית לחלון עם דרך
סגירה נגישה וחזרה הגיונית. מצביע ומקלדת אינם תחליפים זה לזה.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<colgroup>
<col style="width: 50%">
<col style="width: 50%">
</colgroup>
<thead>
<tr class="header">
<th>מקרה</th>
<th>בדיקה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>אייקון 16×16 בתוך אזור מטרה 32×32</td>
<td>אזור המטרה, לא גודל האיור, הוא הרלוונטי ל-2.5.8</td>
</tr>
<tr class="even">
<td>שתי מטרות קטנות וצמודות</td>
<td>לבדוק גודל או מרווח לפי החריג, לא להניח שעומדות בדרישה</td>
</tr>
</tbody>
</table>
</div><p>SC 2.5.8 AA דורש מינימום 24×24 CSS px בכפוף לחריגים (spacing,
equivalent, inline, user-agent, essential). אין כלל שכל כפתור הוא 44px.
Figma אינו מודד CSS בפועל.</p>
<h2 id="l02-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<p>מיקוד המקלדת חייב להיות נראה (WCAG 2.4.7 AA). בנוסף, הרכיב שמקבל
מיקוד במקלדת אינו יכול להיות מוסתר כולו על ידי תוכן שיצר מחבר האתר
(2.4.11 AA); אין זו דרישה לנראות מלאה של הרכיב. אלו שתי בדיקות נפרדות,
ומצב Focus מצויר אינו הוכחה לעמידה באחת מהן במימוש הסופי.</p>
<p>Accessible name / Role / State הם מאפייני המימוש: ״קבלת תזכורת״,
Checkbox, מסומן או לא מסומן; תווית חזותית בלבד אינה הוכחה. עדכוני סטטוס
דינמיים צריכים להיחשף לפי צורך בלי העברת Focus מיותרת. תרשים הסדר מציע
מפרט, והדמו הבא נותן בדיקת מקלדת בסיסית אמיתית בלבד. נסה Tab, Shift+Tab,
Space ב-checkbox ו-Enter בקישור; אל תכניס מידע אמיתי. שים לב שטבעת מיקוד
אינה מעידה שהקורא מסביר את המצב.</p>
<div id="l02-keyboard-demo" class="screen" tabindex="-1">
<h2>
דמו מקומי — בחירת פעילות
</h2>
<label for="l02-demo-name">שם פעילות (חובה)</label>
<input id="l02-demo-name" class="field" type="text" required placeholder="לדוגמה: צילום" autocomplete="off">
<label><input type="checkbox"> קבלת תזכורת (דמה)</label>
<div class="bar">
<button type="button" id="l02-demo-save">
בדיקת כפתור
</button>
<a href="#/path/entry/m03-u04/practice?anchor=a02">מעבר לתרגול</a>
</div>
<p role="status">
כפתור דמה אינו שומר נתונים ואינו שולח דבר.
</p>
</div>
<p>זכור: בדיקה חזותית ושימוש בסיסי במקלדת משלימים זה את זה; קורא מסך
ומצב דינמי עדיין דורשים בדיקה.</p>
<p>עבור ל<a href="#/path/entry/m03-u04/practice?anchor=a02">תרגול 2</a> לפני ההמשך.</p>
<p>בשיעור הבא: RTL/LTR, טקסט מעורב ו-reflow.</p>
`},{unit:`M03-U04`,unitTitle:`נגישות ו־RTL בפועל`,version:`0.1`,slot:`l03`,title:`RTL/LTR, טקסט מעורב ו-reflow`,headingAnchor:`l03-rtlltr-טקסט-מעורב-ו-reflow`,body:`<p>טופס עברי מוצג מימין לשמאל, אך קוד הפעילות DA-123 והשעה 15:30 התהפכו.
במסך צר נעלם כפתור שמירה. התאמה לשפה אינה רק שיקוף.</p>
<p><strong>בסיום:</strong> תוכל לתקן שתי גרסאות RTL/LTR, להגדיר טקסט
דו-כיווני ובדיקות reflow, ולהפריד בין צפוי לנבדק.</p>
<p><a href="#/path/entry/m03-u04/l03?anchor=example-3">התבונן בהמחשה
המקורית</a>.</p>
<figure id="example-3" tabindex="-1"><p><strong>אותו טופס בכל חלונית — 220 CSS px (כולל שוליים פנימיים ומסגרת).</strong></p><div style="display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start"><div class="sample bad" style="flex:0 0 auto;width:250px;max-width:100%;padding:14px"><h3>לקוי — RTL</h3><div class="screen" dir="rtl" lang="he" style="box-sizing:border-box;width:220px;overflow:hidden"><h2>הזמנת פעילות</h2><div>פעילות <bdo dir="rtl">DA-123</bdo> — <bdo dir="rtl">15:30</bdo></div><div><bdi dir="ltr">demo@example.org</bdi></div><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">פרטים נוספים לצורך התאמת המקום למשתתפים</b><div class="field">—</div><div class="bar" style="display:flex;flex-wrap:nowrap;overflow:hidden;gap:8px"><span class="act secondary" style="flex:0 0 100%;white-space:nowrap">חזרה →</span><span class="act" style="flex-shrink:0;white-space:nowrap">שמירה</span></div></div><p class="hint">תווית נחתכת וחזרה דוחקת את השמירה מעבר לשטח הגלוי.</p></div><div class="sample good" style="flex:0 0 auto;width:250px;max-width:100%;padding:14px"><h3>מתוקן — RTL</h3><div class="screen" dir="rtl" lang="he" style="box-sizing:border-box;width:220px;overflow:hidden"><h2>הזמנת פעילות</h2><div>פעילות <bdi dir="ltr">DA-123</bdi> — <bdi dir="ltr">15:30</bdi></div><div><bdi dir="ltr">demo@example.org</bdi></div><b style="display:block;white-space:normal;overflow-wrap:anywhere">פרטים נוספים לצורך התאמת המקום למשתתפים</b><div class="field">—</div><div class="bar" style="display:flex;flex-wrap:wrap;gap:8px"><span class="act secondary" style="white-space:nowrap">חזרה →</span><span class="act" style="flex-shrink:0;white-space:nowrap">שמירה</span></div></div><p class="hint">התווית נעטפת; שתי הפעולות גלויות.</p></div><div class="sample good" style="flex:0 0 auto;width:250px;max-width:100%;padding:14px"><h3>מתוקן — LTR</h3><div class="screen" dir="ltr" lang="en" style="box-sizing:border-box;width:220px;overflow:hidden"><h2>Activity booking</h2><div>Activity <bdi dir="ltr">DA-123</bdi> — <bdi dir="ltr">15:30</bdi></div><div><bdi dir="ltr">demo@example.org</bdi></div><b style="display:block;white-space:normal;overflow-wrap:anywhere">Additional details to adapt the venue for participants</b><div class="field">—</div><div class="bar" style="display:flex;flex-wrap:wrap;gap:8px"><span class="act secondary" style="white-space:nowrap">← Back</span><span class="act" style="flex-shrink:0;white-space:nowrap">Save</span></div></div><p class="hint">התווית נעטפת; שתי הפעולות גלויות.</p></div></div><figcaption>אותם נתונים, אותה תווית ואותן פעולות בכל חלונית צרה. בגרסה הלקויה כיוון הקוד והשעה נכפה בכוונה, הטקסט נחתך וכפתור השמירה נמצא מחוץ לאזור הגלוי. בגרסאות המתוקנות מבודדים את כיוון הקוד, השעה והכתובת (לא הופכים תווים ידנית), מאפשרים גלישה לשורות ומשאירים שמירה וחזרה נגישות חזותית. זו השוואה מבוקרת להמחשה, לא בדיקת reflow או הצהרת תאימות WCAG של מוצר אמיתי.</figcaption></figure><h2 id="l03-ללמוד-מהמקור" tabindex="-1">ללמוד מהמקור</h2>
<p>ב-<a href="https://www.w3.org/International/questions/qa-html-dir">W3C
Structural markup RTL (R025)</a> קרא Quick answer ופתיחת Setting
direction at document level / Base direction. ב-<a href="https://www.w3.org/International/articles/inline-bidi-markup/">Inline
bidi markup (R026)</a> קרא Quick answer עד דוגמת תוכן בכיוון לא ידוע.
ב-<a href="https://www.w3.org/WAI/WCAG22/Understanding/reflow.html">Understanding
Reflow (R290)</a> קרא SC ו-Intent/exception. עצור לפני קוד מורכב; תפקידך
להגדיר דרישות כיווניות והסתגלות, לא לפתח HTML. שאל: מה נשאר באותו סדר גם
כשכיוון הממשק משתנה?</p>
<p>אם מקור אינו זמין או שהאנגלית מקשה, השתמש בחלופה הבאה במקום מקטע
הקריאה בלבד.</p>
<h2 id="l03-חלופה-בעברית" tabindex="-1">חלופה בעברית</h2>
<p>RTL/LTR הם כיוון בסיס של מסמך ומבנה. Start ו-End הם התחלה וסוף
לוגיים; בעברית Start לרוב מימין ובאנגלית משמאל. טקסט דו-כיווני (Bidi)
מכיל חלקים בכיוונים שונים. ״פעילות DA-123 — 15:30״ צריך להציג את הקוד
והשעה ברצף המקורי. כתובת דמה demo@example.org, מספר 052-0000000 ותאריך
21.01.2027 אינם נהפכים. בדוק גם מקפים, סוגריים ונקודות. במפרט דרוש כיוון
מוצהר של מסמך ובידוד מקטעים בעלי כיוון עצמאי (למשל bdi במימוש); אל תפתור
על ידי היפוך ידני של תווים.</p>
<h2 id="l03-גשר-משותף-ליישום-לשני-הנתיבים" tabindex="-1">גשר משותף ליישום — לשני
הנתיבים</h2>
<p>חץ ״חזרה״ עשוי להשתנות לפי כיוון ניווט; סמל מידע, לוגו או ניגון אינם
בהכרח משוקפים. ההחלטה מבוססת משמעות, לא שיקוף גורף.</p>
<p>WCAG 2.2 reflow (1.4.10): לתוכן אנכי רוחב שקול 320 CSS px, ולתוכן
אופקי גובה שקול 256 CSS px, ללא אובדן מידע/תפקוד וללא גלילה בשני ממדים,
למעט חלקים שמחייבים פריסה דו-ממדית למשמעות או שימוש. לא פטור גורף
לטפסים. Figma ב-320 יחידות הוא ניסוי פריסה, לא הוכחה ל-CSS או Zoom.
היזכר ב-resize מ-M02; אין צורך ללמוד Auto Layout מחדש. בדוק מחרוזת
ארוכה, ערך מעורב, שדה שגיאה, מיקוד וניגודיות.</p>
<div class="pilot-table-region" role="region" tabindex="0" aria-label="טבלה לגלילה"><table>
<thead>
<tr class="header">
<th>ראיה</th>
<th>דוגמה</th>
</tr>
</thead>
<tbody>
<tr class="odd">
<td>Actual</td>
<td>מדדתי פריים 320; התווית הארוכה לא נחתכה</td>
</tr>
<tr class="even">
<td>Expected</td>
<td>סדר הקריאה והמיקוד נשמר, מקטע קוד מבודד</td>
</tr>
<tr class="odd">
<td>Not checked</td>
<td>קורא מסך, zoom, keyboard במימוש אם לא בוצעו</td>
</tr>
</tbody>
</table>
</div><p>זכור: אותה משמעות בשני הכיוונים, בלי להפוך נתונים ובלי להסתיר
פעולות.</p>
<p>עבור ל<a href="#/path/entry/m03-u04/practice?anchor=a03">תרגול 3</a> לפני ההמשך.</p>
<p>בהמשך המסלול נשתמש בראיות העיצוב ובשאלות הפתוחות במחקר ובהגדרת
בעיות.</p>
`},{unit:`M03-U04`,unitTitle:`נגישות ו־RTL בפועל`,version:`0.1`,slot:`practice`,title:`תרגול ומשוב עצמי`,headingAnchor:`practice-תרגול-ומשוב-עצמי`,body:`<p>בצע תרגולים בקובץ דמה אישי, ללא הגשה או ציון. השתמש בנתוני הדמה
בלבד.</p>
<p><a id="a01" tabindex="-1"></a></p>
<h2 id="practice-תרגול-1-מודרך" tabindex="-1">תרגול 1 — מודרך</h2>
<p>נסה את הפעולה לפי ההנחיה; אפשר להיעזר ברמזים שבשיעור. שמור את הניסיון
לפני פתיחת הדוגמה.</p>
<p>צור מסך Audit על סמך החלק הלקוי בהמחשה: ״רישום לפעילות״, צילום תמונת
מקום דמיונית, שם פעילות אפור בהיר #BFC7D1 על לבן, סמל לוח שנה, שדה ללא
Label. סמן לפחות כותרת, חלופת טקסט לפי תפקיד, תווית וניגודיות. הצע תיקון
לכל אחד וסווג: אפשר לבדוק בעיצוב / דורש מימוש / דורש AT או אדם. השתמש
בנתוני דמה בלבד.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>הוגדרה היררכיית כותרות ושם לפקד לפי פעולה.</span></label></li>
<li><label><input type="checkbox"><span>החלופה מתאימה לתפקיד התמונה, לא תיאור קישוט אוטומטי.</span></label></li>
<li><label><input type="checkbox"><span>נמדד זוג צבעים אחד ותועד תיקון, ואין הצהרת תאימות.</span></label></li>
<li><label><input type="checkbox"><span>נבדק מה ניתן להוכיח ומה לא.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>בקטלוג השאלת ציוד, אייקון מידע לבדו מסמן ״נדרש אישור״. קורא שאינו
רואה את הסמל לא מקבל את התנאי. הוסף טקסט ״נדרש אישור״ ובמפרט הגדר סמל
דקורטיבי כשיש טקסט מקביל. אם זה כפתור פותח מידע, תן שם לפעולה במקום.
בדוק ששני המשתמשים יקבלו אותה משמעות; הקראה בפועל דורשת מימוש ובדיקה, לא
רק Figma.</p>
<div class="compare">
<div class="sample bad">
<h3>
השאלת ציוד · לפני
</h3>
<div class="screen">
(!) ללא טקסט
</div>
</div>
<div class="sample good">
<h3>
השאלת ציוד · אחרי
</h3>
<div class="screen">
נדרש אישור
</div>
</div>
</div>
</details>
<p><a id="a02" tabindex="-1"></a></p>
<h2 id="practice-תרגול-2-חלקי" tabindex="-1">תרגול 2 — חלקי</h2>
<p>נסה את הפעולה לפי ההנחיה; אפשר להיעזר ברמזים שבשיעור. שמור את הניסיון
לפני פתיחת הדוגמה.</p>
<p>על מסך הרשמה דמיוני סמן סדר Tab: שם פעילות, קבלת תזכורת, פעולה, קישור
חזרה; הוסף חלון אישור עם מיקוד והחזרה לטריגר. סמן Accessible
name/role/state לכל יעד, והצע אזור מטרה 32×32 לאייקון 16×16; בדוק מיקוד
לא מוסתר. אם הדמו פתוח, נסה בפועל את מסלול המקלדת ורשום מה קרה; אחרת
רשום expected בלבד. תעד מה דורש מימוש/AT.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>סדר הגיוני ותווית/תפקיד לכל יעד; Selected אינו Focus.</span></label></li>
<li><label><input type="checkbox"><span>מיקוד נראה, אין מלכודת, יציאה וחזרה מפורשות.</span></label></li>
<li><label><input type="checkbox"><span>אזור מטרה נמדד בנפרד מהאייקון ונבדק מול החריגים.</span></label></li>
<li><label><input type="checkbox"><span>לא מערבבים בדיקה חזותית עם סמנטיקה מאומתת.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>במערכת הזמנת אולם, אחרי סגירת Modal המיקוד קופץ לתחילת העמוד. הראיה
היא ש-Tab הבא מתחיל בראש ולא ליד הכפתור שהפעיל אותו. במפרט הגדר חזרה
לטריגר או יעד הגיוני אם נמחק. נסה מחדש עם Tab ו-Shift+Tab במימוש. אם יש
רק Figma, סמן זאת כ-expected וציין מה עוד לא נבדק.</p>
<div class="compare">
<div class="sample bad">
<h3>
הזמנת אולם · לפני
</h3>
<div class="screen">
סגירה → ראש הדף
</div>
</div>
<div class="sample good">
<h3>
הזמנת אולם · אחרי
</h3>
<div class="screen">
סגירה → חזרה לכפתור הפתיחה
</div>
</div>
</div>
</details>
<p><a id="a03" tabindex="-1"></a></p>
<h2 id="practice-תרגול-3-עצמאי" tabindex="-1">תרגול 3 — עצמאי</h2>
<p>אפשר להיעזר בחומר, בתיעוד כלי ובסיוע טכני או נגישות שאינם פותרים את
המשימה. לפני משוב מותאם או פתרון מ-AI/חונכת, שמור גרסה ראשונה עצמאית. אם
נתקעת שמור מה הצלחת ומה חסר; לאחר מכן בקש עזרה, וסמן בנפרד גרסה שנעשתה
בסיוע. אין צורך להמציא פגם אם לא מצאת; בדוק חלופה ונמק.</p>
<p>תרחיש עצמאי: טופס הזמנת סדנה בספרייה. Fixture לקוי: כותרת ללא דרגה,
שדה ״כאן״, טקסט #BFC7D1 על לבן, כפתור Focus לא ניכר, סמל חזרה זהה בשני
כיוונים, שדה קוד ״321-AD״ במקום DA-123, הערה ״מועד מפגש 15:30 (אולם 2)״,
תאריך 21.01.2027, כתובת demo@example.org, תווית ארוכה ״פרטים נוספים
לצורך התאמת המקום למשתתפים״ שנחתכת ברוחב 320. בנה מקור וגרסאות מתוקנות
RTL/LTR (מקבילה באנגלית, אותם פרטים ומשמעות). הוסף שדה שעת מפגש והצג
שגיאה לפי כלל קלט מפורש: פורמט HH:MM ב-24 שעות, שעות 00–23 ודקות 00–59.
השתמש בערך דמה שגוי 25:70 ובערך מתוקן 15:30, הצג הודעת שגיאה שמסבירה איך
לתקן והמשך אפשרי; השתמש בסימון מיקוד ובזוג צבעים מדוד. נסה רוחב רחב
ו-320 בפריים. כתוב מפרט: dir ובידוד, מיקוד נראה ולא מוסתר, target size,
קורא מסך/סטטוס, reflow/zoom, דפדפן ומכשיר אמיתי. סמן על שתי הגרסאות את
סדר הקריאה הצפוי ואת רצף יעדי המקלדת לפי השדות והפעולות בפועל: רשימת Tab
קדימה ו-Shift+Tab אחורה עם name/role/state לפי הצורך. השווה את המספור
למפרט ב-RTL וב-LTR; כיוון הממשק לא משנה את משמעות הפעולות. אם בתכנון
קיים Modal, פרט מה פותח אותו, יעד המיקוד בפתיחה, דרך היציאה ויעד המיקוד
לאחר הסגירה. אם אין Modal, סמן לא רלוונטי ונמק — אין צורך להוסיף חלון.
עבור כל בדיקה רשום actual/expected/not_checked; actual רק אם בדקת בפועל.
אין חובה לפתח את הטופס או לבדוק עם קורא מסך. בצע תיקונים מוגדרים ללא רמז
מותאם לפני ניסיון; ניתן להיעזר בהסבר הכללי.</p>
<p><strong>לפני הניסיון — צ׳קליסט</strong></p>
<ul class="pilot-checklist">
<li><label><input type="checkbox"><span>שתי גרסאות, אותה משמעות, מספרים/קוד/שעה לא הפוכים.</span></label></li>
<li><label><input type="checkbox"><span>תווית, Focus וניגודיות בבדיקה חזותית; כלל שעת הקלט ברור, הוצגו שגיאה
עבור 25:70, תיקון ל-15:30 והמשך.</span></label></li>
<li><label><input type="checkbox"><span>סדר קריאה ויעדי Tab/Shift+Tab מסומנים בשני הכיוונים ותואמים לרשימת
המפרט; name/role/state לפי הצורך. אם קיים Modal, הפתיחה, המיקוד, היציאה
ויעד החזרה מוגדרים; אם לא, סימנתי לא רלוונטי ונימקתי.</span></label></li>
<li><label><input type="checkbox"><span>רוחב צר עם טקסט ארוך ופעולה גלויה; אין שיקוף גורף.</span></label></li>
<li><label><input type="checkbox"><span>מפרט נפרד ומצב אימות אמיתי, ללא טענת תאימות.</span></label></li>
</ul>
<details>
<summary>
דוגמה ומשוב אחרי ניסיון
</summary>
<p>במסך השאלת כלי עבודה, השדה ״מספר הזמנה (AB-420)״ נראה LTR ו-RTL אבל
המקף זז לצד הלא נכון ברצף. השאר את AB-420 כמקטע LTR מבודד בתוך הכיוון
המתאים. בדוק גם שעה, תאריך וכתובת דמה עם סוגריים. אם תווית ארוכה נחתכת
ברוחב צר, אפשר לה לארוז לשורה נוספת בלי להסתיר את הפעולה. מדוד שוב באותו
רוחב. קורא מסך, Zoom ומקלדת במימוש נותרים not_checked עד בדיקה.</p>
<div class="compare">
<div class="sample bad">
<h3>
השאלת כלי עבודה · לפני
</h3>
<div class="screen">
024-BA
</div>
</div>
<div class="sample good">
<h3>
השאלת כלי עבודה · אחרי
</h3>
<div class="screen">
AB-420
</div>
</div>
</div>
</details>
<p><a id="reflect" tabindex="-1"></a></p>
<h2 id="practice-רפלקציה" tabindex="-1">רפלקציה</h2>
<p>מה הייתה הראיה שהובילה לשינוי? מה עוד לא נבדק? תעד מה עצמאי ומה
בסיוע, ומה תבדוק מחדש. אפשר לבקש ביקורת אחרי ניסיון, בלי לשתף מידע אישי
או ארגוני.</p>
`},{unit:`M03-U04`,unitTitle:`נגישות ו־RTL בפועל`,version:`0.1`,slot:`glossary`,title:`מילון בהקשר`,headingAnchor:`glossary-מילון-בהקשר`,body:`<ul>
<li><strong>WCAG / POUR</strong> — הנחיות נגישות וארבעת עקרונותיהן.</li>
<li><strong>Heading / Alt</strong> — כותרת סמנטית / חלופת טקסט לפי תפקיד
התמונה.</li>
<li><strong>Accessible name / Role / State</strong> — שם, סוג ומצב
שנחשפים לטכנולוגיה מסייעת.</li>
<li><strong>Focus / Target size</strong> — יעד מקלדת נוכחי / אזור קלט
מצביע.</li>
<li><strong>RTL/LTR / Bidi</strong> — כיוון בסיס מימין לשמאל או משמאל
לימין / טקסט דו-כיווני.</li>
<li><strong>Reflow</strong> — התאמת התוכן לשטח תצוגה בלי אובדן או גלילה
דו-ממדית מיותרת.</li>
</ul>
`}],sources:{}}})}));