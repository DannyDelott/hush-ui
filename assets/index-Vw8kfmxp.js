var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var ee=b.prototype=new y;ee.constructor=b,g(ee,v.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var x={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function S(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function C(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ie=/\/+/g;function ae(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function w(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,w(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ae(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(ie,`$&/`)+`/`),w(o,r,i,``,function(e){return e})):o!=null&&(C(o)&&(o=function(e,t){return S(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ie,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ae(a,u),c+=w(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ae(a,u++),c+=w(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return w(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function se(e,t,n){if(e==null)return e;var r=[],i=0;return w(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ce(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var le=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ue(e){var t=x.T,n={};n.types=t===null?null:t.types,x.T=n;try{var r=e(),i=x.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,le)}catch(e){le(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),x.T=t}}function de(e){var t=x.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ue(de.bind(null,e))}var fe={map:se,forEach:function(e,t,n){se(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return se(e,function(){t++}),t},toArray:function(e){return se(e,function(e){return e})||[]},only:function(e){if(!C(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=fe,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=x,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return x.H.useMemoCache(e)}},e.addTransitionType=de,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return S(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return S(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=C,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ce}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ue,e.unstable_useCacheRefresh=function(){return x.H.useCacheRefresh()},e.use=function(e){return x.H.use(e)},e.useActionState=function(e,t,n){return x.H.useActionState(e,t,n)},e.useCallback=function(e,t){return x.H.useCallback(e,t)},e.useContext=function(e){return x.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return x.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return x.H.useEffect(e,t)},e.useEffectEvent=function(e){return x.H.useEffectEvent(e)},e.useId=function(){return x.H.useId()},e.useImperativeHandle=function(e,t,n){return x.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return x.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return x.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return x.H.useMemo(e,t)},e.useOptimistic=function(e,t){return x.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return x.H.useReducer(e,t,n)},e.useRef=function(e){return x.H.useRef(e)},e.useState=function(e){return x.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return x.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return x.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ie());else{var t=n(l);t!==null&&w(ee,t.startTime-e)}}}var te=!1,ne=-1,x=5,re=-1;function S(){return g?!0:!(e.unstable_now()-re<x)}function C(){if(g=!1,te){var t=e.unstable_now();re=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ne),ne=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&S());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&w(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():te=!1}}}var ie;if(typeof y==`function`)ie=function(){y(C)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,oe=ae.port2;ae.port1.onmessage=C,ie=function(){oe.postMessage(null)}}else ie=function(){_(C,0)};function w(t,n){ne=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):x=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ne),ne=-1):h=!0,w(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ie()))),r},e.unstable_shouldYield=S,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function l(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function d(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=d(e))!==null)return t;e=e.sibling}return null}function p(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function h(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function g(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function _(e){var t=[null,null],n=h(e);return n===null||v(t,e,n.child,{foundSelf:!1}),t}function v(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v(e,t,n.child,r))return!0;n=n.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var b=null,ee=null;function te(e,t,n){return e===n||e===t&&(b=e,!0)}function ne(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(b=e),!0)}function x(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var S=Object.assign,C=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),w=Symbol.for(`react.strict_mode`),se=Symbol.for(`react.profiler`),ce=Symbol.for(`react.consumer`),le=Symbol.for(`react.context`),ue=Symbol.for(`react.forward_ref`),de=Symbol.for(`react.suspense`),fe=Symbol.for(`react.suspense_list`),pe=Symbol.for(`react.memo`),me=Symbol.for(`react.lazy`),he=Symbol.for(`react.activity`),ge=Symbol.for(`react.legacy_hidden`),_e=Symbol.for(`react.memo_cache_sentinel`),ve=Symbol.for(`react.view_transition`),ye=Symbol.for(`react.recoverable`),be=Symbol.iterator;function xe(e){return typeof e!=`object`||!e?null:typeof(e=be&&e[be]||e[`@@iterator`])==`function`?e:null}var Se=Symbol.for(`react.client.reference`);function Ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case se:return`Profiler`;case w:return`StrictMode`;case de:return`Suspense`;case fe:return`SuspenseList`;case he:return`Activity`;case ve:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case le:return e.displayName||`Context`;case ce:return(e._context.displayName||`Context`)+`.Consumer`;case ue:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case pe:return(t=e.displayName||null)===null?Ce(e.type)||`Memo`:t;case me:t=e._payload,e=e._init;try{return Ce(e(t))}catch{}}return null}var we=Array.isArray,T=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Te={pending:!1,data:null,method:null,action:null},Ee=[],et=-1;function tt(e){return{current:e}}function nt(e){0>et||(e.current=Ee[et],Ee[et]=null,et--)}function D(e,t){et++,Ee[et]=e.current,e.current=t}var rt=tt(null),it=tt(null),at=tt(null),ot=tt(null);function st(e,t){switch(D(at,t),D(it,e),D(rt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ib(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ib(t),e=ab(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}nt(rt),D(rt,e)}function ct(){nt(rt),nt(it),nt(at)}function lt(e){var t=e.memoizedState;t!==null&&(_5._currentValue=t.memoizedState,D(ot,e)),t=rt.current;var n=ab(t,e.type);t!==n&&(D(it,e),D(rt,n))}function ut(e){it.current===e&&(nt(rt),nt(it)),ot.current===e&&(nt(ot),_5._currentValue=Te)}var dt,ft;function pt(e){if(dt===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);dt=t&&t[1]||``,ft=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+dt+e+ft}var mt=!1;function ht(e,t){if(!e||mt)return``;mt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{mt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?pt(n):``}function gt(e,t){switch(e.tag){case 26:case 27:case 5:return pt(e.type);case 16:return pt(`Lazy`);case 13:return e.child!==t&&t!==null?pt(`Suspense Fallback`):pt(`Suspense`);case 19:return pt(`SuspenseList`);case 0:case 15:return ht(e.type,!1);case 11:return ht(e.type.render,!1);case 1:return ht(e.type,!0);case 31:return pt(`Activity`);case 30:return pt(`ViewTransition`);default:return``}}function _t(e){try{var t=``,n=null;do t+=gt(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var vt=Object.prototype.hasOwnProperty,yt=t.unstable_scheduleCallback,bt=t.unstable_cancelCallback,xt=t.unstable_shouldYield,St=t.unstable_requestPaint,Ct=t.unstable_now,wt=t.unstable_getCurrentPriorityLevel,Tt=t.unstable_ImmediatePriority,Et=t.unstable_UserBlockingPriority,en=t.unstable_NormalPriority,tn=t.unstable_LowPriority,nn=t.unstable_IdlePriority,rn=t.log,an=t.unstable_setDisableYieldValue,on=null,sn=null;function cn(e){if(typeof rn==`function`&&an(e),sn&&typeof sn.setStrictMode==`function`)try{sn.setStrictMode(on,e)}catch{}}var ln=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(un(e)/dn|0)|0},un=Math.log,dn=Math.LN2,fn=256,pn=262144,mn=4194304;function hn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function gn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=hn(n)):i=hn(o):i=hn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=hn(n)):i=hn(o):i=hn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function _n(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function vn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-ln(n),i=1<<r;t|=e[r],n&=~i}return t}function yn(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function O(){var e=mn;return!((mn<<=1)&62914560)&&(mn=4194304),e}function bn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function k(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-ln(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Sn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Sn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-ln(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Cn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ln(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function wn(e,t){var n=t&-t;return((n=n&42?1:Tn(n))&(e.suspendedLanes|t))===0?n:0}function Tn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function En(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function er(){var e=E.p;return e===0?(e=window.event)===void 0?32:a7(e.type):e}function tr(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var nr=Math.random().toString(36).slice(2),A=`__reactFiber$`+nr,j=`__reactProps$`+nr,rr=`__reactContainer$`+nr,ir=`__reactEvents$`+nr,ar=`__reactListeners$`+nr,or=`__reactHandles$`+nr,sr=`__reactResources$`+nr,cr=`__reactMarker$`+nr,lr=`__reactLoad$`+nr;function ur(e){delete e[A],delete e[j],delete e[ar],delete e[or]}function dr(e){var t;if(t=e[A])return t;for(var n=e.parentNode;n;){if(t=n[rr]||n[A]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ax(e);e!==null;){if(n=e[A])return n;e=ax(e)}return t}e=n,n=e.parentNode}return null}function fr(e){if(e=e[A]||e[rr]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function pr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function mr(e){var t=e[sr];return t||=e[sr]={hoistableStyles:new Map,hoistableScripts:new Map}}function M(e){e[cr]=!0}function hr(e){e[lr]=void 0}var gr=new Set,_r={};function vr(e,t){yr(e,t),yr(e+`Capture`,t)}function yr(e,t){for(_r[e]=t,e=0;e<t.length;e++)gr.add(t[e])}var br=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),xr={},Sr={};function Cr(e){return vt.call(Sr,e)?!0:vt.call(xr,e)?!1:br.test(e)?Sr[e]=!0:(xr[e]=!0,!1)}var N=!1;function wr(){var e=N;return N=!1,e}function Tr(e,t,n){if(Cr(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Er(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function ei(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function ti(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ni(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function ri(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function ii(e){if(!e._valueTracker){var t=ni(e)?`checked`:`value`;e._valueTracker=ri(e,t,``+e[t])}}function ai(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ni(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var oi=/[\n"\\]/g;function si(e){return e.replace(oi,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function ci(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+ti(t)):e.value!==``+ti(t)&&(e.value=``+ti(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):ui(e,ti(n)):o===`number`&&e.value==t?ui(e,ti(e.value)):ui(e,ti(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+ti(s):e.removeAttribute(`name`)}function li(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){ii(e);return}n=n==null?``:``+ti(n),t=t==null?n:``+ti(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),ii(e)}function ui(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function di(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ti(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function fi(e,t,n){t!=null&&((t=``+ti(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+ti(n)}function pi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(we(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=ti(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),ii(e)}function mi(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var hi=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function P(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||hi.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function F(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,N=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(P(e,a,r),N=!0)}else for(var o in t)t.hasOwnProperty(o)&&P(e,o,t[o])}function gi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var _i=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),vi=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function yi(e){return vi.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function bi(){}var xi=null;function Si(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ci=null,wi=null;function Ti(e){var t=fr(e);if(t&&(e=t.stateNode)){var n=e[j]||null;switch(e=t.stateNode,t.type){case`input`:if(ci(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+si(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[j]||null;if(!a)throw Error(i(90));ci(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&ai(r)}break;case`textarea`:fi(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&di(e,!!n.multiple,t,!1)}}}var Ei=!1;function ea(e,t,n){if(Ei)return e(t,n);Ei=!0;try{return e(t)}finally{if(Ei=!1,(Ci!==null||wi!==null)&&(l4(),Ci&&(t=Ci,e=wi,wi=Ci=null,Ti(t),e)))for(t=0;t<e.length;t++)Ti(e[t])}}function ta(e,t){var n=e.stateNode;if(n===null)return null;var r=n[j]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var na=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,ra=!1;if(na)try{var ia={};Object.defineProperty(ia,"passive",{get:function(){ra=!0}}),window.addEventListener(`test`,ia,ia),window.removeEventListener(`test`,ia,ia)}catch{ra=!1}var aa=null,oa=null,sa=null;function ca(){if(sa)return sa;var e,t=oa,n=t.length,r,i=`value`in aa?aa.value:aa.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return sa=i.slice(e,1<r?1-r:void 0)}function la(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ua(){return!0}function da(){return!1}function fa(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?ua:da,this.isPropagationStopped=da,this}return S(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=ua)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=ua)},persist:function(){},isPersistent:ua}),t}var pa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ma=fa(pa),ha=S({},pa,{view:0,detail:0}),ga=fa(ha),_a,va,ya,ba=S({},ha,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:io,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==ya&&(ya&&e.type===`mousemove`?(_a=e.screenX-ya.screenX,va=e.screenY-ya.screenY):va=_a=0,ya=e),_a)},movementY:function(e){return`movementY`in e?e.movementY:va}}),xa=fa(ba),Sa=fa(S({},ba,{dataTransfer:0})),Ca=fa(S({},ha,{relatedTarget:0})),wa=fa(S({},pa,{animationName:0,elapsedTime:0,pseudoElement:0})),Ta=fa(S({},pa,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Ea=fa(S({},pa,{data:0})),eo={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},to={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},no={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ro(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=no[e])?!!t[e]:!1}function io(){return ro}var ao=fa(S({},ha,{key:function(e){if(e.key){var t=eo[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=la(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?to[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:io,charCode:function(e){return e.type===`keypress`?la(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?la(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),oo=fa(S({},ba,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),so=fa(S({},pa,{submitter:0})),co=fa(S({},ha,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:io})),lo=fa(S({},pa,{propertyName:0,elapsedTime:0,pseudoElement:0})),uo=fa(S({},ba,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),fo=fa(S({},pa,{newState:0,oldState:0,source:0})),po=[9,13,27,32],mo=na&&`CompositionEvent`in window,ho=null;na&&`documentMode`in document&&(ho=document.documentMode);var go=na&&`TextEvent`in window&&!ho,_o=na&&(!mo||ho&&8<ho&&11>=ho),vo=` `,yo=!1;function bo(e,t){switch(e){case`keyup`:return po.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function xo(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var So=!1;function Co(e,t){switch(e){case`compositionend`:return xo(t);case`keypress`:return t.which===32?(yo=!0,vo):null;case`textInput`:return(e=t.data)===vo&&yo?null:e;default:return null}}function wo(e,t){if(So)return e===`compositionend`||!mo&&bo(e,t)?(e=ca(),sa=oa=aa=null,So=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return _o&&t.locale!==`ko`?null:t.data;default:return null}}var To={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Eo(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!To[e.type]:t===`textarea`}function es(e,t,n,r){Ci?wi?wi.push(r):wi=[r]:Ci=r,t=h6(t,`onChange`),0<t.length&&(n=new ma(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var ts=null,ns=null;function rs(e){c6(e,0)}function is(e){if(ai(pr(e)))return e}function as(e,t){if(e===`change`)return t}var os=!1;if(na){var ss;if(na){var cs=`oninput`in document;if(!cs){var ls=document.createElement(`div`);ls.setAttribute(`oninput`,`return;`),cs=typeof ls.oninput==`function`}ss=cs}else ss=!1;os=ss&&(!document.documentMode||9<document.documentMode)}function us(){ts&&(ts.detachEvent(`onpropertychange`,ds),ns=ts=null)}function ds(e){if(e.propertyName===`value`&&is(ns)){var t=[];es(t,ns,e,Si(e)),ea(rs,t)}}function fs(e,t,n){e===`focusin`?(us(),ts=t,ns=n,ts.attachEvent(`onpropertychange`,ds)):e===`focusout`&&us()}function ps(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return is(ns)}function ms(e,t){if(e===`click`)return is(t)}function hs(e,t){if(e===`input`||e===`change`)return is(t)}var gs=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function _s(e,t){if(gs(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!vt.call(t,i)||!gs(e[i],t[i]))return!1}return!0}function vs(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function ys(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bs(e,t){var n=ys(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ys(n)}}function xs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?xs(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ss(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=vs(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=vs(e.document)}return t}function Cs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ws=na&&`documentMode`in document&&11>=document.documentMode,Ts=null,Es=null,ec=null,tc=!1;function nc(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;tc||Ts==null||Ts!==vs(r)||(r=Ts,`selectionStart`in r&&Cs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ec&&_s(ec,r)||(ec=r,r=h6(Es,`onSelect`),0<r.length&&(t=new ma(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Ts)))}function rc(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ic={animationend:rc(`Animation`,`AnimationEnd`),animationiteration:rc(`Animation`,`AnimationIteration`),animationstart:rc(`Animation`,`AnimationStart`),transitionrun:rc(`Transition`,`TransitionRun`),transitionstart:rc(`Transition`,`TransitionStart`),transitioncancel:rc(`Transition`,`TransitionCancel`),transitionend:rc(`Transition`,`TransitionEnd`)},ac={},oc={};na&&(oc=document.createElement(`div`).style,`AnimationEvent`in window||(delete ic.animationend.animation,delete ic.animationiteration.animation,delete ic.animationstart.animation),`TransitionEvent`in window||delete ic.transitionend.transition);function sc(e){if(ac[e])return ac[e];if(!ic[e])return e;var t=ic[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in oc)return ac[e]=t[n];return e}var cc=sc(`animationend`),lc=sc(`animationiteration`),uc=sc(`animationstart`),dc=sc(`transitionrun`),fc=sc(`transitionstart`),pc=sc(`transitioncancel`),mc=sc(`transitionend`),hc=new Map,gc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);gc.push(`scrollEnd`);function _c(e,t){hc.set(e,t),vr(t,[e])}var vc=0;function yc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=_2.identifierPrefix;var n=vc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function bc(e){if(e==null||typeof e==`string`)return e;var t=null,n=T2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function xc(e,t){return e=bc(e),(t=bc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var Sc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Cc=[],wc=0,Tc=0;function Ec(){for(var e=wc,t=Tc=wc=0;t<e;){var n=Cc[t];Cc[t++]=null;var r=Cc[t];Cc[t++]=null;var i=Cc[t];Cc[t++]=null;var a=Cc[t];if(Cc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&rl(n,i,a)}}function el(e,t,n,r){Cc[wc++]=e,Cc[wc++]=t,Cc[wc++]=n,Cc[wc++]=r,Tc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function tl(e,t,n,r){return el(e,t,n,r),il(e)}function nl(e,t){return el(e,null,null,t),il(e)}function rl(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-ln(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function il(e){if(50<E2)throw E2=0,e4=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var al={};function ol(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function sl(e,t,n,r){return new ol(e,t,n,r)}function cl(e){return!(!(e=e.prototype)||!e.isReactComponent)}function ll(e,t){var n=e.alternate;return n===null?(n=sl(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ul(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function dl(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)cl(r)&&(s=1);else if(typeof r==`string`)s=r5(e,n,rt.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case he:return e=sl(31,n,t,a),e.elementType=he,e.lanes=o,e;case oe:return fl(n.children,a,o,t);case w:s=8,a|=24;break;case se:return e=sl(12,n,t,a|2),e.elementType=se,e.lanes=o,e;case de:return e=sl(13,n,t,a),e.elementType=de,e.lanes=o,e;case fe:return e=sl(19,n,t,a),e.elementType=fe,e.lanes=o,e;case ge:case ve:return e=a|32,e=sl(30,n,t,e),e.elementType=ve,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case le:s=10;break e;case ce:s=9;break e;case ue:s=11;break e;case pe:s=14;break e;case me:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=sl(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function fl(e,t,n,r){return e=sl(7,e,r,t),e.lanes=n,e}function pl(e,t,n){return e=sl(6,e,null,t),e.lanes=n,e}function ml(e){var t=sl(18,null,null,0);return t.stateNode=e,t}function hl(e,t,n){return t=sl(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var gl=new WeakMap;function _l(e,t){if(typeof e==`object`&&e){var n=gl.get(e);return n===void 0?(t={value:e,source:t,stack:_t(t)},gl.set(e,t),t):n}return{value:e,source:t,stack:_t(t)}}var vl=[],yl=0,bl=null,xl=0,Sl=[],Cl=0,wl=null,Tl=1,El=``;function eu(e,t){vl[yl++]=xl,vl[yl++]=bl,bl=e,xl=t}function tu(e,t,n){Sl[Cl++]=Tl,Sl[Cl++]=El,Sl[Cl++]=wl,wl=e;var r=Tl;e=El;var i=32-ln(r)-1;r&=~(1<<i),n+=1;var a=32-ln(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Tl=1<<32-ln(t)+i|n<<i|r,El=a+e}else Tl=1<<a|n<<i|r,El=e}function nu(e){e.return!==null&&(eu(e,1),tu(e,1,0))}function ru(e){for(;e===bl;)bl=vl[--yl],vl[yl]=null,xl=vl[--yl],vl[yl]=null;for(;e===wl;)wl=Sl[--Cl],Sl[Cl]=null,El=Sl[--Cl],Sl[Cl]=null,Tl=Sl[--Cl],Sl[Cl]=null}function iu(e,t){Sl[Cl++]=Tl,Sl[Cl++]=El,Sl[Cl++]=wl,Tl=t.id,El=t.overflow,wl=e}var au=null,I=null,L=!1,ou=null,su=!1,cu=Error(i(519));function lu(e){throw hu(_l(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),cu}function uu(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[A]=e,t[j]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<o6.length;n++)Q(o6[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),li(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),pi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||x6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=bi),t=!0):t=!1,t||lu(e,!0)}function du(e){for(au=e.return;au;)switch(au.tag){case 5:case 31:case 13:su=!1;return;case 27:case 3:su=!0;return;default:au=au.return}}function fu(e){if(e!==au)return!1;if(!L)return du(e),L=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||sb(e.type,e.memoizedProps)),n=!n),n&&I&&lu(e),du(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));I=ix(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));I=ix(e)}else t===27?(t=I,hb(e.type)?(e=rx,rx=null,I=e):I=t):I=au?nx(e.stateNode.nextSibling):null;return!0}function pu(){I=au=null,L=!1}function mu(){var e=ou;return e!==null&&(u2===null?u2=e:u2.push.apply(u2,e),ou=null),e}function hu(e){ou===null?ou=[e]:ou.push(e)}var gu=tt(null),_u=null,vu=null;function yu(e,t,n){D(gu,t._currentValue),t._currentValue=n}function bu(e){e._currentValue=gu.current,nt(gu)}function xu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Su(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),xu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),xu(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),xu(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Cu(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;gs(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ot.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[_5]:e.push(_5))}a=a.return}return e!==null&&Su(t,e,n,r),t.flags|=262144,e!==null}function wu(e){for(e=e.firstContext;e!==null;){if(!gs(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Tu(e){_u=e,vu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function Eu(e){return td(_u,e)}function ed(e,t){return _u===null&&Tu(e),td(e,t)}function td(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},vu===null){if(e===null)throw Error(i(308));vu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else vu=vu.next=t;return n}var nd=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},rd=t.unstable_scheduleCallback,id=t.unstable_NormalPriority,ad={$$typeof:le,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function od(){return{controller:new nd,data:new Map,refCount:0}}function sd(e){e.refCount--,e.refCount===0&&rd(id,function(){e.controller.abort()})}function cd(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var ld=null,ud=null,dd=0,fd=0,pd=null;function md(e,t){if(ud===null){var n=ud=[];dd=0,fd=t6(),pd={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return dd++,t.then(hd,hd),t}function hd(){if(--dd===0&&(ld=null,ud!==null)){pd!==null&&(pd.status=`fulfilled`);var e=ud;ud=null,fd=0,pd=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function gd(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var _d=T.S;T.S=function(e,t){if(p2=Ct(),typeof t==`object`&&t&&typeof t.then==`function`&&md(e,t),ld!==null)for(var n=h3;n!==null;)cd(n,ld),n=n.next;if((n=e.types)!==null){for(var r=h3;r!==null;)cd(r,n),r=r.next;if(fd!==0){(r=ld)===null&&(r=ld=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}_d!==null&&_d(e,t)};var vd=tt(null);function yd(){var e=vd.current;return e===null?G.pooledCache:e}function bd(e,t){t===null?D(vd,vd.current):D(vd,t.pool)}function xd(){var e=yd();return e===null?null:{parent:ad._currentValue,pool:e}}var Sd=Error(i(460)),Cd=Error(i(474)),wd=Error(i(542)),Td={then:function(){}};function Ed(e){return(e=e.status)===`fulfilled`||e===`rejected`}function ef(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(bi,bi),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,af(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(bi,bi);else{if((e=G)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,af(e),e}throw nf=t,Sd}}function tf(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(nf=e,Sd):e}}var nf=null;function rf(){if(nf===null)throw Error(i(459));var e=nf;return nf=null,e}function af(e){if(e===Sd||e===wd)throw Error(i(483))}var of=null,sf=0;function cf(e){var t=sf;return sf+=1,of===null&&(of=[]),ef(of,e,t)}function lf(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function uf(e,t){throw t.$$typeof===C?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function df(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=ll(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=pl(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===oe?(e=d(e,t,n.props.children,r,n.key),lf(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===me&&tf(i)===t.type)?(t=a(t,n.props),lf(t,n),t.return=e,t):(t=dl(n.type,n.key,n.props,null,e.mode,r),lf(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=hl(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=fl(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=pl(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=dl(t.type,t.key,t.props,null,e.mode,n),lf(n,t),n.return=e,n;case ae:return t=hl(t,e.mode,n),t.return=e,t;case me:return t=tf(t),f(e,t,n)}if(we(t)||xe(t))return t=fl(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,cf(t),n);if(t.$$typeof===le)return f(e,ed(e,t),n);uf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case me:return n=tf(n),p(e,t,n,r)}if(we(n)||xe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,cf(n),r);if(n.$$typeof===le)return p(e,t,ed(e,n),r);uf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case me:return r=tf(r),m(e,t,n,r,i)}if(we(r)||xe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,cf(r),i);if(r.$$typeof===le)return m(e,t,n,ed(t,r),i);uf(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),L&&eu(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return L&&eu(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),L&&eu(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),L&&eu(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return L&&eu(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),L&&eu(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===oe&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ie:e:{for(var l=o.key;r!==null;){if(r.key===l){if((l=o.type)===oe){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),lf(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===me&&tf(l)===r.type){n(e,r.sibling),c=a(r,o.props),lf(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===oe?(c=fl(o.props.children,e.mode,c,o.key),lf(c,o),c.return=e,e=c):(c=dl(o.type,o.key,o.props,null,e.mode,c),lf(c,o),c.return=e,e=c)}return s(e);case ae:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=hl(o,e.mode,c),c.return=e,e=c}return s(e);case me:return o=tf(o),_(e,r,o,c)}if(we(o))return h(e,r,o,c);if(xe(o)){if(typeof(l=xe(o))!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,cf(o),c);if(o.$$typeof===le)return _(e,r,ed(e,o),c);uf(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=pl(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{sf=0;var i=_(e,t,n,r);return of=null,i}catch(t){if(t===Sd||t===wd)throw t;var a=sl(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var ff=df(!0),pf=df(!1),mf=!1;function hf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function gf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _f(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function vf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=il(e),rl(e,null,n),t}return el(e,r,t,n),il(e)}function yf(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cn(e,n)}}function bf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var xf=!1;function Sf(){if(xf){var e=pd;if(e!==null)throw e}}function Cf(e,t,n,r){xf=!1;var i=e.updateQueue;mf=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===fd&&(xf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=S({},d,f);break e;case 2:mf=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),i2|=o,e.lanes=o,e.memoizedState=d}}function wf(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Tf(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)wf(n[e],t)}var Ef=tt(null),ep=tt(0);function tp(e,t){e=r2,D(ep,e),D(Ef,t),r2=e|t.baseLanes}function np(){D(ep,r2),D(Ef,Ef.current)}function rp(){r2=ep.current,nt(Ef),nt(ep)}var ip=tt(null),ap=null;function op(e){var t=e.alternate;D(dp,dp.current&1),D(ip,e),ap===null&&(t===null||Ef.current!==null||t.memoizedState!==null)&&(ap=e)}function sp(e){D(dp,dp.current),D(ip,e),ap===null&&(ap=e)}function cp(e){e.tag===22?(D(dp,dp.current),D(ip,e),ap===null&&(ap=e)):lp()}function lp(){D(dp,dp.current),D(ip,ip.current)}function up(e){nt(ip),ap===e&&(ap=null),nt(dp)}var dp=tt(0);function fp(e,t){D(ip,ip.current),D(dp,t)}function pp(e){nt(dp),nt(ip),ap===e&&(ap=null)}function mp(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||E8(n)||ex(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var hp=0,R=null,z=null,gp=null,_p=!1,vp=!1,yp=!1,bp=0,xp=0,Sp=null,Cp=0;function B(){throw Error(i(321))}function wp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!gs(e[n],t[n]))return!1;return!0}function Tp(e,t,n,r,i,a){return hp=a,R=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?hg:gg,yp=!1,a=n(r,i),yp=!1,vp&&(a=em(t,n,r,i)),Ep(e),a}function Ep(e){T.H=mg;var t=z!==null&&z.next!==null;if(hp=0,gp=z=R=null,_p=!1,xp=0,Sp=null,t)throw Error(i(300));e===null||o_||(e=e.dependencies)!==null&&wu(e)&&(o_=!0)}function em(e,t,n,r){R=e;var a=0;do{if(vp&&(Sp=null),xp=0,vp=!1,25<=a)throw Error(i(301));if(a+=1,gp=z=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}T.H=_g,o=t(n,r)}while(vp);return o}function tm(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?cm(t):t,e=e.useState()[0],(z===null?null:z.memoizedState)!==e&&(R.flags|=1024),t}function nm(){var e=bp!==0;return bp=0,e}function rm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function im(e){if(_p){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}_p=!1}hp=0,gp=z=R=null,vp=!1,xp=bp=0,Sp=null}function am(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gp===null?R.memoizedState=gp=e:gp=gp.next=e,gp}function om(){if(z===null){var e=R.alternate;e=e===null?null:e.memoizedState}else e=z.next;var t=gp===null?R.memoizedState:gp.next;if(t!==null)gp=t,z=e;else{if(e===null)throw R.alternate===null?Error(i(467)):Error(i(310));z=e,e={memoizedState:z.memoizedState,baseState:z.baseState,baseQueue:z.baseQueue,queue:z.queue,next:null},gp===null?R.memoizedState=gp=e:gp=gp.next=e}return gp}function sm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function cm(e){var t=xp;return xp+=1,Sp===null&&(Sp=[]),e=ef(Sp,e,t),t=R,(gp===null?t.memoizedState:gp.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?hg:gg),e}function lm(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return cm(e);if(e.$$typeof===ye)return;if(e.$$typeof===le)return Eu(e)}throw Error(i(438,String(e)))}function um(e){var t=null,n=R.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=R.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=sm(),R.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=_e;return t.index++,n}function dm(e,t){return typeof t==`function`?t(e):t}function fm(e){return pm(om(),z,e)}function pm(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(hp&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===fd&&(d=!0);else if((hp&p)===p){u=u.next,p===fd&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,R.lanes|=p,i2|=p;f=u.action,yp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,R.lanes|=f,i2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!gs(o,e.memoizedState)&&(o_=!0,d&&(n=pd)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function mm(e){var t=om(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);gs(o,t.memoizedState)||(o_=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function hm(e,t,n){var r=R,a=om(),o=L;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!gs((z||a).memoizedState,n);if(s&&(a.memoizedState=n,o_=!0),a=a.queue,ph(vm.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||gp!==null&&!!(gp.memoizedState.tag&1),ch(e?9:8,{destroy:void 0},_m.bind(null,r,a,n,t),null),e){if(r.flags|=2048,G===null)throw Error(i(349));o||hp&127||gm(r,t,n)}return n}function gm(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=R.updateQueue)===null?(t=sm(),R.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function _m(e,t,n,r){t.value=n,t.getSnapshot=r,ym(t)&&bm(e)}function vm(e,t,n){return n(function(){ym(t)&&bm(e)})}function ym(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!gs(e,n)}catch{return!0}}function bm(e){var t=nl(e,2);t!==null&&i4(t,e,2)}function xm(e){var t=am();if(typeof e==`function`){var n=e;if(e=n(),yp){cn(!0);try{n()}finally{cn(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dm,lastRenderedState:e},t}function Sm(e,t,n,r){return e.baseState=n,pm(e,z,typeof r==`function`?r:dm)}function Cm(e,t,n,r,a){if(dg(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};T.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,wm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function wm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};o.types=a===null?null:a.types,T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),Tm(e,t,s)}catch(n){eh(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),Tm(e,t,a)}catch(n){eh(e,t,n)}}function Tm(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Em(e,t,n)},function(n){return eh(e,t,n)}):Em(e,t,n)}function Em(e,t,n){t.status=`fulfilled`,t.value=n,th(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,wm(e,n)))}function eh(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,th(t),t=t.next;while(t!==r)}e.action=null}function th(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function nh(e,t){return t}function rh(e,t){if(L){var n=G.formState;if(n!==null){e:{var r=R;if(L){if(I){t:{for(var i=I,a=su;i.nodeType!==8;)if(!a||(i=nx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){I=nx(i.nextSibling),r=i.data===`F!`;break e}}lu(r)}r=!1}r&&(t=n[0])}}return n=am(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nh,lastRenderedState:t},n.queue=r,n=cg.bind(null,R,r),r.dispatch=n,r=xm(!1),a=ug.bind(null,R,!1,r.queue),r=am(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Cm.bind(null,R,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ih(e){return ah(om(),z,e)}function ah(e,t,n){if(t=pm(e,t,nh)[0],e=fm(dm)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=cm(t)}catch(e){throw e===Sd?wd:e}else r=t;t=om();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(R.flags|=2048,ch(9,{destroy:void 0},oh.bind(null,i,n),null)),[r,a,e]}function oh(e,t){e.action=t}function sh(e){var t=om(),n=z;if(n!==null)return ah(t,n,e);om(),t=t.memoizedState,n=om();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function ch(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=R.updateQueue)===null&&(t=sm(),R.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function lh(){return om().memoizedState}function uh(e,t,n,r){var i=am();R.flags|=e,i.memoizedState=ch(1|t,{destroy:void 0},n,r===void 0?null:r)}function dh(e,t,n,r){var i=om();r=r===void 0?null:r;var a=i.memoizedState.inst;z!==null&&r!==null&&wp(r,z.memoizedState.deps)?i.memoizedState=ch(t,a,n,r):(R.flags|=e,i.memoizedState=ch(1|t,a,n,r))}function fh(e,t){uh(8390656,8,e,t)}function ph(e,t){dh(2048,8,e,t)}function mh(e){R.flags|=4;var t=R.updateQueue;if(t===null)t=sm(),R.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function hh(e){var t=om().memoizedState;return mh({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function gh(e,t){return dh(4,2,e,t)}function _h(e,t){return dh(4,4,e,t)}function vh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function yh(e,t,n){n=n==null?null:n.concat([e]),dh(4,4,vh.bind(null,t,e),n)}function bh(){}function xh(e,t){var n=om();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&wp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Sh(e,t){var n=om();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&wp(t,r[1]))return r[0];if(r=e(),yp){cn(!0);try{e()}finally{cn(!1)}}return n.memoizedState=[r,t],r}function Ch(e,t,n){return n===void 0||hp&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=n4(),R.lanes|=e,i2|=e,n)}function wh(e,t,n,r){return gs(n,t)?n:Ef.current===null?!(hp&106)||hp&0x40000000&&!(q&261930)?(o_=!0,e.memoizedState=n):(e=n4(),R.lanes|=e,i2|=e,t):(e=Ch(e,n,r),gs(e,t)||(o_=!0),e)}function Th(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};s.types=o===null?null:o.types,T.T=s,ug(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?lg(e,t,gd(c,r),t4(e)):lg(e,t,r,t4(e))}catch(n){lg(e,t,{then:function(){},status:`rejected`,reason:n},t4())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function Eh(){}function eg(e,t,n,r){if(e.tag!==5)throw Error(i(476));Th(e,tg(e).queue,t,Te,n===null?Eh:function(){return ng(e),n(r)})}function tg(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Te,baseState:Te,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:dm,lastRenderedState:Te},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:dm,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function ng(e){var t=tg(e);t.next===null&&(t=e.alternate.memoizedState),lg(e,t.next.queue,{},t4())}function rg(){return Eu(_5)}function ig(){return om().memoizedState}function ag(){return om().memoizedState}function og(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=t4();e=_f(n);var r=vf(t,e,n);r!==null&&(i4(r,t,n),yf(r,t,n)),t={cache:od()},e.payload=t;return}t=t.return}}function sg(e,t,n){var r=t4();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},dg(e)?fg(t,n):(n=tl(e,t,n,r))!==null&&(i4(n,e,r),pg(n,t,r))}function cg(e,t,n){lg(e,t,n,t4())}function lg(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(dg(e))fg(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,gs(s,o))return el(e,t,i,0),G===null&&Ec(),!1}catch{}if((n=tl(e,t,i,r))!==null)return i4(n,e,r),pg(n,t,r),!0}return!1}function ug(e,t,n,r){if(r={lane:2,revertLane:t6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},dg(e)){if(t)throw Error(i(479))}else(t=tl(e,n,r,2))!==null&&i4(t,e,2)}function dg(e){var t=e.alternate;return e===R||t!==null&&t===R}function fg(e,t){vp=_p=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function pg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cn(e,n)}}var mg={readContext:Eu,use:lm,useCallback:B,useContext:B,useEffect:B,useImperativeHandle:B,useLayoutEffect:B,useInsertionEffect:B,useMemo:B,useReducer:B,useRef:B,useState:B,useDebugValue:B,useDeferredValue:B,useTransition:B,useSyncExternalStore:B,useId:B,useHostTransitionStatus:B,useFormState:B,useActionState:B,useOptimistic:B,useMemoCache:B,useCacheRefresh:B,useEffectEvent:B},hg={readContext:Eu,use:lm,useCallback:function(e,t){return am().memoizedState=[e,t===void 0?null:t],e},useContext:Eu,useEffect:fh,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),uh(4194308,4,vh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return uh(4194308,4,e,t)},useInsertionEffect:function(e,t){uh(4,2,e,t)},useMemo:function(e,t){var n=am();t=t===void 0?null:t;var r=e();if(yp){cn(!0);try{e()}finally{cn(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=am();if(n!==void 0){var i=n(t);if(yp){cn(!0);try{n(t)}finally{cn(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=sg.bind(null,R,e),[r.memoizedState,e]},useRef:function(e){var t=am();return e={current:e},t.memoizedState=e},useState:function(e){e=xm(e);var t=e.queue,n=cg.bind(null,R,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:bh,useDeferredValue:function(e,t){return Ch(am(),e,t)},useTransition:function(){var e=xm(!1);return e=Th.bind(null,R,e.queue,!0,!1),am().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=R,a=am();if(L){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),G===null)throw Error(i(349));q&127||gm(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,fh(vm.bind(null,r,o,e),[e]),r.flags|=2048,ch(9,{destroy:void 0},_m.bind(null,r,o,n,t),null),n},useId:function(){var e=am(),t=G.identifierPrefix;if(L){var n=El,r=Tl;n=(r&~(1<<32-ln(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=bp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Cp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:rg,useFormState:rh,useActionState:rh,useOptimistic:function(e){var t=am();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ug.bind(null,R,!0,n),n.dispatch=t,[e,t]},useMemoCache:um,useCacheRefresh:function(){return am().memoizedState=og.bind(null,R)},useEffectEvent:function(e){var t=am(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},gg={readContext:Eu,use:lm,useCallback:xh,useContext:Eu,useEffect:ph,useImperativeHandle:yh,useInsertionEffect:gh,useLayoutEffect:_h,useMemo:Sh,useReducer:fm,useRef:lh,useState:function(){return fm(dm)},useDebugValue:bh,useDeferredValue:function(e,t){return wh(om(),z.memoizedState,e,t)},useTransition:function(){var e=fm(dm)[0],t=om().memoizedState;return[typeof e==`boolean`?e:cm(e),t]},useSyncExternalStore:hm,useId:ig,useHostTransitionStatus:rg,useFormState:ih,useActionState:ih,useOptimistic:function(e,t){return Sm(om(),z,e,t)},useMemoCache:um,useCacheRefresh:ag,useEffectEvent:hh},_g={readContext:Eu,use:lm,useCallback:xh,useContext:Eu,useEffect:ph,useImperativeHandle:yh,useInsertionEffect:gh,useLayoutEffect:_h,useMemo:Sh,useReducer:mm,useRef:lh,useState:function(){return mm(dm)},useDebugValue:bh,useDeferredValue:function(e,t){var n=om();return z===null?Ch(n,e,t):wh(n,z.memoizedState,e,t)},useTransition:function(){var e=mm(dm)[0],t=om().memoizedState;return[typeof e==`boolean`?e:cm(e),t]},useSyncExternalStore:hm,useId:ig,useHostTransitionStatus:rg,useFormState:sh,useActionState:sh,useOptimistic:function(e,t){var n=om();return z===null?(n.baseState=e,[e,n.queue.dispatch]):Sm(n,z,e,t)},useMemoCache:um,useCacheRefresh:ag,useEffectEvent:hh};function vg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:S({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var yg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=t4(),i=_f(r);i.payload=t,n!=null&&(i.callback=n),(t=vf(e,i,r))!==null&&(i4(t,e,r),yf(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=t4(),i=_f(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=vf(e,i,r))!==null&&(i4(t,e,r),yf(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=t4(),r=_f(n);r.tag=2,t!=null&&(r.callback=t),(t=vf(e,r,n))!==null&&(i4(t,e,n),yf(t,e,n))}};function bg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!_s(n,r)||!_s(i,a):!0}function xg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&yg.enqueueReplaceState(t,t.state,null)}function Sg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=S({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Cg(e){Sc(e)}function wg(e){console.error(e)}function Tg(e){Sc(e)}function Eg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function e_(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function t_(e,t,n){return n=_f(n),n.tag=3,n.payload={element:null},n.callback=function(){Eg(e,t)},n}function n_(e){return e=_f(e),e.tag=3,e}function r_(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){e_(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){e_(t,n,r),typeof i!=`function`&&(g2===null?g2=new Set([this]):g2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function i_(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&Cu(t,n,a,!0),(n=ip.current)!==null){switch(n.tag){case 31:case 13:case 19:return ap===null?g4():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Td?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),u3(e,r,a)),!1;case 22:return n.flags|=65536,r===Td?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),u3(e,r,a)),!1}throw Error(i(435,n.tag))}return u3(e,r,a),g4(),!1}if(L)return(t=ip.current)===null?(r!==cu&&(t=Error(i(423),{cause:r}),hu(_l(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=_l(r,n),a=t_(e.stateNode,r,a),bf(e,a),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==cu&&(e=Error(i(422),{cause:r}),hu(_l(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=_l(o,n),l2===null?l2=[o]:l2.push(o),Y!==4&&(Y=2),t===null)return!0;r=_l(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=t_(n.stateNode,r,e),bf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(g2===null||!g2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=n_(a),r_(a,e,n,r),bf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var a_=Error(i(461)),o_=!1;function s_(e,t,n,r){t.child=e===null?pf(t,null,n,r):ff(t,e.child,n,r)}function c_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Tu(t),r=Tp(e,t,n,o,a,i),s=nm(),e!==null&&!o_?(rm(e,t,i),l1(e,t,i)):(L&&s&&nu(t),t.flags|=1,s_(e,t,r,i),t.child)}function l_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!cl(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,u_(e,t,a,r,i)):(e=dl(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!u1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?_s:n,n(o,r)&&e.ref===t.ref)return l1(e,t,i)}return t.flags|=1,e=ll(a,r),e.ref=t.ref,e.return=t,t.child=e}function u_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(_s(a,r)&&e.ref===t.ref){if(o_=!1,t.pendingProps=r=a,u1(e,i))e.flags&131072&&(o_=!0);else return t.lanes=e.lanes,l1(e,t,i)}}return v_(e,t,n,r,i)}function d_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return p_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&bd(t,a===null?null:a.cachePool),a===null?np():tp(t,a),cp(t);else return r=t.lanes=536870912,p_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&bd(t,null),np(),lp()):(bd(t,a.cachePool),tp(t,a),lp(),t.memoizedState=null);return s_(e,t,i,n),t.child}function f_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function p_(e,t,n,r,i){var a=yd();return a=a===null?null:{parent:ad._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&bd(t,null),np(),cp(t),e!==null&&Cu(e,t,r,!0),t.childLanes=i,null}function m_(e,t){return t=e1({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function h_(e,t,n){return ff(t,e.child,null,n),e=m_(t,t.pendingProps),e.flags|=2,up(t),t.memoizedState=null,e}function g_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(L){if(r.mode===`hidden`)return e=m_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},f_(null,e);if(sp(t),(e=I)?(e=T8(e,su),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:wl===null?null:{id:Tl,overflow:El},retryLane:536870912,hydrationErrors:null},n=ml(e),n.return=t,t.child=n,au=t,I=null)):e=null,e===null)throw lu(t);return t.lanes=536870912,null}return m_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(sp(t),a){if(t.flags&256)t.flags&=-257,t=h_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(o_||Cu(e,t,n,!1),a=(n&e.childLanes)!==0,o_||a){if(Ef.current===null){if((r=G)!==null&&(s=wn(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,nl(e,s),i4(r,e,s),a_;g4()}t=h_(e,t,n)}else e=o.treeContext,I=nx(s.nextSibling),au=t,L=!0,ou=null,su=!1,e!==null&&iu(t,e),t=m_(t,r),t.flags|=0x8001000;return t}return e=ll(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function __(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function v_(e,t,n,r,i){return Tu(t),n=Tp(e,t,n,r,void 0,i),r=nm(),e!==null&&!o_?(rm(e,t,i),l1(e,t,i)):(L&&r&&nu(t),t.flags|=1,s_(e,t,n,i),t.child)}function y_(e,t,n,r,i,a){return Tu(t),t.updateQueue=null,n=em(t,r,n,i),Ep(e),r=nm(),e!==null&&!o_?(rm(e,t,a),l1(e,t,a)):(L&&r&&nu(t),t.flags|=1,s_(e,t,n,a),t.child)}function b_(e,t,n,r,i){if(Tu(t),t.stateNode===null){var a=al,o=n.contextType;typeof o==`object`&&o&&(a=Eu(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=yg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},hf(t),o=n.contextType,a.context=typeof o==`object`&&o?Eu(o):al,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(vg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&yg.enqueueReplaceState(a,a.state,null),Cf(t,r,a,i),Sf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Sg(n,s);a.props=c;var l=a.context,u=n.contextType;o=al,typeof u==`object`&&u&&(o=Eu(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&xg(t,a,r,o),mf=!1;var f=t.memoizedState;a.state=f,Cf(t,r,a,i),Sf(),l=t.memoizedState,s||f!==l||mf?(typeof d==`function`&&(vg(t,n,d,r),l=t.memoizedState),(c=mf||bg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,gf(e,t),o=t.memoizedProps,u=Sg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=al,typeof l==`object`&&l&&(c=Eu(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&xg(t,a,r,c),mf=!1,f=t.memoizedState,a.state=f,Cf(t,r,a,i),Sf();var p=t.memoizedState;o!==d||f!==p||mf||e!==null&&e.dependencies!==null&&wu(e.dependencies)?(typeof s==`function`&&(vg(t,n,s,r),p=t.memoizedState),(u=mf||bg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&wu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,__(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=ff(t,e.child,null,i),t.child=ff(t,null,n,i)):s_(e,t,n,i),t.memoizedState=a.state,e=t.child):e=l1(e,t,i),e}function x_(e,t,n,r){return pu(),t.flags|=256,s_(e,t,n,r),t.child}var S_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function C_(e){return{baseLanes:e,cachePool:xd()}}function w_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=s2),e}function T_(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(dp.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(L){if(i?op(t):lp(),(e=I)?(e=T8(e,su),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:wl===null?null:{id:Tl,overflow:El},retryLane:536870912,hydrationErrors:null},n=ml(e),n.return=t,t.child=n,au=t,I=null)):e=null,e===null)throw lu(t);return t.lanes=ex(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(lp(),i=t.mode,a=e1({mode:`hidden`,children:a},i),r=fl(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=C_(n),r.childLanes=w_(e,o,n),t.memoizedState=S_,f_(null,r)):(op(t),E_(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return n1(e,t,a,o,r,c,s,n)}return i?(lp(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=ll(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=fl(i,a,n,null),i.flags|=2):i=ll(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,f_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=C_(n):((a=i.cachePool)===null?a=xd():(s=ad._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=w_(e,o,n),t.memoizedState=S_,f_(e.child,r)):(op(t),n=e.child,e=n.sibling,n=ll(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function E_(e,t){return t=e1({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function e1(e,t){return e=sl(22,e,null,t),e.lanes=0,e}function t1(e,t,n){return ff(t,e.child,null,n),e=E_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function n1(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(op(t),t.flags&=-257,t1(e,t,c)):t.memoizedState===null?(lp(),o=a.fallback,s=t.mode,a=e1({mode:`visible`,children:a.children},s),o=fl(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,ff(t,e.child,null,c),a=t.child,a.memoizedState=C_(c),a.childLanes=w_(e,r,c),t.memoizedState=S_,f_(null,a)):(lp(),t.child=e.child,t.flags|=128,null);if(op(t),ex(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,hu({value:a,source:null,stack:null})),t1(e,t,c)}if(o_||Cu(e,t,c,!1),r=(c&e.childLanes)!==0,o_||r){if(Ef.current!==null)return t1(e,t,c);if((r=G)!==null&&(a=wn(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,nl(e,a),i4(r,e,a),a_;return E8(o)||g4(),t1(e,t,c)}return E8(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,I=nx(o.nextSibling),au=t,L=!0,ou=null,su=!1,e!==null&&iu(t,e),t=E_(t,a.children),t.flags|=0x8001000,t)}function r1(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),xu(e.return,t,n)}function i1(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&mp(n)===null&&(t=e),e=e.sibling}return t}function a1(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function o1(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function s1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=dp.current;if(t.flags&128)return fp(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,fp(t,o),i===`backwards`&&e!==null?(o1(e),s_(e,t,r,n),o1(e)):s_(e,t,r,n),r=L?xl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&r1(e,n,t);else if(e.tag===19)r1(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=i1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,o1(t)),a1(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&mp(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}a1(t,!0,n,null,a,r);break;case`together`:a1(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=i1(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),a1(t,!1,i,n,a,r)}return t.child}function c1(e,t,n){var r=t.pendingProps;return yu(t,t.type,r.value),s_(e,t,r.children,n),t.child}function l1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),i2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Cu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=ll(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ll(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function u1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&wu(e))}function d1(e,t,n){switch(t.tag){case 3:st(t,t.stateNode.containerInfo),yu(t,ad,e.memoizedState.cache),pu();break;case 27:case 5:lt(t);break;case 4:st(t,t.stateNode.containerInfo);break;case 10:yu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,sp(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return op(t),t.flags|=128,null;r=Cu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?T_(e,t,n):(op(t),(e=l1(e,t,n))===null?null:e.sibling)}op(t);break;case 19:if(t.flags&128)return s1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Cu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return s1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),fp(t,dp.current),r)break;return null;case 22:return t.lanes=0,d_(e,t,n,t.pendingProps);case 24:yu(t,ad,e.memoizedState.cache)}return l1(e,t,n)}function f1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)o_=!0;else{if(!u1(e,n)&&!(t.flags&128))return o_=!1,d1(e,t,n);o_=!!(e.flags&131072)}}else o_=!1,L&&t.flags&1048576&&tu(t,xl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=tf(t.elementType),t.type=e,typeof e==`function`)cl(e)?(r=Sg(e,r),t.tag=1,t=b_(null,t,e,r,n)):(t.tag=0,t=v_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ue){t.tag=11,t=c_(null,t,e,r,n);break e}if(a===pe){t.tag=14,t=l_(null,t,e,r,n);break e}if(a===le){t.tag=10,t.type=e,t=c1(null,t,n);break e}}throw t=Ce(e)||e,Error(i(306,t,``))}}return t;case 0:return v_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Sg(r,t.pendingProps),b_(e,t,r,a,n);case 3:e:{if(st(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,gf(e,t),Cf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,yu(t,ad,r),r!==o.cache&&Su(t,[ad],n,!0),Sf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=x_(e,t,r,n);break e}if(r!==a){a=_l(Error(i(424)),t),hu(a),t=x_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,I=nx(e.firstChild),au=t,L=!0,ou=null,su=!0,n=pf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(pu(),r===a){t=l1(e,t,n);break e}s_(e,t,r,n)}t=t.child}return t;case 26:return __(e,t),e===null?(n=gx(t.type,null,t.pendingProps,null))?t.memoizedState=n:L||(t.stateNode=ob(t.type,t.pendingProps,at.current,t)):t.memoizedState=gx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return lt(t),e===null&&L&&(r=t.stateNode=sx(t.type,t.pendingProps,at.current),au=t,su=!0,a=I,hb(t.type)?(rx=a,I=nx(r.firstChild)):I=a),s_(e,t,t.pendingProps.children,n),__(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&L&&((a=r=I)&&((r=C8(r,t.type,t.pendingProps,su))===null?a=!1:(t.stateNode=r,au=t,I=nx(r.firstChild),su=!1,a=!0)),a||lu(t)),lt(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,sb(a,o)?r=null:s!==null&&sb(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Tp(e,t,tm,null,null,n),_5._currentValue=a),__(e,t),s_(e,t,r,n),t.child;case 6:return e===null&&L&&((e=n=I)&&((n=w8(n,t.pendingProps,su))===null?e=!1:(t.stateNode=n,au=t,I=null,e=!0)),e||lu(t)),null;case 13:return T_(e,t,n);case 4:return st(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ff(t,null,r,n):s_(e,t,r,n),t.child;case 11:return c_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,__(e,t),s_(e,t,r,n),t.child;case 8:case 12:return s_(e,t,t.pendingProps.children,n),t.child;case 10:return c1(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Tu(t),a=Eu(a),r=r(a),t.flags|=1,s_(e,t,r,n),t.child;case 14:return l_(e,t,t.type,t.pendingProps,n);case 15:return u_(e,t,t.type,t.pendingProps,n);case 19:return s1(e,t,n);case 31:return g_(e,t,n);case 22:return d_(e,t,n,t.pendingProps);case 24:return Tu(t),r=Eu(ad),e===null?((a=yd())===null&&(a=G,o=od(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},hf(t),yu(t,ad,a)):((e.lanes&n)!==0&&(gf(e,t),Cf(t,null,null,n),Sf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,yu(t,ad,r),r!==a.cache&&Su(t,[ad],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),yu(t,ad,r))),s_(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:L&&nu(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:__(e,t),s_(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function p1(e){e.flags|=4}function m1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?i5(t,r):i5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(p4())e.flags|=8192;else throw nf=Td,Cd}}else e.flags&=-16777217}function h1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a5(t)){if(p4())e.flags|=8192;else throw nf=Td,Cd}}function g1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:O(),e.lanes|=t,c2|=t)}function _1(e,t){if(!L)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function v1(e,t,n){var r=t.pendingProps;switch(ru(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),bu(ad),ct(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(fu(t)?p1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,mu())),V(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(p1(t),o===null?(V(t),m1(t,a,null,r,n)):(V(t),h1(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(p1(t),V(t),h1(t,o)):((e=e.memoizedProps)!==r&&p1(t),V(t),m1(t,a,e,r,n)),null;case 27:if(ut(t),n=at.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&p1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}e=rt.current,fu(t)?uu(t,e):(e=sx(a,r,n),t.stateNode=e,p1(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(ut(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&p1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),t.subtreeFlags&=-33554433,null}if(o=rt.current,fu(t))uu(t,o);else{var s=rb(at.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[A]=t,o[j]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,C6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&p1(t)}}return V(t),t.subtreeFlags&=-33554433,m1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&p1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=at.current,fu(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=au)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[A]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||x6(e.nodeValue,n)))||lu(t,!0)}else e=rb(e).createTextNode(r),e[A]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=fu(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[A]=t}else pu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=mu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(up(t),t):(up(t),null);if(t.flags&128)throw Error(i(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=fu(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[A]=t}else pu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),a=!1}else a=mu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(up(t),t):(up(t),null)}return up(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),g1(t,t.updateQueue),V(t),null);case 4:return ct(),e===null&&d6(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return bu(t.type),V(t),null;case 19:if(pp(t),(r=t.memoizedState)===null)return V(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)_1(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=mp(e))!==null){for(t.flags|=128,_1(r,!1),e=o.updateQueue,t.updateQueue=e,g1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ul(n,e),n=n.sibling;return fp(t,dp.current&1|2),L&&eu(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ct()>m2&&(t.flags|=128,a=!0,_1(r,!1),t.lanes=4194304)}}else{if(!a){if((e=mp(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,g1(t,e),_1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!L)return V(t),null}else 2*Ct()-r.renderingStartTime>m2&&n!==536870912&&(t.flags|=128,a=!0,_1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ct(),e.sibling=null,o=dp.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||L?fp(t,o):(n=o,D(ip,t),D(dp,n),ap===null&&(ap=t)),L&&eu(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return up(t),rp(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),(n=t.updateQueue)!==null&&g1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&nt(vd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),bu(ad),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(i(156,t.tag))}function y1(e,t){switch(ru(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return bu(ad),ct(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ut(t),null;case 31:if(t.memoizedState!==null){if(up(t),t.alternate===null)throw Error(i(340));pu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(up(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));pu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return pp(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return ct(),null;case 10:return bu(t.type),null;case 22:case 23:return up(t),rp(),e!==null&&nt(vd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return bu(ad),null;default:return null}}function b1(e,t){switch(ru(t),t.tag){case 3:bu(ad),ct();break;case 26:case 27:case 5:ut(t);break;case 4:ct();break;case 31:t.memoizedState!==null&&up(t);break;case 13:up(t);break;case 19:pp(t);break;case 10:bu(t.type);break;case 22:case 23:up(t),rp(),e!==null&&nt(vd);break;case 24:bu(ad)}}function x1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function S1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function C1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Tf(t,n)}catch(t){Z(e,e.return,t)}}}function w1(e,t,n){n.props=Sg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function T1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=yc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=e8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new t8(e);p(e.child,!1,v8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function E1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function e0(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)b8(e.stateNode,t[n])}function t0(e){for(var t=e.return;t!==null&&(i0(t)&&b8(e.stateNode,t.stateNode),!r0(t));)t=t.return}function n0(e){for(var t=e.return;t!==null&&(i0(t)&&x8(e.stateNode,t.stateNode),!r0(t));)t=t.return}function r0(e){return e.tag===5||e.tag===3||e.tag===27}function i0(e){return e&&e.tag===7&&e.stateNode!==null}function a0(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function o0(e,t,n){try{var r=e.stateNode;T6(r,e.type,n,t),r[j]=t}catch(t){Z(e,e.return,t)}}function s0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&hb(e.type)||e.tag===4}function c0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||s0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&hb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function l0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=bi)),e0(e,r),N=!0;else if(i!==4&&(i===27&&(e0(e,r),r=null,hb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(l0(e,t,n,r),e=e.sibling;e!==null;)l0(e,t,n,r),e=e.sibling}function u0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),e0(e,r),N=!0;else if(i!==4&&(i===27&&(e0(e,r),r=null,hb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(u0(e,t,n,r),e=e.sibling;e!==null;)u0(e,t,n,r),e=e.sibling}function d0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);C6(t,r,n),t[A]=e,t[j]=n}catch(t){Z(e,e.return,t)}}var f0=!1,p0=null;function m0(e){(e.tag===30||e.subtreeFlags&33554432)&&(f0=!0)}var h0=null;function g0(){var e=h0;return h0=null,e}var _0=0;function v0(e,t,n,r,i){return _0=0,y0(e.child,t,n,r,i)}function y0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=xb(o);r.push(s),s.view&&(a=!0)}else a||xb(o).view&&(a=!0);f0=!0,vb(o,_0===0?t:t+`_`+_0,n),_0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||y0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function b0(e,t){for(;e!==null;)e.tag===5?yb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||b0(e.child,t),e=e.sibling}function x0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(x0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=xc(t.default,t.share))!==`none`&&(v0(e,n,t,null,!1)||b0(e.child,!1))}e=e.sibling}}function S0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=yc(r,n),a=xc(r.default,n.paired?r.share:r.enter);a===`none`?x0(e):v0(e,i,a,null,!1)?(x0(e),n.paired||t||r4(e,r.onEnter)):b0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)S0(e,t),e=e.sibling;else x0(e)}function C0(e){if(p0!==null&&p0.size!==0){var t=p0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=xc(n.default,n.share);if(a!==`none`&&(v0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,r4(e,n.onShare)):b0(e.child,!1)),t.delete(r),t.size===0)break}}}C0(e)}e=e.sibling}}}function w0(e){if(e.tag===30){var t=e.memoizedProps,n=yc(t,e.stateNode),r=p0===null?void 0:p0.get(n),i=xc(t.default,r===void 0?t.exit:t.share);i!==`none`&&(v0(e,n,i,null,!1)?r===void 0?r4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,p0.delete(n),r4(e,t.onShare)):b0(e.child,!1)),p0!==null&&C0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)w0(e),e=e.sibling;else p0!==null&&C0(e)}function T0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=yc(t,e.stateNode);t=xc(t.default,t.update),e.flags&=-5,t!==`none`&&v0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&T0(e);e=e.sibling}}function E0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,b0(e.child,!1))}E0(e)}e=e.sibling}}function ev(e){if(e.tag===30)e.stateNode.paired=null,b0(e.child,!1),E0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ev(e),e=e.sibling;else E0(e)}function tv(e){for(e=e.child;e!==null;)e.tag===30?b0(e.child,!1):e.subtreeFlags&33554432&&tv(e),e=e.sibling}function nv(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&_0<a.length){var l=a[_0],u=xb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&vb(c,_0===0?n:n+`_`+_0,i),s&&e.flags&4||(h0===null&&(h0=[]),h0.push(c,_0===0?r:r+`_`+_0,t.memoizedProps)),_0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:nv(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function rv(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=yc(n,r),a=xc(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Sb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;_0=0,i=nv(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||r4(e,n.onUpdate))}else e.subtreeFlags&33554432&&rv(e,t);e=e.sibling}}var iv=!1,H=!1,av=!1,ov=!1,sv=typeof WeakSet==`function`?WeakSet:Set,cv=null,lv=!1,uv=!1,dv=!1,fv=!1;function pv(e,t,n){if(e=e.containerInfo,tb=T5,e=Ss(e),Cs(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(nb={focusedElem:e,selectionRange:r},T5=!1,n=(n&335544064)===n,cv=t,t=n?9270:1024;cv!==null;){if(e=cv,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&w0(r[a]);if(e.alternate===null&&e.flags&2)n&&m0(e),mv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&w0(r),mv(n);continue}if(r!==null&&r.memoizedState!==null){n&&m0(e),mv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,cv=r):(n&&T0(e),mv(n))}}p0=null}function mv(e){for(;cv!==null;){var t=cv,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=Sg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)S8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:S8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=yc(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=xc(a.default,a.update))!==`none`&&v0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,cv=r;break}cv=t.return}}function hv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:sy(e,n),r&4&&x1(5,n);break;case 1:if(sy(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Sg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&C1(n),r&512&&T1(n,n.return);break;case 3:if(sy(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Tf(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&d0(n);case 26:case 5:sy(e,n),t===null&&r&4&&a0(n),r&512&&T1(n,n.return);break;case 12:sy(e,n);break;case 31:sy(e,n),r&4&&Cv(e,n);break;case 13:sy(e,n),r&4&&wv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=p3.bind(null,n),tx(e,n));break;case 22:if(!(r=n.memoizedState!==null||iv)){var a=t!==null&&t.memoizedState!==null||H;t=iv,i=H,iv=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),ly(e,n,r)):sy(e,n),iv=t,H=i}break;case 30:sy(e,n),r&512&&T1(n,n.return);break;case 7:r&512&&T1(n,n.return);default:sy(e,n)}}function gv(e,t){for(e=e.child;e!==null;)_v(e,t),e=e.sibling}function _v(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}vv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,N=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?_b(s,!0):_b(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&gv(e,t);break;default:gv(e,t)}}function vv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:_v(n,r);break e;case 22:n.memoizedState===null&&vv(n,r);break e;default:vv(n,r)}}e=e.sibling}}function yv(e){var t=e.alternate;t!==null&&(e.alternate=null,yv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&ur(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,bv=!1;function xv(e,t,n){for(n=n.child;n!==null;)Sv(e,t,n),n=n.sibling}function Sv(e,t,n){if(sn&&typeof sn.onCommitFiberUnmount==`function`)try{sn.onCommitFiberUnmount(on,n)}catch{}switch(n.tag){case 26:H||E1(n,t),xv(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:H||E1(n,t),n0(n);var r=U,i=bv;hb(n.type)&&(U=n.stateNode,bv=!1),xv(e,t,n),cx(n.stateNode,n.type,n.memoizedProps),U=r,bv=i;break;case 5:H||E1(n,t),n0(n);case 6:if(n.tag===6&&n0(n),r=U,i=bv,U=null,xv(e,t,n),U=r,bv=i,U!==null){if(bv)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),N=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),N=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(bv?(e=U,gb(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),w7(e)):gb(U,n.stateNode));break;case 4:r=U,i=bv,U=n.stateNode.containerInfo,bv=!0,xv(e,t,n),U=r,bv=i;break;case 0:case 11:case 14:case 15:S1(2,n,t),H||S1(4,n,t),xv(e,t,n);break;case 1:H||(E1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&w1(n,t,r)),xv(e,t,n);break;case 21:xv(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,xv(e,t,n),H=r;break;case 30:E1(n,t),xv(e,t,n);break;case 7:H||E1(n,t),xv(e,t,n);break;default:xv(e,t,n)}}function Cv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{w7(e)}catch(e){Z(t,t.return,e)}}}function wv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{w7(e)}catch(e){Z(t,t.return,e)}}function Tv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new sv),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new sv),t;default:throw Error(i(435,e.tag))}}function Ev(e,t){var n=Tv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=m3.bind(null,e,t);t.then(r,r)}})}function ey(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(hb(l.type)){U=l.stateNode,bv=!1;break e}break;case 5:U=l.stateNode,bv=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,bv=!0;break e}l=l.return}if(U===null)throw Error(i(160));Sv(s,c,o),U=null,bv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ny(t,e,n),t=t.sibling}var ty=null;function ny(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}ey(t,e,n),ry(e),a&4&&(S1(3,e,e.return),x1(3,e),S1(5,e,e.return));break;case 1:ey(t,e,n),ry(e),a&512&&(H||r===null||E1(r,r.return)),a&64&&iv&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=ty,ey(t,e,n),ry(e),a&512&&(H||r===null||E1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(iv)e.stateNode=ob(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[cr]||r[A]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),C6(r,t,n),r[A]=e,M(r),t=r;break e;case`link`:if(o=t5(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=t5(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),C6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[A]=e,M(r),t=r}e.stateNode=t}}else iv||n5(o,e.type,e.stateNode)}else e.stateNode=Cx(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&o0(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||H||t.parentNode.removeChild(t):a.count--,n===null?iv||n5(o,e.type,e.stateNode):Cx(o,n,e.memoizedProps))}break;case 27:ey(t,e,n),ry(e),a&512&&(H||r===null||E1(r,r.return)),r!==null&&a&4&&o0(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=av,av=!1,ey(t,e,n),av=o,ry(e),a&512&&(H||r===null||E1(r,r.return)),e.flags&32){t=e.stateNode;try{mi(t,``),N=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,o0(e,t,r===null?t:r.memoizedProps)),a&1024&&(ov=!0);break;case 6:if(ey(t,e,n),ry(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,N=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(N=!1,e5=null,o=ty,ty=fx(t.containerInfo),ey(t,e,n),ty=o,ry(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{w7(t.containerInfo)}catch(t){Z(e,e.return,t)}ov&&(ov=!1,iy(e)),N=!1;break;case 4:a=av,av=iv,r=wr(),o=ty,ty=fx(e.stateNode.containerInfo),ey(t,e,n),ry(e),ty=o,N&&uv&&(dv=!0),N=r,av=a;break;case 12:ey(t,e,n),ry(e);break;case 31:ey(t,e,n),ry(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 13:ey(t,e,n),ry(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(f2=Ct()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=iv,l=H,u=av;iv=c||o,av=u||o,H=l||s,ey(t,e,n),H=l,av=u,iv=c,ry(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||iv||H||(t=s||H,n=iv,r=H,iv=o||iv,H=t,cy(e,2),iv=n,H=r),!o&&av||gv(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,Ev(e,n));break;case 19:ey(t,e,n),ry(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Ev(e,t));break;case 30:a&512&&(H||r===null||E1(r,r.return)),a=wr(),o=uv,s=(n&335544064)===n,c=e.memoizedProps,uv=s&&xc(c.default,c.update)!==`none`,ey(t,e,n),ry(e),s&&r!==null&&N&&(e.flags|=4),uv=o,N=a;break;case 21:break;case 7:a&512&&(H||r===null||E1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ey(t,e,n),ry(e)}}function ry(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(s0(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(i0(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(r0(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;u0(e,c0(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(mi(l,``),n.flags&=-33),u0(e,c0(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;l0(e,c0(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function iy(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;iy(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,T5=!0,t.reset(),T5=!1),e=e.sibling}}function ay(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)oy(t,e),t=t.sibling;else rv(t,!1)}function oy(e,t){var n=e.alternate;if(n===null)S0(e,!1);else switch(e.tag){case 3:if(fv=lv=!1,g0(),ay(t,e),!lv&&!dv){if((e=h0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];yb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),fv=!0}h0=null;break;case 5:ay(t,e);break;case 4:r=lv,lv=!1,ay(t,e),lv&&(dv=!0),lv=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ay(t,e):S0(e,!1));break;case 30:r=lv,i=g0(),lv=!1,ay(t,e),lv&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=yc(a,o),o=yc(n.memoizedProps,o);var s=xc(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,_0=0,t=nv(e,n,t,o,s,a,!0),_0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(r4(e,e.memoizedProps.onUpdate),h0=i):i!==null&&(i.push.apply(i,h0),h0=i),lv=e.flags&32?!0:r;break;default:ay(t,e)}}function sy(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hv(e,t.alternate,t),t=t.sibling}function cy(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:S1(4,n,n.return),cy(n,r);break;case 1:E1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&w1(n,n.return,i),cy(n,r);break;case 27:r&2&&cx(n.stateNode,n.type,n.memoizedProps);case 5:E1(n,n.return),n.tag!==5&&n.tag!==27||n0(n),cy(n,r);break;case 6:n0(n);break;case 26:E1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),cy(n,r);break;case 22:n.memoizedState===null&&cy(n,r);break;case 30:E1(n,n.return),cy(n,r);break;case 7:E1(n,n.return);default:cy(n,r)}e=e.sibling}}function ly(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:ly(i,a,n),x1(4,a);break;case 1:if(ly(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)wf(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&C1(a),T1(a,a.return);break;case 27:n&2&&d0(a);case 5:a.tag!==5&&a.tag!==27||t0(a),ly(i,a,n),s&&r===null&&o&4&&a0(a),T1(a,a.return);break;case 6:t0(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||iv||n5(fx(c.ownerDocument),a.type,c),ly(i,a,n),s&&r===null&&o&4&&a0(a),T1(a,a.return);break;case 12:ly(i,a,n);break;case 31:ly(i,a,n),s&&o&4&&Cv(i,a);break;case 13:ly(i,a,n),s&&o&4&&wv(i,a);break;case 22:a.memoizedState===null&&ly(i,a,n),T1(a,a.return);break;case 30:ly(i,a,n),T1(a,a.return);break;case 7:T1(a,a.return);default:ly(i,a,n)}t=t.sibling}}function uy(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&sd(n))}function dy(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&sd(e))}function fy(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)py(e,t,n,r),t=t.sibling;else i&&tv(t)}function py(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ev(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:fy(e,t,n,r),a&2048&&x1(9,t);break;case 1:fy(e,t,n,r);break;case 3:fy(e,t,n,r),i&&fv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&sd(a)));break;case 12:if(a&2048){fy(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else fy(e,t,n,r);break;case 31:case 13:fy(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ev(t),o._visibility&2?fy(e,t,n,r):(o._visibility|=2,my(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ev(s),o._visibility&2?fy(e,t,n,r):hy(e,t)),a&2048&&uy(s,t);break;case 24:fy(e,t,n,r),a&2048&&dy(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(b0(a.child,!0),b0(t.child,!0)),fy(e,t,n,r);break;default:fy(e,t,n,r)}}function my(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:my(a,o,s,c,i),x1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,my(a,o,s,c,i)):u._visibility&2?my(a,o,s,c,i):hy(a,o),i&&l&2048&&uy(o.alternate,o);break;case 24:my(a,o,s,c,i),i&&l&2048&&dy(o.alternate,o);break;default:my(a,o,s,c,i)}t=t.sibling}}function hy(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:hy(n,r),i&2048&&uy(r.alternate,r);break;case 24:hy(n,r),i&2048&&dy(r.alternate,r);break;default:hy(n,r)}t=t.sibling}}var gy=8192;function _y(e,t,n){if(e.subtreeFlags&gy)for(e=e.child;e!==null;)vy(e,t,n),e=e.sibling}function vy(e,t,n){switch(e.tag){case 26:_y(e,t,n),e.flags&gy&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&s5(n,e)):c5(n,ty,e.memoizedState,e.memoizedProps));break;case 5:_y(e,t,n),e.flags&gy&&(e=e.stateNode,(t&335544128)===t&&s5(n,e));break;case 3:case 4:var r=ty;ty=fx(e.stateNode.containerInfo),_y(e,t,n),ty=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=gy,gy=16777216,_y(e,t,n),gy=r):_y(e,t,n));break;case 30:if((e.flags&gy)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,p0===null&&(p0=new Map),p0.set(r,i)}_y(e,t,n);break;default:_y(e,t,n)}}function yy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function by(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cv=r,Cy(r,e)}yy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xy(e),e=e.sibling}function xy(e){switch(e.tag){case 0:case 11:case 15:by(e),e.flags&2048&&S1(9,e,e.return);break;case 3:case 12:by(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Sy(e)):by(e);break;default:by(e)}}function Sy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];cv=r,Cy(r,e)}yy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:S1(8,t,t.return),Sy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,Sy(t));break;default:Sy(t)}e=e.sibling}}function Cy(e,t){for(;cv!==null;){var n=cv;switch(n.tag){case 0:case 11:case 15:S1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:sd(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,cv=r;else for(n=e;cv!==null;){r=cv;var i=r.sibling,a=r.return;if(yv(r),r===n){cv=null;break}if(i!==null){i.return=a,cv=i;break}cv=a}}}var wy={getCacheForType:function(e){var t=Eu(ad),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Eu(ad).controller.signal}},Ty=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,Ey=null,e2=!1,t2=!1,n2=!1,r2=0,Y=0,i2=0,a2=0,o2=0,s2=0,c2=0,l2=null,u2=null,d2=!1,f2=0,p2=0,m2=1/0,h2=null,g2=null,X=0,_2=null,v2=null,y2=0,b2=0,x2=null,S2=null,C2=null,w2=null,T2=null,E2=0,e4=null;function t4(){return W&2&&q!==0?q&-q:T.T===null?er():t6()}function n4(){if(s2===0){if(!(q&536870912)||L){var e=pn;!((pn<<=1)&3932160)&&(pn=262144),s2=e}else s2=536870912}return(e=ip.current)!==null&&(e.flags|=32),s2}function r4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=e8(yc(e.memoizedProps,n))),w2===null&&(w2=[]),w2.push(t.bind(null,r))}}function i4(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(d4(e,0),c4(e,q,s2,!1)),xn(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(a2|=n),Y===4&&c4(e,q,s2,!1)),x3(e))}function a4(e,t,n){if(W&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||_n(e,t),a=r?y4(e,t):_4(e,t,!0),o=r;do{if(a===0){t2&&!r&&c4(e,t,0,!1);break}if(n=e.current.alternate,o&&!s4(n))a=_4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=l2;var l=c.current.memoizedState.isDehydrated;if(l&&(d4(c,s).flags|=256),(s=_4(c,s,!1))!==2&&s!==6){if(n2&&!l){c.errorRecoveryDisabledLanes|=o,a2|=o,a=4;break e}o=u2,u2=a,o!==null&&(u2===null?u2=o:u2.push.apply(u2,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){d4(e,0),c4(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:c4(r,t,s2,!e2);break e;case 2:u2=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=f2+300-Ct(),10<a)){if(c4(r,t,s2,!e2),gn(r,0,!0)!==0)break e;y2=t,r.timeoutHandle=lb(o4.bind(null,r,n,u2,h2,d2,t,s2,a2,c2,e2,o,`Throttled`,-0,0),a);break e}o4(r,n,u2,h2,d2,t,s2,a2,c2,e2,o,null,-0,0)}break}}while(1);x3(e)}function o4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:bi},p0=null,vy(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=f5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?f2-Ct():(a&4194048)===a?p2-Ct():0,(m=u5(d,m))!==null)?(y2=a,e.cancelPendingCommit=m(E4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),c4(e,a,o,!l)):E4(e,t,a,n,r,i,o,s,c,l,u,d)}function s4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!gs(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function c4(e,t,n,r){t=vn(e,t),t&=~o2,t&=~a2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-ln(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Sn(e,n,t)}function l4(){return W&6?!0:(S3(0,!1),!1)}function u4(){if(K!==null){if(J===0)var e=K.return;else e=K,vu=_u=null,im(e),of=null,sf=0,e=K;for(;e!==null;)b1(e.alternate,e),e=e.return;K=null}}function d4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ub(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),y2=0,u4(),G=e,K=n=ll(e.current,null),q=t,J=0,Ey=null,e2=!1,t2=_n(e,t),n2=!1,c2=s2=o2=a2=i2=Y=0,u2=l2=null,d2=!1,r2=vn(e,t),Ec(),n}function f4(e,t){R=null,T.H=mg,t===Sd||t===wd?(t=rf(),J=3):t===Cd?(t=rf(),J=4):J=t===a_?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Ey=t,K===null&&(Y=1,Eg(e,_l(t,e.current)))}function p4(){var e=ip.current;return e===null?!0:(q&4194048)===q?ap===null:(q&62914560)===q||q&536870912?e===ap:!1}function m4(){var e=T.H;return T.H=mg,e===null?mg:e}function h4(){var e=T.A;return T.A=wy,e}function g4(){Y=4,e2||(q&4194048)!==q&&ip.current!==null||(t2=!0),!(i2&0x7ffffff)&&!(a2&0x7ffffff)||G===null||c4(G,q,s2,!1)}function _4(e,t,n){var r=W;W|=2;var i=m4(),a=h4();(G!==e||q!==t)&&(h2=null,d4(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=Ey;switch(J){case 8:u4(),o=6;break e;case 3:case 2:case 9:case 6:ip.current===null&&(t=!0);var l=J;if(J=0,Ey=null,C4(e,s,c,l),n&&t2){o=0;break e}break;default:l=J,J=0,Ey=null,C4(e,s,c,l)}}v4(),o=Y;break}catch(t){f4(e,t)}while(1);return t&&e.shellSuspendCounter++,vu=_u=null,W=r,T.H=i,T.A=a,K===null&&(G=null,q=0,Ec()),o}function v4(){for(;K!==null;)x4(K)}function y4(e,t){var n=W;W|=2;var r=m4(),a=h4();G!==e||q!==t?(h2=null,m2=Ct()+500,d4(e,t)):t2=_n(e,t);e:do try{if(J!==0&&K!==null){t=K;var o=Ey;t:switch(J){case 1:J=0,Ey=null,C4(e,t,o,1);break;case 2:case 9:if(Ed(o)){J=0,Ey=null,S4(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),x3(e)},o.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:Ed(o)?(J=0,Ey=null,S4(t)):(J=0,Ey=null,C4(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?a5(s):c.stateNode.complete){J=0,Ey=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,w4(u))}break t}}J=0,Ey=null,C4(e,t,o,5);break;case 6:J=0,Ey=null,C4(e,t,o,6);break;case 8:u4(),Y=6;break e;default:throw Error(i(462))}}b4();break}catch(t){f4(e,t)}while(1);return vu=_u=null,T.H=r,T.A=a,W=n,K===null?(G=null,q=0,Ec(),Y):0}function b4(){for(;K!==null&&!xt();)x4(K)}function x4(e){var t=f1(e.alternate,e,r2);e.memoizedProps=e.pendingProps,t===null?w4(e):K=t}function S4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=y_(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=y_(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:im(t);var r=t;r===au&&(L?(du(r),r.tag===5&&r.stateNode!=null&&(I=r.stateNode)):(du(r),L=!0));default:b1(n,t),t=K=ul(t,r2),t=f1(n,t,r2)}e.memoizedProps=e.pendingProps,t===null?w4(e):K=t}function C4(e,t,n,r){vu=_u=null,im(t),of=null,sf=0;var i=t.return;try{if(i_(e,i,t,n,q)){Y=1,Eg(e,_l(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,Eg(e,_l(n,e.current)),K=null;return}t.flags&32768?(L||r===1?e=!0:t2||q&536870912?e=!1:(e2=e=!0,(r===2||r===9||r===3||r===6)&&(r=ip.current)!==null&&r.tag===13&&(r.flags|=16384)),T4(t,e)):w4(t)}function w4(e){var t=e;do{if(t.flags&32768){T4(t,e2);return}e=t.return;var n=v1(t.alternate,t,r2);if(n!==null){K=n;return}if((t=t.sibling)!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function T4(e,t){do{var n=y1(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function E4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do s3();while(X!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===G&&(K=G=null,q=0),v2=t,_2=e,y2=n,x2=a,S2=r,e3(e,t,n,s,c,l,f)}}function e3(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(b2=s,s|=Tc,k(e,n,s,r,i,a),w2=null,(n&335544064)===n?(T2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(T2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return yt(e,t)}(en,function(){return c3(),null})):(e.callbackNode=null,e.callbackPriority=0),f0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,i=E.p,E.p=2,a=W,W|=4;try{pv(e,t,n)}finally{W=a,E.p=i,T.T=r}}X=1,f0?C2=Tb(o,e.containerInfo,T2,r3,i3,n3,a3,c3,t3,null,null):(r3(),i3(),a3())}function t3(e){X!==0&&(0,_2.onRecoverableError)(e,{componentStack:null})}function n3(){X===3&&(X=0,oy(v2,_2),X=4)}function r3(){if(X===1){X=0;var e=_2,t=v2,n=y2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=T.T,T.T=null;var i=E.p;E.p=2;var a=W;W|=4;try{uv=dv=!1,ny(t,e,n),n=nb;var o=Ss(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&xs(s.ownerDocument.documentElement,s)){if(c!==null&&Cs(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=bs(s,h),v=bs(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}T5=!!tb,nb=tb=null}finally{W=a,E.p=i,T.T=r}}e.current=t,X=2}}function i3(){if(X===2){X=0;var e=_2,t=v2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=W;W|=4;try{hv(e,t.alternate,t)}finally{W=i,E.p=r,T.T=n}}X=3}}function a3(){if(X===4||X===3){X=0;var e=C2;C2=null,St();var t=_2,n=v2,r=y2,i=S2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,v2=_2=null,o3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(g2=null),En(r),n=n.stateNode,sn&&typeof sn.onCommitFiberRoot==`function`)try{sn.onCommitFiberRoot(on,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=T.T,a=E.p,E.p=2,T.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{T.T=n,E.p=a}}if(i=w2,o=T2,T2=null,i!==null&&(w2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);y2&3&&s3(),x3(t),a=t.pendingLanes,r&261930&&a&42?t===e4?E2++:(E2=0,e4=t):(E2=0,e4=null),S3(0,!1)}}function o3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,sd(t))}function s3(){return C2!==null&&(C2.skipTransition(),C2=null),r3(),i3(),a3(),c3()}function c3(){if(X!==5)return!1;var e=_2,t=b2;b2=0;var n=En(y2),r=T.T,a=E.p;try{E.p=32>n?32:n,T.T=null,n=x2,x2=null;var o=_2,s=y2;if(X=0,v2=_2=null,y2=0,W&6)throw Error(i(331));var c=W;if(W|=4,xy(o.current),py(o,o.current,s,n),W=c,S3(0,!1),sn&&typeof sn.onPostCommitFiberRoot==`function`)try{sn.onPostCommitFiberRoot(on,o)}catch{}return!0}finally{E.p=a,T.T=r,o3(e,t)}}function l3(e,t,n){t=_l(n,t),t=t_(e.stateNode,t,2),(e=vf(e,t,2))!==null&&(xn(e,2),x3(e))}function Z(e,t,n){if(e.tag===3)l3(e,e,n);else for(;t!==null;){if(t.tag===3){l3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(g2===null||!g2.has(r))){e=_l(n,e),n=n_(2),(r=vf(t,n,2))!==null&&(r_(n,r,t,e),xn(r,2),x3(r));break}}t=t.return}}function u3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Ty;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(n2=!0,i.add(n),e=d3.bind(null,e,t,n),t.then(e,e))}function d3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Ct()-f2?W&2?o2|=n:d4(e,0):o2|=n,c2===q&&(c2=0)),x3(e)}function f3(e,t){t===0&&(t=O()),(e=nl(e,t))!==null&&(xn(e,t),x3(e))}function p3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),f3(e,n)}function m3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),f3(e,n)}var h3=null,g3=null,_3=!1,v3=!1,y3=!1,b3=0;function x3(e){e!==g3&&e.next===null&&(g3===null?h3=g3=e:g3=g3.next=e),v3=!0,_3||(_3=!0,pb(function(){W&6?yt(Tt,C3):w3()}))}function S3(e,t){if(!y3&&v3){y3=!0;do for(var n=!1,r=h3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-ln(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,e6(r,a))}else a=q,!((a=gn(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||_n(r,a)||(n=!0,e6(r,a))}r=r.next}while(n);y3=!1}}function C3(){w3()}function w3(){v3=_3=!1;var e=0;b3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==cb&&(cb=e,!0):(cb=null,!1)}()&&(e=b3);for(var t=Ct(),n=null,r=h3;r!==null;){var i=r.next,a=T3(r,t);a===0?(r.next=null,n===null?h3=i:n.next=i,i===null&&(g3=n)):(n=r,(e!==0||a&3)&&(v3=!0)),r=i}X!==0&&X!==5||S3(e,!1),b3!==0&&(b3=0)}function T3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-ln(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=yn(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=gn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&bt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||_n(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&bt(r),En(n)){case 2:case 8:n=Et;break;case 32:n=en;break;case 268435456:n=nn;break;default:n=en}return r=E3.bind(null,e),n=yt(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&bt(r),e.callbackPriority=2,e.callbackNode=null,2}function E3(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(s3()&&e.callbackNode!==n)return null;var r=q;return(r=gn(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(a4(e,r,t),T3(e,Ct()),e.callbackNode!=null&&e.callbackNode===n?E3.bind(null,e):null)}function e6(e,t){if(s3())return null;a4(e,t,!0)}function t6(){if(b3===0){var e=fd;e===0&&(e=fn,!((fn<<=1)&261888)&&(fn=256)),b3=e}return b3}function n6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:yi(e)}function r6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=n6((i[j]||null).action),o=r.submitter;o&&(t=(t=o[j]||null)?n6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new ma(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(b3!==0){var e=new FormData(i,o);eg(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),eg(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var i6=0;i6<gc.length;i6++){var a6=gc[i6];_c(a6.toLowerCase(),`on`+(a6[0].toUpperCase()+a6.slice(1)))}_c(cc,`onAnimationEnd`),_c(lc,`onAnimationIteration`),_c(uc,`onAnimationStart`),_c(`dblclick`,`onDoubleClick`),_c(`focusin`,`onFocus`),_c(`focusout`,`onBlur`),_c(dc,`onTransitionRun`),_c(fc,`onTransitionStart`),_c(pc,`onTransitionCancel`),_c(mc,`onTransitionEnd`),yr(`onMouseEnter`,[`mouseout`,`mouseover`]),yr(`onMouseLeave`,[`mouseout`,`mouseover`]),yr(`onPointerEnter`,[`pointerout`,`pointerover`]),yr(`onPointerLeave`,[`pointerout`,`pointerover`]),vr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),vr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),vr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),vr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),vr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),vr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var o6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),s6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(o6));function c6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Sc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Sc(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[ir];n===void 0&&(n=t[ir]=new Set);var r=e+`__bubble`;n.has(r)||(f6(t,e,2,!1),n.add(r))}function l6(e,t,n){var r=0;t&&(r|=4),f6(n,e,r,t)}var u6=`_reactListening`+Math.random().toString(36).slice(2);function d6(e){if(!e[u6]){e[u6]=!0,gr.forEach(function(t){t!==`selectionchange`&&(s6.has(t)||l6(t,!1,e),l6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[u6]||(t[u6]=!0,l6(`selectionchange`,!1,t))}}function f6(e,t,n,r){switch(a7(t)){case 2:var i=E5;break;case 8:i=e7;break;default:i=t7}n=i.bind(null,t,n,e),i=void 0,!ra||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function p6(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=dr(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}ea(function(){var r=o,i=Si(n),s=[];e:{var c=hc.get(e);if(c!==void 0){var l=ma,u=e;switch(e){case`keypress`:if(la(n)===0)break e;case`keydown`:case`keyup`:l=ao;break;case`focusin`:u=`focus`,l=Ca;break;case`focusout`:u=`blur`,l=Ca;break;case`beforeblur`:case`afterblur`:l=Ca;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=xa;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Sa;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=co;break;case cc:case lc:case uc:l=wa;break;case mc:l=lo;break;case`scroll`:case`scrollend`:l=ga;break;case`wheel`:l=uo;break;case`copy`:case`cut`:case`paste`:l=Ta;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=oo;break;case`submit`:l=so;break;case`toggle`:case`beforetoggle`:l=fo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=ta(m,p))!=null&&d.push(m6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==xi&&(u=n.relatedTarget||n.fromElement)&&(dr(u)||u[rr]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?dr(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=xa,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=oo,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:pr(c),h=l==null?u:pr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,dr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?re(c,l,g6):null,c!==null&&_6(s,u,c,d,!1),l!==null&&f!==null&&_6(s,f,l,d,!0)))}e:{if(c=r?pr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=as;else if(Eo(c)){if(os)_=hs;else{_=ps;var v=fs}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&gi(r.elementType)&&(_=as):_=ms;if(_&&=_(e,r)){es(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?pr(r):window,e){case`focusin`:(Eo(v)||v.contentEditable===`true`)&&(Ts=v,Es=r,ec=null);break;case`focusout`:ec=Es=Ts=null;break;case`mousedown`:tc=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:tc=!1,nc(s,n,i);break;case`selectionchange`:if(ws)break;case`keydown`:case`keyup`:nc(s,n,i)}var y;if(mo)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else So?bo(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(_o&&n.locale!==`ko`&&(So||b!==`onCompositionStart`?b===`onCompositionEnd`&&So&&(y=ca()):(aa=i,oa=`value`in aa?aa.value:aa.textContent,So=!0)),v=h6(r,b),0<v.length&&(b=new Ea(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=xo(n))!==null)&&(b.data=y))),(y=go?Co(e,n):wo(e,n))&&(b=h6(r,`onBeforeInput`),0<b.length&&(v=new Ea(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),r6(s,e,r,n,i)}c6(s,t)})}function m6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function h6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=ta(e,n))!=null&&r.unshift(m6(e,i,a)),(i=ta(e,t))!=null&&r.push(m6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function g6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=ta(n,a))!=null&&o.unshift(m6(n,l,c)):i||(l=ta(n,a))!=null&&o.push(m6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var v6=/\r\n?/g,y6=/\u0000|\uFFFD/g;function b6(e){return(typeof e==`string`?e:``+e).replace(v6,`
`).replace(y6,``)}function x6(e,t){return t=b6(t),b6(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||mi(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&mi(e,``+r);else return;break;case`className`:Er(e,`class`,r);break;case`tabIndex`:Er(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Er(e,n,r);break;case`style`:F(e,r,o);return;case`data`:if(t!==`object`){Er(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=yi(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=yi(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=bi);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=yi(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Tr(e,`popover`,r);break;case`xlinkActuate`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:ei(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:ei(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:ei(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:ei(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Tr(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=_i.get(n)||n,Tr(e,n,r);else return}N=!0}function S6(e,t,n,r,a,o){switch(n){case`style`:F(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)mi(e,r);else if(typeof r==`number`||typeof r==`bigint`)mi(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=bi);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!_r.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[j]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}N=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Tr(e,n,r)}return}N=!0}function C6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}li(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&di(e,!!r,n,!0):di(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}pi(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<o6.length;r++)Q(o6[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(gi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&S6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&$(e,t,c,r,n,null)}var w6={};function T6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(N=!0),o=m;break;case`name`:m!==f&&(N=!0),a=m;break;case`checked`:m!==f&&(N=!0),u=m;break;case`defaultChecked`:m!==f&&(N=!0),d=m;break;case`value`:m!==f&&(N=!0),s=m;break;case`defaultValue`:m!==f&&(N=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}ci(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(N=!0),p=o;break;case`defaultValue`:o!==l&&(N=!0),c=o;break;case`multiple`:o!==l&&(N=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?di(e,!!n,n?[]:``,!1):di(e,!!n,t,!0)):di(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(N=!0),p=a;break;case`defaultValue`:a!==o&&(N=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}fi(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(N=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(gi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&S6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||S6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function E6(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function eb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&E6(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&E6(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var tb=null,nb=null;function rb(e){return e.nodeType===9?e:e.ownerDocument}function ib(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ab(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function ob(e,t,n,r){return n=rb(n).createElement(e),n[A]=r,n[j]=t,C6(n,e,t),M(n),n}function sb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var cb=null,lb=typeof setTimeout==`function`?setTimeout:void 0,ub=typeof clearTimeout==`function`?clearTimeout:void 0,db=typeof Promise==`function`?Promise:void 0,fb=typeof requestAnimationFrame==`function`?requestAnimationFrame:lb,pb=typeof queueMicrotask==`function`?queueMicrotask:db===void 0?lb:function(e){return db.resolve(null).then(e).catch(mb)};function mb(e){setTimeout(function(){throw e})}function hb(e){return e===`head`}function gb(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),w7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)lx(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,lx(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[cr]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&lx(e.ownerDocument.body)}n=i}while(n);w7(t)}function _b(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function vb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function yb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function bb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xb(e){return bb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Sb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return bb(t,n,e)}function Cb(e){return e.documentElement.clientHeight}function wb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Tb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Cb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=o5(f))>l5){s.length=o;break}f=new Promise(wb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Eb(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Eb.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:S({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Eb.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Eb.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function e8(e){return{name:e,group:new Eb(`group`,e),imagePair:new Eb(`image-pair`,e),old:new Eb(`old`,e),new:new Eb(`new`,e)}}function t8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}t8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(o8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=i8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),p(this._fragmentFiber.child,!1,n8,e,s,r)}this._eventListeners=a}};function n8(e,t,n,r){return y(e).addEventListener(t,n,r),!1}t8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=o8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=i8(i.optionsOrUseCapture),p(this._fragmentFiber.child,!1,r8,e,n,i),r.splice(t,1),a!==null&&a()}};function r8(e,t,n,r){return y(e).removeEventListener(t,n,r),!1}function i8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function a8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function o8(e,t,n,r){if(e.length===0)return-1;r=a8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&a8(a.optionsOrUseCapture)===r)return i}return-1}t8.prototype.dispatchEvent=function(e){var t=h(this._fragmentFiber);if(t===null)return!0;t=y(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,i8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},t8.prototype.focus=function(e){p(this._fragmentFiber.child,!0,s8,e,void 0,void 0)};function s8(e,t){return e.tag!==6&&(e=y(e),ox(e,t))}t8.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,c8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!s8(t[n],e);n--);};function c8(e,t){return t.push(e),!1}t8.prototype.blur=function(){var e=h(this._fragmentFiber);e!==null&&(e=y(e),(e=rb(e).activeElement)!==null&&p(this._fragmentFiber.child,!1,l8,e,void 0,void 0))};function l8(e,t){return e.tag===6?!1:(e=y(e))===t||e.contains(t)?(t.blur(),!0):!1}t8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,u8,e,void 0,void 0)};function u8(e,t){return e.tag===6||(e=y(e),t.observe(e)),!1}t8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,d8,e,void 0,void 0);for(var n=t=0;n<f8.length;n++){var r=f8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):f8[t++]=r}f8.length=t}};function d8(e,t){return e.tag===6||(e=y(e),t.unobserve(e)),!1}var f8=[],p8=!1;function m8(e,t,n){f8.push({fragmentInstance:e,observer:t,instance:n}),p8||(p8=!0,function(e){fb(function(){fb(function(t){return e(t)})})}(function(){p8=!1;var e=f8;f8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}t8.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,h8,e,void 0,void 0),e};function h8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=y(e),t.push.apply(t,e.getClientRects());return!1}t8.prototype.getRootNode=function(e){var t=h(this._fragmentFiber);return t===null?this:y(t).getRootNode(e)},t8.prototype.compareDocumentPosition=function(e){var t=h(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];p(this._fragmentFiber.child,!1,c8,n,void 0,void 0);var r=y(t);if(n.length===0){if(n=r,g(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=_(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=y(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=y(n[0]),i=y(n[n.length-1]);var a=g(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||g8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function g8(e,t,n,r,i){var a=dr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=h(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=re(n,a,x))===null?t=!1:(p(t,!0,te,a,n),a=b,b=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=re(r,a,x))===null?t=!1:(p(t,!0,ne,a,r),a=b,ee=b=null,t=a!==null)),t):!1}function _8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}t8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];p(this._fragmentFiber.child,!1,c8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=_(this._fragmentFiber);if((r=n?r[1]||r[0]||h(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=y(r),_8(e,n);return}if((r=y(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=y(a),_8(a,n)):y(a).scrollIntoView(e),r+=n?-1:1}};function v8(e,t){return e=y(e),y8(e,t),!1}function y8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function b8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<f8.length;i++){var a=f8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(f8[r++]=a)}f8.length=r,n.observe(e)}),y8(e,t))}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,i8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?m8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function S8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:S8(n),ur(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function C8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[cr])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=nx(e.nextSibling))===null)break}return null}function w8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=nx(e.nextSibling))===null)return null;return e}function T8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=nx(e.nextSibling))===null)return null;return e}function E8(e){return e.data===`$?`||e.data===`$~`}function ex(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function tx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function nx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var rx=null;function ix(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return nx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ax(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ox(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function sx(e,t,n){switch(t=rb(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function cx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,w6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===bi&&(e.onclick=null),ur(e)}function lx(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ur(e)}var ux=new Map,dx=new Set;function fx(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var px=E.d;E.d={f:function(){var e=px.f(),t=l4();return e||t},r:function(e){var t=fr(e);t!==null&&t.tag===5&&t.type===`form`?ng(t):px.r(e)},D:function(e){px.D(e),hx(`dns-prefetch`,e,null)},C:function(e,t){px.C(e,t),hx(`preconnect`,e,t)},L:function(e,t,n){px.L(e,t,n);var r=mx;if(r&&e&&t){var i=`link[rel="preload"][as="`+si(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+si(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+si(n.imageSizes)+`"]`)):i+=`[href="`+si(e)+`"]`;var a=i;switch(t){case`style`:a=_x(e);break;case`script`:a=xx(e)}if(!(ux.has(a)||(e=S({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ux.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(vx(a))||t===`script`&&r.querySelector(Sx(a))))){var o=r.createElement(`link`);C6(o,`link`,e),t===`style`&&(o[lr]=!0,o.onload=o.onerror=function(){hr(o)}),M(o),r.head.appendChild(o)}}},m:function(e,t){px.m(e,t);var n=mx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+si(r)+`"][href="`+si(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=xx(e)}if(!ux.has(a)&&(e=S({rel:`modulepreload`,href:e},t),ux.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Sx(a)))return}r=n.createElement(`link`),C6(r,`link`,e),M(r),n.head.appendChild(r)}}},X:function(e,t){px.X(e,t);var n=mx;if(n&&e){var r=mr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=S({src:e,async:!0},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),M(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){px.S(e,t,n);var r=mx;if(r&&e){var i=mr(r).hoistableStyles,a=_x(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(vx(a)))s.loading=5;else{e=S({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ux.get(a))&&Tx(e,n);var c=o=r.createElement(`link`);M(c),C6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,wx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){px.M(e,t);var n=mx;if(n&&e){var r=mr(n).hoistableScripts,i=xx(e),a=r.get(i);a||((a=n.querySelector(Sx(i)))||(e=S({src:e,async:!0,type:`module`},t),(t=ux.get(i))&&Ex(e,t),a=n.createElement(`script`),M(a),C6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var mx=typeof document>`u`?null:document;function hx(e,t,n){var r=mx;if(r&&typeof t==`string`&&t){var i=si(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),dx.has(i)||(dx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),C6(t,`link`,e),M(t),r.head.appendChild(t)))}}function gx(e,t,n,r){var a=(a=at.current)?fx(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=_x(n.href),t=mr(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=_x(n.href);var o=mr(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(vx(e)))?o._p||(s.instance=o,s.state.loading=5):((o=ux.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ux.set(e,o)),bx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=xx(n),t=mr(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function _x(e){return`href="`+si(e)+`"`}function vx(e){return`link[rel="stylesheet"][`+e+`]`}function yx(e){return S({},e,{"data-precedence":e.precedence,precedence:null})}function bx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[lr]){r.loading=1;return}}else t=e.createElement(`link`),t[lr]=!0,t.onload=t.onerror=hr.bind(null,t),C6(t,`link`,n),M(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function xx(e){return`[src="`+si(e)+`"]`}function Sx(e){return`script[async]`+e}function Cx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+si(n.href)+`"]`);if(r)return t.instance=r,M(r),r;var a=S({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),M(r),C6(r,`style`,a),wx(r,n.precedence,e),t.instance=r;case`stylesheet`:a=_x(n.href);var o=e.querySelector(vx(a));if(o)return t.state.loading|=4,t.instance=o,M(o),o;r=yx(n),(a=ux.get(a))&&Tx(r,a),o=(e.ownerDocument||e).createElement(`link`),M(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),C6(o,`link`,r),t.state.loading|=4,wx(o,n.precedence,e),t.instance=o;case`script`:return o=xx(n.src),(a=e.querySelector(Sx(o)))?(t.instance=a,M(a),a):(r=n,(a=ux.get(o))&&(r=S({},n),Ex(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),M(a),C6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,wx(r,n.precedence,e));return t.instance}function wx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Tx(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var e5=null;function t5(e,t,n){if(e5===null){var r=new Map,i=e5=new Map;i.set(n,r)}else i=e5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[cr]||a[A]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function n5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function r5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function i5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function a5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function o5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function s5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=o5(t),e.suspenseyImages.push(t)),e=p5.bind(e),t.decode().then(e,e))}function c5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=_x(r.href),a=t.querySelector(vx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=f5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,M(a);return}a=t.ownerDocument||t,r=yx(r),(i=ux.get(i))&&Tx(r,i),a=a.createElement(`link`),M(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),C6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=f5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var l5=0;function u5(e,t){return e.stylesheets&&e.count===0&&h5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&l5===0&&(l5=62500*eb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&h5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>l5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function d5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)h5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function f5(){this.count--,d5(this)}function p5(){this.imgCount--,d5(this)}var m5=null;function h5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,m5=new Map,t.forEach(g5,e),m5=null,f5.call(e))}function g5(e,t){if(!(t.state.loading&4)){var n=m5.get(e);if(n)var r=n.get(null);else{n=new Map,m5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=f5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var _5={$$typeof:le,Provider:null,Consumer:null,_currentValue:Te,_currentValue2:Te,_threadCount:0};function v5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bn(0),this.hiddenUpdates=bn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function y5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new v5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=sl(3,null,null,t),e.current=a,a.stateNode=e,t=od(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},hf(a),e}function b5(e,t,n,r,i,a){i=function(e){return e?e=al:al}(i),r.context===null?r.context=i:r.pendingContext=i,r=_f(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=vf(e,r,t))!==null&&(i4(n,e,t),yf(n,e,t))}function x5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function S5(e,t){x5(e,t),(e=e.alternate)&&x5(e,t)}function C5(e){if(e.tag===13||e.tag===31){var t=nl(e,67108864);t!==null&&i4(t,e,67108864),S5(e,67108864)}}function w5(e){if(e.tag===13||e.tag===31){var t=t4();t=Tn(t);var n=nl(e,t);n!==null&&i4(n,e,t),S5(e,t)}}var T5=!0;function E5(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,t7(e,t,n,r)}finally{E.p=a,T.T=i}}function e7(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,t7(e,t,n,r)}finally{E.p=a,T.T=i}}function t7(e,t,n,r){if(T5){var i=n7(r);if(i===null)p6(e,t,r,r7,n),m7(e,r);else if(g7(i,e,t,n,r))r.stopPropagation();else if(m7(e,r),t&4&&-1<p7.indexOf(e)){for(;i!==null;){var a=fr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=hn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-ln(o);s.entanglements[1]|=c,o&=~c}x3(a),!(W&6)&&(m2=Ct()+500,S3(0,!1))}}break;case 31:case 13:(s=nl(a,2))!==null&&i4(s,a,2),l4(),S5(a,2)}if((a=n7(r))===null&&p6(e,t,r,r7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else p6(e,t,r,null,n)}}function n7(e){return e=Si(e),i7(e)}var r7=null;function i7(e){if(r7=null,(e=dr(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return r7=e,null}function a7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(wt()){case Tt:return 2;case Et:return 8;case en:case tn:return 32;case nn:return 268435456;default:return 32}default:return 32}}var o7=!1,s7=null,c7=null,l7=null,u7=new Map,d7=new Map,f7=[],p7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function m7(e,t){switch(e){case`focusin`:case`focusout`:s7=null;break;case`dragenter`:case`dragleave`:c7=null;break;case`mouseover`:case`mouseout`:l7=null;break;case`pointerover`:case`pointerout`:u7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:d7.delete(t.pointerId)}}function h7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=fr(t))!==null&&C5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function g7(e,t,n,r,i){switch(t){case`focusin`:return s7=h7(s7,e,t,n,r,i),!0;case`dragenter`:return c7=h7(c7,e,t,n,r,i),!0;case`mouseover`:return l7=h7(l7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return u7.set(a,h7(u7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,d7.set(a,h7(d7.get(a)||null,e,t,n,r,i)),!0}return!1}function _7(e){var t=dr(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,tr(e.priority,function(){w5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,tr(e.priority,function(){w5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function v7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=n7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);xi=r,n.target.dispatchEvent(r),xi=null}else return(t=fr(n))!==null&&C5(t),e.blockedOn=n,!1;t.shift()}return!0}function y7(e,t,n){v7(e)&&n.delete(t)}function b7(){o7=!1,s7!==null&&v7(s7)&&(s7=null),c7!==null&&v7(c7)&&(c7=null),l7!==null&&v7(l7)&&(l7=null),u7.forEach(y7),d7.forEach(y7)}function x7(e,n){e.blockedOn===n&&(e.blockedOn=null,o7||(o7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,b7)))}var S7=null;function C7(e){S7!==e&&(S7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){S7===e&&(S7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(i7(r||n)===null)continue;break}var a=fr(n);a!==null&&(e.splice(t,3),t-=3,eg(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function w7(e){function t(t){return x7(t,e)}s7!==null&&x7(s7,e),c7!==null&&x7(c7,e),l7!==null&&x7(l7,e),u7.forEach(t),d7.forEach(t);for(var n=0;n<f7.length;n++){var r=f7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<f7.length&&(n=f7[0]).blockedOn===null;)_7(n),n.blockedOn===null&&f7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[j]||null;if(typeof a==`function`)o||C7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[j]||null)s=o.formAction;else if(i7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),C7(n)}}}function T7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function E7(e){this._internalRoot=e}e9.prototype.render=E7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));b5(t.current,t4(),e,t,null,null)},e9.prototype.unmount=E7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;b5(e.current,2,null,e,null,null),l4(),t[rr]=null}};function e9(e){this._internalRoot=e}e9.prototype.unstable_scheduleHydration=function(e){if(e){var t=er();e={blockedOn:null,target:e,priority:t};for(var n=0;n<f7.length&&t!==0&&t<f7[n].priority;n++);f7.splice(n,0,e),n===0&&_7(e)}};var t9=n.version;if(t9!==`19.3.1`)throw Error(i(527,t9,`19.3.1`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=l(t),e=e===null?null:d(e),e=e===null?null:e.stateNode};var n9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var r9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!r9.isDisabled&&r9.supportsFiber)try{on=r9.inject(n9),sn=r9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=Cg,o=wg,s=Tg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=y5(e,1,!1,null,null,n,r,null,a,o,s,T7),e[rr]=t.current,d6(e),new E7(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function v(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:_(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var y=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},b=e=>{let t=y(e);return t.charAt(0).toUpperCase()+t.slice(1)},ee=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},te={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function ne(e){return e!=null}function x(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??te.width,a=e.size??e.height??te.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?ee(...c):ee(`lucide`,...s,...c),u=t.strokeWidth??te[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??te.width)/Number(t.size??t.width??te.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(te).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&ne(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&ne(t.width)&&{[r(`width`)]:t.width},...`height`in t&&ne(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function re(e,t={}){return x(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var S=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},C=c(u(),1),ie=C.createContext({}),ae=()=>C.useContext(ie),oe=C.forwardRef(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:_=`currentColor`,className:v=``}=ae()??{},y=S(d),[b,te,ne=[]]=re(u,{color:e??_,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:ee(v,s),hasA11yProp:y,attributes:d});return C.createElement(b,{ref:f,...te},[...ne.map(([e,t])=>C.createElement(e,t)),...Array.isArray(c)?c:[c]])});function w(e,t=[],n=[]){let r=typeof e==`string`?v(e,t,n):e,i=C.forwardRef(({className:e,...t},n)=>C.createElement(oe,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=b(r.name)),i}var se={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};se.node;var ce=w(se),le={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};le.node;var ue=w(le),de={name:`arrow-up-right`,size:24,node:[[`path`,{d:`M7 7h10v10`,key:`1tivn9`}],[`path`,{d:`M7 17 17 7`,key:`1vkiza`}]]};de.node;var fe=w(de),pe={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`,key:`1hjely`}]]};pe.node;var me=w(pe),he={name:`calendar-days`,size:24,node:[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}],[`path`,{d:`M8 13h.01`,key:`1sbv64`}],[`path`,{d:`M12 13h.01`,key:`y0uutt`}],[`path`,{d:`M16 13h.01`,key:`wip0gl`}],[`path`,{d:`M8 17h.01`,key:`p3bg7i`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}],[`path`,{d:`M16 17h.01`,key:`ql8jdd`}]]};he.node;var ge=w(he),_e={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};_e.node;var ve=w(_e),ye={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};ye.node;var be=w(ye),xe={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]};xe.node;var Se=w(xe),Ce={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};Ce.node;var we=w(Ce),T={name:`chevron-up`,size:24,node:[[`path`,{d:`m18 15-6-6-6 6`,key:`153udz`}]]};T.node;var E=w(T),Te={name:`chevrons-left`,size:24,node:[[`path`,{d:`m11 17-5-5 5-5`,key:`13zhaf`}],[`path`,{d:`m18 17-5-5 5-5`,key:`h8a8et`}]]};Te.node;var Ee=w(Te),et={name:`chevrons-right`,size:24,node:[[`path`,{d:`m6 17 5-5-5-5`,key:`xnjwq`}],[`path`,{d:`m13 17 5-5-5-5`,key:`17xmmf`}]]};et.node;var tt=w(et),nt={name:`chevrons-up-down`,size:24,node:[[`path`,{d:`m7 15 5 5 5-5`,key:`1hf1tw`}],[`path`,{d:`m7 9 5-5 5 5`,key:`sgt6xg`}]]};nt.node;var D=w(nt),rt={name:`circle-exclamation-point`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]],aliases:[`alert-circle`,`circle-alert`]};rt.node;var it=w(rt),at={name:`circle-x`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]],aliases:[`x-circle`]};at.node;var ot=w(at),st={name:`code`,size:24,node:[[`path`,{d:`m16 18 6-6-6-6`,key:`eg8j8`}],[`path`,{d:`m8 6-6 6 6 6`,key:`ppft3o`}]]};st.node;var ct=w(st),lt={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};lt.node;var ut=w(lt),dt={name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};dt.node;var ft=w(dt),pt={name:`file-exclamation-point`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`file-warning`]};pt.node;var mt=w(pt),ht={name:`heart`,size:24,node:[[`path`,{d:`M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5`,key:`mvr1a0`}]]};ht.node;var gt=w(ht),_t={name:`layout-grid`,size:24,node:[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`,key:`1g98yp`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`3`,rx:`1`,key:`6d4xhi`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`14`,rx:`1`,key:`nxv5o0`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`,key:`1bb6yr`}]]};_t.node;var vt=w(_t),yt={name:`loader-circle`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]],aliases:[`loader-2`]};yt.node;var bt=w(yt),xt={name:`lock-keyhole`,size:24,node:[[`circle`,{cx:`12`,cy:`16`,r:`1`,key:`1au0dj`}],[`rect`,{x:`3`,y:`10`,width:`18`,height:`12`,rx:`2`,key:`6s8ecr`}],[`path`,{d:`M7 10V7a5 5 0 0 1 10 0v3`,key:`1pqi11`}]]};xt.node;var St=w(xt),Ct={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};Ct.node;var wt=w(Ct),Tt={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};Tt.node;var Et=w(Tt),en={name:`palette`,size:24,node:[[`path`,{d:`M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z`,key:`e79jfc`}],[`circle`,{cx:`13.5`,cy:`6.5`,r:`.5`,fill:`currentColor`,key:`1okk4w`}],[`circle`,{cx:`17.5`,cy:`10.5`,r:`.5`,fill:`currentColor`,key:`f64h9f`}],[`circle`,{cx:`6.5`,cy:`12.5`,r:`.5`,fill:`currentColor`,key:`qy21gx`}],[`circle`,{cx:`8.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`fotxhn`}]]};en.node;var tn=w(en),nn={name:`plus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]};nn.node;var rn=w(nn),an={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};an.node;var on=w(an),sn={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};sn.node;var cn=w(sn),ln={name:`star`,size:24,node:[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z`,key:`1ijqcx`}]]};ln.node;var un=w(ln),dn={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};dn.node;var fn=w(dn),pn={name:`trophy`,size:24,node:[[`path`,{d:`M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2`,key:`pwuv1l`}],[`path`,{d:`M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2`,key:`1y54w1`}],[`path`,{d:`M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3`,key:`e30mpu`}],[`path`,{d:`M4 22h16`,key:`57wxv0`}],[`path`,{d:`M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z`,key:`1mhfuq`}],[`path`,{d:`M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3`,key:`i0yafy`}]]};pn.node;var mn=w(pn),hn={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};hn.node;var gn=w(hn),_n=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),vn=o(((e,t)=>{t.exports=_n()})),yn=g(),O=vn();function bn(e,t){let n=C.useRef(null),r=C.useRef(null);return C.useLayoutEffect(()=>{let e=r.current,i=n.current?.querySelector(t)??null;if(r.current=i,!i||!e?.isConnected||e===i||!i.animate)return;let a=matchMedia(`(prefers-reduced-motion: reduce)`);if(a.matches)return;let o=e.getBoundingClientRect();e.getAnimations().forEach(e=>e.cancel());let s=i.getBoundingClientRect();if(!o.width||!s.width)return;let c=i.animate(Array.from({length:33},(e,t)=>{let n=t/60,r=Math.exp(-15*n)*(Math.cos(13*n)+15/13*Math.sin(13*n));return{transform:`translateX(${(o.x-s.x)*r}px)`,width:`${s.width+(o.width-s.width)*r}px`}}),{duration:533}),l=()=>c.cancel();return window.addEventListener(`resize`,l),a.addEventListener(`change`,l),()=>{window.removeEventListener(`resize`,l),a.removeEventListener(`change`,l)}},[e,t]),n}function xn({mode:e=`dark`,className:t=``,...n}){return O.jsx(`div`,{className:`sh-theme ${t}`,"data-mode":e,...n})}var k=C.forwardRef(function({variant:e=`primary`,size:t=`lg`,className:n=``,type:r=`button`,...i},a){return O.jsx(`button`,{...i,type:r,ref:a,className:`sh-button ${n}`,"data-variant":e,"data-size":t})}),Sn=C.forwardRef(function({className:e=``,...t},n){return O.jsx(k,{...t,ref:n,className:`sh-icon ${e}`})});function Cn({tone:e=`neutral`,className:t=``,...n}){return O.jsx(`span`,{...n,className:`sh-badge ${t}`,"data-tone":e})}var wn=C.forwardRef(function({className:e=``,...t},n){return O.jsx(`input`,{...t,ref:n,className:`sh-input ${e}`})}),Tn=C.forwardRef(function({label:e,asset:t,hint:n,id:r,value:i,defaultValue:a,...o},s){let c=C.useId(),l=r??c;return O.jsxs(`div`,{className:`sh-amount`,children:[O.jsx(`label`,{htmlFor:l,children:e}),O.jsxs(`div`,{children:[O.jsx(`input`,{placeholder:`0`,...o,type:`text`,inputMode:`decimal`,id:l,ref:s,value:i,defaultValue:a,"aria-describedby":[o[`aria-describedby`],n!=null&&c+`-hint`].filter(Boolean).join(` `)||void 0}),O.jsx(`span`,{children:t})]}),n!=null&&O.jsx(`span`,{id:c+`-hint`,children:n})]})});function En({label:e,options:t,value:n,onChange:r,disabled:i=!1,name:a}){let o=C.useId(),s=bn(n,`input:checked + span > i`);return O.jsx(`div`,{ref:s,role:`radiogroup`,"aria-label":e,className:`sh-group`,children:t.map(e=>O.jsxs(`label`,{children:[O.jsx(`input`,{type:`radio`,name:a??o,value:e.value,checked:e.value===n,onChange:()=>r(e.value),disabled:i||e.disabled}),O.jsxs(`span`,{children:[O.jsx(`i`,{"aria-hidden":`true`}),e.label]})]},e.value))})}function er({className:e=``,...t}){return O.jsx(`div`,{...t,"aria-hidden":`true`,className:`sh-skeleton ${e}`})}var tr=C.forwardRef(function({className:e=``,type:t=`button`,icon:n,showChevron:r=!0,children:i,...a},o){return O.jsxs(`button`,{...a,type:t,ref:o,className:`sh-asset ${e}`,"data-chevron":r,children:[n!=null&&O.jsx(`span`,{className:`sh-asset-icon`,"aria-hidden":`true`,children:n}),O.jsx(`span`,{children:i}),r&&O.jsx(`svg`,{width:`14`,height:`14`,viewBox:`0 0 14 14`,"aria-hidden":`true`,children:O.jsx(`path`,{d:`M3.5 5.25 7 8.75 10.5 5.25`,stroke:`currentColor`,strokeWidth:`1.167`,strokeLinecap:`round`,strokeLinejoin:`round`,fill:`none`})})]})});function nr(e,t){if(!Number.isInteger(t)||t<0||t>255)throw RangeError(`Use 0 to 255 decimal places.`);if(e==null)return`—`;if(typeof e!=`bigint`)throw TypeError(`Use bigint for base units.`);if(!t)return e.toString();let n=e<0n?`-`:``,r=(e<0n?-e:e).toString().padStart(t+1,`0`),i=r.slice(-t).replace(/0+$/,``);return n+r.slice(0,-t)+(i?`.`+i:``)}function A(e,t=6,n=4){if(![t,n].every(e=>Number.isSafeInteger(e)&&e>0))throw RangeError(`Use positive integers for both lengths.`);return e.length<=t+n+1?e:e.slice(0,t)+`…`+e.slice(-n)}var j=C.forwardRef(function({label:e,compact:t=!1,mobileLayout:n=`scroll`,className:r=``,...i},a){return O.jsx(`div`,{className:`sh-table-scroll`,role:`region`,"aria-label":e,tabIndex:0,onPointerMove:e=>{if(e.pointerType!==`mouse`||!(e.target instanceof Element))return;let t=e.target.closest(`tbody > tr`);if(!t)return;let n=t.getBoundingClientRect();t.style.setProperty(`--sh-row-x`,e.clientX-n.left+`px`)},children:O.jsx(`table`,{ref:a,"aria-label":e,className:`sh-table ${r}`,"data-compact":t,"data-mobile":n,...i})})});function rr({direction:e,onSort:t,children:n,disabled:r=!1,...i}){let a=e?e===`descending`?be:E:D,o=e===`ascending`?`descending`:`ascending`;return O.jsx(`th`,{...i,scope:`col`,"aria-sort":e,children:O.jsxs(`button`,{type:`button`,className:`sh-sort`,disabled:r,onClick:()=>t(o),children:[n,O.jsx(a,{"aria-hidden":`true`,size:12})]})})}function ir({page:e,pageCount:t,hasNext:n,onPageChange:r,label:i=`Pagination`,disabled:a=!1}){if(!Number.isSafeInteger(e)||e<1||t!==void 0&&(!Number.isSafeInteger(t)||e>t))throw RangeError(`Use a whole page number from 1 through the total page count.`);if(t===1)return null;function o(i,o,s){return O.jsx(Sn,{variant:`secondary`,size:`sm`,"aria-label":i,disabled:a||o<1||(t===void 0?o>e&&!n:o>t)||o===e,onClick:()=>r(o),children:O.jsx(s,{"aria-hidden":`true`,size:12})})}return O.jsxs(`nav`,{className:`sh-pagination`,"data-cursor":t===void 0||void 0,"aria-label":i,children:[o(`First page`,1,Ee),o(`Previous page`,e-1,Se),O.jsxs(`span`,{role:`status`,"aria-atomic":`true`,children:[O.jsxs(`span`,{className:`sh-page-label`,children:[`Page `,e,t!==void 0&&` of `+t]}),O.jsx(`span`,{"aria-hidden":`true`,children:t===void 0?O.jsxs(O.Fragment,{children:[`Page `,e]}):O.jsxs(O.Fragment,{children:[e,` / `,t]})})]}),o(`Next page`,e+1,we),t!==void 0&&o(`Last page`,t,tt)]})}function ar({level:e=2,size:t=`md`,className:n=``,...r}){let i=`h${e}`;return O.jsx(i,{...r,className:`sh-heading ${n}`,"data-size":t})}function or({as:e=`span`,variant:t=`body`,muted:n=!1,className:r=``,...i}){return O.jsx(e,{...i,className:`sh-text ${r}`,"data-variant":t,"data-muted":n||void 0})}function sr({variant:e=`value`,className:t=``,...n}){return O.jsx(`span`,{...n,className:`sh-data-text ${t}`,"data-variant":e})}var cr=Object.assign(function({open:e,onOpenChange:t,title:n,variant:r=`modal`,children:i}){let a=C.useRef(null),o=C.useId();return C.useEffect(()=>{let t=a.current;if(e)return t.showModal(),()=>t.close()},[e]),O.jsxs(`dialog`,{className:`sh-dialog`,ref:a,"data-variant":r,"aria-labelledby":o,onClick:e=>{if(e.target!==e.currentTarget)return;let{left:n,right:r,top:i,bottom:a}=e.currentTarget.getBoundingClientRect();(e.clientX<n||e.clientX>r||e.clientY<i||e.clientY>a)&&t(!1)},onCancel:e=>{e.preventDefault(),t(!1)},onClose:n=>{e&&!n.currentTarget.open&&t(!1)},children:[O.jsxs(`div`,{className:`sh-dialog-header`,children:[O.jsx(ar,{size:`sm`,id:o,children:n}),O.jsx(Sn,{variant:`secondary`,"aria-label":`Close`,onClick:()=>t(!1),children:O.jsx(gn,{size:18,"aria-hidden":`true`})})]}),O.jsx(`div`,{className:`sh-dialog-content`,children:i})]})},{Body({className:e=``,...t}){return O.jsx(`div`,{...t,className:`sh-dialog-body ${e}`})},Footer({className:e=``,...t}){return O.jsx(`div`,{...t,className:`sh-dialog-footer ${e}`})}});function lr(e){let t=C.useId(),n=C.useRef(null),r=C.useRef(null),[i,a]=C.useState(!1);return C.useEffect(()=>{let t=n.current,i=r.current;e!==`tooltip`&&(t.popoverTargetElement=i);function o(){e!==`tooltip`&&i.toggleAttribute(`data-scroll`,i.scrollHeight>i.clientHeight);let n=t.getBoundingClientRect(),{offsetWidth:r,offsetHeight:a}=i,o=e===`tooltip`,s=o?8:16,c=o?9:8,l=n.left+n.width/2,u=o?Math.round(l-r/2):n.left,d=n.top-a-c,f=n.bottom+c,p=(o||f+a>innerHeight-s)&&d>=s;i.dataset.side=p?`top`:`bottom`;let m=Math.max(s,Math.min(u,document.documentElement.clientWidth-r-s));i.style.left=m+`px`;let h=p?d:f;i.style.top=Math.max(s,Math.min(o?Math.round(h):h,innerHeight-a-s))+`px`,o&&i.style.setProperty(`--sh-arrow-x`,l-m+`px`)}let s=new ResizeObserver(o);function c(){s.disconnect(),window.removeEventListener(`resize`,o),window.removeEventListener(`scroll`,o,!0)}function l(){i.matches(`:popover-open`)||delete i.dataset.side}function u(){let e=i.matches(`:popover-open`);a(e),e?(o(),s.observe(i),s.observe(t),window.addEventListener(`resize`,o),window.addEventListener(`scroll`,o,!0)):c()}return i.addEventListener(`beforetoggle`,l),i.addEventListener(`toggle`,u),()=>{c(),i.removeEventListener(`beforetoggle`,l),i.removeEventListener(`toggle`,u)}},[e]),{id:t,trigger:n,panel:r,expanded:i}}function ur({variant:e=`button`,label:t,children:n}){let{id:r,trigger:i,panel:a}=lr(`tooltip`),o=C.useRef(void 0);function s(){clearTimeout(o.current),a.current?.showPopover()}function c(){clearTimeout(o.current),o.current=window.setTimeout(()=>{i.current?.matches(`:focus-visible`)||a.current?.hidePopover()},120)}C.useEffect(()=>{function e(e){e.key===`Escape`&&(clearTimeout(o.current),a.current?.hidePopover())}return document.addEventListener(`keydown`,e),()=>{document.removeEventListener(`keydown`,e),clearTimeout(o.current)}},[a]);let l={ref:i,"aria-describedby":r,onPointerEnter:function(){clearTimeout(o.current),o.current=window.setTimeout(s,200)},onPointerLeave:c,onFocus:s,onBlur:c,onClick:s};return O.jsxs(O.Fragment,{children:[e===`info`?O.jsx(`button`,{type:`button`,className:`sh-info`,"aria-label":t,...l,children:O.jsxs(`svg`,{width:`11`,height:`11`,viewBox:`0 0 24 24`,strokeWidth:`2`,fill:`none`,stroke:`currentColor`,strokeLinecap:`round`,"aria-hidden":`true`,children:[O.jsx(`circle`,{cx:`12`,cy:`12`,r:`10`}),O.jsx(`path`,{d:`M12 12v4 M12 8h.01`})]})}):O.jsx(k,{...l,variant:`secondary`,children:n}),O.jsxs(`div`,{className:`sh-floating sh-tooltip`,"data-variant":e,id:r,role:`tooltip`,ref:a,popover:`manual`,onPointerEnter:s,onPointerLeave:c,children:[e===`info`?n:t,O.jsx(`svg`,{className:`sh-tooltip-arrow`,width:`10`,height:`5`,"aria-hidden":`true`,children:O.jsx(`path`,{d:`M0 0h10L5 5Z`,fill:`var(--sh-track)`})})]})]})}function dr({trigger:e,children:t}){let{id:n,trigger:r,panel:i,expanded:a}=lr(`popover`);return O.jsxs(O.Fragment,{children:[O.jsx(k,{ref:r,variant:`secondary`,"aria-controls":n,"aria-expanded":a,children:e}),O.jsx(`div`,{className:`sh-floating sh-popover`,id:n,ref:i,popover:`auto`,children:t})]})}function fr({trigger:e,items:t}){let{id:n,trigger:r,panel:i,expanded:a}=lr(`menu`),o=C.useRef(0);function s(e){let t=i.current,n=t.querySelectorAll(`button:enabled`);if(!n.length){t.focus();return}let r=n[(e+n.length)%n.length];r.focus({preventScroll:!0}),r.scrollIntoView({block:`nearest`})}return C.useEffect(()=>{a&&s(o.current),o.current=0},[a]),O.jsxs(O.Fragment,{children:[O.jsx(k,{id:n+`-trigger`,ref:r,variant:`secondary`,"aria-haspopup":`menu`,"aria-controls":n,"aria-expanded":a,onKeyDown:e=>{[`ArrowDown`,`ArrowUp`].includes(e.key)&&(e.preventDefault(),o.current=e.key===`ArrowUp`?-1:0,i.current?.showPopover())},children:e}),O.jsx(`div`,{id:n,className:`sh-floating sh-menu`,popover:`auto`,ref:i,role:`menu`,tabIndex:-1,"aria-labelledby":n+`-trigger`,onBlur:e=>{e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget)&&e.relatedTarget!==r.current&&i.current?.hidePopover()},onKeyDown:e=>{let t=Array.from(e.currentTarget.querySelectorAll(`button:enabled`)).indexOf(document.activeElement),n={Home:0,End:-1,ArrowDown:t+1,ArrowUp:t-1};e.key===`Escape`||e.key===`Tab`?(e.key===`Escape`&&e.preventDefault(),i.current?.hidePopover(),r.current?.focus()):Object.hasOwn(n,e.key)&&(e.preventDefault(),s(n[e.key]))},children:t.map(e=>O.jsx(`button`,{type:`button`,role:`menuitem`,tabIndex:-1,disabled:e.disabled,onClick:()=>{i.current?.hidePopover(),r.current?.focus(),e.onSelect()},children:e.label},e.label))})]})}function pr({symbol:e,src:t,size:n=`md`,network:r}){let[i,a]=C.useState();return O.jsxs(`span`,{className:`sh-token`,"data-size":n,role:`img`,"aria-label":r?e+` on `+r.symbol:e,children:[t&&i!==t?O.jsx(`img`,{src:t,alt:``,onError:()=>a(t)}):e.slice(0,2).toUpperCase(),r&&O.jsx(pr,{...r,size:`xs`})]})}function mr({children:e,variant:t=`row`,className:n=``,...r}){return O.jsx(`span`,{...r,className:`sh-icon-stack ${n}`,"data-variant":t,children:C.Children.map(e,e=>e!=null&&O.jsx(`span`,{children:e}))})}function M({first:e,second:t,size:n=`md`}){return O.jsxs(mr,{className:`sh-pair`,variant:`inline`,children:[O.jsx(pr,{...e,size:n}),O.jsx(pr,{...t,size:n})]})}function hr({symbol:e,src:t,size:n=`md`,network:r}){return O.jsxs(`span`,{className:`sh-asset-label`,children:[O.jsx(`span`,{"aria-hidden":`true`,children:O.jsx(pr,{symbol:e,src:t,size:n,network:r})}),e,r&&O.jsxs(`span`,{className:`sh-sr`,children:[` on `,r.symbol]})]})}function gr({value:e,label:t=`Copy`,onCopy:n}){let[r,i]=C.useState(null),a=C.useRef(0),o=C.useId();return C.useEffect(()=>(i(null),()=>{a.current++}),[e]),C.useEffect(()=>{if(!r)return;let e=setTimeout(()=>i(null),r===`success`?1500:3500);return()=>clearTimeout(e)},[r]),O.jsxs(`span`,{className:`sh-copy`,children:[O.jsx(`button`,{type:`button`,"aria-label":t,"aria-describedby":o,onClick:async function(){let t=++a.current;i(null);try{await navigator.clipboard.writeText(e)}catch{t===a.current&&i(`error`);return}t===a.current&&(i(`success`),n?.())},children:r===`success`?O.jsx(ve,{size:12,color:`var(--sh-success)`,"aria-hidden":`true`}):O.jsx(ut,{size:12,"aria-hidden":`true`})}),O.jsx(`span`,{id:o,role:`status`,className:r===`error`?`sh-copy-error`:`sh-sr`,children:r===`success`?`Copied`:r===`error`?`Copy failed`:``})]})}function _r({value:e,head:t=6,tail:n=4,copyable:r=!0}){return O.jsxs(`span`,{className:`sh-address`,children:[O.jsx(`bdi`,{title:e,"aria-label":e,children:A(e,t,n)}),r&&O.jsx(gr,{value:e,label:`Copy address`})]})}function vr({value:e,decimals:t=0,prefix:n,suffix:r,loading:i=!1}){if(i)return O.jsx(`span`,{role:`status`,"aria-label":`Loading value`,children:O.jsx(`span`,{className:`sh-skeleton sh-number-placeholder`,"aria-hidden":`true`})});let a=nr(e,t);return O.jsx(`span`,{className:`sh-number`,children:e==null?a:O.jsxs(O.Fragment,{children:[n,a,r]})})}function yr(e){let t=new Date(e).getTime();return Number.isFinite(t)?t:null}function br(e,t=1/0){let[n,r]=C.useState();return C.useEffect(()=>{if(!e)return;let n;function i(){let e=Date.now();r(e),e<t&&(n=window.setTimeout(i,Math.min(1e3,t-e)))}return i(),()=>clearTimeout(n)},[e,t]),n}function xr({date:e,locale:t=`en`}){let n=yr(e),r=br(n!=null);if(n==null)return O.jsx(O.Fragment,{children:`—`});let i=new Date(n).toISOString(),a=r==null?0:Math.round((n-r)/1e3),o=Math.abs(a)>=86400?86400:Math.abs(a)>=3600?3600:Math.abs(a)>=60?60:1,s=o===86400?`day`:o===3600?`hour`:o===60?`minute`:`second`;return O.jsx(`time`,{dateTime:i,title:i,children:r==null?i:new Intl.RelativeTimeFormat(t,{numeric:`auto`}).format(Math.trunc(a/o),s)})}function Sr({until:e,expired:t=`Expired`}){let n=yr(e),r=br(n!=null,n??0);if(n==null||r==null)return O.jsx(O.Fragment,{children:`—`});let i=Math.ceil((n-r)/1e3);return i<=0?O.jsx(O.Fragment,{children:t}):O.jsxs(`time`,{className:`sh-number`,role:`timer`,dateTime:new Date(n).toISOString(),children:[Math.floor(i/60),`:`,String(i%60).padStart(2,`0`)]})}function Cr({leading:e,children:t,description:n,trailing:r}){return O.jsxs(`div`,{className:`sh-row`,children:[e,O.jsxs(`div`,{className:`sh-row-body`,children:[t,n!=null&&O.jsx(`small`,{children:n})]}),r]})}function N({title:e,description:t,actions:n}){return O.jsxs(`header`,{className:`sh-page-header`,children:[O.jsxs(`div`,{children:[O.jsx(ar,{level:1,size:`lg`,children:e}),t!=null&&O.jsx(`div`,{children:t})]}),n]})}function wr({variant:e=`default`,label:t,items:n,value:r,onChange:i}){let a=C.useId(),o=n.filter(e=>!e.disabled),s=o.find(e=>e.value===r)??o[0],c=bn(s?.value,`:scope > button[aria-selected="true"] > i`);return O.jsxs(`div`,{className:`sh-tabs`,"data-variant":e,children:[O.jsx(`div`,{ref:c,role:`tablist`,"aria-label":t,children:n.map((t,r)=>O.jsxs(`button`,{type:`button`,role:`tab`,disabled:t.disabled,id:a+`-tab-`+r,"aria-controls":a+`-panel-`+r,"aria-selected":s===t,tabIndex:s===t?0:-1,onClick:()=>i(t.value),onKeyDown:e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;let{key:r,currentTarget:s}=e,c=o.indexOf(t),l=o.length-1,u;if(r===`Home`)u=0;else if(r===`End`)u=l;else if(r===`ArrowLeft`||r===`ArrowRight`){let e=s.matches(`:dir(rtl)`);u=(c+(r===`ArrowRight`===e?-1:1)+o.length)%o.length}else return;e.preventDefault();let d=o[u],f=s.ownerDocument.getElementById(a+`-tab-`+n.indexOf(d));f?.focus({preventScroll:!0});let p=()=>{f?.matches(`:focus`)&&f.scrollIntoView({block:`nearest`,inline:`nearest`})};p();let m=s.ownerDocument.fonts;m?.status===`loading`&&m.ready.then(p),i(d.value)},children:[e===`underline`&&O.jsx(`i`,{"aria-hidden":`true`}),t.label]},t.value))}),n.map((e,t)=>O.jsx(`div`,{id:a+`-panel-`+t,role:`tabpanel`,"aria-labelledby":a+`-tab-`+t,hidden:e!==s,tabIndex:0,children:e.content},e.value))]})}var Tr=C.forwardRef(function({summary:e,children:t,className:n=``,...r},i){return O.jsxs(`details`,{...r,className:`sh-disclosure ${n}`,ref:i,children:[O.jsxs(`summary`,{children:[e,O.jsx(`svg`,{"aria-hidden":`true`,width:`16`,height:`16`,viewBox:`0 0 16 16`,children:O.jsx(`path`,{d:`m3 6 5 5 5-5`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}),O.jsx(`div`,{children:t})]})});function Er({href:e,children:t,className:n=``,...r}){return e?O.jsxs(`a`,{...r,className:`sh-external ${n}`,href:e,rel:`noopener noreferrer`,target:`_blank`,children:[t,O.jsxs(`svg`,{"aria-hidden":`true`,width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`currentColor`,children:[O.jsx(`rect`,{width:`15.6923`,height:`15.6923`,rx:`4.708`,opacity:`.12`}),O.jsx(`path`,{d:`M3.725 4.315h3.94v.912h-3.03v5.827h5.829V7.86h.911v4.105h-7.65Z`}),O.jsx(`path`,{d:`M8.692 3.14 12.317 3.247 12.425 6.883 11.59 6.86 11.527 4.666 8.47 7.714 7.846 7.093 10.899 4.038 8.71 3.978Z`})]}),O.jsx(`span`,{className:`sh-new-tab`,children:` (opens in a new tab)`})]}):O.jsx(`span`,{className:n,children:t})}function ei(e){e.target===e.currentTarget&&e.currentTarget.querySelector(`:scope > input`)?.focus()}var ti=C.forwardRef(function({label:e,hint:t,error:n,leading:r,trailing:i,id:a,className:o=``,...s},c){let l=C.useId(),u=a??l,d=!!n,f=[s[`aria-describedby`],t&&l+`-hint`,d&&l+`-error`].filter(Boolean).join(` `);return O.jsxs(`div`,{className:`sh-field`,children:[O.jsx(`label`,{htmlFor:u,children:e}),O.jsxs(`div`,{className:`sh-field-row`,onMouseDown:ei,children:[r,O.jsx(`input`,{...s,className:o,id:u,ref:c,"aria-invalid":d||s[`aria-invalid`],"aria-describedby":f||void 0}),i]}),t&&O.jsx(`span`,{id:l+`-hint`,children:t}),d&&O.jsx(`span`,{role:`alert`,id:l+`-error`,children:n})]})}),ni=C.forwardRef(function({value:e,onValueChange:t,clearLabel:n=`Clear search`,...r},i){let a=C.useRef(null);return C.useImperativeHandle(i,()=>a.current,[]),O.jsxs(`div`,{className:`sh-field-row sh-search`,onMouseDown:ei,children:[O.jsx(cn,{size:12,"aria-hidden":`true`}),O.jsx(`input`,{placeholder:`Search`,...r,ref:a,type:`search`,value:e,onChange:e=>t(e.currentTarget.value)}),e&&!r.disabled&&!r.readOnly&&O.jsx(`button`,{type:`button`,"aria-label":n,onClick:()=>{a.current?.focus(),t(``)},children:O.jsx(gn,{size:12,"aria-hidden":`true`})})]})}),ri=C.forwardRef(function({className:e=``,...t},n){return O.jsx(`span`,{className:`sh-select`,children:O.jsx(`select`,{...t,className:e,ref:n})})}),ii=C.forwardRef(function({value:e,onValueChange:t,precision:n,className:r=``,...i},a){if(n!==void 0&&(!Number.isSafeInteger(n)||n<0))throw RangeError(`Precision must be a nonnegative integer.`);return O.jsx(`input`,{...i,ref:a,className:`sh-input sh-numeric ${r}`,type:`text`,inputMode:n===0?`numeric`:`decimal`,value:e,onChange:e=>{let r=e.currentTarget.value.replace(`,`,`.`);if(!/^\d*(?:\.\d*)?$/.test(r))return;let i=r.indexOf(`.`);i!==-1&&n!==void 0&&(n===0||r.length-i-1>n)||t(r)}})}),ai=C.forwardRef(function({children:e,...t},n){return O.jsxs(`label`,{className:`sh-checkbox`,children:[O.jsx(`input`,{...t,ref:n,type:`checkbox`}),e]})}),oi=C.forwardRef(function({children:e,...t},n){return O.jsxs(`label`,{className:`sh-choice`,children:[O.jsx(`input`,{...t,ref:n,type:`checkbox`,role:`switch`}),O.jsx(`span`,{"aria-hidden":`true`}),e]})}),si=C.forwardRef(function({pressed:e,onPressedChange:t,className:n=``,onClick:r,...i},a){return O.jsx(`button`,{...i,ref:a,className:`sh-chip ${n}`,type:`button`,"aria-pressed":e,onClick:n=>{r?.(n),n.defaultPrevented||t(!e)}})});function ci({mode:e,onModeChange:t}){let n=e===`dark`?`light`:`dark`;return O.jsxs(`button`,{type:`button`,className:`sh-theme-switch`,"data-mode":e,"aria-label":`Use ${n} theme`,onClick:()=>t(n),children:[O.jsx(fn,{size:17,"aria-hidden":`true`}),O.jsx(Et,{size:17,"aria-hidden":`true`})]})}function li({children:e,tone:t=`neutral`,title:n,action:r}){return O.jsxs(`div`,{className:`sh-alert`,"data-tone":t,children:[O.jsxs(`div`,{role:t===`error`?`alert`:`status`,children:[n&&O.jsx(`strong`,{children:n}),e]}),r]})}function ui({title:e,description:t,icon:n,action:r,label:i,variant:a=`default`,role:o=`status`}){let s=C.useId();return O.jsxs(`section`,{className:`sh-non-ideal`,"data-variant":a,"aria-labelledby":s,children:[n!=null&&O.jsx(`span`,{className:`sh-non-ideal-icon`,"aria-hidden":`true`,children:n}),O.jsxs(`div`,{role:o,children:[i&&O.jsx(or,{variant:`caption`,as:`p`,muted:!0,children:i}),O.jsx(ar,{id:s,children:e}),t!=null&&O.jsx(`div`,{className:`sh-non-ideal-description`,children:t})]}),r!=null&&O.jsx(`div`,{className:`sh-non-ideal-actions`,children:r})]})}function di({label:e=`Loading`,size:t=`md`}){return O.jsxs(`span`,{role:`status`,className:`sh-spinner`,"data-size":t,children:[O.jsx(bt,{size:`100%`,"aria-hidden":`true`}),O.jsx(`span`,{className:`sh-visually-hidden`,children:e})]})}function fi({label:e,value:t,max:n=100,variant:r=`bar`}){let i=Number.isFinite(n)&&n>0&&t!=null&&Number.isFinite(t),a=i?Math.max(0,Math.min(n,t)):void 0;if(r===`bar`)return O.jsx(`progress`,{className:`sh-progress`,"aria-label":e,value:a,max:i?n:void 0});let o=36*Math.PI,s=a==null?void 0:a/n*100;return O.jsxs(`span`,{className:`sh-ring`,role:`progressbar`,"aria-label":e,"aria-valuenow":a,"aria-valuemin":0,"aria-valuemax":i?n:void 0,children:[O.jsxs(`svg`,{viewBox:`0 0 40 40`,"aria-hidden":`true`,fill:`none`,strokeWidth:`1.5`,children:[O.jsx(`circle`,{cx:`20`,cy:`20`,r:`18`,stroke:`var(--sh-edge)`}),O.jsx(`circle`,{cx:`20`,cy:`20`,r:`18`,stroke:`var(--sh-primary)`,strokeLinecap:`round`,strokeDasharray:o,strokeDashoffset:o*(1-(s??25)/100)})]}),s!=null&&O.jsxs(`span`,{"aria-hidden":`true`,children:[Math.round(s),`%`]})]})}function pi({label:e,tone:t=`neutral`}){return O.jsx(`span`,{className:`sh-status`,"data-tone":t,children:e})}function mi({steps:e}){return O.jsx(`ol`,{className:`sh-steps`,role:`list`,children:e.map(({label:e,status:t,detail:n})=>O.jsxs(`li`,{"data-status":t,"aria-current":t===`current`?`step`:void 0,children:[O.jsxs(`span`,{"aria-hidden":`true`,children:[t===`complete`&&O.jsx(ve,{size:10}),t===`error`&&`!`]}),O.jsxs(`div`,{children:[e,O.jsxs(`span`,{className:`sh-visually-hidden`,children:[` (`,t,`)`]}),n!=null&&O.jsx(`div`,{children:n})]})]},e))})}function hi(e){return C.forwardRef(function({className:t=``,...n},r){return O.jsx(`div`,{...n,className:`sh-card${e} ${t}`,ref:r})})}var P=Object.assign(hi(``),{Header:hi(`-header`),Title:function({className:e=``,...t}){return O.jsx(ar,{...t,size:`title`,className:`sh-card-title ${e}`})},Description:function({className:e=``,...t}){return O.jsx(or,{...t,as:`p`,variant:`note`,muted:!0,className:`sh-card-description ${e}`})},Body:hi(`-body`),Actions:hi(`-actions`),Footer:hi(`-footer`)}),F=Object.assign(function({variant:e=`default`,className:t=``,...n}){return O.jsx(`dl`,{...n,"data-variant":e,className:`sh-stats ${t}`})},{Item:function({label:e,value:t,info:n,icon:r,description:i,tone:a=`neutral`,...o}){return O.jsxs(`div`,{...o,"data-tone":a,children:[O.jsxs(`dt`,{children:[r!=null&&O.jsx(`span`,{"aria-hidden":`true`,children:r}),O.jsx(or,{variant:`caption`,muted:!0,children:e}),n!=null&&O.jsx(ur,{variant:`info`,label:e+` information`,children:n})]}),O.jsxs(`dd`,{children:[O.jsx(sr,{variant:`strong`,children:t}),i!=null&&O.jsx(or,{variant:`caption`,muted:!0,children:i})]})]})}});function gi({value:e,children:t}){let n=C.useRef(null),r=e!=null&&(typeof e==`bigint`||Number.isFinite(e)),i=C.useRef(r?e:null);return C.useLayoutEffect(()=>{let t=i.current;if(i.current=r?e:null,!r||e==null||t==null||t===e||!n.current?.animate||matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let a=n.current;a.dataset.text=a.parentElement?.textContent??``,a.dataset.direction=e>t?`up`:`down`;let o=a.animate([{opacity:1},{opacity:0}],{duration:500,easing:`cubic-bezier(.22,1,.36,1)`});return()=>o.cancel()},[e,r]),O.jsxs(`span`,{className:`sh-change`,children:[r?t??String(e):`—`,O.jsx(`span`,{ref:n,"aria-hidden":`true`})]})}function _i({tone:e}){if(e===`neutral`)return null;let t={progress:bt,success:ve,warning:it,error:ot}[e];return O.jsx(t,{size:18,"aria-hidden":`true`})}function vi({onDismiss:e,duration:t}){let n=C.useRef(e);C.useEffect(()=>{n.current=e},[e]);let r=t!==void 0&&Number.isFinite(t)&&t>0;return C.useEffect(()=>{if(!r)return;let e=setTimeout(()=>n.current(),t);return()=>clearTimeout(e)},[t,r]),O.jsxs(`button`,{className:`sh-toast-dismiss`,type:`button`,"aria-label":`Dismiss`,onClick:e,children:[r&&O.jsx(`svg`,{width:`24`,height:`24`,"aria-hidden":`true`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,children:O.jsx(`circle`,{cx:`12`,cy:`12`,r:`11`,pathLength:`1`,strokeDasharray:`1`,transform:`rotate(-90 12 12)`,children:O.jsx(`animate`,{attributeName:`stroke-dashoffset`,from:`0`,to:`1`,dur:t+`ms`,fill:`freeze`})})},t),O.jsx(gn,{size:13,"aria-hidden":`true`})]})}var yi=Object.assign(function({children:e,tone:t=`neutral`,action:n,details:r,onDismiss:i,duration:a}){return O.jsxs(`div`,{className:`sh-toast`,"data-tone":t,children:[O.jsx(_i,{tone:t}),O.jsxs(`div`,{className:`sh-toast-body`,children:[O.jsx(`div`,{role:t===`error`?`alert`:`status`,children:e}),(n!=null||r!=null)&&O.jsxs(`div`,{className:`sh-toast-actions`,children:[n!=null&&O.jsx(`span`,{children:n}),r]})]}),i&&O.jsx(vi,{onDismiss:i,duration:a})]})},{Stack:function({children:e}){let t=C.Children.toArray(e).length,[n,r]=C.useState(!1),i=t>1&&!n;return t?O.jsxs(`div`,{className:`sh-toast-stack`,"data-collapsed":i,"data-layers":Math.min(3,t),children:[O.jsx(`div`,{className:`sh-toast-list`,children:e}),t>1&&O.jsx(`button`,{type:`button`,"aria-expanded":n,onClick:()=>r(!n),children:i?`Show all `+t+` notifications`:`Collapse notifications`})]}):null}}),bi=`data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20fill='none'%3e%3ccircle%20fill='%233E73C4'%20cx='16'%20cy='16'%20r='16'/%3e%3cg%20fill='%23FFF'%3e%3cpath%20d='M20.022%2018.124c0-2.124-1.28-2.852-3.84-3.156-1.828-.243-2.193-.728-2.193-1.578%200-.85.61-1.396%201.828-1.396%201.097%200%201.707.364%202.011%201.275a.458.458%200%2000.427.303h.975a.416.416%200%2000.427-.425v-.06a3.04%203.04%200%2000-2.743-2.489V9.142c0-.243-.183-.425-.487-.486h-.915c-.243%200-.426.182-.487.486v1.396c-1.829.242-2.986%201.456-2.986%202.974%200%202.002%201.218%202.791%203.778%203.095%201.707.303%202.255.668%202.255%201.639%200%20.97-.853%201.638-2.011%201.638-1.585%200-2.133-.667-2.316-1.578-.06-.242-.244-.364-.427-.364h-1.036a.416.416%200%2000-.426.425v.06c.243%201.518%201.219%202.61%203.23%202.914v1.457c0%20.242.183.425.487.485h.915c.243%200%20.426-.182.487-.485V21.34c1.829-.303%203.047-1.578%203.047-3.217z'/%3e%3cpath%20d='M12.892%2024.497c-4.754-1.7-7.192-6.98-5.424-11.653.914-2.55%202.925-4.491%205.424-5.402.244-.121.365-.303.365-.607v-.85c0-.242-.121-.424-.365-.485-.061%200-.183%200-.244.06a10.895%2010.895%200%2000-7.13%2013.717c1.096%203.4%203.717%206.01%207.13%207.102.244.121.488%200%20.548-.243.061-.06.061-.122.061-.243v-.85c0-.182-.182-.424-.365-.546zm6.46-18.936c-.244-.122-.488%200-.548.242-.061.061-.061.122-.061.243v.85c0%20.243.182.485.365.607%204.754%201.7%207.192%206.98%205.424%2011.653-.914%202.55-2.925%204.491-5.424%205.402-.244.121-.365.303-.365.607v.85c0%20.242.121.424.365.485.061%200%20.183%200%20.244-.06a10.895%2010.895%200%20007.13-13.717c-1.096-3.46-3.778-6.07-7.13-7.162z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e`,xi=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2032%2032'%3e%3cg%20fill='none'%20fill-rule='evenodd'%3e%3ccircle%20cx='16'%20cy='16'%20r='16'%20fill='%23627EEA'/%3e%3cg%20fill='%23FFF'%20fill-rule='nonzero'%3e%3cpath%20fill-opacity='.602'%20d='M16.498%204v8.87l7.497%203.35z'/%3e%3cpath%20d='M16.498%204L9%2016.22l7.498-3.35z'/%3e%3cpath%20fill-opacity='.602'%20d='M16.498%2021.968v6.027L24%2017.616z'/%3e%3cpath%20d='M16.498%2027.995v-6.028L9%2017.616z'/%3e%3cpath%20fill-opacity='.2'%20d='M16.498%2020.573l7.497-4.353-7.497-3.348z'/%3e%3cpath%20fill-opacity='.602'%20d='M9%2016.22l7.498%204.353v-7.701z'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e`,Si=new URL(`shield-mark-C23qIfOJ.svg`,import.meta.url).href,Ci={Surfaces:[[`canvas`,`Page background`,`bg-sh-canvas`],[`panel`,`Cards and tables`,`bg-sh-panel`],[`fill`,`Inputs and buttons`,`bg-sh-fill`],[`track`,`Selection tracks`,`bg-sh-track`],[`hover`,`Hover surface`,`bg-sh-hover`],[`focus`,`Focused field`,`bg-sh-focus`]],Content:[[`text`,`Body text`,`bg-sh-text`],[`strong`,`Headings and values`,`bg-sh-strong`],[`label`,`Labels`,`bg-sh-label`],[`action`,`Secondary actions`,`bg-sh-action`],[`muted`,`Supporting text`,`bg-sh-muted`]],Actions:[[`primary`,`Primary button`,`bg-sh-primary`],[`on-primary`,`Text on primary`,`bg-sh-on-primary`],[`primary-hover`,`Primary hover`,`bg-sh-primary-hover`]],Status:[[`success`,`Success or gain`,`bg-sh-success`],[`warning`,`Warning`,`bg-sh-warning`],[`error`,`Error or loss`,`bg-sh-error`],[`danger-text`,`Destructive action`,`bg-sh-danger-text`]],"Lines and overlays":[[`edge`,`Subtle borders`,`bg-sh-edge`],[`line`,`Dividers`,`bg-sh-line`],[`field-line`,`Field border`,`bg-sh-field-line`],[`ring`,`Focus ring`,`bg-sh-ring`],[`tint`,`Selection overlay`,`bg-sh-tint`]]};function wi({name:e,background:t,mode:n}){let r=C.useRef(null),[i,a]=C.useState(``),[o,s]=C.useState(``),c=`--sh-`+e;return C.useLayoutEffect(()=>{a(getComputedStyle(r.current).getPropertyValue(c).trim())},[c,n]),C.useEffect(()=>{if(!o)return;let e=setTimeout(()=>s(``),1600);return()=>clearTimeout(e)},[o]),O.jsx(xn,{mode:n,className:`min-w-0 rounded-2xl border border-sh-edge p-2`,children:O.jsxs(`button`,{ref:r,title:`Copy `+c,"aria-label":`Copy `+n+` `+c,className:`block w-full cursor-pointer rounded-lg text-left focus-visible:outline-2 focus-visible:outline-sh-ring`,onClick:async()=>{try{await navigator.clipboard.writeText(c),s(`Copied`)}catch{s(`Copy failed`)}},children:[O.jsx(`span`,{className:`block h-14 rounded-lg border border-sh-edge `+t}),O.jsxs(`span`,{className:`flex items-center justify-between gap-1 px-1 pt-2 pb-0.5`,children:[O.jsx(`code`,{className:`text-xs wrap-anywhere`,"aria-live":`polite`,children:o||i}),o===`Copied`?O.jsx(ve,{size:14}):O.jsx(ut,{className:`shrink-0 text-sh-muted`,size:14})]})]})})}function Ti(){return O.jsxs(O.Fragment,{children:[O.jsx(`h1`,{children:`Colors`}),O.jsx(`p`,{className:`lead`,children:`Use the same names in both themes. Select a swatch to copy its CSS variable.`}),O.jsx(`div`,{className:`jump-links`,children:Object.keys(Ci).map(e=>O.jsx(`a`,{href:`#Colors/`+e.toLowerCase().replaceAll(` `,`-`),children:e},e))}),O.jsx(`div`,{className:`grid gap-3 sm:grid-cols-2`,children:[`dark`,`light`].map(e=>O.jsxs(xn,{mode:e,className:`rounded-3xl border border-sh-edge p-5`,children:[O.jsxs(`div`,{className:`mb-4 text-sm font-medium text-sh-muted capitalize`,children:[e,` theme`]}),O.jsxs(`div`,{className:`rounded-2xl border border-sh-edge bg-sh-panel p-5`,children:[O.jsx(`p`,{className:`text-sh-label`,children:`Available balance`}),O.jsx(`p`,{className:`my-2 text-2xl font-medium text-sh-strong`,children:`$1,284.50`}),O.jsxs(`div`,{className:`flex flex-wrap items-center justify-between gap-3`,children:[O.jsx(`span`,{className:`text-sh-success`,children:`+2.4%`}),O.jsx(`span`,{className:`rounded-full bg-sh-primary px-4 py-2 text-sm font-medium text-sh-on-primary`,children:`Primary`})]})]})]},e))}),O.jsxs(`p`,{children:[`Use `,O.jsx(`code`,{children:`bg-sh-panel`}),`, `,O.jsx(`code`,{children:`text-sh-strong`}),` and`,` `,O.jsx(`code`,{children:`border-sh-edge`}),` in Tailwind. In CSS, use`,` `,O.jsx(`code`,{children:`var(--sh-panel)`}),`.`]}),O.jsxs(`p`,{children:[`The danger button and error alert have low contrast in the light theme. Use `,O.jsx(`code`,{children:`text-sh-error`}),` for error messages.`]}),Object.entries(Ci).map(([e,t])=>O.jsxs(`section`,{children:[O.jsx(`h2`,{id:`Colors/`+e.toLowerCase().replaceAll(` `,`-`),children:e}),O.jsxs(`div`,{className:`grid grid-cols-2 gap-3 text-sm font-medium text-sh-muted min-[620px]:grid-cols-3`,children:[O.jsx(`span`,{className:`hidden min-[620px]:block`,children:`Token`}),O.jsx(`span`,{children:`Dark`}),O.jsx(`span`,{children:`Light`})]}),t.map(([e,t,n])=>O.jsxs(`div`,{className:`grid grid-cols-2 items-center gap-3 border-b border-sh-edge py-4 min-[620px]:grid-cols-3`,children:[O.jsxs(`div`,{className:`col-span-2 min-[620px]:col-span-1`,children:[O.jsxs(`code`,{className:`text-sh-strong`,children:[`--sh-`,e]}),O.jsx(`p`,{className:`mt-1 text-sm text-sh-muted`,children:t})]}),[`dark`,`light`].map(t=>O.jsx(wi,{mode:t,name:e,background:n},t))]},e))]},e))]})}var Ei=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2032%2032'%3e%3cg%20fill='none'%20fill-rule='evenodd'%3e%3ccircle%20cx='16'%20cy='16'%20r='16'%20fill='%23F7931A'/%3e%3cpath%20fill='%23FFF'%20fill-rule='nonzero'%20d='M23.189%2014.02c.314-2.096-1.283-3.223-3.465-3.975l.708-2.84-1.728-.43-.69%202.765c-.454-.114-.92-.22-1.385-.326l.695-2.783L15.596%206l-.708%202.839c-.376-.086-.746-.17-1.104-.26l.002-.009-2.384-.595-.46%201.846s1.283.294%201.256.312c.7.175.826.638.805%201.006l-.806%203.235c.048.012.11.03.18.057l-.183-.045-1.13%204.532c-.086.212-.303.531-.793.41.018.025-1.256-.313-1.256-.313l-.858%201.978%202.25.561c.418.105.828.215%201.231.318l-.715%202.872%201.727.43.708-2.84c.472.127.93.245%201.378.357l-.706%202.828%201.728.43.715-2.866c2.948.558%205.164.333%206.097-2.333.752-2.146-.037-3.385-1.588-4.192%201.13-.26%201.98-1.003%202.207-2.538zm-3.95%205.538c-.533%202.147-4.148.986-5.32.695l.95-3.805c1.172.293%204.929.872%204.37%203.11zm.535-5.569c-.487%201.953-3.495.96-4.47.717l.86-3.45c.975.243%204.118.696%203.61%202.733z'/%3e%3c/g%3e%3c/svg%3e`,ea=`data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20fill='none'%3e%3ccircle%20fill='%2366F9A1'%20cx='16'%20cy='16'%20r='16'/%3e%3cpath%20d='M9.925%2019.687a.59.59%200%2001.415-.17h14.366a.29.29%200%2001.207.497l-2.838%202.815a.59.59%200%2001-.415.171H7.294a.291.291%200%2001-.207-.498l2.838-2.815zm0-10.517A.59.59%200%200110.34%209h14.366c.261%200%20.392.314.207.498l-2.838%202.815a.59.59%200%2001-.415.17H7.294a.291.291%200%2001-.207-.497L9.925%209.17zm12.15%205.225a.59.59%200%2000-.415-.17H7.294a.291.291%200%2000-.207.498l2.838%202.815c.11.109.26.17.415.17h14.366a.291.291%200%2000.207-.498l-2.838-2.815z'%20fill='%23FFF'/%3e%3c/g%3e%3c/svg%3e`,ta={BTC:Ei,ETH:xi,SOL:ea},na=[{symbol:`ETH`,name:`Ethereum`,icon:xi},{symbol:`BTC`,name:`Bitcoin`,icon:Ei},{symbol:`SOL`,name:`Solana`,icon:ea},{symbol:`USDC`,name:`USD Coin`,icon:bi}],ra={BTC:Ei,ETH:xi},ia={ETH:xi,BTC:Ei,USDC:bi},aa=`data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20fill='none'%3e%3ccircle%20fill='%232A5ADA'%20cx='16'%20cy='16'%20r='16'/%3e%3cpath%20d='M16%206l-1.799%201.055L9.3%209.945%207.5%2011v10l1.799%201.055%204.947%202.89L16.045%2026l1.799-1.055%204.857-2.89L24.5%2021V11l-1.799-1.055-4.902-2.89L16%206zm-4.902%2012.89v-5.78L16%2010.22l4.902%202.89v5.78L16%2021.78l-4.902-2.89z'%20fill='%23FFF'/%3e%3c/g%3e%3c/svg%3e`,oa=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%3e%3cg%20fill='none'%20fill-rule='evenodd'%3e%3ccircle%20cx='16'%20cy='16'%20r='16'%20fill='%23BFBBBB'/%3e%3cpath%20fill='%23FFF'%20d='M10.427%2019.214L9%2019.768l.688-2.759%201.444-.58L13.213%208h5.129l-1.519%206.196%201.41-.571-.68%202.75-1.427.571-.848%203.483H23L22.127%2024H9.252z'/%3e%3c/g%3e%3c/svg%3e`,sa=`data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20fill='none'%20fill-rule='evenodd'%3e%3ccircle%20fill='%23F4B731'%20fill-rule='nonzero'%20cx='16'%20cy='16'%20r='16'/%3e%3cpath%20d='M9.277%208h6.552c3.985%200%207.006%202.116%208.13%205.194H26v1.861h-1.611c.031.294.047.594.047.898v.046c0%20.342-.02.68-.06%201.01H26v1.86h-2.08C22.767%2021.905%2019.77%2024%2015.83%2024H9.277v-5.131H7v-1.86h2.277v-1.954H7v-1.86h2.277V8zm1.831%2010.869v3.462h4.72c2.914%200%205.078-1.387%206.085-3.462H11.108zm11.366-1.86H11.108v-1.954h11.37c.041.307.063.622.063.944v.045c0%20.329-.023.65-.067.964zM15.83%209.665c2.926%200%205.097%201.424%206.098%203.528h-10.82V9.666h4.72z'%20fill='%23FFF'/%3e%3c/g%3e%3c/svg%3e`,ca=[`Bitcoin`,`Cardano`,`Ethereum`,`Litecoin`,`Solana`],la={start:{name:`January`,next:`a7`},a7:{name:`February`,next:`k2`},k2:{name:`March`,next:null}},ua=[`Select`,`Review`,`Confirm`],da=[`Account`,`Currency`,`Received`,`Sent`],fa=[{text:`Export in progress`,tone:`progress`},{text:`Review the document before you publish.`,tone:`warning`},{text:`Report ready`,tone:`success`}],pa=[{name:`Stats`,group:`Data display`,element:`dl`,description:`Compare related values in a strip that adapts to the available width.`,props:[[`variant`,`"default" | "asset" | "compact"`,`"default"`,`Choose a summary strip, an asset breakdown or a borderless detail layout.`]],parts:[{name:`Stats.Item`,element:`div`,description:`Pairs a label with a value in the definition list.`,props:[[`icon`,`ReactNode`,`—`,`Artwork next to the label. Provide the full name in the label.`],[`description`,`ReactNode`,`—`,`Secondary value, unit or context below the main value.`],[`label`,`string`,`Required`,`Names the metric.`],[`value`,`ReactNode`,`Required`,`Displays a value, a formatted number or a placeholder.`],[`tone`,`"neutral" | "success" | "error"`,`"neutral"`,`Sets the value color. Include a sign or a label to convey its meaning.`],[`info`,`ReactNode`,`—`,`Adds a focusable information icon with a tooltip.`]]}],tip:`Use short labels. Pass values at the precision you need. Long numbers wrap to stay visible.`,keywords:`metrics summary statistics totals key figures balance dashboard values`}],ma=[{name:`Card`,group:`Display`,element:`div`,description:`Group related information and actions in a single surface.`,props:[],parts:[{name:`Card.Header`,element:`div`,description:`Groups a title, optional description and actions in a flexible header.`,props:[]},{name:`Card.Title`,element:`h2`,description:`Provides a semantic heading for the card.`,props:[[`level`,`1 | 2 | 3 | 4 | 5 | 6`,`2`,`Choose a heading level that fits the surrounding document.`]]},{name:`Card.Description`,element:`p`,description:`Adds supporting text beneath the title or inside the body.`,props:[]},{name:`Card.Body`,element:`div`,description:`Contains the main content. Adjacent bodies have a divider between them.`,props:[]},{name:`Card.Actions`,element:`div`,description:`Aligns a group of controls to the end of the header or footer and wraps them when space is limited.`,props:[]},{name:`Card.Footer`,element:`div`,description:`Separates a note or final actions from the body with a horizontal rule.`,props:[]}],tip:`Use Card alone for a padded surface. Place Header, Body and Footer directly inside Card when you need sections.`,keywords:`panel surface container header title description body actions footer layout`}],ha=[`size`,`"xs" | "sm" | "md" | "lg" | "xl"`,`"md"`,`Sets the icon size.`],ga=`{ symbol: string; src?: string }`,_a=[[`symbol`,`string`,`Required`,`Full asset ticker.`],[`src`,`string`,`—`,`Image URL. If absent or unavailable, the icon uses up to two letters from the symbol.`],ha,[`network`,ga,`—`,`Places a small network icon over the asset icon.`]],va=[{name:`AssetIcon`,group:`Display`,element:`span`,description:`Identify an asset with a round icon and an optional network badge.`,props:_a,tip:`Use AssetLabel when readers need the full ticker beside the icon.`,keywords:`currency token logo symbol network image fallback`},{name:`IconStack`,group:`Display`,element:`span`,description:`Overlap round icons in a table row, a compact header or a larger feature.`,props:[[`children`,`ReactNode`,`Required`,`Supply individual images, SVG icons or AssetIcon elements in front-to-back order.`],[`variant`,`"row" | "header" | "feature" | "inline"`,`"row"`,`Row uses 28 px circles. Header and feature scale with the theme. Inline keeps each icon’s own size.`]],tip:`Use empty image alt text when a visible label names the same assets. Otherwise, name each icon.`,keywords:`stack icons group overlap pair market asset tokens image`},{name:`AssetPair`,group:`Display`,element:`span`,description:`Show two related assets with overlapping icons.`,props:[[`first`,ga,`Required`,`First asset, in front of the second.`],[`second`,ga,`Required`,`Second asset, behind the first.`],ha],tip:`Keep the icon order consistent with the pair name.`,keywords:`pair market pool assets token icons`},{name:`AssetLabel`,group:`Display`,element:`span`,description:`Show the full ticker beside an asset icon.`,props:_a,tip:`Add visible network names if users must distinguish two assets with the same ticker.`,keywords:`symbol currency ticker token logo network`},{name:`CopyButton`,group:`Actions`,element:`button`,description:`Copy text to the clipboard and announce success or failure.`,props:[[`value`,`string`,`Required`,`Exact text to copy.`],[`label`,`string`,`"Copy"`,`Accessible name for the button.`],[`onCopy`,`() => void`,`—`,`Runs after the clipboard write succeeds.`]],tip:`Use HTTPS or localhost for clipboard access. Name the item in the button label.`,keywords:`clipboard duplicate text copy icon`},{name:`Address`,group:`Display`,element:`span`,description:`Shorten a long identifier and let users copy the full value.`,props:[[`value`,`string`,`Required`,`Complete address or identifier.`],[`head`,`number`,`6`,`Positive integer for the number of characters to keep at the start.`],[`tail`,`number`,`4`,`Positive integer for the number of characters to keep at the end.`],[`copyable`,`boolean`,`true`,`Includes a button that copies the complete value.`]],tip:`Show the full address when users must verify each character.`,keywords:`identifier hash shorten truncate account copy`},{name:`FormattedNumber`,group:`Data display`,element:`span`,description:`Display exact base units with optional text before or after the number.`,props:[[`value`,`bigint | null | undefined`,`Required`,`Base units. A missing value displays an em dash.`],[`decimals`,`number`,`0`,`Number of decimal places in the base unit scale, from 0 to 255.`],[`prefix`,`string`,`—`,`Text before a known value.`],[`suffix`,`string`,`—`,`Text after a known value.`],[`loading`,`boolean`,`false`,`Shows a placeholder until the value is ready.`]],tip:`Pass a bigint to preserve every digit. Include spaces in the prefix or suffix where needed.`,keywords:`amount currency units bigint exact decimals balance skeleton`},{name:`TimeAgo`,group:`Data display`,element:`time`,description:`Show how long ago an event occurred or how soon it starts.`,props:[[`date`,`Date | number`,`Required`,`Date or Unix timestamp in milliseconds.`],[`locale`,`string`,`"en"`,`Language tag for the relative time.`]],tip:`Pass a stable timestamp. The component updates the relative time once per second.`,keywords:`relative date elapsed timestamp past future locale`},{name:`Countdown`,group:`Data display`,element:`time`,description:`Count down to a deadline in minutes and seconds.`,props:[[`until`,`Date | number`,`Required`,`Deadline as a Date or Unix timestamp in milliseconds.`],[`expired`,`ReactNode`,`"Expired"`,`Content to show at and after the deadline.`]],tip:`Store the deadline once. A new deadline on each render can restart the timer.`,keywords:`timer expiry deadline duration seconds minutes`},{name:`ListRow`,group:`Display`,element:`div`,description:`Align a title and description with optional content on either side.`,props:[[`children`,`ReactNode`,`Required`,`Main content of the row.`],[`description`,`ReactNode`,`—`,`Secondary text below the title.`],[`leading`,`ReactNode`,`—`,`Icon or content before the title.`],[`trailing`,`ReactNode`,`—`,`Value, status or action at the end of the row.`]],tip:`Wrap each row in a list item when the rows form a list.`,keywords:`item list layout metadata label action`},{name:`PageHeader`,group:`Display`,element:`header`,description:`Introduce a page with a title, a short description and optional actions.`,props:[[`title`,`string`,`Required`,`Page title in a level one heading.`],[`description`,`ReactNode`,`—`,`Context below the title.`],[`actions`,`ReactNode`,`—`,`Controls next to the title or below it on narrow screens.`]],tip:`Use one page title. Keep the most important action easy to find.`,keywords:`page title heading layout action toolbar`}],ya=[{name:`Heading`,group:`Typography`,element:`h2`,description:`Choose a heading level and a visual size independently.`,props:[[`level`,`1 | 2 | 3 | 4 | 5 | 6`,`2`,`Selects the HTML heading from h1 through h6.`],[`size`,`"sm" | "md" | "lg" | "title"`,`"md"`,`Selects the visual scale. The title size stays at 22 pixels.`]],tip:`Choose the level from the document outline. Use the size to change emphasis without skipping a level.`,keywords:`title headline heading hierarchy h1 h2 h3 section`},{name:`Text`,group:`Typography`,element:`span`,description:`Set the rhythm and emphasis of paragraphs, notes and labels.`,props:[[`as`,`"span" | "p" | "small"`,`"span"`,`Selects an inline element, a paragraph or a side note.`],[`variant`,`"body" | "note" | "caption" | "control" | "label"`,`"body"`,`Sets the font size, weight and line height.`],[`muted`,`boolean`,`false`,`Uses the secondary text color for the active theme.`]],tip:`Use a native label to name a form control. The label variant only changes the appearance.`,keywords:`body paragraph caption note label inline prose muted small`},{name:`DataText`,group:`Typography`,element:`span`,description:`Align digits and emphasize values without changing their precision.`,props:[[`variant`,`"value" | "compact" | "strong" | "metric" | "amount"`,`"value"`,`Metric and amount use a monospace font. All variants request equal-width digits.`]],tip:`Pass the exact text to display. Set --sh-mono on the theme to use a custom monospace font.`,keywords:`numeric tabular digits amount number monospace metric data`}],ba=[{name:`Table`,group:`Data display`,element:`table`,description:`Show rows in a table with a choice of horizontal scroll or a two-column grid on phones.`,props:[[`label`,`string`,`Required`,`Names the table and its scroll region for assistive technology.`],[`compact`,`boolean`,`false`,`Reduces cell padding for dense data.`],[`mobileLayout`,`"scroll" | "grid"`,`"scroll"`,`Below 800 px, grid pairs values with their data-label attributes. Sort buttons stay above the rows.`]],tip:`Use scope on header cells. Set a minimum table width to keep a wide row intact.`,keywords:`grid data rows horizontal overflow compact responsive scroll dropdown actions mobile`},{name:`SortHeader`,group:`Data display`,element:`th`,description:`Let users sort a column with a button in its header.`,props:[[`children`,`ReactNode`,`Required`,`Column label inside the button.`],[`direction`,`"ascending" | "descending"`,`—`,`Current order. Omit this prop for an inactive column.`],[`onSort`,`(next: "ascending" | "descending") => void`,`Required`,`Receives the next direction. The first request uses ascending order.`],[`disabled`,`boolean`,`false`,`Prevents changes to the sort order.`]],tip:`Sort the data in the parent. Set direction on the active column only.`,keywords:`table sort order ascending descending column header`},{name:`Pagination`,group:`Data display`,element:`nav`,description:`Jump to either end of a list or move one page at a time.`,props:[[`page`,`number`,`Required`,`Current page number. Start at 1.`],[`pageCount`,`number`,`—`,`Total pages. Use this or hasNext. One page hides the controls.`],[`hasNext`,`boolean`,`—`,`For cursor navigation, omit pageCount and pass whether another page exists.`],[`onPageChange`,`(page: number) => void`,`Required`,`Receives the requested page number.`],[`label`,`string`,`"Pagination"`,`Names the navigation landmark.`],[`disabled`,`boolean`,`false`,`Locks all buttons without changing the current page.`]],tip:`Reset the page when filters change. For an empty result, show a message and omit Pagination.`,keywords:`pager table rows limit previous next navigation`}],xa=[`trigger`,`ReactNode`,`Required`,`The content of the button that opens the panel. Use text or a labelled icon.`],Sa=[{name:`Dialog`,group:`Overlays`,element:`dialog`,description:`Ask for a decision in a centered dialog. On small screens, you can use a sheet or the full screen.`,props:[[`open`,`boolean`,`Required`,`Set this to true to show the dialog.`],[`onOpenChange`,`(open: boolean) => void`,`Required`,`Receives false when the user closes the dialog.`],[`title`,`string`,`Required`,`Sets the visible heading and accessible name.`],[`variant`,`"modal" | "sheet" | "fullscreen"`,`"modal"`,`Below 800px, sheet opens at the bottom and fullscreen fills the viewport. At 800px and above, all variants open in the center.`],[`children`,`ReactNode`,`Required`,`The content below the title and close button.`]],parts:[{name:`Dialog.Body`,element:`div`,description:`Groups the content below the built-in title and close button.`,props:[]},{name:`Dialog.Footer`,element:`div`,description:`Aligns actions at the end of the dialog and wraps them on small screens.`,props:[]}],tip:`Use a button to open the dialog. The browser returns focus to that button when the dialog closes.`,keywords:`modal bottom sheet drawer fullscreen confirmation escape`},{name:`Tooltip`,group:`Overlays`,element:`button`,description:`Show a short explanation on hover or focus.`,props:[[`variant`,`"button" | "info"`,`"button"`,`Choose a text button or an inline information icon.`],[`label`,`string`,`Required`,`Text inside the tooltip, or the accessible name of the info icon.`],[`children`,`ReactNode`,`Required`,`Content of the button, or the explanation shown by the info icon.`]],tip:`Use plain text for the explanation. Use Popover for links or controls.`,keywords:`help hint hover focus keyboard`},{name:`Popover`,group:`Overlays`,element:`button`,description:`Open a small panel near its trigger without interrupting the page.`,props:[xa,[`children`,`ReactNode`,`Required`,`The content of the panel. It can include links and controls.`]],tip:`Press Escape or click outside the panel to close it. Pass the trigger content without a nested button.`,keywords:`floating panel details dropdown disclosure`},{name:`Dropdown`,group:`Overlays`,element:`button`,description:`Let the user choose an action from a list.`,props:[xa,[`items`,`readonly { label: string; onSelect: () => void; disabled?: boolean }[]`,`Required`,`Provide a unique label and a callback for each action. The menu skips disabled actions.`]],tip:`Use the arrow keys to move between actions. Press Enter to select an action or Escape to close the menu.`,keywords:`dropdown actions list options keyboard`},{name:`Toast`,group:`Overlays`,element:`div`,description:`Report a result without moving focus away from the current task.`,props:[[`children`,`ReactNode`,`Required`,`The message to display.`],[`tone`,`"neutral" | "progress" | "success" | "warning" | "error"`,`"neutral"`,`Selects a status icon. Errors use an alert. Other messages use a status.`],[`action`,`ReactNode`,`—`,`Primary action, such as Retry or View. Supply a button or link.`],[`details`,`ReactNode`,`—`,`Secondary action for more information.`],[`duration`,`number`,`—`,`Time in milliseconds before automatic dismissal. Requires onDismiss. Omit for a persistent message.`],[`onDismiss`,`() => void`,`—`,`Adds a dismiss button. Remove the toast in this callback.`]],parts:[{name:`Toast.Stack`,element:`div`,description:`Show the last message above the others. Users can expand the stack and dismiss individual messages.`,props:[[`children`,`ReactNode`,`Required`,`Direct Toast children in chronological order. Give each message a stable key.`]]}],tip:`Keep progress and errors visible until the user dismisses them. Set duration to 5000 for a brief success message.`,keywords:`notice notification status alert success warning error progress retry stack timer claim`}],Ca=[[`value`,`string`,`Required`,`Current text, including an empty string.`],[`onValueChange`,`(value: string) => void`,`Required`,`Receives the next text after an edit.`]],wa=[[`children`,`ReactNode`,`Required`,`Label beside the control.`]],Ta=[{name:`Field`,group:`Inputs`,element:`input`,description:`Pair a text input with a label, instructions and an error message.`,props:[[`label`,`ReactNode`,`Required`,`Visible label for the input.`],[`hint`,`ReactNode`,`—`,`Instructions below the input.`],[`error`,`ReactNode`,`—`,`Marks the input invalid and announces the message.`],[`leading`,`ReactNode`,`—`,`Content before the input.`],[`trailing`,`ReactNode`,`—`,`Content after the input.`]],tip:`Use hint for a rule and error for the action that corrects a mistake.`,keywords:`text input prefix suffix help validation accessory`},{name:`SearchInput`,group:`Inputs`,element:`input`,description:`Enter a query or clear it with a button that returns focus to the input.`,props:[...Ca,[`clearLabel`,`string`,`"Clear search"`,`Accessible name for the clear button.`]],tip:`Provide an accessible name with aria-label or an external label.`,keywords:`query filter results searchbox clear`},{name:`Select`,group:`Inputs`,element:`select`,description:`Choose one option from a native menu.`,props:[],tip:`Give each option a stable value. Use a label to name the menu.`,keywords:`dropdown native picker options`},{name:`NumericInput`,group:`Inputs`,element:`input`,description:`Enter an unsigned decimal as text without loss of precision or trailing zeros.`,props:[...Ca,[`precision`,`number`,`Unlimited`,`Maximum digits after the decimal point. Set zero for integers.`]],tip:`A comma becomes a decimal point. Validate incomplete values such as a single point before submit.`,keywords:`number decimal precision integer digits`},{name:`Checkbox`,group:`Inputs`,element:`input`,description:`Let users select independent options in a form.`,props:wa,tip:`Use a fieldset and legend to group related choices.`,keywords:`check mark choice multiple consent`},{name:`Switch`,group:`Inputs`,element:`input`,description:`Turn a setting on or off with immediate effect.`,props:wa,tip:`Keep the label stable when the state changes.`,keywords:`toggle preference theme boolean`},{name:`ThemeSwitch`,group:`Inputs`,element:`button`,description:`Switch between light and dark themes with a single button.`,props:[[`mode`,`"light" | "dark"`,`Required`,`Current theme. The selected icon marks this mode.`],[`onModeChange`,`(mode: "light" | "dark") => void`,`Required`,`Receives the next mode when the user activates the button.`]],tip:`Pass the same mode to Theme and ThemeSwitch. The button label names the next theme.`,keywords:`appearance color scheme light dark toggle sun moon`},{name:`Chip`,group:`Inputs`,element:`button`,description:`Toggle a filter or tag with a compact button.`,props:[[`pressed`,`boolean`,`Required`,`Whether the user has selected the chip.`],[`onPressedChange`,`(pressed: boolean) => void`,`Required`,`Receives the next state on activation.`]],tip:`Use separate chips for filters that can apply together.`,keywords:`toggle tag filter pill pressed`}],Ea=[{name:`Tabs`,group:`Navigation`,element:`div`,description:`Switch between panels with default, underline or plain tabs. Each panel keeps its local state.`,props:[[`label`,`string`,`Required`,`Accessible name for the tab list.`],[`variant`,`"default" | "underline" | "plain"`,`"default"`,`Use underline for a compact panel header or plain for larger labels without a divider.`],[`items`,`{ value: string, label: string, content: ReactNode, disabled?: boolean }[]`,`Required`,`Give each tab a unique value. Keep at least one tab enabled.`],[`value`,`string`,`Required`,`Current tab value. If unavailable, the first enabled tab appears.`],[`onChange`,`(value: string) => void`,`Required`,`Receives the selected tab value.`]],tip:`Use the arrow keys to switch panels. Home and End select the first and last available tabs.`,keywords:`tabs tablist tab panel switch keyboard underline plain activity history`},{name:`Disclosure`,group:`Navigation`,element:`details`,description:`Expand a summary to reveal more detail with the native details element.`,props:[[`summary`,`ReactNode`,`Required`,`Visible label for the control.`],[`children`,`ReactNode`,`—`,`Content that appears when the user expands the summary.`]],tip:`Use the same unique name on related disclosures to let only one stay open at a time.`,keywords:`disclosure accordion collapse expandable summary details`},{name:`ExternalLink`,group:`Navigation`,element:`a`,description:`Open an external destination in a new tab with a visible arrow.`,props:[[`href`,`string | null`,`Required`,`Destination URL. A null or empty value renders plain text without an arrow.`],[`children`,`ReactNode`,`—`,`Descriptive link text.`]],tip:`Use a trusted URL. Keep the destination clear from the link text alone.`,keywords:`external link anchor href new tab arrow`}],eo=[`tone`,`"neutral" | "success" | "warning" | "error"`,`"neutral"`,`Sets the status color.`],to=[`action`,`ReactNode`,`—`,`Adds a control for the next action.`],no=[{name:`Alert`,group:`Feedback`,description:`Explain a result or a problem where the user can act on it.`,element:`div`,props:[[`title`,`string`,`—`,`Adds a heading above the message.`],[`children`,`ReactNode`,`Required`,`Explains what happened and what the user can do.`],eo,to],tip:`Use the error tone for urgent problems. The other tones announce updates politely.`,keywords:`warning status error notice inline retry`},{name:`NonIdealState`,group:`Feedback`,description:`Explain why content is absent and give the user a way forward.`,element:`section`,props:[[`title`,`string`,`Required`,`Names the state in a visible heading.`],[`description`,`ReactNode`,`—`,`Explains why the content is absent or how to proceed.`],[`icon`,`ReactNode`,`—`,`Adds a decorative icon above the title.`],to,[`label`,`string`,`—`,`Adds a short context label above the title.`],[`variant`,`"default" | "card" | "compact"`,`"default"`,`Centers the content by default. Use card for a separate panel or compact for a small area.`],[`role`,`"status" | "alert"`,`"status"`,`Use alert to announce an urgent error immediately.`]],tip:`Distinguish an empty result from a failed request. Offer a retry action when the request fails. The icon examples use lucide-react.`,keywords:`empty state no matches search results unavailable retry permission access error no data`},{name:`Spinner`,group:`Feedback`,description:`Indicate that a task has started when its duration is unknown.`,element:`span`,props:[[`label`,`string`,`"Loading"`,`Names the task for assistive technology.`],[`size`,`"sm" | "md" | "lg"`,`"md"`,`Sets the diameter of the spinner.`]],tip:`Name the task in the label. The spinner stays still when the user requests reduced motion.`,keywords:`loading busy wait indeterminate`},{name:`Progress`,group:`Feedback`,description:`Show task progress as a bar or a ring.`,element:`progress`,props:[[`label`,`string`,`Required`,`Gives the progress indicator an accessible name.`],[`value`,`number`,`—`,`The amount complete. Omit this prop when progress is unknown.`],[`max`,`number`,`100`,`The total amount of work. Use a positive number.`],[`variant`,`"bar" | "ring"`,`"bar"`,`Selects a native progress bar or an SVG ring.`]],tip:`Use the same units for value and max. Show a visible count if users need exact numbers.`,keywords:`percent completion loading ring bar steps`},{name:`StatusDot`,group:`Feedback`,description:`Pair a small color indicator with a visible status.`,element:`span`,props:[[`label`,`string`,`Required`,`Names the status beside the dot.`],eo],tip:`Use a label that describes the state without the color.`,keywords:`online active inactive label network dot`},{name:`StepList`,group:`Feedback`,description:`Show completed, current, and future steps in order.`,element:`ol`,props:[[`steps`,`readonly { label: string; status: "complete" | "current" | "upcoming" | "error"; detail?: ReactNode }[]`,`Required`,`Give each step a unique label. Set at most one step to current.`]],tip:`Keep completed steps visible if a later step fails. Use detail to offer a retry action.`,keywords:`sequence timeline checklist stages retry progress`}],ro=[`type`,`"button" | "submit" | "reset"`,`"button"`,`Controls what happens when the user activates the button in a form.`],io=[[`variant`,`"primary" | "secondary" | "ghost" | "accent" | "danger"`,`"primary"`,`Sets the visual emphasis of the action.`],[`size`,`"sm" | "md" | "lg" | "xl"`,`"lg"`,`Sets the control size. Small controls expand on touch screens.`],ro],ao=Object.assign({"./examples/Address/01-Custom-lengths.jsx":function(){return O.jsx(_r,{value:`0x1234567890abcdef1234567890abcdef12345678`,head:10,tail:6})},"./examples/Address/02-Read-only-list.jsx":function(){return O.jsx(`ul`,{className:`grid gap-3`,children:[`0x1234567890abcdef1234567890abcdef12345678`,`0xabcdef1234567890abcdef1234567890abcdef12`].map(e=>O.jsx(`li`,{children:O.jsx(_r,{value:e,copyable:!1})},e))})},"./examples/Address/03-Verify-full-value.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`grid w-full max-w-80 justify-items-center gap-3`,children:[O.jsx(_r,{value:`0x1234567890abcdef1234567890abcdef12345678`,head:e?42:6}),O.jsx(ai,{checked:e,onChange:e=>t(e.target.checked),children:`Show full address`})]})},"./examples/Address.jsx":function(){return O.jsx(_r,{value:`0x1234567890abcdef1234567890abcdef12345678`})},"./examples/Alert/01-Alert-tones.jsx":function(){return O.jsxs(`div`,{className:`grid w-full max-w-sm gap-2`,children:[O.jsx(li,{tone:`success`,children:`The export is complete.`}),O.jsx(li,{tone:`warning`,children:`Your session expires soon.`}),O.jsx(li,{tone:`error`,children:`The upload failed.`})]})},"./examples/Alert/02-Retry-an-action.jsx":function(){let[e,t]=C.useState(!1);return e?O.jsx(li,{tone:`success`,children:`Draft saved.`}):O.jsx(li,{tone:`error`,title:`Could not save`,action:O.jsx(k,{size:`md`,onClick:()=>t(!0),children:`Retry`}),children:`Your changes are still here.`})},"./examples/Alert/03-Dismiss-a-notice.jsx":function(){let[e,t]=C.useState(!0);return e?O.jsx(li,{action:O.jsx(Sn,{"aria-label":`Dismiss notice`,variant:`ghost`,onClick:()=>t(!1),children:`×`}),children:`Use Tab to move between controls.`}):O.jsx(k,{variant:`secondary`,onClick:()=>t(!0),children:`Show tip`})},"./examples/Alert.jsx":function(){return O.jsx(li,{title:`Review your changes`,children:`Check the details before you continue.`})},"./examples/AmountInput/01-Asset-selector.jsx":function(){let[e,t]=C.useState(`ETH`),[n,r]=C.useState(!1);return O.jsxs(`div`,{className:`w-full max-w-96`,children:[O.jsx(Tn,{label:`Amount`,defaultValue:`2`,asset:O.jsx(tr,{icon:O.jsx(`img`,{src:ta[e],alt:``}),"aria-haspopup":`dialog`,onClick:()=>r(!0),children:e})}),O.jsx(cr,{title:`Select asset`,open:n,onOpenChange:r,children:O.jsx(`div`,{className:`grid gap-2`,children:Object.entries(ta).map(([n,i])=>O.jsxs(k,{variant:`secondary`,"aria-pressed":n===e,onClick:()=>{t(n),r(!1)},children:[O.jsx(`img`,{src:i,width:`24`,height:`24`,alt:``}),n]},n))})})]})},"./examples/AmountInput/02-Balance-presets.jsx":function(){let[e,t]=C.useState(``),n=125000000n;return O.jsxs(`div`,{className:`grid w-full max-w-96 gap-3`,children:[O.jsx(Tn,{label:`Amount`,asset:`USDC`,value:e,onChange:e=>t(e.target.value),hint:nr(n,6)+` USDC available`}),O.jsx(`div`,{className:`flex flex-wrap justify-end gap-2`,children:[25,50,100].map(e=>O.jsx(k,{size:`sm`,variant:`secondary`,onClick:()=>t(nr(n*BigInt(e)/100n,6)),children:e===100?`Max`:e+`%`},e))})]})},"./examples/AmountInput/03-Decimal-precision.jsx":function(){let[e,t]=C.useState(`4.125`),n=e!==``&&!/^\d+(\.\d{0,2})?$/.test(e);return O.jsx(`div`,{className:`w-full max-w-96`,children:O.jsx(Tn,{label:`Price`,asset:`USD`,value:e,onChange:e=>t(e.target.value),"aria-invalid":n,hint:O.jsx(`span`,{role:`status`,className:n?`text-[var(--sh-error)]`:``,children:n?`Enter a number with up to two decimal places.`:`Price per unit`})})})},"./examples/AmountInput/04-Read-only-amount.jsx":function(){return O.jsx(`div`,{className:`w-full max-w-96`,children:O.jsx(Tn,{label:`Total received`,asset:`BTC`,readOnly:!0,value:nr(6250000n,8),hint:`6250000 satoshis`,onFocus:e=>e.target.select()})})},"./examples/AmountInput/05-Disabled-amount.jsx":function(){let[e,t]=C.useState(!1),[n,r]=C.useState(`250`);return O.jsxs(`div`,{className:`grid w-full max-w-96 gap-3`,children:[O.jsxs(`label`,{className:`flex items-center gap-2`,children:[O.jsx(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),`Set a custom limit`]}),O.jsx(Tn,{label:`Daily limit`,asset:`USD`,disabled:!e,value:e?n:`250`,onChange:e=>r(e.target.value),hint:e?`Custom limit`:`Default limit`})]})},"./examples/AmountInput.jsx":function(){let[e,t]=C.useState(`1.25`);return O.jsx(`div`,{className:`w-full max-w-[380px]`,children:O.jsx(Tn,{label:`Amount`,asset:O.jsxs(`span`,{className:`flex items-center gap-2`,children:[O.jsx(`img`,{alt:``,src:xi,width:28,height:28}),`ETH`]}),value:e,onChange:e=>t(e.target.value),hint:nr(3500000000000000000n,18)+` ETH available`})})},"./examples/AssetButton/00-With-a-picker.jsx":function(){let[e,t]=C.useState(na[0]),[n,r]=C.useState(``),[i,a]=C.useState(!1),o=C.useRef(null);C.useEffect(()=>{i?o.current.focus():r(``)},[i]);let s=na.filter(({symbol:e,name:t})=>(e+` `+t).toLowerCase().includes(n.trim().toLowerCase()));return O.jsxs(O.Fragment,{children:[O.jsx(tr,{icon:O.jsx(`img`,{alt:``,src:e.icon}),"aria-haspopup":`dialog`,onClick:()=>a(!0),children:e.symbol}),O.jsxs(cr,{open:i,onOpenChange:a,title:`Select asset`,children:[O.jsx(ni,{ref:o,"aria-label":`Search assets`,placeholder:`Search assets`,value:n,onValueChange:r}),s.map(n=>O.jsxs(`button`,{className:`flex min-h-[70px] w-full cursor-pointer items-center gap-3 rounded-2xl p-2 text-left hover:bg-[var(--sh-edge)] min-[800px]:min-h-16`,type:`button`,"aria-pressed":n===e,onClick:()=>{t(n),a(!1)},children:[O.jsx(`img`,{src:n.icon,alt:``,width:`32`,height:`32`}),O.jsxs(`span`,{className:`flex-1 font-semibold`,children:[n.symbol,O.jsx(`small`,{className:`block font-normal text-[var(--sh-muted)]`,children:n.name})]}),e===n&&O.jsx(`span`,{"aria-hidden":`true`,children:`✓`})]},n.symbol)),!s.length&&O.jsx(`p`,{role:`status`,children:`No assets match your search.`})]})]})},"./examples/AssetButton/01-Empty-selection.jsx":function(){let[e,t]=C.useState(``),[n,r]=C.useState(!1);return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsx(tr,{icon:e?O.jsx(`img`,{alt:``,src:ra[e]}):null,"aria-expanded":n,onClick:()=>r(!n),children:e||`Select asset`}),n&&O.jsx(`div`,{className:`flex flex-wrap justify-center gap-2`,children:Object.keys(ra).map(e=>O.jsxs(k,{size:`sm`,variant:`secondary`,onClick:()=>{t(e),r(!1)},children:[O.jsx(`img`,{alt:``,src:ra[e],width:`18`,height:`18`}),e]},e))})]})},"./examples/AssetButton/02-Disabled-asset.jsx":function(){return O.jsxs(`div`,{className:`grid justify-items-center gap-2`,children:[O.jsx(tr,{disabled:!0,icon:O.jsx(`img`,{alt:``,src:bi}),children:`USDC`}),O.jsx(`span`,{className:`text-sm text-[var(--sh-muted)]`,children:`Unavailable on this network`})]})},"./examples/AssetButton/03-Asset-initials.jsx":function(){let[e,t]=C.useState(`ALP`),[n,r]=C.useState(!1);return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsx(tr,{icon:O.jsx(`span`,{className:`grid size-full place-items-center rounded-full bg-indigo-600 text-sm font-semibold text-white`,children:e[0]}),"aria-expanded":n,onClick:()=>r(!n),children:e}),n&&O.jsx(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[`ALP`,`BRV`,`CRN`].map(n=>O.jsx(k,{size:`sm`,variant:n===e?`primary`:`secondary`,"aria-pressed":n===e,onClick:()=>{t(n),r(!1)},children:n},n))})]})},"./examples/AssetButton.jsx":function(){let[e,t]=C.useState(`ETH`);return O.jsxs(`div`,{className:`grid justify-items-center gap-4`,children:[O.jsx(`div`,{role:`group`,"aria-label":`Quick selection`,className:`flex flex-wrap justify-center gap-2`,children:Object.entries(ia).map(([n,r])=>O.jsx(tr,{icon:O.jsx(`img`,{alt:``,src:r}),showChevron:!1,"aria-pressed":e===n,onClick:()=>t(n),children:n},n))}),O.jsxs(`output`,{className:`text-sm text-[var(--sh-muted)]`,children:[`Selected asset: `,e]})]})},"./examples/AssetIcon/01-Icon-sizes.jsx":function(){return O.jsx(`div`,{className:`flex flex-wrap items-center justify-center gap-4`,children:[`xs`,`sm`,`md`,`lg`,`xl`].map(e=>O.jsxs(`div`,{className:`grid justify-items-center gap-2`,children:[O.jsx(pr,{symbol:`BTC`,src:Ei,size:e}),O.jsx(`span`,{children:e})]},e))})},"./examples/AssetIcon/02-Network-badge.jsx":function(){return O.jsx(pr,{symbol:`USDC`,src:bi,size:`xl`,network:{symbol:`Ethereum`,src:xi}})},"./examples/AssetIcon/03-Missing-artwork.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`grid justify-items-center gap-4`,children:[O.jsx(pr,{symbol:`LINK`,size:`lg`,src:e?aa:void 0}),O.jsx(ai,{checked:e,onChange:e=>t(e.target.checked),children:`Include artwork`})]})},"./examples/AssetIcon.jsx":function(){return O.jsx(pr,{symbol:`ETH`,src:xi,size:`lg`})},"./examples/AssetLabel/01-Full-asset-name.jsx":function(){return O.jsxs(`div`,{className:`flex flex-wrap items-center gap-3`,children:[O.jsx(hr,{symbol:`LTC`,src:oa,size:`lg`}),O.jsx(`span`,{className:`text-[var(--sh-muted)]`,children:`Litecoin`})]})},"./examples/AssetLabel/02-Network-detail.jsx":function(){let e={symbol:`Ethereum`,src:xi};return O.jsxs(`div`,{className:`grid justify-items-center gap-2`,children:[O.jsx(hr,{symbol:`DAI`,src:sa,network:e,size:`lg`}),O.jsxs(`span`,{children:[`Network: `,e.symbol]})]})},"./examples/AssetLabel/03-Balance-list.jsx":function(){return O.jsx(`ul`,{className:`grid w-full max-w-72 gap-3`,children:[{symbol:`BTC`,src:Ei,value:12345678n,decimals:8},{symbol:`ETH`,src:xi,value:2250000000000000000n,decimals:18}].map(e=>O.jsxs(`li`,{className:`flex items-center justify-between gap-2`,children:[O.jsx(hr,{symbol:e.symbol,src:e.src,size:`sm`}),O.jsx(vr,{value:e.value,decimals:e.decimals})]},e.symbol))})},"./examples/AssetLabel.jsx":function(){return O.jsx(hr,{symbol:`USDC`,src:bi})},"./examples/AssetPair/01-Reverse-order.jsx":function(){let[e,t]=C.useState(!1),n=[{symbol:`BTC`,src:Ei},{symbol:`ETH`,src:xi}],[r,i]=e?n.reverse():n;return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsx(M,{first:r,second:i}),O.jsxs(`output`,{children:[r.symbol,` / `,i.symbol]}),O.jsx(k,{variant:`secondary`,onClick:()=>t(!e),children:`Reverse order`})]})},"./examples/AssetPair/02-Compact-market-list.jsx":function(){let e={symbol:`USDC`,src:bi};return O.jsx(`ul`,{className:`grid gap-3`,children:[{symbol:`DAI`,src:sa},{symbol:`ETH`,src:xi},{symbol:`LINK`,src:aa}].map(t=>O.jsxs(`li`,{className:`flex items-center gap-3`,children:[O.jsx(M,{first:t,second:e,size:`sm`}),t.symbol,` / `,e.symbol]},t.symbol))})},"./examples/AssetPair/03-Pair-with-one-icon.jsx":function(){return O.jsxs(`div`,{className:`flex items-center gap-3`,children:[O.jsx(M,{first:{symbol:`DEMO`},second:{symbol:`BTC`,src:Ei},size:`lg`}),`DEMO / BTC`]})},"./examples/AssetPair.jsx":function(){return O.jsx(M,{first:{symbol:`ETH`,src:xi},second:{symbol:`USDC`,src:bi},size:`lg`})},"./examples/Badge/01-Status-icons.jsx":function(){return O.jsxs(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[O.jsxs(Cn,{tone:`success`,children:[O.jsx(`svg`,{"aria-hidden":`true`,width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,children:O.jsx(`path`,{d:`m2 8 4 4 8-8`})}),`Verified`]}),O.jsxs(Cn,{tone:`warning`,children:[O.jsxs(`svg`,{"aria-hidden":`true`,width:`14`,height:`14`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,children:[O.jsx(`circle`,{cx:`8`,cy:`8`,r:`6.5`}),O.jsx(`path`,{d:`M8 4v4l3 2`})]}),`In review`]})]})},"./examples/Badge/02-Unread-count.jsx":function(){let[e,t]=C.useState(3);return O.jsxs(`div`,{className:`flex flex-wrap items-center justify-center gap-4`,children:[O.jsxs(`div`,{role:`status`,className:`flex items-center gap-2`,children:[`Unread`,O.jsx(Cn,{className:`rounded-full! tabular-nums`,children:e})]}),O.jsx(k,{variant:`secondary`,disabled:!e,onClick:()=>t(0),children:`Mark all as read`})]})},"./examples/Badge/03-Price-changes.jsx":function(){return O.jsxs(`dl`,{className:`grid w-full max-w-60 grid-cols-[1fr_auto] items-center gap-3`,children:[O.jsx(`dt`,{children:`ETH`}),O.jsx(`dd`,{children:O.jsx(Cn,{tone:`success`,className:`w-full tabular-nums`,children:`+2.41%`})}),O.jsx(`dt`,{children:`BTC`}),O.jsx(`dd`,{children:O.jsx(Cn,{tone:`error`,className:`w-full tabular-nums`,children:`−0.86%`})})]})},"./examples/Badge.jsx":function(){return O.jsxs(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[O.jsx(Cn,{children:`Draft`}),O.jsx(Cn,{tone:`warning`,children:`Pending`}),O.jsx(Cn,{tone:`success`,children:`Confirmed`}),O.jsx(Cn,{tone:`error`,children:`Failed`})]})},"./examples/Button/01-Button-sizes.jsx":function(){return O.jsxs(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:[O.jsx(k,{size:`sm`,children:`Small`}),O.jsx(k,{size:`md`,children:`Medium`}),O.jsx(k,{size:`lg`,children:`Large`}),O.jsx(k,{size:`xl`,children:`Extra large`})]})},"./examples/Button/02-Button-variants.jsx":function(){return O.jsxs(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[O.jsx(k,{variant:`primary`,children:`Primary`}),O.jsx(k,{variant:`secondary`,children:`Secondary`}),O.jsx(k,{variant:`ghost`,children:`Ghost`}),O.jsx(k,{variant:`accent`,children:`Accent`}),O.jsx(k,{variant:`danger`,children:`Danger`})]})},"./examples/Button/03-Buttons-with-icons.jsx":function(){let[e,t]=C.useState(2);return O.jsxs(`div`,{className:`flex flex-wrap items-center justify-center gap-2`,children:[O.jsxs(k,{variant:`secondary`,disabled:e===1,onClick:()=>t(e-1),children:[O.jsx(`svg`,{"aria-hidden":`true`,width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,children:O.jsx(`path`,{d:`M7 3 2 8l5 5M2 8h12`})}),`Back`]}),O.jsxs(`output`,{className:`text-sm tabular-nums`,children:[e,` / 3`]}),O.jsxs(k,{disabled:e===3,onClick:()=>t(e+1),children:[`Next`,O.jsx(`svg`,{"aria-hidden":`true`,width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,children:O.jsx(`path`,{d:`m9 3 5 5-5 5M2 8h12`})})]})]})},"./examples/Button/04-Busy-button.jsx":function(){let[e,t]=C.useState(!1);return C.useEffect(()=>{if(!e)return;let n=setTimeout(()=>t(!1),2e3);return()=>clearTimeout(n)},[e]),O.jsxs(k,{disabled:e,"aria-busy":e,onClick:()=>t(!0),children:[O.jsx(`svg`,{"aria-hidden":`true`,className:e?`motion-safe:animate-spin`:``,width:`16`,height:`16`,viewBox:`0 0 16 16`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,children:O.jsx(`path`,{d:`M14 8a6 6 0 1 1-2-4.5L14 5m0-4v4h-4`})}),e?`Refreshing…`:`Refresh`]})},"./examples/Button/05-Full-width-button.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`w-full max-w-sm`,children:[O.jsx(k,{size:`xl`,className:`w-full`,"aria-expanded":e,onClick:()=>t(!e),children:e?`Hide details`:`View details`}),e&&O.jsxs(`div`,{className:`mt-4 flex justify-between px-3 text-sm`,children:[O.jsx(`span`,{children:`Network`}),O.jsx(`strong`,{children:`Ethereum`})]})]})},"./examples/Button/06-Form-actions.jsx":function(){let[e,t]=C.useState(``);return O.jsxs(`form`,{className:`grid w-full max-w-xs gap-3`,onReset:()=>t(``),onSubmit:e=>{e.preventDefault(),t(new FormData(e.currentTarget).get(`name`))},children:[O.jsxs(`label`,{className:`grid gap-2 text-sm`,children:[`Account name`,O.jsx(wn,{name:`name`,required:!0,placeholder:`Main account`})]}),O.jsxs(`div`,{className:`flex justify-end gap-2`,children:[O.jsx(k,{type:`reset`,variant:`ghost`,children:`Reset`}),O.jsx(k,{type:`submit`,children:`Apply`})]}),O.jsx(`output`,{className:`wrap-anywhere text-sm`,children:e&&`Account: `+e})]})},"./examples/Button.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`flex flex-wrap gap-2`,children:[O.jsx(k,{disabled:e,onClick:()=>t(!0),children:e?`Saved`:`Save changes`}),O.jsx(k,{variant:`secondary`,disabled:!e,onClick:()=>t(!1),children:`Undo`})]})},"./examples/Card/01-Asset-allocation.jsx":function(){return O.jsxs(P,{className:`w-full max-w-sm`,children:[O.jsx(P.Header,{children:O.jsx(P.Title,{level:3,children:`Allocation`})}),O.jsxs(P.Body,{children:[O.jsxs(`div`,{"aria-hidden":`true`,className:`flex h-3 gap-1 overflow-hidden rounded-full`,children:[O.jsx(`span`,{className:`w-3/5 bg-indigo-400`}),O.jsx(`span`,{className:`w-2/5 bg-teal-400`})]}),O.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 tabular-nums`,children:[O.jsxs(`dt`,{children:[O.jsx(`span`,{className:`mr-2 inline-block size-2 rounded-full bg-indigo-400`}),`ETH`]}),O.jsx(`dd`,{children:`60%`}),O.jsxs(`dt`,{children:[O.jsx(`span`,{className:`mr-2 inline-block size-2 rounded-full bg-teal-400`}),`USDC`]}),O.jsx(`dd`,{children:`40%`})]})]})]})},"./examples/Card/02-Expandable-details.jsx":function(){return O.jsxs(P,{className:`w-full max-w-sm`,children:[O.jsxs(P.Body,{children:[O.jsx(P.Description,{children:`Total`}),O.jsx(`strong`,{className:`text-2xl`,children:`25.04 USDC`})]}),O.jsx(P.Body,{children:O.jsx(Tr,{summary:`Fee details`,children:O.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 text-sm tabular-nums`,children:[O.jsx(`dt`,{children:`Amount`}),O.jsx(`dd`,{children:`25.00 USDC`}),O.jsx(`dt`,{children:`Network fee`}),O.jsx(`dd`,{children:`0.04 USDC`})]})})})]})},"./examples/Card/03-Account-form.jsx":function(){let[e,t]=C.useState(`Main account`),[n,r]=C.useState(e),i=e!==n.trim();return O.jsx(`form`,{className:`w-full max-w-sm`,onSubmit:e=>{e.preventDefault(),n.trim()&&(t(n.trim()),r(n.trim()))},onReset:()=>r(e),children:O.jsxs(P,{children:[O.jsx(P.Header,{children:O.jsx(P.Title,{level:3,children:`Edit account`})}),O.jsx(P.Body,{children:O.jsxs(`label`,{className:`grid gap-2`,children:[`Account name`,O.jsx(wn,{required:!0,value:n,onChange:e=>r(e.target.value)})]})}),O.jsx(P.Footer,{children:O.jsxs(P.Actions,{children:[O.jsx(k,{type:`reset`,variant:`ghost`,disabled:n===e,children:`Cancel`}),O.jsx(k,{type:`submit`,disabled:!n.trim()||!i,children:i?`Save name`:`Saved`})]})})]})})},"./examples/Card/04-Header-actions.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(P,{className:`w-full max-w-sm`,children:[O.jsxs(P.Header,{children:[O.jsx(P.Title,{level:3,children:`Savings`}),O.jsx(P.Actions,{children:O.jsx(k,{size:`sm`,variant:`secondary`,onClick:()=>t(!e),children:e?`Show balance`:`Hide balance`})})]}),O.jsx(P.Body,{className:`text-2xl tabular-nums`,children:O.jsx(`output`,{children:e?`Hidden`:`825.00 USD`})})]})},"./examples/Card/05-Plain-surface.jsx":function(){return O.jsxs(P,{className:`grid w-full max-w-xs gap-1`,children:[O.jsx(`span`,{className:`text-sm text-[var(--sh-muted)]`,children:`Monthly limit`}),O.jsx(`strong`,{className:`text-2xl font-medium`,children:`1,000 USD`})]})},"./examples/Card.jsx":function(){return O.jsxs(P,{className:`w-full max-w-sm`,children:[O.jsxs(P.Header,{children:[O.jsx(P.Title,{children:`Balance`}),O.jsx(Cn,{tone:`success`,children:`Available`}),O.jsx(P.Description,{children:`Personal account`})]}),O.jsx(P.Body,{className:`text-2xl tabular-nums`,children:`1.25 ETH`}),O.jsx(P.Footer,{children:`Updated at 10:25 UTC`})]})},"./examples/Checkbox/01-Reset-a-review.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`grid gap-3`,children:[O.jsx(ai,{checked:e,onChange:e=>t(e.target.checked),children:`I reviewed the file`}),O.jsx(k,{disabled:!e,onClick:()=>t(!1),children:`Reset review`})]})},"./examples/Checkbox/02-Notification-channels.jsx":function(){return O.jsxs(`fieldset`,{className:`grid`,children:[O.jsx(`legend`,{children:`Send reminders by`}),O.jsx(ai,{name:`channel`,value:`email`,defaultChecked:!0,children:`Email`}),O.jsx(ai,{name:`channel`,value:`text`,children:`Text message`}),O.jsx(ai,{name:`channel`,value:`phone`,disabled:!0,children:`Phone call`})]})},"./examples/Checkbox/03-Select-all-folders.jsx":function(){let e=[`Inbox`,`Archive`],[t,n]=C.useState([]);return O.jsxs(`div`,{className:`grid`,children:[O.jsx(ai,{checked:t.length===e.length,onChange:t=>n(t.target.checked?e:[]),children:`All folders`}),O.jsx(`div`,{className:`grid pl-5`,children:e.map(e=>O.jsx(ai,{checked:t.includes(e),onChange:r=>n(r.target.checked?[...t,e]:t.filter(t=>t!==e)),children:e},e))})]})},"./examples/Checkbox.jsx":function(){return O.jsx(ai,{name:`updates`,children:`Email updates`})},"./examples/Chip/01-Combine-filters.jsx":function(){let[e,t]=C.useState([`Photos`]);return O.jsx(`div`,{className:`flex flex-wrap gap-2`,children:[`Photos`,`Videos`,`Audio`].map(n=>O.jsx(si,{pressed:e.includes(n),onPressedChange:r=>t(r?[...e,n]:e.filter(e=>e!==n)),children:n},n))})},"./examples/Chip/02-Show-open-tasks.jsx":function(){let[e,t]=C.useState(!0);return O.jsxs(`div`,{className:`grid gap-3`,children:[O.jsx(si,{pressed:e,onPressedChange:t,children:`Open only`}),O.jsxs(`ul`,{children:[O.jsx(`li`,{children:`Review draft`}),!e&&O.jsx(`li`,{children:O.jsx(`s`,{children:`Collect notes`})})]})]})},"./examples/Chip/03-Unavailable-filters.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`flex flex-wrap gap-2`,children:[O.jsx(si,{pressed:e,onPressedChange:t,children:`Online (5)`}),O.jsx(si,{disabled:!0,pressed:!1,onPressedChange:()=>{},children:`Away (0)`})]})},"./examples/Chip.jsx":function(){let[e,t]=C.useState(!1);return O.jsx(si,{pressed:e,onPressedChange:t,children:`Favorites`})},"./examples/CopyButton/01-Copy-editable-text.jsx":function(){let[e,t]=C.useState(`Weekly review`);return O.jsx(`div`,{className:`w-full max-w-80`,children:O.jsx(ti,{label:`Note`,value:e,onChange:e=>t(e.target.value),trailing:O.jsx(gr,{label:`Copy note`,value:e})})})},"./examples/CopyButton/02-Confirm-success.jsx":function(){let[e,t]=C.useState(!1),n=`REF-90281`;return O.jsxs(`div`,{className:`grid justify-items-center gap-2`,children:[O.jsxs(`div`,{className:`flex items-center`,children:[O.jsx(`code`,{children:n}),O.jsx(gr,{label:`Copy reference`,value:n,onCopy:()=>t(!0)})]}),O.jsx(`output`,{children:e?`Reference copied`:`Copy the reference for support`})]})},"./examples/CopyButton/03-Copy-a-list.jsx":function(){let e=[`Project plan`,`Team notes`,`Weekly report`];return O.jsxs(`div`,{children:[O.jsxs(`div`,{className:`flex items-center justify-between gap-3`,children:[O.jsx(`strong`,{children:`Documents`}),O.jsx(gr,{label:`Copy all titles`,value:e.join(`
`)})]}),O.jsx(`ul`,{children:e.map(e=>O.jsx(`li`,{children:e},e))})]})},"./examples/CopyButton.jsx":function(){let e=`TEAM-482`;return O.jsxs(`div`,{className:`flex items-center gap-1`,children:[O.jsx(`code`,{children:e}),O.jsx(gr,{value:e,label:`Copy invitation code`})]})},"./examples/Countdown/01-Restart-a-timer.jsx":function(){let[e,t]=C.useState(()=>Date.now()+15e3);return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsx(Sr,{until:e,expired:`Time is up`}),O.jsx(k,{onClick:()=>t(Date.now()+15e3),children:`Restart 15 seconds`})]})},"./examples/Countdown/02-Action-after-expiry.jsx":function(){let[e,t]=C.useState(()=>Date.now()-1e3);return O.jsx(Sr,{until:e,expired:O.jsx(k,{onClick:()=>t(Date.now()+1e4),children:`Request a new code`})})},"./examples/Countdown/03-Adjust-a-deadline.jsx":function(){let[e,t]=C.useState(()=>new Date(Date.now()+6e4));return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsxs(`span`,{children:[`Time left: `,O.jsx(Sr,{until:e,expired:`Session ended`})]}),O.jsx(k,{variant:`secondary`,onClick:()=>t(new Date(Math.max(Date.now(),e.getTime())+6e4)),children:`Add a minute`})]})},"./examples/Countdown.jsx":function(){let[e]=C.useState(()=>Date.now()+3e5);return O.jsx(Sr,{until:e})},"./examples/DataText/01-Aligned-values.jsx":function(){return O.jsxs(`dl`,{className:`grid w-full max-w-64 grid-cols-[1fr_auto] gap-3 text-sm`,children:[O.jsx(`dt`,{children:`Subtotal`}),O.jsx(`dd`,{className:`text-right`,children:O.jsx(sr,{children:`$184.00`})}),O.jsx(`dt`,{children:`Fee`}),O.jsx(`dd`,{className:`text-right`,children:O.jsx(sr,{children:`$0.25`})}),O.jsx(`dt`,{children:`Total`}),O.jsx(`dd`,{className:`text-right`,children:O.jsx(sr,{variant:`strong`,children:`$184.25`})})]})},"./examples/DataText/02-Metric-and-time.jsx":function(){return O.jsxs(`div`,{className:`grid justify-items-start gap-2`,children:[O.jsx(or,{variant:`caption`,muted:!0,children:`Daily volume`}),O.jsx(sr,{variant:`metric`,children:`$1,287,934.50`}),O.jsx(sr,{variant:`compact`,children:`As of 14:32 UTC`})]})},"./examples/DataText/03-Exact-amount.jsx":function(){return O.jsxs(sr,{variant:`amount`,children:[nr(123456789n,8),` BTC`]})},"./examples/DataText.jsx":function(){return O.jsx(sr,{children:`1,234.5678 USDC`})},"./examples/Dialog/01-Bottom-sheet.jsx":function(){let[e,t]=C.useState(!1),[n,r]=C.useState(`USD`);return O.jsxs(`div`,{className:`grid justify-items-center gap-2`,children:[O.jsxs(k,{onClick:()=>t(!0),children:[`Currency · `,n]}),O.jsx(`span`,{className:`text-center text-sm text-[var(--sh-muted)]`,children:`Below 800px, this opens as a bottom sheet.`}),O.jsx(cr,{title:`Display currency`,variant:`sheet`,open:e,onOpenChange:t,children:O.jsx(`div`,{className:`grid gap-2`,children:[`USD`,`EUR`,`JPY`].map(e=>O.jsx(k,{"aria-pressed":n===e,variant:n===e?`primary`:`secondary`,onClick:()=>{r(e),t(!1)},children:e},e))})})]})},"./examples/Dialog/02-Full-screen-form.jsx":function(){let[e,t]=C.useState(!1),[n,r]=C.useState(`Main account`);return O.jsxs(`div`,{className:`grid justify-items-center gap-2`,children:[O.jsxs(k,{onClick:()=>t(!0),children:[`Edit `,n]}),O.jsx(`span`,{className:`text-center text-sm text-[var(--sh-muted)]`,children:`Below 800px, this opens as a full-screen dialog.`}),O.jsx(cr,{title:`Edit account`,variant:`fullscreen`,open:e,onOpenChange:t,children:e&&O.jsxs(`form`,{className:`mx-auto grid max-w-sm gap-5`,onSubmit:e=>{e.preventDefault(),r(new FormData(e.currentTarget).get(`name`)),t(!1)},children:[O.jsxs(`label`,{className:`grid gap-2`,children:[`Name`,O.jsx(wn,{name:`name`,defaultValue:n,required:!0,maxLength:20})]}),O.jsx(k,{type:`submit`,children:`Save`})]})})]})},"./examples/Dialog/03-Confirm-a-reset.jsx":function(){let[e,t]=C.useState(3),[n,r]=C.useState(!1);return O.jsxs(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[O.jsxs(k,{onClick:()=>t(e+1),children:[`Add one · `,e]}),O.jsx(k,{variant:`secondary`,disabled:!e,onClick:()=>r(!0),children:`Reset`}),O.jsxs(cr,{open:n,onOpenChange:r,title:`Reset the count?`,children:[O.jsx(cr.Body,{children:`The count will return to zero.`}),O.jsxs(cr.Footer,{children:[O.jsx(k,{variant:`ghost`,onClick:()=>r(!1),children:`Cancel`}),O.jsx(k,{onClick:()=>{t(0),r(!1)},children:`Confirm`})]})]})]})},"./examples/Dialog.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(O.Fragment,{children:[O.jsx(k,{onClick:()=>t(!0),children:`View details`}),O.jsx(cr,{title:`Account details`,open:e,onOpenChange:t,children:O.jsxs(`div`,{className:`flex justify-between gap-4`,children:[O.jsx(`span`,{children:`Network`}),O.jsx(`strong`,{children:`Ethereum`})]})})]})},"./examples/Disclosure/01-Open-by-default.jsx":function(){return O.jsx(Tr,{open:!0,summary:`Receipt details`,className:`max-w-sm`,children:O.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-2 tabular-nums`,children:[O.jsx(`dt`,{children:`Amount`}),O.jsx(`dd`,{children:`50 USD`}),O.jsx(`dt`,{children:`Fee`}),O.jsx(`dd`,{children:`1 USD`})]})})},"./examples/Disclosure/02-Accordion.jsx":function(){let e=C.useId();return O.jsxs(`div`,{className:`w-full max-w-sm divide-y divide-[var(--sh-edge)]`,children:[O.jsx(Tr,{name:e,summary:`What is a symbol?`,children:`A short label for an asset, such as ETH.`}),O.jsx(Tr,{name:e,summary:`What is an address?`,children:`An identifier for a destination on a network.`})]})},"./examples/Disclosure/03-Summary-with-status.jsx":function(){return O.jsx(Tr,{className:`max-w-sm`,summary:O.jsxs(`span`,{className:`flex flex-wrap items-center gap-2`,children:[`Export `,O.jsx(Cn,{tone:`success`,children:`Ready`})]}),children:`The file contains 32 rows in CSV format.`})},"./examples/Disclosure.jsx":function(){return O.jsx(Tr,{summary:`What is a base unit?`,className:`max-w-sm`,children:`A base unit is the smallest amount of an asset. One bitcoin contains 100 million satoshis.`})},"./examples/Dropdown/01-Disabled-actions.jsx":function(){let[e,t]=C.useState(!1);return O.jsx(fr,{trigger:e?`Pinned`:`Unpinned`,items:[{label:`Pin`,disabled:e,onSelect:()=>t(!0)},{label:`Unpin`,disabled:!e,onSelect:()=>t(!1)},{label:`Toggle pin`,onSelect:()=>t(!e)}]})},"./examples/Dropdown/02-Sort-a-list.jsx":function(){let[e,t]=C.useState([`Solana`,`Bitcoin`,`Ethereum`]);return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsx(fr,{trigger:`Sort by name`,items:[{label:`Ascending`,onSelect:()=>t([...e].sort())},{label:`Descending`,onSelect:()=>t([...e].sort().reverse())}]}),O.jsx(`output`,{className:`text-sm`,children:e.join(` · `)})]})},"./examples/Dropdown/03-Icon-trigger.jsx":function(){let[e,t]=C.useState(`text-base`);return O.jsxs(`div`,{className:`flex items-center gap-4`,children:[O.jsx(`span`,{className:e,children:`Balance`}),O.jsx(fr,{trigger:O.jsxs(O.Fragment,{children:[O.jsx(`span`,{className:`sr-only`,children:`Text size`}),O.jsx(`span`,{"aria-hidden":`true`,children:`•••`})]}),items:[{label:`Small`,onSelect:()=>t(`text-sm`)},{label:`Default`,onSelect:()=>t(`text-base`)},{label:`Large`,onSelect:()=>t(`text-xl`)}]})]})},"./examples/Dropdown.jsx":function(){let[e,t]=C.useState(1);return O.jsxs(`div`,{className:`flex items-center gap-3`,children:[O.jsxs(`output`,{children:[`Count: `,e]}),O.jsx(fr,{trigger:`Actions`,items:[{label:`Add one`,onSelect:()=>t(e+1)},{label:`Double`,onSelect:()=>t(e*2)},{label:`Reset`,onSelect:()=>t(0)}]})]})},"./examples/ExternalLink/01-Inline-reference.jsx":function(){return O.jsxs(`p`,{className:`max-w-xs text-[var(--sh-muted)]`,children:[`Learn how to store large integers in the`,` `,O.jsx(Er,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt`,children:`BigInt reference`}),`.`]})},"./examples/ExternalLink/02-Optional-destination.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`grid justify-items-start gap-3`,children:[O.jsxs(`label`,{className:`flex items-center gap-2`,children:[O.jsx(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),`URL available`]}),O.jsx(Er,{href:e?`https://ethereum.org/`:null,children:`Ethereum`})]})},"./examples/ExternalLink/03-Short-address.jsx":function(){let e=`0x0000000000000000000000000000000000000000`;return O.jsx(Er,{className:`font-mono`,href:`https://etherscan.io/address/`+e,children:A(e)})},"./examples/ExternalLink.jsx":function(){return O.jsx(Er,{href:`https://react.dev/`,children:`React documentation`})},"./examples/Field/01-Address-prefix.jsx":function(){return O.jsx(`div`,{className:`w-full max-w-80`,children:O.jsx(ti,{label:`Website`,leading:`https://`,placeholder:`example.com`,inputMode:`url`,hint:`Enter the domain without the protocol.`})})},"./examples/Field/02-Use-a-preset.jsx":function(){let[e,t]=C.useState(``);return O.jsx(`div`,{className:`w-full max-w-80`,children:O.jsx(ti,{label:`Folder name`,value:e,onChange:e=>t(e.target.value),trailing:O.jsx(k,{size:`sm`,onClick:()=>t(`Archive`),children:`Use Archive`})})})},"./examples/Field/03-Validate-a-code.jsx":function(){let[e,t]=C.useState(`A2`);return O.jsx(`div`,{className:`w-full max-w-80`,children:O.jsx(ti,{label:`Team code`,value:e,onChange:e=>t(e.target.value),hint:`Use three capital letters.`,error:/^[A-Z]{3}$/.test(e)?void 0:`Enter a code such as ABC.`})})},"./examples/Field.jsx":function(){return O.jsx(`div`,{className:`w-full max-w-80`,children:O.jsx(ti,{label:`Display name`,hint:`This name appears on your profile.`,placeholder:`Your name`,autoComplete:`nickname`})})},"./examples/FormattedNumber/01-Fractional-units.jsx":function(){return O.jsx(vr,{value:1000000000000000001n,decimals:18,suffix:` ETH`})},"./examples/FormattedNumber/02-Signed-changes.jsx":function(){return O.jsx(`ul`,{className:`grid gap-2 text-right`,children:[125n,-72n,0n].map(e=>O.jsx(`li`,{children:O.jsx(vr,{value:e,decimals:2,prefix:e>0n?`+`:``,suffix:`%`})},String(e)))})},"./examples/FormattedNumber/03-Missing-and-pending-values.jsx":function(){return O.jsxs(`dl`,{className:`grid grid-cols-2 items-center gap-3`,children:[O.jsx(`dt`,{children:`Pending`}),O.jsx(`dd`,{children:O.jsx(vr,{value:void 0,loading:!0})}),O.jsx(`dt`,{children:`Unavailable`}),O.jsx(`dd`,{children:O.jsx(vr,{value:null,prefix:`$`})}),O.jsx(`dt`,{children:`Zero`}),O.jsx(`dd`,{children:O.jsx(vr,{value:0n,prefix:`$`})})]})},"./examples/FormattedNumber/04-Change-the-unit.jsx":function(){let[e,t]=C.useState(`BTC`);return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsx(vr,{value:12500000n,decimals:e===`BTC`?8:0,suffix:` `+e}),O.jsx(En,{label:`Unit`,value:e,onChange:t,options:[{label:`BTC`,value:`BTC`},{label:`sats`,value:`sats`}]})]})},"./examples/FormattedNumber.jsx":function(){return O.jsx(vr,{value:123456n,decimals:2,prefix:`$`})},"./examples/Heading/01-Visual-scale.jsx":function(){return O.jsxs(`div`,{className:`grid gap-5`,children:[O.jsx(ar,{size:`lg`,children:`Overview`}),O.jsx(ar,{size:`md`,children:`Overview`}),O.jsx(ar,{size:`sm`,children:`Overview`})]})},"./examples/Heading/02-Card-title.jsx":function(){return O.jsxs(P,{className:`grid w-full max-w-sm gap-3`,children:[O.jsx(ar,{size:`title`,children:`Notifications`}),O.jsx(or,{as:`p`,muted:!0,children:`Choose which updates you want to receive.`})]})},"./examples/Heading/03-Document-outline.jsx":function(){return O.jsxs(`div`,{className:`grid w-full max-w-sm gap-3`,children:[O.jsx(ar,{level:2,size:`lg`,children:`Security`}),O.jsx(ar,{level:3,size:`sm`,children:`Active sessions`}),O.jsx(or,{as:`p`,muted:!0,children:`Review the devices that have access to your account.`})]})},"./examples/Heading.jsx":function(){return O.jsx(ar,{children:`Recent activity`})},"./examples/IconButton/01-Icon-button-sizes.jsx":function(){return O.jsx(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:[`sm`,`md`,`lg`,`xl`].map(e=>O.jsx(Sn,{size:e,"aria-label":`Add (${e})`,children:O.jsx(`svg`,{"aria-hidden":`true`,width:`1.5em`,height:`1.5em`,viewBox:`0 0 20 20`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,children:O.jsx(`path`,{d:`M10 3v14M3 10h14`})})},e))})},"./examples/IconButton/02-Icon-button-variants.jsx":function(){return O.jsx(`div`,{className:`flex flex-wrap items-center justify-center gap-3`,children:[`primary`,`secondary`,`ghost`].map(e=>O.jsx(Sn,{variant:e,"aria-label":`Search (${e})`,children:O.jsxs(`svg`,{"aria-hidden":`true`,width:`20`,height:`20`,viewBox:`0 0 20 20`,stroke:`currentColor`,strokeWidth:`1.6`,fill:`none`,children:[O.jsx(`circle`,{cx:`8.5`,cy:`8.5`,r:`6`}),O.jsx(`path`,{d:`m13 13 5 5`})]})},e))})},"./examples/IconButton/03-Quantity-stepper.jsx":function(){let[e,t]=C.useState(1);return O.jsxs(`div`,{role:`group`,"aria-label":`Quantity`,className:`flex items-center gap-4`,children:[O.jsx(Sn,{variant:`secondary`,"aria-label":`Decrease quantity`,disabled:e===0,onClick:()=>t(e-1),children:O.jsx(`span`,{"aria-hidden":`true`,className:`text-xl`,children:`−`})}),O.jsx(`output`,{className:`min-w-8 text-center text-xl tabular-nums`,children:e}),O.jsx(Sn,{"aria-label":`Increase quantity`,disabled:e===10,onClick:()=>t(e+1),children:O.jsx(`span`,{"aria-hidden":`true`,className:`text-xl`,children:`+`})})]})},"./examples/IconButton/04-Hide-a-balance.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`flex items-center gap-3`,children:[O.jsx(`span`,{className:`text-xl font-semibold tabular-nums`,children:e?`••••••`:`1.25 ETH`}),O.jsx(Sn,{variant:`ghost`,"aria-label":e?`Show balance`:`Hide balance`,onClick:()=>t(!e),children:O.jsxs(`svg`,{"aria-hidden":`true`,width:`20`,height:`20`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:`1.6`,fill:`none`,children:[O.jsx(`path`,{d:`M2 12Q12 -2 22 12Q12 26 2 12Z`}),O.jsx(`circle`,{cx:`12`,cy:`12`,r:`3`}),e&&O.jsx(`path`,{d:`M3 3l18 18`})]})})]})},"./examples/IconButton/05-Clear-a-search.jsx":function(){let[e,t]=C.useState(`Ethereum`),n=C.useRef(null);return O.jsxs(`div`,{className:`flex w-full max-w-xs items-center gap-2`,children:[O.jsx(wn,{ref:n,className:`min-w-0 flex-1`,"aria-label":`Search assets`,placeholder:`Search assets`,value:e,onChange:e=>t(e.target.value)}),O.jsx(Sn,{"aria-label":`Clear search`,variant:`secondary`,disabled:!e,onClick:()=>{t(``),n.current.focus()},children:O.jsx(`svg`,{"aria-hidden":`true`,width:`18`,height:`18`,viewBox:`0 0 18 18`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`,children:O.jsx(`path`,{d:`m4 4 10 10M4 14 14 4`})})})]})},"./examples/IconButton.jsx":function(){let[e,t]=C.useState(!1);return O.jsx(Sn,{"aria-label":`Favorite`,"aria-pressed":e,variant:e?`primary`:`secondary`,onClick:()=>t(!e),children:O.jsx(`svg`,{"aria-hidden":`true`,width:`20`,height:`20`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinejoin:`round`,fill:e?`currentColor`:`none`,children:O.jsx(`path`,{d:`M12 2 15 9 22 9 16.5 14 18 21 12 17 6 21 7.5 14 2 9 9 9Z`})})})},"./examples/IconStack/01-Compact-header.jsx":function(){return O.jsxs(`div`,{className:`flex items-center gap-2.5`,children:[O.jsxs(mr,{variant:`header`,children:[O.jsx(`img`,{src:ea,alt:``}),O.jsx(`img`,{src:bi,alt:``})]}),O.jsxs(`div`,{children:[O.jsx(`div`,{className:`text-lg font-medium leading-[1.3]`,children:`SOL/USDC`}),O.jsx(`div`,{className:`text-xs text-[var(--sh-muted)]`,children:`0.05% fee`})]})]})},"./examples/IconStack/02-Feature-heading.jsx":function(){return O.jsxs(`div`,{className:`flex flex-wrap items-center gap-3`,children:[O.jsxs(mr,{variant:`feature`,children:[O.jsx(`img`,{src:xi,alt:``}),O.jsx(`img`,{src:Ei,alt:``})]}),O.jsxs(`div`,{className:`grid justify-items-start gap-1`,children:[O.jsx(ar,{level:3,children:`ETH / BTC`}),O.jsx(Cn,{children:`0.30%`})]})]})},"./examples/IconStack/03-Inline-icons.jsx":function(){return O.jsxs(mr,{variant:`inline`,children:[O.jsx(pr,{symbol:`ETH`,src:xi}),O.jsx(pr,{symbol:`BTC`,src:Ei}),O.jsx(pr,{symbol:`DAI`})]})},"./examples/IconStack.jsx":function(){return O.jsxs(j,{label:`Markets`,className:`min-w-48`,children:[O.jsx(`thead`,{children:O.jsx(`tr`,{children:O.jsx(`th`,{scope:`col`,children:`Market`})})}),O.jsx(`tbody`,{children:O.jsx(`tr`,{children:O.jsx(`td`,{className:`py-3`,children:O.jsxs(`div`,{className:`flex min-h-11 items-center gap-2 min-[800px]:gap-3`,children:[O.jsxs(mr,{children:[O.jsx(`img`,{src:xi,alt:``}),O.jsx(`img`,{src:bi,alt:``})]}),O.jsxs(`div`,{className:`grid gap-1`,children:[O.jsx(`span`,{className:`text-sm font-medium`,children:`ETH / USDCx`}),O.jsx(`span`,{className:`text-xs leading-[18px] text-[var(--sh-muted)]`,children:`0.05%`})]})]})})})})]})},"./examples/Input/01-Search-with-live-results.jsx":function(){let[e,t]=C.useState(``),n=[`Bitcoin`,`Ethereum`,`Solana`].filter(t=>t.toLowerCase().includes(e.trim().toLowerCase()));return O.jsxs(`div`,{className:`grid w-full max-w-80 gap-3`,children:[O.jsx(wn,{type:`search`,"aria-label":`Search assets`,placeholder:`Search assets`,value:e,onChange:e=>t(e.target.value)}),O.jsxs(`div`,{role:`status`,className:`flex flex-wrap gap-3 px-2 text-sm text-[var(--sh-muted)]`,children:[n.map(e=>O.jsx(`span`,{children:e},e)),!n.length&&`No matches`]})]})},"./examples/Input/02-Character-counter.jsx":function(){let[e,t]=C.useState(`Monthly transfer`),n=C.useId();return O.jsxs(`div`,{className:`grid w-full max-w-80 gap-2`,children:[O.jsxs(`label`,{className:`grid gap-2`,children:[`Note`,O.jsx(wn,{value:e,maxLength:40,"aria-describedby":n,onChange:e=>t(e.target.value)})]}),O.jsxs(`span`,{id:n,className:`text-right text-xs tabular-nums text-[var(--sh-muted)]`,children:[e.length,` / `,40]})]})},"./examples/Input/03-Inline-validation.jsx":function(){let[e,t]=C.useState(`128`),n=C.useId(),r=!/^[0-9]{6}$/.test(e);return O.jsxs(`div`,{className:`grid w-full max-w-80 gap-2`,children:[O.jsxs(`label`,{className:`grid gap-2`,children:[`Verification code`,O.jsx(wn,{inputMode:`numeric`,autoComplete:`one-time-code`,value:e,"aria-invalid":r,"aria-describedby":n,onChange:e=>t(e.target.value)})]}),O.jsx(`span`,{role:`status`,id:n,className:r?`text-[var(--sh-error)]`:`text-[var(--sh-success)]`,children:r?`Enter six digits.`:`All six digits entered.`})]})},"./examples/Input/04-Show-or-hide-text.jsx":function(){let[e,t]=C.useState(!1),n=C.useId();return O.jsxs(`div`,{className:`grid w-full max-w-80 gap-2`,children:[O.jsx(`label`,{htmlFor:n,children:`Access code`}),O.jsxs(`div`,{className:`flex gap-2`,children:[O.jsx(wn,{id:n,type:e?`text`:`password`,className:`min-w-0`,defaultValue:`sample-code`,autoComplete:`off`}),O.jsx(k,{variant:`secondary`,"aria-controls":n,onClick:()=>t(!e),children:e?`Hide`:`Show`})]})]})},"./examples/Input/05-Read-only-and-disabled.jsx":function(){return O.jsxs(`div`,{className:`grid w-full max-w-80 gap-4`,children:[O.jsxs(`label`,{className:`grid gap-2`,children:[`Reference (read only)`,O.jsx(wn,{readOnly:!0,value:`TX-48291`,onFocus:e=>e.target.select()})]}),O.jsxs(`label`,{className:`grid gap-2 text-[var(--sh-muted)]`,children:[`Memo (disabled)`,O.jsx(wn,{disabled:!0,placeholder:`Unavailable`})]})]})},"./examples/Input.jsx":function(){return O.jsxs(`label`,{className:`grid w-full max-w-80 gap-2`,children:[`Account name`,O.jsx(wn,{placeholder:`Main account`,autoComplete:`off`})]})},"./examples/ListRow/01-Status-list.jsx":function(){return O.jsxs(`ul`,{className:`w-full max-w-80`,children:[O.jsx(`li`,{children:O.jsx(Cr,{description:`Weekly report`,trailing:O.jsx(Cn,{tone:`success`,children:`Ready`}),children:`March`})}),O.jsx(`li`,{children:O.jsx(Cr,{description:`Weekly report`,trailing:O.jsx(Cn,{tone:`warning`,children:`Draft`}),children:`April`})})]})},"./examples/ListRow/02-Preference-control.jsx":function(){let[e,t]=C.useState(!1);return O.jsx(`div`,{className:`w-full max-w-80`,children:O.jsx(Cr,{description:e?`Every Monday`:`Off`,trailing:O.jsx(oi,{checked:e,onChange:e=>t(e.target.checked),children:O.jsx(`span`,{className:`sr-only`,children:`Weekly digest`})}),children:`Weekly digest`})})},"./examples/ListRow/03-Expandable-details.jsx":function(){let[e,t]=C.useState(!1);return O.jsx(`div`,{className:`w-full max-w-80`,children:O.jsx(Cr,{description:e?`PNG image, 1280 × 720`:`PNG image`,trailing:O.jsx(k,{size:`sm`,variant:`secondary`,"aria-expanded":e,onClick:()=>t(!e),children:e?`Hide`:`Details`}),children:`Cover`})})},"./examples/ListRow.jsx":function(){return O.jsx(`div`,{className:`w-full max-w-80`,children:O.jsx(Cr,{description:`Ethereum`,leading:O.jsx(pr,{symbol:`ETH`,src:xi}),trailing:O.jsx(vr,{value:125n,decimals:2}),children:`ETH`})})},"./examples/NonIdealState/01-No-search-results.jsx":function(){let[e,t]=C.useState(`Gold`),n=[`Bitcoin`,`Ethereum`].filter(t=>t.toLowerCase().includes(e.toLowerCase()));return O.jsxs(`div`,{className:`grid w-full max-w-xs gap-2`,children:[O.jsx(wn,{type:`search`,"aria-label":`Search`,value:e,onChange:e=>t(e.target.value)}),n.length?O.jsx(`output`,{children:n.join(`, `)}):O.jsx(ui,{variant:`compact`,title:`No matches`,action:O.jsx(k,{size:`md`,onClick:()=>t(``),children:`Clear search`}),description:`Try another name.`})]})},"./examples/NonIdealState/02-First-item.jsx":function(){let[e,t]=C.useState(!1);return e?O.jsxs(`div`,{className:`flex items-center gap-3`,children:[`My list`,O.jsx(k,{variant:`ghost`,onClick:()=>t(!1),children:`Remove`})]}):O.jsx(ui,{variant:`compact`,title:`No lists`,action:O.jsx(k,{onClick:()=>t(!0),children:`Create a list`}),description:`Organize your favorite assets.`})},"./examples/NonIdealState/03-Decorative-icon.jsx":function(){return O.jsx(ui,{variant:`compact`,title:`No bookmarks`,icon:O.jsx(`svg`,{width:`32`,height:`32`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinejoin:`round`,children:O.jsx(`path`,{d:`M6 3h12v18l-6-4-6 4z`})}),description:`Bookmark a page to find it here.`})},"./examples/NonIdealState/04-Access-required.jsx":function(){let[e,t]=C.useState(!1);return O.jsx(ui,{icon:O.jsx(St,{strokeWidth:1.5}),title:e?`Access requested`:`Access required`,description:e?`You will receive a reply by email.`:`Ask the owner for permission to view this report.`,action:e?null:O.jsx(k,{onClick:()=>t(!0),children:`Request access`})})},"./examples/NonIdealState/05-Retry-a-request.jsx":function(){let[e,t]=C.useState(!0);return e?O.jsx(ui,{icon:O.jsx(mt,{strokeWidth:1.5}),role:`alert`,title:`Report unavailable`,description:`We could not load the report. Try again.`,action:O.jsx(k,{onClick:()=>t(!1),children:`Try again`})}):O.jsx(`output`,{children:`Report loaded`})},"./examples/NonIdealState/06-Page-not-found.jsx":function(){return O.jsx(ui,{variant:`card`,label:`404`,title:`Page not found`,description:`The page may have moved or the address may be incorrect.`,action:O.jsx(`a`,{className:`underline underline-offset-4`,href:`./`,children:`Return home`})})},"./examples/NonIdealState/07-Check-in-progress.jsx":function(){return O.jsx(ui,{variant:`card`,label:`Permissions`,title:`Checking access`,description:`Please wait while we verify your account.`,action:O.jsx(di,{label:`Checking access`})})},"./examples/NonIdealState/08-No-data-for-a-period.jsx":function(){let[e,t]=C.useState(!1);return e?O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsx(`output`,{children:`12 reports`}),O.jsx(k,{variant:`secondary`,onClick:()=>t(!1),children:`This week`})]}):O.jsx(ui,{icon:O.jsx(ge,{strokeWidth:1.5}),title:`No reports this week`,action:O.jsx(k,{variant:`secondary`,onClick:()=>t(!0),children:`View all dates`})})},"./examples/NonIdealState.jsx":function(){return O.jsx(`div`,{className:`w-full rounded-3xl bg-[var(--sh-panel)]`,children:O.jsx(ui,{icon:O.jsx(mn,{strokeWidth:1.5}),title:`Scores are unavailable.`,description:`Configure a season and policy, then wait for the worker refresh.`})})},"./examples/NumericInput/01-Whole-numbers.jsx":function(){let[e,t]=C.useState(`3`);return O.jsxs(`label`,{className:`grid w-full max-w-80 gap-2`,children:[`Guest count`,O.jsx(ii,{precision:0,value:e,onValueChange:t})]})},"./examples/NumericInput/02-High-precision.jsx":function(){let[e,t]=C.useState(`0.000000000000000001`);return O.jsxs(`label`,{className:`grid w-full max-w-80 gap-2`,children:[`Measurement`,O.jsx(ii,{precision:18,value:e,onValueChange:t})]})},"./examples/NumericInput/03-Percentage-limit.jsx":function(){let[e,t]=C.useState(`120`),n=Number(e)>100;return O.jsxs(`div`,{className:`grid w-full max-w-80 gap-2`,children:[O.jsxs(`label`,{children:[`Discount (%)`,O.jsx(ii,{precision:1,value:e,onValueChange:t,"aria-invalid":n,"aria-describedby":n?`discount-error`:void 0})]}),n&&O.jsx(`span`,{id:`discount-error`,role:`alert`,children:`Use 100 or less.`})]})},"./examples/NumericInput.jsx":function(){let[e,t]=C.useState(`12.50`);return O.jsxs(`label`,{className:`grid w-full max-w-80 gap-2`,children:[`Price`,O.jsx(ii,{precision:2,value:e,onValueChange:t})]})},"./examples/PageHeader/01-Add-an-item.jsx":function(){let[e,t]=C.useState(2);return O.jsx(`div`,{className:`w-full`,children:O.jsx(N,{title:`Notes`,description:e+` notes`,actions:O.jsx(k,{onClick:()=>t(e+1),children:`Add note`})})})},"./examples/PageHeader/02-Filter-by-status.jsx":function(){let[e,t]=C.useState(!1);return O.jsx(`div`,{className:`w-full`,children:O.jsx(N,{title:`Projects`,description:e?`Active projects`:`All projects`,actions:O.jsx(si,{pressed:e,onPressedChange:t,children:`Active only`})})})},"./examples/PageHeader/03-View-options.jsx":function(){let[e,t]=C.useState(`list`);return O.jsx(`div`,{className:`w-full`,children:O.jsx(N,{title:`Files`,description:e===`list`?`List view`:`Grid view`,actions:O.jsx(En,{label:`File view`,options:[{value:`list`,label:`List`},{value:`grid`,label:`Grid`}],value:e,onChange:t})})})},"./examples/PageHeader.jsx":function(){return O.jsx(`div`,{className:`w-full`,children:O.jsx(N,{title:`Overview`,description:`Recent activity across your projects.`})})},"./examples/Pagination/01-Table-pages.jsx":function(){let[e,t]=C.useState(1),n=(e-1)*2;return O.jsxs(`div`,{className:`grid w-full min-w-0 gap-3`,children:[O.jsxs(j,{label:`Assets`,children:[O.jsx(`thead`,{children:O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`col`,children:`#`}),O.jsx(`th`,{scope:`col`,children:`Asset`})]})}),O.jsx(`tbody`,{children:ca.slice(n,n+2).map((e,t)=>O.jsxs(`tr`,{children:[O.jsx(`td`,{children:n+t+1}),O.jsx(`th`,{scope:`row`,children:e})]},e))})]}),O.jsx(ir,{label:`Asset pages`,page:e,pageCount:Math.ceil(ca.length/2),onPageChange:t})]})},"./examples/Pagination/02-Rows-per-page.jsx":function(){let[e,t]=C.useState(1),[n,r]=C.useState(10);return O.jsxs(`div`,{className:`grid w-full max-w-sm gap-3`,children:[O.jsxs(`label`,{className:`flex items-center gap-2`,children:[`Rows per page`,O.jsx(`select`,{className:`rounded-xl bg-[var(--sh-fill)] p-2`,value:n,onChange:e=>{r(Number(e.target.value)),t(1)},children:[10,25,50].map(e=>O.jsx(`option`,{children:e},e))})]}),O.jsxs(`output`,{className:`tabular-nums`,children:[(e-1)*n+1,`–`,Math.min(e*n,42),` of `,42,` rows`]}),O.jsx(ir,{page:e,pageCount:Math.ceil(42/n),onPageChange:t})]})},"./examples/Pagination/03-Disabled-navigation.jsx":function(){let[e,t]=C.useState(3),[n,r]=C.useState(!0);return O.jsxs(`div`,{className:`grid w-full max-w-sm gap-3`,children:[O.jsxs(`label`,{className:`flex items-center gap-2`,children:[O.jsx(`input`,{type:`checkbox`,checked:n,onChange:e=>r(e.target.checked)}),`Lock current page`]}),O.jsx(ir,{page:e,pageCount:5,disabled:n,onPageChange:t})]})},"./examples/Pagination/04-Cursor-navigation.jsx":function(){let[e,t]=C.useState([`start`]),n=la[e.at(-1)];return O.jsxs(`div`,{className:`grid w-full max-w-xs gap-3`,children:[O.jsx(`strong`,{children:n.name}),O.jsx(ir,{page:e.length,hasNext:n.next!==null,onPageChange:r=>t(r<e.length?e.slice(0,r):[...e,n.next])})]})},"./examples/Pagination.jsx":function(){let[e,t]=C.useState(2);return O.jsx(ir,{page:e,pageCount:8,onPageChange:t})},"./examples/Popover/01-Display-preferences.jsx":function(){let[e,t]=C.useState(!1);return O.jsx(dr,{trigger:e?`1.234567 BTC`:`1.23 BTC`,children:O.jsxs(`label`,{className:`flex items-center gap-2`,children:[O.jsx(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),`Show all decimals`]})})},"./examples/Popover/02-Edit-a-label.jsx":function(){let[e,t]=C.useState(`Savings`);return O.jsx(dr,{trigger:e||`Add label`,children:O.jsxs(`label`,{className:`grid gap-2`,children:[`Account label`,O.jsx(wn,{value:e,maxLength:18,onChange:e=>t(e.target.value)})]})})},"./examples/Popover/03-Keyboard-shortcuts.jsx":function(){return O.jsx(dr,{trigger:`Keyboard shortcuts`,children:O.jsxs(`dl`,{className:`grid grid-cols-[1fr_auto] gap-3 text-sm`,children:[O.jsx(`dt`,{children:`Next control`}),O.jsx(`dd`,{children:O.jsx(`kbd`,{children:`Tab`})}),O.jsx(`dt`,{children:`Activate`}),O.jsx(`dd`,{children:O.jsx(`kbd`,{children:`Enter`})}),O.jsx(`dt`,{children:`Close panel`}),O.jsx(`dd`,{children:O.jsx(`kbd`,{children:`Esc`})})]})})},"./examples/Popover.jsx":function(){return O.jsxs(dr,{trigger:`View breakdown`,children:[O.jsxs(`div`,{className:`flex justify-between gap-3`,children:[O.jsx(`span`,{children:`Subtotal`}),O.jsx(`strong`,{children:`$24.00`})]}),O.jsxs(`div`,{className:`flex justify-between gap-3`,children:[O.jsx(`span`,{children:`Fee`}),O.jsx(`strong`,{children:`$0.12`})]})]})},"./examples/Progress/01-Progress-ring.jsx":function(){return O.jsxs(`div`,{className:`flex items-center gap-3`,children:[O.jsx(fi,{label:`Storage used`,value:3,max:4,variant:`ring`}),O.jsx(`span`,{children:`3 of 4 GB used`})]})},"./examples/Progress/02-Unknown-duration.jsx":function(){return O.jsxs(`div`,{className:`grid w-full max-w-xs gap-3`,children:[O.jsx(`span`,{children:`Preparing files…`}),O.jsx(fi,{label:`File preparation`})]})},"./examples/Progress/03-Task-count.jsx":function(){let[e,t]=C.useState(1);return O.jsxs(`div`,{className:`grid w-full max-w-xs gap-3`,children:[O.jsxs(`output`,{children:[e,` of 5 tasks complete`]}),O.jsx(fi,{label:`Tasks`,value:e,max:5}),O.jsx(k,{onClick:()=>t(e===5?0:e+1),children:e===5?`Reset`:`Finish next task`})]})},"./examples/Progress.jsx":function(){let[e,t]=C.useState(65);return O.jsxs(`div`,{className:`grid w-full max-w-xs gap-3`,children:[O.jsxs(`output`,{children:[`Upload · `,e,`%`]}),O.jsx(fi,{label:`Upload`,value:e}),O.jsx(`input`,{type:`range`,"aria-label":`Upload percentage`,value:e,onChange:e=>t(e.target.valueAsNumber)})]})},"./examples/RadioGroup/00-Chart-time-range.jsx":function(){let[e,t]=C.useState(`1M`);return O.jsx(`div`,{className:`max-w-full overflow-x-auto p-2`,children:O.jsx(`div`,{className:`w-max`,children:O.jsx(En,{label:`Chart time range`,options:[`1H`,`1D`,`1W`,`1M`,`1Y`,`All`].map(e=>({value:e,label:e})),value:e,onChange:t})})})},"./examples/RadioGroup/01-Unit-switcher.jsx":function(){let[e,t]=C.useState(`BTC`);return O.jsxs(`div`,{className:`grid justify-items-center gap-4`,children:[O.jsxs(`output`,{className:`text-2xl font-medium tabular-nums`,children:[nr(12500000n,e===`BTC`?8:0),` `,e]}),O.jsx(En,{label:`Display unit`,value:e,onChange:t,options:[{value:`BTC`,label:`BTC`},{value:`sats`,label:`sats`}]})]})},"./examples/RadioGroup/02-Disabled-option.jsx":function(){let[e,t]=C.useState(`csv`);return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsx(En,{label:`Export format`,value:e,onChange:t,options:[{value:`csv`,label:`CSV`},{value:`json`,label:`JSON`},{value:`pdf`,label:`PDF`,disabled:!0}]}),O.jsx(`small`,{className:`text-[var(--sh-muted)]`,children:`PDF export is unavailable.`})]})},"./examples/RadioGroup/03-Disabled-group.jsx":function(){let[e,t]=C.useState(!0),[n,r]=C.useState(`daily`);return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsxs(`label`,{className:`flex items-center gap-2`,children:[O.jsx(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),`Lock schedule`]}),O.jsx(En,{label:`Schedule`,disabled:e,value:n,onChange:r,options:[{value:`daily`,label:`Daily`},{value:`weekly`,label:`Weekly`}]})]})},"./examples/RadioGroup/04-Form-submission.jsx":function(){let[e,t]=C.useState(`USD`),[n,r]=C.useState(``);return O.jsxs(`form`,{className:`grid justify-items-center gap-3`,onSubmit:e=>{e.preventDefault(),r(new FormData(e.currentTarget).get(`currency`))},children:[O.jsx(En,{label:`Currency`,name:`currency`,value:e,onChange:t,options:[`USD`,`EUR`,`GBP`].map(e=>({value:e,label:e}))}),O.jsx(k,{type:`submit`,disabled:e===n,children:`Save currency`}),O.jsx(`output`,{className:`text-sm text-[var(--sh-muted)]`,children:n&&`Saved currency: `+n})]})},"./examples/RadioGroup.jsx":function(){let[e,t]=C.useState(`1W`);return O.jsx(En,{label:`Time range`,value:e,onChange:t,options:[`1D`,`1W`,`1M`,`1Y`].map(e=>({value:e,label:e}))})},"./examples/SearchInput/01-Filter-a-list.jsx":function(){let[e,t]=C.useState(``),n=[`Athens`,`Berlin`,`Lisbon`].filter(t=>t.toLowerCase().includes(e.trim().toLowerCase()));return O.jsxs(`div`,{className:`grid w-full max-w-80 gap-3`,children:[O.jsx(ni,{"aria-label":`Find a city`,placeholder:`Find a city`,value:e,onValueChange:t}),O.jsx(`ul`,{children:n.map(e=>O.jsx(`li`,{children:e},e))}),!n.length&&O.jsx(`p`,{role:`status`,children:`No cities found`})]})},"./examples/SearchInput/02-Submit-a-query.jsx":function(){let[e,t]=C.useState(`Annual report`),[n,r]=C.useState(``);return O.jsxs(`form`,{className:`grid w-full max-w-80 gap-3`,onSubmit:t=>{t.preventDefault(),r(e.trim())},children:[O.jsx(ni,{"aria-label":`Search documents`,value:e,onValueChange:t}),O.jsx(k,{type:`submit`,disabled:!e.trim(),children:`Search`}),n&&O.jsxs(`output`,{children:[`Last search: `,n]})]})},"./examples/SearchInput/03-Restore-a-recent-search.jsx":function(){let[e,t]=C.useState(``);return O.jsxs(`div`,{className:`grid w-full max-w-80 gap-3`,children:[O.jsx(ni,{"aria-label":`Search notes`,value:e,onValueChange:t,clearLabel:`Clear note search`}),O.jsx(`span`,{children:`Recent searches`}),O.jsx(`div`,{className:`flex flex-wrap gap-2`,children:[`Invoices`,`Travel`].map(e=>O.jsx(k,{variant:`secondary`,onClick:()=>t(e),children:e},e))})]})},"./examples/SearchInput.jsx":function(){let[e,t]=C.useState(``);return O.jsx(`div`,{className:`w-full max-w-80`,children:O.jsx(ni,{"aria-label":`Search files`,placeholder:`Search files`,value:e,onValueChange:t})})},"./examples/Select/01-Group-options.jsx":function(){return O.jsxs(`label`,{className:`grid w-full max-w-80 gap-2`,children:[`Destination`,O.jsxs(ri,{children:[O.jsxs(`optgroup`,{label:`Europe`,children:[O.jsx(`option`,{children:`Lisbon`}),O.jsx(`option`,{children:`Paris`})]}),O.jsxs(`optgroup`,{label:`Asia`,children:[O.jsx(`option`,{children:`Seoul`}),O.jsx(`option`,{children:`Tokyo`})]})]})]})},"./examples/Select/02-Require-a-choice.jsx":function(){return O.jsxs(`label`,{className:`grid w-full max-w-80 gap-2`,children:[`Delivery method`,O.jsxs(ri,{defaultValue:``,required:!0,children:[O.jsx(`option`,{value:``,disabled:!0,children:`Choose a method`}),O.jsx(`option`,{children:`Standard`}),O.jsx(`option`,{children:`Express`}),O.jsx(`option`,{disabled:!0,children:`Pickup unavailable`})]})]})},"./examples/Select/03-Sort-a-list.jsx":function(){let[e,t]=C.useState(`a`),n=[`Agenda`,`Budget`,`Notes`];return e===`z`&&n.reverse(),O.jsxs(`div`,{className:`grid w-full max-w-80 gap-3`,children:[O.jsxs(`label`,{className:`grid gap-2`,children:[`Sort files`,O.jsxs(ri,{value:e,onChange:e=>t(e.target.value),children:[O.jsx(`option`,{value:`a`,children:`A to Z`}),O.jsx(`option`,{value:`z`,children:`Z to A`})]})]}),O.jsx(`ol`,{children:n.map(e=>O.jsx(`li`,{children:e},e))})]})},"./examples/Select.jsx":function(){return O.jsxs(`label`,{className:`grid w-full max-w-80 gap-2`,children:[`Language`,O.jsxs(ri,{defaultValue:`en`,children:[O.jsx(`option`,{value:`en`,children:`English`}),O.jsx(`option`,{value:`fr`,children:`French`}),O.jsx(`option`,{value:`es`,children:`Spanish`})]})]})},"./examples/Skeleton/01-Profile-placeholder.jsx":function(){return O.jsxs(`div`,{role:`status`,"aria-label":`Loading profile`,className:`flex w-full max-w-64 items-center gap-4`,children:[O.jsx(er,{className:`size-14! shrink-0 rounded-full!`}),O.jsxs(`div`,{className:`grid flex-1 gap-3`,children:[O.jsx(er,{className:`w-2/3`}),O.jsx(er,{className:`h-3!`})]})]})},"./examples/Skeleton/02-Activity-list.jsx":function(){return O.jsx(`div`,{role:`status`,"aria-label":`Loading activity`,className:`w-full max-w-sm divide-y divide-[var(--sh-edge)]`,children:[1,2,3].map(e=>O.jsxs(`div`,{className:`flex items-center gap-3 py-3`,children:[O.jsx(er,{className:`size-10! shrink-0 rounded-full!`}),O.jsxs(`div`,{className:`grid flex-1 gap-2`,children:[O.jsx(er,{className:`w-3/4`}),O.jsx(er,{className:`h-2! w-1/2`})]}),O.jsx(er,{className:`w-1/4`})]},e))})},"./examples/Skeleton/03-Content-transition.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`grid w-full max-w-64 gap-5`,children:[O.jsx(`div`,{role:`status`,className:`grid h-20 content-center gap-2`,children:e?O.jsxs(O.Fragment,{children:[O.jsx(`div`,{className:`text-sm text-[var(--sh-muted)]`,children:`Available`}),O.jsx(`strong`,{className:`text-2xl`,children:`1,250 USDC`})]}):O.jsxs(O.Fragment,{children:[O.jsx(`span`,{className:`sr-only`,children:`Loading balance`}),O.jsx(er,{className:`h-5! w-20`}),O.jsx(er,{className:`h-8! w-40`})]})}),O.jsx(k,{variant:`secondary`,onClick:()=>t(!e),children:e?`Show placeholder`:`Show balance`})]})},"./examples/Skeleton.jsx":function(){return O.jsxs(`div`,{role:`status`,"aria-label":`Loading balance`,className:`grid w-full max-w-70 gap-3`,children:[O.jsx(er,{className:`h-3.5 w-[38%]`}),O.jsx(er,{className:`h-7 w-[72%]`}),O.jsx(er,{className:`h-3.5`})]})},"./examples/SortHeader/01-Numeric-sort.jsx":function(){let[e,t]=C.useState(`descending`),n=[[`Daily`,2],[`Reserve`,14],[`Savings`,7]];return n.sort((t,n)=>e===`ascending`?t[1]-n[1]:n[1]-t[1]),O.jsxs(j,{label:`Activity by account`,children:[O.jsx(`thead`,{children:O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`col`,children:`Account`}),O.jsx(rr,{className:`justify-end`,direction:e,onSort:t,children:`Transfers`})]})}),O.jsx(`tbody`,{children:n.map(([e,t])=>O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,children:e}),O.jsx(`td`,{className:`text-end`,children:t})]},e))})]})},"./examples/SortHeader/02-Multiple-columns.jsx":function(){let[e,t]=C.useState({key:`Name`,direction:`ascending`}),n=[{Name:`Bitcoin`,Symbol:`BTC`},{Name:`Cardano`,Symbol:`ADA`},{Name:`Ethereum`,Symbol:`ETH`}];return n.sort((t,n)=>t[e.key].localeCompare(n[e.key])),e.direction===`descending`&&n.reverse(),O.jsxs(j,{label:`Asset directory`,children:[O.jsx(`thead`,{children:O.jsx(`tr`,{children:[`Name`,`Symbol`].map(n=>O.jsx(rr,{direction:e.key===n?e.direction:void 0,onSort:e=>t({key:n,direction:e}),children:n},n))})}),O.jsx(`tbody`,{children:n.map(e=>O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,children:e.Name}),O.jsx(`td`,{children:e.Symbol})]},e.Symbol))})]})},"./examples/SortHeader/03-Locked-order.jsx":function(){let[e,t]=C.useState(!0),[n,r]=C.useState(`ascending`),i=[`TX-101`,`TX-102`,`TX-103`];return n===`descending`&&i.reverse(),O.jsxs(`div`,{className:`grid w-full min-w-0 gap-3`,children:[O.jsxs(`label`,{className:`flex items-center gap-2`,children:[O.jsx(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),`Lock order`]}),O.jsxs(j,{label:`Transactions`,children:[O.jsx(`thead`,{children:O.jsx(`tr`,{children:O.jsx(rr,{direction:n,disabled:e,onSort:r,children:`Reference`})})}),O.jsx(`tbody`,{children:i.map(e=>O.jsx(`tr`,{children:O.jsx(`td`,{children:e})},e))})]})]})},"./examples/SortHeader.jsx":function(){let[e,t]=C.useState(`ascending`),n=[`Savings`,`Daily`,`Reserve`].sort();return e===`descending`&&n.reverse(),O.jsxs(j,{label:`Accounts`,children:[O.jsx(`thead`,{children:O.jsx(`tr`,{children:O.jsx(rr,{direction:e,onSort:t,children:`Account`})})}),O.jsx(`tbody`,{children:n.map(e=>O.jsx(`tr`,{children:O.jsx(`td`,{children:e})},e))})]})},"./examples/Spinner/01-Spinner-sizes.jsx":function(){return O.jsxs(`div`,{className:`flex items-center gap-5`,children:[O.jsx(di,{size:`sm`}),O.jsx(di,{size:`md`}),O.jsx(di,{size:`lg`})]})},"./examples/Spinner/02-Busy-action.jsx":function(){let[e,t]=C.useState(!0);return O.jsxs(`div`,{className:`flex flex-wrap items-center justify-center gap-2`,children:[O.jsxs(k,{"aria-busy":e,disabled:e,onClick:()=>t(!0),children:[e&&O.jsx(di,{size:`sm`,label:`In progress`}),` Export`]}),e&&O.jsx(k,{variant:`ghost`,onClick:()=>t(!1),children:`Cancel`})]})},"./examples/Spinner/03-Panel-status.jsx":function(){return O.jsxs(P,{className:`flex items-center gap-3`,children:[O.jsx(di,{label:`Checking network`}),O.jsx(`span`,{"aria-hidden":`true`,children:`Checking network…`})]})},"./examples/Spinner.jsx":function(){return O.jsx(di,{label:`Loading accounts`})},"./examples/Stats/00-Asset-breakdown.jsx":function(){return O.jsxs(F,{variant:`asset`,"aria-label":`Asset breakdown`,children:[O.jsx(F.Item,{icon:O.jsx(pr,{symbol:`SOL`,src:ea}),label:`SOL`,value:`4,772.469430815`,description:O.jsxs(O.Fragment,{children:[O.jsx(`span`,{children:`$256,129.95 `}),O.jsx(`span`,{children:`·`}),O.jsx(`span`,{children:` 65.45%`})]})}),O.jsx(F.Item,{icon:O.jsx(pr,{symbol:`USDC`,src:bi}),label:`USDC`,value:`135,191.936739`,description:O.jsxs(O.Fragment,{children:[O.jsx(`span`,{children:`$135,178.21 `}),O.jsx(`span`,{children:`·`}),O.jsx(`span`,{children:` 34.55%`})]})})]})},"./examples/Stats/00-Compact-details.jsx":function(){return O.jsxs(P,{className:`w-full max-w-lg`,children:[O.jsx(P.Header,{children:O.jsx(P.Title,{children:`Market details`})}),O.jsx(P.Body,{children:O.jsxs(F,{variant:`compact`,"aria-label":`Market details`,children:[O.jsx(F.Item,{label:`TWAP`,value:`53.6833`,description:`USDC per SOL`}),O.jsx(F.Item,{label:`Last trade`,value:`1m ago`})]})})]})},"./examples/Stats/01-Changes-over-time.jsx":function(){return O.jsxs(F,{"aria-label":`Price changes`,children:[O.jsx(F.Item,{label:`Last hour`,value:`−0.24%`,tone:`error`}),O.jsx(F.Item,{label:`Last day`,value:`+2.10%`,tone:`success`})]})},"./examples/Stats/02-Exact-values.jsx":function(){return O.jsxs(F,{"aria-label":`Asset balances`,children:[O.jsx(F.Item,{label:`BTC`,value:O.jsx(vr,{value:12345n,decimals:8})}),O.jsx(F.Item,{label:`USDC`,value:O.jsx(vr,{value:0n,decimals:6})})]})},"./examples/Stats/03-Partial-results.jsx":function(){return O.jsxs(F,{"aria-label":`Transfer summary`,children:[O.jsx(F.Item,{label:`Completed`,value:`14`}),O.jsx(F.Item,{label:`Pending`,value:O.jsx(vr,{loading:!0,value:null})})]})},"./examples/Stats/04-Narrow-panel.jsx":function(){return O.jsxs(F,{className:`max-w-64`,"aria-label":`Network activity`,children:[O.jsx(F.Item,{label:`Blocks`,value:`1,024`}),O.jsx(F.Item,{label:`Transactions`,value:`35,800`})]})},"./examples/Stats.jsx":function(){return O.jsxs(F,{"aria-label":`Account summary`,children:[O.jsx(F.Item,{label:`Balance`,value:`$8.67`,tone:`success`,info:`The total across all accounts.`}),O.jsx(F.Item,{label:`Invested`,value:`$0.165426`,info:`The current value of your investments.`}),O.jsx(F.Item,{label:`Rewards`,value:`$0.00027002`,info:`Rewards available to collect.`}),O.jsx(F.Item,{label:`Accounts`,value:`1`})]})},"./examples/StatusDot/01-Status-colors.jsx":function(){return O.jsxs(`div`,{className:`flex flex-wrap justify-center gap-4`,children:[O.jsx(pi,{label:`Idle`}),O.jsx(pi,{label:`Available`,tone:`success`}),O.jsx(pi,{label:`Delayed`,tone:`warning`}),O.jsx(pi,{label:`Offline`,tone:`error`})]})},"./examples/StatusDot/02-Live-status.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`flex items-center gap-4`,children:[O.jsx(`output`,{children:O.jsx(pi,{tone:e?`warning`:`success`,label:e?`Paused`:`Active`})}),O.jsx(k,{variant:`secondary`,onClick:()=>t(!e),children:e?`Resume`:`Pause`})]})},"./examples/StatusDot/03-Service-list.jsx":function(){return O.jsxs(`dl`,{className:`grid w-full max-w-xs grid-cols-[1fr_auto] items-center gap-3`,children:[O.jsx(`dt`,{children:`Search`}),O.jsx(`dd`,{children:O.jsx(pi,{label:`Online`,tone:`success`})}),O.jsx(`dt`,{children:`Reports`}),O.jsx(`dd`,{children:O.jsx(pi,{label:`Delayed`,tone:`warning`})}),O.jsx(`dt`,{children:`Exports`}),O.jsx(`dd`,{children:O.jsx(pi,{label:`Offline`,tone:`error`})})]})},"./examples/StatusDot.jsx":function(){return O.jsx(pi,{tone:`success`,label:`Online`})},"./examples/StepList/01-Advance-through-steps.jsx":function(){let[e,t]=C.useState(0);return O.jsxs(`div`,{className:`grid gap-4`,children:[O.jsx(mi,{steps:ua.map((t,n)=>({label:t,status:n<e?`complete`:n===e?`current`:`upcoming`}))}),O.jsx(k,{onClick:()=>t(e===ua.length?0:e+1),children:e===ua.length?`Restart`:`Continue`})]})},"./examples/StepList/02-Retry-a-step.jsx":function(){let[e,t]=C.useState(!0);return O.jsx(mi,{steps:[{label:`Prepare file`,status:`complete`,detail:`report.csv`},{label:`Upload file`,status:e?`error`:`complete`,detail:e?O.jsx(k,{size:`sm`,variant:`secondary`,onClick:()=>t(!1),children:`Retry upload`}):`Uploaded`},{label:`Verify file`,status:e?`upcoming`:`current`}]})},"./examples/StepList/03-Completed-history.jsx":function(){return O.jsx(mi,{steps:[{label:`Request received`,status:`complete`,detail:O.jsx(`time`,{dateTime:`09:10`,children:`09:10`})},{label:`Report ready`,status:`complete`,detail:O.jsx(`time`,{dateTime:`09:12`,children:`09:12`})}]})},"./examples/StepList.jsx":function(){return O.jsx(mi,{steps:[{label:`Choose a file`,status:`complete`},{label:`Review details`,status:`current`},{label:`Publish`,status:`upcoming`}]})},"./examples/Switch/01-Theme-preference.jsx":function(){let[e,t]=C.useState(!1);return O.jsx(xn,{mode:e?`light`:`dark`,className:`rounded-3xl p-4`,children:O.jsx(oi,{checked:e,onChange:e=>t(e.target.checked),children:`Light mode`})})},"./examples/Switch/02-Reveal-details.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`grid gap-2`,children:[O.jsx(oi,{checked:e,onChange:e=>t(e.target.checked),children:`Show details`}),e&&O.jsx(`p`,{children:`Image size: 1280 × 720`})]})},"./examples/Switch/03-Dependent-preferences.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`div`,{className:`grid gap-3`,children:[O.jsx(oi,{checked:e,onChange:e=>t(e.target.checked),children:`Alerts`}),O.jsx(oi,{disabled:!e,children:`Play sound`})]})},"./examples/Switch.jsx":function(){return O.jsx(oi,{defaultChecked:!0,children:`Notifications`})},"./examples/Table/01-Compact-table-with-totals.jsx":function(){return O.jsxs(j,{label:`Monthly activity`,compact:!0,children:[O.jsx(`thead`,{children:O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`col`,children:`Month`}),O.jsx(`th`,{scope:`col`,children:`Received`}),O.jsx(`th`,{scope:`col`,children:`Sent`})]})}),O.jsxs(`tbody`,{children:[O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,children:`April`}),O.jsx(`td`,{children:`18`}),O.jsx(`td`,{children:`3`})]}),O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,children:`May`}),O.jsx(`td`,{children:`12`}),O.jsx(`td`,{children:`8`})]}),O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,children:`June`}),O.jsx(`td`,{children:`15`}),O.jsx(`td`,{children:`6`})]})]}),O.jsx(`tfoot`,{className:`font-semibold`,children:O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,children:`Total`}),O.jsx(`td`,{children:`45`}),O.jsx(`td`,{children:`17`})]})})]})},"./examples/Table/02-Horizontal-scroll.jsx":function(){return O.jsxs(j,{label:`Transfer history`,className:`min-w-[760px] whitespace-nowrap`,children:[O.jsx(`thead`,{children:O.jsx(`tr`,{children:[`Reference`,`Date`,`From`,`To`,`Amount`,`Status`].map(e=>O.jsx(`th`,{scope:`col`,children:e},e))})}),O.jsxs(`tbody`,{children:[O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,children:`TR-1042`}),O.jsx(`td`,{children:`June 12`}),O.jsx(`td`,{children:`Daily`}),O.jsx(`td`,{children:`Savings`}),O.jsx(`td`,{children:`25 USDC`}),O.jsx(`td`,{children:`Complete`})]}),O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,children:`TR-1043`}),O.jsx(`td`,{children:`June 13`}),O.jsx(`td`,{children:`Savings`}),O.jsx(`td`,{children:`Daily`}),O.jsx(`td`,{children:`10 USDC`}),O.jsx(`td`,{children:`Pending`})]})]})]})},"./examples/Table/03-Filter-and-empty-state.jsx":function(){let[e,t]=C.useState(``),n=[`Bitcoin`,`Ethereum`,`Solana`].filter(t=>t.toLowerCase().includes(e.trim().toLowerCase()));return O.jsxs(`div`,{className:`grid w-full min-w-0 gap-3`,children:[O.jsx(wn,{type:`search`,"aria-label":`Filter assets`,placeholder:`Filter assets`,value:e,onChange:e=>t(e.target.value)}),O.jsxs(j,{label:`Filtered assets`,children:[O.jsx(`thead`,{children:O.jsx(`tr`,{children:O.jsx(`th`,{scope:`col`,children:`Asset name`})})}),O.jsxs(`tbody`,{children:[n.map(e=>O.jsx(`tr`,{children:O.jsx(`td`,{children:e})},e)),!n.length&&O.jsx(`tr`,{children:O.jsx(`td`,{className:`text-center text-[var(--sh-muted)]`,children:O.jsx(`span`,{role:`status`,children:`No matching assets`})})})]})]})]})},"./examples/Table/04-Optional-columns.jsx":function(){let[e,t]=C.useState(!0);return O.jsxs(`div`,{className:`grid w-full min-w-0 gap-3`,children:[O.jsxs(`label`,{className:`flex items-center gap-2`,children:[O.jsx(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),`Show date`]}),O.jsxs(j,{label:`Requests`,children:[O.jsx(`thead`,{children:O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`col`,children:`Request`}),e&&O.jsx(`th`,{scope:`col`,children:`Date`}),O.jsx(`th`,{scope:`col`,children:`Status`})]})}),O.jsxs(`tbody`,{children:[O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,children:`#112`}),e&&O.jsx(`td`,{children:`June 17`}),O.jsx(`td`,{children:O.jsx(Cn,{tone:`warning`,children:`Pending`})})]}),O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,children:`#111`}),e&&O.jsx(`td`,{children:`June 16`}),O.jsx(`td`,{children:O.jsx(Cn,{tone:`success`,children:`Complete`})})]})]})]})]})},"./examples/Table/05-Mobile-grid.jsx":function(){let[e,t]=C.useState(`ascending`),n=[[`Daily`,`USD`,`1,250.00`,`62.00`],[`Savings`,`EUR`,`700.00`,`25.00`]];return e===`descending`&&n.reverse(),O.jsxs(j,{label:`Monthly totals`,mobileLayout:`grid`,children:[O.jsx(`thead`,{children:O.jsxs(`tr`,{children:[O.jsx(rr,{direction:e,onSort:t,children:da[0]}),da.slice(1).map(e=>O.jsx(`th`,{scope:`col`,children:e},e))]})}),O.jsx(`tbody`,{children:n.map(([e,...t])=>O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,"data-label":da[0],children:e}),t.map((e,t)=>O.jsx(`td`,{"data-label":da[t+1],children:e},da[t+1]))]},e))})]})},"./examples/Table/06-Row-actions.jsx":function(){let[e,t]=C.useState(`Daily`);return O.jsxs(j,{label:`Account preferences`,children:[O.jsx(`thead`,{children:O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`col`,children:`Account`}),O.jsx(`th`,{scope:`col`,className:`text-end`,children:`Actions`})]})}),O.jsx(`tbody`,{children:[`Daily`,`Savings`].map(n=>O.jsxs(`tr`,{children:[O.jsxs(`th`,{scope:`row`,children:[n,n===e&&O.jsx(`small`,{className:`block text-[var(--sh-muted)]`,children:`Primary`})]}),O.jsx(`td`,{className:`text-end`,children:O.jsx(fr,{trigger:O.jsxs(O.Fragment,{children:[O.jsxs(`span`,{className:`sr-only`,children:[`Manage `,n]}),O.jsx(`span`,{"aria-hidden":`true`,children:`•••`})]}),items:[{label:`Set as primary`,disabled:n===e,onSelect:()=>t(n)},{label:`Clear primary`,disabled:n!==e,onSelect:()=>t(null)}]})})]},n))})]})},"./examples/Table.jsx":function(){return O.jsxs(j,{label:`Asset balances`,children:[O.jsx(`thead`,{children:O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`col`,children:`Asset`}),O.jsx(`th`,{scope:`col`,className:`text-end`,children:`Balance`})]})}),O.jsx(`tbody`,{children:[[`ETH`,`2.75`],[`BTC`,`0.014`],[`USDC`,`450.00`]].map(([e,t])=>O.jsxs(`tr`,{children:[O.jsx(`th`,{scope:`row`,children:e}),O.jsx(`td`,{className:`text-end`,children:t})]},e))})]})},"./examples/Tabs/00-Underline-tabs.jsx":function(){let[e,t]=C.useState(`history`);return O.jsx(P,{className:`w-full overflow-hidden p-0`,children:O.jsx(wr,{variant:`underline`,label:`Trading activity`,value:e,onChange:t,items:[{value:`history`,label:`Trade History`,content:O.jsx(`div`,{className:`px-3 py-4`,children:`12 trades today`})},{value:`mine`,label:`Your Trades`,content:O.jsx(`div`,{className:`px-3 py-4`,children:`2 trades today`})}]})})},"./examples/Tabs/01-Plain-tabs.jsx":function(){let[e,t]=C.useState(`positions`);return O.jsx(wr,{variant:`plain`,label:`Portfolio`,value:e,onChange:t,items:[{value:`positions`,label:`Liquidity Positions`,content:O.jsx(P,{children:`3 open positions`})},{value:`history`,label:`Swap History`,content:O.jsx(P,{children:`8 completed swaps`})},{value:`claims`,label:`Pending Claims`,content:O.jsx(P,{children:`No pending claims`})}]})},"./examples/Tabs/02-Disabled-tab.jsx":function(){let[e,t]=C.useState(`open`);return O.jsx(wr,{label:`Requests`,value:e,onChange:t,items:[{value:`open`,label:`Open`,content:`4 requests`},{value:`draft`,label:`Drafts`,disabled:!0,content:null},{value:`closed`,label:`Closed`,content:`12 requests`}]})},"./examples/Tabs/03-Preserve-drafts.jsx":function(){let[e,t]=C.useState(`Personal`);return O.jsx(wr,{label:`Notes`,value:e,onChange:t,items:[`Personal`,`Team`].map(e=>({value:e,label:e,content:O.jsx(wn,{"aria-label":e+` note`,placeholder:`Add a `+e.toLowerCase()+` note`})}))})},"./examples/Tabs/04-Scrollable-tabs.jsx":function(){let[e,t]=C.useState(`January`);return O.jsx(`div`,{className:`w-full max-w-xs`,children:O.jsx(wr,{label:`Monthly reports`,value:e,onChange:t,items:[`January`,`February`,`March`,`April`,`May`,`June`].map(e=>({value:e,label:e,content:e+` report`}))})})},"./examples/Tabs.jsx":function(){let[e,t]=C.useState(`overview`);return O.jsx(wr,{label:`Account`,value:e,onChange:t,items:[{value:`overview`,label:`Overview`,content:`3 active accounts`},{value:`activity`,label:`Activity`,content:`2 transfers this week`}]})},"./examples/Text/01-Inline-note.jsx":function(){return O.jsxs(or,{as:`p`,className:`max-w-xs`,children:[`Export activity`,` `,O.jsx(or,{as:`small`,variant:`note`,muted:!0,children:`(CSV format)`})]})},"./examples/Text/02-Label-and-caption.jsx":function(){return O.jsxs(`div`,{className:`grid gap-2`,children:[O.jsx(or,{variant:`label`,children:`Monthly statement`}),O.jsx(or,{variant:`caption`,muted:!0,children:`January 1–31, 2026`})]})},"./examples/Text/03-Control-label.jsx":function(){let[e,t]=C.useState(!1);return O.jsxs(`label`,{className:`flex min-h-11 cursor-pointer items-center gap-2`,children:[O.jsx(`input`,{type:`checkbox`,checked:e,onChange:e=>t(e.target.checked)}),O.jsx(or,{variant:`control`,children:`Include archived items`})]})},"./examples/Text.jsx":function(){return O.jsx(or,{as:`p`,className:`max-w-xs`,children:`A public address lets another person send assets to your account.`})},"./examples/Theme/01-Side-by-side-palettes.jsx":function(){return O.jsx(`div`,{className:`flex w-full max-w-lg flex-wrap gap-3`,children:[`dark`,`light`].map(e=>O.jsxs(xn,{mode:e,className:`flex-1 basis-48 rounded-3xl border border-[var(--sh-edge)] p-5`,children:[O.jsx(`strong`,{className:`text-lg capitalize`,children:e}),O.jsxs(`div`,{className:`mt-4 flex gap-2`,"aria-hidden":`true`,children:[O.jsx(`span`,{className:`h-12 flex-1 rounded-xl bg-[var(--sh-fill)]`}),O.jsx(`span`,{className:`h-12 flex-1 rounded-xl bg-[var(--sh-line)]`}),O.jsx(`span`,{className:`h-12 flex-1 rounded-xl bg-[var(--sh-primary)]`})]})]},e))})},"./examples/Theme/02-Nested-themes.jsx":function(){return O.jsxs(xn,{mode:`dark`,className:`w-full max-w-sm rounded-3xl border border-[var(--sh-edge)] p-5`,children:[O.jsxs(`div`,{className:`mb-4 flex items-center justify-between`,children:[O.jsx(`strong`,{children:`Receipt`}),O.jsx(`span`,{className:`text-sm text-[var(--sh-muted)]`,children:`#1024`})]}),O.jsxs(xn,{mode:`light`,className:`rounded-2xl p-5`,children:[O.jsx(`div`,{className:`text-sm text-[var(--sh-muted)]`,children:`Amount received`}),O.jsx(`div`,{className:`mt-1 text-2xl font-semibold`,children:`250 USDC`})]})]})},"./examples/Theme/03-System-preference.jsx":function(){let[e,t]=C.useState(!1);return C.useEffect(()=>{let e=window.matchMedia(`(prefers-color-scheme: dark)`),n=()=>t(e.matches);return n(),e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),O.jsxs(xn,{mode:e?`dark`:`light`,className:`rounded-3xl border border-[var(--sh-edge)] p-6`,children:[O.jsx(`div`,{className:`text-sm text-[var(--sh-muted)]`,children:`System preference`}),O.jsxs(`div`,{className:`mt-1 text-2xl font-medium`,"aria-live":`polite`,children:[e?`Dark`:`Light`,` mode`]})]})},"./examples/Theme.jsx":function(){let[e,t]=C.useState(!1);return O.jsx(xn,{mode:e?`light`:`dark`,className:`rounded-3xl border border-[var(--sh-edge)] p-6`,children:O.jsxs(k,{onClick:()=>t(!e),children:[`Use `,e?`dark`:`light`,` theme`]})})},"./examples/ThemeSwitch/01-Appearance-preference.jsx":function(){let[e,t]=C.useState(`light`);return O.jsx(xn,{mode:e,className:`w-full max-w-80 rounded-3xl px-4`,children:O.jsx(Cr,{description:e===`dark`?`Dark mode`:`Light mode`,trailing:O.jsx(ci,{mode:e,onModeChange:t}),children:`Appearance`})})},"./examples/ThemeSwitch/02-Preview-and-reset.jsx":function(){let[e,t]=C.useState(`dark`);return O.jsx(xn,{mode:e,className:`w-full max-w-80 rounded-3xl`,children:O.jsxs(P,{className:`grid gap-4`,children:[O.jsx(`span`,{children:`Preview this card in either theme.`}),O.jsxs(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[O.jsx(ci,{mode:e,onModeChange:t}),O.jsx(k,{disabled:e===`dark`,onClick:()=>t(`dark`),children:`Reset`})]})]})})},"./examples/ThemeSwitch/03-Follow-system-preference.jsx":function(){let[e,t]=C.useState(`light`),[n,r]=C.useState(null);C.useEffect(()=>{let e=window.matchMedia(`(prefers-color-scheme: dark)`),n=()=>t(e.matches?`dark`:`light`);return n(),e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]);let i=n??e;return O.jsxs(xn,{mode:i,className:`grid justify-items-center gap-2 rounded-3xl p-4`,children:[O.jsx(ci,{mode:i,onModeChange:r}),O.jsx(ai,{checked:n===null,onChange:e=>r(e.target.checked?null:i),children:`Use system theme`})]})},"./examples/ThemeSwitch.jsx":function(){let[e,t]=C.useState(`dark`);return O.jsx(xn,{mode:e,className:`rounded-full`,children:O.jsx(ci,{mode:e,onModeChange:t})})},"./examples/TimeAgo/01-Record-an-event.jsx":function(){let[e,t]=C.useState(()=>new Date);return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsxs(`span`,{children:[`Saved `,O.jsx(xr,{date:e})]}),O.jsx(k,{onClick:()=>t(new Date),children:`Save again`})]})},"./examples/TimeAgo/02-Future-date.jsx":function(){let[e]=C.useState(()=>Date.now()+108e5);return O.jsxs(`span`,{children:[`Session starts `,O.jsx(xr,{date:e})]})},"./examples/TimeAgo/03-Choose-a-language.jsx":function(){let[e,t]=C.useState(`es`),[n]=C.useState(()=>Date.now()-21e5);return O.jsxs(`div`,{className:`grid w-full max-w-64 gap-3`,children:[O.jsxs(`label`,{children:[`Language`,O.jsxs(ri,{value:e,onChange:e=>t(e.target.value),children:[O.jsx(`option`,{value:`es`,children:`Spanish`}),O.jsx(`option`,{value:`fr`,children:`French`}),O.jsx(`option`,{value:`en`,children:`English`})]})]}),O.jsx(`span`,{lang:e,children:O.jsx(xr,{date:n,locale:e})})]})},"./examples/TimeAgo/04-Activity-history.jsx":function(){let[e]=C.useState(()=>Date.now()),t=[{name:`Published`,date:e-6e5},{name:`Reviewed`,date:e-72e5},{name:`Created`,date:e-1728e5}];return O.jsx(`ol`,{className:`grid w-full max-w-72 gap-2`,children:t.map(e=>O.jsxs(`li`,{className:`flex flex-wrap justify-between gap-2`,children:[O.jsx(`span`,{children:e.name}),O.jsx(xr,{date:e.date})]},e.name))})},"./examples/TimeAgo.jsx":function(){let[e]=C.useState(()=>Date.now()-3e5);return O.jsxs(`span`,{children:[`Updated `,O.jsx(xr,{date:e})]})},"./examples/Toast/01-Message-tones.jsx":function(){return O.jsxs(`div`,{className:`grid gap-2`,children:[O.jsx(yi,{tone:`success`,children:`File uploaded`}),O.jsx(yi,{tone:`warning`,children:`Storage almost full`}),O.jsx(yi,{tone:`error`,children:`Upload failed`})]})},"./examples/Toast/02-Undo-an-action.jsx":function(){let[e,t]=C.useState(!1);return e?O.jsx(yi,{action:O.jsx(`button`,{type:`button`,onClick:()=>t(!1),children:`Undo`}),children:`Note archived`}):O.jsx(k,{onClick:()=>t(!0),children:`Archive note`})},"./examples/Toast/03-Stack-of-messages.jsx":function(){let[e,t]=C.useState(fa);return e.length?O.jsx(yi.Stack,{children:e.map(({text:e,tone:n})=>O.jsx(yi,{tone:n,onDismiss:()=>t(t=>t.filter(t=>t.text!==e)),children:e},e))}):O.jsx(k,{onClick:()=>t(fa),children:`Restore messages`})},"./examples/Toast/04-Progress-and-success.jsx":function(){let[e,t]=C.useState(`progress`),[n,r]=C.useState(!1);if(e===`idle`)return O.jsx(k,{onClick:()=>t(`progress`),children:`Start export`});let i=e===`success`;return O.jsxs(`div`,{className:`grid w-full justify-items-center gap-4`,children:[O.jsx(yi,{tone:e,duration:i?5e3:void 0,onDismiss:()=>{t(`idle`),r(!1)},details:O.jsx(`button`,{type:`button`,"aria-expanded":n,onClick:()=>r(!n),children:`Details`}),children:i?`Export complete`:`Export in progress`}),n&&O.jsx(`p`,{children:`File: monthly-report.csv`}),!i&&O.jsx(k,{variant:`secondary`,onClick:()=>t(`success`),children:`Simulate completion`})]})},"./examples/Toast/05-Retry-after-a-failure.jsx":function(){let[e,t]=C.useState(`idle`),[n,r]=C.useState(!1);if(e===`idle`)return O.jsx(k,{onClick:()=>t(`error`),children:`Simulate failure`});let i=e===`error`;return O.jsxs(`div`,{className:`grid w-full gap-3`,children:[O.jsx(yi,{tone:e,onDismiss:()=>{t(`idle`),r(!1)},action:i?O.jsx(`button`,{type:`button`,onClick:()=>{r(!1),t(`progress`)},children:`Retry`}):null,details:O.jsx(`button`,{type:`button`,"aria-expanded":n,onClick:()=>r(!n),children:`Details`}),children:i?`Could not save the draft.`:`Saving the draft`}),n&&O.jsx(`p`,{children:i?`The connection closed before the upload finished.`:`The app will keep the local draft until the upload finishes.`})]})},"./examples/Toast/06-Review-a-claim.jsx":function(){let[e,t]=C.useState(!0),[n,r]=C.useState(!1);return e?O.jsxs(`div`,{className:`grid w-full gap-3`,children:[O.jsx(yi,{action:O.jsx(`button`,{type:`button`,"aria-expanded":n,onClick:()=>r(!n),children:n?`Hide`:`View`}),onDismiss:()=>{r(!1),t(!1)},children:`A reward is ready to claim`}),n&&O.jsx(`p`,{children:`Available reward: 25 points`})]}):O.jsx(k,{onClick:()=>t(!0),children:`Show notice`})},"./examples/Toast/07-Unknown-outcome.jsx":function(){let[e,t]=C.useState(!0),[n,r]=C.useState(!1);return e?O.jsxs(`div`,{className:`grid w-full gap-3`,children:[O.jsx(yi,{tone:`warning`,details:O.jsx(`button`,{type:`button`,"aria-expanded":n,onClick:()=>r(!n),children:`Details`}),onDismiss:()=>{t(!1),r(!1)},children:`The service did not confirm the result. Check the activity log before you try again.`}),n&&O.jsx(`p`,{children:`The last update came before the connection closed.`})]}):O.jsx(k,{onClick:()=>t(!0),children:`Show notice`})},"./examples/Toast.jsx":function(){let[e,t]=C.useState(!0);return e?O.jsx(yi,{onDismiss:()=>t(!1),children:`Preferences saved`}):O.jsx(k,{onClick:()=>t(!0),children:`Show message`})},"./examples/Tooltip/01-Help-icon.jsx":function(){return O.jsxs(`div`,{className:`flex items-center gap-2`,children:[`Network fee`,O.jsx(ur,{variant:`info`,label:`About network fees`,children:`The network charges this fee to process a transfer.`})]})},"./examples/Tooltip/02-Full-precision.jsx":function(){let e=nr(123456789n,8);return O.jsx(ur,{label:e+` BTC`,children:`≈ 1.23 BTC`})},"./examples/Tooltip/03-Related-terms.jsx":function(){return O.jsxs(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[O.jsx(ur,{label:`The amount you can use now.`,children:`Available`}),O.jsx(ur,{label:`The amount reserved until confirmation.`,children:`Pending`})]})},"./examples/Tooltip.jsx":function(){return O.jsx(ur,{label:`The total before fees.`,children:`Gross amount`})},"./examples/ValueChange/01-Exact-amount.jsx":function(){let[e,t]=C.useState(1000000000000000000n);return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsxs(gi,{value:e,children:[nr(e,18),` ETH`]}),O.jsx(k,{onClick:()=>t(e+1n),children:`Add one base unit`})]})},"./examples/ValueChange/02-Missing-data.jsx":function(){let[e,t]=C.useState(null);return O.jsxs(`div`,{className:`grid justify-items-center gap-3`,children:[O.jsxs(`output`,{children:[`Available: `,O.jsx(gi,{value:e})]}),O.jsxs(`div`,{className:`flex flex-wrap justify-center gap-2`,children:[O.jsx(k,{variant:`secondary`,onClick:()=>t(null),children:`Clear`}),O.jsx(k,{onClick:()=>t((e??0)+1),children:`Update`})]})]})},"./examples/ValueChange/03-Independent-values.jsx":function(){let[e,t]=C.useState(3);return O.jsxs(`div`,{className:`grid w-full justify-items-center gap-4`,children:[O.jsxs(F,{children:[O.jsx(F.Item,{label:`Open`,value:O.jsx(gi,{value:10-e})}),O.jsx(F.Item,{label:`Complete`,value:O.jsx(gi,{value:e})})]}),O.jsx(k,{onClick:()=>t(e===10?0:e+1),children:e===10?`Start again`:`Complete one`})]})},"./examples/ValueChange.jsx":function(){let[e,t]=C.useState(25);return O.jsxs(`div`,{className:`flex items-center gap-4`,children:[O.jsx(k,{variant:`secondary`,"aria-label":`Decrease`,onClick:()=>t(e-1),children:`−`}),O.jsx(`output`,{className:`min-w-12 text-center text-xl`,children:O.jsx(gi,{value:e})}),O.jsx(k,{variant:`secondary`,"aria-label":`Increase`,onClick:()=>t(e+1),children:`+`})]})},"./examples/formatUnits/01-Exact-base-units.jsx":function(){return O.jsx(`dl`,{className:`grid w-full max-w-lg gap-3 text-sm tabular-nums`,children:[`1000000000000000001`,`1`,`0`,`-1`,null].map(e=>O.jsxs(`div`,{className:`flex flex-wrap justify-between gap-x-4`,children:[O.jsx(`dt`,{className:`text-[var(--sh-muted)]`,children:e??`Unavailable`}),O.jsx(`dd`,{children:nr(e===null?null:BigInt(e),18)})]},e??`missing`))})},"./examples/formatUnits.jsx":function(){let e=C.useId(),[t,n]=C.useState(6);return O.jsxs(`div`,{className:`grid gap-3 text-center`,children:[O.jsxs(`label`,{htmlFor:e,children:[`1250000 base units · `,t,` decimals`]}),O.jsx(`input`,{id:e,type:`range`,min:`0`,max:`9`,value:t,onChange:e=>n(e.target.valueAsNumber)}),O.jsx(`output`,{htmlFor:e,className:`text-[26px]`,children:nr(1250000n,t)})]})},"./examples/shortenAddress/01-Copy-the-full-address.jsx":function(){let e=`0x1234567890abcdef1234567890abcdef12345678`,t=C.useRef(null),[n,r]=C.useState(``);return O.jsxs(`div`,{className:`grid w-full max-w-sm gap-2`,children:[O.jsxs(`div`,{className:`flex items-center gap-2`,children:[O.jsx(wn,{ref:t,readOnly:!0,"aria-label":`Full address`,value:e,className:`min-w-0 flex-1 font-mono`,onFocus:e=>e.target.select()}),O.jsx(Sn,{"aria-label":`Copy full address`,variant:`secondary`,onClick:async function(){try{await navigator.clipboard.writeText(e),r(`Address copied.`)}catch{t.current.select(),r(`Copy the selected address manually.`)}},children:O.jsxs(`svg`,{"aria-hidden":`true`,width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.7`,children:[O.jsx(`rect`,{x:`8`,y:`8`,width:`13`,height:`13`,rx:`3`}),O.jsx(`path`,{d:`M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1`})]})})]}),O.jsx(`output`,{className:`text-sm text-[var(--sh-muted)]`,children:n||A(e)})]})},"./examples/shortenAddress.jsx":function(){let e=C.useId(),[t,n]=C.useState(6);return O.jsxs(`div`,{className:`grid gap-3 text-center`,children:[O.jsxs(`label`,{htmlFor:e,children:[`Prefix length · `,t]}),O.jsx(`input`,{id:e,type:`range`,min:`2`,max:`10`,value:t,onChange:e=>n(e.target.valueAsNumber)}),O.jsx(`output`,{htmlFor:e,className:`font-mono text-lg`,children:A(`0x1234567890abcdef1234567890abcdef12345678`,t)})]})}}),oo=Object.assign({"./examples/Address/01-Custom-lengths.jsx":`import React from "react";
import { Address } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Address
      value={"0x1234567890abcdef1234567890abcdef12345678"}
      head={10}
      tail={6}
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
    <ul className="grid gap-3">
      {accounts.map((account) => (
        <li key={account}>
          <Address value={account} copyable={false} />
        </li>
      ))}
    </ul>
  );
}
`,"./examples/Address/03-Verify-full-value.jsx":`import React, { useState } from "react";
import { Address, Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const [full, setFull] = useState(false);
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <div className="grid w-full max-w-80 justify-items-center gap-3">
      <Address value={address} head={full ? address.length : 6} />
      <Checkbox
        checked={full}
        onChange={(event) => setFull(event.target.checked)}
      >
        Show full address
      </Checkbox>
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
      <Alert tone="success">The export is complete.</Alert>
      <Alert tone="warning">Your session expires soon.</Alert>
      <Alert tone="error">The upload failed.</Alert>
    </div>
  );
}
`,"./examples/Alert/02-Retry-an-action.jsx":`import React, { useState } from "react";
import { Alert, Button } from "../../../src/index.tsx";
export default function Example() {
  const [saved, setSaved] = useState(false);
  return saved ? (
    <Alert tone="success">Draft saved.</Alert>
  ) : (
    <Alert
      tone="error"
      title="Could not save"
      action={
        <Button size="md" onClick={() => setSaved(true)}>
          Retry
        </Button>
      }
    >
      Your changes are still here.
    </Alert>
  );
}
`,"./examples/Alert/03-Dismiss-a-notice.jsx":`import React, { useState } from "react";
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
          ×
        </IconButton>
      }
    >
      Use Tab to move between controls.
    </Alert>
  ) : (
    <Button variant="secondary" onClick={() => setVisible(true)}>
      Show tip
    </Button>
  );
}
`,"./examples/Alert.jsx":`import React from "react";
import { Alert } from "../../src/index.tsx";
export default function Example() {
  return (
    <Alert title="Review your changes">
      Check the details before you continue.
    </Alert>
  );
}
`,"./examples/AmountInput/01-Asset-selector.jsx":`import React, { useState } from "react";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import {
  AmountInput,
  AssetButton,
  Button,
  Dialog,
} from "../../../src/index.tsx";

const icons = { BTC: btc, ETH: eth, SOL: sol };

export default function Example() {
  const [symbol, setSymbol] = useState("ETH");
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Amount"
        defaultValue="2"
        asset={
          <AssetButton
            icon={<img src={icons[symbol]} alt="" />}
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            {symbol}
          </AssetButton>
        }
      />
      <Dialog title="Select asset" open={open} onOpenChange={setOpen}>
        <div className="grid gap-2">
          {Object.entries(icons).map(([name, icon]) => (
            <Button
              key={name}
              variant="secondary"
              aria-pressed={name === symbol}
              onClick={() => {
                setSymbol(name);
                setOpen(false);
              }}
            >
              <img src={icon} width="24" height="24" alt="" />
              {name}
            </Button>
          ))}
        </div>
      </Dialog>
    </div>
  );
}
`,"./examples/AmountInput/02-Balance-presets.jsx":`import React, { useState } from "react";
import { AmountInput, Button, formatUnits } from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("");
  const balance = 125000000n;
  return (
    <div className="grid w-full max-w-96 gap-3">
      <AmountInput
        label="Amount"
        asset="USDC"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        hint={formatUnits(balance, 6) + " USDC available"}
      />
      <div className="flex flex-wrap justify-end gap-2">
        {[25, 50, 100].map((percent) => (
          <Button
            key={percent}
            size="sm"
            variant="secondary"
            onClick={() =>
              setAmount(formatUnits((balance * BigInt(percent)) / 100n, 6))
            }
          >
            {percent === 100 ? "Max" : percent + "%"}
          </Button>
        ))}
      </div>
    </div>
  );
}
`,"./examples/AmountInput/03-Decimal-precision.jsx":`import React, { useState } from "react";
import { AmountInput } from "../../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("4.125");
  const invalid = amount !== "" && !/^\\d+(\\.\\d{0,2})?$/.test(amount);
  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Price"
        asset="USD"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        aria-invalid={invalid}
        hint={
          <span
            role="status"
            className={invalid ? "text-[var(--sh-error)]" : ""}
          >
            {invalid
              ? "Enter a number with up to two decimal places."
              : "Price per unit"}
          </span>
        }
      />
    </div>
  );
}
`,"./examples/AmountInput/04-Read-only-amount.jsx":`import React from "react";
import { AmountInput, formatUnits } from "../../../src/index.tsx";

export default function Example() {
  const units = 6250000n;
  return (
    <div className="w-full max-w-96">
      <AmountInput
        label="Total received"
        asset="BTC"
        readOnly
        value={formatUnits(units, 8)}
        hint={units.toString() + " satoshis"}
        onFocus={(event) => event.target.select()}
      />
    </div>
  );
}
`,"./examples/AmountInput/05-Disabled-amount.jsx":`import React, { useState } from "react";
import { AmountInput } from "../../../src/index.tsx";

export default function Example() {
  const [enabled, setEnabled] = useState(false);
  const [limit, setLimit] = useState("250");
  return (
    <div className="grid w-full max-w-96 gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={enabled}
          onChange={(event) => setEnabled(event.target.checked)}
        />
        Set a custom limit
      </label>
      <AmountInput
        label="Daily limit"
        asset="USD"
        disabled={!enabled}
        value={enabled ? limit : "250"}
        onChange={(event) => setLimit(event.target.value)}
        hint={enabled ? "Custom limit" : "Default limit"}
      />
    </div>
  );
}
`,"./examples/AmountInput.jsx":`import React, { useState } from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import { AmountInput, formatUnits } from "../../src/index.tsx";

export default function Example() {
  const [amount, setAmount] = useState("1.25");
  return (
    <div className="w-full max-w-[380px]">
      <AmountInput
        label="Amount"
        asset={
          <span className="flex items-center gap-2">
            <img alt="" src={eth} width={28} height={28} />
            ETH
          </span>
        }
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        hint={formatUnits(3500000000000000000n, 18) + " ETH available"}
      />
    </div>
  );
}
`,"./examples/AssetButton/00-With-a-picker.jsx":`import React, { useEffect, useRef, useState } from "react";
import { AssetButton, Dialog, SearchInput } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

const assets = [
  { symbol: "ETH", name: "Ethereum", icon: eth },
  { symbol: "BTC", name: "Bitcoin", icon: btc },
  { symbol: "SOL", name: "Solana", icon: sol },
  { symbol: "USDC", name: "USD Coin", icon: usdc },
];

export default function AssetExample() {
  const [asset, select] = useState(assets[0]);
  const [query, search] = useState("");
  const [open, setOpen] = useState(false);
  const field = useRef(null);
  useEffect(() => {
    if (open) field.current.focus();
    else search("");
  }, [open]);
  const matches = assets.filter(({ symbol, name }) =>
    (symbol + " " + name).toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <AssetButton
        icon={<img alt="" src={asset.icon} />}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        {asset.symbol}
      </AssetButton>
      <Dialog open={open} onOpenChange={setOpen} title="Select asset">
        <SearchInput
          ref={field}
          aria-label="Search assets"
          placeholder="Search assets"
          value={query}
          onValueChange={search}
        />
        {matches.map((item) => (
          <button
            key={item.symbol}
            className="flex min-h-[70px] w-full cursor-pointer items-center gap-3 rounded-2xl p-2 text-left hover:bg-[var(--sh-edge)] min-[800px]:min-h-16"
            type="button"
            aria-pressed={item === asset}
            onClick={() => {
              select(item);
              setOpen(false);
            }}
          >
            <img src={item.icon} alt="" width="32" height="32" />
            <span className="flex-1 font-semibold">
              {item.symbol}
              <small className="block font-normal text-[var(--sh-muted)]">
                {item.name}
              </small>
            </span>
            {asset === item && <span aria-hidden="true">✓</span>}
          </button>
        ))}
        {!matches.length && <p role="status">No assets match your search.</p>}
      </Dialog>
    </>
  );
}
`,"./examples/AssetButton/01-Empty-selection.jsx":`import React, { useState } from "react";
import { AssetButton, Button } from "../../../src/index.tsx";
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
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {symbol || "Select asset"}
      </AssetButton>
      {open && (
        <div className="flex flex-wrap justify-center gap-2">
          {Object.keys(icons).map((ticker) => (
            <Button
              key={ticker}
              size="sm"
              variant="secondary"
              onClick={() => {
                setSymbol(ticker);
                setOpen(false);
              }}
            >
              <img alt="" src={icons[ticker]} width="18" height="18" />
              {ticker}
            </Button>
          ))}
        </div>
      )}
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
import { AssetButton, Button } from "../../../src/index.tsx";

export default function Example() {
  const [symbol, setSymbol] = useState("ALP");
  const [open, setOpen] = useState(false);
  return (
    <div className="grid justify-items-center gap-3">
      <AssetButton
        icon={
          <span className="grid size-full place-items-center rounded-full bg-indigo-600 text-sm font-semibold text-white">
            {symbol[0]}
          </span>
        }
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {symbol}
      </AssetButton>
      {open && (
        <div className="flex flex-wrap justify-center gap-2">
          {["ALP", "BRV", "CRN"].map((ticker) => (
            <Button
              key={ticker}
              size="sm"
              variant={ticker === symbol ? "primary" : "secondary"}
              aria-pressed={ticker === symbol}
              onClick={() => {
                setSymbol(ticker);
                setOpen(false);
              }}
            >
              {ticker}
            </Button>
          ))}
        </div>
      )}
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
    <AssetIcon
      symbol="USDC"
      src={usdc}
      size="xl"
      network={{ symbol: "Ethereum", src: eth }}
    />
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
  return <AssetIcon symbol="ETH" src={eth} size="lg" />;
}
`,"./examples/AssetLabel/01-Full-asset-name.jsx":`import React from "react";
import { AssetLabel } from "../../../src/index.tsx";
import ltc from "cryptocurrency-icons/svg/color/ltc.svg";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AssetLabel symbol="LTC" src={ltc} size="lg" />
      <span className="text-[var(--sh-muted)]">Litecoin</span>
    </div>
  );
}
`,"./examples/AssetLabel/02-Network-detail.jsx":`import React from "react";
import { AssetLabel } from "../../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import dai from "cryptocurrency-icons/svg/color/dai.svg";

export default function Example() {
  const network = { symbol: "Ethereum", src: eth };
  return (
    <div className="grid justify-items-center gap-2">
      <AssetLabel symbol="DAI" src={dai} network={network} size="lg" />
      <span>Network: {network.symbol}</span>
    </div>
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
    <ul className="grid w-full max-w-72 gap-3">
      {balances.map((asset) => (
        <li
          key={asset.symbol}
          className="flex items-center justify-between gap-2"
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
import { AssetPair, Button } from "../../../src/index.tsx";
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
    <div className="grid justify-items-center gap-3">
      <AssetPair first={first} second={second} />
      <output>
        {first.symbol} / {second.symbol}
      </output>
      <Button variant="secondary" onClick={() => setReverse(!reverse)}>
        Reverse order
      </Button>
    </div>
  );
}
`,"./examples/AssetPair/02-Compact-market-list.jsx":`import React from "react";
import { AssetPair } from "../../../src/index.tsx";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import dai from "cryptocurrency-icons/svg/color/dai.svg";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import link from "cryptocurrency-icons/svg/color/link.svg";

export default function Example() {
  const quote = { symbol: "USDC", src: usdc };
  return (
    <ul className="grid gap-3">
      {[
        { symbol: "DAI", src: dai },
        { symbol: "ETH", src: eth },
        { symbol: "LINK", src: link },
      ].map((asset) => (
        <li key={asset.symbol} className="flex items-center gap-3">
          <AssetPair first={asset} second={quote} size="sm" />
          {asset.symbol} / {quote.symbol}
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
    <div className="flex items-center gap-3">
      <AssetPair
        first={{ symbol: "DEMO" }}
        second={{ symbol: "BTC", src: btc }}
        size="lg"
      />
      DEMO / BTC
    </div>
  );
}
`,"./examples/AssetPair.jsx":`import React from "react";
import { AssetPair } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";

export default function Example() {
  return (
    <AssetPair
      first={{ symbol: "ETH", src: eth }}
      second={{ symbol: "USDC", src: usdc }}
      size="lg"
    />
  );
}
`,"./examples/Badge/01-Status-icons.jsx":`import React from "react";
import { Badge } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Badge tone="success">
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m2 8 4 4 8-8" />
        </svg>
        Verified
      </Badge>
      <Badge tone="warning">
        <svg
          aria-hidden="true"
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="8" cy="8" r="6.5" />
          <path d="M8 4v4l3 2" />
        </svg>
        In review
      </Badge>
    </div>
  );
}
`,"./examples/Badge/02-Unread-count.jsx":`import React, { useState } from "react";
import { Badge, Button } from "../../../src/index.tsx";

export default function Example() {
  const [count, setCount] = useState(3);
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <div role="status" className="flex items-center gap-2">
        Unread
        <Badge className="rounded-full! tabular-nums">{count}</Badge>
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
    <dl className="grid w-full max-w-60 grid-cols-[1fr_auto] items-center gap-3">
      <dt>ETH</dt>
      <dd>
        <Badge tone="success" className="w-full tabular-nums">
          +2.41%
        </Badge>
      </dd>
      <dt>BTC</dt>
      <dd>
        <Badge tone="error" className="w-full tabular-nums">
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
      <Badge>Draft</Badge>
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
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [page, setPage] = useState(2);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button
        variant="secondary"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M7 3 2 8l5 5M2 8h12" />
        </svg>
        Back
      </Button>
      <output className="text-sm tabular-nums">{page} / 3</output>
      <Button disabled={page === 3} onClick={() => setPage(page + 1)}>
        Next
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="m9 3 5 5-5 5M2 8h12" />
        </svg>
      </Button>
    </div>
  );
}
`,"./examples/Button/04-Busy-button.jsx":`import React, { useEffect, useState } from "react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setBusy(false), 2000);
    return () => clearTimeout(timer);
  }, [busy]);

  return (
    <Button disabled={busy} aria-busy={busy} onClick={() => setBusy(true)}>
      <svg
        aria-hidden="true"
        className={busy ? "motion-safe:animate-spin" : ""}
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M14 8a6 6 0 1 1-2-4.5L14 5m0-4v4h-4" />
      </svg>
      {busy ? "Refreshing…" : "Refresh"}
    </Button>
  );
}
`,"./examples/Button/05-Full-width-button.jsx":`import React, { useState } from "react";
import { Button } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-sm">
      <Button
        size="xl"
        className="w-full"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "Hide details" : "View details"}
      </Button>
      {open && (
        <div className="mt-4 flex justify-between px-3 text-sm">
          <span>Network</span>
          <strong>Ethereum</strong>
        </div>
      )}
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
`,"./examples/Button.jsx":`import React, { useState } from "react";
import { Button } from "../../src/index.tsx";

export default function Example() {
  const [saved, setSaved] = useState(false);
  return (
    <div className="flex flex-wrap gap-2">
      <Button disabled={saved} onClick={() => setSaved(true)}>
        {saved ? "Saved" : "Save changes"}
      </Button>
      <Button
        variant="secondary"
        disabled={!saved}
        onClick={() => setSaved(false)}
      >
        Undo
      </Button>
    </div>
  );
}
`,"./examples/Card/01-Asset-allocation.jsx":`import React from "react";
import { Card } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Card className="w-full max-w-sm">
      <Card.Header>
        <Card.Title level={3}>Allocation</Card.Title>
      </Card.Header>
      <Card.Body>
        <div
          aria-hidden="true"
          className="flex h-3 gap-1 overflow-hidden rounded-full"
        >
          <span className="w-3/5 bg-indigo-400" />
          <span className="w-2/5 bg-teal-400" />
        </div>
        <dl className="grid grid-cols-[1fr_auto] gap-2 tabular-nums">
          <dt>
            <span className="mr-2 inline-block size-2 rounded-full bg-indigo-400" />
            ETH
          </dt>
          <dd>60%</dd>
          <dt>
            <span className="mr-2 inline-block size-2 rounded-full bg-teal-400" />
            USDC
          </dt>
          <dd>40%</dd>
        </dl>
      </Card.Body>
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
      <span className="text-sm text-[var(--sh-muted)]">Monthly limit</span>
      <strong className="text-2xl font-medium">1,000 USD</strong>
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
import { Checkbox, Button } from "../../../src/index.tsx";

export default function Example() {
  const [ready, setReady] = useState(false);
  return (
    <div className="grid gap-3">
      <Checkbox
        checked={ready}
        onChange={(event) => setReady(event.target.checked)}
      >
        I reviewed the file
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
      <legend>Send reminders by</legend>
      <Checkbox name="channel" value="email" defaultChecked>
        Email
      </Checkbox>
      <Checkbox name="channel" value="text">
        Text message
      </Checkbox>
      <Checkbox name="channel" value="phone" disabled>
        Phone call
      </Checkbox>
    </fieldset>
  );
}
`,"./examples/Checkbox/03-Select-all-folders.jsx":`import React, { useState } from "react";
import { Checkbox } from "../../../src/index.tsx";

export default function Example() {
  const folders = ["Inbox", "Archive"];
  const [selected, setSelected] = useState([]);
  return (
    <div className="grid">
      <Checkbox
        checked={selected.length === folders.length}
        onChange={(event) => setSelected(event.target.checked ? folders : [])}
      >
        All folders
      </Checkbox>
      <div className="grid pl-5">
        {folders.map((folder) => (
          <Checkbox
            key={folder}
            checked={selected.includes(folder)}
            onChange={(event) =>
              setSelected(
                event.target.checked
                  ? [...selected, folder]
                  : selected.filter((item) => item !== folder),
              )
            }
          >
            {folder}
          </Checkbox>
        ))}
      </div>
    </div>
  );
}
`,"./examples/Checkbox.jsx":`import React from "react";
import { Checkbox } from "../../src/index.tsx";

export default function Example() {
  return <Checkbox name="updates">Email updates</Checkbox>;
}
`,"./examples/Chip/01-Combine-filters.jsx":`import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";

export default function Example() {
  const [selected, setSelected] = useState(["Photos"]);
  return (
    <div className="flex flex-wrap gap-2">
      {["Photos", "Videos", "Audio"].map((item) => (
        <Chip
          key={item}
          pressed={selected.includes(item)}
          onPressedChange={(pressed) =>
            setSelected(
              pressed
                ? [...selected, item]
                : selected.filter((value) => value !== item),
            )
          }
        >
          {item}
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
    <div className="grid gap-3">
      <Chip pressed={open} onPressedChange={setOpen}>
        Open only
      </Chip>
      <ul>
        <li>Review draft</li>
        {!open && (
          <li>
            <s>Collect notes</s>
          </li>
        )}
      </ul>
    </div>
  );
}
`,"./examples/Chip/03-Unavailable-filters.jsx":`import React, { useState } from "react";
import { Chip } from "../../../src/index.tsx";

export default function Example() {
  const [pressed, setPressed] = useState(false);
  return (
    <div className="flex flex-wrap gap-2">
      <Chip pressed={pressed} onPressedChange={setPressed}>
        Online (5)
      </Chip>
      <Chip disabled pressed={false} onPressedChange={() => {}}>
        Away (0)
      </Chip>
    </div>
  );
}
`,"./examples/Chip.jsx":`import React, { useState } from "react";
import { Chip } from "../../src/index.tsx";

export default function Example() {
  const [pressed, setPressed] = useState(false);
  return (
    <Chip pressed={pressed} onPressedChange={setPressed}>
      Favorites
    </Chip>
  );
}
`,"./examples/CopyButton/01-Copy-editable-text.jsx":`import React, { useState } from "react";
import { CopyButton, Field } from "../../../src/index.tsx";

export default function Example() {
  const [text, setText] = useState("Weekly review");
  return (
    <div className="w-full max-w-80">
      <Field
        label="Note"
        value={text}
        onChange={(event) => setText(event.target.value)}
        trailing={<CopyButton label="Copy note" value={text} />}
      />
    </div>
  );
}
`,"./examples/CopyButton/02-Confirm-success.jsx":`import React, { useState } from "react";
import { CopyButton } from "../../../src/index.tsx";

export default function Example() {
  const [copied, setCopied] = useState(false);
  const reference = "REF-90281";
  return (
    <div className="grid justify-items-center gap-2">
      <div className="flex items-center">
        <code>{reference}</code>
        <CopyButton
          label="Copy reference"
          value={reference}
          onCopy={() => setCopied(true)}
        />
      </div>
      <output>
        {copied ? "Reference copied" : "Copy the reference for support"}
      </output>
    </div>
  );
}
`,"./examples/CopyButton/03-Copy-a-list.jsx":`import React from "react";
import { CopyButton } from "../../../src/index.tsx";

export default function Example() {
  const items = ["Project plan", "Team notes", "Weekly report"];
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <strong>Documents</strong>
        <CopyButton label="Copy all titles" value={items.join("\\n")} />
      </div>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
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
    <div className="flex items-center gap-1">
      <code>{code}</code>
      <CopyButton value={code} label="Copy invitation code" />
    </div>
  );
}
`,"./examples/Countdown/01-Restart-a-timer.jsx":`import React, { useState } from "react";
import { Countdown, Button } from "../../../src/index.tsx";

export default function Example() {
  const [until, setUntil] = useState(() => Date.now() + 15_000);
  return (
    <div className="grid justify-items-center gap-3">
      <Countdown until={until} expired="Time is up" />
      <Button onClick={() => setUntil(Date.now() + 15_000)}>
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
import { Countdown } from "../../src/index.tsx";

export default function Example() {
  const [deadline] = useState(() => Date.now() + 5 * 60_000);
  return <Countdown until={deadline} />;
}
`,"./examples/DataText/01-Aligned-values.jsx":`import React from "react";
import { DataText } from "../../../src/index.tsx";

export default function Example() {
  return (
    <dl className="grid w-full max-w-64 grid-cols-[1fr_auto] gap-3 text-sm">
      <dt>Subtotal</dt>
      <dd className="text-right">
        <DataText>$184.00</DataText>
      </dd>
      <dt>Fee</dt>
      <dd className="text-right">
        <DataText>$0.25</DataText>
      </dd>
      <dt>Total</dt>
      <dd className="text-right">
        <DataText variant="strong">$184.25</DataText>
      </dd>
    </dl>
  );
}
`,"./examples/DataText/02-Metric-and-time.jsx":`import React from "react";
import { DataText, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid justify-items-start gap-2">
      <Text variant="caption" muted>
        Daily volume
      </Text>
      <DataText variant="metric">$1,287,934.50</DataText>
      <DataText variant="compact">As of 14:32 UTC</DataText>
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
  return <DataText>1,234.5678 USDC</DataText>;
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
    <Disclosure open summary="Receipt details" className="max-w-sm">
      <dl className="grid grid-cols-[1fr_auto] gap-2 tabular-nums">
        <dt>Amount</dt>
        <dd>50 USD</dd>
        <dt>Fee</dt>
        <dd>1 USD</dd>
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
      className="max-w-sm"
      summary={
        <span className="flex flex-wrap items-center gap-2">
          Export <Badge tone="success">Ready</Badge>
        </span>
      }
    >
      The file contains 32 rows in CSV format.
    </Disclosure>
  );
}
`,"./examples/Disclosure.jsx":`import React from "react";
import { Disclosure } from "../../src/index.tsx";

export default function Example() {
  return (
    <Disclosure summary="What is a base unit?" className="max-w-sm">
      A base unit is the smallest amount of an asset. One bitcoin contains 100
      million satoshis.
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
import { Dropdown } from "../../../src/index.tsx";
export default function Example() {
  const [size, setSize] = useState("text-base");
  return (
    <div className="flex items-center gap-4">
      <span className={size}>Balance</span>
      <Dropdown
        trigger={
          <>
            <span className="sr-only">Text size</span>
            <span aria-hidden="true">•••</span>
          </>
        }
        items={[
          { label: "Small", onSelect: () => setSize("text-sm") },
          { label: "Default", onSelect: () => setSize("text-base") },
          { label: "Large", onSelect: () => setSize("text-xl") },
        ]}
      />
    </div>
  );
}
`,"./examples/Dropdown.jsx":`import React, { useState } from "react";
import { Dropdown } from "../../src/index.tsx";
export default function Example() {
  const [count, setCount] = useState(1);
  return (
    <div className="flex items-center gap-3">
      <output>Count: {count}</output>
      <Dropdown
        trigger="Actions"
        items={[
          { label: "Add one", onSelect: () => setCount(count + 1) },
          { label: "Double", onSelect: () => setCount(count * 2) },
          { label: "Reset", onSelect: () => setCount(0) },
        ]}
      />
    </div>
  );
}
`,"./examples/ExternalLink/01-Inline-reference.jsx":`import React from "react";
import { ExternalLink } from "../../../src/index.tsx";

export default function Example() {
  return (
    <p className="max-w-xs text-[var(--sh-muted)]">
      Learn how to store large integers in the{" "}
      <ExternalLink href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt">
        BigInt reference
      </ExternalLink>
      .
    </p>
  );
}
`,"./examples/ExternalLink/02-Optional-destination.jsx":`import React, { useState } from "react";
import { ExternalLink } from "../../../src/index.tsx";

export default function Example() {
  const [available, setAvailable] = useState(false);
  return (
    <div className="grid justify-items-start gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={available}
          onChange={(event) => setAvailable(event.target.checked)}
        />
        URL available
      </label>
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
      className="font-mono"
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
    <ExternalLink href="https://react.dev/">React documentation</ExternalLink>
  );
}
`,"./examples/Field/01-Address-prefix.jsx":`import React from "react";
import { Field } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full max-w-80">
      <Field
        label="Website"
        leading="https://"
        placeholder="example.com"
        inputMode="url"
        hint="Enter the domain without the protocol."
      />
    </div>
  );
}
`,"./examples/Field/02-Use-a-preset.jsx":`import React, { useState } from "react";
import { Field, Button } from "../../../src/index.tsx";

export default function Example() {
  const [name, setName] = useState("");
  return (
    <div className="w-full max-w-80">
      <Field
        label="Folder name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        trailing={
          <Button size="sm" onClick={() => setName("Archive")}>
            Use Archive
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
        label="Team code"
        value={code}
        onChange={(event) => setCode(event.target.value)}
        hint="Use three capital letters."
        error={
          /^[A-Z]{3}$/.test(code) ? undefined : "Enter a code such as ABC."
        }
      />
    </div>
  );
}
`,"./examples/Field.jsx":`import React from "react";
import { Field } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full max-w-80">
      <Field
        label="Display name"
        hint="This name appears on your profile."
        placeholder="Your name"
        autoComplete="nickname"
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
import { FormattedNumber } from "../../../src/index.tsx";

export default function Example() {
  const changes = [125n, -72n, 0n];
  return (
    <ul className="grid gap-2 text-right">
      {changes.map((change) => (
        <li key={String(change)}>
          <FormattedNumber
            value={change}
            decimals={2}
            prefix={change > 0n ? "+" : ""}
            suffix="%"
          />
        </li>
      ))}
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
import { FormattedNumber, RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [unit, setUnit] = useState("BTC");
  return (
    <div className="grid justify-items-center gap-3">
      <FormattedNumber
        value={12500000n}
        decimals={unit === "BTC" ? 8 : 0}
        suffix={" " + unit}
      />
      <RadioGroup
        label="Unit"
        value={unit}
        onChange={setUnit}
        options={[
          { label: "BTC", value: "BTC" },
          { label: "sats", value: "sats" },
        ]}
      />
    </div>
  );
}
`,"./examples/FormattedNumber.jsx":`import React from "react";
import { FormattedNumber } from "../../src/index.tsx";

export default function Example() {
  return <FormattedNumber value={123456n} decimals={2} prefix="$" />;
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
    <Card className="grid w-full max-w-sm gap-3">
      <Heading size="title">Notifications</Heading>
      <Text as="p" muted>
        Choose which updates you want to receive.
      </Text>
    </Card>
  );
}
`,"./examples/Heading/03-Document-outline.jsx":`import React from "react";
import { Heading, Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid w-full max-w-sm gap-3">
      <Heading level={2} size="lg">
        Security
      </Heading>
      <Heading level={3} size="sm">
        Active sessions
      </Heading>
      <Text as="p" muted>
        Review the devices that have access to your account.
      </Text>
    </div>
  );
}
`,"./examples/Heading.jsx":`import React from "react";
import { Heading } from "../../src/index.tsx";

export default function Example() {
  return <Heading>Recent activity</Heading>;
}
`,"./examples/IconButton/01-Icon-button-sizes.jsx":`import React from "react";
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {["sm", "md", "lg", "xl"].map((size) => (
        <IconButton key={size} size={size} aria-label={\`Add (\${size})\`}>
          <svg
            aria-hidden="true"
            width="1.5em"
            height="1.5em"
            viewBox="0 0 20 20"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M10 3v14M3 10h14" />
          </svg>
        </IconButton>
      ))}
    </div>
  );
}
`,"./examples/IconButton/02-Icon-button-variants.jsx":`import React from "react";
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
          <svg
            aria-hidden="true"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
          >
            <circle cx="8.5" cy="8.5" r="6" />
            <path d="m13 13 5 5" />
          </svg>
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
import { IconButton } from "../../../src/index.tsx";

export default function Example() {
  const [hidden, setHidden] = useState(false);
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
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.6"
          fill="none"
        >
          <path d="M2 12Q12 -2 22 12Q12 26 2 12Z" />
          <circle cx="12" cy="12" r="3" />
          {hidden && <path d="M3 3l18 18" />}
        </svg>
      </IconButton>
    </div>
  );
}
`,"./examples/IconButton/05-Clear-a-search.jsx":`import React, { useRef, useState } from "react";
import { IconButton, Input } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("Ethereum");
  const field = useRef(null);
  return (
    <div className="flex w-full max-w-xs items-center gap-2">
      <Input
        ref={field}
        className="min-w-0 flex-1"
        aria-label="Search assets"
        placeholder="Search assets"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <IconButton
        aria-label="Clear search"
        variant="secondary"
        disabled={!query}
        onClick={() => {
          setQuery("");
          field.current.focus();
        }}
      >
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="m4 4 10 10M4 14 14 4" />
        </svg>
      </IconButton>
    </div>
  );
}
`,"./examples/IconButton.jsx":`import React, { useState } from "react";
import { IconButton } from "../../src/index.tsx";

export default function Example() {
  const [pinned, setPinned] = useState(false);
  return (
    <IconButton
      aria-label="Favorite"
      aria-pressed={pinned}
      variant={pinned ? "primary" : "secondary"}
      onClick={() => setPinned(!pinned)}
    >
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill={pinned ? "currentColor" : "none"}
      >
        <path d="M12 2 15 9 22 9 16.5 14 18 21 12 17 6 21 7.5 14 2 9 9 9Z" />
      </svg>
    </IconButton>
  );
}
`,"./examples/IconStack/01-Compact-header.jsx":`import React from "react";
import sol from "cryptocurrency-icons/svg/color/sol.svg";
import usdc from "cryptocurrency-icons/svg/color/usdc.svg";
import { IconStack } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex items-center gap-2.5">
      <IconStack variant="header">
        <img src={sol} alt="" />
        <img src={usdc} alt="" />
      </IconStack>
      <div>
        <div className="text-lg font-medium leading-[1.3]">SOL/USDC</div>
        <div className="text-xs text-[var(--sh-muted)]">0.05% fee</div>
      </div>
    </div>
  );
}
`,"./examples/IconStack/02-Feature-heading.jsx":`import React from "react";
import eth from "cryptocurrency-icons/svg/color/eth.svg";
import btc from "cryptocurrency-icons/svg/color/btc.svg";
import { Badge, Heading, IconStack } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <IconStack variant="feature">
        <img src={eth} alt="" />
        <img src={btc} alt="" />
      </IconStack>
      <div className="grid justify-items-start gap-1">
        <Heading level={3}>ETH / BTC</Heading>
        <Badge>0.30%</Badge>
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
import { Input } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  const matches = ["Bitcoin", "Ethereum", "Solana"].filter((name) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-80 gap-3">
      <Input
        type="search"
        aria-label="Search assets"
        placeholder="Search assets"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div
        role="status"
        className="flex flex-wrap gap-3 px-2 text-sm text-[var(--sh-muted)]"
      >
        {matches.map((name) => (
          <span key={name}>{name}</span>
        ))}
        {!matches.length && "No matches"}
      </div>
    </div>
  );
}
`,"./examples/Input/02-Character-counter.jsx":`import React, { useId, useState } from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  const [note, setNote] = useState("Monthly transfer");
  const counter = useId();
  const limit = 40;
  return (
    <div className="grid w-full max-w-80 gap-2">
      <label className="grid gap-2">
        Note
        <Input
          value={note}
          maxLength={limit}
          aria-describedby={counter}
          onChange={(event) => setNote(event.target.value)}
        />
      </label>
      <span
        id={counter}
        className="text-right text-xs tabular-nums text-[var(--sh-muted)]"
      >
        {note.length} / {limit}
      </span>
    </div>
  );
}
`,"./examples/Input/03-Inline-validation.jsx":`import React, { useId, useState } from "react";
import { Input } from "../../../src/index.tsx";

export default function Example() {
  const [code, setCode] = useState("128");
  const hint = useId();
  const invalid = !/^[0-9]{6}$/.test(code);
  return (
    <div className="grid w-full max-w-80 gap-2">
      <label className="grid gap-2">
        Verification code
        <Input
          inputMode="numeric"
          autoComplete="one-time-code"
          value={code}
          aria-invalid={invalid}
          aria-describedby={hint}
          onChange={(event) => setCode(event.target.value)}
        />
      </label>
      <span
        role="status"
        id={hint}
        className={
          invalid ? "text-[var(--sh-error)]" : "text-[var(--sh-success)]"
        }
      >
        {invalid ? "Enter six digits." : "All six digits entered."}
      </span>
    </div>
  );
}
`,"./examples/Input/04-Show-or-hide-text.jsx":`import React, { useId, useState } from "react";
import { Button, Input } from "../../../src/index.tsx";

export default function Example() {
  const [visible, setVisible] = useState(false);
  const id = useId();
  return (
    <div className="grid w-full max-w-80 gap-2">
      <label htmlFor={id}>Access code</label>
      <div className="flex gap-2">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          className="min-w-0"
          defaultValue="sample-code"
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
        Reference (read only)
        <Input
          readOnly
          value="TX-48291"
          onFocus={(event) => event.target.select()}
        />
      </label>
      <label className="grid gap-2 text-[var(--sh-muted)]">
        Memo (disabled)
        <Input disabled placeholder="Unavailable" />
      </label>
    </div>
  );
}
`,"./examples/Input.jsx":`import React from "react";
import { Input } from "../../src/index.tsx";

export default function Example() {
  return (
    <label className="grid w-full max-w-80 gap-2">
      Account name
      <Input placeholder="Main account" autoComplete="off" />
    </label>
  );
}
`,"./examples/ListRow/01-Status-list.jsx":`import React from "react";
import { ListRow, Badge } from "../../../src/index.tsx";

export default function Example() {
  return (
    <ul className="w-full max-w-80">
      <li>
        <ListRow
          description="Weekly report"
          trailing={<Badge tone="success">Ready</Badge>}
        >
          March
        </ListRow>
      </li>
      <li>
        <ListRow
          description="Weekly report"
          trailing={<Badge tone="warning">Draft</Badge>}
        >
          April
        </ListRow>
      </li>
    </ul>
  );
}
`,"./examples/ListRow/02-Preference-control.jsx":`import React, { useState } from "react";
import { ListRow, Switch } from "../../../src/index.tsx";

export default function Example() {
  const [enabled, setEnabled] = useState(false);
  return (
    <div className="w-full max-w-80">
      <ListRow
        description={enabled ? "Every Monday" : "Off"}
        trailing={
          <Switch
            checked={enabled}
            onChange={(event) => setEnabled(event.target.checked)}
          >
            <span className="sr-only">Weekly digest</span>
          </Switch>
        }
      >
        Weekly digest
      </ListRow>
    </div>
  );
}
`,"./examples/ListRow/03-Expandable-details.jsx":`import React, { useState } from "react";
import { ListRow, Button } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full max-w-80">
      <ListRow
        description={open ? "PNG image, 1280 × 720" : "PNG image"}
        trailing={
          <Button
            size="sm"
            variant="secondary"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? "Hide" : "Details"}
          </Button>
        }
      >
        Cover
      </ListRow>
    </div>
  );
}
`,"./examples/ListRow.jsx":`import React from "react";
import { ListRow, AssetIcon, FormattedNumber } from "../../src/index.tsx";
import eth from "cryptocurrency-icons/svg/color/eth.svg";

export default function Example() {
  return (
    <div className="w-full max-w-80">
      <ListRow
        description="Ethereum"
        leading={<AssetIcon symbol="ETH" src={eth} />}
        trailing={<FormattedNumber value={125n} decimals={2} />}
      >
        ETH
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
          title="No matches"
          action={
            <Button size="md" onClick={() => setQuery("")}>
              Clear search
            </Button>
          }
          description="Try another name."
        />
      )}
    </div>
  );
}
`,"./examples/NonIdealState/02-First-item.jsx":`import React, { useState } from "react";
import { NonIdealState, Button } from "../../../src/index.tsx";
export default function Example() {
  const [created, setCreated] = useState(false);
  return created ? (
    <div className="flex items-center gap-3">
      My list
      <Button variant="ghost" onClick={() => setCreated(false)}>
        Remove
      </Button>
    </div>
  ) : (
    <NonIdealState
      variant="compact"
      title="No lists"
      action={<Button onClick={() => setCreated(true)}>Create a list</Button>}
      description="Organize your favorite assets."
    />
  );
}
`,"./examples/NonIdealState/03-Decorative-icon.jsx":`import React from "react";
import { NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  return (
    <NonIdealState
      variant="compact"
      title="No bookmarks"
      icon={
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M6 3h12v18l-6-4-6 4z" />
        </svg>
      }
      description="Bookmark a page to find it here."
    />
  );
}
`,"./examples/NonIdealState/04-Access-required.jsx":`import React, { useState } from "react";
import { LockKeyhole } from "lucide-react";
import { Button, NonIdealState } from "../../../src/index.tsx";

export default function Example() {
  const [requested, setRequested] = useState(false);
  return (
    <NonIdealState
      icon={<LockKeyhole strokeWidth={1.5} />}
      title={requested ? "Access requested" : "Access required"}
      description={
        requested
          ? "You will receive a reply by email."
          : "Ask the owner for permission to view this report."
      }
      action={
        !requested ? (
          <Button onClick={() => setRequested(true)}>Request access</Button>
        ) : null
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
      title="Report unavailable"
      description="We could not load the report. Try again."
      action={<Button onClick={() => setFailed(false)}>Try again</Button>}
    />
  ) : (
    <output>Report loaded</output>
  );
}
`,"./examples/NonIdealState/06-Page-not-found.jsx":`import React from "react";
import { NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  return (
    <NonIdealState
      variant="card"
      label="404"
      title="Page not found"
      description="The page may have moved or the address may be incorrect."
      action={
        <a className="underline underline-offset-4" href="./">
          Return home
        </a>
      }
    />
  );
}
`,"./examples/NonIdealState/07-Check-in-progress.jsx":`import React from "react";
import { NonIdealState, Spinner } from "../../../src/index.tsx";
export default function Example() {
  return (
    <NonIdealState
      variant="card"
      label="Permissions"
      title="Checking access"
      description="Please wait while we verify your account."
      action={<Spinner label="Checking access" />}
    />
  );
}
`,"./examples/NonIdealState/08-No-data-for-a-period.jsx":`import React, { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Button, NonIdealState } from "../../../src/index.tsx";
export default function Example() {
  const [all, setAll] = useState(false);
  return all ? (
    <div className="grid justify-items-center gap-3">
      <output>12 reports</output>
      <Button variant="secondary" onClick={() => setAll(false)}>
        This week
      </Button>
    </div>
  ) : (
    <NonIdealState
      icon={<CalendarDays strokeWidth={1.5} />}
      title="No reports this week"
      action={
        <Button variant="secondary" onClick={() => setAll(true)}>
          View all dates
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
      Guest count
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
      Measurement
      <NumericInput precision={18} value={value} onValueChange={setValue} />
    </label>
  );
}
`,"./examples/NumericInput/03-Percentage-limit.jsx":`import React, { useState } from "react";
import { NumericInput } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("120");
  const invalid = Number(value) > 100;
  return (
    <div className="grid w-full max-w-80 gap-2">
      <label>
        Discount (%)
        <NumericInput
          precision={1}
          value={value}
          onValueChange={setValue}
          aria-invalid={invalid}
          aria-describedby={invalid ? "discount-error" : undefined}
        />
      </label>
      {invalid && (
        <span id="discount-error" role="alert">
          Use 100 or less.
        </span>
      )}
    </div>
  );
}
`,"./examples/NumericInput.jsx":`import React, { useState } from "react";
import { NumericInput } from "../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("12.50");
  return (
    <label className="grid w-full max-w-80 gap-2">
      Price
      <NumericInput precision={2} value={value} onValueChange={setValue} />
    </label>
  );
}
`,"./examples/PageHeader/01-Add-an-item.jsx":`import React, { useState } from "react";
import { PageHeader, Button } from "../../../src/index.tsx";

export default function Example() {
  const [count, setCount] = useState(2);
  return (
    <div className="w-full">
      <PageHeader
        title="Notes"
        description={count + " notes"}
        actions={<Button onClick={() => setCount(count + 1)}>Add note</Button>}
      />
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
        title="Projects"
        description={active ? "Active projects" : "All projects"}
        actions={
          <Chip pressed={active} onPressedChange={setActive}>
            Active only
          </Chip>
        }
      />
    </div>
  );
}
`,"./examples/PageHeader/03-View-options.jsx":`import React, { useState } from "react";
import { PageHeader, RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [view, setView] = useState("list");
  return (
    <div className="w-full">
      <PageHeader
        title="Files"
        description={view === "list" ? "List view" : "Grid view"}
        actions={
          <RadioGroup
            label="File view"
            options={[
              { value: "list", label: "List" },
              { value: "grid", label: "Grid" },
            ]}
            value={view}
            onChange={setView}
          />
        }
      />
    </div>
  );
}
`,"./examples/PageHeader.jsx":`import React from "react";
import { PageHeader } from "../../src/index.tsx";

export default function Example() {
  return (
    <div className="w-full">
      <PageHeader
        title="Overview"
        description="Recent activity across your projects."
      />
    </div>
  );
}
`,"./examples/Pagination/01-Table-pages.jsx":`import React, { useState } from "react";
import { Pagination, Table } from "../../../src/index.tsx";

const names = ["Bitcoin", "Cardano", "Ethereum", "Litecoin", "Solana"];

export default function Example() {
  const [page, setPage] = useState(1);
  const start = (page - 1) * 2;
  return (
    <div className="grid w-full min-w-0 gap-3">
      <Table label="Assets">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Asset</th>
          </tr>
        </thead>
        <tbody>
          {names.slice(start, start + 2).map((name, index) => (
            <tr key={name}>
              <td>{start + index + 1}</td>
              <th scope="row">{name}</th>
            </tr>
          ))}
        </tbody>
      </Table>
      <Pagination
        label="Asset pages"
        page={page}
        pageCount={Math.ceil(names.length / 2)}
        onPageChange={setPage}
      />
    </div>
  );
}
`,"./examples/Pagination/02-Rows-per-page.jsx":`import React, { useState } from "react";
import { Pagination } from "../../../src/index.tsx";

export default function Example() {
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const total = 42;
  return (
    <div className="grid w-full max-w-sm gap-3">
      <label className="flex items-center gap-2">
        Rows per page
        <select
          className="rounded-xl bg-[var(--sh-fill)] p-2"
          value={size}
          onChange={(event) => {
            setSize(Number(event.target.value));
            setPage(1);
          }}
        >
          {[10, 25, 50].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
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
import { Pagination } from "../../../src/index.tsx";

export default function Example() {
  const [page, setPage] = useState(3);
  const [locked, setLocked] = useState(true);
  return (
    <div className="grid w-full max-w-sm gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={locked}
          onChange={(event) => setLocked(event.target.checked)}
        />
        Lock current page
      </label>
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
import { Pagination } from "../../../src/index.tsx";

const batches = {
  start: { name: "January", next: "a7" },
  a7: { name: "February", next: "k2" },
  k2: { name: "March", next: null },
};

export default function Example() {
  const [history, setHistory] = useState(["start"]);
  const batch = batches[history.at(-1)];
  return (
    <div className="grid w-full max-w-xs gap-3">
      <strong>{batch.name}</strong>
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
import { Popover } from "../../../src/index.tsx";
export default function Example() {
  const [full, setFull] = useState(false);
  return (
    <Popover trigger={full ? "1.234567 BTC" : "1.23 BTC"}>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={full}
          onChange={(event) => setFull(event.target.checked)}
        />
        Show all decimals
      </label>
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
`,"./examples/Popover.jsx":`import React from "react";
import { Popover } from "../../src/index.tsx";
export default function Example() {
  return (
    <Popover trigger="View breakdown">
      <div className="flex justify-between gap-3">
        <span>Subtotal</span>
        <strong>$24.00</strong>
      </div>
      <div className="flex justify-between gap-3">
        <span>Fee</span>
        <strong>$0.12</strong>
      </div>
    </Popover>
  );
}
`,"./examples/Progress/01-Progress-ring.jsx":`import React from "react";
import { Progress } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex items-center gap-3">
      <Progress label="Storage used" value={3} max={4} variant="ring" />
      <span>3 of 4 GB used</span>
    </div>
  );
}
`,"./examples/Progress/02-Unknown-duration.jsx":`import React from "react";
import { Progress } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="grid w-full max-w-xs gap-3">
      <span>Preparing files…</span>
      <Progress label="File preparation" />
    </div>
  );
}
`,"./examples/Progress/03-Task-count.jsx":`import React, { useState } from "react";
import { Progress, Button } from "../../../src/index.tsx";
export default function Example() {
  const [count, setCount] = useState(1);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <output>{count} of 5 tasks complete</output>
      <Progress label="Tasks" value={count} max={5} />
      <Button onClick={() => setCount(count === 5 ? 0 : count + 1)}>
        {count === 5 ? "Reset" : "Finish next task"}
      </Button>
    </div>
  );
}
`,"./examples/Progress.jsx":`import React, { useState } from "react";
import { Progress } from "../../src/index.tsx";
export default function Example() {
  const [value, setValue] = useState(65);
  return (
    <div className="grid w-full max-w-xs gap-3">
      <output>Upload · {value}%</output>
      <Progress label="Upload" value={value} />
      <input
        type="range"
        aria-label="Upload percentage"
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
import { RadioGroup, formatUnits } from "../../../src/index.tsx";

export default function Example() {
  const [unit, setUnit] = useState("BTC");
  const units = 12500000n;
  return (
    <div className="grid justify-items-center gap-4">
      <output className="text-2xl font-medium tabular-nums">
        {formatUnits(units, unit === "BTC" ? 8 : 0)} {unit}
      </output>
      <RadioGroup
        label="Display unit"
        value={unit}
        onChange={setUnit}
        options={[
          { value: "BTC", label: "BTC" },
          { value: "sats", label: "sats" },
        ]}
      />
    </div>
  );
}
`,"./examples/RadioGroup/02-Disabled-option.jsx":`import React, { useState } from "react";
import { RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [format, setFormat] = useState("csv");
  return (
    <div className="grid justify-items-center gap-3">
      <RadioGroup
        label="Export format"
        value={format}
        onChange={setFormat}
        options={[
          { value: "csv", label: "CSV" },
          { value: "json", label: "JSON" },
          { value: "pdf", label: "PDF", disabled: true },
        ]}
      />
      <small className="text-[var(--sh-muted)]">
        PDF export is unavailable.
      </small>
    </div>
  );
}
`,"./examples/RadioGroup/03-Disabled-group.jsx":`import React, { useState } from "react";
import { RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [locked, setLocked] = useState(true);
  const [interval, setIntervalValue] = useState("daily");
  return (
    <div className="grid justify-items-center gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={locked}
          onChange={(event) => setLocked(event.target.checked)}
        />
        Lock schedule
      </label>
      <RadioGroup
        label="Schedule"
        disabled={locked}
        value={interval}
        onChange={setIntervalValue}
        options={[
          { value: "daily", label: "Daily" },
          { value: "weekly", label: "Weekly" },
        ]}
      />
    </div>
  );
}
`,"./examples/RadioGroup/04-Form-submission.jsx":`import React, { useState } from "react";
import { Button, RadioGroup } from "../../../src/index.tsx";

export default function Example() {
  const [currency, setCurrency] = useState("USD");
  const [saved, setSaved] = useState("");
  return (
    <form
      className="grid justify-items-center gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(new FormData(event.currentTarget).get("currency"));
      }}
    >
      <RadioGroup
        label="Currency"
        name="currency"
        value={currency}
        onChange={setCurrency}
        options={["USD", "EUR", "GBP"].map((value) => ({
          value,
          label: value,
        }))}
      />
      <Button type="submit" disabled={currency === saved}>
        Save currency
      </Button>
      <output className="text-sm text-[var(--sh-muted)]">
        {saved && "Saved currency: " + saved}
      </output>
    </form>
  );
}
`,"./examples/RadioGroup.jsx":`import React, { useState } from "react";
import { RadioGroup } from "../../src/index.tsx";

export default function Example() {
  const [range, setRange] = useState("1W");
  return (
    <RadioGroup
      label="Time range"
      value={range}
      onChange={setRange}
      options={["1D", "1W", "1M", "1Y"].map((value) => ({
        value,
        label: value,
      }))}
    />
  );
}
`,"./examples/SearchInput/01-Filter-a-list.jsx":`import React, { useState } from "react";
import { SearchInput } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  const cities = ["Athens", "Berlin", "Lisbon"].filter((city) =>
    city.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full max-w-80 gap-3">
      <SearchInput
        aria-label="Find a city"
        placeholder="Find a city"
        value={query}
        onValueChange={setQuery}
      />
      <ul>
        {cities.map((city) => (
          <li key={city}>{city}</li>
        ))}
      </ul>
      {!cities.length && <p role="status">No cities found</p>}
    </div>
  );
}
`,"./examples/SearchInput/02-Submit-a-query.jsx":`import React, { useState } from "react";
import { SearchInput, Button } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("Annual report");
  const [term, setTerm] = useState("");
  return (
    <form
      className="grid w-full max-w-80 gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setTerm(query.trim());
      }}
    >
      <SearchInput
        aria-label="Search documents"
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
        aria-label="Search notes"
        value={query}
        onValueChange={setQuery}
        clearLabel="Clear note search"
      />
      <span>Recent searches</span>
      <div className="flex flex-wrap gap-2">
        {["Invoices", "Travel"].map((term) => (
          <Button key={term} variant="secondary" onClick={() => setQuery(term)}>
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
    <div className="w-full max-w-80">
      <SearchInput
        aria-label="Search files"
        placeholder="Search files"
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
    <label className="grid w-full max-w-80 gap-2">
      Destination
      <Select>
        <optgroup label="Europe">
          <option>Lisbon</option>
          <option>Paris</option>
        </optgroup>
        <optgroup label="Asia">
          <option>Seoul</option>
          <option>Tokyo</option>
        </optgroup>
      </Select>
    </label>
  );
}
`,"./examples/Select/02-Require-a-choice.jsx":`import React from "react";
import { Select } from "../../../src/index.tsx";

export default function Example() {
  return (
    <label className="grid w-full max-w-80 gap-2">
      Delivery method
      <Select defaultValue="" required>
        <option value="" disabled>
          Choose a method
        </option>
        <option>Standard</option>
        <option>Express</option>
        <option disabled>Pickup unavailable</option>
      </Select>
    </label>
  );
}
`,"./examples/Select/03-Sort-a-list.jsx":`import React, { useState } from "react";
import { Select } from "../../../src/index.tsx";

export default function Example() {
  const [order, setOrder] = useState("a");
  const files = ["Agenda", "Budget", "Notes"];
  if (order === "z") files.reverse();
  return (
    <div className="grid w-full max-w-80 gap-3">
      <label className="grid gap-2">
        Sort files
        <Select
          value={order}
          onChange={(event) => setOrder(event.target.value)}
        >
          <option value="a">A to Z</option>
          <option value="z">Z to A</option>
        </Select>
      </label>
      <ol>
        {files.map((file) => (
          <li key={file}>{file}</li>
        ))}
      </ol>
    </div>
  );
}
`,"./examples/Select.jsx":`import React from "react";
import { Select } from "../../src/index.tsx";

export default function Example() {
  return (
    <label className="grid w-full max-w-80 gap-2">
      Language
      <Select defaultValue="en">
        <option value="en">English</option>
        <option value="fr">French</option>
        <option value="es">Spanish</option>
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
      aria-label="Loading profile"
      className="flex w-full max-w-64 items-center gap-4"
    >
      <Skeleton className="size-14! shrink-0 rounded-full!" />
      <div className="grid flex-1 gap-3">
        <Skeleton className="w-2/3" />
        <Skeleton className="h-3!" />
      </div>
    </div>
  );
}
`,"./examples/Skeleton/02-Activity-list.jsx":`import React from "react";
import { Skeleton } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div
      role="status"
      aria-label="Loading activity"
      className="w-full max-w-sm divide-y divide-[var(--sh-edge)]"
    >
      {[1, 2, 3].map((row) => (
        <div key={row} className="flex items-center gap-3 py-3">
          <Skeleton className="size-10! shrink-0 rounded-full!" />
          <div className="grid flex-1 gap-2">
            <Skeleton className="w-3/4" />
            <Skeleton className="h-2! w-1/2" />
          </div>
          <Skeleton className="w-1/4" />
        </div>
      ))}
    </div>
  );
}
`,"./examples/Skeleton/03-Content-transition.jsx":`import React, { useState } from "react";
import { Button, Skeleton } from "../../../src/index.tsx";

export default function Example() {
  const [ready, setReady] = useState(false);
  return (
    <div className="grid w-full max-w-64 gap-5">
      <div role="status" className="grid h-20 content-center gap-2">
        {ready ? (
          <>
            <div className="text-sm text-[var(--sh-muted)]">Available</div>
            <strong className="text-2xl">1,250 USDC</strong>
          </>
        ) : (
          <>
            <span className="sr-only">Loading balance</span>
            <Skeleton className="h-5! w-20" />
            <Skeleton className="h-8! w-40" />
          </>
        )}
      </div>
      <Button variant="secondary" onClick={() => setReady(!ready)}>
        {ready ? "Show placeholder" : "Show balance"}
      </Button>
    </div>
  );
}
`,"./examples/Skeleton.jsx":`import React from "react";
import { Skeleton } from "../../src/index.tsx";

export default function Example() {
  return (
    <div
      role="status"
      aria-label="Loading balance"
      className="grid w-full max-w-70 gap-3"
    >
      <Skeleton className="h-3.5 w-[38%]" />
      <Skeleton className="h-7 w-[72%]" />
      <Skeleton className="h-3.5" />
    </div>
  );
}
`,"./examples/SortHeader/01-Numeric-sort.jsx":`import React, { useState } from "react";
import { SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [direction, setDirection] = useState("descending");
  const rows = [
    ["Daily", 2],
    ["Reserve", 14],
    ["Savings", 7],
  ];
  rows.sort((a, b) => (direction === "ascending" ? a[1] - b[1] : b[1] - a[1]));
  return (
    <Table label="Activity by account">
      <thead>
        <tr>
          <th scope="col">Account</th>
          <SortHeader
            className="justify-end"
            direction={direction}
            onSort={setDirection}
          >
            Transfers
          </SortHeader>
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, count]) => (
          <tr key={name}>
            <th scope="row">{name}</th>
            <td className="text-end">{count}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
`,"./examples/SortHeader/02-Multiple-columns.jsx":`import React, { useState } from "react";
import { SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [sort, setSort] = useState({ key: "Name", direction: "ascending" });
  const rows = [
    { Name: "Bitcoin", Symbol: "BTC" },
    { Name: "Cardano", Symbol: "ADA" },
    { Name: "Ethereum", Symbol: "ETH" },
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
            <th scope="row">{row.Name}</th>
            <td>{row.Symbol}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
`,"./examples/SortHeader/03-Locked-order.jsx":`import React, { useState } from "react";
import { SortHeader, Table } from "../../../src/index.tsx";

export default function Example() {
  const [locked, setLocked] = useState(true);
  const [direction, setDirection] = useState("ascending");
  const ids = ["TX-101", "TX-102", "TX-103"];
  if (direction === "descending") ids.reverse();
  return (
    <div className="grid w-full min-w-0 gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={locked}
          onChange={(event) => setLocked(event.target.checked)}
        />
        Lock order
      </label>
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
import { SortHeader, Table } from "../../src/index.tsx";

export default function Example() {
  const [direction, setDirection] = useState("ascending");
  const names = ["Savings", "Daily", "Reserve"].sort();
  if (direction === "descending") names.reverse();
  return (
    <Table label="Accounts">
      <thead>
        <tr>
          <SortHeader direction={direction} onSort={setDirection}>
            Account
          </SortHeader>
        </tr>
      </thead>
      <tbody>
        {names.map((name) => (
          <tr key={name}>
            <td>{name}</td>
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
`,"./examples/Spinner/02-Busy-action.jsx":`import React, { useState } from "react";
import { Spinner, Button } from "../../../src/index.tsx";
export default function Example() {
  const [busy, setBusy] = useState(true);
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Button aria-busy={busy} disabled={busy} onClick={() => setBusy(true)}>
        {busy && <Spinner size="sm" label="In progress" />} Export
      </Button>
      {busy && (
        <Button variant="ghost" onClick={() => setBusy(false)}>
          Cancel
        </Button>
      )}
    </div>
  );
}
`,"./examples/Spinner/03-Panel-status.jsx":`import React from "react";
import { Spinner, Card } from "../../../src/index.tsx";
export default function Example() {
  return (
    <Card className="flex items-center gap-3">
      <Spinner label="Checking network" />
      <span aria-hidden="true">Checking network…</span>
    </Card>
  );
}
`,"./examples/Spinner.jsx":`import React from "react";
import { Spinner } from "../../src/index.tsx";
export default function Example() {
  return <Spinner label="Loading accounts" />;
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
        icon={<AssetIcon symbol="USDC" src={usdc} />}
        label="USDC"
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
        <Card.Title>Market details</Card.Title>
      </Card.Header>
      <Card.Body>
        <Stats variant="compact" aria-label="Market details">
          <Stats.Item label="TWAP" value="53.6833" description="USDC per SOL" />
          <Stats.Item label="Last trade" value="1m ago" />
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
      <Stats.Item label="Last hour" value="−0.24%" tone="error" />
      <Stats.Item label="Last day" value="+2.10%" tone="success" />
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
      <Stats.Item label="Blocks" value="1,024" />
      <Stats.Item label="Transactions" value="35,800" />
    </Stats>
  );
}
`,"./examples/Stats.jsx":`import React from "react";
import { Stats } from "../../src/index.tsx";

export default function Example() {
  return (
    <Stats aria-label="Account summary">
      <Stats.Item
        label="Balance"
        value="$8.67"
        tone="success"
        info="The total across all accounts."
      />
      <Stats.Item
        label="Invested"
        value="$0.165426"
        info="The current value of your investments."
      />
      <Stats.Item
        label="Rewards"
        value="$0.00027002"
        info="Rewards available to collect."
      />
      <Stats.Item label="Accounts" value="1" />
    </Stats>
  );
}
`,"./examples/StatusDot/01-Status-colors.jsx":`import React from "react";
import { StatusDot } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      <StatusDot label="Idle" />
      <StatusDot label="Available" tone="success" />
      <StatusDot label="Delayed" tone="warning" />
      <StatusDot label="Offline" tone="error" />
    </div>
  );
}
`,"./examples/StatusDot/02-Live-status.jsx":`import React, { useState } from "react";
import { StatusDot, Button } from "../../../src/index.tsx";
export default function Example() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex items-center gap-4">
      <output>
        <StatusDot
          tone={paused ? "warning" : "success"}
          label={paused ? "Paused" : "Active"}
        />
      </output>
      <Button variant="secondary" onClick={() => setPaused(!paused)}>
        {paused ? "Resume" : "Pause"}
      </Button>
    </div>
  );
}
`,"./examples/StatusDot/03-Service-list.jsx":`import React from "react";
import { StatusDot } from "../../../src/index.tsx";
export default function Example() {
  return (
    <dl className="grid w-full max-w-xs grid-cols-[1fr_auto] items-center gap-3">
      <dt>Search</dt>
      <dd>
        <StatusDot label="Online" tone="success" />
      </dd>
      <dt>Reports</dt>
      <dd>
        <StatusDot label="Delayed" tone="warning" />
      </dd>
      <dt>Exports</dt>
      <dd>
        <StatusDot label="Offline" tone="error" />
      </dd>
    </dl>
  );
}
`,"./examples/StatusDot.jsx":`import React from "react";
import { StatusDot } from "../../src/index.tsx";
export default function Example() {
  return <StatusDot tone="success" label="Online" />;
}
`,"./examples/StepList/01-Advance-through-steps.jsx":`import React, { useState } from "react";
import { StepList, Button } from "../../../src/index.tsx";
const labels = ["Select", "Review", "Confirm"];
export default function Example() {
  const [current, setCurrent] = useState(0);
  return (
    <div className="grid gap-4">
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
        {current === labels.length ? "Restart" : "Continue"}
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
        { label: "Prepare file", status: "complete", detail: "report.csv" },
        {
          label: "Upload file",
          status: failed ? "error" : "complete",
          detail: failed ? (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setFailed(false)}
            >
              Retry upload
            </Button>
          ) : (
            "Uploaded"
          ),
        },
        { label: "Verify file", status: failed ? "upcoming" : "current" },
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
          label: "Request received",
          status: "complete",
          detail: <time dateTime="09:10">09:10</time>,
        },
        {
          label: "Report ready",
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
        { label: "Choose a file", status: "complete" },
        { label: "Review details", status: "current" },
        { label: "Publish", status: "upcoming" },
      ]}
    />
  );
}
`,"./examples/Switch/01-Theme-preference.jsx":`import React, { useState } from "react";
import { Switch, Theme } from "../../../src/index.tsx";

export default function Example() {
  const [light, setLight] = useState(false);
  return (
    <Theme mode={light ? "light" : "dark"} className="rounded-3xl p-4">
      <Switch
        checked={light}
        onChange={(event) => setLight(event.target.checked)}
      >
        Light mode
      </Switch>
    </Theme>
  );
}
`,"./examples/Switch/02-Reveal-details.jsx":`import React, { useState } from "react";
import { Switch } from "../../../src/index.tsx";

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid gap-2">
      <Switch
        checked={open}
        onChange={(event) => setOpen(event.target.checked)}
      >
        Show details
      </Switch>
      {open && <p>Image size: 1280 × 720</p>}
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
        Alerts
      </Switch>
      <Switch disabled={!alerts}>Play sound</Switch>
    </div>
  );
}
`,"./examples/Switch.jsx":`import React from "react";
import { Switch } from "../../src/index.tsx";

export default function Example() {
  return <Switch defaultChecked>Notifications</Switch>;
}
`,"./examples/Table/01-Compact-table-with-totals.jsx":`import React from "react";
import { Table } from "../../../src/index.tsx";

export default function Example() {
  return (
    <Table label="Monthly activity" compact>
      <thead>
        <tr>
          <th scope="col">Month</th>
          <th scope="col">Received</th>
          <th scope="col">Sent</th>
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
          <th scope="row">TR-1042</th>
          <td>June 12</td>
          <td>Daily</td>
          <td>Savings</td>
          <td>25 USDC</td>
          <td>Complete</td>
        </tr>
        <tr>
          <th scope="row">TR-1043</th>
          <td>June 13</td>
          <td>Savings</td>
          <td>Daily</td>
          <td>10 USDC</td>
          <td>Pending</td>
        </tr>
      </tbody>
    </Table>
  );
}
`,"./examples/Table/03-Filter-and-empty-state.jsx":`import React, { useState } from "react";
import { Input, Table } from "../../../src/index.tsx";

export default function Example() {
  const [query, setQuery] = useState("");
  const rows = ["Bitcoin", "Ethereum", "Solana"].filter((name) =>
    name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="grid w-full min-w-0 gap-3">
      <Input
        type="search"
        aria-label="Filter assets"
        placeholder="Filter assets"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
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
import { Badge, Table } from "../../../src/index.tsx";

export default function Example() {
  const [showDate, setShowDate] = useState(true);
  return (
    <div className="grid w-full min-w-0 gap-3">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={showDate}
          onChange={(event) => setShowDate(event.target.checked)}
        />
        Show date
      </label>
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
            <th scope="row">#112</th>
            {showDate && <td>June 17</td>}
            <td>
              <Badge tone="warning">Pending</Badge>
            </td>
          </tr>
          <tr>
            <th scope="row">#111</th>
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
    ["Daily", "USD", "1,250.00", "62.00"],
    ["Savings", "EUR", "700.00", "25.00"],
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
`,"./examples/Table.jsx":`import React from "react";
import { Table } from "../../src/index.tsx";

export default function Example() {
  return (
    <Table label="Asset balances">
      <thead>
        <tr>
          <th scope="col">Asset</th>
          <th scope="col" className="text-end">
            Balance
          </th>
        </tr>
      </thead>
      <tbody>
        {[
          ["ETH", "2.75"],
          ["BTC", "0.014"],
          ["USDC", "450.00"],
        ].map(([asset, balance]) => (
          <tr key={asset}>
            <th scope="row">{asset}</th>
            <td className="text-end">{balance}</td>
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
import { Input, Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("Personal");
  return (
    <Tabs
      label="Notes"
      value={value}
      onChange={setValue}
      items={["Personal", "Team"].map((label) => ({
        value: label,
        label,
        content: (
          <Input
            aria-label={label + " note"}
            placeholder={"Add a " + label.toLowerCase() + " note"}
          />
        ),
      }))}
    />
  );
}
`,"./examples/Tabs/04-Scrollable-tabs.jsx":`import React, { useState } from "react";
import { Tabs } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("January");
  const months = ["January", "February", "March", "April", "May", "June"];
  return (
    <div className="w-full max-w-xs">
      <Tabs
        label="Monthly reports"
        value={value}
        onChange={setValue}
        items={months.map((month) => ({
          value: month,
          label: month,
          content: month + " report",
        }))}
      />
    </div>
  );
}
`,"./examples/Tabs.jsx":`import React, { useState } from "react";
import { Tabs } from "../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState("overview");
  return (
    <Tabs
      label="Account"
      value={value}
      onChange={setValue}
      items={[
        { value: "overview", label: "Overview", content: "3 active accounts" },
        {
          value: "activity",
          label: "Activity",
          content: "2 transfers this week",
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
      Export activity{" "}
      <Text as="small" variant="note" muted>
        (CSV format)
      </Text>
    </Text>
  );
}
`,"./examples/Text/02-Label-and-caption.jsx":`import React from "react";
import { Text } from "../../../src/index.tsx";

export default function Example() {
  return (
    <div className="grid gap-2">
      <Text variant="label">Monthly statement</Text>
      <Text variant="caption" muted>
        January 1–31, 2026
      </Text>
    </div>
  );
}
`,"./examples/Text/03-Control-label.jsx":`import React, { useState } from "react";
import { Text } from "../../../src/index.tsx";

export default function Example() {
  const [checked, setChecked] = useState(false);
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-2">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => setChecked(event.target.checked)}
      />
      <Text variant="control">Include archived items</Text>
    </label>
  );
}
`,"./examples/Text.jsx":`import React from "react";
import { Text } from "../../src/index.tsx";

export default function Example() {
  return (
    <Text as="p" className="max-w-xs">
      A public address lets another person send assets to your account.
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
          className="flex-1 basis-48 rounded-3xl border border-[var(--sh-edge)] p-5"
        >
          <strong className="text-lg capitalize">{mode}</strong>
          <div className="mt-4 flex gap-2" aria-hidden="true">
            <span className="h-12 flex-1 rounded-xl bg-[var(--sh-fill)]" />
            <span className="h-12 flex-1 rounded-xl bg-[var(--sh-line)]" />
            <span className="h-12 flex-1 rounded-xl bg-[var(--sh-primary)]" />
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
      className="w-full max-w-sm rounded-3xl border border-[var(--sh-edge)] p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <strong>Receipt</strong>
        <span className="text-sm text-[var(--sh-muted)]">#1024</span>
      </div>
      <Theme mode="light" className="rounded-2xl p-5">
        <div className="text-sm text-[var(--sh-muted)]">Amount received</div>
        <div className="mt-1 text-2xl font-semibold">250 USDC</div>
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
      className="rounded-3xl border border-[var(--sh-edge)] p-6"
    >
      <div className="text-sm text-[var(--sh-muted)]">System preference</div>
      <div className="mt-1 text-2xl font-medium" aria-live="polite">
        {dark ? "Dark" : "Light"} mode
      </div>
    </Theme>
  );
}
`,"./examples/Theme.jsx":`import React, { useState } from "react";
import { Button, Theme } from "../../src/index.tsx";

export default function Example() {
  const [light, setLight] = useState(false);
  return (
    <Theme
      mode={light ? "light" : "dark"}
      className="rounded-3xl border border-[var(--sh-edge)] p-6"
    >
      <Button onClick={() => setLight(!light)}>
        Use {light ? "dark" : "light"} theme
      </Button>
    </Theme>
  );
}
`,"./examples/ThemeSwitch/01-Appearance-preference.jsx":`import React, { useState } from "react";
import { Theme, ThemeSwitch, ListRow } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("light");
  return (
    <Theme mode={mode} className="w-full max-w-80 rounded-3xl px-4">
      <ListRow
        description={mode === "dark" ? "Dark mode" : "Light mode"}
        trailing={<ThemeSwitch mode={mode} onModeChange={setMode} />}
      >
        Appearance
      </ListRow>
    </Theme>
  );
}
`,"./examples/ThemeSwitch/02-Preview-and-reset.jsx":`import React, { useState } from "react";
import { Theme, ThemeSwitch, Button, Card } from "../../../src/index.tsx";

export default function Example() {
  const [mode, setMode] = useState("dark");
  return (
    <Theme mode={mode} className="w-full max-w-80 rounded-3xl">
      <Card className="grid gap-4">
        <span>Preview this card in either theme.</span>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <ThemeSwitch mode={mode} onModeChange={setMode} />
          <Button disabled={mode === "dark"} onClick={() => setMode("dark")}>
            Reset
          </Button>
        </div>
      </Card>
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
  const [saved, setSaved] = useState(() => new Date());
  return (
    <div className="grid justify-items-center gap-3">
      <span>
        Saved <TimeAgo date={saved} />
      </span>
      <Button onClick={() => setSaved(new Date())}>Save again</Button>
    </div>
  );
}
`,"./examples/TimeAgo/02-Future-date.jsx":`import React, { useState } from "react";
import { TimeAgo } from "../../../src/index.tsx";

export default function Example() {
  const [start] = useState(() => Date.now() + 3 * 60 * 60_000);
  return (
    <span>
      Session starts <TimeAgo date={start} />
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
import { TimeAgo } from "../../../src/index.tsx";

export default function Example() {
  const [now] = useState(() => Date.now());
  const events = [
    { name: "Published", date: now - 600000 },
    { name: "Reviewed", date: now - 7200000 },
    { name: "Created", date: now - 172800000 },
  ];
  return (
    <ol className="grid w-full max-w-72 gap-2">
      {events.map((event) => (
        <li key={event.name} className="flex flex-wrap justify-between gap-2">
          <span>{event.name}</span>
          <TimeAgo date={event.date} />
        </li>
      ))}
    </ol>
  );
}
`,"./examples/TimeAgo.jsx":`import React, { useState } from "react";
import { TimeAgo } from "../../src/index.tsx";

export default function Example() {
  const [updated] = useState(() => Date.now() - 5 * 60_000);
  return (
    <span>
      Updated <TimeAgo date={updated} />
    </span>
  );
}
`,"./examples/Toast/01-Message-tones.jsx":`import React from "react";
import { Toast } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="grid gap-2">
      <Toast tone="success">File uploaded</Toast>
      <Toast tone="warning">Storage almost full</Toast>
      <Toast tone="error">Upload failed</Toast>
    </div>
  );
}
`,"./examples/Toast/02-Undo-an-action.jsx":`import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

export default function Example() {
  const [archived, setArchived] = useState(false);
  return archived ? (
    <Toast
      action={
        <button type="button" onClick={() => setArchived(false)}>
          Undo
        </button>
      }
    >
      Note archived
    </Toast>
  ) : (
    <Button onClick={() => setArchived(true)}>Archive note</Button>
  );
}
`,"./examples/Toast/03-Stack-of-messages.jsx":`import React, { useState } from "react";
import { Button, Toast } from "../../../src/index.tsx";

const messages = [
  { text: "Export in progress", tone: "progress" },
  { text: "Review the document before you publish.", tone: "warning" },
  { text: "Report ready", tone: "success" },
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
    return <Button onClick={() => setStage("progress")}>Start export</Button>;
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
        {done ? "Export complete" : "Export in progress"}
      </Toast>
      {details && <p>File: monthly-report.csv</p>}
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
        {failed ? "Could not save the draft." : "Saving the draft"}
      </Toast>
      {details && (
        <p>
          {failed
            ? "The connection closed before the upload finished."
            : "The app will keep the local draft until the upload finishes."}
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
            {review ? "Hide" : "View"}
          </button>
        }
        onDismiss={() => {
          setReview(false);
          setShow(false);
        }}
      >
        A reward is ready to claim
      </Toast>
      {review && <p>Available reward: 25 points</p>}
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
        The service did not confirm the result. Check the activity log before
        you try again.
      </Toast>
      {details && <p>The last update came before the connection closed.</p>}
    </div>
  );
}
`,"./examples/Toast.jsx":`import React, { useState } from "react";
import { Toast, Button } from "../../src/index.tsx";
export default function Example() {
  const [show, setShow] = useState(true);
  return show ? (
    <Toast onDismiss={() => setShow(false)}>Preferences saved</Toast>
  ) : (
    <Button onClick={() => setShow(true)}>Show message</Button>
  );
}
`,"./examples/Tooltip/01-Help-icon.jsx":`import React from "react";
import { Tooltip } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex items-center gap-2">
      Network fee
      <Tooltip variant="info" label="About network fees">
        The network charges this fee to process a transfer.
      </Tooltip>
    </div>
  );
}
`,"./examples/Tooltip/02-Full-precision.jsx":`import React from "react";
import { Tooltip, formatUnits } from "../../../src/index.tsx";
export default function Example() {
  const exact = formatUnits(123456789n, 8);
  return <Tooltip label={exact + " BTC"}>≈ 1.23 BTC</Tooltip>;
}
`,"./examples/Tooltip/03-Related-terms.jsx":`import React from "react";
import { Tooltip } from "../../../src/index.tsx";
export default function Example() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Tooltip label="The amount you can use now.">Available</Tooltip>
      <Tooltip label="The amount reserved until confirmation.">Pending</Tooltip>
    </div>
  );
}
`,"./examples/Tooltip.jsx":`import React from "react";
import { Tooltip } from "../../src/index.tsx";
export default function Example() {
  return <Tooltip label="The total before fees.">Gross amount</Tooltip>;
}
`,"./examples/ValueChange/01-Exact-amount.jsx":`import React, { useState } from "react";
import { Button, ValueChange, formatUnits } from "../../../src/index.tsx";

export default function Example() {
  const [units, setUnits] = useState(1000000000000000000n);
  return (
    <div className="grid justify-items-center gap-3">
      <ValueChange value={units}>{formatUnits(units, 18)} ETH</ValueChange>
      <Button onClick={() => setUnits(units + 1n)}>Add one base unit</Button>
    </div>
  );
}
`,"./examples/ValueChange/02-Missing-data.jsx":`import React, { useState } from "react";
import { Button, ValueChange } from "../../../src/index.tsx";

export default function Example() {
  const [value, setValue] = useState(null);
  return (
    <div className="grid justify-items-center gap-3">
      <output>
        Available: <ValueChange value={value} />
      </output>
      <div className="flex flex-wrap justify-center gap-2">
        <Button variant="secondary" onClick={() => setValue(null)}>
          Clear
        </Button>
        <Button onClick={() => setValue((value ?? 0) + 1)}>Update</Button>
      </div>
    </div>
  );
}
`,"./examples/ValueChange/03-Independent-values.jsx":`import React, { useState } from "react";
import { Button, Stats, ValueChange } from "../../../src/index.tsx";

export default function Example() {
  const [done, setDone] = useState(3);
  return (
    <div className="grid w-full justify-items-center gap-4">
      <Stats>
        <Stats.Item label="Open" value={<ValueChange value={10 - done} />} />
        <Stats.Item label="Complete" value={<ValueChange value={done} />} />
      </Stats>
      <Button onClick={() => setDone(done === 10 ? 0 : done + 1)}>
        {done === 10 ? "Start again" : "Complete one"}
      </Button>
    </div>
  );
}
`,"./examples/ValueChange.jsx":`import React, { useState } from "react";
import { Button, ValueChange } from "../../src/index.tsx";

export default function Example() {
  const [count, setCount] = useState(25);
  return (
    <div className="flex items-center gap-4">
      <Button
        variant="secondary"
        aria-label="Decrease"
        onClick={() => setCount(count - 1)}
      >
        −
      </Button>
      <output className="min-w-12 text-center text-xl">
        <ValueChange value={count} />
      </output>
      <Button
        variant="secondary"
        aria-label="Increase"
        onClick={() => setCount(count + 1)}
      >
        +
      </Button>
    </div>
  );
}
`,"./examples/formatUnits/01-Exact-base-units.jsx":`import React from "react";
import { formatUnits } from "../../../src/format.ts";

export default function Example() {
  const amounts = ["1000000000000000001", "1", "0", "-1", null];
  return (
    <dl className="grid w-full max-w-lg gap-3 text-sm tabular-nums">
      {amounts.map((raw) => (
        <div key={raw ?? "missing"} className="flex flex-wrap justify-between gap-x-4">
          <dt className="text-[var(--sh-muted)]">{raw ?? "Unavailable"}</dt>
          <dd>{formatUnits(raw === null ? null : BigInt(raw), 18)}</dd>
        </div>
      ))}
    </dl>
  );
}
`,"./examples/formatUnits.jsx":`import React, { useId, useState } from "react";
import { formatUnits } from "../../src/format.ts";

export default function Example() {
  const id = useId();
  const [decimals, setDecimals] = useState(6);
  return (
    <div className="grid gap-3 text-center">
      <label htmlFor={id}>
      1250000 base units · {decimals} decimals
      </label>
      <input id={id}
        type="range"
        min="0"
        max="9"
        value={decimals}
        onChange={(event) => setDecimals(event.target.valueAsNumber)}
      />
      <output htmlFor={id} className="text-[26px]">{formatUnits(1250000n, decimals)}</output>
    </div>
  );
}
`,"./examples/shortenAddress/01-Copy-the-full-address.jsx":`import React, { useRef, useState } from "react";
import { IconButton, Input, shortenAddress } from "../../../src/index.tsx";

export default function Example() {
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  const field = useRef(null);
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setMessage("Address copied.");
    } catch {
      field.current.select();
      setMessage("Copy the selected address manually.");
    }
  }

  return (
    <div className="grid w-full max-w-sm gap-2">
      <div className="flex items-center gap-2">
        <Input ref={field} readOnly aria-label="Full address" value={address}
          className="min-w-0 flex-1 font-mono" onFocus={event=>event.target.select()} />
        <IconButton aria-label="Copy full address" variant="secondary" onClick={copy}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
            <rect x="8" y="8" width="13" height="13" rx="3"/>
            <path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>
          </svg>
        </IconButton>
      </div>
      <output className="text-sm text-[var(--sh-muted)]">{message || shortenAddress(address)}</output>
    </div>
  );
}
`,"./examples/shortenAddress.jsx":`import React, { useId, useState } from "react";
import { shortenAddress } from "../../src/format.ts";

export default function Example() {
  const id = useId();
  const [head, setHead] = useState(6);
  const address = "0x1234567890abcdef1234567890abcdef12345678";
  return (
    <div className="grid gap-3 text-center">
      <label htmlFor={id}>
      Prefix length · {head}
      </label>
      <input id={id}
        type="range"
        min="2"
        max="10"
        value={head}
        onChange={(event) => setHead(event.target.valueAsNumber)}
      />
      <output htmlFor={id} className="font-mono text-lg">
        {shortenAddress(address, head)}
      </output>
    </div>
  );
}
`}),so=[{name:`Theme`,group:`Foundations`,description:`Set light or dark colors for a section of the page.`,element:`div`,props:[[`mode`,`"light" | "dark"`,`"dark"`,`Sets the palette for this section and its controls.`]],tip:`Import the stylesheet once. Place a Theme around the controls that share a palette.`,keywords:`color mode css variables tokens provider`},{name:`Button`,group:`Actions`,description:`Give the main action more emphasis than secondary actions.`,element:`button`,props:io,tip:`Set type="submit" explicitly when the button submits a form.`,keywords:`primary secondary ghost submit disabled`},{name:`IconButton`,group:`Actions`,description:`Use a single icon for a familiar action.`,element:`button`,props:[[`aria-label`,`string`,`Required`,`Gives the icon an accessible name.`],...io],tip:`Keep the name stable for a toggle. Use aria-pressed to announce the state.`,keywords:`icon action favorite star toggle`},{name:`AssetButton`,group:`Actions`,description:`Choose an asset directly or open a picker to search a longer list.`,element:`button`,props:[[`icon`,`ReactNode`,`—`,`Displays artwork before the symbol and applies the selected style. Omit it for the empty state.`],[`showChevron`,`boolean`,`true`,`Show the arrow when this button opens a picker. Hide it for direct actions.`],ro],tip:`Pass the full symbol as children. Use aria-pressed for a direct choice and aria-haspopup for a dialog.`,keywords:`token picker select trigger currency symbol`},{name:`Input`,group:`Inputs`,description:`Collect text with a standard HTML input.`,element:`input`,props:[],tip:`Keep the label visible. Set aria-invalid to true to show the error border.`,keywords:`text field search form invalid`},{name:`AmountInput`,group:`Inputs`,description:`Pair a decimal text field with an asset and optional hint.`,element:`input`,props:[[`label`,`string`,`Required`,`The visible label for the amount.`],[`asset`,`ReactNode`,`Required`,`The symbol or selector beside the amount.`],[`hint`,`ReactNode`,`—`,`Describes the amount below the field and to assistive technology.`],[`value`,`string`,`—`,`Controls the decimal text. Preserve partial values while the user types.`],[`defaultValue`,`string`,`—`,`Sets the initial text for an uncontrolled field.`],[`id`,`string`,`Generated ID`,`Connects the input to its visible label.`],[`placeholder`,`string`,`"0"`,`Appears when the field is empty.`]],tip:`The field uses a text input with a decimal keyboard. The example uses cryptocurrency-icons for artwork. Keep partial decimals as text. Validate precision and limits before you accept the value.`,keywords:`token balance currency quantity number numeric decimal field`},{name:`RadioGroup`,group:`Inputs`,description:`Select one form value. Use Tabs when each option opens a separate panel.`,element:`div`,props:[[`label`,`string`,`Required`,`Gives the radio group an accessible name.`],[`options`,`readonly { value: string; label: string; disabled?: boolean }[]`,`Required`,`Provide a unique value for each option.`],[`value`,`string`,`Required`,`Selects the option with this value.`],[`onChange`,`(value: string) => void`,`Required`,`Receives the selected value.`],[`disabled`,`boolean`,`false`,`Disables all options.`],[`name`,`string`,`Generated ID`,`Groups the radio inputs and sets the field name.`]],tip:`Use the arrow keys to change the selection after the group receives focus.`,keywords:`radio group toggle choice switch range segmented control`},...ma,{name:`Badge`,group:`Display`,description:`Pair a short status label with a color.`,element:`span`,props:[[`tone`,`"neutral" | "success" | "warning" | "error"`,`"neutral"`,`Sets the color of the status label.`]],tip:`Use text that conveys the status without color.`,keywords:`status chip pill tag success warning error`},{name:`Skeleton`,group:`Display`,description:`Reserve space for content while the first result loads.`,element:`div`,props:[],tip:`The placeholder stays hidden from assistive technology. Announce progress once on a parent element. Keep existing data visible during a refresh.`,keywords:`loading shimmer placeholder pulse`},{name:`formatUnits`,group:`Utilities`,description:`Convert integer base units to an exact decimal string.`,props:[[`value`,`bigint | null | undefined`,`Integer base units. Missing values return an em dash.`],[`decimals`,`number`,`Integer from 0 through 255.`],[`returns`,`string`,`Exact decimal text without redundant fractional zeros.`]],tip:`Pass the asset precision from a trusted source. Keep the amount as a bigint.`,keywords:`number amount precision bigint decimals token`},{name:`shortenAddress`,group:`Utilities`,description:`Keep both ends of a long identifier visible.`,props:[[`address`,`string`,`Full address or identifier.`],[`head`,`number`,`Positive integer. Defaults to 6.`],[`tail`,`number`,`Positive integer. Defaults to 4.`],[`returns`,`string`,`Uses a middle ellipsis only if it saves space.`]],tip:`Use the original address for copy actions and identity checks.`,keywords:`wallet hash ellipsis truncate identifier`},...ya,...va,...pa,{name:`ValueChange`,group:`Data display`,element:`span`,description:`Highlight increases and decreases without delaying the new value.`,props:[[`value`,`number | bigint | null | undefined`,`Required`,`The number to compare. Missing values show an em dash and reset the comparison.`],[`children`,`ReactNode`,`String(value)`,`Display a formatted version of the value.`]],keywords:`price update change flash movement highlight animation increase decrease`,tip:`Set a React key when the identity of the item changes. Include a sign or a label when the direction matters.`},...ba,...Sa,...Ta,...Ea,...no].map(e=>{function t(e){return{Example:ao[e],code:oo[e].replace(/(?:\.\.\/)+src\/(index\.tsx|format\.ts)/g,(e,t)=>t===`format.ts`?`hush-ui/format`:`hush-ui`)}}let n=Object.keys(ao).filter(t=>t.startsWith(`./examples/`+e.name+`/`)).sort().map(e=>{let n=e.split(`/`).pop().replace(/^\d+-/,``).replace(/\.jsx$/,``);return{id:n.toLowerCase(),title:n.replaceAll(`-`,` `),...t(e)}});return{...e,...t(`./examples/`+e.name+`.jsx`),variations:n}}),co=`modulepreload`,lo=function(e,t){return new URL(e,t).href},uo={},fo={},po=function(e){return e.pathname.endsWith(`.css`)},mo=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},ho=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=lo(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=po(i);return mo(uo,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?fo[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:co,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete fo[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(fo[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},go=C.lazy(()=>ho(()=>import(`./source-Bbmdz_se.js`),[],import.meta.url)),_o=[`Actions`,`Inputs`,`Display`,`Typography`,`Data display`,`Navigation`,`Overlays`,`Feedback`,`Foundations`,`Utilities`].filter(e=>so.some(t=>t.group===e)),vo=_o.flatMap(e=>so.filter(t=>t.group===e)),yo=`https://github.com/DannyDelott/hush-ui`,bo=e=>e[0].toLowerCase()===e[0]?e:e.replace(/([a-z])([A-Z])/g,`$1 $2`),xo=(e,t)=>[e.name,bo(e.name),e.group,e.keywords,...(e.parts??[]).flatMap(e=>[e.name,e.name.replace(`.`,``)]),e.description,...e.variations.map(e=>e.title)].join(` `).toLowerCase().includes(t.trim().toLowerCase()),So=()=>{let e=location.hash.slice(1).split(`/`)[0];return e===`EmptyState`?`NonIdealState`:e===`SegmentedControl`?`RadioGroup`:e||`components`};function Co({text:e}){let[t,n]=C.useState(`Copy`);return O.jsxs(`button`,{className:`tool`,onClick:async()=>{try{await navigator.clipboard.writeText(e),n(`Copied`)}catch{n(`Select code to copy`)}setTimeout(()=>n(`Copy`),1800)},children:[t===`Copied`?O.jsx(ve,{}):O.jsx(ut,{}),O.jsx(`span`,{"aria-live":`polite`,children:t})]})}function wo({text:e,lang:t}){return O.jsx(C.Suspense,{fallback:O.jsx(`div`,{className:`source`,children:O.jsx(`pre`,{children:e})}),children:O.jsx(go,{text:e,lang:t})})}function To({text:e,lang:t}){return O.jsxs(`div`,{className:`frame`,children:[O.jsxs(`div`,{className:`tools`,children:[O.jsx(`b`,{children:t||`JSX`}),O.jsx(Co,{text:e})]}),O.jsx(wo,{text:e,lang:t})]})}function Eo(){return O.jsxs(O.Fragment,{children:[O.jsx(`h1`,{children:`Installation`}),O.jsx(`p`,{className:`lead`,children:`Use Hush UI with React 18.2 or 19 and Tailwind CSS 4.`}),O.jsx(`h2`,{children:`Install the package`}),O.jsx(`p`,{children:`Install the tagged release from GitHub. The package includes TypeScript declarations and a single stylesheet.`}),O.jsx(To,{lang:`shell`,text:`npm install tailwindcss@^4 github:DannyDelott/hush-ui#v0.4.1`}),O.jsx(`h2`,{children:`Set the theme`}),O.jsx(`p`,{children:`Add both imports to the CSS file that Tailwind processes. Wrap your controls in a Theme.`}),O.jsx(To,{lang:`css`,text:`@import "tailwindcss";
@import "hush-ui/style.css";`}),O.jsx(To,{text:`import { Theme, Button } from "hush-ui";

export default function App() {
  return (
    <Theme mode="light">
      <Button onClick={() => alert("Saved")}>Save</Button>
    </Theme>
  );
}`}),O.jsx(`h2`,{children:`Choose fonts`}),O.jsxs(`p`,{children:[`Set `,O.jsx(`code`,{children:`--sh-font`}),` and `,O.jsx(`code`,{children:`--sh-mono`}),` on your theme to use your own fonts. These docs use Inter. The package includes no font files.`]}),O.jsx(To,{lang:`css`,text:`.sh-theme {
  --sh-font: "Inter", sans-serif;
  --sh-mono: ui-monospace, monospace;
}`}),O.jsxs(`p`,{children:[`See `,O.jsx(`a`,{href:`#Heading`,children:`Heading`}),`, `,O.jsx(`a`,{href:`#Text`,children:`Text`}),` and`,` `,O.jsx(`a`,{href:`#DataText`,children:`Data Text`}),` for the type scale.`]})]})}function es({entry:e}){let{Example:t,code:n}=e,[r,i]=C.useState(!1),[a,o]=C.useState(0);return O.jsxs(`div`,{className:`frame`,children:[O.jsxs(`div`,{className:`tools`,children:[O.jsx(`div`,{children:[`Preview`,`Code`].map((e,t)=>O.jsxs(`button`,{className:`tool`,"aria-pressed":r===!!t,onClick:()=>i(!!t),children:[t?O.jsx(ct,{}):O.jsx(ft,{}),e]},e))}),O.jsxs(`div`,{children:[!r&&O.jsx(`button`,{className:`tool`,"aria-label":`Reset example`,title:`Reset example`,onClick:()=>o(a+1),children:O.jsx(on,{})}),O.jsx(Co,{text:n})]})]}),O.jsx(`div`,{hidden:r,children:O.jsx(`div`,{className:`stage dots`,children:O.jsx(t,{},a)})}),r&&O.jsx(wo,{text:n})]})}function ts({entry:e,utility:t=!1,part:n=!1}){return O.jsxs(O.Fragment,{children:[n&&O.jsxs(O.Fragment,{children:[O.jsx(`h3`,{className:`mt-7 mb-2 text-lg font-semibold`,children:O.jsx(`code`,{children:e.name})}),O.jsx(`p`,{children:e.description})]}),e.element&&O.jsxs(`p`,{className:`element`,children:[`Renders`,` `,e.name===`RadioGroup`?`a group of radio inputs inside `:e.name===`AmountInput`?`a labelled `:``,O.jsxs(`code`,{children:[`<`,e.element,`>`]}),`.`,e.props.length===0&&!n&&` This component has no custom props.`]}),e.props.length>0&&O.jsx(`div`,{className:`scroll`,children:O.jsxs(`table`,{children:[O.jsx(`thead`,{children:O.jsxs(`tr`,{children:[O.jsx(`th`,{children:t?`Name`:`Prop`}),O.jsx(`th`,{children:`Type`}),O.jsx(`th`,{children:t?`Description`:`Default`})]})}),O.jsx(`tbody`,{children:e.props.map(([e,n,r,i])=>O.jsxs(`tr`,{children:[O.jsx(`td`,{children:i?O.jsxs(`details`,{children:[O.jsxs(`summary`,{children:[O.jsx(`code`,{children:e}),r===`Required`&&O.jsx(`small`,{children:`Required`}),O.jsx(`span`,{"aria-hidden":`true`,children:`ⓘ`})]}),O.jsx(`div`,{children:i})]}):O.jsx(`code`,{children:e})}),O.jsx(`td`,{children:O.jsx(`code`,{children:n})}),O.jsx(`td`,{children:t?r:O.jsxs(O.Fragment,{children:[O.jsx(`span`,{className:`mobile-default`,children:`Default `}),O.jsx(`code`,{children:r===`Required`?`—`:r})]})})]},e))})]})})]})}function ns({entry:e}){let t=vo.indexOf(e),n=e.group===`Utilities`;return O.jsxs(O.Fragment,{children:[O.jsxs(`div`,{className:`crumb`,children:[O.jsx(`a`,{href:`#components`,children:`Components`}),O.jsx(we,{}),e.group]}),O.jsx(`h1`,{children:bo(e.name)}),O.jsx(`p`,{className:`lead`,children:e.description}),e.variations.length>0&&O.jsxs(`div`,{className:`jump-links`,"aria-label":`On this page`,children:[e.name===`AssetButton`&&O.jsx(`a`,{href:`#AssetButton/without-a-picker`,children:`Without a picker`}),O.jsx(`a`,{href:`#`+e.name+`/api-reference`,children:n?`Parameters`:`API Reference`}),e.variations.map(t=>O.jsx(`a`,{href:`#`+e.name+`/`+t.id,children:t.title},t.id))]}),O.jsxs(`section`,{"aria-label":`Basic example`,id:e.name===`AssetButton`?`AssetButton/without-a-picker`:void 0,children:[e.name===`AssetButton`&&O.jsx(`h2`,{children:`Without a picker`}),O.jsx(es,{entry:e})]}),[e,...e.variations].some(e=>e.code.includes(`cryptocurrency-icons/`))&&O.jsxs(`p`,{children:[`Install the example icons with`,` `,O.jsx(`code`,{children:`npm install cryptocurrency-icons`}),`.`]}),[e,...e.variations].some(e=>e.code.includes(`lucide-react`))&&O.jsxs(`p`,{children:[`Install the example icons with `,O.jsx(`code`,{children:`npm install lucide-react`}),`.`]}),O.jsx(`h2`,{id:e.name+`/api-reference`,children:n?`Parameters`:`API Reference`}),O.jsx(ts,{entry:e,utility:n}),e.parts?.map(e=>O.jsx(ts,{entry:e,part:!0},e.name)),e.variations.length>0&&O.jsxs(O.Fragment,{children:[O.jsx(`h2`,{children:`Examples`}),e.variations.map(t=>O.jsxs(`section`,{className:`variation`,id:e.name+`/`+t.id,"aria-label":t.title,children:[O.jsx(`h3`,{children:O.jsx(`a`,{href:`#`+e.name+`/`+t.id,children:t.title})}),O.jsx(es,{entry:t})]},t.id))]}),O.jsx(`h2`,{children:`Usage`}),O.jsx(`p`,{children:e.tip}),e.group!==`Utilities`&&O.jsxs(`p`,{children:[`See `,O.jsx(`a`,{href:`#install`,children:`Installation`}),` for the stylesheet and theme setup.`]}),O.jsx(`footer`,{className:`page-links`,children:[-1,1].map(e=>{let n=vo[t+e];return n?O.jsxs(`a`,{href:`#`+n.name,children:[e<0&&O.jsx(ce,{}),bo(n.name),e>0&&O.jsx(ue,{})]},e):O.jsx(`span`,{},e)})})]})}function rs({name:e}){switch(e){case`Button`:return O.jsxs(O.Fragment,{children:[O.jsxs(k,{children:[`Continue `,O.jsx(ue,{size:15})]}),O.jsx(k,{variant:`secondary`,children:`Back`})]});case`IconButton`:return O.jsx(O.Fragment,{children:[rn,gt,un].map((e,t)=>O.jsx(Sn,{"aria-label":`Example`,variant:t?`secondary`:`primary`,children:O.jsx(e,{size:18})},t))});case`AssetButton`:return O.jsx(tr,{icon:O.jsx(`img`,{src:bi,alt:``}),children:`USDC`});case`Input`:return O.jsx(wn,{readOnly:!0,placeholder:`Search assets`,className:`max-w-[190px]`});case`AmountInput`:return O.jsx(`div`,{className:`w-[244px] shrink-0 scale-[.84]`,children:O.jsx(Tn,{label:`Amount`,readOnly:!0,defaultValue:`2.50`,asset:O.jsxs(`span`,{className:`flex items-center gap-1.5`,children:[O.jsx(`img`,{src:xi,alt:``,width:26,height:26}),`ETH`]}),hint:`$5,000.00`})});case`RadioGroup`:return O.jsx(En,{label:`Interval`,options:[`Day`,`Week`,`Month`].map(e=>({label:e,value:e})),value:`Week`,onChange:()=>{}});case`Table`:case`SortHeader`:return O.jsx(`div`,{className:`w-full px-4`,children:O.jsxs(j,{compact:!0,label:`Balances`,children:[O.jsx(`thead`,{children:O.jsxs(`tr`,{children:[e===`Table`?O.jsx(`th`,{scope:`col`,children:`Asset`}):O.jsx(rr,{direction:`ascending`,onSort:()=>{},children:`Asset`}),O.jsx(`th`,{scope:`col`,className:`text-end`,children:`Balance`})]})}),O.jsxs(`tbody`,{children:[O.jsxs(`tr`,{children:[O.jsx(`td`,{children:`BTC`}),O.jsx(`td`,{className:`text-end`,children:`0.014`})]}),O.jsxs(`tr`,{children:[O.jsx(`td`,{children:`ETH`}),O.jsx(`td`,{className:`text-end`,children:`2.75`})]})]})]})});case`NonIdealState`:return O.jsx(ui,{variant:`compact`,title:`No results`,description:`Try a different search.`});case`Stats`:return O.jsx(`div`,{className:`w-full px-4`,children:O.jsxs(F,{variant:`compact`,children:[O.jsx(F.Item,{label:`Balance`,value:`$8.67`,tone:`success`}),O.jsx(F.Item,{label:`Accounts`,value:`1`})]})});case`Card`:return O.jsxs(P,{className:`w-[174px] p-4.5`,children:[O.jsx(`small`,{children:`Balance`}),O.jsx(`div`,{className:`text-[22px] font-semibold`,children:`1,024.00`})]});case`Badge`:return O.jsxs(O.Fragment,{children:[O.jsx(Cn,{tone:`success`,children:`Active`}),O.jsx(Cn,{tone:`warning`,children:`Pending`})]});case`Skeleton`:return O.jsxs(`div`,{className:`grid w-[164px] gap-2.5`,children:[O.jsx(er,{className:`w-1/2`}),O.jsx(er,{}),O.jsx(er,{className:`w-4/5`})]});case`Theme`:return O.jsx(O.Fragment,{children:[`light`,`dark`].map(e=>O.jsx(xn,{mode:e,className:`rounded-2xl border border-[var(--sh-edge)] px-5.5 py-4 text-[28px]`,children:`Aa`},e))});case`formatUnits`:case`shortenAddress`:return O.jsx(`code`,{children:e===`formatUnits`?`1234500n → 1.2345`:`0x1234…cdef`});default:{let t=vo.find(t=>t.name===e).Example;return O.jsx(`div`,{className:`flex w-full min-w-0 items-center justify-center px-4`,children:O.jsx(t,{})})}}}function is(){let[e,t]=C.useState(`All`);return O.jsxs(O.Fragment,{children:[O.jsx(`h1`,{children:`Components`}),O.jsx(`p`,{className:`lead`,children:`Explore the controls and utilities. Select one to try it and copy the code.`}),O.jsx(`div`,{className:`filters`,children:[`All`,..._o].map(n=>O.jsx(`button`,{"aria-pressed":n===e,onClick:()=>t(n),children:n},n))}),O.jsx(`div`,{className:`catalog-grid`,children:vo.filter(t=>e===`All`||t.group===e).map(e=>O.jsxs(`div`,{className:`tile`,children:[O.jsx(`div`,{inert:!0,"aria-hidden":`true`,className:`sample dots`,children:O.jsx(rs,{name:e.name})}),O.jsxs(`a`,{href:`#`+e.name,children:[bo(e.name),O.jsx(fe,{})]})]},e.name))})]})}yn.createRoot(document.querySelector(`#root`)).render(O.jsx(function(){let[e,t]=C.useState(So),[n,r]=C.useState(()=>{try{return localStorage.getItem(`mode`)===`light`?`light`:`dark`}catch{return`dark`}}),[i,a]=C.useState(``),[o,s]=C.useState(!1),c=C.useRef(null),l=C.useRef(null),u=vo.find(t=>t.name===e);C.useEffect(()=>{let e=matchMedia(`(max-width: 830px)`),n=()=>s(!1);e.addEventListener(`change`,n);let r=()=>{let e=document.getElementById(location.hash.slice(1));e?e.scrollIntoView():window.scrollTo(0,0)};r();let i=()=>{t(So()),document.activeElement!==c.current&&a(``),s(!1),requestAnimationFrame(r)},o=t=>{(t.metaKey||t.ctrlKey)&&t.key.toLowerCase()===`k`&&(t.preventDefault(),s(e.matches),requestAnimationFrame(()=>c.current.focus())),t.key===`Escape`&&(c.current===document.activeElement||document.querySelector(`.sidebar.open`))&&(s(!1),a(``),c.current.blur(),e.matches&&!document.querySelector(`dialog[open]`)&&l.current.focus())};return window.addEventListener(`hashchange`,i),window.addEventListener(`keydown`,o),()=>{e.removeEventListener(`change`,n),window.removeEventListener(`hashchange`,i),window.removeEventListener(`keydown`,o)}},[]),C.useEffect(()=>{document.title=(u?bo(u.name):e===`install`?`Installation`:e===`Colors`?`Colors`:`Components`)+` · Hush UI`,document.documentElement.dataset.mode=n;try{localStorage.setItem(`mode`,n)}catch{}},[n,e]);let d={name:`Colors`,group:`Foundations`,keywords:`palette swatches color tokens colours themes`,variations:[]},f=[d,...vo].filter(e=>xo(e,i)),p=i.trim().toLowerCase().replaceAll(` `,``),m=f.find(e=>e.name.toLowerCase()===p)??f.find(e=>e.name.toLowerCase().startsWith(p))??f[0],h=(t,n,r)=>O.jsxs(`a`,{href:`#`+t,"aria-current":e===t?`page`:void 0,onClick:()=>{s(!1),a(``)},children:[r,n]},t);return O.jsxs(xn,{mode:n,className:`docs`,children:[O.jsxs(`header`,{className:`bar`,children:[O.jsx(`button`,{ref:l,className:`tool mobile`,"aria-label":`Toggle navigation`,"aria-expanded":o,onClick:()=>s(!o),children:o?O.jsx(gn,{}):O.jsx(wt,{})}),O.jsxs(`a`,{className:`brand`,href:`#components`,children:[O.jsx(`img`,{width:`32`,height:`32`,src:Si,alt:``}),`Hush UI`]}),O.jsx(`small`,{className:`version`,children:`v0.4.1`}),O.jsxs(`div`,{className:`right`,children:[O.jsxs(`a`,{href:yo,target:`_blank`,rel:`noreferrer`,children:[`GitHub `,O.jsx(fe,{})]}),O.jsx(ci,{mode:n,onModeChange:r})]})]}),O.jsxs(`div`,{className:`layout`,children:[o&&O.jsx(`button`,{className:`shade`,"aria-label":`Close navigation`,onClick:()=>s(!1)}),O.jsxs(`nav`,{className:o?`sidebar open`:`sidebar`,"aria-label":`Documentation`,children:[O.jsxs(`div`,{className:`search`,children:[O.jsx(cn,{}),O.jsx(`input`,{type:`search`,placeholder:`Search docs`,"aria-label":`Search docs`,ref:c,value:i,onChange:e=>a(e.target.value),onKeyDown:e=>{e.key===`Enter`&&p&&f.length&&(location.hash=m.name,a(``),s(!1))}}),!i&&O.jsx(`kbd`,{children:`⌘ K`})]}),!i&&O.jsxs(O.Fragment,{children:[h(`install`,`Installation`,O.jsx(me,{})),h(`components`,`Components`,O.jsx(vt,{}))]}),f.includes(d)&&h(`Colors`,`Colors`,O.jsx(tn,{})),_o.map(e=>f.some(t=>t!==d&&t.group===e)&&O.jsxs(`section`,{children:[O.jsx(`h3`,{children:e}),f.filter(t=>t!==d&&t.group===e).map(e=>h(e.name,bo(e.name)))]},e)),!f.length&&O.jsx(`p`,{children:`No results. Try “amount” or “button”.`})]}),O.jsx(`main`,{inert:o||void 0,children:u?O.jsx(ns,{entry:u}):e===`Colors`?O.jsx(Ti,{}):e===`install`?O.jsx(Eo,{}):O.jsx(is,{})},e)]})]})},{}));export{c as i,u as n,o as r,vn as t};