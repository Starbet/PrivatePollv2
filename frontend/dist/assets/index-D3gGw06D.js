import{t as Qr,r as ze,u as J,aK as Vr,aL as Jr,aM as Gr,aN as Yr,aO as Kr,aP as Zr,aQ as Xr,aR as eo,aS as to,aT as no,aU as ro,aV as oo,aW as io,aX as so,aY as ao,aZ as co,a_ as lo,a$ as uo,v as Rt,o as nn,q as Te,b0 as _o,S as rn}from"./index-C-Pwd3SG.js";import{r as fo,f as ho,g as po,i as mo,b as go,s as vo,a as yo,m as wo,d as ae,o as bo,h as Tt,n as Eo}from"./index.es-Y30Lc-Cx.js";var ce,E,on,B,Ot,sn,an,cn,Qe,Ae,Ue,ln,oe={},un=[],ko=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,le=Array.isArray;function q(t,e){for(var n in e)t[n]=e[n];return t}function Ve(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function A(t,e,n){var r,o,i,s={};for(i in e)i=="key"?r=e[i]:i=="ref"?o=e[i]:s[i]=e[i];if(arguments.length>2&&(s.children=arguments.length>3?ce.call(arguments,2):n),typeof t=="function"&&t.defaultProps!=null)for(i in t.defaultProps)s[i]===void 0&&(s[i]=t.defaultProps[i]);return ne(t,s,r,o,null)}function ne(t,e,n,r,o){var i={type:t,props:e,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:o??++on,__i:-1,__u:0};return o==null&&E.vnode!=null&&E.vnode(i),i}function _n(){return{current:null}}function U(t){return t.children}function M(t,e){this.props=t,this.context=e}function G(t,e){if(e==null)return t.__?G(t.__,t.__i+1):null;for(var n;e<t.__k.length;e++)if((n=t.__k[e])!=null&&n.__e!=null)return n.__e;return typeof t.type=="function"?G(t):null}function dn(t){var e,n;if((t=t.__)!=null&&t.__c!=null){for(t.__e=t.__c.base=null,e=0;e<t.__k.length;e++)if((n=t.__k[e])!=null&&n.__e!=null){t.__e=t.__c.base=n.__e;break}return dn(t)}}function $e(t){(!t.__d&&(t.__d=!0)&&B.push(t)&&!ve.__r++||Ot!=E.debounceRendering)&&((Ot=E.debounceRendering)||sn)(ve)}function ve(){for(var t,e,n,r,o,i,s,u=1;B.length;)B.length>u&&B.sort(an),t=B.shift(),u=B.length,t.__d&&(n=void 0,r=void 0,o=(r=(e=t).__v).__e,i=[],s=[],e.__P&&((n=q({},r)).__v=r.__v+1,E.vnode&&E.vnode(n),Je(e.__P,n,r,e.__n,e.__P.namespaceURI,32&r.__u?[o]:null,i,o??G(r),!!(32&r.__u),s),n.__v=r.__v,n.__.__k[n.__i]=n,pn(i,n,s),r.__e=r.__=null,n.__e!=o&&dn(n)));ve.__r=0}function fn(t,e,n,r,o,i,s,u,f,_,m){var c,y,v,k,I,S,a,l=r&&r.__k||un,h=e.length;for(f=So(n,e,l,f,h),c=0;c<h;c++)(v=n.__k[c])!=null&&(y=v.__i==-1?oe:l[v.__i]||oe,v.__i=c,S=Je(t,v,y,o,i,s,u,f,_,m),k=v.__e,v.ref&&y.ref!=v.ref&&(y.ref&&Ge(y.ref,null,v),m.push(v.ref,v.__c||k,v)),I==null&&k!=null&&(I=k),(a=!!(4&v.__u))||y.__k===v.__k?f=hn(v,f,t,a):typeof v.type=="function"&&S!==void 0?f=S:k&&(f=k.nextSibling),v.__u&=-7);return n.__e=I,f}function So(t,e,n,r,o){var i,s,u,f,_,m=n.length,c=m,y=0;for(t.__k=new Array(o),i=0;i<o;i++)(s=e[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(f=i+y,(s=t.__k[i]=typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?ne(null,s,null,null,null):le(s)?ne(U,{children:s},null,null,null):s.constructor==null&&s.__b>0?ne(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):s).__=t,s.__b=t.__b+1,u=null,(_=s.__i=Co(s,n,f,c))!=-1&&(c--,(u=n[_])&&(u.__u|=2)),u==null||u.__v==null?(_==-1&&(o>m?y--:o<m&&y++),typeof s.type!="function"&&(s.__u|=4)):_!=f&&(_==f-1?y--:_==f+1?y++:(_>f?y--:y++,s.__u|=4))):t.__k[i]=null;if(c)for(i=0;i<m;i++)(u=n[i])!=null&&!(2&u.__u)&&(u.__e==r&&(r=G(u)),gn(u,u));return r}function hn(t,e,n,r){var o,i;if(typeof t.type=="function"){for(o=t.__k,i=0;o&&i<o.length;i++)o[i]&&(o[i].__=t,e=hn(o[i],e,n,r));return e}t.__e!=e&&(r&&(e&&t.type&&!e.parentNode&&(e=G(t)),n.insertBefore(t.__e,e||null)),e=t.__e);do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function $(t,e){return e=e||[],t==null||typeof t=="boolean"||(le(t)?t.some(function(n){$(n,e)}):e.push(t)),e}function Co(t,e,n,r){var o,i,s,u=t.key,f=t.type,_=e[n],m=_!=null&&(2&_.__u)==0;if(_===null&&t.key==null||m&&u==_.key&&f==_.type)return n;if(r>(m?1:0)){for(o=n-1,i=n+1;o>=0||i<e.length;)if((_=e[s=o>=0?o--:i++])!=null&&!(2&_.__u)&&u==_.key&&f==_.type)return s}return-1}function Nt(t,e,n){e[0]=="-"?t.setProperty(e,n??""):t[e]=n==null?"":typeof n!="number"||ko.test(e)?n:n+"px"}function pe(t,e,n,r,o){var i,s;e:if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof r=="string"&&(t.style.cssText=r=""),r)for(e in r)n&&e in n||Nt(t.style,e,"");if(n)for(e in n)r&&n[e]==r[e]||Nt(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")i=e!=(e=e.replace(cn,"$1")),s=e.toLowerCase(),e=s in t||e=="onFocusOut"||e=="onFocusIn"?s.slice(2):e.slice(2),t.l||(t.l={}),t.l[e+i]=n,n?r?n.u=r.u:(n.u=Qe,t.addEventListener(e,i?Ue:Ae,i)):t.removeEventListener(e,i?Ue:Ae,i);else{if(o=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{t[e]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n))}}function Mt(t){return function(e){if(this.l){var n=this.l[e.type+t];if(e.t==null)e.t=Qe++;else if(e.t<n.u)return;return n(E.event?E.event(e):e)}}}function Je(t,e,n,r,o,i,s,u,f,_){var m,c,y,v,k,I,S,a,l,h,d,g,b,w,R,O,L,N=e.type;if(e.constructor!=null)return null;128&n.__u&&(f=!!(32&n.__u),i=[u=e.__e=n.__e]),(m=E.__b)&&m(e);e:if(typeof N=="function")try{if(a=e.props,l="prototype"in N&&N.prototype.render,h=(m=N.contextType)&&r[m.__c],d=m?h?h.props.value:m.__:r,n.__c?S=(c=e.__c=n.__c).__=c.__E:(l?e.__c=c=new N(a,d):(e.__c=c=new M(a,d),c.constructor=N,c.render=Io),h&&h.sub(c),c.props=a,c.state||(c.state={}),c.context=d,c.__n=r,y=c.__d=!0,c.__h=[],c._sb=[]),l&&c.__s==null&&(c.__s=c.state),l&&N.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=q({},c.__s)),q(c.__s,N.getDerivedStateFromProps(a,c.__s))),v=c.props,k=c.state,c.__v=e,y)l&&N.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),l&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(l&&N.getDerivedStateFromProps==null&&a!==v&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(a,d),!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(a,c.__s,d)===!1||e.__v==n.__v){for(e.__v!=n.__v&&(c.props=a,c.state=c.__s,c.__d=!1),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(D){D&&(D.__=e)}),g=0;g<c._sb.length;g++)c.__h.push(c._sb[g]);c._sb=[],c.__h.length&&s.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(a,c.__s,d),l&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(v,k,I)})}if(c.context=d,c.props=a,c.__P=t,c.__e=!1,b=E.__r,w=0,l){for(c.state=c.__s,c.__d=!1,b&&b(e),m=c.render(c.props,c.state,c.context),R=0;R<c._sb.length;R++)c.__h.push(c._sb[R]);c._sb=[]}else do c.__d=!1,b&&b(e),m=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++w<25);c.state=c.__s,c.getChildContext!=null&&(r=q(q({},r),c.getChildContext())),l&&!y&&c.getSnapshotBeforeUpdate!=null&&(I=c.getSnapshotBeforeUpdate(v,k)),O=m,m!=null&&m.type===U&&m.key==null&&(O=mn(m.props.children)),u=fn(t,le(O)?O:[O],e,n,r,o,i,s,u,f,_),c.base=e.__e,e.__u&=-161,c.__h.length&&s.push(c),S&&(c.__E=c.__=null)}catch(D){if(e.__v=null,f||i!=null)if(D.then){for(e.__u|=f?160:128;u&&u.nodeType==8&&u.nextSibling;)u=u.nextSibling;i[i.indexOf(u)]=null,e.__e=u}else{for(L=i.length;L--;)Ve(i[L]);Pe(e)}else e.__e=n.__e,e.__k=n.__k,D.then||Pe(e);E.__e(D,e,n)}else i==null&&e.__v==n.__v?(e.__k=n.__k,e.__e=n.__e):u=e.__e=xo(n.__e,e,n,r,o,i,s,f,_);return(m=E.diffed)&&m(e),128&e.__u?void 0:u}function Pe(t){t&&t.__c&&(t.__c.__e=!0),t&&t.__k&&t.__k.forEach(Pe)}function pn(t,e,n){for(var r=0;r<n.length;r++)Ge(n[r],n[++r],n[++r]);E.__c&&E.__c(e,t),t.some(function(o){try{t=o.__h,o.__h=[],t.some(function(i){i.call(o)})}catch(i){E.__e(i,o.__v)}})}function mn(t){return typeof t!="object"||t==null||t.__b&&t.__b>0?t:le(t)?t.map(mn):q({},t)}function xo(t,e,n,r,o,i,s,u,f){var _,m,c,y,v,k,I,S=n.props,a=e.props,l=e.type;if(l=="svg"?o="http://www.w3.org/2000/svg":l=="math"?o="http://www.w3.org/1998/Math/MathML":o||(o="http://www.w3.org/1999/xhtml"),i!=null){for(_=0;_<i.length;_++)if((v=i[_])&&"setAttribute"in v==!!l&&(l?v.localName==l:v.nodeType==3)){t=v,i[_]=null;break}}if(t==null){if(l==null)return document.createTextNode(a);t=document.createElementNS(o,l,a.is&&a),u&&(E.__m&&E.__m(e,i),u=!1),i=null}if(l==null)S===a||u&&t.data==a||(t.data=a);else{if(i=i&&ce.call(t.childNodes),S=n.props||oe,!u&&i!=null)for(S={},_=0;_<t.attributes.length;_++)S[(v=t.attributes[_]).name]=v.value;for(_ in S)if(v=S[_],_!="children"){if(_=="dangerouslySetInnerHTML")c=v;else if(!(_ in a)){if(_=="value"&&"defaultValue"in a||_=="checked"&&"defaultChecked"in a)continue;pe(t,_,null,v,o)}}for(_ in a)v=a[_],_=="children"?y=v:_=="dangerouslySetInnerHTML"?m=v:_=="value"?k=v:_=="checked"?I=v:u&&typeof v!="function"||S[_]===v||pe(t,_,v,S[_],o);if(m)u||c&&(m.__html==c.__html||m.__html==t.innerHTML)||(t.innerHTML=m.__html),e.__k=[];else if(c&&(t.innerHTML=""),fn(e.type=="template"?t.content:t,le(y)?y:[y],e,n,r,l=="foreignObject"?"http://www.w3.org/1999/xhtml":o,i,s,i?i[0]:n.__k&&G(n,0),u,f),i!=null)for(_=i.length;_--;)Ve(i[_]);u||(_="value",l=="progress"&&k==null?t.removeAttribute("value"):k!=null&&(k!==t[_]||l=="progress"&&!k||l=="option"&&k!=S[_])&&pe(t,_,k,S[_],o),_="checked",I!=null&&I!=t[_]&&pe(t,_,I,S[_],o))}return t}function Ge(t,e,n){try{if(typeof t=="function"){var r=typeof t.__u=="function";r&&t.__u(),r&&e==null||(t.__u=t(e))}else t.current=e}catch(o){E.__e(o,n)}}function gn(t,e,n){var r,o;if(E.unmount&&E.unmount(t),(r=t.ref)&&(r.current&&r.current!=t.__e||Ge(r,null,e)),(r=t.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(i){E.__e(i,e)}r.base=r.__P=null}if(r=t.__k)for(o=0;o<r.length;o++)r[o]&&gn(r[o],e,n||typeof t.type!="function");n||Ve(t.__e),t.__c=t.__=t.__e=void 0}function Io(t,e,n){return this.constructor(t,n)}function ie(t,e,n){var r,o,i,s;e==document&&(e=document.documentElement),E.__&&E.__(t,e),o=(r=typeof n=="function")?null:n&&n.__k||e.__k,i=[],s=[],Je(e,t=(!r&&n||e).__k=A(U,null,[t]),o||oe,oe,e.namespaceURI,!r&&n?[n]:o?null:e.firstChild?ce.call(e.childNodes):null,i,!r&&n?n:o?o.__e:e.firstChild,r,s),pn(i,t,s)}function vn(t,e){ie(t,e,vn)}function Ro(t,e,n){var r,o,i,s,u=q({},t.props);for(i in t.type&&t.type.defaultProps&&(s=t.type.defaultProps),e)i=="key"?r=e[i]:i=="ref"?o=e[i]:u[i]=e[i]===void 0&&s!=null?s[i]:e[i];return arguments.length>2&&(u.children=arguments.length>3?ce.call(arguments,2):n),ne(t.type,u,r||t.key,o||t.ref,null)}function yn(t){function e(n){var r,o;return this.getChildContext||(r=new Set,(o={})[e.__c]=this,this.getChildContext=function(){return o},this.componentWillUnmount=function(){r=null},this.shouldComponentUpdate=function(i){this.props.value!=i.value&&r.forEach(function(s){s.__e=!0,$e(s)})},this.sub=function(i){r.add(i);var s=i.componentWillUnmount;i.componentWillUnmount=function(){r&&r.delete(i),s&&s.call(i)}}),n.children}return e.__c="__cC"+ln++,e.__=t,e.Provider=e.__l=(e.Consumer=function(n,r){return n.children(r)}).contextType=e,e}ce=un.slice,E={__e:function(t,e,n,r){for(var o,i,s;e=e.__;)if((o=e.__c)&&!o.__)try{if((i=o.constructor)&&i.getDerivedStateFromError!=null&&(o.setState(i.getDerivedStateFromError(t)),s=o.__d),o.componentDidCatch!=null&&(o.componentDidCatch(t,r||{}),s=o.__d),s)return o.__E=o}catch(u){t=u}throw t}},on=0,M.prototype.setState=function(t,e){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=q({},this.state),typeof t=="function"&&(t=t(q({},n),this.props)),t&&q(n,t),t!=null&&this.__v&&(e&&this._sb.push(e),$e(this))},M.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),$e(this))},M.prototype.render=U,B=[],sn=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,an=function(t,e){return t.__v.__b-e.__v.__b},ve.__r=0,cn=/(PointerCapture)$|Capture$/i,Qe=0,Ae=Mt(!1),Ue=Mt(!0),ln=0;var P,C,Oe,Lt,Y=0,wn=[],x=E,qt=x.__b,At=x.__r,Ut=x.diffed,$t=x.__c,Pt=x.unmount,Dt=x.__;function z(t,e){x.__h&&x.__h(C,t,Y||e),Y=0;var n=C.__H||(C.__H={__:[],__h:[]});return t>=n.__.length&&n.__.push({}),n.__[t]}function ue(t){return Y=1,be(bn,t)}function be(t,e,n){var r=z(P++,2);if(r.t=t,!r.__c&&(r.__=[n?n(e):bn(void 0,e),function(u){var f=r.__N?r.__N[0]:r.__[0],_=r.t(f,u);f!==_&&(r.__N=[_,r.__[1]],r.__c.setState({}))}],r.__c=C,!C.__f)){var o=function(u,f,_){if(!r.__c.__H)return!0;var m=r.__c.__H.__.filter(function(y){return!!y.__c});if(m.every(function(y){return!y.__N}))return!i||i.call(this,u,f,_);var c=r.__c.props!==u;return m.forEach(function(y){if(y.__N){var v=y.__[0];y.__=y.__N,y.__N=void 0,v!==y.__[0]&&(c=!0)}}),i&&i.call(this,u,f,_)||c};C.__f=!0;var i=C.shouldComponentUpdate,s=C.componentWillUpdate;C.componentWillUpdate=function(u,f,_){if(this.__e){var m=i;i=void 0,o(u,f,_),i=m}s&&s.call(this,u,f,_)},C.shouldComponentUpdate=o}return r.__N||r.__}function Ee(t,e){var n=z(P++,3);!x.__s&&nt(n.__H,e)&&(n.__=t,n.u=e,C.__H.__h.push(n))}function X(t,e){var n=z(P++,4);!x.__s&&nt(n.__H,e)&&(n.__=t,n.u=e,C.__h.push(n))}function Ye(t){return Y=5,_e(function(){return{current:t}},[])}function Ke(t,e,n){Y=6,X(function(){if(typeof t=="function"){var r=t(e());return function(){t(null),r&&typeof r=="function"&&r()}}if(t)return t.current=e(),function(){return t.current=null}},n==null?n:n.concat(t))}function _e(t,e){var n=z(P++,7);return nt(n.__H,e)&&(n.__=t(),n.__H=e,n.__h=t),n.__}function Ze(t,e){return Y=8,_e(function(){return t},e)}function Xe(t){var e=C.context[t.__c],n=z(P++,9);return n.c=t,e?(n.__==null&&(n.__=!0,e.sub(C)),e.props.value):t.__}function et(t,e){x.useDebugValue&&x.useDebugValue(e?e(t):t)}function To(t){var e=z(P++,10),n=ue();return e.__=t,C.componentDidCatch||(C.componentDidCatch=function(r,o){e.__&&e.__(r,o),n[1](r)}),[n[0],function(){n[1](void 0)}]}function tt(){var t=z(P++,11);if(!t.__){for(var e=C.__v;e!==null&&!e.__m&&e.__!==null;)e=e.__;var n=e.__m||(e.__m=[0,0]);t.__="P"+n[0]+"-"+n[1]++}return t.__}function Oo(){for(var t;t=wn.shift();)if(t.__P&&t.__H)try{t.__H.__h.forEach(me),t.__H.__h.forEach(De),t.__H.__h=[]}catch(e){t.__H.__h=[],x.__e(e,t.__v)}}x.__b=function(t){C=null,qt&&qt(t)},x.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),Dt&&Dt(t,e)},x.__r=function(t){At&&At(t),P=0;var e=(C=t.__c).__H;e&&(Oe===C?(e.__h=[],C.__h=[],e.__.forEach(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(e.__h.forEach(me),e.__h.forEach(De),e.__h=[],P=0)),Oe=C},x.diffed=function(t){Ut&&Ut(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&(wn.push(e)!==1&&Lt===x.requestAnimationFrame||((Lt=x.requestAnimationFrame)||No)(Oo)),e.__H.__.forEach(function(n){n.u&&(n.__H=n.u),n.u=void 0})),Oe=C=null},x.__c=function(t,e){e.some(function(n){try{n.__h.forEach(me),n.__h=n.__h.filter(function(r){return!r.__||De(r)})}catch(r){e.some(function(o){o.__h&&(o.__h=[])}),e=[],x.__e(r,n.__v)}}),$t&&$t(t,e)},x.unmount=function(t){Pt&&Pt(t);var e,n=t.__c;n&&n.__H&&(n.__H.__.forEach(function(r){try{me(r)}catch(o){e=o}}),n.__H=void 0,e&&x.__e(e,n.__v))};var jt=typeof requestAnimationFrame=="function";function No(t){var e,n=function(){clearTimeout(r),jt&&cancelAnimationFrame(e),setTimeout(t)},r=setTimeout(n,35);jt&&(e=requestAnimationFrame(n))}function me(t){var e=C,n=t.__c;typeof n=="function"&&(t.__c=void 0,n()),C=e}function De(t){var e=C;t.__c=t.__(),C=e}function nt(t,e){return!t||t.length!==e.length||e.some(function(n,r){return n!==t[r]})}function bn(t,e){return typeof e=="function"?e(t):e}class Ht extends fo{constructor(e){super(e),this.events=new Qr.EventEmitter,this.hasRegisteredEventListeners=!1,this.connection=this.setConnection(e),this.connection.connected&&this.registerEventListeners()}async connect(e=this.connection){await this.open(e)}async disconnect(){await this.close()}on(e,n){this.events.on(e,n)}once(e,n){this.events.once(e,n)}off(e,n){this.events.off(e,n)}removeListener(e,n){this.events.removeListener(e,n)}async request(e,n){return this.requestStrict(ho(e.method,e.params||[],e.id||po().toString()),n)}async requestStrict(e,n){return new Promise(async(r,o)=>{if(!this.connection.connected)try{await this.open()}catch(i){o(i)}this.events.on(`${e.id}`,i=>{mo(i)?o(i.error):r(i.result)});try{await this.connection.send(e,n)}catch(i){o(i)}})}setConnection(e=this.connection){return e}onPayload(e){this.events.emit("payload",e),go(e)?this.events.emit(`${e.id}`,e):this.events.emit("message",{type:e.method,data:e.params})}onClose(e){e&&e.code===3e3&&this.events.emit("error",new Error(`WebSocket connection closed abnormally with code: ${e.code} ${e.reason?`(${e.reason})`:""}`)),this.events.emit("disconnect")}async open(e=this.connection){this.connection===e&&this.connection.connected||(this.connection.connected&&this.close(),typeof e=="string"&&(await this.connection.open(e),e=this.connection),this.connection=this.setConnection(e),await this.connection.open(),this.registerEventListeners(),this.events.emit("connect"))}async close(){await this.connection.close()}registerEventListeners(){this.hasRegisteredEventListeners||(this.connection.on("payload",e=>this.onPayload(e)),this.connection.on("close",e=>this.onClose(e)),this.connection.on("error",e=>this.events.emit("error",e)),this.connection.on("register_error",e=>this.onClose()),this.hasRegisteredEventListeners=!0)}}const Ne="Session currently connected",F="Session currently disconnected",Mo="Session Rejected",Lo="Missing JSON RPC response",qo='JSON-RPC success response must include "result" field',Ao='JSON-RPC error response must include "error" field',Uo='JSON RPC request must have valid "method" value',$o='JSON RPC request must have valid "id" value',Po="Missing one of the required parameters: bridge / uri / session",Wt="JSON RPC response format is invalid",Do="URI format is invalid",jo="QRCode Modal not provided",Ft="User close QRCode Modal",Ho=["session_request","session_update","exchange_key","connect","disconnect","display_uri","modal_closed","transport_open","transport_close","transport_error"],Wo=["wallet_addEthereumChain","wallet_switchEthereumChain","wallet_getPermissions","wallet_requestPermissions","wallet_registerOnboarding","wallet_watchAsset","wallet_scanQRCode"],rt=["eth_sendTransaction","eth_signTransaction","eth_sign","eth_signTypedData","eth_signTypedData_v1","eth_signTypedData_v2","eth_signTypedData_v3","eth_signTypedData_v4","personal_sign",...Wo],je="WALLETCONNECT_DEEPLINK_CHOICE",Fo={1:"mainnet",3:"ropsten",4:"rinkeby",5:"goerli",42:"kovan"};var En=ot;ot.strict=kn;ot.loose=Sn;var Bo=Object.prototype.toString,zo={"[object Int8Array]":!0,"[object Int16Array]":!0,"[object Int32Array]":!0,"[object Uint8Array]":!0,"[object Uint8ClampedArray]":!0,"[object Uint16Array]":!0,"[object Uint32Array]":!0,"[object Float32Array]":!0,"[object Float64Array]":!0};function ot(t){return kn(t)||Sn(t)}function kn(t){return t instanceof Int8Array||t instanceof Int16Array||t instanceof Int32Array||t instanceof Uint8Array||t instanceof Uint8ClampedArray||t instanceof Uint16Array||t instanceof Uint32Array||t instanceof Float32Array||t instanceof Float64Array}function Sn(t){return zo[Bo.call(t)]}const Qo=ze(En);var Vo=En.strict,Jo=function(e){if(Vo(e)){var n=J.from(e.buffer);return e.byteLength!==e.buffer.byteLength&&(n=n.slice(e.byteOffset,e.byteOffset+e.byteLength)),n}else return J.from(e)};const Go=ze(Jo),it="hex",st="utf8",Yo="binary",Ko="buffer",Zo="array",Xo="typed-array",ei="array-buffer",ke="0";function K(t){return new Uint8Array(t)}function at(t,e=!1){const n=t.toString(it);return e?de(n):n}function ct(t){return t.toString(st)}function Cn(t){return t.readUIntBE(0,t.length)}function ee(t){return Go(t)}function j(t,e=!1){return at(ee(t),e)}function xn(t){return ct(ee(t))}function In(t){return Cn(ee(t))}function lt(t){return J.from(Z(t),it)}function H(t){return K(lt(t))}function ti(t){return ct(lt(t))}function ni(t){return In(H(t))}function ut(t){return J.from(t,st)}function Rn(t){return K(ut(t))}function ri(t,e=!1){return at(ut(t),e)}function oi(t){const e=parseInt(t,10);return Ei(bi(e),"Number can only safely store up to 53 bits"),e}function ii(t){return li(_t(t))}function si(t){return dt(_t(t))}function ai(t,e){return ui(_t(t),e)}function ci(t){return`${t}`}function _t(t){const e=(t>>>0).toString(2);return ht(e)}function li(t){return ee(dt(t))}function dt(t){return new Uint8Array(mi(t).map(e=>parseInt(e,2)))}function ui(t,e){return j(dt(t),e)}function _i(t){return!(typeof t!="string"||!new RegExp(/^[01]+$/).test(t)||t.length%8!==0)}function Tn(t,e){return!(typeof t!="string"||!t.match(/^0x[0-9A-Fa-f]*$/)||e&&t.length!==2+2*e)}function Se(t){return J.isBuffer(t)}function ft(t){return Qo.strict(t)&&!Se(t)}function On(t){return!ft(t)&&!Se(t)&&typeof t.byteLength<"u"}function di(t){return Se(t)?Ko:ft(t)?Xo:On(t)?ei:Array.isArray(t)?Zo:typeof t}function fi(t){return _i(t)?Yo:Tn(t)?it:st}function hi(...t){return J.concat(t)}function Nn(...t){let e=[];return t.forEach(n=>e=e.concat(Array.from(n))),new Uint8Array([...e])}function pi(t,e=8){const n=t%e;return n?(t-n)/e*e+e:t}function mi(t,e=8){const n=ht(t).match(new RegExp(`.{${e}}`,"gi"));return Array.from(n||[])}function ht(t,e=8,n=ke){return gi(t,pi(t.length,e),n)}function gi(t,e,n=ke){return ki(t,e,!0,n)}function Z(t){return t.replace(/^0x/,"")}function de(t){return t.startsWith("0x")?t:`0x${t}`}function vi(t){return t=Z(t),t=ht(t,2),t&&(t=de(t)),t}function yi(t){const e=t.startsWith("0x");return t=Z(t),t=t.startsWith(ke)?t.substring(1):t,e?de(t):t}function wi(t){return typeof t>"u"}function bi(t){return!wi(t)}function Ei(t,e){if(!t)throw new Error(e)}function ki(t,e,n,r=ke){const o=e-t.length;let i=t;return o>0&&(i=r.repeat(o)+t),i}function ye(t){return ee(new Uint8Array(t))}function Si(t){return xn(new Uint8Array(t))}function Mn(t,e){return j(new Uint8Array(t),!e)}function Ci(t){return In(new Uint8Array(t))}function xi(...t){return H(t.map(e=>j(new Uint8Array(e))).join("")).buffer}function Ln(t){return K(t).buffer}function Ii(t){return ct(t)}function Ri(t,e){return at(t,!e)}function Ti(t){return Cn(t)}function Oi(...t){return hi(...t)}function Ni(t){return Rn(t).buffer}function Mi(t){return ut(t)}function Li(t,e){return ri(t,!e)}function qi(t){return oi(t)}function Ai(t){return lt(t)}function qn(t){return H(t).buffer}function Ui(t){return ti(t)}function $i(t){return ni(t)}function Pi(t){return ii(t)}function Di(t){return si(t).buffer}function ji(t){return ci(t)}function An(t,e){return ai(Number(t),!e)}const Hi=Jr,Wi=Gr,Fi=Yr,Bi=Kr,zi=Zr,Un=Xr,Qi=eo,$n=to,Vi=no,Ji=ro,Gi=oo,Ce=Vr;function xe(t){return io(t)}function Ie(){const t=xe();return t&&t.os?t.os:void 0}function Pn(){const t=Ie();return t?t.toLowerCase().includes("android"):!1}function Dn(){const t=Ie();return t?t.toLowerCase().includes("ios")||t.toLowerCase().includes("mac")&&navigator.maxTouchPoints>1:!1}function jn(){return Ie()?Pn()||Dn():!1}function Hn(){const t=xe();return t&&t.name?t.name.toLowerCase()==="node":!1}function Wn(){return!Hn()&&!!Un()}const Fn=vo,Bn=yo;function pt(t,e){const n=Bn(e),r=Ce();r&&r.setItem(t,n)}function mt(t){let e=null,n=null;const r=Ce();return r&&(n=r.getItem(t)),e=n&&Fn(n),e}function gt(t){const e=Ce();e&&e.removeItem(t)}function He(){return so()}function Yi(t){return vi(t)}function Ki(t){return de(t)}function Zi(t){return Z(t)}function Xi(t){return yi(de(t))}const zn=wo;function ge(){return((e,n)=>{for(n=e="";e++<36;n+=e*51&52?(e^15?8^Math.random()*(e^20?16:4):4).toString(16):"-");return n})()}function es(){console.warn("DEPRECATION WARNING: This WalletConnect client library will be deprecated in favor of @walletconnect/client. Please check docs.walletconnect.org to learn more about this migration!")}function Qn(t,e){let n;const r=Fo[t];return r&&(n=`https://${r}.infura.io/v3/${e}`),n}function Vn(t,e){let n;const r=Qn(t,e.infuraId);return e.custom&&e.custom[t]?n=e.custom[t]:r&&(n=r),n}function ts(t,e){const n=encodeURIComponent(t);return e.universalLink?`${e.universalLink}/wc?uri=${n}`:e.deepLink?`${e.deepLink}${e.deepLink.endsWith(":")?"//":"/"}wc?uri=${n}`:""}function ns(t){const e=t.href.split("?")[0];pt(je,Object.assign(Object.assign({},t),{href:e}))}function Jn(t,e){return t.filter(n=>n.name.toLowerCase().includes(e.toLowerCase()))[0]}function rs(t,e){let n=t;return e&&(n=e.map(r=>Jn(t,r)).filter(Boolean)),n}function os(t,e){return async(...r)=>new Promise((o,i)=>{const s=(u,f)=>{(u===null||typeof u>"u")&&i(u),o(f)};t.apply(e,[...r,s])})}function Gn(t){const e=t.message||"Failed or Rejected Request";let n=-32e3;if(t&&!t.code)switch(e){case"Parse error":n=-32700;break;case"Invalid request":n=-32600;break;case"Method not found":n=-32601;break;case"Invalid params":n=-32602;break;case"Internal error":n=-32603;break;default:n=-32e3;break}const r={code:n,message:e};return t.data&&(r.data=t.data),r}const Yn="https://registry.walletconnect.com";function is(){return Yn+"/api/v2/wallets"}function ss(){return Yn+"/api/v2/dapps"}function Kn(t,e="mobile"){var n;return{name:t.name||"",shortName:t.metadata.shortName||"",color:t.metadata.colors.primary||"",logo:(n=t.image_url.sm)!==null&&n!==void 0?n:"",universalLink:t[e].universal||"",deepLink:t[e].native||""}}function as(t,e="mobile"){return Object.values(t).filter(n=>!!n[e].universal||!!n[e].native).map(n=>Kn(n,e))}var vt={};(function(t){const e=lo,n=uo,r=ao,o=co,i=a=>a==null;function s(a){switch(a.arrayFormat){case"index":return l=>(h,d)=>{const g=h.length;return d===void 0||a.skipNull&&d===null||a.skipEmptyString&&d===""?h:d===null?[...h,[_(l,a),"[",g,"]"].join("")]:[...h,[_(l,a),"[",_(g,a),"]=",_(d,a)].join("")]};case"bracket":return l=>(h,d)=>d===void 0||a.skipNull&&d===null||a.skipEmptyString&&d===""?h:d===null?[...h,[_(l,a),"[]"].join("")]:[...h,[_(l,a),"[]=",_(d,a)].join("")];case"comma":case"separator":return l=>(h,d)=>d==null||d.length===0?h:h.length===0?[[_(l,a),"=",_(d,a)].join("")]:[[h,_(d,a)].join(a.arrayFormatSeparator)];default:return l=>(h,d)=>d===void 0||a.skipNull&&d===null||a.skipEmptyString&&d===""?h:d===null?[...h,_(l,a)]:[...h,[_(l,a),"=",_(d,a)].join("")]}}function u(a){let l;switch(a.arrayFormat){case"index":return(h,d,g)=>{if(l=/\[(\d*)\]$/.exec(h),h=h.replace(/\[\d*\]$/,""),!l){g[h]=d;return}g[h]===void 0&&(g[h]={}),g[h][l[1]]=d};case"bracket":return(h,d,g)=>{if(l=/(\[\])$/.exec(h),h=h.replace(/\[\]$/,""),!l){g[h]=d;return}if(g[h]===void 0){g[h]=[d];return}g[h]=[].concat(g[h],d)};case"comma":case"separator":return(h,d,g)=>{const b=typeof d=="string"&&d.includes(a.arrayFormatSeparator),w=typeof d=="string"&&!b&&m(d,a).includes(a.arrayFormatSeparator);d=w?m(d,a):d;const R=b||w?d.split(a.arrayFormatSeparator).map(O=>m(O,a)):d===null?d:m(d,a);g[h]=R};default:return(h,d,g)=>{if(g[h]===void 0){g[h]=d;return}g[h]=[].concat(g[h],d)}}}function f(a){if(typeof a!="string"||a.length!==1)throw new TypeError("arrayFormatSeparator must be single character string")}function _(a,l){return l.encode?l.strict?e(a):encodeURIComponent(a):a}function m(a,l){return l.decode?n(a):a}function c(a){return Array.isArray(a)?a.sort():typeof a=="object"?c(Object.keys(a)).sort((l,h)=>Number(l)-Number(h)).map(l=>a[l]):a}function y(a){const l=a.indexOf("#");return l!==-1&&(a=a.slice(0,l)),a}function v(a){let l="";const h=a.indexOf("#");return h!==-1&&(l=a.slice(h)),l}function k(a){a=y(a);const l=a.indexOf("?");return l===-1?"":a.slice(l+1)}function I(a,l){return l.parseNumbers&&!Number.isNaN(Number(a))&&typeof a=="string"&&a.trim()!==""?a=Number(a):l.parseBooleans&&a!==null&&(a.toLowerCase()==="true"||a.toLowerCase()==="false")&&(a=a.toLowerCase()==="true"),a}function S(a,l){l=Object.assign({decode:!0,sort:!0,arrayFormat:"none",arrayFormatSeparator:",",parseNumbers:!1,parseBooleans:!1},l),f(l.arrayFormatSeparator);const h=u(l),d=Object.create(null);if(typeof a!="string"||(a=a.trim().replace(/^[?#&]/,""),!a))return d;for(const g of a.split("&")){if(g==="")continue;let[b,w]=r(l.decode?g.replace(/\+/g," "):g,"=");w=w===void 0?null:["comma","separator"].includes(l.arrayFormat)?w:m(w,l),h(m(b,l),w,d)}for(const g of Object.keys(d)){const b=d[g];if(typeof b=="object"&&b!==null)for(const w of Object.keys(b))b[w]=I(b[w],l);else d[g]=I(b,l)}return l.sort===!1?d:(l.sort===!0?Object.keys(d).sort():Object.keys(d).sort(l.sort)).reduce((g,b)=>{const w=d[b];return w&&typeof w=="object"&&!Array.isArray(w)?g[b]=c(w):g[b]=w,g},Object.create(null))}t.extract=k,t.parse=S,t.stringify=(a,l)=>{if(!a)return"";l=Object.assign({encode:!0,strict:!0,arrayFormat:"none",arrayFormatSeparator:","},l),f(l.arrayFormatSeparator);const h=w=>l.skipNull&&i(a[w])||l.skipEmptyString&&a[w]==="",d=s(l),g={};for(const w of Object.keys(a))h(w)||(g[w]=a[w]);const b=Object.keys(g);return l.sort!==!1&&b.sort(l.sort),b.map(w=>{const R=a[w];return R===void 0?"":R===null?_(w,l):Array.isArray(R)?R.reduce(d(w),[]).join("&"):_(w,l)+"="+_(R,l)}).filter(w=>w.length>0).join("&")},t.parseUrl=(a,l)=>{l=Object.assign({decode:!0},l);const[h,d]=r(a,"#");return Object.assign({url:h.split("?")[0]||"",query:S(k(a),l)},l&&l.parseFragmentIdentifier&&d?{fragmentIdentifier:m(d,l)}:{})},t.stringifyUrl=(a,l)=>{l=Object.assign({encode:!0,strict:!0},l);const h=y(a.url).split("?")[0]||"",d=t.extract(a.url),g=t.parse(d,{sort:!1}),b=Object.assign(g,a.query);let w=t.stringify(b,l);w&&(w=`?${w}`);let R=v(a.url);return a.fragmentIdentifier&&(R=`#${_(a.fragmentIdentifier,l)}`),`${h}${w}${R}`},t.pick=(a,l,h)=>{h=Object.assign({parseFragmentIdentifier:!0},h);const{url:d,query:g,fragmentIdentifier:b}=t.parseUrl(a,h);return t.stringifyUrl({url:d,query:o(g,l),fragmentIdentifier:b},h)},t.exclude=(a,l,h)=>{const d=Array.isArray(l)?g=>!l.includes(g):(g,b)=>!l(g,b);return t.pick(a,d,h)}})(vt);function Zn(t){const e=t.indexOf("?")!==-1?t.indexOf("?"):void 0;return typeof e<"u"?t.substr(e):""}function Xn(t,e){let n=yt(t);return n=Object.assign(Object.assign({},n),e),t=er(n),t}function yt(t){return vt.parse(t)}function er(t){return vt.stringify(t)}function tr(t){return typeof t.bridge<"u"}function nr(t){const e=t.indexOf(":"),n=t.indexOf("?")!==-1?t.indexOf("?"):void 0,r=t.substring(0,e),o=t.substring(e+1,n);function i(c){const v=c.split("@");return{handshakeTopic:v[0],version:parseInt(v[1],10)}}const s=i(o),u=typeof n<"u"?t.substr(n):"";function f(c){const y=yt(c);return{key:y.key||"",bridge:y.bridge||""}}const _=f(u);return Object.assign(Object.assign({protocol:r},s),_)}function cs(t){return t===""||typeof t=="string"&&t.trim()===""}function ls(t){return!(t&&t.length)}function us(t){return Se(t)}function _s(t){return ft(t)}function ds(t){return On(t)}function fs(t){return di(t)}function hs(t){return fi(t)}function ps(t,e){return Tn(t,e)}function ms(t){return typeof t.params=="object"}function rr(t){return typeof t.method<"u"}function Q(t){return typeof t.result<"u"}function se(t){return typeof t.error<"u"}function We(t){return typeof t.event<"u"}function or(t){return Ho.includes(t)||t.startsWith("wc_")}function ir(t){return t.method.startsWith("wc_")?!0:!rt.includes(t.method)}const gs=Object.freeze(Object.defineProperty({__proto__:null,addHexPrefix:Ki,appendToQueryString:Xn,concatArrayBuffers:xi,concatBuffers:Oi,convertArrayBufferToBuffer:ye,convertArrayBufferToHex:Mn,convertArrayBufferToNumber:Ci,convertArrayBufferToUtf8:Si,convertBufferToArrayBuffer:Ln,convertBufferToHex:Ri,convertBufferToNumber:Ti,convertBufferToUtf8:Ii,convertHexToArrayBuffer:qn,convertHexToBuffer:Ai,convertHexToNumber:$i,convertHexToUtf8:Ui,convertNumberToArrayBuffer:Di,convertNumberToBuffer:Pi,convertNumberToHex:An,convertNumberToUtf8:ji,convertUtf8ToArrayBuffer:Ni,convertUtf8ToBuffer:Mi,convertUtf8ToHex:Li,convertUtf8ToNumber:qi,detectEnv:xe,detectOS:Ie,formatIOSMobile:ts,formatMobileRegistry:as,formatMobileRegistryEntry:Kn,formatQueryString:er,formatRpcError:Gn,getClientMeta:He,getCrypto:Ji,getCryptoOrThrow:Vi,getDappRegistryUrl:ss,getDocument:Bi,getDocumentOrThrow:Fi,getEncoding:hs,getFromWindow:Hi,getFromWindowOrThrow:Wi,getInfuraRpcUrl:Qn,getLocal:mt,getLocalStorage:Ce,getLocalStorageOrThrow:Gi,getLocation:$n,getLocationOrThrow:Qi,getMobileLinkRegistry:rs,getMobileRegistryEntry:Jn,getNavigator:Un,getNavigatorOrThrow:zi,getQueryString:Zn,getRpcUrl:Vn,getType:fs,getWalletRegistryUrl:is,isAndroid:Pn,isArrayBuffer:ds,isBrowser:Wn,isBuffer:us,isEmptyArray:ls,isEmptyString:cs,isHexString:ps,isIOS:Dn,isInternalEvent:We,isJsonRpcRequest:rr,isJsonRpcResponseError:se,isJsonRpcResponseSuccess:Q,isJsonRpcSubscription:ms,isMobile:jn,isNode:Hn,isReservedEvent:or,isSilentPayload:ir,isTypedArray:_s,isWalletConnectSession:tr,logDeprecationWarning:es,parseQueryString:yt,parseWalletConnectUri:nr,payloadId:zn,promisify:os,removeHexLeadingZeros:Xi,removeHexPrefix:Zi,removeLocal:gt,safeJsonParse:Fn,safeJsonStringify:Bn,sanitizeHex:Yi,saveMobileLinkInfo:ns,setLocal:pt,uuid:ge},Symbol.toStringTag,{value:"Module"}));var Me,Bt;function vs(){return Bt||(Bt=1,Me=function(){throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")}),Me}class ys{constructor(){this._eventEmitters=[],typeof window<"u"&&typeof window.addEventListener<"u"&&(window.addEventListener("online",()=>this.trigger("online")),window.addEventListener("offline",()=>this.trigger("offline")))}on(e,n){this._eventEmitters.push({event:e,callback:n})}trigger(e){let n=[];e&&(n=this._eventEmitters.filter(r=>r.event===e)),n.forEach(r=>{r.callback()})}}const ws=typeof Rt.WebSocket<"u"?Rt.WebSocket:vs();class bs{constructor(e){if(this.opts=e,this._queue=[],this._events=[],this._subscriptions=[],this._protocol=e.protocol,this._version=e.version,this._url="",this._netMonitor=null,this._socket=null,this._nextSocket=null,this._subscriptions=e.subscriptions||[],this._netMonitor=e.netMonitor||new ys,!e.url||typeof e.url!="string")throw new Error("Missing or invalid WebSocket url");this._url=e.url,this._netMonitor.on("online",()=>this._socketCreate())}set readyState(e){}get readyState(){return this._socket?this._socket.readyState:-1}set connecting(e){}get connecting(){return this.readyState===0}set connected(e){}get connected(){return this.readyState===1}set closing(e){}get closing(){return this.readyState===2}set closed(e){}get closed(){return this.readyState===3}open(){this._socketCreate()}close(){this._socketClose()}send(e,n,r){if(!n||typeof n!="string")throw new Error("Missing or invalid topic field");this._socketSend({topic:n,type:"pub",payload:e,silent:!!r})}subscribe(e){this._socketSend({topic:e,type:"sub",payload:"",silent:!0})}on(e,n){this._events.push({event:e,callback:n})}_socketCreate(){if(this._nextSocket)return;const e=Es(this._url,this._protocol,this._version);if(this._nextSocket=new ws(e),!this._nextSocket)throw new Error("Failed to create socket");this._nextSocket.onmessage=n=>this._socketReceive(n),this._nextSocket.onopen=()=>this._socketOpen(),this._nextSocket.onerror=n=>this._socketError(n),this._nextSocket.onclose=()=>{setTimeout(()=>{this._nextSocket=null,this._socketCreate()},1e3)}}_socketOpen(){this._socketClose(),this._socket=this._nextSocket,this._nextSocket=null,this._queueSubscriptions(),this._pushQueue()}_socketClose(){this._socket&&(this._socket.onclose=()=>{},this._socket.close())}_socketSend(e){const n=JSON.stringify(e);this._socket&&this._socket.readyState===1?this._socket.send(n):(this._setToQueue(e),this._socketCreate())}async _socketReceive(e){let n;try{n=JSON.parse(e.data)}catch{return}if(this._socketSend({topic:n.topic,type:"ack",payload:"",silent:!0}),this._socket&&this._socket.readyState===1){const r=this._events.filter(o=>o.event==="message");r&&r.length&&r.forEach(o=>o.callback(n))}}_socketError(e){const n=this._events.filter(r=>r.event==="error");n&&n.length&&n.forEach(r=>r.callback(e))}_queueSubscriptions(){this._subscriptions.forEach(n=>this._queue.push({topic:n,type:"sub",payload:"",silent:!0})),this._subscriptions=this.opts.subscriptions||[]}_setToQueue(e){this._queue.push(e)}_pushQueue(){this._queue.forEach(n=>this._socketSend(n)),this._queue=[]}}function Es(t,e,n){var r,o;const s=(t.startsWith("https")?t.replace("https","wss"):t.startsWith("http")?t.replace("http","ws"):t).split("?"),u=Wn()?{protocol:e,version:n,env:"browser",host:((r=$n())===null||r===void 0?void 0:r.host)||""}:{protocol:e,version:n,env:((o=xe())===null||o===void 0?void 0:o.name)||""},f=Xn(Zn(s[1]||""),u);return s[0]+"?"+f}class ks{constructor(){this._eventEmitters=[]}subscribe(e){this._eventEmitters.push(e)}unsubscribe(e){this._eventEmitters=this._eventEmitters.filter(n=>n.event!==e)}trigger(e){let n=[],r;rr(e)?r=e.method:Q(e)||se(e)?r=`response:${e.id}`:We(e)?r=e.event:r="",r&&(n=this._eventEmitters.filter(o=>o.event===r)),(!n||!n.length)&&!or(r)&&!We(r)&&(n=this._eventEmitters.filter(o=>o.event==="call_request")),n.forEach(o=>{if(se(e)){const i=new Error(e.error.message);o.callback(i,null)}else o.callback(null,e)})}}class Ss{constructor(e="walletconnect"){this.storageId=e}getSession(){let e=null;const n=mt(this.storageId);return n&&tr(n)&&(e=n),e}setSession(e){return pt(this.storageId,e),e}removeSession(){gt(this.storageId)}}const Cs="walletconnect.org",xs="abcdefghijklmnopqrstuvwxyz0123456789",sr=xs.split("").map(t=>`https://${t}.bridge.walletconnect.org`);function Is(t){let e=t.indexOf("//")>-1?t.split("/")[2]:t.split("/")[0];return e=e.split(":")[0],e=e.split("?")[0],e}function Rs(t){return Is(t).split(".").slice(-2).join(".")}function Ts(){return Math.floor(Math.random()*sr.length)}function Os(){return sr[Ts()]}function Ns(t){return Rs(t)===Cs}function Ms(t){return Ns(t)?Os():t}class Ls{constructor(e){if(this.protocol="wc",this.version=1,this._bridge="",this._key=null,this._clientId="",this._clientMeta=null,this._peerId="",this._peerMeta=null,this._handshakeId=0,this._handshakeTopic="",this._connected=!1,this._accounts=[],this._chainId=0,this._networkId=0,this._rpcUrl="",this._eventManager=new ks,this._clientMeta=He()||e.connectorOpts.clientMeta||null,this._cryptoLib=e.cryptoLib,this._sessionStorage=e.sessionStorage||new Ss(e.connectorOpts.storageId),this._qrcodeModal=e.connectorOpts.qrcodeModal,this._qrcodeModalOptions=e.connectorOpts.qrcodeModalOptions,this._signingMethods=[...rt,...e.connectorOpts.signingMethods||[]],!e.connectorOpts.bridge&&!e.connectorOpts.uri&&!e.connectorOpts.session)throw new Error(Po);e.connectorOpts.bridge&&(this.bridge=Ms(e.connectorOpts.bridge)),e.connectorOpts.uri&&(this.uri=e.connectorOpts.uri);const n=e.connectorOpts.session||this._getStorageSession();n&&(this.session=n),this.handshakeId&&this._subscribeToSessionResponse(this.handshakeId,"Session request rejected"),this._transport=e.transport||new bs({protocol:this.protocol,version:this.version,url:this.bridge,subscriptions:[this.clientId]}),this._subscribeToInternalEvents(),this._initTransport(),e.connectorOpts.uri&&this._subscribeToSessionRequest(),e.pushServerOpts&&this._registerPushServer(e.pushServerOpts)}set bridge(e){e&&(this._bridge=e)}get bridge(){return this._bridge}set key(e){if(!e)return;const n=qn(e);this._key=n}get key(){return this._key?Mn(this._key,!0):""}set clientId(e){e&&(this._clientId=e)}get clientId(){let e=this._clientId;return e||(e=this._clientId=ge()),this._clientId}set peerId(e){e&&(this._peerId=e)}get peerId(){return this._peerId}set clientMeta(e){}get clientMeta(){let e=this._clientMeta;return e||(e=this._clientMeta=He()),e}set peerMeta(e){this._peerMeta=e}get peerMeta(){return this._peerMeta}set handshakeTopic(e){e&&(this._handshakeTopic=e)}get handshakeTopic(){return this._handshakeTopic}set handshakeId(e){e&&(this._handshakeId=e)}get handshakeId(){return this._handshakeId}get uri(){return this._formatUri()}set uri(e){if(!e)return;const{handshakeTopic:n,bridge:r,key:o}=this._parseUri(e);this.handshakeTopic=n,this.bridge=r,this.key=o}set chainId(e){this._chainId=e}get chainId(){return this._chainId}set networkId(e){this._networkId=e}get networkId(){return this._networkId}set accounts(e){this._accounts=e}get accounts(){return this._accounts}set rpcUrl(e){this._rpcUrl=e}get rpcUrl(){return this._rpcUrl}set connected(e){}get connected(){return this._connected}set pending(e){}get pending(){return!!this._handshakeTopic}get session(){return{connected:this.connected,accounts:this.accounts,chainId:this.chainId,bridge:this.bridge,key:this.key,clientId:this.clientId,clientMeta:this.clientMeta,peerId:this.peerId,peerMeta:this.peerMeta,handshakeId:this.handshakeId,handshakeTopic:this.handshakeTopic}}set session(e){e&&(this._connected=e.connected,this.accounts=e.accounts,this.chainId=e.chainId,this.bridge=e.bridge,this.key=e.key,this.clientId=e.clientId,this.clientMeta=e.clientMeta,this.peerId=e.peerId,this.peerMeta=e.peerMeta,this.handshakeId=e.handshakeId,this.handshakeTopic=e.handshakeTopic)}on(e,n){const r={event:e,callback:n};this._eventManager.subscribe(r)}off(e){this._eventManager.unsubscribe(e)}async createInstantRequest(e){this._key=await this._generateKey();const n=this._formatRequest({method:"wc_instantRequest",params:[{peerId:this.clientId,peerMeta:this.clientMeta,request:this._formatRequest(e)}]});this.handshakeId=n.id,this.handshakeTopic=ge(),this._eventManager.trigger({event:"display_uri",params:[this.uri]}),this.on("modal_closed",()=>{throw new Error(Ft)});const r=()=>{this.killSession()};try{const o=await this._sendCallRequest(n);return o&&r(),o}catch(o){throw r(),o}}async connect(e){if(!this._qrcodeModal)throw new Error(jo);return this.connected?{chainId:this.chainId,accounts:this.accounts}:(await this.createSession(e),new Promise(async(n,r)=>{this.on("modal_closed",()=>r(new Error(Ft))),this.on("connect",(o,i)=>{if(o)return r(o);n(i.params[0])})}))}async createSession(e){if(this._connected)throw new Error(Ne);if(this.pending)return;this._key=await this._generateKey();const n=this._formatRequest({method:"wc_sessionRequest",params:[{peerId:this.clientId,peerMeta:this.clientMeta,chainId:e&&e.chainId?e.chainId:null}]});this.handshakeId=n.id,this.handshakeTopic=ge(),this._sendSessionRequest(n,"Session update rejected",{topic:this.handshakeTopic}),this._eventManager.trigger({event:"display_uri",params:[this.uri]})}approveSession(e){if(this._connected)throw new Error(Ne);this.chainId=e.chainId,this.accounts=e.accounts,this.networkId=e.networkId||0,this.rpcUrl=e.rpcUrl||"";const n={approved:!0,chainId:this.chainId,networkId:this.networkId,accounts:this.accounts,rpcUrl:this.rpcUrl,peerId:this.clientId,peerMeta:this.clientMeta},r={id:this.handshakeId,jsonrpc:"2.0",result:n};this._sendResponse(r),this._connected=!0,this._setStorageSession(),this._eventManager.trigger({event:"connect",params:[{peerId:this.peerId,peerMeta:this.peerMeta,chainId:this.chainId,accounts:this.accounts}]})}rejectSession(e){if(this._connected)throw new Error(Ne);const n=e&&e.message?e.message:Mo,r=this._formatResponse({id:this.handshakeId,error:{message:n}});this._sendResponse(r),this._connected=!1,this._eventManager.trigger({event:"disconnect",params:[{message:n}]}),this._removeStorageSession()}updateSession(e){if(!this._connected)throw new Error(F);this.chainId=e.chainId,this.accounts=e.accounts,this.networkId=e.networkId||0,this.rpcUrl=e.rpcUrl||"";const n={approved:!0,chainId:this.chainId,networkId:this.networkId,accounts:this.accounts,rpcUrl:this.rpcUrl},r=this._formatRequest({method:"wc_sessionUpdate",params:[n]});this._sendSessionRequest(r,"Session update rejected"),this._eventManager.trigger({event:"session_update",params:[{chainId:this.chainId,accounts:this.accounts}]}),this._manageStorageSession()}async killSession(e){const n=e?e.message:"Session Disconnected",r={approved:!1,chainId:null,networkId:null,accounts:null},o=this._formatRequest({method:"wc_sessionUpdate",params:[r]});await this._sendRequest(o),this._handleSessionDisconnect(n)}async sendTransaction(e){if(!this._connected)throw new Error(F);const n=e,r=this._formatRequest({method:"eth_sendTransaction",params:[n]});return await this._sendCallRequest(r)}async signTransaction(e){if(!this._connected)throw new Error(F);const n=e,r=this._formatRequest({method:"eth_signTransaction",params:[n]});return await this._sendCallRequest(r)}async signMessage(e){if(!this._connected)throw new Error(F);const n=this._formatRequest({method:"eth_sign",params:e});return await this._sendCallRequest(n)}async signPersonalMessage(e){if(!this._connected)throw new Error(F);const n=this._formatRequest({method:"personal_sign",params:e});return await this._sendCallRequest(n)}async signTypedData(e){if(!this._connected)throw new Error(F);const n=this._formatRequest({method:"eth_signTypedData",params:e});return await this._sendCallRequest(n)}async updateChain(e){if(!this._connected)throw new Error("Session currently disconnected");const n=this._formatRequest({method:"wallet_updateChain",params:[e]});return await this._sendCallRequest(n)}unsafeSend(e,n){return this._sendRequest(e,n),this._eventManager.trigger({event:"call_request_sent",params:[{request:e,options:n}]}),new Promise((r,o)=>{this._subscribeToResponse(e.id,(i,s)=>{if(i){o(i);return}if(!s)throw new Error(Lo);r(s)})})}async sendCustomRequest(e,n){if(!this._connected)throw new Error(F);switch(e.method){case"eth_accounts":return this.accounts;case"eth_chainId":return An(this.chainId);case"eth_sendTransaction":case"eth_signTransaction":e.params;break;case"personal_sign":e.params;break}const r=this._formatRequest(e);return await this._sendCallRequest(r,n)}approveRequest(e){if(Q(e)){const n=this._formatResponse(e);this._sendResponse(n)}else throw new Error(qo)}rejectRequest(e){if(se(e)){const n=this._formatResponse(e);this._sendResponse(n)}else throw new Error(Ao)}transportClose(){this._transport.close()}async _sendRequest(e,n){const r=this._formatRequest(e),o=await this._encrypt(r),i=typeof n?.topic<"u"?n.topic:this.peerId,s=JSON.stringify(o),u=typeof n?.forcePushNotification<"u"?!n.forcePushNotification:ir(r);this._transport.send(s,i,u)}async _sendResponse(e){const n=await this._encrypt(e),r=this.peerId,o=JSON.stringify(n);this._transport.send(o,r,!0)}async _sendSessionRequest(e,n,r){this._sendRequest(e,r),this._subscribeToSessionResponse(e.id,n)}_sendCallRequest(e,n){return this._sendRequest(e,n),this._eventManager.trigger({event:"call_request_sent",params:[{request:e,options:n}]}),this._subscribeToCallResponse(e.id)}_formatRequest(e){if(typeof e.method>"u")throw new Error(Uo);return{id:typeof e.id>"u"?zn():e.id,jsonrpc:"2.0",method:e.method,params:typeof e.params>"u"?[]:e.params}}_formatResponse(e){if(typeof e.id>"u")throw new Error($o);const n={id:e.id,jsonrpc:"2.0"};if(se(e)){const r=Gn(e.error);return Object.assign(Object.assign(Object.assign({},n),e),{error:r})}else if(Q(e))return Object.assign(Object.assign({},n),e);throw new Error(Wt)}_handleSessionDisconnect(e){const n=e||"Session Disconnected";this._connected||(this._qrcodeModal&&this._qrcodeModal.close(),gt(je)),this._connected&&(this._connected=!1),this._handshakeId&&(this._handshakeId=0),this._handshakeTopic&&(this._handshakeTopic=""),this._peerId&&(this._peerId=""),this._eventManager.trigger({event:"disconnect",params:[{message:n}]}),this._removeStorageSession(),this.transportClose()}_handleSessionResponse(e,n){n?n.approved?(this._connected?(n.chainId&&(this.chainId=n.chainId),n.accounts&&(this.accounts=n.accounts),this._eventManager.trigger({event:"session_update",params:[{chainId:this.chainId,accounts:this.accounts}]})):(this._connected=!0,n.chainId&&(this.chainId=n.chainId),n.accounts&&(this.accounts=n.accounts),n.peerId&&!this.peerId&&(this.peerId=n.peerId),n.peerMeta&&!this.peerMeta&&(this.peerMeta=n.peerMeta),this._eventManager.trigger({event:"connect",params:[{peerId:this.peerId,peerMeta:this.peerMeta,chainId:this.chainId,accounts:this.accounts}]})),this._manageStorageSession()):this._handleSessionDisconnect(e):this._handleSessionDisconnect(e)}async _handleIncomingMessages(e){if(![this.clientId,this.handshakeTopic].includes(e.topic))return;let r;try{r=JSON.parse(e.payload)}catch{return}const o=await this._decrypt(r);o&&this._eventManager.trigger(o)}_subscribeToSessionRequest(){this._transport.subscribe(this.handshakeTopic)}_subscribeToResponse(e,n){this.on(`response:${e}`,n)}_subscribeToSessionResponse(e,n){this._subscribeToResponse(e,(r,o)=>{if(r){this._handleSessionResponse(r.message);return}Q(o)?this._handleSessionResponse(n,o.result):o.error&&o.error.message?this._handleSessionResponse(o.error.message):this._handleSessionResponse(n)})}_subscribeToCallResponse(e){return new Promise((n,r)=>{this._subscribeToResponse(e,(o,i)=>{if(o){r(o);return}Q(i)?n(i.result):i.error&&i.error.message?r(i.error):r(new Error(Wt))})})}_subscribeToInternalEvents(){this.on("display_uri",()=>{this._qrcodeModal&&this._qrcodeModal.open(this.uri,()=>{this._eventManager.trigger({event:"modal_closed",params:[]})},this._qrcodeModalOptions)}),this.on("connect",()=>{this._qrcodeModal&&this._qrcodeModal.close()}),this.on("call_request_sent",(e,n)=>{const{request:r}=n.params[0];if(jn()&&this._signingMethods.includes(r.method)){const o=mt(je);o&&(window.location.href=o.href)}}),this.on("wc_sessionRequest",(e,n)=>{e&&this._eventManager.trigger({event:"error",params:[{code:"SESSION_REQUEST_ERROR",message:e.toString()}]}),this.handshakeId=n.id,this.peerId=n.params[0].peerId,this.peerMeta=n.params[0].peerMeta;const r=Object.assign(Object.assign({},n),{method:"session_request"});this._eventManager.trigger(r)}),this.on("wc_sessionUpdate",(e,n)=>{e&&this._handleSessionResponse(e.message),this._handleSessionResponse("Session disconnected",n.params[0])})}_initTransport(){this._transport.on("message",e=>this._handleIncomingMessages(e)),this._transport.on("open",()=>this._eventManager.trigger({event:"transport_open",params:[]})),this._transport.on("close",()=>this._eventManager.trigger({event:"transport_close",params:[]})),this._transport.on("error",()=>this._eventManager.trigger({event:"transport_error",params:["Websocket connection failed"]})),this._transport.open()}_formatUri(){const e=this.protocol,n=this.handshakeTopic,r=this.version,o=encodeURIComponent(this.bridge),i=this.key;return`${e}:${n}@${r}?bridge=${o}&key=${i}`}_parseUri(e){const n=nr(e);if(n.protocol===this.protocol){if(!n.handshakeTopic)throw Error("Invalid or missing handshakeTopic parameter value");const r=n.handshakeTopic;if(!n.bridge)throw Error("Invalid or missing bridge url parameter value");const o=decodeURIComponent(n.bridge);if(!n.key)throw Error("Invalid or missing key parameter value");const i=n.key;return{handshakeTopic:r,bridge:o,key:i}}else throw new Error(Do)}async _generateKey(){return this._cryptoLib?await this._cryptoLib.generateKey():null}async _encrypt(e){const n=this._key;return this._cryptoLib&&n?await this._cryptoLib.encrypt(e,n):null}async _decrypt(e){const n=this._key;return this._cryptoLib&&n?await this._cryptoLib.decrypt(e,n):null}_getStorageSession(){let e=null;return this._sessionStorage&&(e=this._sessionStorage.getSession()),e}_setStorageSession(){this._sessionStorage&&this._sessionStorage.setSession(this.session)}_removeStorageSession(){this._sessionStorage&&this._sessionStorage.removeSession()}_manageStorageSession(){this._connected?this._setStorageSession():this._removeStorageSession()}_registerPushServer(e){if(!e.url||typeof e.url!="string")throw Error("Invalid or missing pushServerOpts.url parameter value");if(!e.type||typeof e.type!="string")throw Error("Invalid or missing pushServerOpts.type parameter value");if(!e.token||typeof e.token!="string")throw Error("Invalid or missing pushServerOpts.token parameter value");const n={bridge:this.bridge,topic:this.clientId,type:e.type,token:e.token,peerName:"",language:e.language||""};this.on("connect",async(r,o)=>{if(r)throw r;if(e.peerMeta){const i=o.params[0].peerMeta.name;n.peerName=i}try{if(!(await(await fetch(`${e.url}/new`,{method:"POST",headers:{Accept:"application/json","Content-Type":"application/json"},body:JSON.stringify(n)})).json()).success)throw Error("Failed to register in Push Server")}catch{throw Error("Failed to register in Push Server")}})}}function qs(t){return ae.getBrowerCrypto().getRandomValues(new Uint8Array(t))}const ar=256,cr=ar,As=ar,W="AES-CBC",Us=`SHA-${cr}`,Fe="HMAC",$s="encrypt",Ps="decrypt",Ds="sign",js="verify";function Hs(t){return t===W?{length:cr,name:W}:{hash:{name:Us},name:Fe}}function Ws(t){return t===W?[$s,Ps]:[Ds,js]}async function wt(t,e=W){return ae.getSubtleCrypto().importKey("raw",t,Hs(e),!0,Ws(e))}async function Fs(t,e,n){const r=ae.getSubtleCrypto(),o=await wt(e,W),i=await r.encrypt({iv:t,name:W},o,n);return new Uint8Array(i)}async function Bs(t,e,n){const r=ae.getSubtleCrypto(),o=await wt(e,W),i=await r.decrypt({iv:t,name:W},o,n);return new Uint8Array(i)}async function zs(t,e){const n=ae.getSubtleCrypto(),r=await wt(t,Fe),o=await n.sign({length:As,name:Fe},r,e);return new Uint8Array(o)}function Qs(t,e,n){return Fs(t,e,n)}function Vs(t,e,n){return Bs(t,e,n)}async function lr(t,e){return await zs(t,e)}async function ur(t){const e=(t||256)/8,n=qs(e);return Ln(ee(n))}async function _r(t,e){const n=H(t.data),r=H(t.iv),o=H(t.hmac),i=j(o,!1),s=Nn(n,r),u=await lr(e,s),f=j(u,!1);return Z(i)===Z(f)}async function Js(t,e,n){const r=K(ye(e)),o=n||await ur(128),i=K(ye(o)),s=j(i,!1),u=JSON.stringify(t),f=Rn(u),_=await Qs(i,r,f),m=j(_,!1),c=Nn(_,i),y=await lr(r,c),v=j(y,!1);return{data:m,hmac:v,iv:s}}async function Gs(t,e){const n=K(ye(e));if(!n)throw new Error("Missing key: required for decryption");if(!await _r(t,n))return null;const o=H(t.data),i=H(t.iv),s=await Vs(i,n,o),u=xn(s);let f;try{f=JSON.parse(u)}catch{return null}return f}const Ys=Object.freeze(Object.defineProperty({__proto__:null,decrypt:Gs,encrypt:Js,generateKey:ur,verifyHmac:_r},Symbol.toStringTag,{value:"Module"}));class Ks extends Ls{constructor(e,n){super({cryptoLib:Ys,connectorOpts:e,pushServerOpts:n})}}const Zs=nn(gs);var Xs=function(){var t=document.getSelection();if(!t.rangeCount)return function(){};for(var e=document.activeElement,n=[],r=0;r<t.rangeCount;r++)n.push(t.getRangeAt(r));switch(e.tagName.toUpperCase()){case"INPUT":case"TEXTAREA":e.blur();break;default:e=null;break}return t.removeAllRanges(),function(){t.type==="Caret"&&t.removeAllRanges(),t.rangeCount||n.forEach(function(o){t.addRange(o)}),e&&e.focus()}},ea=Xs,zt={"text/plain":"Text","text/html":"Url",default:"Text"},ta="Copy to clipboard: #{key}, Enter";function na(t){var e=(/mac os x/i.test(navigator.userAgent)?"⌘":"Ctrl")+"+C";return t.replace(/#{\s*key\s*}/g,e)}function ra(t,e){var n,r,o,i,s,u,f=!1;e||(e={}),n=e.debug||!1;try{o=ea(),i=document.createRange(),s=document.getSelection(),u=document.createElement("span"),u.textContent=t,u.ariaHidden="true",u.style.all="unset",u.style.position="fixed",u.style.top=0,u.style.clip="rect(0, 0, 0, 0)",u.style.whiteSpace="pre",u.style.webkitUserSelect="text",u.style.MozUserSelect="text",u.style.msUserSelect="text",u.style.userSelect="text",u.addEventListener("copy",function(m){if(m.stopPropagation(),e.format)if(m.preventDefault(),typeof m.clipboardData>"u"){n&&console.warn("unable to use e.clipboardData"),n&&console.warn("trying IE specific stuff"),window.clipboardData.clearData();var c=zt[e.format]||zt.default;window.clipboardData.setData(c,t)}else m.clipboardData.clearData(),m.clipboardData.setData(e.format,t);e.onCopy&&(m.preventDefault(),e.onCopy(m.clipboardData))}),document.body.appendChild(u),i.selectNodeContents(u),s.addRange(i);var _=document.execCommand("copy");if(!_)throw new Error("copy command was unsuccessful");f=!0}catch(m){n&&console.error("unable to copy using execCommand: ",m),n&&console.warn("trying IE specific stuff");try{window.clipboardData.setData(e.format||"text",t),e.onCopy&&e.onCopy(window.clipboardData),f=!0}catch(c){n&&console.error("unable to copy using clipboardData: ",c),n&&console.error("falling back to prompt"),r=na("message"in e?e.message:ta),window.prompt(r,t)}}finally{s&&(typeof s.removeRange=="function"?s.removeRange(i):s.removeAllRanges()),u&&document.body.removeChild(u),o()}return f}var oa=ra;function dr(t,e){for(var n in e)t[n]=e[n];return t}function Be(t,e){for(var n in t)if(n!=="__source"&&!(n in e))return!0;for(var r in e)if(r!=="__source"&&t[r]!==e[r])return!0;return!1}function bt(t,e){var n=e(),r=ue({t:{__:n,u:e}}),o=r[0].t,i=r[1];return X(function(){o.__=n,o.u=e,Le(o)&&i({t:o})},[t,n,e]),Ee(function(){return Le(o)&&i({t:o}),t(function(){Le(o)&&i({t:o})})},[t]),n}function Le(t){var e,n,r=t.u,o=t.__;try{var i=r();return!((e=o)===(n=i)&&(e!==0||1/e==1/n)||e!=e&&n!=n)}catch{return!0}}function Et(t){t()}function kt(t){return t}function St(){return[!1,Et]}var Ct=X;function we(t,e){this.props=t,this.context=e}function fr(t,e){function n(o){var i=this.props.ref,s=i==o.ref;return!s&&i&&(i.call?i(null):i.current=null),e?!e(this.props,o)||!s:Be(this.props,o)}function r(o){return this.shouldComponentUpdate=n,A(t,o)}return r.displayName="Memo("+(t.displayName||t.name)+")",r.prototype.isReactComponent=!0,r.__f=!0,r.type=t,r}(we.prototype=new M).isPureReactComponent=!0,we.prototype.shouldComponentUpdate=function(t,e){return Be(this.props,t)||Be(this.state,e)};var Qt=E.__b;E.__b=function(t){t.type&&t.type.__f&&t.ref&&(t.props.ref=t.ref,t.ref=null),Qt&&Qt(t)};var ia=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.forward_ref")||3911;function hr(t){function e(n){var r=dr({},n);return delete r.ref,t(r,n.ref||null)}return e.$$typeof=ia,e.render=t,e.prototype.isReactComponent=e.__f=!0,e.displayName="ForwardRef("+(t.displayName||t.name)+")",e}var Vt=function(t,e){return t==null?null:$($(t).map(e))},pr={map:Vt,forEach:Vt,count:function(t){return t?$(t).length:0},only:function(t){var e=$(t);if(e.length!==1)throw"Children.only";return e[0]},toArray:$},sa=E.__e;E.__e=function(t,e,n,r){if(t.then){for(var o,i=e;i=i.__;)if((o=i.__c)&&o.__c)return e.__e==null&&(e.__e=n.__e,e.__k=n.__k),o.__c(t,e)}sa(t,e,n,r)};var Jt=E.unmount;function mr(t,e,n){return t&&(t.__c&&t.__c.__H&&(t.__c.__H.__.forEach(function(r){typeof r.__c=="function"&&r.__c()}),t.__c.__H=null),(t=dr({},t)).__c!=null&&(t.__c.__P===n&&(t.__c.__P=e),t.__c.__e=!0,t.__c=null),t.__k=t.__k&&t.__k.map(function(r){return mr(r,e,n)})),t}function gr(t,e,n){return t&&n&&(t.__v=null,t.__k=t.__k&&t.__k.map(function(r){return gr(r,e,n)}),t.__c&&t.__c.__P===e&&(t.__e&&n.appendChild(t.__e),t.__c.__e=!0,t.__c.__P=n)),t}function re(){this.__u=0,this.o=null,this.__b=null}function vr(t){var e=t.__.__c;return e&&e.__a&&e.__a(t)}function yr(t){var e,n,r;function o(i){if(e||(e=t()).then(function(s){n=s.default||s},function(s){r=s}),r)throw r;if(!n)throw e;return A(n,i)}return o.displayName="Lazy",o.__f=!0,o}function V(){this.i=null,this.l=null}E.unmount=function(t){var e=t.__c;e&&e.__R&&e.__R(),e&&32&t.__u&&(t.type=null),Jt&&Jt(t)},(re.prototype=new M).__c=function(t,e){var n=e.__c,r=this;r.o==null&&(r.o=[]),r.o.push(n);var o=vr(r.__v),i=!1,s=function(){i||(i=!0,n.__R=null,o?o(u):u())};n.__R=s;var u=function(){if(!--r.__u){if(r.state.__a){var f=r.state.__a;r.__v.__k[0]=gr(f,f.__c.__P,f.__c.__O)}var _;for(r.setState({__a:r.__b=null});_=r.o.pop();)_.forceUpdate()}};r.__u++||32&e.__u||r.setState({__a:r.__b=r.__v.__k[0]}),t.then(s,s)},re.prototype.componentWillUnmount=function(){this.o=[]},re.prototype.render=function(t,e){if(this.__b){if(this.__v.__k){var n=document.createElement("div"),r=this.__v.__k[0].__c;this.__v.__k[0]=mr(this.__b,n,r.__O=r.__P)}this.__b=null}var o=e.__a&&A(U,null,t.fallback);return o&&(o.__u&=-33),[A(U,null,e.__a?null:t.children),o]};var Gt=function(t,e,n){if(++n[1]===n[0]&&t.l.delete(e),t.props.revealOrder&&(t.props.revealOrder[0]!=="t"||!t.l.size))for(n=t.i;n;){for(;n.length>3;)n.pop()();if(n[1]<n[0])break;t.i=n=n[2]}};function aa(t){return this.getChildContext=function(){return t.context},t.children}function ca(t){var e=this,n=t.h;if(e.componentWillUnmount=function(){ie(null,e.v),e.v=null,e.h=null},e.h&&e.h!==n&&e.componentWillUnmount(),!e.v){for(var r=e.__v;r!==null&&!r.__m&&r.__!==null;)r=r.__;e.h=n,e.v={nodeType:1,parentNode:n,childNodes:[],__k:{__m:r.__m},contains:function(){return!0},insertBefore:function(o,i){this.childNodes.push(o),e.h.insertBefore(o,i)},removeChild:function(o){this.childNodes.splice(this.childNodes.indexOf(o)>>>1,1),e.h.removeChild(o)}}}ie(A(aa,{context:e.context},t.__v),e.v)}function wr(t,e){var n=A(ca,{__v:t,h:e});return n.containerInfo=e,n}(V.prototype=new M).__a=function(t){var e=this,n=vr(e.__v),r=e.l.get(t);return r[0]++,function(o){var i=function(){e.props.revealOrder?(r.push(o),Gt(e,t,r)):o()};n?n(i):i()}},V.prototype.render=function(t){this.i=null,this.l=new Map;var e=$(t.children);t.revealOrder&&t.revealOrder[0]==="b"&&e.reverse();for(var n=e.length;n--;)this.l.set(e[n],this.i=[1,0,this.i]);return t.children},V.prototype.componentDidUpdate=V.prototype.componentDidMount=function(){var t=this;this.l.forEach(function(e,n){Gt(t,n,e)})};var br=typeof Symbol<"u"&&Symbol.for&&Symbol.for("react.element")||60103,la=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,ua=/^on(Ani|Tra|Tou|BeforeInp|Compo)/,_a=/[A-Z0-9]/g,da=typeof document<"u",fa=function(t){return(typeof Symbol<"u"&&typeof Symbol()=="symbol"?/fil|che|rad/:/fil|che|ra/).test(t)};function Er(t,e,n){return e.__k==null&&(e.textContent=""),ie(t,e),typeof n=="function"&&n(),t?t.__c:null}function kr(t,e,n){return vn(t,e),typeof n=="function"&&n(),t?t.__c:null}M.prototype.isReactComponent={},["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(M.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var Yt=E.event;function ha(){}function pa(){return this.cancelBubble}function ma(){return this.defaultPrevented}E.event=function(t){return Yt&&(t=Yt(t)),t.persist=ha,t.isPropagationStopped=pa,t.isDefaultPrevented=ma,t.nativeEvent=t};var xt,ga={enumerable:!1,configurable:!0,get:function(){return this.class}},Kt=E.vnode;E.vnode=function(t){typeof t.type=="string"&&function(e){var n=e.props,r=e.type,o={},i=r.indexOf("-")===-1;for(var s in n){var u=n[s];if(!(s==="value"&&"defaultValue"in n&&u==null||da&&s==="children"&&r==="noscript"||s==="class"||s==="className")){var f=s.toLowerCase();s==="defaultValue"&&"value"in n&&n.value==null?s="value":s==="download"&&u===!0?u="":f==="translate"&&u==="no"?u=!1:f[0]==="o"&&f[1]==="n"?f==="ondoubleclick"?s="ondblclick":f!=="onchange"||r!=="input"&&r!=="textarea"||fa(n.type)?f==="onfocus"?s="onfocusin":f==="onblur"?s="onfocusout":ua.test(s)&&(s=f):f=s="oninput":i&&la.test(s)?s=s.replace(_a,"-$&").toLowerCase():u===null&&(u=void 0),f==="oninput"&&o[s=f]&&(s="oninputCapture"),o[s]=u}}r=="select"&&o.multiple&&Array.isArray(o.value)&&(o.value=$(n.children).forEach(function(_){_.props.selected=o.value.indexOf(_.props.value)!=-1})),r=="select"&&o.defaultValue!=null&&(o.value=$(n.children).forEach(function(_){_.props.selected=o.multiple?o.defaultValue.indexOf(_.props.value)!=-1:o.defaultValue==_.props.value})),n.class&&!n.className?(o.class=n.class,Object.defineProperty(o,"className",ga)):(n.className&&!n.class||n.class&&n.className)&&(o.class=o.className=n.className),e.props=o}(t),t.$$typeof=br,Kt&&Kt(t)};var Zt=E.__r;E.__r=function(t){Zt&&Zt(t),xt=t.__c};var Xt=E.diffed;E.diffed=function(t){Xt&&Xt(t);var e=t.props,n=t.__e;n!=null&&t.type==="textarea"&&"value"in e&&e.value!==n.value&&(n.value=e.value==null?"":e.value),xt=null};var Sr={ReactCurrentDispatcher:{current:{readContext:function(t){return xt.__n[t.__c].props.value},useCallback:Ze,useContext:Xe,useDebugValue:et,useDeferredValue:kt,useEffect:Ee,useId:tt,useImperativeHandle:Ke,useInsertionEffect:Ct,useLayoutEffect:X,useMemo:_e,useReducer:be,useRef:Ye,useState:ue,useSyncExternalStore:bt,useTransition:St}}},va="18.3.1";function Cr(t){return A.bind(null,t)}function fe(t){return!!t&&t.$$typeof===br}function xr(t){return fe(t)&&t.type===U}function Ir(t){return!!t&&!!t.displayName&&(typeof t.displayName=="string"||t.displayName instanceof String)&&t.displayName.startsWith("Memo(")}function Rr(t){return fe(t)?Ro.apply(null,arguments):t}function Tr(t){return!!t.__k&&(ie(null,t),!0)}function Or(t){return t&&(t.base||t.nodeType===1&&t)||null}var Nr=function(t,e){return t(e)},Mr=function(t,e){return t(e)},Lr=U,qr=fe,ya={useState:ue,useId:tt,useReducer:be,useEffect:Ee,useLayoutEffect:X,useInsertionEffect:Ct,useTransition:St,useDeferredValue:kt,useSyncExternalStore:bt,startTransition:Et,useRef:Ye,useImperativeHandle:Ke,useMemo:_e,useCallback:Ze,useContext:Xe,useDebugValue:et,version:"18.3.1",Children:pr,render:Er,hydrate:kr,unmountComponentAtNode:Tr,createPortal:wr,createElement:A,createContext:yn,createFactory:Cr,cloneElement:Rr,createRef:_n,Fragment:U,isValidElement:fe,isElement:qr,isFragment:xr,isMemo:Ir,findDOMNode:Or,Component:M,PureComponent:we,memo:fr,forwardRef:hr,flushSync:Mr,unstable_batchedUpdates:Nr,StrictMode:Lr,Suspense:re,SuspenseList:V,lazy:yr,__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED:Sr};const wa=Object.freeze(Object.defineProperty({__proto__:null,Children:pr,Component:M,Fragment:U,PureComponent:we,StrictMode:Lr,Suspense:re,SuspenseList:V,__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED:Sr,cloneElement:Rr,createContext:yn,createElement:A,createFactory:Cr,createPortal:wr,createRef:_n,default:ya,findDOMNode:Or,flushSync:Mr,forwardRef:hr,hydrate:kr,isElement:qr,isFragment:xr,isMemo:Ir,isValidElement:fe,lazy:yr,memo:fr,render:Er,startTransition:Et,unmountComponentAtNode:Tr,unstable_batchedUpdates:Nr,useCallback:Ze,useContext:Xe,useDebugValue:et,useDeferredValue:kt,useEffect:Ee,useErrorBoundary:To,useId:tt,useImperativeHandle:Ke,useInsertionEffect:Ct,useLayoutEffect:X,useMemo:_e,useReducer:be,useRef:Ye,useState:ue,useSyncExternalStore:bt,useTransition:St,version:va},Symbol.toStringTag,{value:"Module"})),ba=nn(wa);function Ar(t){return t&&typeof t=="object"&&"default"in t?t.default:t}var T=Zs,Ur=Ar(_o),Ea=Ar(oa),p=ba;function ka(t){Ur.toString(t,{type:"terminal"}).then(console.log)}var Sa=`:root {
  --animation-duration: 300ms;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fadeOut {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

.animated {
  animation-duration: var(--animation-duration);
  animation-fill-mode: both;
}

.fadeIn {
  animation-name: fadeIn;
}

.fadeOut {
  animation-name: fadeOut;
}

#walletconnect-wrapper {
  -webkit-user-select: none;
  align-items: center;
  display: flex;
  height: 100%;
  justify-content: center;
  left: 0;
  pointer-events: none;
  position: fixed;
  top: 0;
  user-select: none;
  width: 100%;
  z-index: 99999999999999;
}

.walletconnect-modal__headerLogo {
  height: 21px;
}

.walletconnect-modal__header p {
  color: #ffffff;
  font-size: 20px;
  font-weight: 600;
  margin: 0;
  align-items: flex-start;
  display: flex;
  flex: 1;
  margin-left: 5px;
}

.walletconnect-modal__close__wrapper {
  position: absolute;
  top: 0px;
  right: 0px;
  z-index: 10000;
  background: white;
  border-radius: 26px;
  padding: 6px;
  box-sizing: border-box;
  width: 26px;
  height: 26px;
  cursor: pointer;
}

.walletconnect-modal__close__icon {
  position: relative;
  top: 7px;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transform: rotate(45deg);
}

.walletconnect-modal__close__line1 {
  position: absolute;
  width: 100%;
  border: 1px solid rgb(48, 52, 59);
}

.walletconnect-modal__close__line2 {
  position: absolute;
  width: 100%;
  border: 1px solid rgb(48, 52, 59);
  transform: rotate(90deg);
}

.walletconnect-qrcode__base {
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  background: rgba(37, 41, 46, 0.95);
  height: 100%;
  left: 0;
  pointer-events: auto;
  position: fixed;
  top: 0;
  transition: 0.4s cubic-bezier(0.19, 1, 0.22, 1);
  width: 100%;
  will-change: opacity;
  padding: 40px;
  box-sizing: border-box;
}

.walletconnect-qrcode__text {
  color: rgba(60, 66, 82, 0.6);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 1.1875em;
  margin: 10px 0 20px 0;
  text-align: center;
  width: 100%;
}

@media only screen and (max-width: 768px) {
  .walletconnect-qrcode__text {
    font-size: 4vw;
  }
}

@media only screen and (max-width: 320px) {
  .walletconnect-qrcode__text {
    font-size: 14px;
  }
}

.walletconnect-qrcode__image {
  width: calc(100% - 30px);
  box-sizing: border-box;
  cursor: none;
  margin: 0 auto;
}

.walletconnect-qrcode__notification {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  font-size: 16px;
  padding: 16px 20px;
  border-radius: 16px;
  text-align: center;
  transition: all 0.1s ease-in-out;
  background: white;
  color: black;
  margin-bottom: -60px;
  opacity: 0;
}

.walletconnect-qrcode__notification.notification__show {
  opacity: 1;
}

@media only screen and (max-width: 768px) {
  .walletconnect-modal__header {
    height: 130px;
  }
  .walletconnect-modal__base {
    overflow: auto;
  }
}

@media only screen and (min-device-width: 415px) and (max-width: 768px) {
  #content {
    max-width: 768px;
    box-sizing: border-box;
  }
}

@media only screen and (min-width: 375px) and (max-width: 415px) {
  #content {
    max-width: 414px;
    box-sizing: border-box;
  }
}

@media only screen and (min-width: 320px) and (max-width: 375px) {
  #content {
    max-width: 375px;
    box-sizing: border-box;
  }
}

@media only screen and (max-width: 320px) {
  #content {
    max-width: 320px;
    box-sizing: border-box;
  }
}

.walletconnect-modal__base {
  -webkit-font-smoothing: antialiased;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 10px 50px 5px rgba(0, 0, 0, 0.4);
  font-family: ui-rounded, "SF Pro Rounded", "SF Pro Text", medium-content-sans-serif-font,
    -apple-system, BlinkMacSystemFont, ui-sans-serif, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell,
    "Open Sans", "Helvetica Neue", sans-serif;
  margin-top: 41px;
  padding: 24px 24px 22px;
  pointer-events: auto;
  position: relative;
  text-align: center;
  transition: 0.4s cubic-bezier(0.19, 1, 0.22, 1);
  will-change: transform;
  overflow: visible;
  transform: translateY(-50%);
  top: 50%;
  max-width: 500px;
  margin: auto;
}

@media only screen and (max-width: 320px) {
  .walletconnect-modal__base {
    padding: 24px 12px;
  }
}

.walletconnect-modal__base .hidden {
  transform: translateY(150%);
  transition: 0.125s cubic-bezier(0.4, 0, 1, 1);
}

.walletconnect-modal__header {
  align-items: center;
  display: flex;
  height: 26px;
  left: 0;
  justify-content: space-between;
  position: absolute;
  top: -42px;
  width: 100%;
}

.walletconnect-modal__base .wc-logo {
  align-items: center;
  display: flex;
  height: 26px;
  margin-top: 15px;
  padding-bottom: 15px;
  pointer-events: auto;
}

.walletconnect-modal__base .wc-logo div {
  background-color: #3399ff;
  height: 21px;
  margin-right: 5px;
  mask-image: url("images/wc-logo.svg") center no-repeat;
  width: 32px;
}

.walletconnect-modal__base .wc-logo p {
  color: #ffffff;
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}

.walletconnect-modal__base h2 {
  color: rgba(60, 66, 82, 0.6);
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 1.1875em;
  margin: 0 0 19px 0;
  text-align: center;
  width: 100%;
}

.walletconnect-modal__base__row {
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  align-items: center;
  border-radius: 20px;
  cursor: pointer;
  display: flex;
  height: 56px;
  justify-content: space-between;
  padding: 0 15px;
  position: relative;
  margin: 0px 0px 8px;
  text-align: left;
  transition: 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  will-change: transform;
  text-decoration: none;
}

.walletconnect-modal__base__row:hover {
  background: rgba(60, 66, 82, 0.06);
}

.walletconnect-modal__base__row:active {
  background: rgba(60, 66, 82, 0.06);
  transform: scale(0.975);
  transition: 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.walletconnect-modal__base__row__h3 {
  color: #25292e;
  font-size: 20px;
  font-weight: 700;
  margin: 0;
  padding-bottom: 3px;
}

.walletconnect-modal__base__row__right {
  align-items: center;
  display: flex;
  justify-content: center;
}

.walletconnect-modal__base__row__right__app-icon {
  border-radius: 8px;
  height: 34px;
  margin: 0 11px 2px 0;
  width: 34px;
  background-size: 100%;
  box-shadow: 0 4px 12px 0 rgba(37, 41, 46, 0.25);
}

.walletconnect-modal__base__row__right__caret {
  height: 18px;
  opacity: 0.3;
  transition: 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  width: 8px;
  will-change: opacity;
}

.walletconnect-modal__base__row:hover .caret,
.walletconnect-modal__base__row:active .caret {
  opacity: 0.6;
}

.walletconnect-modal__mobile__toggle {
  width: 80%;
  display: flex;
  margin: 0 auto;
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  margin-bottom: 18px;
  background: #d4d5d9;
}

.walletconnect-modal__single_wallet {
  display: flex;
  justify-content: center;
  margin-top: 7px;
  margin-bottom: 18px;
}

.walletconnect-modal__single_wallet a {
  cursor: pointer;
  color: rgb(64, 153, 255);
  font-size: 21px;
  font-weight: 800;
  text-decoration: none !important;
  margin: 0 auto;
}

.walletconnect-modal__mobile__toggle_selector {
  width: calc(50% - 8px);
  background: white;
  position: absolute;
  border-radius: 5px;
  height: calc(100% - 8px);
  top: 4px;
  transition: all 0.2s ease-in-out;
  transform: translate3d(4px, 0, 0);
}

.walletconnect-modal__mobile__toggle.right__selected .walletconnect-modal__mobile__toggle_selector {
  transform: translate3d(calc(100% + 12px), 0, 0);
}

.walletconnect-modal__mobile__toggle a {
  font-size: 12px;
  width: 50%;
  text-align: center;
  padding: 8px;
  margin: 0;
  font-weight: 600;
  z-index: 1;
}

.walletconnect-modal__footer {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

@media only screen and (max-width: 768px) {
  .walletconnect-modal__footer {
    margin-top: 5vw;
  }
}

.walletconnect-modal__footer a {
  cursor: pointer;
  color: #898d97;
  font-size: 15px;
  margin: 0 auto;
}

@media only screen and (max-width: 320px) {
  .walletconnect-modal__footer a {
    font-size: 14px;
  }
}

.walletconnect-connect__buttons__wrapper {
  max-height: 44vh;
}

.walletconnect-connect__buttons__wrapper__android {
  margin: 50% 0;
}

.walletconnect-connect__buttons__wrapper__wrap {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin: 10px 0;
}

@media only screen and (min-width: 768px) {
  .walletconnect-connect__buttons__wrapper__wrap {
    margin-top: 40px;
  }
}

.walletconnect-connect__button {
  background-color: rgb(64, 153, 255);
  padding: 12px;
  border-radius: 8px;
  text-decoration: none;
  color: rgb(255, 255, 255);
  font-weight: 500;
}

.walletconnect-connect__button__icon_anchor {
  cursor: pointer;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin: 8px;
  width: 42px;
  justify-self: center;
  flex-direction: column;
  text-decoration: none !important;
}

@media only screen and (max-width: 320px) {
  .walletconnect-connect__button__icon_anchor {
    margin: 4px;
  }
}

.walletconnect-connect__button__icon {
  border-radius: 10px;
  height: 42px;
  margin: 0;
  width: 42px;
  background-size: cover !important;
  box-shadow: 0 4px 12px 0 rgba(37, 41, 46, 0.25);
}

.walletconnect-connect__button__text {
  color: #424952;
  font-size: 2.7vw;
  text-decoration: none !important;
  padding: 0;
  margin-top: 1.8vw;
  font-weight: 600;
}

@media only screen and (min-width: 768px) {
  .walletconnect-connect__button__text {
    font-size: 16px;
    margin-top: 12px;
  }
}

.walletconnect-search__input {
  border: none;
  background: #d4d5d9;
  border-style: none;
  padding: 8px 16px;
  outline: none;
  font-style: normal;
  font-stretch: normal;
  font-size: 16px;
  font-style: normal;
  font-stretch: normal;
  line-height: normal;
  letter-spacing: normal;
  text-align: left;
  border-radius: 8px;
  width: calc(100% - 16px);
  margin: 0;
  margin-bottom: 8px;
}
`;typeof Symbol<"u"&&(Symbol.iterator||(Symbol.iterator=Symbol("Symbol.iterator")));typeof Symbol<"u"&&(Symbol.asyncIterator||(Symbol.asyncIterator=Symbol("Symbol.asyncIterator")));function Ca(t,e){try{var n=t()}catch(r){return e(r)}return n&&n.then?n.then(void 0,e):n}var xa="data:image/svg+xml,%3C?xml version='1.0' encoding='UTF-8'?%3E %3Csvg width='300px' height='185px' viewBox='0 0 300 185' version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink'%3E %3C!-- Generator: Sketch 49.3 (51167) - http://www.bohemiancoding.com/sketch --%3E %3Ctitle%3EWalletConnect%3C/title%3E %3Cdesc%3ECreated with Sketch.%3C/desc%3E %3Cdefs%3E%3C/defs%3E %3Cg id='Page-1' stroke='none' stroke-width='1' fill='none' fill-rule='evenodd'%3E %3Cg id='walletconnect-logo-alt' fill='%233B99FC' fill-rule='nonzero'%3E %3Cpath d='M61.4385429,36.2562612 C110.349767,-11.6319051 189.65053,-11.6319051 238.561752,36.2562612 L244.448297,42.0196786 C246.893858,44.4140867 246.893858,48.2961898 244.448297,50.690599 L224.311602,70.406102 C223.088821,71.6033071 221.106302,71.6033071 219.883521,70.406102 L211.782937,62.4749541 C177.661245,29.0669724 122.339051,29.0669724 88.2173582,62.4749541 L79.542302,70.9685592 C78.3195204,72.1657633 76.337001,72.1657633 75.1142214,70.9685592 L54.9775265,51.2530561 C52.5319653,48.8586469 52.5319653,44.9765439 54.9775265,42.5821357 L61.4385429,36.2562612 Z M280.206339,77.0300061 L298.128036,94.5769031 C300.573585,96.9713 300.573599,100.85338 298.128067,103.247793 L217.317896,182.368927 C214.872352,184.763353 210.907314,184.76338 208.461736,182.368989 C208.461726,182.368979 208.461714,182.368967 208.461704,182.368957 L151.107561,126.214385 C150.496171,125.615783 149.504911,125.615783 148.893521,126.214385 C148.893517,126.214389 148.893514,126.214393 148.89351,126.214396 L91.5405888,182.368927 C89.095052,184.763359 85.1300133,184.763399 82.6844276,182.369014 C82.6844133,182.369 82.684398,182.368986 82.6843827,182.36897 L1.87196327,103.246785 C-0.573596939,100.852377 -0.573596939,96.9702735 1.87196327,94.5758653 L19.7936929,77.028998 C22.2392531,74.6345898 26.2042918,74.6345898 28.6498531,77.028998 L86.0048306,133.184355 C86.6162214,133.782957 87.6074796,133.782957 88.2188704,133.184355 C88.2188796,133.184346 88.2188878,133.184338 88.2188969,133.184331 L145.571,77.028998 C148.016505,74.6345347 151.981544,74.6344449 154.427161,77.028798 C154.427195,77.0288316 154.427229,77.0288653 154.427262,77.028899 L211.782164,133.184331 C212.393554,133.782932 213.384814,133.782932 213.996204,133.184331 L271.350179,77.0300061 C273.79574,74.6355969 277.760778,74.6355969 280.206339,77.0300061 Z' id='WalletConnect'%3E%3C/path%3E %3C/g%3E %3C/g%3E %3C/svg%3E",Ia="WalletConnect",Ra=300,Ta="rgb(64, 153, 255)",$r="walletconnect-wrapper",en="walletconnect-style-sheet",Pr="walletconnect-qrcode-modal",Oa="walletconnect-qrcode-close",Dr="walletconnect-qrcode-text",Na="walletconnect-connect-button";function Ma(t){return p.createElement("div",{className:"walletconnect-modal__header"},p.createElement("img",{src:xa,className:"walletconnect-modal__headerLogo"}),p.createElement("p",null,Ia),p.createElement("div",{className:"walletconnect-modal__close__wrapper",onClick:t.onClose},p.createElement("div",{id:Oa,className:"walletconnect-modal__close__icon"},p.createElement("div",{className:"walletconnect-modal__close__line1"}),p.createElement("div",{className:"walletconnect-modal__close__line2"}))))}function La(t){return p.createElement("a",{className:"walletconnect-connect__button",href:t.href,id:Na+"-"+t.name,onClick:t.onClick,rel:"noopener noreferrer",style:{backgroundColor:t.color},target:"_blank"},t.name)}var qa="data:image/svg+xml,%3Csvg width='8' height='18' viewBox='0 0 8 18' fill='none' xmlns='http://www.w3.org/2000/svg'%3E %3Cpath fill-rule='evenodd' clip-rule='evenodd' d='M0.586301 0.213898C0.150354 0.552968 0.0718197 1.18124 0.41089 1.61719L5.2892 7.88931C5.57007 8.25042 5.57007 8.75608 5.2892 9.11719L0.410889 15.3893C0.071819 15.8253 0.150353 16.4535 0.586301 16.7926C1.02225 17.1317 1.65052 17.0531 1.98959 16.6172L6.86791 10.3451C7.7105 9.26174 7.7105 7.74476 6.86791 6.66143L1.98959 0.38931C1.65052 -0.0466374 1.02225 -0.125172 0.586301 0.213898Z' fill='%233C4252'/%3E %3C/svg%3E";function Aa(t){var e=t.color,n=t.href,r=t.name,o=t.logo,i=t.onClick;return p.createElement("a",{className:"walletconnect-modal__base__row",href:n,onClick:i,rel:"noopener noreferrer",target:"_blank"},p.createElement("h3",{className:"walletconnect-modal__base__row__h3"},r),p.createElement("div",{className:"walletconnect-modal__base__row__right"},p.createElement("div",{className:"walletconnect-modal__base__row__right__app-icon",style:{background:"url('"+o+"') "+e,backgroundSize:"100%"}}),p.createElement("img",{src:qa,className:"walletconnect-modal__base__row__right__caret"})))}function Ua(t){var e=t.color,n=t.href,r=t.name,o=t.logo,i=t.onClick,s=window.innerWidth<768?(r.length>8?2.5:2.7)+"vw":"inherit";return p.createElement("a",{className:"walletconnect-connect__button__icon_anchor",href:n,onClick:i,rel:"noopener noreferrer",target:"_blank"},p.createElement("div",{className:"walletconnect-connect__button__icon",style:{background:"url('"+o+"') "+e,backgroundSize:"100%"}}),p.createElement("div",{style:{fontSize:s},className:"walletconnect-connect__button__text"},r))}var $a=5,qe=12;function Pa(t){var e=T.isAndroid(),n=p.useState(""),r=n[0],o=n[1],i=p.useState(""),s=i[0],u=i[1],f=p.useState(1),_=f[0],m=f[1],c=s?t.links.filter(function(d){return d.name.toLowerCase().includes(s.toLowerCase())}):t.links,y=t.errorMessage,v=s||c.length>$a,k=Math.ceil(c.length/qe),I=[(_-1)*qe+1,_*qe],S=c.length?c.filter(function(d,g){return g+1>=I[0]&&g+1<=I[1]}):[],a=!e&&k>1,l=void 0;function h(d){o(d.target.value),clearTimeout(l),d.target.value?l=setTimeout(function(){u(d.target.value),m(1)},1e3):(o(""),u(""),m(1))}return p.createElement("div",null,p.createElement("p",{id:Dr,className:"walletconnect-qrcode__text"},e?t.text.connect_mobile_wallet:t.text.choose_preferred_wallet),!e&&p.createElement("input",{className:"walletconnect-search__input",placeholder:"Search",value:r,onChange:h}),p.createElement("div",{className:"walletconnect-connect__buttons__wrapper"+(e?"__android":v&&c.length?"__wrap":"")},e?p.createElement(La,{name:t.text.connect,color:Ta,href:t.uri,onClick:p.useCallback(function(){T.saveMobileLinkInfo({name:"Unknown",href:t.uri})},[])}):S.length?S.map(function(d){var g=d.color,b=d.name,w=d.shortName,R=d.logo,O=T.formatIOSMobile(t.uri,d),L=p.useCallback(function(){T.saveMobileLinkInfo({name:b,href:O})},[S]);return v?p.createElement(Ua,{color:g,href:O,name:w||b,logo:R,onClick:L}):p.createElement(Aa,{color:g,href:O,name:b,logo:R,onClick:L})}):p.createElement(p.Fragment,null,p.createElement("p",null,y.length?t.errorMessage:t.links.length&&!c.length?t.text.no_wallets_found:t.text.loading))),a&&p.createElement("div",{className:"walletconnect-modal__footer"},Array(k).fill(0).map(function(d,g){var b=g+1,w=_===b;return p.createElement("a",{style:{margin:"auto 10px",fontWeight:w?"bold":"normal"},onClick:function(){return m(b)}},b)})))}function Da(t){var e=!!t.message.trim();return p.createElement("div",{className:"walletconnect-qrcode__notification"+(e?" notification__show":"")},t.message)}var ja=function(t){try{var e="";return Promise.resolve(Ur.toString(t,{margin:0,type:"svg"})).then(function(n){return typeof n=="string"&&(e=n.replace("<svg",'<svg class="walletconnect-qrcode__image"')),e})}catch(n){return Promise.reject(n)}};function Ha(t){var e=p.useState(""),n=e[0],r=e[1],o=p.useState(""),i=o[0],s=o[1];p.useEffect(function(){try{return Promise.resolve(ja(t.uri)).then(function(f){s(f)})}catch(f){Promise.reject(f)}},[]);var u=function(){var f=Ea(t.uri);f?(r(t.text.copied_to_clipboard),setInterval(function(){return r("")},1200)):(r("Error"),setInterval(function(){return r("")},1200))};return p.createElement("div",null,p.createElement("p",{id:Dr,className:"walletconnect-qrcode__text"},t.text.scan_qrcode_with_wallet),p.createElement("div",{dangerouslySetInnerHTML:{__html:i}}),p.createElement("div",{className:"walletconnect-modal__footer"},p.createElement("a",{onClick:u},t.text.copy_to_clipboard)),p.createElement(Da,{message:n}))}function Wa(t){var e=T.isAndroid(),n=T.isMobile(),r=n?t.qrcodeModalOptions&&t.qrcodeModalOptions.mobileLinks?t.qrcodeModalOptions.mobileLinks:void 0:t.qrcodeModalOptions&&t.qrcodeModalOptions.desktopLinks?t.qrcodeModalOptions.desktopLinks:void 0,o=p.useState(!1),i=o[0],s=o[1],u=p.useState(!1),f=u[0],_=u[1],m=p.useState(!n),c=m[0],y=m[1],v={mobile:n,text:t.text,uri:t.uri,qrcodeModalOptions:t.qrcodeModalOptions},k=p.useState(""),I=k[0],S=k[1],a=p.useState(!1),l=a[0],h=a[1],d=p.useState([]),g=d[0],b=d[1],w=p.useState(""),R=w[0],O=w[1],L=function(){f||i||r&&!r.length||g.length>0||p.useEffect(function(){var D=function(){try{if(e)return Promise.resolve();s(!0);var Re=Ca(function(){var te=t.qrcodeModalOptions&&t.qrcodeModalOptions.registryUrl?t.qrcodeModalOptions.registryUrl:T.getWalletRegistryUrl();return Promise.resolve(fetch(te)).then(function(Wr){return Promise.resolve(Wr.json()).then(function(Fr){var Br=Fr.listings,zr=n?"mobile":"desktop",he=T.getMobileLinkRegistry(T.formatMobileRegistry(Br,zr),r);s(!1),_(!0),O(he.length?"":t.text.no_supported_wallets),b(he);var It=he.length===1;It&&(S(T.formatIOSMobile(t.uri,he[0])),y(!0)),h(It)})})},function(te){s(!1),_(!0),O(t.text.something_went_wrong),console.error(te)});return Promise.resolve(Re&&Re.then?Re.then(function(){}):void 0)}catch(te){return Promise.reject(te)}};D()})};L();var N=n?c:!c;return p.createElement("div",{id:Pr,className:"walletconnect-qrcode__base animated fadeIn"},p.createElement("div",{className:"walletconnect-modal__base"},p.createElement(Ma,{onClose:t.onClose}),l&&c?p.createElement("div",{className:"walletconnect-modal__single_wallet"},p.createElement("a",{onClick:function(){return T.saveMobileLinkInfo({name:g[0].name,href:I})},href:I,rel:"noopener noreferrer",target:"_blank"},t.text.connect_with+" "+(l?g[0].name:"")+" ›")):e||i||!i&&g.length?p.createElement("div",{className:"walletconnect-modal__mobile__toggle"+(N?" right__selected":"")},p.createElement("div",{className:"walletconnect-modal__mobile__toggle_selector"}),n?p.createElement(p.Fragment,null,p.createElement("a",{onClick:function(){return y(!1),L()}},t.text.mobile),p.createElement("a",{onClick:function(){return y(!0)}},t.text.qrcode)):p.createElement(p.Fragment,null,p.createElement("a",{onClick:function(){return y(!0)}},t.text.qrcode),p.createElement("a",{onClick:function(){return y(!1),L()}},t.text.desktop))):null,p.createElement("div",null,c||!e&&!i&&!g.length?p.createElement(Ha,Object.assign({},v)):p.createElement(Pa,Object.assign({},v,{links:g,errorMessage:R})))))}var Fa={choose_preferred_wallet:"Wähle bevorzugte Wallet",connect_mobile_wallet:"Verbinde mit Mobile Wallet",scan_qrcode_with_wallet:"Scanne den QR-code mit einer WalletConnect kompatiblen Wallet",connect:"Verbinden",qrcode:"QR-Code",mobile:"Mobile",desktop:"Desktop",copy_to_clipboard:"In die Zwischenablage kopieren",copied_to_clipboard:"In die Zwischenablage kopiert!",connect_with:"Verbinden mit Hilfe von",loading:"Laden...",something_went_wrong:"Etwas ist schief gelaufen",no_supported_wallets:"Es gibt noch keine unterstützten Wallet",no_wallets_found:"keine Wallet gefunden"},Ba={choose_preferred_wallet:"Choose your preferred wallet",connect_mobile_wallet:"Connect to Mobile Wallet",scan_qrcode_with_wallet:"Scan QR code with a WalletConnect-compatible wallet",connect:"Connect",qrcode:"QR Code",mobile:"Mobile",desktop:"Desktop",copy_to_clipboard:"Copy to clipboard",copied_to_clipboard:"Copied to clipboard!",connect_with:"Connect with",loading:"Loading...",something_went_wrong:"Something went wrong",no_supported_wallets:"There are no supported wallets yet",no_wallets_found:"No wallets found"},za={choose_preferred_wallet:"Elige tu billetera preferida",connect_mobile_wallet:"Conectar a billetera móvil",scan_qrcode_with_wallet:"Escanea el código QR con una billetera compatible con WalletConnect",connect:"Conectar",qrcode:"Código QR",mobile:"Móvil",desktop:"Desktop",copy_to_clipboard:"Copiar",copied_to_clipboard:"Copiado!",connect_with:"Conectar mediante",loading:"Cargando...",something_went_wrong:"Algo salió mal",no_supported_wallets:"Todavía no hay billeteras compatibles",no_wallets_found:"No se encontraron billeteras"},Qa={choose_preferred_wallet:"Choisissez votre portefeuille préféré",connect_mobile_wallet:"Se connecter au portefeuille mobile",scan_qrcode_with_wallet:"Scannez le QR code avec un portefeuille compatible WalletConnect",connect:"Se connecter",qrcode:"QR Code",mobile:"Mobile",desktop:"Desktop",copy_to_clipboard:"Copier",copied_to_clipboard:"Copié!",connect_with:"Connectez-vous à l'aide de",loading:"Chargement...",something_went_wrong:"Quelque chose a mal tourné",no_supported_wallets:"Il n'y a pas encore de portefeuilles pris en charge",no_wallets_found:"Aucun portefeuille trouvé"},Va={choose_preferred_wallet:"원하는 지갑을 선택하세요",connect_mobile_wallet:"모바일 지갑과 연결",scan_qrcode_with_wallet:"WalletConnect 지원 지갑에서 QR코드를 스캔하세요",connect:"연결",qrcode:"QR 코드",mobile:"모바일",desktop:"데스크탑",copy_to_clipboard:"클립보드에 복사",copied_to_clipboard:"클립보드에 복사되었습니다!",connect_with:"와 연결하다",loading:"로드 중...",something_went_wrong:"문제가 발생했습니다.",no_supported_wallets:"아직 지원되는 지갑이 없습니다",no_wallets_found:"지갑을 찾을 수 없습니다"},Ja={choose_preferred_wallet:"Escolha sua carteira preferida",connect_mobile_wallet:"Conectar-se à carteira móvel",scan_qrcode_with_wallet:"Ler o código QR com uma carteira compatível com WalletConnect",connect:"Conectar",qrcode:"Código QR",mobile:"Móvel",desktop:"Desktop",copy_to_clipboard:"Copiar",copied_to_clipboard:"Copiado!",connect_with:"Ligar por meio de",loading:"Carregamento...",something_went_wrong:"Algo correu mal",no_supported_wallets:"Ainda não há carteiras suportadas",no_wallets_found:"Nenhuma carteira encontrada"},Ga={choose_preferred_wallet:"选择你的钱包",connect_mobile_wallet:"连接至移动端钱包",scan_qrcode_with_wallet:"使用兼容 WalletConnect 的钱包扫描二维码",connect:"连接",qrcode:"二维码",mobile:"移动",desktop:"桌面",copy_to_clipboard:"复制到剪贴板",copied_to_clipboard:"复制到剪贴板成功！",connect_with:"通过以下方式连接",loading:"正在加载...",something_went_wrong:"出了问题",no_supported_wallets:"目前还没有支持的钱包",no_wallets_found:"没有找到钱包"},Ya={choose_preferred_wallet:"کیف پول مورد نظر خود را انتخاب کنید",connect_mobile_wallet:"به کیف پول موبایل وصل شوید",scan_qrcode_with_wallet:"کد QR را با یک کیف پول سازگار با WalletConnect اسکن کنید",connect:"اتصال",qrcode:"کد QR",mobile:"سیار",desktop:"دسکتاپ",copy_to_clipboard:"کپی به کلیپ بورد",copied_to_clipboard:"در کلیپ بورد کپی شد!",connect_with:"ارتباط با",loading:"...بارگذاری",something_went_wrong:"مشکلی پیش آمد",no_supported_wallets:"هنوز هیچ کیف پول پشتیبانی شده ای وجود ندارد",no_wallets_found:"هیچ کیف پولی پیدا نشد"},tn={de:Fa,en:Ba,es:za,fr:Qa,ko:Va,pt:Ja,zh:Ga,fa:Ya};function Ka(){var t=T.getDocumentOrThrow(),e=t.getElementById(en);e&&t.head.removeChild(e);var n=t.createElement("style");n.setAttribute("id",en),n.innerText=Sa,t.head.appendChild(n)}function Za(){var t=T.getDocumentOrThrow(),e=t.createElement("div");return e.setAttribute("id",$r),t.body.appendChild(e),e}function jr(){var t=T.getDocumentOrThrow(),e=t.getElementById(Pr);e&&(e.className=e.className.replace("fadeIn","fadeOut"),setTimeout(function(){var n=t.getElementById($r);n&&t.body.removeChild(n)},Ra))}function Xa(t){return function(){jr(),t&&t()}}function ec(){var t=T.getNavigatorOrThrow().language.split("-")[0]||"en";return tn[t]||tn.en}function tc(t,e,n){Ka();var r=Za();p.render(p.createElement(Wa,{text:ec(),uri:t,onClose:Xa(e),qrcodeModalOptions:n}),r)}function nc(){jr()}var Hr=function(){return typeof Te<"u"&&typeof Te.versions<"u"&&typeof Te.versions.node<"u"};function rc(t,e,n){console.log(t),Hr()?ka(t):tc(t,e,n)}function oc(){Hr()||nc()}var ic={open:rc,close:oc},sc=ic;const ac=ze(sc);class cc extends bo{constructor(e){super(),this.events=new rn,this.accounts=[],this.chainId=1,this.pending=!1,this.bridge="https://bridge.walletconnect.org",this.qrcode=!0,this.qrcodeModalOptions=void 0,this.opts=e,this.chainId=e?.chainId||this.chainId,this.wc=this.register(e)}get connected(){return typeof this.wc<"u"&&this.wc.connected}get connecting(){return this.pending}get connector(){return this.wc=this.register(this.opts),this.wc}on(e,n){this.events.on(e,n)}once(e,n){this.events.once(e,n)}off(e,n){this.events.off(e,n)}removeListener(e,n){this.events.removeListener(e,n)}async open(e){if(this.connected){this.onOpen();return}return new Promise((n,r)=>{this.on("error",o=>{r(o)}),this.on("open",()=>{n()}),this.create(e)})}async close(){typeof this.wc>"u"||(this.wc.connected&&this.wc.killSession(),this.onClose())}async send(e){this.wc=this.register(this.opts),this.connected||await this.open(),this.sendPayload(e).then(n=>this.events.emit("payload",n)).catch(n=>this.events.emit("payload",Tt(e.id,n.message)))}register(e){if(this.wc)return this.wc;this.opts=e||this.opts,this.bridge=e?.connector?e.connector.bridge:e?.bridge||"https://bridge.walletconnect.org",this.qrcode=typeof e?.qrcode>"u"||e.qrcode!==!1,this.chainId=typeof e?.chainId<"u"?e.chainId:this.chainId,this.qrcodeModalOptions=e?.qrcodeModalOptions;const n={bridge:this.bridge,qrcodeModal:this.qrcode?ac:void 0,qrcodeModalOptions:this.qrcodeModalOptions,storageId:e?.storageId,signingMethods:e?.signingMethods,clientMeta:e?.clientMeta};if(this.wc=typeof e?.connector<"u"?e.connector:new Ks(n),typeof this.wc>"u")throw new Error("Failed to register WalletConnect connector");return this.wc.accounts.length&&(this.accounts=this.wc.accounts),this.wc.chainId&&(this.chainId=this.wc.chainId),this.registerConnectorEvents(),this.wc}onOpen(e){this.pending=!1,e&&(this.wc=e),this.events.emit("open")}onClose(){this.pending=!1,this.wc&&(this.wc=void 0),this.events.emit("close")}onError(e,n="Failed or Rejected Request",r=-32e3){const o={id:e.id,jsonrpc:e.jsonrpc,error:{code:r,message:n}};return this.events.emit("payload",o),o}create(e){this.wc=this.register(this.opts),this.chainId=e||this.chainId,!(this.connected||this.pending)&&(this.pending=!0,this.registerConnectorEvents(),this.wc.createSession({chainId:this.chainId}).then(()=>this.events.emit("created")).catch(n=>this.events.emit("error",n)))}registerConnectorEvents(){this.wc=this.register(this.opts),this.wc.on("connect",e=>{var n,r;if(e){this.events.emit("error",e);return}this.accounts=((n=this.wc)===null||n===void 0?void 0:n.accounts)||[],this.chainId=((r=this.wc)===null||r===void 0?void 0:r.chainId)||this.chainId,this.onOpen()}),this.wc.on("disconnect",e=>{if(e){this.events.emit("error",e);return}this.onClose()}),this.wc.on("modal_closed",()=>{this.events.emit("error",new Error("User closed modal"))}),this.wc.on("session_update",(e,n)=>{const{accounts:r,chainId:o}=n.params[0];(!this.accounts||r&&this.accounts!==r)&&(this.accounts=r,this.events.emit("accountsChanged",r)),(!this.chainId||o&&this.chainId!==o)&&(this.chainId=o,this.events.emit("chainChanged",o))})}async sendPayload(e){this.wc=this.register(this.opts);try{const n=await this.wc.unsafeSend(e);return this.sanitizeResponse(n)}catch(n){return this.onError(e,n.message)}}sanitizeResponse(e){return typeof e.error<"u"&&typeof e.error.code>"u"?Tt(e.id,e.error.message,e.error.data):e}}class _c{constructor(e){this.events=new rn,this.rpc={infuraId:e?.infuraId,custom:e?.rpc},this.signer=new Ht(new cc(e));const n=this.signer.connection.chainId||e?.chainId||1;this.http=this.setHttpProvider(n),this.registerEventListeners()}get connected(){return this.signer.connection.connected}get connector(){return this.signer.connection.connector}get accounts(){return this.signer.connection.accounts}get chainId(){return this.signer.connection.chainId}get rpcUrl(){var e;return((e=this.http)===null||e===void 0?void 0:e.connection).url||""}async request(e){switch(e.method){case"eth_requestAccounts":return await this.connect(),this.signer.connection.accounts;case"eth_accounts":return this.signer.connection.accounts;case"eth_chainId":return this.signer.connection.chainId}if(rt.includes(e.method))return this.signer.request(e);if(typeof this.http>"u")throw new Error(`Cannot request JSON-RPC method (${e.method}) without provided rpc url`);return this.http.request(e)}sendAsync(e,n){this.request(e).then(r=>n(null,r)).catch(r=>n(r,void 0))}async enable(){return await this.request({method:"eth_requestAccounts"})}async connect(){this.signer.connection.connected||await this.signer.connect()}async disconnect(){this.signer.connection.connected&&await this.signer.disconnect()}on(e,n){this.events.on(e,n)}once(e,n){this.events.once(e,n)}removeListener(e,n){this.events.removeListener(e,n)}off(e,n){this.events.off(e,n)}get isWalletConnect(){return!0}registerEventListeners(){this.signer.connection.on("accountsChanged",e=>{this.events.emit("accountsChanged",e)}),this.signer.connection.on("chainChanged",e=>{this.http=this.setHttpProvider(e),this.events.emit("chainChanged",e)}),this.signer.on("disconnect",()=>{this.events.emit("disconnect")})}setHttpProvider(e){const n=Vn(e,this.rpc);return typeof n>"u"?void 0:new Ht(new Eo(n))}}export{_c as default};
