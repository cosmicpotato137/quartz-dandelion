import fs from 'fs/promises';
import path from 'path';

// node_modules/@quartz-community/utils/dist/lang.js
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// src/i18n/locales/en-US.ts
var en_US_default = {
  components: {
    graph: {
      title: "Graph View"
    }
  }
};

// src/i18n/locales/en-GB.ts
var en_GB_default = {
  components: {
    graph: {
      title: "Graph View"
    }
  }
};

// src/i18n/locales/ar-SA.ts
var ar_SA_default = {
  components: {
    graph: {
      title: "\u0627\u0644\u062A\u0645\u062B\u064A\u0644 \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A"
    }
  }
};

// src/i18n/locales/ca-ES.ts
var ca_ES_default = {
  components: {
    graph: {
      title: "Vista Gr\xE0fica"
    }
  }
};

// src/i18n/locales/cs-CZ.ts
var cs_CZ_default = {
  components: {
    graph: {
      title: "Graf"
    }
  }
};

// src/i18n/locales/de-DE.ts
var de_DE_default = {
  components: {
    graph: {
      title: "Graphansicht"
    }
  }
};

// src/i18n/locales/es-ES.ts
var es_ES_default = {
  components: {
    graph: {
      title: "Vista Gr\xE1fica"
    }
  }
};

// src/i18n/locales/fa-IR.ts
var fa_IR_default = {
  components: {
    graph: {
      title: "\u0646\u0645\u0627\u06CC \u06AF\u0631\u0627\u0641"
    }
  }
};

// src/i18n/locales/fi-FI.ts
var fi_FI_default = {
  components: {
    graph: {
      title: "Verkkon\xE4kym\xE4"
    }
  }
};

// src/i18n/locales/fr-FR.ts
var fr_FR_default = {
  components: {
    graph: {
      title: "Vue Graphique"
    }
  }
};

// src/i18n/locales/he-IL.ts
var he_IL_default = {
  components: {
    graph: {
      title: "\u05DE\u05D1\u05D8 \u05D2\u05E8\u05E3"
    }
  }
};

// src/i18n/locales/hu-HU.ts
var hu_HU_default = {
  components: {
    graph: {
      title: "Grafikonn\xE9zet"
    }
  }
};

// src/i18n/locales/id-ID.ts
var id_ID_default = {
  components: {
    graph: {
      title: "Tampilan Grafik"
    }
  }
};

// src/i18n/locales/it-IT.ts
var it_IT_default = {
  components: {
    graph: {
      title: "Vista grafico"
    }
  }
};

// src/i18n/locales/ja-JP.ts
var ja_JP_default = {
  components: {
    graph: {
      title: "\u30B0\u30E9\u30D5\u30D3\u30E5\u30FC"
    }
  }
};

// src/i18n/locales/kk-KZ.ts
var kk_KZ_default = {
  components: {
    graph: {
      title: "\u0413\u0440\u0430\u0444 \u043A\u04E9\u0440\u0456\u043D\u0456\u0441\u0456"
    }
  }
};

// src/i18n/locales/ko-KR.ts
var ko_KR_default = {
  components: {
    graph: {
      title: "\uADF8\uB798\uD504 \uBDF0"
    }
  }
};

// src/i18n/locales/lt-LT.ts
var lt_LT_default = {
  components: {
    graph: {
      title: "Grafiko Vaizdas"
    }
  }
};

// src/i18n/locales/nb-NO.ts
var nb_NO_default = {
  components: {
    graph: {
      title: "Graf-visning"
    }
  }
};

// src/i18n/locales/nl-NL.ts
var nl_NL_default = {
  components: {
    graph: {
      title: "Grafiekweergave"
    }
  }
};

// src/i18n/locales/pl-PL.ts
var pl_PL_default = {
  components: {
    graph: {
      title: "Graf"
    }
  }
};

// src/i18n/locales/pt-BR.ts
var pt_BR_default = {
  components: {
    graph: {
      title: "Vis\xE3o de gr\xE1fico"
    }
  }
};

// src/i18n/locales/ro-RO.ts
var ro_RO_default = {
  components: {
    graph: {
      title: "Graf"
    }
  }
};

// src/i18n/locales/ru-RU.ts
var ru_RU_default = {
  components: {
    graph: {
      title: "\u0412\u0438\u0434 \u0433\u0440\u0430\u0444\u0430"
    }
  }
};

// src/i18n/locales/th-TH.ts
var th_TH_default = {
  components: {
    graph: {
      title: "\u0E21\u0E38\u0E21\u0E21\u0E2D\u0E07\u0E01\u0E23\u0E32\u0E1F"
    }
  }
};

// src/i18n/locales/tr-TR.ts
var tr_TR_default = {
  components: {
    graph: {
      title: "Grafik G\xF6r\xFCn\xFCm\xFC"
    }
  }
};

// src/i18n/locales/uk-UA.ts
var uk_UA_default = {
  components: {
    graph: {
      title: "\u0412\u0438\u0433\u043B\u044F\u0434 \u0433\u0440\u0430\u0444\u0430"
    }
  }
};

// src/i18n/locales/vi-VN.ts
var vi_VN_default = {
  components: {
    graph: {
      title: "S\u01A1 \u0111\u1ED3"
    }
  }
};

// src/i18n/locales/zh-CN.ts
var zh_CN_default = {
  components: {
    graph: {
      title: "\u5173\u7CFB\u56FE\u8C31"
    }
  }
};

// src/i18n/locales/zh-TW.ts
var zh_TW_default = {
  components: {
    graph: {
      title: "\u95DC\u4FC2\u5716\u8B5C"
    }
  }
};

// src/i18n/index.ts
var locales = {
  "en-US": en_US_default,
  "en-GB": en_GB_default,
  "ar-SA": ar_SA_default,
  "ca-ES": ca_ES_default,
  "cs-CZ": cs_CZ_default,
  "de-DE": de_DE_default,
  "es-ES": es_ES_default,
  "fa-IR": fa_IR_default,
  "fi-FI": fi_FI_default,
  "fr-FR": fr_FR_default,
  "he-IL": he_IL_default,
  "hu-HU": hu_HU_default,
  "id-ID": id_ID_default,
  "it-IT": it_IT_default,
  "ja-JP": ja_JP_default,
  "kk-KZ": kk_KZ_default,
  "ko-KR": ko_KR_default,
  "lt-LT": lt_LT_default,
  "nb-NO": nb_NO_default,
  "nl-NL": nl_NL_default,
  "pl-PL": pl_PL_default,
  "pt-BR": pt_BR_default,
  "ro-RO": ro_RO_default,
  "ru-RU": ru_RU_default,
  "th-TH": th_TH_default,
  "tr-TR": tr_TR_default,
  "uk-UA": uk_UA_default,
  "vi-VN": vi_VN_default,
  "zh-CN": zh_CN_default,
  "zh-TW": zh_TW_default
};
function i18n(locale) {
  return locales[locale] || en_US_default;
}

// src/components/styles/graph.scss
var graph_default = ".graph-tags-toggle, .graph > .graph-outer > .global-graph-icon {\n  cursor: pointer;\n  background: none;\n  border: none;\n  color: var(--dark);\n  opacity: 0.5;\n  width: 24px;\n  height: 24px;\n  position: absolute;\n  padding: 0.2rem;\n  margin: 0.3rem;\n  top: 0;\n  right: 0;\n  border-radius: 4px;\n  transition: background-color 0.5s ease;\n}\n.graph-tags-toggle:hover, .graph > .graph-outer > .global-graph-icon:hover {\n  background-color: var(--lightgray);\n}\n\n.graph > h3 {\n  font-size: 1rem;\n  margin: 0;\n}\n.graph > .graph-outer {\n  border-radius: 5px;\n  border: 1px solid var(--lightgray);\n  box-sizing: border-box;\n  height: 250px;\n  margin: 0.5em 0;\n  position: relative;\n  overflow: hidden;\n}\n.graph > .graph-outer .graph-tags-toggle {\n  right: calc(24px + 0.3rem);\n}\n.graph > .global-graph-outer {\n  position: fixed;\n  z-index: 9999;\n  left: 0;\n  top: 0;\n  width: 100vw;\n  height: 100%;\n  backdrop-filter: blur(4px);\n  display: none;\n  overflow: hidden;\n}\n.graph > .global-graph-outer.active {\n  display: inline-block;\n}\n.graph > .global-graph-outer > .global-graph-container {\n  border: 1px solid var(--lightgray);\n  background-color: var(--light);\n  border-radius: 5px;\n  box-sizing: border-box;\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  width: min(80vw, 80vh);\n  height: min(80vw, 80vh);\n  max-width: 100vw;\n  max-height: 100vh;\n}\n@media all and (max-width: 800px) {\n  .graph > .global-graph-outer > .global-graph-container {\n    width: min(90vw, 80vh);\n    height: min(90vw, 80vh);\n  }\n}\n\n.graph-container {\n  width: 100%;\n  height: 100%;\n  position: relative;\n}\n\n.graph-tags-toggle > svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.graph-tags-toggle .graph-tags-toggle-slash {\n  display: none;\n}\n.graph-tags-toggle[aria-pressed=true] .graph-tags-toggle-slash {\n  display: inline;\n}";

// src/components/scripts/graph.inline.ts
var graph_inline_default = 'var so=Object.defineProperty;var co=(e,t,r)=>t in e?so(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var bt=(e,t,r)=>co(e,typeof t!="symbol"?t+"":t,r);var Ko=Object.hasOwnProperty;var Fr,j,_r,fo,ye,pr,vr,br,$t,xt,et,Er,Jt,Yt,Kt,po,xr={},yt=[],mo=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Ct=Array.isArray;function be(e,t){for(var r in t)e[r]=t[r];return e}function Zt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function qt(e,t,r,o,i){var u={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++_r,__i:-1,__u:0};return i==null&&j.vnode!=null&&j.vnode(u),u}function Xe(e){return e.children}function gt(e,t){this.props=e,this.context=t}function He(e,t){if(t==null)return e.__?He(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?He(e):null}function Do(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],i=[],u=be({},t);u.__v=t.__v+1,j.vnode&&j.vnode(u),Cr(e.__P,u,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??He(t),!!(32&t.__u),i),u.__v=t.__v,u.__.__k[u.__i]=u,_o(o,u,i),t.__e=t.__=null,u.__e!=r&&gr(u)}}function gr(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),gr(e)}function mr(e){(!e.__d&&(e.__d=!0)&&ye.push(e)&&!At.__r++||pr!=j.debounceRendering)&&((pr=j.debounceRendering)||vr)(At)}function At(){try{for(var e,t=1;ye.length;)ye.length>t&&ye.sort(br),e=ye.shift(),t=ye.length,Do(e)}finally{ye.length=At.__r=0}}function yr(e,t,r,o,i,u,a,l,n,f,p){var g,s,d,D,b,y,R,v=o&&o.__k||yt,S=t.length;for(n=ho(r,t,v,n,S),g=0;g<S;g++)(d=r.__k[g])!=null&&(s=d.__i!=-1&&v[d.__i]||xr,d.__i=g,y=Cr(e,d,s,i,u,a,l,n,f,p),D=d.__e,d.ref&&s.ref!=d.ref&&(s.ref&&Qt(s.ref,null,d),p.push(d.ref,d.__c||D,d)),b==null&&D!=null&&(b=D),(R=!!(4&d.__u))||s.__k===d.__k?(n=Ar(d,n,e,R),R&&s.__e&&(s.__e=null)):typeof d.type=="function"&&y!==void 0?n=y:D&&(n=D.nextSibling),d.__u&=-7);return r.__e=b,n}function ho(e,t,r,o,i){var u,a,l,n,f,p=r.length,g=p,s=0;for(e.__k=new Array(i),u=0;u<i;u++)(a=t[u])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[u]=qt(null,a,null,null,null):Ct(a)?a=e.__k[u]=qt(Xe,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[u]=qt(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[u]=a,n=u+s,a.__=e,a.__b=e.__b+1,l=null,(f=a.__i=Fo(a,r,n,g))!=-1&&(g--,(l=r[f])&&(l.__u|=2)),l==null||l.__v==null?(f==-1&&(i>p?s--:i<p&&s++),typeof a.type!="function"&&(a.__u|=4)):f!=n&&(f==n-1?s--:f==n+1?s++:(f>n?s--:s++,a.__u|=4))):e.__k[u]=null;if(g)for(u=0;u<p;u++)(l=r[u])!=null&&(2&l.__u)==0&&(l.__e==o&&(o=He(l)),Br(l,l));return o}function Ar(e,t,r,o){var i,u;if(typeof e.type=="function"){for(i=e.__k,u=0;i&&u<i.length;u++)i[u]&&(i[u].__=e,t=Ar(i[u],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=He(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Fo(e,t,r,o){var i,u,a,l=e.key,n=e.type,f=t[r],p=f!=null&&(2&f.__u)==0;if(f===null&&l==null||p&&l==f.key&&n==f.type)return r;if(o>(p?1:0)){for(i=r-1,u=r+1;i>=0||u<t.length;)if((f=t[a=i>=0?i--:u++])!=null&&(2&f.__u)==0&&l==f.key&&n==f.type)return a}return-1}function Dr(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||mo.test(t)?r:r+"px"}function Et(e,t,r,o,i){var u,a;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Dr(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Dr(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")u=t!=(t=t.replace(Er,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+u]=r,r?o?r[et]=o[et]:(r[et]=Jt,e.addEventListener(t,u?Kt:Yt,u)):e.removeEventListener(t,u?Kt:Yt,u);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function hr(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[xt]==null)t[xt]=Jt++;else if(t[xt]<r[et])return;return r(j.event?j.event(t):t)}}}function Cr(e,t,r,o,i,u,a,l,n,f){var p,g,s,d,D,b,y,R,v,S,F,m,x,_,C,N,w=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),u=[l=t.__e=r.__e]),(p=j.__b)&&p(t);e:if(typeof w=="function"){g=a.length;try{if(v=t.props,S=w.prototype&&w.prototype.render,F=(p=w.contextType)&&o[p.__c],m=p?F?F.props.value:p.__:o,r.__c?R=(s=t.__c=r.__c).__=s.__E:(S?t.__c=s=new w(v,m):(t.__c=s=new gt(v,m),s.constructor=w,s.render=bo),F&&F.sub(s),s.state||(s.state={}),s.__n=o,d=s.__d=!0,s.__h=[],s._sb=[]),S&&s.__s==null&&(s.__s=s.state),S&&w.getDerivedStateFromProps!=null&&(s.__s==s.state&&(s.__s=be({},s.__s)),be(s.__s,w.getDerivedStateFromProps(v,s.__s))),D=s.props,b=s.state,s.__v=t,d)S&&w.getDerivedStateFromProps==null&&s.componentWillMount!=null&&s.componentWillMount(),S&&s.componentDidMount!=null&&s.__h.push(s.componentDidMount);else{if(S&&w.getDerivedStateFromProps==null&&v!==D&&s.componentWillReceiveProps!=null&&s.componentWillReceiveProps(v,m),t.__v==r.__v||!s.__e&&s.shouldComponentUpdate!=null&&s.shouldComponentUpdate(v,s.__s,m)===!1){t.__v!=r.__v&&(s.props=v,s.state=s.__s,s.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(A){A&&(A.__=t)}),yt.push.apply(s.__h,s._sb),s._sb=[],s.__h.length&&a.push(s);break e}s.componentWillUpdate!=null&&s.componentWillUpdate(v,s.__s,m),S&&s.componentDidUpdate!=null&&s.__h.push(function(){s.componentDidUpdate(D,b,y)})}if(s.context=m,s.props=v,s.__P=e,s.__e=!1,x=j.__r,_=0,S)s.state=s.__s,s.__d=!1,x&&x(t),p=s.render(s.props,s.state,s.context),yt.push.apply(s.__h,s._sb),s._sb=[];else do s.__d=!1,x&&x(t),p=s.render(s.props,s.state,s.context),s.state=s.__s;while(s.__d&&++_<25);s.state=s.__s,s.getChildContext!=null&&(o=be(be({},o),s.getChildContext())),S&&!d&&s.getSnapshotBeforeUpdate!=null&&(y=s.getSnapshotBeforeUpdate(D,b)),C=p!=null&&p.type===Xe&&p.key==null?Tr(p.props.children):p,l=yr(e,Ct(C)?C:[C],t,r,o,i,u,a,l,n,f),s.base=t.__e,t.__u&=-161,s.__h.length&&a.push(s),R&&(s.__E=s.__=null)}catch(A){if(a.length=g,t.__v=null,n||u!=null){if(A.then){for(t.__u|=n?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;u!=null&&(u[u.indexOf(l)]=null),t.__e=l}else if(u!=null)for(N=u.length;N--;)Zt(u[N])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),A.then||Sr(t),j.__e(A,t,r)}}else u==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):l=t.__e=vo(r.__e,t,r,o,i,u,a,n,f);return(p=j.diffed)&&p(t),128&t.__u?void 0:l}function Sr(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Sr))}function _o(e,t,r){for(var o=0;o<r.length;o++)Qt(r[o],r[++o],r[++o]);j.__c&&j.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(u){u.call(i)})}catch(u){j.__e(u,i.__v)}})}function Tr(e){return typeof e!="object"||e==null||e.__b>0?e:Ct(e)?e.map(Tr):e.constructor!==void 0?null:be({},e)}function vo(e,t,r,o,i,u,a,l,n){var f,p,g,s,d,D,b,y=r.props||xr,R=t.props,v=t.type;if(v=="svg"?i="http://www.w3.org/2000/svg":v=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),u!=null){for(f=0;f<u.length;f++)if((d=u[f])&&"setAttribute"in d==!!v&&(v?d.localName==v:d.nodeType==3)){e=d,u[f]=null;break}}if(e==null){if(v==null)return document.createTextNode(R);e=document.createElementNS(i,v,R.is&&R),l&&(j.__m&&j.__m(t,u),l=!1),u=null}if(v==null)y===R||l&&e.data==R||(e.data=R);else{if(u=v=="textarea"&&R.defaultValue!=null?null:u&&Fr.call(e.childNodes),!l&&u!=null)for(y={},f=0;f<e.attributes.length;f++)y[(d=e.attributes[f]).name]=d.value;for(f in y)d=y[f],f=="dangerouslySetInnerHTML"?g=d:f=="children"||f in R||f=="value"&&"defaultValue"in R||f=="checked"&&"defaultChecked"in R||Et(e,f,null,d,i);for(f in R)d=R[f],f=="children"?s=d:f=="dangerouslySetInnerHTML"?p=d:f=="value"?D=d:f=="checked"?b=d:l&&typeof d!="function"||y[f]===d||Et(e,f,d,y[f],i);if(p)l||g&&(p.__html==g.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(g&&(e.innerHTML=""),yr(t.type=="template"?e.content:e,Ct(s)?s:[s],t,r,o,v=="foreignObject"?"http://www.w3.org/1999/xhtml":i,u,a,u?u[0]:r.__k&&He(r,0),l,n),u!=null)for(f=u.length;f--;)Zt(u[f]);l&&v!="textarea"||(f="value",v=="progress"&&D==null?e.removeAttribute("value"):D!=null&&(D!==e[f]||v=="progress"&&!D||v=="option"&&D!=y[f])&&Et(e,f,D,y[f],i),f="checked",b!=null&&b!=e[f]&&Et(e,f,b,y[f],i))}return e}function Qt(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(i){j.__e(i,r)}}function Br(e,t,r){var o,i;if(j.unmount&&j.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Qt(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(u){j.__e(u,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(i=0;i<o.length;i++)o[i]&&Br(o[i],t,r||typeof e.type!="function");r||Zt(e.__e),e.__c=e.__=e.__e=void 0}function bo(e,t,r){return this.constructor(e,r)}Fr=yt.slice,j={__e:function(e,t,r,o){for(var i,u,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((u=i.constructor)&&u.getDerivedStateFromError!=null&&(i.setState(u.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,o||{}),a=i.__d),a)return i.__E=i}catch(l){e=l}throw e}},_r=0,fo=function(e){return e!=null&&e.constructor===void 0},gt.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=be({},this.state),typeof e=="function"&&(e=e(be({},r),this.props)),e&&be(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),mr(this))},gt.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),mr(this))},gt.prototype.render=Xe,ye=[],vr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,br=function(e,t){return e.__v.__b-t.__v.__b},At.__r=0,$t=Math.random().toString(8),xt="__d"+$t,et="__a"+$t,Er=/(PointerCapture)$|Capture$/i,Jt=0,Yt=hr(!1),Kt=hr(!0),po=0;function Ae(e){let t=yo(go(e,"index"),!0);return t.length===0?"/":t}function Rr(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function en(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function tn(e,t){let r=t??en(),o=e.startsWith("/")?e:"/"+e;return r+o}function xo(e,t){return e===t||e.endsWith("/"+t)}function go(e,t){return xo(e,t)&&(e=e.slice(0,-t.length)),e}function yo(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Lr(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function wr(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let i=o[1]??"";return i.length===3&&(i=i.replace(/./g,"$&$&")),[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}return t}function St(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Le(e,t,r,o,i){e[t]=r[0]+(o[0]-r[0])*i,e[t+1]=r[1]+(o[1]-r[1])*i,e[t+2]=r[2]+(o[2]-r[2])*i}function H(e,t,r){return Math.min(r,Math.max(t,e))}function oe(e,t,r){return e+(t-e)*r}function pe(e,t,r){let o=H((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Ao(e,t,r){let o=e.map((p,g)=>g).sort((p,g)=>(t[g]??0)-(t[p]??0)),i=new Array(e.length).fill(0),u=new Array(e.length).fill(0),a=0,l=0,n=0,f=0;for(let p of o){let g=e[p]??0,s=t[p]??0;a>0&&a+g>r&&(l+=n,a=0,n=0),i[p]=a,u[p]=l,a+=g,n=Math.max(n,s),f=Math.max(f,a)}return{x:i,y:u,width:f,height:l+n}}var Tt=4;function kr(e,t,r,o,i,u=2){let a=document.createElement("canvas"),l=a.getContext("2d");if(!l)throw new Error("2D canvas unavailable for graph labels");let n=Math.min(4,Math.max(1,u)*Math.max(o,1));for(;;){let f=t*n;l.font=`${f}px ${r}`;let p=l.measureText("Mg"),g=p.fontBoundingBoxAscent||f*.8,s=p.fontBoundingBoxDescent||f*.25,d=Math.ceil(g+s),D=e.map(R=>Math.ceil(l.measureText(R).width)),b=Ao(D.map(R=>R+2*Tt),D.map(()=>d+2*Tt),i);if((b.width>i||b.height>i)&&n>.25){n*=.75;continue}a.width=H(b.width,1,i),a.height=H(b.height,1,i),l.font=`${f}px ${r}`,l.fillStyle="#fff",l.textBaseline="alphabetic";let y=e.map((R,v)=>{let S=(b.x[v]??0)+Tt,F=(b.y[v]??0)+Tt,m=D[v]??0;return l.fillText(R,S,F+g),{u0:S/a.width,v0:F/a.height,u1:(S+m)/a.width,v1:(F+d)/a.height,w:m/n,h:d/n}});return{canvas:a,rects:y}}}var Bt={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,hoverLinkSlack:14,hoverShift:1,hoverFade:250},Mr={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function nn(e){return(Math.pow(.01,1-H(e,0,1))-.01)/(1-.01)}function Pr(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Ir(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Nr(e,t){return H(Math.log2(e)+1-t,0,1)}function Or(e){let{data:t,externalLinks:r,slug:o,depth:i,removeTags:u,nodeSize:a}=e,l=e.hideTags===!0,n=e.showTags&&!l,f=m=>l&&m!==o&&m.startsWith("tags/"),p=[],g=new Set,s=new Set,d=new Set([...t.keys()].filter(m=>!f(m)));function D(m,x){let _=m+`\n`+x;m===x||g.has(_)||(g.add(_),p.push({source:m,target:x}))}t.forEach((m,x)=>{if(d.has(x)){for(let _ of m.links??[]){let C=Ae(_);d.has(C)&&D(x,C)}if(n)for(let _ of m.tags??[]){if(u.includes(_))continue;let C=Ae("tags/"+_);s.add(C),D(x,C)}}});let b=new Map;for(let m in r){let x=Ae(m);if(d.has(x))for(let _ of r[m]??[])!_||typeof _.url!="string"||(b.has(_.url)||b.set(_.url,_.text||_.url),D(x,_.url))}let y=new Map;for(let m of p)y.set(m.source,(y.get(m.source)??0)+1),y.set(m.target,(y.get(m.target)??0)+1);let R=new Set;if(i>=0){let m=[o],x=new Set([o]);for(let _=0;_<=i&&m.length>0;_++){let C=[];for(let N of m){R.add(N);for(let w of p)w.source===N&&!x.has(w.target)&&(x.add(w.target),C.push(w.target)),w.target===N&&!x.has(w.source)&&(x.add(w.source),C.push(w.source))}m=C}}else d.forEach(m=>R.add(m)),s.forEach(m=>R.add(m)),b.forEach((m,x)=>R.add(x));let v=[],S=new Map;R.forEach(m=>{let x=b.has(m),_=!x&&m.startsWith("tags/"),C=x?b.get(m)??m:_?"#"+m.substring(5):t.get(m)?.title||m,N={id:m,text:C,external:x,tag:_,radius:Ir(y.get(m)??0,a)};v.push(N),S.set(m,N)});let F=[];for(let m of p){let x=S.get(m.source),_=S.get(m.target);x&&_&&F.push({source:x,target:_})}return{nodes:v,links:F,linkKeys:g}}function Wr(e,t,r,o){return e*(1-t*Math.max(r,o))}function Co(e,t){if(t.size===0)return[e];let r=[],o=[];for(let i of e)(t.has(i.id)?r:o).push(i);return[r,o].filter(i=>i.length>0)}function Gr(e,t,r){let o=e.map(u=>t.size===0||t.has(u.source.id)===t.has(u.target.id)),i=new Map;return e.forEach((u,a)=>{o[a]&&(i.set(u.source.id,(i.get(u.source.id)??0)+1),i.set(u.target.id,(i.get(u.target.id)??0)+1))}),e.map((u,a)=>o[a]?r/Math.min(i.get(u.source.id)??1,i.get(u.target.id)??1):0)}function Ur(e){let t=[],r=null,o=Math.random,i=[];function u(){i=(r??[t]).map(l=>{let n=e();return n.initialize?.(l,o),n})}let a=(l=>{for(let n of i)n(l)});return a.initialize=(l,n)=>{t=l,n&&(o=n),u()},a.setGroups=l=>{r=l,u()},a}function So(e){let t=[],r=new Set,o=null,i=(u=>{let a=e*u;for(let l of t){let n=o!==null&&r.has(l.id)?o:null;l.vx=(l.vx??0)+((n?n[0]:0)-(l.x??0))*a,l.vy=(l.vy??0)+((n?n[1]:0)-(l.y??0))*a}});return i.initialize=u=>{t=u},i.setFocus=(u,a)=>{r=u,o=u.size>0&&a&&Number.isFinite(a[0])&&Number.isFinite(a[1])?a:null},i}function rn(e,t,r){return e>t?r>0?1-pe(t,t+r,e):0:1}function To(){let e=[],t=new Set,r=1,o=1,i=(u=>{if(!(r===1&&o===1))for(let a of e){let l=t.has(a.id)?r:o;a.vx=(a.vx??0)*l,a.vy=(a.vy??0)*l}});return i.initialize=u=>{e=u},i.setFactors=(u,a,l)=>{t=u,r=H(a,0,1),o=H(l,0,1)},i}function Bo(e=.25){let t=[],r=new Set,o=null,i=[0,0],u=l=>{if(i[0]=0,i[1]=0,!o||l.fx!=null||!r.has(l.id))return i;let n=l.x??0,f=l.y??0;return i[0]=H(n,o[0],o[2])-n,i[1]=H(f,o[1],o[3])-f,i},a=(l=>{if(o)for(let n of t){let[f,p]=u(n);f!==0&&(n.vx=(n.vx??0)+f*e),p!==0&&(n.vy=(n.vy??0)+p*e)}});return a.initialize=l=>{t=l},a.setBounds=(l,n)=>{r=l,o=l.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},a.outside=(l=0)=>{if(!o)return!1;for(let n of t){let[f,p]=u(n);if(Math.abs(f)>l||Math.abs(p)>l)return!0}return!1},a}function Hr(e,t,r){let o=Gr(t.links,new Set,r.linkStrength),i=e.forceLink(t.links).distance(r.linkDistance).strength((D,b)=>o[b]),u=Ur(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),a=So(r.centreStrength),l=new Set,n=Ur(()=>e.forceCollide(D=>Math.max(60,D.radius)).strength(.5)),f=To(),p=Bo(),g=null,s=new Set,d=e.forceSimulation(t.nodes).force("charge",u).force("centre",a).force("link",i).force("collide",n).force("settle",f).force("bounds",p);return d.isolate=(D,b=!0)=>{l=D,a.setFocus(l,null),f.setFactors(l,1,1),p.setBounds(l,g);let y=b?D:new Set;if(y.size===s.size&&[...y].every(v=>s.has(v)))return;s=y;let R=Co(t.nodes,s);u.setGroups(R),n.setGroups(R),o=Gr(t.links,s,r.linkStrength),i.strength((v,S)=>o[S])},d.focusCentre=D=>{a.setFocus(l,D)},d.settle=(D,b)=>{f.setFactors(l,D,b)},d.focusBounds=D=>{g=D,p.setBounds(l,g)},d.focusOutOfBounds=(D=0)=>p.outside(D),d}function on(e){return Math.min(e.margin,e.width/2,e.height/2)}function zr(e,t,r){let o=on(e);return[H(t,o,e.width-o),H(r,o,e.height-o)]}function Vr(e,t,r){let o=on(e),i=1/0;return t>1e-9?i=Math.min(i,(e.width-o-e.cx)/t):t<-1e-9&&(i=Math.min(i,(e.cx-o)/-t)),r>1e-9?i=Math.min(i,(e.height-o-e.cy)/r):r<-1e-9&&(i=Math.min(i,(e.cy-o)/-r)),Math.max(i,1e-6)}function jr(e,t){return Math.max(e==="focus"?.05:1,t)}function $r(e){return jr(e.mode,e.magnification)}var un={m:1,a:0};function qr(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(un.m=jr(e.mode,t.magnification),un.a=Math.min(1,t.amount),un)}function Rt(e,t){return e*t/((e-1)*t+1)}function Xr(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Yr(e,t,r,o={x:0,y:0,scale:1}){let i=$r(e),u=qr(e),a=t-e.cx,l=r-e.cy,n=Math.hypot(a,l);if(n<1e-9){let D=b=>b<1?1/b:b;return o.x=e.cx,o.y=e.cy,o.scale=u?oe(D(i),D(u.m),u.a):D(i),o}let f=a/n,p=l/n,g=Vr(e,f,p),s=n/g,d;if(e.mode==="focus"){if(s=Math.min(s,1),d=Rt(i,s),o.scale=Xr(i,s,d),u){let D=Rt(u.m,s);d=oe(d,D,u.a),o.scale=oe(o.scale,Xr(u.m,s,D),u.a)}}else{d=Math.tanh(i*s);let D=i*(1-d*d);o.scale=Math.sqrt(D*(d/s))}return o.x=e.cx+f*d*g,o.y=e.cy+p*d*g,o}function Kr(e,t,r){let o=$r(e),i=t-e.cx,u=r-e.cy,a=Math.hypot(i,u);if(a<1e-9)return[e.cx,e.cy];let l=i/a,n=u/a,f=Vr(e,l,n),p,g=qr(e);if(g){let s=Math.min(a/f,1),d=0,D=1;for(let b=0;b<40;b++){let y=(d+D)/2;oe(Rt(o,y),Rt(g.m,y),g.a)<s?d=y:D=y}p=(d+D)/2}else if(e.mode==="focus"){let s=Math.min(a/f,1);p=s/(o-(o-1)*s)}else{let s=Math.min(a/f,.999999999);p=Math.atanh(s)/o}return[e.cx+l*p*f,e.cy+n*p*f]}function Jr(e,t){return!(e>1+1e-9)||!(t>0)?1:H((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Zr(e,t){let r=on(e),o=H(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function Qr(e,t){return t>0?pe(2/3*t,t,e):1}function Lt(e,t,r,o,i,u){let a=Math.max(r-e,0,e-i),l=Math.max(o-t,0,t-u);return Math.hypot(a,l)}function eu(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Ro=.7;function tu(e,t){return t>0?1-pe(Ro*t,t,e):1}function nu(e){return Math.min(16,.25*e)}var ze=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var ru=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${ze}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,uu=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,ou=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function iu(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${au}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n  // A wall is a thin, darker film between two cells.\n  col *= 1.0 - 0.25 * film * fill;\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Ee=2048,au=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Ee}, i / ${Ee}), 0);\n}`,lu=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${ze}\n${au}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,su=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,cu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${ze}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,fu=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,du=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${ze}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,pu=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,mu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${ze}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,Du=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,hu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${ze}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Fu=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Ce=class{constructor(t,r=64){bt(this,"stride",t);bt(this,"data");bt(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},ln=13,sn=4,cn=8,fn=9,dn=12,pn=9,xu=0,gu=1,Fe=.001,Lo=.8,wo=5,ko=10,Mo=.15,mn=24,Po=0,_u=1,vu=2,Io=3;function an(){return{glow:0,field:new Ce(ln),cells:new Ce(sn),lines:new Ce(cn),arrows:new Ce(fn),nodes:new Ce(dn)}}function Dn(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[an(),an(),an()],labels:new Ce(pn)}}function wt(e){return Math.sqrt(Math.min(e,2))}var No={hideScale:0,labelRadius:0};function yu(e,t,r,o=No){let i=wt(t.k);for(let u of e){let a=u.screen;Yr(r,(u.sim.x??0)*t.k+t.x,(u.sim.y??0)*t.k+t.y,a),a.visibility=Qr(a.scale,o.hideScale),a.scale*=i,a.labelRange=tu(Math.hypot(a.x-r.cx,a.y-r.cy),o.labelRadius)}}function hn(e){return e<=1?e:Math.sqrt(e)}function Au(e,t,r,o,i=new Map){if(i.clear(),!(o>0))return i;for(let u of e){if(u.screen.visibility<=Fe)continue;let a=Math.hypot(u.screen.x-t,u.screen.y-r)-Se(u);a>=o||i.set(u.sim.id,1-pe(0,o,a))}return i}function Cu(e,t,r){let o=new Set;for(let i of t)i.active=r!==null&&(i.source.sim.id===r||i.target.sim.id===r),i.active&&(o.add(i.source.sim.id),o.add(i.target.sim.id));r!==null&&o.add(r);for(let i of e)i.active=o.has(i.sim.id);return o}function Su(e,t,r){let o=!1,i=u=>{let a=u.active?1:0,l=tt(u.highlight??0,a,r);u.highlight=l,l!==a&&(o=!0)};for(let u of e)i(u);for(let u of t)i(u);return o}function tt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Ve(e){return e.highlight===void 0?e.active?1:0:pe(0,1,e.highlight)}function Go(e,t){let r=1-H(t,0,1);return e?[0,r,1]:[r<1-Fe?1:0,r,0]}function Se(e){return e.sim.radius*e.screen.scale}function Fn(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Se(e)+4}function Tu(e,t,r,o=()=>!0){let i=null,u=1/0;for(let a of e){if(!o(a)||!Fn(a,t,r))continue;let l=Math.hypot(t-a.screen.x,r-a.screen.y);l<u&&(i=a,u=l)}return i}function _n(e,t,r,o=null){return o&&Fn(o,t,r)?o:Tu(e,t,r)}function Uo(e,t,r,o,i,u){let a=i-r,l=u-o,n=a*a+l*l,f=n>0?H(((e-r)*a+(t-o)*l)/n,0,1):0;return Math.hypot(e-(r+f*a),t-(o+f*l))}function Oo(e,t,r){let o=1/0;for(let i of e){if(!i.active)continue;let u=i.source.screen,a=i.target.screen;u.visibility<.5&&a.visibility<.5||(o=Math.min(o,Uo(t,r,u.x,u.y,a.x,a.y)))}return o}function Bu(e,t,r,o,i,u){return!i||!(u>0)||Fn(i,r,o)||!(Oo(t,r,o)<=u)?_n(e,r,o,i):Tu(e,r,o,a=>a.active&&a!==i)??i}function Ru(e,t=Dn()){let{nodes:r,links:o,hoveredId:i,options:u,palette:a}=e,l=H(e.hoverAmount??(i!==null?1:0),0,1),n=F=>t.layers[F.active?vu:_u],f=(F,m)=>{let x=Go(F.active,Ve(F));for(let _=0;_<Io;_++){let C=x[_];C>Fe&&m(t.layers[_],C)}};t.labelColor=a.dark;let p=e.labelClip;t.labelClip=p&&p.radius>0?[p.x,p.y,p.radius]:[0,0,0];for(let F of t.layers)F.field.reset(),F.cells.reset(),F.lines.reset(),F.arrows.reset(),F.nodes.reset();t.labels.reset();let g=Lo*l,s=F=>u.focusOnHover?g*(1-Ve(F)):0,d=St(a.lightgray,a.light,g),D=St(a.gray,a.light,g),b=(F,m,x)=>Le(F,m,d,a.gray,Ve(x)),y=(F,m,x)=>Le(F,m,D,a.gray,Ve(x)),R=()=>{if(t.lineHalfWidth=u.linkThickness/2,u.linkThickness>0)for(let F of o){if(!F.drawLine)continue;let m=Math.min(F.source.screen.visibility,F.target.screen.visibility);if(m<=Fe)continue;let x=n(F).lines,_=x.alloc(),C=x.data;C[_]=F.source.screen.x,C[_+1]=F.source.screen.y,C[_+2]=F.target.screen.x,C[_+3]=F.target.screen.y,b(C,_+4,F),C[_+7]=m}};if(u.organic){let F=u.organicStyle==="cells"?"cells":"goo";t.membrane={style:F,blend:wo*u.organicBlend,edgeWidth:Math.max(u.linkThickness,.5)/2},t.layers[Po].glow=0,t.layers[_u].glow=u.organicGlow,t.layers[vu].glow=0}else t.membrane=null;if(t.membrane){let F=t.membrane.style==="cells",m=F?Math.max(0,u.cellSize??ko):0,x=St(a.lightgray,a.gray,.3);t.lineHalfWidth=0;for(let _ of r){let C=_.screen.visibility;if(C<=Fe)continue;let N=s(_),w=Se(_)+m;f(_,(A,L)=>{let E=A.field.alloc(),k=A.field.data;if(k[E]=0,k[E+1]=_.screen.x,k[E+2]=_.screen.y,k[E+3]=_.screen.x,k[E+4]=_.screen.y,k[E+5]=w,k[E+6]=w,k[E+10]=C,k[E+11]=C,k[E+12]=L,!F){Le(k,E+7,_.stroke,a.light,N);return}Le(k,E+7,d,x,Ve(_));for(let P=0;P<3;P++){let se=_.stroke[P]+(a.light[P]-_.stroke[P])*N;k[E+7+P]=k[E+7+P]+(se-k[E+7+P])*Mo}let M=A.cells.alloc(),W=A.cells.data;W[M]=_.screen.x,W[M+1]=_.screen.y,W[M+2]=w*C,W[M+3]=0})}for(let _ of o){if(!_.drawLine)continue;let C=_.source,N=_.target;C.screen.visibility<=Fe&&N.screen.visibility<=Fe||f(_,({field:w},A)=>{let L=w.alloc(),E=w.data;E[L]=1,E[L+1]=C.screen.x,E[L+2]=C.screen.y,E[L+3]=N.screen.x,E[L+4]=N.screen.y,E[L+5]=Se(C)*.55,E[L+6]=Se(N)*.55,b(E,L+7,_),E[L+10]=C.screen.visibility,E[L+11]=N.screen.visibility,E[L+12]=A})}}else R();if(u.arrows){let F=2*Math.sqrt(u.linkThickness);for(let m of o){let x=m.source.screen,_=m.target.screen,C=Math.min(x.visibility,_.visibility);if(C<=Fe)continue;let N=_.x-x.x,w=_.y-x.y,A=Math.hypot(N,w),L=Se(m.target)+1;if(!(A>L+4*F))continue;let E=N/A,k=w/A,M=n(m).arrows,W=M.alloc(),P=M.data;P[W]=_.x-E*L,P[W+1]=_.y-k*L,P[W+2]=E,P[W+3]=k,P[W+4]=F,y(P,W+5,m),P[W+8]=C}}let v=i===null?void 0:r.find(F=>F.sim.id===i);for(let F of r)F!==v&&bu(n(F).nodes,F,s(F),a.light);v&&bu(n(v).nodes,v,s(v),a.light);let S=H(e.labelOpacity??1,0,1);if(S<=Fe)return t;for(let F of r)F!==v&&Eu(t,F,u,l,S,e.bounds);return v&&Eu(t,v,u,l,S,e.bounds),t}function bu(e,t,r,o){let i=t.screen.visibility;if(i<=Fe)return;let u=Se(t),a=e.alloc(),l=e.data;l[a]=t.screen.x,l[a+1]=t.screen.y,l[a+2]=u,l[a+3]=t.shape,Le(l,a+4,t.fill,o,r),Le(l,a+7,t.stroke,o,r),l[a+10]=u*t.strokeFactor,l[a+11]=i}function Eu(e,t,r,o,i,u){let a=Ve(t),l=hn(t.screen.scale),n=a<1&&o<1?Nr(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,f=t.screen.labelRange*i*oe(n,1,a);if(f<=Fe)return;let p=a>0?oe(l,Math.max(l,1),a):l;Wo(e,t,p,f,u)}function Wo(e,t,r,o,i){let u=t.label;if(!u||u.w<=0)return;let a=u.w*r,l=u.h*r,n=Se(t),f=t.screen.x-a/2,p=t.screen.y+n+5*r;if(i){let y=i.padding;f=H(f,y,Math.max(y,i.width-y-a)),p+l>i.height-y&&(p=t.screen.y-n-5*r-l),p=Math.max(p,y)}let[g,s,d]=e.labelClip;if(d>0&&Lt(g,s,f,p,f+a,p+l)>=d)return;let D=e.labels.alloc(),b=e.labels.data;b[D]=f,b[D+1]=p,b[D+2]=a,b[D+3]=l,b[D+4]=u.u0,b[D+5]=u.v0,b[D+6]=u.u1,b[D+7]=u.v1,b[D+8]=o}var Xo=new Uint32Array(4),zo=new Float32Array([1]),Lu=["u_size"];function wu(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");for(let[i,u]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let a=e.createShader(i);if(!a)throw new Error("could not create a WebGL shader");if(e.shaderSource(a,u),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(a));e.attachShader(o,a),e.deleteShader(a)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(o));return o}function ku(e,t,r){let o={};for(let i of r)o[i]=e.getUniformLocation(t,i);return o}function Mu(e,t,r,o){let i=[];function u(S){let F=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,F),e.bufferData(e.ARRAY_BUFFER,new Float32Array(S),e.STATIC_DRAW),i.push(F),F}let a=u([-1,-1,1,-1,-1,1,1,1]),l=u([0,0,1,0,0,1,1,1]),n=u([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function f(S,F,m,x,_,C){let N=wu(e,S,F),w=e.createVertexArray();e.bindVertexArray(w),e.bindBuffer(e.ARRAY_BUFFER,m),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let A=e.createBuffer();i.push(A),e.bindBuffer(e.ARRAY_BUFFER,A);for(let[L,E,k]of _)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,E,e.FLOAT,!1,x*4,k*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:N,vao:w,instances:A,u:ku(e,N,[...Lu,...C])}}let p=f(cu,fu,a,cn,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),g=f(du,pu,n,fn,[[1,4,0],[2,1,4],[3,4,5]],[]),s=f(mu,Du,a,dn,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),d=f(hu,Fu,l,pn,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),D=e.createTexture();e.bindTexture(e.TEXTURE_2D,D),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);function b(S){let F=e.createTexture();return e.bindTexture(e.TEXTURE_2D,F),e.texStorage2D(e.TEXTURE_2D,1,S,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),F}function y(S,F,m){let x=wu(e,S,F);return{program:x,vao:e.createVertexArray(),u:ku(e,x,m)}}function R(){let S=[b(e.R32UI),b(e.R32UI)],F=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,F),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let m=!0,x=S.map(C=>{let N=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,N),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,C,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,F),m&&(m=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),N});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!m){for(let C of x)e.deleteFramebuffer(C);for(let C of S)e.deleteTexture(C);return e.deleteRenderbuffer(F),null}let _=y(lu,su,[...Lu,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return e.bindVertexArray(_.vao),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),{pass:_,ids:S,fbos:x,depth:F,data:[]}}let v=null;if(o&&e.getExtension("EXT_color_buffer_float")){let S=b(e.RGBA16F),F=b(e.R16F),m=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,m),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,S,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,F,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let x=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),x){let _=f(ru,uu,a,ln,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),C=o==="cells"?R():null,N=["u_field","u_opacity","u_blend","u_dpr","u_glow"];C&&N.push("u_cells","u_first","u_second","u_size","u_wall","u_reach");let w=y(ou,iu(!!C),N);v={field:_,fbo:m,texture:S,opacity:F,composite:w,cells:C}}else e.deleteFramebuffer(m),e.deleteTexture(S),e.deleteTexture(F)}return{buffers:i,membrane:v,line:p,arrow:g,node:s,label:d,atlas:D}}function Vo(e,t){for(let u of t.buffers)e.deleteBuffer(u);let r=t.membrane,o=[t.line,t.arrow,t.node,t.label];r&&o.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let u of o)e.deleteProgram(u.program),e.deleteVertexArray(u.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let i=r?.cells;if(i){for(let u of i.fbos)e.deleteFramebuffer(u);for(let u of i.ids)e.deleteTexture(u);for(let u of i.data)u&&e.deleteTexture(u.texture);e.deleteRenderbuffer(i.depth)}e.deleteTexture(t.atlas)}function Pu(e,t,r,o,i="goo"){let u=Math.max(1,Math.round(t*o)),a=Math.max(1,Math.round(r*o));e.width=u,e.height=a,e.style.width=t+"px",e.style.height=r+"px";let l=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!l)return null;let n=l,f=Mu(n,u,a,i),p=null,g=!1;function s(){!f||!p||(n.bindTexture(n.TEXTURE_2D,f.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,p),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE))}function d(v){v.preventDefault(),f=null}function D(){if(!g)try{f=Mu(n,u,a,i),s(),R.onRestored?.()}catch(v){console.error("[Graph] Could not restore WebGL:",v)}}e.addEventListener("webglcontextlost",d),e.addEventListener("webglcontextrestored",D);function b(v,S){n.bindBuffer(n.ARRAY_BUFFER,v.instances),n.bufferData(n.ARRAY_BUFFER,S.view(),n.DYNAMIC_DRAW)}function y(v){n.useProgram(v.program),n.uniform2f(v.u.u_size??null,t,r)}let R={get organicSupported(){return!!f?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(v){p=v,s()},render(v){if(g||!f||n.isContextLost())return;let S=f,F=1/o;n.viewport(0,0,u,a),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let m=v.membrane,x=Math.max(m?.blend??0,.001);function _(A,L,E){let k=Math.max(1,Math.ceil(E.count/Ee)),M=A.data[L];(!M||M.rows<k)&&(M&&n.deleteTexture(M.texture),M={texture:n.createTexture(),rows:Math.max(k,2*(M?.rows??0))},A.data[L]=M,n.bindTexture(n.TEXTURE_2D,M.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Ee,M.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,M.texture);let W=Math.floor(E.count/Ee),P=E.count-W*Ee;if(W>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,W,n.RGBA,n.FLOAT,E.data,0),P>0){let se=W*Ee*sn;n.texSubImage2D(n.TEXTURE_2D,0,0,W,P,1,n.RGBA,n.FLOAT,E.data,se)}return M.texture}function C(A,L,E){let k=_(A,E,L.cells),M=A.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),y(M),n.uniform1i(M.u.u_cells??null,2),n.uniform1i(M.u.u_first??null,3),n.uniform1f(M.u.u_reach??null,mn),n.uniform1f(M.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,k),n.bindVertexArray(M.vao);for(let W of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,A.fbos[W]),n.clearBufferuiv(n.COLOR,0,Xo),n.clearBufferfv(n.DEPTH,0,zo),L.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,A.ids[W===0?1:0]),n.uniform1f(M.u.u_skipFirst??null,W),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,L.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),k}function N(A,L,E){if(!m)return;n.bindFramebuffer(n.FRAMEBUFFER,A.fbo),n.clear(n.COLOR_BUFFER_BIT);let k=A.field;b(k,L.field),y(k),n.uniform1f(k.u.u_pad??null,7*x+2),n.uniform1f(k.u.u_blend??null,x),n.uniform1f(k.u.u_edge??null,m.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(k.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,L.field.count);let M=A.cells,W=M?C(M,L,E):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let P=A.composite;n.useProgram(P.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,A.texture),n.uniform1i(P.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,A.opacity),n.uniform1i(P.u.u_opacity??null,1),n.uniform1f(P.u.u_blend??null,x),n.uniform1f(P.u.u_dpr??null,o),n.uniform1f(P.u.u_glow??null,L.glow),M&&W&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,W),n.uniform1i(P.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,M.ids[0]),n.uniform1i(P.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,M.ids[1]),n.uniform1i(P.u.u_second??null,4),n.uniform2f(P.u.u_size??null,t,r),n.uniform1f(P.u.u_wall??null,m.edgeWidth),n.uniform1f(P.u.u_reach??null,mn)),n.bindVertexArray(P.vao),n.drawArrays(n.TRIANGLES,0,3)}function w(A,L){if(A.field.count>0&&S.membrane&&N(S.membrane,A,L),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),A.lines.count>0){let E=S.line;b(E,A.lines),y(E),n.uniform1f(E.u.u_halfWidth??null,v.lineHalfWidth),n.uniform1f(E.u.u_aa??null,F),n.bindVertexArray(E.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,A.lines.count)}if(A.arrows.count>0){let E=S.arrow;b(E,A.arrows),y(E),n.bindVertexArray(E.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,A.arrows.count)}if(A.nodes.count>0){let E=S.node;b(E,A.nodes),y(E),n.uniform1f(E.u.u_aa??null,F),n.bindVertexArray(E.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,A.nodes.count)}}if(v.layers.forEach(w),v.labels.count>0&&p){let A=S.label;b(A,v.labels),y(A),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,S.atlas),n.uniform1i(A.u.u_atlas??null,0);let L=v.labelColor;n.uniform3f(A.u.u_color??null,L[0],L[1],L[2]);let E=v.labelClip;n.uniform4f(A.u.u_clip??null,E[0],E[1],E[2],nu(E[2])),n.bindVertexArray(A.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,v.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){g||(g=!0,e.removeEventListener("webglcontextlost",d),e.removeEventListener("webglcontextrestored",D),f&&!n.isContextLost()&&Vo(n,f),f=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return R}(function(){var e=.0078125,t=8,r=.01,o=.1,i=1.8,u=1,a=.5,l=.5;function n(d,D){return typeof d=="number"&&isFinite(d)?d:D}function f(){var d=Rr(),D=en();return D&&d.startsWith(D.replace(/^\\//,""))&&(d=d.slice(D.replace(/^\\//,"").length),d.startsWith("/")&&(d=d.slice(1))),d}function p(d){var D=document.querySelector(\'script[src="\'+d+\'"]\');return D?Promise.resolve():new Promise(function(b,y){var R=document.createElement("script");R.src=d,R.crossOrigin="anonymous",R.onload=b,R.onerror=y,document.head.appendChild(R)})}function g(d,D){d.textContent=D,d.style.display="flex",d.style.alignItems="center",d.style.justifyContent="center",d.style.color="var(--gray)",d.style.fontSize="0.9rem"}p("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){s()}).catch(function(d){console.error("[Graph] Failed to load libraries:",d);for(var D=document.querySelectorAll(".graph-container"),b=0;b<D.length;b++)g(D[b],"Graph could not load. Check your network connection.")});function s(){var d=window.d3;if(!d){console.error("[Graph] Libraries not loaded");return}var D="graph-visited",b="graph-hide-tags",y=!1;try{y=localStorage.getItem(b)==="true"}catch{}function R(B){y=B;try{localStorage.setItem(b,B?"true":"false")}catch{}}function v(){bn(),$e()&&Mt()}var S=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function F(B,z){var I=document.createElement("button");I.type="button",I.className="graph-tags-toggle",I.innerHTML=S,I.setAttribute("aria-pressed",z?"true":"false"),I.setAttribute("aria-label","Hide tags"),I.title=z?"Show tags":"Hide tags",I.addEventListener("click",function(){R(!y),v()}),B.appendChild(I)}var m=null;function x(){return m||(m=fetch(tn("static/graphExternalLinks.json")).then(function(B){return B.ok?B.json():{}}).catch(function(B){return console.warn("[Graph] Could not load external links:",B),{}})),m}function _(){return new Set(JSON.parse(localStorage.getItem(D)||"[]"))}function C(B){var z=_();z.add(B),localStorage.setItem(D,JSON.stringify(Array.from(z)))}function N(B,z){if(!B)return z;var I=document.createElement("div");I.style.color=B,I.style.position="absolute",I.style.visibility="hidden",document.body.appendChild(I);var U=getComputedStyle(I).color;return I.remove(),U||z}function w(B){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(B).catch(function(){}),new Promise(function(z){setTimeout(z,1500)})])}async function A(B,z,I){var U=Ae(z);U===""&&(U="index");var we=_();Lr(B);function _e(){return I!==void 0&&I!==k}if(_e())return function(){};var ne=JSON.parse(B.dataset.cfg||"{}"),ie=ne.display||{},Nu=ne.forces||{},Gu=ne.drag,Pt=ne.hover!==!1,En=n(ne.scale,1),Uu=n(ne.fontSize,.6),Ou=!!ne.focusOnHover;function J(c,h=-1/0,T=1/0){return H(n(ie[c],Bt[c]),h,T)}function xn(c){return typeof ie[c]=="boolean"?ie[c]:Bt[c]}function Te(c){return n(Nu[c],Mr[c])}var qe={organic:xn("organic"),organicStyle:ie.organicStyle==="goo"||ie.organicStyle==="cells"?ie.organicStyle:Bt.organicStyle,cellSize:J("cellSize",0,60),organicBlend:J("organicBlend",.05,10),organicGlow:J("organicGlow",0,1),linkThickness:J("linkThickness",0),arrows:xn("arrows"),textFadeThreshold:J("textFadeThreshold"),focusOnHover:Ou},gn=getComputedStyle(document.documentElement),yn=gn.getPropertyValue("--bodyFont").trim()||"sans-serif",An=Uu*15,Wu=w(An+"px "+yn),Hu=ne.showExternalLinks!==!1?x():Promise.resolve({}),It;try{var Cn=await fetchData;It=new Map;for(var Sn in Cn)It.set(Ae(Sn),Cn[Sn])}catch(c){return console.error("[Graph] Error loading data:",c),function(){}}var Tn=!!ne.showTags&&ne.tagToggle!==!1,Bn=Tn&&y,Xu=await Hu||{};if(_e())return function(){};var me=Or({data:It,externalLinks:Xu,slug:U,depth:ne.depth,showTags:!!ne.showTags,hideTags:Bn,removeTags:ne.removeTags||[],nodeSize:J("nodeSize",0)}),Be=me.nodes,it=Math.max(0,Te("linkDistance")),K=Hr(d,me,{centreStrength:nn(Te("centreForce")),chargeStrength:Pr(Te("repelForce")),linkStrength:nn(Te("linkForce")),linkDistance:it}),zu=K.force("link");K.stop();function ke(c,h){return wr(N(gn.getPropertyValue(c).trim(),h))}var Vu=ke("--secondary","#c792ea"),ju=ke("--tertiary","#82aaff"),Nt={gray:ke("--gray","#6c6c6c"),lightgray:ke("--lightgray","#d4d4d4"),dark:ke("--dark","#1a1a1a"),light:ke("--light","#f5f5f5")};if(await Wu,_e())return K.stop(),function(){};var re=B.offsetWidth,ue=B.offsetHeight||250,Rn=window.devicePixelRatio||1,$=document.createElement("canvas");$.style.display="block",$.style.touchAction="none",B.appendChild($);var xe=null;try{xe=Pu($,re,ue,Rn,qe.organic?qe.organicStyle:null)}catch(c){console.error("[Graph] Could not set up WebGL2:",c)}if(!xe)return K.stop(),$.remove(),g(B,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};qe.organic=qe.organic&&xe.organicSupported,Tn&&F(B,Bn);var ce=ie.lens==="focus"||ie.lens==="scroll"?ie.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Me=J("lensMagnification",1,16),Ln=J("lensReach",0),wn=J("lensPull",0,.9),kn=Ln>0?1-wn:1,$u=J("lensTransition",0),qu=J("hoverLinkSlack",0),Mn=J("hoverShift",0,4),Pn=J("hoverFade",0),Yu=Math.max(0,Te("hoverRestHold")),Ku=Math.max(0,Te("hoverFocusHold")),In=Math.max(0,Te("hoverSettleFade")),Nn=J("lensLinkPull",0,.9),Ju=J("lensLinkPullRadius",0),Zu=Math.min(.9,Nn*i),Gn=J("lensInset",0,Math.min(re,ue)/3),Un={hideScale:J("lensHideScale",0,1),labelRadius:J("lensLabelRadius",0)},Qu=1-J("lensSmoothing",0,.95),eo=Jr(Me,u),to=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Pe=!1,at=0,On=kr(Be.map(function(c){return c.text}),An,yn,Rn,xe.maxTextureSize,hn(Me*wt(2)));xe.setLabelAtlas(On.canvas);for(var De=[],lt=new Map,Ye=null,st=0;st<Be.length;st++){var he=Be[st],Wn=he.id===U||he.external?Vu:we.has(he.id)||he.tag?ju:Nt.gray,Hn=he.tag||he.external,Xn={sim:he,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:he.external?gu:xu,fill:Hn?Nt.light:Wn,stroke:Wn,strokeFactor:Hn?.25:0,label:On.rects[st],active:!1,highlight:0};De.push(Xn),lt.set(he.id,Xn),he.id===U&&(Ye=he)}for(var Gt=0,Ut=0;Ut<Be.length;Ut++)Gt=Math.max(Gt,Be[Ut].radius);var ct=me.links.map(function(c){var h=me.linkKeys.has(c.target.id+`\n`+c.source.id);return{source:lt.get(c.source.id),target:lt.get(c.target.id),drawLine:!(h&&c.source.id.localeCompare(c.target.id)<0),active:!1,highlight:0}}),q={mode:ce,width:re,height:ue,margin:Gn,cx:re/2,cy:ue/2,magnification:ce==="focus"?1:Me,mix:ce==="focus"?{magnification:Me,amount:0}:null},Ke=[re/2,ue/2],ge=1,Je=ce==="focus"?0:1,Ie=Je,Ze=new Map,Qe=me.links.map(function(){return it}),Ot=Qe.slice(),Ne=!0,zn=!0,X={k:1,x:re/2,y:ue/2},ft=!0,Re=null,ae=[0,0];function Vn(){for(var c={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},h=0;h<Be.length;h++){var T=Be[h];T.x<c.minX&&(c.minX=T.x),T.x>c.maxX&&(c.maxX=T.x),T.y<c.minY&&(c.minY=T.y),T.y>c.maxY&&(c.maxY=T.y)}return c}function Wt(){if(Ye&&isFinite(Ye.x))return[Ye.x,Ye.y];var c=Vn();return isFinite(c.minX)?[(c.minX+c.maxX)/2,(c.minY+c.maxY)/2]:[0,0]}function jn(c,h){var T=2*(Gn+Math.min(h,Math.min(re,ue)/8)),G=Math.max(re-T,1)/Math.max(c.maxX-c.minX,1),V=Math.max(ue-T,1)/Math.max(c.maxY-c.minY,1);return H(Math.min(G,V,1)*En,e,t)}var Ge=null;function $n(){return Ge||(Ge=no()),Ge}function no(){var c=Vn();if(!isFinite(c.minX))return{k:1,x:re/2,y:ue/2};if(ce==="focus"){var h=jn(c,0);return h=jn(c,Gt*wt(h)),{k:h,x:re/2-h*(c.minX+c.maxX)/2,y:ue/2-h*(c.minY+c.maxY)/2}}for(var T=0,G=0;G<me.links.length;G++){var V=me.links[G];T+=Math.hypot(V.target.x-V.source.x,V.target.y-V.source.y)}var te=me.links.length>0?T/me.links.length:100,Y=H(.25*Math.min(re,ue)/(Me*Math.max(te,1))*En,e,t),Z=Re||Wt();return{k:Y,x:re/2-Y*Z[0],y:ue/2-Y*Z[1]}}function ro(c){var h=ft?1:1-Math.pow(1-Qu,c/16.666666666666668),T=ft?1:c/$u,G=!1;if(ft)X=$n(),G=!0;else if(!(ee||Q!==null)){var V=.15,te=$n(),Y=oe(X.k,te.k,V),Z,fe;if(ce==="scroll"){var de=Re||Wt();Z=re/2-Y*de[0],fe=ue/2-Y*de[1]}else Z=oe(X.x,te.x,V),fe=oe(X.y,te.y,V);G=Math.abs(Y-X.k)>X.k*1e-4||Math.abs(Z-X.x)>.01||Math.abs(fe-X.y)>.01,X={k:Y,x:Z,y:fe}}if(ce==="focus"){var ir=zr(q,Ke[0],Ke[1]),ar=ee?1:h,lr=oe(q.cx,ir[0],ar),sr=oe(q.cy,ir[1],ar),vt=oe(q.magnification,ge,h);Math.abs(vt-ge)<.001&&(vt=ge);var cr=tt(Je,Ie,T);(Math.abs(lr-q.cx)>.01||Math.abs(sr-q.cy)>.01||cr!==Je||vt!==q.magnification)&&(G=!0),q.cx=lr,q.cy=sr,Je=cr,q.magnification=vt,q.mix.amount=pe(0,1,Je)}else if(!O&&(ae[0]!==0||ae[1]!==0)){qn(ae[0]*c,ae[1]*c);var fr=Math.pow(.94,c/16);ae[0]*=fr,ae[1]*=fr,Math.hypot(ae[0],ae[1])<.01&&(ae=[0,0]),G=!0}var lo=!to||Pe||O?1:0,dr=tt(at,lo,T);return dr!==at&&(G=!0),at=dr,ft=!1,G}function qn(c,h){Re||(Re=Wt());var T=1/(X.k*Me);Re=[Re[0]-c*T,Re[1]-h*T]}function Ht(c,h){var T=Kr(q,c,h);return[(T[0]-X.x)/X.k,(T[1]-X.y)/X.k]}var Q=null,le=!0,O=null,ee=null,Ue=null,Yn=new Set,Oe=null,ve=null,dt=0,Kn=!1,Xt=0;xe.onRestored=function(){le=!0};function pt(){return Q!==null&&lt.get(Q)||null}function mt(c){K.alpha()<c&&K.alpha(c)}function zt(){var c=pt(),h=ee||(c?c.sim:null);Ue&&Ue!==h&&(Ue.fx=null,Ue.fy=null),h&&h!==Ue&&(h.fx=h.x,h.fy=h.y),Ue=h,K.isolate(Yn,!ee),K.focusCentre(ve),K.alphaTarget(ee?.3:c?.18:0),Xt=performance.now()}function We(c){if(c!==Q){Q=c,Yn=Cu(De,ct,c);var h=pt();ve=h&&isFinite(h.sim.x)&&isFinite(h.sim.y)?[h.sim.x,h.sim.y]:null,zt(),mt(.2),Ne=!0,$.style.cursor=c!==null?"pointer":"",le=!0}}function uo(c,h){var T=re/2,G=ue/2;if(!(Math.hypot(h[0]-T,h[1]-G)<=Math.hypot(c[0]-T,c[1]-G))){var V=Ht(c[0],c[1]),te=Ht(h[0],h[1]),Y=(V[0]-te[0])*Mn,Z=(V[1]-te[1])*Mn;if(!(!isFinite(Y)||!isFinite(Z)||Y===0&&Z===0)){for(var fe=0;fe<De.length;fe++)if(De[fe].active){var de=De[fe].sim;de.x+=Y,de.y+=Z,de.fx!=null&&(de.fx+=Y),de.fy!=null&&(de.fy+=Z)}Ge=null,ve&&(ve=[ve[0]+Y,ve[1]+Z],K.focusCentre(ve)),Ne=!0,le=!0}}}function oo(c){c.external?window.open(c.id,"_blank","noopener,noreferrer"):window.location.href=tn(c.id)}function Vt(c){var h=$.getBoundingClientRect();return[c.clientX-h.left,c.clientY-h.top]}function Dt(c){return _n(De,c[0],c[1],pt())}function Jn(c){var h=Bu(De,ct,c[0],c[1],pt(),qu);return h?h.sim.id:null}function Zn(c){if(!(O||c.pointerType==="mouse"&&c.button!==0)){var h=Vt(c);Oe=h,c.pointerType!=="touch"&&(Pe=!0);var T=Dt(h);if(O={id:c.pointerId,start:h,last:h,lastTime:c.timeStamp,startTime:c.timeStamp,moved:!1},ae=[0,0],$.setPointerCapture)try{$.setPointerCapture(c.pointerId)}catch{}ce==="focus"&&(Ke=h,Ie=1,ge=kn,T&&Gu&&(ee=T.sim,zt(),mt(.3))),We(T?T.sim.id:null)}}function Qn(c){var h=Vt(c),T=Oe;if(Oe=h,!O||c.pointerId!==O.id){if(c.pointerType==="touch")return;if(Pe||(le=!0),Pe=!0,!Pt){$.style.cursor=Dt(h)?"pointer":"";return}var G=Q;We(Jn(h)),T&&Q!==null&&Q===G&&uo(T,h);return}var V=h[0]-O.last[0],te=h[1]-O.last[1],Y=Math.max(c.timeStamp-O.lastTime,1);O.last=h,O.lastTime=c.timeStamp,Math.hypot(h[0]-O.start[0],h[1]-O.start[1])>6&&(O.moved=!0),ce==="focus"?Ke=h:O.moved&&(qn(V,te),ae=[.7*ae[0]+.3*V/Y,.7*ae[1]+.3*te/Y],Q!==null&&We(null)),le=!0}function ht(c){if(!(!O||c.pointerId!==O.id)){var h=Vt(c),T=!O.moved&&c.timeStamp-O.startTime<500;if(c.timeStamp-O.lastTime>80&&(ae=[0,0]),ee=null,zt(),O=null,ce==="focus"&&c.pointerType!=="mouse"&&(Ie=0,ge=1),c.type==="pointerup"&&T){var G=Dt(h);G&&oo(G.sim)}(c.pointerType==="touch"||!Pt)&&We(null),!Pt&&c.pointerType!=="touch"&&Dt(h)&&($.style.cursor="pointer"),le=!0}}function er(c){O||c.pointerType==="touch"||(Oe=null,Pe=!1,le=!0,We(null))}function tr(c){if(!(ce!=="focus"||c.pointerType==="touch")&&!(O&&c.pointerId===O.id)){var h=$.getBoundingClientRect(),T=Lt(c.clientX,c.clientY,h.left,h.top,h.left+h.width,h.top+h.height),G=T>0?1-wn*eu(T,Ln):kn,V=T>0?0:1;G===ge&&G===1&&V===Ie||(Ke=[c.clientX-h.left,c.clientY-h.top],ge=G,Ie=V,le=!0)}}function nr(){O||(Pe=!1,Ie=0,ge=1,le=!0)}$.addEventListener("pointerdown",Zn),$.addEventListener("pointermove",Qn),$.addEventListener("pointerup",ht),$.addEventListener("pointercancel",ht),$.addEventListener("pointerleave",er),window.addEventListener("pointermove",tr,{passive:!0}),document.documentElement.addEventListener("mouseleave",nr);var rr=Dn(),jt={x:q.cx,y:q.cy,radius:Un.labelRadius},Ft={nodes:De,links:ct,hoveredId:null,options:qe,palette:Nt,bounds:{width:re,height:ue,padding:4},labelClip:jt,labelOpacity:0,hoverAmount:0};function io(){if(ce!=="focus"||Q===null||!(X.k>0)){K.focusBounds(null);return}var c=Zr(q,eo);K.focusBounds([(c[0]-X.x)/X.k,(c[1]-X.y)/X.k,(c[2]-X.x)/X.k,(c[3]-X.y)/X.k])}function ao(){if(Ne){Ne=!1;var c=Q!==null?Zu:Nn*(q.mix?q.mix.amount:1);if(!(c===0&&zn)){Ze.clear(),Q!==null?Ze.set(Q,1):c>0&&Au(De,q.cx,q.cy,Ju,Ze);for(var h=0,T=0;T<me.links.length;T++){var G=me.links[T],V=Wr(it,c,Ze.get(G.source.id)||0,Ze.get(G.target.id)||0);Ot[T]=V,h=Math.max(h,Math.abs(V-Qe[T]))}if(h>r*Math.max(it,1)){var te=Qe;Qe=Ot,Ot=te,zn=c===0,zu.distance(function(Y,Z){return Qe[Z]}),mt(o)}}}}var ur=!1,_t=performance.now();function or(c){if(!ur){var h=H((c||performance.now())-_t,0,50);if(_t=c||performance.now(),ro(h)&&(le=!0,Ne=!0),ee&&O){var T=Ht(O.last[0],O.last[1]),G=Math.hypot(T[0]-ee.x,T[1]-ee.y);G>l/Math.max(X.k,1e-9)&&(Xt=_t,mt(.3)),ee.fx=ee.x=T[0],ee.fy=ee.y=T[1],Ge=null,ve=[T[0],T[1]],K.focusCentre(ve),le=!0}var V=!1;if(io(),Q!==null||ee){var te=_t-Xt,Y=rn(te,Ku,In),Z=ee?Y:rn(te,Yu,In);K.settle(Y,Z),V=Y===0&&Z===0&&!K.focusOutOfBounds(a/Math.max(X.k,1e-9))}else K.settle(1,1);if(!V&&K.alpha()>=K.alphaMin()&&(K.tick(),Ge=null,le=!0,Ne=!0),le||Kn){le=!1,yu(De,X,q,Un),Q!==null&&Oe&&!O&&We(Jn(Oe));var fe=Pn>0?h/Pn:1,de=Q!==null?1:0;dt=tt(dt,de,fe),Kn=Su(De,ct,fe)||dt!==de,Ft.hoveredId=Q,Ft.hoverAmount=pe(0,1,dt),jt.x=q.cx,jt.y=q.cy,Ft.labelOpacity=pe(0,1,at),Ru(Ft,rr),xe.render(rr)}ao(),requestAnimationFrame(or)}}return or(),function(){ur=!0,K.stop(),$.removeEventListener("pointerdown",Zn),$.removeEventListener("pointermove",Qn),$.removeEventListener("pointerup",ht),$.removeEventListener("pointercancel",ht),$.removeEventListener("pointerleave",er),window.removeEventListener("pointermove",tr),document.documentElement.removeEventListener("mouseleave",nr),xe.destroy()}}var L=[],E=[],k=0,M=0;function W(){for(var B=0;B<L.length;B++)L[B]();L=[]}function P(){M++;for(var B=0;B<E.length;B++)E[B]();E=[]}var se=[],je=[],nt=null,rt=null,ut=null;function Iu(B,z){for(var I=B.composedPath?B.composedPath():[B.target],U=0;U<I.length;U++)if(I[U].matches&&I[U].matches(z))return!0;return!1}function kt(){P();for(var B=0;B<se.length;B++){se[B].classList.remove("active");var z=se[B].closest(".sidebar");z&&(z.style.zIndex="")}}function $e(){for(var B=0;B<se.length;B++)if(se[B].classList.contains("active"))return!0;return!1}function Mt(){P();for(var B=M,z=f(),I=0;I<se.length;I++){var U=se[I];U.classList.add("active");var we=U.closest(".sidebar");we&&(we.style.zIndex="1");var _e=U.querySelector(".global-graph-container");_e&&(function(ne){A(ne,z,void 0).then(function(ie){B!==M?ie():E.push(ie)}).catch(function(ie){console.error("[Graph] Global render error:",ie)})})(_e)}}function vn(){$e()?kt():Mt()}function bn(){W();var B=++k,z=f();C(z);for(var I=document.querySelectorAll(".graph-container"),U=0;U<I.length;U++)(function(we){A(we,z,B).then(function(_e){B===k&&L.push(_e)}).catch(function(_e){console.error("[Graph] Local render error:",_e)})})(I[U])}function ot(B){var z=B.detail?B.detail.url:f();if(C(Ae(z)),bn(),se=Array.from(document.querySelectorAll(".global-graph-outer")),ut)for(var I=0;I<je.length;I++)je[I].removeEventListener("click",ut);je=Array.from(document.querySelectorAll(".global-graph-icon")),ut=function(){vn()};for(var I=0;I<je.length;I++)je[I].addEventListener("click",ut);nt&&document.removeEventListener("click",nt),nt=function(U){$e()&&!Iu(U,".global-graph-container, .global-graph-icon")&&kt()},document.addEventListener("click",nt),rt&&document.removeEventListener("keydown",rt),rt=function(U){if(U.key==="Escape"){$e()&&kt();return}U.key==="g"&&(U.ctrlKey||U.metaKey)&&!U.shiftKey&&(U.preventDefault(),vn())},document.addEventListener("keydown",rt),$e()&&Mt()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){ot({detail:{url:f()}})}):ot({detail:{url:f()}}),document.addEventListener("prenav",function(){W(),P()}),document.addEventListener("nav",ot),document.addEventListener("render",ot),document.addEventListener("themechange",v)}})();\n';

// src/components/scripts/obsidian.ts
var defaultDisplayOptions = {
  arrows: false,
  textFadeThreshold: 0,
  nodeSize: 1,
  linkThickness: 1,
  organic: true,
  organicStyle: "cells",
  cellSize: 10,
  organicBlend: 1,
  organicGlow: 0.25,
  lens: "auto",
  lensMagnification: 5,
  lensReach: 50,
  lensPull: 0.4,
  lensLinkPull: 0.5,
  lensLinkPullRadius: 100,
  lensInset: 24,
  lensHideScale: 0.9,
  lensLabelRadius: 160,
  lensSmoothing: 0.7,
  lensTransition: 400,
  hoverLinkSlack: 14,
  hoverShift: 1,
  hoverFade: 250
};
var defaultForceOptions = {
  centreForce: 0.52,
  repelForce: 10,
  linkForce: 1,
  linkDistance: 250,
  hoverRestHold: 1e3,
  hoverFocusHold: 2e3,
  hoverSettleFade: 1e3
};
var l;
l = { __e: function(n2, l2, u3, t2) {
  for (var i2, r2, o2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
    if ((r2 = i2.constructor) && null != r2.getDerivedStateFromError && (i2.setState(r2.getDerivedStateFromError(n2)), o2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t2 || {}), o2 = i2.__d), o2) return i2.__E = i2;
  } catch (l3) {
    n2 = l3;
  }
  throw n2;
} }, "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Math.random().toString(8);

// node_modules/preact/jsx-runtime/dist/jsxRuntime.mjs
var f2 = 0;
function u2(e2, t2, n2, o2, i2, u3) {
  t2 || (t2 = {});
  var a2, c2, p2 = t2;
  if ("ref" in p2) for (c2 in p2 = {}, t2) "ref" == c2 ? a2 = t2[c2] : p2[c2] = t2[c2];
  var l2 = { type: e2, props: p2, key: n2, ref: a2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f2, __i: -1, __u: 0, __source: i2, __self: u3 };
  if ("function" == typeof e2 && (a2 = e2.defaultProps)) for (c2 in a2) void 0 === p2[c2] && (p2[c2] = a2[c2]);
  return l.vnode && l.vnode(l2), l2;
}

// src/components/Graph.tsx
var defaultOptions = {
  localGraph: {
    drag: true,
    zoom: true,
    depth: 1,
    scale: 1,
    fontSize: 0.6,
    showTags: true,
    tagToggle: true,
    showExternalLinks: true,
    removeTags: [],
    hover: true,
    focusOnHover: false,
    display: defaultDisplayOptions,
    forces: defaultForceOptions
  },
  globalGraph: {
    drag: true,
    zoom: true,
    depth: -1,
    scale: 1,
    fontSize: 0.6,
    showTags: true,
    tagToggle: true,
    showExternalLinks: true,
    removeTags: [],
    hover: true,
    focusOnHover: true,
    display: defaultDisplayOptions,
    forces: defaultForceOptions
  }
};
function mergeGraphConfig(defaults, overrides) {
  return {
    ...defaults,
    ...overrides,
    display: { ...defaults.display, ...overrides?.display },
    forces: { ...defaults.forces, ...overrides?.forces }
  };
}
function cssLength(value) {
  if (typeof value === "number")
    return Number.isFinite(value) && value > 0 ? value + "px" : void 0;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (/^\d+(\.\d+)?$/.test(trimmed)) return trimmed + "px";
    if (trimmed && !/[;{}<>"]/.test(trimmed)) return trimmed;
  }
  return void 0;
}
function sizeStyle(config) {
  const declarations = [];
  const width = cssLength(config.width);
  const height = cssLength(config.height);
  if (width) declarations.push("width: " + width);
  if (height) declarations.push("height: " + height);
  return declarations.length > 0 ? declarations.join("; ") : void 0;
}
var Graph_default = ((userOpts) => {
  const Graph = ({ displayClass, cfg }) => {
    const localGraph = mergeGraphConfig(defaultOptions.localGraph, userOpts?.localGraph);
    const globalGraph = mergeGraphConfig(defaultOptions.globalGraph, userOpts?.globalGraph);
    return /* @__PURE__ */ u2("div", { class: classNames(displayClass, "graph"), children: [
      /* @__PURE__ */ u2("h3", { children: i18n(cfg.locale ?? "en-US").components.graph.title }),
      /* @__PURE__ */ u2("div", { class: "graph-outer", style: sizeStyle(localGraph), children: [
        /* @__PURE__ */ u2("div", { class: "graph-container", "data-cfg": JSON.stringify(localGraph) }),
        /* @__PURE__ */ u2("button", { class: "global-graph-icon", "aria-label": "Global Graph", children: /* @__PURE__ */ u2(
          "svg",
          {
            version: "1.1",
            xmlns: "http://www.w3.org/2000/svg",
            xmlnsXlink: "http://www.w3.org/1999/xlink",
            x: "0px",
            y: "0px",
            viewBox: "0 0 55 55",
            fill: "currentColor",
            xmlSpace: "preserve",
            children: /* @__PURE__ */ u2(
              "path",
              {
                d: "M49,0c-3.309,0-6,2.691-6,6c0,1.035,0.263,2.009,0.726,2.86l-9.829,9.829C32.542,17.634,30.846,17,29,17\n                s-3.542,0.634-4.898,1.688l-7.669-7.669C16.785,10.424,17,9.74,17,9c0-2.206-1.794-4-4-4S9,6.794,9,9s1.794,4,4,4\n                c0.74,0,1.424-0.215,2.019-0.567l7.669,7.669C21.634,21.458,21,23.154,21,25s0.634,3.542,1.688,4.897L10.024,42.562\n                C8.958,41.595,7.549,41,6,41c-3.309,0-6,2.691-6,6s2.691,6,6,6s6-2.691,6-6c0-1.035-0.263-2.009-0.726-2.86l12.829-12.829\n                c1.106,0.86,2.44,1.436,3.898,1.619v10.16c-2.833,0.478-5,2.942-5,5.91c0,3.309,2.691,6,6,6s6-2.691,6-6c0-2.967-2.167-5.431-5-5.91\n                v-10.16c1.458-0.183,2.792-0.759,3.898-1.619l7.669,7.669C41.215,39.576,41,40.26,41,41c0,2.206,1.794,4,4,4s4-1.794,4-4\n                s-1.794-4-4-4c-0.74,0-1.424,0.215-2.019,0.567l-7.669-7.669C36.366,28.542,37,26.846,37,25s-0.634-3.542-1.688-4.897l9.665-9.665\n                C46.042,11.405,47.451,12,49,12c3.309,0,6-2.691,6-6S52.309,0,49,0z M11,9c0-1.103,0.897-2,2-2s2,0.897,2,2s-0.897,2-2,2\n                S11,10.103,11,9z M6,51c-2.206,0-4-1.794-4-4s1.794-4,4-4s4,1.794,4,4S8.206,51,6,51z M33,49c0,2.206-1.794,4-4,4s-4-1.794-4-4\n                s1.794-4,4-4S33,46.794,33,49z M29,31c-3.309,0-6-2.691-6-6s2.691-6,6-6s6,2.691,6,6S32.309,31,29,31z M47,41c0,1.103-0.897,2-2,2\n                s-2-0.897-2-2s0.897-2,2-2S47,39.897,47,41z M49,10c-2.206,0-4-1.794-4-4s1.794-4,4-4s4,1.794,4,4S51.206,10,49,10z"
              }
            )
          }
        ) })
      ] }),
      /* @__PURE__ */ u2("div", { class: "global-graph-outer", children: /* @__PURE__ */ u2(
        "div",
        {
          class: "global-graph-container",
          style: sizeStyle(globalGraph),
          "data-cfg": JSON.stringify(globalGraph)
        }
      ) })
    ] });
  };
  Graph.css = graph_default;
  Graph.afterDOMLoaded = graph_inline_default;
  return Graph;
});

// node_modules/@quartz-community/utils/dist/index.js
function joinSegments(...args) {
  if (args.length === 0) {
    return "";
  }
  let joined = args.filter((segment) => segment !== "" && segment !== "/").map((segment) => stripSlashes(segment)).join("/");
  const first = args[0];
  const last = args[args.length - 1];
  if (first?.startsWith("/")) {
    joined = "/" + joined;
  }
  if (last?.endsWith("/")) {
    joined = joined + "/";
  }
  return joined;
}
function stripSlashes(s2, onlyStripPrefix) {
  if (s2.startsWith("/")) {
    s2 = s2.substring(1);
  }
  if (s2.endsWith("/")) {
    s2 = s2.slice(0, -1);
  }
  return s2;
}

// src/emitter.ts
var externalLinksSlug = "static/graphExternalLinks";
var httpUrl = /^https?:\/\//i;
function textContent(node) {
  if (node.type === "text") return node.value;
  if (node.type !== "element") return "";
  return node.children.map(textContent).join("");
}
function fallbackLabel(url) {
  try {
    const parsed = new URL(url);
    return (parsed.hostname + parsed.pathname).replace(/\/+$/, "");
  } catch (_err) {
    return url;
  }
}
function visitElements(nodes, fn) {
  for (const node of nodes) {
    if (node.type !== "element") continue;
    fn(node);
    visitElements(node.children, fn);
  }
}
function collectExternalLinks(tree) {
  const links = /* @__PURE__ */ new Map();
  visitElements(tree.children, (el) => {
    if (el.tagName !== "a") return;
    const href = el.properties?.href;
    if (typeof href !== "string" || !httpUrl.test(href)) return;
    const url = href.split("#")[0] ?? href;
    if (links.has(url)) return;
    const text = textContent(el).replace(/\s+/g, " ").trim();
    links.set(url, text && text !== href && text !== url ? text : fallbackLabel(url));
  });
  return Array.from(links, ([url, text]) => ({ url, text }));
}
function buildExternalLinksIndex(content) {
  const index = {};
  for (const [tree, file] of content) {
    const data = file.data ?? {};
    if (data.unlisted === true || !data.slug) continue;
    const links = collectExternalLinks(tree);
    if (links.length > 0) {
      index[data.slug] = links;
    }
  }
  return index;
}
var GraphExternalLinks = (opts) => {
  const enabled = opts?.localGraph?.showExternalLinks !== false || opts?.globalGraph?.showExternalLinks !== false;
  const emitAll = async (ctx, content) => {
    if (!enabled) return [];
    const fp = joinSegments(ctx.argv.output, externalLinksSlug + ".json");
    await fs.mkdir(path.dirname(fp), { recursive: true });
    await fs.writeFile(fp, JSON.stringify(buildExternalLinksIndex(content)));
    return [fp];
  };
  return {
    name: "GraphExternalLinks",
    emit: (ctx, content) => emitAll(ctx, content),
    partialEmit: (ctx, content) => emitAll(ctx, content)
  };
};

export { Graph_default as Graph, GraphExternalLinks };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map