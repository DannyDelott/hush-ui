var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var ee=b.prototype=new y;ee.constructor=b,g(ee,v.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var x={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function S(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function C(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ie=/\/+/g;function ae(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function w(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,w(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ae(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(ie,`$&/`)+`/`),w(o,r,i,``,function(e){return e})):o!=null&&(C(o)&&(o=function(e,t){return S(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ie,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ae(a,u),c+=w(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ae(a,u++),c+=w(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return w(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function se(e,t,n){if(e==null)return e;var r=[],i=0;return w(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ce(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var le=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ue(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,le)}catch(e){le(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function de(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ue(de.bind(null,e))}var fe={map:se,forEach:function(e,t,n){se(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return se(e,function(){t++}),t},toArray:function(e){return se(e,function(e){return e})||[]},only:function(e){if(!C(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=fe,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=de,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return S(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return S(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=C,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ce}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ue,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ie());else{var t=n(l);t!==null&&w(ee,t.startTime-e)}}}var te=!1,ne=-1,x=5,re=-1;function S(){return g?!0:!(e.unstable_now()-re<x)}function C(){if(g=!1,te){var t=e.unstable_now();re=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&S());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&w(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():te=!1}}}var ie;if(typeof y==`function`)ie=function(){y(C)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,oe=ae.port2;ae.port1.onmessage=C,ie=function(){oe.postMessage(null)}}else ie=function(){_(C,0)};function w(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):x=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,w(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ie()))),r},e.unstable_shouldYield=S,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function l(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function d(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=d(e))!==null)return t;e=e.sibling}return null}function p(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function h(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function g(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function _(e){var t=[null,null],n=h(e);return n===null||v(t,e,n.child,{foundSelf:!1}),t}function v(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v(e,t,n.child,r))return!0;n=n.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var b=null,ee=null;function te(e,t,n){return e===n||e===t&&(b=e,!0)}function ne(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(b=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,C=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),w=Symbol.for(`react.strict_mode`),se=Symbol.for(`react.profiler`),ce=Symbol.for(`react.consumer`),le=Symbol.for(`react.context`),ue=Symbol.for(`react.forward_ref`),de=Symbol.for(`react.suspense`),fe=Symbol.for(`react.suspense_list`),pe=Symbol.for(`react.memo`),me=Symbol.for(`react.lazy`),he=Symbol.for(`react.activity`),ge=Symbol.for(`react.legacy_hidden`),_e=Symbol.for(`react.memo_cache_sentinel`),ve=Symbol.for(`react.view_transition`),ye=Symbol.for(`react.recoverable`),be=Symbol.iterator;function xe(e){return typeof e!=`object`||!e?null:typeof(e=be&&e[be]||e[`@@iterator`])==`function`?e:null}var Se=Symbol.for(`react.client.reference`);function Ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case se:return`Profiler`;case w:return`StrictMode`;case de:return`Suspense`;case fe:return`SuspenseList`;case he:return`Activity`;case ve:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case le:return e.displayName||`Context`;case ce:return(e._context.displayName||`Context`)+`.Consumer`;case ue:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case pe:return(t=e.displayName||null)===null?Ce(e.type)||`Memo`:t;case me:t=e._payload,e=e._init;try{return Ce(e(t))}catch{}}return null}var we=Array.isArray,T=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Te={pending:!1,data:null,method:null,action:null},Ee=[],et=-1;function tt(e){return{current:e}}function nt(e){0>et||(e.current=Ee[et],Ee[et]=null,et--)}function D(e,t){et++,Ee[et]=e.current,e.current=t}var rt=tt(null),it=tt(null),at=tt(null),ot=tt(null);function st(e,t){switch(D(at,t),D(it,e),D(rt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ib(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ib(t),e=ab(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}nt(rt),D(rt,e)}function ct(){nt(rt),nt(it),nt(at)}function lt(e){var t=e.memoizedState;t!==null&&(_5._currentValue=t.memoizedState,D(ot,e)),t=rt.current;var n=ab(t,e.type);t!==n&&(D(it,e),D(rt,n))}function ut(e){it.current===e&&(nt(rt),nt(it)),ot.current===e&&(nt(ot),_5._currentValue=Te)}var dt,ft;function pt(e){if(dt===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);dt=t&&t[1]||``,ft=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+dt+e+ft}var mt=!1;function ht(e,t){if(!e||mt)return``;mt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{mt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?pt(n):``}function gt(e,t){switch(e.tag){case 26:case 27:case 5:return pt(e.type);case 16:return pt(`Lazy`);case 13:return e.child!==t&&t!==null?pt(`Suspense Fallback`):pt(`Suspense`);case 19:return pt(`SuspenseList`);case 0:case 15:return ht(e.type,!1);case 11:return ht(e.type.render,!1);case 1:return ht(e.type,!0);case 31:return pt(`Activity`);case 30:return pt(`ViewTransition`);default:return``}}function _t(e){try{var t=``,n=null;do t+=gt(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var vt=Object.prototype.hasOwnProperty,yt=t.unstable_scheduleCallback,bt=t.unstable_cancelCallback,xt=t.unstable_shouldYield,St=t.unstable_requestPaint,Ct=t.unstable_now,wt=t.unstable_getCurrentPriorityLevel,Tt=t.unstable_ImmediatePriority,Et=t.unstable_UserBlockingPriority,en=t.unstable_NormalPriority,tn=t.unstable_LowPriority,nn=t.unstable_IdlePriority,rn=t.log,an=t.unstable_setDisableYieldValue,on=null,sn=null;function cn(e){if(typeof rn==`function`&&an(e),sn&&typeof sn.setStrictMode==`function`)try{sn.setStrictMode(on,e)}catch{}}var ln=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(un(e)/dn|0)|0},un=Math.log,dn=Math.LN2,fn=256,pn=262144,mn=4194304;function hn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function gn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=hn(n)):i=hn(o):i=hn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=hn(n)):i=hn(o):i=hn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function _n(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function vn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ln(n),i=1<<r;t|=e[r],n&=~i}return t}function yn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function bn(){var e=mn;return!((mn<<=1)&62914560)&&(mn=4194304),e}function xn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Sn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Cn(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ln(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&wn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function wn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ln(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Tn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ln(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function En(e,t){var n=t&-t;return((n=n&42?1:er(n))&(e.suspendedLanes|t))===0?n:0}function er(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function tr(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function nr(){var e=E.p;return e===0?(e=window.event)===void 0?32:a7(e.type):e}function rr(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var ir=Math.random().toString(36).slice(2),ar=`__reactFiber$`+ir,or=`__reactProps$`+ir,sr=`__reactContainer$`+ir,cr=`__reactEvents$`+ir,lr=`__reactListeners$`+ir,ur=`__reactHandles$`+ir,dr=`__reactResources$`+ir,fr=`__reactMarker$`+ir,pr=`__reactLoad$`+ir;function mr(e){delete e[ar],delete e[or],delete e[lr],delete e[ur]}function hr(e){var t;if(t=e[ar])return t;for(var n=e.parentNode;n;){if(t=n[sr]||n[ar]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ax(e);e!==null;){if(n=e[ar])return n;e=ax(e)}return t}e=n,n=e.parentNode}return null}function gr(e){if(e=e[ar]||e[sr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function _r(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function vr(e){var t=e[dr];return t||=e[dr]={hoistableStyles:new Map,hoistableScripts:new Map}}function yr(e){e[fr]=!0}function br(e){e[pr]=void 0}var xr=new Set,Sr={};function Cr(e,t){wr(e,t),wr(e+`Capture`,t)}function wr(e,t){for(Sr[e]=t,e=0;e<t.length;e++)xr.add(t[e])}var Tr=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Er={},ei={};function ti(e){return vt.call(ei,e)?!0:vt.call(Er,e)?!1:Tr.test(e)?ei[e]=!0:(Er[e]=!0,!1)}var O=!1;function ni(){var e=O;return O=!1,e}function k(e,t,n){if(ti(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function ri(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function A(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function j(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ii(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ai(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function oi(e){if(!e._valueTracker){var t=ii(e)?`checked`:`value`;e._valueTracker=ai(e,t,``+e[t])}}function si(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ii(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var ci=/[\n"\\]/g;function li(e){return e.replace(ci,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function ui(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+j(t)):e.value!==``+j(t)&&(e.value=``+j(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):fi(e,j(n)):o===`number`&&e.value==t?fi(e,j(e.value)):fi(e,j(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+j(s):e.removeAttribute(`name`)}function di(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){oi(e);return}n=n==null?``:``+j(n),t=t==null?n:``+j(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),oi(e)}function fi(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function pi(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+j(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function mi(e,t,n){t!=null&&((t=``+j(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+j(n)}function hi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(we(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=j(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),oi(e)}function M(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var gi=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function N(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||gi.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function _i(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,O=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(N(e,a,r),O=!0)}else for(var o in t)t.hasOwnProperty(o)&&N(e,o,t[o])}function vi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var yi=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),bi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function P(e){return bi.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function xi(){}var Si=null;function Ci(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wi=null,Ti=null;function Ei(e){var t=gr(e);if(t&&(e=t.stateNode)){var n=e[or]||null;switch(e=t.stateNode,t.type){case`input`:if(ui(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+li(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[or]||null;if(!a)throw Error(i(90));ui(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&si(r)}break;case`textarea`:mi(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&pi(e,!!n.multiple,t,!1)}}}var ea=!1;function ta(e,t,n){if(ea)return e(t,n);ea=!0;try{return e(t)}finally{if(ea=!1,(wi!==null||Ti!==null)&&(l4(),wi&&(t=wi,e=Ti,Ti=wi=null,Ei(t),e)))for(t=0;t<e.length;t++)Ei(e[t])}}function na(e,t){var n=e.stateNode;if(n===null)return null;var r=n[or]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var ra=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,ia=!1;if(ra)try{var aa={};Object.defineProperty(aa,"passive",{get:function(){ia=!0}}),window.addEventListener(`test`,aa,aa),window.removeEventListener(`test`,aa,aa)}catch{ia=!1}var oa=null,sa=null,ca=null;function la(){if(ca)return ca;var e,t=sa,n=t.length,r,i=`value`in oa?oa.value:oa.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return ca=i.slice(e,1<r?1-r:void 0)}function ua(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function da(){return!0}function fa(){return!1}function pa(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?da:fa,this.isPropagationStopped=fa,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=da)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=da)},persist:function(){},isPersistent:da}),t}var ma={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ha=pa(ma),ga=S({},ma,{view:0,detail:0}),_a=pa(ga),va,ya,ba,xa=S({},ga,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ro,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==ba&&(ba&&e.type===`mousemove`?(va=e.screenX-ba.screenX,ya=e.screenY-ba.screenY):ya=va=0,ba=e),va)},movementY:function(e){return`movementY`in e?e.movementY:ya}}),Sa=pa(xa),Ca=pa(S({},xa,{dataTransfer:0})),wa=pa(S({},ga,{relatedTarget:0})),Ta=pa(S({},ma,{animationName:0,elapsedTime:0,pseudoElement:0})),Ea=pa(S({},ma,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),eo=pa(S({},ma,{data:0})),to={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},F={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},I={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function no(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=I[e])?!!t[e]:!1}function ro(){return no}var io=pa(S({},ga,{key:function(e){if(e.key){var t=to[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=ua(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?F[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ro,charCode:function(e){return e.type===`keypress`?ua(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?ua(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ao=pa(S({},xa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),oo=pa(S({},ma,{submitter:0})),so=pa(S({},ga,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ro})),co=pa(S({},ma,{propertyName:0,elapsedTime:0,pseudoElement:0})),lo=pa(S({},xa,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),uo=pa(S({},ma,{newState:0,oldState:0,source:0})),fo=[9,13,27,32],po=ra&&`CompositionEvent`in window,L=null;ra&&`documentMode`in document&&(L=document.documentMode);var R=ra&&`TextEvent`in window&&!L,mo=ra&&(!po||L&&8<L&&11>=L),ho=` `,go=!1;function _o(e,t){switch(e){case`keyup`:return fo.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function vo(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var yo=!1;function bo(e,t){switch(e){case`compositionend`:return vo(t);case`keypress`:return t.which===32?(go=!0,ho):null;case`textInput`:return(e=t.data)===ho&&go?null:e;default:return null}}function xo(e,t){if(yo)return e===`compositionend`||!po&&_o(e,t)?(e=la(),ca=sa=oa=null,yo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return mo&&t.locale!==`ko`?null:t.data;default:return null}}var So={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Co(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!So[e.type]:t===`textarea`}function wo(e,t,n,r){wi?Ti?Ti.push(r):Ti=[r]:wi=r,t=h6(t,`onChange`),0<t.length&&(n=new ha(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var To=null,Eo=null;function es(e){c6(e,0)}function ts(e){if(si(_r(e)))return e}function ns(e,t){if(e===`change`)return t}var rs=!1;if(ra){var is;if(ra){var as=`oninput`in document;if(!as){var os=document.createElement(`div`);os.setAttribute(`oninput`,`return;`),as=typeof os.oninput==`function`}is=as}else is=!1;rs=is&&(!document.documentMode||9<document.documentMode)}function ss(){To&&(To.detachEvent(`onpropertychange`,cs),Eo=To=null)}function cs(e){if(e.propertyName===`value`&&ts(Eo)){var t=[];wo(t,Eo,e,Ci(e)),ta(es,t)}}function ls(e,t,n){e===`focusin`?(ss(),To=t,Eo=n,To.attachEvent(`onpropertychange`,cs)):e===`focusout`&&ss()}function us(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return ts(Eo)}function ds(e,t){if(e===`click`)return ts(t)}function fs(e,t){if(e===`input`||e===`change`)return ts(t)}var ps=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function ms(e,t){if(ps(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!vt.call(t,i)||!ps(e[i],t[i]))return!1}return!0}function hs(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function gs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function _s(e,t){var n=gs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=gs(n)}}function vs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?vs(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function ys(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=hs(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=hs(e.document)}return t}function bs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var xs=ra&&`documentMode`in document&&11>=document.documentMode,Ss=null,Cs=null,ws=null,Ts=!1;function Es(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ts||Ss==null||Ss!==hs(r)||(r=Ss,`selectionStart`in r&&bs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ws&&ms(ws,r)||(ws=r,r=h6(Cs,`onSelect`),0<r.length&&(t=new ha(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Ss)))}function ec(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var tc={animationend:ec(`Animation`,`AnimationEnd`),animationiteration:ec(`Animation`,`AnimationIteration`),animationstart:ec(`Animation`,`AnimationStart`),transitionrun:ec(`Transition`,`TransitionRun`),transitionstart:ec(`Transition`,`TransitionStart`),transitioncancel:ec(`Transition`,`TransitionCancel`),transitionend:ec(`Transition`,`TransitionEnd`)},nc={},rc={};ra&&(rc=document.createElement(`div`).style,`AnimationEvent`in window||(delete tc.animationend.animation,delete tc.animationiteration.animation,delete tc.animationstart.animation),`TransitionEvent`in window||delete tc.transitionend.transition);function ic(e){if(nc[e])return nc[e];if(!tc[e])return e;var t=tc[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in rc)return nc[e]=t[n];return e}var ac=ic(`animationend`),oc=ic(`animationiteration`),sc=ic(`animationstart`),cc=ic(`transitionrun`),lc=ic(`transitionstart`),uc=ic(`transitioncancel`),dc=ic(`transitionend`),fc=new Map,pc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);pc.push(`scrollEnd`);function mc(e,t){fc.set(e,t),Cr(t,[e])}var hc=0;function gc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=_2.identifierPrefix;var n=hc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function _c(e){if(e==null||typeof e==`string`)return e;var t=null,n=T2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function vc(e,t){return e=_c(e),(t=_c(t))==null?e===`auto`?null:e:t===`auto`?null:t}var yc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},bc=[],xc=0,Sc=0;function Cc(){for(var e=xc,t=Sc=xc=0;t<e;){var n=bc[t];bc[t++]=null;var r=bc[t];bc[t++]=null;var i=bc[t];bc[t++]=null;var a=bc[t];if(bc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&el(n,i,a)}}function wc(e,t,n,r){bc[xc++]=e,bc[xc++]=t,bc[xc++]=n,bc[xc++]=r,Sc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function Tc(e,t,n,r){return wc(e,t,n,r),tl(e)}function Ec(e,t){return wc(e,null,null,t),tl(e)}function el(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ln(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function tl(e){if(50<E2)throw E2=0,e4=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var nl={};function rl(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function il(e,t,n,r){return new rl(e,t,n,r)}function al(e){return!(!(e=e.prototype)||!e.isReactComponent)}function ol(e,t){var n=e.alternate;return n===null?(n=il(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function sl(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function cl(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)al(r)&&(s=1);else if(typeof r==`string`)s=r5(e,n,rt.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case he:return e=il(31,n,t,a),e.elementType=he,e.lanes=o,e;case oe:return ll(n.children,a,o,t);case w:s=8,a|=24;break;case se:return e=il(12,n,t,a|2),e.elementType=se,e.lanes=o,e;case de:return e=il(13,n,t,a),e.elementType=de,e.lanes=o,e;case fe:return e=il(19,n,t,a),e.elementType=fe,e.lanes=o,e;case ge:case ve:return e=a|32,e=il(30,n,t,e),e.elementType=ve,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case le:s=10;break e;case ce:s=9;break e;case ue:s=11;break e;case pe:s=14;break e;case me:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=il(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function ll(e,t,n,r){return e=il(7,e,r,t),e.lanes=n,e}function ul(e,t,n){return e=il(6,e,null,t),e.lanes=n,e}function dl(e){var t=il(18,null,null,0);return t.stateNode=e,t}function fl(e,t,n){return t=il(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var pl=new WeakMap;function ml(e,t){if(typeof e==`object`&&e){var n=pl.get(e);return n===void 0?(t={value:e,source:t,stack:_t(t)},pl.set(e,t),t):n}return{value:e,source:t,stack:_t(t)}}var hl=[],gl=0,_l=null,vl=0,yl=[],bl=0,xl=null,Sl=1,Cl=``;function wl(e,t){hl[gl++]=vl,hl[gl++]=_l,_l=e,vl=t}function Tl(e,t,n){yl[bl++]=Sl,yl[bl++]=Cl,yl[bl++]=xl,xl=e;var r=Sl;e=Cl;var i=32-ln(r)-1;r&=~(1<<i),n+=1;var a=32-ln(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Sl=1<<32-ln(t)+i|n<<i|r,Cl=a+e}else Sl=1<<a|n<<i|r,Cl=e}function El(e){e.return!==null&&(wl(e,1),Tl(e,1,0))}function eu(e){for(;e===_l;)_l=hl[--gl],hl[gl]=null,vl=hl[--gl],hl[gl]=null;for(;e===xl;)xl=yl[--bl],yl[bl]=null,Cl=yl[--bl],yl[bl]=null,Sl=yl[--bl],yl[bl]=null}function tu(e,t){yl[bl++]=Sl,yl[bl++]=Cl,yl[bl++]=xl,Sl=t.id,Cl=t.overflow,xl=e}var nu=null,z=null,B=!1,ru=null,iu=!1,au=Error(i(519));function ou(e){throw fu(ml(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),au}function su(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[ar]=e,t[or]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<o6.length;n++)Q(o6[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),di(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),hi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||x6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=xi),t=!0):t=!1,t||ou(e,!0)}function cu(e){for(nu=e.return;nu;)switch(nu.tag){case 5:case 31:case 13:iu=!1;return;case 27:case 3:iu=!0;return;default:nu=nu.return}}function lu(e){if(e!==nu)return!1;if(!B)return cu(e),B=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||sb(e.type,e.memoizedProps)),n=!n),n&&z&&ou(e),cu(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));z=ix(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));z=ix(e)}else t===27?(t=z,hb(e.type)?(e=rx,rx=null,z=e):z=t):z=nu?nx(e.stateNode.nextSibling):null;return!0}function uu(){z=nu=null,B=!1}function du(){var e=ru;return e!==null&&(l2===null?l2=e:l2.push.apply(l2,e),ru=null),e}function fu(e){ru===null?ru=[e]:ru.push(e)}var pu=tt(null),mu=null,hu=null;function gu(e,t,n){D(pu,t._currentValue),t._currentValue=n}function _u(e){e._currentValue=pu.current,nt(pu)}function vu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function yu(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),vu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),vu(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),vu(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function bu(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;ps(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ot.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[_5]:e.push(_5))}a=a.return}return e!==null&&yu(t,e,n,r),t.flags|=262144,e!==null}function xu(e){for(e=e.firstContext;e!==null;){if(!ps(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Su(e){mu=e,hu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function Cu(e){return Tu(mu,e)}function wu(e,t){return mu===null&&Su(e),Tu(e,t)}function Tu(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},hu===null){if(e===null)throw Error(i(308));hu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else hu=hu.next=t;return n}var Eu=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ed=t.unstable_scheduleCallback,td=t.unstable_NormalPriority,nd={$$typeof:le,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rd(){return{controller:new Eu,data:new Map,refCount:0}}function id(e){e.refCount--,e.refCount===0&&ed(td,function(){e.controller.abort()})}function ad(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var od=null,sd=null,cd=0,ld=0,ud=null;function dd(e,t){if(sd===null){var n=sd=[];cd=0,ld=t6(),ud={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return cd++,t.then(fd,fd),t}function fd(){if(--cd===0&&(od=null,sd!==null)){ud!==null&&(ud.status=`fulfilled`);var e=sd;sd=null,ld=0,ud=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function pd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var md=T.S;T.S=function(e,t){if(f2=Ct(),typeof t==`object`&&t&&typeof t.then==`function`&&dd(e,t),od!==null)for(var n=h3;n!==null;)ad(n,od),n=n.next;if((n=e.types)!==null){for(var r=h3;r!==null;)ad(r,n),r=r.next;if(ld!==0){(r=od)===null&&(r=od=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}md!==null&&md(e,t)};var hd=tt(null);function gd(){var e=hd.current;return e===null?q.pooledCache:e}function _d(e,t){t===null?D(hd,hd.current):D(hd,t.pool)}function vd(){var e=gd();return e===null?null:{parent:nd._currentValue,pool:e}}var yd=Error(i(460)),bd=Error(i(474)),xd=Error(i(542)),Sd={then:function(){}};function Cd(e){return(e=e.status)===`fulfilled`||e===`rejected`}function wd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(xi,xi),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,tf(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(xi,xi);else{if((e=q)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,tf(e),e}throw Ed=t,yd}}function Td(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ed=e,yd):e}}var Ed=null;function ef(){if(Ed===null)throw Error(i(459));var e=Ed;return Ed=null,e}function tf(e){if(e===yd||e===xd)throw Error(i(483))}var nf=null,rf=0;function af(e){var t=rf;return rf+=1,nf===null&&(nf=[]),wd(nf,e,t)}function of(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function sf(e,t){throw t.$$typeof===C?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function cf(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=ol(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=ul(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===oe?(e=d(e,t,n.props.children,r,n.key),of(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===me&&Td(i)===t.type)?(t=a(t,n.props),of(t,n),t.return=e,t):(t=cl(n.type,n.key,n.props,null,e.mode,r),of(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=fl(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=ll(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=ul(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=cl(t.type,t.key,t.props,null,e.mode,n),of(n,t),n.return=e,n;case ae:return t=fl(t,e.mode,n),t.return=e,t;case me:return t=Td(t),f(e,t,n)}if(we(t)||xe(t))return t=ll(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,af(t),n);if(t.$$typeof===le)return f(e,wu(e,t),n);sf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case me:return n=Td(n),p(e,t,n,r)}if(we(n)||xe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,af(n),r);if(n.$$typeof===le)return p(e,t,wu(e,n),r);sf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case me:return r=Td(r),m(e,t,n,r,i)}if(we(r)||xe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,af(r),i);if(r.$$typeof===le)return m(e,t,n,wu(t,r),i);sf(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),B&&wl(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return B&&wl(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),B&&wl(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),B&&wl(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return B&&wl(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),B&&wl(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===oe&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ie:e:{for(var l=o.key;r!==null;){if(r.key===l){if((l=o.type)===oe){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),of(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===me&&Td(l)===r.type){n(e,r.sibling),c=a(r,o.props),of(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===oe?(c=ll(o.props.children,e.mode,c,o.key),of(c,o),c.return=e,e=c):(c=cl(o.type,o.key,o.props,null,e.mode,c),of(c,o),c.return=e,e=c)}return s(e);case ae:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=fl(o,e.mode,c),c.return=e,e=c}return s(e);case me:return o=Td(o),_(e,r,o,c)}if(we(o))return h(e,r,o,c);if(xe(o)){if(typeof(l=xe(o))!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,af(o),c);if(o.$$typeof===le)return _(e,r,wu(e,o),c);sf(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=ul(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{rf=0;var i=_(e,t,n,r);return nf=null,i}catch(t){if(t===yd||t===xd)throw t;var a=il(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var lf=cf(!0),uf=cf(!1),df=!1;function ff(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function pf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function mf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function hf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,K&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=tl(e),el(e,null,n),t}return wc(e,r,t,n),tl(e)}function gf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Tn(e,n)}}function _f(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var vf=!1;function yf(){if(vf){var e=ud;if(e!==null)throw e}}function bf(e,t,n,r){vf=!1;var i=e.updateQueue;df=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Y&f)===f:(r&f)===f){f!==0&&f===ld&&(vf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=S({},d,f);break e;case 2:df=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),r2|=o,e.lanes=o,e.memoizedState=d}}function xf(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Sf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)xf(n[e],t)}var Cf=tt(null),wf=tt(0);function Tf(e,t){e=t2,D(wf,e),D(Cf,t),t2=e|t.baseLanes}function Ef(){D(wf,t2),D(Cf,Cf.current)}function ep(){t2=wf.current,nt(Cf),nt(wf)}var tp=tt(null),np=null;function rp(e){var t=e.alternate;D(cp,cp.current&1),D(tp,e),np===null&&(t===null||Cf.current!==null||t.memoizedState!==null)&&(np=e)}function ip(e){D(cp,cp.current),D(tp,e),np===null&&(np=e)}function ap(e){e.tag===22?(D(cp,cp.current),D(tp,e),np===null&&(np=e)):op()}function op(){D(cp,cp.current),D(tp,tp.current)}function sp(e){nt(tp),np===e&&(np=null),nt(cp)}var cp=tt(0);function lp(e,t){D(tp,tp.current),D(cp,t)}function up(e){nt(cp),nt(tp),np===e&&(np=null)}function dp(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||E8(n)||ex(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var fp=0,V=null,H=null,pp=null,mp=!1,hp=!1,gp=!1,_p=0,vp=0,yp=null,bp=0;function xp(){throw Error(i(321))}function Sp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ps(e[n],t[n]))return!1;return!0}function Cp(e,t,n,r,i,a){return fp=a,V=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?pg:mg,gp=!1,a=n(r,i),gp=!1,hp&&(a=Tp(t,n,r,i)),wp(e),a}function wp(e){T.H=fg;var t=H!==null&&H.next!==null;if(fp=0,pp=H=V=null,mp=!1,vp=0,yp=null,t)throw Error(i(300));e===null||i_||(e=e.dependencies)!==null&&xu(e)&&(i_=!0)}function Tp(e,t,n,r){V=e;var a=0;do{if(hp&&(yp=null),vp=0,hp=!1,25<=a)throw Error(i(301));if(a+=1,pp=H=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}T.H=hg,o=t(n,r)}while(hp);return o}function Ep(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?om(t):t,e=e.useState()[0],(H===null?null:H.memoizedState)!==e&&(V.flags|=1024),t}function em(){var e=_p!==0;return _p=0,e}function tm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function nm(e){if(mp){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}mp=!1}fp=0,pp=H=V=null,hp=!1,vp=_p=0,yp=null}function rm(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pp===null?V.memoizedState=pp=e:pp=pp.next=e,pp}function im(){if(H===null){var e=V.alternate;e=e===null?null:e.memoizedState}else e=H.next;var t=pp===null?V.memoizedState:pp.next;if(t!==null)pp=t,H=e;else{if(e===null)throw V.alternate===null?Error(i(467)):Error(i(310));H=e,e={memoizedState:H.memoizedState,baseState:H.baseState,baseQueue:H.baseQueue,queue:H.queue,next:null},pp===null?V.memoizedState=pp=e:pp=pp.next=e}return pp}function am(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function om(e){var t=vp;return vp+=1,yp===null&&(yp=[]),e=wd(yp,e,t),t=V,(pp===null?t.memoizedState:pp.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?pg:mg),e}function sm(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return om(e);if(e.$$typeof===ye)return;if(e.$$typeof===le)return Cu(e)}throw Error(i(438,String(e)))}function cm(e){var t=null,n=V.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=V.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=am(),V.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=_e;return t.index++,n}function lm(e,t){return typeof t==`function`?t(e):t}function um(e){return dm(im(),H,e)}function dm(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(fp&f)===f:(Y&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ld&&(d=!0);else if((fp&p)===p){u=u.next,p===ld&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,V.lanes|=p,r2|=p;f=u.action,gp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,V.lanes|=f,r2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!ps(o,e.memoizedState)&&(i_=!0,d&&(n=ud)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function fm(e){var t=im(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);ps(o,t.memoizedState)||(i_=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function pm(e,t,n){var r=V,a=im(),o=B;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!ps((H||a).memoizedState,n);if(s&&(a.memoizedState=n,i_=!0),a=a.queue,dh(gm.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||pp!==null&&!!(pp.memoizedState.tag&1),oh(e?9:8,{destroy:void 0},hm.bind(null,r,a,n,t),null),e){if(r.flags|=2048,q===null)throw Error(i(349));o||fp&127||mm(r,t,n)}return n}function mm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=V.updateQueue)===null?(t=am(),V.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function hm(e,t,n,r){t.value=n,t.getSnapshot=r,_m(t)&&vm(e)}function gm(e,t,n){return n(function(){_m(t)&&vm(e)})}function _m(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ps(e,n)}catch{return!0}}function vm(e){var t=Ec(e,2);t!==null&&i4(t,e,2)}function ym(e){var t=rm();if(typeof e==`function`){var n=e;if(e=n(),gp){cn(!0);try{n()}finally{cn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:lm,lastRenderedState:e},t}function bm(e,t,n,r){return e.baseState=n,dm(e,H,typeof r==`function`?r:lm)}function xm(e,t,n,r,a){if(lg(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};T.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,Sm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Sm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};o.types=a===null?null:a.types,T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),Cm(e,t,s)}catch(n){Tm(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),Cm(e,t,a)}catch(n){Tm(e,t,n)}}function Cm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){wm(e,t,n)},function(n){return Tm(e,t,n)}):wm(e,t,n)}function wm(e,t,n){t.status=`fulfilled`,t.value=n,Em(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,Sm(e,n)))}function Tm(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Em(t),t=t.next;while(t!==r)}e.action=null}function Em(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function eh(e,t){return t}function th(e,t){if(B){var n=q.formState;if(n!==null){e:{var r=V;if(B){if(z){t:{for(var i=z,a=iu;i.nodeType!==8;)if(!a||(i=nx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){z=nx(i.nextSibling),r=i.data===`F!`;break e}}ou(r)}r=!1}r&&(t=n[0])}}return n=rm(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:eh,lastRenderedState:t},n.queue=r,n=og.bind(null,V,r),r.dispatch=n,r=ym(!1),a=cg.bind(null,V,!1,r.queue),r=rm(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=xm.bind(null,V,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function nh(e){return rh(im(),H,e)}function rh(e,t,n){if(t=dm(e,t,eh)[0],e=um(lm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=om(t)}catch(e){throw e===yd?xd:e}else r=t;t=im();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(V.flags|=2048,oh(9,{destroy:void 0},ih.bind(null,i,n),null)),[r,a,e]}function ih(e,t){e.action=t}function ah(e){var t=im(),n=H;if(n!==null)return rh(t,n,e);im(),t=t.memoizedState,n=im();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function oh(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=V.updateQueue)===null&&(t=am(),V.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function sh(){return im().memoizedState}function ch(e,t,n,r){var i=rm();V.flags|=e,i.memoizedState=oh(1|t,{destroy:void 0},n,r===void 0?null:r)}function lh(e,t,n,r){var i=im();r=r===void 0?null:r;var a=i.memoizedState.inst;H!==null&&r!==null&&Sp(r,H.memoizedState.deps)?i.memoizedState=oh(t,a,n,r):(V.flags|=e,i.memoizedState=oh(1|t,a,n,r))}function uh(e,t){ch(8390656,8,e,t)}function dh(e,t){lh(2048,8,e,t)}function fh(e){V.flags|=4;var t=V.updateQueue;if(t===null)t=am(),V.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ph(e){var t=im().memoizedState;return fh({ref:t,nextImpl:e}),function(){if(K&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function mh(e,t){return lh(4,2,e,t)}function hh(e,t){return lh(4,4,e,t)}function gh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function _h(e,t,n){n=n==null?null:n.concat([e]),lh(4,4,gh.bind(null,t,e),n)}function vh(){}function yh(e,t){var n=im();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Sp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function bh(e,t){var n=im();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Sp(t,r[1]))return r[0];if(r=e(),gp){cn(!0);try{e()}finally{cn(!1)}}return n.memoizedState=[r,t],r}function xh(e,t,n){return n===void 0||fp&0x40000000&&!(Y&261930)?e.memoizedState=t:(e.memoizedState=n,e=n4(),V.lanes|=e,r2|=e,n)}function Sh(e,t,n,r){return ps(n,t)?n:Cf.current===null?!(fp&106)||fp&0x40000000&&!(Y&261930)?(i_=!0,e.memoizedState=n):(e=n4(),V.lanes|=e,r2|=e,t):(e=xh(e,n,r),ps(e,t)||(i_=!0),e)}function Ch(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};s.types=o===null?null:o.types,T.T=s,cg(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?sg(e,t,pd(c,r),t4(e)):sg(e,t,r,t4(e))}catch(n){sg(e,t,{then:function(){},status:`rejected`,reason:n},t4())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function wh(){}function Th(e,t,n,r){if(e.tag!==5)throw Error(i(476));Ch(e,Eh(e).queue,t,Te,n===null?wh:function(){return eg(e),n(r)})}function Eh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Te,baseState:Te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lm,lastRenderedState:Te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:lm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function eg(e){var t=Eh(e);t.next===null&&(t=e.alternate.memoizedState),sg(e,t.next.queue,{},t4())}function tg(){return Cu(_5)}function ng(){return im().memoizedState}function rg(){return im().memoizedState}function ig(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=t4();e=mf(n);var r=hf(t,e,n);r!==null&&(i4(r,t,n),gf(r,t,n)),t={cache:rd()},e.payload=t;return}t=t.return}}function ag(e,t,n){var r=t4();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},lg(e)?ug(t,n):(n=Tc(e,t,n,r))!==null&&(i4(n,e,r),dg(n,t,r))}function og(e,t,n){sg(e,t,n,t4())}function sg(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(lg(e))ug(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,ps(s,o))return wc(e,t,i,0),q===null&&Cc(),!1}catch{}if((n=Tc(e,t,i,r))!==null)return i4(n,e,r),dg(n,t,r),!0}return!1}function cg(e,t,n,r){if(r={lane:2,revertLane:t6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},lg(e)){if(t)throw Error(i(479))}else(t=Tc(e,n,r,2))!==null&&i4(t,e,2)}function lg(e){var t=e.alternate;return e===V||t!==null&&t===V}function ug(e,t){hp=mp=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function dg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Tn(e,n)}}var fg={readContext:Cu,use:sm,useCallback:xp,useContext:xp,useEffect:xp,useImperativeHandle:xp,useLayoutEffect:xp,useInsertionEffect:xp,useMemo:xp,useReducer:xp,useRef:xp,useState:xp,useDebugValue:xp,useDeferredValue:xp,useTransition:xp,useSyncExternalStore:xp,useId:xp,useHostTransitionStatus:xp,useFormState:xp,useActionState:xp,useOptimistic:xp,useMemoCache:xp,useCacheRefresh:xp,useEffectEvent:xp},pg={readContext:Cu,use:sm,useCallback:function(e,t){return rm().memoizedState=[e,t===void 0?null:t],e},useContext:Cu,useEffect:uh,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ch(4194308,4,gh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ch(4194308,4,e,t)},useInsertionEffect:function(e,t){ch(4,2,e,t)},useMemo:function(e,t){var n=rm();t=t===void 0?null:t;var r=e();if(gp){cn(!0);try{e()}finally{cn(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=rm();if(n!==void 0){var i=n(t);if(gp){cn(!0);try{n(t)}finally{cn(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=ag.bind(null,V,e),[r.memoizedState,e]},useRef:function(e){var t=rm();return e={current:e},t.memoizedState=e},useState:function(e){e=ym(e);var t=e.queue,n=og.bind(null,V,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:vh,useDeferredValue:function(e,t){return xh(rm(),e,t)},useTransition:function(){var e=ym(!1);return e=Ch.bind(null,V,e.queue,!0,!1),rm().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=V,a=rm();if(B){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),q===null)throw Error(i(349));Y&127||mm(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,uh(gm.bind(null,r,o,e),[e]),r.flags|=2048,oh(9,{destroy:void 0},hm.bind(null,r,o,n,t),null),n},useId:function(){var e=rm(),t=q.identifierPrefix;if(B){var n=Cl,r=Sl;n=(r&~(1<<32-ln(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=_p++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=bp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:tg,useFormState:th,useActionState:th,useOptimistic:function(e){var t=rm();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=cg.bind(null,V,!0,n),n.dispatch=t,[e,t]},useMemoCache:cm,useCacheRefresh:function(){return rm().memoizedState=ig.bind(null,V)},useEffectEvent:function(e){var t=rm(),n={impl:e};return t.memoizedState=n,function(){if(K&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},mg={readContext:Cu,use:sm,useCallback:yh,useContext:Cu,useEffect:dh,useImperativeHandle:_h,useInsertionEffect:mh,useLayoutEffect:hh,useMemo:bh,useReducer:um,useRef:sh,useState:function(){return um(lm)},useDebugValue:vh,useDeferredValue:function(e,t){return Sh(im(),H.memoizedState,e,t)},useTransition:function(){var e=um(lm)[0],t=im().memoizedState;return[typeof e==`boolean`?e:om(e),t]},useSyncExternalStore:pm,useId:ng,useHostTransitionStatus:tg,useFormState:nh,useActionState:nh,useOptimistic:function(e,t){return bm(im(),H,e,t)},useMemoCache:cm,useCacheRefresh:rg,useEffectEvent:ph},hg={readContext:Cu,use:sm,useCallback:yh,useContext:Cu,useEffect:dh,useImperativeHandle:_h,useInsertionEffect:mh,useLayoutEffect:hh,useMemo:bh,useReducer:fm,useRef:sh,useState:function(){return fm(lm)},useDebugValue:vh,useDeferredValue:function(e,t){var n=im();return H===null?xh(n,e,t):Sh(n,H.memoizedState,e,t)},useTransition:function(){var e=fm(lm)[0],t=im().memoizedState;return[typeof e==`boolean`?e:om(e),t]},useSyncExternalStore:pm,useId:ng,useHostTransitionStatus:tg,useFormState:ah,useActionState:ah,useOptimistic:function(e,t){var n=im();return H===null?(n.baseState=e,[e,n.queue.dispatch]):bm(n,H,e,t)},useMemoCache:cm,useCacheRefresh:rg,useEffectEvent:ph};function gg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var _g={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=t4(),i=mf(r);i.payload=t,n!=null&&(i.callback=n),(t=hf(e,i,r))!==null&&(i4(t,e,r),gf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=t4(),i=mf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=hf(e,i,r))!==null&&(i4(t,e,r),gf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=t4(),r=mf(n);r.tag=2,t!=null&&(r.callback=t),(t=hf(e,r,n))!==null&&(i4(t,e,n),gf(t,e,n))}};function vg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!ms(n,r)||!ms(i,a):!0}function yg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&_g.enqueueReplaceState(t,t.state,null)}function bg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function xg(e){yc(e)}function Sg(e){console.error(e)}function Cg(e){yc(e)}function wg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Tg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Eg(e,t,n){return n=mf(n),n.tag=3,n.payload={element:null},n.callback=function(){wg(e,t)},n}function e_(e){return e=mf(e),e.tag=3,e}function t_(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Tg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Tg(t,n,r),typeof i!=`function`&&(h2===null?h2=new Set([this]):h2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function n_(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&bu(t,n,a,!0),(n=tp.current)!==null){switch(n.tag){case 31:case 13:case 19:return np===null?g4():n.alternate===null&&n2===0&&(n2=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Sd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),u3(e,r,a)),!1;case 22:return n.flags|=65536,r===Sd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),u3(e,r,a)),!1}throw Error(i(435,n.tag))}return u3(e,r,a),g4(),!1}if(B)return(t=tp.current)===null?(r!==au&&(t=Error(i(423),{cause:r}),fu(ml(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=ml(r,n),a=Eg(e.stateNode,r,a),_f(e,a),n2!==4&&(n2=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==au&&(e=Error(i(422),{cause:r}),fu(ml(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=ml(o,n),c2===null?c2=[o]:c2.push(o),n2!==4&&(n2=2),t===null)return!0;r=ml(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Eg(n.stateNode,r,e),_f(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(h2===null||!h2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=e_(a),t_(a,e,n,r),_f(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var r_=Error(i(461)),i_=!1;function a_(e,t,n,r){t.child=e===null?uf(t,null,n,r):lf(t,e.child,n,r)}function o_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Su(t),r=Cp(e,t,n,o,a,i),s=em(),e!==null&&!i_?(tm(e,t,i),s1(e,t,i)):(B&&s&&El(t),t.flags|=1,a_(e,t,r,i),t.child)}function s_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!al(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,c_(e,t,a,r,i)):(e=cl(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!c1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?ms:n,n(o,r)&&e.ref===t.ref)return s1(e,t,i)}return t.flags|=1,e=ol(a,r),e.ref=t.ref,e.return=t,t.child=e}function c_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(ms(a,r)&&e.ref===t.ref){if(i_=!1,t.pendingProps=r=a,c1(e,i))e.flags&131072&&(i_=!0);else return t.lanes=e.lanes,s1(e,t,i)}}return g_(e,t,n,r,i)}function l_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return d_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&_d(t,a===null?null:a.cachePool),a===null?Ef():Tf(t,a),ap(t);else return r=t.lanes=536870912,d_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&_d(t,null),Ef(),op()):(_d(t,a.cachePool),Tf(t,a),op(),t.memoizedState=null);return a_(e,t,i,n),t.child}function u_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function d_(e,t,n,r,i){var a=gd();return a=a===null?null:{parent:nd._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&_d(t,null),Ef(),ap(t),e!==null&&bu(e,t,r,!0),t.childLanes=i,null}function f_(e,t){return t=T_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function p_(e,t,n){return lf(t,e.child,null,n),e=f_(t,t.pendingProps),e.flags|=2,sp(t),t.memoizedState=null,e}function m_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(B){if(r.mode===`hidden`)return e=f_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},u_(null,e);if(ip(t),(e=z)?(e=T8(e,iu),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:xl===null?null:{id:Sl,overflow:Cl},retryLane:536870912,hydrationErrors:null},n=dl(e),n.return=t,t.child=n,nu=t,z=null)):e=null,e===null)throw ou(t);return t.lanes=536870912,null}return f_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(ip(t),a){if(t.flags&256)t.flags&=-257,t=p_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(i_||bu(e,t,n,!1),a=(n&e.childLanes)!==0,i_||a){if(Cf.current===null){if((r=q)!==null&&(s=En(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,Ec(e,s),i4(r,e,s),r_;g4()}t=p_(e,t,n)}else e=o.treeContext,z=nx(s.nextSibling),nu=t,B=!0,ru=null,iu=!1,e!==null&&tu(t,e),t=f_(t,r),t.flags|=0x8001000;return t}return e=ol(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function h_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function g_(e,t,n,r,i){return Su(t),n=Cp(e,t,n,r,void 0,i),r=em(),e!==null&&!i_?(tm(e,t,i),s1(e,t,i)):(B&&r&&El(t),t.flags|=1,a_(e,t,n,i),t.child)}function __(e,t,n,r,i,a){return Su(t),t.updateQueue=null,n=Tp(t,r,n,i),wp(e),r=em(),e!==null&&!i_?(tm(e,t,a),s1(e,t,a)):(B&&r&&El(t),t.flags|=1,a_(e,t,n,a),t.child)}function v_(e,t,n,r,i){if(Su(t),t.stateNode===null){var a=nl,o=n.contextType;typeof o==`object`&&o&&(a=Cu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=_g,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},ff(t),o=n.contextType,a.context=typeof o==`object`&&o?Cu(o):nl,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(gg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&_g.enqueueReplaceState(a,a.state,null),bf(t,r,a,i),yf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=bg(n,s);a.props=c;var l=a.context,u=n.contextType;o=nl,typeof u==`object`&&u&&(o=Cu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&yg(t,a,r,o),df=!1;var f=t.memoizedState;a.state=f,bf(t,r,a,i),yf(),l=t.memoizedState,s||f!==l||df?(typeof d==`function`&&(gg(t,n,d,r),l=t.memoizedState),(c=df||vg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,pf(e,t),o=t.memoizedProps,u=bg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=nl,typeof l==`object`&&l&&(c=Cu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&yg(t,a,r,c),df=!1,f=t.memoizedState,a.state=f,bf(t,r,a,i),yf();var p=t.memoizedState;o!==d||f!==p||df||e!==null&&e.dependencies!==null&&xu(e.dependencies)?(typeof s==`function`&&(gg(t,n,s,r),p=t.memoizedState),(u=df||vg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&xu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,h_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=lf(t,e.child,null,i),t.child=lf(t,null,n,i)):a_(e,t,n,i),t.memoizedState=a.state,e=t.child):e=s1(e,t,i),e}function y_(e,t,n,r){return uu(),t.flags|=256,a_(e,t,n,r),t.child}var b_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function x_(e){return{baseLanes:e,cachePool:vd()}}function S_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=o2),e}function C_(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(cp.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(B){if(i?rp(t):op(),(e=z)?(e=T8(e,iu),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:xl===null?null:{id:Sl,overflow:Cl},retryLane:536870912,hydrationErrors:null},n=dl(e),n.return=t,t.child=n,nu=t,z=null)):e=null,e===null)throw ou(t);return t.lanes=ex(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(op(),i=t.mode,a=T_({mode:`hidden`,children:a},i),r=ll(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=x_(n),r.childLanes=S_(e,o,n),t.memoizedState=b_,u_(null,r)):(rp(t),w_(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return e1(e,t,a,o,r,c,s,n)}return i?(op(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=ol(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=ll(i,a,n,null),i.flags|=2):i=ol(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,u_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=x_(n):((a=i.cachePool)===null?a=vd():(s=nd._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=S_(e,o,n),t.memoizedState=b_,u_(e.child,r)):(rp(t),n=e.child,e=n.sibling,n=ol(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function w_(e,t){return t=T_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function T_(e,t){return e=il(22,e,null,t),e.lanes=0,e}function E_(e,t,n){return lf(t,e.child,null,n),e=w_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function e1(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(rp(t),t.flags&=-257,E_(e,t,c)):t.memoizedState===null?(op(),o=a.fallback,s=t.mode,a=T_({mode:`visible`,children:a.children},s),o=ll(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,lf(t,e.child,null,c),a=t.child,a.memoizedState=x_(c),a.childLanes=S_(e,r,c),t.memoizedState=b_,u_(null,a)):(op(),t.child=e.child,t.flags|=128,null);if(rp(t),ex(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,fu({value:a,source:null,stack:null})),E_(e,t,c)}if(i_||bu(e,t,c,!1),r=(c&e.childLanes)!==0,i_||r){if(Cf.current!==null)return E_(e,t,c);if((r=q)!==null&&(a=En(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,Ec(e,a),i4(r,e,a),r_;return E8(o)||g4(),E_(e,t,c)}return E8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,z=nx(o.nextSibling),nu=t,B=!0,ru=null,iu=!1,e!==null&&tu(t,e),t=w_(t,a.children),t.flags|=0x8001000,t)}function t1(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),vu(e.return,t,n)}function n1(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&dp(n)===null&&(t=e),e=e.sibling}return t}function r1(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function i1(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function a1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=cp.current;if(t.flags&128)return lp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,lp(t,o),i===`backwards`&&e!==null?(i1(e),a_(e,t,r,n),i1(e)):a_(e,t,r,n),r=B?vl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&t1(e,n,t);else if(e.tag===19)t1(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=n1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,i1(t)),r1(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&dp(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}r1(t,!0,n,null,a,r);break;case`together`:r1(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=n1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),r1(t,!1,i,n,a,r)}return t.child}function o1(e,t,n){var r=t.pendingProps;return gu(t,t.type,r.value),a_(e,t,r.children,n),t.child}function s1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),r2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(bu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=ol(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ol(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function c1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&xu(e))}function l1(e,t,n){switch(t.tag){case 3:st(t,t.stateNode.containerInfo),gu(t,nd,e.memoizedState.cache),uu();break;case 27:case 5:lt(t);break;case 4:st(t,t.stateNode.containerInfo);break;case 10:gu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ip(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return rp(t),t.flags|=128,null;r=bu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?C_(e,t,n):(rp(t),(e=s1(e,t,n))===null?null:e.sibling)}rp(t);break;case 19:if(t.flags&128)return a1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(bu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return a1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),lp(t,cp.current),r)break;return null;case 22:return t.lanes=0,l_(e,t,n,t.pendingProps);case 24:gu(t,nd,e.memoizedState.cache)}return s1(e,t,n)}function u1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)i_=!0;else{if(!c1(e,n)&&!(t.flags&128))return i_=!1,l1(e,t,n);i_=!!(e.flags&131072)}}else i_=!1,B&&t.flags&1048576&&Tl(t,vl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Td(t.elementType),t.type=e,typeof e==`function`)al(e)?(r=bg(e,r),t.tag=1,t=v_(null,t,e,r,n)):(t.tag=0,t=g_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ue){t.tag=11,t=o_(null,t,e,r,n);break e}if(a===pe){t.tag=14,t=s_(null,t,e,r,n);break e}if(a===le){t.tag=10,t.type=e,t=o1(null,t,n);break e}}throw t=Ce(e)||e,Error(i(306,t,``))}}return t;case 0:return g_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=bg(r,t.pendingProps),v_(e,t,r,a,n);case 3:e:{if(st(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,pf(e,t),bf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,gu(t,nd,r),r!==o.cache&&yu(t,[nd],n,!0),yf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=y_(e,t,r,n);break e}if(r!==a){a=ml(Error(i(424)),t),fu(a),t=y_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,z=nx(e.firstChild),nu=t,B=!0,ru=null,iu=!0,n=uf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(uu(),r===a){t=s1(e,t,n);break e}a_(e,t,r,n)}t=t.child}return t;case 26:return h_(e,t),e===null?(n=gx(t.type,null,t.pendingProps,null))?t.memoizedState=n:B||(t.stateNode=ob(t.type,t.pendingProps,at.current,t)):t.memoizedState=gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return lt(t),e===null&&B&&(r=t.stateNode=sx(t.type,t.pendingProps,at.current),nu=t,iu=!0,a=z,hb(t.type)?(rx=a,z=nx(r.firstChild)):z=a),a_(e,t,t.pendingProps.children,n),h_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&B&&((a=r=z)&&((r=C8(r,t.type,t.pendingProps,iu))===null?a=!1:(t.stateNode=r,nu=t,z=nx(r.firstChild),iu=!1,a=!0)),a||ou(t)),lt(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,sb(a,o)?r=null:s!==null&&sb(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Cp(e,t,Ep,null,null,n),_5._currentValue=a),h_(e,t),a_(e,t,r,n),t.child;case 6:return e===null&&B&&((e=n=z)&&((n=w8(n,t.pendingProps,iu))===null?e=!1:(t.stateNode=n,nu=t,z=null,e=!0)),e||ou(t)),null;case 13:return C_(e,t,n);case 4:return st(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=lf(t,null,r,n):a_(e,t,r,n),t.child;case 11:return o_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,h_(e,t),a_(e,t,r,n),t.child;case 8:case 12:return a_(e,t,t.pendingProps.children,n),t.child;case 10:return o1(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Su(t),a=Cu(a),r=r(a),t.flags|=1,a_(e,t,r,n),t.child;case 14:return s_(e,t,t.type,t.pendingProps,n);case 15:return c_(e,t,t.type,t.pendingProps,n);case 19:return a1(e,t,n);case 31:return m_(e,t,n);case 22:return l_(e,t,n,t.pendingProps);case 24:return Su(t),r=Cu(nd),e===null?((a=gd())===null&&(a=q,o=rd(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},ff(t),gu(t,nd,a)):((e.lanes&n)!==0&&(pf(e,t),bf(t,null,null,n),yf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,gu(t,nd,r),r!==a.cache&&yu(t,[nd],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),gu(t,nd,r))),a_(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:B&&El(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:h_(e,t),a_(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function d1(e){e.flags|=4}function f1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?i5(t,r):i5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(p4())e.flags|=8192;else throw Ed=Sd,bd}}else e.flags&=-16777217}function p1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a5(t)){if(p4())e.flags|=8192;else throw Ed=Sd,bd}}function m1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:bn(),e.lanes|=t,s2|=t)}function h1(e,t){if(!B)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function U(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function g1(e,t,n){var r=t.pendingProps;switch(eu(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return U(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),_u(nd),ct(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(lu(t)?d1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,du())),U(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(d1(t),o===null?(U(t),f1(t,a,null,r,n)):(U(t),p1(t,o))):o?o===e.memoizedState?(U(t),t.flags&=-16777217):(d1(t),U(t),p1(t,o)):((e=e.memoizedProps)!==r&&d1(t),U(t),f1(t,a,e,r,n)),null;case 27:if(ut(t),n=at.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&d1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),t.subtreeFlags&=-33554433,null}e=rt.current,lu(t)?su(t,e):(e=sx(a,r,n),t.stateNode=e,d1(t))}return U(t),t.subtreeFlags&=-33554433,null;case 5:if(ut(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&d1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),t.subtreeFlags&=-33554433,null}if(o=rt.current,lu(t))su(t,o);else{var s=rb(at.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[ar]=t,o[or]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,C6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&d1(t)}}return U(t),t.subtreeFlags&=-33554433,f1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&d1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=at.current,lu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=nu)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[ar]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||x6(e.nodeValue,n)))||ou(t,!0)}else e=rb(e).createTextNode(r),e[ar]=t,t.stateNode=e}return U(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=lu(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[ar]=t}else uu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),e=!1}else n=du(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(sp(t),t):(sp(t),null);if(t.flags&128)throw Error(i(558))}return U(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=lu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[ar]=t}else uu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),a=!1}else a=du(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(sp(t),t):(sp(t),null)}return sp(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),m1(t,t.updateQueue),U(t),null);case 4:return ct(),e===null&&d6(t.stateNode.containerInfo),t.flags|=67108864,U(t),null;case 10:return _u(t.type),U(t),null;case 19:if(up(t),(r=t.memoizedState)===null)return U(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)h1(r,!1);else{if(n2!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=dp(e))!==null){for(t.flags|=128,h1(r,!1),e=o.updateQueue,t.updateQueue=e,m1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)sl(n,e),n=n.sibling;return lp(t,cp.current&1|2),B&&wl(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ct()>p2&&(t.flags|=128,a=!0,h1(r,!1),t.lanes=4194304)}}else{if(!a){if((e=dp(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,m1(t,e),h1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!B)return U(t),null}else 2*Ct()-r.renderingStartTime>p2&&n!==536870912&&(t.flags|=128,a=!0,h1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ct(),e.sibling=null,o=cp.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||B?lp(t,o):(n=o,D(tp,t),D(cp,n),np===null&&(np=t)),B&&wl(t,r.treeForkCount),e}return U(t),null;case 22:case 23:return sp(t),ep(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(U(t),t.subtreeFlags&6&&(t.flags|=8192)):U(t),(n=t.updateQueue)!==null&&m1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&nt(hd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),_u(nd),U(t),null;case 25:return null;case 30:return t.flags|=33554432,U(t),null}throw Error(i(156,t.tag))}function _1(e,t){switch(eu(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return _u(nd),ct(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ut(t),null;case 31:if(t.memoizedState!==null){if(sp(t),t.alternate===null)throw Error(i(340));uu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(sp(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));uu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return up(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ct(),null;case 10:return _u(t.type),null;case 22:case 23:return sp(t),ep(),e!==null&&nt(hd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return _u(nd),null;default:return null}}function v1(e,t){switch(eu(t),t.tag){case 3:_u(nd),ct();break;case 26:case 27:case 5:ut(t);break;case 4:ct();break;case 31:t.memoizedState!==null&&sp(t);break;case 13:sp(t);break;case 19:up(t);break;case 10:_u(t.type);break;case 22:case 23:sp(t),ep(),e!==null&&nt(hd);break;case 24:_u(nd)}}function y1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function b1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function x1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Sf(t,n)}catch(t){Z(e,e.return,t)}}}function S1(e,t,n){n.props=bg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function C1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=gc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=e8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new t8(e);p(e.child,!1,v8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function w1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function T1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)b8(e.stateNode,t[n])}function E1(e){for(var t=e.return;t!==null&&(n0(t)&&b8(e.stateNode,t.stateNode),!t0(t));)t=t.return}function e0(e){for(var t=e.return;t!==null&&(n0(t)&&x8(e.stateNode,t.stateNode),!t0(t));)t=t.return}function t0(e){return e.tag===5||e.tag===3||e.tag===27}function n0(e){return e&&e.tag===7&&e.stateNode!==null}function r0(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function i0(e,t,n){try{var r=e.stateNode;T6(r,e.type,n,t),r[or]=t}catch(t){Z(e,e.return,t)}}function a0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hb(e.type)||e.tag===4}function o0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||a0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function s0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=xi)),T1(e,r),O=!0;else if(i!==4&&(i===27&&(T1(e,r),r=null,hb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(s0(e,t,n,r),e=e.sibling;e!==null;)s0(e,t,n,r),e=e.sibling}function c0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),T1(e,r),O=!0;else if(i!==4&&(i===27&&(T1(e,r),r=null,hb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(c0(e,t,n,r),e=e.sibling;e!==null;)c0(e,t,n,r),e=e.sibling}function l0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);C6(t,r,n),t[ar]=e,t[or]=n}catch(t){Z(e,e.return,t)}}var u0=!1,d0=null;function f0(e){(e.tag===30||e.subtreeFlags&33554432)&&(u0=!0)}var p0=null;function m0(){var e=p0;return p0=null,e}var h0=0;function g0(e,t,n,r,i){return h0=0,_0(e.child,t,n,r,i)}function _0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=xb(o);r.push(s),s.view&&(a=!0)}else a||xb(o).view&&(a=!0);u0=!0,vb(o,h0===0?t:t+`_`+h0,n),h0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||_0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function v0(e,t){for(;e!==null;)e.tag===5?yb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||v0(e.child,t),e=e.sibling}function y0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(y0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=vc(t.default,t.share))!==`none`&&(g0(e,n,t,null,!1)||v0(e.child,!1))}e=e.sibling}}function b0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=gc(r,n),a=vc(r.default,n.paired?r.share:r.enter);a===`none`?y0(e):g0(e,i,a,null,!1)?(y0(e),n.paired||t||r4(e,r.onEnter)):v0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)b0(e,t),e=e.sibling;else y0(e)}function x0(e){if(d0!==null&&d0.size!==0){var t=d0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=vc(n.default,n.share);if(a!==`none`&&(g0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,r4(e,n.onShare)):v0(e.child,!1)),t.delete(r),t.size===0)break}}}x0(e)}e=e.sibling}}}function S0(e){if(e.tag===30){var t=e.memoizedProps,n=gc(t,e.stateNode),r=d0===null?void 0:d0.get(n),i=vc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(g0(e,n,i,null,!1)?r===void 0?r4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,d0.delete(n),r4(e,t.onShare)):v0(e.child,!1)),d0!==null&&x0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)S0(e),e=e.sibling;else d0!==null&&x0(e)}function C0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=gc(t,e.stateNode);t=vc(t.default,t.update),e.flags&=-5,t!==`none`&&g0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&C0(e);e=e.sibling}}function w0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,v0(e.child,!1))}w0(e)}e=e.sibling}}function T0(e){if(e.tag===30)e.stateNode.paired=null,v0(e.child,!1),w0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)T0(e),e=e.sibling;else w0(e)}function E0(e){for(e=e.child;e!==null;)e.tag===30?v0(e.child,!1):e.subtreeFlags&33554432&&E0(e),e=e.sibling}function ev(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&h0<a.length){var l=a[h0],u=xb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&vb(c,h0===0?n:n+`_`+h0,i),s&&e.flags&4||(p0===null&&(p0=[]),p0.push(c,h0===0?r:r+`_`+h0,t.memoizedProps)),h0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:ev(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function tv(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=gc(n,r),a=vc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;h0=0,i=ev(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||r4(e,n.onUpdate))}else e.subtreeFlags&33554432&&tv(e,t);e=e.sibling}}var nv=!1,W=!1,rv=!1,iv=!1,av=typeof WeakSet==`function`?WeakSet:Set,ov=null,sv=!1,cv=!1,lv=!1,uv=!1;function dv(e,t,n){if(e=e.containerInfo,tb=T5,e=ys(e),bs(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},T5=!1,n=(n&335544064)===n,ov=t,t=n?9270:1024;ov!==null;){if(e=ov,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&S0(r[a]);if(e.alternate===null&&e.flags&2)n&&f0(e),fv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&S0(r),fv(n);continue}if(r!==null&&r.memoizedState!==null){n&&f0(e),fv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,ov=r):(n&&C0(e),fv(n))}}d0=null}function fv(e){for(;ov!==null;){var t=ov,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=bg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)S8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:S8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=gc(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=vc(a.default,a.update))!==`none`&&g0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,ov=r;break}ov=t.return}}function pv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:ay(e,n),r&4&&y1(5,n);break;case 1:if(ay(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=bg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&x1(n),r&512&&C1(n,n.return);break;case 3:if(ay(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Sf(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&l0(n);case 26:case 5:ay(e,n),t===null&&r&4&&r0(n),r&512&&C1(n,n.return);break;case 12:ay(e,n);break;case 31:ay(e,n),r&4&&xv(e,n);break;case 13:ay(e,n),r&4&&Sv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=p3.bind(null,n),tx(e,n));break;case 22:if(!(r=n.memoizedState!==null||nv)){var a=t!==null&&t.memoizedState!==null||W;t=nv,i=W,nv=r,(W=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),sy(e,n,r)):ay(e,n),nv=t,W=i}break;case 30:ay(e,n),r&512&&C1(n,n.return);break;case 7:r&512&&C1(n,n.return);default:ay(e,n)}}function mv(e,t){for(e=e.child;e!==null;)hv(e,t),e=e.sibling}function hv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}gv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,O=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?_b(s,!0):_b(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&mv(e,t);break;default:mv(e,t)}}function gv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:hv(n,r);break e;case 22:n.memoizedState===null&&gv(n,r);break e;default:gv(n,r)}}e=e.sibling}}function _v(e){var t=e.alternate;t!==null&&(e.alternate=null,_v(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&mr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var G=null,vv=!1;function yv(e,t,n){for(n=n.child;n!==null;)bv(e,t,n),n=n.sibling}function bv(e,t,n){if(sn&&typeof sn.onCommitFiberUnmount==`function`)try{sn.onCommitFiberUnmount(on,n)}catch{}switch(n.tag){case 26:W||w1(n,t),yv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!W&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:W||w1(n,t),e0(n);var r=G,i=vv;hb(n.type)&&(G=n.stateNode,vv=!1),yv(e,t,n),cx(n.stateNode,n.type,n.memoizedProps),G=r,vv=i;break;case 5:W||w1(n,t),e0(n);case 6:if(n.tag===6&&e0(n),r=G,i=vv,G=null,yv(e,t,n),G=r,vv=i,G!==null){if(vv)try{(G.nodeType===9?G.body:G.nodeName===`HTML`?G.ownerDocument.body:G).removeChild(n.stateNode),O=!0}catch(e){Z(n,t,e)}else try{G.removeChild(n.stateNode),O=!0}catch(e){Z(n,t,e)}}break;case 18:G!==null&&(vv?(e=G,gb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),w7(e)):gb(G,n.stateNode));break;case 4:r=G,i=vv,G=n.stateNode.containerInfo,vv=!0,yv(e,t,n),G=r,vv=i;break;case 0:case 11:case 14:case 15:b1(2,n,t),W||b1(4,n,t),yv(e,t,n);break;case 1:W||(w1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&S1(n,t,r)),yv(e,t,n);break;case 21:yv(e,t,n);break;case 22:W=(r=W)||n.memoizedState!==null,yv(e,t,n),W=r;break;case 30:w1(n,t),yv(e,t,n);break;case 7:W||w1(n,t),yv(e,t,n);break;default:yv(e,t,n)}}function xv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{w7(e)}catch(e){Z(t,t.return,e)}}}function Sv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{w7(e)}catch(e){Z(t,t.return,e)}}function Cv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new av),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new av),t;default:throw Error(i(435,e.tag))}}function wv(e,t){var n=Cv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=m3.bind(null,e,t);t.then(r,r)}})}function Tv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(hb(l.type)){G=l.stateNode,vv=!1;break e}break;case 5:G=l.stateNode,vv=!1;break e;case 3:case 4:G=l.stateNode.containerInfo,vv=!0;break e}l=l.return}if(G===null)throw Error(i(160));bv(s,c,o),G=null,vv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ey(t,e,n),t=t.sibling}var Ev=null;function ey(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Tv(t,e,n),ty(e),a&4&&(b1(3,e,e.return),y1(3,e),b1(5,e,e.return));break;case 1:Tv(t,e,n),ty(e),a&512&&(W||r===null||w1(r,r.return)),a&64&&nv&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=Ev,Tv(t,e,n),ty(e),a&512&&(W||r===null||w1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(nv)e.stateNode=ob(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[fr]||r[ar]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),C6(r,t,n),r[ar]=e,yr(r),t=r;break e;case`link`:if(o=t5(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=t5(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[ar]=e,yr(r),t=r}e.stateNode=t}}else nv||n5(o,e.type,e.stateNode)}else e.stateNode=Cx(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&i0(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||W||t.parentNode.removeChild(t):a.count--,n===null?nv||n5(o,e.type,e.stateNode):Cx(o,n,e.memoizedProps))}break;case 27:Tv(t,e,n),ty(e),a&512&&(W||r===null||w1(r,r.return)),r!==null&&a&4&&i0(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=rv,rv=!1,Tv(t,e,n),rv=o,ty(e),a&512&&(W||r===null||w1(r,r.return)),e.flags&32){t=e.stateNode;try{M(t,``),O=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,i0(e,t,r===null?t:r.memoizedProps)),a&1024&&(iv=!0);break;case 6:if(Tv(t,e,n),ty(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,O=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(O=!1,e5=null,o=Ev,Ev=fx(t.containerInfo),Tv(t,e,n),Ev=o,ty(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{w7(t.containerInfo)}catch(t){Z(e,e.return,t)}iv&&(iv=!1,ny(e)),O=!1;break;case 4:a=rv,rv=nv,r=ni(),o=Ev,Ev=fx(e.stateNode.containerInfo),Tv(t,e,n),ty(e),Ev=o,O&&cv&&(lv=!0),O=r,rv=a;break;case 12:Tv(t,e,n),ty(e);break;case 31:Tv(t,e,n),ty(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 13:Tv(t,e,n),ty(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(d2=Ct()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=nv,l=W,u=rv;nv=c||o,rv=u||o,W=l||s,Tv(t,e,n),W=l,rv=u,nv=c,ty(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||nv||W||(t=s||W,n=nv,r=W,nv=o||nv,W=t,oy(e,2),nv=n,W=r),!o&&rv||mv(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,wv(e,n));break;case 19:Tv(t,e,n),ty(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,wv(e,t));break;case 30:a&512&&(W||r===null||w1(r,r.return)),a=ni(),o=cv,s=(n&335544064)===n,c=e.memoizedProps,cv=s&&vc(c.default,c.update)!==`none`,Tv(t,e,n),ty(e),s&&r!==null&&O&&(e.flags|=4),cv=o,O=a;break;case 21:break;case 7:a&512&&(W||r===null||w1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Tv(t,e,n),ty(e)}}function ty(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(a0(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(n0(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(t0(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;c0(e,o0(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(M(l,``),n.flags&=-33),c0(e,o0(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;s0(e,o0(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ny(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ny(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,T5=!0,t.reset(),T5=!1),e=e.sibling}}function ry(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)iy(t,e),t=t.sibling;else tv(t,!1)}function iy(e,t){var n=e.alternate;if(n===null)b0(e,!1);else switch(e.tag){case 3:if(uv=sv=!1,m0(),ry(t,e),!sv&&!lv){if((e=p0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];yb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),uv=!0}p0=null;break;case 5:ry(t,e);break;case 4:r=sv,sv=!1,ry(t,e),sv&&(lv=!0),sv=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ry(t,e):b0(e,!1));break;case 30:r=sv,i=m0(),sv=!1,ry(t,e),sv&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=gc(a,o),o=gc(n.memoizedProps,o);var s=vc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,h0=0,t=ev(e,n,t,o,s,a,!0),h0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(r4(e,e.memoizedProps.onUpdate),p0=i):i!==null&&(i.push.apply(i,p0),p0=i),sv=e.flags&32?!0:r;break;default:ry(t,e)}}function ay(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)pv(e,t.alternate,t),t=t.sibling}function oy(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:b1(4,n,n.return),oy(n,r);break;case 1:w1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&S1(n,n.return,i),oy(n,r);break;case 27:r&2&&cx(n.stateNode,n.type,n.memoizedProps);case 5:w1(n,n.return),n.tag!==5&&n.tag!==27||e0(n),oy(n,r);break;case 6:e0(n);break;case 26:w1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||W||i.parentNode.removeChild(i),oy(n,r);break;case 22:n.memoizedState===null&&oy(n,r);break;case 30:w1(n,n.return),oy(n,r);break;case 7:w1(n,n.return);default:oy(n,r)}e=e.sibling}}function sy(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:sy(i,a,n),y1(4,a);break;case 1:if(sy(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)xf(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&x1(a),C1(a,a.return);break;case 27:n&2&&l0(a);case 5:a.tag!==5&&a.tag!==27||E1(a),sy(i,a,n),s&&r===null&&o&4&&r0(a),C1(a,a.return);break;case 6:E1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||nv||n5(fx(c.ownerDocument),a.type,c),sy(i,a,n),s&&r===null&&o&4&&r0(a),C1(a,a.return);break;case 12:sy(i,a,n);break;case 31:sy(i,a,n),s&&o&4&&xv(i,a);break;case 13:sy(i,a,n),s&&o&4&&Sv(i,a);break;case 22:a.memoizedState===null&&sy(i,a,n),C1(a,a.return);break;case 30:sy(i,a,n),C1(a,a.return);break;case 7:C1(a,a.return);default:sy(i,a,n)}t=t.sibling}}function cy(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&id(n))}function ly(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&id(e))}function uy(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)dy(e,t,n,r),t=t.sibling;else i&&E0(t)}function dy(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&T0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:uy(e,t,n,r),a&2048&&y1(9,t);break;case 1:uy(e,t,n,r);break;case 3:uy(e,t,n,r),i&&uv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&id(a)));break;case 12:if(a&2048){uy(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else uy(e,t,n,r);break;case 31:case 13:uy(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&T0(t),o._visibility&2?uy(e,t,n,r):(o._visibility|=2,fy(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&T0(s),o._visibility&2?uy(e,t,n,r):py(e,t)),a&2048&&cy(s,t);break;case 24:uy(e,t,n,r),a&2048&&ly(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(v0(a.child,!0),v0(t.child,!0)),uy(e,t,n,r);break;default:uy(e,t,n,r)}}function fy(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:fy(a,o,s,c,i),y1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,fy(a,o,s,c,i)):u._visibility&2?fy(a,o,s,c,i):py(a,o),i&&l&2048&&cy(o.alternate,o);break;case 24:fy(a,o,s,c,i),i&&l&2048&&ly(o.alternate,o);break;default:fy(a,o,s,c,i)}t=t.sibling}}function py(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:py(n,r),i&2048&&cy(r.alternate,r);break;case 24:py(n,r),i&2048&&ly(r.alternate,r);break;default:py(n,r)}t=t.sibling}}var my=8192;function hy(e,t,n){if(e.subtreeFlags&my)for(e=e.child;e!==null;)gy(e,t,n),e=e.sibling}function gy(e,t,n){switch(e.tag){case 26:hy(e,t,n),e.flags&my&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&s5(n,e)):c5(n,Ev,e.memoizedState,e.memoizedProps));break;case 5:hy(e,t,n),e.flags&my&&(e=e.stateNode,(t&335544128)===t&&s5(n,e));break;case 3:case 4:var r=Ev;Ev=fx(e.stateNode.containerInfo),hy(e,t,n),Ev=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=my,my=16777216,hy(e,t,n),my=r):hy(e,t,n));break;case 30:if((e.flags&my)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,d0===null&&(d0=new Map),d0.set(r,i)}hy(e,t,n);break;default:hy(e,t,n)}}function _y(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function vy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ov=r,xy(r,e)}_y(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)yy(e),e=e.sibling}function yy(e){switch(e.tag){case 0:case 11:case 15:vy(e),e.flags&2048&&b1(9,e,e.return);break;case 3:case 12:vy(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,by(e)):vy(e);break;default:vy(e)}}function by(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ov=r,xy(r,e)}_y(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:b1(8,t,t.return),by(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,by(t));break;default:by(t)}e=e.sibling}}function xy(e,t){for(;ov!==null;){var n=ov;switch(n.tag){case 0:case 11:case 15:b1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:id(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,ov=r;else for(n=e;ov!==null;){r=ov;var i=r.sibling,a=r.return;if(_v(r),r===n){ov=null;break}if(i!==null){i.return=a,ov=i;break}ov=a}}}var Sy={getCacheForType:function(e){var t=Cu(nd),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Cu(nd).controller.signal}},Cy=typeof WeakMap==`function`?WeakMap:Map,K=0,q=null,J=null,Y=0,X=0,wy=null,Ty=!1,Ey=!1,e2=!1,t2=0,n2=0,r2=0,i2=0,a2=0,o2=0,s2=0,c2=null,l2=null,u2=!1,d2=0,f2=0,p2=1/0,m2=null,h2=null,g2=0,_2=null,v2=null,y2=0,b2=0,x2=null,S2=null,C2=null,w2=null,T2=null,E2=0,e4=null;function t4(){return K&2&&Y!==0?Y&-Y:T.T===null?nr():t6()}function n4(){if(o2===0){if(!(Y&536870912)||B){var e=pn;!((pn<<=1)&3932160)&&(pn=262144),o2=e}else o2=536870912}return(e=tp.current)!==null&&(e.flags|=32),o2}function r4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=e8(gc(e.memoizedProps,n))),w2===null&&(w2=[]),w2.push(t.bind(null,r))}}function i4(e,t,n){(e===q&&(X===2||X===9)||e.cancelPendingCommit!==null)&&(d4(e,0),c4(e,Y,o2,!1)),Sn(e,n),K&2&&e===q||(e===q&&(!(K&2)&&(i2|=n),n2===4&&c4(e,Y,o2,!1)),x3(e))}function a4(e,t,n){if(K&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||_n(e,t),a=r?y4(e,t):_4(e,t,!0),o=r;do{if(a===0){Ey&&!r&&c4(e,t,0,!1);break}if(n=e.current.alternate,o&&!s4(n))a=_4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=c2;var l=c.current.memoizedState.isDehydrated;if(l&&(d4(c,s).flags|=256),(s=_4(c,s,!1))!==2&&s!==6){if(e2&&!l){c.errorRecoveryDisabledLanes|=o,i2|=o,a=4;break e}o=l2,l2=a,o!==null&&(l2===null?l2=o:l2.push.apply(l2,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){d4(e,0),c4(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:c4(r,t,o2,!Ty);break e;case 2:l2=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=d2+300-Ct(),10<a)){if(c4(r,t,o2,!Ty),gn(r,0,!0)!==0)break e;y2=t,r.timeoutHandle=lb(o4.bind(null,r,n,l2,m2,u2,t,o2,i2,s2,Ty,o,`Throttled`,-0,0),a);break e}o4(r,n,l2,m2,u2,t,o2,i2,s2,Ty,o,null,-0,0)}break}}while(1);x3(e)}function o4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:xi},d0=null,gy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=f5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?d2-Ct():(a&4194048)===a?f2-Ct():0,(m=u5(d,m))!==null)?(y2=a,e.cancelPendingCommit=m(E4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),c4(e,a,o,!l)):E4(e,t,a,n,r,i,o,s,c,l,u,d)}function s4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!ps(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function c4(e,t,n,r){t=vn(e,t),t&=~a2,t&=~i2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ln(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&wn(e,n,t)}function l4(){return K&6?!0:(S3(0,!1),!1)}function u4(){if(J!==null){if(X===0)var e=J.return;else e=J,hu=mu=null,nm(e),nf=null,rf=0,e=J;for(;e!==null;)v1(e.alternate,e),e=e.return;J=null}}function d4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ub(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),y2=0,u4(),q=e,J=n=ol(e.current,null),Y=t,X=0,wy=null,Ty=!1,Ey=_n(e,t),e2=!1,s2=o2=a2=i2=r2=n2=0,l2=c2=null,u2=!1,t2=vn(e,t),Cc(),n}function f4(e,t){V=null,T.H=fg,t===yd||t===xd?(t=ef(),X=3):t===bd?(t=ef(),X=4):X=t===r_?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,wy=t,J===null&&(n2=1,wg(e,ml(t,e.current)))}function p4(){var e=tp.current;return e===null?!0:(Y&4194048)===Y?np===null:(Y&62914560)===Y||Y&536870912?e===np:!1}function m4(){var e=T.H;return T.H=fg,e===null?fg:e}function h4(){var e=T.A;return T.A=Sy,e}function g4(){n2=4,Ty||(Y&4194048)!==Y&&tp.current!==null||(Ey=!0),!(r2&0x7ffffff)&&!(i2&0x7ffffff)||q===null||c4(q,Y,o2,!1)}function _4(e,t,n){var r=K;K|=2;var i=m4(),a=h4();(q!==e||Y!==t)&&(m2=null,d4(e,t)),t=!1;var o=n2;e:do try{if(X!==0&&J!==null){var s=J,c=wy;switch(X){case 8:u4(),o=6;break e;case 3:case 2:case 9:case 6:tp.current===null&&(t=!0);var l=X;if(X=0,wy=null,C4(e,s,c,l),n&&Ey){o=0;break e}break;default:l=X,X=0,wy=null,C4(e,s,c,l)}}v4(),o=n2;break}catch(t){f4(e,t)}while(1);return t&&e.shellSuspendCounter++,hu=mu=null,K=r,T.H=i,T.A=a,J===null&&(q=null,Y=0,Cc()),o}function v4(){for(;J!==null;)x4(J)}function y4(e,t){var n=K;K|=2;var r=m4(),a=h4();q!==e||Y!==t?(m2=null,p2=Ct()+500,d4(e,t)):Ey=_n(e,t);e:do try{if(X!==0&&J!==null){t=J;var o=wy;t:switch(X){case 1:X=0,wy=null,C4(e,t,o,1);break;case 2:case 9:if(Cd(o)){X=0,wy=null,S4(t);break}t=function(){X!==2&&X!==9||q!==e||(X=7),x3(e)},o.then(t,t);break e;case 3:X=7;break e;case 4:X=5;break e;case 7:Cd(o)?(X=0,wy=null,S4(t)):(X=0,wy=null,C4(e,t,o,7));break;case 5:var s=null;switch(J.tag){case 26:s=J.memoizedState;case 5:case 27:var c=J;if(s?a5(s):c.stateNode.complete){X=0,wy=null;var l=c.sibling;if(l!==null)J=l;else{var u=c.return;u===null?J=null:(J=u,w4(u))}break t}}X=0,wy=null,C4(e,t,o,5);break;case 6:X=0,wy=null,C4(e,t,o,6);break;case 8:u4(),n2=6;break e;default:throw Error(i(462))}}b4();break}catch(t){f4(e,t)}while(1);return hu=mu=null,T.H=r,T.A=a,K=n,J===null?(q=null,Y=0,Cc(),n2):0}function b4(){for(;J!==null&&!xt();)x4(J)}function x4(e){var t=u1(e.alternate,e,t2);e.memoizedProps=e.pendingProps,t===null?w4(e):J=t}function S4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=__(n,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=__(n,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:nm(t);var r=t;r===nu&&(B?(cu(r),r.tag===5&&r.stateNode!=null&&(z=r.stateNode)):(cu(r),B=!0));default:v1(n,t),t=J=sl(t,t2),t=u1(n,t,t2)}e.memoizedProps=e.pendingProps,t===null?w4(e):J=t}function C4(e,t,n,r){hu=mu=null,nm(t),nf=null,rf=0;var i=t.return;try{if(n_(e,i,t,n,Y)){n2=1,wg(e,ml(n,e.current)),J=null;return}}catch(t){if(i!==null)throw J=i,t;n2=1,wg(e,ml(n,e.current)),J=null;return}t.flags&32768?(B||r===1?e=!0:Ey||Y&536870912?e=!1:(Ty=e=!0,(r===2||r===9||r===3||r===6)&&(r=tp.current)!==null&&r.tag===13&&(r.flags|=16384)),T4(t,e)):w4(t)}function w4(e){var t=e;do{if(t.flags&32768){T4(t,Ty);return}e=t.return;var n=g1(t.alternate,t,t2);if(n!==null){J=n;return}if((t=t.sibling)!==null){J=t;return}J=t=e}while(t!==null);n2===0&&(n2=5)}function T4(e,t){do{var n=_1(e.alternate,e);if(n!==null){n.flags&=32767,J=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){J=e;return}J=e=n}while(e!==null);n2=6,J=null}function E4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do s3();while(g2!==0);if(K&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===q&&(J=q=null,Y=0),v2=t,_2=e,y2=n,x2=a,S2=r,e3(e,t,n,s,c,l,f)}}function e3(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(b2=s,s|=Sc,Cn(e,n,s,r,i,a),w2=null,(n&335544064)===n?(T2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(T2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return yt(e,t)}(en,function(){return c3(),null})):(e.callbackNode=null,e.callbackPriority=0),u0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,i=E.p,E.p=2,a=K,K|=4;try{dv(e,t,n)}finally{K=a,E.p=i,T.T=r}}g2=1,u0?C2=Tb(o,e.containerInfo,T2,r3,i3,n3,a3,c3,t3,null,null):(r3(),i3(),a3())}function t3(e){g2!==0&&(0,_2.onRecoverableError)(e,{componentStack:null})}function n3(){g2===3&&(g2=0,iy(v2,_2),g2=4)}function r3(){if(g2===1){g2=0;var e=_2,t=v2,n=y2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=T.T,T.T=null;var i=E.p;E.p=2;var a=K;K|=4;try{cv=lv=!1,ey(t,e,n),n=nb;var o=ys(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&vs(s.ownerDocument.documentElement,s)){if(c!==null&&bs(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=_s(s,h),v=_s(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}T5=!!tb,nb=tb=null}finally{K=a,E.p=i,T.T=r}}e.current=t,g2=2}}function i3(){if(g2===2){g2=0;var e=_2,t=v2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=K;K|=4;try{pv(e,t.alternate,t)}finally{K=i,E.p=r,T.T=n}}g2=3}}function a3(){if(g2===4||g2===3){g2=0;var e=C2;C2=null,St();var t=_2,n=v2,r=y2,i=S2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?g2=5:(g2=0,v2=_2=null,o3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(h2=null),tr(r),n=n.stateNode,sn&&typeof sn.onCommitFiberRoot==`function`)try{sn.onCommitFiberRoot(on,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=T.T,a=E.p,E.p=2,T.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{T.T=n,E.p=a}}if(i=w2,o=T2,T2=null,i!==null&&(w2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);y2&3&&s3(),x3(t),a=t.pendingLanes,r&261930&&a&42?t===e4?E2++:(E2=0,e4=t):(E2=0,e4=null),S3(0,!1)}}function o3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,id(t))}function s3(){return C2!==null&&(C2.skipTransition(),C2=null),r3(),i3(),a3(),c3()}function c3(){if(g2!==5)return!1;var e=_2,t=b2;b2=0;var n=tr(y2),r=T.T,a=E.p;try{E.p=32>n?32:n,T.T=null,n=x2,x2=null;var o=_2,s=y2;if(g2=0,v2=_2=null,y2=0,K&6)throw Error(i(331));var c=K;if(K|=4,yy(o.current),dy(o,o.current,s,n),K=c,S3(0,!1),sn&&typeof sn.onPostCommitFiberRoot==`function`)try{sn.onPostCommitFiberRoot(on,o)}catch{}return!0}finally{E.p=a,T.T=r,o3(e,t)}}function l3(e,t,n){t=ml(n,t),t=Eg(e.stateNode,t,2),(e=hf(e,t,2))!==null&&(Sn(e,2),x3(e))}function Z(e,t,n){if(e.tag===3)l3(e,e,n);else for(;t!==null;){if(t.tag===3){l3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(h2===null||!h2.has(r))){e=ml(n,e),n=e_(2),(r=hf(t,n,2))!==null&&(t_(n,r,t,e),Sn(r,2),x3(r));break}}t=t.return}}function u3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Cy;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(e2=!0,i.add(n),e=d3.bind(null,e,t,n),t.then(e,e))}function d3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,q===e&&(Y&n)===n&&(n2===4||n2===3&&(Y&62914560)===Y&&300>Ct()-d2?K&2?a2|=n:d4(e,0):a2|=n,s2===Y&&(s2=0)),x3(e)}function f3(e,t){t===0&&(t=bn()),(e=Ec(e,t))!==null&&(Sn(e,t),x3(e))}function p3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),f3(e,n)}function m3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),f3(e,n)}var h3=null,g3=null,_3=!1,v3=!1,y3=!1,b3=0;function x3(e){e!==g3&&e.next===null&&(g3===null?h3=g3=e:g3=g3.next=e),v3=!0,_3||(_3=!0,pb(function(){K&6?yt(Tt,C3):w3()}))}function S3(e,t){if(!y3&&v3){y3=!0;do for(var n=!1,r=h3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ln(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,e6(r,a))}else a=Y,!((a=gn(r,r===q?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||_n(r,a)||(n=!0,e6(r,a))}r=r.next}while(n);y3=!1}}function C3(){w3()}function w3(){v3=_3=!1;var e=0;b3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==cb&&(cb=e,!0):(cb=null,!1)}()&&(e=b3);for(var t=Ct(),n=null,r=h3;r!==null;){var i=r.next,a=T3(r,t);a===0?(r.next=null,n===null?h3=i:n.next=i,i===null&&(g3=n)):(n=r,(e!==0||a&3)&&(v3=!0)),r=i}g2!==0&&g2!==5||S3(e,!1),b3!==0&&(b3=0)}function T3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ln(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=yn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=q,n=Y,n=gn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(X===2||X===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&bt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||_n(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&bt(r),tr(n)){case 2:case 8:n=Et;break;case 32:n=en;break;case 268435456:n=nn;break;default:n=en}return r=E3.bind(null,e),n=yt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&bt(r),e.callbackPriority=2,e.callbackNode=null,2}function E3(e,t){if(g2!==0&&g2!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(s3()&&e.callbackNode!==n)return null;var r=Y;return(r=gn(e,e===q?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(a4(e,r,t),T3(e,Ct()),e.callbackNode!=null&&e.callbackNode===n?E3.bind(null,e):null)}function e6(e,t){if(s3())return null;a4(e,t,!0)}function t6(){if(b3===0){var e=ld;e===0&&(e=fn,!((fn<<=1)&261888)&&(fn=256)),b3=e}return b3}function n6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:P(e)}function r6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=n6((i[or]||null).action),o=r.submitter;o&&(t=(t=o[or]||null)?n6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new ha(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(b3!==0){var e=new FormData(i,o);Th(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Th(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var i6=0;i6<pc.length;i6++){var a6=pc[i6];mc(a6.toLowerCase(),`on`+(a6[0].toUpperCase()+a6.slice(1)))}mc(ac,`onAnimationEnd`),mc(oc,`onAnimationIteration`),mc(sc,`onAnimationStart`),mc(`dblclick`,`onDoubleClick`),mc(`focusin`,`onFocus`),mc(`focusout`,`onBlur`),mc(cc,`onTransitionRun`),mc(lc,`onTransitionStart`),mc(uc,`onTransitionCancel`),mc(dc,`onTransitionEnd`),wr(`onMouseEnter`,[`mouseout`,`mouseover`]),wr(`onMouseLeave`,[`mouseout`,`mouseover`]),wr(`onPointerEnter`,[`pointerout`,`pointerover`]),wr(`onPointerLeave`,[`pointerout`,`pointerover`]),Cr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Cr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Cr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Cr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Cr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Cr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var o6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),s6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(o6));function c6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){yc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){yc(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[cr];n===void 0&&(n=t[cr]=new Set);var r=e+`__bubble`;n.has(r)||(f6(t,e,2,!1),n.add(r))}function l6(e,t,n){var r=0;t&&(r|=4),f6(n,e,r,t)}var u6=`_reactListening`+Math.random().toString(36).slice(2);function d6(e){if(!e[u6]){e[u6]=!0,xr.forEach(function(t){t!==`selectionchange`&&(s6.has(t)||l6(t,!1,e),l6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[u6]||(t[u6]=!0,l6(`selectionchange`,!1,t))}}function f6(e,t,n,r){switch(a7(t)){case 2:var i=E5;break;case 8:i=e7;break;default:i=t7}n=i.bind(null,t,n,e),i=void 0,!ia||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function p6(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=hr(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}ta(function(){var r=o,i=Ci(n),s=[];e:{var c=fc.get(e);if(c!==void 0){var l=ha,u=e;switch(e){case`keypress`:if(ua(n)===0)break e;case`keydown`:case`keyup`:l=io;break;case`focusin`:u=`focus`,l=wa;break;case`focusout`:u=`blur`,l=wa;break;case`beforeblur`:case`afterblur`:l=wa;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Sa;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Ca;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=so;break;case ac:case oc:case sc:l=Ta;break;case dc:l=co;break;case`scroll`:case`scrollend`:l=_a;break;case`wheel`:l=lo;break;case`copy`:case`cut`:case`paste`:l=Ea;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=ao;break;case`submit`:l=oo;break;case`toggle`:case`beforetoggle`:l=uo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=na(m,p))!=null&&d.push(m6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Si&&(u=n.relatedTarget||n.fromElement)&&(hr(u)||u[sr]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?hr(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Sa,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ao,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:_r(c),h=l==null?u:_r(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,hr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?re(c,l,g6):null,c!==null&&_6(s,u,c,d,!1),l!==null&&f!==null&&_6(s,f,l,d,!0)))}e:{if(c=r?_r(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=ns;else if(Co(c)){if(rs)_=fs;else{_=us;var v=ls}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&vi(r.elementType)&&(_=ns):_=ds;if(_&&=_(e,r)){wo(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?_r(r):window,e){case`focusin`:(Co(v)||v.contentEditable===`true`)&&(Ss=v,Cs=r,ws=null);break;case`focusout`:ws=Cs=Ss=null;break;case`mousedown`:Ts=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Ts=!1,Es(s,n,i);break;case`selectionchange`:if(xs)break;case`keydown`:case`keyup`:Es(s,n,i)}var y;if(po)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else yo?_o(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(mo&&n.locale!==`ko`&&(yo||b!==`onCompositionStart`?b===`onCompositionEnd`&&yo&&(y=la()):(oa=i,sa=`value`in oa?oa.value:oa.textContent,yo=!0)),v=h6(r,b),0<v.length&&(b=new eo(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=vo(n))!==null)&&(b.data=y))),(y=R?bo(e,n):xo(e,n))&&(b=h6(r,`onBeforeInput`),0<b.length&&(v=new eo(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),r6(s,e,r,n,i)}c6(s,t)})}function m6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function h6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=na(e,n))!=null&&r.unshift(m6(e,i,a)),(i=na(e,t))!=null&&r.push(m6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function g6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=na(n,a))!=null&&o.unshift(m6(n,l,c)):i||(l=na(n,a))!=null&&o.push(m6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var v6=/\r\n?/g,y6=/\u0000|\uFFFD/g;function b6(e){return(typeof e==`string`?e:``+e).replace(v6,`
`).replace(y6,``)}function x6(e,t){return t=b6(t),b6(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||M(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&M(e,``+r);else return;break;case`className`:ri(e,`class`,r);break;case`tabIndex`:ri(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:ri(e,n,r);break;case`style`:_i(e,r,o);return;case`data`:if(t!==`object`){ri(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=P(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=P(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=xi);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=P(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),k(e,`popover`,r);break;case`xlinkActuate`:A(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:A(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:A(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:A(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:A(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:A(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:A(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:A(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:A(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:k(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=yi.get(n)||n,k(e,n,r);else return}O=!0}function S6(e,t,n,r,a,o){switch(n){case`style`:_i(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)M(e,r);else if(typeof r==`number`||typeof r==`bigint`)M(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=xi);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Sr.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[or]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}O=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):k(e,n,r)}return}O=!0}function C6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}di(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&pi(e,!!r,n,!0):pi(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}hi(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<o6.length;r++)Q(o6[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(vi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&S6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var w6={};function T6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(O=!0),o=m;break;case`name`:m!==f&&(O=!0),a=m;break;case`checked`:m!==f&&(O=!0),u=m;break;case`defaultChecked`:m!==f&&(O=!0),d=m;break;case`value`:m!==f&&(O=!0),s=m;break;case`defaultValue`:m!==f&&(O=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}ui(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(O=!0),p=o;break;case`defaultValue`:o!==l&&(O=!0),c=o;break;case`multiple`:o!==l&&(O=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?pi(e,!!n,n?[]:``,!1):pi(e,!!n,t,!0)):pi(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(O=!0),p=a;break;case`defaultValue`:a!==o&&(O=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}mi(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(O=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(vi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&S6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||S6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function E6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function eb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&E6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&E6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var tb=null,nb=null;function rb(e){return e.nodeType===9?e:e.ownerDocument}function ib(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ab(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function ob(e,t,n,r){return n=rb(n).createElement(e),n[ar]=r,n[or]=t,C6(n,e,t),yr(n),n}function sb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cb=null,lb=typeof setTimeout==`function`?setTimeout:void 0,ub=typeof clearTimeout==`function`?clearTimeout:void 0,db=typeof Promise==`function`?Promise:void 0,fb=typeof requestAnimationFrame==`function`?requestAnimationFrame:lb,pb=typeof queueMicrotask==`function`?queueMicrotask:db===void 0?lb:function(e){return db.resolve(null).then(e).catch(mb)};function mb(e){setTimeout(function(){throw e})}function hb(e){return e===`head`}function gb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),w7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)lx(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,lx(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[fr]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&lx(e.ownerDocument.body)}n=i}while(n);w7(t)}function _b(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function vb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function yb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function bb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xb(e){return bb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return bb(t,n,e)}function Cb(e){return e.documentElement.clientHeight}function wb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Tb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=o5(f))>l5){s.length=o;break}f=new Promise(wb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Eb(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Eb.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Eb.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Eb.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e8(e){return{name:e,group:new Eb(`group`,e),imagePair:new Eb(`image-pair`,e),old:new Eb(`old`,e),new:new Eb(`new`,e)}}function t8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}t8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(o8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=i8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),p(this._fragmentFiber.child,!1,n8,e,s,r)}this._eventListeners=a}};function n8(e,t,n,r){return y(e).addEventListener(t,n,r),!1}t8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=o8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=i8(i.optionsOrUseCapture),p(this._fragmentFiber.child,!1,r8,e,n,i),r.splice(t,1),a!==null&&a()}};function r8(e,t,n,r){return y(e).removeEventListener(t,n,r),!1}function i8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function o8(e,t,n,r){if(e.length===0)return-1;r=a8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&a8(a.optionsOrUseCapture)===r)return i}return-1}t8.prototype.dispatchEvent=function(e){var t=h(this._fragmentFiber);if(t===null)return!0;t=y(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},t8.prototype.focus=function(e){p(this._fragmentFiber.child,!0,s8,e,void 0,void 0)};function s8(e,t){return e.tag!==6&&(e=y(e),ox(e,t))}t8.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,c8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!s8(t[n],e);n--);};function c8(e,t){return t.push(e),!1}t8.prototype.blur=function(){var e=h(this._fragmentFiber);e!==null&&(e=y(e),(e=rb(e).activeElement)!==null&&p(this._fragmentFiber.child,!1,l8,e,void 0,void 0))};function l8(e,t){return e.tag===6?!1:(e=y(e))===t||e.contains(t)?(t.blur(),!0):!1}t8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,u8,e,void 0,void 0)};function u8(e,t){return e.tag===6||(e=y(e),t.observe(e)),!1}t8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,d8,e,void 0,void 0);for(var n=t=0;n<f8.length;n++){var r=f8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):f8[t++]=r}f8.length=t}};function d8(e,t){return e.tag===6||(e=y(e),t.unobserve(e)),!1}var f8=[],p8=!1;function m8(e,t,n){f8.push({fragmentInstance:e,observer:t,instance:n}),p8||(p8=!0,function(e){fb(function(){fb(function(t){return e(t)})})}(function(){p8=!1;var e=f8;f8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}t8.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,h8,e,void 0,void 0),e};function h8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=y(e),t.push.apply(t,e.getClientRects());return!1}t8.prototype.getRootNode=function(e){var t=h(this._fragmentFiber);return t===null?this:y(t).getRootNode(e)},t8.prototype.compareDocumentPosition=function(e){var t=h(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];p(this._fragmentFiber.child,!1,c8,n,void 0,void 0);var r=y(t);if(n.length===0){if(n=r,g(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=_(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=y(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=y(n[0]),i=y(n[n.length-1]);var a=g(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g8(e,t,n,r,i){var a=hr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=h(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=re(n,a,x))===null?t=!1:(p(t,!0,te,a,n),a=b,b=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=re(r,a,x))===null?t=!1:(p(t,!0,ne,a,r),a=b,ee=b=null,t=a!==null)),t):!1}function _8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}t8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];p(this._fragmentFiber.child,!1,c8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=_(this._fragmentFiber);if((r=n?r[1]||r[0]||h(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=y(r),_8(e,n);return}if((r=y(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=y(a),_8(a,n)):y(a).scrollIntoView(e),r+=n?-1:1}};function v8(e,t){return e=y(e),y8(e,t),!1}function y8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function b8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<f8.length;i++){var a=f8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(f8[r++]=a)}f8.length=r,n.observe(e)}),y8(e,t))}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?m8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function S8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:S8(n),mr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function C8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[fr])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=nx(e.nextSibling))===null)break}return null}function w8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=nx(e.nextSibling))===null)return null;return e}function T8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=nx(e.nextSibling))===null)return null;return e}function E8(e){return e.data===`$?`||e.data===`$~`}function ex(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function tx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function nx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var rx=null;function ix(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return nx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ax(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ox(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function sx(e,t,n){switch(t=rb(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function cx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,w6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===xi&&(e.onclick=null),mr(e)}function lx(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);mr(e)}var ux=new Map,dx=new Set;function fx(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var px=E.d;E.d={f:function(){var e=px.f(),t=l4();return e||t},r:function(e){var t=gr(e);t!==null&&t.tag===5&&t.type===`form`?eg(t):px.r(e)},D:function(e){px.D(e),hx(`dns-prefetch`,e,null)},C:function(e,t){px.C(e,t),hx(`preconnect`,e,t)},L:function(e,t,n){px.L(e,t,n);var r=mx;if(r&&e&&t){var i=`link[rel="preload"][as="`+li(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+li(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+li(n.imageSizes)+`"]`)):i+=`[href="`+li(e)+`"]`;var a=i;switch(t){case`style`:a=_x(e);break;case`script`:a=xx(e)}if(!(ux.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ux.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(vx(a))||t===`script`&&r.querySelector(Sx(a))))){var o=r.createElement(`link`);C6(o,`link`,e),t===`style`&&(o[pr]=!0,o.onload=o.onerror=function(){br(o)}),yr(o),r.head.appendChild(o)}}},m:function(e,t){px.m(e,t);var n=mx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+li(r)+`"][href="`+li(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=xx(e)}if(!ux.has(a)&&(e=S({rel:`modulepreload`,href:e},t),ux.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Sx(a)))return}r=n.createElement(`link`),C6(r,`link`,e),yr(r),n.head.appendChild(r)}}},X:function(e,t){px.X(e,t);var n=mx;if(n&&e){var r=vr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=S({src:e,async:!0},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),yr(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){px.S(e,t,n);var r=mx;if(r&&e){var i=vr(r).hoistableStyles,a=_x(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(vx(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ux.get(a))&&Tx(e,n);var c=o=r.createElement(`link`);yr(c),C6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,wx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){px.M(e,t);var n=mx;if(n&&e){var r=vr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=S({src:e,async:!0,type:`module`},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),yr(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var mx=typeof document>`u`?null:document;function hx(e,t,n){var r=mx;if(r&&typeof t==`string`&&t){var i=li(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),dx.has(i)||(dx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),C6(t,`link`,e),yr(t),r.head.appendChild(t)))}}function gx(e,t,n,r){var a=(a=at.current)?fx(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=_x(n.href),t=vr(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=_x(n.href);var o=vr(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(vx(e)))?o._p||(s.instance=o,s.state.loading=5):((o=ux.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ux.set(e,o)),bx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=xx(n),t=vr(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function _x(e){return`href="`+li(e)+`"`}function vx(e){return`link[rel="stylesheet"][`+e+`]`}function yx(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function bx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[pr]){r.loading=1;return}}else t=e.createElement(`link`),t[pr]=!0,t.onload=t.onerror=br.bind(null,t),C6(t,`link`,n),yr(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function xx(e){return`[src="`+li(e)+`"]`}function Sx(e){return`script[async]`+e}function Cx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+li(n.href)+`"]`);if(r)return t.instance=r,yr(r),r;var a=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),yr(r),C6(r,`style`,a),wx(r,n.precedence,e),t.instance=r;case`stylesheet`:a=_x(n.href);var o=e.querySelector(vx(a));if(o)return t.state.loading|=4,t.instance=o,yr(o),o;r=yx(n),(a=ux.get(a))&&Tx(r,a),o=(e.ownerDocument||e).createElement(`link`),yr(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),C6(o,`link`,r),t.state.loading|=4,wx(o,n.precedence,e),t.instance=o;case`script`:return o=xx(n.src),(a=e.querySelector(Sx(o)))?(t.instance=a,yr(a),a):(r=n,(a=ux.get(o))&&(r=S({},n),Ex(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),yr(a),C6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,wx(r,n.precedence,e));return t.instance}function wx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Tx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var e5=null;function t5(e,t,n){if(e5===null){var r=new Map,i=e5=new Map;i.set(n,r)}else i=e5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[fr]||a[ar]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function n5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function r5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function i5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function a5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function o5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function s5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=o5(t),e.suspenseyImages.push(t)),e=p5.bind(e),t.decode().then(e,e))}function c5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=_x(r.href),a=t.querySelector(vx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=f5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,yr(a);return}a=t.ownerDocument||t,r=yx(r),(i=ux.get(i))&&Tx(r,i),a=a.createElement(`link`),yr(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=f5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var l5=0;function u5(e,t){return e.stylesheets&&e.count===0&&h5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&l5===0&&(l5=62500*eb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>l5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function d5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)h5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function f5(){this.count--,d5(this)}function p5(){this.imgCount--,d5(this)}var m5=null;function h5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,m5=new Map,t.forEach(g5,e),m5=null,f5.call(e))}function g5(e,t){if(!(t.state.loading&4)){var n=m5.get(e);if(n)var r=n.get(null);else{n=new Map,m5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=f5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var _5={$$typeof:le,Provider:null,Consumer:null,_currentValue:Te,_currentValue2:Te,_threadCount:0};function v5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xn(0),this.hiddenUpdates=xn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function y5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new v5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=il(3,null,null,t),e.current=a,a.stateNode=e,t=rd(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},ff(a),e}function b5(e,t,n,r,i,a){i=function(e){return e?e=nl:nl}(i),r.context===null?r.context=i:r.pendingContext=i,r=mf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=hf(e,r,t))!==null&&(i4(n,e,t),gf(n,e,t))}function x5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function S5(e,t){x5(e,t),(e=e.alternate)&&x5(e,t)}function C5(e){if(e.tag===13||e.tag===31){var t=Ec(e,67108864);t!==null&&i4(t,e,67108864),S5(e,67108864)}}function w5(e){if(e.tag===13||e.tag===31){var t=t4();t=er(t);var n=Ec(e,t);n!==null&&i4(n,e,t),S5(e,t)}}var T5=!0;function E5(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,t7(e,t,n,r)}finally{E.p=a,T.T=i}}function e7(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,t7(e,t,n,r)}finally{E.p=a,T.T=i}}function t7(e,t,n,r){if(T5){var i=n7(r);if(i===null)p6(e,t,r,r7,n),m7(e,r);else if(g7(i,e,t,n,r))r.stopPropagation();else if(m7(e,r),t&4&&-1<p7.indexOf(e)){for(;i!==null;){var a=gr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=hn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ln(o);s.entanglements[1]|=c,o&=~c}x3(a),!(K&6)&&(p2=Ct()+500,S3(0,!1))}}break;case 31:case 13:(s=Ec(a,2))!==null&&i4(s,a,2),l4(),S5(a,2)}if((a=n7(r))===null&&p6(e,t,r,r7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else p6(e,t,r,null,n)}}function n7(e){return e=Ci(e),i7(e)}var r7=null;function i7(e){if(r7=null,(e=hr(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return r7=e,null}function a7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(wt()){case Tt:return 2;case Et:return 8;case en:case tn:return 32;case nn:return 268435456;default:return 32}default:return 32}}var o7=!1,s7=null,c7=null,l7=null,u7=new Map,d7=new Map,f7=[],p7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function m7(e,t){switch(e){case`focusin`:case`focusout`:s7=null;break;case`dragenter`:case`dragleave`:c7=null;break;case`mouseover`:case`mouseout`:l7=null;break;case`pointerover`:case`pointerout`:u7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:d7.delete(t.pointerId)}}function h7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=gr(t))!==null&&C5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function g7(e,t,n,r,i){switch(t){case`focusin`:return s7=h7(s7,e,t,n,r,i),!0;case`dragenter`:return c7=h7(c7,e,t,n,r,i),!0;case`mouseover`:return l7=h7(l7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return u7.set(a,h7(u7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,d7.set(a,h7(d7.get(a)||null,e,t,n,r,i)),!0}return!1}function _7(e){var t=hr(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,rr(e.priority,function(){w5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,rr(e.priority,function(){w5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function v7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Si=r,n.target.dispatchEvent(r),Si=null}else return(t=gr(n))!==null&&C5(t),e.blockedOn=n,!1;t.shift()}return!0}function y7(e,t,n){v7(e)&&n.delete(t)}function b7(){o7=!1,s7!==null&&v7(s7)&&(s7=null),c7!==null&&v7(c7)&&(c7=null),l7!==null&&v7(l7)&&(l7=null),u7.forEach(y7),d7.forEach(y7)}function x7(e,n){e.blockedOn===n&&(e.blockedOn=null,o7||(o7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,b7)))}var S7=null;function C7(e){S7!==e&&(S7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){S7===e&&(S7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(i7(r||n)===null)continue;break}var a=gr(n);a!==null&&(e.splice(t,3),t-=3,Th(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function w7(e){function t(t){return x7(t,e)}s7!==null&&x7(s7,e),c7!==null&&x7(c7,e),l7!==null&&x7(l7,e),u7.forEach(t),d7.forEach(t);for(var n=0;n<f7.length;n++){var r=f7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<f7.length&&(n=f7[0]).blockedOn===null;)_7(n),n.blockedOn===null&&f7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[or]||null;if(typeof a==`function`)o||C7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[or]||null)s=o.formAction;else if(i7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),C7(n)}}}function T7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function E7(e){this._internalRoot=e}e9.prototype.render=E7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));b5(t.current,t4(),e,t,null,null)},e9.prototype.unmount=E7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;b5(e.current,2,null,e,null,null),l4(),t[sr]=null}};function e9(e){this._internalRoot=e}e9.prototype.unstable_scheduleHydration=function(e){if(e){var t=nr();e={blockedOn:null,target:e,priority:t};for(var n=0;n<f7.length&&t!==0&&t<f7[n].priority;n++);f7.splice(n,0,e),n===0&&_7(e)}};var t9=n.version;if(t9!==`19.3.1`)throw Error(i(527,t9,`19.3.1`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=l(t),e=e===null?null:d(e),e=e===null?null:e.stateNode};var n9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var r9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!r9.isDisabled&&r9.supportsFiber)try{on=r9.inject(n9),sn=r9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=xg,o=Sg,s=Cg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=y5(e,1,!1,null,null,n,r,null,a,o,s,T7),e[sr]=t.current,d6(e),new E7(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function v(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:_(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var y=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},b=e=>{let t=y(e);return t.charAt(0).toUpperCase()+t.slice(1)},ee=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},te={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function ne(e){return e!=null}function x(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??te.width,a=e.size??e.height??te.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?ee(...c):ee(`lucide`,...s,...c),u=t.strokeWidth??te[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??te.width)/Number(t.size??t.width??te.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(te).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&ne(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&ne(t.width)&&{[r(`width`)]:t.width},...`height`in t&&ne(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function re(e,t={}){return x(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var S=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},C=c(u(),1),ie=C.createContext({}),ae=()=>C.useContext(ie),oe=C.forwardRef(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:_=`currentColor`,className:v=``}=ae()??{},y=S(d),[b,te,ne=[]]=re(u,{color:e??_,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:ee(v,s),hasA11yProp:y,attributes:d});return C.createElement(b,{ref:f,...te},[...ne.map(([e,t])=>C.createElement(e,t)),...Array.isArray(c)?c:[c]])});function w(e,t=[],n=[]){let r=typeof e==`string`?v(e,t,n):e,i=C.forwardRef(({className:e,...t},n)=>C.createElement(oe,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=b(r.name)),i}var se={name:`arrow-down-up`,size:24,node:[[`path`,{d:`m3 16 4 4 4-4`,key:`1co6wj`}],[`path`,{d:`M7 20V4`,key:`1yoxec`}],[`path`,{d:`m21 8-4-4-4 4`,key:`1c9v7m`}],[`path`,{d:`M17 4v16`,key:`7dpous`}]]};se.node;var ce=w(se),le={name:`arrow-left-right`,size:24,node:[[`path`,{d:`M8 3 4 7l4 4`,key:`9rb6wj`}],[`path`,{d:`M4 7h16`,key:`6tx8e3`}],[`path`,{d:`m16 21 4-4-4-4`,key:`siv7j2`}],[`path`,{d:`M20 17H4`,key:`h6l3hr`}]]};le.node;var ue=w(le),de={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};de.node;var fe=w(de),pe={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};pe.node;var me=w(pe),he={name:`arrow-up-down`,size:24,node:[[`path`,{d:`m21 16-4 4-4-4`,key:`f6ql7i`}],[`path`,{d:`M17 20V4`,key:`1ejh1v`}],[`path`,{d:`m3 8 4-4 4 4`,key:`11wl7u`}],[`path`,{d:`M7 4v16`,key:`1glfcx`}]]};he.node;var ge=w(he),_e={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]};_e.node;var ve=w(_e),ye={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,key:`1hjely`}]]};ye.node;var be=w(ye),xe={name:`calendar-days`,size:24,node:[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}],[`path`,{d:`M8 13h.01`,key:`1sbv64`}],[`path`,{d:`M12 13h.01`,key:`y0uutt`}],[`path`,{d:`M16 13h.01`,key:`wip0gl`}],[`path`,{d:`M8 17h.01`,key:`p3bg7i`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}],[`path`,{d:`M16 17h.01`,key:`ql8jdd`}]]};xe.node;var Se=w(xe),Ce={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};Ce.node;var we=w(Ce),T={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};T.node;var E=w(T),Te={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]};Te.node;var Ee=w(Te),et={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};et.node;var tt=w(et),nt={name:`chevron-up`,size:24,node:[[`path`,{d:`m18 15-6-6-6 6`,key:`153udz`}]]};nt.node;var D=w(nt),rt={name:`chevrons-down-up`,size:24,node:[[`path`,{d:`m7 20 5-5 5 5`,key:`13a0gw`}],[`path`,{d:`m7 4 5 5 5-5`,key:`1kwcof`}]]};rt.node;var it=w(rt),at={name:`chevrons-left`,size:24,node:[[`path`,{d:`m11 17-5-5 5-5`,key:`13zhaf`}],[`path`,{d:`m18 17-5-5 5-5`,key:`h8a8et`}]]};at.node;var ot=w(at),st={name:`chevrons-right`,size:24,node:[[`path`,{d:`m6 17 5-5-5-5`,key:`xnjwq`}],[`path`,{d:`m13 17 5-5-5-5`,key:`17xmmf`}]]};st.node;var ct=w(st),lt={name:`chevrons-up-down`,size:24,node:[[`path`,{d:`m7 15 5 5 5-5`,key:`1hf1tw`}],[`path`,{d:`m7 9 5-5 5 5`,key:`sgt6xg`}]]};lt.node;var ut=w(lt),dt={name:`circle-exclamation-point`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]],aliases:[`alert-circle`,`circle-alert`]};dt.node;var ft=w(dt),pt={name:`circle-x`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]],aliases:[`x-circle`]};pt.node;var mt=w(pt),ht={name:`code`,size:24,node:[[`path`,{d:`m16 18 6-6-6-6`,key:`eg8j8`}],[`path`,{d:`m8 6-6 6 6 6`,key:`ppft3o`}]]};ht.node;var gt=w(ht),_t={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};_t.node;var vt=w(_t),yt={name:`eye-off`,size:24,node:[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49`,key:`sschsj`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`,key:`151rxh`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,key:`13bj9a`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]};yt.node;var bt=w(yt),xt={name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};xt.node;var St=w(xt),Ct={name:`file-exclamation-point`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`file-warning`]};Ct.node;var wt=w(Ct),Tt={name:`heart`,size:24,node:[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`,key:`mvr1a0`}]]};Tt.node;var Et=w(Tt),en={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]};en.node;var tn=w(en),nn={name:`layers`,size:24,node:[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]],aliases:[`layers-3`]};nn.node;var rn=w(nn),an={name:`layout-grid`,size:24,node:[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`,key:`1g98yp`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`3`,rx:`1`,key:`6d4xhi`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`14`,rx:`1`,key:`nxv5o0`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`,key:`1bb6yr`}]]};an.node;var on=w(an),sn={name:`loader-circle`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]],aliases:[`loader-2`]};sn.node;var cn=w(sn),ln={name:`locate-fixed`,size:24,node:[[`line`,{x1:`2`,x2:`5`,y1:`12`,y2:`12`,key:`bvdh0s`}],[`line`,{x1:`19`,x2:`22`,y1:`12`,y2:`12`,key:`1tbv5k`}],[`line`,{x1:`12`,x2:`12`,y1:`2`,y2:`5`,key:`11lu5j`}],[`line`,{x1:`12`,x2:`12`,y1:`19`,y2:`22`,key:`x3vr5v`}],[`circle`,{cx:`12`,cy:`12`,r:`7`,key:`fim9np`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};ln.node;var un=w(ln),dn={name:`log-out`,size:24,node:[[`path`,{d:`m16 17 5-5-5-5`,key:`1bji2h`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`,key:`1uf3rs`}]]};dn.node;var fn=w(dn),pn={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};pn.node;var mn=w(pn),hn={name:`minus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}]]};hn.node;var gn=w(hn),_n={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};_n.node;var vn=w(_n),yn={name:`palette`,size:24,node:[[`path`,{d:`M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z`,key:`e79jfc`}],[`circle`,{cx:`13.5`,cy:`6.5`,r:`.5`,fill:`currentColor`,key:`1okk4w`}],[`circle`,{cx:`17.5`,cy:`10.5`,r:`.5`,fill:`currentColor`,key:`f64h9f`}],[`circle`,{cx:`6.5`,cy:`12.5`,r:`.5`,fill:`currentColor`,key:`qy21gx`}],[`circle`,{cx:`8.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`fotxhn`}]]};yn.node;var bn=w(yn),xn={name:`plus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]};xn.node;var Sn=w(xn),Cn={name:`refresh-cw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]};Cn.node;var wn=w(Cn),Tn={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};Tn.node;var En=w(Tn),er={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};er.node;var tr=w(er),nr={name:`settings`,size:24,node:[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,key:`1i5ecw`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};nr.node;var rr=w(nr),ir={name:`shield-check`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]};ir.node;var ar=w(ir),or={name:`shield`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}]]};or.node;var sr=w(or),cr={name:`star`,size:24,node:[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z`,key:`1ijqcx`}]]};cr.node;var lr=w(cr),ur={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};ur.node;var dr=w(ur),fr={name:`trending-down`,size:24,node:[[`path`,{d:`M16 17h6v-6`,key:`t6n2it`}],[`path`,{d:`m22 17-8.5-8.5-5 5L2 7`,key:`x473p`}]]};fr.node;var pr=w(fr),mr={name:`trending-up`,size:24,node:[[`path`,{d:`M16 7h6v6`,key:`box55l`}],[`path`,{d:`m22 7-8.5 8.5-5-5L2 17`,key:`1t1m79`}]]};mr.node;var hr=w(mr),gr={name:`triangle-exclamation-point`,size:24,node:[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`alert-triangle`,`triangle-alert`]};gr.node;var _r=w(gr),vr={name:`trophy`,size:24,node:[[`path`,{d:`M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2`,key:`pwuv1l`}],[`path`,{d:`M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2`,key:`1y54w1`}],[`path`,{d:`M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3`,key:`e30mpu`}],[`path`,{d:`M4 22h16`,key:`57wxv0`}],[`path`,{d:`M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z`,key:`1mhfuq`}],[`path`,{d:`M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3`,key:`i0yafy`}]]};vr.node;var yr=w(vr),br={name:`wallet`,size:24,node:[[`path`,{d:`M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`,key:`18etb6`}],[`path`,{d:`M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`,key:`xoc0q4`}]]};br.node;var xr=w(br),Sr={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};Sr.node;var Cr=w(Sr),wr={name:`zoom-in`,size:24,node:[[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}],[`line`,{x1:`21`,x2:`16.65`,y1:`21`,y2:`16.65`,key:`13gj7c`}],[`line`,{x1:`11`,x2:`11`,y1:`8`,y2:`14`,key:`1vmskp`}],[`line`,{x1:`8`,x2:`14`,y1:`11`,y2:`11`,key:`durymu`}]]};wr.node;var Tr=w(wr),Er={name:`zoom-out`,size:24,node:[[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}],[`line`,{x1:`21`,x2:`16.65`,y1:`21`,y2:`16.65`,key:`13gj7c`}],[`line`,{x1:`8`,x2:`14`,y1:`11`,y2:`11`,key:`durymu`}]]};Er.node;var ei=w(Er),ti=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),O=o(((e,t)=>{t.exports=ti()})),ni=g(),k=O();function ri(e,t){let n=C.useRef(null),r=C.useRef(null);return C.useLayoutEffect(()=>{let e=r.current,i=n.current?.querySelector(t)??null;if(r.current=i,!i||!e?.isConnected||e===i||!i.animate)return;let a=matchMedia(`(prefers-reduced-motion: reduce)`);if(a.matches)return;let o=e.getBoundingClientRect();e.getAnimations().forEach(e=>e.cancel());let s=i.getBoundingClientRect();if(!o.width||!s.width)return;let c=i.animate(Array.from({length:33},(e,t)=>{let n=t/60,r=Math.exp(-15*n)*(Math.cos(13*n)+15/13*Math.sin(13*n));return{transform:`translateX(${(o.x-s.x)*r}px)`,width:`${s.width+(o.width-s.width)*r}px`}}),{duration:533}),l=()=>c.cancel();return window.addEventListener(`resize`,l),a.addEventListener(`change`,l),()=>{window.removeEventListener(`resize`,l),a.removeEventListener(`change`,l)}},[e,t]),n}function A({mode:e=`dark`,className:t=``,...n}){return k.jsx(`div`,{className:`sh-theme ${t}`,"data-mode":e,...n})}var j=C.forwardRef(function({variant:e=`primary`,size:t=`lg`,className:n=``,type:r=`button`,...i},a){return k.jsx(`button`,{...i,type:r,ref:a,className:`sh-button ${n}`,"data-variant":e,"data-size":t})}),ii=C.forwardRef(function({className:e=``,...t},n){return k.jsx(j,{...t,ref:n,className:`sh-icon ${e}`})});function ai({tone:e=`neutral`,className:t=``,...n}){return k.jsx(`span`,{...n,className:`sh-badge ${t}`,"data-tone":e})}var oi=C.forwardRef(function({className:e=``,...t},n){return k.jsx(`input`,{...t,ref:n,className:`sh-input ${e}`})});function si({label:e,options:t,value:n,onChange:r,disabled:i=!1,name:a}){let o=C.useId(),s=ri(n,`input:checked + span > i`);return k.jsx(`div`,{ref:s,role:`radiogroup`,"aria-label":e,className:`sh-group`,children:t.map(e=>k.jsxs(`label`,{children:[k.jsx(`input`,{type:`radio`,name:a??o,value:e.value,checked:e.value===n,onChange:()=>r(e.value),disabled:i||e.disabled}),k.jsxs(`span`,{children:[k.jsx(`i`,{"aria-hidden":`true`}),e.label]})]},e.value))})}function ci({className:e=``,...t}){return k.jsx(`div`,{...t,"aria-hidden":`true`,className:`sh-skeleton ${e}`})}var li=C.forwardRef(function({className:e=``,type:t=`button`,icon:n,showChevron:r=!0,children:i,...a},o){return k.jsxs(`button`,{...a,type:t,ref:o,className:`sh-asset ${e}`,"data-chevron":r,children:[n!=null&&k.jsx(`span`,{className:`sh-asset-icon`,"aria-hidden":`true`,children:n}),k.jsx(`span`,{children:i}),r&&k.jsx(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,"aria-hidden":`true`,children:k.jsx(`path`,{d:`M3.5 5.25 7 8.75 10.5 5.25`,stroke:`currentColor`,strokeWidth:`1.167`,strokeLinecap:`round`,strokeLinejoin:`round`,fill:`none`})})]})});function ui(e,t){if(!Number.isInteger(t)||t<0||t>255)throw RangeError(`Use 0 to 255 decimal places.`);if(e==null)return`—`;if(typeof e!=`bigint`)throw TypeError(`Use bigint for base units.`);if(!t)return e.toString();let n=e<0n?`-`:``,r=(e<0n?-e:e).toString().padStart(t+1,`0`),i=r.slice(-t).replace(/0+$/,``);return n+r.slice(0,-t)+(i?`.`+i:``)}function di(e,t=6,n=4){if(![t,n].every(e=>Number.isSafeInteger(e)&&e>0))throw RangeError(`Use positive integers for both lengths.`);return e.length<=t+n+1?e:e.slice(0,t)+`…`+e.slice(-n)}var fi=C.forwardRef(function({label:e,compact:t=!1,mobileLayout:n=`scroll`,className:r=``,...i},a){return k.jsx(`div`,{className:`sh-table-scroll`,role:`region`,"aria-label":e,tabIndex:0,onPointerMove:e=>{if(e.pointerType!==`mouse`||!(e.target instanceof Element))return;let t=e.target.closest(`tbody > tr`);if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty(`--sh-row-x`,e.clientX-n.left+`px`)},children:k.jsx(`table`,{ref:a,"aria-label":e,className:`sh-table ${r}`,"data-compact":t,"data-mobile":n,...i})})});function pi({direction:e,onSort:t,children:n,disabled:r=!1,...i}){let a=e?e===`descending`?E:D:ut,o=e===`ascending`?`descending`:`ascending`;return k.jsx(`th`,{...i,scope:`col`,"aria-sort":e,children:k.jsxs(`button`,{type:`button`,className:`sh-sort`,disabled:r,onClick:()=>t(o),children:[n,k.jsx(a,{"aria-hidden":`true`,size:12})]})})}function mi({page:e,pageCount:t,hasNext:n,onPageChange:r,label:i=`Pagination`,disabled:a=!1}){if(!Number.isSafeInteger(e)||e<1||t!==void 0&&(!Number.isSafeInteger(t)||e>t))throw RangeError(`Use a whole page number from 1 through the total page count.`);if(t===1||e===1&&n===!1)return null;function o(i,o,s){return k.jsx(ii,{variant:`secondary`,size:`sm`,"aria-label":i,disabled:a||o<1||(t===void 0?o>e&&!n:o>t)||o===e,onClick:()=>r(o),children:k.jsx(s,{"aria-hidden":`true`,size:12})})}return k.jsxs(`nav`,{className:`sh-pagination`,"data-cursor":t===void 0||void 0,"aria-label":i,children:[o(`First page`,1,ot),o(`Previous page`,e-1,Ee),k.jsxs(`span`,{role:`status`,"aria-atomic":`true`,children:[k.jsxs(`span`,{className:`sh-page-label`,children:[`Page `,e,t!==void 0&&` of `+t]}),k.jsx(`span`,{"aria-hidden":`true`,children:t===void 0?k.jsxs(k.Fragment,{children:[`Page `,e]}):k.jsxs(k.Fragment,{children:[e,` / `,t]})})]}),o(`Next page`,e+1,tt),t!==void 0&&o(`Last page`,t,ct)]})}function hi({level:e=2,size:t=`md`,className:n=``,...r}){let i=`h${e}`;return k.jsx(i,{...r,className:`sh-heading ${n}`,"data-size":t})}function M({as:e=`span`,variant:t=`body`,muted:n=!1,className:r=``,...i}){return k.jsx(e,{...i,className:`sh-text ${r}`,"data-variant":t,"data-muted":n||void 0})}function gi({variant:e=`value`,className:t=``,...n}){return k.jsx(`span`,{...n,className:`sh-data-text ${t}`,"data-variant":e})}var N=Object.assign(function({open:e,onOpenChange:t,title:n,variant:r=`modal`,children:i}){let a=C.useRef(null),o=C.useId();return C.useEffect(()=>{let t=a.current;if(e)return t.showModal(),()=>t.close()},[e]),k.jsxs(`dialog`,{className:`sh-dialog`,ref:a,"data-variant":r,"aria-labelledby":o,onClick:e=>{if(e.target!==e.currentTarget)return;let{left:n,right:r,top:i,bottom:a}=e.currentTarget.getBoundingClientRect();(e.clientX<n||e.clientX>r||e.clientY<i||e.clientY>a)&&t(!1)},onCancel:e=>{e.preventDefault(),t(!1)},onClose:n=>{e&&!n.currentTarget.open&&t(!1)},children:[k.jsxs(`div`,{className:`sh-dialog-header`,children:[k.jsx(hi,{size:`sm`,id:o,children:n}),k.jsx(ii,{variant:`secondary`,"aria-label":`Close`,onClick:()=>t(!1),children:k.jsx(Cr,{size:18,"aria-hidden":`true`})})]}),k.jsx(`div`,{className:`sh-dialog-content`,children:i})]})},{Body({className:e=``,...t}){return k.jsx(`div`,{...t,className:`sh-dialog-body ${e}`})},Footer({className:e=``,...t}){return k.jsx(`div`,{...t,className:`sh-dialog-footer ${e}`})}});function _i(e){let t=C.useId(),n=C.useRef(null),r=C.useRef(null),[i,a]=C.useState(!1);return C.useEffect(()=>{let t=r.current;e!==`tooltip`&&n.current instanceof HTMLButtonElement&&(n.current.popoverTargetElement=t);function i(){let r=n.current;if(!r)return;e!==`tooltip`&&t.toggleAttribute(`data-scroll`,t.scrollHeight>t.clientHeight);let i=r.getBoundingClientRect(),{offsetWidth:a,offsetHeight:o}=t,s=e===`tooltip`,c=s?8:16,l=s?9:8,u=i.left+i.width/2,d=s?Math.round(u-a/2):i.left,f=i.top-o-l,p=i.bottom+l,m=(s||p+o>innerHeight-c)&&f>=c;t.dataset.side=m?`top`:`bottom`;let h=Math.max(c,Math.min(d,document.documentElement.clientWidth-a-c));t.style.left=h+`px`;let g=m?f:p;t.style.top=Math.max(c,Math.min(s?Math.round(g):g,innerHeight-o-c))+`px`,s&&t.style.setProperty(`--sh-arrow-x`,u-h+`px`)}let o=new ResizeObserver(i);function s(){o.disconnect(),window.removeEventListener(`resize`,i),window.removeEventListener(`scroll`,i,!0)}function c(){t.matches(`:popover-open`)||delete t.dataset.side}function l(){let e=t.matches(`:popover-open`);a(e),e?(i(),o.observe(t),n.current&&o.observe(n.current),window.addEventListener(`resize`,i),window.addEventListener(`scroll`,i,!0)):s()}return t.addEventListener(`beforetoggle`,c),t.addEventListener(`toggle`,l),()=>{s(),t.removeEventListener(`beforetoggle`,c),t.removeEventListener(`toggle`,l)}},[e]),{id:t,trigger:n,panel:r,expanded:i}}function vi({label:e,children:t}){let{id:n,trigger:r,panel:i,expanded:a}=_i(`tooltip`),o=t.props,s=C.useRef(!1),c=C.useRef(void 0);function l(){clearTimeout(c.current),i.current?.showPopover()}function u(){clearTimeout(c.current),c.current=window.setTimeout(()=>{r.current?.matches(`:focus-visible`)||i.current?.hidePopover()},120)}C.useEffect(()=>{function e(e){e.key===`Escape`&&(clearTimeout(c.current),i.current?.hidePopover())}return document.addEventListener(`keydown`,e),()=>{document.removeEventListener(`keydown`,e),clearTimeout(c.current)}},[i]),C.useEffect(()=>{if(!a)return;function e(e){let t=e.target;r.current?.contains(t)||i.current?.contains(t)||(clearTimeout(c.current),i.current?.hidePopover())}return document.addEventListener(`pointerdown`,e,!0),()=>document.removeEventListener(`pointerdown`,e,!0)},[a,i,r]);let d={"aria-describedby":[o[`aria-describedby`],n].filter(Boolean).join(` `),onPointerEnter(e){o.onPointerEnter?.(e),r.current=e.currentTarget,e.pointerType!==`touch`&&!e.defaultPrevented&&(clearTimeout(c.current),c.current=window.setTimeout(l,200))},onPointerLeave(e){o.onPointerLeave?.(e),e.pointerType!==`touch`&&u()},onFocus(e){o.onFocus?.(e),r.current=e.currentTarget,e.defaultPrevented||l()},onBlur(e){o.onBlur?.(e),u()},onPointerDown(e){o.onPointerDown?.(e),s.current=e.pointerType===`touch`&&!!i.current?.matches(`:popover-open`)},onClick(e){let t=e.detail&&s.current;s.current=!1,r.current=e.currentTarget,o.onClick?.(e),e.defaultPrevented||(t?(clearTimeout(c.current),i.current?.hidePopover()):l())}};return k.jsxs(k.Fragment,{children:[C.cloneElement(t,d),k.jsxs(`div`,{className:`sh-floating sh-tooltip`,id:n,role:`tooltip`,ref:i,popover:`manual`,onPointerEnter:l,onPointerLeave:u,children:[e,k.jsx(`svg`,{className:`sh-tooltip-arrow`,width:`10`,height:`5`,"aria-hidden":`true`,children:k.jsx(`path`,{d:`M0 0h10L5 5Z`,fill:`var(--sh-track)`})})]})]})}function yi({trigger:e,children:t}){let{id:n,trigger:r,panel:i,expanded:a}=_i(`popover`);return k.jsxs(k.Fragment,{children:[k.jsx(j,{ref:r,variant:`secondary`,"aria-controls":n,"aria-expanded":a,children:e}),k.jsx(`div`,{className:`sh-floating sh-popover`,id:n,ref:i,popover:`auto`,children:t})]})}function bi({trigger:e,items:t}){let{id:n,trigger:r,panel:i,expanded:a}=_i(`menu`),o=C.useRef(0);function s(e){let t=i.current,n=t.querySelectorAll(`button:enabled`);if(!n.length){t.focus();return}let r=n[(e+n.length)%n.length];r.focus({preventScroll:!0}),r.scrollIntoView({block:`nearest`})}return C.useEffect(()=>{a&&s(o.current),o.current=0},[a]),k.jsxs(k.Fragment,{children:[k.jsx(j,{id:n+`-trigger`,ref:r,variant:`secondary`,"aria-haspopup":`menu`,"aria-controls":n,"aria-expanded":a,onKeyDown:e=>{[`ArrowDown`,`ArrowUp`].includes(e.key)&&(e.preventDefault(),o.current=e.key===`ArrowUp`?-1:0,i.current?.showPopover())},children:e}),k.jsx(`div`,{id:n,className:`sh-floating sh-menu`,popover:`auto`,ref:i,role:`menu`,tabIndex:-1,"aria-labelledby":n+`-trigger`,onBlur:e=>{e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget)&&e.relatedTarget!==r.current&&i.current?.hidePopover()},onKeyDown:e=>{let t=Array.from(e.currentTarget.querySelectorAll(`button:enabled`)).indexOf(document.activeElement),n={Home:0,End:-1,ArrowDown:t+1,ArrowUp:t-1};e.key===`Escape`||e.key===`Tab`?(e.key===`Escape`&&e.preventDefault(),i.current?.hidePopover(),r.current?.focus()):Object.hasOwn(n,e.key)&&(e.preventDefault(),s(n[e.key]))},children:t.map(e=>k.jsx(`button`,{type:`button`,role:`menuitem`,tabIndex:-1,disabled:e.disabled,onClick:()=>{i.current?.hidePopover(),r.current?.focus(),e.onSelect()},children:e.label},e.label))})]})}function P({symbol:e,src:t,size:n=`md`,network:r}){let[i,a]=C.useState();return k.jsxs(`span`,{className:`sh-token`,"data-size":n,role:`img`,"aria-label":r?e+` on `+r.symbol:e,children:[t&&i!==t?k.jsx(`img`,{src:t,alt:``,onError:()=>a(t)}):e.slice(0,2).toUpperCase(),r&&k.jsx(P,{...r,size:`xs`})]})}function xi({children:e,variant:t=`row`,className:n=``,...r}){return k.jsx(`span`,{...r,className:`sh-icon-stack ${n}`,"data-variant":t,children:C.Children.map(e,e=>e!=null&&k.jsx(`span`,{children:e}))})}function Si({first:e,second:t,size:n=`md`}){return k.jsxs(xi,{className:`sh-pair`,variant:`inline`,children:[k.jsx(P,{...e,size:n}),k.jsx(P,{...t,size:n})]})}function Ci({symbol:e,src:t,size:n=`md`,network:r}){return k.jsxs(`span`,{className:`sh-asset-label`,children:[k.jsx(`span`,{"aria-hidden":`true`,children:k.jsx(P,{symbol:e,src:t,size:n,network:r})}),e,r&&k.jsxs(`span`,{className:`sh-sr`,children:[` on `,r.symbol]})]})}function wi({value:e,label:t=`Copy`,onCopy:n}){let[r,i]=C.useState(null),a=C.useRef(0),o=C.useId();return C.useEffect(()=>(i(null),()=>{a.current++}),[e]),C.useEffect(()=>{if(!r)return;let e=setTimeout(()=>i(null),r===`success`?1500:3500);return()=>clearTimeout(e)},[r]),k.jsxs(`span`,{className:`sh-copy`,children:[k.jsx(`button`,{type:`button`,"aria-label":t,"aria-describedby":o,onClick:async function(){let t=++a.current;i(null);try{await navigator.clipboard.writeText(e)}catch{t===a.current&&i(`error`);return}t===a.current&&(i(`success`),n?.())},children:r===`success`?k.jsx(we,{size:12,color:`var(--sh-success)`,"aria-hidden":`true`}):k.jsx(vt,{size:12,"aria-hidden":`true`})}),k.jsx(`span`,{id:o,role:`status`,className:r===`error`?`sh-copy-error`:`sh-sr`,children:r===`success`?`Copied`:r===`error`?`Copy failed`:``})]})}function Ti({value:e,head:t=6,tail:n=4,copyable:r=!0}){return k.jsxs(`span`,{className:`sh-address`,children:[k.jsx(`bdi`,{title:e,"aria-label":e,children:di(e,t,n)}),r&&k.jsx(wi,{value:e,label:`Copy address`})]})}function Ei({value:e,decimals:t=0,prefix:n,suffix:r,loading:i=!1}){if(i)return k.jsx(`span`,{role:`status`,"aria-label":`Loading value`,children:k.jsx(`span`,{className:`sh-skeleton sh-number-placeholder`,"aria-hidden":`true`})});let a=ui(e,t);return k.jsx(`span`,{className:`sh-number`,children:e==null?a:k.jsxs(k.Fragment,{children:[n,a,r]})})}function ea(e){let t=new Date(e).getTime();return Number.isFinite(t)?t:null}function ta(e,t=1/0){let[n,r]=C.useState();return C.useEffect(()=>{if(!e)return;let n;function i(){let e=Date.now();r(e),e<t&&(n=window.setTimeout(i,Math.min(1e3,t-e)))}return i(),()=>clearTimeout(n)},[e,t]),n}function na({date:e,locale:t=`en`}){let n=ea(e),r=ta(n!=null);if(n==null)return k.jsx(k.Fragment,{children:`—`});let i=new Date(n).toISOString(),a=r==null?0:Math.round((n-r)/1e3),o=Math.abs(a)>=86400?86400:Math.abs(a)>=3600?3600:Math.abs(a)>=60?60:1,s=o===86400?`day`:o===3600?`hour`:o===60?`minute`:`second`;return k.jsx(`time`,{dateTime:i,title:i,children:r==null?i:new Intl.RelativeTimeFormat(t,{numeric:`auto`}).format(Math.trunc(a/o),s)})}function ra({until:e,expired:t=`Expired`}){let n=ea(e),r=ta(n!=null,n??0);if(n==null||r==null)return k.jsx(k.Fragment,{children:`—`});let i=Math.ceil((n-r)/1e3);return i<=0?k.jsx(k.Fragment,{children:t}):k.jsxs(`time`,{className:`sh-number`,role:`timer`,dateTime:new Date(n).toISOString(),children:[Math.floor(i/60),`:`,String(i%60).padStart(2,`0`)]})}function ia({leading:e,children:t,description:n,trailing:r}){return k.jsxs(`div`,{className:`sh-row`,children:[e,k.jsxs(`div`,{className:`sh-row-body`,children:[t,n!=null&&k.jsx(`small`,{children:n})]}),r]})}function aa({title:e,description:t,actions:n}){return k.jsxs(`header`,{className:`sh-page-header`,children:[k.jsxs(`div`,{children:[k.jsx(hi,{level:1,size:`lg`,children:e}),t!=null&&k.jsx(`div`,{children:t})]}),n]})}function oa({variant:e=`default`,label:t,items:n,value:r,onChange:i}){let a=C.useId(),o=n.filter(e=>!e.disabled),s=o.find(e=>e.value===r)??o[0],c=ri(s?.value,`:scope > button[aria-selected="true"] > i`);return k.jsxs(`div`,{className:`sh-tabs`,"data-variant":e,children:[k.jsx(`div`,{ref:c,role:`tablist`,"aria-label":t,children:n.map((t,r)=>k.jsxs(`button`,{type:`button`,role:`tab`,disabled:t.disabled,id:a+`-tab-`+r,"aria-controls":a+`-panel-`+r,"aria-selected":s===t,tabIndex:s===t?0:-1,onClick:()=>i(t.value),onKeyDown:e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;let{key:r,currentTarget:s}=e,c=o.indexOf(t),l=o.length-1,u;if(r===`Home`)u=0;else if(r===`End`)u=l;else if(r===`ArrowLeft`||r===`ArrowRight`){let e=s.matches(`:dir(rtl)`);u=(c+(r===`ArrowRight`===e?-1:1)+o.length)%o.length}else return;e.preventDefault();let d=o[u],f=s.ownerDocument.getElementById(a+`-tab-`+n.indexOf(d));f?.focus({preventScroll:!0});let p=()=>{f?.matches(`:focus`)&&f.scrollIntoView({block:`nearest`,inline:`nearest`})};p();let m=s.ownerDocument.fonts;m?.status===`loading`&&m.ready.then(p),i(d.value)},children:[e===`underline`&&k.jsx(`i`,{"aria-hidden":`true`}),t.label]},t.value))}),n.map((e,t)=>k.jsx(`div`,{id:a+`-panel-`+t,role:`tabpanel`,"aria-labelledby":a+`-tab-`+t,hidden:e!==s,tabIndex:0,children:e.content},e.value))]})}var sa=C.createContext(void 0);function ca({multiple:e=!1,children:t,className:n=``,...r}){let i=C.useId();return k.jsx(`div`,{...r,className:`sh-accordion ${n}`,children:k.jsx(sa.Provider,{value:e?void 0:i,children:t})})}var la=C.forwardRef(function({summary:e,variant:t=`default`,meta:n,children:r,className:i=``,name:a,...o},s){let c=C.useContext(sa),l=t===`inline`||t===`inset`;return k.jsxs(`details`,{...o,name:a??c,"data-variant":t,className:`sh-disclosure ${i}`,ref:s,children:[k.jsxs(`summary`,{children:[e,n!=null&&k.jsx(`span`,{className:`sh-disclosure-meta`,children:n}),t===`question`?k.jsxs(k.Fragment,{children:[k.jsx(ut,{className:`sh-when-closed`,size:16,"aria-hidden":`true`}),k.jsx(it,{className:`sh-when-open`,size:16,"aria-hidden":`true`})]}):t===`receipt`?k.jsxs(`span`,{className:`sh-receipt-arrows`,"aria-hidden":`true`,children:[k.jsx(D,{size:10}),k.jsx(D,{size:10})]}):k.jsx(E,{className:`sh-disclosure-arrow`,size:l?12:t===`details`?14:16,"aria-hidden":`true`})]}),k.jsx(`div`,{children:r})]})});function ua({href:e,children:t,className:n=``,...r}){return e?k.jsxs(`a`,{...r,className:`sh-external ${n}`,href:e,rel:`noopener noreferrer`,target:`_blank`,children:[t,k.jsxs(`svg`,{"aria-hidden":`true`,width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,children:[k.jsx(`rect`,{width:`15.6923`,height:`15.6923`,rx:`4.708`,opacity:`.12`}),k.jsx(`path`,{d:`M3.725 4.315h3.94v.912h-3.03v5.827h5.829V7.86h.911v4.105h-7.65Z`}),k.jsx(`path`,{d:`M8.692 3.14 12.317 3.247 12.425 6.883 11.59 6.86 11.527 4.666 8.47 7.714 7.846 7.093 10.899 4.038 8.71 3.978Z`})]}),k.jsx(`span`,{className:`sh-new-tab`,children:` (opens in a new tab)`})]}):k.jsx(`span`,{className:n,children:t})}function da(e){if(e!==void 0&&(!Number.isSafeInteger(e)||e<0))throw RangeError(`Precision must be a nonnegative integer.`)}function fa(e,t){let n=e.replace(`,`,`.`);if(!/^\d*(?:\.\d*)?$/.test(n))return;let r=n.indexOf(`.`);if(!(r!==-1&&t!==void 0&&(t===0||n.length-r-1>t)))return n}function pa(e){e.target===e.currentTarget&&e.currentTarget.querySelector(`:scope > input`)?.focus()}var ma=C.forwardRef(function({label:e,hint:t,error:n,leading:r,trailing:i,id:a,className:o=``,...s},c){let l=C.useId(),u=a??l,d=!!n,f=[s[`aria-describedby`],t&&l+`-hint`,d&&l+`-error`].filter(Boolean).join(` `);return k.jsxs(`div`,{className:`sh-field`,children:[k.jsx(`label`,{htmlFor:u,children:e}),k.jsxs(`div`,{className:`sh-field-row`,onMouseDown:pa,children:[r,k.jsx(`input`,{...s,className:o,id:u,ref:c,"aria-invalid":d||s[`aria-invalid`],"aria-describedby":f||void 0}),i]}),t&&k.jsx(`span`,{id:l+`-hint`,children:t}),d&&k.jsx(`span`,{role:`alert`,id:l+`-error`,children:n})]})}),ha=C.forwardRef(function({value:e,onValueChange:t,clearLabel:n=`Clear search`,...r},i){let a=C.useRef(null);return C.useImperativeHandle(i,()=>a.current,[]),k.jsxs(`div`,{className:`sh-field-row sh-search`,onMouseDown:pa,children:[k.jsx(tr,{size:12,"aria-hidden":`true`}),k.jsx(`input`,{placeholder:`Search`,...r,ref:a,type:`search`,value:e,onChange:e=>t(e.currentTarget.value)}),e&&!r.disabled&&!r.readOnly&&k.jsx(`button`,{type:`button`,"aria-label":n,onClick:()=>{a.current?.focus(),t(``)},children:k.jsx(Cr,{size:12,"aria-hidden":`true`})})]})}),ga=C.forwardRef(function({className:e=``,...t},n){return k.jsx(`span`,{className:`sh-select`,children:k.jsx(`select`,{...t,className:e,ref:n})})}),_a=C.forwardRef(function({value:e,onValueChange:t,precision:n,className:r=``,...i},a){return da(n),k.jsx(`input`,{...i,ref:a,className:`sh-input sh-numeric ${r}`,type:`text`,inputMode:n===0?`numeric`:`decimal`,value:e,onChange:e=>{let r=fa(e.currentTarget.value,n);r!==void 0&&t(r)}})}),va=C.forwardRef(function({children:e,...t},n){return k.jsxs(`label`,{className:`sh-checkbox`,children:[k.jsx(`input`,{...t,ref:n,type:`checkbox`}),e]})}),ya=C.forwardRef(function({children:e,...t},n){return k.jsxs(`label`,{className:`sh-choice`,children:[k.jsx(`input`,{...t,ref:n,type:`checkbox`,role:`switch`}),k.jsx(`span`,{"aria-hidden":`true`}),e]})}),ba=C.forwardRef(function({pressed:e,onPressedChange:t,className:n=``,onClick:r,...i},a){return k.jsx(`button`,{...i,ref:a,className:`sh-chip ${n}`,type:`button`,"aria-pressed":e,onClick:n=>{r?.(n),n.defaultPrevented||t(!e)}})});function xa({mode:e,size:t=`md`,onModeChange:n}){let r=e===`dark`?`light`:`dark`;return k.jsxs(`button`,{type:`button`,className:`sh-theme-switch`,"data-size":t,"data-mode":e,"aria-label":`Use ${r} theme`,onClick:()=>n(r),children:[k.jsx(dr,{size:17,"aria-hidden":`true`}),k.jsx(vn,{size:17,"aria-hidden":`true`})]})}function Sa({children:e,tone:t=`neutral`,title:n,action:r}){return k.jsxs(`div`,{className:`sh-alert`,"data-tone":t,children:[k.jsxs(`div`,{role:t===`error`?`alert`:`status`,children:[n&&k.jsx(`strong`,{children:n}),e]}),r]})}function Ca({title:e,description:t,icon:n,action:r,label:i,variant:a=`default`,role:o=`status`}){let s=C.useId();return k.jsxs(`section`,{className:`sh-non-ideal`,"data-variant":a,"aria-labelledby":s,children:[n!=null&&k.jsx(`span`,{className:`sh-non-ideal-icon`,"aria-hidden":`true`,children:n}),k.jsxs(`div`,{role:o,children:[i&&k.jsx(M,{variant:`caption`,as:`p`,muted:!0,children:i}),k.jsx(hi,{id:s,children:e}),t!=null&&k.jsx(`div`,{className:`sh-non-ideal-description`,children:t})]}),r!=null&&k.jsx(`div`,{className:`sh-non-ideal-actions`,children:r})]})}function wa({label:e=`Loading`,size:t=`md`}){return k.jsxs(`span`,{role:`status`,className:`sh-spinner`,"data-size":t,children:[k.jsx(cn,{size:`100%`,"aria-hidden":`true`}),k.jsx(`span`,{className:`sh-visually-hidden`,children:e})]})}function Ta({label:e,value:t,max:n=100,variant:r=`bar`}){let i=Number.isFinite(n)&&n>0&&t!=null&&Number.isFinite(t),a=i?Math.max(0,Math.min(n,t)):void 0;if(r===`bar`)return k.jsx(`progress`,{className:`sh-progress`,"aria-label":e,value:a,max:i?n:void 0});let o=36*Math.PI,s=a==null?void 0:a/n*100;return k.jsxs(`span`,{className:`sh-ring`,role:`progressbar`,"aria-label":e,"aria-valuenow":a,"aria-valuemin":0,"aria-valuemax":i?n:void 0,children:[k.jsxs(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,fill:`none`,strokeWidth:`1.5`,children:[k.jsx(`circle`,{cx:`20`,cy:`20`,r:`18`,stroke:`var(--sh-edge)`}),k.jsx(`circle`,{cx:`20`,cy:`20`,r:`18`,stroke:`var(--sh-primary)`,strokeLinecap:`round`,strokeDasharray:o,strokeDashoffset:o*(1-(s??25)/100)})]}),s!=null&&k.jsxs(`span`,{"aria-hidden":`true`,children:[Math.round(s),`%`]})]})}function Ea({label:e,tone:t=`neutral`}){return k.jsx(`span`,{className:`sh-status`,"data-tone":t,children:e})}function eo({steps:e}){return k.jsx(`ol`,{className:`sh-steps`,role:`list`,children:e.map(({label:e,status:t,detail:n})=>k.jsxs(`li`,{"data-status":t,"aria-current":t===`current`?`step`:void 0,children:[k.jsxs(`span`,{"aria-hidden":`true`,children:[t===`complete`&&k.jsx(we,{size:10}),t===`error`&&`!`]}),k.jsxs(`div`,{children:[e,k.jsxs(`span`,{className:`sh-visually-hidden`,children:[` (`,t,`)`]}),n!=null&&k.jsx(`div`,{children:n})]})]},e))})}function to(e){return C.forwardRef(function({className:t=``,...n},r){return k.jsx(`div`,{...n,className:`sh-card${e} ${t}`,ref:r})})}var F=Object.assign(to(``),{Header:to(`-header`),Title:function({className:e=``,...t}){return k.jsx(hi,{...t,size:`title`,className:`sh-card-title ${e}`})},Description:function({className:e=``,...t}){return k.jsx(M,{...t,as:`p`,variant:`note`,muted:!0,className:`sh-card-description ${e}`})},Body:to(`-body`),Actions:to(`-actions`),Footer:to(`-footer`)}),I=Object.assign(function({variant:e=`default`,className:t=``,...n}){return k.jsx(`dl`,{...n,"data-variant":e,className:`sh-stats ${t}`})},{Item:function({label:e,value:t,info:n,icon:r,description:i,tone:a=`neutral`,...o}){return k.jsxs(`div`,{...o,"data-tone":a,children:[k.jsxs(`dt`,{children:[r!=null&&k.jsx(`span`,{"aria-hidden":`true`,children:r}),k.jsx(M,{variant:`caption`,muted:!0,children:e}),n!=null&&k.jsx(vi,{label:n,children:k.jsx(`button`,{type:`button`,className:`sh-info`,"aria-label":e+` information`,children:k.jsx(tn,{size:11,"aria-hidden":`true`})})})]}),k.jsxs(`dd`,{children:[k.jsx(gi,{variant:`strong`,children:t}),i!=null&&k.jsx(M,{variant:`caption`,muted:!0,children:i})]})]})}});function no({value:e,children:t}){let n=C.useRef(null),r=e!=null&&(typeof e==`bigint`||Number.isFinite(e)),i=C.useRef(r?e:null);return C.useLayoutEffect(()=>{let t=i.current;if(i.current=r?e:null,!r||e==null||t==null||t===e||!n.current?.animate||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let a=n.current;a.dataset.text=a.parentElement?.textContent??``,a.dataset.direction=e>t?`up`:`down`;let o=a.animate([{opacity:1},{opacity:0}],{duration:500,easing:`cubic-bezier(.22,1,.36,1)`});return()=>o.cancel()},[e,r]),k.jsxs(`span`,{className:`sh-change`,children:[r?t??String(e):`—`,k.jsx(`span`,{ref:n,"aria-hidden":`true`})]})}function ro({tone:e}){if(e===`neutral`)return null;let t={progress:cn,success:we,warning:ft,error:mt}[e];return k.jsx(t,{size:18,"aria-hidden":`true`})}function io({onDismiss:e,duration:t}){let n=C.useRef(e);C.useEffect(()=>{n.current=e},[e]);let r=t!==void 0&&Number.isFinite(t)&&t>0;return C.useEffect(()=>{if(!r)return;let e=setTimeout(()=>n.current(),t);return()=>clearTimeout(e)},[t,r]),k.jsxs(`button`,{className:`sh-toast-dismiss`,type:`button`,"aria-label":`Dismiss`,onClick:e,children:[r&&k.jsx(`svg`,{width:`24`,height:`24`,"aria-hidden":`true`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,children:k.jsx(`circle`,{cx:`12`,cy:`12`,r:`11`,pathLength:`1`,strokeDasharray:`1`,transform:`rotate(-90 12 12)`,children:k.jsx(`animate`,{attributeName:`stroke-dashoffset`,from:`0`,to:`1`,dur:t+`ms`,fill:`freeze`})})},t),k.jsx(Cr,{size:13,"aria-hidden":`true`})]})}var ao=Object.assign(function({children:e,tone:t=`neutral`,action:n,details:r,onDismiss:i,duration:a}){return k.jsxs(`div`,{className:`sh-toast`,"data-tone":t,children:[k.jsx(ro,{tone:t}),k.jsxs(`div`,{className:`sh-toast-body`,children:[k.jsx(`div`,{role:t===`error`?`alert`:`status`,children:e}),(n!=null||r!=null)&&k.jsxs(`div`,{className:`sh-toast-actions`,children:[n!=null&&k.jsx(`span`,{children:n}),r]})]}),i&&k.jsx(io,{onDismiss:i,duration:a})]})},{Stack:function({children:e}){let t=C.Children.toArray(e).length,[n,r]=C.useState(!1),i=t>1&&!n;return t?k.jsxs(`div`,{className:`sh-toast-stack`,"data-collapsed":i,"data-layers":Math.min(3,t),children:[k.jsx(`div`,{className:`sh-toast-list`,children:e}),t>1&&k.jsx(`button`,{type:`button`,"aria-expanded":n,onClick:()=>r(!n),children:i?`Show all `+t+` notifications`:`Collapse notifications`})]}):null}});function oo({asset:e,icon:t,balance:n,input:r,hint:i,invalid:a}){let{id:o}=r.props;return k.jsxs(`div`,{className:`sh-fixed`,onClick:e=>{!e.defaultPrevented&&e.target instanceof Element&&(e.target.closest(`input, label, button, a, select, textarea, [role=button]`)||e.currentTarget.querySelector(`:scope > input:enabled:not([readonly])`)?.focus({preventScroll:!0}))},children:[k.jsxs(`div`,{children:[k.jsxs(`label`,{htmlFor:o,children:[t!=null&&k.jsx(`span`,{"aria-hidden":`true`,children:t}),k.jsx(`span`,{children:e})]}),n]}),r,i!=null&&k.jsx(`div`,{id:o+`-hint`,role:a?`alert`:void 0,children:i})]})}function so({onSelect:e,disabled:t}){return k.jsx(`div`,{className:`sh-amount-presets`,children:[25,50,75,100].map(n=>k.jsx(`button`,{type:`button`,className:`sh-chip`,disabled:t,onClick:()=>e(n),children:n===100?`Max`:n+`%`},n))})}function co({variant:e,label:t,asset:n,input:r,icon:i,presets:a,active:o=!0,hint:s,tone:c=`default`}){let l=k.jsx(`label`,{htmlFor:r.props.id,children:t},t);return k.jsxs(`div`,{className:`sh-amount-trade`,"data-variant":e,"data-tone":c,onClick:e=>{e.defaultPrevented||!(e.target instanceof Element)||e.target.closest(`a,button,input,label,select,textarea,[role=button],.sh-amount-note`)||e.currentTarget.querySelector(`input:enabled:not([readonly])`)?.focus({preventScroll:!0})},children:[s!=null&&k.jsx(`div`,{className:`sh-amount-note`,id:r.props.id+`-hint`,children:s}),e===`centered`?k.jsxs(`div`,{className:`sh-centered`,children:[l,k.jsxs(`div`,{"data-scale-container":``,children:[r,k.jsx(`span`,{children:n})]})]}):k.jsxs(`div`,{className:`sh-total`,children:[i,k.jsxs(`div`,{children:[k.jsx(`span`,{children:n}),l]}),r]}),a!=null&&k.jsx(`div`,{className:`sh-preset-panel`,"aria-hidden":!o,ref:e=>{e&&(e.inert=!o||!!r.props.disabled)},"data-open":o,children:k.jsx(`div`,{children:a})})]})}function lo(e){if(!/^\d+(\.\d*)?$/.test(e))return e;let[t,n]=e.split(`.`);return t.replace(/\B(?=(\d{3})+(?!\d))/g,`,`)+(n===void 0?``:`.`+n)}var uo=C.forwardRef(function({variant:e=`default`,label:t,asset:n,value:r,defaultValue:i=``,hint:a,balance:o,balanceHint:s,icon:c,presets:l,active:u,tone:d,precision:f,groupDigits:p=!1,id:m,onChange:h,onFocus:g,onBlur:_,name:v,...y},b){da(f);let ee=C.useId(),te=m??ee,[ne,x]=C.useState(i),[re,S]=C.useState(!1),ie=r??ne,ae=p&&!re?lo(ie):ie,oe=e===`centered`||e===`total`,w=C.useRef(null),se=C.useRef(null);C.useImperativeHandle(b,()=>se.current,[e]),C.useLayoutEffect(()=>{re&&w.current&&(se.current?.setSelectionRange(...w.current),w.current=null)},[re]),C.useLayoutEffect(()=>{let e=se.current,t=e.closest(`[data-scale-container]`)??e,n=window.matchMedia(`(min-width: 800px)`);function r(){if(t.style.removeProperty(`--sh-amount-size`),!t.clientWidth||!e.value||oe&&!n.matches)return;let r=getComputedStyle(t),i=parseFloat(r.paddingLeft)+parseFloat(r.paddingRight),a=t.clientWidth-i,o=e.scrollWidth-i,s=parseFloat(r.fontSize),c=parseFloat(r.getPropertyValue(`--sh-unit`))||16,l=t===e?0:a-e.clientWidth;if(o+l<=a)return;let u=e=>Math.max(c,Math.floor(s*a/(o+e))),d=u(l),f=l?u(l*d/s):d;t.style.setProperty(`--sh-amount-size`,f+`px`)}r();let i=t.clientWidth,a=new ResizeObserver(()=>{i!==t.clientWidth&&(i=t.clientWidth,r())});return a.observe(t),n.addEventListener(`change`,r),document.fonts.addEventListener(`loadingdone`,r),()=>{a.disconnect(),n.removeEventListener(`change`,r),document.fonts.removeEventListener(`loadingdone`,r)}},[ae,e,oe,re]),C.useLayoutEffect(()=>{let e=se.current?.form;if(!e||r!==void 0)return;function t(e){queueMicrotask(()=>{e.defaultPrevented||x(i)})}return e.addEventListener(`reset`,t),()=>e.removeEventListener(`reset`,t)},[i,r,e,y.form]);let ce=k.jsx(`input`,{placeholder:oe?`0.00`:`0`,"aria-label":oe||e===`fixed`?t:void 0,...y,name:p?void 0:v,ref:se,type:`text`,inputMode:f===0?`numeric`:`decimal`,id:te,value:ae,onFocus:e=>{if(p){let t=e.currentTarget;if(ae!==ie){let e=e=>ae.slice(0,e??0).replaceAll(`,`,``).length;w.current=t.selectionEnd===0?[0,ie.length]:[e(t.selectionStart),e(t.selectionEnd)]}S(!0)}g?.(e)},onBlur:e=>{p&&S(!1),_?.(e)},onChange:e=>{let t=e.currentTarget.value,n=f===void 0?t:fa(t,f);n!==void 0&&(n!==t&&(e.currentTarget.value=n),r===void 0&&x(n),h?.(e))},"aria-describedby":[y[`aria-describedby`],a!=null&&te+`-hint`,s!=null&&!oe&&e!==`fixed`&&te+`-balance-hint`].filter(Boolean).join(` `)||void 0}),le=o!=null||s!=null,ue=a!=null&&k.jsx(`span`,{id:te+`-hint`,children:a});return k.jsxs(k.Fragment,{children:[oe?k.jsx(co,{variant:e,label:t,asset:n,icon:c,input:ce,hint:a,active:u,tone:d,presets:l}):e===`fixed`?k.jsx(oo,{label:t,asset:n,icon:c,input:ce,balance:o,hint:a,invalid:!!y[`aria-invalid`]&&y[`aria-invalid`]!==`false`}):k.jsxs(`div`,{className:`sh-amount`,"data-variant":e,onClick:e=>{y.readOnly||e.defaultPrevented||e.target.closest(`a,button,input,label,select,textarea,[role=button],.sh-amount-balance-value`)||se.current?.focus()},children:[k.jsx(`label`,{htmlFor:te,children:t}),k.jsxs(`div`,{className:`sh-amount-row`,children:[ce,k.jsx(`span`,{children:n})]}),le?k.jsxs(`div`,{className:`sh-amount-meta`,children:[ue,k.jsxs(`div`,{className:`sh-amount-balance`,children:[o,s!=null&&k.jsx(`span`,{id:te+`-balance-hint`,children:s})]})]}):ue]}),v&&p&&k.jsx(`input`,{type:`hidden`,name:v,form:y.form,disabled:y.disabled,value:ie})]})});function fo({children:e,className:t=``,join:n,onReverse:r,reverseLabel:i=`Reverse amounts`,...a}){let[o,...s]=C.Children.toArray(e);return k.jsxs(`div`,{...a,className:`sh-amount-pair ${t}`,"data-join":n,children:[o,n===`reverse`?k.jsx(`div`,{className:`sh-amount-reverse`,children:k.jsx(`button`,{type:`button`,"aria-label":i,onClick:r,children:k.jsx(ge,{size:15,"aria-hidden":`true`})})}):k.jsx(`div`,{className:`sh-amount-plus`,"aria-hidden":`true`,children:k.jsx(Sn,{})}),s]})}function po({icon:e,tooltip:t,children:n,onClick:r,disabled:i,className:a=``,...o}){let s=`sh-amount-balance-value ${a}`,c=k.jsxs(k.Fragment,{children:[e,k.jsx(`span`,{children:n})]}),l=r?k.jsx(`button`,{...o,className:s,type:`button`,disabled:i,onClick:r,children:c}):k.jsx(`span`,{...o,className:s,children:c});return t==null?l:k.jsx(vi,{label:t,children:l},r?`button`:`span`)}var L=`data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20fill='none'%3e%3ccircle%20fill='%233E73C4'%20cx='16'%20cy='16'%20r='16'/%3e%3cg%20fill='%23FFF'%3e%3cpath%20d='M20.022%2018.124c0-2.124-1.28-2.852-3.84-3.156-1.828-.243-2.193-.728-2.193-1.578%200-.85.61-1.396%201.828-1.396%201.097%200%201.707.364%202.011%201.275a.458.458%200%2000.427.303h.975a.416.416%200%2000.427-.425v-.06a3.04%203.04%200%2000-2.743-2.489V9.142c0-.243-.183-.425-.487-.486h-.915c-.243%200-.426.182-.487.486v1.396c-1.829.242-2.986%201.456-2.986%202.974%200%202.002%201.218%202.791%203.778%203.095%201.707.303%202.255.668%202.255%201.639%200%20.97-.853%201.638-2.011%201.638-1.585%200-2.133-.667-2.316-1.578-.06-.242-.244-.364-.427-.364h-1.036a.416.416%200%2000-.426.425v.06c.243%201.518%201.219%202.61%203.23%202.914v1.457c0%20.242.183.425.487.485h.915c.243%200%20.426-.182.487-.485V21.34c1.829-.303%203.047-1.578%203.047-3.217z'/%3e%3cpath%20d='M12.892%2024.497c-4.754-1.7-7.192-6.98-5.424-11.653.914-2.55%202.925-4.491%205.424-5.402.244-.121.365-.303.365-.607v-.85c0-.242-.121-.424-.365-.485-.061%200-.183%200-.244.06a10.895%2010.895%200%2000-7.13%2013.717c1.096%203.4%203.717%206.01%207.13%207.102.244.121.488%200%20.548-.243.061-.06.061-.122.061-.243v-.85c0-.182-.182-.424-.365-.546zm6.46-18.936c-.244-.122-.488%200-.548.242-.061.061-.061.122-.061.243v.85c0%20.243.182.485.365.607%204.754%201.7%207.192%206.98%205.424%2011.653-.914%202.55-2.925%204.491-5.424%205.402-.244.121-.365.303-.365.607v.85c0%20.242.121.424.365.485.061%200%20.183%200%20.244-.06a10.895%2010.895%200%20007.13-13.717c-1.096-3.46-3.778-6.07-7.13-7.162z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e`,R=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2032%2032'%3e%3cg%20fill='none'%20fill-rule='evenodd'%3e%3ccircle%20cx='16'%20cy='16'%20r='16'%20fill='%23627EEA'/%3e%3cg%20fill='%23FFF'%20fill-rule='nonzero'%3e%3cpath%20fill-opacity='.602'%20d='M16.498%204v8.87l7.497%203.35z'/%3e%3cpath%20d='M16.498%204L9%2016.22l7.498-3.35z'/%3e%3cpath%20fill-opacity='.602'%20d='M16.498%2021.968v6.027L24%2017.616z'/%3e%3cpath%20d='M16.498%2027.995v-6.028L9%2017.616z'/%3e%3cpath%20fill-opacity='.2'%20d='M16.498%2020.573l7.497-4.353-7.497-3.348z'/%3e%3cpath%20fill-opacity='.602'%20d='M9%2016.22l7.498%204.353v-7.701z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e`,mo=new URL(`shield-mark-C23qIfOJ.svg`,import.meta.url).href,ho={Surfaces:[[`canvas`,`Page background`,`bg-sh-canvas`],[`panel`,`Cards and tables`,`bg-sh-panel`],[`fill`,`Inputs and buttons`,`bg-sh-fill`],[`track`,`Selection tracks`,`bg-sh-track`],[`hover`,`Hover surface`,`bg-sh-hover`],[`focus`,`Focused field`,`bg-sh-focus`]],Content:[[`text`,`Body text`,`bg-sh-text`],[`strong`,`Headings and values`,`bg-sh-strong`],[`label`,`Labels`,`bg-sh-label`],[`action`,`Secondary actions`,`bg-sh-action`],[`muted`,`Supporting text`,`bg-sh-muted`]],Actions:[[`primary`,`Primary button`,`bg-sh-primary`],[`on-primary`,`Text on primary`,`bg-sh-on-primary`],[`primary-hover`,`Primary hover`,`bg-sh-primary-hover`]],Status:[[`success`,`Success or gain`,`bg-sh-success`],[`warning`,`Warning`,`bg-sh-warning`],[`error`,`Error or loss`,`bg-sh-error`],[`danger-text`,`Destructive action`,`bg-sh-danger-text`]],"Lines and overlays":[[`edge`,`Subtle borders`,`bg-sh-edge`],[`line`,`Dividers`,`bg-sh-line`],[`field-line`,`Field border`,`bg-sh-field-line`],[`ring`,`Focus ring`,`bg-sh-ring`],[`tint`,`Selection overlay`,`bg-sh-tint`]]};function go({name:e,background:t,mode:n}){let r=C.useRef(null),[i,a]=C.useState(``),[o,s]=C.useState(``),c=`--sh-`+e;return C.useLayoutEffect(()=>{a(getComputedStyle(r.current).getPropertyValue(c).trim())},[c,n]),C.useEffect(()=>{if(!o)return;let e=setTimeout(()=>s(``),1600);return()=>clearTimeout(e)},[o]),k.jsx(A,{mode:n,className:`min-w-0 rounded-2xl border border-sh-edge p-2`,children:k.jsxs(`button`,{ref:r,title:`Copy `+c,"aria-label":`Copy `+n+` `+c,className:`block w-full cursor-pointer rounded-lg text-left focus-visible:outline-2 focus-visible:outline-sh-ring`,onClick:async()=>{try{await navigator.clipboard.writeText(c),s(`Copied`)}catch{s(`Copy failed`)}},children:[k.jsx(`span`,{className:`block h-14 rounded-lg border border-sh-edge `+t}),k.jsxs(`span`,{className:`flex items-center justify-between gap-1 px-1 pt-2 pb-0.5`,children:[k.jsx(`code`,{className:`text-xs wrap-anywhere`,"aria-live":`polite`,children:o||i}),o===`Copied`?k.jsx(we,{size:14}):k.jsx(vt,{className:`shrink-0 text-sh-muted`,size:14})]})]})})}function _o(){return k.jsxs(k.Fragment,{children:[k.jsx(`h1`,{children:`Colors`}),k.jsx(`p`,{className:`lead`,children:`Use the same names in both themes. Select a swatch to copy its CSS variable.`}),k.jsx(`div`,{className:`jump-links`,children:Object.keys(ho).map(e=>k.jsx(`a`,{href:`#Colors/`+e.toLowerCase().replaceAll(` `,`-`),children:e},e))}),k.jsx(`div`,{className:`grid gap-3 sm:grid-cols-2`,children:[`dark`,`light`].map(e=>k.jsxs(A,{mode:e,className:`rounded-3xl border border-sh-edge p-5`,children:[k.jsxs(`div`,{className:`mb-4 text-sm font-medium text-sh-muted capitalize`,children:[e,` theme`]}),k.jsxs(`div`,{className:`rounded-2xl border border-sh-edge bg-sh-panel p-5`,children:[k.jsx(`p`,{className:`text-sh-label`,children:`Available balance`}),k.jsx(`p`,{className:`my-2 text-2xl font-medium text-sh-strong`,children:`$1,284.50`}),k.jsxs(`div`,{className:`flex flex-wrap items-center justify-between gap-3`,children:[k.jsx(`span`,{className:`text-sh-success`,children:`+2.4%`}),k.jsx(`span`,{className:`rounded-full bg-sh-primary px-4 py-2 text-sm font-medium text-sh-on-primary`,children:`Primary`})]})]})]},e))}),k.jsxs(`p`,{children:[`Use `,k.jsx(`code`,{children:`bg-sh-panel`}),`, `,k.jsx(`code`,{children:`text-sh-strong`}),` and`,` `,k.jsx(`code`,{children:`border-sh-edge`}),` in Tailwind. In CSS, use`,` `,k.jsx(`code`,{children:`var(--sh-panel)`}),`.`]}),k.jsxs(`p`,{children:[`The danger button and error alert have low contrast in the light theme. Use `,k.jsx(`code`,{children:`text-sh-error`}),` for error messages.`]}),Object.entries(ho).map(([e,t])=>k.jsxs(`section`,{children:[k.jsx(`h2`,{id:`Colors/`+e.toLowerCase().replaceAll(` `,`-`),children:e}),k.jsxs(`div`,{className:`grid grid-cols-2 gap-3 text-sm font-medium text-sh-muted min-[620px]:grid-cols-3`,children:[k.jsx(`span`,{className:`hidden min-[620px]:block`,children:`Token`}),k.jsx(`span`,{children:`Dark`}),k.jsx(`span`,{children:`Light`})]}),t.map(([e,t,n])=>k.jsxs(`div`,{className:`grid grid-cols-2 items-center gap-3 border-b border-sh-edge py-4 min-[620px]:grid-cols-3`,children:[k.jsxs(`div`,{className:`col-span-2 min-[620px]:col-span-1`,children:[k.jsxs(`code`,{className:`text-sh-strong`,children:[`--sh-`,e]}),k.jsx(`p`,{className:`mt-1 text-sm text-sh-muted`,children:t})]}),[`dark`,`light`].map(t=>k.jsx(go,{mode:t,name:e,background:n},t))]},e))]},e))]})}var vo=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2032%2032'%3e%3cg%20fill='none'%20fill-rule='evenodd'%3e%3ccircle%20cx='16'%20cy='16'%20r='16'%20fill='%23F7931A'/%3e%3cpath%20fill='%23FFF'%20fill-rule='nonzero'%20d='M23.189%2014.02c.314-2.096-1.283-3.223-3.465-3.975l.708-2.84-1.728-.43-.69%202.765c-.454-.114-.92-.22-1.385-.326l.695-2.783L15.596%206l-.708%202.839c-.376-.086-.746-.17-1.104-.26l.002-.009-2.384-.595-.46%201.846s1.283.294%201.256.312c.7.175.826.638.805%201.006l-.806%203.235c.048.012.11.03.18.057l-.183-.045-1.13%204.532c-.086.212-.303.531-.793.41.018.025-1.256-.313-1.256-.313l-.858%201.978%202.25.561c.418.105.828.215%201.231.318l-.715%202.872%201.727.43.708-2.84c.472.127.93.245%201.378.357l-.706%202.828%201.728.43.715-2.866c2.948.558%205.164.333%206.097-2.333.752-2.146-.037-3.385-1.588-4.192%201.13-.26%201.98-1.003%202.207-2.538zm-3.95%205.538c-.533%202.147-4.148.986-5.32.695l.95-3.805c1.172.293%204.929.872%204.37%203.11zm.535-5.569c-.487%201.953-3.495.96-4.47.717l.86-3.45c.975.243%204.118.696%203.61%202.733z'/%3e%3c/g%3e%3c/svg%3e`,yo=`data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20fill='none'%3e%3ccircle%20fill='%2366F9A1'%20cx='16'%20cy='16'%20r='16'/%3e%3cpath%20d='M9.925%2019.687a.59.59%200%2001.415-.17h14.366a.29.29%200%2001.207.497l-2.838%202.815a.59.59%200%2001-.415.171H7.294a.291.291%200%2001-.207-.498l2.838-2.815zm0-10.517A.59.59%200%200110.34%209h14.366c.261%200%20.392.314.207.498l-2.838%202.815a.59.59%200%2001-.415.17H7.294a.291.291%200%2001-.207-.497L9.925%209.17zm12.15%205.225a.59.59%200%2000-.415-.17H7.294a.291.291%200%2000-.207.498l2.838%202.815c.11.109.26.17.415.17h14.366a.291.291%200%2000.207-.498l-2.838-2.815z'%20fill='%23FFF'/%3e%3c/g%3e%3c/svg%3e`,bo=[{symbol:`ETH`,name:`Ethereum`,icon:R,balance:`12.345678`,value:`$24,691.36`},{symbol:`BTC`,name:`Bitcoin`,icon:vo,balance:`0.75`,value:`$60,000.00`},{symbol:`SOL`,name:`Solana`,icon:yo,balance:`42`,value:`$8,400.00`},{symbol:`USDC`,name:`USD Coin`,icon:L,balance:`42`,value:`$42.00`}];function xo({symbol:e,onSelect:t}){let n=bo.find(t=>t.symbol===e),[r,i]=C.useState(``),[a,o]=C.useState(!1),s=C.useRef(null);C.useEffect(()=>{a?s.current.focus():i(``)},[a]);let c=bo.filter(({symbol:e,name:t})=>(e+` `+t).toLowerCase().includes(r.trim().toLowerCase()));function l(e){t(e.symbol),o(!1)}return k.jsxs(k.Fragment,{children:[k.jsx(li,{icon:n&&k.jsx(`img`,{alt:``,src:n.icon}),"aria-haspopup":`dialog`,onClick:()=>o(!0),children:n?.symbol??`Select asset`}),k.jsxs(N,{open:a,onOpenChange:o,title:`Select Token`,children:[k.jsx(ha,{ref:s,"aria-label":`Search tokens`,placeholder:`Search by Name or Symbol`,value:r,onValueChange:i}),!r&&k.jsx(`div`,{role:`group`,"aria-label":`Popular assets`,className:`flex flex-wrap gap-2 py-3`,children:bo.map(e=>k.jsx(li,{icon:k.jsx(`img`,{alt:``,src:e.icon}),showChevron:!1,"aria-pressed":e===n,onClick:()=>l(e),children:e.symbol},e.symbol))}),c.length>0&&k.jsx(`h4`,{className:`border-t border-sh-tint pt-4 pb-2 text-xs text-sh-muted`,children:`Your Tokens`}),c.map(e=>k.jsxs(`button`,{className:`flex min-h-14 w-full cursor-pointer items-center gap-3 border-b border-sh-tint py-3.5 text-left transition-colors duration-400 last:border-b-0 hover:bg-sh-edge hover:duration-0`,type:`button`,"aria-pressed":e===n,onClick:()=>l(e),children:[k.jsx(`img`,{src:e.icon,alt:``,width:`32`,height:`32`}),k.jsxs(`span`,{className:`flex-1 font-semibold`,children:[e.symbol,k.jsx(`small`,{className:`block font-normal text-sh-muted`,children:e.name})]}),k.jsxs(`span`,{className:`text-right tabular-nums`,children:[e.balance,k.jsx(`small`,{className:`block text-sh-muted`,children:e.value})]})]},e.symbol)),!c.length&&k.jsx(`p`,{role:`status`,children:`No tokens found.`})]})]})}var So={BTC:`0.75`,ETH:`12.345678`,SOL:`42`,USDC:`42`},Co={BTC:`0.0625`,ETH:`2.5`,SOL:`25`,USDC:`5000`},wo=[{symbol:`ETH`,icon:R,balance:`12.345678`,amount:`1.25`},{symbol:`USDC`,icon:L,balance:`42`,amount:`2500`},{symbol:`BTC`,icon:vo,balance:`0.5`,amount:`0.025`}],To={ETH:`12.345678`,BTC:`0.75`,SOL:`42`,USDC:`42`},Eo={BTC:vo,ETH:R},es={ETH:R,BTC:vo,USDC:L},ts=`data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20fill='none'%3e%3ccircle%20fill='%232A5ADA'%20cx='16'%20cy='16'%20r='16'/%3e%3cpath%20d='M16%206l-1.799%201.055L9.3%209.945%207.5%2011v10l1.799%201.055%204.947%202.89L16.045%2026l1.799-1.055%204.857-2.89L24.5%2021V11l-1.799-1.055-4.902-2.89L16%206zm-4.902%2012.89v-5.78L16%2010.22l4.902%202.89v5.78L16%2021.78l-4.902-2.89z'%20fill='%23FFF'/%3e%3c/g%3e%3c/svg%3e`,ns=[{symbol:`Ethereum`,src:R},{symbol:`Solana`,src:yo}],rs=[{symbol:`ETH`,src:R,value:`$600.00`,share:`60%`,color:`text-sh-action`},{symbol:`USDC`,src:L,value:`$400.00`,share:`40%`,color:`text-sh-success`}],is={"5m":{price:`53.7211`,swaps:`3`},"30m":{price:`53.6833`,swaps:`18`},"1h":{price:`53.6042`,swaps:`37`},"24h":{price:`52.9815`,swaps:`894`}},as={ETH:R,SOL:yo,USDC:L},os=[`Last 24 Hours`,`Current Season`,`Previous Season`],ss=[{label:`SOL/USDCx`,icon:yo,fee:`0.30%`},{label:`ETH/USDCx`,icon:R,fee:`0.05%`},{label:`BTC/USDCx`,icon:vo,fee:`0.05%`}],cs=[{symbol:`SOL`,icon:yo,fee:`0.30%`},{symbol:`ETH`,icon:R,fee:`0.05%`}],ls=[{name:`Bitcoin`,symbol:`BTC`,src:vo},{name:`Ethereum`,symbol:`ETH`,src:R},{name:`Solana`,symbol:`SOL`,src:yo}],us=[{route:`Ethereum → Solana`,amount:`25 USDC`,status:`On the way`,time:`1m ago`},{route:`Solana → Ethereum`,amount:`40 USDC`,status:`Arrived`,time:`2h ago`}];function ds({label:e,initial:t}){let[n,r]=C.useState(t),[i,a=``]=n.split(`.`),o=BigInt(i+a.padEnd(12,`0`))-100n*10n**12n;return k.jsxs(`label`,{className:`block min-w-0 rounded-[20px] border border-transparent bg-sh-fill px-[calc(.75*var(--sh-unit))] py-[calc(.625*var(--sh-unit))] hover:border-sh-tint hover:bg-sh-hover focus-within:border-sh-field-line`,children:[k.jsxs(M,{variant:`caption`,muted:!0,className:`flex justify-between gap-2`,children:[e,n&&n!==`.`&&k.jsx(`span`,{className:`truncate tabular-nums`,"aria-hidden":`true`,children:(o>0n?`+`:``)+ui(o,12)+`%`})]}),k.jsx(_a,{"aria-label":e,value:n,onValueChange:r,precision:12,className:`mt-[calc(.25*var(--sh-unit))] block min-h-[calc(2*var(--sh-unit))] min-w-0 rounded-none border-0 bg-transparent p-0 font-[family-name:var(--sh-mono,monospace)] min-[800px]:text-[18px] font-medium text-sh-text`})]})}var fs=[{symbol:`SOL`,value:`$650.00`,share:65},{symbol:`USDCx`,value:`$350.00`,share:35}],ps=[{symbol:`ETH`,icon:R,fee:`0.05%`},{symbol:`SOL`,icon:yo,fee:`0.30%`},{symbol:`BTC`,icon:vo,fee:`0.05%`}],ms={start:{name:`January`,pending:3,completed:14,next:`a7`},a7:{name:`February`,pending:1,completed:22,next:`k2`},k2:{name:`March`,pending:0,completed:8,next:null}},hs=[{symbol:`ETH`,name:`Ethereum`,src:R},{symbol:`SOL`,name:`Solana`,src:yo},{symbol:`USDC`,name:`USD Coin`,src:L}],gs=[{address:`0x32…16`,points:810,volume:6400,deposits:2800},{address:`0x94…08`,points:580,volume:1250,deposits:3600},{address:`0x81…64`,points:450,volume:9200,deposits:1700}],_s=`data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3cdefs%3e%3cfilter%20x='-7.5%25'%20y='-6%25'%20width='115.5%25'%20height='117.2%25'%20filterUnits='objectBoundingBox'%20id='a'%3e%3cfeOffset%20dy='.5'%20in='SourceAlpha'%20result='shadowOffsetOuter1'/%3e%3cfeGaussianBlur%20stdDeviation='.5'%20in='shadowOffsetOuter1'%20result='shadowBlurOuter1'/%3e%3cfeColorMatrix%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.204257246%200'%20in='shadowBlurOuter1'/%3e%3c/filter%3e%3cpath%20d='M15.725%206.06c.479-.247%201.064.324.81.795-.149.384-.71.486-.996.193-.303-.28-.204-.836.186-.989zm-5.155.546c.291-.118.66.144.63.457.03.338-.39.588-.687.427-.393-.15-.348-.778.057-.884zm10.558.893c-.455-.054-.527-.758-.09-.9.34-.162.652.143.702.46-.072.27-.302.518-.612.44zm-9.385%201.265c.487-.303%201.181.148%201.106.705-.025.561-.783.887-1.211.507-.414-.298-.351-.982.105-1.212zm7.43.322c.217-.55%201.097-.568%201.344-.032.245.417-.056.934-.491%201.076-.577.106-1.124-.508-.853-1.044zm-4.069%201.013c-.005-.474.433-.826.89-.859.304.06.634.187.764.488.243.416.027.987-.41%201.178-.2.11-.438.069-.656.056-.333-.16-.614-.477-.588-.863zm-7.666.69c.445-.27%201.045.22.876.696-.092.411-.654.578-.975.316-.343-.246-.289-.837.1-1.013zm16.462-.002c.377-.288%201%20.043.954.511.026.427-.513.75-.887.53-.412-.183-.455-.807-.067-1.04zm-6.64.851c.622-.22%201.362.043%201.716.59.468.667.22%201.683-.507%202.066-.752.453-1.851.07-2.13-.758-.315-.74.145-1.666.92-1.898zm-3.653.073c.69-.32%201.619-.052%201.952.642.392.676.089%201.617-.612%201.966-.702.393-1.693.095-2.032-.63-.381-.702-.043-1.655.692-1.978zM9.95%2012.94c.053-.437.472-.722.895-.752a.98.98%200%2001.87.857c-.03.45-.383.888-.867.886-.533.045-1-.477-.898-.991zm10.802-.656c.547-.313%201.306.142%201.282.76.037.655-.803%201.116-1.347.732-.566-.32-.522-1.22.065-1.492zm-8.63%202.307c.638-.173%201.37.123%201.683.701.343.582.203%201.39-.33%201.818-.685.626-1.946.374-2.31-.48-.419-.783.09-1.833.956-2.04zm6.927-.003c.621-.175%201.351.06%201.685.617.442.637.231%201.588-.426%201.998-.69.477-1.756.227-2.136-.519-.46-.771.003-1.861.877-2.096zm-11.04.726c.552-.205%201.164.394.94.933-.136.49-.839.672-1.202.31-.425-.34-.268-1.095.262-1.243zm14.969.782a.836.836%200%2001.788-.874c.378.06.746.36.716.765.035.535-.62.898-1.084.647-.217-.109-.328-.328-.42-.538zM5.294%2015.58c.332-.143.743.14.667.503-.018.411-.635.57-.861.226-.2-.239-.08-.606.194-.73zm20.949-.009c.234-.163.61-.046.702.223.157.294-.131.696-.467.647-.472.042-.624-.665-.235-.87zm-12.317%201.973c.874-.223%201.814.494%201.82%201.38.056.895-.87%201.688-1.764%201.482-.692-.11-1.235-.766-1.212-1.453-.002-.658.502-1.27%201.156-1.409zm3.462-.001c.887-.244%201.855.486%201.841%201.392.047.878-.85%201.645-1.726%201.47-.825-.104-1.433-.995-1.203-1.783.116-.524.562-.95%201.088-1.08zm-6.676.545c.614-.103%201.19.57.941%201.144-.182.612-1.086.777-1.486.278-.468-.48-.118-1.356.545-1.422zm10.154.027c.548-.226%201.22.24%201.178.825.022.643-.808%201.087-1.343.711-.607-.337-.496-1.33.165-1.536zm2.838%202.8c-.214-.393.175-.914.62-.841.22-.004.375.167.516.311.029.233.078.511-.119.69-.267.333-.872.238-1.017-.16zm-16.268-.732c.415-.271%201.012.134.918.61-.05.423-.59.664-.945.424-.382-.217-.368-.836.027-1.034zm8.193.883c.543-.235%201.235.23%201.183.818.04.65-.815%201.1-1.346.71-.59-.335-.491-1.321.163-1.528zm-3.794.871c.462-.239%201.082.174%201.04.684.014.418-.4.774-.82.712-.347-.007-.573-.314-.685-.605.006-.317.139-.67.465-.79zm7.686.008c.476-.29%201.152.126%201.107.67.012.57-.752.934-1.195.56-.428-.293-.376-.997.088-1.23zm1.337%203.25c-.212-.314.037-.693.38-.765.277.055.57.26.511.574-.04.427-.674.557-.891.192zm-10.611-.273c.084-.25.288-.497.587-.432.435.03.564.676.183.875-.342.227-.74-.084-.77-.443zm5.12.287c.083-.37.568-.549.888-.353.212.09.274.322.328.52a8.822%208.822%200%2000-.08.31c-.131.152-.3.305-.518.3-.405.047-.771-.404-.619-.777z'%20id='b'/%3e%3c/defs%3e%3cg%20fill='none'%3e%3ccircle%20cx='16'%20cy='16'%20r='16'%20fill='%230D1E30'/%3e%3cuse%20fill='%23000'%20filter='url(%23a)'%20xlink:href='%23b'/%3e%3cuse%20fill='%23FFF'%20xlink:href='%23b'/%3e%3c/g%3e%3c/svg%3e`,vs=[`Create pool`,`Add liquidity`],ys=[`Account`,`Currency`,`Received`,`Sent`],bs=[{symbol:`ETH`,icon:R,fee:`0.05%`,tvl:824e3,apr:`4.81%`,volume:`$91,210`,weekly:`$638,880`,fees:`$319.44`},{symbol:`SOL`,icon:yo,fee:`0.30%`,tvl:391308,apr:`8.24%`,volume:`$27,102`,weekly:`$189,713`,fees:`$569.14`}],xs=[{symbol:`ETH`,name:`Ethereum`,icon:R,public:1,private:1.75,total:2.75,value:5500},{symbol:`USDC`,name:`USD Coin`,icon:L,public:125,private:325,total:450,value:450}],Ss={symbol:`Asset`,public:`Public`,private:`Private`,total:`Total`,value:`Value`},Cs=[{from:`SOL`,to:`USDCx`,price:`53.68`,sol:`2`,usdc:`107.36`,time:`1m ago`,mine:!1},{from:`USDCx`,to:`SOL`,price:`53.70`,sol:`0.5`,usdc:`26.85`,time:`4m ago`,mine:!0}];function ws({rows:e,personal:t=!1}){return k.jsxs(fi,{label:`SOL / USDCx trades`,className:`whitespace-nowrap tabular-nums`,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`col`,children:`Direction`}),(t?[`In`,`Out`,`Price`,`Remaining`,`Time`]:[`Price`,`SOL`,`USDCx`,`Time`]).map(e=>k.jsx(`th`,{scope:`col`,className:`text-end`,children:e},e))]})}),k.jsx(`tbody`,{children:e.map(({from:e,to:n,price:r,sol:i,usdc:a,time:o})=>k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:k.jsxs(`span`,{className:`inline-flex min-h-11 items-center gap-1.5 font-medium`,children:[e,k.jsx(me,{size:11,"aria-hidden":`true`,className:`text-sh-muted`}),k.jsx(`span`,{className:`sr-only`,children:`to`}),n]})}),t&&k.jsxs(k.Fragment,{children:[k.jsxs(`td`,{className:`text-end`,children:[e===`SOL`?i:a,` `,e]}),k.jsxs(`td`,{className:`text-end`,children:[n===`SOL`?i:a,` `,n]})]}),k.jsxs(`td`,{className:`text-end`,children:[r,` `,k.jsx(`span`,{className:`text-xs text-sh-muted`,children:`USDCx`})]}),t?k.jsx(`td`,{className:`text-end text-sh-muted`,children:`—`}):k.jsxs(k.Fragment,{children:[k.jsx(`td`,{className:`text-end`,children:i}),k.jsx(`td`,{className:`text-end`,children:a})]}),k.jsx(`td`,{className:`text-end`,children:o})]},o))})]})}var Ts=[{text:`Swapping ETH → USDCx`,tone:`progress`},{text:`Approve transaction in your wallet`,tone:`warning`},{text:`Received 25 USDCx`,tone:`success`}],Es=`import React from "react";
import { AssetButton, Dialog, SearchInput } from "../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const pickerAssets = [
  {
    symbol: "ETH",
    name: "Ethereum",
    icon: eth,
    balance: "12.345678",
    value: "$24,691.36",
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    icon: btc,
    balance: "0.75",
    value: "$60,000.00",
  },
  {
    symbol: "SOL",
    name: "Solana",
    icon: sol,
    balance: "42",
    value: "$8,400.00",
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    icon: usdc,
    balance: "42",
    value: "$42.00",
  },
];

export function TokenPicker({ symbol, onSelect }) {
  const asset = pickerAssets.find((item) => item.symbol === symbol);
  const [query, search] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const field = React.useRef(null);
  React.useEffect(() => {
    if (open) field.current.focus();
    else search("");
  }, [open]);
  const matches = pickerAssets.filter(({ symbol, name }) =>
    (symbol + " " + name).toLowerCase().includes(query.trim().toLowerCase()),
  );
  function choose(item) {
    onSelect(item.symbol);
    setOpen(false);
  }
  return (
    <>
      <AssetButton
        icon={asset && <img alt="" src={asset.icon} />}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {asset?.symbol ?? "Select asset"}
      </AssetButton>
      <Dialog open={open} onOpenChange={setOpen} title="Select Token">
        <SearchInput
          ref={field}
          aria-label="Search tokens"
          placeholder="Search by Name or Symbol"
          value={query}
          onValueChange={search}
        />
        {!query && (
          <div
            role="group"
            aria-label="Popular assets"
            className="flex flex-wrap gap-2 py-3"
          >
            {pickerAssets.map((item) => (
              <AssetButton
                key={item.symbol}
                icon={<img alt="" src={item.icon} />}
                showChevron={false}
                aria-pressed={item === asset}
                onClick={() => choose(item)}
              >
                {item.symbol}
              </AssetButton>
            ))}
          </div>
        )}
        {matches.length > 0 && (
          <h4 className="border-t border-sh-tint pt-4 pb-2 text-xs text-sh-muted">
            Your Tokens
          </h4>
        )}
        {matches.map((item) => (
          <button
            key={item.symbol}
            className="flex min-h-14 w-full cursor-pointer items-center gap-3 border-b border-sh-tint py-3.5 text-left transition-colors duration-400 last:border-b-0 hover:bg-sh-edge hover:duration-0"
            type="button"
            aria-pressed={item === asset}
            onClick={() => choose(item)}
          >
            <img src={item.icon} alt="" width="32" height="32" />
            <span className="flex-1 font-semibold">
              {item.symbol}
              <small className="block font-normal text-sh-muted">
                {item.name}
              </small>
            </span>
            <span className="text-right tabular-nums">
              {item.balance}
              <small className="block text-sh-muted">{item.value}</small>
            </span>
          </button>
        ))}
        {!matches.length && <p role="status">No tokens found.</p>}
      </Dialog>
    </>
  );
}
`,ec=[{name:`Stats`,group:`Data display`,element:`dl`,description:`Compare related values in a strip that adapts to the available width.`,props:[[`variant`,`"default" | "asset" | "compact"`,`"default"`,`Choose a summary strip, an asset breakdown or a borderless detail layout.`]],parts:[{name:`Stats.Item`,element:`div`,description:`Pairs a label with a value in the definition list.`,props:[[`icon`,`ReactNode`,`—`,`Artwork next to the label. Provide the full name in the label.`],[`description`,`ReactNode`,`—`,`Secondary value, unit or context below the main value.`],[`label`,`string`,`Required`,`Names the metric.`],[`value`,`ReactNode`,`Required`,`Displays a value, a formatted number or a placeholder.`],[`tone`,`"neutral" | "success" | "error"`,`"neutral"`,`Sets the value color. Include a sign or a label to convey its meaning.`],[`info`,`ReactNode`,`—`,`Adds a focusable information icon with a tooltip.`]]}],tip:`Use short labels. Pass values at the precision you need. Long numbers wrap to stay visible.`,keywords:`metrics summary statistics totals key figures balance dashboard values`}],tc=[{name:`Card`,group:`Display`,element:`div`,description:`Group related information and actions in a single surface.`,props:[],parts:[{name:`Card.Header`,element:`div`,description:`Groups a title, optional description and actions in a flexible header.`,props:[]},{name:`Card.Title`,element:`h2`,description:`Provides a semantic heading for the card.`,props:[[`level`,`1 | 2 | 3 | 4 | 5 | 6`,`2`,`Choose a heading level that fits the surrounding document.`]]},{name:`Card.Description`,element:`p`,description:`Adds supporting text beneath the title or inside the body.`,props:[]},{name:`Card.Body`,element:`div`,description:`Contains the main content. Adjacent bodies have a divider between them.`,props:[]},{name:`Card.Actions`,element:`div`,description:`Aligns a group of controls to the end of the header or footer and wraps them when space is limited.`,props:[]},{name:`Card.Footer`,element:`div`,description:`Separates a note or final actions from the body with a horizontal rule.`,props:[]}],tip:`Use Card alone for a padded surface. Place Header, Body and Footer directly inside Card when you need sections.`,keywords:`panel surface container header title description body actions footer layout`}],nc=[`size`,`"xs" | "sm" | "md" | "lg" | "xl"`,`"md"`,`Sets the icon size.`],rc=`{ symbol: string; src?: string }`,ic=[[`symbol`,`string`,`Required`,`Full asset ticker.`],[`src`,`string`,`—`,`Image URL. If absent or unavailable, the icon uses up to two letters from the symbol.`],nc,[`network`,rc,`—`,`Places a small network icon over the asset icon.`]],ac=[{name:`AssetIcon`,group:`Display`,element:`span`,description:`Identify an asset with a round icon and an optional network badge.`,props:ic,tip:`Use AssetLabel when readers need the full ticker beside the icon.`,keywords:`currency token logo symbol network image fallback`},{name:`IconStack`,group:`Display`,element:`span`,description:`Overlap round icons in a table row, a compact header or a larger feature.`,props:[[`children`,`ReactNode`,`Required`,`Supply individual images, SVG icons or AssetIcon elements in front-to-back order.`],[`variant`,`"row" | "header" | "feature" | "inline"`,`"row"`,`Row uses 28 px circles. Header and feature scale with the theme. Inline keeps each icon’s own size.`]],tip:`Use empty image alt text when a visible label names the same assets. Otherwise, name each icon.`,keywords:`stack icons group overlap pair market asset tokens image`},{name:`AssetPair`,group:`Display`,element:`span`,description:`Show two related assets with overlapping icons.`,props:[[`first`,rc,`Required`,`First asset, in front of the second.`],[`second`,rc,`Required`,`Second asset, behind the first.`],nc],tip:`Keep the icon order consistent with the pair name.`,keywords:`pair market pool assets token icons`},{name:`AssetLabel`,group:`Display`,element:`span`,description:`Show the full ticker beside an asset icon.`,props:ic,tip:`Add visible network names if users must distinguish two assets with the same ticker.`,keywords:`symbol currency ticker token logo network`},{name:`CopyButton`,group:`Actions`,element:`button`,description:`Copy text to the clipboard and announce success or failure.`,props:[[`value`,`string`,`Required`,`Exact text to copy.`],[`label`,`string`,`"Copy"`,`Accessible name for the button.`],[`onCopy`,`() => void`,`—`,`Runs after the clipboard write succeeds.`]],tip:`Use HTTPS or localhost for clipboard access. Name the item in the button label.`,keywords:`clipboard duplicate text copy icon`},{name:`Address`,group:`Display`,element:`span`,description:`Shorten a long identifier and let users copy the full value.`,props:[[`value`,`string`,`Required`,`Complete address or identifier.`],[`head`,`number`,`6`,`Positive integer for the number of characters to keep at the start.`],[`tail`,`number`,`4`,`Positive integer for the number of characters to keep at the end.`],[`copyable`,`boolean`,`true`,`Includes a button that copies the complete value.`]],tip:`Show the full address when users must verify each character.`,keywords:`identifier hash shorten truncate account copy`},{name:`FormattedNumber`,group:`Data display`,element:`span`,description:`Display exact base units with optional text before or after the number.`,props:[[`value`,`bigint | null | undefined`,`Required`,`Base units. A missing value displays an em dash.`],[`decimals`,`number`,`0`,`Number of decimal places in the base unit scale, from 0 to 255.`],[`prefix`,`string`,`—`,`Text before a known value.`],[`suffix`,`string`,`—`,`Text after a known value.`],[`loading`,`boolean`,`false`,`Shows a placeholder until the value is ready.`]],tip:`Pass a bigint to preserve every digit. Include spaces in the prefix or suffix where needed.`,keywords:`amount currency units bigint exact decimals balance skeleton`},{name:`TimeAgo`,group:`Data display`,element:`time`,description:`Show how long ago an event occurred or how soon it starts.`,props:[[`date`,`Date | number`,`Required`,`Date or Unix timestamp in milliseconds.`],[`locale`,`string`,`"en"`,`Language tag for the relative time.`]],tip:`Pass a stable timestamp. The component updates the relative time once per second.`,keywords:`relative date elapsed timestamp past future locale`},{name:`Countdown`,group:`Data display`,element:`time`,description:`Count down to a deadline in minutes and seconds.`,props:[[`until`,`Date | number`,`Required`,`Deadline as a Date or Unix timestamp in milliseconds.`],[`expired`,`ReactNode`,`"Expired"`,`Content to show at and after the deadline.`]],tip:`Store the deadline once. A new deadline on each render can restart the timer.`,keywords:`timer expiry deadline duration seconds minutes`},{name:`ListRow`,group:`Display`,element:`div`,description:`Align a title and description with optional content on either side.`,props:[[`children`,`ReactNode`,`Required`,`Main content of the row.`],[`description`,`ReactNode`,`—`,`Secondary text below the title.`],[`leading`,`ReactNode`,`—`,`Icon or content before the title.`],[`trailing`,`ReactNode`,`—`,`Value, status or action at the end of the row.`]],tip:`Wrap each row in a list item when the rows form a list.`,keywords:`item list layout metadata label action`},{name:`PageHeader`,group:`Display`,element:`header`,description:`Introduce a page with a title, a short description and optional actions.`,props:[[`title`,`string`,`Required`,`Page title in a level one heading.`],[`description`,`ReactNode`,`—`,`Context below the title.`],[`actions`,`ReactNode`,`—`,`Controls next to the title or below it on narrow screens.`]],tip:`Use one page title. Keep the most important action easy to find.`,keywords:`page title heading layout action toolbar`}],oc=[{name:`Heading`,group:`Typography`,element:`h2`,description:`Choose a heading level and a visual size independently.`,props:[[`level`,`1 | 2 | 3 | 4 | 5 | 6`,`2`,`Selects the HTML heading from h1 through h6.`],[`size`,`"sm" | "md" | "lg" | "title"`,`"md"`,`Selects the visual scale. The title size stays at 22 pixels.`]],tip:`Choose the level from the document outline. Use the size to change emphasis without skipping a level.`,keywords:`title headline heading hierarchy h1 h2 h3 section`},{name:`Text`,group:`Typography`,element:`span`,description:`Set the rhythm and emphasis of paragraphs, notes and labels.`,props:[[`as`,`"span" | "p" | "small"`,`"span"`,`Selects an inline element, a paragraph or a side note.`],[`variant`,`"body" | "note" | "caption" | "control" | "label"`,`"body"`,`Sets the font size, weight and line height.`],[`muted`,`boolean`,`false`,`Uses the secondary text color for the active theme.`]],tip:`Use a native label to name a form control. The label variant only changes the appearance.`,keywords:`body paragraph caption note label inline prose muted small`},{name:`DataText`,group:`Typography`,element:`span`,description:`Align digits and emphasize values without changing their precision.`,props:[[`variant`,`"value" | "compact" | "strong" | "metric" | "amount"`,`"value"`,`Metric and amount use a monospace font. All variants request equal-width digits.`]],tip:`Pass the exact text to display. Set --sh-mono on the theme to use a custom monospace font.`,keywords:`numeric tabular digits amount number monospace metric data`}],sc=[{name:`Table`,group:`Data display`,element:`table`,description:`Show rows in a table with a choice of horizontal scroll or a two-column grid on phones.`,props:[[`label`,`string`,`Required`,`Names the table and its scroll region for assistive technology.`],[`compact`,`boolean`,`false`,`Reduces cell padding for dense data.`],[`mobileLayout`,`"scroll" | "grid"`,`"scroll"`,`Below 800 px, grid pairs values with their data-label attributes. Sort buttons stay above the rows.`]],tip:`Use scope on header cells. Set a minimum table width to keep a wide row intact.`,keywords:`grid data rows horizontal overflow compact responsive scroll dropdown actions mobile`},{name:`SortHeader`,group:`Data display`,element:`th`,description:`Let users sort a column with a button in its header.`,props:[[`children`,`ReactNode`,`Required`,`Column label inside the button.`],[`direction`,`"ascending" | "descending"`,`—`,`Current order. Omit this prop for an inactive column.`],[`onSort`,`(next: "ascending" | "descending") => void`,`Required`,`Receives the next direction. The first request uses ascending order.`],[`disabled`,`boolean`,`false`,`Prevents changes to the sort order.`]],tip:`Sort the data in the parent. Set direction on the active column only.`,keywords:`table sort order ascending descending column header`},{name:`Pagination`,group:`Data display`,element:`nav`,description:`Jump to either end of a list or move one page at a time.`,props:[[`page`,`number`,`Required`,`Current page number. Start at 1.`],[`pageCount`,`number`,`—`,`Total pages. Use this or hasNext. One page hides the controls.`],[`hasNext`,`boolean`,`—`,`For cursor navigation, omit pageCount and pass whether another page exists.`],[`onPageChange`,`(page: number) => void`,`Required`,`Receives the requested page number.`],[`label`,`string`,`"Pagination"`,`Names the navigation landmark.`],[`disabled`,`boolean`,`false`,`Locks all buttons without changing the current page.`]],tip:`Reset the page when filters change. For an empty result, show a message and omit Pagination.`,keywords:`pager table rows limit previous next navigation`}],cc=[`trigger`,`ReactNode`,`Required`,`The content of the button that opens the panel. Use text or a labelled icon.`],lc=[{name:`Dialog`,group:`Overlays`,element:`dialog`,description:`Ask for a decision in a centered dialog. On small screens, you can use a sheet or the full screen.`,props:[[`open`,`boolean`,`Required`,`Set this to true to show the dialog.`],[`onOpenChange`,`(open: boolean) => void`,`Required`,`Receives false when the user closes the dialog.`],[`title`,`string`,`Required`,`Sets the visible heading and accessible name.`],[`variant`,`"modal" | "sheet" | "fullscreen"`,`"modal"`,`Below 800px, sheet opens at the bottom and fullscreen fills the viewport. At 800px and above, all variants open in the center.`],[`children`,`ReactNode`,`Required`,`The content below the title and close button.`]],parts:[{name:`Dialog.Body`,element:`div`,description:`Groups the content below the built-in title and close button.`,props:[]},{name:`Dialog.Footer`,element:`div`,description:`Aligns actions at the end of the dialog and wraps them on small screens.`,props:[]}],tip:`Use a button to open the dialog. The browser returns focus to that button when the dialog closes.`,keywords:`modal bottom sheet drawer fullscreen confirmation escape`},{name:`Tooltip`,group:`Overlays`,description:`Show a short explanation when someone hovers, focuses or taps a control.`,props:[[`label`,`ReactNode`,`Required`,`The explanation inside the tooltip.`],[`children`,`ReactElement`,`Required`,`One focusable element that accepts events and aria-describedby.`]],tip:`Supply the trigger as a child. Give an icon button an accessible name. Use Popover for links or controls.`,keywords:`help hint hover focus keyboard`},{name:`Popover`,group:`Overlays`,element:`button`,description:`Open a small panel near its trigger without interrupting the page.`,props:[cc,[`children`,`ReactNode`,`Required`,`The content of the panel. It can include links and controls.`]],tip:`Press Escape or click outside the panel to close it. Pass the trigger content without a nested button.`,keywords:`floating panel details dropdown disclosure`},{name:`Dropdown`,group:`Overlays`,element:`button`,description:`Let the user choose an action from a list.`,props:[cc,[`items`,`readonly { label: string; onSelect: () => void; disabled?: boolean }[]`,`Required`,`Provide a unique label and a callback for each action. The menu skips disabled actions.`]],tip:`Use the arrow keys to move between actions. Press Enter to select an action or Escape to close the menu.`,keywords:`dropdown actions list options keyboard`},{name:`Toast`,group:`Overlays`,element:`div`,description:`Report a result without moving focus away from the current task.`,props:[[`children`,`ReactNode`,`Required`,`The message to display.`],[`tone`,`"neutral" | "progress" | "success" | "warning" | "error"`,`"neutral"`,`Selects a status icon. Errors use an alert. Other messages use a status.`],[`action`,`ReactNode`,`—`,`Primary action, such as Retry or View. Supply a button or link.`],[`details`,`ReactNode`,`—`,`Secondary action for more information.`],[`duration`,`number`,`—`,`Time in milliseconds before automatic dismissal. Requires onDismiss. Omit for a persistent message.`],[`onDismiss`,`() => void`,`—`,`Adds a dismiss button. Remove the toast in this callback.`]],parts:[{name:`Toast.Stack`,element:`div`,description:`Show the last message above the others. Users can expand the stack and dismiss individual messages.`,props:[[`children`,`ReactNode`,`Required`,`Direct Toast children in chronological order. Give each message a stable key.`]]}],tip:`Keep progress and errors visible until the user dismisses them. Set duration to 5000 for a brief success message.`,keywords:`notice notification status alert success warning error progress retry stack timer claim`}],uc=[[`value`,`string`,`Required`,`Current text, including an empty string.`],[`onValueChange`,`(value: string) => void`,`Required`,`Receives the next text after an edit.`]],dc=[[`children`,`ReactNode`,`Required`,`Label beside the control.`]],fc=[{name:`Field`,group:`Inputs`,element:`input`,description:`Pair a text input with a label, instructions and an error message.`,props:[[`label`,`ReactNode`,`Required`,`Visible label for the input.`],[`hint`,`ReactNode`,`—`,`Instructions below the input.`],[`error`,`ReactNode`,`—`,`Marks the input invalid and announces the message.`],[`leading`,`ReactNode`,`—`,`Content before the input.`],[`trailing`,`ReactNode`,`—`,`Content after the input.`]],tip:`Use hint for a rule and error for the action that corrects a mistake.`,keywords:`text input prefix suffix help validation accessory`},{name:`SearchInput`,group:`Inputs`,element:`input`,description:`Enter a query or clear it with a button that returns focus to the input.`,props:[...uc,[`clearLabel`,`string`,`"Clear search"`,`Accessible name for the clear button.`]],tip:`Provide an accessible name with aria-label or an external label.`,keywords:`query filter results searchbox clear`},{name:`Select`,group:`Inputs`,element:`select`,description:`Choose one option from a native menu.`,props:[],tip:`Give each option a stable value. Use a label to name the menu.`,keywords:`dropdown native picker options`},{name:`NumericInput`,group:`Inputs`,element:`input`,description:`Enter an unsigned decimal as text without loss of precision or trailing zeros.`,props:[...uc,[`precision`,`number`,`Unlimited`,`Maximum digits after the decimal point. Set zero for integers.`]],tip:`A comma becomes a decimal point. Validate incomplete values such as a single point before submit.`,keywords:`number decimal precision integer digits`},{name:`Checkbox`,group:`Inputs`,element:`input`,description:`Let users select independent options in a form.`,props:dc,tip:`Use a fieldset and legend to group related choices.`,keywords:`check mark choice multiple consent`},{name:`Switch`,group:`Inputs`,element:`input`,description:`Turn a setting on or off with immediate effect.`,props:dc,tip:`Keep the label stable when the state changes.`,keywords:`toggle preference theme boolean`},{name:`ThemeSwitch`,group:`Inputs`,element:`button`,description:`Switch between light and dark themes with a single button.`,props:[[`size`,`"sm" | "md"`,`"md"`,`Use sm for compact menu rows and md for the header.`],[`mode`,`"light" | "dark"`,`Required`,`Current theme. The selected icon marks this mode.`],[`onModeChange`,`(mode: "light" | "dark") => void`,`Required`,`Receives the next mode when the user activates the button.`]],tip:`Pass the same mode to Theme and ThemeSwitch. The button label names the next theme.`,keywords:`appearance color scheme light dark toggle sun moon`},{name:`Chip`,group:`Inputs`,element:`button`,description:`Toggle a filter or tag with a compact button.`,props:[[`pressed`,`boolean`,`Required`,`Whether the user has selected the chip.`],[`onPressedChange`,`(pressed: boolean) => void`,`Required`,`Receives the next state on activation.`]],tip:`Use separate chips for filters that can apply together.`,keywords:`toggle tag filter pill pressed`}],pc=[[`summary`,`ReactNode`,`Required`,`The label that opens or closes the content.`],[`variant`,`"default" | "details" | "inline" | "inset" | "receipt" | "question"`,`"default"`,`Choose a full row, an end action, a compact label, an inset panel, a receipt or a question.`],[`meta`,`ReactNode`,`—`,`Optional value or timestamp beside the summary.`],[`children`,`ReactNode`,`—`,`Content that appears when the row opens.`]],mc=[{name:`Tabs`,group:`Navigation`,element:`div`,description:`Switch between panels with default, underline or plain tabs. Each panel keeps its local state.`,props:[[`label`,`string`,`Required`,`Accessible name for the tab list.`],[`variant`,`"default" | "underline" | "plain"`,`"default"`,`Use underline for a compact panel header or plain for larger labels without a divider.`],[`items`,`{ value: string, label: string, content: ReactNode, disabled?: boolean }[]`,`Required`,`Give each tab a unique value. Keep at least one tab enabled.`],[`value`,`string`,`Required`,`Current tab value. If unavailable, the first enabled tab appears.`],[`onChange`,`(value: string) => void`,`Required`,`Receives the selected tab value.`]],tip:`Use the arrow keys to switch panels. Home and End select the first and last available tabs.`,keywords:`tabs tablist tab panel switch keyboard underline plain activity history`},{name:`Disclosure`,group:`Navigation`,element:`details`,description:`Expand a summary to reveal more detail with the native details element.`,props:pc,tip:`Press Enter or Space to toggle the summary. The panel expands and fades. Reduced motion removes both effects.`,keywords:`disclosure accordion collapse expandable summary details receipt advanced`},{name:`Accordion`,group:`Navigation`,element:`div`,description:`Group related questions or review details. Open one section at a time or keep several open.`,props:[[`multiple`,`boolean`,`false`,`Allow several sections to stay open.`],[`children`,`ReactNode`,`Required`,`Add a Disclosure for each section. Set open on a section to show it initially.`]],parts:[{name:`Disclosure`,element:`details`,description:`Each row has its own summary and content.`,props:pc}],tip:`Use multiple for independent questions. The default group closes the previous section when you open another.`,keywords:`accordion disclosure FAQ progressive collapse expandable questions receipt`},{name:`ExternalLink`,group:`Navigation`,element:`a`,description:`Open an external destination in a new tab with a visible arrow.`,props:[[`href`,`string | null`,`Required`,`Destination URL. A null or empty value renders plain text without an arrow.`],[`children`,`ReactNode`,`—`,`Descriptive link text.`]],tip:`Use a trusted URL. Keep the destination clear from the link text alone.`,keywords:`external link anchor href new tab arrow`}],hc=[`tone`,`"neutral" | "success" | "warning" | "error"`,`"neutral"`,`Sets the status color.`],gc=[`action`,`ReactNode`,`—`,`Adds a control for the next action.`],_c=[{name:`Alert`,group:`Feedback`,description:`Explain a result or a problem where the user can act on it.`,element:`div`,props:[[`title`,`string`,`—`,`Adds a heading above the message.`],[`children`,`ReactNode`,`Required`,`Explains what happened and what the user can do.`],hc,gc],tip:`Use the error tone for urgent problems. The other tones announce updates politely.`,keywords:`warning status error notice inline retry`},{name:`NonIdealState`,group:`Feedback`,description:`Explain why content is absent and give the user a way forward.`,element:`section`,props:[[`title`,`string`,`Required`,`Names the state in a visible heading.`],[`description`,`ReactNode`,`—`,`Explains why the content is absent or how to proceed.`],[`icon`,`ReactNode`,`—`,`Adds a decorative icon above the title.`],gc,[`label`,`string`,`—`,`Adds a short context label above the title.`],[`variant`,`"default" | "card" | "compact"`,`"default"`,`Centers the content by default. Use card for a separate panel or compact for a small area.`],[`role`,`"status" | "alert"`,`"status"`,`Use alert to announce an urgent error immediately.`]],tip:`Distinguish an empty result from a failed request. Offer a retry action when the request fails. The icon examples use lucide-react.`,keywords:`empty state no matches search results unavailable retry permission access error no data`},{name:`Spinner`,group:`Feedback`,description:`Indicate that a task has started when its duration is unknown.`,element:`span`,props:[[`label`,`string`,`"Loading"`,`Names the task for assistive technology.`],[`size`,`"sm" | "md" | "lg"`,`"md"`,`Sets the diameter of the spinner.`]],tip:`Name the task in the label. The spinner stays still when the user requests reduced motion.`,keywords:`loading busy wait indeterminate`},{name:`Progress`,group:`Feedback`,description:`Show task progress as a bar or a ring.`,element:`progress`,props:[[`label`,`string`,`Required`,`Gives the progress indicator an accessible name.`],[`value`,`number`,`—`,`The amount complete. Omit this prop when progress is unknown.`],[`max`,`number`,`100`,`The total amount of work. Use a positive number.`],[`variant`,`"bar" | "ring"`,`"bar"`,`Selects a native progress bar or an SVG ring.`]],tip:`Use the same units for value and max. Show a visible count if users need exact numbers.`,keywords:`percent completion loading ring bar steps`},{name:`StatusDot`,group:`Feedback`,description:`Pair a small color indicator with a visible status.`,element:`span`,props:[[`label`,`string`,`Required`,`Names the status beside the dot.`],hc],tip:`Use a label that describes the state without the color.`,keywords:`connected wallet transaction confirmed status network dot`},{name:`StepList`,group:`Feedback`,description:`Show completed, current, and future steps in order.`,element:`ol`,props:[[`steps`,`readonly { label: string; status: "complete" | "current" | "upcoming" | "error"; detail?: ReactNode }[]`,`Required`,`Give each step a unique label. Set at most one step to current.`]],tip:`Keep completed steps visible if a later step fails. Use detail to offer a retry action.`,keywords:`sequence timeline checklist stages retry progress`}],vc=[`type`,`"button" | "submit" | "reset"`,`"button"`,`Controls what happens when the user activates the button in a form.`],yc=[[`variant`,`"primary" | "secondary" | "ghost" | "accent" | "danger"`,`"primary"`,`Sets the visual emphasis of the action.`],[`size`,`"sm" | "md" | "lg" | "xl"`,`"lg"`,`Sets the control size. Small controls expand on touch screens.`],vc],bc=Object.assign({"./examples/Accordion/01-Multiple-open.jsx":function(){return k.jsxs(ca,{multiple:!0,className:`max-w-sm`,children:[k.jsx(la,{variant:`question`,open:!0,summary:`Why is a claim pending?`,children:`Your swap has finished. You can now claim the tokens in your wallet.`}),k.jsx(la,{variant:`question`,summary:`Which tokens can I claim?`,children:`You receive the tokens you bought and any unused part of the amount you paid.`}),k.jsx(la,{variant:`question`,summary:`How do I claim my tokens?`,children:`Select Claim, then approve the transfer in your wallet.`}),k.jsx(la,{variant:`question`,summary:`What does the network show?`,children:`A private transfer can hide your address while the token amounts stay public.`})]})},"./examples/Accordion/02-Confirmation-dialog.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(k.Fragment,{children:[k.jsx(j,{onClick:()=>t(!0),children:`Review transfer`}),k.jsxs(N,{title:`Review transfer`,open:e,onOpenChange:t,children:[k.jsxs(N.Body,{children:[k.jsx(`p`,{className:`text-2xl tabular-nums`,children:`125.00 USDC`}),k.jsxs(ca,{multiple:!0,children:[k.jsx(la,{variant:`receipt`,summary:`Transfer details`,meta:`10:25 UTC`,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums [&>dd]:text-right`,children:[k.jsx(`dt`,{children:`You receive`}),k.jsx(`dd`,{children:`124.98 USDC`}),k.jsx(`dt`,{children:`Network fee`}),k.jsx(`dd`,{children:`0.02 USDC`})]})}),k.jsx(la,{variant:`receipt`,summary:`Original swap`,meta:`10:20 UTC`,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums [&>dd]:text-right`,children:[k.jsx(`dt`,{children:`Sold`}),k.jsx(`dd`,{children:`0.05 ETH`}),k.jsx(`dt`,{children:`Bought`}),k.jsx(`dd`,{children:`125 USDC`}),k.jsx(`dt`,{children:`Confirmed`}),k.jsx(`dd`,{children:`5 min ago`})]})})]})]}),k.jsx(N.Footer,{children:k.jsx(j,{onClick:()=>t(!1),children:`Done`})})]})]})},"./examples/Accordion/03-Account-breakdown.jsx":function(){return k.jsxs(ca,{className:`grid max-w-sm gap-2`,children:[k.jsx(la,{variant:`inset`,summary:`USDC balance`,meta:`1,250 USDC`,open:!0,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums`,children:[k.jsx(`dt`,{children:`Private`}),k.jsx(`dd`,{children:`1,000 USDC`}),k.jsx(`dt`,{children:`Public`}),k.jsx(`dd`,{children:`250 USDC`})]})}),k.jsx(la,{variant:`inset`,summary:`SOL balance`,meta:`60 SOL`,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums`,children:[k.jsx(`dt`,{children:`Private`}),k.jsx(`dd`,{children:`45 SOL`}),k.jsx(`dt`,{children:`Public`}),k.jsx(`dd`,{children:`15 SOL`})]})})]})},"./examples/Accordion.jsx":function(){return k.jsxs(ca,{className:`max-w-sm`,children:[k.jsx(la,{variant:`question`,summary:`What is a liquidity position?`,children:`A position tracks the assets you supply to a pool and the fees you earn.`}),k.jsx(la,{variant:`question`,summary:`When do I earn fees?`,children:`You earn a share of the fees on swaps while the price stays in your range.`})]})},"./examples/Address/01-Custom-lengths.jsx":function(){return k.jsx(Ti,{value:`0x1234567890abcdef1234567890abcdef12345678`,head:10,tail:8})},"./examples/Address/02-Read-only-list.jsx":function(){return k.jsx(`ul`,{className:`grid gap-3 text-sm`,children:[`0x1234567890abcdef1234567890abcdef12345678`,`0xabcdef1234567890abcdef1234567890abcdef12`].map(e=>k.jsx(`li`,{children:k.jsx(Ti,{value:e,head:10,tail:6,copyable:!1})},e))})},"./examples/Address/03-Verify-full-value.jsx":function(){return k.jsxs(`div`,{className:`grid w-full max-w-80 gap-2 text-sm`,children:[k.jsxs(`div`,{className:`grid min-w-0 gap-2 rounded-xl border border-[var(--sh-edge)] bg-[var(--sh-panel)] p-3`,children:[k.jsx(`span`,{className:`text-xs text-[var(--sh-muted)]`,children:`Withdrawal Address`}),k.jsx(Ti,{value:`0x1234567890abcdef1234567890abcdef12345678`,head:42})]}),k.jsx(va,{children:`I understand that withdrawals go to this address`})]})},"./examples/Address.jsx":function(){return k.jsx(Ti,{value:`0x1234567890abcdef1234567890abcdef12345678`})},"./examples/Alert/01-Alert-tones.jsx":function(){return k.jsxs(`div`,{className:`grid w-full max-w-sm gap-2`,children:[k.jsx(Sa,{tone:`success`,children:`Transfer confirmed.`}),k.jsx(Sa,{tone:`warning`,children:`The quote expires in 15 seconds.`}),k.jsx(Sa,{tone:`error`,children:`Not enough ETH for the network fee.`})]})},"./examples/Alert/02-Retry-an-action.jsx":function(){let[e,t]=C.useState(!1);return e?k.jsx(Sa,{tone:`success`,children:`Balances updated.`}):k.jsx(Sa,{tone:`error`,action:k.jsx(`button`,{type:`button`,className:`cursor-pointer text-sh-strong underline underline-offset-4`,onClick:()=>t(!0),children:`Retry`}),children:k.jsx(`span`,{className:`text-sh-label`,children:`Your balances could not be read.`})})},"./examples/Alert/03-Dismiss-a-notice.jsx":function(){let[e,t]=C.useState(!0);return e?k.jsx(Sa,{action:k.jsx(ii,{"aria-label":`Dismiss notice`,variant:`ghost`,onClick:()=>t(!1),children:k.jsx(Cr,{size:16,"aria-hidden":`true`})}),children:`Keep your wallet open until you approve the request.`}):k.jsx(j,{variant:`secondary`,onClick:()=>t(!0),children:`Show tip`})},"./examples/Alert.jsx":function(){return k.jsx(Sa,{tone:`error`,children:k.jsxs(`span`,{className:`flex items-start gap-3 text-sh-label`,children:[k.jsx(_r,{size:16,className:`mt-0.5 shrink-0 text-sh-error`,"aria-hidden":`true`}),`This list is incomplete. The wallet could not read two positions.`]})})},"./examples/AmountInput/01-Asset-selector.jsx":function(){let[e,t]=C.useState(``);return k.jsx(`div`,{className:`w-full max-w-96`,children:k.jsx(uo,{label:`Amount`,precision:8,asset:k.jsx(xo,{symbol:e,onSelect:t})})})},"./examples/AmountInput/02-Balance-presets.jsx":function(){let[e,t]=C.useState(``);return k.jsx(`div`,{className:`w-full max-w-96`,children:k.jsx(uo,{variant:`centered`,label:`Sell amount`,asset:`USDC`,hint:k.jsxs(k.Fragment,{children:[k.jsx(sr,{size:12,"aria-hidden":`true`}),`125 USDC available`]}),groupDigits:!0,precision:6,value:e,onChange:e=>t(e.target.value),presets:k.jsx(so,{onSelect:e=>t(ui(125000000n*BigInt(e)/100n,6))})})})},"./examples/AmountInput/03-Decimal-precision.jsx":function(){let[e,t]=C.useState(`4.12`);return k.jsx(`div`,{className:`w-full max-w-96`,children:k.jsx(uo,{label:`Price`,variant:`fixed`,asset:`USDC`,icon:k.jsx(P,{symbol:`USDC`,src:L,size:`sm`}),precision:2,value:e,onChange:e=>t(e.target.value),hint:`USDC per SOL · 2 decimal places`})})},"./examples/AmountInput/04-Read-only-amount.jsx":function(){let[e,t]=C.useState(`BTC`);return k.jsx(`div`,{className:`w-full max-w-[400px]`,children:k.jsx(uo,{label:`To`,variant:`output`,groupDigits:!0,precision:8,readOnly:!0,value:Co[e],onFocus:e=>e.target.select(),hint:`$5,000.00`,balance:k.jsx(po,{tooltip:`Private balance`,icon:k.jsx(sr,{size:12,"aria-hidden":`true`}),children:So[e]}),asset:k.jsx(xo,{symbol:e,onSelect:t})})})},"./examples/AmountInput/05-Disabled-amount.jsx":function(){let[e,t]=C.useState(!0),[n,r]=C.useState(`250`);return k.jsxs(`div`,{className:`grid w-full max-w-96 gap-3`,children:[k.jsx(ba,{className:`h-11`,pressed:e,onPressedChange:t,children:`Full Range`}),k.jsx(uo,{label:`Min Price`,variant:`fixed`,asset:`USDC`,icon:k.jsx(P,{symbol:`USDC`,src:L,size:`sm`}),precision:2,disabled:e,value:e?`0`:n,onChange:e=>r(e.target.value),hint:`USDC per SOL`})]})},"./examples/AmountInput/06-Paired-amounts.jsx":function(){let[e,t]=C.useState(wo.slice(0,2)),[n,r]=C.useState(null);function i(n,r){t(e.map((e,t)=>t===n?r:e))}return k.jsxs(k.Fragment,{children:[k.jsx(fo,{className:`max-w-[400px]`,join:`reverse`,onReverse:()=>t([e[1],e[0]]),children:e.map((e,t)=>k.jsx(uo,{label:t===0?`From`:`To`,variant:t===0?`default`:`output`,groupDigits:!0,precision:6,value:e.amount,onChange:n=>i(t,{...e,amount:n.target.value}),asset:k.jsx(li,{icon:k.jsx(`img`,{src:e.icon,alt:``}),"aria-haspopup":`dialog`,onClick:()=>r(t),children:e.symbol}),balance:k.jsx(po,{tooltip:`Private balance`,icon:k.jsx(sr,{size:12,"aria-hidden":`true`}),"aria-label":t===0?`Use maximum ${e.symbol} balance`:void 0,onClick:t===0?()=>i(t,{...e,amount:e.balance}):void 0,children:e.balance}),hint:wo.some(t=>t.symbol===e.symbol&&t.amount===e.amount)?`$2,500.00`:``},t))}),k.jsx(N,{title:`Select asset`,open:n!==null,onOpenChange:e=>!e&&r(null),children:k.jsx(`div`,{className:`grid gap-2`,children:wo.map(t=>k.jsxs(j,{variant:`secondary`,disabled:n!==null&&t.symbol===e[1-n].symbol,onClick:()=>{i(n,t),r(null)},children:[k.jsx(`img`,{src:t.icon,width:`24`,height:`24`,alt:``}),t.symbol]},t.symbol))})})]})},"./examples/AmountInput/07-Fixed-asset.jsx":function(){let[e,t]=C.useState(``);return k.jsx(`div`,{className:`w-full max-w-96`,children:k.jsx(uo,{variant:`fixed`,label:`USDC amount`,asset:`USDC`,icon:k.jsx(P,{symbol:`USDC`,src:L,size:`sm`}),groupDigits:!0,precision:6,value:e,onChange:e=>t(e.target.value),balance:k.jsx(po,{icon:k.jsx(sr,{size:10,"aria-hidden":`true`}),"aria-label":`Use maximum USDC balance`,tooltip:`Use all available USDC`,onClick:()=>t(`1250.05`),children:`1,250.05`})})})},"./examples/AmountInput/08-Paired-deposits.jsx":function(){let[e,t]=C.useState(`1.25`),[n,r]=C.useState(`75`),i=BigInt(n.split(`.`)[0])<100n;return k.jsx(`div`,{className:`w-full max-w-96`,children:k.jsxs(fo,{join:`plus`,children:[k.jsx(uo,{variant:`fixed`,label:`ETH deposit`,asset:`ETH`,balance:k.jsx(po,{icon:k.jsx(sr,{size:10,"aria-hidden":`true`}),"aria-label":`Use maximum ETH balance`,tooltip:`Private balance`,onClick:()=>t(`2.50`),children:`2.50`}),icon:k.jsx(P,{symbol:`ETH`,src:R,size:`sm`}),groupDigits:!0,precision:6,value:e,onChange:e=>t(e.target.value),hint:k.jsx(`span`,{className:`sr-only`,children:`Available 2.50 ETH`})}),k.jsx(uo,{variant:`fixed`,label:`USDC deposit`,asset:`USDC`,balance:k.jsx(po,{icon:k.jsx(sr,{size:10,"aria-hidden":`true`}),"aria-label":`Use maximum USDC balance`,tooltip:`Private balance`,onClick:()=>r(`125`),children:`125`}),icon:k.jsx(P,{symbol:`USDC`,src:L,size:`sm`}),groupDigits:!0,precision:6,value:n,onChange:e=>r(e.target.value),"aria-invalid":i,hint:i?`Minimum 100 USDC`:`Minimum met`})]})})},"./examples/AmountInput/09-Centered-amount.jsx":function(){let[e,t]=C.useState(`2.5`);return k.jsx(`div`,{className:`w-full max-w-96`,children:k.jsx(uo,{variant:`centered`,label:`You are selling`,asset:`ETH`,hint:k.jsxs(k.Fragment,{children:[k.jsx(sr,{size:12,"aria-hidden":`true`}),`10 ETH available`]}),groupDigits:!0,precision:6,value:e,onChange:e=>t(e.target.value),presets:k.jsx(so,{onSelect:e=>t(ui(10000000n*BigInt(e)/100n,6))})})})},"./examples/AmountInput/10-Amount-with-total.jsx":function(){let[e,t]=C.useState(`buy`),[n,r]=C.useState(`2.5`),[i,a]=C.useState(`1250`),o=e===`buy`;return k.jsxs(`div`,{className:`grid w-full max-w-96 gap-3`,children:[k.jsx(si,{label:`Side`,value:e,onChange:t,options:[{value:`buy`,label:`Buy`},{value:`sell`,label:`Sell`}]}),k.jsx(uo,{variant:`centered`,label:o?`You are buying`:`You are selling`,asset:`ETH`,tone:o?`success`:`default`,active:!o,groupDigits:!0,precision:6,value:n,onChange:e=>r(e.target.value),presets:k.jsx(so,{onSelect:e=>r(ui(10000000n*BigInt(e)/100n,6))})}),k.jsx(uo,{variant:`total`,label:o?`You pay`:`You receive`,asset:`USDC`,icon:k.jsx(P,{symbol:`USDC`,src:L}),tone:o?`default`:`success`,active:o,groupDigits:!0,precision:6,value:i,onChange:e=>a(e.target.value),presets:k.jsx(so,{onSelect:e=>a(ui(5000000000n*BigInt(e)/100n,6))})})]})},"./examples/AmountInput.jsx":function(){let[e,t]=C.useState(`1.25`),[n,r]=C.useState(`ETH`);return k.jsx(`div`,{className:`w-full max-w-[400px]`,children:k.jsx(uo,{label:`Amount`,value:e,onChange:e=>t(e.target.value),precision:8,groupDigits:!0,balance:k.jsx(po,{icon:k.jsx(sr,{size:12,"aria-hidden":`true`}),"aria-label":`Use maximum `+n+` balance`,tooltip:`Available balance`,onClick:()=>t(To[n]),children:To[n]}),hint:e===`1.25`&&n===`ETH`?`$2,500.00`:``,asset:k.jsx(xo,{symbol:n,onSelect:e=>{e!==n&&t(``),r(e)}})})})},"./examples/AssetButton/00-With-a-picker.jsx":function(){let[e,t]=C.useState(`ETH`);return k.jsx(xo,{symbol:e,onSelect:t})},"./examples/AssetButton/01-Empty-selection.jsx":function(){let[e,t]=C.useState(``),[n,r]=C.useState(!1);return k.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[k.jsx(li,{icon:e?k.jsx(`img`,{alt:``,src:Eo[e]}):null,"aria-haspopup":`dialog`,onClick:()=>r(!0),children:e||`Select token`}),k.jsx(N,{title:`Select Token`,open:n,onOpenChange:r,children:k.jsx(`div`,{className:`flex flex-wrap justify-center gap-2`,children:Object.keys(Eo).map(e=>k.jsx(li,{showChevron:!1,icon:k.jsx(`img`,{alt:``,src:Eo[e]}),onClick:()=>{t(e),r(!1)},children:e},e))})})]})},"./examples/AssetButton/02-Disabled-asset.jsx":function(){return k.jsxs(`div`,{className:`grid justify-items-center gap-2`,children:[k.jsx(li,{disabled:!0,icon:k.jsx(`img`,{alt:``,src:L}),children:`USDC`}),k.jsx(`span`,{className:`text-sm text-[var(--sh-muted)]`,children:`Unavailable on this network`})]})},"./examples/AssetButton/03-Asset-initials.jsx":function(){let[e,t]=C.useState(`ALP`),[n,r]=C.useState(!1);return k.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[k.jsx(li,{icon:k.jsx(P,{symbol:e}),"aria-haspopup":`dialog`,onClick:()=>r(!0),children:e}),k.jsx(N,{title:`Select Token`,open:n,onOpenChange:r,children:k.jsx(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[`ALP`,`BRV`,`CRN`].map(n=>k.jsx(li,{showChevron:!1,icon:k.jsx(P,{symbol:n}),"aria-pressed":n===e,onClick:()=>{t(n),r(!1)},children:n},n))})})]})},"./examples/AssetButton.jsx":function(){let[e,t]=C.useState(`ETH`);return k.jsxs(`div`,{className:`grid justify-items-center gap-4`,children:[k.jsx(`div`,{role:`group`,"aria-label":`Quick selection`,className:`flex flex-wrap justify-center gap-2`,children:Object.entries(es).map(([n,r])=>k.jsx(li,{icon:k.jsx(`img`,{alt:``,src:r}),showChevron:!1,"aria-pressed":e===n,onClick:()=>t(n),children:n},n))}),k.jsxs(`output`,{className:`text-sm text-[var(--sh-muted)]`,children:[`Selected asset: `,e]})]})},"./examples/AssetIcon/01-Icon-sizes.jsx":function(){return k.jsx(`div`,{className:`flex flex-wrap items-center justify-center gap-4`,children:[`xs`,`sm`,`md`,`lg`,`xl`].map(e=>k.jsxs(`div`,{className:`grid justify-items-center gap-2`,children:[k.jsx(P,{symbol:`BTC`,src:vo,size:e}),k.jsx(`span`,{children:e})]},e))})},"./examples/AssetIcon/02-Network-badge.jsx":function(){return k.jsxs(`div`,{className:`flex min-h-14 w-full max-w-96 items-center gap-3 px-5 py-3.5`,children:[k.jsx(P,{symbol:`USDC`,src:L,size:`sm`,network:{symbol:`Ethereum`,src:R}}),k.jsxs(`div`,{className:`grid flex-1 gap-1`,children:[k.jsx(`span`,{children:`USDC`}),k.jsx(`span`,{className:`text-xs text-[var(--sh-muted)]`,children:`Ethereum`})]}),k.jsx(`span`,{className:`tabular-nums`,children:`125.00`})]})},"./examples/AssetIcon/03-Missing-artwork.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`grid justify-items-center gap-4`,children:[k.jsx(P,{symbol:`LINK`,size:`lg`,src:e?ts:void 0}),k.jsx(va,{checked:e,onChange:e=>t(e.target.checked),children:`Include artwork`})]})},"./examples/AssetIcon.jsx":function(){return k.jsx(P,{symbol:`ETH`,src:R})},"./examples/AssetLabel/01-Full-asset-name.jsx":function(){return k.jsxs(`div`,{className:`grid min-h-12 content-center text-sm`,children:[k.jsx(Ci,{symbol:`SOL`,src:yo,size:`sm`}),k.jsx(`span`,{className:`pl-8 text-xs text-sh-muted`,children:`Solana`})]})},"./examples/AssetLabel/02-Network-detail.jsx":function(){let[e,t]=C.useState(ns[0]),[n,r]=C.useState(!1);return k.jsxs(k.Fragment,{children:[k.jsxs(`button`,{type:`button`,"aria-expanded":n,"aria-haspopup":`dialog`,onClick:()=>r(!0),className:`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-sh-edge bg-sh-edge px-[11px] text-sm text-sh-strong hover:border-sh-field-line`,children:[k.jsx(Ci,{symbol:`USDC`,src:L,network:e,size:`sm`}),k.jsx(E,{size:16,"aria-hidden":`true`})]}),k.jsx(N,{title:`Select asset`,open:n,onOpenChange:r,children:ns.map(e=>k.jsxs(`button`,{type:`button`,className:`grid min-h-14 w-full cursor-pointer justify-items-start border-b border-sh-edge px-5 py-3.5 text-sm last:border-0 hover:bg-sh-hover`,onClick:()=>{t(e),r(!1)},children:[k.jsx(Ci,{symbol:`USDC`,src:L,network:e,size:`sm`}),k.jsx(`span`,{"aria-hidden":`true`,className:`pl-8 text-xs text-sh-muted`,children:e.symbol})]},e.symbol))})]})},"./examples/AssetLabel/03-Balance-list.jsx":function(){return k.jsx(`ul`,{className:`grid w-full max-w-96 divide-y divide-sh-edge text-sm`,children:[{symbol:`BTC`,src:vo,value:12345678n,decimals:8},{symbol:`ETH`,src:R,value:2250000000000000000n,decimals:18}].map(e=>k.jsxs(`li`,{className:`flex min-h-12 items-center justify-between gap-2 tabular-nums`,children:[k.jsx(Ci,{symbol:e.symbol,src:e.src,size:`sm`}),k.jsx(Ei,{value:e.value,decimals:e.decimals})]},e.symbol))})},"./examples/AssetLabel.jsx":function(){return k.jsx(Ci,{symbol:`USDC`,src:L})},"./examples/AssetPair/01-Reverse-order.jsx":function(){let[e,t]=C.useState(!1),n=[{symbol:`BTC`,src:vo},{symbol:`ETH`,src:R}],[r,i]=e?n.reverse():n;return k.jsxs(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:[k.jsx(Si,{first:r,second:i,size:`sm`}),k.jsxs(`output`,{className:`flex items-center gap-2 text-[22px] font-medium`,children:[r.symbol,` `,k.jsx(me,{size:18,"aria-hidden":`true`}),` `,i.symbol]}),k.jsx(ii,{"aria-label":`Reverse order`,variant:`secondary`,onClick:()=>t(!e),children:k.jsx(ue,{size:16,"aria-hidden":`true`})})]})},"./examples/AssetPair/02-Compact-market-list.jsx":function(){let e={symbol:`USDCx`,src:L};return k.jsx(`ul`,{className:`grid divide-y divide-sh-tint`,children:[{symbol:`SOL`,src:yo,fee:`0.30%`},{symbol:`ETH`,src:R,fee:`0.05%`},{symbol:`BTC`,src:vo,fee:`0.05%`}].map(t=>k.jsxs(`li`,{className:`flex items-center gap-3 py-3`,children:[k.jsx(`span`,{"aria-hidden":`true`,children:k.jsx(Si,{first:t,second:e})}),k.jsxs(`span`,{className:`grid gap-1`,children:[k.jsxs(`span`,{className:`text-sm font-medium`,children:[t.symbol,` / `,e.symbol]}),k.jsx(`span`,{className:`text-xs leading-[18px] text-sh-muted`,children:t.fee})]})]},t.symbol))})},"./examples/AssetPair/03-Pair-with-one-icon.jsx":function(){return k.jsxs(`div`,{className:`flex items-center gap-3 text-sm font-medium`,children:[k.jsx(Si,{first:{symbol:`XYZ`},second:{symbol:`BTC`,src:vo}}),`XYZ / BTC`]})},"./examples/AssetPair.jsx":function(){return k.jsxs(`div`,{className:`flex flex-wrap items-center gap-3`,children:[k.jsx(`span`,{"aria-hidden":`true`,children:k.jsx(Si,{first:{symbol:`ETH`,src:R},second:{symbol:`USDCx`,src:L},size:`sm`})}),k.jsxs(`h2`,{className:`flex items-center gap-2 text-[22px] font-medium`,children:[`ETH `,k.jsx(me,{size:18,"aria-hidden":`true`}),` USDCx`]})]})},"./examples/Badge/01-Status-icons.jsx":function(){return k.jsxs(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[k.jsx(vi,{label:`Your identity stays private.`,children:k.jsx(`button`,{type:`button`,className:`cursor-help`,children:k.jsxs(ai,{tone:`success`,className:`min-h-8! gap-1.5! rounded-full! px-2.5!`,children:[k.jsx(ar,{size:12,"aria-hidden":`true`}),`Confidential`]})})}),k.jsx(vi,{label:`Anyone can see this data on the network.`,children:k.jsx(`button`,{type:`button`,className:`cursor-help`,children:k.jsxs(ai,{className:`min-h-8! gap-1.5! rounded-full! px-2.5!`,children:[k.jsx(St,{size:12,"aria-hidden":`true`}),`Visible`]})})})]})},"./examples/Badge/02-Unread-count.jsx":function(){let[e,t]=C.useState(3);return k.jsxs(`div`,{className:`grid w-full max-w-xs gap-3`,children:[k.jsxs(`div`,{role:`status`,className:`flex min-h-12 items-center gap-3 text-[15px]`,children:[k.jsx(rn,{size:18,"aria-hidden":`true`}),`Pending Claims`,e>0&&k.jsx(ai,{className:`ml-auto min-h-5! min-w-5 rounded-sm! bg-sh-primary! px-1! font-mono! text-sh-on-primary!`,children:e})]}),k.jsx(j,{variant:`secondary`,disabled:!e,onClick:()=>t(0),children:`Mark all as read`})]})},"./examples/Badge/03-Price-changes.jsx":function(){return k.jsxs(`dl`,{className:`grid w-full max-w-80 grid-cols-[1fr_auto] items-center gap-3 tabular-nums`,children:[k.jsx(`dt`,{children:`ETH / USDC`}),k.jsxs(`dd`,{className:`flex flex-wrap items-center justify-end gap-2`,children:[`2,500.00`,k.jsx(ai,{tone:`success`,className:`min-h-0! bg-transparent! p-0!`,children:`+2.41%`})]}),k.jsx(`dt`,{children:`SOL / USDC`}),k.jsxs(`dd`,{className:`flex flex-wrap items-center justify-end gap-2`,children:[`53.6833`,k.jsx(ai,{tone:`error`,className:`min-h-0! bg-transparent! p-0!`,children:`−0.86%`})]})]})},"./examples/Badge.jsx":function(){return k.jsxs(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[k.jsx(ai,{children:`Submitted`}),k.jsx(ai,{tone:`warning`,children:`Pending`}),k.jsx(ai,{tone:`success`,children:`Confirmed`}),k.jsx(ai,{tone:`error`,children:`Failed`})]})},"./examples/Button/01-Button-sizes.jsx":function(){return k.jsxs(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:[k.jsx(j,{size:`sm`,children:`Small`}),k.jsx(j,{size:`md`,children:`Medium`}),k.jsx(j,{size:`lg`,children:`Large`}),k.jsx(j,{size:`xl`,children:`Extra large`})]})},"./examples/Button/02-Button-variants.jsx":function(){return k.jsxs(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[k.jsx(j,{variant:`primary`,children:`Primary`}),k.jsx(j,{variant:`secondary`,children:`Secondary`}),k.jsx(j,{variant:`ghost`,children:`Ghost`}),k.jsx(j,{variant:`accent`,children:`Accent`}),k.jsx(j,{variant:`danger`,children:`Danger`})]})},"./examples/Button/03-Buttons-with-icons.jsx":function(){let[e,t]=C.useState(!1);return k.jsx(j,{variant:`ghost`,className:`group`,onClick:()=>t(!e),children:e?k.jsxs(k.Fragment,{children:[`ETH / USDC`,k.jsx(me,{"aria-hidden":`true`,size:14,className:`motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5`})]}):k.jsxs(k.Fragment,{children:[k.jsx(fe,{"aria-hidden":`true`,size:14,className:`motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5`}),`All pools`]})})},"./examples/Button/04-Busy-button.jsx":function(){let[e,t]=C.useState(!1);return C.useEffect(()=>{if(!e)return;let n=setTimeout(()=>t(!1),2e3);return()=>clearTimeout(n)},[e]),k.jsxs(j,{className:`min-h-12 w-full max-w-sm`,disabled:e,"aria-busy":e,onClick:()=>t(!0),children:[e&&k.jsx(cn,{"aria-hidden":`true`,className:`motion-safe:animate-spin`,size:16}),e?`Waiting for wallet`:`Try again`]})},"./examples/Button/05-Full-width-button.jsx":function(){let[e,t]=C.useState(!0);return k.jsxs(`div`,{className:`w-full max-w-sm text-center`,children:[k.jsx(j,{className:`min-h-12 w-full`,onClick:()=>t(!e),children:e?`Confirm transfer`:`Back to review`}),k.jsx(`p`,{role:`status`,className:`mt-3 text-sm text-sh-muted`,children:e?`Confirm in your wallet.`:`Waiting for wallet approval.`})]})},"./examples/Button/06-Form-actions.jsx":function(){let[e,t]=C.useState(``);return k.jsxs(`form`,{className:`grid w-full max-w-xs gap-3`,onReset:()=>t(``),onSubmit:e=>{e.preventDefault(),t(new FormData(e.currentTarget).get(`name`))},children:[k.jsxs(`label`,{className:`grid gap-2 text-sm`,children:[`Account name`,k.jsx(oi,{name:`name`,required:!0,placeholder:`Main account`})]}),k.jsxs(`div`,{className:`flex justify-end gap-2`,children:[k.jsx(j,{type:`reset`,variant:`ghost`,children:`Reset`}),k.jsx(j,{type:`submit`,children:`Apply`})]}),k.jsx(`output`,{className:`wrap-anywhere text-sm`,children:e&&`Account: `+e})]})},"./examples/Button/07-Apply-a-code.jsx":function(){let[e,t]=C.useState(``),[n,r]=C.useState(``);return k.jsxs(`form`,{className:`grid w-full max-w-sm gap-2`,onSubmit:t=>{t.preventDefault(),r(e.trim())},children:[k.jsxs(`div`,{className:`flex flex-wrap items-center gap-2`,children:[k.jsx(oi,{"aria-label":`Referrer code`,placeholder:`Enter referrer code`,className:`min-w-0 flex-1 basis-36 font-mono text-sm`,value:e,onChange:e=>t(e.target.value.toUpperCase()),spellCheck:!1,autoComplete:`one-time-code`,required:!0}),k.jsx(j,{type:`submit`,disabled:!e.trim()||n===e.trim(),children:`Apply code`})]}),k.jsx(`output`,{className:`wrap-anywhere text-sm text-sh-muted`,children:n&&`Applied code: `+n})]})},"./examples/Button.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(k.Fragment,{children:[k.jsx(j,{onClick:()=>t(!0),children:`Connect wallet`}),k.jsxs(N,{title:`Connect wallet`,open:e,onOpenChange:t,children:[k.jsx(`p`,{role:`status`,children:`No wallet detected.`}),k.jsx(j,{className:`mt-4 w-full`,onClick:()=>t(!1),children:`Close`})]})]})},"./examples/Card/01-Asset-allocation.jsx":function(){let[e,t]=C.useState(null);return k.jsxs(F,{className:`flex w-full flex-wrap items-center justify-center gap-6 px-5 py-6 tabular-nums`,"aria-label":`Wallet allocation`,onMouseLeave:()=>t(null),children:[k.jsxs(`div`,{className:`relative grid size-40 shrink-0 place-content-center text-center`,children:[k.jsx(`svg`,{className:`absolute inset-0 size-full -rotate-90`,viewBox:`0 0 160 160`,fill:`none`,"aria-hidden":`true`,children:rs.map((t,n)=>k.jsx(`circle`,{cx:`80`,cy:`80`,r:`67`,pathLength:`100`,stroke:`currentColor`,strokeWidth:`25`,strokeDasharray:n===0?`59 41`:`39 61`,strokeDashoffset:n===0?0:-60,opacity:e&&e!==t?.35:1,className:t.color+` motion-safe:transition-opacity`},t.symbol))}),k.jsx(`span`,{className:`text-xs text-sh-muted`,children:e?.symbol??`Allocation`}),k.jsx(`strong`,{className:`font-medium`,children:e?.value??`$1,000.00`})]}),k.jsx(`ul`,{className:`grid min-w-0 flex-[1_1_12rem] grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-3`,children:rs.map(e=>k.jsx(`li`,{children:k.jsxs(`button`,{type:`button`,className:`flex min-h-14 w-full items-center gap-3 rounded-2xl bg-sh-edge px-4 py-2 text-left sm:min-h-[72px]`,onMouseEnter:()=>t(e),onFocus:()=>t(e),onBlur:()=>t(null),onClick:()=>t(e),children:[k.jsx(P,{src:e.src,symbol:e.symbol}),k.jsxs(`span`,{className:`min-w-0 flex-1`,children:[e.symbol,k.jsx(`span`,{className:`block text-xs text-sh-muted`,children:e.value})]}),e.share]})},e.symbol))})]})},"./examples/Card/02-Expandable-details.jsx":function(){return k.jsxs(F,{className:`w-full max-w-sm`,children:[k.jsxs(F.Body,{children:[k.jsx(F.Description,{children:`Total`}),k.jsx(`strong`,{className:`text-2xl`,children:`25.04 USDC`})]}),k.jsx(F.Body,{children:k.jsx(la,{summary:`Fee details`,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums`,children:[k.jsx(`dt`,{children:`Amount`}),k.jsx(`dd`,{children:`25.00 USDC`}),k.jsx(`dt`,{children:`Network fee`}),k.jsx(`dd`,{children:`0.04 USDC`})]})})})]})},"./examples/Card/03-Account-form.jsx":function(){let[e,t]=C.useState(`Main account`),[n,r]=C.useState(e),i=e!==n.trim();return k.jsx(`form`,{className:`w-full max-w-sm`,onSubmit:e=>{e.preventDefault(),n.trim()&&(t(n.trim()),r(n.trim()))},onReset:()=>r(e),children:k.jsxs(F,{children:[k.jsx(F.Header,{children:k.jsx(F.Title,{level:3,children:`Edit account`})}),k.jsx(F.Body,{children:k.jsxs(`label`,{className:`grid gap-2`,children:[`Account name`,k.jsx(oi,{required:!0,value:n,onChange:e=>r(e.target.value)})]})}),k.jsx(F.Footer,{children:k.jsxs(F.Actions,{children:[k.jsx(j,{type:`reset`,variant:`ghost`,disabled:n===e,children:`Cancel`}),k.jsx(j,{type:`submit`,disabled:!n.trim()||!i,children:i?`Save name`:`Saved`})]})})]})})},"./examples/Card/04-Header-actions.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(F,{className:`w-full max-w-sm`,children:[k.jsxs(F.Header,{children:[k.jsx(F.Title,{level:3,children:`Savings`}),k.jsx(F.Actions,{children:k.jsx(j,{size:`sm`,variant:`secondary`,onClick:()=>t(!e),children:e?`Show balance`:`Hide balance`})})]}),k.jsx(F.Body,{className:`text-2xl tabular-nums`,children:k.jsx(`output`,{children:e?`Hidden`:`825.00 USD`})})]})},"./examples/Card/05-Plain-surface.jsx":function(){return k.jsxs(F,{className:`grid w-full max-w-xs gap-1`,children:[k.jsx(`span`,{className:`text-sm text-[var(--sh-muted)]`,children:`Position Value`}),k.jsx(`strong`,{className:`text-2xl font-medium`,children:`1,000 USD`})]})},"./examples/Card/06-Pool-details.jsx":function(){let[e,t]=C.useState(`30m`),{price:n,swaps:r}=is[e];return k.jsxs(F,{className:`w-full`,children:[k.jsxs(F.Header,{children:[k.jsx(F.Title,{level:3,children:`Pool Details`}),k.jsx(F.Actions,{role:`group`,"aria-label":`Pool details window`,children:Object.keys(is).map(n=>k.jsx(j,{size:`sm`,className:`px-3`,variant:e===n?`secondary`:`ghost`,"aria-pressed":e===n,onClick:()=>t(n),children:n},n))})]}),k.jsx(F.Body,{children:k.jsxs(I,{variant:`compact`,"aria-label":`Pool details`,children:[k.jsx(I.Item,{label:`TWAP`,value:n,description:`USDCx per SOL`}),k.jsx(I.Item,{label:`Last Trade`,value:`1m ago`}),k.jsx(I.Item,{label:`Total Swaps`,value:r}),k.jsx(I.Item,{label:`LP Fees`,value:`0.24 SOL`,description:`12.54 USDCx`}),k.jsx(I.Item,{label:`Protocol Fees`,value:`0.04 SOL`,description:`2.09 USDCx`})]})})]})},"./examples/Card.jsx":function(){return k.jsxs(F,{className:`w-full max-w-sm`,children:[k.jsxs(F.Header,{children:[k.jsx(F.Title,{children:`Balance`}),k.jsx(ai,{tone:`success`,children:`Available`}),k.jsx(F.Description,{children:`Personal account`})]}),k.jsx(F.Body,{className:`text-2xl tabular-nums`,children:`1.25 ETH`}),k.jsx(F.Footer,{children:`Updated at 10:25 UTC`})]})},"./examples/Checkbox/01-Reset-a-review.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`grid w-full max-w-96 gap-2 text-sm`,children:[k.jsx(`p`,{className:`text-sh-warning`,children:`Withdrawals go to this address instead of your connected wallet:`}),k.jsxs(`div`,{className:`grid min-w-0 gap-2 rounded-xl border border-sh-edge bg-sh-panel p-3`,children:[k.jsx(`span`,{className:`text-xs text-sh-muted`,children:`Withdrawal Address`}),k.jsx(Ti,{value:`0x1234567890abcdef1234567890abcdef12345678`,head:42})]}),k.jsx(va,{checked:e,onChange:e=>t(e.target.checked),children:`I understand that withdrawals go to this address`}),k.jsx(j,{disabled:!e,onClick:()=>t(!1),children:`Reset review`})]})},"./examples/Checkbox/02-Notification-channels.jsx":function(){return k.jsxs(`fieldset`,{className:`grid`,children:[k.jsx(`legend`,{children:`Wallet Notifications`}),k.jsx(va,{name:`notice`,value:`transfer`,defaultChecked:!0,children:`Transfer confirmations`}),k.jsx(va,{name:`notice`,value:`claim`,children:`Claim reminders`}),k.jsx(va,{name:`notice`,value:`price`,disabled:!0,children:`Price alerts`})]})},"./examples/Checkbox/03-Select-all-assets.jsx":function(){let e=[`ETH`,`USDC`],[t,n]=C.useState([]);return k.jsxs(`div`,{className:`grid`,children:[k.jsx(va,{checked:t.length===e.length,onChange:t=>n(t.target.checked?e:[]),children:`All assets`}),k.jsx(`div`,{className:`grid pl-5`,children:e.map(e=>k.jsx(va,{checked:t.includes(e),onChange:r=>n(r.target.checked?[...t,e]:t.filter(t=>t!==e)),children:e},e))})]})},"./examples/Checkbox.jsx":function(){return k.jsx(va,{name:`withdrawal`,children:`I understand that withdrawals go to this address`})},"./examples/Chip/01-Combine-filters.jsx":function(){let[e,t]=C.useState([`ETH`]);return k.jsx(`div`,{role:`group`,"aria-label":`Filter by asset`,className:`flex flex-wrap gap-2`,children:Object.entries(as).map(([n,r])=>k.jsxs(ba,{className:`min-h-11`,pressed:e.includes(n),onPressedChange:e=>t(t=>e?[...t,n]:t.filter(e=>e!==n)),children:[k.jsx(`span`,{"aria-hidden":`true`,children:k.jsx(P,{symbol:n,src:r,size:`sm`})}),n]},n))})},"./examples/Chip/02-Show-open-tasks.jsx":function(){let[e,t]=C.useState(!0);return k.jsxs(`div`,{className:`grid w-full max-w-96 gap-3`,children:[k.jsxs(`div`,{className:`flex items-center justify-between gap-2`,children:[k.jsx(`h3`,{children:`Transfers`}),k.jsx(ba,{className:`h-11`,pressed:e,onPressedChange:t,children:`Pending only`})]}),k.jsxs(`ul`,{className:`divide-y divide-sh-tint text-sm`,children:[k.jsxs(`li`,{className:`flex justify-between py-3`,children:[`25 USDC `,k.jsx(`span`,{className:`text-sh-muted`,children:`Pending`})]}),!e&&k.jsxs(`li`,{className:`flex justify-between py-3`,children:[`0.25 ETH `,k.jsx(`span`,{className:`text-sh-muted`,children:`Complete`})]})]})]})},"./examples/Chip/03-Unavailable-filters.jsx":function(){let[e,t]=C.useState(`0.05%`);return k.jsxs(`fieldset`,{className:`w-full max-w-96`,children:[k.jsx(`legend`,{className:`mb-2 px-1 text-[13px] text-sh-muted`,children:`Fee tier`}),k.jsx(`div`,{className:`flex gap-2`,children:[`0.05%`,`0.3%`,`1%`].map(n=>k.jsx(ba,{className:`h-11 flex-1`,disabled:n===`1%`,pressed:n===e,onPressedChange:()=>t(n),children:n},n))})]})},"./examples/Chip.jsx":function(){let[e,t]=C.useState(`All`);return k.jsx(`div`,{role:`group`,"aria-label":`Filter by chain`,className:`flex flex-wrap gap-2`,children:[`All`,`Ethereum`,`Solana`].map(n=>k.jsx(ba,{className:`min-h-11`,pressed:n===e,onPressedChange:()=>t(n),children:n},n))})},"./examples/CopyButton/01-Copy-editable-text.jsx":function(){let[e,t]=C.useState(`aleo1q84h6ex96e3m9fqu23w2nxg79lcyargmxru8axrcr4pdkeqd6gqs6ttp42`);return k.jsx(`div`,{className:`w-full max-w-80 rounded-xl border border-sh-edge bg-sh-panel p-3`,children:k.jsx(ma,{label:`Recipient Address`,hint:`This address owns the new position record.`,className:`font-mono`,value:e,onChange:e=>t(e.target.value),trailing:e&&k.jsx(wi,{label:`Copy recipient address`,value:e})})})},"./examples/CopyButton/02-Confirm-success.jsx":function(){let[e,t]=C.useState(!1),n=`https://swap.example.com/invite/TEAM-482`;return k.jsxs(`div`,{className:`grid w-full max-w-80 gap-2 text-xs text-sh-muted`,children:[k.jsx(`output`,{children:e?`Invite link copied`:`Invite link`}),k.jsxs(`div`,{className:`flex min-w-0 items-center gap-3 rounded-xl border border-sh-edge bg-sh-fill px-3 py-2`,children:[k.jsx(`code`,{className:`flex-1 truncate`,children:n}),k.jsx(wi,{label:`Copy invite link`,value:n,onCopy:()=>t(!0)})]})]})},"./examples/CopyButton/03-Copy-a-list.jsx":function(){let e=[`at1q84h6ex96e3m9fqu23w2nxg79lcyargmxru8axrcr4pdkeqd6gqs6ttp42`,`at1zvg78mqeyydg87rfwdcm8wr0u4y5yl94dprr97yn9lcc07l2qagqxr5cj2`];return k.jsxs(`div`,{className:`grid w-full max-w-80 gap-2 border-y border-sh-edge py-3`,children:[k.jsxs(`div`,{className:`flex items-center justify-between text-xs text-sh-muted`,children:[`Transaction IDs`,k.jsx(wi,{label:`Copy all transaction IDs`,value:e.join(`
`)})]}),k.jsx(`ul`,{className:`grid gap-2 text-sm`,children:e.map((e,t)=>k.jsxs(`li`,{className:`flex items-center justify-between gap-2`,children:[k.jsx(Ti,{value:e,head:12,tail:8,copyable:!1}),k.jsx(wi,{label:`Copy transaction ID ${t+1}`,value:e})]},e))})]})},"./examples/CopyButton.jsx":function(){let e=`TEAM-482`;return k.jsxs(`div`,{className:`grid w-full max-w-80 gap-2`,children:[k.jsx(`span`,{className:`text-xs text-sh-muted`,children:`Your Referral Code`}),k.jsxs(`div`,{className:`flex min-h-11 items-center justify-between gap-3 rounded-xl border border-sh-edge bg-sh-fill px-3 py-2`,children:[k.jsx(`code`,{className:`text-sm text-sh-strong`,children:e}),k.jsx(wi,{value:e,label:`Copy invitation code`})]})]})},"./examples/Countdown/01-Restart-a-timer.jsx":function(){let[e,t]=C.useState(()=>Date.now()+15e3),[n,r]=C.useState(15e3);return C.useEffect(()=>{let t=setInterval(()=>{let n=Math.max(0,e-Date.now());r(n),n||clearInterval(t)},250);return()=>clearInterval(t)},[e]),k.jsxs(`div`,{className:`grid w-full max-w-xs gap-3`,children:[k.jsxs(`div`,{className:`grid gap-1.5 text-sm text-sh-muted [&>progress]:h-[3px] [&>progress]:text-sh-muted`,children:[k.jsxs(`div`,{className:`flex justify-between`,children:[k.jsx(`span`,{className:`hidden has-[+time]:inline`,children:`Quote Refresh`}),k.jsx(ra,{until:e,expired:k.jsx(`span`,{role:`status`,className:`mx-auto`,children:`Refreshing quote…`})})]}),n>0&&k.jsx(Ta,{label:`Time until refresh`,value:n,max:15e3})]}),k.jsx(j,{variant:`secondary`,onClick:()=>{r(15e3),t(Date.now()+15e3)},children:`Restart 15 seconds`})]})},"./examples/Countdown/02-Action-after-expiry.jsx":function(){let[e,t]=C.useState(()=>Date.now()-1e3);return k.jsx(ra,{until:e,expired:k.jsx(j,{onClick:()=>t(Date.now()+1e4),children:`Request a new code`})})},"./examples/Countdown/03-Adjust-a-deadline.jsx":function(){let[e,t]=C.useState(()=>new Date(Date.now()+6e4));return k.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[k.jsxs(`span`,{children:[`Time left: `,k.jsx(ra,{until:e,expired:`Session ended`})]}),k.jsx(j,{variant:`secondary`,onClick:()=>t(new Date(Math.max(Date.now(),e.getTime())+6e4)),children:`Add a minute`})]})},"./examples/Countdown.jsx":function(){let[e]=C.useState(()=>Date.now()+6e4);return k.jsxs(`span`,{className:`flex min-w-36 items-center justify-end gap-2 text-sh-muted`,children:[k.jsx(`span`,{className:`hidden has-[+time]:inline`,children:`Retrying in`}),k.jsx(ra,{until:e,expired:k.jsx(wa,{label:`Retrying`})})]})},"./examples/DataText/01-Aligned-values.jsx":function(){return k.jsxs(`table`,{className:`w-full max-w-64 text-left`,children:[k.jsx(`thead`,{className:`text-xs text-sh-muted`,children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`col`,className:`font-normal`,children:`Asset`}),k.jsx(`th`,{scope:`col`,className:`text-right font-normal`,children:`Value`})]})}),k.jsx(`tbody`,{children:[[`USDCx`,`$184.25`],[`ALEO`,`$72.50`],[`ETH`,`$8.10`]].map(([e,t])=>k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,className:`pt-3`,children:k.jsx(gi,{variant:`strong`,children:e})}),k.jsx(`td`,{className:`pt-3 text-right`,children:k.jsx(gi,{children:t})})]},e))})]})},"./examples/DataText/02-Metric-and-time.jsx":function(){return k.jsxs(`div`,{className:`grid justify-items-start gap-1`,children:[k.jsx(gi,{className:`text-sh-muted`,children:`1 ALEO =`}),k.jsxs(`div`,{className:`flex flex-wrap items-baseline gap-2`,children:[k.jsx(gi,{variant:`metric`,children:`0.1642`}),k.jsx(M,{variant:`label`,muted:!0,children:`USDCx`})]}),k.jsxs(`div`,{className:`flex flex-wrap items-baseline gap-2`,children:[k.jsx(gi,{className:`text-sh-success`,children:`+0.0021 USDCx`}),k.jsx(gi,{variant:`compact`,className:`text-sh-muted`,children:`Dec 16, 2:32 PM`})]})]})},"./examples/DataText/03-Exact-amount.jsx":function(){return k.jsxs(gi,{variant:`amount`,children:[ui(123456789n,8),` BTC`]})},"./examples/DataText.jsx":function(){return k.jsx(gi,{children:`1,234.5678 USDCx`})},"./examples/Dialog/01-Bottom-sheet.jsx":function(){let[e,t]=C.useState(!1),[n,r]=C.useState(`USD`);return k.jsxs(`div`,{className:`grid justify-items-center gap-2`,children:[k.jsxs(j,{onClick:()=>t(!0),children:[`Currency · `,n]}),k.jsx(`span`,{className:`text-center text-sm text-[var(--sh-muted)]`,children:`Below 800px, this opens as a bottom sheet.`}),k.jsx(N,{title:`Display currency`,variant:`sheet`,open:e,onOpenChange:t,children:k.jsx(`div`,{className:`grid gap-2`,children:[`USD`,`EUR`,`JPY`].map(e=>k.jsx(j,{"aria-pressed":n===e,variant:n===e?`primary`:`secondary`,onClick:()=>{r(e),t(!1)},children:e},e))})})]})},"./examples/Dialog/02-Full-screen-form.jsx":function(){let[e,t]=C.useState(!1),[n,r]=C.useState(`Main account`);return k.jsxs(`div`,{className:`grid justify-items-center gap-2`,children:[k.jsxs(j,{onClick:()=>t(!0),children:[`Edit `,n]}),k.jsx(`span`,{className:`text-center text-sm text-[var(--sh-muted)]`,children:`Below 800px, this opens as a full-screen dialog.`}),k.jsx(N,{title:`Edit account`,variant:`fullscreen`,open:e,onOpenChange:t,children:e&&k.jsxs(`form`,{className:`mx-auto grid max-w-sm gap-5`,onSubmit:e=>{e.preventDefault(),r(new FormData(e.currentTarget).get(`name`)),t(!1)},children:[k.jsxs(`label`,{className:`grid gap-2`,children:[`Name`,k.jsx(oi,{name:`name`,defaultValue:n,required:!0,maxLength:20})]}),k.jsx(j,{type:`submit`,children:`Save`})]})})]})},"./examples/Dialog/03-Confirm-a-reset.jsx":function(){let[e,t]=C.useState(3),[n,r]=C.useState(!1);return k.jsxs(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[k.jsxs(j,{onClick:()=>t(e+1),children:[`Add one · `,e]}),k.jsx(j,{variant:`secondary`,disabled:!e,onClick:()=>r(!0),children:`Reset`}),k.jsxs(N,{open:n,onOpenChange:r,title:`Reset the count?`,children:[k.jsx(N.Body,{children:`The count will return to zero.`}),k.jsxs(N.Footer,{children:[k.jsx(j,{variant:`ghost`,onClick:()=>r(!1),children:`Cancel`}),k.jsx(j,{onClick:()=>{t(0),r(!1)},children:`Confirm`})]})]})]})},"./examples/Dialog/04-Transfer-review.jsx":function(){let[e,t]=C.useState(!1),[n,r]=C.useState(!1);return k.jsxs(k.Fragment,{children:[k.jsx(j,{onClick:()=>{r(!1),t(!0)},children:`Review transfer`}),k.jsxs(N,{title:n?`Awaiting wallet approval`:`Review transfer`,variant:`sheet`,open:e,onOpenChange:t,children:[k.jsx(N.Body,{children:k.jsxs(`div`,{className:`grid gap-4`,children:[k.jsx(`p`,{className:`text-sm text-[var(--sh-muted)]`,children:`Ethereum → Arbitrum`}),k.jsx(`div`,{className:`grid gap-1`,children:[`From`,`To`].map(e=>k.jsxs(`div`,{className:`flex items-center justify-between gap-2 rounded-xl bg-[var(--sh-panel)] p-3`,children:[k.jsxs(`div`,{className:`grid gap-1`,children:[k.jsx(`span`,{className:`text-xs text-[var(--sh-muted)]`,children:e}),k.jsx(`strong`,{className:`text-xl tabular-nums`,children:`25.00`})]}),k.jsx(Ci,{symbol:`USDC`,src:L})]},e))}),n?k.jsxs(`div`,{role:`status`,className:`flex items-center gap-2`,children:[k.jsx(wa,{label:`Pending`}),` Simulated wallet request`]}):k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-3 border-b border-[var(--sh-edge)] pb-4 text-sm`,children:[k.jsx(`dt`,{className:`text-[var(--sh-muted)]`,children:`Estimated fee`}),k.jsx(`dd`,{className:`text-right tabular-nums`,children:`0.0001 ETH`}),k.jsx(`dt`,{className:`text-[var(--sh-muted)]`,children:`Recipient`}),k.jsx(`dd`,{children:k.jsx(Ti,{value:`0x1234567890abcdef1234567890abcdef12345678`})})]})]})}),!n&&k.jsx(N.Footer,{children:k.jsx(j,{className:`w-full`,onClick:()=>r(!0),children:`Simulate wallet request`})})]})]})},"./examples/Dialog.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(k.Fragment,{children:[k.jsx(j,{onClick:()=>t(!0),children:`View details`}),k.jsx(N,{title:`Account details`,open:e,onOpenChange:t,children:k.jsxs(`div`,{className:`flex justify-between gap-4`,children:[k.jsx(`span`,{children:`Network`}),k.jsx(`strong`,{children:`Ethereum`})]})})]})},"./examples/Disclosure/01-Open-by-default.jsx":function(){return k.jsx(la,{open:!0,summary:`Swap Details`,className:`max-w-sm text-sm`,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 tabular-nums text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action`,children:[k.jsx(`dt`,{children:`Price Impact`}),k.jsx(`dd`,{children:`0.01%`}),k.jsx(`dt`,{children:`Swap Fee`}),k.jsx(`dd`,{children:`0.05%`})]})})},"./examples/Disclosure/02-Accordion.jsx":function(){let e=C.useId();return k.jsxs(`div`,{className:`w-full max-w-sm divide-y divide-[var(--sh-edge)]`,children:[k.jsx(la,{name:e,summary:`What is a symbol?`,children:`A short label for an asset, such as ETH.`}),k.jsx(la,{name:e,summary:`What is an address?`,children:`An identifier for a destination on a network.`})]})},"./examples/Disclosure/03-Summary-with-status.jsx":function(){return k.jsx(la,{className:`max-w-sm text-sm`,summary:k.jsxs(`span`,{className:`flex flex-wrap items-center gap-2`,children:[`Original swap details `,k.jsx(ai,{tone:`success`,children:`Confirmed`})]}),children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 tabular-nums text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action`,children:[k.jsx(`dt`,{children:`Sold`}),k.jsx(`dd`,{children:`1.25 ETH`}),k.jsx(`dt`,{children:`Bought`}),k.jsx(`dd`,{children:`2,500 USDC`}),k.jsx(`dt`,{children:`Confirmed`}),k.jsx(`dd`,{children:`2 minutes ago`})]})})},"./examples/Disclosure/04-Amount-details.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`grid w-full max-w-sm gap-2`,children:[k.jsxs(`button`,{type:`button`,className:`flex min-h-11 cursor-pointer items-center gap-2 text-sm text-sh-action hover:text-sh-strong`,onClick:()=>t(e=>!e),children:[e?`1 USDC = 0.0005 ETH`:`1 ETH = 2,000 USDC`,k.jsx(ue,{size:14,"aria-hidden":`true`})]}),k.jsx(la,{variant:`details`,summary:`Swap Details`,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 text-sm text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action`,children:[k.jsx(`dt`,{children:`Price Impact`}),k.jsx(`dd`,{children:`0.01%`}),k.jsx(`dt`,{children:`Swap Fee`}),k.jsx(`dd`,{children:`0.05%`}),k.jsx(`dt`,{children:`Network Fee`}),k.jsx(`dd`,{children:`0.02 USDC`})]})})]})},"./examples/Disclosure/05-Advanced-fields.jsx":function(){return k.jsx(la,{variant:`inline`,summary:`Advanced addresses`,className:`max-w-sm`,children:k.jsxs(`label`,{className:`grid gap-2`,children:[`Recipient address`,k.jsx(oi,{placeholder:`Enter an address`})]})})},"./examples/Disclosure/06-Inset-summary.jsx":function(){return k.jsx(la,{variant:`inset`,summary:`Details`,className:`max-w-sm`,open:!0,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-1.5 text-sm tabular-nums`,children:[k.jsx(`dt`,{children:`Available`}),k.jsx(`dd`,{children:`150.00 USDC`}),k.jsx(`dt`,{children:`Reserved`}),k.jsx(`dd`,{children:`25.00 USDC`})]})})},"./examples/Disclosure/07-Receipt.jsx":function(){return k.jsx(la,{variant:`receipt`,summary:`Original swap`,meta:`10:25 UTC`,className:`max-w-sm`,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 text-sm text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action`,children:[k.jsx(`dt`,{children:`Sold`}),k.jsx(`dd`,{children:`1.25 ETH`}),k.jsx(`dt`,{children:`Bought`}),k.jsx(`dd`,{children:`2,500 USDC`}),k.jsx(`dt`,{children:`Status`}),k.jsx(`dd`,{children:`Confirmed`})]})})},"./examples/Disclosure.jsx":function(){return k.jsx(la,{summary:`About position funds`,className:`max-w-sm text-sm text-sh-action`,children:k.jsxs(`ul`,{className:`list-disc space-y-2 pl-5 text-sh-label`,children:[k.jsx(`li`,{children:`Fees you earned on trades`}),k.jsx(`li`,{children:`Tokens left over after a deposit`}),k.jsx(`li`,{children:`Tokens from liquidity you removed`})]})})},"./examples/Dropdown/01-Disabled-actions.jsx":function(){let[e,t]=C.useState(!1);return k.jsx(bi,{trigger:e?`Pinned`:`Unpinned`,items:[{label:`Pin`,disabled:e,onSelect:()=>t(!0)},{label:`Unpin`,disabled:!e,onSelect:()=>t(!1)},{label:`Toggle pin`,onSelect:()=>t(!e)}]})},"./examples/Dropdown/02-Sort-a-list.jsx":function(){let[e,t]=C.useState([`Solana`,`Bitcoin`,`Ethereum`]);return k.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[k.jsx(bi,{trigger:`Sort by name`,items:[{label:`Ascending`,onSelect:()=>t([...e].sort())},{label:`Descending`,onSelect:()=>t([...e].sort().reverse())}]}),k.jsx(`output`,{className:`text-sm`,children:e.join(` · `)})]})},"./examples/Dropdown/03-Icon-trigger.jsx":function(){let[e,t]=C.useState(`Portfolio`);return k.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[k.jsxs(`div`,{className:`flex items-center gap-3`,children:[k.jsx(Ti,{value:`0x1234567890abcdef1234567890abcdef12345678`,copyable:!1}),k.jsx(bi,{trigger:k.jsxs(k.Fragment,{children:[k.jsx(`span`,{className:`sr-only`,children:`Wallet menu`}),k.jsx(xr,{size:16,"aria-hidden":`true`})]}),items:[`Portfolio`,`Positions`,`Activity`].map(e=>({label:e,onSelect:()=>t(e)}))})]}),k.jsx(`output`,{className:`text-sm text-sh-muted`,children:e})]})},"./examples/Dropdown/04-Activity-period.jsx":function(){let[e,t]=C.useState(os[1]);return k.jsx(bi,{trigger:k.jsxs(k.Fragment,{children:[k.jsx(Se,{size:15,"aria-hidden":`true`}),e,k.jsx(E,{size:14,"aria-hidden":`true`})]}),items:os.map(e=>({label:e,onSelect:()=>t(e)}))})},"./examples/Dropdown.jsx":function(){let[e,t]=C.useState(ss[1]);return k.jsx(bi,{trigger:k.jsxs(k.Fragment,{children:[k.jsxs(xi,{children:[k.jsx(`img`,{src:e.icon,alt:``}),k.jsx(`img`,{src:L,alt:``})]}),k.jsxs(`span`,{className:`grid gap-1 text-left text-sm leading-none`,children:[e.label,k.jsxs(`span`,{className:`text-xs leading-none font-normal text-sh-muted`,children:[e.fee,` fee`]})]}),k.jsx(E,{size:14,"aria-hidden":`true`})]}),items:ss.map(e=>({label:e.label,onSelect:()=>t(e)}))})},"./examples/ExternalLink/01-Inline-reference.jsx":function(){let e=`items-baseline gap-1 text-sm underline underline-offset-2 [&>svg]:size-3`;return k.jsxs(`p`,{className:`max-w-sm text-sm text-sh-label`,children:[`Before you use the explorer, review its`,` `,k.jsx(ua,{href:`https://etherscan.io/terms`,className:e,children:`Terms of Service`}),` `,`and`,` `,k.jsx(ua,{href:`https://etherscan.io/privacyPolicy`,className:e,children:`Privacy Policy`}),`.`]})},"./examples/ExternalLink/02-Optional-destination.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`grid justify-items-start gap-3`,children:[k.jsx(va,{checked:e,onChange:e=>t(e.target.checked),children:`Show network website`}),k.jsx(ua,{href:e?`https://ethereum.org/`:null,children:`Ethereum`})]})},"./examples/ExternalLink/03-Short-address.jsx":function(){let e=`0x0000000000000000000000000000000000000000`;return k.jsx(ua,{className:`gap-1.5 font-mono [&>svg]:size-3.5`,title:e,href:`https://etherscan.io/address/`+e,children:di(e)})},"./examples/ExternalLink.jsx":function(){return k.jsx(`nav`,{"aria-label":`Resources`,className:`grid w-[220px] max-w-full rounded-2xl bg-sh-panel p-2`,children:[[`Ethereum Docs`,`https://ethereum.org/en/developers/docs/`],[`Block Explorer`,`https://etherscan.io/`]].map(([e,t])=>k.jsx(ua,{href:t,className:`min-h-11 justify-between rounded-xl px-3 text-sm font-medium text-sh-action hover:bg-sh-hover hover:no-underline [&>svg]:size-3.5`,children:e},t))})},"./examples/Field/01-Address-prefix.jsx":function(){return k.jsx(`div`,{className:`w-full max-w-80`,children:k.jsx(ma,{label:`Withdrawal Address`,className:`font-mono text-sm`,leading:`0x`,placeholder:`40 hexadecimal digits`,spellCheck:!1,autoComplete:`off`,hint:`The wallet will receive the tokens.`})})},"./examples/Field/02-Use-a-preset.jsx":function(){let[e,t]=C.useState(``);return k.jsx(`div`,{className:`w-full max-w-80`,children:k.jsx(ma,{label:`Amount`,inputMode:`decimal`,placeholder:`0`,hint:`125 USDC available`,value:e,onChange:e=>t(e.target.value),trailing:k.jsx(j,{variant:`ghost`,size:`sm`,onClick:()=>t(`125`),children:`Max`})})})},"./examples/Field/03-Validate-a-code.jsx":function(){let[e,t]=C.useState(`A2`);return k.jsx(`div`,{className:`w-full max-w-80`,children:k.jsx(ma,{label:`Referrer code`,autoComplete:`one-time-code`,spellCheck:!1,placeholder:`Enter referrer code`,className:`font-mono text-sm`,value:e,onChange:e=>t(e.target.value.toUpperCase()),hint:`Use three capital letters.`,error:/^[A-Z]{3}$/.test(e)?void 0:`Enter a code such as ABC.`})})},"./examples/Field.jsx":function(){let[e,t]=C.useState(``);return k.jsx(`div`,{className:`w-full max-w-96`,children:k.jsx(ma,{label:`Recipient Address`,hint:`This wallet will own the position.`,className:`font-mono text-sm`,value:e,onChange:e=>t(e.target.value.trim()),autoComplete:`off`,spellCheck:!1})})},"./examples/FormattedNumber/01-Fractional-units.jsx":function(){return k.jsx(Ei,{value:1000000000000000001n,decimals:18,suffix:` ETH`})},"./examples/FormattedNumber/02-Signed-changes.jsx":function(){return k.jsx(`ul`,{className:`grid gap-2 text-sm`,children:[{period:`1H`,value:125n},{period:`1D`,value:-72n},{period:`1W`,value:0n}].map(({period:e,value:t})=>k.jsxs(`li`,{className:`flex min-h-5 items-center gap-1.5`,children:[k.jsxs(`span`,{className:`flex items-center gap-1.5 ${t>0n?`text-sh-success`:t<0n?`text-sh-error`:`text-sh-label`}`,children:[t!==0n&&k.jsx(t<0n?pr:hr,{size:14,"aria-hidden":`true`}),k.jsx(Ei,{value:t,decimals:2,prefix:t>0n?`+`:``,suffix:`%`})]}),k.jsxs(`span`,{className:`text-sh-muted`,children:[`past `,e]})]},e))})},"./examples/FormattedNumber/03-Missing-and-pending-values.jsx":function(){return k.jsxs(`dl`,{className:`grid grid-cols-2 items-center gap-3`,children:[k.jsx(`dt`,{children:`Pending`}),k.jsx(`dd`,{children:k.jsx(Ei,{value:void 0,loading:!0})}),k.jsx(`dt`,{children:`Unavailable`}),k.jsx(`dd`,{children:k.jsx(Ei,{value:null,prefix:`$`})}),k.jsx(`dt`,{children:`Zero`}),k.jsx(`dd`,{children:k.jsx(Ei,{value:0n,prefix:`$`})})]})},"./examples/FormattedNumber/04-Change-the-unit.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`flex w-full max-w-sm flex-wrap items-center justify-between gap-3 text-sm`,children:[k.jsx(`span`,{className:`text-sh-muted`,children:`Rate`}),k.jsxs(`button`,{type:`button`,className:`inline-flex min-w-0 cursor-pointer items-center gap-1.5 rounded text-right text-sh-label transition-colors duration-150 hover:text-sh-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sh-ring`,onClick:()=>t(!e),children:[k.jsx(Ei,{prefix:e?`1 USDC = `:`1 SOL = `,value:e?125n:80n,decimals:e?4:0,suffix:e?` SOL`:` USDC`}),k.jsx(ue,{size:12,"aria-hidden":`true`}),k.jsx(`span`,{className:`sr-only`,children:`Invert rate`})]})]})},"./examples/FormattedNumber.jsx":function(){return k.jsx(I,{className:`max-w-80`,children:k.jsx(I.Item,{label:`Wallet Balance`,info:`Public and private`,tone:`success`,value:k.jsx(Ei,{value:867n,decimals:2,prefix:`$`})})})},"./examples/Heading/01-Visual-scale.jsx":function(){return k.jsxs(`div`,{className:`grid gap-5`,children:[k.jsx(hi,{size:`lg`,children:`Overview`}),k.jsx(hi,{size:`md`,children:`Overview`}),k.jsx(hi,{size:`sm`,children:`Overview`})]})},"./examples/Heading/02-Card-title.jsx":function(){return k.jsxs(F,{className:`w-full max-w-sm`,children:[k.jsx(hi,{size:`title`,children:`Your Bridging History`}),k.jsx(M,{variant:`caption`,muted:!0,className:`mt-1 block`,children:`3 in the last 30 days`})]})},"./examples/Heading/03-Document-outline.jsx":function(){return k.jsxs(F,{className:`w-full max-w-sm p-0`,children:[k.jsx(hi,{level:2,size:`sm`,className:`flex min-h-[68px] items-center border-b border-sh-tint px-[22px]`,children:`Fund Wallet`}),k.jsxs(`div`,{className:`grid justify-items-center px-6 py-12 text-center`,children:[k.jsx(`img`,{src:yo,alt:``,width:48,height:48}),k.jsx(hi,{level:3,size:`sm`,className:`mt-5`,children:`Coming soon`}),k.jsx(M,{as:`p`,muted:!0,className:`mt-3`,children:`Transfers from Solana are not available on this route yet.`})]})]})},"./examples/Heading.jsx":function(){return k.jsx(hi,{children:`Pair unavailable`})},"./examples/IconButton/01-Icon-button-sizes.jsx":function(){return k.jsx(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:[`sm`,`md`,`lg`,`xl`].map(e=>k.jsx(ii,{size:e,"aria-label":`Add (${e})`,children:k.jsx(Sn,{"aria-hidden":`true`,size:16})},e))})},"./examples/IconButton/02-Icon-button-variants.jsx":function(){return k.jsx(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:[`primary`,`secondary`,`ghost`].map(e=>k.jsx(ii,{variant:e,"aria-label":`Search (${e})`,children:k.jsx(tr,{"aria-hidden":`true`,size:16})},e))})},"./examples/IconButton/03-Quantity-stepper.jsx":function(){let[e,t]=C.useState(1);return k.jsxs(`div`,{role:`group`,"aria-label":`Quantity`,className:`flex items-center gap-4`,children:[k.jsx(ii,{variant:`secondary`,"aria-label":`Decrease quantity`,disabled:e===0,onClick:()=>t(e-1),children:k.jsx(`span`,{"aria-hidden":`true`,className:`text-xl`,children:`−`})}),k.jsx(`output`,{className:`min-w-8 text-center text-xl tabular-nums`,children:e}),k.jsx(ii,{"aria-label":`Increase quantity`,disabled:e===10,onClick:()=>t(e+1),children:k.jsx(`span`,{"aria-hidden":`true`,className:`text-xl`,children:`+`})})]})},"./examples/IconButton/04-Hide-a-balance.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`flex items-center gap-3`,children:[k.jsx(`span`,{className:`text-xl font-semibold tabular-nums`,children:e?`••••••`:`1.25 ETH`}),k.jsx(ii,{variant:`ghost`,"aria-label":e?`Show balance`:`Hide balance`,onClick:()=>t(!e),children:k.jsx(e?bt:St,{"aria-hidden":`true`,size:16})})]})},"./examples/IconButton/05-Clear-a-search.jsx":function(){let[e,t]=C.useState(`Ethereum`),n=C.useRef(null);return k.jsxs(`div`,{className:`relative w-full max-w-xs`,children:[k.jsx(tr,{size:12,"aria-hidden":`true`,className:`absolute left-3 top-1/2 -translate-y-1/2 text-sh-muted`}),k.jsx(oi,{ref:n,className:`w-full rounded-full pl-8 pr-12`,"aria-label":`Search assets`,placeholder:`Search assets`,value:e,onChange:e=>t(e.target.value)}),k.jsx(ii,{"aria-label":`Clear search`,variant:`ghost`,className:`absolute right-1 top-1/2 -translate-y-1/2 text-sh-muted transition-opacity duration-200 enabled:hover:border-transparent enabled:hover:bg-transparent disabled:opacity-0 motion-reduce:transition-none`,onMouseDown:e=>e.preventDefault(),disabled:!e,onClick:()=>{t(``),n.current.focus()},children:k.jsx(Cr,{"aria-hidden":`true`,size:12})})]})},"./examples/IconButton/06-Chart-zoom.jsx":function(){let[e,t]=C.useState(100);return k.jsxs(`div`,{className:`grid justify-items-center gap-2`,children:[k.jsxs(`div`,{role:`group`,"aria-label":`Chart zoom`,className:`flex gap-0.5 rounded-full border border-sh-edge bg-sh-track p-0.5`,children:[k.jsx(ii,{variant:`secondary`,"aria-label":`Zoom out`,disabled:e===50,onClick:()=>t(e-25),children:k.jsx(ei,{size:15,"aria-hidden":`true`})}),k.jsx(ii,{variant:`secondary`,"aria-label":`Reset zoom`,onClick:()=>t(100),children:k.jsx(un,{size:15,"aria-hidden":`true`})}),k.jsx(ii,{variant:`secondary`,"aria-label":`Zoom in`,disabled:e===200,onClick:()=>t(e+25),children:k.jsx(Tr,{size:15,"aria-hidden":`true`})})]}),k.jsxs(`output`,{className:`text-sm text-sh-muted tabular-nums`,children:[e,`%`]})]})},"./examples/IconButton.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`grid justify-items-center gap-2`,"aria-live":`polite`,children:[k.jsxs(`span`,{className:`flex items-center gap-2`,children:[k.jsx(`img`,{alt:``,src:e?L:R,width:`22`,height:`22`}),e?`USDC`:`ETH`]}),k.jsx(ii,{"aria-label":`Reverse swap direction`,className:`relative size-10 min-h-10 border-4 border-sh-canvas after:absolute after:-inset-1 active:scale-[0.96]`,variant:`secondary`,onClick:()=>t(!e),children:k.jsx(ge,{size:15,"aria-hidden":`true`})}),k.jsxs(`span`,{className:`flex items-center gap-2`,children:[k.jsx(`img`,{alt:``,src:e?R:L,width:`22`,height:`22`}),e?`ETH`:`USDC`]})]})},"./examples/IconStack/01-Compact-header.jsx":function(){let[e,t]=C.useState(cs[0]);return k.jsx(bi,{trigger:k.jsxs(k.Fragment,{children:[k.jsxs(xi,{variant:`header`,children:[k.jsx(`img`,{src:e.icon,alt:``}),k.jsx(`img`,{src:L,alt:``})]}),k.jsxs(`span`,{className:`grid gap-1 text-left`,children:[k.jsxs(gi,{variant:`strong`,children:[e.symbol,`/USDCx`]}),k.jsxs(M,{variant:`caption`,muted:!0,children:[e.fee,` fee`]})]}),k.jsx(E,{size:14,"aria-hidden":`true`})]}),items:cs.map(e=>({label:e.symbol+`/USDCx`,onSelect:()=>t(e)}))})},"./examples/IconStack/02-Feature-heading.jsx":function(){return k.jsxs(`div`,{className:`grid w-full max-w-[368px] grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 px-5 py-4`,children:[k.jsxs(xi,{variant:`feature`,className:`min-[700px]:row-span-2`,children:[k.jsx(`img`,{src:R,alt:``}),k.jsx(`img`,{src:L,alt:``})]}),k.jsx(hi,{level:2,children:`ETH / USDCx`}),k.jsxs(`div`,{className:`col-span-full flex flex-wrap items-center gap-2 min-[700px]:col-start-2`,children:[k.jsx(ai,{children:`0.05%`}),k.jsxs(ai,{tone:`success`,children:[k.jsx(ar,{size:12,"aria-hidden":`true`}),`Confidential`]})]})]})},"./examples/IconStack/03-Inline-icons.jsx":function(){return k.jsxs(xi,{variant:`inline`,children:[k.jsx(P,{symbol:`ETH`,src:R}),k.jsx(P,{symbol:`BTC`,src:vo}),k.jsx(P,{symbol:`DAI`})]})},"./examples/IconStack.jsx":function(){return k.jsxs(fi,{label:`Markets`,className:`min-w-48`,children:[k.jsx(`thead`,{children:k.jsx(`tr`,{children:k.jsx(`th`,{scope:`col`,children:`Market`})})}),k.jsx(`tbody`,{children:k.jsx(`tr`,{children:k.jsx(`td`,{className:`py-3`,children:k.jsxs(`div`,{className:`flex min-h-11 items-center gap-2 min-[800px]:gap-3`,children:[k.jsxs(xi,{children:[k.jsx(`img`,{src:R,alt:``}),k.jsx(`img`,{src:L,alt:``})]}),k.jsxs(`div`,{className:`grid gap-1`,children:[k.jsx(`span`,{className:`text-sm font-medium`,children:`ETH / USDCx`}),k.jsx(`span`,{className:`text-xs leading-[18px] text-[var(--sh-muted)]`,children:`0.05%`})]})]})})})})]})},"./examples/Input/01-Search-with-live-results.jsx":function(){let[e,t]=C.useState(``),n=ls.filter(({name:t,symbol:n})=>(t+` `+n).toLowerCase().includes(e.trim().toLowerCase()));return k.jsxs(`div`,{className:`grid w-full max-w-96 gap-3`,children:[k.jsxs(`label`,{className:`relative flex items-center`,children:[k.jsx(tr,{className:`pointer-events-none absolute left-3.5 text-sh-muted`,size:14,"aria-hidden":`true`}),k.jsx(oi,{"aria-label":`Search tokens`,placeholder:`Search by Name or Symbol`,className:`min-h-[52px] pl-10 text-base`,autoComplete:`off`,value:e,onChange:e=>t(e.target.value)})]}),k.jsxs(`div`,{role:`status`,className:`divide-y divide-sh-tint`,children:[n.map(({name:e,symbol:t,src:n})=>k.jsxs(`div`,{className:`flex min-h-14 items-center gap-3 py-3`,children:[k.jsx(`img`,{src:n,alt:``,width:`32`,height:`32`}),k.jsxs(`span`,{className:`font-medium`,children:[t,k.jsx(`small`,{className:`block font-normal text-sh-muted`,children:e})]})]},t)),!n.length&&k.jsx(`p`,{className:`py-12 text-center text-sh-muted`,children:`No tokens found.`})]})]})},"./examples/Input/02-Character-counter.jsx":function(){let[e,t]=C.useState(`market-maker-bot`),n=C.useId();return k.jsxs(`div`,{className:`grid w-full max-w-80 gap-2`,children:[k.jsxs(`label`,{className:`grid gap-2`,children:[`API key name`,k.jsx(oi,{value:e,placeholder:`Key name (e.g. market-maker-bot)`,maxLength:64,"aria-describedby":n,onChange:e=>t(e.target.value)})]}),k.jsxs(`span`,{id:n,className:`text-right text-xs tabular-nums text-sh-muted`,children:[e.length,` / `,64]})]})},"./examples/Input/03-Inline-validation.jsx":function(){let[e,t]=C.useState(`0x1234`),n=C.useId(),r=!/^0x[0-9a-f]{40}$/i.test(e);return k.jsxs(`label`,{className:`grid w-full max-w-96 gap-1.5 text-xs text-sh-action`,children:[`Recipient address`,k.jsx(oi,{className:`min-h-12 font-mono text-sm`,autoComplete:`off`,spellCheck:!1,value:e,"aria-invalid":r,"aria-describedby":r?n:void 0,onChange:e=>t(e.target.value.trim())}),k.jsx(`span`,{className:`text-sh-muted`,children:`Use an Ethereum address.`}),r&&k.jsx(`span`,{role:`alert`,id:n,className:`text-sh-error`,children:`Enter 0x followed by 40 hexadecimal digits.`})]})},"./examples/Input/04-Show-or-hide-text.jsx":function(){let[e,t]=C.useState(!1),n=C.useId();return k.jsxs(`div`,{className:`grid w-full max-w-80 gap-2`,children:[k.jsx(`label`,{htmlFor:n,children:`API key`}),k.jsxs(`div`,{className:`flex gap-2`,children:[k.jsx(oi,{id:n,type:e?`text`:`password`,className:`min-w-0 font-mono`,defaultValue:`example-key-1234`,autoComplete:`off`}),k.jsx(j,{variant:`secondary`,"aria-controls":n,onClick:()=>t(!e),children:e?`Hide`:`Show`})]})]})},"./examples/Input/05-Read-only-and-disabled.jsx":function(){return k.jsxs(`div`,{className:`grid w-full max-w-80 gap-4`,children:[k.jsxs(`label`,{className:`grid gap-2`,children:[`User address (read only)`,k.jsx(oi,{readOnly:!0,value:`0x1234567890abcdef1234567890abcdef12345678`,onFocus:e=>e.target.select()})]}),k.jsxs(`label`,{className:`grid gap-2 text-sh-muted`,children:[`Token ID (disabled)`,k.jsx(oi,{disabled:!0,value:`USDC`})]})]})},"./examples/Input.jsx":function(){return k.jsxs(`label`,{className:`flex w-full max-w-96 flex-wrap items-center gap-2 text-xs`,children:[`User address`,k.jsx(oi,{maxLength:128,spellCheck:!1,className:`min-w-36 flex-1`,autoComplete:`off`})]})},"./examples/ListRow/01-Status-list.jsx":function(){let[e,t]=C.useState(null);return k.jsxs(k.Fragment,{children:[k.jsx(`ul`,{className:`w-full max-w-96 divide-y divide-sh-tint`,children:us.map(e=>k.jsx(`li`,{children:k.jsxs(ia,{leading:k.jsx(P,{symbol:`USDC`,size:`sm`,src:L}),description:k.jsxs(`span`,{className:`mt-2 flex flex-wrap gap-x-3 gap-y-1`,children:[k.jsx(`span`,{className:`text-sh-action`,children:e.status}),e.time]}),trailing:k.jsx(ii,{"aria-label":`View transfer from `+e.route,variant:`ghost`,size:`sm`,"aria-haspopup":`dialog`,onClick:()=>t(e),children:k.jsx(tt,{size:16,"aria-hidden":`true`})}),children:[k.jsx(`span`,{className:`block font-semibold`,children:e.route}),k.jsx(`span`,{className:`text-sh-action`,children:e.amount})]})},e.route))}),k.jsx(N,{title:`Transfer details`,open:e!==null,onOpenChange:e=>{e||t(null)},children:e&&k.jsx(ia,{description:e.status,trailing:e.amount,children:e.route})})]})},"./examples/ListRow/02-Preference-control.jsx":function(){let[e,t]=C.useState(`dark`);return k.jsx(A,{className:`w-full max-w-80 rounded-2xl px-5`,mode:e,children:k.jsx(ia,{description:e===`dark`?`Dark`:`Light`,trailing:k.jsx(xa,{mode:e,onModeChange:t}),children:`Appearance`})})},"./examples/ListRow/03-Expandable-details.jsx":function(){return k.jsxs(la,{summary:`1 ETH = 2,500 USDC`,className:`w-full max-w-96 text-sm`,children:[k.jsx(ia,{trailing:`0.01%`,children:k.jsx(`span`,{className:`text-sh-muted`,children:`Price Impact`})}),k.jsx(ia,{trailing:`0.05%`,children:k.jsx(`span`,{className:`text-sh-muted`,children:`Swap Fee`})})]})},"./examples/ListRow.jsx":function(){return k.jsx(`div`,{className:`w-full max-w-96 px-5`,children:k.jsx(ia,{description:k.jsx(`span`,{className:`mt-1 block font-mono`,children:`0x1234…5678`}),leading:k.jsx(P,{symbol:`ETH`,src:R}),trailing:k.jsxs(`div`,{className:`text-right text-sh-action`,children:[k.jsx(Ei,{value:125n,decimals:2}),k.jsx(`small`,{className:`mt-1`,children:k.jsx(Ei,{value:2500n,prefix:`$`})})]}),children:k.jsx(`strong`,{className:`font-semibold`,children:`ETH`})})})},"./examples/NonIdealState/01-No-search-results.jsx":function(){let[e,t]=C.useState(`Gold`),n=[`Bitcoin`,`Ethereum`].filter(t=>t.toLowerCase().includes(e.toLowerCase()));return k.jsxs(`div`,{className:`grid w-full max-w-xs gap-2`,children:[k.jsx(oi,{type:`search`,"aria-label":`Search`,value:e,onChange:e=>t(e.target.value)}),n.length?k.jsx(`output`,{children:n.join(`, `)}):k.jsx(Ca,{variant:`compact`,title:`No tokens found.`,action:k.jsx(j,{size:`md`,onClick:()=>t(``),children:`Clear search`})})]})},"./examples/NonIdealState/02-First-item.jsx":function(){let[e,t]=C.useState(!1);return e?k.jsx(`div`,{role:`status`,children:k.jsx(Ci,{symbol:`ETH`,src:R})}):k.jsx(Ca,{variant:`card`,label:`Asset registry`,title:`No assets are registered yet`,description:`Registered assets will appear here with their symbols, precision and addresses.`,action:k.jsxs(j,{onClick:()=>t(!0),children:[k.jsx(wn,{size:14,"aria-hidden":`true`}),`Refresh registry`]})})},"./examples/NonIdealState/03-Decorative-icon.jsx":function(){return k.jsx(Ca,{title:`Reconnect to see your positions`,icon:k.jsx(ar,{strokeWidth:1.5}),description:`View your assets, liquidity positions, history, and pending claims.`})},"./examples/NonIdealState/04-Access-required.jsx":function(){let[e,t]=C.useState(!1);return e?k.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[k.jsx(Ti,{value:`0x1234567890abcdef1234567890abcdef12345678`}),k.jsx(j,{variant:`secondary`,onClick:()=>t(!1),children:`Disconnect`})]}):k.jsx(Ca,{icon:k.jsx(sr,{strokeWidth:1.5}),title:`Connect to see your positions`,description:`View your assets, liquidity positions, history, and pending claims.`,action:k.jsx(j,{onClick:()=>t(!0),children:`Connect demo wallet`})})},"./examples/NonIdealState/05-Retry-a-request.jsx":function(){let[e,t]=C.useState(!0);return e?k.jsx(Ca,{icon:k.jsx(wt,{strokeWidth:1.5}),role:`alert`,title:`This view could not be loaded.`,description:`Your wallet and transaction state have not changed. Try loading the current view again.`,action:k.jsx(j,{onClick:()=>t(!1),children:`Try again`})}):k.jsx(`output`,{children:`View loaded`})},"./examples/NonIdealState/06-Page-not-found.jsx":function(){return k.jsx(Ca,{variant:`card`,label:`Not found`,title:`This view does not exist.`,description:`Return to the component catalog to find another example.`,action:k.jsx(`a`,{className:`sh-button min-h-12`,"data-variant":`primary`,"data-size":`lg`,href:`#components`,children:`View components`})})},"./examples/NonIdealState/07-Check-in-progress.jsx":function(){return k.jsx(`div`,{"aria-busy":`true`,className:`w-full`,children:k.jsx(Ca,{variant:`card`,label:`Asset registry`,title:`Loading registered assets`,description:`We are checking the registry for assets you can trade or receive.`})})},"./examples/NonIdealState/08-No-data-for-a-period.jsx":function(){let[e,t]=C.useState(!1);return e?k.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[k.jsx(`output`,{children:`12 completed scans`}),k.jsx(j,{variant:`secondary`,onClick:()=>t(!1),children:`This week`})]}):k.jsx(Ca,{icon:k.jsx(Se,{strokeWidth:1.5}),title:`No completed scans in this window`,action:k.jsx(j,{variant:`secondary`,onClick:()=>t(!0),children:`All time`})})},"./examples/NonIdealState.jsx":function(){return k.jsx(`div`,{className:`w-full rounded-3xl bg-[var(--sh-panel)]`,children:k.jsx(Ca,{icon:k.jsx(yr,{strokeWidth:1.5}),title:`Scores are unavailable.`,description:`Configure a season and policy, then wait for the worker refresh.`})})},"./examples/NumericInput/01-Whole-numbers.jsx":function(){let[e,t]=C.useState(`3`);return k.jsxs(`label`,{className:`grid w-full max-w-80 gap-2`,children:[`Withdrawal percentage`,k.jsx(_a,{precision:0,value:e,onValueChange:t})]})},"./examples/NumericInput/02-High-precision.jsx":function(){let[e,t]=C.useState(`0.000000000000000001`);return k.jsxs(`label`,{className:`grid w-full max-w-80 gap-2`,children:[`Amount (ETH)`,k.jsx(_a,{precision:18,value:e,onValueChange:t})]})},"./examples/NumericInput/03-Percentage-limit.jsx":function(){let[e,t]=C.useState(`60`),n=C.useId(),r=Number(e)<.01||Number(e)>50;return k.jsxs(`div`,{className:`grid w-full max-w-96 gap-2`,children:[k.jsx(`p`,{className:`text-sm text-sh-muted`,children:`Maximum price movement before a swap stops.`}),k.jsx(`div`,{role:`group`,"aria-label":`Slippage presets`,className:`grid grid-cols-3 gap-1.5`,children:[.1,.5,1].map(n=>k.jsxs(ba,{className:`min-h-11 min-w-0 justify-center`,pressed:Number(e)===n,onPressedChange:()=>t(String(n)),children:[n.toFixed(2),`%`]},n))}),k.jsxs(`label`,{className:`flex min-h-12 items-center gap-2 rounded-[5px] border border-sh-tint bg-sh-edge px-3.5 text-sh-action focus-within:border-sh-ring has-[[aria-invalid=true]]:border-sh-error`,children:[k.jsx(_a,{"aria-label":`Slippage tolerance`,precision:2,value:e,onValueChange:t,"aria-invalid":r,"aria-describedby":n,className:`min-h-0 min-w-0 flex-1 rounded-none border-0 bg-transparent p-0 font-mono text-base tabular-nums`}),k.jsx(`span`,{"aria-hidden":`true`,children:`%`})]}),k.jsx(`p`,{id:n,role:r?`alert`:void 0,className:r?`text-sm text-sh-error`:`text-sm text-sh-muted`,children:r?`Enter a value from 0.01% to 50%.`:`Allowed range 0.01%–50%.`})]})},"./examples/NumericInput/04-Custom-percentage.jsx":function(){let[e,t]=C.useState(`50`),n=C.useId(),r=Number(e),i=e!==``&&(!Number.isInteger(r)||r<1||r>100);return k.jsxs(`div`,{className:`grid w-full max-w-96 gap-[calc(.75*var(--sh-unit))]`,children:[k.jsx(`div`,{role:`group`,"aria-label":`Percentage presets`,className:`flex gap-[calc(.375*var(--sh-unit))]`,children:[25,50,75,100].map(e=>k.jsxs(ba,{className:`h-[calc(2.75*var(--sh-unit))] min-w-0 flex-1 justify-center`,pressed:r===e,onPressedChange:()=>t(String(e)),children:[e,`%`]},e))}),k.jsxs(`label`,{className:`flex min-h-11 items-center gap-[calc(.5*var(--sh-unit))] rounded-[20px] border border-transparent bg-sh-fill px-[calc(.75*var(--sh-unit))] text-[calc(.875*var(--sh-unit))] text-sh-strong tabular-nums hover:border-sh-tint hover:bg-sh-hover focus-within:border-sh-field-line has-[[aria-invalid=true]]:border-sh-error`,children:[k.jsx(_a,{"aria-label":`Custom percentage`,"aria-describedby":i?n:void 0,"aria-invalid":i,placeholder:`Custom`,precision:2,value:e,onValueChange:t,className:`min-h-0 min-w-0 flex-1 rounded-none border-0 bg-transparent p-0 placeholder:text-sh-muted`}),k.jsx(`span`,{"aria-hidden":`true`,children:`%`})]}),i&&k.jsx(`p`,{id:n,role:`alert`,className:`font-light text-sh-error`,children:`Enter a whole number from 1% to 100%.`})]})},"./examples/NumericInput/05-Paired-range-bounds.jsx":function(){return k.jsxs(`div`,{role:`group`,"aria-label":`Range relative to 100`,className:`grid w-full max-w-96 gap-[calc(.5*var(--sh-unit))] min-[800px]:grid-cols-2`,children:[k.jsx(ds,{label:`Min`,initial:`90`}),k.jsx(ds,{label:`Max`,initial:`110`})]})},"./examples/NumericInput.jsx":function(){let[e,t]=C.useState(`12.50`);return k.jsxs(`label`,{className:`flex min-h-[52px] w-full max-w-96 items-center gap-3 rounded-[20px] border border-transparent bg-sh-fill px-4 py-3 focus-within:border-sh-field-line`,children:[k.jsx(`span`,{className:`shrink-0 text-[13px] text-sh-muted`,children:`1 SOL =`}),k.jsx(_a,{"aria-label":`Price`,precision:2,value:e,onValueChange:t,placeholder:`1.0`,className:`min-h-0 min-w-0 flex-1 rounded-none border-0 bg-transparent p-0 font-mono text-xl font-medium tabular-nums`}),k.jsx(`span`,{className:`text-sm font-medium text-sh-action`,children:`USDC`})]})},"./examples/PageHeader/01-Add-an-item.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`grid w-full min-w-0 gap-5 [&_h1]:text-2xl`,children:[k.jsx(aa,{title:`All Pools`,actions:k.jsxs(j,{variant:`secondary`,onClick:()=>t(!0),children:[k.jsx(Sn,{size:15,"aria-hidden":`true`}),` Provide liquidity`]})}),k.jsxs(I,{"aria-label":`All pools summary`,children:[k.jsx(I.Item,{label:`TVL`,value:`$1.22M`}),k.jsx(I.Item,{label:`24H Volume`,value:`$118.31K`}),k.jsx(I.Item,{label:`7D Volume`,value:`$828.60K`}),k.jsx(I.Item,{label:`7D Fees`,value:`$888.58`})]}),k.jsx(N,{title:`Provide liquidity`,open:e,onOpenChange:t,children:k.jsx(`p`,{children:`Connect a wallet to select a pool.`})})]})},"./examples/PageHeader/02-Filter-by-status.jsx":function(){let[e,t]=C.useState(!1);return k.jsx(`div`,{className:`w-full`,children:k.jsx(aa,{title:`Liquidity Positions`,description:e?`Active positions`:`All positions`,actions:k.jsx(ba,{pressed:e,onPressedChange:t,children:`Active only`})})})},"./examples/PageHeader/03-View-options.jsx":function(){let[e,t]=C.useState(`chart`),[n,r]=C.useState(!0),i=C.useId();return k.jsxs(`div`,{className:`grid w-full min-w-0 [&_h1]:text-xl [&_h1]:text-sh-muted [&_header]:items-center [&_header>div:first-child]:basis-auto`,children:[k.jsx(aa,{title:`Assets`,actions:k.jsxs(`div`,{className:`flex items-center gap-2`,children:[n&&k.jsx(si,{label:`Assets view`,options:[{value:`chart`,label:`Chart`},{value:`list`,label:`List`}],value:e,onChange:t}),k.jsx(ii,{variant:`ghost`,size:`sm`,"aria-expanded":n,"aria-controls":i,"aria-label":n?`Collapse assets`:`Expand assets`,onClick:()=>r(!n),children:n?k.jsx(it,{size:16}):k.jsx(ut,{size:16})})]})}),k.jsx(`div`,{id:i,inert:!n,"aria-hidden":!n,className:`grid transition-[grid-template-rows] duration-240 ease-out motion-reduce:transition-none ${n?`grid-rows-[1fr]`:`grid-rows-[0fr]`}`,children:k.jsx(`div`,{className:`min-h-0 overflow-hidden`,children:k.jsx(`div`,{className:`pt-5`,children:e===`chart`?k.jsxs(`div`,{className:`flex flex-wrap items-center justify-center gap-6`,children:[k.jsxs(`svg`,{viewBox:`0 0 100 100`,className:`size-32 -rotate-90 fill-none stroke-[14px]`,"aria-hidden":`true`,children:[k.jsx(`circle`,{cx:`50`,cy:`50`,r:`42`,className:`stroke-sh-muted`}),k.jsx(`circle`,{cx:`50`,cy:`50`,r:`42`,className:`stroke-sh-strong`,pathLength:`100`,strokeDasharray:fs[0].share+` 100`})]}),k.jsx(`ul`,{className:`grid gap-2 tabular-nums`,children:fs.map(({symbol:e,share:t})=>k.jsxs(`li`,{className:`flex items-center gap-2`,children:[k.jsx(`span`,{className:`size-2 rounded-full bg-sh-muted [li:first-child_&]:bg-sh-strong`}),e,` `,k.jsxs(`span`,{className:`ms-auto`,children:[t,`%`]})]},e))})]}):k.jsxs(fi,{label:`Wallet assets`,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`col`,children:`Asset`}),k.jsx(`th`,{scope:`col`,className:`text-end`,children:`Value`})]})}),k.jsx(`tbody`,{children:fs.map(({symbol:e,value:t})=>k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:e}),k.jsx(`td`,{className:`text-end tabular-nums`,children:t})]},e))})]})})})})]})},"./examples/PageHeader.jsx":function(){return k.jsx(`div`,{className:`w-full`,children:k.jsx(aa,{title:`Configure a liquidity position.`,description:`Select a market, set the price range, and confirm the position in your wallet.`})})},"./examples/Pagination/01-Table-pages.jsx":function(){let[e,t]=C.useState(1),n=(e-1)*2;return k.jsxs(`div`,{className:`grid w-full min-w-0 overflow-hidden rounded-3xl border border-sh-edge bg-sh-panel`,children:[k.jsxs(fi,{label:`Markets`,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`col`,children:`#`}),k.jsx(`th`,{scope:`col`,children:`Market`})]})}),k.jsx(`tbody`,{children:ps.slice(n,n+2).map(({symbol:e,icon:t,fee:r},i)=>k.jsxs(`tr`,{children:[k.jsx(`td`,{children:n+i+1}),k.jsx(`th`,{scope:`row`,children:k.jsxs(`span`,{className:`flex min-h-11 items-center gap-2 min-[800px]:gap-3`,children:[k.jsxs(xi,{children:[k.jsx(`img`,{src:t,alt:``}),k.jsx(`img`,{src:L,alt:``})]}),k.jsxs(`span`,{className:`grid gap-1 text-left`,children:[k.jsxs(`span`,{className:`text-sm font-medium whitespace-nowrap`,children:[e,` / USDCx`]}),k.jsx(`span`,{className:`text-xs font-normal text-sh-muted`,children:r})]})]})})]},e))})]}),k.jsx(mi,{label:`Market pages`,page:e,pageCount:Math.ceil(ps.length/2),onPageChange:t})]})},"./examples/Pagination/02-Rows-per-page.jsx":function(){let[e,t]=C.useState(1),[n,r]=C.useState(25);return k.jsxs(`div`,{className:`grid w-full max-w-sm gap-3`,children:[k.jsxs(`label`,{className:`flex items-center gap-2`,children:[`Rows per page`,k.jsx(ga,{value:n,onChange:e=>{r(Number(e.target.value)),t(1)},children:[10,25,50].map(e=>k.jsx(`option`,{children:e},e))})]}),k.jsxs(`output`,{className:`tabular-nums`,children:[(e-1)*n+1,`–`,Math.min(e*n,42),` of `,42,` rows`]}),k.jsx(mi,{page:e,pageCount:Math.ceil(42/n),onPageChange:t})]})},"./examples/Pagination/03-Disabled-navigation.jsx":function(){let[e,t]=C.useState(3),[n,r]=C.useState(!0);return k.jsxs(`div`,{className:`grid w-full max-w-sm gap-3`,children:[k.jsx(va,{checked:n,onChange:e=>r(e.target.checked),children:`Lock current page`}),k.jsx(mi,{page:e,pageCount:5,disabled:n,onPageChange:t})]})},"./examples/Pagination/04-Cursor-navigation.jsx":function(){let[e,t]=C.useState([`start`]),n=ms[e.at(-1)];return k.jsxs(`div`,{className:`grid min-w-0 w-full overflow-hidden rounded-3xl border border-sh-edge bg-sh-panel`,children:[k.jsxs(fi,{label:`Report status`,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`col`,children:`Month`}),k.jsx(`th`,{scope:`col`,children:`Pending`}),k.jsx(`th`,{scope:`col`,children:`Completed`})]})}),k.jsx(`tbody`,{children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:n.name}),k.jsx(`td`,{children:n.pending}),k.jsx(`td`,{children:n.completed})]})})]}),k.jsx(mi,{page:e.length,hasNext:n.next!==null,onPageChange:r=>t(r<e.length?e.slice(0,r):[...e,n.next])})]})},"./examples/Pagination.jsx":function(){let[e,t]=C.useState(2);return k.jsx(mi,{page:e,pageCount:8,onPageChange:t})},"./examples/Popover/01-Display-preferences.jsx":function(){let[e,t]=C.useState(!1);return k.jsx(yi,{trigger:e?`1.234567 BTC`:`1.23 BTC`,children:k.jsx(va,{checked:e,onChange:e=>t(e.target.checked),children:`Show all decimals`})})},"./examples/Popover/02-Edit-a-label.jsx":function(){let[e,t]=C.useState(`Savings`);return k.jsx(yi,{trigger:e||`Add label`,children:k.jsxs(`label`,{className:`grid gap-2`,children:[`Account label`,k.jsx(oi,{value:e,maxLength:18,onChange:e=>t(e.target.value)})]})})},"./examples/Popover/03-Keyboard-shortcuts.jsx":function(){return k.jsx(yi,{trigger:`Keyboard shortcuts`,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-3 text-sm`,children:[k.jsx(`dt`,{children:`Next control`}),k.jsx(`dd`,{children:k.jsx(`kbd`,{children:`Tab`})}),k.jsx(`dt`,{children:`Activate`}),k.jsx(`dd`,{children:k.jsx(`kbd`,{children:`Enter`})}),k.jsx(`dt`,{children:`Close panel`}),k.jsx(`dd`,{children:k.jsx(`kbd`,{children:`Esc`})})]})})},"./examples/Popover/04-Wallet-summary.jsx":function(){let[e,t]=C.useState(!0),n=`0x1234567890abcdef1234567890abcdef12345678`;return e?k.jsx(yi,{trigger:k.jsxs(`span`,{className:`flex items-center gap-1.5 text-xs`,children:[k.jsx(xr,{size:18,"aria-hidden":`true`}),`Ethereum · `,k.jsx(Ti,{value:n,copyable:!1}),k.jsx(E,{size:11,"aria-hidden":`true`})]}),children:k.jsxs(`div`,{className:`grid text-sm`,children:[k.jsx(Ti,{value:n}),k.jsx(ua,{className:`min-h-11`,href:`https://etherscan.io/address/`+n,children:`View on explorer`}),k.jsxs(`button`,{type:`button`,className:`flex min-h-11 cursor-pointer items-center gap-2 text-sh-error`,onClick:()=>t(!1),children:[k.jsx(fn,{size:12,"aria-hidden":`true`}),` Disconnect`]})]})}):k.jsx(j,{onClick:()=>t(!0),children:`Connect Wallet`})},"./examples/Popover/05-Slippage-settings.jsx":function(){let[e,t]=C.useState(`1`);return k.jsx(yi,{trigger:k.jsxs(k.Fragment,{children:[k.jsx(rr,{size:15,"aria-hidden":`true`}),k.jsx(`span`,{className:`sr-only`,children:`Slippage`})]}),children:k.jsxs(`div`,{className:`grid gap-3 text-sm`,children:[k.jsxs(`div`,{className:`flex items-center justify-between text-sh-label`,children:[`Maximum Slippage`,k.jsx(`output`,{children:e&&e!==`.`?Number(e).toFixed(2)+`%`:`—`})]}),k.jsx(`p`,{className:`text-xs text-sh-muted`,children:`Maximum price movement before a swap stops.`}),k.jsx(`div`,{role:`group`,"aria-label":`Slippage presets`,className:`grid grid-cols-3 gap-1.5`,children:[.1,.5,1].map(n=>k.jsxs(ba,{className:`min-h-11 min-w-0 justify-center px-1`,pressed:Number(e)===n,onPressedChange:()=>t(String(n)),children:[n.toFixed(2),`%`]},n))}),k.jsxs(`label`,{className:`flex min-h-12 items-center gap-2 rounded-md border border-sh-tint bg-sh-edge px-3 focus-within:border-sh-ring`,children:[k.jsx(_a,{"aria-label":`Slippage tolerance`,value:e,onValueChange:t,precision:2,className:`min-h-0 min-w-0 flex-1 border-0 bg-transparent p-0 font-mono`}),k.jsx(`span`,{"aria-hidden":`true`,children:`%`})]})]})})},"./examples/Popover.jsx":function(){return k.jsx(yi,{trigger:`View breakdown`,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-3 text-sm tabular-nums`,children:[k.jsx(`dt`,{className:`text-sh-muted`,children:`Subtotal`}),k.jsx(`dd`,{className:`text-right`,children:`25 USDC`}),k.jsx(`dt`,{className:`text-sh-muted`,children:`Network fee`}),k.jsx(`dd`,{className:`text-right`,children:`0.12 USDC`}),k.jsx(`dt`,{className:`border-t border-sh-tint pt-3 font-medium`,children:`Total`}),k.jsx(`dd`,{className:`border-t border-sh-tint pt-3 text-right font-medium`,children:`25.12 USDC`})]})})},"./examples/Progress/01-Progress-ring.jsx":function(){return k.jsxs(`div`,{className:`flex items-center gap-3`,children:[k.jsx(Ta,{label:`Confirmations`,value:3,max:4,variant:`ring`}),k.jsx(`span`,{children:`3 of 4 confirmations`})]})},"./examples/Progress/02-Unknown-duration.jsx":function(){return k.jsxs(`div`,{className:`grid w-full max-w-xs gap-3`,children:[k.jsx(`span`,{children:`Preparing transaction…`}),k.jsx(Ta,{label:`Transaction preparation`})]})},"./examples/Progress/03-Task-count.jsx":function(){let[e,t]=C.useState(1);return k.jsxs(`div`,{className:`grid w-full max-w-xs gap-3`,children:[k.jsxs(`output`,{children:[e,` of 5 transfers complete`]}),k.jsx(Ta,{label:`Transfers`,value:e,max:5}),k.jsx(j,{onClick:()=>t(e===5?0:e+1),children:e===5?`Reset`:`Confirm next transfer`})]})},"./examples/Progress/04-Proof-progress.jsx":function(){let[e,t]=C.useState(65);return k.jsxs(`div`,{className:`flex w-full max-w-80 flex-col items-center text-center`,children:[k.jsx(`div`,{className:`mb-6 flex h-24 items-center [&>.sh-ring]:w-24 [&>.sh-ring]:text-[18px]`,children:k.jsx(Ta,{variant:`ring`,label:`Estimated transaction progress`,value:e})}),k.jsx(hi,{level:3,size:`sm`,className:`mb-2`,children:e===100?`Transfer complete`:`Sending 25 USDC`}),k.jsx(M,{as:`p`,muted:!0,className:`min-h-[3lh]`,children:e===100?`The network confirmed your transfer.`:`Waiting for the network to confirm your transfer.`}),k.jsx(`input`,{className:`w-full accent-sh-primary`,type:`range`,"aria-label":`Estimated percentage`,value:e,onChange:e=>t(e.target.valueAsNumber)})]})},"./examples/Progress.jsx":function(){let[e,t]=C.useState(65);return k.jsxs(`div`,{className:`grid w-full max-w-xs gap-3`,children:[k.jsxs(`output`,{children:[`Wallet sync · `,e,`%`]}),k.jsx(Ta,{label:`Wallet sync`,value:e}),k.jsx(`input`,{type:`range`,className:`accent-sh-primary`,"aria-label":`Sync percentage`,value:e,onChange:e=>t(e.target.valueAsNumber)})]})},"./examples/RadioGroup/00-Chart-time-range.jsx":function(){let[e,t]=C.useState(`1M`);return k.jsx(`div`,{className:`max-w-full overflow-x-auto p-2`,children:k.jsx(`div`,{className:`w-max`,children:k.jsx(si,{label:`Chart time range`,options:[`1H`,`1D`,`1W`,`1M`,`1Y`,`All`].map(e=>({value:e,label:e})),value:e,onChange:t})})})},"./examples/RadioGroup/01-Unit-switcher.jsx":function(){let[e,t]=C.useState(`ETH`);return k.jsxs(`div`,{className:`grid justify-items-center gap-4`,children:[k.jsx(`output`,{children:k.jsxs(gi,{variant:`strong`,children:[`1 `,e,` = `,{ETH:`2,500 USDC`,USDC:`0.0004 ETH`}[e]]})}),k.jsx(si,{label:`Display unit`,value:e,onChange:t,options:[{value:`ETH`,label:`ETH`},{value:`USDC`,label:`USDC`}]})]})},"./examples/RadioGroup/02-Disabled-option.jsx":function(){let[e,t]=C.useState(`price`);return k.jsxs(`div`,{className:`grid min-w-0 justify-items-center gap-3`,children:[k.jsx(`div`,{className:`max-w-full overflow-x-auto p-1`,children:k.jsx(`div`,{className:`w-max`,children:k.jsx(si,{label:`Pool chart`,value:e,onChange:t,options:[{value:`price`,label:`Price`},{value:`volume`,label:`Volume`},{value:`liquidity`,label:`Liquidity`},{value:`depth`,label:`Depth`,disabled:!0}]})})}),k.jsx(`small`,{className:`text-sh-muted`,children:`No depth data for this market.`})]})},"./examples/RadioGroup/03-Disabled-group.jsx":function(){let[e,t]=C.useState(!0),[n,r]=C.useState(`chart`);return k.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[k.jsx(va,{checked:e,onChange:e=>t(e.target.checked),children:`Lock view`}),k.jsx(si,{label:`Assets view`,disabled:e,value:n,onChange:r,options:[{value:`chart`,label:`Chart`},{value:`list`,label:`List`}]})]})},"./examples/RadioGroup/04-Form-submission.jsx":function(){let[e,t]=C.useState(`Full Range`),[n,r]=C.useState(``);return k.jsxs(`form`,{className:`grid w-full max-w-96 gap-3 [&_label]:flex-1`,onSubmit:e=>{e.preventDefault(),r(new FormData(e.currentTarget).get(`range`))},children:[k.jsx(si,{label:`Price range`,name:`range`,value:e,onChange:t,options:[`Full Range`,`Custom`].map(e=>({value:e,label:e}))}),k.jsx(j,{type:`submit`,disabled:e===n,children:`Save range`}),k.jsx(`output`,{className:`text-sm text-sh-muted`,children:n&&`Saved range: `+n})]})},"./examples/RadioGroup.jsx":function(){let[e,t]=C.useState(`Buy`);return k.jsx(`div`,{className:`grid w-full max-w-96 [&_label]:flex-1`,children:k.jsx(si,{label:`Trade side`,value:e,onChange:t,options:[`Buy`,`Sell`].map(e=>({value:e,label:e}))})})},"./examples/SearchInput/01-Filter-a-list.jsx":function(){let[e,t]=C.useState(``),n=hs.filter(({symbol:t,name:n})=>(t+` `+n).toLowerCase().includes(e.trim().toLowerCase()));return k.jsxs(`div`,{className:`grid w-full max-w-96 gap-4`,children:[k.jsx(ha,{"aria-label":`Search tokens`,autoComplete:`off`,placeholder:`Search by Name or Symbol`,value:e,onValueChange:t}),k.jsx(`ul`,{className:`divide-y divide-sh-tint border-t border-sh-tint`,children:n.map(({symbol:e,name:t,src:n})=>k.jsxs(`li`,{className:`flex items-center gap-3 py-3.5`,children:[k.jsx(P,{symbol:e,src:n}),k.jsxs(`div`,{className:`grid gap-1`,children:[k.jsx(`span`,{className:`font-medium`,children:e}),k.jsx(`span`,{className:`text-xs text-sh-muted`,children:t})]})]},e))}),!n.length&&k.jsx(`p`,{role:`status`,className:`py-8 text-center text-sh-muted`,children:`No tokens found.`})]})},"./examples/SearchInput/02-Submit-a-query.jsx":function(){let[e,t]=C.useState(`1234`),[n,r]=C.useState(``);return k.jsxs(`form`,{className:`grid w-full sm:w-[240px] gap-3`,onSubmit:t=>{t.preventDefault(),r(e.trim())},children:[k.jsx(ha,{"aria-label":`Search positions`,placeholder:`Search Position`,value:e,onValueChange:t}),k.jsx(j,{type:`submit`,disabled:!e.trim(),children:`Search`}),n&&k.jsxs(`output`,{children:[`Last search: `,n]})]})},"./examples/SearchInput/03-Restore-a-recent-search.jsx":function(){let[e,t]=C.useState(``);return k.jsxs(`div`,{className:`grid w-full max-w-80 gap-3`,children:[k.jsx(ha,{"aria-label":`Search markets`,placeholder:`Search Markets`,value:e,onValueChange:t,clearLabel:`Clear market search`}),k.jsx(`span`,{children:`Recent searches`}),k.jsx(`div`,{className:`flex flex-wrap gap-2`,children:[`ETH / USDCx`,`SOL / USDCx`].map(e=>k.jsx(j,{size:`sm`,variant:`secondary`,onClick:()=>t(e),children:e},e))})]})},"./examples/SearchInput.jsx":function(){let[e,t]=C.useState(``);return k.jsx(`div`,{className:`w-full sm:w-[240px]`,children:k.jsx(ha,{"aria-label":`Search markets`,placeholder:`Search Markets`,value:e,onValueChange:t})})},"./examples/Select/01-Group-options.jsx":function(){return k.jsxs(`label`,{className:`grid w-full max-w-80 gap-2 text-xs`,children:[`Snapshot`,k.jsxs(ga,{children:[k.jsx(`option`,{children:`Latest ranks`}),k.jsxs(`optgroup`,{label:`Current season`,children:[k.jsx(`option`,{children:`2026-01-15 00:00 UTC`}),k.jsx(`option`,{children:`2026-01-14 00:00 UTC`})]}),k.jsxs(`optgroup`,{label:`Previous season`,children:[k.jsx(`option`,{children:`2025-12-31 00:00 UTC`}),k.jsx(`option`,{children:`2025-12-30 00:00 UTC`})]})]})]})},"./examples/Select/02-Require-a-choice.jsx":function(){return k.jsxs(`label`,{className:`grid w-full max-w-80 gap-2 text-sm`,children:[`API key expiry`,k.jsxs(ga,{defaultValue:``,required:!0,children:[k.jsx(`option`,{value:``,disabled:!0,children:`Choose an expiry`}),k.jsx(`option`,{value:`30`,children:`30 days`}),k.jsx(`option`,{value:`90`,children:`90 days`}),k.jsx(`option`,{value:`365`,children:`1 year`}),k.jsx(`option`,{value:`never`,disabled:!0,children:`Never expires`})]})]})},"./examples/Select/03-Sort-a-list.jsx":function(){let[e,t]=C.useState(`points`),n=[...gs].sort((t,n)=>n[e]-t[e]);return k.jsxs(`div`,{className:`grid w-full max-w-80 gap-3`,children:[k.jsxs(`label`,{className:`flex flex-wrap items-center gap-2 text-xs`,children:[`Rank by`,k.jsxs(ga,{value:e,onChange:e=>t(e.target.value),children:[k.jsx(`option`,{value:`points`,children:`Total points`}),k.jsx(`option`,{value:`volume`,children:`Swap volume`}),k.jsx(`option`,{value:`deposits`,children:`LP deposits`})]})]}),k.jsx(`ol`,{className:`divide-y divide-sh-tint tabular-nums`,children:n.map(t=>k.jsxs(`li`,{className:`flex justify-between py-3`,children:[k.jsx(`span`,{className:`text-sh-muted`,children:t.address}),k.jsxs(`span`,{children:[e===`points`?``:`$`,t[e].toLocaleString(`en-US`)]})]},t.address))})]})},"./examples/Select.jsx":function(){return k.jsxs(`label`,{className:`flex flex-wrap items-center gap-2 text-xs`,children:[`Window`,k.jsxs(ga,{defaultValue:`24h`,children:[k.jsx(`option`,{value:`24h`,children:`Last 24 hours`}),k.jsx(`option`,{value:`season`,children:`Current season`})]})]})},"./examples/Skeleton/01-Profile-placeholder.jsx":function(){return k.jsxs(`div`,{role:`status`,"aria-label":`Loading asset details`,className:`grid w-full max-w-64 gap-3`,children:[k.jsxs(`div`,{className:`flex items-center gap-2`,children:[k.jsx(ci,{className:`size-8 rounded-full`}),k.jsx(ci,{className:`h-3 w-16 rounded-sm`})]}),k.jsxs(`div`,{className:`grid gap-1`,children:[k.jsx(ci,{className:`h-6 w-40`}),k.jsx(ci,{className:`h-3 w-28`})]})]})},"./examples/Skeleton/02-Activity-list.jsx":function(){let e=[`Market`,`Amount`];return k.jsx(`div`,{className:`w-full max-w-sm`,"aria-busy":`true`,children:k.jsxs(fi,{label:`Loading activity`,children:[k.jsx(`thead`,{children:k.jsx(`tr`,{children:e.map(e=>k.jsx(`th`,{scope:`col`,children:e},e))})}),k.jsx(`tbody`,{children:[1,2,3].map(t=>k.jsx(`tr`,{"aria-hidden":`true`,children:e.map(e=>k.jsx(`td`,{children:k.jsx(ci,{className:`h-3 w-20 max-w-full rounded`})},e))},t))})]})})},"./examples/Skeleton/03-Content-transition.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`grid w-full max-w-64 gap-5`,children:[k.jsxs(`div`,{className:`grid gap-0.5 bg-sh-panel px-4 py-3 sm:px-5 sm:py-4`,children:[k.jsx(M,{variant:`caption`,muted:!0,children:`Wallet Balance`}),k.jsx(`div`,{role:`status`,className:`flex h-9 items-center`,children:e?k.jsx(gi,{variant:`strong`,className:`text-sh-success`,children:`$8.67`}):k.jsxs(k.Fragment,{children:[k.jsx(`span`,{className:`sr-only`,children:`Loading balance`}),k.jsx(ci,{className:`h-3 w-20 rounded`})]})})]}),k.jsx(j,{variant:`secondary`,onClick:()=>t(!e),children:e?`Show placeholder`:`Show balance`})]})},"./examples/Skeleton.jsx":function(){return k.jsxs(`div`,{className:`grid min-w-40 gap-0.5 bg-sh-panel px-4 py-3 sm:px-5 sm:py-4`,children:[k.jsx(M,{variant:`caption`,muted:!0,children:`Wallet Balance`}),k.jsx(`div`,{role:`status`,"aria-label":`Loading balance`,children:k.jsx(ci,{className:`my-1 h-3 w-20 rounded`})})]})},"./examples/SortHeader/01-Numeric-sort.jsx":function(){let[e,t]=C.useState(`descending`),n=[[`ETH / USDCx`,91210],[`SOL / USDCx`,27102],[`BTC / USDCx`,8200]];return n.sort((t,n)=>e===`ascending`?t[1]-n[1]:n[1]-t[1]),k.jsxs(fi,{label:`Daily market volume`,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`col`,children:`Market`}),k.jsx(pi,{className:`justify-end`,direction:e,onSort:t,children:`24H Volume`})]})}),k.jsx(`tbody`,{children:n.map(([e,t])=>k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,className:`h-14 text-sm whitespace-nowrap`,children:e}),k.jsxs(`td`,{className:`text-end text-sm tabular-nums`,children:[`$`,t.toLocaleString(`en-US`)]})]},e))})]})},"./examples/SortHeader/02-Multiple-columns.jsx":function(){let[e,t]=C.useState({key:`Name`,direction:`ascending`}),n=[{Name:`Bitcoin`,Symbol:`BTC`,src:vo},{Name:`Cardano`,Symbol:`ADA`,src:_s},{Name:`Ethereum`,Symbol:`ETH`,src:R}];return n.sort((t,n)=>t[e.key].localeCompare(n[e.key])),e.direction===`descending`&&n.reverse(),k.jsxs(fi,{label:`Asset directory`,children:[k.jsx(`thead`,{children:k.jsx(`tr`,{children:[`Name`,`Symbol`].map(n=>k.jsx(pi,{direction:e.key===n?e.direction:void 0,onSort:e=>t({key:n,direction:e}),children:n},n))})}),k.jsx(`tbody`,{children:n.map(e=>k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:k.jsxs(`span`,{className:`inline-flex min-h-11 items-center gap-3`,children:[k.jsx(P,{src:e.src,symbol:e.Symbol,size:`sm`}),e.Name]})}),k.jsx(`td`,{children:e.Symbol})]},e.Symbol))})]})},"./examples/SortHeader/03-Locked-order.jsx":function(){let[e,t]=C.useState(!0),[n,r]=C.useState(`ascending`),i=[`0x22a1…50ff`,`0x48c3…6991`,`0xe514…67ab`];return n===`descending`&&i.reverse(),k.jsxs(`div`,{className:`grid w-full min-w-0 gap-3`,children:[k.jsx(va,{checked:e,onChange:e=>t(e.target.checked),children:`Lock order`}),k.jsxs(fi,{label:`Transactions`,children:[k.jsx(`thead`,{children:k.jsx(`tr`,{children:k.jsx(pi,{direction:n,disabled:e,onSort:r,children:`Reference`})})}),k.jsx(`tbody`,{children:i.map(e=>k.jsx(`tr`,{children:k.jsx(`td`,{children:e})},e))})]})]})},"./examples/SortHeader.jsx":function(){let[e,t]=C.useState(`ascending`),n=[[`Mint`,`824…18`],[`Collect`,`391…42`],[`Increase`,`105…64`]];return n.sort(([e],[t])=>e.localeCompare(t)),e===`descending`&&n.reverse(),k.jsxs(fi,{label:`Liquidity activity`,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(pi,{direction:e,onSort:t,children:`Action`}),k.jsx(`th`,{scope:`col`,className:`text-end`,children:`Position`})]})}),k.jsx(`tbody`,{children:n.map(([e,t])=>k.jsxs(`tr`,{children:[k.jsx(`td`,{children:k.jsxs(`span`,{className:`inline-flex min-h-11 items-center gap-1.5 text-sm`,children:[e,k.jsx(ar,{size:11,"aria-hidden":`true`,className:`text-sh-success`})]})}),k.jsx(`td`,{className:`text-end text-sm text-sh-muted tabular-nums`,children:t})]},t))})]})},"./examples/Spinner/01-Spinner-sizes.jsx":function(){return k.jsxs(`div`,{className:`flex items-center gap-5`,children:[k.jsx(wa,{size:`sm`}),k.jsx(wa,{size:`md`}),k.jsx(wa,{size:`lg`})]})},"./examples/Spinner/02-Busy-action.jsx":function(){return k.jsxs(j,{className:`min-h-12 w-full max-w-sm`,"aria-busy":`true`,disabled:!0,children:[k.jsx(wa,{size:`sm`,label:`In progress`}),`Retrying`]})},"./examples/Spinner/03-Panel-status.jsx":function(){let e=`Requesting proofs from the network…`;return k.jsxs(F,{className:`w-full max-w-sm overflow-hidden p-0`,children:[k.jsx(`h3`,{className:`border-b border-sh-tint px-4 py-3 text-xs text-sh-muted`,children:`Results`}),k.jsxs(`div`,{className:`flex items-center gap-2 p-4 text-base text-sh-label`,children:[k.jsx(`span`,{className:`flex text-sh-strong`,children:k.jsx(wa,{size:`sm`,label:e})}),k.jsx(`span`,{"aria-hidden":`true`,children:e})]})]})},"./examples/Spinner.jsx":function(){return k.jsx(wa,{size:`lg`,label:`Retrying`})},"./examples/Stats/00-Asset-breakdown.jsx":function(){return k.jsxs(I,{variant:`asset`,"aria-label":`Asset breakdown`,children:[k.jsx(I.Item,{icon:k.jsx(P,{symbol:`SOL`,src:yo}),label:`SOL`,value:`4,772.469430815`,description:k.jsxs(k.Fragment,{children:[k.jsx(`span`,{children:`$256,129.95 `}),k.jsx(`span`,{children:`·`}),k.jsx(`span`,{children:` 65.45%`})]})}),k.jsx(I.Item,{icon:k.jsx(P,{symbol:`USDCx`,src:L}),label:`USDCx`,value:`135,191.936739`,description:k.jsxs(k.Fragment,{children:[k.jsx(`span`,{children:`$135,178.21 `}),k.jsx(`span`,{children:`·`}),k.jsx(`span`,{children:` 34.55%`})]})})]})},"./examples/Stats/00-Compact-details.jsx":function(){return k.jsxs(F,{className:`w-full max-w-lg`,children:[k.jsx(F.Header,{children:k.jsx(F.Title,{children:`Pool Details`})}),k.jsx(F.Body,{children:k.jsxs(I,{variant:`compact`,"aria-label":`Market details`,children:[k.jsx(I.Item,{label:`TWAP`,value:`53.6833`,description:`USDCx per SOL`}),k.jsx(I.Item,{label:`Last Trade`,value:`1m ago`})]})})]})},"./examples/Stats/01-Changes-over-time.jsx":function(){return k.jsxs(I,{"aria-label":`Price changes`,children:[k.jsx(I.Item,{label:`1h Change`,value:`−0.24%`,tone:`error`}),k.jsx(I.Item,{label:`24h Change`,value:`+2.10%`,tone:`success`})]})},"./examples/Stats/02-Exact-values.jsx":function(){return k.jsxs(I,{"aria-label":`Asset balances`,children:[k.jsx(I.Item,{label:`BTC`,value:k.jsx(Ei,{value:12345n,decimals:8})}),k.jsx(I.Item,{label:`USDC`,value:k.jsx(Ei,{value:0n,decimals:6})})]})},"./examples/Stats/03-Partial-results.jsx":function(){return k.jsxs(I,{"aria-label":`Transfer summary`,children:[k.jsx(I.Item,{label:`Completed`,value:`14`}),k.jsx(I.Item,{label:`Pending`,value:k.jsx(Ei,{loading:!0,value:null})})]})},"./examples/Stats/04-Narrow-panel.jsx":function(){return k.jsxs(I,{className:`max-w-64`,"aria-label":`Network activity`,children:[k.jsx(I.Item,{label:`Total Swaps`,value:`1,024`}),k.jsx(I.Item,{label:`Last Trade`,value:`1m ago`})]})},"./examples/Stats.jsx":function(){return k.jsxs(I,{"aria-label":`Account summary`,children:[k.jsx(I.Item,{label:`Wallet Balance`,value:`$8.67`,tone:`success`,info:`Public and private`}),k.jsx(I.Item,{label:`Position Value`,value:`$0.165426`,info:`The value of your liquidity positions at current pool prices.`}),k.jsx(I.Item,{label:`Position Funds`,value:`$0.00027002`,info:`Funds you can collect from your positions.`}),k.jsx(I.Item,{label:`Active Positions`,value:`1`})]})},"./examples/StatusDot/01-Status-colors.jsx":function(){return k.jsxs(`div`,{className:`flex flex-wrap justify-center gap-4`,children:[k.jsx(Ea,{label:`Not submitted`}),k.jsx(Ea,{label:`Confirmed`,tone:`success`}),k.jsx(Ea,{label:`Pending`,tone:`warning`}),k.jsx(Ea,{label:`Failed`,tone:`error`})]})},"./examples/StatusDot/02-Live-status.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`grid w-full max-w-xs gap-4`,children:[k.jsxs(`div`,{className:`flex items-start justify-between gap-4 border-b border-sh-edge pb-4`,children:[k.jsxs(`div`,{children:[k.jsx(`p`,{className:`mb-1 text-xs text-sh-muted`,children:`Transaction`}),k.jsx(`p`,{className:`text-sm text-sh-strong`,children:`Transfer`})]}),k.jsx(`output`,{className:e?`[&>span]:text-sh-success`:``,children:k.jsx(Ea,{tone:e?`success`:`warning`,label:e?`Confirmed`:`Pending`})})]}),k.jsx(j,{size:`sm`,variant:`secondary`,onClick:()=>t(!e),children:e?`Show pending state`:`Show confirmation`})]})},"./examples/StatusDot/03-Service-list.jsx":function(){return k.jsxs(`dl`,{className:`grid w-full max-w-xs grid-cols-[1fr_auto] items-center gap-3`,children:[k.jsx(`dt`,{children:`Wallet`}),k.jsx(`dd`,{children:k.jsx(Ea,{label:`Connected`,tone:`success`})}),k.jsx(`dt`,{children:`Network`}),k.jsx(`dd`,{children:k.jsx(Ea,{label:`Delayed`,tone:`warning`})}),k.jsx(`dt`,{children:`Price feed`}),k.jsx(`dd`,{children:k.jsx(Ea,{label:`Offline`,tone:`error`})})]})},"./examples/StatusDot.jsx":function(){return k.jsxs(`div`,{className:`flex w-full max-w-xs items-center gap-2 border-b border-sh-edge p-4`,children:[k.jsx(xr,{size:22,"aria-hidden":`true`}),k.jsx(`span`,{className:`flex-1 text-sm font-medium`,children:`Wallet`}),k.jsx(Ea,{tone:`success`,label:`Connected`})]})},"./examples/StepList/01-Advance-through-steps.jsx":function(){let[e,t]=C.useState(0);return k.jsxs(`div`,{className:`grid w-full max-w-sm gap-4`,children:[k.jsx(eo,{steps:vs.map((t,n)=>({label:t,status:n<e?`complete`:n===e?`current`:`upcoming`}))}),k.jsx(j,{onClick:()=>t(e===vs.length?0:e+1),children:e===vs.length?`Restart`:vs[e]})]})},"./examples/StepList/02-Retry-a-step.jsx":function(){let[e,t]=C.useState(!0);return k.jsx(eo,{steps:[{label:`Decrease liquidity`,status:`complete`,detail:`1.25 ETH`},{label:`Collect tokens`,status:e?`error`:`complete`,detail:e?k.jsx(j,{size:`sm`,variant:`secondary`,onClick:()=>t(!1),children:`Retry collection`}):`Tokens collected`},{label:`Close position`,status:e?`upcoming`:`current`}]})},"./examples/StepList/03-Completed-history.jsx":function(){return k.jsx(eo,{steps:[{label:`Collect tokens`,status:`complete`,detail:k.jsx(`time`,{dateTime:`09:10`,children:`09:10`})},{label:`Close position`,status:`complete`,detail:k.jsx(`time`,{dateTime:`09:12`,children:`09:12`})}]})},"./examples/StepList.jsx":function(){return k.jsx(eo,{steps:[{label:`Decrease liquidity`,status:`complete`},{label:`Collect tokens`,status:`current`},{label:`Close position`,status:`upcoming`}]})},"./examples/Switch/01-Theme-preference.jsx":function(){let[e,t]=C.useState(!1);return k.jsx(A,{mode:e?`dark`:`light`,className:`w-full max-w-80 rounded-2xl p-4`,children:k.jsxs(`div`,{className:`flex items-center justify-between gap-2 text-sm font-medium`,children:[`Appearance`,k.jsx(ya,{checked:e,onChange:e=>t(e.target.checked),children:k.jsx(`span`,{className:`sr-only`,children:`Dark mode`})})]})})},"./examples/Switch/02-Reveal-details.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`grid w-full max-w-sm gap-2 text-sm`,children:[k.jsx(ya,{checked:e,onChange:e=>t(e.target.checked),children:`Swap Details`}),e&&k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 text-sh-muted tabular-nums [&>dd]:text-right [&>dd]:text-sh-action`,children:[k.jsx(`dt`,{children:`Price Impact`}),k.jsx(`dd`,{children:`0.01%`}),k.jsx(`dt`,{children:`Swap Fee`}),k.jsx(`dd`,{children:`0.05%`})]})]})},"./examples/Switch/03-Dependent-preferences.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`grid gap-3`,children:[k.jsx(ya,{checked:e,onChange:e=>t(e.target.checked),children:`Transaction alerts`}),k.jsx(ya,{disabled:!e,children:`Play sound`})]})},"./examples/Switch.jsx":function(){let[e,t]=C.useState(!0);return k.jsx(A,{mode:e?`dark`:`light`,className:`rounded-2xl px-4`,children:k.jsx(ya,{checked:e,onChange:e=>t(e.target.checked),children:`Dark mode`})})},"./examples/Table/01-Compact-table-with-totals.jsx":function(){return k.jsxs(fi,{label:`USDC activity`,compact:!0,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`col`,children:`Month`}),k.jsx(`th`,{scope:`col`,children:`Received (USDC)`}),k.jsx(`th`,{scope:`col`,children:`Sent (USDC)`})]})}),k.jsxs(`tbody`,{children:[k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:`April`}),k.jsx(`td`,{children:`18`}),k.jsx(`td`,{children:`3`})]}),k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:`May`}),k.jsx(`td`,{children:`12`}),k.jsx(`td`,{children:`8`})]}),k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:`June`}),k.jsx(`td`,{children:`15`}),k.jsx(`td`,{children:`6`})]})]}),k.jsx(`tfoot`,{className:`font-semibold`,children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:`Total`}),k.jsx(`td`,{children:`45`}),k.jsx(`td`,{children:`17`})]})})]})},"./examples/Table/02-Horizontal-scroll.jsx":function(){return k.jsxs(fi,{label:`Transfer history`,className:`min-w-[760px] whitespace-nowrap`,children:[k.jsx(`thead`,{children:k.jsx(`tr`,{children:[`Reference`,`Date`,`From`,`To`,`Amount`,`Status`].map(e=>k.jsx(`th`,{scope:`col`,children:e},e))})}),k.jsxs(`tbody`,{children:[k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:`0x81ab…e164`}),k.jsx(`td`,{children:`June 12`}),k.jsx(`td`,{children:`Ethereum`}),k.jsx(`td`,{children:`Solana`}),k.jsx(`td`,{children:`25 USDC`}),k.jsx(`td`,{children:`Complete`})]}),k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:`0x72fa…ad11`}),k.jsx(`td`,{children:`June 13`}),k.jsx(`td`,{children:`Solana`}),k.jsx(`td`,{children:`Ethereum`}),k.jsx(`td`,{children:`10 USDC`}),k.jsx(`td`,{children:`Pending`})]})]})]})},"./examples/Table/03-Filter-and-empty-state.jsx":function(){let[e,t]=C.useState(``),n=[`Bitcoin`,`Ethereum`,`Solana`].filter(t=>t.toLowerCase().includes(e.trim().toLowerCase()));return k.jsxs(`div`,{className:`grid w-full min-w-0 gap-3`,children:[k.jsx(ha,{"aria-label":`Filter assets`,placeholder:`Filter assets`,value:e,onValueChange:t}),k.jsxs(fi,{label:`Filtered assets`,children:[k.jsx(`thead`,{children:k.jsx(`tr`,{children:k.jsx(`th`,{scope:`col`,children:`Asset name`})})}),k.jsxs(`tbody`,{children:[n.map(e=>k.jsx(`tr`,{children:k.jsx(`td`,{children:e})},e)),!n.length&&k.jsx(`tr`,{children:k.jsx(`td`,{className:`text-center text-[var(--sh-muted)]`,children:k.jsx(`span`,{role:`status`,children:`No matching assets`})})})]})]})]})},"./examples/Table/04-Optional-columns.jsx":function(){let[e,t]=C.useState(!0);return k.jsxs(`div`,{className:`grid w-full min-w-0 gap-3`,children:[k.jsx(va,{checked:e,onChange:e=>t(e.target.checked),children:`Show date`}),k.jsxs(fi,{label:`Requests`,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`col`,children:`Request`}),e&&k.jsx(`th`,{scope:`col`,children:`Date`}),k.jsx(`th`,{scope:`col`,children:`Status`})]})}),k.jsxs(`tbody`,{children:[k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:`Withdraw 25 USDC`}),e&&k.jsx(`td`,{children:`June 17`}),k.jsx(`td`,{children:k.jsx(ai,{tone:`warning`,children:`Pending`})})]}),k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:`Deposit 1 ETH`}),e&&k.jsx(`td`,{children:`June 16`}),k.jsx(`td`,{children:k.jsx(ai,{tone:`success`,children:`Complete`})})]})]})]})]})},"./examples/Table/05-Mobile-grid.jsx":function(){let[e,t]=C.useState(`ascending`),n=[[`Daily`,`USDC`,`1,250.00`,`62.00`],[`Savings`,`ETH`,`0.70`,`0.25`]];return e===`descending`&&n.reverse(),k.jsxs(fi,{label:`Monthly totals`,mobileLayout:`grid`,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(pi,{direction:e,onSort:t,children:ys[0]}),ys.slice(1).map(e=>k.jsx(`th`,{scope:`col`,children:e},e))]})}),k.jsx(`tbody`,{children:n.map(([e,...t])=>k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,"data-label":ys[0],children:e}),t.map((e,t)=>k.jsx(`td`,{"data-label":ys[t+1],children:e},ys[t+1]))]},e))})]})},"./examples/Table/06-Row-actions.jsx":function(){let[e,t]=C.useState(`Daily`);return k.jsxs(fi,{label:`Account preferences`,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`col`,children:`Account`}),k.jsx(`th`,{scope:`col`,className:`text-end`,children:`Actions`})]})}),k.jsx(`tbody`,{children:[`Daily`,`Savings`].map(n=>k.jsxs(`tr`,{children:[k.jsxs(`th`,{scope:`row`,children:[n,n===e&&k.jsx(`small`,{className:`block text-[var(--sh-muted)]`,children:`Primary`})]}),k.jsx(`td`,{className:`text-end`,children:k.jsx(bi,{trigger:k.jsxs(k.Fragment,{children:[k.jsxs(`span`,{className:`sr-only`,children:[`Manage `,n]}),k.jsx(`span`,{"aria-hidden":`true`,children:`•••`})]}),items:[{label:`Set as primary`,disabled:n===e,onSelect:()=>t(n)},{label:`Clear primary`,disabled:n!==e,onSelect:()=>t(null)}]})})]},n))})]})},"./examples/Table/07-Market-pairs.jsx":function(){let[e,t]=C.useState(`descending`),n=[...bs].sort((t,n)=>e===`descending`?n.tvl-t.tvl:t.tvl-n.tvl);return k.jsxs(fi,{label:`Liquidity pools`,mobileLayout:`grid`,className:`text-sm tabular-nums min-[800px]:[&_tbody_td]:py-3 max-[800px]:[&_tbody_tr]:gap-3 min-[600px]:max-[800px]:[&_tbody_tr]:grid-cols-3`,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`col`,className:`hidden min-[800px]:table-cell`,children:`#`}),k.jsx(`th`,{scope:`col`,children:`Market`}),k.jsx(pi,{direction:e,onSort:t,className:`justify-end`,children:`TVL`}),k.jsx(`th`,{scope:`col`,className:`text-end`,children:`APR`}),k.jsx(`th`,{scope:`col`,className:`text-end`,children:`24H Volume`}),k.jsx(`th`,{scope:`col`,className:`text-end`,children:`7D Volume`}),k.jsx(`th`,{scope:`col`,className:`text-end`,children:`7D Fees`})]})}),k.jsx(`tbody`,{children:n.map(({symbol:e,icon:t,fee:n,tvl:r,apr:i,volume:a,weekly:o,fees:s},c)=>k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,className:`hidden! text-xs text-sh-muted min-[800px]:table-cell!`,children:c+1}),k.jsx(`td`,{children:k.jsxs(`div`,{className:`flex min-h-12 items-center gap-2 min-[800px]:gap-3`,children:[k.jsxs(xi,{children:[k.jsx(`img`,{src:t,alt:``}),k.jsx(`img`,{src:L,alt:``})]}),k.jsxs(`div`,{className:`grid gap-1`,children:[k.jsxs(`span`,{className:`text-sm font-medium`,children:[e,` / USDCx`]}),k.jsx(vi,{label:`Fee on each swap in this pool`,children:k.jsx(`button`,{type:`button`,className:`cursor-help justify-self-start text-xs text-sh-muted`,children:n})})]})]})}),k.jsxs(`td`,{"data-label":`TVL`,className:`min-[800px]:text-end`,children:[`$`,r.toLocaleString(`en-US`)]}),k.jsx(`td`,{"data-label":`APR`,className:`text-end text-sh-success max-[600px]:col-start-2 max-[600px]:row-start-1`,children:i}),k.jsx(`td`,{"data-label":`24H Volume`,className:`max-[600px]:text-end min-[800px]:text-end`,children:a}),k.jsx(`td`,{"data-label":`7D Volume`,className:`min-[600px]:text-end`,children:o}),k.jsx(`td`,{"data-label":`7D Fees`,className:`text-end`,children:s})]},e))})]})},"./examples/Table.jsx":function(){let[e,t]=C.useState({key:`value`,direction:`descending`}),n=[...xs].sort((t,n)=>{let r=e.key===`symbol`?t.symbol.localeCompare(n.symbol):t[e.key]-n[e.key];return e.direction===`ascending`?r:-r});return k.jsxs(fi,{label:`Asset balances`,className:`whitespace-nowrap text-sm tabular-nums`,children:[k.jsx(`thead`,{children:k.jsx(`tr`,{children:Object.entries(Ss).map(([n,r])=>k.jsx(pi,{direction:e.key===n?e.direction:void 0,onSort:e=>t({key:n,direction:e}),children:r},n))})}),k.jsx(`tbody`,{children:n.map(e=>k.jsxs(`tr`,{children:[k.jsx(`th`,{scope:`row`,children:k.jsxs(`div`,{className:`flex min-h-12 items-center gap-3`,children:[k.jsx(`span`,{"aria-hidden":`true`,children:k.jsx(P,{size:`sm`,src:e.icon,symbol:e.symbol})}),k.jsxs(`span`,{className:`grid gap-1`,children:[k.jsx(`span`,{className:`font-medium`,children:e.symbol}),k.jsx(`span`,{className:`text-xs text-sh-muted`,children:e.name})]})]})}),k.jsx(`td`,{children:e.public}),k.jsx(`td`,{children:e.private}),k.jsx(`td`,{children:e.total}),k.jsx(`td`,{children:e.value.toLocaleString(`en-US`,{style:`currency`,currency:`USD`})})]},e.symbol))})]})},"./examples/Tabs/00-Underline-tabs.jsx":function(){let[e,t]=C.useState(`history`);return k.jsx(F,{className:`w-full overflow-hidden p-0`,children:k.jsx(oa,{variant:`underline`,label:`Trading activity`,value:e,onChange:t,items:[{value:`history`,label:`Trade History`,content:k.jsx(`div`,{className:`px-3 py-4`,children:`12 trades today`})},{value:`mine`,label:`Your Trades`,content:k.jsx(`div`,{className:`px-3 py-4`,children:`2 trades today`})}]})})},"./examples/Tabs/01-Plain-tabs.jsx":function(){let[e,t]=C.useState(`positions`);return k.jsx(oa,{variant:`plain`,label:`Portfolio`,value:e,onChange:t,items:[{value:`positions`,label:`Liquidity Positions`,content:k.jsx(F,{children:`3 open positions`})},{value:`history`,label:`Swap History`,content:k.jsx(F,{children:`8 completed swaps`})},{value:`claims`,label:`Pending Claims`,content:k.jsx(F,{children:`No pending claims`})}]})},"./examples/Tabs/02-Disabled-tab.jsx":function(){let[e,t]=C.useState(`open`);return k.jsx(oa,{label:`Requests`,value:e,onChange:t,items:[{value:`open`,label:`Open`,content:`4 requests`},{value:`draft`,label:`Drafts`,disabled:!0,content:null},{value:`closed`,label:`Closed`,content:`12 requests`}]})},"./examples/Tabs/03-Preserve-drafts.jsx":function(){let[e,t]=C.useState(`New Position`);return k.jsx(`div`,{className:`w-full max-w-96`,children:k.jsx(oa,{label:`Liquidity action`,value:e,onChange:t,items:[`New Position`,`Increase`].map(e=>({value:e,label:e,content:k.jsx(uo,{variant:`fixed`,label:e+` amount`,asset:`ETH`,icon:k.jsx(P,{src:R,symbol:`ETH`,size:`sm`}),precision:8})}))})})},"./examples/Tabs/04-Scrollable-tabs.jsx":function(){let[e,t]=C.useState(`positions`);return k.jsx(`div`,{className:`w-full max-w-xs`,children:k.jsx(oa,{variant:`plain`,label:`Portfolio tables`,value:e,onChange:t,items:[{value:`positions`,label:`Liquidity Positions`,content:k.jsx(F,{children:`3 open positions`})},{value:`history`,label:`Swap History`,content:k.jsx(F,{children:`8 completed swaps`})},{value:`claims`,label:`Pending Claims`,content:k.jsx(F,{children:`No pending claims`})}]})})},"./examples/Tabs/05-Trade-activity.jsx":function(){let[e,t]=C.useState(`all`);return k.jsx(F,{className:`w-full min-w-0 overflow-hidden p-0 [&_[role=tabpanel]]:pt-0 [&_.sh-table-scroll]:rounded-none [&_.sh-table-scroll]:border-0`,children:k.jsx(oa,{label:`Market activity`,variant:`underline`,value:e,onChange:t,items:[{value:`all`,label:`Trade History`,content:k.jsx(ws,{rows:Cs})},{value:`mine`,label:`Your Trades`,content:k.jsx(ws,{personal:!0,rows:Cs.filter(e=>e.mine)})}]})})},"./examples/Tabs.jsx":function(){let[e,t]=C.useState(`chart`);return k.jsx(oa,{label:`Assets view`,value:e,onChange:t,items:[{value:`chart`,label:`Chart`,content:k.jsxs(`div`,{className:`flex items-center justify-center gap-4`,children:[k.jsxs(`svg`,{viewBox:`0 0 40 40`,className:`size-20 -rotate-90`,role:`img`,"aria-label":`60% ETH, 40% USDC`,children:[k.jsx(`circle`,{cx:`20`,cy:`20`,r:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`6`,className:`text-sh-muted`}),k.jsx(`circle`,{cx:`20`,cy:`20`,r:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`6`,className:`text-sh-strong`,pathLength:`100`,strokeDasharray:`60 40`})]}),k.jsx(`span`,{className:`tabular-nums`,children:`$2,500.00`})]})},{value:`list`,label:`List`,content:k.jsxs(`dl`,{className:`grid min-h-20 grid-cols-[1fr_auto] items-center text-sm tabular-nums`,children:[k.jsx(`dt`,{children:`ETH`}),k.jsx(`dd`,{children:`$1,500.00`}),k.jsx(`dt`,{children:`USDC`}),k.jsx(`dd`,{children:`$1,000.00`})]})}]})},"./examples/Text/01-Inline-note.jsx":function(){return k.jsxs(M,{as:`p`,className:`max-w-xs`,children:[`Withdrawal address`,` `,k.jsx(M,{as:`small`,variant:`note`,muted:!0,children:`(different from your connected wallet)`})]})},"./examples/Text/02-Label-and-caption.jsx":function(){return k.jsxs(`div`,{className:`grid gap-1`,children:[k.jsx(M,{variant:`label`,children:`ETH / USDCx`}),k.jsx(M,{variant:`caption`,muted:!0,children:`#43f2…9b88`})]})},"./examples/Text/03-Control-label.jsx":function(){return k.jsx(va,{name:`withdrawal`,children:k.jsx(M,{variant:`note`,className:`text-sh-label`,children:`I understand that withdrawals go to this address`})})},"./examples/Text.jsx":function(){return k.jsx(M,{as:`p`,className:`max-w-sm text-sh-label`,children:`The signature is free and creates no transaction.`})},"./examples/Theme/01-Side-by-side-palettes.jsx":function(){return k.jsx(`div`,{className:`flex w-full max-w-lg flex-wrap gap-3`,children:[`dark`,`light`].map(e=>k.jsxs(A,{mode:e,className:`flex-1 basis-48 rounded-3xl border border-sh-edge p-5`,children:[k.jsx(`strong`,{className:`text-lg capitalize`,children:e}),k.jsxs(`div`,{className:`mt-4 flex gap-2`,"aria-hidden":`true`,children:[k.jsx(`span`,{className:`h-12 flex-1 rounded-xl bg-sh-fill`}),k.jsx(`span`,{className:`h-12 flex-1 rounded-xl bg-sh-line`}),k.jsx(`span`,{className:`h-12 flex-1 rounded-xl bg-sh-primary`})]})]},e))})},"./examples/Theme/02-Nested-themes.jsx":function(){return k.jsxs(A,{mode:`dark`,className:`w-full max-w-sm rounded-3xl border border-sh-edge p-5`,children:[k.jsxs(`div`,{className:`mb-4 flex items-center justify-between`,children:[k.jsx(`strong`,{children:`Original swap`}),k.jsx(`span`,{className:`text-sm text-sh-muted`,children:`10:25 UTC`})]}),k.jsx(A,{mode:`light`,className:`rounded-2xl p-5`,children:k.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums text-sh-muted [&>dd]:text-right [&>dd]:text-sh-strong`,children:[k.jsx(`dt`,{children:`Sold`}),k.jsx(`dd`,{children:`1.25 ETH`}),k.jsx(`dt`,{children:`Bought`}),k.jsx(`dd`,{children:`2,500 USDC`}),k.jsx(`dt`,{children:`Confirmed`}),k.jsx(`dd`,{children:`1 min ago`})]})})]})},"./examples/Theme/03-System-preference.jsx":function(){let[e,t]=C.useState(!1);return C.useEffect(()=>{let e=window.matchMedia(`(prefers-color-scheme: dark)`),n=()=>t(e.matches);return n(),e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),k.jsxs(A,{mode:e?`dark`:`light`,className:`rounded-3xl border border-sh-edge p-6`,children:[k.jsx(`div`,{className:`text-sm text-sh-muted`,children:`System preference`}),k.jsxs(`div`,{className:`mt-1 text-2xl font-medium`,"aria-live":`polite`,children:[e?`Dark`:`Light`,` mode`]})]})},"./examples/Theme.jsx":function(){let[e,t]=C.useState(`dark`);return k.jsxs(A,{mode:e,className:`flex min-h-11 w-full max-w-xs items-center justify-between gap-3 rounded-3xl border border-sh-edge p-4`,children:[k.jsx(`span`,{className:`text-sm font-medium`,children:`Appearance`}),k.jsx(xa,{size:`sm`,mode:e,onModeChange:t})]})},"./examples/ThemeSwitch/01-Appearance-preference.jsx":function(){let[e,t]=C.useState(`light`);return k.jsx(A,{mode:e,className:`w-full max-w-80 rounded-3xl p-4`,children:k.jsxs(`div`,{className:`flex min-h-11 items-center justify-between gap-3 text-sm font-medium`,children:[`Appearance`,k.jsx(xa,{size:`sm`,mode:e,onModeChange:t})]})})},"./examples/ThemeSwitch/02-Preview-and-reset.jsx":function(){let[e,t]=C.useState(`dark`);return k.jsx(A,{mode:e,className:`w-full max-w-96 rounded-3xl px-4`,children:k.jsxs(`div`,{className:`flex min-h-16 flex-wrap items-center justify-end gap-2`,children:[k.jsx(xa,{mode:e,onModeChange:t}),k.jsx(j,{size:`md`,variant:`secondary`,disabled:e===`dark`,onClick:()=>t(`dark`),children:`Reset`})]})})},"./examples/ThemeSwitch/03-Follow-system-preference.jsx":function(){let[e,t]=C.useState(`light`),[n,r]=C.useState(null);C.useEffect(()=>{let e=window.matchMedia(`(prefers-color-scheme: dark)`),n=()=>t(e.matches?`dark`:`light`);return n(),e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]);let i=n??e;return k.jsxs(A,{mode:i,className:`grid justify-items-center gap-2 rounded-3xl p-4`,children:[k.jsx(xa,{mode:i,onModeChange:r}),k.jsx(va,{checked:n===null,onChange:e=>r(e.target.checked?null:i),children:`Use system theme`})]})},"./examples/ThemeSwitch.jsx":function(){let[e,t]=C.useState(`dark`);return k.jsx(A,{mode:e,className:`rounded-full`,children:k.jsx(xa,{mode:e,onModeChange:t})})},"./examples/TimeAgo/01-Record-an-event.jsx":function(){let[e,t]=C.useState(()=>Date.now()-3e5);return k.jsxs(`div`,{className:`flex w-full max-w-sm flex-wrap items-center gap-3 rounded-2xl border border-sh-edge p-3`,children:[k.jsxs(`div`,{className:`min-w-0 flex-1`,children:[k.jsx(`p`,{className:`text-sm text-sh-action`,children:`This browser`}),k.jsxs(`p`,{className:`mt-1 text-xs text-sh-muted`,"aria-live":`polite`,children:[`Last refreshed `,k.jsx(na,{date:e})]})]}),k.jsx(j,{size:`sm`,variant:`secondary`,onClick:()=>t(Date.now()),children:`Refresh`})]})},"./examples/TimeAgo/02-Future-date.jsx":function(){let[e]=C.useState(()=>Date.now()+108e5);return k.jsxs(`span`,{children:[`Session expires `,k.jsx(na,{date:e})]})},"./examples/TimeAgo/03-Choose-a-language.jsx":function(){let[e,t]=C.useState(`es`),[n]=C.useState(()=>Date.now()-21e5);return k.jsxs(`div`,{className:`grid w-full max-w-64 gap-3`,children:[k.jsxs(`label`,{children:[`Language`,k.jsxs(ga,{value:e,onChange:e=>t(e.target.value),children:[k.jsx(`option`,{value:`es`,children:`Spanish`}),k.jsx(`option`,{value:`fr`,children:`French`}),k.jsx(`option`,{value:`en`,children:`English`})]})]}),k.jsx(`span`,{lang:e,children:k.jsx(na,{date:n,locale:e})})]})},"./examples/TimeAgo/04-Activity-history.jsx":function(){let[e]=C.useState(()=>Date.now()),t=[{name:`Collect`,date:e-6e5},{name:`Decrease`,date:e-72e5},{name:`Increase`,date:e-1728e5}];return k.jsx(`ol`,{className:`grid w-full max-w-sm divide-y divide-sh-tint text-sm`,children:t.map(({name:e,date:t})=>k.jsxs(`li`,{className:`flex min-h-14 flex-wrap items-center justify-between gap-2`,children:[k.jsx(`span`,{children:e}),k.jsx(vi,{label:new Date(t).toLocaleString(`en-US`,{dateStyle:`medium`,timeStyle:`long`}),children:k.jsx(`span`,{tabIndex:0,className:`cursor-help text-right text-sh-muted tabular-nums [&_time]:pointer-events-none`,children:k.jsx(na,{date:t})})})]},e))})},"./examples/TimeAgo.jsx":function(){let[e]=C.useState(()=>Date.now()-6e4);return k.jsxs(`dl`,{className:`grid gap-1`,children:[k.jsx(`dt`,{className:`text-xs text-sh-muted`,children:`Last Trade`}),k.jsx(`dd`,{className:`text-sm tabular-nums`,children:k.jsx(na,{date:e})})]})},"./examples/Toast/01-Message-tones.jsx":function(){return k.jsxs(`div`,{className:`grid gap-2`,children:[k.jsx(ao,{tone:`success`,children:`Received 25 USDCx`}),k.jsx(ao,{tone:`warning`,children:`Approve transaction in your wallet`}),k.jsx(ao,{tone:`error`,children:`Transaction rejected`})]})},"./examples/Toast/02-Undo-an-action.jsx":function(){let[e,t]=C.useState(!1);return e?k.jsx(ao,{action:k.jsx(`button`,{type:`button`,onClick:()=>t(!1),children:`Undo`}),children:`Balance hidden`}):k.jsx(j,{onClick:()=>t(!0),children:`Hide balance`})},"./examples/Toast/03-Stack-of-messages.jsx":function(){let[e,t]=C.useState(Ts);return e.length?k.jsx(ao.Stack,{children:e.map(({text:e,tone:n})=>k.jsx(ao,{tone:n,onDismiss:()=>t(t=>t.filter(t=>t.text!==e)),children:e},e))}):k.jsx(j,{onClick:()=>t(Ts),children:`Restore messages`})},"./examples/Toast/04-Progress-and-success.jsx":function(){let[e,t]=C.useState(`progress`),[n,r]=C.useState(!1);if(e===`idle`)return k.jsx(j,{onClick:()=>t(`progress`),children:`Start swap`});let i=e===`success`;return k.jsxs(`div`,{className:`grid w-full justify-items-center gap-4`,children:[k.jsx(ao,{tone:e,duration:i?5e3:void 0,onDismiss:()=>{t(`idle`),r(!1)},details:k.jsx(`button`,{type:`button`,"aria-expanded":n,onClick:()=>r(!n),children:`Details`}),children:i?`Received 2,500 USDCx`:`Swapping ETH → USDCx`}),n&&k.jsx(`p`,{children:`Sold 1.25 ETH`}),!i&&k.jsx(j,{variant:`secondary`,onClick:()=>t(`success`),children:`Simulate completion`})]})},"./examples/Toast/05-Retry-after-a-failure.jsx":function(){let[e,t]=C.useState(`idle`),[n,r]=C.useState(!1);if(e===`idle`)return k.jsx(j,{onClick:()=>t(`error`),children:`Simulate failure`});let i=e===`error`;return k.jsxs(`div`,{className:`grid w-full gap-3`,children:[k.jsx(ao,{tone:e,onDismiss:()=>{t(`idle`),r(!1)},action:i?k.jsx(`button`,{type:`button`,onClick:()=>{r(!1),t(`progress`)},children:`Retry`}):null,details:k.jsx(`button`,{type:`button`,"aria-expanded":n,onClick:()=>r(!n),children:`Details`}),children:i?`Transaction rejected`:`Waiting for wallet approval`}),n&&k.jsx(`p`,{children:i?`Your wallet declined the request. No funds moved.`:`Approve the transfer of 25 USDCx in your wallet.`})]})},"./examples/Toast/06-Review-a-claim.jsx":function(){let[e,t]=C.useState(!0),[n,r]=C.useState(!1);return e?k.jsxs(`div`,{className:`grid w-full gap-3`,children:[k.jsx(ao,{action:k.jsx(`button`,{type:`button`,"aria-expanded":n,onClick:()=>r(!n),children:n?`Hide`:`Review`}),onDismiss:()=>{r(!1),t(!1)},children:`Ready to claim 25 USDCx`}),n&&k.jsx(`p`,{children:`Swap output: 25 USDCx`})]}):k.jsx(j,{onClick:()=>t(!0),children:`Show notice`})},"./examples/Toast/07-Unknown-outcome.jsx":function(){let[e,t]=C.useState(!0),[n,r]=C.useState(!1);return e?k.jsxs(`div`,{className:`grid w-full gap-3`,children:[k.jsx(ao,{tone:`warning`,details:k.jsx(`button`,{type:`button`,"aria-expanded":n,onClick:()=>r(!n),children:`Details`}),onDismiss:()=>{t(!1),r(!1)},children:`Transfer status unknown. Check your wallet activity before you try again.`}),n&&k.jsx(`p`,{children:`The last update came before the network confirmed the transfer.`})]}):k.jsx(j,{onClick:()=>t(!0),children:`Show notice`})},"./examples/Toast/08-Transaction-status.jsx":function(){let[e,t]=C.useState(!0),[n,r]=C.useState(!1);return e?k.jsxs(k.Fragment,{children:[k.jsx(ao,{tone:`progress`,onDismiss:()=>t(!1),details:k.jsx(`button`,{type:`button`,onClick:()=>r(!0),children:`Details`}),children:`Sending 25 USDC`}),k.jsx(N,{title:`Transfer of 25 USDC`,open:n,onOpenChange:r,variant:`sheet`,children:k.jsx(N.Body,{children:k.jsx(eo,{steps:[{label:`Wallet approval`,status:`complete`},{label:`Network confirmation`,status:`current`,detail:`You can close this window and check back later.`}]})})})]}):k.jsx(j,{onClick:()=>t(!0),children:`Show transaction`})},"./examples/Toast.jsx":function(){let[e,t]=C.useState(!0);return e?k.jsx(ao,{tone:`success`,onDismiss:()=>t(!1),children:`Received 25 USDCx`}):k.jsx(j,{onClick:()=>t(!0),children:`Show message`})},"./examples/Tooltip/01-Help-icon.jsx":function(){return k.jsxs(`div`,{className:`flex items-center gap-2`,children:[`Network fee`,k.jsx(vi,{label:`The network charges this fee to process a transfer.`,children:k.jsx(`button`,{type:`button`,className:`sh-info`,"aria-label":`About network fees`,children:k.jsx(tn,{size:11,"aria-hidden":`true`})})})]})},"./examples/Tooltip/02-Full-precision.jsx":function(){let e=ui(123456789n,8);return k.jsx(vi,{label:e+` BTC`,children:k.jsx(`button`,{type:`button`,className:`cursor-help tabular-nums text-sh-muted hover:text-sh-strong`,children:`≈ 1.23 BTC`})})},"./examples/Tooltip/03-Related-terms.jsx":function(){return k.jsx(`dl`,{className:`flex flex-wrap gap-6`,children:[[`Position Value`,`$1,250.50`,`The value of your positions at current pool prices.`],[`Position Funds`,`$32.15`,`The amount you can collect from your positions.`]].map(([e,t,n])=>k.jsxs(`div`,{children:[k.jsxs(`dt`,{className:`flex items-center gap-1 text-xs text-sh-muted`,children:[e,k.jsx(vi,{label:n,children:k.jsx(`button`,{type:`button`,className:`sh-info`,"aria-label":`About `+e,children:k.jsx(tn,{size:11,"aria-hidden":`true`})})})]}),k.jsx(`dd`,{className:`text-xl font-medium tabular-nums`,children:t})]},e))})},"./examples/Tooltip/04-Fee-tier.jsx":function(){return k.jsxs(`div`,{className:`flex items-center gap-2`,children:[`ETH / USDCx`,k.jsx(vi,{label:k.jsxs(k.Fragment,{children:[k.jsxs(`span`,{className:`grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 tabular-nums`,children:[k.jsx(`span`,{children:`LP Fee`}),k.jsx(`span`,{children:`0.04%`}),k.jsx(`span`,{children:`Protocol Fee`}),k.jsx(`span`,{children:`0.01%`}),k.jsx(`span`,{className:`text-sh-text`,children:`Effective Fee`}),k.jsx(`span`,{children:`0.05%`})]}),k.jsx(`span`,{className:`mt-3 block border-t border-sh-tint pt-2 text-sh-label`,children:`Both fees apply to the swap amount.`})]}),children:k.jsx(`button`,{type:`button`,className:`cursor-help rounded-full border border-sh-tint bg-sh-edge px-2 py-1 text-xs text-sh-action`,children:`0.05%`})})]})},"./examples/Tooltip/05-Button-action.jsx":function(){let[e,t]=C.useState(!1);return k.jsxs(`div`,{className:`flex items-center gap-3`,children:[k.jsx(`span`,{children:e?`USDC`:`ETH`}),k.jsx(vi,{label:`Reverse the pair`,children:k.jsx(ii,{"aria-label":`Reverse direction`,variant:`secondary`,onClick:()=>t(e=>!e),children:k.jsx(ce,{size:16,"aria-hidden":`true`})})}),k.jsx(`span`,{children:e?`ETH`:`USDC`})]})},"./examples/Tooltip.jsx":function(){return k.jsx(vi,{label:`The total before fees.`,children:k.jsx(j,{variant:`secondary`,children:`Gross amount`})})},"./examples/ValueChange/01-Exact-amount.jsx":function(){let[e,t]=C.useState(1000000000000000000n);return k.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[k.jsx(`span`,{className:`text-sm text-sh-muted`,children:`Amount received`}),k.jsxs(no,{value:e,children:[ui(e,18),` ETH`]}),k.jsx(j,{onClick:()=>t(e+1n),children:`Add one base unit`})]})},"./examples/ValueChange/02-Missing-data.jsx":function(){let[e,t]=C.useState(null);return k.jsxs(`div`,{className:`grid justify-items-start gap-3`,children:[k.jsx(`p`,{className:`text-sm text-sh-muted`,children:`1 ETH =`}),k.jsxs(`output`,{className:`flex min-h-10 items-center gap-2 text-[28px] font-medium tabular-nums`,children:[e===null?k.jsx(`span`,{role:`status`,"aria-label":`Loading price`,children:k.jsx(ci,{className:`block h-7 w-28 rounded-sm`})}):k.jsx(no,{value:e,children:e.toLocaleString(`en-US`)}),k.jsx(`span`,{className:`text-lg text-sh-label`,children:`USDCx`})]}),k.jsxs(`div`,{className:`flex flex-wrap gap-2`,children:[k.jsx(j,{variant:`secondary`,onClick:()=>t(null),children:`Clear`}),k.jsx(j,{onClick:()=>t(e===null?2500:e+1),children:`Update`})]})]})},"./examples/ValueChange/03-Independent-values.jsx":function(){let[e,t]=C.useState(53.6833),[n,r]=C.useState(104250);return k.jsxs(`div`,{className:`grid w-full justify-items-center gap-4`,children:[k.jsxs(I,{children:[k.jsx(I.Item,{label:`Price`,value:k.jsx(no,{value:e,children:e.toFixed(4)})}),k.jsx(I.Item,{label:`24h Volume`,value:k.jsxs(no,{value:n,children:[`$`,n.toLocaleString(`en-US`)]})})]}),k.jsxs(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[k.jsx(j,{variant:`secondary`,onClick:()=>t(e===53.6833?53.2511:53.6833),children:`Update price`}),k.jsx(j,{variant:`secondary`,onClick:()=>r(n+125),children:`Update volume`})]})]})},"./examples/ValueChange.jsx":function(){let[e,t]=C.useState(25);return k.jsxs(`div`,{className:`flex w-full max-w-sm flex-wrap items-center justify-between gap-3`,children:[k.jsxs(`div`,{children:[k.jsx(`p`,{className:`text-sm text-sh-muted`,children:`1 SOL =`}),k.jsxs(`div`,{className:`mt-1 flex min-h-10 items-baseline gap-2 tabular-nums`,children:[k.jsx(`output`,{className:`text-[28px] font-medium`,children:k.jsx(no,{value:e})}),k.jsx(`span`,{className:`text-lg text-sh-label`,children:`USDCx`})]})]}),k.jsxs(`div`,{className:`flex gap-2`,children:[k.jsx(ii,{"aria-label":`Decrease`,variant:`secondary`,disabled:e===1,onClick:()=>t(e-1),children:k.jsx(gn,{size:16})}),k.jsx(ii,{"aria-label":`Increase`,variant:`secondary`,onClick:()=>t(e+1),children:k.jsx(Sn,{size:16})})]})]})},"./examples/formatUnits/01-Exact-base-units.jsx":function(){return k.jsx(`dl`,{className:`grid w-full max-w-lg divide-y divide-sh-tint text-sm tabular-nums`,children:[1000000000000000001n,1n,0n,-1n,null].map(e=>k.jsxs(`div`,{className:`flex flex-wrap justify-between gap-x-4 gap-y-1 py-3`,children:[k.jsx(`dt`,{className:`text-sh-muted`,children:e===null?`Unavailable`:e.toString()+` wei`}),k.jsxs(`dd`,{children:[ui(e,18),e!==null&&` ETH`]})]},e?.toString()??`missing`))})},"./examples/formatUnits.jsx":function(){let[e,t]=C.useState(``),n=ui(1250000n,6);return k.jsx(`div`,{className:`w-full max-w-96`,children:k.jsx(uo,{variant:`fixed`,label:`Amount`,asset:`USDC`,icon:k.jsx(P,{symbol:`USDC`,src:L,size:`sm`}),precision:6,value:e,onChange:e=>t(e.target.value),balance:k.jsx(po,{icon:k.jsx(sr,{size:10,"aria-hidden":`true`}),"aria-label":`Use maximum USDC balance`,tooltip:`Private balance`,onClick:()=>t(n),children:n})})})},"./examples/shortenAddress/01-Copy-the-full-address.jsx":function(){let e=`0x1234567890abcdef1234567890abcdef12345678`,[t,n]=C.useState(`idle`),r=t===`copied`?we:vt;return k.jsxs(`div`,{className:`grid w-full max-w-72 gap-2`,children:[k.jsxs(`button`,{type:`button`,onClick:async function(){try{await navigator.clipboard.writeText(e),n(`copied`)}catch{n(`manual`)}},"aria-label":t===`copied`?`Wallet address copied`:`Copy wallet address`,className:`flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-sh-edge bg-sh-panel px-3 text-sm text-sh-action transition-colors hover:border-sh-tint hover:bg-sh-edge`,children:[k.jsx(`bdi`,{className:`font-mono`,title:e,children:di(e,10,8)}),k.jsx(r,{size:12,"aria-hidden":`true`})]}),t===`manual`&&k.jsxs(`label`,{className:`grid gap-2 text-sm text-sh-muted`,children:[`Copy the selected address manually.`,k.jsx(`input`,{readOnly:!0,autoFocus:!0,value:e,onFocus:e=>e.target.select(),className:`min-w-0 font-mono text-sh-strong`})]})]})},"./examples/shortenAddress.jsx":function(){let e=`0x1234567890abcdef1234567890abcdef12345678`;return k.jsxs(`span`,{className:`inline-flex min-h-8 items-center gap-1.5 rounded-xl border border-sh-tint bg-sh-edge px-2.5 text-xs text-sh-action`,children:[k.jsx(xr,{size:18,"aria-hidden":`true`}),`Wallet · `,k.jsx(`bdi`,{title:e,children:di(e,8,4)})]})}}),xc=Object.assign({"./examples/Accordion/01-Multiple-open.jsx":`import React from "react";
import { Accordion, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Accordion multiple className="max-w-sm">
      <Disclosure variant="question" open summary="Why is a claim pending?">
        Your swap has finished. You can now claim the tokens in your wallet.
      </Disclosure>
      <Disclosure variant="question" summary="Which tokens can I claim?">
        You receive the tokens you bought and any unused part of the amount you
        paid.
      </Disclosure>
      <Disclosure variant="question" summary="How do I claim my tokens?">
        Select Claim, then approve the transfer in your wallet.
      </Disclosure>
      <Disclosure variant="question" summary="What does the network show?">
        A private transfer can hide your address while the token amounts stay
        public.
      </Disclosure>
    </Accordion>
  );
}
`,"./examples/Accordion/02-Confirmation-dialog.jsx":`import React, { useState } from "react";
import { Accordion, Button, Dialog, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Review transfer</Button>
      <Dialog title="Review transfer" open={open} onOpenChange={setOpen}>
        <Dialog.Body>
          <p className="text-2xl tabular-nums">125.00 USDC</p>
          <Accordion multiple>
            <Disclosure
              variant="receipt"
              summary="Transfer details"
              meta="10:25 UTC"
            >
              <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums [&>dd]:text-right">
                <dt>You receive</dt>
                <dd>124.98 USDC</dd>
                <dt>Network fee</dt>
                <dd>0.02 USDC</dd>
              </dl>
            </Disclosure>
            <Disclosure
              variant="receipt"
              summary="Original swap"
              meta="10:20 UTC"
            >
              <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums [&>dd]:text-right">
                <dt>Sold</dt>
                <dd>0.05 ETH</dd>
                <dt>Bought</dt>
                <dd>125 USDC</dd>
                <dt>Confirmed</dt>
                <dd>5 min ago</dd>
              </dl>
            </Disclosure>
          </Accordion>
        </Dialog.Body>
        <Dialog.Footer>
          <Button onClick={() => setOpen(false)}>Done</Button>
        </Dialog.Footer>
      </Dialog>
    </>
  );
}
`,"./examples/Accordion/03-Account-breakdown.jsx":`import React from "react";
import { Accordion, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Accordion className="grid max-w-sm gap-2">
      <Disclosure variant="inset" summary="USDC balance" meta="1,250 USDC" open>
        <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums">
          <dt>Private</dt>
          <dd>1,000 USDC</dd>
          <dt>Public</dt>
          <dd>250 USDC</dd>
        </dl>
      </Disclosure>
      <Disclosure variant="inset" summary="SOL balance" meta="60 SOL">
        <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums">
          <dt>Private</dt>
          <dd>45 SOL</dd>
          <dt>Public</dt>
          <dd>15 SOL</dd>
        </dl>
      </Disclosure>
    </Accordion>
  );
}
`,"./examples/Accordion.jsx":`import React from "react";
import { Accordion, Disclosure } from "../../src/index.tsx";

export default function Example() {
  return (
    <Accordion className="max-w-sm">
      <Disclosure variant="question" summary="What is a liquidity position?">
        A position tracks the assets you supply to a pool and the fees you earn.
      </Disclosure>
      <Disclosure variant="question" summary="When do I earn fees?">
        You earn a share of the fees on swaps while the price stays in your
        range.
      </Disclosure>
    </Accordion>
  );
}
`,"./examples/Address/01-Custom-lengths.jsx":`import React from "react";
import { Address } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Address
      value={"0x1234567890abcdef1234567890abcdef12345678"}
      head={10}
      tail={8}
    />
  );
}
`,"./examples/Address/02-Read-only-list.jsx":`import React from "react";
import { Address } from "../../../src/index.tsx";

export default function Example() {
  const accounts = [
    "0x1234567890abcdef1234567890abcdef12345678",
    "0xabcdef1234567890abcdef1234567890abcdef12",
  ];
  return (
    <ul className="grid gap-3 text-sm">
      {accounts.map((account) => (
        <li key={account}>
          <Address value={account} head={10} tail={6} copyable={false} />
        </li>
      ))}
    </ul>
  );
}
`,"./examples/Address/03-Verify-full-value.jsx":`import React from "react";
import { Address, Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <div className="grid w-full max-w-80 gap-2 text-sm">
      <div className="grid min-w-0 gap-2 rounded-xl border border-[var(--sh-edge)] bg-[var(--sh-panel)] p-3">
        <span className="text-xs text-[var(--sh-muted)]">
          Withdrawal Address
        </span>
        <Address value={address} head={address.length} />
      </div>
      <Checkbox>I understand that withdrawals go to this address</Checkbox>
    </div>
  );
}
`,"./examples/Address.jsx":`import React from "react";
import { Address } from "../../src/index.tsx";

export default function Example() {
  return <Address value={"0x1234567890abcdef1234567890abcdef12345678"} />;
}
`,"./examples/Alert/01-Alert-tones.jsx":`import React from "react";
import { Alert } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <Alert tone="success">Transfer confirmed.</Alert>
      <Alert tone="warning">The quote expires in 15 seconds.</Alert>
      <Alert tone="error">Not enough ETH for the network fee.</Alert>
    </div>
  );
}
`,"./examples/Alert/02-Retry-an-action.jsx":`import React, { useState } from "react";
import { Alert } from "../../../src/index.tsx";

export default function Example() {
  const [loaded, setLoaded] = useState(false);
  return loaded ? (
    <Alert tone="success">Balances updated.</Alert>
  ) : (
    <Alert
      tone="error"
      action={
        <button
          type="button"
          className="cursor-pointer text-sh-strong underline underline-offset-4"
          onClick={() => setLoaded(true)}
        >
          Retry
        </button>
      }
    >
      <span className="text-sh-label">Your balances could not be read.</span>
    </Alert>
  );
}
`,"./examples/Alert/03-Dismiss-a-notice.jsx":`import React, { useState } from "react";
import { X } from "lucide-react";
import { Alert, IconButton, Button } from "../../../src/index.tsx";
export default function Example() {
  const [visible, setVisible] = useState(true);
  return visible ? (
    <Alert
      action={
        <IconButton
          aria-label="Dismiss notice"
          variant="ghost"
          onClick={() => setVisible(false)}
        >
          <X size={16} aria-hidden="true" />
        </IconButton>
      }
    >
      Keep your wallet open until you approve the request.
    </Alert>
  ) : (
    <Button variant="secondary" onClick={() => setVisible(true)}>
      Show tip
    </Button>
  );
}
`,"./examples/Alert.jsx":`import React from "react";
import { TriangleAlert } from "lucide-react";
import { Alert } from "../../src/index.tsx";

export default function Example() {
  return (
    <Alert tone="error">
      <span className="flex items-start gap-3 text-sh-label">
        <TriangleAlert
          size={16}
          className="mt-0.5 shrink-0 text-sh-error"
          aria-hidden="true"
        />
        This list is incomplete. The wallet could not read two positions.
      </span>
    </Alert>
  );
}
`,"./examples/AmountInput/01-Asset-selector.jsx":`import React, { useState } from "react";
import { AmountInput } from "../../../src/index.tsx";
import { TokenPicker } from "../../TokenPicker.jsx";

export default function Example() {
  const [symbol, setSymbol] = useState("");
  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Amount"
        precision={8}
        asset={<TokenPicker symbol={symbol} onSelect={setSymbol} />}
      />
    </div>
  );
}
`,"./examples/AmountInput/02-Balance-presets.jsx":`import React, { useState } from "react";
import { Shield } from "lucide-react";
import {
  AmountInput,
  AmountPresets,
  formatUnits,
} from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("");
  const available = 125000000n;
  return (
    <div className="w-full max-w-96">
      <AmountInput
        variant="centered"
        label="Sell amount"
        asset="USDC"
        hint={
          <>
            <Shield size={12} aria-hidden="true" />
            125 USDC available
          </>
        }
        groupDigits
        precision={6}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        presets={
          <AmountPresets
            onSelect={(percent) =>
              setAmount(formatUnits((available * BigInt(percent)) / 100n, 6))
            }
          />
        }
      />
    </div>
  );
}
`,"./examples/AmountInput/03-Decimal-precision.jsx":`import React, { useState } from "react";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { AssetIcon, AmountInput } from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("4.12");

  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Price"
        variant="fixed"
        asset="USDC"
        icon={<AssetIcon symbol="USDC" src={usdc} size="sm" />}
        precision={2}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        hint="USDC per SOL · 2 decimal places"
      />
    </div>
  );
}
`,"./examples/AmountInput/04-Read-only-amount.jsx":`import React, { useState } from "react";
import { Shield } from "lucide-react";
import { AmountInput, AmountBalance } from "../../../src/index.tsx";
import { TokenPicker } from "../../TokenPicker.jsx";

const balances = { BTC: "0.75", ETH: "12.345678", SOL: "42", USDC: "42" };
const quotes = { BTC: "0.0625", ETH: "2.5", SOL: "25", USDC: "5000" };

export default function Example() {
  const [symbol, setSymbol] = useState("BTC");
  return (
    <div className="w-full max-w-[400px]">
      <AmountInput
        label="To"
        variant="output"
        groupDigits
        precision={8}
        readOnly
        value={quotes[symbol]}
        onFocus={(event) => event.target.select()}
        hint="$5,000.00"
        balance={
          <AmountBalance
            tooltip="Private balance"
            icon={<Shield size={12} aria-hidden="true" />}
          >
            {balances[symbol]}
          </AmountBalance>
        }
        asset={<TokenPicker symbol={symbol} onSelect={setSymbol} />}
      />
    </div>
  );
}
`,"./examples/AmountInput/05-Disabled-amount.jsx":`import React, { useState } from "react";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { AssetIcon, AmountInput, Chip } from "../../../src/index.tsx";

export default function Example() {
  const [fullRange, setFullRange] = useState(true);
  const [price, setPrice] = useState("250");
  return (
    <div className="grid w-full max-w-96 gap-3">
      <Chip className="h-11" pressed={fullRange} onPressedChange={setFullRange}>
        Full Range
      </Chip>
      <AmountInput
        label="Min Price"
        variant="fixed"
        asset="USDC"
        icon={<AssetIcon symbol="USDC" src={usdc} size="sm" />}
        precision={2}
        disabled={fullRange}
        value={fullRange ? "0" : price}
        onChange={(event) => setPrice(event.target.value)}
        hint="USDC per SOL"
      />
    </div>
  );
}
`,"./examples/AmountInput/06-Paired-amounts.jsx":`import React, { useState } from "react";
import { Shield } from "lucide-react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import {
  AmountBalance,
  AmountInput,
  AmountPair,
  AssetButton,
  Button,
  Dialog,
} from "../../../src/index.tsx";

const assets = [
  { symbol: "ETH", icon: eth, balance: "12.345678", amount: "1.25" },
  { symbol: "USDC", icon: usdc, balance: "42", amount: "2500" },
  { symbol: "BTC", icon: btc, balance: "0.5", amount: "0.025" },
];

export default function Example() {
  const [pair, setPair] = useState(assets.slice(0, 2));
  const [picker, setPicker] = useState(null);

  function replace(index, next) {
    setPair(pair.map((item, i) => (i === index ? next : item)));
  }

  return (
    <>
      <AmountPair
        className="max-w-[400px]"
        join="reverse"
        onReverse={() => setPair([pair[1], pair[0]])}
      >
        {pair.map((item, i) => (
          <AmountInput
            key={i}
            label={i === 0 ? "From" : "To"}
            variant={i === 0 ? "default" : "output"}
            groupDigits
            precision={6}
            value={item.amount}
            onChange={(event) =>
              replace(i, { ...item, amount: event.target.value })
            }
            asset={
              <AssetButton
                icon={<img src={item.icon} alt="" />}
                aria-haspopup="dialog"
                onClick={() => setPicker(i)}
              >
                {item.symbol}
              </AssetButton>
            }
            balance={
              <AmountBalance
                tooltip="Private balance"
                icon={<Shield size={12} aria-hidden="true" />}
                aria-label={
                  i === 0 ? \`Use maximum \${item.symbol} balance\` : undefined
                }
                onClick={
                  i === 0
                    ? () => replace(i, { ...item, amount: item.balance })
                    : undefined
                }
              >
                {item.balance}
              </AmountBalance>
            }
            hint={
              assets.some(
                (asset) =>
                  asset.symbol === item.symbol && asset.amount === item.amount,
              )
                ? "$2,500.00"
                : ""
            }
          />
        ))}
      </AmountPair>
      <Dialog
        title="Select asset"
        open={picker !== null}
        onOpenChange={(open) => !open && setPicker(null)}
      >
        <div className="grid gap-2">
          {assets.map((asset) => (
            <Button
              key={asset.symbol}
              variant="secondary"
              disabled={
                picker !== null && asset.symbol === pair[1 - picker].symbol
              }
              onClick={() => {
                replace(picker, asset);
                setPicker(null);
              }}
            >
              <img src={asset.icon} width="24" height="24" alt="" />
              {asset.symbol}
            </Button>
          ))}
        </div>
      </Dialog>
    </>
  );
}
`,"./examples/AmountInput/07-Fixed-asset.jsx":`import React, { useState } from "react";
import { Shield } from "lucide-react";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { AmountBalance, AmountInput, AssetIcon } from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("");
  return (
    <div className="w-full max-w-96">
      <AmountInput
        variant="fixed"
        label="USDC amount"
        asset="USDC"
        icon={<AssetIcon symbol="USDC" src={usdc} size="sm" />}
        groupDigits
        precision={6}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        balance={
          <AmountBalance
            icon={<Shield size={10} aria-hidden="true" />}
            aria-label="Use maximum USDC balance"
            tooltip="Use all available USDC"
            onClick={() => setAmount("1250.05")}
          >
            1,250.05
          </AmountBalance>
        }
      />
    </div>
  );
}
`,"./examples/AmountInput/08-Paired-deposits.jsx":`import React, { useState } from "react";
import { Shield } from "lucide-react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import {
  AmountInput,
  AmountBalance,
  AmountPair,
  AssetIcon,
} from "../../../src/index.tsx";

export default function Example() {
  const [ethAmount, setEthAmount] = useState("1.25");
  const [amount, setAmount] = useState("75");
  const belowMinimum = BigInt(amount.split(".")[0]) < 100n;
  return (
    <div className="w-full max-w-96">
      <AmountPair join="plus">
        <AmountInput
          variant="fixed"
          label="ETH deposit"
          asset="ETH"
          balance={
            <AmountBalance
              icon={<Shield size={10} aria-hidden="true" />}
              aria-label="Use maximum ETH balance"
              tooltip="Private balance"
              onClick={() => setEthAmount("2.50")}
            >
              2.50
            </AmountBalance>
          }
          icon={<AssetIcon symbol="ETH" src={eth} size="sm" />}
          groupDigits
          precision={6}
          value={ethAmount}
          onChange={(event) => setEthAmount(event.target.value)}
          hint={<span className="sr-only">Available 2.50 ETH</span>}
        />
        <AmountInput
          variant="fixed"
          label="USDC deposit"
          asset="USDC"
          balance={
            <AmountBalance
              icon={<Shield size={10} aria-hidden="true" />}
              aria-label="Use maximum USDC balance"
              tooltip="Private balance"
              onClick={() => setAmount("125")}
            >
              125
            </AmountBalance>
          }
          icon={<AssetIcon symbol="USDC" src={usdc} size="sm" />}
          groupDigits
          precision={6}
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          aria-invalid={belowMinimum}
          hint={belowMinimum ? "Minimum 100 USDC" : "Minimum met"}
        />
      </AmountPair>
    </div>
  );
}
`,"./examples/AmountInput/09-Centered-amount.jsx":`import React, { useState } from "react";
import { Shield } from "lucide-react";
import {
  AmountInput,
  AmountPresets,
  formatUnits,
} from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("2.5");
  const available = 10000000n;
  return (
    <div className="w-full max-w-96">
      <AmountInput
        variant="centered"
        label="You are selling"
        asset="ETH"
        hint={
          <>
            <Shield size={12} aria-hidden="true" />
            10 ETH available
          </>
        }
        groupDigits
        precision={6}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        presets={
          <AmountPresets
            onSelect={(percent) =>
              setAmount(formatUnits((available * BigInt(percent)) / 100n, 6))
            }
          />
        }
      />
    </div>
  );
}
`,"./examples/AmountInput/10-Amount-with-total.jsx":`import React, { useState } from "react";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import {
  AmountInput,
  AmountPresets,
  AssetIcon,
  RadioGroup,
  formatUnits,
} from "../../../src/index.tsx";

export default function Example() {
  const [side, setSide] = useState("buy");
  const [amount, setAmount] = useState("2.5");
  const [total, setTotal] = useState("1250");
  const buying = side === "buy";
  return (
    <div className="grid w-full max-w-96 gap-3">
      <RadioGroup
        label="Side"
        value={side}
        onChange={setSide}
        options={[
          { value: "buy", label: "Buy" },
          { value: "sell", label: "Sell" },
        ]}
      />
      <AmountInput
        variant="centered"
        label={buying ? "You are buying" : "You are selling"}
        asset="ETH"
        tone={buying ? "success" : "default"}
        active={!buying}
        groupDigits
        precision={6}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        presets={
          <AmountPresets
            onSelect={(percent) =>
              setAmount(formatUnits((10000000n * BigInt(percent)) / 100n, 6))
            }
          />
        }
      />
      <AmountInput
        variant="total"
        label={buying ? "You pay" : "You receive"}
        asset="USDC"
        icon={<AssetIcon symbol="USDC" src={usdc} />}
        tone={buying ? "default" : "success"}
        active={buying}
        groupDigits
        precision={6}
        value={total}
        onChange={(event) => setTotal(event.target.value)}
        presets={
          <AmountPresets
            onSelect={(percent) =>
              setTotal(formatUnits((5000000000n * BigInt(percent)) / 100n, 6))
            }
          />
        }
      />
    </div>
  );
}
`,"./examples/AmountInput.jsx":`import React, { useState } from "react";
import { Shield } from "lucide-react";
import { AmountInput, AmountBalance } from "../../src/index.tsx";
import { TokenPicker } from "../TokenPicker.jsx";

const available = { ETH: "12.345678", BTC: "0.75", SOL: "42", USDC: "42" };

export default function Example() {
  const [amount, setAmount] = useState("1.25");
  const [symbol, setSymbol] = useState("ETH");
  return (
    <div className="w-full max-w-[400px]">
      <AmountInput
        label="Amount"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        precision={8}
        groupDigits
        balance={
          <AmountBalance
            icon={<Shield size={12} aria-hidden="true" />}
            aria-label={"Use maximum " + symbol + " balance"}
            tooltip="Available balance"
            onClick={() => setAmount(available[symbol])}
          >
            {available[symbol]}
          </AmountBalance>
        }
        hint={amount === "1.25" && symbol === "ETH" ? "$2,500.00" : ""}
        asset={
          <TokenPicker
            symbol={symbol}
            onSelect={(next) => {
              if (next !== symbol) setAmount("");
              setSymbol(next);
            }}
          />
        }
      />
    </div>
  );
}
`,"./examples/AssetButton/00-With-a-picker.jsx":`import React, { useState } from "react";
import { TokenPicker } from "../../TokenPicker.jsx";
export default function Example() {
  const [symbol, setSymbol] = useState("ETH");
  return <TokenPicker symbol={symbol} onSelect={setSymbol} />;
}
`,"./examples/AssetButton/01-Empty-selection.jsx":`import React, { useState } from "react";
import { AssetButton, Dialog } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

const icons = { BTC: btc, ETH: eth };

export default function Example() {
  const [symbol, setSymbol] = useState("");
  const [open, setOpen] = useState(false);
  return (
    <div className="grid justify-items-center gap-3">
      <AssetButton
        icon={symbol ? <img alt="" src={icons[symbol]} /> : null}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {symbol || "Select token"}
      </AssetButton>
      <Dialog title="Select Token" open={open} onOpenChange={setOpen}>
        <div className="flex flex-wrap justify-center gap-2">
          {Object.keys(icons).map((ticker) => (
            <AssetButton
              key={ticker}
              showChevron={false}
              icon={<img alt="" src={icons[ticker]} />}
              onClick={() => {
                setSymbol(ticker);
                setOpen(false);
              }}
            >
              {ticker}
            </AssetButton>
          ))}
        </div>
      </Dialog>
    </div>
  );
}
`,"./examples/AssetButton/02-Disabled-asset.jsx":`import React from "react";
import { AssetButton } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return (
    <div className="grid justify-items-center gap-2">
      <AssetButton disabled icon={<img alt="" src={usdc} />}>
        USDC
      </AssetButton>
      <span className="text-sm text-[var(--sh-muted)]">
        Unavailable on this network
      </span>
    </div>
  );
}
`,"./examples/AssetButton/03-Asset-initials.jsx":`import React, { useState } from "react";
import { AssetButton, AssetIcon, Dialog } from "../../../src/index.tsx";

export default function Example() {
  const [symbol, setSymbol] = useState("ALP");
  const [open, setOpen] = useState(false);
  return (
    <div className="grid justify-items-center gap-3">
      <AssetButton
        icon={<AssetIcon symbol={symbol} />}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {symbol}
      </AssetButton>
      <Dialog title="Select Token" open={open} onOpenChange={setOpen}>
        <div className="flex flex-wrap justify-center gap-2">
          {["ALP", "BRV", "CRN"].map((ticker) => (
            <AssetButton
              key={ticker}
              showChevron={false}
              icon={<AssetIcon symbol={ticker} />}
              aria-pressed={ticker === symbol}
              onClick={() => {
                setSymbol(ticker);
                setOpen(false);
              }}
            >
              {ticker}
            </AssetButton>
          ))}
        </div>
      </Dialog>
    </div>
  );
}
`,"./examples/AssetButton.jsx":`import React, { useState } from "react";
import { AssetButton } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const icons = { ETH: eth, BTC: btc, USDC: usdc };

export default function Example() {
  const [asset, setAsset] = useState("ETH");
  return (
    <div className="grid justify-items-center gap-4">
      <div
        role="group"
        aria-label="Quick selection"
        className="flex flex-wrap justify-center gap-2"
      >
        {Object.entries(icons).map(([symbol, src]) => (
          <AssetButton
            key={symbol}
            icon={<img alt="" src={src} />}
            showChevron={false}
            aria-pressed={asset === symbol}
            onClick={() => setAsset(symbol)}
          >
            {symbol}
          </AssetButton>
        ))}
      </div>
      <output className="text-sm text-[var(--sh-muted)]">
        Selected asset: {asset}
      </output>
    </div>
  );
}
`,"./examples/AssetIcon/01-Icon-sizes.jsx":`import React from "react";
import { AssetIcon } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {["xs", "sm", "md", "lg", "xl"].map((size) => (
        <div key={size} className="grid justify-items-center gap-2">
          <AssetIcon symbol="BTC" src={btc} size={size} />
          <span>{size}</span>
        </div>
      ))}
    </div>
  );
}
`,"./examples/AssetIcon/02-Network-badge.jsx":`import React from "react";
import { AssetIcon } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  return (
    <div className="flex min-h-14 w-full max-w-96 items-center gap-3 px-5 py-3.5">
      <AssetIcon
        symbol="USDC"
        src={usdc}
        size="sm"
        network={{ symbol: "Ethereum", src: eth }}
      />
      <div className="grid flex-1 gap-1">
        <span>USDC</span>
        <span className="text-xs text-[var(--sh-muted)]">Ethereum</span>
      </div>
      <span className="tabular-nums">125.00</span>
    </div>
  );
}
`,"./examples/AssetIcon/03-Missing-artwork.jsx":`import React, { useState } from "react";
import { AssetIcon, Checkbox } from "../../../src/index.tsx";
import link from "cryptocurrency-icons/svg/color/link.svg";

export default function Example() {
  const [artwork, setArtwork] = useState(false);
  return (
    <div className="grid justify-items-center gap-4">
      <AssetIcon symbol="LINK" size="lg" src={artwork ? link : undefined} />
      <Checkbox
        checked={artwork}
        onChange={(event) => setArtwork(event.target.checked)}
      >
        Include artwork
      </Checkbox>
    </div>
  );
}
`,"./examples/AssetIcon.jsx":`import React from "react";
import { AssetIcon } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  return <AssetIcon symbol="ETH" src={eth} />;
}
`,"./examples/AssetLabel/01-Full-asset-name.jsx":`import React from "react";
import { AssetLabel } from "../../../src/index.tsx";
import sol from "cryptocurrency-icons/svg/color/sol.svg";

export default function Example() {
  return (
    <div className="grid min-h-12 content-center text-sm">
      <AssetLabel symbol="SOL" src={sol} size="sm" />
      <span className="pl-8 text-xs text-sh-muted">Solana</span>
    </div>
  );
}
`,"./examples/AssetLabel/02-Network-detail.jsx":`import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AssetLabel, Dialog } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const networks = [
  { symbol: "Ethereum", src: eth },
  { symbol: "Solana", src: sol },
];

export default function Example() {
  const [network, setNetwork] = useState(networks[0]);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-sh-edge bg-sh-edge px-[11px] text-sm text-sh-strong hover:border-sh-field-line"
      >
        <AssetLabel symbol="USDC" src={usdc} network={network} size="sm" />
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <Dialog title="Select asset" open={open} onOpenChange={setOpen}>
        {networks.map((item) => (
          <button
            key={item.symbol}
            type="button"
            className="grid min-h-14 w-full cursor-pointer justify-items-start border-b border-sh-edge px-5 py-3.5 text-sm last:border-0 hover:bg-sh-hover"
            onClick={() => {
              setNetwork(item);
              setOpen(false);
            }}
          >
            <AssetLabel symbol="USDC" src={usdc} network={item} size="sm" />
            <span aria-hidden="true" className="pl-8 text-xs text-sh-muted">
              {item.symbol}
            </span>
          </button>
        ))}
      </Dialog>
    </>
  );
}
`,"./examples/AssetLabel/03-Balance-list.jsx":`import React from "react";
import { AssetLabel, FormattedNumber } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  const balances = [
    { symbol: "BTC", src: btc, value: 12345678n, decimals: 8 },
    { symbol: "ETH", src: eth, value: 2250000000000000000n, decimals: 18 },
  ];
  return (
    <ul className="grid w-full max-w-96 divide-y divide-sh-edge text-sm">
      {balances.map((asset) => (
        <li
          key={asset.symbol}
          className="flex min-h-12 items-center justify-between gap-2 tabular-nums"
        >
          <AssetLabel symbol={asset.symbol} src={asset.src} size="sm" />
          <FormattedNumber value={asset.value} decimals={asset.decimals} />
        </li>
      ))}
    </ul>
  );
}
`,"./examples/AssetLabel.jsx":`import React from "react";
import { AssetLabel } from "../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return <AssetLabel symbol="USDC" src={usdc} />;
}
`,"./examples/AssetPair/01-Reverse-order.jsx":`import React, { useState } from "react";
import { ArrowLeftRight, ArrowRight } from "lucide-react";
import { AssetPair, IconButton } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  const [reverse, setReverse] = useState(false);
  const assets = [
    { symbol: "BTC", src: btc },
    { symbol: "ETH", src: eth },
  ];
  const [first, second] = reverse ? assets.reverse() : assets;
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <AssetPair first={first} second={second} size="sm" />
      <output className="flex items-center gap-2 text-[22px] font-medium">
        {first.symbol} <ArrowRight size={18} aria-hidden="true" />{" "}
        {second.symbol}
      </output>
      <IconButton
        aria-label="Reverse order"
        variant="secondary"
        onClick={() => setReverse(!reverse)}
      >
        <ArrowLeftRight size={16} aria-hidden="true" />
      </IconButton>
    </div>
  );
}
`,"./examples/AssetPair/02-Compact-market-list.jsx":`import React from "react";
import { AssetPair } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";

export default function Example() {
  const quote = { symbol: "USDCx", src: usdc };
  return (
    <ul className="grid divide-y divide-sh-tint">
      {[
        { symbol: "SOL", src: sol, fee: "0.30%" },
        { symbol: "ETH", src: eth, fee: "0.05%" },
        { symbol: "BTC", src: btc, fee: "0.05%" },
      ].map((asset) => (
        <li key={asset.symbol} className="flex items-center gap-3 py-3">
          <span aria-hidden="true">
            <AssetPair first={asset} second={quote} />
          </span>
          <span className="grid gap-1">
            <span className="text-sm font-medium">
              {asset.symbol} / {quote.symbol}
            </span>
            <span className="text-xs leading-[18px] text-sh-muted">
              {asset.fee}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
`,"./examples/AssetPair/03-Pair-with-one-icon.jsx":`import React from "react";
import { AssetPair } from "../../../src/index.tsx";
import btc from "cryptocurrency-icons/svg/color/btc.svg";

export default function Example() {
  return (
    <div className="flex items-center gap-3 text-sm font-medium">
      <AssetPair
        first={{ symbol: "XYZ" }}
        second={{ symbol: "BTC", src: btc }}
      />
      XYZ / BTC
    </div>
  );
}
`,"./examples/AssetPair.jsx":`import React from "react";
import { ArrowRight } from "lucide-react";
import { AssetPair } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span aria-hidden="true">
        <AssetPair
          first={{ symbol: "ETH", src: eth }}
          second={{ symbol: "USDCx", src: usdc }}
          size="sm"
        />
      </span>
      <h2 className="flex items-center gap-2 text-[22px] font-medium">
        ETH <ArrowRight size={18} aria-hidden="true" /> USDCx
      </h2>
    </div>
  );
}
`,"./examples/Badge/01-Status-icons.jsx":`import React from "react";
import { Eye, ShieldCheck } from "lucide-react";
import { Badge, Tooltip } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Tooltip label="Your identity stays private.">
        <button type="button" className="cursor-help">
          <Badge
            tone="success"
            className="min-h-8! gap-1.5! rounded-full! px-2.5!"
          >
            <ShieldCheck size={12} aria-hidden="true" />
            Confidential
          </Badge>
        </button>
      </Tooltip>
      <Tooltip label="Anyone can see this data on the network.">
        <button type="button" className="cursor-help">
          <Badge className="min-h-8! gap-1.5! rounded-full! px-2.5!">
            <Eye size={12} aria-hidden="true" />
            Visible
          </Badge>
        </button>
      </Tooltip>
    </div>
  );
}
`,"./examples/Badge/02-Unread-count.jsx":`import React, { useState } from "react";
import { Layers3 } from "lucide-react";
import { Badge, Button } from "../../../src/index.tsx";

export default function Example() {
  const [count, setCount] = useState(3);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <div
        role="status"
        className="flex min-h-12 items-center gap-3 text-[15px]"
      >
        <Layers3 size={18} aria-hidden="true" />
        Pending Claims
        {count > 0 && (
          <Badge className="ml-auto min-h-5! min-w-5 rounded-sm! bg-sh-primary! px-1! font-mono! text-sh-on-primary!">
            {count}
          </Badge>
        )}
      </div>
      <Button variant="secondary" disabled={!count} onClick={() => setCount(0)}>
        Mark all as read
      </Button>
    </div>
  );
}
`,"./examples/Badge/03-Price-changes.jsx":`import React from "react";
import { Badge } from "../../../src/index.tsx";

export default function Example() {
  return (
    <dl className="grid w-full max-w-80 grid-cols-[1fr_auto] items-center gap-3 tabular-nums">
      <dt>ETH / USDC</dt>
      <dd className="flex flex-wrap items-center justify-end gap-2">
        2,500.00
        <Badge tone="success" className="min-h-0! bg-transparent! p-0!">
          +2.41%
        </Badge>
      </dd>
      <dt>SOL / USDC</dt>
      <dd className="flex flex-wrap items-center justify-end gap-2">
        53.6833
        <Badge tone="error" className="min-h-0! bg-transparent! p-0!">
          −0.86%
        </Badge>
      </dd>
    </dl>
  );
}
`,"./examples/Badge.jsx":`import React from "react";
import { Badge } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge>Submitted</Badge>
      <Badge tone="warning">Pending</Badge>
      <Badge tone="success">Confirmed</Badge>
      <Badge tone="error">Failed</Badge>
    </div>
  );
}
`,"./examples/Button/01-Button-sizes.jsx":`import React from "react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="xl">Extra large</Button>
    </div>
  );
}
`,"./examples/Button/02-Button-variants.jsx":`import React from "react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="accent">Accent</Button>
      <Button variant="danger">Danger</Button>
    </div>
  );
}
`,"./examples/Button/03-Buttons-with-icons.jsx":`import React, { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [list, setList] = useState(false);
  return (
    <Button variant="ghost" className="group" onClick={() => setList(!list)}>
      {list ? (
        <>
          ETH / USDC
          <ArrowRight
            aria-hidden="true"
            size={14}
            className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
          />
        </>
      ) : (
        <>
          <ArrowLeft
            aria-hidden="true"
            size={14}
            className="motion-safe:transition-transform motion-safe:group-hover:-translate-x-0.5"
          />
          All pools
        </>
      )}
    </Button>
  );
}
`,"./examples/Button/04-Busy-button.jsx":`import React, { useEffect, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setBusy(false), 2000);
    return () => clearTimeout(timer);
  }, [busy]);

  return (
    <Button
      className="min-h-12 w-full max-w-sm"
      disabled={busy}
      aria-busy={busy}
      onClick={() => setBusy(true)}
    >
      {busy && (
        <LoaderCircle
          aria-hidden="true"
          className="motion-safe:animate-spin"
          size={16}
        />
      )}
      {busy ? "Waiting for wallet" : "Try again"}
    </Button>
  );
}
`,"./examples/Button/05-Full-width-button.jsx":`import React, { useState } from "react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [review, setReview] = useState(true);
  return (
    <div className="w-full max-w-sm text-center">
      <Button className="min-h-12 w-full" onClick={() => setReview(!review)}>
        {review ? "Confirm transfer" : "Back to review"}
      </Button>
      <p role="status" className="mt-3 text-sm text-sh-muted">
        {review ? "Confirm in your wallet." : "Waiting for wallet approval."}
      </p>
    </div>
  );
}
`,"./examples/Button/06-Form-actions.jsx":`import React, { useState } from "react";
import { Button, Input } from "../../../src/index.tsx";

export default function Example() {
  const [name, setName] = useState("");
  return (
    <form
      className="grid w-full max-w-xs gap-3"
      onReset={() => setName("")}
      onSubmit={(event) => {
        event.preventDefault();
        setName(new FormData(event.currentTarget).get("name"));
      }}
    >
      <label className="grid gap-2 text-sm">
        Account name
        <Input name="name" required placeholder="Main account" />
      </label>
      <div className="flex justify-end gap-2">
        <Button type="reset" variant="ghost">
          Reset
        </Button>
        <Button type="submit">Apply</Button>
      </div>
      <output className="wrap-anywhere text-sm">
        {name && "Account: " + name}
      </output>
    </form>
  );
}
`,"./examples/Button/07-Apply-a-code.jsx":`import React, { useState } from "react";
import { Button, Input } from "../../../src/index.tsx";

export default function Example() {
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState("");
  return (
    <form
      className="grid w-full max-w-sm gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        setApplied(code.trim());
      }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Input
          aria-label="Referrer code"
          placeholder="Enter referrer code"
          className="min-w-0 flex-1 basis-36 font-mono text-sm"
          value={code}
          onChange={(event) => setCode(event.target.value.toUpperCase())}
          spellCheck={false}
          autoComplete="one-time-code"
          required
        />
        <Button
          type="submit"
          disabled={!code.trim() || applied === code.trim()}
        >
          Apply code
        </Button>
      </div>
      <output className="wrap-anywhere text-sm text-sh-muted">
        {applied && "Applied code: " + applied}
      </output>
    </form>
  );
}
`,"./examples/Button.jsx":`import React, { useState } from "react";
import { Button, Dialog } from "../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Connect wallet</Button>
      <Dialog title="Connect wallet" open={open} onOpenChange={setOpen}>
        <p role="status">No wallet detected.</p>
        <Button className="mt-4 w-full" onClick={() => setOpen(false)}>
          Close
        </Button>
      </Dialog>
    </>
  );
}
`,"./examples/Card/01-Asset-allocation.jsx":`import React, { useState } from "react";
import { AssetIcon, Card } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const assets = [
  {
    symbol: "ETH",
    src: eth,
    value: "$600.00",
    share: "60%",
    color: "text-sh-action",
  },
  {
    symbol: "USDC",
    src: usdc,
    value: "$400.00",
    share: "40%",
    color: "text-sh-success",
  },
];

export default function Example() {
  const [active, setActive] = useState(null);
  return (
    <Card
      className="flex w-full flex-wrap items-center justify-center gap-6 px-5 py-6 tabular-nums"
      aria-label="Wallet allocation"
      onMouseLeave={() => setActive(null)}
    >
      <div className="relative grid size-40 shrink-0 place-content-center text-center">
        <svg
          className="absolute inset-0 size-full -rotate-90"
          viewBox="0 0 160 160"
          fill="none"
          aria-hidden="true"
        >
          {assets.map((asset, index) => (
            <circle
              key={asset.symbol}
              cx="80"
              cy="80"
              r="67"
              pathLength="100"
              stroke="currentColor"
              strokeWidth="25"
              strokeDasharray={index === 0 ? "59 41" : "39 61"}
              strokeDashoffset={index === 0 ? 0 : -60}
              opacity={active && active !== asset ? 0.35 : 1}
              className={asset.color + " motion-safe:transition-opacity"}
            />
          ))}
        </svg>
        <span className="text-xs text-sh-muted">
          {active?.symbol ?? "Allocation"}
        </span>
        <strong className="font-medium">{active?.value ?? "$1,000.00"}</strong>
      </div>
      <ul className="grid min-w-0 flex-[1_1_12rem] grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-3">
        {assets.map((asset) => (
          <li key={asset.symbol}>
            <button
              type="button"
              className="flex min-h-14 w-full items-center gap-3 rounded-2xl bg-sh-edge px-4 py-2 text-left sm:min-h-[72px]"
              onMouseEnter={() => setActive(asset)}
              onFocus={() => setActive(asset)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(asset)}
            >
              <AssetIcon src={asset.src} symbol={asset.symbol} />
              <span className="min-w-0 flex-1">
                {asset.symbol}
                <span className="block text-xs text-sh-muted">
                  {asset.value}
                </span>
              </span>
              {asset.share}
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}
`,"./examples/Card/02-Expandable-details.jsx":`import React from "react";
import { Card, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <Card.Body>
        <Card.Description>Total</Card.Description>
        <strong className="text-2xl">25.04 USDC</strong>
      </Card.Body>
      <Card.Body>
        <Disclosure summary="Fee details">
          <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums">
            <dt>Amount</dt>
            <dd>25.00 USDC</dd>
            <dt>Network fee</dt>
            <dd>0.04 USDC</dd>
          </dl>
        </Disclosure>
      </Card.Body>
    </Card>
  );
}
`,"./examples/Card/03-Account-form.jsx":`import React, { useState } from "react";
import { Button, Card, Input } from "../../../src/index.tsx";

export default function Example() {
  const [name, setName] = useState("Main account");
  const [draft, setDraft] = useState(name);
  const changed = name !== draft.trim();
  return (
    <form
      className="w-full max-w-sm"
      onSubmit={(event) => {
        event.preventDefault();
        if (!draft.trim()) return;
        setName(draft.trim());
        setDraft(draft.trim());
      }}
      onReset={() => setDraft(name)}
    >
      <Card>
        <Card.Header>
          <Card.Title level={3}>Edit account</Card.Title>
        </Card.Header>
        <Card.Body>
          <label className="grid gap-2">
            Account name
            <Input
              required
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
            />
          </label>
        </Card.Body>
        <Card.Footer>
          <Card.Actions>
            <Button type="reset" variant="ghost" disabled={draft === name}>
              Cancel
            </Button>
            <Button type="submit" disabled={!draft.trim() || !changed}>
              {changed ? "Save name" : "Saved"}
            </Button>
          </Card.Actions>
        </Card.Footer>
      </Card>
    </form>
  );
}
`,"./examples/Card/04-Header-actions.jsx":`import React, { useState } from "react";
import { Button, Card } from "../../../src/index.tsx";

export default function Example() {
  const [hidden, setHidden] = useState(false);
  return (
    <Card className="w-full max-w-sm">
      <Card.Header>
        <Card.Title level={3}>Savings</Card.Title>
        <Card.Actions>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setHidden(!hidden)}
          >
            {hidden ? "Show balance" : "Hide balance"}
          </Button>
        </Card.Actions>
      </Card.Header>
      <Card.Body className="text-2xl tabular-nums">
        <output>{hidden ? "Hidden" : "825.00 USD"}</output>
      </Card.Body>
    </Card>
  );
}
`,"./examples/Card/05-Plain-surface.jsx":`import React from "react";
import { Card } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="grid w-full max-w-xs gap-1">
      <span className="text-sm text-[var(--sh-muted)]">Position Value</span>
      <strong className="text-2xl font-medium">1,000 USD</strong>
    </Card>
  );
}
`,"./examples/Card/06-Pool-details.jsx":`import React, { useState } from "react";
import { Button, Card, Stats } from "../../../src/index.tsx";

const windows = {
  "5m": { price: "53.7211", swaps: "3" },
  "30m": { price: "53.6833", swaps: "18" },
  "1h": { price: "53.6042", swaps: "37" },
  "24h": { price: "52.9815", swaps: "894" },
};

export default function Example() {
  const [period, setPeriod] = useState("30m");
  const { price, swaps } = windows[period];
  return (
    <Card className="w-full">
      <Card.Header>
        <Card.Title level={3}>Pool Details</Card.Title>
        <Card.Actions role="group" aria-label="Pool details window">
          {Object.keys(windows).map((label) => (
            <Button
              key={label}
              size="sm"
              className="px-3"
              variant={period === label ? "secondary" : "ghost"}
              aria-pressed={period === label}
              onClick={() => setPeriod(label)}
            >
              {label}
            </Button>
          ))}
        </Card.Actions>
      </Card.Header>
      <Card.Body>
        <Stats variant="compact" aria-label="Pool details">
          <Stats.Item label="TWAP" value={price} description="USDCx per SOL" />
          <Stats.Item label="Last Trade" value="1m ago" />
          <Stats.Item label="Total Swaps" value={swaps} />
          <Stats.Item
            label="LP Fees"
            value="0.24 SOL"
            description="12.54 USDCx"
          />
          <Stats.Item
            label="Protocol Fees"
            value="0.04 SOL"
            description="2.09 USDCx"
          />
        </Stats>
      </Card.Body>
    </Card>
  );
}
`,"./examples/Card.jsx":`import React from "react";
import { Badge, Card } from "../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <Card.Header>
        <Card.Title>Balance</Card.Title>
        <Badge tone="success">Available</Badge>
        <Card.Description>Personal account</Card.Description>
      </Card.Header>
      <Card.Body className="text-2xl tabular-nums">1.25 ETH</Card.Body>
      <Card.Footer>Updated at 10:25 UTC</Card.Footer>
    </Card>
  );
}
`,"./examples/Checkbox/01-Reset-a-review.jsx":`import React, { useState } from "react";
import { Address, Button, Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const [ready, setReady] = useState(false);
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <div className="grid w-full max-w-96 gap-2 text-sm">
      <p className="text-sh-warning">
        Withdrawals go to this address instead of your connected wallet:
      </p>
      <div className="grid min-w-0 gap-2 rounded-xl border border-sh-edge bg-sh-panel p-3">
        <span className="text-xs text-sh-muted">Withdrawal Address</span>
        <Address value={address} head={address.length} />
      </div>
      <Checkbox
        checked={ready}
        onChange={(event) => setReady(event.target.checked)}
      >
        I understand that withdrawals go to this address
      </Checkbox>
      <Button disabled={!ready} onClick={() => setReady(false)}>
        Reset review
      </Button>
    </div>
  );
}
`,"./examples/Checkbox/02-Notification-channels.jsx":`import React from "react";
import { Checkbox } from "../../../src/index.tsx";

export default function Example() {
  return (
    <fieldset className="grid">
      <legend>Wallet Notifications</legend>
      <Checkbox name="notice" value="transfer" defaultChecked>
        Transfer confirmations
      </Checkbox>
      <Checkbox name="notice" value="claim">
        Claim reminders
      </Checkbox>
      <Checkbox name="notice" value="price" disabled>
        Price alerts
      </Checkbox>
    </fieldset>
  );
}
`,"./examples/Checkbox/03-Select-all-assets.jsx":`import React, { useState } from "react";
import { Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const assets = ["ETH", "USDC"];
  const [selected, setSelected] = useState([]);
  return (
    <div className="grid">
      <Checkbox
        checked={selected.length === assets.length}
        onChange={(event) => setSelected(event.target.checked ? assets : [])}
      >
        All assets
      </Checkbox>
      <div className="grid pl-5">
        {assets.map((asset) => (
          <Checkbox
            key={asset}
            checked={selected.includes(asset)}
            onChange={(event) =>
              setSelected(
                event.target.checked
                  ? [...selected, asset]
                  : selected.filter((item) => item !== asset),
              )
            }
          >
            {asset}
          </Checkbox>
        ))}
      </div>
    </div>
  );
}
`,"./examples/Checkbox.jsx":`import React from "react";
import { Checkbox } from "../../src/index.tsx";

export default function Example() {
  return (
    <Checkbox name="withdrawal">
      I understand that withdrawals go to this address
    </Checkbox>
  );
}
`,"./examples/Chip/01-Combine-filters.jsx":`import React, { useState } from "react";
import { Chip, AssetIcon } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const icons = { ETH: eth, SOL: sol, USDC: usdc };

export default function Example() {
  const [selected, setSelected] = useState(["ETH"]);
  return (
    <div
      role="group"
      aria-label="Filter by asset"
      className="flex flex-wrap gap-2"
    >
      {Object.entries(icons).map(([symbol, src]) => (
        <Chip
          key={symbol}
          className="min-h-11"
          pressed={selected.includes(symbol)}
          onPressedChange={(pressed) =>
            setSelected((current) =>
              pressed
                ? [...current, symbol]
                : current.filter((value) => value !== symbol),
            )
          }
        >
          <span aria-hidden="true">
            <AssetIcon symbol={symbol} src={src} size="sm" />
          </span>
          {symbol}
        </Chip>
      ))}
    </div>
  );
}
`,"./examples/Chip/02-Show-open-tasks.jsx":`import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(true);
  return (
    <div className="grid w-full max-w-96 gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3>Transfers</h3>
        <Chip className="h-11" pressed={open} onPressedChange={setOpen}>
          Pending only
        </Chip>
      </div>
      <ul className="divide-y divide-sh-tint text-sm">
        <li className="flex justify-between py-3">
          25 USDC <span className="text-sh-muted">Pending</span>
        </li>
        {!open && (
          <li className="flex justify-between py-3">
            0.25 ETH <span className="text-sh-muted">Complete</span>
          </li>
        )}
      </ul>
    </div>
  );
}
`,"./examples/Chip/03-Unavailable-filters.jsx":`import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";

export default function Example() {
  const [fee, setFee] = useState("0.05%");
  return (
    <fieldset className="w-full max-w-96">
      <legend className="mb-2 px-1 text-[13px] text-sh-muted">Fee tier</legend>
      <div className="flex gap-2">
        {["0.05%", "0.3%", "1%"].map((rate) => (
          <Chip
            key={rate}
            className="h-11 flex-1"
            disabled={rate === "1%"}
            pressed={rate === fee}
            onPressedChange={() => setFee(rate)}
          >
            {rate}
          </Chip>
        ))}
      </div>
    </fieldset>
  );
}
`,"./examples/Chip.jsx":`import React, { useState } from "react";
import { Chip } from "../../src/index.tsx";

export default function Example() {
  const [chain, setChain] = useState("All");
  return (
    <div
      role="group"
      aria-label="Filter by chain"
      className="flex flex-wrap gap-2"
    >
      {["All", "Ethereum", "Solana"].map((name) => (
        <Chip
          key={name}
          className="min-h-11"
          pressed={name === chain}
          onPressedChange={() => setChain(name)}
        >
          {name}
        </Chip>
      ))}
    </div>
  );
}
`,"./examples/CopyButton/01-Copy-editable-text.jsx":`import React, { useState } from "react";
import { CopyButton, Field } from "../../../src/index.tsx";

export default function Example() {
  const [address, setAddress] = useState(
    "aleo1q84h6ex96e3m9fqu23w2nxg79lcyargmxru8axrcr4pdkeqd6gqs6ttp42",
  );
  return (
    <div className="w-full max-w-80 rounded-xl border border-sh-edge bg-sh-panel p-3">
      <Field
        label="Recipient Address"
        hint="This address owns the new position record."
        className="font-mono"
        value={address}
        onChange={(event) => setAddress(event.target.value)}
        trailing={
          address && (
            <CopyButton label="Copy recipient address" value={address} />
          )
        }
      />
    </div>
  );
}
`,"./examples/CopyButton/02-Confirm-success.jsx":`import React, { useState } from "react";
import { CopyButton } from "../../../src/index.tsx";

export default function Example() {
  const [copied, setCopied] = useState(false);
  const link = "https://swap.example.com/invite/TEAM-482";
  return (
    <div className="grid w-full max-w-80 gap-2 text-xs text-sh-muted">
      <output>{copied ? "Invite link copied" : "Invite link"}</output>
      <div className="flex min-w-0 items-center gap-3 rounded-xl border border-sh-edge bg-sh-fill px-3 py-2">
        <code className="flex-1 truncate">{link}</code>
        <CopyButton
          label="Copy invite link"
          value={link}
          onCopy={() => setCopied(true)}
        />
      </div>
    </div>
  );
}
`,"./examples/CopyButton/03-Copy-a-list.jsx":`import React from "react";
import { Address, CopyButton } from "../../../src/index.tsx";

export default function Example() {
  const ids = [
    "at1q84h6ex96e3m9fqu23w2nxg79lcyargmxru8axrcr4pdkeqd6gqs6ttp42",
    "at1zvg78mqeyydg87rfwdcm8wr0u4y5yl94dprr97yn9lcc07l2qagqxr5cj2",
  ];
  return (
    <div className="grid w-full max-w-80 gap-2 border-y border-sh-edge py-3">
      <div className="flex items-center justify-between text-xs text-sh-muted">
        Transaction IDs
        <CopyButton label="Copy all transaction IDs" value={ids.join("\\n")} />
      </div>
      <ul className="grid gap-2 text-sm">
        {ids.map((id, index) => (
          <li key={id} className="flex items-center justify-between gap-2">
            <Address value={id} head={12} tail={8} copyable={false} />
            <CopyButton label={\`Copy transaction ID \${index + 1}\`} value={id} />
          </li>
        ))}
      </ul>
    </div>
  );
}
`,"./examples/CopyButton.jsx":`import React from "react";
import { CopyButton } from "../../src/index.tsx";

export default function Example() {
  const code = "TEAM-482";
  return (
    <div className="grid w-full max-w-80 gap-2">
      <span className="text-xs text-sh-muted">Your Referral Code</span>
      <div className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-sh-edge bg-sh-fill px-3 py-2">
        <code className="text-sm text-sh-strong">{code}</code>
        <CopyButton value={code} label="Copy invitation code" />
      </div>
    </div>
  );
}
`,"./examples/Countdown/01-Restart-a-timer.jsx":`import React, { useEffect, useState } from "react";
import { Countdown, Button, Progress } from "../../../src/index.tsx";

export default function Example() {
  const [until, setUntil] = useState(() => Date.now() + 15_000);
  const [remaining, setRemaining] = useState(15_000);
  useEffect(() => {
    const interval = setInterval(() => {
      const left = Math.max(0, until - Date.now());
      setRemaining(left);
      if (!left) clearInterval(interval);
    }, 250);
    return () => clearInterval(interval);
  }, [until]);

  return (
    <div className="grid w-full max-w-xs gap-3">
      <div className="grid gap-1.5 text-sm text-sh-muted [&>progress]:h-[3px] [&>progress]:text-sh-muted">
        <div className="flex justify-between">
          <span className="hidden has-[+time]:inline">Quote Refresh</span>
          <Countdown
            until={until}
            expired={
              <span role="status" className="mx-auto">
                Refreshing quote…
              </span>
            }
          />
        </div>
        {remaining > 0 && (
          <Progress label="Time until refresh" value={remaining} max={15_000} />
        )}
      </div>
      <Button
        variant="secondary"
        onClick={() => {
          setRemaining(15_000);
          setUntil(Date.now() + 15_000);
        }}
      >
        Restart 15 seconds
      </Button>
    </div>
  );
}
`,"./examples/Countdown/02-Action-after-expiry.jsx":`import React, { useState } from "react";
import { Countdown, Button } from "../../../src/index.tsx";

export default function Example() {
  const [until, setUntil] = useState(() => Date.now() - 1000);
  return (
    <Countdown
      until={until}
      expired={
        <Button onClick={() => setUntil(Date.now() + 10_000)}>
          Request a new code
        </Button>
      }
    />
  );
}
`,"./examples/Countdown/03-Adjust-a-deadline.jsx":`import React, { useState } from "react";
import { Countdown, Button } from "../../../src/index.tsx";

export default function Example() {
  const [deadline, setDeadline] = useState(() => new Date(Date.now() + 60_000));
  return (
    <div className="grid justify-items-center gap-3">
      <span>
        Time left: <Countdown until={deadline} expired="Session ended" />
      </span>
      <Button
        variant="secondary"
        onClick={() =>
          setDeadline(
            new Date(Math.max(Date.now(), deadline.getTime()) + 60_000),
          )
        }
      >
        Add a minute
      </Button>
    </div>
  );
}
`,"./examples/Countdown.jsx":`import React, { useState } from "react";
import { Countdown, Spinner } from "../../src/index.tsx";

export default function Example() {
  const [deadline] = useState(() => Date.now() + 60_000);
  return (
    <span className="flex min-w-36 items-center justify-end gap-2 text-sh-muted">
      <span className="hidden has-[+time]:inline">Retrying in</span>
      <Countdown until={deadline} expired={<Spinner label="Retrying" />} />
    </span>
  );
}
`,"./examples/DataText/01-Aligned-values.jsx":`import React from "react";
import { DataText } from "../../../src/index.tsx";

export default function Example() {
  return (
    <table className="w-full max-w-64 text-left">
      <thead className="text-xs text-sh-muted">
        <tr>
          <th scope="col" className="font-normal">
            Asset
          </th>
          <th scope="col" className="text-right font-normal">
            Value
          </th>
        </tr>
      </thead>
      <tbody>
        {[
          ["USDCx", "$184.25"],
          ["ALEO", "$72.50"],
          ["ETH", "$8.10"],
        ].map(([asset, value]) => (
          <tr key={asset}>
            <th scope="row" className="pt-3">
              <DataText variant="strong">{asset}</DataText>
            </th>
            <td className="pt-3 text-right">
              <DataText>{value}</DataText>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
`,"./examples/DataText/02-Metric-and-time.jsx":`import React from "react";
import { DataText, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid justify-items-start gap-1">
      <DataText className="text-sh-muted">1 ALEO =</DataText>
      <div className="flex flex-wrap items-baseline gap-2">
        <DataText variant="metric">0.1642</DataText>
        <Text variant="label" muted>
          USDCx
        </Text>
      </div>
      <div className="flex flex-wrap items-baseline gap-2">
        <DataText className="text-sh-success">+0.0021 USDCx</DataText>
        <DataText variant="compact" className="text-sh-muted">
          Dec 16, 2:32 PM
        </DataText>
      </div>
    </div>
  );
}
`,"./examples/DataText/03-Exact-amount.jsx":`import React from "react";
import { DataText, formatUnits } from "../../../src/index.tsx";

export default function Example() {
  return <DataText variant="amount">{formatUnits(123456789n, 8)} BTC</DataText>;
}
`,"./examples/DataText.jsx":`import React from "react";
import { DataText } from "../../src/index.tsx";

export default function Example() {
  return <DataText>1,234.5678 USDCx</DataText>;
}
`,"./examples/Dialog/01-Bottom-sheet.jsx":`import React, { useState } from "react";
import { Button, Dialog } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [unit, setUnit] = useState("USD");
  return (
    <div className="grid justify-items-center gap-2">
      <Button onClick={() => setOpen(true)}>Currency · {unit}</Button>
      <span className="text-center text-sm text-[var(--sh-muted)]">
        Below 800px, this opens as a bottom sheet.
      </span>
      <Dialog
        title="Display currency"
        variant="sheet"
        open={open}
        onOpenChange={setOpen}
      >
        <div className="grid gap-2">
          {["USD", "EUR", "JPY"].map((code) => (
            <Button
              key={code}
              aria-pressed={unit === code}
              variant={unit === code ? "primary" : "secondary"}
              onClick={() => {
                setUnit(code);
                setOpen(false);
              }}
            >
              {code}
            </Button>
          ))}
        </div>
      </Dialog>
    </div>
  );
}
`,"./examples/Dialog/02-Full-screen-form.jsx":`import React, { useState } from "react";
import { Button, Dialog, Input } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Main account");
  return (
    <div className="grid justify-items-center gap-2">
      <Button onClick={() => setOpen(true)}>Edit {name}</Button>
      <span className="text-center text-sm text-[var(--sh-muted)]">
        Below 800px, this opens as a full-screen dialog.
      </span>
      <Dialog
        title="Edit account"
        variant="fullscreen"
        open={open}
        onOpenChange={setOpen}
      >
        {open && (
          <form
            className="mx-auto grid max-w-sm gap-5"
            onSubmit={(event) => {
              event.preventDefault();
              setName(new FormData(event.currentTarget).get("name"));
              setOpen(false);
            }}
          >
            <label className="grid gap-2">
              Name
              <Input name="name" defaultValue={name} required maxLength={20} />
            </label>
            <Button type="submit">Save</Button>
          </form>
        )}
      </Dialog>
    </div>
  );
}
`,"./examples/Dialog/03-Confirm-a-reset.jsx":`import React, { useState } from "react";
import { Button, Dialog } from "../../../src/index.tsx";
export default function Example() {
  const [count, setCount] = useState(3);
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button onClick={() => setCount(count + 1)}>Add one · {count}</Button>
      <Button
        variant="secondary"
        disabled={!count}
        onClick={() => setOpen(true)}
      >
        Reset
      </Button>
      <Dialog open={open} onOpenChange={setOpen} title="Reset the count?">
        <Dialog.Body>The count will return to zero.</Dialog.Body>
        <Dialog.Footer>
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setCount(0);
              setOpen(false);
            }}
          >
            Confirm
          </Button>
        </Dialog.Footer>
      </Dialog>
    </div>
  );
}
`,"./examples/Dialog/04-Transfer-review.jsx":`import React, { useState } from "react";
import {
  Address,
  AssetLabel,
  Button,
  Dialog,
  Spinner,
} from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setPending(false);
          setOpen(true);
        }}
      >
        Review transfer
      </Button>
      <Dialog
        title={pending ? "Awaiting wallet approval" : "Review transfer"}
        variant="sheet"
        open={open}
        onOpenChange={setOpen}
      >
        <Dialog.Body>
          <div className="grid gap-4">
            <p className="text-sm text-[var(--sh-muted)]">
              Ethereum → Arbitrum
            </p>
            <div className="grid gap-1">
              {["From", "To"].map((side) => (
                <div
                  key={side}
                  className="flex items-center justify-between gap-2 rounded-xl bg-[var(--sh-panel)] p-3"
                >
                  <div className="grid gap-1">
                    <span className="text-xs text-[var(--sh-muted)]">
                      {side}
                    </span>
                    <strong className="text-xl tabular-nums">25.00</strong>
                  </div>
                  <AssetLabel symbol="USDC" src={usdc} />
                </div>
              ))}
            </div>
            {pending ? (
              <div role="status" className="flex items-center gap-2">
                <Spinner label="Pending" /> Simulated wallet request
              </div>
            ) : (
              <dl className="grid grid-cols-[1fr_auto] gap-3 border-b border-[var(--sh-edge)] pb-4 text-sm">
                <dt className="text-[var(--sh-muted)]">Estimated fee</dt>
                <dd className="text-right tabular-nums">0.0001 ETH</dd>
                <dt className="text-[var(--sh-muted)]">Recipient</dt>
                <dd>
                  <Address value="0x1234567890abcdef1234567890abcdef12345678" />
                </dd>
              </dl>
            )}
          </div>
        </Dialog.Body>
        {!pending && (
          <Dialog.Footer>
            <Button className="w-full" onClick={() => setPending(true)}>
              Simulate wallet request
            </Button>
          </Dialog.Footer>
        )}
      </Dialog>
    </>
  );
}
`,"./examples/Dialog.jsx":`import React, { useState } from "react";
import { Button, Dialog } from "../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>View details</Button>
      <Dialog title="Account details" open={open} onOpenChange={setOpen}>
        <div className="flex justify-between gap-4">
          <span>Network</span>
          <strong>Ethereum</strong>
        </div>
      </Dialog>
    </>
  );
}
`,"./examples/Disclosure/01-Open-by-default.jsx":`import React from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure open summary="Swap Details" className="max-w-sm text-sm">
      <dl className="grid grid-cols-[1fr_auto] gap-2 tabular-nums text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action">
        <dt>Price Impact</dt>
        <dd>0.01%</dd>
        <dt>Swap Fee</dt>
        <dd>0.05%</dd>
      </dl>
    </Disclosure>
  );
}
`,"./examples/Disclosure/02-Accordion.jsx":`import React, { useId } from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  const group = useId();
  return (
    <div className="w-full max-w-sm divide-y divide-[var(--sh-edge)]">
      <Disclosure name={group} summary="What is a symbol?">
        A short label for an asset, such as ETH.
      </Disclosure>
      <Disclosure name={group} summary="What is an address?">
        An identifier for a destination on a network.
      </Disclosure>
    </div>
  );
}
`,"./examples/Disclosure/03-Summary-with-status.jsx":`import React from "react";
import { Badge, Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      className="max-w-sm text-sm"
      summary={
        <span className="flex flex-wrap items-center gap-2">
          Original swap details <Badge tone="success">Confirmed</Badge>
        </span>
      }
    >
      <dl className="grid grid-cols-[1fr_auto] gap-2 tabular-nums text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action">
        <dt>Sold</dt>
        <dd>1.25 ETH</dd>
        <dt>Bought</dt>
        <dd>2,500 USDC</dd>
        <dt>Confirmed</dt>
        <dd>2 minutes ago</dd>
      </dl>
    </Disclosure>
  );
}
`,"./examples/Disclosure/04-Amount-details.jsx":`import React, { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  const [inverse, setInverse] = useState(false);
  return (
    <div className="grid w-full max-w-sm gap-2">
      <button
        type="button"
        className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-sh-action hover:text-sh-strong"
        onClick={() => setInverse((value) => !value)}
      >
        {inverse ? "1 USDC = 0.0005 ETH" : "1 ETH = 2,000 USDC"}
        <ArrowLeftRight size={14} aria-hidden="true" />
      </button>
      <Disclosure variant="details" summary="Swap Details">
        <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action">
          <dt>Price Impact</dt>
          <dd>0.01%</dd>
          <dt>Swap Fee</dt>
          <dd>0.05%</dd>
          <dt>Network Fee</dt>
          <dd>0.02 USDC</dd>
        </dl>
      </Disclosure>
    </div>
  );
}
`,"./examples/Disclosure/05-Advanced-fields.jsx":`import React from "react";
import { Disclosure, Input } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      variant="inline"
      summary="Advanced addresses"
      className="max-w-sm"
    >
      <label className="grid gap-2">
        Recipient address
        <Input placeholder="Enter an address" />
      </label>
    </Disclosure>
  );
}
`,"./examples/Disclosure/06-Inset-summary.jsx":`import React from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure variant="inset" summary="Details" className="max-w-sm" open>
      <dl className="grid grid-cols-[1fr_auto] gap-1.5 text-sm tabular-nums">
        <dt>Available</dt>
        <dd>150.00 USDC</dd>
        <dt>Reserved</dt>
        <dd>25.00 USDC</dd>
      </dl>
    </Disclosure>
  );
}
`,"./examples/Disclosure/07-Receipt.jsx":`import React from "react";
import { Disclosure } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      variant="receipt"
      summary="Original swap"
      meta="10:25 UTC"
      className="max-w-sm"
    >
      <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm text-sh-muted [&>dd]:text-right [&>dd]:text-sh-action">
        <dt>Sold</dt>
        <dd>1.25 ETH</dd>
        <dt>Bought</dt>
        <dd>2,500 USDC</dd>
        <dt>Status</dt>
        <dd>Confirmed</dd>
      </dl>
    </Disclosure>
  );
}
`,"./examples/Disclosure.jsx":`import React from "react";
import { Disclosure } from "../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      summary="About position funds"
      className="max-w-sm text-sm text-sh-action"
    >
      <ul className="list-disc space-y-2 pl-5 text-sh-label">
        <li>Fees you earned on trades</li>
        <li>Tokens left over after a deposit</li>
        <li>Tokens from liquidity you removed</li>
      </ul>
    </Disclosure>
  );
}
`,"./examples/Dropdown/01-Disabled-actions.jsx":`import React, { useState } from "react";
import { Dropdown } from "../../../src/index.tsx";
export default function Example() {
  const [pinned, setPinned] = useState(false);
  return (
    <Dropdown
      trigger={pinned ? "Pinned" : "Unpinned"}
      items={[
        { label: "Pin", disabled: pinned, onSelect: () => setPinned(true) },
        { label: "Unpin", disabled: !pinned, onSelect: () => setPinned(false) },
        { label: "Toggle pin", onSelect: () => setPinned(!pinned) },
      ]}
    />
  );
}
`,"./examples/Dropdown/02-Sort-a-list.jsx":`import React, { useState } from "react";
import { Dropdown } from "../../../src/index.tsx";
export default function Example() {
  const [names, setNames] = useState(["Solana", "Bitcoin", "Ethereum"]);
  return (
    <div className="grid justify-items-center gap-3">
      <Dropdown
        trigger="Sort by name"
        items={[
          { label: "Ascending", onSelect: () => setNames([...names].sort()) },
          {
            label: "Descending",
            onSelect: () => setNames([...names].sort().reverse()),
          },
        ]}
      />
      <output className="text-sm">{names.join(" · ")}</output>
    </div>
  );
}
`,"./examples/Dropdown/03-Icon-trigger.jsx":`import React, { useState } from "react";
import { Wallet } from "lucide-react";
import { Address, Dropdown } from "../../../src/index.tsx";

export default function Example() {
  const [section, setSection] = useState("Portfolio");
  return (
    <div className="grid justify-items-center gap-3">
      <div className="flex items-center gap-3">
        <Address
          value="0x1234567890abcdef1234567890abcdef12345678"
          copyable={false}
        />
        <Dropdown
          trigger={
            <>
              <span className="sr-only">Wallet menu</span>
              <Wallet size={16} aria-hidden="true" />
            </>
          }
          items={["Portfolio", "Positions", "Activity"].map((label) => ({
            label,
            onSelect: () => setSection(label),
          }))}
        />
      </div>
      <output className="text-sm text-sh-muted">{section}</output>
    </div>
  );
}
`,"./examples/Dropdown/04-Activity-period.jsx":`import React, { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { Dropdown } from "../../../src/index.tsx";

const periods = ["Last 24 Hours", "Current Season", "Previous Season"];

export default function Example() {
  const [period, setPeriod] = useState(periods[1]);
  return (
    <Dropdown
      trigger={
        <>
          <CalendarDays size={15} aria-hidden="true" />
          {period}
          <ChevronDown size={14} aria-hidden="true" />
        </>
      }
      items={periods.map((label) => ({
        label,
        onSelect: () => setPeriod(label),
      }))}
    />
  );
}
`,"./examples/Dropdown.jsx":`import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { Dropdown, IconStack } from "../../src/index.tsx";

const markets = [
  { label: "SOL/USDCx", icon: sol, fee: "0.30%" },
  { label: "ETH/USDCx", icon: eth, fee: "0.05%" },
  { label: "BTC/USDCx", icon: btc, fee: "0.05%" },
];

export default function Example() {
  const [market, setMarket] = useState(markets[1]);
  return (
    <Dropdown
      trigger={
        <>
          <IconStack>
            <img src={market.icon} alt="" />
            <img src={usdc} alt="" />
          </IconStack>
          <span className="grid gap-1 text-left text-sm leading-none">
            {market.label}
            <span className="text-xs leading-none font-normal text-sh-muted">
              {market.fee} fee
            </span>
          </span>
          <ChevronDown size={14} aria-hidden="true" />
        </>
      }
      items={markets.map((item) => ({
        label: item.label,
        onSelect: () => setMarket(item),
      }))}
    />
  );
}
`,"./examples/ExternalLink/01-Inline-reference.jsx":`import React from "react";
import { ExternalLink } from "../../../src/index.tsx";

export default function Example() {
  const link =
    "items-baseline gap-1 text-sm underline underline-offset-2 [&>svg]:size-3";
  return (
    <p className="max-w-sm text-sm text-sh-label">
      Before you use the explorer, review its{" "}
      <ExternalLink href="https://etherscan.io/terms" className={link}>
        Terms of Service
      </ExternalLink>{" "}
      and{" "}
      <ExternalLink href="https://etherscan.io/privacyPolicy" className={link}>
        Privacy Policy
      </ExternalLink>
      .
    </p>
  );
}
`,"./examples/ExternalLink/02-Optional-destination.jsx":`import React, { useState } from "react";
import { Checkbox, ExternalLink } from "../../../src/index.tsx";

export default function Example() {
  const [available, setAvailable] = useState(false);
  return (
    <div className="grid justify-items-start gap-3">
      <Checkbox
        checked={available}
        onChange={(event) => setAvailable(event.target.checked)}
      >
        Show network website
      </Checkbox>
      <ExternalLink href={available ? "https://ethereum.org/" : null}>
        Ethereum
      </ExternalLink>
    </div>
  );
}
`,"./examples/ExternalLink/03-Short-address.jsx":`import React from "react";
import { ExternalLink, shortenAddress } from "../../../src/index.tsx";

export default function Example() {
  const address = "0x0000000000000000000000000000000000000000";
  return (
    <ExternalLink
      className="gap-1.5 font-mono [&>svg]:size-3.5"
      title={address}
      href={"https://etherscan.io/address/" + address}
    >
      {shortenAddress(address)}
    </ExternalLink>
  );
}
`,"./examples/ExternalLink.jsx":`import React from "react";
import { ExternalLink } from "../../src/index.tsx";

export default function Example() {
  return (
    <nav
      aria-label="Resources"
      className="grid w-[220px] max-w-full rounded-2xl bg-sh-panel p-2"
    >
      {[
        ["Ethereum Docs", "https://ethereum.org/en/developers/docs/"],
        ["Block Explorer", "https://etherscan.io/"],
      ].map(([name, href]) => (
        <ExternalLink
          key={href}
          href={href}
          className="min-h-11 justify-between rounded-xl px-3 text-sm font-medium text-sh-action hover:bg-sh-hover hover:no-underline [&>svg]:size-3.5"
        >
          {name}
        </ExternalLink>
      ))}
    </nav>
  );
}
`,"./examples/Field/01-Address-prefix.jsx":`import React from "react";
import { Field } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full max-w-80">
      <Field
        label="Withdrawal Address"
        className="font-mono text-sm"
        leading="0x"
        placeholder="40 hexadecimal digits"
        spellCheck={false}
        autoComplete="off"
        hint="The wallet will receive the tokens."
      />
    </div>
  );
}
`,"./examples/Field/02-Use-a-preset.jsx":`import React, { useState } from "react";
import { Field, Button } from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("");
  const balance = "125";
  return (
    <div className="w-full max-w-80">
      <Field
        label="Amount"
        inputMode="decimal"
        placeholder="0"
        hint={balance + " USDC available"}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        trailing={
          <Button variant="ghost" size="sm" onClick={() => setAmount(balance)}>
            Max
          </Button>
        }
      />
    </div>
  );
}
`,"./examples/Field/03-Validate-a-code.jsx":`import React, { useState } from "react";
import { Field } from "../../../src/index.tsx";

export default function Example() {
  const [code, setCode] = useState("A2");
  return (
    <div className="w-full max-w-80">
      <Field
        label="Referrer code"
        autoComplete="one-time-code"
        spellCheck={false}
        placeholder="Enter referrer code"
        className="font-mono text-sm"
        value={code}
        onChange={(event) => setCode(event.target.value.toUpperCase())}
        hint="Use three capital letters."
        error={
          /^[A-Z]{3}$/.test(code) ? undefined : "Enter a code such as ABC."
        }
      />
    </div>
  );
}
`,"./examples/Field.jsx":`import React, { useState } from "react";
import { Field } from "../../src/index.tsx";

export default function Example() {
  const [address, setAddress] = useState("");
  return (
    <div className="w-full max-w-96">
      <Field
        label="Recipient Address"
        hint="This wallet will own the position."
        className="font-mono text-sm"
        value={address}
        onChange={(event) => setAddress(event.target.value.trim())}
        autoComplete="off"
        spellCheck={false}
      />
    </div>
  );
}
`,"./examples/FormattedNumber/01-Fractional-units.jsx":`import React from "react";
import { FormattedNumber } from "../../../src/index.tsx";

export default function Example() {
  return (
    <FormattedNumber value={1000000000000000001n} decimals={18} suffix=" ETH" />
  );
}
`,"./examples/FormattedNumber/02-Signed-changes.jsx":`import React from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { FormattedNumber } from "../../../src/index.tsx";

export default function Example() {
  const changes = [
    { period: "1H", value: 125n },
    { period: "1D", value: -72n },
    { period: "1W", value: 0n },
  ];
  return (
    <ul className="grid gap-2 text-sm">
      {changes.map(({ period, value }) => {
        const Trend = value < 0n ? TrendingDown : TrendingUp;
        return (
          <li key={period} className="flex min-h-5 items-center gap-1.5">
            <span
              className={\`flex items-center gap-1.5 \${value > 0n ? "text-sh-success" : value < 0n ? "text-sh-error" : "text-sh-label"}\`}
            >
              {value !== 0n && <Trend size={14} aria-hidden="true" />}
              <FormattedNumber
                value={value}
                decimals={2}
                prefix={value > 0n ? "+" : ""}
                suffix="%"
              />
            </span>
            <span className="text-sh-muted">past {period}</span>
          </li>
        );
      })}
    </ul>
  );
}
`,"./examples/FormattedNumber/03-Missing-and-pending-values.jsx":`import React from "react";
import { FormattedNumber } from "../../../src/index.tsx";

export default function Example() {
  return (
    <dl className="grid grid-cols-2 items-center gap-3">
      <dt>Pending</dt>
      <dd>
        <FormattedNumber value={undefined} loading />
      </dd>
      <dt>Unavailable</dt>
      <dd>
        <FormattedNumber value={null} prefix="$" />
      </dd>
      <dt>Zero</dt>
      <dd>
        <FormattedNumber value={0n} prefix="$" />
      </dd>
    </dl>
  );
}
`,"./examples/FormattedNumber/04-Change-the-unit.jsx":`import React, { useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { FormattedNumber } from "../../../src/index.tsx";

export default function Example() {
  const [inverted, setInverted] = useState(false);
  return (
    <div className="flex w-full max-w-sm flex-wrap items-center justify-between gap-3 text-sm">
      <span className="text-sh-muted">Rate</span>
      <button
        type="button"
        className="inline-flex min-w-0 cursor-pointer items-center gap-1.5 rounded text-right text-sh-label transition-colors duration-150 hover:text-sh-action focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sh-ring"
        onClick={() => setInverted(!inverted)}
      >
        <FormattedNumber
          prefix={inverted ? "1 USDC = " : "1 SOL = "}
          value={inverted ? 125n : 80n}
          decimals={inverted ? 4 : 0}
          suffix={inverted ? " SOL" : " USDC"}
        />
        <ArrowLeftRight size={12} aria-hidden="true" />
        <span className="sr-only">Invert rate</span>
      </button>
    </div>
  );
}
`,"./examples/FormattedNumber.jsx":`import React from "react";
import { FormattedNumber, Stats } from "../../src/index.tsx";

export default function Example() {
  return (
    <Stats className="max-w-80">
      <Stats.Item
        label="Wallet Balance"
        info="Public and private"
        tone="success"
        value={<FormattedNumber value={867n} decimals={2} prefix="$" />}
      />
    </Stats>
  );
}
`,"./examples/Heading/01-Visual-scale.jsx":`import React from "react";
import { Heading } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid gap-5">
      <Heading size="lg">Overview</Heading>
      <Heading size="md">Overview</Heading>
      <Heading size="sm">Overview</Heading>
    </div>
  );
}
`,"./examples/Heading/02-Card-title.jsx":`import React from "react";
import { Card, Heading, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <Heading size="title">Your Bridging History</Heading>
      <Text variant="caption" muted className="mt-1 block">
        3 in the last 30 days
      </Text>
    </Card>
  );
}
`,"./examples/Heading/03-Document-outline.jsx":`import React from "react";
import { Card, Heading, Text } from "../../../src/index.tsx";
import sol from "cryptocurrency-icons/svg/color/sol.svg";

export default function Example() {
  return (
    <Card className="w-full max-w-sm p-0">
      <Heading
        level={2}
        size="sm"
        className="flex min-h-[68px] items-center border-b border-sh-tint px-[22px]"
      >
        Fund Wallet
      </Heading>
      <div className="grid justify-items-center px-6 py-12 text-center">
        <img src={sol} alt="" width={48} height={48} />
        <Heading level={3} size="sm" className="mt-5">
          Coming soon
        </Heading>
        <Text as="p" muted className="mt-3">
          Transfers from Solana are not available on this route yet.
        </Text>
      </div>
    </Card>
  );
}
`,"./examples/Heading.jsx":`import React from "react";
import { Heading } from "../../src/index.tsx";

export default function Example() {
  return <Heading>Pair unavailable</Heading>;
}
`,"./examples/IconButton/01-Icon-button-sizes.jsx":`import React from "react";
import { Plus } from "lucide-react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {["sm", "md", "lg", "xl"].map((size) => (
        <IconButton key={size} size={size} aria-label={\`Add (\${size})\`}>
          <Plus aria-hidden="true" size={16} />
        </IconButton>
      ))}
    </div>
  );
}
`,"./examples/IconButton/02-Icon-button-variants.jsx":`import React from "react";
import { Search } from "lucide-react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {["primary", "secondary", "ghost"].map((variant) => (
        <IconButton
          key={variant}
          variant={variant}
          aria-label={\`Search (\${variant})\`}
        >
          <Search aria-hidden="true" size={16} />
        </IconButton>
      ))}
    </div>
  );
}
`,"./examples/IconButton/03-Quantity-stepper.jsx":`import React, { useState } from "react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  const [quantity, setQuantity] = useState(1);
  return (
    <div role="group" aria-label="Quantity" className="flex items-center gap-4">
      <IconButton
        variant="secondary"
        aria-label="Decrease quantity"
        disabled={quantity === 0}
        onClick={() => setQuantity(quantity - 1)}
      >
        <span aria-hidden="true" className="text-xl">
          −
        </span>
      </IconButton>
      <output className="min-w-8 text-center text-xl tabular-nums">
        {quantity}
      </output>
      <IconButton
        aria-label="Increase quantity"
        disabled={quantity === 10}
        onClick={() => setQuantity(quantity + 1)}
      >
        <span aria-hidden="true" className="text-xl">
          +
        </span>
      </IconButton>
    </div>
  );
}
`,"./examples/IconButton/04-Hide-a-balance.jsx":`import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  const [hidden, setHidden] = useState(false);
  const Visibility = hidden ? EyeOff : Eye;
  return (
    <div className="flex items-center gap-3">
      <span className="text-xl font-semibold tabular-nums">
        {hidden ? "••••••" : "1.25 ETH"}
      </span>
      <IconButton
        variant="ghost"
        aria-label={hidden ? "Show balance" : "Hide balance"}
        onClick={() => setHidden(!hidden)}
      >
        <Visibility aria-hidden="true" size={16} />
      </IconButton>
    </div>
  );
}
`,"./examples/IconButton/05-Clear-a-search.jsx":`import React, { useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { IconButton, Input } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("Ethereum");
  const field = useRef(null);
  return (
    <div className="relative w-full max-w-xs">
      <Search
        size={12}
        aria-hidden="true"
        className="absolute left-3 top-1/2 -translate-y-1/2 text-sh-muted"
      />
      <Input
        ref={field}
        className="w-full rounded-full pl-8 pr-12"
        aria-label="Search assets"
        placeholder="Search assets"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <IconButton
        aria-label="Clear search"
        variant="ghost"
        className="absolute right-1 top-1/2 -translate-y-1/2 text-sh-muted transition-opacity duration-200 enabled:hover:border-transparent enabled:hover:bg-transparent disabled:opacity-0 motion-reduce:transition-none"
        onMouseDown={(event) => event.preventDefault()}
        disabled={!query}
        onClick={() => {
          setQuery("");
          field.current.focus();
        }}
      >
        <X aria-hidden="true" size={12} />
      </IconButton>
    </div>
  );
}
`,"./examples/IconButton/06-Chart-zoom.jsx":`import React, { useState } from "react";
import { LocateFixed, ZoomIn, ZoomOut } from "lucide-react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  const [zoom, setZoom] = useState(100);
  return (
    <div className="grid justify-items-center gap-2">
      <div
        role="group"
        aria-label="Chart zoom"
        className="flex gap-0.5 rounded-full border border-sh-edge bg-sh-track p-0.5"
      >
        <IconButton
          variant="secondary"
          aria-label="Zoom out"
          disabled={zoom === 50}
          onClick={() => setZoom(zoom - 25)}
        >
          <ZoomOut size={15} aria-hidden="true" />
        </IconButton>
        <IconButton
          variant="secondary"
          aria-label="Reset zoom"
          onClick={() => setZoom(100)}
        >
          <LocateFixed size={15} aria-hidden="true" />
        </IconButton>
        <IconButton
          variant="secondary"
          aria-label="Zoom in"
          disabled={zoom === 200}
          onClick={() => setZoom(zoom + 25)}
        >
          <ZoomIn size={15} aria-hidden="true" />
        </IconButton>
      </div>
      <output className="text-sm text-sh-muted tabular-nums">{zoom}%</output>
    </div>
  );
}
`,"./examples/IconButton.jsx":`import React, { useState } from "react";
import { ArrowUpDown } from "lucide-react";
import { IconButton } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  const [reversed, setReversed] = useState(false);
  return (
    <div className="grid justify-items-center gap-2" aria-live="polite">
      <span className="flex items-center gap-2">
        <img alt="" src={reversed ? usdc : eth} width="22" height="22" />
        {reversed ? "USDC" : "ETH"}
      </span>
      <IconButton
        aria-label="Reverse swap direction"
        className="relative size-10 min-h-10 border-4 border-sh-canvas after:absolute after:-inset-1 active:scale-[0.96]"
        variant="secondary"
        onClick={() => setReversed(!reversed)}
      >
        <ArrowUpDown size={15} aria-hidden="true" />
      </IconButton>
      <span className="flex items-center gap-2">
        <img alt="" src={reversed ? eth : usdc} width="22" height="22" />
        {reversed ? "ETH" : "USDC"}
      </span>
    </div>
  );
}
`,"./examples/IconStack/01-Compact-header.jsx":`import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import { DataText, Dropdown, IconStack, Text } from "../../../src/index.tsx";

const pairs = [
  { symbol: "SOL", icon: sol, fee: "0.30%" },
  { symbol: "ETH", icon: eth, fee: "0.05%" },
];

export default function Example() {
  const [pair, setPair] = useState(pairs[0]);
  return (
    <Dropdown
      trigger={
        <>
          <IconStack variant="header">
            <img src={pair.icon} alt="" />
            <img src={usdc} alt="" />
          </IconStack>
          <span className="grid gap-1 text-left">
            <DataText variant="strong">{pair.symbol}/USDCx</DataText>
            <Text variant="caption" muted>
              {pair.fee} fee
            </Text>
          </span>
          <ChevronDown size={14} aria-hidden="true" />
        </>
      }
      items={pairs.map((item) => ({
        label: item.symbol + "/USDCx",
        onSelect: () => setPair(item),
      }))}
    />
  );
}
`,"./examples/IconStack/02-Feature-heading.jsx":`import React from "react";
import { ShieldCheck } from "lucide-react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { Badge, Heading, IconStack } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid w-full max-w-[368px] grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-1 px-5 py-4">
      <IconStack variant="feature" className="min-[700px]:row-span-2">
        <img src={eth} alt="" />
        <img src={usdc} alt="" />
      </IconStack>
      <Heading level={2}>ETH / USDCx</Heading>
      <div className="col-span-full flex flex-wrap items-center gap-2 min-[700px]:col-start-2">
        <Badge>0.05%</Badge>
        <Badge tone="success">
          <ShieldCheck size={12} aria-hidden="true" />
          Confidential
        </Badge>
      </div>
    </div>
  );
}
`,"./examples/IconStack/03-Inline-icons.jsx":`import React from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import { AssetIcon, IconStack } from "../../../src/index.tsx";

export default function Example() {
  return (
    <IconStack variant="inline">
      <AssetIcon symbol="ETH" src={eth} />
      <AssetIcon symbol="BTC" src={btc} />
      <AssetIcon symbol="DAI" />
    </IconStack>
  );
}
`,"./examples/IconStack.jsx":`import React from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { IconStack, Table } from "../../src/index.tsx";

export default function Example() {
  return (
    <Table label="Markets" className="min-w-48">
      <thead>
        <tr>
          <th scope="col">Market</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td className="py-3">
            <div className="flex min-h-11 items-center gap-2 min-[800px]:gap-3">
              <IconStack>
                <img src={eth} alt="" />
                <img src={usdc} alt="" />
              </IconStack>
              <div className="grid gap-1">
                <span className="text-sm font-medium">ETH / USDCx</span>
                <span className="text-xs leading-[18px] text-[var(--sh-muted)]">
                  0.05%
                </span>
              </div>
            </div>
          </td>
        </tr>
      </tbody>
    </Table>
  );
}
`,"./examples/Input/01-Search-with-live-results.jsx":`import React, { useState } from "react";
import { Search } from "lucide-react";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import { Input } from "../../../src/index.tsx";

const assets = [
  { name: "Bitcoin", symbol: "BTC", src: btc },
  { name: "Ethereum", symbol: "ETH", src: eth },
  { name: "Solana", symbol: "SOL", src: sol },
];

export default function Example() {
  const [query, setQuery] = useState("");
  const matches = assets.filter(({ name, symbol }) =>
    (name + " " + symbol).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-96 gap-3">
      <label className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3.5 text-sh-muted"
          size={14}
          aria-hidden="true"
        />
        <Input
          aria-label="Search tokens"
          placeholder="Search by Name or Symbol"
          className="min-h-[52px] pl-10 text-base"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div role="status" className="divide-y divide-sh-tint">
        {matches.map(({ name, symbol, src }) => (
          <div key={symbol} className="flex min-h-14 items-center gap-3 py-3">
            <img src={src} alt="" width="32" height="32" />
            <span className="font-medium">
              {symbol}
              <small className="block font-normal text-sh-muted">{name}</small>
            </span>
          </div>
        ))}
        {!matches.length && (
          <p className="py-12 text-center text-sh-muted">No tokens found.</p>
        )}
      </div>
    </div>
  );
}
`,"./examples/Input/02-Character-counter.jsx":`import React, { useId, useState } from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  const [name, setName] = useState("market-maker-bot");
  const counter = useId();
  const limit = 64;
  return (
    <div className="grid w-full max-w-80 gap-2">
      <label className="grid gap-2">
        API key name
        <Input
          value={name}
          placeholder="Key name (e.g. market-maker-bot)"
          maxLength={limit}
          aria-describedby={counter}
          onChange={(event) => setName(event.target.value)}
        />
      </label>
      <span
        id={counter}
        className="text-right text-xs tabular-nums text-sh-muted"
      >
        {name.length} / {limit}
      </span>
    </div>
  );
}
`,"./examples/Input/03-Inline-validation.jsx":`import React, { useId, useState } from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  const [address, setAddress] = useState("0x1234");
  const error = useId();
  const invalid = !/^0x[0-9a-f]{40}$/i.test(address);
  return (
    <label className="grid w-full max-w-96 gap-1.5 text-xs text-sh-action">
      Recipient address
      <Input
        className="min-h-12 font-mono text-sm"
        autoComplete="off"
        spellCheck={false}
        value={address}
        aria-invalid={invalid}
        aria-describedby={invalid ? error : undefined}
        onChange={(event) => setAddress(event.target.value.trim())}
      />
      <span className="text-sh-muted">Use an Ethereum address.</span>
      {invalid && (
        <span role="alert" id={error} className="text-sh-error">
          Enter 0x followed by 40 hexadecimal digits.
        </span>
      )}
    </label>
  );
}
`,"./examples/Input/04-Show-or-hide-text.jsx":`import React, { useId, useState } from "react";
import { Button, Input } from "../../../src/index.tsx";

export default function Example() {
  const [visible, setVisible] = useState(false);
  const id = useId();
  return (
    <div className="grid w-full max-w-80 gap-2">
      <label htmlFor={id}>API key</label>
      <div className="flex gap-2">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          className="min-w-0 font-mono"
          defaultValue="example-key-1234"
          autoComplete="off"
        />
        <Button
          variant="secondary"
          aria-controls={id}
          onClick={() => setVisible(!visible)}
        >
          {visible ? "Hide" : "Show"}
        </Button>
      </div>
    </div>
  );
}
`,"./examples/Input/05-Read-only-and-disabled.jsx":`import React from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid w-full max-w-80 gap-4">
      <label className="grid gap-2">
        User address (read only)
        <Input
          readOnly
          value="0x1234567890abcdef1234567890abcdef12345678"
          onFocus={(event) => event.target.select()}
        />
      </label>
      <label className="grid gap-2 text-sh-muted">
        Token ID (disabled)
        <Input disabled value="USDC" />
      </label>
    </div>
  );
}
`,"./examples/Input.jsx":`import React from "react";
import { Input } from "../../src/index.tsx";

export default function Example() {
  return (
    <label className="flex w-full max-w-96 flex-wrap items-center gap-2 text-xs">
      User address
      <Input
        maxLength={128}
        spellCheck={false}
        className="min-w-36 flex-1"
        autoComplete="off"
      />
    </label>
  );
}
`,"./examples/ListRow/01-Status-list.jsx":`import React, { useState } from "react";
import { ChevronRight } from "lucide-react";
import { ListRow, AssetIcon, Dialog, IconButton } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const transfers = [
  {
    route: "Ethereum → Solana",
    amount: "25 USDC",
    status: "On the way",
    time: "1m ago",
  },
  {
    route: "Solana → Ethereum",
    amount: "40 USDC",
    status: "Arrived",
    time: "2h ago",
  },
];

export default function Example() {
  const [selected, select] = useState(null);
  return (
    <>
      <ul className="w-full max-w-96 divide-y divide-sh-tint">
        {transfers.map((item) => (
          <li key={item.route}>
            <ListRow
              leading={<AssetIcon symbol="USDC" size="sm" src={usdc} />}
              description={
                <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                  <span className="text-sh-action">{item.status}</span>
                  {item.time}
                </span>
              }
              trailing={
                <IconButton
                  aria-label={"View transfer from " + item.route}
                  variant="ghost"
                  size="sm"
                  aria-haspopup="dialog"
                  onClick={() => select(item)}
                >
                  <ChevronRight size={16} aria-hidden="true" />
                </IconButton>
              }
            >
              <span className="block font-semibold">{item.route}</span>
              <span className="text-sh-action">{item.amount}</span>
            </ListRow>
          </li>
        ))}
      </ul>
      <Dialog
        title="Transfer details"
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) select(null);
        }}
      >
        {selected && (
          <ListRow description={selected.status} trailing={selected.amount}>
            {selected.route}
          </ListRow>
        )}
      </Dialog>
    </>
  );
}
`,"./examples/ListRow/02-Preference-control.jsx":`import React, { useState } from "react";
import { ListRow, Theme, ThemeSwitch } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme className="w-full max-w-80 rounded-2xl px-5" mode={mode}>
      <ListRow
        description={mode === "dark" ? "Dark" : "Light"}
        trailing={<ThemeSwitch mode={mode} onModeChange={setMode} />}
      >
        Appearance
      </ListRow>
    </Theme>
  );
}
`,"./examples/ListRow/03-Expandable-details.jsx":`import React from "react";
import { Disclosure, ListRow } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure
      summary="1 ETH = 2,500 USDC"
      className="w-full max-w-96 text-sm"
    >
      <ListRow trailing="0.01%">
        <span className="text-sh-muted">Price Impact</span>
      </ListRow>
      <ListRow trailing="0.05%">
        <span className="text-sh-muted">Swap Fee</span>
      </ListRow>
    </Disclosure>
  );
}
`,"./examples/ListRow.jsx":`import React from "react";
import { ListRow, AssetIcon, FormattedNumber } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  return (
    <div className="w-full max-w-96 px-5">
      <ListRow
        description={<span className="mt-1 block font-mono">0x1234…5678</span>}
        leading={<AssetIcon symbol="ETH" src={eth} />}
        trailing={
          <div className="text-right text-sh-action">
            <FormattedNumber value={125n} decimals={2} />
            <small className="mt-1">
              <FormattedNumber value={2500n} prefix="$" />
            </small>
          </div>
        }
      >
        <strong className="font-semibold">ETH</strong>
      </ListRow>
    </div>
  );
}
`,"./examples/NonIdealState/01-No-search-results.jsx":`import React, { useState } from "react";
import { NonIdealState, Button, Input } from "../../../src/index.tsx";
export default function Example() {
  const [query, setQuery] = useState("Gold");
  const results = ["Bitcoin", "Ethereum"].filter((name) =>
    name.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-xs gap-2">
      <Input
        type="search"
        aria-label="Search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {results.length ? (
        <output>{results.join(", ")}</output>
      ) : (
        <NonIdealState
          variant="compact"
          title="No tokens found."
          action={
            <Button size="md" onClick={() => setQuery("")}>
              Clear search
            </Button>
          }
        />
      )}
    </div>
  );
}
`,"./examples/NonIdealState/02-First-item.jsx":`import React, { useState } from "react";
import { RefreshCw } from "lucide-react";
import { AssetLabel, Button, NonIdealState } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  const [available, setAvailable] = useState(false);
  return available ? (
    <div role="status">
      <AssetLabel symbol="ETH" src={eth} />
    </div>
  ) : (
    <NonIdealState
      variant="card"
      label="Asset registry"
      title="No assets are registered yet"
      description="Registered assets will appear here with their symbols, precision and addresses."
      action={
        <Button onClick={() => setAvailable(true)}>
          <RefreshCw size={14} aria-hidden="true" />
          Refresh registry
        </Button>
      }
    />
  );
}
`,"./examples/NonIdealState/03-Decorative-icon.jsx":`import React from "react";
import { ShieldCheck } from "lucide-react";
import { NonIdealState } from "../../../src/index.tsx";

export default function Example() {
  return (
    <NonIdealState
      title="Reconnect to see your positions"
      icon={<ShieldCheck strokeWidth={1.5} />}
      description="View your assets, liquidity positions, history, and pending claims."
    />
  );
}
`,"./examples/NonIdealState/04-Access-required.jsx":`import React, { useState } from "react";
import { Shield } from "lucide-react";
import { Address, Button, NonIdealState } from "../../../src/index.tsx";

export default function Example() {
  const [connected, setConnected] = useState(false);
  return connected ? (
    <div className="grid justify-items-center gap-3">
      <Address value="0x1234567890abcdef1234567890abcdef12345678" />
      <Button variant="secondary" onClick={() => setConnected(false)}>
        Disconnect
      </Button>
    </div>
  ) : (
    <NonIdealState
      icon={<Shield strokeWidth={1.5} />}
      title="Connect to see your positions"
      description="View your assets, liquidity positions, history, and pending claims."
      action={
        <Button onClick={() => setConnected(true)}>Connect demo wallet</Button>
      }
    />
  );
}
`,"./examples/NonIdealState/05-Retry-a-request.jsx":`import React, { useState } from "react";
import { FileWarning } from "lucide-react";
import { Button, NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  const [failed, setFailed] = useState(true);
  return failed ? (
    <NonIdealState
      icon={<FileWarning strokeWidth={1.5} />}
      role="alert"
      title="This view could not be loaded."
      description="Your wallet and transaction state have not changed. Try loading the current view again."
      action={<Button onClick={() => setFailed(false)}>Try again</Button>}
    />
  ) : (
    <output>View loaded</output>
  );
}
`,"./examples/NonIdealState/06-Page-not-found.jsx":`import React from "react";
import { NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  return (
    <NonIdealState
      variant="card"
      label="Not found"
      title="This view does not exist."
      description="Return to the component catalog to find another example."
      action={
        <a
          className="sh-button min-h-12"
          data-variant="primary"
          data-size="lg"
          href="#components"
        >
          View components
        </a>
      }
    />
  );
}
`,"./examples/NonIdealState/07-Check-in-progress.jsx":`import React from "react";
import { NonIdealState } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div aria-busy="true" className="w-full">
      <NonIdealState
        variant="card"
        label="Asset registry"
        title="Loading registered assets"
        description="We are checking the registry for assets you can trade or receive."
      />
    </div>
  );
}
`,"./examples/NonIdealState/08-No-data-for-a-period.jsx":`import React, { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Button, NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  const [all, setAll] = useState(false);
  return all ? (
    <div className="grid justify-items-center gap-3">
      <output>12 completed scans</output>
      <Button variant="secondary" onClick={() => setAll(false)}>
        This week
      </Button>
    </div>
  ) : (
    <NonIdealState
      icon={<CalendarDays strokeWidth={1.5} />}
      title="No completed scans in this window"
      action={
        <Button variant="secondary" onClick={() => setAll(true)}>
          All time
        </Button>
      }
    />
  );
}
`,"./examples/NonIdealState.jsx":`import React from "react";
import { Trophy } from "lucide-react";
import { NonIdealState } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full rounded-3xl bg-[var(--sh-panel)]">
      <NonIdealState
        icon={<Trophy strokeWidth={1.5} />}
        title="Scores are unavailable."
        description="Configure a season and policy, then wait for the worker refresh."
      />
    </div>
  );
}
`,"./examples/NumericInput/01-Whole-numbers.jsx":`import React, { useState } from "react";
import { NumericInput } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("3");
  return (
    <label className="grid w-full max-w-80 gap-2">
      Withdrawal percentage
      <NumericInput precision={0} value={value} onValueChange={setValue} />
    </label>
  );
}
`,"./examples/NumericInput/02-High-precision.jsx":`import React, { useState } from "react";
import { NumericInput } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("0.000000000000000001");
  return (
    <label className="grid w-full max-w-80 gap-2">
      Amount (ETH)
      <NumericInput precision={18} value={value} onValueChange={setValue} />
    </label>
  );
}
`,"./examples/NumericInput/03-Percentage-limit.jsx":`import React, { useId, useState } from "react";
import { Chip, NumericInput } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("60");
  const help = useId();
  const invalid = Number(value) < 0.01 || Number(value) > 50;
  return (
    <div className="grid w-full max-w-96 gap-2">
      <p className="text-sm text-sh-muted">
        Maximum price movement before a swap stops.
      </p>
      <div
        role="group"
        aria-label="Slippage presets"
        className="grid grid-cols-3 gap-1.5"
      >
        {[0.1, 0.5, 1].map((percent) => (
          <Chip
            key={percent}
            className="min-h-11 min-w-0 justify-center"
            pressed={Number(value) === percent}
            onPressedChange={() => setValue(String(percent))}
          >
            {percent.toFixed(2)}%
          </Chip>
        ))}
      </div>
      <label className="flex min-h-12 items-center gap-2 rounded-[5px] border border-sh-tint bg-sh-edge px-3.5 text-sh-action focus-within:border-sh-ring has-[[aria-invalid=true]]:border-sh-error">
        <NumericInput
          aria-label="Slippage tolerance"
          precision={2}
          value={value}
          onValueChange={setValue}
          aria-invalid={invalid}
          aria-describedby={help}
          className="min-h-0 min-w-0 flex-1 rounded-none border-0 bg-transparent p-0 font-mono text-base tabular-nums"
        />
        <span aria-hidden="true">%</span>
      </label>
      <p
        id={help}
        role={invalid ? "alert" : undefined}
        className={invalid ? "text-sm text-sh-error" : "text-sm text-sh-muted"}
      >
        {invalid
          ? "Enter a value from 0.01% to 50%."
          : "Allowed range 0.01%–50%."}
      </p>
    </div>
  );
}
`,"./examples/NumericInput/04-Custom-percentage.jsx":`import React, { useId, useState } from "react";
import { Chip, NumericInput } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("50");
  const errorId = useId();
  const percent = Number(value);
  const invalid =
    value !== "" &&
    (!Number.isInteger(percent) || percent < 1 || percent > 100);

  return (
    <div className="grid w-full max-w-96 gap-[calc(.75*var(--sh-unit))]">
      <div
        role="group"
        aria-label="Percentage presets"
        className="flex gap-[calc(.375*var(--sh-unit))]"
      >
        {[25, 50, 75, 100].map((preset) => (
          <Chip
            key={preset}
            className="h-[calc(2.75*var(--sh-unit))] min-w-0 flex-1 justify-center"
            pressed={percent === preset}
            onPressedChange={() => setValue(String(preset))}
          >
            {preset}%
          </Chip>
        ))}
      </div>
      <label className="flex min-h-11 items-center gap-[calc(.5*var(--sh-unit))] rounded-[20px] border border-transparent bg-sh-fill px-[calc(.75*var(--sh-unit))] text-[calc(.875*var(--sh-unit))] text-sh-strong tabular-nums hover:border-sh-tint hover:bg-sh-hover focus-within:border-sh-field-line has-[[aria-invalid=true]]:border-sh-error">
        <NumericInput
          aria-label="Custom percentage"
          aria-describedby={invalid ? errorId : undefined}
          aria-invalid={invalid}
          placeholder="Custom"
          precision={2}
          value={value}
          onValueChange={setValue}
          className="min-h-0 min-w-0 flex-1 rounded-none border-0 bg-transparent p-0 placeholder:text-sh-muted"
        />
        <span aria-hidden="true">%</span>
      </label>
      {invalid && (
        <p id={errorId} role="alert" className="font-light text-sh-error">
          Enter a whole number from 1% to 100%.
        </p>
      )}
    </div>
  );
}
`,"./examples/NumericInput/05-Paired-range-bounds.jsx":`import React, { useState } from "react";
import { NumericInput, Text, formatUnits } from "../../../src/index.tsx";

function Bound({ label, initial }) {
  const [value, setValue] = useState(initial);
  const [whole, fraction = ""] = value.split(".");
  const offset = BigInt(whole + fraction.padEnd(12, "0")) - 100n * 10n ** 12n;

  return (
    <label className="block min-w-0 rounded-[20px] border border-transparent bg-sh-fill px-[calc(.75*var(--sh-unit))] py-[calc(.625*var(--sh-unit))] hover:border-sh-tint hover:bg-sh-hover focus-within:border-sh-field-line">
      <Text variant="caption" muted className="flex justify-between gap-2">
        {label}
        {value && value !== "." && (
          <span className="truncate tabular-nums" aria-hidden="true">
            {(offset > 0n ? "+" : "") + formatUnits(offset, 12) + "%"}
          </span>
        )}
      </Text>
      <NumericInput
        aria-label={label}
        value={value}
        onValueChange={setValue}
        precision={12}
        className="mt-[calc(.25*var(--sh-unit))] block min-h-[calc(2*var(--sh-unit))] min-w-0 rounded-none border-0 bg-transparent p-0 font-[family-name:var(--sh-mono,monospace)] min-[800px]:text-[18px] font-medium text-sh-text"
      />
    </label>
  );
}

export default function Example() {
  return (
    <div
      role="group"
      aria-label="Range relative to 100"
      className="grid w-full max-w-96 gap-[calc(.5*var(--sh-unit))] min-[800px]:grid-cols-2"
    >
      <Bound label="Min" initial="90" />
      <Bound label="Max" initial="110" />
    </div>
  );
}
`,"./examples/NumericInput.jsx":`import React, { useState } from "react";
import { NumericInput } from "../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("12.50");
  return (
    <label className="flex min-h-[52px] w-full max-w-96 items-center gap-3 rounded-[20px] border border-transparent bg-sh-fill px-4 py-3 focus-within:border-sh-field-line">
      <span className="shrink-0 text-[13px] text-sh-muted">1 SOL =</span>
      <NumericInput
        aria-label="Price"
        precision={2}
        value={value}
        onValueChange={setValue}
        placeholder="1.0"
        className="min-h-0 min-w-0 flex-1 rounded-none border-0 bg-transparent p-0 font-mono text-xl font-medium tabular-nums"
      />
      <span className="text-sm font-medium text-sh-action">USDC</span>
    </label>
  );
}
`,"./examples/PageHeader/01-Add-an-item.jsx":`import React, { useState } from "react";
import { Plus } from "lucide-react";
import { PageHeader, Button, Dialog, Stats } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid w-full min-w-0 gap-5 [&_h1]:text-2xl">
      <PageHeader
        title="All Pools"
        actions={
          <Button variant="secondary" onClick={() => setOpen(true)}>
            <Plus size={15} aria-hidden="true" /> Provide liquidity
          </Button>
        }
      />
      <Stats aria-label="All pools summary">
        <Stats.Item label="TVL" value="$1.22M" />
        <Stats.Item label="24H Volume" value="$118.31K" />
        <Stats.Item label="7D Volume" value="$828.60K" />
        <Stats.Item label="7D Fees" value="$888.58" />
      </Stats>
      <Dialog title="Provide liquidity" open={open} onOpenChange={setOpen}>
        <p>Connect a wallet to select a pool.</p>
      </Dialog>
    </div>
  );
}
`,"./examples/PageHeader/02-Filter-by-status.jsx":`import React, { useState } from "react";
import { PageHeader, Chip } from "../../../src/index.tsx";

export default function Example() {
  const [active, setActive] = useState(false);
  return (
    <div className="w-full">
      <PageHeader
        title="Liquidity Positions"
        description={active ? "Active positions" : "All positions"}
        actions={
          <Chip pressed={active} onPressedChange={setActive}>
            Active only
          </Chip>
        }
      />
    </div>
  );
}
`,"./examples/PageHeader/03-View-options.jsx":`import React, { useId, useState } from "react";
import { ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import {
  PageHeader,
  RadioGroup,
  Table,
  IconButton,
} from "../../../src/index.tsx";

const assets = [
  { symbol: "SOL", value: "$650.00", share: 65 },
  { symbol: "USDCx", value: "$350.00", share: 35 },
];

export default function Example() {
  const [view, setView] = useState("chart");
  const [expanded, setExpanded] = useState(true);
  const content = useId();
  return (
    <div className="grid w-full min-w-0 [&_h1]:text-xl [&_h1]:text-sh-muted [&_header]:items-center [&_header>div:first-child]:basis-auto">
      <PageHeader
        title="Assets"
        actions={
          <div className="flex items-center gap-2">
            {expanded && (
              <RadioGroup
                label="Assets view"
                options={[
                  { value: "chart", label: "Chart" },
                  { value: "list", label: "List" },
                ]}
                value={view}
                onChange={setView}
              />
            )}
            <IconButton
              variant="ghost"
              size="sm"
              aria-expanded={expanded}
              aria-controls={content}
              aria-label={expanded ? "Collapse assets" : "Expand assets"}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? (
                <ChevronsDownUp size={16} />
              ) : (
                <ChevronsUpDown size={16} />
              )}
            </IconButton>
          </div>
        }
      />
      <div
        id={content}
        inert={!expanded}
        aria-hidden={!expanded}
        className={\`grid transition-[grid-template-rows] duration-240 ease-out motion-reduce:transition-none \${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}\`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pt-5">
            {view === "chart" ? (
              <div className="flex flex-wrap items-center justify-center gap-6">
                <svg
                  viewBox="0 0 100 100"
                  className="size-32 -rotate-90 fill-none stroke-[14px]"
                  aria-hidden="true"
                >
                  <circle cx="50" cy="50" r="42" className="stroke-sh-muted" />
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    className="stroke-sh-strong"
                    pathLength="100"
                    strokeDasharray={assets[0].share + " 100"}
                  />
                </svg>
                <ul className="grid gap-2 tabular-nums">
                  {assets.map(({ symbol, share }) => (
                    <li key={symbol} className="flex items-center gap-2">
                      <span className="size-2 rounded-full bg-sh-muted [li:first-child_&]:bg-sh-strong" />
                      {symbol} <span className="ms-auto">{share}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <Table label="Wallet assets">
                <thead>
                  <tr>
                    <th scope="col">Asset</th>
                    <th scope="col" className="text-end">
                      Value
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map(({ symbol, value }) => (
                    <tr key={symbol}>
                      <th scope="row">{symbol}</th>
                      <td className="text-end tabular-nums">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
`,"./examples/PageHeader.jsx":`import React from "react";
import { PageHeader } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full">
      <PageHeader
        title="Configure a liquidity position."
        description="Select a market, set the price range, and confirm the position in your wallet."
      />
    </div>
  );
}
`,"./examples/Pagination/01-Table-pages.jsx":`import React, { useState } from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { IconStack, Pagination, Table } from "../../../src/index.tsx";

const markets = [
  { symbol: "ETH", icon: eth, fee: "0.05%" },
  { symbol: "SOL", icon: sol, fee: "0.30%" },
  { symbol: "BTC", icon: btc, fee: "0.05%" },
];

export default function Example() {
  const [page, setPage] = useState(1);
  const start = (page - 1) * 2;
  return (
    <div className="grid w-full min-w-0 overflow-hidden rounded-3xl border border-sh-edge bg-sh-panel">
      <Table label="Markets">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Market</th>
          </tr>
        </thead>
        <tbody>
          {markets
            .slice(start, start + 2)
            .map(({ symbol, icon, fee }, index) => (
              <tr key={symbol}>
                <td>{start + index + 1}</td>
                <th scope="row">
                  <span className="flex min-h-11 items-center gap-2 min-[800px]:gap-3">
                    <IconStack>
                      <img src={icon} alt="" />
                      <img src={usdc} alt="" />
                    </IconStack>
                    <span className="grid gap-1 text-left">
                      <span className="text-sm font-medium whitespace-nowrap">
                        {symbol} / USDCx
                      </span>
                      <span className="text-xs font-normal text-sh-muted">
                        {fee}
                      </span>
                    </span>
                  </span>
                </th>
              </tr>
            ))}
        </tbody>
      </Table>
      <Pagination
        label="Market pages"
        page={page}
        pageCount={Math.ceil(markets.length / 2)}
        onPageChange={setPage}
      />
    </div>
  );
}
`,"./examples/Pagination/02-Rows-per-page.jsx":`import React, { useState } from "react";
import { Pagination, Select } from "../../../src/index.tsx";

export default function Example() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(25);
  const total = 42;
  return (
    <div className="grid w-full max-w-sm gap-3">
      <label className="flex items-center gap-2">
        Rows per page
        <Select
          value={size}
          onChange={(event) => {
            setSize(Number(event.target.value));
            setPage(1);
          }}
        >
          {[10, 25, 50].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </Select>
      </label>
      <output className="tabular-nums">
        {(page - 1) * size + 1}–{Math.min(page * size, total)} of {total} rows
      </output>
      <Pagination
        page={page}
        pageCount={Math.ceil(total / size)}
        onPageChange={setPage}
      />
    </div>
  );
}
`,"./examples/Pagination/03-Disabled-navigation.jsx":`import React, { useState } from "react";
import { Checkbox, Pagination } from "../../../src/index.tsx";

export default function Example() {
  const [page, setPage] = useState(3);
  const [locked, setLocked] = useState(true);
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Checkbox
        checked={locked}
        onChange={(event) => setLocked(event.target.checked)}
      >
        Lock current page
      </Checkbox>
      <Pagination
        page={page}
        pageCount={5}
        disabled={locked}
        onPageChange={setPage}
      />
    </div>
  );
}
`,"./examples/Pagination/04-Cursor-navigation.jsx":`import React, { useState } from "react";
import { Pagination, Table } from "../../../src/index.tsx";

const batches = {
  start: { name: "January", pending: 3, completed: 14, next: "a7" },
  a7: { name: "February", pending: 1, completed: 22, next: "k2" },
  k2: { name: "March", pending: 0, completed: 8, next: null },
};

export default function Example() {
  const [history, setHistory] = useState(["start"]);
  const batch = batches[history.at(-1)];
  return (
    <div className="grid min-w-0 w-full overflow-hidden rounded-3xl border border-sh-edge bg-sh-panel">
      <Table label="Report status">
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Pending</th>
            <th scope="col">Completed</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">{batch.name}</th>
            <td>{batch.pending}</td>
            <td>{batch.completed}</td>
          </tr>
        </tbody>
      </Table>
      <Pagination
        page={history.length}
        hasNext={batch.next !== null}
        onPageChange={(page) =>
          setHistory(
            page < history.length
              ? history.slice(0, page)
              : [...history, batch.next],
          )
        }
      />
    </div>
  );
}
`,"./examples/Pagination.jsx":`import React, { useState } from "react";
import { Pagination } from "../../src/index.tsx";

export default function Example() {
  const [page, setPage] = useState(2);
  return <Pagination page={page} pageCount={8} onPageChange={setPage} />;
}
`,"./examples/Popover/01-Display-preferences.jsx":`import React, { useState } from "react";
import { Checkbox, Popover } from "../../../src/index.tsx";
export default function Example() {
  const [full, setFull] = useState(false);
  return (
    <Popover trigger={full ? "1.234567 BTC" : "1.23 BTC"}>
      <Checkbox
        checked={full}
        onChange={(event) => setFull(event.target.checked)}
      >
        Show all decimals
      </Checkbox>
    </Popover>
  );
}
`,"./examples/Popover/02-Edit-a-label.jsx":`import React, { useState } from "react";
import { Popover, Input } from "../../../src/index.tsx";
export default function Example() {
  const [label, setLabel] = useState("Savings");
  return (
    <Popover trigger={label || "Add label"}>
      <label className="grid gap-2">
        Account label
        <Input
          value={label}
          maxLength={18}
          onChange={(event) => setLabel(event.target.value)}
        />
      </label>
    </Popover>
  );
}
`,"./examples/Popover/03-Keyboard-shortcuts.jsx":`import React from "react";
import { Popover } from "../../../src/index.tsx";
export default function Example() {
  return (
    <Popover trigger="Keyboard shortcuts">
      <dl className="grid grid-cols-[1fr_auto] gap-3 text-sm">
        <dt>Next control</dt>
        <dd>
          <kbd>Tab</kbd>
        </dd>
        <dt>Activate</dt>
        <dd>
          <kbd>Enter</kbd>
        </dd>
        <dt>Close panel</dt>
        <dd>
          <kbd>Esc</kbd>
        </dd>
      </dl>
    </Popover>
  );
}
`,"./examples/Popover/04-Wallet-summary.jsx":`import React, { useState } from "react";
import { ChevronDown, LogOut, Wallet } from "lucide-react";
import { Address, Button, ExternalLink, Popover } from "../../../src/index.tsx";

export default function Example() {
  const [connected, setConnected] = useState(true);
  const account = "0x1234567890abcdef1234567890abcdef12345678";
  if (!connected)
    return <Button onClick={() => setConnected(true)}>Connect Wallet</Button>;
  return (
    <Popover
      trigger={
        <span className="flex items-center gap-1.5 text-xs">
          <Wallet size={18} aria-hidden="true" />
          Ethereum · <Address value={account} copyable={false} />
          <ChevronDown size={11} aria-hidden="true" />
        </span>
      }
    >
      <div className="grid text-sm">
        <Address value={account} />
        <ExternalLink
          className="min-h-11"
          href={"https://etherscan.io/address/" + account}
        >
          View on explorer
        </ExternalLink>
        <button
          type="button"
          className="flex min-h-11 cursor-pointer items-center gap-2 text-sh-error"
          onClick={() => setConnected(false)}
        >
          <LogOut size={12} aria-hidden="true" /> Disconnect
        </button>
      </div>
    </Popover>
  );
}
`,"./examples/Popover/05-Slippage-settings.jsx":`import React, { useState } from "react";
import { Settings } from "lucide-react";
import { Chip, NumericInput, Popover } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("1");
  return (
    <Popover
      trigger={
        <>
          <Settings size={15} aria-hidden="true" />
          <span className="sr-only">Slippage</span>
        </>
      }
    >
      <div className="grid gap-3 text-sm">
        <div className="flex items-center justify-between text-sh-label">
          Maximum Slippage
          <output>
            {value && value !== "." ? Number(value).toFixed(2) + "%" : "—"}
          </output>
        </div>
        <p className="text-xs text-sh-muted">
          Maximum price movement before a swap stops.
        </p>
        <div
          role="group"
          aria-label="Slippage presets"
          className="grid grid-cols-3 gap-1.5"
        >
          {[0.1, 0.5, 1].map((percent) => (
            <Chip
              key={percent}
              className="min-h-11 min-w-0 justify-center px-1"
              pressed={Number(value) === percent}
              onPressedChange={() => setValue(String(percent))}
            >
              {percent.toFixed(2)}%
            </Chip>
          ))}
        </div>
        <label className="flex min-h-12 items-center gap-2 rounded-md border border-sh-tint bg-sh-edge px-3 focus-within:border-sh-ring">
          <NumericInput
            aria-label="Slippage tolerance"
            value={value}
            onValueChange={setValue}
            precision={2}
            className="min-h-0 min-w-0 flex-1 border-0 bg-transparent p-0 font-mono"
          />
          <span aria-hidden="true">%</span>
        </label>
      </div>
    </Popover>
  );
}
`,"./examples/Popover.jsx":`import React from "react";
import { Popover } from "../../src/index.tsx";

export default function Example() {
  return (
    <Popover trigger="View breakdown">
      <dl className="grid grid-cols-[1fr_auto] gap-3 text-sm tabular-nums">
        <dt className="text-sh-muted">Subtotal</dt>
        <dd className="text-right">25 USDC</dd>
        <dt className="text-sh-muted">Network fee</dt>
        <dd className="text-right">0.12 USDC</dd>
        <dt className="border-t border-sh-tint pt-3 font-medium">Total</dt>
        <dd className="border-t border-sh-tint pt-3 text-right font-medium">
          25.12 USDC
        </dd>
      </dl>
    </Popover>
  );
}
`,"./examples/Progress/01-Progress-ring.jsx":`import React from "react";
import { Progress } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Progress label="Confirmations" value={3} max={4} variant="ring" />
      <span>3 of 4 confirmations</span>
    </div>
  );
}
`,"./examples/Progress/02-Unknown-duration.jsx":`import React from "react";
import { Progress } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <span>Preparing transaction…</span>
      <Progress label="Transaction preparation" />
    </div>
  );
}
`,"./examples/Progress/03-Task-count.jsx":`import React, { useState } from "react";
import { Progress, Button } from "../../../src/index.tsx";
export default function Example() {
  const [count, setCount] = useState(1);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <output>{count} of 5 transfers complete</output>
      <Progress label="Transfers" value={count} max={5} />
      <Button onClick={() => setCount(count === 5 ? 0 : count + 1)}>
        {count === 5 ? "Reset" : "Confirm next transfer"}
      </Button>
    </div>
  );
}
`,"./examples/Progress/04-Proof-progress.jsx":`import React, { useState } from "react";
import { Heading, Progress, Text } from "../../../src/index.tsx";

export default function Example() {
  const [percent, setPercent] = useState(65);
  return (
    <div className="flex w-full max-w-80 flex-col items-center text-center">
      <div className="mb-6 flex h-24 items-center [&>.sh-ring]:w-24 [&>.sh-ring]:text-[18px]">
        <Progress
          variant="ring"
          label="Estimated transaction progress"
          value={percent}
        />
      </div>
      <Heading level={3} size="sm" className="mb-2">
        {percent === 100 ? "Transfer complete" : "Sending 25 USDC"}
      </Heading>
      <Text as="p" muted className="min-h-[3lh]">
        {percent === 100
          ? "The network confirmed your transfer."
          : "Waiting for the network to confirm your transfer."}
      </Text>
      <input
        className="w-full accent-sh-primary"
        type="range"
        aria-label="Estimated percentage"
        value={percent}
        onChange={(event) => setPercent(event.target.valueAsNumber)}
      />
    </div>
  );
}
`,"./examples/Progress.jsx":`import React, { useState } from "react";
import { Progress } from "../../src/index.tsx";
export default function Example() {
  const [value, setValue] = useState(65);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <output>Wallet sync · {value}%</output>
      <Progress label="Wallet sync" value={value} />
      <input
        type="range"
        className="accent-sh-primary"
        aria-label="Sync percentage"
        value={value}
        onChange={(event) => setValue(event.target.valueAsNumber)}
      />
    </div>
  );
}
`,"./examples/RadioGroup/00-Chart-time-range.jsx":`import React, { useState } from "react";
import { RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [range, setRange] = useState("1M");
  const intervals = ["1H", "1D", "1W", "1M", "1Y", "All"];
  return (
    <div className="max-w-full overflow-x-auto p-2">
      <div className="w-max">
        <RadioGroup
          label="Chart time range"
          options={intervals.map((value) => ({ value, label: value }))}
          value={range}
          onChange={setRange}
        />
      </div>
    </div>
  );
}
`,"./examples/RadioGroup/01-Unit-switcher.jsx":`import React, { useState } from "react";
import { RadioGroup, DataText } from "../../../src/index.tsx";

export default function Example() {
  const [unit, setUnit] = useState("ETH");
  const prices = { ETH: "2,500 USDC", USDC: "0.0004 ETH" };
  return (
    <div className="grid justify-items-center gap-4">
      <output>
        <DataText variant="strong">
          1 {unit} = {prices[unit]}
        </DataText>
      </output>
      <RadioGroup
        label="Display unit"
        value={unit}
        onChange={setUnit}
        options={[
          { value: "ETH", label: "ETH" },
          { value: "USDC", label: "USDC" },
        ]}
      />
    </div>
  );
}
`,"./examples/RadioGroup/02-Disabled-option.jsx":`import React, { useState } from "react";
import { RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [metric, setMetric] = useState("price");
  return (
    <div className="grid min-w-0 justify-items-center gap-3">
      <div className="max-w-full overflow-x-auto p-1">
        <div className="w-max">
          <RadioGroup
            label="Pool chart"
            value={metric}
            onChange={setMetric}
            options={[
              { value: "price", label: "Price" },
              { value: "volume", label: "Volume" },
              { value: "liquidity", label: "Liquidity" },
              { value: "depth", label: "Depth", disabled: true },
            ]}
          />
        </div>
      </div>
      <small className="text-sh-muted">No depth data for this market.</small>
    </div>
  );
}
`,"./examples/RadioGroup/03-Disabled-group.jsx":`import React, { useState } from "react";
import { Checkbox, RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [locked, setLocked] = useState(true);
  const [view, setView] = useState("chart");
  return (
    <div className="grid justify-items-center gap-3">
      <Checkbox
        checked={locked}
        onChange={(event) => setLocked(event.target.checked)}
      >
        Lock view
      </Checkbox>
      <RadioGroup
        label="Assets view"
        disabled={locked}
        value={view}
        onChange={setView}
        options={[
          { value: "chart", label: "Chart" },
          { value: "list", label: "List" },
        ]}
      />
    </div>
  );
}
`,"./examples/RadioGroup/04-Form-submission.jsx":`import React, { useState } from "react";
import { Button, RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [range, setRange] = useState("Full Range");
  const [saved, setSaved] = useState("");
  return (
    <form
      className="grid w-full max-w-96 gap-3 [&_label]:flex-1"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(new FormData(event.currentTarget).get("range"));
      }}
    >
      <RadioGroup
        label="Price range"
        name="range"
        value={range}
        onChange={setRange}
        options={["Full Range", "Custom"].map((value) => ({
          value,
          label: value,
        }))}
      />
      <Button type="submit" disabled={range === saved}>
        Save range
      </Button>
      <output className="text-sm text-sh-muted">
        {saved && "Saved range: " + saved}
      </output>
    </form>
  );
}
`,"./examples/RadioGroup.jsx":`import React, { useState } from "react";
import { RadioGroup } from "../../src/index.tsx";

export default function Example() {
  const [side, setSide] = useState("Buy");
  return (
    <div className="grid w-full max-w-96 [&_label]:flex-1">
      <RadioGroup
        label="Trade side"
        value={side}
        onChange={setSide}
        options={["Buy", "Sell"].map((value) => ({
          value,
          label: value,
        }))}
      />
    </div>
  );
}
`,"./examples/SearchInput/01-Filter-a-list.jsx":`import React, { useState } from "react";
import { AssetIcon, SearchInput } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const tokens = [
  { symbol: "ETH", name: "Ethereum", src: eth },
  { symbol: "SOL", name: "Solana", src: sol },
  { symbol: "USDC", name: "USD Coin", src: usdc },
];

export default function Example() {
  const [query, setQuery] = useState("");
  const matches = tokens.filter(({ symbol, name }) =>
    (symbol + " " + name).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-96 gap-4">
      <SearchInput
        aria-label="Search tokens"
        autoComplete="off"
        placeholder="Search by Name or Symbol"
        value={query}
        onValueChange={setQuery}
      />
      <ul className="divide-y divide-sh-tint border-t border-sh-tint">
        {matches.map(({ symbol, name, src }) => (
          <li key={symbol} className="flex items-center gap-3 py-3.5">
            <AssetIcon symbol={symbol} src={src} />
            <div className="grid gap-1">
              <span className="font-medium">{symbol}</span>
              <span className="text-xs text-sh-muted">{name}</span>
            </div>
          </li>
        ))}
      </ul>
      {!matches.length && (
        <p role="status" className="py-8 text-center text-sh-muted">
          No tokens found.
        </p>
      )}
    </div>
  );
}
`,"./examples/SearchInput/02-Submit-a-query.jsx":`import React, { useState } from "react";
import { SearchInput, Button } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("1234");
  const [term, setTerm] = useState("");
  return (
    <form
      className="grid w-full sm:w-[240px] gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setTerm(query.trim());
      }}
    >
      <SearchInput
        aria-label="Search positions"
        placeholder="Search Position"
        value={query}
        onValueChange={setQuery}
      />
      <Button type="submit" disabled={!query.trim()}>
        Search
      </Button>
      {term && <output>Last search: {term}</output>}
    </form>
  );
}
`,"./examples/SearchInput/03-Restore-a-recent-search.jsx":`import React, { useState } from "react";
import { SearchInput, Button } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  return (
    <div className="grid w-full max-w-80 gap-3">
      <SearchInput
        aria-label="Search markets"
        placeholder="Search Markets"
        value={query}
        onValueChange={setQuery}
        clearLabel="Clear market search"
      />
      <span>Recent searches</span>
      <div className="flex flex-wrap gap-2">
        {["ETH / USDCx", "SOL / USDCx"].map((term) => (
          <Button
            key={term}
            size="sm"
            variant="secondary"
            onClick={() => setQuery(term)}
          >
            {term}
          </Button>
        ))}
      </div>
    </div>
  );
}
`,"./examples/SearchInput.jsx":`import React, { useState } from "react";
import { SearchInput } from "../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  return (
    <div className="w-full sm:w-[240px]">
      <SearchInput
        aria-label="Search markets"
        placeholder="Search Markets"
        value={query}
        onValueChange={setQuery}
      />
    </div>
  );
}
`,"./examples/Select/01-Group-options.jsx":`import React from "react";
import { Select } from "../../../src/index.tsx";

export default function Example() {
  return (
    <label className="grid w-full max-w-80 gap-2 text-xs">
      Snapshot
      <Select>
        <option>Latest ranks</option>
        <optgroup label="Current season">
          <option>2026-01-15 00:00 UTC</option>
          <option>2026-01-14 00:00 UTC</option>
        </optgroup>
        <optgroup label="Previous season">
          <option>2025-12-31 00:00 UTC</option>
          <option>2025-12-30 00:00 UTC</option>
        </optgroup>
      </Select>
    </label>
  );
}
`,"./examples/Select/02-Require-a-choice.jsx":`import React from "react";
import { Select } from "../../../src/index.tsx";

export default function Example() {
  return (
    <label className="grid w-full max-w-80 gap-2 text-sm">
      API key expiry
      <Select defaultValue="" required>
        <option value="" disabled>
          Choose an expiry
        </option>
        <option value="30">30 days</option>
        <option value="90">90 days</option>
        <option value="365">1 year</option>
        <option value="never" disabled>
          Never expires
        </option>
      </Select>
    </label>
  );
}
`,"./examples/Select/03-Sort-a-list.jsx":`import React, { useState } from "react";
import { Select } from "../../../src/index.tsx";

const accounts = [
  { address: "0x32…16", points: 810, volume: 6400, deposits: 2800 },
  { address: "0x94…08", points: 580, volume: 1250, deposits: 3600 },
  { address: "0x81…64", points: 450, volume: 9200, deposits: 1700 },
];

export default function Example() {
  const [metric, setMetric] = useState("points");
  const ranked = [...accounts].sort((a, b) => b[metric] - a[metric]);
  return (
    <div className="grid w-full max-w-80 gap-3">
      <label className="flex flex-wrap items-center gap-2 text-xs">
        Rank by
        <Select
          value={metric}
          onChange={(event) => setMetric(event.target.value)}
        >
          <option value="points">Total points</option>
          <option value="volume">Swap volume</option>
          <option value="deposits">LP deposits</option>
        </Select>
      </label>
      <ol className="divide-y divide-sh-tint tabular-nums">
        {ranked.map((account) => (
          <li className="flex justify-between py-3" key={account.address}>
            <span className="text-sh-muted">{account.address}</span>
            <span>
              {metric === "points" ? "" : "$"}
              {account[metric].toLocaleString("en-US")}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
`,"./examples/Select.jsx":`import React from "react";
import { Select } from "../../src/index.tsx";

export default function Example() {
  return (
    <label className="flex flex-wrap items-center gap-2 text-xs">
      Window
      <Select defaultValue="24h">
        <option value="24h">Last 24 hours</option>
        <option value="season">Current season</option>
      </Select>
    </label>
  );
}
`,"./examples/Skeleton/01-Profile-placeholder.jsx":`import React from "react";
import { Skeleton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div
      role="status"
      aria-label="Loading asset details"
      className="grid w-full max-w-64 gap-3"
    >
      <div className="flex items-center gap-2">
        <Skeleton className="size-8 rounded-full" />
        <Skeleton className="h-3 w-16 rounded-sm" />
      </div>
      <div className="grid gap-1">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-3 w-28" />
      </div>
    </div>
  );
}
`,"./examples/Skeleton/02-Activity-list.jsx":`import React from "react";
import { Skeleton, Table } from "../../../src/index.tsx";

export default function Example() {
  const columns = ["Market", "Amount"];
  return (
    <div className="w-full max-w-sm" aria-busy="true">
      <Table label="Loading activity">
        <thead>
          <tr>
            {columns.map((name) => (
              <th key={name} scope="col">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[1, 2, 3].map((row) => (
            <tr key={row} aria-hidden="true">
              {columns.map((name) => (
                <td key={name}>
                  <Skeleton className="h-3 w-20 max-w-full rounded" />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
`,"./examples/Skeleton/03-Content-transition.jsx":`import React, { useState } from "react";
import { Button, DataText, Skeleton, Text } from "../../../src/index.tsx";

export default function Example() {
  const [ready, setReady] = useState(false);
  return (
    <div className="grid w-full max-w-64 gap-5">
      <div className="grid gap-0.5 bg-sh-panel px-4 py-3 sm:px-5 sm:py-4">
        <Text variant="caption" muted>
          Wallet Balance
        </Text>
        <div role="status" className="flex h-9 items-center">
          {ready ? (
            <DataText variant="strong" className="text-sh-success">
              $8.67
            </DataText>
          ) : (
            <>
              <span className="sr-only">Loading balance</span>
              <Skeleton className="h-3 w-20 rounded" />
            </>
          )}
        </div>
      </div>
      <Button variant="secondary" onClick={() => setReady(!ready)}>
        {ready ? "Show placeholder" : "Show balance"}
      </Button>
    </div>
  );
}
`,"./examples/Skeleton.jsx":`import React from "react";
import { Skeleton, Text } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid min-w-40 gap-0.5 bg-sh-panel px-4 py-3 sm:px-5 sm:py-4">
      <Text variant="caption" muted>
        Wallet Balance
      </Text>
      <div role="status" aria-label="Loading balance">
        <Skeleton className="my-1 h-3 w-20 rounded" />
      </div>
    </div>
  );
}
`,"./examples/SortHeader/01-Numeric-sort.jsx":`import React, { useState } from "react";
import { SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [direction, setDirection] = useState("descending");
  const rows = [
    ["ETH / USDCx", 91210],
    ["SOL / USDCx", 27102],
    ["BTC / USDCx", 8200],
  ];
  rows.sort((a, b) => (direction === "ascending" ? a[1] - b[1] : b[1] - a[1]));
  return (
    <Table label="Daily market volume">
      <thead>
        <tr>
          <th scope="col">Market</th>
          <SortHeader
            className="justify-end"
            direction={direction}
            onSort={setDirection}
          >
            24H Volume
          </SortHeader>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, volume]) => (
          <tr key={name}>
            <th scope="row" className="h-14 text-sm whitespace-nowrap">
              {name}
            </th>
            <td className="text-end text-sm tabular-nums">
              \${volume.toLocaleString("en-US")}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
`,"./examples/SortHeader/02-Multiple-columns.jsx":`import React, { useState } from "react";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import ada from "cryptocurrency-icons/svg/color/ada.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import { AssetIcon, SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [sort, setSort] = useState({ key: "Name", direction: "ascending" });
  const rows = [
    { Name: "Bitcoin", Symbol: "BTC", src: btc },
    { Name: "Cardano", Symbol: "ADA", src: ada },
    { Name: "Ethereum", Symbol: "ETH", src: eth },
  ];
  rows.sort((a, b) => a[sort.key].localeCompare(b[sort.key]));
  if (sort.direction === "descending") rows.reverse();
  return (
    <Table label="Asset directory">
      <thead>
        <tr>
          {["Name", "Symbol"].map((key) => (
            <SortHeader
              key={key}
              direction={sort.key === key ? sort.direction : undefined}
              onSort={(direction) => setSort({ key, direction })}
            >
              {key}
            </SortHeader>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.Symbol}>
            <th scope="row">
              <span className="inline-flex min-h-11 items-center gap-3">
                <AssetIcon src={row.src} symbol={row.Symbol} size="sm" />
                {row.Name}
              </span>
            </th>
            <td>{row.Symbol}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
`,"./examples/SortHeader/03-Locked-order.jsx":`import React, { useState } from "react";
import { Checkbox, SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [locked, setLocked] = useState(true);
  const [direction, setDirection] = useState("ascending");
  const ids = ["0x22a1…50ff", "0x48c3…6991", "0xe514…67ab"];
  if (direction === "descending") ids.reverse();
  return (
    <div className="grid w-full min-w-0 gap-3">
      <Checkbox
        checked={locked}
        onChange={(event) => setLocked(event.target.checked)}
      >
        Lock order
      </Checkbox>
      <Table label="Transactions">
        <thead>
          <tr>
            <SortHeader
              direction={direction}
              disabled={locked}
              onSort={setDirection}
            >
              Reference
            </SortHeader>
          </tr>
        </thead>
        <tbody>
          {ids.map((id) => (
            <tr key={id}>
              <td>{id}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
`,"./examples/SortHeader.jsx":`import React, { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { SortHeader, Table } from "../../src/index.tsx";

export default function Example() {
  const [direction, setDirection] = useState("ascending");
  const rows = [
    ["Mint", "824…18"],
    ["Collect", "391…42"],
    ["Increase", "105…64"],
  ];
  rows.sort(([a], [b]) => a.localeCompare(b));
  if (direction === "descending") rows.reverse();
  return (
    <Table label="Liquidity activity">
      <thead>
        <tr>
          <SortHeader direction={direction} onSort={setDirection}>
            Action
          </SortHeader>
          <th scope="col" className="text-end">
            Position
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(([action, position]) => (
          <tr key={position}>
            <td>
              <span className="inline-flex min-h-11 items-center gap-1.5 text-sm">
                {action}
                <ShieldCheck
                  size={11}
                  aria-hidden="true"
                  className="text-sh-success"
                />
              </span>
            </td>
            <td className="text-end text-sm text-sh-muted tabular-nums">
              {position}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
`,"./examples/Spinner/01-Spinner-sizes.jsx":`import React from "react";
import { Spinner } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex items-center gap-5">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  );
}
`,"./examples/Spinner/02-Busy-action.jsx":`import React from "react";
import { Spinner, Button } from "../../../src/index.tsx";
export default function Example() {
  return (
    <Button className="min-h-12 w-full max-w-sm" aria-busy="true" disabled>
      <Spinner size="sm" label="In progress" />
      Retrying
    </Button>
  );
}
`,"./examples/Spinner/03-Panel-status.jsx":`import React from "react";
import { Spinner, Card } from "../../../src/index.tsx";
export default function Example() {
  const message = "Requesting proofs from the network…";
  return (
    <Card className="w-full max-w-sm overflow-hidden p-0">
      <h3 className="border-b border-sh-tint px-4 py-3 text-xs text-sh-muted">
        Results
      </h3>
      <div className="flex items-center gap-2 p-4 text-base text-sh-label">
        <span className="flex text-sh-strong">
          <Spinner size="sm" label={message} />
        </span>
        <span aria-hidden="true">{message}</span>
      </div>
    </Card>
  );
}
`,"./examples/Spinner.jsx":`import React from "react";
import { Spinner } from "../../src/index.tsx";
export default function Example() {
  return <Spinner size="lg" label="Retrying" />;
}
`,"./examples/Stats/00-Asset-breakdown.jsx":`import React from "react";
import { AssetIcon, Stats } from "../../../src/index.tsx";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return (
    <Stats variant="asset" aria-label="Asset breakdown">
      <Stats.Item
        icon={<AssetIcon symbol="SOL" src={sol} />}
        label="SOL"
        value="4,772.469430815"
        description={
          <>
            <span>$256,129.95 </span>
            <span>·</span>
            <span> 65.45%</span>
          </>
        }
      />
      <Stats.Item
        icon={<AssetIcon symbol="USDCx" src={usdc} />}
        label="USDCx"
        value="135,191.936739"
        description={
          <>
            <span>$135,178.21 </span>
            <span>·</span>
            <span> 34.55%</span>
          </>
        }
      />
    </Stats>
  );
}
`,"./examples/Stats/00-Compact-details.jsx":`import React from "react";
import { Card, Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-lg">
      <Card.Header>
        <Card.Title>Pool Details</Card.Title>
      </Card.Header>
      <Card.Body>
        <Stats variant="compact" aria-label="Market details">
          <Stats.Item
            label="TWAP"
            value="53.6833"
            description="USDCx per SOL"
          />
          <Stats.Item label="Last Trade" value="1m ago" />
        </Stats>
      </Card.Body>
    </Card>
  );
}
`,"./examples/Stats/01-Changes-over-time.jsx":`import React from "react";
import { Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Stats aria-label="Price changes">
      <Stats.Item label="1h Change" value="−0.24%" tone="error" />
      <Stats.Item label="24h Change" value="+2.10%" tone="success" />
    </Stats>
  );
}
`,"./examples/Stats/02-Exact-values.jsx":`import React from "react";
import { FormattedNumber, Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Stats aria-label="Asset balances">
      <Stats.Item
        label="BTC"
        value={<FormattedNumber value={12345n} decimals={8} />}
      />
      <Stats.Item
        label="USDC"
        value={<FormattedNumber value={0n} decimals={6} />}
      />
    </Stats>
  );
}
`,"./examples/Stats/03-Partial-results.jsx":`import React from "react";
import { FormattedNumber, Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Stats aria-label="Transfer summary">
      <Stats.Item label="Completed" value="14" />
      <Stats.Item
        label="Pending"
        value={<FormattedNumber loading value={null} />}
      />
    </Stats>
  );
}
`,"./examples/Stats/04-Narrow-panel.jsx":`import React from "react";
import { Stats } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Stats className="max-w-64" aria-label="Network activity">
      <Stats.Item label="Total Swaps" value="1,024" />
      <Stats.Item label="Last Trade" value="1m ago" />
    </Stats>
  );
}
`,"./examples/Stats.jsx":`import React from "react";
import { Stats } from "../../src/index.tsx";

export default function Example() {
  return (
    <Stats aria-label="Account summary">
      <Stats.Item
        label="Wallet Balance"
        value="$8.67"
        tone="success"
        info="Public and private"
      />
      <Stats.Item
        label="Position Value"
        value="$0.165426"
        info="The value of your liquidity positions at current pool prices."
      />
      <Stats.Item
        label="Position Funds"
        value="$0.00027002"
        info="Funds you can collect from your positions."
      />
      <Stats.Item label="Active Positions" value="1" />
    </Stats>
  );
}
`,"./examples/StatusDot/01-Status-colors.jsx":`import React from "react";
import { StatusDot } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <StatusDot label="Not submitted" />
      <StatusDot label="Confirmed" tone="success" />
      <StatusDot label="Pending" tone="warning" />
      <StatusDot label="Failed" tone="error" />
    </div>
  );
}
`,"./examples/StatusDot/02-Live-status.jsx":`import React, { useState } from "react";
import { StatusDot, Button } from "../../../src/index.tsx";

export default function Example() {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <div className="grid w-full max-w-xs gap-4">
      <div className="flex items-start justify-between gap-4 border-b border-sh-edge pb-4">
        <div>
          <p className="mb-1 text-xs text-sh-muted">Transaction</p>
          <p className="text-sm text-sh-strong">Transfer</p>
        </div>
        <output className={confirmed ? "[&>span]:text-sh-success" : ""}>
          <StatusDot
            tone={confirmed ? "success" : "warning"}
            label={confirmed ? "Confirmed" : "Pending"}
          />
        </output>
      </div>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => setConfirmed(!confirmed)}
      >
        {confirmed ? "Show pending state" : "Show confirmation"}
      </Button>
    </div>
  );
}
`,"./examples/StatusDot/03-Service-list.jsx":`import React from "react";
import { StatusDot } from "../../../src/index.tsx";
export default function Example() {
  return (
    <dl className="grid w-full max-w-xs grid-cols-[1fr_auto] items-center gap-3">
      <dt>Wallet</dt>
      <dd>
        <StatusDot label="Connected" tone="success" />
      </dd>
      <dt>Network</dt>
      <dd>
        <StatusDot label="Delayed" tone="warning" />
      </dd>
      <dt>Price feed</dt>
      <dd>
        <StatusDot label="Offline" tone="error" />
      </dd>
    </dl>
  );
}
`,"./examples/StatusDot.jsx":`import React from "react";
import { Wallet } from "lucide-react";
import { StatusDot } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex w-full max-w-xs items-center gap-2 border-b border-sh-edge p-4">
      <Wallet size={22} aria-hidden="true" />
      <span className="flex-1 text-sm font-medium">Wallet</span>
      <StatusDot tone="success" label="Connected" />
    </div>
  );
}
`,"./examples/StepList/01-Advance-through-steps.jsx":`import React, { useState } from "react";
import { StepList, Button } from "../../../src/index.tsx";
const labels = ["Create pool", "Add liquidity"];
export default function Example() {
  const [current, setCurrent] = useState(0);
  return (
    <div className="grid w-full max-w-sm gap-4">
      <StepList
        steps={labels.map((label, index) => ({
          label,
          status:
            index < current
              ? "complete"
              : index === current
                ? "current"
                : "upcoming",
        }))}
      />
      <Button
        onClick={() => setCurrent(current === labels.length ? 0 : current + 1)}
      >
        {current === labels.length ? "Restart" : labels[current]}
      </Button>
    </div>
  );
}
`,"./examples/StepList/02-Retry-a-step.jsx":`import React, { useState } from "react";
import { StepList, Button } from "../../../src/index.tsx";
export default function Example() {
  const [failed, setFailed] = useState(true);
  return (
    <StepList
      steps={[
        { label: "Decrease liquidity", status: "complete", detail: "1.25 ETH" },
        {
          label: "Collect tokens",
          status: failed ? "error" : "complete",
          detail: failed ? (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setFailed(false)}
            >
              Retry collection
            </Button>
          ) : (
            "Tokens collected"
          ),
        },
        { label: "Close position", status: failed ? "upcoming" : "current" },
      ]}
    />
  );
}
`,"./examples/StepList/03-Completed-history.jsx":`import React from "react";
import { StepList } from "../../../src/index.tsx";
export default function Example() {
  return (
    <StepList
      steps={[
        {
          label: "Collect tokens",
          status: "complete",
          detail: <time dateTime="09:10">09:10</time>,
        },
        {
          label: "Close position",
          status: "complete",
          detail: <time dateTime="09:12">09:12</time>,
        },
      ]}
    />
  );
}
`,"./examples/StepList.jsx":`import React from "react";
import { StepList } from "../../src/index.tsx";
export default function Example() {
  return (
    <StepList
      steps={[
        { label: "Decrease liquidity", status: "complete" },
        { label: "Collect tokens", status: "current" },
        { label: "Close position", status: "upcoming" },
      ]}
    />
  );
}
`,"./examples/Switch/01-Theme-preference.jsx":`import React, { useState } from "react";
import { Switch, Theme } from "../../../src/index.tsx";

export default function Example() {
  const [dark, setDark] = useState(false);
  return (
    <Theme
      mode={dark ? "dark" : "light"}
      className="w-full max-w-80 rounded-2xl p-4"
    >
      <div className="flex items-center justify-between gap-2 text-sm font-medium">
        Appearance
        <Switch
          checked={dark}
          onChange={(event) => setDark(event.target.checked)}
        >
          <span className="sr-only">Dark mode</span>
        </Switch>
      </div>
    </Theme>
  );
}
`,"./examples/Switch/02-Reveal-details.jsx":`import React, { useState } from "react";
import { Switch } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid w-full max-w-sm gap-2 text-sm">
      <Switch
        checked={open}
        onChange={(event) => setOpen(event.target.checked)}
      >
        Swap Details
      </Switch>
      {open && (
        <dl className="grid grid-cols-[1fr_auto] gap-2 text-sh-muted tabular-nums [&>dd]:text-right [&>dd]:text-sh-action">
          <dt>Price Impact</dt>
          <dd>0.01%</dd>
          <dt>Swap Fee</dt>
          <dd>0.05%</dd>
        </dl>
      )}
    </div>
  );
}
`,"./examples/Switch/03-Dependent-preferences.jsx":`import React, { useState } from "react";
import { Switch } from "../../../src/index.tsx";

export default function Example() {
  const [alerts, setAlerts] = useState(false);
  return (
    <div className="grid gap-3">
      <Switch
        checked={alerts}
        onChange={(event) => setAlerts(event.target.checked)}
      >
        Transaction alerts
      </Switch>
      <Switch disabled={!alerts}>Play sound</Switch>
    </div>
  );
}
`,"./examples/Switch.jsx":`import React, { useState } from "react";
import { Switch, Theme } from "../../src/index.tsx";

export default function Example() {
  const [dark, setDark] = useState(true);
  return (
    <Theme mode={dark ? "dark" : "light"} className="rounded-2xl px-4">
      <Switch
        checked={dark}
        onChange={(event) => setDark(event.target.checked)}
      >
        Dark mode
      </Switch>
    </Theme>
  );
}
`,"./examples/Table/01-Compact-table-with-totals.jsx":`import React from "react";
import { Table } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Table label="USDC activity" compact>
      <thead>
        <tr>
          <th scope="col">Month</th>
          <th scope="col">Received (USDC)</th>
          <th scope="col">Sent (USDC)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">April</th>
          <td>18</td>
          <td>3</td>
        </tr>
        <tr>
          <th scope="row">May</th>
          <td>12</td>
          <td>8</td>
        </tr>
        <tr>
          <th scope="row">June</th>
          <td>15</td>
          <td>6</td>
        </tr>
      </tbody>
      <tfoot className="font-semibold">
        <tr>
          <th scope="row">Total</th>
          <td>45</td>
          <td>17</td>
        </tr>
      </tfoot>
    </Table>
  );
}
`,"./examples/Table/02-Horizontal-scroll.jsx":`import React from "react";
import { Table } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Table label="Transfer history" className="min-w-[760px] whitespace-nowrap">
      <thead>
        <tr>
          {["Reference", "Date", "From", "To", "Amount", "Status"].map(
            (label) => (
              <th key={label} scope="col">
                {label}
              </th>
            ),
          )}
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">0x81ab…e164</th>
          <td>June 12</td>
          <td>Ethereum</td>
          <td>Solana</td>
          <td>25 USDC</td>
          <td>Complete</td>
        </tr>
        <tr>
          <th scope="row">0x72fa…ad11</th>
          <td>June 13</td>
          <td>Solana</td>
          <td>Ethereum</td>
          <td>10 USDC</td>
          <td>Pending</td>
        </tr>
      </tbody>
    </Table>
  );
}
`,"./examples/Table/03-Filter-and-empty-state.jsx":`import React, { useState } from "react";
import { SearchInput, Table } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  const rows = ["Bitcoin", "Ethereum", "Solana"].filter((name) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full min-w-0 gap-3">
      <SearchInput
        aria-label="Filter assets"
        placeholder="Filter assets"
        value={query}
        onValueChange={setQuery}
      />
      <Table label="Filtered assets">
        <thead>
          <tr>
            <th scope="col">Asset name</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((name) => (
            <tr key={name}>
              <td>{name}</td>
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td className="text-center text-[var(--sh-muted)]">
                <span role="status">No matching assets</span>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
}
`,"./examples/Table/04-Optional-columns.jsx":`import React, { useState } from "react";
import { Badge, Checkbox, Table } from "../../../src/index.tsx";

export default function Example() {
  const [showDate, setShowDate] = useState(true);
  return (
    <div className="grid w-full min-w-0 gap-3">
      <Checkbox
        checked={showDate}
        onChange={(event) => setShowDate(event.target.checked)}
      >
        Show date
      </Checkbox>
      <Table label="Requests">
        <thead>
          <tr>
            <th scope="col">Request</th>
            {showDate && <th scope="col">Date</th>}
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Withdraw 25 USDC</th>
            {showDate && <td>June 17</td>}
            <td>
              <Badge tone="warning">Pending</Badge>
            </td>
          </tr>
          <tr>
            <th scope="row">Deposit 1 ETH</th>
            {showDate && <td>June 16</td>}
            <td>
              <Badge tone="success">Complete</Badge>
            </td>
          </tr>
        </tbody>
      </Table>
    </div>
  );
}
`,"./examples/Table/05-Mobile-grid.jsx":`import React, { useState } from "react";
import { SortHeader, Table } from "../../../src/index.tsx";

const columns = ["Account", "Currency", "Received", "Sent"];

export default function Example() {
  const [direction, setDirection] = useState("ascending");
  const rows = [
    ["Daily", "USDC", "1,250.00", "62.00"],
    ["Savings", "ETH", "0.70", "0.25"],
  ];
  if (direction === "descending") rows.reverse();
  return (
    <Table label="Monthly totals" mobileLayout="grid">
      <thead>
        <tr>
          <SortHeader direction={direction} onSort={setDirection}>
            {columns[0]}
          </SortHeader>
          {columns.slice(1).map((label) => (
            <th key={label} scope="col">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...values]) => (
          <tr key={name}>
            <th scope="row" data-label={columns[0]}>
              {name}
            </th>
            {values.map((value, index) => (
              <td key={columns[index + 1]} data-label={columns[index + 1]}>
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
`,"./examples/Table/06-Row-actions.jsx":`import React, { useState } from "react";
import { Dropdown, Table } from "../../../src/index.tsx";

export default function Example() {
  const [primary, setPrimary] = useState("Daily");
  return (
    <Table label="Account preferences">
      <thead>
        <tr>
          <th scope="col">Account</th>
          <th scope="col" className="text-end">
            Actions
          </th>
        </tr>
      </thead>
      <tbody>
        {["Daily", "Savings"].map((name) => (
          <tr key={name}>
            <th scope="row">
              {name}
              {name === primary && (
                <small className="block text-[var(--sh-muted)]">Primary</small>
              )}
            </th>
            <td className="text-end">
              <Dropdown
                trigger={
                  <>
                    <span className="sr-only">Manage {name}</span>
                    <span aria-hidden="true">•••</span>
                  </>
                }
                items={[
                  {
                    label: "Set as primary",
                    disabled: name === primary,
                    onSelect: () => setPrimary(name),
                  },
                  {
                    label: "Clear primary",
                    disabled: name !== primary,
                    onSelect: () => setPrimary(null),
                  },
                ]}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
`,"./examples/Table/07-Market-pairs.jsx":`import React, { useState } from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { IconStack, SortHeader, Table, Tooltip } from "../../../src/index.tsx";

const markets = [
  {
    symbol: "ETH",
    icon: eth,
    fee: "0.05%",
    tvl: 824000,
    apr: "4.81%",
    volume: "$91,210",
    weekly: "$638,880",
    fees: "$319.44",
  },
  {
    symbol: "SOL",
    icon: sol,
    fee: "0.30%",
    tvl: 391308,
    apr: "8.24%",
    volume: "$27,102",
    weekly: "$189,713",
    fees: "$569.14",
  },
];

export default function Example() {
  const [direction, setDirection] = useState("descending");
  const rows = [...markets].sort((a, b) =>
    direction === "descending" ? b.tvl - a.tvl : a.tvl - b.tvl,
  );
  return (
    <Table
      label="Liquidity pools"
      mobileLayout="grid"
      className="text-sm tabular-nums min-[800px]:[&_tbody_td]:py-3 max-[800px]:[&_tbody_tr]:gap-3 min-[600px]:max-[800px]:[&_tbody_tr]:grid-cols-3"
    >
      <thead>
        <tr>
          <th scope="col" className="hidden min-[800px]:table-cell">
            #
          </th>
          <th scope="col">Market</th>
          <SortHeader
            direction={direction}
            onSort={setDirection}
            className="justify-end"
          >
            TVL
          </SortHeader>
          <th scope="col" className="text-end">
            APR
          </th>
          <th scope="col" className="text-end">
            24H Volume
          </th>
          <th scope="col" className="text-end">
            7D Volume
          </th>
          <th scope="col" className="text-end">
            7D Fees
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map(
          ({ symbol, icon, fee, tvl, apr, volume, weekly, fees }, index) => (
            <tr key={symbol}>
              <th
                scope="row"
                className="hidden! text-xs text-sh-muted min-[800px]:table-cell!"
              >
                {index + 1}
              </th>
              <td>
                <div className="flex min-h-12 items-center gap-2 min-[800px]:gap-3">
                  <IconStack>
                    <img src={icon} alt="" />
                    <img src={usdc} alt="" />
                  </IconStack>
                  <div className="grid gap-1">
                    <span className="text-sm font-medium">
                      {symbol} / USDCx
                    </span>
                    <Tooltip label="Fee on each swap in this pool">
                      <button
                        type="button"
                        className="cursor-help justify-self-start text-xs text-sh-muted"
                      >
                        {fee}
                      </button>
                    </Tooltip>
                  </div>
                </div>
              </td>
              <td data-label="TVL" className="min-[800px]:text-end">
                \${tvl.toLocaleString("en-US")}
              </td>
              <td
                data-label="APR"
                className="text-end text-sh-success max-[600px]:col-start-2 max-[600px]:row-start-1"
              >
                {apr}
              </td>
              <td
                data-label="24H Volume"
                className="max-[600px]:text-end min-[800px]:text-end"
              >
                {volume}
              </td>
              <td data-label="7D Volume" className="min-[600px]:text-end">
                {weekly}
              </td>
              <td data-label="7D Fees" className="text-end">
                {fees}
              </td>
            </tr>
          ),
        )}
      </tbody>
    </Table>
  );
}
`,"./examples/Table.jsx":`import React, { useState } from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { AssetIcon, SortHeader, Table } from "../../src/index.tsx";

const assets = [
  {
    symbol: "ETH",
    name: "Ethereum",
    icon: eth,
    public: 1,
    private: 1.75,
    total: 2.75,
    value: 5500,
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    icon: usdc,
    public: 125,
    private: 325,
    total: 450,
    value: 450,
  },
];
const columns = {
  symbol: "Asset",
  public: "Public",
  private: "Private",
  total: "Total",
  value: "Value",
};

export default function Example() {
  const [sort, setSort] = useState({ key: "value", direction: "descending" });
  const rows = [...assets].sort((a, b) => {
    const order =
      sort.key === "symbol"
        ? a.symbol.localeCompare(b.symbol)
        : a[sort.key] - b[sort.key];
    return sort.direction === "ascending" ? order : -order;
  });
  return (
    <Table
      label="Asset balances"
      className="whitespace-nowrap text-sm tabular-nums"
    >
      <thead>
        <tr>
          {Object.entries(columns).map(([key, title]) => (
            <SortHeader
              key={key}
              direction={sort.key === key ? sort.direction : undefined}
              onSort={(direction) => setSort({ key, direction })}
            >
              {title}
            </SortHeader>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((asset) => (
          <tr key={asset.symbol}>
            <th scope="row">
              <div className="flex min-h-12 items-center gap-3">
                <span aria-hidden="true">
                  <AssetIcon size="sm" src={asset.icon} symbol={asset.symbol} />
                </span>
                <span className="grid gap-1">
                  <span className="font-medium">{asset.symbol}</span>
                  <span className="text-xs text-sh-muted">{asset.name}</span>
                </span>
              </div>
            </th>
            <td>{asset.public}</td>
            <td>{asset.private}</td>
            <td>{asset.total}</td>
            <td>
              {asset.value.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
`,"./examples/Tabs/00-Underline-tabs.jsx":`import React, { useState } from "react";
import { Card, Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("history");
  return (
    <Card className="w-full overflow-hidden p-0">
      <Tabs
        variant="underline"
        label="Trading activity"
        value={value}
        onChange={setValue}
        items={[
          {
            value: "history",
            label: "Trade History",
            content: <div className="px-3 py-4">12 trades today</div>,
          },
          {
            value: "mine",
            label: "Your Trades",
            content: <div className="px-3 py-4">2 trades today</div>,
          },
        ]}
      />
    </Card>
  );
}
`,"./examples/Tabs/01-Plain-tabs.jsx":`import React, { useState } from "react";
import { Card, Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("positions");
  return (
    <Tabs
      variant="plain"
      label="Portfolio"
      value={value}
      onChange={setValue}
      items={[
        {
          value: "positions",
          label: "Liquidity Positions",
          content: <Card>3 open positions</Card>,
        },
        {
          value: "history",
          label: "Swap History",
          content: <Card>8 completed swaps</Card>,
        },
        {
          value: "claims",
          label: "Pending Claims",
          content: <Card>No pending claims</Card>,
        },
      ]}
    />
  );
}
`,"./examples/Tabs/02-Disabled-tab.jsx":`import React, { useState } from "react";
import { Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("open");
  return (
    <Tabs
      label="Requests"
      value={value}
      onChange={setValue}
      items={[
        { value: "open", label: "Open", content: "4 requests" },
        { value: "draft", label: "Drafts", disabled: true, content: null },
        { value: "closed", label: "Closed", content: "12 requests" },
      ]}
    />
  );
}
`,"./examples/Tabs/03-Preserve-drafts.jsx":`import React, { useState } from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import { AmountInput, AssetIcon, Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("New Position");
  return (
    <div className="w-full max-w-96">
      <Tabs
        label="Liquidity action"
        value={value}
        onChange={setValue}
        items={["New Position", "Increase"].map((label) => ({
          value: label,
          label,
          content: (
            <AmountInput
              variant="fixed"
              label={label + " amount"}
              asset="ETH"
              icon={<AssetIcon src={eth} symbol="ETH" size="sm" />}
              precision={8}
            />
          ),
        }))}
      />
    </div>
  );
}
`,"./examples/Tabs/04-Scrollable-tabs.jsx":`import React, { useState } from "react";
import { Card, Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("positions");
  return (
    <div className="w-full max-w-xs">
      <Tabs
        variant="plain"
        label="Portfolio tables"
        value={value}
        onChange={setValue}
        items={[
          {
            value: "positions",
            label: "Liquidity Positions",
            content: <Card>3 open positions</Card>,
          },
          {
            value: "history",
            label: "Swap History",
            content: <Card>8 completed swaps</Card>,
          },
          {
            value: "claims",
            label: "Pending Claims",
            content: <Card>No pending claims</Card>,
          },
        ]}
      />
    </div>
  );
}
`,"./examples/Tabs/05-Trade-activity.jsx":`import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Card, Table, Tabs } from "../../../src/index.tsx";

const trades = [
  {
    from: "SOL",
    to: "USDCx",
    price: "53.68",
    sol: "2",
    usdc: "107.36",
    time: "1m ago",
    mine: false,
  },
  {
    from: "USDCx",
    to: "SOL",
    price: "53.70",
    sol: "0.5",
    usdc: "26.85",
    time: "4m ago",
    mine: true,
  },
];

function TradeRows({ rows, personal = false }) {
  const columns = personal
    ? ["In", "Out", "Price", "Remaining", "Time"]
    : ["Price", "SOL", "USDCx", "Time"];
  return (
    <Table
      label="SOL / USDCx trades"
      className="whitespace-nowrap tabular-nums"
    >
      <thead>
        <tr>
          <th scope="col">Direction</th>
          {columns.map((label) => (
            <th key={label} scope="col" className="text-end">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(({ from, to, price, sol, usdc, time }) => (
          <tr key={time}>
            <th scope="row">
              <span className="inline-flex min-h-11 items-center gap-1.5 font-medium">
                {from}
                <ArrowRight
                  size={11}
                  aria-hidden="true"
                  className="text-sh-muted"
                />
                <span className="sr-only">to</span>
                {to}
              </span>
            </th>
            {personal && (
              <>
                <td className="text-end">
                  {from === "SOL" ? sol : usdc} {from}
                </td>
                <td className="text-end">
                  {to === "SOL" ? sol : usdc} {to}
                </td>
              </>
            )}
            <td className="text-end">
              {price} <span className="text-xs text-sh-muted">USDCx</span>
            </td>
            {personal ? (
              <td className="text-end text-sh-muted">—</td>
            ) : (
              <>
                <td className="text-end">{sol}</td>
                <td className="text-end">{usdc}</td>
              </>
            )}
            <td className="text-end">{time}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default function Example() {
  const [tab, setTab] = useState("all");
  return (
    <Card className="w-full min-w-0 overflow-hidden p-0 [&_[role=tabpanel]]:pt-0 [&_.sh-table-scroll]:rounded-none [&_.sh-table-scroll]:border-0">
      <Tabs
        label="Market activity"
        variant="underline"
        value={tab}
        onChange={setTab}
        items={[
          {
            value: "all",
            label: "Trade History",
            content: <TradeRows rows={trades} />,
          },
          {
            value: "mine",
            label: "Your Trades",
            content: (
              <TradeRows personal rows={trades.filter((row) => row.mine)} />
            ),
          },
        ]}
      />
    </Card>
  );
}
`,"./examples/Tabs.jsx":`import React, { useState } from "react";
import { Tabs } from "../../src/index.tsx";

export default function Example() {
  const [view, setView] = useState("chart");
  return (
    <Tabs
      label="Assets view"
      value={view}
      onChange={setView}
      items={[
        {
          value: "chart",
          label: "Chart",
          content: (
            <div className="flex items-center justify-center gap-4">
              <svg
                viewBox="0 0 40 40"
                className="size-20 -rotate-90"
                role="img"
                aria-label="60% ETH, 40% USDC"
              >
                <circle
                  cx="20"
                  cy="20"
                  r="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-sh-muted"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-sh-strong"
                  pathLength="100"
                  strokeDasharray="60 40"
                />
              </svg>
              <span className="tabular-nums">$2,500.00</span>
            </div>
          ),
        },
        {
          value: "list",
          label: "List",
          content: (
            <dl className="grid min-h-20 grid-cols-[1fr_auto] items-center text-sm tabular-nums">
              <dt>ETH</dt>
              <dd>$1,500.00</dd>
              <dt>USDC</dt>
              <dd>$1,000.00</dd>
            </dl>
          ),
        },
      ]}
    />
  );
}
`,"./examples/Text/01-Inline-note.jsx":`import React from "react";
import { Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Text as="p" className="max-w-xs">
      Withdrawal address{" "}
      <Text as="small" variant="note" muted>
        (different from your connected wallet)
      </Text>
    </Text>
  );
}
`,"./examples/Text/02-Label-and-caption.jsx":`import React from "react";
import { Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid gap-1">
      <Text variant="label">ETH / USDCx</Text>
      <Text variant="caption" muted>
        #43f2…9b88
      </Text>
    </div>
  );
}
`,"./examples/Text/03-Control-label.jsx":`import React from "react";
import { Checkbox, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Checkbox name="withdrawal">
      <Text variant="note" className="text-sh-label">
        I understand that withdrawals go to this address
      </Text>
    </Checkbox>
  );
}
`,"./examples/Text.jsx":`import React from "react";
import { Text } from "../../src/index.tsx";

export default function Example() {
  return (
    <Text as="p" className="max-w-sm text-sh-label">
      The signature is free and creates no transaction.
    </Text>
  );
}
`,"./examples/Theme/01-Side-by-side-palettes.jsx":`import React from "react";
import { Theme } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex w-full max-w-lg flex-wrap gap-3">
      {["dark", "light"].map((mode) => (
        <Theme
          key={mode}
          mode={mode}
          className="flex-1 basis-48 rounded-3xl border border-sh-edge p-5"
        >
          <strong className="text-lg capitalize">{mode}</strong>
          <div className="mt-4 flex gap-2" aria-hidden="true">
            <span className="h-12 flex-1 rounded-xl bg-sh-fill" />
            <span className="h-12 flex-1 rounded-xl bg-sh-line" />
            <span className="h-12 flex-1 rounded-xl bg-sh-primary" />
          </div>
        </Theme>
      ))}
    </div>
  );
}
`,"./examples/Theme/02-Nested-themes.jsx":`import React from "react";
import { Theme } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Theme
      mode="dark"
      className="w-full max-w-sm rounded-3xl border border-sh-edge p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <strong>Original swap</strong>
        <span className="text-sm text-sh-muted">10:25 UTC</span>
      </div>
      <Theme mode="light" className="rounded-2xl p-5">
        <dl className="grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums text-sh-muted [&>dd]:text-right [&>dd]:text-sh-strong">
          <dt>Sold</dt>
          <dd>1.25 ETH</dd>
          <dt>Bought</dt>
          <dd>2,500 USDC</dd>
          <dt>Confirmed</dt>
          <dd>1 min ago</dd>
        </dl>
      </Theme>
    </Theme>
  );
}
`,"./examples/Theme/03-System-preference.jsx":`import React, { useEffect, useState } from "react";
import { Theme } from "../../../src/index.tsx";

export default function Example() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setDark(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  return (
    <Theme
      mode={dark ? "dark" : "light"}
      className="rounded-3xl border border-sh-edge p-6"
    >
      <div className="text-sm text-sh-muted">System preference</div>
      <div className="mt-1 text-2xl font-medium" aria-live="polite">
        {dark ? "Dark" : "Light"} mode
      </div>
    </Theme>
  );
}
`,"./examples/Theme.jsx":`import React, { useState } from "react";
import { Theme, ThemeSwitch } from "../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme
      mode={mode}
      className="flex min-h-11 w-full max-w-xs items-center justify-between gap-3 rounded-3xl border border-sh-edge p-4"
    >
      <span className="text-sm font-medium">Appearance</span>
      <ThemeSwitch size="sm" mode={mode} onModeChange={setMode} />
    </Theme>
  );
}
`,"./examples/ThemeSwitch/01-Appearance-preference.jsx":`import React, { useState } from "react";
import { Theme, ThemeSwitch } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("light");
  return (
    <Theme mode={mode} className="w-full max-w-80 rounded-3xl p-4">
      <div className="flex min-h-11 items-center justify-between gap-3 text-sm font-medium">
        Appearance
        <ThemeSwitch size="sm" mode={mode} onModeChange={setMode} />
      </div>
    </Theme>
  );
}
`,"./examples/ThemeSwitch/02-Preview-and-reset.jsx":`import React, { useState } from "react";
import { Theme, ThemeSwitch, Button } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme mode={mode} className="w-full max-w-96 rounded-3xl px-4">
      <div className="flex min-h-16 flex-wrap items-center justify-end gap-2">
        <ThemeSwitch mode={mode} onModeChange={setMode} />
        <Button
          size="md"
          variant="secondary"
          disabled={mode === "dark"}
          onClick={() => setMode("dark")}
        >
          Reset
        </Button>
      </div>
    </Theme>
  );
}
`,"./examples/ThemeSwitch/03-Follow-system-preference.jsx":`import React, { useEffect, useState } from "react";
import { Theme, ThemeSwitch, Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const [system, setSystem] = useState("light");
  const [override, setOverride] = useState(null);
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setSystem(query.matches ? "dark" : "light");
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  const mode = override ?? system;
  return (
    <Theme
      mode={mode}
      className="grid justify-items-center gap-2 rounded-3xl p-4"
    >
      <ThemeSwitch mode={mode} onModeChange={setOverride} />
      <Checkbox
        checked={override === null}
        onChange={(event) => setOverride(event.target.checked ? null : mode)}
      >
        Use system theme
      </Checkbox>
    </Theme>
  );
}
`,"./examples/ThemeSwitch.jsx":`import React, { useState } from "react";
import { Theme, ThemeSwitch } from "../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme mode={mode} className="rounded-full">
      <ThemeSwitch mode={mode} onModeChange={setMode} />
    </Theme>
  );
}
`,"./examples/TimeAgo/01-Record-an-event.jsx":`import React, { useState } from "react";
import { TimeAgo, Button } from "../../../src/index.tsx";

export default function Example() {
  const [updated, setUpdated] = useState(() => Date.now() - 5 * 60_000);
  return (
    <div className="flex w-full max-w-sm flex-wrap items-center gap-3 rounded-2xl border border-sh-edge p-3">
      <div className="min-w-0 flex-1">
        <p className="text-sm text-sh-action">This browser</p>
        <p className="mt-1 text-xs text-sh-muted" aria-live="polite">
          Last refreshed <TimeAgo date={updated} />
        </p>
      </div>
      <Button
        size="sm"
        variant="secondary"
        onClick={() => setUpdated(Date.now())}
      >
        Refresh
      </Button>
    </div>
  );
}
`,"./examples/TimeAgo/02-Future-date.jsx":`import React, { useState } from "react";
import { TimeAgo } from "../../../src/index.tsx";

export default function Example() {
  const [start] = useState(() => Date.now() + 3 * 60 * 60_000);
  return (
    <span>
      Session expires <TimeAgo date={start} />
    </span>
  );
}
`,"./examples/TimeAgo/03-Choose-a-language.jsx":`import React, { useState } from "react";
import { TimeAgo, Select } from "../../../src/index.tsx";

export default function Example() {
  const [locale, setLocale] = useState("es");
  const [date] = useState(() => Date.now() - 35 * 60_000);
  return (
    <div className="grid w-full max-w-64 gap-3">
      <label>
        Language
        <Select
          value={locale}
          onChange={(event) => setLocale(event.target.value)}
        >
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="en">English</option>
        </Select>
      </label>
      <span lang={locale}>
        <TimeAgo date={date} locale={locale} />
      </span>
    </div>
  );
}
`,"./examples/TimeAgo/04-Activity-history.jsx":`import React, { useState } from "react";
import { TimeAgo, Tooltip } from "../../../src/index.tsx";

export default function Example() {
  const [now] = useState(() => Date.now());
  const events = [
    { name: "Collect", date: now - 600000 },
    { name: "Decrease", date: now - 7200000 },
    { name: "Increase", date: now - 172800000 },
  ];
  return (
    <ol className="grid w-full max-w-sm divide-y divide-sh-tint text-sm">
      {events.map(({ name, date }) => (
        <li
          key={name}
          className="flex min-h-14 flex-wrap items-center justify-between gap-2"
        >
          <span>{name}</span>
          <Tooltip
            label={new Date(date).toLocaleString("en-US", {
              dateStyle: "medium",
              timeStyle: "long",
            })}
          >
            <span
              tabIndex={0}
              className="cursor-help text-right text-sh-muted tabular-nums [&_time]:pointer-events-none"
            >
              <TimeAgo date={date} />
            </span>
          </Tooltip>
        </li>
      ))}
    </ol>
  );
}
`,"./examples/TimeAgo.jsx":`import React, { useState } from "react";
import { TimeAgo } from "../../src/index.tsx";

export default function Example() {
  const [trade] = useState(() => Date.now() - 60_000);
  return (
    <dl className="grid gap-1">
      <dt className="text-xs text-sh-muted">Last Trade</dt>
      <dd className="text-sm tabular-nums">
        <TimeAgo date={trade} />
      </dd>
    </dl>
  );
}
`,"./examples/Toast/01-Message-tones.jsx":`import React from "react";
import { Toast } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="grid gap-2">
      <Toast tone="success">Received 25 USDCx</Toast>
      <Toast tone="warning">Approve transaction in your wallet</Toast>
      <Toast tone="error">Transaction rejected</Toast>
    </div>
  );
}
`,"./examples/Toast/02-Undo-an-action.jsx":`import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [hidden, setHidden] = useState(false);
  return hidden ? (
    <Toast
      action={
        <button type="button" onClick={() => setHidden(false)}>
          Undo
        </button>
      }
    >
      Balance hidden
    </Toast>
  ) : (
    <Button onClick={() => setHidden(true)}>Hide balance</Button>
  );
}
`,"./examples/Toast/03-Stack-of-messages.jsx":`import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

const messages = [
  { text: "Swapping ETH → USDCx", tone: "progress" },
  { text: "Approve transaction in your wallet", tone: "warning" },
  { text: "Received 25 USDCx", tone: "success" },
];

export default function Example() {
  const [queue, setQueue] = useState(messages);
  return queue.length ? (
    <Toast.Stack>
      {queue.map(({ text, tone }) => (
        <Toast
          key={text}
          tone={tone}
          onDismiss={() =>
            setQueue((current) => current.filter((item) => item.text !== text))
          }
        >
          {text}
        </Toast>
      ))}
    </Toast.Stack>
  ) : (
    <Button onClick={() => setQueue(messages)}>Restore messages</Button>
  );
}
`,"./examples/Toast/04-Progress-and-success.jsx":`import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [stage, setStage] = useState("progress");
  const [details, setDetails] = useState(false);
  if (stage === "idle")
    return <Button onClick={() => setStage("progress")}>Start swap</Button>;
  const done = stage === "success";
  return (
    <div className="grid w-full justify-items-center gap-4">
      <Toast
        tone={stage}
        duration={done ? 5000 : undefined}
        onDismiss={() => {
          setStage("idle");
          setDetails(false);
        }}
        details={
          <button
            type="button"
            aria-expanded={details}
            onClick={() => setDetails(!details)}
          >
            Details
          </button>
        }
      >
        {done ? "Received 2,500 USDCx" : "Swapping ETH → USDCx"}
      </Toast>
      {details && <p>Sold 1.25 ETH</p>}
      {!done && (
        <Button variant="secondary" onClick={() => setStage("success")}>
          Simulate completion
        </Button>
      )}
    </div>
  );
}
`,"./examples/Toast/05-Retry-after-a-failure.jsx":`import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [stage, setStage] = useState("idle");
  const [details, setDetails] = useState(false);
  if (stage === "idle")
    return <Button onClick={() => setStage("error")}>Simulate failure</Button>;
  const failed = stage === "error";
  return (
    <div className="grid w-full gap-3">
      <Toast
        tone={stage}
        onDismiss={() => {
          setStage("idle");
          setDetails(false);
        }}
        action={
          failed ? (
            <button
              type="button"
              onClick={() => {
                setDetails(false);
                setStage("progress");
              }}
            >
              Retry
            </button>
          ) : null
        }
        details={
          <button
            type="button"
            aria-expanded={details}
            onClick={() => setDetails(!details)}
          >
            Details
          </button>
        }
      >
        {failed ? "Transaction rejected" : "Waiting for wallet approval"}
      </Toast>
      {details && (
        <p>
          {failed
            ? "Your wallet declined the request. No funds moved."
            : "Approve the transfer of 25 USDCx in your wallet."}
        </p>
      )}
    </div>
  );
}
`,"./examples/Toast/06-Review-a-claim.jsx":`import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [show, setShow] = useState(true);
  const [review, setReview] = useState(false);
  if (!show) return <Button onClick={() => setShow(true)}>Show notice</Button>;
  return (
    <div className="grid w-full gap-3">
      <Toast
        action={
          <button
            type="button"
            aria-expanded={review}
            onClick={() => setReview(!review)}
          >
            {review ? "Hide" : "Review"}
          </button>
        }
        onDismiss={() => {
          setReview(false);
          setShow(false);
        }}
      >
        Ready to claim 25 USDCx
      </Toast>
      {review && <p>Swap output: 25 USDCx</p>}
    </div>
  );
}
`,"./examples/Toast/07-Unknown-outcome.jsx":`import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [show, setShow] = useState(true);
  const [details, setDetails] = useState(false);
  if (!show) return <Button onClick={() => setShow(true)}>Show notice</Button>;
  return (
    <div className="grid w-full gap-3">
      <Toast
        tone="warning"
        details={
          <button
            type="button"
            aria-expanded={details}
            onClick={() => setDetails(!details)}
          >
            Details
          </button>
        }
        onDismiss={() => {
          setShow(false);
          setDetails(false);
        }}
      >
        Transfer status unknown. Check your wallet activity before you try
        again.
      </Toast>
      {details && (
        <p>The last update came before the network confirmed the transfer.</p>
      )}
    </div>
  );
}
`,"./examples/Toast/08-Transaction-status.jsx":`import React, { useState } from "react";
import { Button, Dialog, StepList, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [visible, setVisible] = useState(true);
  const [open, setOpen] = useState(false);
  if (!visible)
    return <Button onClick={() => setVisible(true)}>Show transaction</Button>;
  return (
    <>
      <Toast
        tone="progress"
        onDismiss={() => setVisible(false)}
        details={
          <button type="button" onClick={() => setOpen(true)}>
            Details
          </button>
        }
      >
        Sending 25 USDC
      </Toast>
      <Dialog
        title="Transfer of 25 USDC"
        open={open}
        onOpenChange={setOpen}
        variant="sheet"
      >
        <Dialog.Body>
          <StepList
            steps={[
              { label: "Wallet approval", status: "complete" },
              {
                label: "Network confirmation",
                status: "current",
                detail: "You can close this window and check back later.",
              },
            ]}
          />
        </Dialog.Body>
      </Dialog>
    </>
  );
}
`,"./examples/Toast.jsx":`import React, { useState } from "react";
import { Toast, Button } from "../../src/index.tsx";
export default function Example() {
  const [show, setShow] = useState(true);
  return show ? (
    <Toast tone="success" onDismiss={() => setShow(false)}>
      Received 25 USDCx
    </Toast>
  ) : (
    <Button onClick={() => setShow(true)}>Show message</Button>
  );
}
`,"./examples/Tooltip/01-Help-icon.jsx":`import { Info } from "lucide-react";
import React from "react";
import { Tooltip } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex items-center gap-2">
      Network fee
      <Tooltip label={"The network charges this fee to process a transfer."}>
        <button
          type="button"
          className="sh-info"
          aria-label={"About network fees"}
        >
          <Info size={11} aria-hidden="true" />
        </button>
      </Tooltip>
    </div>
  );
}
`,"./examples/Tooltip/02-Full-precision.jsx":`import React from "react";
import { Tooltip, formatUnits } from "../../../src/index.tsx";
export default function Example() {
  const exact = formatUnits(123456789n, 8);
  return (
    <Tooltip label={exact + " BTC"}>
      <button
        type="button"
        className="cursor-help tabular-nums text-sh-muted hover:text-sh-strong"
      >
        ≈ 1.23 BTC
      </button>
    </Tooltip>
  );
}
`,"./examples/Tooltip/03-Related-terms.jsx":`import { Info } from "lucide-react";
import React from "react";
import { Tooltip } from "../../../src/index.tsx";

export default function Example() {
  return (
    <dl className="flex flex-wrap gap-6">
      {[
        [
          "Position Value",
          "$1,250.50",
          "The value of your positions at current pool prices.",
        ],
        [
          "Position Funds",
          "$32.15",
          "The amount you can collect from your positions.",
        ],
      ].map(([name, amount, help]) => (
        <div key={name}>
          <dt className="flex items-center gap-1 text-xs text-sh-muted">
            {name}
            <Tooltip label={help}>
              <button
                type="button"
                className="sh-info"
                aria-label={"About " + name}
              >
                <Info size={11} aria-hidden="true" />
              </button>
            </Tooltip>
          </dt>
          <dd className="text-xl font-medium tabular-nums">{amount}</dd>
        </div>
      ))}
    </dl>
  );
}
`,"./examples/Tooltip/04-Fee-tier.jsx":`import React from "react";
import { Tooltip } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex items-center gap-2">
      ETH / USDCx
      <Tooltip
        label={
          <>
            <span className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 tabular-nums">
              <span>LP Fee</span>
              <span>0.04%</span>
              <span>Protocol Fee</span>
              <span>0.01%</span>
              <span className="text-sh-text">Effective Fee</span>
              <span>0.05%</span>
            </span>
            <span className="mt-3 block border-t border-sh-tint pt-2 text-sh-label">
              Both fees apply to the swap amount.
            </span>
          </>
        }
      >
        <button
          type="button"
          className="cursor-help rounded-full border border-sh-tint bg-sh-edge px-2 py-1 text-xs text-sh-action"
        >
          0.05%
        </button>
      </Tooltip>
    </div>
  );
}
`,"./examples/Tooltip/05-Button-action.jsx":`import React, { useState } from "react";
import { ArrowDownUp } from "lucide-react";
import { IconButton, Tooltip } from "../../../src/index.tsx";

export default function Example() {
  const [reversed, setReversed] = useState(false);
  return (
    <div className="flex items-center gap-3">
      <span>{reversed ? "USDC" : "ETH"}</span>
      <Tooltip label="Reverse the pair">
        <IconButton
          aria-label="Reverse direction"
          variant="secondary"
          onClick={() => setReversed((value) => !value)}
        >
          <ArrowDownUp size={16} aria-hidden="true" />
        </IconButton>
      </Tooltip>
      <span>{reversed ? "ETH" : "USDC"}</span>
    </div>
  );
}
`,"./examples/Tooltip.jsx":`import React from "react";
import { Button, Tooltip } from "../../src/index.tsx";
export default function Example() {
  return (
    <Tooltip label="The total before fees.">
      <Button variant="secondary">Gross amount</Button>
    </Tooltip>
  );
}
`,"./examples/ValueChange/01-Exact-amount.jsx":`import React, { useState } from "react";
import { Button, ValueChange, formatUnits } from "../../../src/index.tsx";

export default function Example() {
  const [units, setUnits] = useState(1000000000000000000n);
  return (
    <div className="grid justify-items-center gap-3">
      <span className="text-sm text-sh-muted">Amount received</span>
      <ValueChange value={units}>{formatUnits(units, 18)} ETH</ValueChange>
      <Button onClick={() => setUnits(units + 1n)}>Add one base unit</Button>
    </div>
  );
}
`,"./examples/ValueChange/02-Missing-data.jsx":`import React, { useState } from "react";
import { Button, Skeleton, ValueChange } from "../../../src/index.tsx";

export default function Example() {
  const [price, setPrice] = useState(null);
  return (
    <div className="grid justify-items-start gap-3">
      <p className="text-sm text-sh-muted">1 ETH =</p>
      <output className="flex min-h-10 items-center gap-2 text-[28px] font-medium tabular-nums">
        {price === null ? (
          <span role="status" aria-label="Loading price">
            <Skeleton className="block h-7 w-28 rounded-sm" />
          </span>
        ) : (
          <ValueChange value={price}>
            {price.toLocaleString("en-US")}
          </ValueChange>
        )}
        <span className="text-lg text-sh-label">USDCx</span>
      </output>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => setPrice(null)}>
          Clear
        </Button>
        <Button onClick={() => setPrice(price === null ? 2500 : price + 1)}>
          Update
        </Button>
      </div>
    </div>
  );
}
`,"./examples/ValueChange/03-Independent-values.jsx":`import React, { useState } from "react";
import { Button, Stats, ValueChange } from "../../../src/index.tsx";

export default function Example() {
  const [price, setPrice] = useState(53.6833);
  const [volume, setVolume] = useState(104250);
  return (
    <div className="grid w-full justify-items-center gap-4">
      <Stats>
        <Stats.Item
          label="Price"
          value={<ValueChange value={price}>{price.toFixed(4)}</ValueChange>}
        />
        <Stats.Item
          label="24h Volume"
          value={
            <ValueChange value={volume}>
              \${volume.toLocaleString("en-US")}
            </ValueChange>
          }
        />
      </Stats>
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          variant="secondary"
          onClick={() => setPrice(price === 53.6833 ? 53.2511 : 53.6833)}
        >
          Update price
        </Button>
        <Button variant="secondary" onClick={() => setVolume(volume + 125)}>
          Update volume
        </Button>
      </div>
    </div>
  );
}
`,"./examples/ValueChange.jsx":`import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { IconButton, ValueChange } from "../../src/index.tsx";

export default function Example() {
  const [price, setPrice] = useState(25);
  return (
    <div className="flex w-full max-w-sm flex-wrap items-center justify-between gap-3">
      <div>
        <p className="text-sm text-sh-muted">1 SOL =</p>
        <div className="mt-1 flex min-h-10 items-baseline gap-2 tabular-nums">
          <output className="text-[28px] font-medium">
            <ValueChange value={price} />
          </output>
          <span className="text-lg text-sh-label">USDCx</span>
        </div>
      </div>
      <div className="flex gap-2">
        <IconButton
          aria-label="Decrease"
          variant="secondary"
          disabled={price === 1}
          onClick={() => setPrice(price - 1)}
        >
          <Minus size={16} />
        </IconButton>
        <IconButton
          aria-label="Increase"
          variant="secondary"
          onClick={() => setPrice(price + 1)}
        >
          <Plus size={16} />
        </IconButton>
      </div>
    </div>
  );
}
`,"./examples/formatUnits/01-Exact-base-units.jsx":`import React from "react";
import { formatUnits } from "../../../src/format.ts";

export default function Example() {
  const amounts = [1000000000000000001n, 1n, 0n, -1n, null];
  return (
    <dl className="grid w-full max-w-lg divide-y divide-sh-tint text-sm tabular-nums">
      {amounts.map((raw) => (
        <div
          key={raw?.toString() ?? "missing"}
          className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3"
        >
          <dt className="text-sh-muted">
            {raw === null ? "Unavailable" : raw.toString() + " wei"}
          </dt>
          <dd>
            {formatUnits(raw, 18)}
            {raw !== null && " ETH"}
          </dd>
        </div>
      ))}
    </dl>
  );
}
`,"./examples/formatUnits.jsx":`import React, { useState } from "react";
import { Shield } from "lucide-react";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { AmountBalance, AmountInput, AssetIcon } from "../../src/index.tsx";
import { formatUnits } from "../../src/format.ts";

export default function Example() {
  const [amount, setAmount] = useState("");
  const decimals = 6;
  const balance = formatUnits(1250000n, decimals);
  return (
    <div className="w-full max-w-96">
      <AmountInput
        variant="fixed"
        label="Amount"
        asset="USDC"
        icon={<AssetIcon symbol="USDC" src={usdc} size="sm" />}
        precision={decimals}
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        balance={
          <AmountBalance
            icon={<Shield size={10} aria-hidden="true" />}
            aria-label="Use maximum USDC balance"
            tooltip="Private balance"
            onClick={() => setAmount(balance)}
          >
            {balance}
          </AmountBalance>
        }
      />
    </div>
  );
}
`,"./examples/shortenAddress/01-Copy-the-full-address.jsx":`import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { shortenAddress } from "../../../src/index.tsx";

export default function Example() {
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  const [status, setStatus] = useState("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  const Icon = status === "copied" ? Check : Copy;
  return (
    <div className="grid w-full max-w-72 gap-2">
      <button
        type="button"
        onClick={copy}
        aria-label={
          status === "copied" ? "Wallet address copied" : "Copy wallet address"
        }
        className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-sh-edge bg-sh-panel px-3 text-sm text-sh-action transition-colors hover:border-sh-tint hover:bg-sh-edge"
      >
        <bdi className="font-mono" title={address}>
          {shortenAddress(address, 10, 8)}
        </bdi>
        <Icon size={12} aria-hidden="true" />
      </button>
      {status === "manual" && (
        <label className="grid gap-2 text-sm text-sh-muted">
          Copy the selected address manually.
          <input
            readOnly
            autoFocus
            value={address}
            onFocus={(event) => event.target.select()}
            className="min-w-0 font-mono text-sh-strong"
          />
        </label>
      )}
    </div>
  );
}
`,"./examples/shortenAddress.jsx":`import React from "react";
import { Wallet } from "lucide-react";
import { shortenAddress } from "../../src/format.ts";

export default function Example() {
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <span className="inline-flex min-h-8 items-center gap-1.5 rounded-xl border border-sh-tint bg-sh-edge px-2.5 text-xs text-sh-action">
      <Wallet size={18} aria-hidden="true" />
      Wallet · <bdi title={address}>{shortenAddress(address, 8, 4)}</bdi>
    </span>
  );
}
`}),Sc=[{name:`Theme`,group:`Foundations`,description:`Set light or dark colors for a section of the page.`,element:`div`,props:[[`mode`,`"light" | "dark"`,`"dark"`,`Sets the palette for this section and its controls.`]],tip:`Import the stylesheet once. Place a Theme around the controls that share a palette.`,keywords:`color mode css variables tokens provider`},{name:`Button`,group:`Actions`,description:`Give the main action more emphasis than secondary actions.`,element:`button`,props:yc,tip:`Set type="submit" explicitly when the button submits a form.`,keywords:`primary secondary ghost submit disabled`},{name:`IconButton`,group:`Actions`,description:`Use a single icon for a familiar action.`,element:`button`,props:[[`aria-label`,`string`,`Required`,`Gives the icon an accessible name.`],...yc],tip:`Keep the name stable for a toggle. Use aria-pressed to announce the state.`,keywords:`icon action reverse direction zoom chart toggle`},{name:`AssetButton`,group:`Actions`,description:`Choose an asset directly or open a picker to search a longer list.`,element:`button`,props:[[`icon`,`ReactNode`,`—`,`Displays artwork before the symbol and applies the selected style. Omit it for the empty state.`],[`showChevron`,`boolean`,`true`,`Show the arrow when this button opens a picker. Hide it for direct actions.`],vc],tip:`Pass the full symbol as children. Use aria-pressed for a direct choice and aria-haspopup for a dialog.`,keywords:`token picker select trigger currency symbol`},{name:`Input`,group:`Inputs`,description:`Collect text with a standard HTML input.`,element:`input`,props:[],tip:`Keep the label visible. Set aria-invalid to true to show the error border.`,keywords:`text field search form invalid`},{name:`AmountInput`,group:`Inputs`,description:`Enter amounts with an asset selector, a fixed asset, a centered ticker or a right-aligned total.`,element:`input`,props:[[`variant`,`"default" | "output" | "fixed" | "centered" | "total"`,`"default"`,`Choose the layout. An output stays editable unless you set readOnly.`],[`label`,`string`,`Required`,`Names the field. The fixed layout shows the asset as its visible label.`],[`icon`,`ReactNode`,`—`,`Artwork beside a fixed asset or a total.`],[`balance`,`ReactNode`,`—`,`Balance or maximum action below the amount or above a fixed field.`],[`balanceHint`,`ReactNode`,`—`,`Additional text below the balance in the default and output layouts.`],[`precision`,`number`,`—`,`Restrict entry to a decimal with this many fractional digits. Zero permits integers only.`],[`groupDigits`,`boolean`,`false`,`Show comma separators between thousands while the field has no focus. The form submits the ungrouped text.`],[`presets`,`ReactNode`,`—`,`Percentage actions for a centered amount or total.`],[`active`,`boolean`,`true`,`Reveal the presets. Hidden actions cannot receive focus.`],[`tone`,`"default" | "success" | "error"`,`"default"`,`Set the value color for a centered amount or total.`],[`asset`,`ReactNode`,`Required`,`The symbol or selector beside the amount.`],[`hint`,`ReactNode`,`—`,`Describes the amount below the field and to assistive technology.`],[`value`,`string`,`—`,`Controls the decimal text. Preserve partial values while the user types.`],[`defaultValue`,`string`,`—`,`Sets the initial text for an uncontrolled field.`],[`id`,`string`,`Generated ID`,`Connects the input to its visible label.`],[`placeholder`,`string`,`"0" or "0.00"`,`Centered amounts and totals use two decimal places.`]],parts:[{name:`AmountPair`,element:`div`,description:`Join two fields with a divider or a reverse action.`,props:[[`join`,`"reverse" | "plus"`,`Required`,`Choose a reverse button or a plus sign.`],[`children`,`ReactNode`,`Required`,`The two amount fields.`],[`onReverse`,`() => void`,`For reverse`,`Swap the two values in your own state.`],[`reverseLabel`,`string`,`"Reverse amounts"`,`Accessible name of the reverse button.`]]},{name:`AmountBalance`,element:`span or button`,description:`Show the balance as text or let the user apply it.`,props:[[`icon`,`ReactNode`,`—`,`Optional icon before the balance.`],[`tooltip`,`ReactNode`,`—`,`More information on hover or focus.`],[`children`,`ReactNode`,`Required`,`The balance to display.`],[`onClick`,`MouseEventHandler`,`—`,`Provide a handler to make the balance a button.`]]},{name:`AmountPresets`,element:`div`,description:`Offer four equal percentage buttons.`,props:[[`onSelect`,`(percent: number) => void`,`Required`,`Receives 25, 50, 75 or 100.`],[`disabled`,`boolean`,`false`,`Disable all four buttons.`]]}],tip:`The field uses a text input with a decimal keyboard. The example uses cryptocurrency-icons for artwork. Keep partial decimals as text. Validate precision and limits before you accept the value.`,keywords:`token balance currency quantity number numeric decimal field fixed centered total pair swap deposit trade`},{name:`RadioGroup`,group:`Inputs`,description:`Select one form value. Use Tabs when each option opens a separate panel.`,element:`div`,props:[[`label`,`string`,`Required`,`Gives the radio group an accessible name.`],[`options`,`readonly { value: string; label: string; disabled?: boolean }[]`,`Required`,`Provide a unique value for each option.`],[`value`,`string`,`Required`,`Selects the option with this value.`],[`onChange`,`(value: string) => void`,`Required`,`Receives the selected value.`],[`disabled`,`boolean`,`false`,`Disables all options.`],[`name`,`string`,`Generated ID`,`Groups the radio inputs and sets the field name.`]],tip:`Use the arrow keys to change the selection after the group receives focus.`,keywords:`radio group toggle choice switch range segmented control`},...tc,{name:`Badge`,group:`Display`,description:`Pair a short status label with a color.`,element:`span`,props:[[`tone`,`"neutral" | "success" | "warning" | "error"`,`"neutral"`,`Sets the color of the status label.`]],tip:`Use text that conveys the status without color.`,keywords:`status chip pill tag success warning error`},{name:`Skeleton`,group:`Display`,description:`Reserve space for content while the first result loads.`,element:`div`,props:[],tip:`The placeholder stays hidden from assistive technology. Announce progress once on a parent element. Keep existing data visible during a refresh.`,keywords:`loading shimmer placeholder pulse`},{name:`formatUnits`,group:`Utilities`,description:`Convert integer base units to an exact decimal string.`,props:[[`value`,`bigint | null | undefined`,`Integer base units. Missing values return an em dash.`],[`decimals`,`number`,`Integer from 0 through 255.`],[`returns`,`string`,`Exact decimal text without redundant fractional zeros.`]],tip:`Pass the asset precision from a trusted source. Keep the amount as a bigint.`,keywords:`number amount precision bigint decimals token`},{name:`shortenAddress`,group:`Utilities`,description:`Keep both ends of a long identifier visible.`,props:[[`address`,`string`,`Full address or identifier.`],[`head`,`number`,`Positive integer. Defaults to 6.`],[`tail`,`number`,`Positive integer. Defaults to 4.`],[`returns`,`string`,`Uses a middle ellipsis only if it saves space.`]],tip:`Use the original address for copy actions and identity checks.`,keywords:`wallet hash ellipsis truncate identifier`},...oc,...ac,...ec,{name:`ValueChange`,group:`Data display`,element:`span`,description:`Highlight increases and decreases without delaying the new value.`,props:[[`value`,`number | bigint | null | undefined`,`Required`,`The number to compare. Missing values show an em dash and reset the comparison.`],[`children`,`ReactNode`,`String(value)`,`Display a formatted version of the value.`]],keywords:`price update change flash movement highlight animation increase decrease`,tip:`Set a React key when the identity of the item changes. Include a sign or a label when the direction matters.`},...sc,...lc,...fc,...mc,..._c].map(e=>{function t(e){let t=xc[e];if(t.includes(`TokenPicker.jsx`)){let[e,n]=Es.split(`const pickerAssets`);t=t.replace(/import { TokenPicker } from "(?:\.\.\/)+TokenPicker\.jsx";/,e.replace(`import React from "react";`,``).trim()),t+=`
const pickerAssets`+n.replace(`export function TokenPicker`,`function TokenPicker`)}return{Example:bc[e],code:t.replace(/(?:\.\.\/)+src\/(index\.tsx|format\.ts)/g,(e,t)=>t===`format.ts`?`hush-ui/format`:`hush-ui`)}}let n=Object.keys(bc).filter(t=>t.startsWith(`./examples/`+e.name+`/`)).sort().map(e=>{let n=e.split(`/`).pop().replace(/^\d+-/,``).replace(/\.jsx$/,``);return{id:n.toLowerCase(),title:n.replaceAll(`-`,` `),...t(e)}});return{...e,...t(`./examples/`+e.name+`.jsx`),variations:n}}),Cc=`modulepreload`,wc=function(e,t){return new URL(e,t).href},Tc={},Ec={},el=function(e){return e.pathname.endsWith(`.css`)},tl=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},nl=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=wc(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=el(i);return tl(Tc,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?Ec[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:Cc,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete Ec[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(Ec[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},rl=C.lazy(()=>nl(()=>import(`./source-hUMr3MjH.js`),[],import.meta.url)),il=[`Actions`,`Inputs`,`Display`,`Typography`,`Data display`,`Navigation`,`Overlays`,`Feedback`,`Foundations`,`Utilities`].filter(e=>Sc.some(t=>t.group===e)),al=il.flatMap(e=>Sc.filter(t=>t.group===e)),ol=`https://github.com/DannyDelott/hush-ui`,sl=e=>e[0].toLowerCase()===e[0]?e:e.replace(/([a-z])([A-Z])/g,`$1 $2`),cl=(e,t)=>[e.name,sl(e.name),e.group,e.keywords,...(e.parts??[]).flatMap(e=>[e.name,e.name.replace(`.`,``)]),e.description,...e.variations.map(e=>e.title)].join(` `).toLowerCase().includes(t.trim().toLowerCase()),ll=()=>{let e=location.hash.slice(1).split(`/`)[0];return e===`EmptyState`?`NonIdealState`:e===`SegmentedControl`?`RadioGroup`:e||`components`};function ul({text:e}){let[t,n]=C.useState(`Copy`);return k.jsxs(`button`,{className:`tool`,onClick:async()=>{try{await navigator.clipboard.writeText(e),n(`Copied`)}catch{n(`Select code to copy`)}setTimeout(()=>n(`Copy`),1800)},children:[t===`Copied`?k.jsx(we,{}):k.jsx(vt,{}),k.jsx(`span`,{"aria-live":`polite`,children:t})]})}function dl({text:e,lang:t}){return k.jsx(C.Suspense,{fallback:k.jsx(`div`,{className:`source`,children:k.jsx(`pre`,{children:e})}),children:k.jsx(rl,{text:e,lang:t})})}function fl({text:e,lang:t}){return k.jsxs(`div`,{className:`frame`,children:[k.jsxs(`div`,{className:`tools`,children:[k.jsx(`b`,{children:t||`JSX`}),k.jsx(ul,{text:e})]}),k.jsx(dl,{text:e,lang:t})]})}function pl(){return k.jsxs(k.Fragment,{children:[k.jsx(`h1`,{children:`Installation`}),k.jsx(`p`,{className:`lead`,children:`Use Hush UI with React 18.2 or 19 and Tailwind CSS 4.`}),k.jsx(`h2`,{children:`Install the package`}),k.jsx(`p`,{children:`Install the tagged release from GitHub. The package includes TypeScript declarations and a single stylesheet.`}),k.jsx(fl,{lang:`shell`,text:`npm install tailwindcss@^4 github:DannyDelott/hush-ui#v0.5.0`}),k.jsx(`h2`,{children:`Set the theme`}),k.jsx(`p`,{children:`Add both imports to the CSS file that Tailwind processes. Wrap your controls in a Theme.`}),k.jsx(fl,{lang:`css`,text:`@import "tailwindcss";
@import "hush-ui/style.css";`}),k.jsx(fl,{text:`import { Theme, Button } from "hush-ui";

export default function App() {
  return (
    <Theme mode="light">
      <Button onClick={() => alert("Saved")}>Save</Button>
    </Theme>
  );
}`}),k.jsx(`h2`,{children:`Choose fonts`}),k.jsxs(`p`,{children:[`Set `,k.jsx(`code`,{children:`--sh-font`}),` and `,k.jsx(`code`,{children:`--sh-mono`}),` on your theme to use your own fonts. These docs use Inter. The package includes no font files.`]}),k.jsx(fl,{lang:`css`,text:`.sh-theme {
  --sh-font: "Inter", sans-serif;
  --sh-mono: ui-monospace, monospace;
}`}),k.jsxs(`p`,{children:[`See `,k.jsx(`a`,{href:`#Heading`,children:`Heading`}),`, `,k.jsx(`a`,{href:`#Text`,children:`Text`}),` and`,` `,k.jsx(`a`,{href:`#DataText`,children:`Data Text`}),` for the type scale.`]})]})}function ml({entry:e}){let{Example:t,code:n}=e,[r,i]=C.useState(!1),[a,o]=C.useState(0);return k.jsxs(`div`,{className:`frame`,children:[k.jsxs(`div`,{className:`tools`,children:[k.jsx(`div`,{children:[`Preview`,`Code`].map((e,t)=>k.jsxs(`button`,{className:`tool`,"aria-pressed":r===!!t,onClick:()=>i(!!t),children:[t?k.jsx(gt,{}):k.jsx(St,{}),e]},e))}),k.jsxs(`div`,{children:[!r&&k.jsx(`button`,{className:`tool`,"aria-label":`Reset example`,title:`Reset example`,onClick:()=>o(a+1),children:k.jsx(En,{})}),k.jsx(ul,{text:n})]})]}),k.jsx(`div`,{hidden:r,children:k.jsx(`div`,{className:`stage dots`,children:k.jsx(t,{},a)})}),r&&k.jsx(dl,{text:n})]})}function hl({entry:e,utility:t=!1,part:n=!1}){return k.jsxs(k.Fragment,{children:[n&&k.jsxs(k.Fragment,{children:[k.jsx(`h3`,{className:`mt-7 mb-2 text-lg font-semibold`,children:k.jsx(`code`,{children:e.name})}),k.jsx(`p`,{children:e.description})]}),e.element&&k.jsxs(`p`,{className:`element`,children:[`Renders`,` `,e.name===`RadioGroup`?`a group of radio inputs inside `:e.name===`AmountInput`?`a labelled `:``,k.jsxs(`code`,{children:[`<`,e.element,`>`]}),`.`,e.props.length===0&&!n&&` This component has no custom props.`]}),e.props.length>0&&k.jsx(`div`,{className:`scroll`,children:k.jsxs(`table`,{children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[k.jsx(`th`,{children:t?`Name`:`Prop`}),k.jsx(`th`,{children:`Type`}),k.jsx(`th`,{children:t?`Description`:`Default`})]})}),k.jsx(`tbody`,{children:e.props.map(([e,n,r,i])=>k.jsxs(`tr`,{children:[k.jsx(`td`,{children:i?k.jsxs(`div`,{className:`prop-name`,children:[k.jsx(`code`,{children:e}),r===`Required`&&k.jsx(`small`,{children:`Required`}),k.jsx(vi,{label:i,children:k.jsx(`button`,{type:`button`,className:`sh-info`,"aria-label":`About `+e,children:k.jsx(tn,{size:11,"aria-hidden":`true`})})})]}):k.jsx(`code`,{children:e})}),k.jsx(`td`,{children:k.jsx(`code`,{children:n})}),k.jsx(`td`,{children:t?r:k.jsxs(k.Fragment,{children:[k.jsx(`span`,{className:`mobile-default`,children:`Default `}),k.jsx(`code`,{children:r===`Required`?`—`:r})]})})]},e))})]})})]})}function gl({entry:e}){let t=al.indexOf(e),n=e.group===`Utilities`;return k.jsxs(k.Fragment,{children:[k.jsxs(`div`,{className:`crumb`,children:[k.jsx(`a`,{href:`#components`,children:`Components`}),k.jsx(tt,{}),e.group]}),k.jsx(`h1`,{children:sl(e.name)}),k.jsx(`p`,{className:`lead`,children:e.description}),e.variations.length>0&&k.jsxs(`div`,{className:`jump-links`,"aria-label":`On this page`,children:[e.name===`AssetButton`&&k.jsx(`a`,{href:`#AssetButton/without-a-picker`,children:`Without a picker`}),k.jsx(`a`,{href:`#`+e.name+`/api-reference`,children:n?`Parameters`:`API Reference`}),e.variations.map(t=>k.jsx(`a`,{href:`#`+e.name+`/`+t.id,children:t.title},t.id))]}),k.jsxs(`section`,{"aria-label":`Basic example`,id:e.name===`AssetButton`?`AssetButton/without-a-picker`:void 0,children:[e.name===`AssetButton`&&k.jsx(`h2`,{children:`Without a picker`}),k.jsx(ml,{entry:e})]}),[e,...e.variations].some(e=>e.code.includes(`cryptocurrency-icons/`))&&k.jsxs(`p`,{children:[`Install the example icons with`,` `,k.jsx(`code`,{children:`npm install cryptocurrency-icons`}),`.`]}),[e,...e.variations].some(e=>e.code.includes(`lucide-react`))&&k.jsxs(`p`,{children:[`Install the example icons with `,k.jsx(`code`,{children:`npm install lucide-react`}),`.`]}),k.jsx(`h2`,{id:e.name+`/api-reference`,children:n?`Parameters`:`API Reference`}),k.jsx(hl,{entry:e,utility:n}),e.parts?.map(e=>k.jsx(hl,{entry:e,part:!0},e.name)),e.variations.length>0&&k.jsxs(k.Fragment,{children:[k.jsx(`h2`,{children:`Examples`}),e.variations.map(t=>k.jsxs(`section`,{className:`variation`,id:e.name+`/`+t.id,"aria-label":t.title,children:[k.jsx(`h3`,{children:k.jsx(`a`,{href:`#`+e.name+`/`+t.id,children:t.title})}),k.jsx(ml,{entry:t})]},t.id))]}),k.jsx(`h2`,{children:`Usage`}),k.jsx(`p`,{children:e.tip}),e.group!==`Utilities`&&k.jsxs(`p`,{children:[`See `,k.jsx(`a`,{href:`#install`,children:`Installation`}),` for the stylesheet and theme setup.`]}),k.jsx(`footer`,{className:`page-links`,children:[-1,1].map(e=>{let n=al[t+e];return n?k.jsxs(`a`,{href:`#`+n.name,children:[e<0&&k.jsx(fe,{}),sl(n.name),e>0&&k.jsx(me,{})]},e):k.jsx(`span`,{},e)})})]})}function _l({name:e}){switch(e){case`Button`:return k.jsxs(k.Fragment,{children:[k.jsxs(j,{children:[`Continue `,k.jsx(me,{size:15})]}),k.jsx(j,{variant:`secondary`,children:`Back`})]});case`IconButton`:return k.jsx(k.Fragment,{children:[Sn,Et,lr].map((e,t)=>k.jsx(ii,{"aria-label":`Example`,variant:t?`secondary`:`primary`,children:k.jsx(e,{size:18})},t))});case`AssetButton`:return k.jsx(li,{icon:k.jsx(`img`,{src:L,alt:``}),children:`USDC`});case`Input`:return k.jsx(oi,{readOnly:!0,placeholder:`Search assets`,className:`max-w-[190px]`});case`PageHeader`:return k.jsx(aa,{title:`Assets`});case`AmountInput`:return k.jsx(`div`,{className:`w-[244px] shrink-0 scale-[.84]`,children:k.jsx(uo,{label:`Amount`,readOnly:!0,defaultValue:`2.50`,asset:k.jsx(li,{icon:k.jsx(`img`,{src:R,alt:``}),children:`ETH`}),hint:`$5,000.00`})});case`RadioGroup`:return k.jsx(si,{label:`Interval`,options:[`Day`,`Week`,`Month`].map(e=>({label:e,value:e})),value:`Week`,onChange:()=>{}});case`Table`:case`SortHeader`:return k.jsx(`div`,{className:`w-full px-4`,children:k.jsxs(fi,{compact:!0,label:`Balances`,children:[k.jsx(`thead`,{children:k.jsxs(`tr`,{children:[e===`Table`?k.jsx(`th`,{scope:`col`,children:`Asset`}):k.jsx(pi,{direction:`ascending`,onSort:()=>{},children:`Asset`}),k.jsx(`th`,{scope:`col`,className:`text-end`,children:`Balance`})]})}),k.jsxs(`tbody`,{children:[k.jsxs(`tr`,{children:[k.jsx(`td`,{children:`BTC`}),k.jsx(`td`,{className:`text-end`,children:`0.014`})]}),k.jsxs(`tr`,{children:[k.jsx(`td`,{children:`ETH`}),k.jsx(`td`,{className:`text-end`,children:`2.75`})]})]})]})});case`NonIdealState`:return k.jsx(Ca,{variant:`compact`,title:`No results`,description:`Try a different search.`});case`Stats`:return k.jsx(`div`,{className:`w-full px-4`,children:k.jsxs(I,{variant:`compact`,children:[k.jsx(I.Item,{label:`Balance`,value:`$8.67`,tone:`success`}),k.jsx(I.Item,{label:`Accounts`,value:`1`})]})});case`Card`:return k.jsxs(F,{className:`w-[174px] p-4.5`,children:[k.jsx(`small`,{children:`Balance`}),k.jsx(`div`,{className:`text-[22px] font-semibold`,children:`1,024.00`})]});case`Badge`:return k.jsxs(k.Fragment,{children:[k.jsx(ai,{tone:`success`,children:`Active`}),k.jsx(ai,{tone:`warning`,children:`Pending`})]});case`Skeleton`:return k.jsxs(`div`,{className:`grid w-[164px] gap-2.5`,children:[k.jsx(ci,{className:`w-1/2`}),k.jsx(ci,{}),k.jsx(ci,{className:`w-4/5`})]});case`Theme`:return k.jsx(k.Fragment,{children:[`light`,`dark`].map(e=>k.jsx(A,{mode:e,className:`rounded-2xl border border-[var(--sh-edge)] px-5.5 py-4 text-[28px]`,children:`Aa`},e))});case`formatUnits`:case`shortenAddress`:return k.jsx(`code`,{children:e===`formatUnits`?`1234500n → 1.2345`:`0x1234…cdef`});default:{let t=al.find(t=>t.name===e).Example;return k.jsx(`div`,{className:`flex w-full min-w-0 items-center justify-center px-4`,children:k.jsx(t,{})})}}}function vl(){let[e,t]=C.useState(`All`);return k.jsxs(k.Fragment,{children:[k.jsx(`h1`,{children:`Components`}),k.jsx(`p`,{className:`lead`,children:`Explore the controls and utilities. Select one to try it and copy the code.`}),k.jsx(`div`,{className:`filters`,children:[`All`,...il].map(n=>k.jsx(`button`,{"aria-pressed":n===e,onClick:()=>t(n),children:n},n))}),k.jsx(`div`,{className:`catalog-grid`,children:al.filter(t=>e===`All`||t.group===e).map(e=>k.jsxs(`div`,{className:`tile`,children:[k.jsx(`div`,{inert:!0,"aria-hidden":`true`,className:`sample dots`,children:k.jsx(_l,{name:e.name})}),k.jsxs(`a`,{href:`#`+e.name,children:[sl(e.name),k.jsx(ve,{})]})]},e.name))})]})}ni.createRoot(document.querySelector(`#root`)).render(k.jsx(function(){let[e,t]=C.useState(ll),[n,r]=C.useState(()=>{try{return localStorage.getItem(`mode`)===`light`?`light`:`dark`}catch{return`dark`}}),[i,a]=C.useState(``),[o,s]=C.useState(!1),c=C.useRef(null),l=C.useRef(null),u=al.find(t=>t.name===e);C.useEffect(()=>{let e=matchMedia(`(max-width: 830px)`),n=()=>s(!1);e.addEventListener(`change`,n);let r=()=>{let e=document.getElementById(location.hash.slice(1).replace(/^Checkbox\/select-all-folders$/,`Checkbox/select-all-assets`));e?e.scrollIntoView():window.scrollTo(0,0)};r();let i=()=>{t(ll()),document.activeElement!==c.current&&a(``),s(!1),requestAnimationFrame(r)},o=t=>{(t.metaKey||t.ctrlKey)&&t.key.toLowerCase()===`k`&&(t.preventDefault(),s(e.matches),requestAnimationFrame(()=>c.current.focus())),t.key===`Escape`&&(c.current===document.activeElement||document.querySelector(`.sidebar.open`))&&(s(!1),a(``),c.current.blur(),e.matches&&!document.querySelector(`dialog[open]`)&&l.current.focus())};return window.addEventListener(`hashchange`,i),window.addEventListener(`keydown`,o),()=>{e.removeEventListener(`change`,n),window.removeEventListener(`hashchange`,i),window.removeEventListener(`keydown`,o)}},[]),C.useEffect(()=>{document.title=(u?sl(u.name):e===`install`?`Installation`:e===`Colors`?`Colors`:`Components`)+` · Hush UI`;try{localStorage.setItem(`mode`,n)}catch{}},[n,e]);let d={name:`Colors`,group:`Foundations`,keywords:`palette swatches color tokens colours themes`,variations:[]},f=[d,...al].filter(e=>cl(e,i)),p=i.trim().toLowerCase().replaceAll(` `,``),m=f.find(e=>e.name.toLowerCase()===p)??f.find(e=>e.name.toLowerCase().startsWith(p))??f[0],h=(t,n,r)=>k.jsxs(`a`,{href:`#`+t,"aria-current":e===t?`page`:void 0,onClick:()=>{s(!1),a(``)},children:[r,n]},t);return k.jsxs(A,{mode:n,className:`docs`,children:[k.jsxs(`header`,{className:`bar`,children:[k.jsx(`button`,{ref:l,className:`tool mobile`,"aria-label":`Toggle navigation`,"aria-expanded":o,onClick:()=>s(!o),children:o?k.jsx(Cr,{}):k.jsx(mn,{})}),k.jsxs(`a`,{className:`brand`,href:`#components`,children:[k.jsx(`img`,{width:`32`,height:`32`,src:mo,alt:``}),`Hush UI`]}),k.jsx(`small`,{className:`version`,children:`v0.5.0`}),k.jsxs(`div`,{className:`right`,children:[k.jsxs(`a`,{href:ol,target:`_blank`,rel:`noreferrer`,children:[`GitHub `,k.jsx(ve,{})]}),k.jsx(xa,{mode:n,onModeChange:r})]})]}),k.jsxs(`div`,{className:`layout`,children:[o&&k.jsx(`button`,{className:`shade`,"aria-label":`Close navigation`,onClick:()=>s(!1)}),k.jsxs(`nav`,{className:o?`sidebar open`:`sidebar`,"aria-label":`Documentation`,children:[k.jsxs(`div`,{className:`search`,children:[k.jsx(tr,{}),k.jsx(`input`,{type:`search`,placeholder:`Search docs`,"aria-label":`Search docs`,ref:c,value:i,onChange:e=>a(e.target.value),onKeyDown:e=>{e.key===`Enter`&&p&&f.length&&(location.hash=m.name,a(``),s(!1))}}),!i&&k.jsx(`kbd`,{children:`⌘ K`})]}),!i&&k.jsxs(k.Fragment,{children:[h(`install`,`Installation`,k.jsx(be,{})),h(`components`,`Components`,k.jsx(on,{}))]}),f.includes(d)&&h(`Colors`,`Colors`,k.jsx(bn,{})),il.map(e=>f.some(t=>t!==d&&t.group===e)&&k.jsxs(`section`,{children:[k.jsx(`h3`,{children:e}),f.filter(t=>t!==d&&t.group===e).map(e=>h(e.name,sl(e.name)))]},e)),!f.length&&k.jsx(`p`,{children:`No results. Try “amount” or “button”.`})]}),k.jsx(`main`,{inert:o||void 0,children:u?k.jsx(gl,{entry:u}):e===`Colors`?k.jsx(_o,{}):e===`install`?k.jsx(pl,{}):k.jsx(vl,{})},e)]})]})},{}));export{c as i,u as n,o as r,O as t};