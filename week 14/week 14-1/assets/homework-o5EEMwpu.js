import{r as we,a as u,R as Ee,j as a,m as Le}from"./page-RyVL9ybp.js";we();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function $(){return $=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},$.apply(null,arguments)}var L;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(L||(L={}));const te="popstate";function Ce(e){e===void 0&&(e={});function t(o,s){let{pathname:i="/",search:d="",hash:l=""}=U(o.location.hash.substr(1));return!i.startsWith("/")&&!i.startsWith(".")&&(i="/"+i),K("",{pathname:i,search:d,hash:l},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function r(o,s){let i=o.document.querySelector("base"),d="";if(i&&i.getAttribute("href")){let l=o.location.href,c=l.indexOf("#");d=c===-1?l:l.slice(0,c)}return d+"#"+(typeof s=="string"?s:B(s))}function n(o,s){Z(o.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(s)+")")}return Re(t,r,n,e)}function N(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Z(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Pe(){return Math.random().toString(36).substr(2,8)}function re(e,t){return{usr:e.state,key:e.key,idx:t}}function K(e,t,r,n){return r===void 0&&(r=null),$({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?U(t):t,{state:r,key:t&&t.key||n||Pe()})}function B(e){let{pathname:t="/",search:r="",hash:n=""}=e;return r&&r!=="?"&&(t+=r.charAt(0)==="?"?r:"?"+r),n&&n!=="#"&&(t+=n.charAt(0)==="#"?n:"#"+n),t}function U(e){let t={};if(e){let r=e.indexOf("#");r>=0&&(t.hash=e.substr(r),e=e.substr(0,r));let n=e.indexOf("?");n>=0&&(t.search=e.substr(n),e=e.substr(0,n)),e&&(t.pathname=e)}return t}function Re(e,t,r,n){n===void 0&&(n={});let{window:o=document.defaultView,v5Compat:s=!1}=n,i=o.history,d=L.Pop,l=null,c=h();c==null&&(c=0,i.replaceState($({},i.state,{idx:c}),""));function h(){return(i.state||{idx:null}).idx}function m(){d=L.Pop;let g=h(),k=g==null?null:g-c;c=g,l&&l({action:d,location:x.location,delta:k})}function p(g,k){d=L.Push;let f=K(x.location,g,k);r&&r(f,g),c=h()+1;let v=re(f,c),j=x.createHref(f);try{i.pushState(v,"",j)}catch(E){if(E instanceof DOMException&&E.name==="DataCloneError")throw E;o.location.assign(j)}s&&l&&l({action:d,location:x.location,delta:1})}function y(g,k){d=L.Replace;let f=K(x.location,g,k);r&&r(f,g),c=h();let v=re(f,c),j=x.createHref(f);i.replaceState(v,"",j),s&&l&&l({action:d,location:x.location,delta:0})}function b(g){let k=o.location.origin!=="null"?o.location.origin:o.location.href,f=typeof g=="string"?g:B(g);return f=f.replace(/ $/,"%20"),N(k,"No window.location.(origin|href) available to create URL for href: "+f),new URL(f,k)}let x={get action(){return d},get location(){return e(o,i)},listen(g){if(l)throw new Error("A history only accepts one active listener");return o.addEventListener(te,m),l=g,()=>{o.removeEventListener(te,m),l=null}},createHref(g){return t(o,g)},createURL:b,encodeLocation(g){let k=b(g);return{pathname:k.pathname,search:k.search,hash:k.hash}},push:p,replace:y,go(g){return i.go(g)}};return x}var ne;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(ne||(ne={}));function Se(e,t,r){return r===void 0&&(r="/"),Ae(e,t,r)}function Ae(e,t,r,n){let o=typeof t=="string"?U(t):t,s=_(o.pathname||"/",r);if(s==null)return null;let i=de(e);Ue(i);let d=null,l=Me(s);for(let c=0;d==null&&c<i.length;++c)d=De(i[c],l);return d}function de(e,t,r,n){t===void 0&&(t=[]),r===void 0&&(r=[]),n===void 0&&(n="");let o=(s,i,d)=>{let l={relativePath:d===void 0?s.path||"":d,caseSensitive:s.caseSensitive===!0,childrenIndex:i,route:s};l.relativePath.startsWith("/")&&(N(l.relativePath.startsWith(n),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+n+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(n.length));let c=C([n,l.relativePath]),h=r.concat(l);s.children&&s.children.length>0&&(N(s.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+c+'".')),de(s.children,t,h,c)),!(s.path==null&&!s.index)&&t.push({path:c,score:Be(c,s.index),routesMeta:h})};return e.forEach((s,i)=>{var d;if(s.path===""||!((d=s.path)!=null&&d.includes("?")))o(s,i);else for(let l of ce(s.path))o(s,i,l)}),t}function ce(e){let t=e.split("/");if(t.length===0)return[];let[r,...n]=t,o=r.endsWith("?"),s=r.replace(/\?$/,"");if(n.length===0)return o?[s,""]:[s];let i=ce(n.join("/")),d=[];return d.push(...i.map(l=>l===""?s:[s,l].join("/"))),o&&d.push(...i),d.map(l=>e.startsWith("/")&&l===""?"/":l)}function Ue(e){e.sort((t,r)=>t.score!==r.score?r.score-t.score:He(t.routesMeta.map(n=>n.childrenIndex),r.routesMeta.map(n=>n.childrenIndex)))}const _e=/^:[\w-]+$/,$e=3,Fe=2,Oe=1,Te=10,Ie=-2,ae=e=>e==="*";function Be(e,t){let r=e.split("/"),n=r.length;return r.some(ae)&&(n+=Ie),t&&(n+=Fe),r.filter(o=>!ae(o)).reduce((o,s)=>o+(_e.test(s)?$e:s===""?Oe:Te),n)}function He(e,t){return e.length===t.length&&e.slice(0,-1).every((n,o)=>n===t[o])?e[e.length-1]-t[t.length-1]:0}function De(e,t,r){let{routesMeta:n}=e,o={},s="/",i=[];for(let d=0;d<n.length;++d){let l=n[d],c=d===n.length-1,h=s==="/"?t:t.slice(s.length)||"/",m=X({path:l.relativePath,caseSensitive:l.caseSensitive,end:c},h),p=l.route;if(!m)return null;Object.assign(o,m.params),i.push({params:o,pathname:C([s,m.pathname]),pathnameBase:ze(C([s,m.pathnameBase])),route:p}),m.pathnameBase!=="/"&&(s=C([s,m.pathnameBase]))}return i}function X(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[r,n]=We(e.path,e.caseSensitive,e.end),o=t.match(r);if(!o)return null;let s=o[0],i=s.replace(/(.)\/+$/,"$1"),d=o.slice(1);return{params:n.reduce((c,h,m)=>{let{paramName:p,isOptional:y}=h;if(p==="*"){let x=d[m]||"";i=s.slice(0,s.length-x.length).replace(/(.)\/+$/,"$1")}const b=d[m];return y&&!b?c[p]=void 0:c[p]=(b||"").replace(/%2F/g,"/"),c},{}),pathname:s,pathnameBase:i,pattern:e}}function We(e,t,r){t===void 0&&(t=!1),r===void 0&&(r=!0),Z(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let n=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(i,d,l)=>(n.push({paramName:d,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(n.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):r?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),n]}function Me(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Z(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function _(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let r=t.endsWith("/")?t.length-1:t.length,n=e.charAt(r);return n&&n!=="/"?null:e.slice(r)||"/"}function Ge(e,t){t===void 0&&(t="/");let{pathname:r,search:n="",hash:o=""}=typeof e=="string"?U(e):e,s;return r?(r=he(r),r.startsWith("/")?s=oe(r.substring(1),"/"):s=oe(r,t)):s=t,{pathname:s,search:Je(n),hash:qe(o)}}function oe(e,t){let r=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?r.length>1&&r.pop():o!=="."&&r.push(o)}),r.length>1?r.join("/"):"/"}function J(e,t,r,n){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(n)+"].  Please separate it out to the ")+("`to."+r+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Ve(e){return e.filter((t,r)=>r===0||t.route.path&&t.route.path.length>0)}function ue(e,t){let r=Ve(e);return t?r.map((n,o)=>o===r.length-1?n.pathname:n.pathnameBase):r.map(n=>n.pathnameBase)}function me(e,t,r,n){n===void 0&&(n=!1);let o;typeof e=="string"?o=U(e):(o=$({},e),N(!o.pathname||!o.pathname.includes("?"),J("?","pathname","search",o)),N(!o.pathname||!o.pathname.includes("#"),J("#","pathname","hash",o)),N(!o.search||!o.search.includes("#"),J("#","search","hash",o)));let s=e===""||o.pathname==="",i=s?"/":o.pathname,d;if(i==null)d=r;else{let m=t.length-1;if(!n&&i.startsWith("..")){let p=i.split("/");for(;p[0]==="..";)p.shift(),m-=1;o.pathname=p.join("/")}d=m>=0?t[m]:"/"}let l=Ge(o,d),c=i&&i!=="/"&&i.endsWith("/"),h=(s||i===".")&&r.endsWith("/");return!l.pathname.endsWith("/")&&(c||h)&&(l.pathname+="/"),l}const he=e=>e.replace(/\/\/+/g,"/"),C=e=>he(e.join("/")),ze=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),Je=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,qe=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function Ke(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const ge=["post","put","patch","delete"];new Set(ge);const Xe=["get",...ge];new Set(Xe);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function F(){return F=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},F.apply(null,arguments)}const D=u.createContext(null),pe=u.createContext(null),P=u.createContext(null),W=u.createContext(null),w=u.createContext({outlet:null,matches:[],isDataRoute:!1}),fe=u.createContext(null);function Qe(e,t){let{relative:r}=t===void 0?{}:t;T()||N(!1);let{basename:n,navigator:o}=u.useContext(P),{hash:s,pathname:i,search:d}=M(e,{relative:r}),l=i;return n!=="/"&&(l=i==="/"?n:C([n,i])),o.createHref({pathname:l,search:d,hash:s})}function T(){return u.useContext(W)!=null}function I(){return T()||N(!1),u.useContext(W).location}function xe(e){u.useContext(P).static||u.useLayoutEffect(e)}function Ye(){let{isDataRoute:e}=u.useContext(w);return e?gt():Ze()}function Ze(){T()||N(!1);let e=u.useContext(D),{basename:t,future:r,navigator:n}=u.useContext(P),{matches:o}=u.useContext(w),{pathname:s}=I(),i=JSON.stringify(ue(o,r.v7_relativeSplatPath)),d=u.useRef(!1);return xe(()=>{d.current=!0}),u.useCallback(function(c,h){if(h===void 0&&(h={}),!d.current)return;if(typeof c=="number"){n.go(c);return}let m=me(c,JSON.parse(i),s,h.relative==="path");e==null&&t!=="/"&&(m.pathname=m.pathname==="/"?t:C([t,m.pathname])),(h.replace?n.replace:n.push)(m,h.state,h)},[t,n,i,s,e])}const et=u.createContext(null);function tt(e){let t=u.useContext(w).outlet;return t&&u.createElement(et.Provider,{value:e},t)}function rt(){let{matches:e}=u.useContext(w),t=e[e.length-1];return t?t.params:{}}function M(e,t){let{relative:r}=t===void 0?{}:t,{future:n}=u.useContext(P),{matches:o}=u.useContext(w),{pathname:s}=I(),i=JSON.stringify(ue(o,n.v7_relativeSplatPath));return u.useMemo(()=>me(e,JSON.parse(i),s,r==="path"),[e,i,s,r])}function nt(e,t){return at(e,t)}function at(e,t,r,n){T()||N(!1);let{navigator:o}=u.useContext(P),{matches:s}=u.useContext(w),i=s[s.length-1],d=i?i.params:{};i&&i.pathname;let l=i?i.pathnameBase:"/";i&&i.route;let c=I(),h;if(t){var m;let g=typeof t=="string"?U(t):t;l==="/"||(m=g.pathname)!=null&&m.startsWith(l)||N(!1),h=g}else h=c;let p=h.pathname||"/",y=p;if(l!=="/"){let g=l.replace(/^\//,"").split("/");y="/"+p.replace(/^\//,"").split("/").slice(g.length).join("/")}let b=Se(e,{pathname:y}),x=dt(b&&b.map(g=>Object.assign({},g,{params:Object.assign({},d,g.params),pathname:C([l,o.encodeLocation?o.encodeLocation(g.pathname).pathname:g.pathname]),pathnameBase:g.pathnameBase==="/"?l:C([l,o.encodeLocation?o.encodeLocation(g.pathnameBase).pathname:g.pathnameBase])})),s,r,n);return t&&x?u.createElement(W.Provider,{value:{location:F({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:L.Pop}},x):x}function ot(){let e=ht(),t=Ke(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),r=e instanceof Error?e.stack:null,o={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return u.createElement(u.Fragment,null,u.createElement("h2",null,"Unexpected Application Error!"),u.createElement("h3",{style:{fontStyle:"italic"}},t),r?u.createElement("pre",{style:o},r):null,null)}const st=u.createElement(ot,null);class it extends u.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,r){return r.location!==t.location||r.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:r.error,location:r.location,revalidation:t.revalidation||r.revalidation}}componentDidCatch(t,r){console.error("React Router caught the following error during render",t,r)}render(){return this.state.error!==void 0?u.createElement(w.Provider,{value:this.props.routeContext},u.createElement(fe.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function lt(e){let{routeContext:t,match:r,children:n}=e,o=u.useContext(D);return o&&o.static&&o.staticContext&&(r.route.errorElement||r.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=r.route.id),u.createElement(w.Provider,{value:t},n)}function dt(e,t,r,n){var o;if(t===void 0&&(t=[]),r===void 0&&(r=null),n===void 0&&(n=null),e==null){var s;if(!r)return null;if(r.errors)e=r.matches;else if((s=n)!=null&&s.v7_partialHydration&&t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,d=(o=r)==null?void 0:o.errors;if(d!=null){let h=i.findIndex(m=>m.route.id&&(d==null?void 0:d[m.route.id])!==void 0);h>=0||N(!1),i=i.slice(0,Math.min(i.length,h+1))}let l=!1,c=-1;if(r&&n&&n.v7_partialHydration)for(let h=0;h<i.length;h++){let m=i[h];if((m.route.HydrateFallback||m.route.hydrateFallbackElement)&&(c=h),m.route.id){let{loaderData:p,errors:y}=r,b=m.route.loader&&p[m.route.id]===void 0&&(!y||y[m.route.id]===void 0);if(m.route.lazy||b){l=!0,c>=0?i=i.slice(0,c+1):i=[i[0]];break}}}return i.reduceRight((h,m,p)=>{let y,b=!1,x=null,g=null;r&&(y=d&&m.route.id?d[m.route.id]:void 0,x=m.route.errorElement||st,l&&(c<0&&p===0?(pt("route-fallback"),b=!0,g=null):c===p&&(b=!0,g=m.route.hydrateFallbackElement||null)));let k=t.concat(i.slice(0,p+1)),f=()=>{let v;return y?v=x:b?v=g:m.route.Component?v=u.createElement(m.route.Component,null):m.route.element?v=m.route.element:v=h,u.createElement(lt,{match:m,routeContext:{outlet:h,matches:k,isDataRoute:r!=null},children:v})};return r&&(m.route.ErrorBoundary||m.route.errorElement||p===0)?u.createElement(it,{location:r.location,revalidation:r.revalidation,component:x,error:y,children:f(),routeContext:{outlet:null,matches:k,isDataRoute:!0}}):f()},null)}var be=(function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e})(be||{}),ve=(function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e})(ve||{});function ct(e){let t=u.useContext(D);return t||N(!1),t}function ut(e){let t=u.useContext(pe);return t||N(!1),t}function mt(e){let t=u.useContext(w);return t||N(!1),t}function ye(e){let t=mt(),r=t.matches[t.matches.length-1];return r.route.id||N(!1),r.route.id}function ht(){var e;let t=u.useContext(fe),r=ut(),n=ye();return t!==void 0?t:(e=r.errors)==null?void 0:e[n]}function gt(){let{router:e}=ct(be.UseNavigateStable),t=ye(ve.UseNavigateStable),r=u.useRef(!1);return xe(()=>{r.current=!0}),u.useCallback(function(o,s){s===void 0&&(s={}),r.current&&(typeof o=="number"?e.navigate(o):e.navigate(o,F({fromRouteId:t},s)))},[e,t])}const se={};function pt(e,t,r){se[e]||(se[e]=!0)}function ft(e,t){e==null||e.v7_startTransition,e==null||e.v7_relativeSplatPath}function xt(e){return tt(e.context)}function R(e){N(!1)}function bt(e){let{basename:t="/",children:r=null,location:n,navigationType:o=L.Pop,navigator:s,static:i=!1,future:d}=e;T()&&N(!1);let l=t.replace(/^\/*/,"/"),c=u.useMemo(()=>({basename:l,navigator:s,static:i,future:F({v7_relativeSplatPath:!1},d)}),[l,d,s,i]);typeof n=="string"&&(n=U(n));let{pathname:h="/",search:m="",hash:p="",state:y=null,key:b="default"}=n,x=u.useMemo(()=>{let g=_(h,l);return g==null?null:{location:{pathname:g,search:m,hash:p,state:y,key:b},navigationType:o}},[l,h,m,p,y,b,o]);return x==null?null:u.createElement(P.Provider,{value:c},u.createElement(W.Provider,{children:r,value:x}))}function vt(e){let{children:t,location:r}=e;return nt(Q(t),r)}new Promise(()=>{});function Q(e,t){t===void 0&&(t=[]);let r=[];return u.Children.forEach(e,(n,o)=>{if(!u.isValidElement(n))return;let s=[...t,o];if(n.type===u.Fragment){r.push.apply(r,Q(n.props.children,s));return}n.type!==R&&N(!1),!n.props.index||!n.props.children||N(!1);let i={id:n.props.id||s.join("-"),caseSensitive:n.props.caseSensitive,element:n.props.element,Component:n.props.Component,index:n.props.index,path:n.props.path,loader:n.props.loader,action:n.props.action,errorElement:n.props.errorElement,ErrorBoundary:n.props.ErrorBoundary,hasErrorBoundary:n.props.ErrorBoundary!=null||n.props.errorElement!=null,shouldRevalidate:n.props.shouldRevalidate,handle:n.props.handle,lazy:n.props.lazy};n.props.children&&(i.children=Q(n.props.children,s)),r.push(i)}),r}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function H(){return H=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},H.apply(null,arguments)}function Ne(e,t){if(e==null)return{};var r={};for(var n in e)if({}.hasOwnProperty.call(e,n)){if(t.indexOf(n)!==-1)continue;r[n]=e[n]}return r}function yt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Nt(e,t){return e.button===0&&(!t||t==="_self")&&!yt(e)}const kt=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],jt=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],wt="6";try{window.__reactRouterVersion=wt}catch{}const Et=u.createContext({isTransitioning:!1}),Lt="startTransition",ie=Ee[Lt];function Ct(e){let{basename:t,children:r,future:n,window:o}=e,s=u.useRef();s.current==null&&(s.current=Ce({window:o,v5Compat:!0}));let i=s.current,[d,l]=u.useState({action:i.action,location:i.location}),{v7_startTransition:c}=n||{},h=u.useCallback(m=>{c&&ie?ie(()=>l(m)):l(m)},[l,c]);return u.useLayoutEffect(()=>i.listen(h),[i,h]),u.useEffect(()=>ft(n),[n]),u.createElement(bt,{basename:t,children:r,location:d.location,navigationType:d.action,navigator:i,future:n})}const Pt=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",Rt=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,S=u.forwardRef(function(t,r){let{onClick:n,relative:o,reloadDocument:s,replace:i,state:d,target:l,to:c,preventScrollReset:h,viewTransition:m}=t,p=Ne(t,kt),{basename:y}=u.useContext(P),b,x=!1;if(typeof c=="string"&&Rt.test(c)&&(b=c,Pt))try{let v=new URL(window.location.href),j=c.startsWith("//")?new URL(v.protocol+c):new URL(c),E=_(j.pathname,y);j.origin===v.origin&&E!=null?c=E+j.search+j.hash:x=!0}catch{}let g=Qe(c,{relative:o}),k=At(c,{replace:i,state:d,target:l,preventScrollReset:h,relative:o,viewTransition:m});function f(v){n&&n(v),v.defaultPrevented||k(v)}return u.createElement("a",H({},p,{href:b||g,onClick:x||s?n:f,ref:r,target:l}))}),q=u.forwardRef(function(t,r){let{"aria-current":n="page",caseSensitive:o=!1,className:s="",end:i=!1,style:d,to:l,viewTransition:c,children:h}=t,m=Ne(t,jt),p=M(l,{relative:m.relative}),y=I(),b=u.useContext(pe),{navigator:x,basename:g}=u.useContext(P),k=b!=null&&Ut(p)&&c===!0,f=x.encodeLocation?x.encodeLocation(p).pathname:p.pathname,v=y.pathname,j=b&&b.navigation&&b.navigation.location?b.navigation.location.pathname:null;o||(v=v.toLowerCase(),j=j?j.toLowerCase():null,f=f.toLowerCase()),j&&g&&(j=_(j,g)||j);const E=f!=="/"&&f.endsWith("/")?f.length-1:f.length;let G=v===f||!i&&v.startsWith(f)&&v.charAt(E)==="/",ee=j!=null&&(j===f||!i&&j.startsWith(f)&&j.charAt(f.length)==="/"),V={isActive:G,isPending:ee,isTransitioning:k},ke=G?n:void 0,z;typeof s=="function"?z=s(V):z=[s,G?"active":null,ee?"pending":null,k?"transitioning":null].filter(Boolean).join(" ");let je=typeof d=="function"?d(V):d;return u.createElement(S,H({},m,{"aria-current":ke,className:z,ref:r,style:je,to:l,viewTransition:c}),typeof h=="function"?h(V):h)});var Y;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Y||(Y={}));var le;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(le||(le={}));function St(e){let t=u.useContext(D);return t||N(!1),t}function At(e,t){let{target:r,replace:n,state:o,preventScrollReset:s,relative:i,viewTransition:d}=t===void 0?{}:t,l=Ye(),c=I(),h=M(e,{relative:i});return u.useCallback(m=>{if(Nt(m,r)){m.preventDefault();let p=n!==void 0?n:B(c)===B(h);l(e,{replace:p,state:o,preventScrollReset:s,relative:i,viewTransition:d})}},[c,l,h,n,o,r,e,s,i,d])}function Ut(e,t){t===void 0&&(t={});let r=u.useContext(Et);r==null&&N(!1);let{basename:n}=St(Y.useViewTransitionState),o=M(e,{relative:t.relative});if(!r.isTransitioning)return!1;let s=_(r.currentLocation.pathname,n)||r.currentLocation.pathname,i=_(r.nextLocation.pathname,n)||r.nextLocation.pathname;return X(o.pathname,i)!=null||X(o.pathname,s)!=null}function O(e){const[t,r]=u.useState(null),[n,o]=u.useState(!!e),[s,i]=u.useState("");return u.useEffect(()=>{if(!e){r(null),o(!1),i("");return}const d=new AbortController;async function l(){o(!0),i("");try{const c=await fetch(e,{signal:d.signal,headers:{Accept:"application/vnd.github+json"}});if(!c.ok)throw c.status===404?new Error("Not found (404)."):c.status===403||c.status===429?new Error("GitHub rate limit reached. Try again later."):new Error(`Request failed (${c.status}).`);const h=await c.json();r(h)}catch(c){c.name!=="AbortError"&&(i(c.message||"Something went wrong."),r(null))}finally{d.signal.aborted||o(!1)}}return l(),()=>d.abort()},[e]),{data:t,loading:n,error:s}}const A="bahriddinoff01";function _t(){const e=({isActive:t})=>`px-3 py-2 rounded-lg text-sm font-semibold ${t?"bg-indigo-600 text-white":"text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}`;return a.jsxs("div",{className:"mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]",children:[a.jsxs("header",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-5 py-4 dark:border-gray-800",children:[a.jsxs(S,{to:"/",className:"text-lg font-extrabold tracking-tight",children:["GitHub Portfolio",a.jsx("span",{className:"text-indigo-600 dark:text-indigo-300",children:"."})]}),a.jsxs("nav",{"aria-label":"Portfolio",className:"flex flex-wrap gap-2",children:[a.jsx(q,{to:"/",end:!0,className:e,children:"Home"}),a.jsx(q,{to:"/projects",className:e,children:"Projects"}),a.jsx(q,{to:"/about",className:e,children:"About"})]})]}),a.jsx("main",{className:"p-5 sm:p-7",children:a.jsx(xt,{})}),a.jsxs("footer",{className:"border-t border-gray-200 px-5 py-4 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400",children:["Data from the GitHub API · @",A]})]})}function $t(){const{data:e,loading:t,error:r}=O(`https://api.github.com/users/${A}`);return a.jsxs("div",{className:"space-y-4",children:[a.jsx("p",{className:"text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:"Week 14 homework"}),a.jsx("h2",{className:"text-3xl font-extrabold tracking-tight",children:"GitHub-powered portfolio"}),a.jsxs("p",{className:"max-w-2xl text-gray-600 dark:text-gray-400",children:["This portfolio loads real data from the GitHub API using a reusable ",a.jsx("code",{className:"rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800",children:"useFetch"})," hook."]}),t&&a.jsx("p",{className:"text-gray-600 dark:text-gray-400",children:"Loading profile..."}),r&&a.jsxs("p",{className:"text-red-600 dark:text-red-400",children:["Error: ",r]}),e&&a.jsxs("div",{className:"flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40",children:[a.jsx("img",{src:e.avatar_url,alt:`${e.login} avatar`,className:"h-16 w-16 rounded-full border border-gray-200 dark:border-gray-700"}),a.jsxs("div",{children:[a.jsx("p",{className:"font-bold",children:e.name||e.login}),a.jsx("p",{className:"text-sm text-gray-600 dark:text-gray-400",children:e.bio||"No bio."})]})]}),a.jsxs("div",{className:"flex flex-wrap gap-3",children:[a.jsx(S,{to:"/projects",className:"rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700",children:"View projects"}),a.jsx(S,{to:"/about",className:"rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",children:"About me"})]})]})}function Ft(){const{data:e,loading:t,error:r}=O(`https://api.github.com/users/${A}/repos?per_page=20&sort=updated`),[n,o]=u.useState("All"),s=Array.isArray(e)?e:[],i=["All",...new Set(s.map(l=>l.language).filter(Boolean))],d=s.filter(l=>n==="All"||l.language===n);return a.jsxs("div",{children:[a.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:"Projects"}),a.jsx("h2",{className:"text-2xl font-bold",children:"Repositories"}),a.jsxs("p",{className:"mt-2 text-gray-600 dark:text-gray-400",children:["Loaded from GitHub for ",a.jsxs("strong",{children:["@",A]}),". Filter by language."]}),t&&a.jsx("p",{className:"mt-4 text-gray-600 dark:text-gray-400",children:"Loading repositories..."}),r&&a.jsxs("p",{className:"mt-4 text-red-600 dark:text-red-400",children:["Error: ",r]}),!t&&!r&&s.length>0&&a.jsxs("div",{className:"mt-4 flex flex-wrap items-center gap-2",children:[a.jsx("label",{htmlFor:"lang-filter",className:"text-sm font-semibold",children:"Language:"}),a.jsx("select",{id:"lang-filter",value:n,onChange:l=>o(l.target.value),className:"rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900",children:i.map(l=>a.jsx("option",{value:l,children:l},l))}),a.jsxs("span",{className:"text-sm text-gray-500",children:[d.length," shown"]})]}),!t&&!r&&a.jsx("ul",{className:"mt-6 grid gap-4 sm:grid-cols-2",children:d.map(l=>a.jsx("li",{children:a.jsxs(S,{to:`/projects/${encodeURIComponent(l.name)}`,className:"block h-full rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-indigo-500 dark:border-gray-800 dark:bg-gray-900/40",children:[a.jsxs("div",{className:"flex items-start justify-between gap-3",children:[a.jsx("h3",{className:"font-bold text-indigo-700 dark:text-indigo-300",children:l.name}),a.jsxs("span",{className:"shrink-0 text-sm text-gray-600 dark:text-gray-400",children:["★ ",l.stargazers_count]})]}),a.jsx("p",{className:"mt-2 text-sm text-gray-600 dark:text-gray-400",children:l.description||"No description."}),a.jsxs("div",{className:"mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500",children:[a.jsx("span",{children:l.language||"Unknown"}),a.jsxs("span",{children:["Updated ",new Date(l.updated_at).toLocaleDateString()]})]})]})},l.id))})]})}function Ot(){const{name:e}=rt(),[t,r]=u.useState(!1),{data:n,loading:o,error:s}=O(`https://api.github.com/repos/${A}/${e}`),{data:i,loading:d,error:l}=O(`https://api.github.com/repos/${A}/${e}/commits?per_page=5`),c=Array.isArray(i)?i:[],h=t?c:c.slice(0,3);return a.jsxs("div",{children:[a.jsx(S,{to:"/projects",className:"text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300",children:"← Back to projects"}),o&&a.jsx("p",{className:"mt-4 text-gray-600 dark:text-gray-400",children:"Loading repository..."}),s&&a.jsxs("p",{className:"mt-4 text-red-600 dark:text-red-400",children:["Error: ",s]}),n&&a.jsxs("div",{className:"mt-4",children:[a.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:"Repository"}),a.jsx("h2",{className:"text-2xl font-bold",children:n.name}),a.jsx("p",{className:"mt-2 text-gray-600 dark:text-gray-400",children:n.description||"No description."}),a.jsxs("dl",{className:"mt-4 grid gap-2 text-sm sm:grid-cols-2",children:[a.jsxs("div",{children:[a.jsx("dt",{className:"inline font-semibold",children:"Language: "}),a.jsx("dd",{className:"inline",children:n.language||"Unknown"})]}),a.jsxs("div",{children:[a.jsx("dt",{className:"inline font-semibold",children:"Stars: "}),a.jsx("dd",{className:"inline",children:n.stargazers_count})]}),a.jsxs("div",{children:[a.jsx("dt",{className:"inline font-semibold",children:"Forks: "}),a.jsx("dd",{className:"inline",children:n.forks_count})]}),a.jsxs("div",{children:[a.jsx("dt",{className:"inline font-semibold",children:"Open issues: "}),a.jsx("dd",{className:"inline",children:n.open_issues_count})]})]}),a.jsx("a",{href:n.html_url,target:"_blank",rel:"noreferrer",className:"mt-4 inline-block rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700",children:"View on GitHub"})]}),a.jsxs("div",{className:"mt-8",children:[a.jsx("h3",{className:"text-lg font-bold",children:"Latest commits"}),d&&a.jsx("p",{className:"mt-2 text-gray-600 dark:text-gray-400",children:"Loading commits..."}),l&&a.jsxs("p",{className:"mt-2 text-red-600 dark:text-red-400",children:["Error loading commits: ",l]}),!d&&!l&&c.length===0&&a.jsx("p",{className:"mt-2 text-gray-600 dark:text-gray-400",children:"No commits found."}),!d&&!l&&c.length>0&&a.jsxs(a.Fragment,{children:[a.jsx("ul",{className:"mt-3 divide-y divide-gray-200 rounded-xl border border-gray-200 dark:divide-gray-800 dark:border-gray-800",children:h.map(m=>{var p,y;return a.jsxs("li",{className:"px-4 py-3",children:[a.jsx("p",{className:"font-medium",children:m.commit.message.split(`
`)[0]}),a.jsxs("p",{className:"mt-1 text-xs text-gray-500",children:[(p=m.commit.author)==null?void 0:p.name," · ",new Date((y=m.commit.author)==null?void 0:y.date).toLocaleDateString()]})]},m.sha)})}),c.length>3&&a.jsx("button",{type:"button",onClick:()=>r(m=>!m),className:"mt-3 text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300",children:t?"Show 3 commits":"Show 5 commits"})]})]})]})}function Tt(){const{data:e,loading:t,error:r}=O(`https://api.github.com/users/${A}`);return a.jsxs("div",{children:[a.jsx("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300",children:"About"}),a.jsx("h2",{className:"text-2xl font-bold",children:"About this developer"}),t&&a.jsx("p",{className:"mt-4 text-gray-600 dark:text-gray-400",children:"Loading profile..."}),r&&a.jsxs("p",{className:"mt-4 text-red-600 dark:text-red-400",children:["Error: ",r]}),e&&a.jsxs("div",{className:"mt-5 flex flex-col gap-5 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:flex-row sm:items-start dark:border-gray-800 dark:bg-gray-900/40",children:[a.jsx("img",{src:e.avatar_url,alt:`${e.login} avatar`,className:"h-24 w-24 rounded-full border border-gray-200 dark:border-gray-700"}),a.jsxs("div",{children:[a.jsx("h3",{className:"text-xl font-bold",children:e.name||e.login}),a.jsxs("p",{className:"text-sm text-gray-500",children:["@",e.login]}),a.jsx("p",{className:"mt-3 text-gray-700 dark:text-gray-300",children:e.bio||"No bio available."}),a.jsxs("dl",{className:"mt-4 flex flex-wrap gap-4 text-sm",children:[a.jsxs("div",{children:[a.jsx("dt",{className:"inline font-semibold",children:"Followers: "}),a.jsx("dd",{className:"inline",children:e.followers})]}),a.jsxs("div",{children:[a.jsx("dt",{className:"inline font-semibold",children:"Following: "}),a.jsx("dd",{className:"inline",children:e.following})]}),a.jsxs("div",{children:[a.jsx("dt",{className:"inline font-semibold",children:"Public repos: "}),a.jsx("dd",{className:"inline",children:e.public_repos})]})]}),a.jsx("a",{href:e.html_url,target:"_blank",rel:"noreferrer",className:"mt-4 inline-block text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300",children:"GitHub profile →"})]})]})]})}function It(){return a.jsx(Ct,{children:a.jsx(vt,{children:a.jsxs(R,{element:a.jsx(_t,{}),children:[a.jsx(R,{index:!0,element:a.jsx($t,{})}),a.jsx(R,{path:"projects",element:a.jsx(Ft,{})}),a.jsx(R,{path:"projects/:name",element:a.jsx(Ot,{})}),a.jsx(R,{path:"about",element:a.jsx(Tt,{})}),a.jsx(R,{path:"*",element:a.jsxs("div",{children:[a.jsx("h2",{className:"text-2xl font-bold",children:"Page not found"}),a.jsx(S,{to:"/",className:"mt-3 inline-block text-indigo-700 hover:underline dark:text-indigo-300",children:"Go home"})]})})]})})})}const Bt=`import { useState } from "react";
import { HashRouter, Routes, Route, NavLink, Link, Outlet, useParams } from "react-router-dom";
import useFetch from "./useFetch.js";

const USERNAME = "bahriddinoff01"; // change this to show a different GitHub profile

function Layout() {
  const link = ({ isActive }) =>
    \`px-3 py-2 rounded-lg text-sm font-semibold \${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"}\`;
  return (
    <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-[#1a1a22]">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-5 py-4 dark:border-gray-800">
        <Link to="/" className="text-lg font-extrabold tracking-tight">GitHub Portfolio<span className="text-indigo-600 dark:text-indigo-300">.</span></Link>
        <nav aria-label="Portfolio" className="flex flex-wrap gap-2">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/projects" className={link}>Projects</NavLink>
          <NavLink to="/about" className={link}>About</NavLink>
        </nav>
      </header>
      <main className="p-5 sm:p-7"><Outlet /></main>
      <footer className="border-t border-gray-200 px-5 py-4 text-sm text-gray-600 dark:border-gray-800 dark:text-gray-400">Data from the GitHub API · @{USERNAME}</footer>
    </div>
  );
}

function Home() {
  const { data: user, loading, error } = useFetch(\`https://api.github.com/users/\${USERNAME}\`);
  return (
    <div className="space-y-4">
      <p className="text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Week 14 homework</p>
      <h2 className="text-3xl font-extrabold tracking-tight">GitHub-powered portfolio</h2>
      <p className="max-w-2xl text-gray-600 dark:text-gray-400">This portfolio loads real data from the GitHub API using a reusable <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-gray-800">useFetch</code> hook.</p>
      {loading && <p className="text-gray-600 dark:text-gray-400">Loading profile...</p>}
      {error && <p className="text-red-600 dark:text-red-400">Error: {error}</p>}
      {user && (
        <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900/40">
          <img src={user.avatar_url} alt={\`\${user.login} avatar\`} className="h-16 w-16 rounded-full border border-gray-200 dark:border-gray-700" />
          <div>
            <p className="font-bold">{user.name || user.login}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{user.bio || "No bio."}</p>
          </div>
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        <Link to="/projects" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">View projects</Link>
        <Link to="/about" className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">About me</Link>
      </div>
    </div>
  );
}

function Projects() {
  const { data: repos, loading, error } = useFetch(\`https://api.github.com/users/\${USERNAME}/repos?per_page=20&sort=updated\`);
  const [language, setLanguage] = useState("All");
  const list = Array.isArray(repos) ? repos : [];
  const languages = ["All", ...new Set(list.map((r) => r.language).filter(Boolean))];
  const shown = list.filter((r) => language === "All" || r.language === language);

  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Projects</p>
      <h2 className="text-2xl font-bold">Repositories</h2>
      <p className="mt-2 text-gray-600 dark:text-gray-400">Loaded from GitHub for <strong>@{USERNAME}</strong>. Filter by language.</p>

      {loading && <p className="mt-4 text-gray-600 dark:text-gray-400">Loading repositories...</p>}
      {error && <p className="mt-4 text-red-600 dark:text-red-400">Error: {error}</p>}

      {!loading && !error && list.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <label htmlFor="lang-filter" className="text-sm font-semibold">Language:</label>
          <select id="lang-filter" value={language} onChange={(e) => setLanguage(e.target.value)} className="rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-900">
            {languages.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <span className="text-sm text-gray-500">{shown.length} shown</span>
        </div>
      )}

      {!loading && !error && (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {shown.map((repo) => (
            <li key={repo.id}>
              <Link to={\`/projects/\${encodeURIComponent(repo.name)}\`} className="block h-full rounded-2xl border border-gray-200 bg-gray-50 p-5 hover:border-indigo-500 dark:border-gray-800 dark:bg-gray-900/40">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-indigo-700 dark:text-indigo-300">{repo.name}</h3>
                  <span className="shrink-0 text-sm text-gray-600 dark:text-gray-400">★ {repo.stargazers_count}</span>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{repo.description || "No description."}</p>
                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                  <span>{repo.language || "Unknown"}</span>
                  <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ProjectDetail() {
  const { name } = useParams();
  const [showAll, setShowAll] = useState(false);
  const { data: repo, loading: repoLoading, error: repoError } = useFetch(\`https://api.github.com/repos/\${USERNAME}/\${name}\`);
  const { data: commits, loading: commitsLoading, error: commitsError } = useFetch(\`https://api.github.com/repos/\${USERNAME}/\${name}/commits?per_page=5\`);

  const commitList = Array.isArray(commits) ? commits : [];
  const visibleCommits = showAll ? commitList : commitList.slice(0, 3);

  return (
    <div>
      <Link to="/projects" className="text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300">← Back to projects</Link>

      {repoLoading && <p className="mt-4 text-gray-600 dark:text-gray-400">Loading repository...</p>}
      {repoError && <p className="mt-4 text-red-600 dark:text-red-400">Error: {repoError}</p>}

      {repo && (
        <div className="mt-4">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">Repository</p>
          <h2 className="text-2xl font-bold">{repo.name}</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{repo.description || "No description."}</p>
          <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <div><dt className="inline font-semibold">Language: </dt><dd className="inline">{repo.language || "Unknown"}</dd></div>
            <div><dt className="inline font-semibold">Stars: </dt><dd className="inline">{repo.stargazers_count}</dd></div>
            <div><dt className="inline font-semibold">Forks: </dt><dd className="inline">{repo.forks_count}</dd></div>
            <div><dt className="inline font-semibold">Open issues: </dt><dd className="inline">{repo.open_issues_count}</dd></div>
          </dl>
          <a href={repo.html_url} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold hover:border-indigo-500 dark:border-gray-700">View on GitHub</a>
        </div>
      )}

      <div className="mt-8">
        <h3 className="text-lg font-bold">Latest commits</h3>
        {commitsLoading && <p className="mt-2 text-gray-600 dark:text-gray-400">Loading commits...</p>}
        {commitsError && <p className="mt-2 text-red-600 dark:text-red-400">Error loading commits: {commitsError}</p>}
        {!commitsLoading && !commitsError && commitList.length === 0 && <p className="mt-2 text-gray-600 dark:text-gray-400">No commits found.</p>}
        {!commitsLoading && !commitsError && commitList.length > 0 && (
          <>
            <ul className="mt-3 divide-y divide-gray-200 rounded-xl border border-gray-200 dark:divide-gray-800 dark:border-gray-800">
              {visibleCommits.map((c) => (
                <li key={c.sha} className="px-4 py-3">
                  <p className="font-medium">{c.commit.message.split("\\n")[0]}</p>
                  <p className="mt-1 text-xs text-gray-500">{c.commit.author?.name} · {new Date(c.commit.author?.date).toLocaleDateString()}</p>
                </li>
              ))}
            </ul>
            {commitList.length > 3 && (
              <button type="button" onClick={() => setShowAll((v) => !v)} className="mt-3 text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                {showAll ? "Show 3 commits" : "Show 5 commits"}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function About() {
  const { data: user, loading, error } = useFetch(\`https://api.github.com/users/\${USERNAME}\`);
  return (
    <div>
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-indigo-700 dark:text-indigo-300">About</p>
      <h2 className="text-2xl font-bold">About this developer</h2>
      {loading && <p className="mt-4 text-gray-600 dark:text-gray-400">Loading profile...</p>}
      {error && <p className="mt-4 text-red-600 dark:text-red-400">Error: {error}</p>}
      {user && (
        <div className="mt-5 flex flex-col gap-5 rounded-2xl border border-gray-200 bg-gray-50 p-5 sm:flex-row sm:items-start dark:border-gray-800 dark:bg-gray-900/40">
          <img src={user.avatar_url} alt={\`\${user.login} avatar\`} className="h-24 w-24 rounded-full border border-gray-200 dark:border-gray-700" />
          <div>
            <h3 className="text-xl font-bold">{user.name || user.login}</h3>
            <p className="text-sm text-gray-500">@{user.login}</p>
            <p className="mt-3 text-gray-700 dark:text-gray-300">{user.bio || "No bio available."}</p>
            <dl className="mt-4 flex flex-wrap gap-4 text-sm">
              <div><dt className="inline font-semibold">Followers: </dt><dd className="inline">{user.followers}</dd></div>
              <div><dt className="inline font-semibold">Following: </dt><dd className="inline">{user.following}</dd></div>
              <div><dt className="inline font-semibold">Public repos: </dt><dd className="inline">{user.public_repos}</dd></div>
            </dl>
            <a href={user.html_url} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm font-semibold text-indigo-700 hover:underline dark:text-indigo-300">GitHub profile →</a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function GitHubPortfolio() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:name" element={<ProjectDetail />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<div><h2 className="text-2xl font-bold">Page not found</h2><Link to="/" className="mt-3 inline-block text-indigo-700 hover:underline dark:text-indigo-300">Go home</Link></div>} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
`,Ht=`import { useEffect, useState } from "react";

// Reusable hook: handles loading, error, data, and cancels on cleanup/URL change.
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!url) {
      setData(null);
      setLoading(false);
      setError("");
      return;
    }

    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) {
          if (res.status === 404) throw new Error("Not found (404).");
          if (res.status === 403 || res.status === 429) throw new Error("GitHub rate limit reached. Try again later.");
          throw new Error(\`Request failed (\${res.status}).\`);
        }
        const json = await res.json();
        setData(json);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong.");
          setData(null);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort(); // cancel when url changes or component unmounts
  }, [url]);

  return { data, loading, error };
}
`;Le(It,[{name:"useFetch.js",code:Ht},{name:"GitHubPortfolio.jsx",code:Bt}]);
