import{r as Pe,a as c,R as Ce,j as l,m as Se}from"./page-B7vJBCg0.js";Pe();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function O(){return O=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},O.apply(null,arguments)}var C;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(C||(C={}));const ee="popstate";function Le(e){e===void 0&&(e={});function t(a,o){let{pathname:i="/",search:d="",hash:s=""}=E(a.location.hash.substr(1));return!i.startsWith("/")&&!i.startsWith(".")&&(i="/"+i),q("",{pathname:i,search:d,hash:s},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(a,o){let i=a.document.querySelector("base"),d="";if(i&&i.getAttribute("href")){let s=a.location.href,u=s.indexOf("#");d=u===-1?s:s.slice(0,u)}return d+"#"+(typeof o=="string"?o:U(o))}function r(a,o){Y(a.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(o)+")")}return Ae(t,n,r,e)}function b(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Y(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Re(){return Math.random().toString(36).substr(2,8)}function te(e,t){return{usr:e.state,key:e.key,idx:t}}function q(e,t,n,r){return n===void 0&&(n=null),O({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?E(t):t,{state:n,key:t&&t.key||r||Re()})}function U(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function E(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function Ae(e,t,n,r){r===void 0&&(r={});let{window:a=document.defaultView,v5Compat:o=!1}=r,i=a.history,d=C.Pop,s=null,u=h();u==null&&(u=0,i.replaceState(O({},i.state,{idx:u}),""));function h(){return(i.state||{idx:null}).idx}function p(){d=C.Pop;let f=h(),k=f==null?null:f-u;u=f,s&&s({action:d,location:x.location,delta:k})}function m(f,k){d=C.Push;let g=q(x.location,f,k);n&&n(g,f),u=h()+1;let y=te(g,u),j=x.createHref(g);try{i.pushState(y,"",j)}catch(P){if(P instanceof DOMException&&P.name==="DataCloneError")throw P;a.location.assign(j)}o&&s&&s({action:d,location:x.location,delta:1})}function N(f,k){d=C.Replace;let g=q(x.location,f,k);n&&n(g,f),u=h();let y=te(g,u),j=x.createHref(g);i.replaceState(y,"",j),o&&s&&s({action:d,location:x.location,delta:0})}function v(f){let k=a.location.origin!=="null"?a.location.origin:a.location.href,g=typeof f=="string"?f:U(f);return g=g.replace(/ $/,"%20"),b(k,"No window.location.(origin|href) available to create URL for href: "+g),new URL(g,k)}let x={get action(){return d},get location(){return e(a,i)},listen(f){if(s)throw new Error("A history only accepts one active listener");return a.addEventListener(ee,p),s=f,()=>{a.removeEventListener(ee,p),s=null}},createHref(f){return t(a,f)},createURL:v,encodeLocation(f){let k=v(f);return{pathname:k.pathname,search:k.search,hash:k.hash}},push:m,replace:N,go(f){return i.go(f)}};return x}var ne;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(ne||(ne={}));function Ee(e,t,n){return n===void 0&&(n="/"),Ie(e,t,n)}function Ie(e,t,n,r){let a=typeof t=="string"?E(t):t,o=I(a.pathname||"/",n);if(o==null)return null;let i=le(e);Oe(i);let d=null,s=He(o);for(let u=0;d==null&&u<i.length;++u)d=De(i[u],s);return d}function le(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let a=(o,i,d)=>{let s={relativePath:d===void 0?o.path||"":d,caseSensitive:o.caseSensitive===!0,childrenIndex:i,route:o};s.relativePath.startsWith("/")&&(b(s.relativePath.startsWith(r),'Absolute route path "'+s.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),s.relativePath=s.relativePath.slice(r.length));let u=S([r,s.relativePath]),h=n.concat(s);o.children&&o.children.length>0&&(b(o.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+u+'".')),le(o.children,t,h,u)),!(o.path==null&&!o.index)&&t.push({path:u,score:Me(u,o.index),routesMeta:h})};return e.forEach((o,i)=>{var d;if(o.path===""||!((d=o.path)!=null&&d.includes("?")))a(o,i);else for(let s of ce(o.path))a(o,i,s)}),t}function ce(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,a=n.endsWith("?"),o=n.replace(/\?$/,"");if(r.length===0)return a?[o,""]:[o];let i=ce(r.join("/")),d=[];return d.push(...i.map(s=>s===""?o:[o,s].join("/"))),a&&d.push(...i),d.map(s=>e.startsWith("/")&&s===""?"/":s)}function Oe(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:_e(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const Te=/^:[\w-]+$/,Be=3,Fe=2,Ue=1,$e=10,We=-2,re=e=>e==="*";function Me(e,t){let n=e.split("/"),r=n.length;return n.some(re)&&(r+=We),t&&(r+=Fe),n.filter(a=>!re(a)).reduce((a,o)=>a+(Te.test(o)?Be:o===""?Ue:$e),r)}function _e(e,t){return e.length===t.length&&e.slice(0,-1).every((r,a)=>r===t[a])?e[e.length-1]-t[t.length-1]:0}function De(e,t,n){let{routesMeta:r}=e,a={},o="/",i=[];for(let d=0;d<r.length;++d){let s=r[d],u=d===r.length-1,h=o==="/"?t:t.slice(o.length)||"/",p=G({path:s.relativePath,caseSensitive:s.caseSensitive,end:u},h),m=s.route;if(!p)return null;Object.assign(a,p.params),i.push({params:a,pathname:S([o,p.pathname]),pathnameBase:ze(S([o,p.pathnameBase])),route:m}),p.pathnameBase!=="/"&&(o=S([o,p.pathnameBase]))}return i}function G(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Je(e.path,e.caseSensitive,e.end),a=t.match(n);if(!a)return null;let o=a[0],i=o.replace(/(.)\/+$/,"$1"),d=a.slice(1);return{params:r.reduce((u,h,p)=>{let{paramName:m,isOptional:N}=h;if(m==="*"){let x=d[p]||"";i=o.slice(0,o.length-x.length).replace(/(.)\/+$/,"$1")}const v=d[p];return N&&!v?u[m]=void 0:u[m]=(v||"").replace(/%2F/g,"/"),u},{}),pathname:o,pathnameBase:i,pattern:e}}function Je(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),Y(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],a="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(i,d,s)=>(r.push({paramName:d,isOptional:s!=null}),s?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),a+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?a+="\\/*$":e!==""&&e!=="/"&&(a+="(?:(?=\\/|$))"),[new RegExp(a,t?void 0:"i"),r]}function He(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Y(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function I(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}function Ve(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:a=""}=typeof e=="string"?E(e):e,o;return n?(n=pe(n),n.startsWith("/")?o=ae(n.substring(1),"/"):o=ae(n,t)):o=t,{pathname:o,search:qe(r),hash:Ge(a)}}function ae(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(a=>{a===".."?n.length>1&&n.pop():a!=="."&&n.push(a)}),n.length>1?n.join("/"):"/"}function K(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Ke(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function de(e,t){let n=Ke(e);return t?n.map((r,a)=>a===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function ue(e,t,n,r){r===void 0&&(r=!1);let a;typeof e=="string"?a=E(e):(a=O({},e),b(!a.pathname||!a.pathname.includes("?"),K("?","pathname","search",a)),b(!a.pathname||!a.pathname.includes("#"),K("#","pathname","hash",a)),b(!a.search||!a.search.includes("#"),K("#","search","hash",a)));let o=e===""||a.pathname==="",i=o?"/":a.pathname,d;if(i==null)d=n;else{let p=t.length-1;if(!r&&i.startsWith("..")){let m=i.split("/");for(;m[0]==="..";)m.shift(),p-=1;a.pathname=m.join("/")}d=p>=0?t[p]:"/"}let s=Ve(a,d),u=i&&i!=="/"&&i.endsWith("/"),h=(o||i===".")&&n.endsWith("/");return!s.pathname.endsWith("/")&&(u||h)&&(s.pathname+="/"),s}const pe=e=>e.replace(/\/\/+/g,"/"),S=e=>pe(e.join("/")),ze=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),qe=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,Ge=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function Xe(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const he=["post","put","patch","delete"];new Set(he);const Qe=["get",...he];new Set(Qe);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function T(){return T=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},T.apply(null,arguments)}const W=c.createContext(null),fe=c.createContext(null),R=c.createContext(null),M=c.createContext(null),w=c.createContext({outlet:null,matches:[],isDataRoute:!1}),me=c.createContext(null);function Ye(e,t){let{relative:n}=t===void 0?{}:t;B()||b(!1);let{basename:r,navigator:a}=c.useContext(R),{hash:o,pathname:i,search:d}=_(e,{relative:n}),s=i;return r!=="/"&&(s=i==="/"?r:S([r,i])),a.createHref({pathname:s,search:d,hash:o})}function B(){return c.useContext(M)!=null}function F(){return B()||b(!1),c.useContext(M).location}function ge(e){c.useContext(R).static||c.useLayoutEffect(e)}function Ze(){let{isDataRoute:e}=c.useContext(w);return e?mt():et()}function et(){B()||b(!1);let e=c.useContext(W),{basename:t,future:n,navigator:r}=c.useContext(R),{matches:a}=c.useContext(w),{pathname:o}=F(),i=JSON.stringify(de(a,n.v7_relativeSplatPath)),d=c.useRef(!1);return ge(()=>{d.current=!0}),c.useCallback(function(u,h){if(h===void 0&&(h={}),!d.current)return;if(typeof u=="number"){r.go(u);return}let p=ue(u,JSON.parse(i),o,h.relative==="path");e==null&&t!=="/"&&(p.pathname=p.pathname==="/"?t:S([t,p.pathname])),(h.replace?r.replace:r.push)(p,h.state,h)},[t,r,i,o,e])}const tt=c.createContext(null);function nt(e){let t=c.useContext(w).outlet;return t&&c.createElement(tt.Provider,{value:e},t)}function rt(){let{matches:e}=c.useContext(w),t=e[e.length-1];return t?t.params:{}}function _(e,t){let{relative:n}=t===void 0?{}:t,{future:r}=c.useContext(R),{matches:a}=c.useContext(w),{pathname:o}=F(),i=JSON.stringify(de(a,r.v7_relativeSplatPath));return c.useMemo(()=>ue(e,JSON.parse(i),o,n==="path"),[e,i,o,n])}function at(e,t){return ot(e,t)}function ot(e,t,n,r){B()||b(!1);let{navigator:a}=c.useContext(R),{matches:o}=c.useContext(w),i=o[o.length-1],d=i?i.params:{};i&&i.pathname;let s=i?i.pathnameBase:"/";i&&i.route;let u=F(),h;if(t){var p;let f=typeof t=="string"?E(t):t;s==="/"||(p=f.pathname)!=null&&p.startsWith(s)||b(!1),h=f}else h=u;let m=h.pathname||"/",N=m;if(s!=="/"){let f=s.replace(/^\//,"").split("/");N="/"+m.replace(/^\//,"").split("/").slice(f.length).join("/")}let v=Ee(e,{pathname:N}),x=dt(v&&v.map(f=>Object.assign({},f,{params:Object.assign({},d,f.params),pathname:S([s,a.encodeLocation?a.encodeLocation(f.pathname).pathname:f.pathname]),pathnameBase:f.pathnameBase==="/"?s:S([s,a.encodeLocation?a.encodeLocation(f.pathnameBase).pathname:f.pathnameBase])})),o,n,r);return t&&x?c.createElement(M.Provider,{value:{location:T({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:C.Pop}},x):x}function it(){let e=ft(),t=Xe(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,a={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return c.createElement(c.Fragment,null,c.createElement("h2",null,"Unexpected Application Error!"),c.createElement("h3",{style:{fontStyle:"italic"}},t),n?c.createElement("pre",{style:a},n):null,null)}const st=c.createElement(it,null);class lt extends c.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?c.createElement(w.Provider,{value:this.props.routeContext},c.createElement(me.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function ct(e){let{routeContext:t,match:n,children:r}=e,a=c.useContext(W);return a&&a.static&&a.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(a.staticContext._deepestRenderedBoundaryId=n.route.id),c.createElement(w.Provider,{value:t},r)}function dt(e,t,n,r){var a;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var o;if(!n)return null;if(n.errors)e=n.matches;else if((o=r)!=null&&o.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let i=e,d=(a=n)==null?void 0:a.errors;if(d!=null){let h=i.findIndex(p=>p.route.id&&(d==null?void 0:d[p.route.id])!==void 0);h>=0||b(!1),i=i.slice(0,Math.min(i.length,h+1))}let s=!1,u=-1;if(n&&r&&r.v7_partialHydration)for(let h=0;h<i.length;h++){let p=i[h];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(u=h),p.route.id){let{loaderData:m,errors:N}=n,v=p.route.loader&&m[p.route.id]===void 0&&(!N||N[p.route.id]===void 0);if(p.route.lazy||v){s=!0,u>=0?i=i.slice(0,u+1):i=[i[0]];break}}}return i.reduceRight((h,p,m)=>{let N,v=!1,x=null,f=null;n&&(N=d&&p.route.id?d[p.route.id]:void 0,x=p.route.errorElement||st,s&&(u<0&&m===0?(gt("route-fallback"),v=!0,f=null):u===m&&(v=!0,f=p.route.hydrateFallbackElement||null)));let k=t.concat(i.slice(0,m+1)),g=()=>{let y;return N?y=x:v?y=f:p.route.Component?y=c.createElement(p.route.Component,null):p.route.element?y=p.route.element:y=h,c.createElement(ct,{match:p,routeContext:{outlet:h,matches:k,isDataRoute:n!=null},children:y})};return n&&(p.route.ErrorBoundary||p.route.errorElement||m===0)?c.createElement(lt,{location:n.location,revalidation:n.revalidation,component:x,error:N,children:g(),routeContext:{outlet:null,matches:k,isDataRoute:!0}}):g()},null)}var xe=(function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e})(xe||{}),ve=(function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e})(ve||{});function ut(e){let t=c.useContext(W);return t||b(!1),t}function pt(e){let t=c.useContext(fe);return t||b(!1),t}function ht(e){let t=c.useContext(w);return t||b(!1),t}function ye(e){let t=ht(),n=t.matches[t.matches.length-1];return n.route.id||b(!1),n.route.id}function ft(){var e;let t=c.useContext(me),n=pt(),r=ye();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function mt(){let{router:e}=ut(xe.UseNavigateStable),t=ye(ve.UseNavigateStable),n=c.useRef(!1);return ge(()=>{n.current=!0}),c.useCallback(function(a,o){o===void 0&&(o={}),n.current&&(typeof a=="number"?e.navigate(a):e.navigate(a,T({fromRouteId:t},o)))},[e,t])}const oe={};function gt(e,t,n){oe[e]||(oe[e]=!0)}function xt(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function vt(e){return nt(e.context)}function A(e){b(!1)}function yt(e){let{basename:t="/",children:n=null,location:r,navigationType:a=C.Pop,navigator:o,static:i=!1,future:d}=e;B()&&b(!1);let s=t.replace(/^\/*/,"/"),u=c.useMemo(()=>({basename:s,navigator:o,static:i,future:T({v7_relativeSplatPath:!1},d)}),[s,d,o,i]);typeof r=="string"&&(r=E(r));let{pathname:h="/",search:p="",hash:m="",state:N=null,key:v="default"}=r,x=c.useMemo(()=>{let f=I(h,s);return f==null?null:{location:{pathname:f,search:p,hash:m,state:N,key:v},navigationType:a}},[s,h,p,m,N,v,a]);return x==null?null:c.createElement(R.Provider,{value:u},c.createElement(M.Provider,{children:n,value:x}))}function bt(e){let{children:t,location:n}=e;return at(X(t),n)}new Promise(()=>{});function X(e,t){t===void 0&&(t=[]);let n=[];return c.Children.forEach(e,(r,a)=>{if(!c.isValidElement(r))return;let o=[...t,a];if(r.type===c.Fragment){n.push.apply(n,X(r.props.children,o));return}r.type!==A&&b(!1),!r.props.index||!r.props.children||b(!1);let i={id:r.props.id||o.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(i.children=X(r.props.children,o)),n.push(i)}),n}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function $(){return $=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},$.apply(null,arguments)}function be(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function kt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function jt(e,t){return e.button===0&&(!t||t==="_self")&&!kt(e)}const Nt=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],wt=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],Pt="6";try{window.__reactRouterVersion=Pt}catch{}const Ct=c.createContext({isTransitioning:!1}),St="startTransition",ie=Ce[St];function Lt(e){let{basename:t,children:n,future:r,window:a}=e,o=c.useRef();o.current==null&&(o.current=Le({window:a,v5Compat:!0}));let i=o.current,[d,s]=c.useState({action:i.action,location:i.location}),{v7_startTransition:u}=r||{},h=c.useCallback(p=>{u&&ie?ie(()=>s(p)):s(p)},[s,u]);return c.useLayoutEffect(()=>i.listen(h),[i,h]),c.useEffect(()=>xt(r),[r]),c.createElement(yt,{basename:t,children:n,location:d.location,navigationType:d.action,navigator:i,future:r})}const Rt=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",At=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,L=c.forwardRef(function(t,n){let{onClick:r,relative:a,reloadDocument:o,replace:i,state:d,target:s,to:u,preventScrollReset:h,viewTransition:p}=t,m=be(t,Nt),{basename:N}=c.useContext(R),v,x=!1;if(typeof u=="string"&&At.test(u)&&(v=u,Rt))try{let y=new URL(window.location.href),j=u.startsWith("//")?new URL(y.protocol+u):new URL(u),P=I(j.pathname,N);j.origin===y.origin&&P!=null?u=P+j.search+j.hash:x=!0}catch{}let f=Ye(u,{relative:a}),k=It(u,{replace:i,state:d,target:s,preventScrollReset:h,relative:a,viewTransition:p});function g(y){r&&r(y),y.defaultPrevented||k(y)}return c.createElement("a",$({},m,{href:v||f,onClick:x||o?r:g,ref:n,target:s}))}),z=c.forwardRef(function(t,n){let{"aria-current":r="page",caseSensitive:a=!1,className:o="",end:i=!1,style:d,to:s,viewTransition:u,children:h}=t,p=be(t,wt),m=_(s,{relative:p.relative}),N=F(),v=c.useContext(fe),{navigator:x,basename:f}=c.useContext(R),k=v!=null&&Ot(m)&&u===!0,g=x.encodeLocation?x.encodeLocation(m).pathname:m.pathname,y=N.pathname,j=v&&v.navigation&&v.navigation.location?v.navigation.location.pathname:null;a||(y=y.toLowerCase(),j=j?j.toLowerCase():null,g=g.toLowerCase()),j&&f&&(j=I(j,f)||j);const P=g!=="/"&&g.endsWith("/")?g.length-1:g.length;let J=y===g||!i&&y.startsWith(g)&&y.charAt(P)==="/",Z=j!=null&&(j===g||!i&&j.startsWith(g)&&j.charAt(g.length)==="/"),H={isActive:J,isPending:Z,isTransitioning:k},Ne=J?r:void 0,V;typeof o=="function"?V=o(H):V=[o,J?"active":null,Z?"pending":null,k?"transitioning":null].filter(Boolean).join(" ");let we=typeof d=="function"?d(H):d;return c.createElement(L,$({},p,{"aria-current":Ne,className:V,ref:n,style:we,to:s,viewTransition:u}),typeof h=="function"?h(H):h)});var Q;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Q||(Q={}));var se;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(se||(se={}));function Et(e){let t=c.useContext(W);return t||b(!1),t}function It(e,t){let{target:n,replace:r,state:a,preventScrollReset:o,relative:i,viewTransition:d}=t===void 0?{}:t,s=Ze(),u=F(),h=_(e,{relative:i});return c.useCallback(p=>{if(jt(p,n)){p.preventDefault();let m=r!==void 0?r:U(u)===U(h);s(e,{replace:m,state:a,preventScrollReset:o,relative:i,viewTransition:d})}},[u,s,h,r,a,n,e,o,i,d])}function Ot(e,t){t===void 0&&(t={});let n=c.useContext(Ct);n==null&&b(!1);let{basename:r}=Et(Q.useViewTransitionState),a=_(e,{relative:t.relative});if(!n.isTransitioning)return!1;let o=I(n.currentLocation.pathname,r)||n.currentLocation.pathname,i=I(n.nextLocation.pathname,r)||n.nextLocation.pathname;return G(a.pathname,i)!=null||G(a.pathname,o)!=null}const Tt="http://localhost:3000",ke=[{id:"weather-dashboard",title:"Weather dashboard",tech:["React","API"],year:2026,description:"Current weather from Open-Meteo with loading/error states, abort support and geolocation."},{id:"shopping-cart",title:"Shopping cart",tech:["React"],year:2026,description:"A React cart with quantity controls, a computed total and localStorage persistence."},{id:"profile-editor",title:"Student profile editor",tech:["React","Forms"],year:2026,description:"A controlled form with validation, a photo preview and skill tags."},{id:"shelf-finder",title:"Shelf Finder",tech:["JavaScript","API"],year:2026,description:"A book search app using the Open Library API with filters and a reading list."}],je={name:"Abdulazizbek",role:"Computer Engineering student & web developer",bio:"I build accessible, responsive websites with HTML, CSS, JavaScript and React.",location:"Seongnam, South Korea"};function D(e,t){const[n,r]=c.useState(t),[a,o]=c.useState(!0),[i,d]=c.useState("");return c.useEffect(()=>{const s=new AbortController,u=setTimeout(()=>s.abort(),4e3);async function h(){try{const p=await fetch(`${Tt}${e}`,{signal:s.signal});if(!p.ok)throw new Error(`API ${p.status}`);const m=await p.json();r(m),d("live Node API")}catch{r(t),d("bundled fallback (start api-server.js to use the live Node API)")}finally{clearTimeout(u),o(!1)}}return h(),()=>{clearTimeout(u),s.abort()}},[e,t]),{data:n,loading:a,source:i}}function Bt(){const e=({isActive:t})=>`px-3 py-2 rounded-lg text-sm font-semibold ${t?"bg-indigo-600 text-white":"text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}`;return l.jsxs("div",{className:"mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]",children:[l.jsxs("header",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-5 py-4 dark:border-gray-800",children:[l.jsxs(L,{to:"/",className:"text-lg font-extrabold tracking-tight",children:["Node Portfolio",l.jsx("span",{className:"text-indigo-600 dark:text-indigo-300",children:"."})]}),l.jsxs("nav",{"aria-label":"Portfolio",className:"flex flex-wrap gap-2",children:[l.jsx(z,{to:"/",end:!0,className:e,children:"Home"}),l.jsx(z,{to:"/projects",className:e,children:"Projects"}),l.jsx(z,{to:"/about",className:e,children:"About"})]})]}),l.jsx("main",{className:"p-5 sm:p-7",children:l.jsx(vt,{})}),l.jsx("footer",{className:"border-t border-gray-200 px-5 py-4 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400",children:"Data from a Node.js JSON API · week 14-2"})]})}function Ft(){const{data:e,loading:t,source:n}=D("/api/profile",je);return l.jsxs("div",{className:"space-y-4",children:[l.jsx("p",{className:"text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:"Week 14-2 homework"}),l.jsx("h2",{className:"text-3xl font-extrabold tracking-tight",children:"Portfolio connected to a Node API"}),l.jsxs("p",{className:"max-w-2xl text-gray-600 dark:text-gray-400",children:["This portfolio loads its content from ",l.jsx("code",{className:"rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800",children:"/api/profile"})," and ",l.jsx("code",{className:"rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800",children:"/api/projects"})," served by the Node server below."]}),t?l.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Loading profile..."}):l.jsxs("div",{className:"rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40",children:[l.jsx("p",{className:"font-bold",children:e.name}),l.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:e.role}),l.jsx("p",{className:"mt-2 text-gray-700 dark:text-gray-300",children:e.bio}),l.jsxs("p",{className:"mt-2 text-sm text-gray-500",children:["📍 ",e.location]}),l.jsxs("p",{className:"mt-3 text-xs text-gray-500",children:["Data source: ",n]})]}),l.jsxs("div",{className:"flex flex-wrap gap-3",children:[l.jsx(L,{to:"/projects",className:"rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",children:"See projects"}),l.jsx(L,{to:"/about",className:"rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",children:"About"})]})]})}function Ut(){const{data:e,loading:t,source:n}=D("/api/projects",ke),[r,a]=c.useState("All"),o=Array.isArray(e)?e:[],i=["All",...new Set(o.flatMap(s=>s.tech))],d=o.filter(s=>r==="All"||s.tech.includes(r));return l.jsxs("div",{children:[l.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:"Projects"}),l.jsx("h2",{className:"text-2xl font-bold",children:"My projects"}),t&&l.jsx("p",{className:"mt-3 text-gray-600 dark:text-gray-400",children:"Loading projects..."}),!t&&l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"mt-4 flex flex-wrap gap-2","aria-label":"Filter by tech",children:i.map(s=>l.jsx("button",{type:"button",onClick:()=>a(s),"aria-pressed":r===s,className:`rounded-full border px-3 py-1.5 text-sm font-semibold ${r===s?"border-indigo-600 bg-indigo-600 text-white":"border-gray-300 text-gray-700 hover:border-indigo-500 dark:border-gray-700 dark:text-gray-300"}`,children:s},s))}),l.jsx("ul",{className:"mt-6 grid gap-4 sm:grid-cols-2",children:d.map(s=>l.jsx("li",{children:l.jsxs(L,{to:`/projects/${s.id}`,className:"block h-full rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-indigo-500 dark:border-gray-800 dark:bg-gray-900/40",children:[l.jsx("div",{className:"flex flex-wrap gap-2",children:s.tech.map(u=>l.jsx("span",{className:"rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300",children:u},u))}),l.jsx("h3",{className:"mt-3 text-lg font-bold",children:s.title}),l.jsx("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400",children:s.description}),l.jsx("span",{className:"mt-4 inline-block text-sm font-semibold text-indigo-700 dark:text-indigo-300",children:"View details →"})]})},s.id))}),l.jsxs("p",{className:"mt-4 text-xs text-gray-500",children:["Data source: ",n]})]})]})}function $t(){const{id:e}=rt(),{data:t,loading:n}=D("/api/projects",ke),a=(Array.isArray(t)?t:[]).find(o=>o.id===e);return n?l.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Loading project..."}):a?l.jsxs("div",{children:[l.jsx(L,{to:"/projects",className:"text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300",children:"← Back to projects"}),l.jsxs("p",{className:"mb-2 mt-4 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:["Project · ",a.year]}),l.jsx("h2",{className:"text-2xl font-bold",children:a.title}),l.jsx("div",{className:"mt-3 flex flex-wrap gap-2",children:a.tech.map(o=>l.jsx("span",{className:"rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300",children:o},o))}),l.jsx("p",{className:"mt-4 text-gray-600 dark:text-gray-400",children:a.description})]}):l.jsxs("div",{children:[l.jsx("h2",{className:"text-2xl font-bold",children:"Project not found"}),l.jsx(L,{to:"/projects",className:"mt-3 inline-block text-indigo-700 hover:underline dark:text-indigo-300",children:"← Back to projects"})]})}function Wt(){const{data:e,loading:t,source:n}=D("/api/profile",je);return l.jsxs("div",{children:[l.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:"About"}),l.jsx("h2",{className:"text-2xl font-bold",children:"About me"}),t?l.jsx("p",{className:"mt-3 text-gray-600 dark:text-gray-400",children:"Loading..."}):l.jsxs("div",{className:"mt-4 space-y-3 text-gray-700 dark:text-gray-300",children:[l.jsxs("p",{children:[l.jsx("strong",{children:e.name})," — ",e.role]}),l.jsx("p",{children:e.bio}),l.jsxs("p",{className:"text-sm text-gray-500",children:["📍 ",e.location]}),l.jsxs("p",{className:"text-xs text-gray-500",children:["Data source: ",n]})]})]})}function Mt(){return l.jsx(Lt,{children:l.jsx(bt,{children:l.jsxs(A,{element:l.jsx(Bt,{}),children:[l.jsx(A,{index:!0,element:l.jsx(Ft,{})}),l.jsx(A,{path:"projects",element:l.jsx(Ut,{})}),l.jsx(A,{path:"projects/:id",element:l.jsx($t,{})}),l.jsx(A,{path:"about",element:l.jsx(Wt,{})}),l.jsx(A,{path:"*",element:l.jsxs("div",{children:[l.jsx("h2",{className:"text-2xl font-bold",children:"Page not found"}),l.jsx(L,{to:"/",className:"mt-3 inline-block text-indigo-700 hover:underline dark:text-indigo-300",children:"Go home"})]})})]})})})}const _t=`import { useEffect, useState } from "react";
import { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams } from "react-router-dom";

// Week 14-2 homework: a React portfolio connected to a Node.js/JSON API.
// The real Node server is shown below (api-server.js). In this static demo we
// try the real endpoint first and fall back to the same data bundled locally.
const API = "http://localhost:3000";

const FALLBACK_PROJECTS = [
  { id: "weather-dashboard", title: "Weather dashboard", tech: ["React", "API"], year: 2026, description: "Current weather from Open-Meteo with loading/error states, abort support and geolocation." },
  { id: "shopping-cart", title: "Shopping cart", tech: ["React"], year: 2026, description: "A React cart with quantity controls, a computed total and localStorage persistence." },
  { id: "profile-editor", title: "Student profile editor", tech: ["React", "Forms"], year: 2026, description: "A controlled form with validation, a photo preview and skill tags." },
  { id: "shelf-finder", title: "Shelf Finder", tech: ["JavaScript", "API"], year: 2026, description: "A book search app using the Open Library API with filters and a reading list." },
];

const FALLBACK_PROFILE = {
  name: "Abdulazizbek",
  role: "Computer Engineering student & web developer",
  bio: "I build accessible, responsive websites with HTML, CSS, JavaScript and React.",
  location: "Seongnam, South Korea",
};

function useApi(pathname, fallback) {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    // don't wait forever if the Node API is not running / unreachable
    const timer = setTimeout(() => controller.abort(), 4000);
    async function load() {
      try {
        const res = await fetch(\`\${API}\${pathname}\`, { signal: controller.signal });
        if (!res.ok) throw new Error(\`API \${res.status}\`);
        const json = await res.json();
        setData(json);
        setSource("live Node API");
      } catch {
        // refused, timed out, or not JSON — use the bundled data
        setData(fallback);
        setSource("bundled fallback (start api-server.js to use the live Node API)");
      } finally {
        clearTimeout(timer);
        setLoading(false);
      }
    }
    load();
    return () => { clearTimeout(timer); controller.abort(); };
  }, [pathname, fallback]);

  return { data, loading, source };
}

function Layout() {
  const link = ({ isActive }) =>
    \`px-3 py-2 rounded-lg text-sm font-semibold \${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}\`;
  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-5 py-4 dark:border-gray-800">
        <Link to="/" className="text-lg font-extrabold tracking-tight">Node Portfolio<span className="text-indigo-600 dark:text-indigo-300">.</span></Link>
        <nav aria-label="Portfolio" className="flex flex-wrap gap-2">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/projects" className={link}>Projects</NavLink>
          <NavLink to="/about" className={link}>About</NavLink>
        </nav>
      </header>
      <main className="p-5 sm:p-7"><Outlet /></main>
      <footer className="border-t border-gray-200 px-5 py-4 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">Data from a Node.js JSON API · week 14-2</footer>
    </div>
  );
}

function Home() {
  const { data: profile, loading, source } = useApi("/api/profile", FALLBACK_PROFILE);
  return (
    <div className="space-y-4">
      <p className="text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Week 14-2 homework</p>
      <h2 className="text-3xl font-extrabold tracking-tight">Portfolio connected to a Node API</h2>
      <p className="max-w-2xl text-gray-600 dark:text-gray-400">This portfolio loads its content from <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800">/api/profile</code> and <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800">/api/projects</code> served by the Node server below.</p>
      {loading ? <p className="text-gray-600 dark:text-gray-400">Loading profile...</p> : (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40">
          <p className="font-bold">{profile.name}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">{profile.role}</p>
          <p className="mt-2 text-gray-700 dark:text-gray-300">{profile.bio}</p>
          <p className="mt-2 text-sm text-gray-500">📍 {profile.location}</p>
          <p className="mt-3 text-xs text-gray-500">Data source: {source}</p>
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        <Link to="/projects" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">See projects</Link>
        <Link to="/about" className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">About</Link>
      </div>
    </div>
  );
}

function Projects() {
  const { data: projects, loading, source } = useApi("/api/projects", FALLBACK_PROJECTS);
  const [tech, setTech] = useState("All");
  const list = Array.isArray(projects) ? projects : [];
  const techs = ["All", ...new Set(list.flatMap((p) => p.tech))];
  const shown = list.filter((p) => tech === "All" || p.tech.includes(tech));

  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Projects</p>
      <h2 className="text-2xl font-bold">My projects</h2>
      {loading && <p className="mt-3 text-gray-600 dark:text-gray-400">Loading projects...</p>}
      {!loading && (
        <>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter by tech">
            {techs.map((t) => (
              <button key={t} type="button" onClick={() => setTech(t)} aria-pressed={tech === t}
                className={\`rounded-full border px-3 py-1.5 text-sm font-semibold \${tech === t ? "border-indigo-600 bg-indigo-600 text-white" : "border-gray-300 text-gray-700 hover:border-indigo-500 dark:border-gray-700 dark:text-gray-300"}\`}>
                {t}
              </button>
            ))}
          </div>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {shown.map((p) => (
              <li key={p.id}>
                <Link to={\`/projects/\${p.id}\`} className="block h-full rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-indigo-500 dark:border-gray-800 dark:bg-gray-900/40">
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => <span key={t} className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300">{t}</span>)}
                  </div>
                  <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{p.description}</p>
                  <span className="mt-4 inline-block text-sm font-semibold text-indigo-700 dark:text-indigo-300">View details →</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-gray-500">Data source: {source}</p>
        </>
      )}
    </div>
  );
}

function ProjectDetail() {
  const { id } = useParams();
  const { data: projects, loading } = useApi("/api/projects", FALLBACK_PROJECTS);
  const list = Array.isArray(projects) ? projects : [];
  const project = list.find((p) => p.id === id);

  if (loading) return <p className="text-gray-600 dark:text-gray-400">Loading project...</p>;
  if (!project) {
    return (
      <div>
        <h2 className="text-2xl font-bold">Project not found</h2>
        <Link to="/projects" className="mt-3 inline-block text-indigo-700 hover:underline dark:text-indigo-300">← Back to projects</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/projects" className="text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300">← Back to projects</Link>
      <p className="mb-2 mt-4 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Project · {project.year}</p>
      <h2 className="text-2xl font-bold">{project.title}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {project.tech.map((t) => <span key={t} className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300">{t}</span>)}
      </div>
      <p className="mt-4 text-gray-600 dark:text-gray-400">{project.description}</p>
    </div>
  );
}

function About() {
  const { data: profile, loading, source } = useApi("/api/profile", FALLBACK_PROFILE);
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">About</p>
      <h2 className="text-2xl font-bold">About me</h2>
      {loading ? <p className="mt-3 text-gray-600 dark:text-gray-400">Loading...</p> : (
        <div className="mt-4 space-y-3 text-gray-700 dark:text-gray-300">
          <p><strong>{profile.name}</strong> — {profile.role}</p>
          <p>{profile.bio}</p>
          <p className="text-sm text-gray-500">📍 {profile.location}</p>
          <p className="text-xs text-gray-500">Data source: {source}</p>
        </div>
      )}
    </div>
  );
}

export default function NodePortfolio() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:id" element={<ProjectDetail />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<div><h2 className="text-2xl font-bold">Page not found</h2><Link to="/" className="mt-3 inline-block text-indigo-700 hover:underline dark:text-indigo-300">Go home</Link></div>} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
`,Dt=`// api-server.js - a small Node.js JSON API for the portfolio
// Run with: node api-server.js, then open http://localhost:3000/api/projects
const http = require("http");

const projects = [
  { id: "weather-dashboard", title: "Weather dashboard", tech: ["React", "API"], year: 2026, description: "Current weather from Open-Meteo with loading/error states." },
  { id: "shopping-cart", title: "Shopping cart", tech: ["React"], year: 2026, description: "A React cart with quantity controls and localStorage persistence." },
  { id: "profile-editor", title: "Student profile editor", tech: ["React", "Forms"], year: 2026, description: "Controlled form with validation, photo preview and skill tags." },
  { id: "shelf-finder", title: "Shelf Finder", tech: ["JavaScript", "API"], year: 2026, description: "Book search using the Open Library API." },
];

const profile = {
  name: "Abdulazizbek",
  role: "Computer Engineering student & web developer",
  bio: "I build accessible, responsive websites with HTML, CSS, JavaScript and React.",
  location: "Seongnam, South Korea",
};

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/api/projects" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(projects));
  } else if (req.url === "/api/profile" && req.method === "GET") {
    res.statusCode = 200;
    res.end(JSON.stringify(profile));
  } else {
    res.statusCode = 404;
    res.end(JSON.stringify({ error: "Not found" }));
  }
});

server.listen(3000, () => console.log("Portfolio API running at http://localhost:3000"));
`;Se(Mt,[{name:"api-server.js",code:Dt},{name:"NodePortfolio.jsx",code:_t}]);
