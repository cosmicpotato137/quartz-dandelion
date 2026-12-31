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
var graph_default = ".graph-controls > button, .graph > .graph-outer > .global-graph-icon {\n  cursor: pointer;\n  background: none;\n  border: none;\n  color: var(--dark);\n  width: 24px;\n  height: 24px;\n  padding: 0.2rem;\n  margin: 0.3rem;\n  border-radius: 4px;\n  transition: background-color 0.5s ease;\n}\n.graph-controls > button > svg, .graph > .graph-outer > .global-graph-icon > svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n  opacity: 0.5;\n}\n.graph-controls > button:hover, .graph > .graph-outer > .global-graph-icon:hover {\n  background-color: color-mix(in srgb, var(--lightgray) 50%, transparent);\n}\n.graph-controls > button[data-tooltip]::after, .graph > .graph-outer > [data-tooltip].global-graph-icon::after {\n  content: attr(data-tooltip);\n  position: absolute;\n  top: calc(100% + 4px);\n  right: 0;\n  z-index: 1;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n  background-color: var(--dark);\n  color: var(--light);\n  font-family: var(--bodyFont);\n  font-size: 0.75rem;\n  line-height: 1.4;\n  white-space: nowrap;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity 0.15s ease;\n}\n@media (hover: hover) {\n  .graph-controls > button[data-tooltip]:hover::after, .graph > .graph-outer > [data-tooltip].global-graph-icon:hover::after {\n    opacity: 1;\n    transition-delay: 0.4s;\n  }\n}\n.graph-controls > button[data-tooltip]:focus-visible::after, .graph > .graph-outer > [data-tooltip].global-graph-icon:focus-visible::after {\n  opacity: 1;\n}\n\n.page > #quartz-body .sidebar.right > .graph {\n  max-height: none;\n}\n\n.graph > h3 {\n  font-size: 1rem;\n  margin: 0;\n}\n.graph > .graph-outer {\n  border-radius: 5px;\n  border: 1px solid var(--lightgray);\n  box-sizing: border-box;\n  width: min(100%, 24rem);\n  aspect-ratio: 1;\n  margin: 0.5em 0;\n  position: relative;\n  overflow: hidden;\n}\n.graph > .graph-outer[style*=height]:not([style*=width]) {\n  width: 100%;\n}\n.graph > .graph-outer > .global-graph-icon {\n  position: absolute;\n  top: 0;\n  right: 0;\n}\n.graph > .graph-outer .graph-controls {\n  right: calc(24px + 0.3rem);\n}\n.graph > .global-graph-outer {\n  position: fixed;\n  z-index: 9999;\n  left: 0;\n  top: 0;\n  width: 100vw;\n  height: 100%;\n  backdrop-filter: blur(4px);\n  display: none;\n  overflow: hidden;\n}\n.graph > .global-graph-outer.active {\n  display: inline-block;\n}\n.graph > .global-graph-outer > .global-graph-container {\n  border: 1px solid var(--lightgray);\n  background-color: var(--light);\n  border-radius: 5px;\n  box-sizing: border-box;\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  width: min(80vw, 80vh);\n  height: min(80vw, 80vh);\n  max-width: 100vw;\n  max-height: 100vh;\n}\n@media all and (max-width: 800px) {\n  .graph > .global-graph-outer > .global-graph-container {\n    width: min(90vw, 80vh);\n    height: min(90vw, 80vh);\n  }\n}\n\n.graph-container {\n  width: 100%;\n  height: 100%;\n  position: relative;\n}\n\n.graph-controls {\n  position: absolute;\n  top: 0;\n  right: 0;\n  display: flex;\n}\n.graph-controls > button {\n  position: relative;\n}\n\n.graph-tags-toggle .graph-tags-toggle-slash {\n  display: none;\n}\n.graph-tags-toggle[aria-pressed=true] .graph-tags-toggle-slash {\n  display: inline;\n}";

// src/components/scripts/graph.inline.ts
var graph_inline_default = 'var Bl=Object.defineProperty;var Ll=(e,t,r)=>t in e?Bl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var pr=(e,t,r)=>Ll(e,typeof t!="symbol"?t+"":t,r);var Ys=Object.hasOwnProperty;var lu,fe,su,Ml,At,ou,cu,fu,ho,Dr,Pn,du,go,vo,Do,kl,mu={},_r=[],Il=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,br=Array.isArray;function dt(e,t){for(var r in t)e[r]=t[r];return e}function _o(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function po(e,t,r,a,u){var l={type:e,props:t,key:r,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:u??++su,__i:-1,__u:0};return u==null&&fe.vnode!=null&&fe.vnode(l),l}function ln(e){return e.children}function gr(e,t){this.props=e,this.context=t}function un(e,t){if(t==null)return e.__?un(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?un(e):null}function Pl(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,a=[],u=[],l=dt({},t);l.__v=t.__v+1,fe.vnode&&fe.vnode(l),Du(e.__P,l,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,a,r??un(t),!!(32&t.__u),u),l.__v=t.__v,l.__.__k[l.__i]=l,Ol(a,l,u),t.__e=t.__=null,l.__e!=r&&hu(l)}}function hu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),hu(e)}function au(e){(!e.__d&&(e.__d=!0)&&At.push(e)&&!Fr.__r++||ou!=fe.debounceRendering)&&((ou=fe.debounceRendering)||cu)(Fr)}function Fr(){try{for(var e,t=1;At.length;)At.length>t&&At.sort(fu),e=At.shift(),t=At.length,Pl(e)}finally{At.length=Fr.__r=0}}function pu(e,t,r,a,u,l,s,f,m,h,p){var o,d,v,x,w,y,M,A=a&&a.__k||_r,F=t.length;for(m=Gl(r,t,A,m,F),o=0;o<F;o++)(v=r.__k[o])!=null&&(d=v.__i!=-1&&A[v.__i]||mu,v.__i=o,y=Du(e,v,d,u,l,s,f,m,h,p),x=v.__e,v.ref&&d.ref!=v.ref&&(d.ref&&Fo(d.ref,null,v),p.push(v.ref,v.__c||x,v)),w==null&&x!=null&&(w=x),(M=!!(4&v.__u))||d.__k===v.__k?(m=vu(v,m,e,M),M&&d.__e&&(d.__e=null)):typeof v.type=="function"&&y!==void 0?m=y:x&&(m=x.nextSibling),v.__u&=-7);return r.__e=w,m}function Gl(e,t,r,a,u){var l,s,f,m,h,p=r.length,o=p,d=0;for(e.__k=new Array(u),l=0;l<u;l++)(s=t[l])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[l]=po(null,s,null,null,null):br(s)?s=e.__k[l]=po(ln,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[l]=po(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[l]=s,m=l+d,s.__=e,s.__b=e.__b+1,f=null,(h=s.__i=Nl(s,r,m,o))!=-1&&(o--,(f=r[h])&&(f.__u|=2)),f==null||f.__v==null?(h==-1&&(u>p?d--:u<p&&d++),typeof s.type!="function"&&(s.__u|=4)):h!=m&&(h==m-1?d--:h==m+1?d++:(h>m?d--:d++,s.__u|=4))):e.__k[l]=null;if(o)for(l=0;l<p;l++)(f=r[l])!=null&&(2&f.__u)==0&&(f.__e==a&&(a=un(f)),Fu(f,f));return a}function vu(e,t,r,a){var u,l;if(typeof e.type=="function"){for(u=e.__k,l=0;u&&l<u.length;l++)u[l]&&(u[l].__=e,t=vu(u[l],t,r,a));return t}e.__e!=t&&(a&&(t&&e.type&&!t.parentNode&&(t=un(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Nl(e,t,r,a){var u,l,s,f=e.key,m=e.type,h=t[r],p=h!=null&&(2&h.__u)==0;if(h===null&&f==null||p&&f==h.key&&m==h.type)return r;if(a>(p?1:0)){for(u=r-1,l=r+1;u>=0||l<t.length;)if((h=t[s=u>=0?u--:l++])!=null&&(2&h.__u)==0&&f==h.key&&m==h.type)return s}return-1}function uu(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Il.test(t)?r:r+"px"}function vr(e,t,r,a,u){var l,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof a=="string"&&(e.style.cssText=a=""),a)for(t in a)r&&t in r||uu(e.style,t,"");if(r)for(t in r)a&&r[t]==a[t]||uu(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")l=t!=(t=t.replace(du,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+l]=r,r?a?r[Pn]=a[Pn]:(r[Pn]=go,e.addEventListener(t,l?Do:vo,l)):e.removeEventListener(t,l?Do:vo,l);else{if(u=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function iu(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Dr]==null)t[Dr]=go++;else if(t[Dr]<r[Pn])return;return r(fe.event?fe.event(t):t)}}}function Du(e,t,r,a,u,l,s,f,m,h){var p,o,d,v,x,w,y,M,A,F,R,T,b,g,B,_,C=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(m=!!(32&r.__u),l=[f=t.__e=r.__e]),(p=fe.__b)&&p(t);e:if(typeof C=="function"){o=s.length;try{if(A=t.props,F=C.prototype&&C.prototype.render,R=(p=C.contextType)&&a[p.__c],T=p?R?R.props.value:p.__:a,r.__c?M=(d=t.__c=r.__c).__=d.__E:(F?t.__c=d=new C(A,T):(t.__c=d=new gr(A,T),d.constructor=C,d.render=Wl),R&&R.sub(d),d.state||(d.state={}),d.__n=a,v=d.__d=!0,d.__h=[],d._sb=[]),F&&d.__s==null&&(d.__s=d.state),F&&C.getDerivedStateFromProps!=null&&(d.__s==d.state&&(d.__s=dt({},d.__s)),dt(d.__s,C.getDerivedStateFromProps(A,d.__s))),x=d.props,w=d.state,d.__v=t,v)F&&C.getDerivedStateFromProps==null&&d.componentWillMount!=null&&d.componentWillMount(),F&&d.componentDidMount!=null&&d.__h.push(d.componentDidMount);else{if(F&&C.getDerivedStateFromProps==null&&A!==x&&d.componentWillReceiveProps!=null&&d.componentWillReceiveProps(A,T),t.__v==r.__v||!d.__e&&d.shouldComponentUpdate!=null&&d.shouldComponentUpdate(A,d.__s,T)===!1){t.__v!=r.__v&&(d.props=A,d.state=d.__s,d.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(L){L&&(L.__=t)}),_r.push.apply(d.__h,d._sb),d._sb=[],d.__h.length&&s.push(d);break e}d.componentWillUpdate!=null&&d.componentWillUpdate(A,d.__s,T),F&&d.componentDidUpdate!=null&&d.__h.push(function(){d.componentDidUpdate(x,w,y)})}if(d.context=T,d.props=A,d.__P=e,d.__e=!1,b=fe.__r,g=0,F)d.state=d.__s,d.__d=!1,b&&b(t),p=d.render(d.props,d.state,d.context),_r.push.apply(d.__h,d._sb),d._sb=[];else do d.__d=!1,b&&b(t),p=d.render(d.props,d.state,d.context),d.state=d.__s;while(d.__d&&++g<25);d.state=d.__s,d.getChildContext!=null&&(a=dt(dt({},a),d.getChildContext())),F&&!v&&d.getSnapshotBeforeUpdate!=null&&(y=d.getSnapshotBeforeUpdate(x,w)),B=p!=null&&p.type===ln&&p.key==null?_u(p.props.children):p,f=pu(e,br(B)?B:[B],t,r,a,u,l,s,f,m,h),d.base=t.__e,t.__u&=-161,d.__h.length&&s.push(d),M&&(d.__E=d.__=null)}catch(L){if(s.length=o,t.__v=null,m||l!=null){if(L.then){for(t.__u|=m?160:128;f&&f.nodeType==8&&f.nextSibling;)f=f.nextSibling;l!=null&&(l[l.indexOf(f)]=null),t.__e=f}else if(l!=null)for(_=l.length;_--;)_o(l[_])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),L.then||gu(t),fe.__e(L,t,r)}}else l==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):f=t.__e=Ul(r.__e,t,r,a,u,l,s,m,h);return(p=fe.diffed)&&p(t),128&t.__u?void 0:f}function gu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(gu))}function Ol(e,t,r){for(var a=0;a<r.length;a++)Fo(r[a],r[++a],r[++a]);fe.__c&&fe.__c(t,e),e.some(function(u){try{e=u.__h,u.__h=[],e.some(function(l){l.call(u)})}catch(l){fe.__e(l,u.__v)}})}function _u(e){return typeof e!="object"||e==null||e.__b>0?e:br(e)?e.map(_u):e.constructor!==void 0?null:dt({},e)}function Ul(e,t,r,a,u,l,s,f,m){var h,p,o,d,v,x,w,y=r.props||mu,M=t.props,A=t.type;if(A=="svg"?u="http://www.w3.org/2000/svg":A=="math"?u="http://www.w3.org/1998/Math/MathML":u||(u="http://www.w3.org/1999/xhtml"),l!=null){for(h=0;h<l.length;h++)if((v=l[h])&&"setAttribute"in v==!!A&&(A?v.localName==A:v.nodeType==3)){e=v,l[h]=null;break}}if(e==null){if(A==null)return document.createTextNode(M);e=document.createElementNS(u,A,M.is&&M),f&&(fe.__m&&fe.__m(t,l),f=!1),l=null}if(A==null)y===M||f&&e.data==M||(e.data=M);else{if(l=A=="textarea"&&M.defaultValue!=null?null:l&&lu.call(e.childNodes),!f&&l!=null)for(y={},h=0;h<e.attributes.length;h++)y[(v=e.attributes[h]).name]=v.value;for(h in y)v=y[h],h=="dangerouslySetInnerHTML"?o=v:h=="children"||h in M||h=="value"&&"defaultValue"in M||h=="checked"&&"defaultChecked"in M||vr(e,h,null,v,u);for(h in M)v=M[h],h=="children"?d=v:h=="dangerouslySetInnerHTML"?p=v:h=="value"?x=v:h=="checked"?w=v:f&&typeof v!="function"||y[h]===v||vr(e,h,v,y[h],u);if(p)f||o&&(p.__html==o.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(o&&(e.innerHTML=""),pu(t.type=="template"?e.content:e,br(d)?d:[d],t,r,a,A=="foreignObject"?"http://www.w3.org/1999/xhtml":u,l,s,l?l[0]:r.__k&&un(r,0),f,m),l!=null)for(h=l.length;h--;)_o(l[h]);f&&A!="textarea"||(h="value",A=="progress"&&x==null?e.removeAttribute("value"):x!=null&&(x!==e[h]||A=="progress"&&!x||A=="option"&&x!=y[h])&&vr(e,h,x,y[h],u),h="checked",w!=null&&w!=e[h]&&vr(e,h,w,y[h],u))}return e}function Fo(e,t,r){try{if(typeof e=="function"){var a=typeof e.__u=="function";a&&e.__u(),a&&t==null||(e.__u=e(t))}else e.current=t}catch(u){fe.__e(u,r)}}function Fu(e,t,r){var a,u;if(fe.unmount&&fe.unmount(e),(a=e.ref)&&(a.current&&a.current!=e.__e||Fo(a,null,t)),(a=e.__c)!=null){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(l){fe.__e(l,t)}a.base=a.__P=a.__n=null}if(a=e.__k)for(u=0;u<a.length;u++)a[u]&&Fu(a[u],t,r||typeof e.type!="function");r||_o(e.__e),e.__c=e.__=e.__e=void 0}function Wl(e,t,r){return this.constructor(e,r)}lu=_r.slice,fe={__e:function(e,t,r,a){for(var u,l,s;t=t.__;)if((u=t.__c)&&!u.__)try{if((l=u.constructor)&&l.getDerivedStateFromError!=null&&(u.setState(l.getDerivedStateFromError(e)),s=u.__d),u.componentDidCatch!=null&&(u.componentDidCatch(e,a||{}),s=u.__d),s)return u.__E=u}catch(f){e=f}throw e}},su=0,Ml=function(e){return e!=null&&e.constructor===void 0},gr.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=dt({},this.state),typeof e=="function"&&(e=e(dt({},r),this.props)),e&&dt(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),au(this))},gr.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),au(this))},gr.prototype.render=ln,At=[],cu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,fu=function(e,t){return e.__v.__b-t.__v.__b},Fr.__r=0,ho=Math.random().toString(8),Dr="__d"+ho,Pn="__a"+ho,du=/(PointerCapture)$|Capture$/i,go=0,vo=iu(!1),Do=iu(!0),kl=0;function qe(e){let t=Yl(Hl(e,"index"),!0);return t.length===0?"/":t}function bu(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function bo(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function xr(e,t){let r=t??bo(),a=e.startsWith("/")?e:"/"+e;return r+a}function Xl(e,t){return e===t||e.endsWith("/"+t)}function Hl(e,t){return Xl(e,t)&&(e=e.slice(0,-t.length)),e}function Yl(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function xu(e){let t=e.split("/"),r=[];for(let a=0;a<t.length;a++)r.push(t.slice(0,a+1).join("/"));return r}function yu(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Eu(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let a=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(a){let u=a[1]??"";return u.length===3&&(u=u.replace(/./g,"$&$&")),[parseInt(u.slice(0,2),16)/255,parseInt(u.slice(2,4),16)/255,parseInt(u.slice(4,6),16)/255]}return t}function yr(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Xt(e,t,r,a,u){e[t]=r[0]+(a[0]-r[0])*u,e[t+1]=r[1]+(a[1]-r[1])*u,e[t+2]=r[2]+(a[2]-r[2])*u}function xo(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function X(e,t,r){return Math.min(r,Math.max(t,e))}function ie(e,t,r){return e+(t-e)*r}function Me(e,t,r){let a=X((r-e)/(t-e),0,1);return a*a*(3-2*a)}function Er(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function jl(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Bu=8;function Vl(e,t,r,a=Bu){let u=t,l=r,s=-1,f=-1;for(let m=0;m<r;m++){let h=m*t*4;for(let p=0;p<t;p++)e[h+p*4+3]<=a||(p<u&&(u=p),p>s&&(s=p),m<l&&(l=m),f=m)}return s<0?null:{x:u,y:l,width:s-u+1,height:f-l+1}}var $l=4096*4096;function Lu(e,t,r=1){let a=X(2*e*Math.max(t,1),32,256),u=Math.pow(2,Math.ceil(Math.log2(a)));for(;u>32&&r*u*u>$l;)u/=2;return u}function Kl(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Au(e,t,r){let a=document.createElement("canvas");a.width=e,a.height=t;let u=a.getContext("2d",r);return u?(u.imageSmoothingEnabled=!0,u.imageSmoothingQuality="high",[a,u]):null}var ql={disc:.9,diamond:1},Ql=.98;function Zl(e,t,r,a,u=Bu){let l=Vl(e,t,r,u);if(!l)return null;let s=l.x+l.width/2,f=l.y+l.height/2,m=0,h=0;for(let p=l.y;p<l.y+l.height;p++){let o=p*t*4,d=Math.abs(p+.5-f)+.5;for(let v=l.x;v<l.x+l.width;v++){if(e[o+v*4+3]<=u)continue;h++;let x=Math.abs(v+.5-s)+.5,w=a==="diamond"?x+d:Math.hypot(x,d);w>m&&(m=w)}}return{bounds:l,cover:h/(l.width*l.height),reach:m}}function Jl(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*ql[e.shape]}var Ar=128;function Mu(e,t,r){let a=Kl(e),u=a?a[0]/a[1]:1,l=u>=1?Ar:Math.max(1,Math.round(Ar*u)),s=u>=1?Math.max(1,Math.round(Ar/u)):Ar,f={x:0,y:0,width:l,height:s},m=Au(l,s,{willReadFrequently:!0}),h=Au(t,t);if(!m||!h)return null;try{m[1].drawImage(e,0,0,l,s)}catch{return null}let p=null;try{p=Zl(m[1].getImageData(0,0,l,s).data,l,s,r.shape)}catch{}let o,d,v;if(p&&p.cover<Ql&&p.reach>0)o=t/2*Jl(r)/p.reach,d=p.bounds.x+p.bounds.width/2,v=p.bounds.y+p.bounds.height/2;else{let x=jl(p?p.bounds:f);o=t/x.width,d=x.x+x.width/2,v=x.y+x.height/2}try{h[1].drawImage(e,t/2-d*o,t/2-v*o,l*o,s*o)}catch{return null}return h[0]}var es={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Cu(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=es[t[2].toLowerCase()],a=r===void 0?Number.NaN:parseFloat(t[1])*r;return a>0&&Number.isFinite(a)?a:null}var Su=512;function wu(e){return String(Math.round(e*1e3)/1e3)}function ts(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,d=>" ".repeat(d.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let a=r.index,u=a+r[0].length,l=e.slice(a,u),s=new Map;for(let d of l.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(d[1].toLowerCase(),d[2]??d[3]??"");let f=Cu(s.get("width")),m=Cu(s.get("height"));if(f!==null&&m!==null)return e;let h=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),p=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;p!==null?f!==null?m=f/p:m!==null?f=m*p:(f=p>=1?Su:Su*p,m=f/p):(f=f??300,m=m??150);let o=l.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${wu(f)}" height="${wu(m)}"`);return e.slice(0,a)+o+e.slice(u)}function ns(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function rs(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(ns(e,r.type)){let a=ts(await r.text());if(a!==null)return URL.createObjectURL(new Blob([a],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function Tu(e,t){return new Promise(r=>{let a=new Image;t&&(a.crossOrigin="anonymous"),a.decoding="async",a.onload=()=>r(a),a.onerror=()=>r(null),a.src=e})}var Ru=new Map;function ku(e){let t=Ru.get(e);return t||(t=rs(e).then(r=>Tu(r,!1),()=>Tu(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),Ru.set(e,t)),t}function os(e,t,r){let a=e.map((p,o)=>o).sort((p,o)=>(t[o]??0)-(t[p]??0)),u=new Array(e.length).fill(0),l=new Array(e.length).fill(0),s=0,f=0,m=0,h=0;for(let p of a){let o=e[p]??0,d=t[p]??0;s>0&&s+o>r&&(f+=m,s=0,m=0),u[p]=s,l[p]=f,s+=o,m=Math.max(m,d),h=Math.max(h,s)}return{x:u,y:l,width:h,height:f+m}}var as=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function us(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function Iu(e,t,r){let a=[],u=[],l=0;for(let s of e){let f=u.length>0&&s.spaced?r+s.width:s.width;u.length>0&&l+f>t?(a.push(u),u=[s],l=s.width):(u.push(s),l+=f)}return u.length>0&&a.push(u),a}function is(e,t,r){if(!(t>0)||r(e)<=t)return[e];let a=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let f=[];if(r(s)<=t)f.push(s);else for(let m of s.match(as)??[s])r(m)<=t?f.push(m):f.push(...us(m));f.forEach((m,h)=>a.push({text:m,width:r(m),spaced:h===0}))}if(a.length===0)return[e];let u=r(" "),l=Iu(a,t,u);if(l.length>1){let s=0,f=0;for(let p of a)s+=p.width,f=Math.max(f,p.width);let m=Math.max(f,s/l.length),h=t;for(let p=0;p<20&&h-m>.25;p++){let o=(m+h)/2,d=Iu(a,o,u);d.length<=l.length?(l=d,h=o):m=o}}return l.map(s=>s.map((f,m)=>m>0&&f.spaced?" "+f.text:f.text).join(""))}var Cr=4;function Pu(e,t,r,a,u,l=2,s=0){let f=document.createElement("canvas"),m=f.getContext("2d");if(!m)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,l)*Math.max(a,1)),p=null;for(;;){let o=t*h;m.font=`${o}px ${r}`;let d=m.measureText("Mg"),v=d.fontBoundingBoxAscent||o*.8,x=d.fontBoundingBoxDescent||o*.25,w=Math.ceil(v+x),y=Math.min(w,Math.ceil(o*1.2)),M=g=>m.measureText(g).width;p??(p=e.map(g=>is(g,s*h,M)));let A=p.map(g=>g.map(B=>Math.ceil(M(B)))),F=A.map(g=>Math.max(0,...g)),R=p.map(g=>w+(g.length-1)*y),T=os(F.map(g=>g+2*Cr),R.map(g=>g+2*Cr),u);if((T.width>u||T.height>u)&&h>.25){h*=.75;continue}f.width=X(T.width,1,u),f.height=X(T.height,1,u),m.font=`${o}px ${r}`,m.fillStyle="#fff",m.textBaseline="alphabetic";let b=p.map((g,B)=>{let _=(T.x[B]??0)+Cr,C=(T.y[B]??0)+Cr,L=F[B]??0,W=R[B]??0;return g.forEach((E,P)=>{let j=Math.round((L-(A[B]?.[P]??L))/2);m.fillText(E,_+j,C+P*y+v)}),{u0:_/f.width,v0:C/f.height,u1:(_+L)/f.width,v1:(C+W)/f.height,w:L/h,h:W/h}});return{canvas:f,rects:b}}}var Gn={arrows:!1,textFadeThreshold:1,labelWidth:10,labelBackground:.6,nodeSize:1,linkThickness:3,imageSize:1,graphStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lensMode:"auto",lensMagnification:3,lensReach:500,lensPull:.4,lensInset:25,lensHideScale:.9,lensSmoothing:70,lensTransition:500,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverFade:250},yo={centreForce:.52,repelForce:10,linkForce:.5,linkDistance:30,simulationStopTime:1e3,stopAfter:5,stopEnergy:.001},cc={...Gn,linkThickness:5,lensMagnification:4,lensPull:.85,nodeSpacing:60,lensHideScale:.95,lensSmoothing:65,hoverFade:1e3},fc={...yo,repelForce:12,linkForce:.65,linkDistance:250},Gu={textFadeThreshold:[-3,3],labelWidth:[0,40],labelBackground:[0,1],nodeSize:[.1,5],linkThickness:[.1,10],imageSize:[.5,5],cellSize:[0,60],organicBlend:[.2,4],organicGlow:[0,1],lensMagnification:[1,16],lensReach:[0,1e3],lensPull:[0,.9],lensInset:[0,100],lensHideScale:[0,1],lensSmoothing:[0,95],lensTransition:[0,2e3],scrollSpeed:[.1,10],nodeSpacing:[0,200],lensEdgePan:[0,200],hoverFade:[0,2e3]},Nu={centreForce:[0,1],repelForce:[0,20],linkForce:[0,1],linkDistance:[30,500],simulationStopTime:[0,1e4],stopAfter:[0,60],stopEnergy:[0,100]};function Eo(e){return(Math.pow(.01,1-X(e,0,1))-.01)/(1-.01)}function Ou(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Uu(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Wu(e,t){return X(Math.log2(e)+1-t,0,1)}function Hu(e){let{data:t,externalLinks:r,slug:a,depth:u,nodeSize:l}=e,s=e.hideTags===!0,f=e.showTags&&!s,m=_=>s&&_!==a&&_.startsWith("tags/"),h=[],p=new Set,o=new Set,d=new Set([...t.keys()].filter(_=>!m(_)));function v(_,C){let L=_+`\n`+C;_===C||p.has(L)||(p.add(L),h.push({source:_,target:C}))}let x=a==="tags/"||a==="tags",w=!x&&a.startsWith("tags/");t.forEach((_,C)=>{if(d.has(C)){for(let L of _.links??[]){let W=qe(L);d.has(W)&&v(C,W)}for(let L of _.tags??[]){let W=qe("tags/"+L);f&&(o.add(W),v(C,W)),x?v(a,W):w&&xu(L).some(E=>qe("tags/"+E)===a)&&v(C,a)}}});let y=new Map;for(let _ in r){let C=qe(_);if(d.has(C))for(let L of r[_]??[])!L||typeof L.url!="string"||(y.has(L.url)||y.set(L.url,L.text||L.url),v(C,L.url))}let M=new Map;for(let _ of h)M.set(_.source,(M.get(_.source)??0)+1),M.set(_.target,(M.get(_.target)??0)+1);let A=new Set;if(u>=0){let _=[a],C=new Set([a]);for(let L=0;L<=u&&_.length>0;L++){let W=[];for(let E of _){A.add(E);for(let P of h)P.source===E&&!C.has(P.target)&&(C.add(P.target),W.push(P.target)),P.target===E&&!C.has(P.source)&&(C.add(P.source),W.push(P.source))}_=W}}else if(d.forEach(_=>A.add(_)),o.forEach(_=>A.add(_)),y.forEach((_,C)=>A.add(C)),x||w){A.add(a);for(let _ of h)_.source===a&&A.add(_.target),_.target===a&&A.add(_.source)}let F=e.linkImages??{},R=e.imageSize??1,T=_=>{let C=Object.prototype.hasOwnProperty.call(F,_)?F[_]:void 0;return typeof C=="string"&&C!==""?C:void 0},b=[],g=new Map;A.forEach(_=>{let C=y.has(_),L=!C&&_.startsWith("tags/"),W=C?y.get(_)??_:_==="tags/"?t.get(_)?.title||"Tags":L?"#"+_.substring(5):t.get(_)?.title||_,E=T(_),P=Uu(M.get(_)??0,l),j={id:_,text:W,external:C,tag:L,radius:E?P*R:P};E&&(j.image=E),b.push(j),g.set(_,j)});let B=[];for(let _ of h){let C=g.get(_.source),L=g.get(_.target);C&&L&&B.push({source:C,target:L})}return{nodes:b,links:B,linkKeys:p}}function ls(e,t){if(t.size===0)return[e];let r=[],a=[];for(let u of e)(t.has(u.id)?r:a).push(u);return[r,a].filter(u=>u.length>0)}function zu(e,t,r){let a=e.map(l=>t.size===0||t.has(l.source.id)===t.has(l.target.id)),u=new Map;return e.forEach((l,s)=>{a[s]&&(u.set(l.source.id,(u.get(l.source.id)??0)+1),u.set(l.target.id,(u.get(l.target.id)??0)+1))}),e.map((l,s)=>a[s]?r/Math.min(u.get(l.source.id)??1,u.get(l.target.id)??1):0)}function Xu(e){let t=[],r=null,a=Math.random,u=[];function l(){u=(r??[t]).map(f=>{let m=e();return m.initialize?.(f,a),m})}let s=(f=>{for(let m of u)m(f)});return s.initialize=(f,m)=>{t=f,m&&(a=m),l()},s.setGroups=f=>{r=f,l()},s}function ss(e){let t=[],r=new Set,a=null,u=(l=>{let s=e*l;for(let f of t){let m=a!==null&&r.has(f.id)?a:null;f.vx=(f.vx??0)+((m?m[0]:0)-(f.x??0))*s,f.vy=(f.vy??0)+((m?m[1]:0)-(f.y??0))*s}});return u.initialize=l=>{t=l},u.setFocus=(l,s)=>{r=l,a=l.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},u}function Ao(e,t,r){return e>t?r>0?1-Me(t,t+r,e):0:1}function cs(){let e=[],t=new Set,r=1,a=1,u=(l=>{if(!(r===1&&a===1))for(let s of e){let f=t.has(s.id)?r:a;s.vx=(s.vx??0)*f,s.vy=(s.vy??0)*f}});return u.initialize=l=>{e=l},u.setFactors=(l,s,f)=>{t=l,r=X(s,0,1),a=X(f,0,1)},u}function fs(e,t,r,a){let u=[],l=(s=>{if(t())for(let f of u){let[m,h]=r(f);m!==0&&(f.vx=(f.vx??0)+m*e),h!==0&&(f.vy=(f.vy??0)+h*e)}});return l.initialize=s=>{u=s},l.outside=(s=0)=>{if(!t())return!1;for(let f of u){let[m,h]=r(f);if(a(m,h,s))return!0}return!1},l}function ds(e=.25){let t=new Set,r=null,a=[0,0],l=fs(e,()=>r!==null,s=>{if(a[0]=0,a[1]=0,!r||s.fx!=null||!t.has(s.id))return a;let f=s.x??0,m=s.y??0;return a[0]=X(f,r[0],r[2])-f,a[1]=X(m,r[1],r[3])-m,a},(s,f,m)=>Math.abs(s)>m||Math.abs(f)>m);return l.setBounds=(s,f)=>{t=s,r=s.size>0&&f&&f.every(Number.isFinite)&&f[0]<=f[2]&&f[1]<=f[3]?f:null},l}function Nn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:1}function ms(){let e=new Set,t=(r=>{e.forEach(a=>{a.vx=0,a.vy=0})});return t.setStill=r=>{e=r},t}function hs(e,t,r){let u=r*r,l=[],s=null,f=Math.random,m=null,h=0,p=()=>(f()-.5)*1e-6;function o(x){let w=0;if(x.length){let y=0,M=0,A=0;for(let F=0;F<4;F++){let R=x[F],T=R?Math.abs(R.value):0;R&&T&&(w+=R.value,y+=T,M+=T*R.x,A+=T*R.y)}x.x=M/y,x.y=A/y}else{let y=x;x.x=x.data.x??0,x.y=x.data.y??0;do w+=t;while(y=y.next)}x.value=w}function d(x,w,y,M){if(!x.value||!m)return!0;let A=x.x-(m.x??0),F=x.y-(m.y??0),R=M-w,T=A*A+F*F;if(R*R/.81<T)return A===0&&(A=p(),T+=A*A),F===0&&(F=p(),T+=F*F),T<u&&(T=Math.sqrt(u*T)),m.vx=(m.vx??0)+A*x.value*h/T,m.vy=(m.vy??0)+F*x.value*h/T,!0;if(x.length)return!1;A===0&&(A=p(),T+=A*A),F===0&&(F=p(),T+=F*F),T<u&&(T=Math.sqrt(u*T));let b=x;do{let g=t*h/T;m.vx=(m.vx??0)+A*g,m.vy=(m.vy??0)+F*g}while(b=b.next);return!1}let v=(x=>{if(s){h=x;for(let w of l)m=w,s.visit(d);m=null}});return v.initialize=(x,w)=>{w&&(f=w)},v.setStrength=(x,w)=>{t=x,u=w*w},v.setNodes=(x,w)=>{l=w.length>0?x:[],s=w.length>0?e.quadtree(w,y=>y.x??0,y=>y.y??0).visitAfter(o):null},v}function Co(e,t,r){let a=zu(t.links,new Set,r.linkStrength),u=Nn(r.lengthScale),l=()=>r.chargeStrength*u*u,s=e.forceLink(t.links).distance(r.linkDistance).strength((R,T)=>a[T]),f=Xu(()=>e.forceManyBody().strength(l()).distanceMin(30*u)),m=ss(r.centreStrength),h=new Set,p=Xu(()=>e.forceCollide(R=>Math.max(60*u,R.radius)).strength(.5)),o=hs(e,l(),30*u),d=cs(),v=ds(),x=new Set,w=ms(),y=new Set,M=new Set,A=e.forceSimulation(t.nodes).force("charge",f).force("stillCharge",o).force("centre",m).force("link",s).force("collide",p).force("settle",d).force("bounds",v).force("hold",w);function F(){let R=new Set;if(M.size>0)for(let B of t.nodes)M.has(B.id)&&!h.has(B.id)&&B.fx==null&&R.add(B);let T=R.size>0?t.nodes.filter(B=>!R.has(B)):t.nodes,b=ls(T,y);f.setGroups(b),p.setGroups(b);let g=y.size>0?T.filter(B=>!y.has(B.id)):T;o.setNodes(g,[...R]),w.setStill(R),a=zu(t.links,y,r.linkStrength),R.size>0&&t.links.forEach((B,_)=>{R.has(B.source)&&R.has(B.target)&&(a[_]=0)}),s.strength((B,_)=>a[_])}return A.isolate=(R,T=!0)=>{h=R,m.setFocus(h,null),d.setFactors(h,1,1);let b=T?R:new Set;M.size===0&&b.size===y.size&&[...b].every(g=>y.has(g))||(y=b,F())},A.freeze=R=>{let T=R??new Set;T.size===0&&M.size===0||(M=T,F())},A.focusCentre=R=>{m.setFocus(h,R)},A.settle=(R,T)=>{d.setFactors(h,R,T)},A.focusBounds=(R,T=x)=>{v.setBounds(T,R)},A.focusOutOfBounds=(R=0)=>v.outside(R),A.lengthScale=R=>{let T=Nn(R);T!==u&&(u=T,o.setStrength(l(),30*u),F())},A}function wo(e){return Math.min(e.margin,e.width/2,e.height/2)}function Vu(e,t,r){let a=wo(e);return[X(t,a,e.width-a),X(r,a,e.height-a)]}function $u(e,t,r){let a=wo(e),u=1/0;return t>1e-9?u=Math.min(u,(e.width-a-e.cx)/t):t<-1e-9&&(u=Math.min(u,(e.cx-a)/-t)),r>1e-9?u=Math.min(u,(e.height-a-e.cy)/r):r<-1e-9&&(u=Math.min(u,(e.cy-a)/-r)),Math.max(u,1e-6)}function Ku(e,t){return Math.max(e==="focus"?.05:1,t)}function qu(e){return Ku(e.mode,e.magnification)}var So={m:1,a:0};function Qu(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(So.m=Ku(e.mode,t.magnification),So.a=Math.min(1,t.amount),So)}function Sr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function Yu(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function ju(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let a=(e-1)*t+1;return Math.sqrt(e/(a*a)*(r/t))}function ps(e,t){return e*t/((e-1)*t+1)}function vs(e,t,r){let a=(e-1)*t+1;return Math.sqrt(e/(a*a)*(r/t))}function wr(e,t,r,a={x:0,y:0,scale:1}){let u=qu(e),l=Qu(e),s=t-e.cx,f=r-e.cy,m=Math.hypot(s,f);if(m<1e-9){let x=w=>w<1?1/w:w;return a.x=e.cx,a.y=e.cy,a.scale=l?ie(x(u),x(l.m),l.a):x(u),a}let h=s/m,p=f/m,o=$u(e,h,p),d=m/o,v;if(e.mode==="focus"){if(v=Sr(u,d),a.scale=ju(u,d,v),l){let x=Sr(l.m,d);v=ie(v,x,l.a),a.scale=ie(a.scale,ju(l.m,d,x),l.a)}}else v=ps(u,d),a.scale=vs(u,d,v);return a.x=e.cx+h*v*o,a.y=e.cy+p*v*o,a}function To(e,t,r){let a=qu(e),u=t-e.cx,l=r-e.cy,s=Math.hypot(u,l);if(s<1e-9)return[e.cx,e.cy];let f=u/s,m=l/s,h=$u(e,f,m),p,o=Qu(e);if(o){let d=s/h,v=0,x=d>1?Yu(Math.max(a,o.m),d):1;for(let w=0;w<50;w++){let y=(v+x)/2;ie(Sr(a,y),Sr(o.m,y),o.a)<d?v=y:x=y}p=(v+x)/2}else if(e.mode==="focus")p=Yu(a,s/h);else{let d=a>1?a/(a-1)*.999999999:1/0,v=Math.min(s/h,d);p=v/(a-(a-1)*v)}return[e.cx+f*p*h,e.cy+m*p*h]}function Ro(e,t){return!(e>1+1e-9)||!(t>0)?1:X((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Zu(e,t){let r=wo(e),a=X(t,0,1);return[e.cx-a*Math.max(e.cx-r,0),e.cy-a*Math.max(e.cy-r,0),e.cx+a*Math.max(e.width-r-e.cx,0),e.cy+a*Math.max(e.height-r-e.cy,0)]}function Ds(e){return 2/3*e}function Ju(e,t){return t>0?Me(Ds(t),t,e):1}function ei(e,t,r,a,u,l){let s=Math.max(r-e,0,e-u),f=Math.max(a-t,0,t-l);return Math.hypot(s,f)}function Bo(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var sn=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var ti=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${sn}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,ni=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,ri=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function oi(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${ai}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var mt=2048,ai=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${mt}, i / ${mt}), 0);\n}`,ui=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${sn}\n${ai}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,ii=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,li=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${sn}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,si=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,ci=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${sn}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,fi=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,di=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${sn}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,mi=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,hi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\nlayout(location = 4) in float a_scale;\nuniform vec3 u_bgPad;  // background padding across, up and down, corner radius (CSS px at scale 1)\nuniform vec4 u_bg;     // background colour, opacity\n${sn}\nout vec2 v_uv;\nout vec2 v_local;\nflat out vec4 v_uvRect;\nflat out vec4 v_box;\nflat out float v_scale;\nflat out float v_alpha;\nvoid main() {\n  // Without a background the quad is just the text\'s; with one it reaches past it by the padding.\n  vec2 pad = u_bg.a > 0.0 ? u_bgPad.xy * a_scale : vec2(0.0);\n  v_local = -pad + a_corner * (a_rect.zw + 2.0 * pad);\n  gl_Position = toClip(a_rect.xy + v_local);\n  v_uv = mix(a_uv.xy, a_uv.zw, v_local / max(a_rect.zw, vec2(1e-3)));\n  v_uvRect = a_uv;\n  v_box = vec4(a_rect.zw, pad);\n  v_scale = a_scale;\n  v_alpha = a_alpha;\n}`,pi=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_local;\nflat in vec4 v_uvRect;\nflat in vec4 v_box;   // text width, height, padding across, up and down (CSS pixels)\nflat in float v_scale;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_bg;\nuniform vec3 u_bgPad;\nout vec4 outColor;\nvoid main() {\n  // Sampled before any branch, so mipmapping sees every pixel of the quad; nothing is taken from\n  // outside the label\'s own text, where the atlas holds other labels.\n  float t = texture(u_atlas, clamp(v_uv, v_uvRect.xy, v_uvRect.zw)).a;\n  vec2 size = v_box.xy;\n  vec2 inside = step(vec2(0.0), v_local) * step(v_local, size);\n  t *= inside.x * inside.y;\n  float b = 0.0;\n  if (u_bg.a > 0.0) {\n    // A rounded box round the text, its edge smoothed over a pixel.\n    vec2 box = size * 0.5 + v_box.zw;\n    float r = min(u_bgPad.z * v_scale, min(box.x, box.y));\n    vec2 q = abs(v_local - size * 0.5) - box + r;\n    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n    b = u_bg.a * clamp(0.5 - d / max(fwidth(d), 1e-3), 0.0, 1.0);\n  }\n  // The text over its background, premultiplied.\n  vec4 col = vec4(u_color * t + u_bg.rgb * b * (1.0 - t), t + b * (1.0 - t)) * v_alpha;\n  if (col.a <= 0.0) discard;\n  outColor = col;\n}`;var Ct=class{constructor(t,r=64){pr(this,"stride",t);pr(this,"data");pr(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},On=13,Mo=4,ko=8,Io=9,Po=14,Go=10,Tr=[3,1,3],Fi=0,No=1,ze=.001,gs=.3,_s=.8,Fs=5,bs=10,xs=.15,ys=[0,0,0,.25];function Es(e){return xo(e.light)>xo(e.dark)?[...e.light,1]:ys}var Oo=24;function bi(e,t,r=0){if(e.count===0)return null;let a=e.data,u=1/0,l=1/0,s=-1/0,f=-1/0;for(let m=0;m<e.count*On;m+=On){let h=Math.max(a[m+5],a[m+6],r)+t;u=Math.min(u,Math.min(a[m+1],a[m+3])-h),s=Math.max(s,Math.max(a[m+1],a[m+3])+h),l=Math.min(l,Math.min(a[m+2],a[m+4])-h),f=Math.max(f,Math.max(a[m+2],a[m+4])+h)}return[u,l,s,f]}var As=0,vi=1,Di=2,Cs=3;function Lo(){return{glow:0,field:new Ct(On),cells:new Ct(Mo),lines:new Ct(ko),arrows:new Ct(Io),nodes:new Ct(Po)}}function Uo(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelBackground:[0,0,0,0],layers:[Lo(),Lo(),Lo()],labels:new Ct(Go)}}function cn(e){return Math.sqrt(Math.min(e,2))}var Ss={hideScale:0};function ws(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function xi(e,t,r,a=Ss){let u=cn(t.k);for(let l of e){let s=l.screen;wr(r,(l.sim.x??0)*t.k+t.x,(l.sim.y??0)*t.k+t.y,s),s.visibility=Ju(s.scale,a.hideScale),s.scale*=u;let f=l.reveal??1;f<1&&(s.visibility*=Me(0,1,f),l.revealPop&&(s.scale*=ws(f)))}}function Wo(e){return e<=1?e:Math.sqrt(e)}function zo(e,t,r){let a=new Set;for(let u of t)u.active=r!==null&&(u.source.sim.id===r||u.target.sim.id===r),u.active&&(a.add(u.source.sim.id),a.add(u.target.sim.id));r!==null&&a.add(r);for(let u of e)u.active=a.has(u.sim.id);return a}function yi(e,t,r){let a=!1,u=l=>{let s=l.active?1:0,f=jt(l.highlight??0,s,r);l.highlight=f,f!==s&&(a=!0)};for(let l of e)u(l);for(let l of t)u(l);return a}function jt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Ht(e){return e.highlight===void 0?e.active?1:0:Me(0,1,e.highlight)}function Ts(e,t){let r=1-X(t,0,1);return e?[0,r,1]:[r<1-ze?1:0,r,0]}function Yt(e){return e.sim.radius*e.screen.scale}function Ei(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Yt(e)+4}function Rs(e,t,r){let a=null,u=1/0;for(let l of e){if(!Ei(l,t,r))continue;let s=Math.hypot(t-l.screen.x,r-l.screen.y);s<u&&(a=l,u=s)}return a}function Bs(e,t,r){let a=e.labelBox;return!a||a.alpha<gs?!1:t>=a.left&&t<=a.right&&r>=a.top&&r<=a.bottom}function Ls(e,t,r){let a=null;for(let u of e)Bs(u,t,r)&&(!a||u.labelBox.order>a.labelBox.order)&&(a=u);return a}function Ai(e,t,r,a=null){return a&&Ei(a,t,r)?a:Ls(e,t,r)??Rs(e,t,r)}function Ci(e,t=Uo()){let{nodes:r,links:a,hoveredId:u,options:l,palette:s}=e,f=X(e.hoverAmount??(u!==null?1:0),0,1),m=F=>t.layers[F.active?Di:vi],h=(F,R)=>{let T=Ts(F.active,Ht(F));for(let b=0;b<Cs;b++){let g=T[b];g>ze&&R(t.layers[b],g)}};t.labelColor=s.dark,t.labelBackground=[...s.light,X(l.labelBackground??0,0,1)];for(let F of t.layers)F.field.reset(),F.cells.reset(),F.lines.reset(),F.arrows.reset(),F.nodes.reset();t.labels.reset();let p=_s*f,o=F=>p*(1-Ht(F)),d=yr(s.lightgray,s.light,p),v=yr(s.gray,s.light,p),x=(F,R,T)=>Xt(F,R,d,s.gray,Ht(T)),w=(F,R,T)=>Xt(F,R,v,s.gray,Ht(T));if(l.organic){let F=l.organicStyle==="cells"?"cells":"goo";t.membrane={style:F,blend:Fs*l.organicBlend,edgeWidth:Math.max(l.linkThickness,.5)/2,wall:Es(s)},t.lineHalfWidth=0,t.layers[As].glow=0,t.layers[vi].glow=l.organicGlow,t.layers[Di].glow=0;let R=F==="cells",T=R?Math.max(0,l.cellSize??bs):0,b=yr(s.lightgray,s.gray,.3);for(let g of r){let B=g.screen.visibility;if(B<=ze)continue;let _=o(g),C=Yt(g)+T;h(g,(L,W)=>{let E=L.field.alloc(),P=L.field.data;if(P[E]=0,P[E+1]=g.screen.x,P[E+2]=g.screen.y,P[E+3]=g.screen.x,P[E+4]=g.screen.y,P[E+5]=C,P[E+6]=C,P[E+10]=B,P[E+11]=B,P[E+12]=W,!R){Xt(P,E+7,g.stroke,s.light,_);return}Xt(P,E+7,d,b,Ht(g));for(let Ee=0;Ee<3;Ee++){let Xe=ie(g.stroke[Ee],s.light[Ee],_);P[E+7+Ee]=ie(P[E+7+Ee],Xe,xs)}let j=L.cells.alloc(),te=L.cells.data;te[j]=g.screen.x,te[j+1]=g.screen.y,te[j+2]=C*B,te[j+3]=0})}for(let g of a){if(!g.drawLine)continue;let B=g.source,_=g.target;B.screen.visibility<=ze&&_.screen.visibility<=ze||h(g,({field:C},L)=>{let W=C.alloc(),E=C.data;E[W]=1,E[W+1]=B.screen.x,E[W+2]=B.screen.y,E[W+3]=_.screen.x,E[W+4]=_.screen.y,E[W+5]=Yt(B)*.55,E[W+6]=Yt(_)*.55,x(E,W+7,g),E[W+10]=B.screen.visibility,E[W+11]=_.screen.visibility,E[W+12]=L})}}else if(t.membrane=null,t.lineHalfWidth=l.linkThickness/2,l.linkThickness>0)for(let F of a){if(!F.drawLine)continue;let R=Math.min(F.source.screen.visibility,F.target.screen.visibility);if(R<=ze)continue;let T=m(F).lines,b=T.alloc(),g=T.data;g[b]=F.source.screen.x,g[b+1]=F.source.screen.y,g[b+2]=F.target.screen.x,g[b+3]=F.target.screen.y,x(g,b+4,F),g[b+7]=R}if(l.arrows){let F=2*Math.sqrt(l.linkThickness);for(let R of a){let T=R.source.screen,b=R.target.screen,g=Math.min(T.visibility,b.visibility);if(g<=ze)continue;let B=b.x-T.x,_=b.y-T.y,C=Math.hypot(B,_),L=Yt(R.target)+1;if(!(C>L+4*F))continue;let W=B/C,E=_/C,P=m(R).arrows,j=P.alloc(),te=P.data;te[j]=b.x-W*L,te[j+1]=b.y-E*L,te[j+2]=W,te[j+3]=E,te[j+4]=F,w(te,j+5,R),te[j+8]=g}}let y=u===null?void 0:r.find(F=>F.sim.id===u);for(let F of r)F!==y&&gi(m(F).nodes,F,o(F),s.light);y&&gi(m(y).nodes,y,o(y),s.light);for(let F of r)F.labelBox&&(F.labelBox.alpha=0);let M=X(e.labelOpacity??1,0,1);if(M<=ze&&!r.some(F=>(F.labelPin??0)>ze))return t;let A=e.plainLabels===!0;for(let F of r)F!==y&&_i(t,F,l,f,M,e.bounds,A);return y&&_i(t,y,l,f,M,e.bounds,A),t}function gi(e,t,r,a){let u=t.screen.visibility;if(u<=ze)return;let l=Yt(t),s=e.alloc(),f=e.data;f[s]=t.screen.x,f[s+1]=t.screen.y,f[s+2]=l,f[s+3]=t.shape,Xt(f,s+4,t.fill,a,r),Xt(f,s+7,t.stroke,a,r),f[s+10]=l*t.strokeFactor,f[s+11]=u,f[s+12]=r,f[s+13]=Si(t)?t.imageLayer:-1}function Si(e){return e.imageLayer!=null&&e.imageLayer>=0}function _i(e,t,r,a,u,l,s=!1){if(Si(t))return;let f=s?0:Ht(t),m=a*(1-Ht(t)),h=X(t.labelPin??0,0,1)*(1-m),p=Wo(t.screen.scale),o=s?1-m:1-a,d=f<1&&o>0?Wu(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*o:0,v=Math.max(u*ie(d,1,f),h*t.screen.visibility);if(v<=ze)return;let x=Math.max(f,h),w=x>0?ie(p,Math.max(p,1),x):p;Ms(e,t,w,v,l,h>ze)}function Ms(e,t,r,a,u,l=!1){let s=t.label;if(!s||s.w<=0)return;let f=s.w*r,m=s.h*r,h=Yt(t),p=t.screen.x-f/2,o=t.screen.y+h+5*r;if(u){if(!l&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>u.width||t.screen.y-h>u.height))return;let M=u.padding;p=X(p,M,Math.max(M,u.width-M-f)),o+m>u.height-M&&(o=t.screen.y-h-5*r-m),o=Math.max(o,M)}let d=t.labelBox??(t.labelBox={left:0,top:0,right:0,bottom:0,alpha:0,order:0}),v=Tr[0]*r,x=Tr[1]*r;d.left=p-v,d.top=o-x,d.right=p+f+v,d.bottom=o+m+x,d.alpha=a,d.order=e.labels.count;let w=e.labels.alloc(),y=e.labels.data;y[w]=p,y[w+1]=o,y[w+2]=f,y[w+3]=m,y[w+4]=s.u0,y[w+5]=s.v0,y[w+6]=s.u1,y[w+7]=s.v1,y[w+8]=a,y[w+9]=r}var Li=2,Is=1,Ps=new Uint32Array(4),Gs=new Float32Array([1]),wi=5,Ti=["u_size"];function Ns(e,t,r){let a=e.createProgram();if(!a)throw new Error("Could not create a WebGL program");let u=[];for(let[l,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let f=e.createShader(l);if(!f)throw new Error("Could not create a WebGL shader");e.shaderSource(f,s),e.compileShader(f),e.attachShader(a,f),u.push(f)}return e.linkProgram(a),{program:a,shaders:u}}function Os(e,t,r){return t?r.every(a=>e.getProgramParameter(a.program,t.COMPLETION_STATUS_KHR)):!0}function Us(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let a=r.shaders.map(u=>e.getShaderInfoLog(u)).filter(Boolean);throw new Error("Shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...a].join(`\n`))}for(let r of t){for(let a of r.names)r.u[a]=e.getUniformLocation(r.program,a);for(let a of r.shaders)e.deleteShader(a);r.shaders=[]}}function Ri(e,t,r,a){let u=[];function l(b){let g=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,new Float32Array(b),e.STATIC_DRAW),u.push(g),g}let s=l([-1,-1,1,-1,-1,1,1,1]),f=l([0,0,1,0,0,1,1,1]),m=l([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function p(b,g,B){let{program:_,shaders:C}=Ns(e,b,g),L={program:_,vao:e.createVertexArray(),u:{},names:B,shaders:C};return h.push(L),L}function o(b,g){e.bindVertexArray(b),e.bindBuffer(e.ARRAY_BUFFER,g),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function d(b,g,B,_,C,L){let W=p(b,g,[...Ti,...L]);o(W.vao,B);let E=e.createBuffer();u.push(E),e.bindBuffer(e.ARRAY_BUFFER,E);for(let[P,j,te]of C)e.enableVertexAttribArray(P),e.vertexAttribPointer(P,j,e.FLOAT,!1,_*4,te*4),e.vertexAttribDivisor(P,1);return e.bindVertexArray(null),{...W,instances:E}}let v=d(li,si,s,ko,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),x=d(ci,fi,m,Io,[[1,4,0],[2,1,4],[3,4,5]],[]),w=d(di,mi,s,Po,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),y=d(hi,pi,f,Go,[[1,4,0],[2,4,4],[3,1,8],[4,1,9]],["u_atlas","u_color","u_bg","u_bgPad"]),M=e.createTexture();e.bindTexture(e.TEXTURE_2D,M),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let A=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,A),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function F(b,g=e.NEAREST){let B=e.createTexture();return e.bindTexture(e.TEXTURE_2D,B),e.texStorage2D(e.TEXTURE_2D,1,b,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,g),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),B}function R(){let b=[F(e.R32UI),F(e.R32UI)],g=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,g),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let B=!0,_=b.map(L=>{let W=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,W),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,L,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,g),B&&(B=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),W});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!B){for(let L of _)e.deleteFramebuffer(L);for(let L of b)e.deleteTexture(L);return e.deleteRenderbuffer(g),null}let C=p(ui,ii,[...Ti,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return o(C.vao,s),e.bindVertexArray(null),{pass:C,ids:b,fbos:_,depth:g,data:[]}}let T=null;if(a&&e.getExtension("EXT_color_buffer_float")){let b=F(e.RGBA16F,e.LINEAR),g=F(e.R16F,e.LINEAR),B=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,B),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,b,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,g,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let _=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),_){let C=d(ti,ni,s,On,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),L=a==="cells"?R():null,W=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];L&&W.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let E=p(ri,oi(!!L),W);T={field:C,fbo:B,texture:b,opacity:g,composite:E,cells:L}}else e.deleteFramebuffer(B),e.deleteTexture(b),e.deleteTexture(g)}return{buffers:u,programs:h,unchecked:!0,membrane:T,line:v,arrow:x,node:w,label:y,atlas:M,images:A}}function Bi(e,t){for(let u of t.buffers)e.deleteBuffer(u);let r=t.membrane;for(let u of t.programs){e.deleteProgram(u.program),e.deleteVertexArray(u.vao);for(let l of u.shaders)e.deleteShader(l)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let a=r?.cells;if(a){for(let u of a.fbos)e.deleteFramebuffer(u);for(let u of a.ids)e.deleteTexture(u);for(let u of a.data)u&&e.deleteTexture(u.texture);e.deleteRenderbuffer(a.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Mi(e,t,r,a,u){let l=Math.max(1,Math.round(t*a)),s=Math.max(1,Math.round(r*a)),f=Math.min(a,Is),m=Math.max(1,Math.round(t*f)),h=Math.max(1,Math.round(r*f));e.width=l,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let p=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!p)return null;let o=p,d=o.getExtension("KHR_parallel_shader_compile"),v=Ri(o,m,h,u),x=null,w=0,y=[],M=[],A=!1;function F(){!v||!x||(o.bindTexture(o.TEXTURE_2D,v.atlas),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,x),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.generateMipmap(o.TEXTURE_2D),R(o.TEXTURE_2D))}function R(E){o.texParameteri(E,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(E,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(E,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(E,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}let T=1;function b(){let E=v;if(!E||w===0||y.length===0)return;M.length!==y.length&&(o.deleteTexture(E.images),E.images=o.createTexture(),o.bindTexture(o.TEXTURE_2D_ARRAY,E.images),T=Math.floor(Math.log2(w))+1,o.texStorage3D(o.TEXTURE_2D_ARRAY,T,o.RGBA8,w,w,y.length),R(o.TEXTURE_2D_ARRAY),M=y.map(()=>null)),o.bindTexture(o.TEXTURE_2D_ARRAY,E.images),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let P=!1;y.forEach((j,te)=>{!j||j===M[te]||(o.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,te,w,w,1,o.RGBA,o.UNSIGNED_BYTE,j),M[te]=j,P=!0)}),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),P&&o.generateMipmap(o.TEXTURE_2D_ARRAY)}function g(E){E.preventDefault(),v=null}function B(){if(!A)try{v=Ri(o,m,h,u),M=[],F(),b(),W.onRestored?.()}catch(E){console.error("[Graph] Could not restore WebGL:",E)}}e.addEventListener("webglcontextlost",g),e.addEventListener("webglcontextrestored",B);function _(E,P){o.bindBuffer(o.ARRAY_BUFFER,E.instances),o.bufferData(o.ARRAY_BUFFER,P.view(),o.DYNAMIC_DRAW)}function C(E){o.useProgram(E.program),o.uniform2f(E.u.u_size??null,t,r)}function L(E,P,j){if(!E.every(Number.isFinite))return[0,0,P,j];let te=P/t,Ee=j/r,Xe=Math.max(0,Math.floor(E[0]*te)-1),Vt=Math.min(P,Math.ceil(E[2]*te)+1),St=Math.max(0,Math.floor(E[1]*Ee)-1),ht=Math.min(j,Math.ceil(E[3]*Ee)+1);return Vt<=Xe||ht<=St?null:[Xe,j-ht,Vt-Xe,ht-St]}let W={get organicSupported(){return!!v?.membrane},maxTextureSize:Math.min(4096,o.getParameter(o.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,o.getParameter(o.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(E){x=E,F()},setImages(E,P){E!==w&&(M=[]),w=E,y=P.slice(),b()},ready(){if(A||!v||o.isContextLost()||!v.unchecked)return!0;if(!Os(o,d,v.programs))return!1;v.unchecked=!1;try{Us(o,v.programs)}catch(E){throw Bi(o,v),v=null,E}return!0},render(E){if(A||!v||o.isContextLost()||!W.ready())return;let P=v,j=1/a;o.viewport(0,0,l,s),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.enable(o.BLEND);let te=E.membrane,Ee=Math.max(te?.blend??0,.001);function Xe(V,De,q){let Se=Math.max(1,Math.ceil(q.count/mt)),Q=V.data[De];(!Q||Q.rows<Se)&&(Q&&o.deleteTexture(Q.texture),Q={texture:o.createTexture(),rows:Math.max(Se,2*(Q?.rows??0))},V.data[De]=Q,o.bindTexture(o.TEXTURE_2D,Q.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA32F,mt,Q.rows,0,o.RGBA,o.FLOAT,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST)),o.bindTexture(o.TEXTURE_2D,Q.texture);let pe=Math.floor(q.count/mt),Ue=q.count-pe*mt;if(pe>0&&o.texSubImage2D(o.TEXTURE_2D,0,0,0,mt,pe,o.RGBA,o.FLOAT,q.data,0),Ue>0){let He=pe*mt*Mo;o.texSubImage2D(o.TEXTURE_2D,0,0,pe,Ue,1,o.RGBA,o.FLOAT,q.data,He)}return Q.texture}function Vt(V,De,q){let Se=Xe(V,q,De.cells),Q=V.pass;o.disable(o.BLEND),o.enable(o.DEPTH_TEST),o.depthFunc(o.LESS),C(Q),o.uniform1i(Q.u.u_cells??null,2),o.uniform1i(Q.u.u_first??null,3),o.uniform1f(Q.u.u_reach??null,Oo),o.uniform1f(Q.u.u_depthScale??null,.5/(t+r)**2),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,Se),o.bindVertexArray(Q.vao);for(let pe of[0,1])o.bindFramebuffer(o.FRAMEBUFFER,V.fbos[pe]),o.clearBufferuiv(o.COLOR,0,Ps),o.clearBufferfv(o.DEPTH,0,Gs),De.cells.count!==0&&(o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,V.ids[pe===0?1:0]),o.uniform1f(Q.u.u_skipFirst??null,pe),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,De.cells.count));return o.disable(o.DEPTH_TEST),o.enable(o.BLEND),Se}function St(V,De,q){if(!te)return;let Se=7*Ee+2,Q=bi(De.field,Se,te.edgeWidth),pe=Q&&L(Q,l,s),Ue=Q&&L(Q,m,h);if(!pe||!Ue)return;o.enable(o.SCISSOR_TEST),o.viewport(0,0,m,h),o.scissor(Ue[0],Ue[1],Ue[2],Ue[3]),o.bindFramebuffer(o.FRAMEBUFFER,V.fbo),o.clear(o.COLOR_BUFFER_BIT);let He=V.field;_(He,De.field),C(He),o.uniform1f(He.u.u_pad??null,Se),o.uniform1f(He.u.u_blend??null,Ee),o.uniform1f(He.u.u_edge??null,te.edgeWidth),o.blendFunc(o.ONE,o.ONE),o.bindVertexArray(He.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,De.field.count);let rt=V.cells,Ye=rt?Vt(rt,De,q):null;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,l,s),o.scissor(pe[0],pe[1],pe[2],pe[3]),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA);let ve=V.composite;o.useProgram(ve.program),o.uniform2f(ve.u.u_canvas??null,l,s),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,V.texture),o.uniform1i(ve.u.u_field??null,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,V.opacity),o.uniform1i(ve.u.u_opacity??null,1),o.uniform1f(ve.u.u_blend??null,Ee),o.uniform1f(ve.u.u_dpr??null,a),o.uniform1f(ve.u.u_glow??null,De.glow),rt&&Ye&&(o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,Ye),o.uniform1i(ve.u.u_cells??null,2),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,rt.ids[0]),o.uniform1i(ve.u.u_first??null,3),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,rt.ids[1]),o.uniform1i(ve.u.u_second??null,4),o.uniform2f(ve.u.u_size??null,t,r),o.uniform1f(ve.u.u_wall??null,te.edgeWidth),o.uniform4f(ve.u.u_wallTint??null,...te.wall),o.uniform1f(ve.u.u_reach??null,Oo)),o.bindVertexArray(ve.vao),o.drawArrays(o.TRIANGLES,0,3),o.disable(o.SCISSOR_TEST)}function ht(V,De){if(V.field.count>0&&P.membrane&&St(P.membrane,V,De),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),V.lines.count>0){let q=P.line;_(q,V.lines),C(q),o.uniform1f(q.u.u_halfWidth??null,E.lineHalfWidth),o.uniform1f(q.u.u_aa??null,j),o.bindVertexArray(q.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,V.lines.count)}if(V.arrows.count>0){let q=P.arrow;_(q,V.arrows),C(q),o.bindVertexArray(q.vao),o.drawArraysInstanced(o.TRIANGLES,0,6,V.arrows.count)}if(V.nodes.count>0){let q=P.node;_(q,V.nodes),C(q),o.uniform1f(q.u.u_aa??null,j),o.activeTexture(o.TEXTURE0+wi),o.bindTexture(o.TEXTURE_2D_ARRAY,P.images),o.uniform1i(q.u.u_images??null,wi),o.bindVertexArray(q.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,V.nodes.count)}}if(E.layers.forEach(ht),E.labels.count>0&&x){let V=P.label;_(V,E.labels),C(V),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,P.atlas),o.uniform1i(V.u.u_atlas??null,0);let De=E.labelColor;o.uniform3f(V.u.u_color??null,De[0],De[1],De[2]);let q=E.labelBackground;o.uniform4f(V.u.u_bg??null,q[0],q[1],q[2],q[3]);let[Se,Q,pe]=Tr;o.uniform3f(V.u.u_bgPad??null,Se,Q,pe),o.bindVertexArray(V.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,E.labels.count)}o.bindVertexArray(null),o.disable(o.BLEND)},destroy(){A||(A=!0,e.removeEventListener("webglcontextlost",g),e.removeEventListener("webglcontextrestored",B),v&&!o.isContextLost()&&Bi(o,v),v=null,o.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return W}var ki="static/graphExternalLinks",Ii="static/graphConfig",Pi="static/graphLinkImages";function Gi(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.3,a=1,u=.5,l=.5,s=.12,f=.02,m=1e3/60,h=1.5,p=.1,o=.05,d=4,v=.05,x=.8,w=.3;function y(b,g){return typeof b=="number"&&isFinite(b)?b:g}function M(b){var g=Array.isArray(b)?b[0]:b,B=Array.isArray(b)?b[1]:b;return g>0&&B>0?[g/2,B/2]:null}function A(){var b=bu(),g=bo();return g&&b.startsWith(g.replace(/^\\//,""))&&(b=b.slice(g.replace(/^\\//,"").length),b.startsWith("/")&&(b=b.slice(1))),b}function F(b){var g=document.querySelector(\'script[src="\'+b+\'"]\');return g?Promise.resolve():new Promise(function(B,_){var C=document.createElement("script");C.src=b,C.crossOrigin="anonymous",C.onload=B,C.onerror=_,document.head.appendChild(C)})}function R(b,g){b.textContent=g,b.style.display="flex",b.style.alignItems="center",b.style.justifyContent="center",b.style.color="var(--gray)",b.style.fontSize="0.9rem"}F("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){T()}).catch(function(b){console.error("[Graph] Failed to load libraries:",b);for(var g=document.querySelectorAll(".graph-container"),B=0;B<g.length;B++)R(g[B],"Graph could not load. Check your network connection.")});function T(){var b=window.d3;if(!b){console.error("[Graph] Libraries not loaded");return}var g="graph-visited",B="graph-hide-tags",_=!1;try{_=localStorage.getItem(B)==="true"}catch{}function C(k){_=k;try{localStorage.setItem(B,k?"true":"false")}catch{}}function L(){Ho(),fn()&&Br()}var W=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',E=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\',P=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>\';function j(k,Z,Y,U,ke){var de=document.createElement("button");return de.type="button",de.className=Z,de.innerHTML=Y,de.setAttribute("data-tooltip",U),de.setAttribute("aria-label",U),de.addEventListener("click",ke),k.appendChild(de),de}function te(k,Z){var Y=j(k,"graph-tags-toggle",W,Z?"Show tags":"Hide tags",function(){C(!_),L()});Y.setAttribute("aria-pressed",Z?"true":"false"),Y.setAttribute("aria-label","Hide tags")}var Ee=new Map;function Xe(k,Z){return Ee.has(k)||Ee.set(k,fetch(xr(k+".json")).then(function(Y){return Y.ok?Y.json():{}}).catch(function(Y){return console.warn("[Graph] Could not load "+Z+":",Y),{}})),Ee.get(k)}function Vt(k){return/^https?:\\/\\//i.test(k)?k:xr(k)}function St(){return new Set(JSON.parse(localStorage.getItem(g)||"[]"))}function ht(k){var Z=St();Z.add(k),localStorage.setItem(g,JSON.stringify(Array.from(Z)))}function V(k,Z){if(!k)return Z;var Y=document.createElement("div");Y.style.color=k,Y.style.position="absolute",Y.style.visibility="hidden",document.body.appendChild(Y);var U=getComputedStyle(Y).color;return Y.remove(),U||Z}function De(k){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(k).catch(function(){}),new Promise(function(Z){setTimeout(Z,1500)})])}async function q(k,Z,Y,U){var ke=!!U;U=U||{};var de=qe(Z);de===""&&(de="index");var Lr=St();yu(k);function ot(){return Y!==void 0&&Y!==pe}if(ot())return function(){};var me=JSON.parse(k.dataset.cfg||"{}");if(U.baseConfig==="global"||U.baseConfig==="local"){var Oi=await Xe(Ii,"the graph settings");if(ot())return function(){};var Mr=Oi[U.baseConfig==="local"?"localGraph":"globalGraph"];Mr&&typeof Mr=="object"?me=Gi(Mr,me):console.warn("[Graph] No graph settings to start from; using the defaults.")}var at=me.display||{},Ui=me.forces||{},Wi=me.drag,dn=ke||me.focusNodes===!0,Yo=X(y(me.scale,1),.1,3),zi=X(y(me.fontSize,1),.2,2),jo=me.zoom===!0,Hn=jo&&(!ke||U.zoom===!0),Vo=X(y(me.maxZoomOut,25),1,100)/100,$o=X(y(me.maxZoomIn,400),100,1600)/100,Ko=!ke&&me.homeButton===!0,qo=!ke&&me.locateButton===!0,Xi=!ke&&me.focusCurrentOnOpen===!0,mn=typeof me.homePage=="string"?me.homePage.trim():"";mn=qe(mn.replace(/^\\/+/,"").replace(/\\.md$/i,"")),mn===""&&(mn="index");function Qo(n,i){return i?X(n,i[0],i[1]):n}function ge(n){return Qo(y(at[n],Gn[n]),Gu[n])}function Hi(n){return typeof at[n]=="boolean"?at[n]:Gn[n]}function wt(n){return Qo(y(Ui[n],yo[n]),Nu[n])}var Zo=at.graphStyle==="cells"||at.graphStyle==="goo"||at.graphStyle==="none"?at.graphStyle:Gn.graphStyle,hn={organic:Zo!=="none",organicStyle:Zo==="goo"?"goo":"cells",cellSize:ge("cellSize"),organicBlend:ge("organicBlend"),organicGlow:ge("organicGlow"),linkThickness:ge("linkThickness"),arrows:Hi("arrows"),textFadeThreshold:ge("textFadeThreshold"),labelBackground:ge("labelBackground")},Yi=getComputedStyle(document.documentElement),Jo=Yi.getPropertyValue("--bodyFont").trim()||"sans-serif",kr=zi*15,ji=De(kr+"px "+Jo),Vi=me.showExternalLinks!==!1?Xe(ki,"external links"):Promise.resolve({}),$i=me.showLinkImages!==!1?Xe(Pi,"link images"):Promise.resolve({}),Ir;try{var ea=await fetchData;Ir=new Map;for(var ta in ea)Ir.set(qe(ta),ea[ta])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var Pr=!ke&&!!me.showTags&&me.tagToggle!==!1,na=Pr&&_,Ki=await Vi||{},qi=await $i||{};if(ot())return function(){};for(var le=Hu({data:Ir,externalLinks:Ki,slug:de,depth:me.depth,showTags:!!me.showTags,hideTags:na,nodeSize:ge("nodeSize"),linkImages:qi,imageSize:ge("imageSize")}),Ie=new Map,Yn=0;Yn<le.nodes.length;Yn++)Ie.set(le.nodes[Yn].id,le.nodes[Yn]);var Pe=null;if(Array.isArray(U.initial)&&(Pe=new Set(U.initial.filter(function(n){return Ie.has(n)}))),U.positions)for(var ra in U.positions){var Gr=Ie.get(ra),pn=U.positions[ra];Gr&&pn&&isFinite(pn[0])&&isFinite(pn[1])&&(Gr.x=pn[0],Gr.y=pn[1])}function ut(n){return Pe===null||Pe.has(n)}function Qi(){return Pe===null?le:{nodes:le.nodes.filter(function(n){return Pe.has(n.id)}),links:le.links.filter(function(n){return Pe.has(n.source.id)&&Pe.has(n.target.id)}),linkKeys:le.linkKeys}}var oa=Math.max(0,wt("linkDistance")),Tt=Nn(U.spacing),Rt=oa*Tt,jn={centreStrength:Eo(wt("centreForce")),chargeStrength:Ou(wt("repelForce")),linkStrength:Eo(wt("linkForce")),linkDistance:Rt,lengthScale:Tt};if(await ji,ot())return function(){};var it={};function aa(){var n=getComputedStyle(document.documentElement);function i(c,D){return Eu(V(n.getPropertyValue(c).trim(),D))}it.secondary=i("--secondary","#c792ea"),it.tertiary=i("--tertiary","#82aaff"),it.gray=i("--gray","#6c6c6c"),it.lightgray=i("--lightgray","#d4d4d4"),it.dark=i("--dark","#1a1a1a"),it.light=i("--light","#f5f5f5")}aa();var J=k.offsetWidth,ee=k.offsetHeight||250,Nr=Math.min(window.devicePixelRatio||1,Li),ne=document.createElement("canvas");ne.style.display="block",ne.style.touchAction="none",k.appendChild(ne);var je=null;try{je=Mi(ne,J,ee,Nr,hn.organic?hn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!je)return ne.remove(),R(k,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};hn.organic=hn.organic&&je.organicSupported;var Or=null,Ur=null;if(Ko||qo||Pr){var Bt=document.createElement("div");Bt.className="graph-controls",k.appendChild(Bt),Ko&&(Or=j(Bt,"graph-home",E,"Go to the home page",Za)),qo&&(Ur=j(Bt,"graph-locate",P,"Go to the current page",Ja)),Pr&&te(Bt,na)}var se=at.lensMode==="follow"?"focus":at.lensMode==="fixed"||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Wr=ge("lensMagnification"),lt=Wr,zr=ge("lensReach"),Xr=ge("lensPull"),ua=zr>0?1-Xr:1,ia=ge("lensTransition"),la=ge("nodeSpacing"),sa=ge("lensEdgePan"),Zi=ge("hoverFade"),Ji=ge("scrollSpeed"),ca=wt("simulationStopTime"),Hr=wt("stopAfter")*1e3,fa=wt("stopEnergy")/100,vn=Math.min(ge("lensInset"),Math.min(J,ee)/3),el={hideScale:ge("lensHideScale")},tl=1-ge("lensSmoothing")/100,da=Ro(lt,a),nl=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Lt=!1,Vn=0,ma=Pu(le.nodes.map(function(n){return n.text}),kr,Jo,Nr,je.maxTextureSize,Wo(lt*cn(2)),ge("labelWidth")*kr);je.setLabelAtlas(ma.canvas);function Yr(n){var i=it[n.tint];n.stroke=i,n.fill=n.hollow||n.imageLayer!=null?it.light:i}for(var $n=[],pt=new Map,Kn=0;Kn<le.nodes.length;Kn++){var vt=le.nodes[Kn],ha=vt.tag||vt.external,jr={sim:vt,screen:{x:0,y:0,scale:1,visibility:0},shape:vt.external?No:Fi,tint:vt.id===de||vt.external?"secondary":Lr.has(vt.id)?"tertiary":"gray",hollow:ha,fill:null,stroke:null,strokeFactor:ha?.25:0,label:ma.rects[Kn],active:!1,highlight:0,labelPin:0,reveal:1};Yr(jr),$n.push(jr),pt.set(vt.id,jr)}for(var $t=$n.filter(function(n){return!!n.sim.image}).slice(0,je.maxImageLayers),Vr=0,$r=0;$r<$t.length;$r++)Vr=Math.max(Vr,$t[$r].sim.radius);var pa=Lu(Vr*lt*cn(2),Nr,$t.length),Kr=$t.map(function(){return null}),qn=!1;$t.forEach(function(n,i){ku(Vt(n.sim.image)).then(function(c){if(!(wn||!c)){var D=Mu(c,pa,{shape:n.shape===No?"diamond":"disc",ring:s});D&&(Kr[i]=D,qn=!0,Ut())}})});function rl(){je.setImages(pa,Kr),$t.forEach(function(n,i){Kr[i]&&(n.imageLayer=i,n.strokeFactor=s,Yr(n))})}for(var Qn=0,qr=0;qr<le.nodes.length;qr++)Qn=Math.max(Qn,le.nodes[qr].radius);var ol=le.links.map(function(n){var i=le.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:pt.get(n.source.id),target:pt.get(n.target.id),drawLine:!(i&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),Qr,_e,Qe,We;function va(){Qr=Qi(),_e=Qr.nodes,Qe=$n.filter(function(n){return ut(n.sim.id)}),We=ol.filter(function(n){return ut(n.source.sim.id)&&ut(n.target.sim.id)})}var re,Da;function ga(){re=Co(b,Qr,jn),re.stop(),Da=re.force("link"),Et=null,Sn=!0}va(),ga();var Fe={mode:se,width:J,height:ee,margin:vn,cx:J/2,cy:ee/2,magnification:se==="focus"?1:lt,mix:se==="focus"?{magnification:lt,amount:0}:null},Dn=[J/2,ee/2],Dt=1,Ze=null,Kt=se==="focus"?0:1,qt=Kt,N={k:1,x:J/2,y:ee/2},Qt=!0,ye=null,ce=[0,0],Re=null,Je=null,Zn=!1,Mt=1,kt=1,Be=null,It=1,Ce=null,et=null;function Zt(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=0;i<_e.length;i++){var c=_e[i];c.x<n.minX&&(n.minX=c.x),c.x>n.maxX&&(n.maxX=c.x),c.y<n.minY&&(n.minY=c.y),c.y>n.maxY&&(n.maxY=c.y)}return n}function gn(){var n=Zt();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function al(n){return Math.min(Qn*cn(n),Math.min(J,ee)/8)}function _a(n,i){var c=2*(vn+Math.min(i,Math.min(J,ee)/8)),D=Math.max(J-c,1)/Math.max(n.maxX-n.minX,1),S=Math.max(ee-c,1)/Math.max(n.maxY-n.minY,1);return X(Math.min(D,S,1)*Yo,e,t)}function ul(n){if(!(la>0)||_e.length<2)return 0;var i=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),c=Math.min(la/Math.sqrt(i/_e.length),1)*Yo;return X(c,e,t)}function Zr(n,i){return Math.max(n/2-vn-al(i),1)/i}function Jn(n,i,c,D,S,I){var z=Zr(D,S);return c-i<=2*z?I?X(n,c-z,i+z):(i+c)/2:X(n,i+z,c-z)}function Fa(n,i,c){return Je?[Jn(Je[0],n.minX,n.maxX,J,i,c),Jn(Je[1],n.minY,n.maxY,ee,i,c)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function _n(){return[(J/2-N.x)/N.k,(ee/2-N.y)/N.k]}var ba=!!U.stableFit;function il(n){var i=Math.max(J/2-vn,1),c=Math.max(ee/2-vn,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-i),minY:Math.min(isFinite(n.minY)?n.minY:0,-c),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,i),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,c)}}function Jr(n){var i=n||Zt();if(ba&&(i=il(i)),!isFinite(i.minX))return Zn=!1,{k:Mt,base:1,x:J/2,y:ee/2};var c=_a(i,0);c=_a(i,Qn*cn(c));var D=c;c=Math.max(c,ul(i));var S=eo(c);Zn=S>D*(1+1e-6);var I=se==="scroll"&&ye?ye:Fa(i,S);return{k:S,base:c,x:J/2-S*I[0],y:ee/2-S*I[1]}}function eo(n){return X(n*Mt,e,t)}function ll(n){if(Mt===kt)return Ce||(Be=null),!1;var i=Qt?1:Er(w,n),c=Math.exp(ie(Math.log(Mt),Math.log(kt),i));return Math.abs(c/kt-1)<.001&&(c=kt),Mt=c,!0}function xa(n){var i=To(Fe,Be.screen[0],Be.screen[1]);return[Be.world[0]+(J/2-i[0])/n,Be.world[1]+(ee/2-i[1])/n]}function ya(n,i){if(kt=X(n,Vo,$o),Be=null,i){var c=Pt(i[0],i[1]);isFinite(c[0])&&isFinite(c[1])&&(Be={screen:i,world:c})}Be&&(et=null,Re=null),ae()}function Ea(n,i,c){return n<c?-Me(0,1,(c-n)/c):n>i-c?Me(0,1,(n-(i-c))/c):0}function sl(n,i){if(Zn)return!0;if(!n||!(N.k>0)||!isFinite(i.minX))return!1;var c=_n(),D=Zr(J,N.k),S=Zr(ee,N.k);return i.minX<c[0]-D||i.maxX>c[0]+D||i.minY<c[1]-S||i.maxY>c[1]+S}function cl(n,i,c){if(!(sa>0)||!Ge||!Lt||Ne)return!1;var D=Math.min(sa,Math.min(J,ee)/3),S=Ea(Ge[0],J,D),I=Ea(Ge[1],ee,D);if(S===0&&I===0||!sl(i,c))return!1;var z=x*Math.min(J,ee)*n/1e3/Math.max(N.k,1e-9),H=Je||_n(),G=[Jn(H[0]+S*z,c.minX,c.maxX,J,N.k,i),Jn(H[1]+I*z,c.minY,c.maxY,ee,N.k,i)];Je=G;var $=Math.abs(G[0]-H[0])+Math.abs(G[1]-H[1])>1e-9;return $&&(et=null),$}function Aa(){return!et||!xt(et)?!1:(Je=[et.x,et.y],!0)}function fl(n){var i=Qt?1:Er(tl,n),c=Qt?1:n/ia,D=!1,S=.15;Ze&&(Ze.t=Qt?1:jt(Ze.t,1,n/Ze.ms),dl(ie(Ze.from,Ze.to,Me(0,1,Ze.t))),Ze.t>=1&&(Ze=null),D=!0);var I=ll(n);if(I&&(D=!0),Qt){Aa();var z=Jr();Fn(z.k,z.x,z.y),It=z.base,D=!0}else if(se==="scroll"){if(Re&&!O){var H=ye||gn(),G=to(Re.at()),$=ie(H[0],G[0],i),he=ie(H[1],G[1],i);ye=[$,he],Math.hypot(G[0]-$,G[1]-he)*N.k*lt<.5&&(ye=Re.release?null:G,Re.hold||(Re=null))}var oe=Gt()?It:ie(It,Jr().base,S);It=oe;var K=eo(oe);Be&&(ye=to(xa(K)));var we=ye||gn();Fn(K,J/2-K*we[0],ee/2-K*we[1])&&(D=!0)}else{var Ae=ue||Gt()&&!Ne,be=Zt(),xe=cl(n,Ae,be),Te=Aa(),ct=Jr(be),on=Ae?It:ie(It,ct.base,S);It=on;var $e=eo(on);if(Be&&(Je=xa($e)),!Ae||xe||I||Be||Te)if(Je){var Ke=Fa(be,$e,Ae),Tn=J/2-$e*Ke[0],Oe=ee/2-$e*Ke[1],Rn=Ae&&!Te||xe||Be;(Rn?Fn($e,Tn,Oe):Fn($e,ie(N.x,Tn,S),ie(N.y,Oe,S)))&&(D=!0)}else Fn($e,ie(N.x,ct.x,S),ie(N.y,ct.y,S))&&(D=!0)}if(se==="focus"){var Wt=Vu(Fe,Dn[0],Dn[1]),nt=ue?1:i,Bn=ie(Fe.cx,Wt[0],nt),Ln=ie(Fe.cy,Wt[1],nt),zt=ie(Fe.magnification,Dt,i);(Math.abs(zt-Dt)<.001||Kt>=1)&&(zt=Dt);var an=jt(Kt,qt,c);(Math.abs(Bn-Fe.cx)>.01||Math.abs(Ln-Fe.cy)>.01||an!==Kt||zt!==Fe.magnification)&&(D=!0),Fe.cx=Bn,Fe.cy=Ln,Kt=an,Fe.magnification=zt,Fe.mix.amount=Me(0,1,Kt)}else if(!O&&(ce[0]!==0||ce[1]!==0)){Ca(ce[0]*n,ce[1]*n);var Mn=Math.pow(.94,n/16);ce[0]*=Mn,ce[1]*=Mn,Math.hypot(ce[0],ce[1])<.01&&(ce=[0,0]),D=!0}var hr=!nl||Lt||O?1:0,kn=jt(Vn,hr,c);return kn!==Vn&&(D=!0),Vn=kn,Qt=!1,D}function dl(n){lt=n,da=Ro(n,a),Fe.mix?Fe.mix.magnification=n:Fe.magnification=n}function Fn(n,i,c){var D=Math.abs(n-N.k)>N.k*1e-4||Math.abs(i-N.x)>.01||Math.abs(c-N.y)>.01;return N={k:n,x:i,y:c},D}function to(n){var i=Zt();return isFinite(i.minX)?[X(n[0],i.minX,i.maxX),X(n[1],i.minY,i.maxY)]:n}function Ca(n,i){ye||(ye=gn());var c=Ji/(N.k*lt),D=[ye[0]-n*c,ye[1]-i*c];ye=to(D),ye[0]!==D[0]&&(ce[0]=0),ye[1]!==D[1]&&(ce[1]=0)}function Pt(n,i){var c=To(Fe,n,i);return[(c[0]-N.x)/N.k,(c[1]-N.y)/N.k]}var Le=null,bn=[],tt=!0,O=null,ue=null,xn=!1,gt=null,yn=new Set,er=new Set,Ge=null,En=null,tr=0,no=!1;je.onRestored=ae;function ro(){return Le!==null&&pt.get(Le)||null}function Gt(){return xn&&!cr?null:ro()}var oo=null,nr=new Set;function ao(){var n=Gt();n!==oo&&(En=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,An(),Jt(.2),ae())}function ml(){xn&&(xn=!1,et=null,ao())}function Jt(n){re.alpha()<n&&(re.alpha(n),uo())}var Sa=[performance.now(),performance.now()],rr=[0,0],or=[1/0,1/0];function uo(n){for(var i=performance.now(),c=0;c<(n?1:2);c++)Sa[c]=i,rr[c]=0,or[c]=1/0}function wa(n,i){var c=Math.min(ca,Hr),D=Hr>0?Ao(i-Sa[n],Hr-c,c):1;return Math.min(D,Ao(i-or[n],0,ca))}function hl(n){if(fa>0){for(var i=!!(Gt()||ue),c=i?er:null,D=[0,0],S=0;S<_e.length;S++){var I=_e[S],z=(I.vx||0)*(I.vx||0)+(I.vy||0)*(I.vy||0);isFinite(z)&&(D[c&&c.has(I.id)?0:1]+=z)}for(var H=0;H<2;H++)D[H]>rr[H]?rr[H]=D[H]:or[H]===1/0&&D[H]<fa*rr[H]&&(or[H]=n)}}function An(){var n=Gt();n!==oo&&nr.clear(),oo=n;var i=ue||(n?n.sim:null);gt&&gt!==i&&(gt.fx=null,gt.fy=null),i&&i!==gt&&(i.fx=i.x,i.fy=i.y),gt=i,er=ue?n&&n.sim===ue?yn:pl(ue.id):n?yn:new Set,re.isolate(er),re.focusCentre(n||ue?En:null),re.alphaTarget(ue?.3:n?.18:0),uo(),Sn=!0}function pl(n){for(var i=new Set([n]),c=0;c<We.length;c++){var D=We[c];D.source.sim.id===n?i.add(D.target.sim.id):D.target.sim.id===n&&i.add(D.source.sim.id)}return i}function _t(n){if(n!==Le){Le=n,yn=zo(Qe,We,n);var i=ro();En=i&&isFinite(i.sim.x)&&isFinite(i.sim.y)?[i.sim.x,i.sim.y]:null,se==="scroll"&&n!==null&&!ye&&(ye=gn()),An(),Jt(.2),se==="focus"&&(ne.style.cursor=ar(Ge&&tn(Ge))),ae(),typeof U.onHover=="function"&&bn.push(n)}}function Ta(n){return!(typeof U.canOpen=="function"&&!U.canOpen(n))}function ar(n){if(!n)return"";var i=dn&&n.sim.id!==Le;return i||Ta(n.sim.id)?"pointer":""}function Ra(n){Ta(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=xr(n.id))}function en(n){var i=ne.getBoundingClientRect();return[n.clientX-i.left,n.clientY-i.top]}function tn(n){return Ai(Qe,n[0],n[1],ro())}function Ba(n){return Le!==null&&!(n&&yn.has(n.sim.id))}function La(n){if(ne.setPointerCapture)try{ne.setPointerCapture(n)}catch{}}function Ma(n){if(O&&n.pointerId!==O.id){n.pointerType==="touch"&&vl(n);return}if(!(O||n.pointerType==="mouse"&&n.button!==0)){Ut();var i=en(n);Ge=i,n.pointerType!=="touch"&&(Lt=!0);var c=tn(i),D=se==="focus"&&(dn?Ba(c):!c&&Le!==null);ml(),O={id:n.pointerId,start:i,last:i,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:se==="scroll"&&Math.hypot(ce[0],ce[1])>f,clearsOnly:D},ce=[0,0],La(n.pointerId),se==="focus"?(Dn=i,Ne||(qt=1,Dt=ua),D?_t(null):(c&&Wi&&n.pointerType==="mouse"&&(ue=c.sim,An(),Jt(.3)),dn?(c&&c.sim.id!==Le&&(O.selects=!0),_t(c?c.sim.id:null)):_t(null))):(Re=null,ae())}}function ka(n){if(Pa(n)){Dl(n);return}Ut();var i=en(n);if(Ge=i,!O||n.pointerId!==O.id){if(n.pointerType==="touch")return;Lt||ae(),Lt=!0,ne.style.cursor=ar(tn(i));return}var c=i[0]-O.last[0],D=i[1]-O.last[1],S=Math.max(n.timeStamp-O.lastTime,1);O.last=i,O.lastTime=n.timeStamp,Math.hypot(i[0]-O.start[0],i[1]-O.start[1])>6&&(O.moved=!0),se==="focus"?Dn=i:O.moved&&(Ca(c,D),ce=[.7*ce[0]+.3*c/S,.7*ce[1]+.3*D/S]),ae()}function ur(n){if(Pa(n)){gl(n);return}if(!(!O||n.pointerId!==O.id)){Ut();var i=en(n),c=!O.moved&&!O.stopsFling&&!O.clearsOnly&&n.timeStamp-O.startTime<500,D=!!O.selects;if(n.timeStamp-O.lastTime>80&&(ce=[0,0]),ue&&(ue=null,An()),O=null,se==="focus"&&n.pointerType!=="mouse"&&(qt=0,Dt=1),n.type==="pointerup"&&c){var S=tn(i);if(se==="scroll"){if(S&&(!dn||S.sim.id===Le))Ra(S.sim);else if(Ba(S))_t(null);else if(S){_t(S.sim.id);var I=S.sim;Re={at:function(){return[I.x,I.y]},hold:!0}}else{_t(null);var z=Pt(i[0],i[1]);isFinite(z[0])&&isFinite(z[1])&&(Re={at:function(){return z}})}Re&&(ce=[0,0])}else S&&(!dn||!D&&S.sim.id===Le)&&Ra(S.sim)}n.pointerType!=="touch"&&(ne.style.cursor=ar(tn(i))),ae()}}function vl(n){if(!(!Hn||Ce||ue)){var i=en(n),c=Ia(O.last,i),D=Pt(c[0],c[1]);!isFinite(D[0])||!isFinite(D[1])||(Ut(),Ce={id:n.pointerId,at:i,d0:Math.max(Ga(i),1),z0:Mt,world:D},O.moved=!0,ce=[0,0],Re=null,et=null,La(n.pointerId),Na())}}function Ia(n,i){return[(n[0]+i[0])/2,(n[1]+i[1])/2]}function Pa(n){return!!Ce&&(n.pointerId===O.id||n.pointerId===Ce.id)}function Ga(n){return Math.hypot(n[0]-O.last[0],n[1]-O.last[1])}function Dl(n){var i=en(n);n.pointerId===Ce.id?Ce.at=i:(O.last=i,O.lastTime=n.timeStamp),Na()}function Na(){var n=Ga(Ce.at);Mt=kt=X(Ce.z0*n/Ce.d0,Vo,$o),Be={screen:Ia(O.last,Ce.at),world:Ce.world},ae()}function gl(n){n.pointerId===O.id&&(O.id=Ce.id,O.start=O.last=Ce.at,O.startTime=O.lastTime=n.timeStamp),Ce=null,Be=null,ce=[0,0],ae()}function ir(n){n.preventDefault();var i=n.deltaMode===1?.05:n.deltaMode?1:.002,c=-n.deltaY*i*(n.ctrlKey?10:1);!isFinite(c)||c===0||ya(kt*Math.pow(2,c),en(n))}function Oa(n){O||n.pointerType==="touch"||(Ge=null,Lt=!1,ae(),ne.style.cursor="")}function Ua(n){se!=="focus"||n.pointerType==="touch"||O&&n.pointerId===O.id||(nn=[n.clientX,n.clientY],Wa=!!Bt&&n.target instanceof Node&&Bt.contains(n.target),za())}var Wa=!1;function za(){if(nn){var n=ne.getBoundingClientRect(),i=n.left,c=n.top,D=n.left+n.width,S=n.top+n.height;if(Ne&&Ne.box){var I=n.left+n.width/2,z=n.top+n.height/2;i=I-Ne.box[0],D=I+Ne.box[0],c=z-Ne.box[1],S=z+Ne.box[1]}var H=ei(nn[0],nn[1],i,c,D,S),G,$;Ne?(G=1-Ne.pull*Bo(H,zr),$=0):Wa?(G=1,$=0):(G=H>0?1-Xr*Bo(H,zr):ua,$=H>0?0:1),!($===0&&qt===0&&G===1&&Dt===1)&&(Dn=[nn[0]-n.left,nn[1]-n.top],Dt=G,qt=$,ae())}}function Xa(){O||(Lt=!1,qt=0,Dt=1,ae())}ne.addEventListener("pointerdown",Ma),ne.addEventListener("pointermove",ka),ne.addEventListener("pointerup",ur),ne.addEventListener("pointercancel",ur),ne.addEventListener("pointerleave",Oa),Hn&&ne.addEventListener("wheel",ir,{passive:!1}),window.addEventListener("pointermove",Ua,{passive:!0}),document.documentElement.addEventListener("mouseleave",Xa);var Ha=Uo(),Nt={nodes:Qe,links:We,hoveredId:null,options:hn,palette:it,bounds:{width:J,height:ee,padding:4},labelOpacity:0,hoverAmount:0,plainLabels:se==="scroll"};function _l(){if(se==="scroll"||nr.size===0||!Gt()||!(N.k>0)){re.focusBounds(null);return}var n=Zu(Fe,da);re.focusBounds([(n[0]-N.x)/N.k,(n[1]-N.y)/N.k,(n[2]-N.x)/N.k,(n[3]-N.y)/N.k],nr)}var Ya=Math.max(0,y(U.revealFade,600)),lr=!1,Ft=[],st=new Set,Ot=null,sr=[],bt=[],Cn=null,io=0,Ve=null,Ne=null,nn=null;function ja(n,i){return typeof n=="string"?n:typeof n=="function"?n(i):n&&typeof n=="object"?n[i]:null}function xt(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function Va(){for(var n=0,i=0,c=0,D=0;D<_e.length;D++)xt(_e[D])&&(n+=_e[D].x,i+=_e[D].y,c++);return c>0?[n/c,i/c]:null}function Fl(n,i,c,D,S){if(n.vx=0,n.vy=0,!xt(n)){if(D){var I=Pt(J/2,ee/2);if(isFinite(I[0])&&isFinite(I[1])){var z=Math.random()*2*Math.PI,H=1/Math.max(N.k,1e-9);n.x=I[0]+Math.cos(z)*H,n.y=I[1]+Math.sin(z)*H;return}}var G=i!=null&&ut(i)?Ie.get(i):null;if(!xt(G)){G=null;for(var $=0;$<le.links.length&&!G;$++){var he=le.links[$],oe=he.source===n?he.target:he.target===n?he.source:null;oe&&ut(oe.id)&&xt(oe)&&(G=oe)}}var K,we,Ae,be;if(G)we=G.x,Ae=G.y,K=S&&Math.hypot(we-S[0],Ae-S[1])>=1?Math.atan2(Ae-S[1],we-S[0]):Math.random()*2*Math.PI,K+=(Math.random()-.5)*(Math.PI/1.5),be=G.radius+n.radius+4;else{var xe=Zt();we=S?S[0]:0,Ae=S?S[1]:0,K=Math.random()*2*Math.PI,be=isFinite(xe.minX)?Math.hypot(xe.maxX-xe.minX,xe.maxY-xe.minY)/2+Math.max(Rt,30):Math.random()*10}if(n.x=we+Math.cos(K)*be,n.y=Ae+Math.sin(K)*be,c&&G){var Te=Math.max(.6*Rt,3*(G.radius+n.radius))/1.5;n.vx=Math.cos(K)*Te,n.vy=Math.sin(K)*Te}}}function $a(n){var i=re.alpha();re.stop(),va(),Nt.nodes=Qe,Nt.links=Ka(),ga(),re.alpha(Math.max(i,n)),yn=zo(Qe,We,Le),An(),ae()}function bl(){if(Ft.length!==0){var n=Ft;if(Ft=[],Pe===null){for(var i=0;i<n.length;i++)n[i].resolve();return}for(var c=Va(),D=0,S=0;S<n.length;S++){var I=n[S],z=I.ids,H={nodes:[],whenSeen:I.whenSeen,pending:I.whenSeen,resolve:I.resolve};if(bt.push(H),I.whenSeen){sr.push({request:I,wait:H});continue}for(var G=0;G<z.length;G++){var $=z[G],he=Ie.get($);if(!(!he||Pe.has($))){var oe=!!I.pop;Fl(he,ja(I.from,$),oe,!!I.centre,c),Pe.add($),fr.add($),nr.add($);var K=pt.get($);K.revealMs=Math.max(0,y(I.fade,Ya)),K.revealPop=oe,K.highlight=0,K.reveal=K.revealMs>0?0:1,K.reveal<1&&(lr=!0),H.nodes.push(K),D++}}}!Ot&&sr.length>0&&qa(),D!==0&&$a(.3)}}function Ka(){return st.size===0?We:We.filter(function(n){return!st.has(n.source)&&!st.has(n.target)})}function qa(){var n=sr.shift(),i=new Map,c=[];function D(In){var ft={};for(var ru in In)ft[ru]=In[ru];return delete ft.index,ft.vx=0,ft.vy=0,ft.fx=null,ft.fy=null,i.set(In.id,ft),c.push(ft),ft}for(var S=[],I=0;I<_e.length;I++){var z=_e[I];if(xt(z)){var H=D(z);H.fx=z.x,H.fy=z.y,S.push([z,z.x,z.y])}}for(var G=[],$=n.request,he=0;he<$.ids.length;he++){var oe=$.ids[he];!Ie.has(oe)||Pe.has(oe)||i.has(oe)||(D(Ie.get(oe)),G.push(oe))}for(var K=new Map,we=0;we<le.links.length;we++){var Ae=le.links[we],be=Ae.source.id,xe=Ae.target.id;!i.has(be)||!i.has(xe)||(K.has(be)||K.set(be,[]),K.has(xe)||K.set(xe,[]),K.get(be).push(xe),K.get(xe).push(be))}for(var Te=Va(),ct=Zt(),on=new Set(S.map(function(In){return In[0].id})),$e=0;$e<G.length;$e++){for(var Ke=i.get(G[$e]),Tn=ja($.from,Ke.id),Oe=on.has(Tn)?i.get(Tn):null,Rn=K.get(Ke.id)||[],Wt=0;Wt<Rn.length&&!Oe;Wt++)on.has(Rn[Wt])&&(Oe=i.get(Rn[Wt]));var nt;if(Oe){nt=Te&&Math.hypot(Oe.x-Te[0],Oe.y-Te[1])>=1?Math.atan2(Oe.y-Te[1],Oe.x-Te[0]):Math.random()*2*Math.PI,nt+=(Math.random()-.5)*(Math.PI/1.5);var Bn=Oe.radius+Ke.radius+4;Ke.x=Oe.x+Math.cos(nt)*Bn,Ke.y=Oe.y+Math.sin(nt)*Bn}else{nt=Math.random()*2*Math.PI;var Ln=isFinite(ct.minX)?Math.hypot(ct.maxX-ct.minX,ct.maxY-ct.minY)/2+Math.max(Rt,30):Math.random()*10;Ke.x=(Te?Te[0]:0)+Math.cos(nt)*Ln,Ke.y=(Te?Te[1]:0)+Math.sin(nt)*Ln}on.add(Ke.id)}for(var zt=[],an=0;an<le.links.length;an++){var Mn=le.links[an],hr=i.get(Mn.source.id),kn=i.get(Mn.target.id);hr&&kn&&zt.push({source:hr,target:kn})}var mo=Co(b,{nodes:c,links:zt,linkKeys:le.linkKeys},jn);mo.stop(),mo.alpha(1),Ot={sim:mo,copyById:i,fresh:G,shown:S,job:n}}function xl(){if(Ot){var n=Ot.sim,i=performance.now()+d;do n.tick();while(n.alpha()>=o&&performance.now()<i);n.alpha()<o&&yl()}}function yl(){var n=Ot;Ot=null;for(var i=0,c=0,D=0;D<n.shown.length;D++)i+=n.shown[D][0].x-n.shown[D][1],c+=n.shown[D][0].y-n.shown[D][2];n.shown.length>0&&(i/=n.shown.length,c/=n.shown.length);for(var S=n.job.request,I=n.job.wait,z=0,H=0;H<n.fresh.length;H++){var G=n.fresh[H];if(!Pe.has(G)){var $=Ie.get(G),he=n.copyById.get(G);$.x=he.x+i,$.y=he.y+c,$.vx=0,$.vy=0,Pe.add(G);var oe=pt.get(G);oe.revealMs=Math.max(0,y(S.fade,Ya)),oe.revealPop=!!S.pop,oe.highlight=0,oe.reveal=0,st.add(oe),I.nodes.push(oe),z++}}I.pending=!1,z>0&&(se==="scroll"?!ye&&!Re&&(ye=_n()):Je||(Je=_n()),$a(v)),sr.length>0&&qa(),ae()}function El(){var n=!1;st.forEach(function(i){var c=i.screen,D=i.sim.radius*c.scale;c.x+D<0||c.y+D<0||c.x-D>J||c.y-D>ee||(st.delete(i),i.reveal=i.revealMs>0?0:1,i.reveal<1&&(lr=!0),n=!0)}),n&&(Nt.links=Ka(),tt=!0)}function Al(){for(var n=[],i=0;i<bt.length;i++){var c=bt[i],D=!c.pending&&c.nodes.every(function(S){return S.reveal>=1||st.has(S)});D?c.resolve():n.push(c)}bt=n}function Cl(n){if(!lr)return!1;for(var i=!1,c=0;c<Qe.length;c++){var D=Qe[c];D.reveal>=1||st.has(D)||(D.reveal=jt(D.reveal,1,n/D.revealMs),D.reveal<1&&(i=!0))}return lr=i,!0}var yt=null;function Qa(){yt&&yt!==gt&&yt!==ue&&(yt.fx=null,yt.fy=null),yt=null}function Sl(n){var i=!1,c=Cn!==null&&ut(Cn)?Ie.get(Cn):null;if(!c||!xt(c)||!Ge||O||!(io>0)||c===gt||c===ue){Qa();return}yt!==c&&Qa(),yt=c;var D=Ge[0],S=Ge[1];Ve&&(D=J/2+Ve[0]*Math.tanh((D-J/2)/Ve[0]),S=ee/2+Ve[1]*Math.tanh((S-ee/2)/Ve[1]));var I=Pt(D,S),z=I[0]-c.x,H=I[1]-c.y,G=Math.hypot(z,H);if(isFinite(G)&&G>=.5){var $=G*Er(.04,n),he=io*n/1e3/Math.max(N.k,1e-9),oe=Math.min(G,$,he);c.x+=z/G*oe,c.y+=H/G*oe,i=!0}if(Ve){var K=wr(Fe,c.x*N.k+N.x,c.y*N.k+N.y),we=X(K.x,J/2-Ve[0],J/2+Ve[0]),Ae=X(K.y,ee/2-Ve[1],ee/2+Ve[1]);if(we!==K.x||Ae!==K.y){var be=Pt(we,Ae);isFinite(be[0])&&isFinite(be[1])&&(c.x=be[0],c.y=be[1],i=!0)}}if(c.fx=c.x,c.fy=c.y,!!i){ae();for(var xe=0;xe<We.length;xe++)if(We[xe].source.sim===c||We[xe].target.sim===c){Jt(.05);break}}}function wl(){if(bn.length!==0){var n=bn;bn=[];for(var i=0;i<n.length;i++)try{U.onHover(n[i])}catch(c){console.error("[Graph] Director error:",c)}}}var lo={nodes:function(){return le.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return le.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return Ie.has(n)&&ut(n)},reveal:function(n,i,c){var D={ids:[].concat(n||[]),from:i,fade:c&&c.fade,pop:!!(c&&c.pop),centre:!!(c&&c.centre),whenSeen:!!(c&&c.whenSeen),resolve:null},S=new Promise(function(I){D.resolve=I});return Ft.push(D),ae(),S},follow:function(n,i,c){Cn=n??null,io=y(i,120),Ve=M(c),ae()},lensOutside:function(n){n?Ne={box:M(n.box),pull:X(y(n.pull,Xr),0,.9)}:Ne=null,za(),ae()},magnify:function(n,i){var c=n==null?Wr:X(y(n,Wr),1,16),D=Math.max(0,y(i,ia));Ze={from:lt,to:c,t:0,ms:D},ae()},lensMode:function(){return se},unfocus:function(){xn=!1,et=null,_t(null),ce=[0,0],se==="scroll"&&(Re={at:gn,release:!0}),ae()},focus:function(n){if(n==null){lo.unfocus();return}var i=pt.get(n);if(!(!i||!ut(n))){if(xn=!0,_t(n),ao(),ce=[0,0],se==="scroll"){var c=i.sim;Re={at:function(){return[c.x,c.y]},hold:!0}}else ne.style.cursor=ar(Ge?tn(Ge):null);ae()}},setStableFit:function(n){ba=!!n,ae()},pinLabel:function(n,i){var c=pt.get(n);c&&(c.labelPin=i===!1?0:typeof i=="number"?X(i,0,1):1,ae())},positions:function(){for(var n={},i=0;i<_e.length;i++)xt(_e[i])&&(n[_e[i].id]=[_e[i].x,_e[i].y]);return n},spacing:function(n){var i=Nn(n);i!==Tt&&(Tt=i,Rt=oa*Tt,jn.linkDistance=Rt,jn.lengthScale=Tt,re.lengthScale(Tt),Da.distance(Rt),Jt(r),ae())},hovered:function(){return Le},allowZoom:function(n){Hn=jo&&!!n,Hn?ne.addEventListener("wheel",ir,{passive:!1}):(ne.removeEventListener("wheel",ir),Ce=null)}};function so(n,i){!Ie.has(n)&&Ie.has(n+"/")&&(n=n+"/");var c=Ie.get(n);!c||!ut(n)||(i&&ya(1),lo.focus(n),se==="focus"&&(et=c))}function Za(){so(mn,!0)}function Ja(){so(de,!1)}Xi&&so(de,!0);var Et=null,Sn=!1,cr=!1,fr=new Set;function eu(){return!cr&&re.alpha()<o&&(cr=!0,ao()),cr}function Tl(){if(eu()){if(fr.size>0&&re.alpha()<o&&(fr.clear(),Sn=!0),!Zn||!(N.k>0)){Et&&(Et=null,re.freeze(null));return}var n=_n();if(!(Et&&!Sn&&Math.abs(n[0]-Et.x)*N.k<p*J&&Math.abs(n[1]-Et.y)*N.k<p*ee&&Math.abs(N.k/Et.k-1)<p)){Sn=!1;for(var i=h*J/2/N.k,c=h*ee/2/N.k,D=new Set,S=0;S<_e.length;S++){var I=_e[S];I===ue||I.id===Cn||er.has(I.id)||fr.has(I.id)||(Math.abs(I.x-n[0])>i||Math.abs(I.y-n[1])>c)&&D.add(I.id)}Et={x:n[0],y:n[1],k:N.k},re.freeze(D)}}}var wn=!1,co=!1,rn=performance.now(),dr=!0;function Ut(){!co||wn||(co=!1,rn=performance.now()-m,requestAnimationFrame(fo))}function ae(){tt=!0,Ut()}function tu(){aa(),$n.forEach(Yr),ae()}document.addEventListener("themechange",tu);var mr=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){dr=n[n.length-1].isIntersecting,dr&&Ut()}):null;mr&&mr.observe(ne);function Rl(){try{return je.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),nu(),R(k,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function fo(n){if(!wn){var i=X((n||performance.now())-rn,0,50);rn=n||performance.now(),wl();var c=fl(i);if(c&&(tt=!0),bl(),Cl(i)&&(tt=!0),Sl(i),Tl(),ue&&O){var D=Pt(O.last[0],O.last[1]),S=Math.hypot(D[0]-ue.x,D[1]-ue.y);S>l/Math.max(N.k,1e-9)&&(uo(!0),Jt(.3)),ue.fx=ue.x=D[0],ue.fy=ue.y=D[1],En=[D[0],D[1]],re.focusCentre(En),tt=!0}var I=!1;_l();var z=wa(1,rn);if(Gt()||ue){var H=wa(0,rn),G=z;re.settle(H,G);var $=u/Math.max(N.k,1e-9);I=H===0&&G===0&&!re.focusOutOfBounds($)}else re.settle(1,z),z===0&&(I=!0,re.alpha(0));if(!I&&re.alpha()>=re.alphaMin()&&(re.tick(),hl(rn),tt=!0),xl(),eu(),qn&&(qn=!1,rl(),tt=!0),(tt||no)&&dr&&Rl()){tt=!1,xi(Qe,N,Fe,el),st.size>0&&El(),bt.length>0&&Al();var he=i/Zi,oe=Le!==null?1:0;tr=jt(tr,oe,he),no=yi(Qe,We,he)||tr!==oe,Nt.hoveredId=Le,Nt.hoverAmount=Me(0,1,tr),Nt.labelOpacity=Me(0,1,Vn),Ci(Nt,Ha),je.render(Ha)}if(!wn){var K=dr&&(tt||no)||c||Ft.length>0||Ot!==null||bn.length>0||qn||!I&&re.alpha()>=re.alphaMin();K?requestAnimationFrame(fo):co=!0}}}if(typeof U.attach=="function")try{U.attach(lo)}catch(n){console.error("[Graph] Director error:",n)}function nu(){wn=!0,re.stop();for(var n=0;n<bt.length;n++)bt[n].resolve();for(var i=0;i<Ft.length;i++)Ft[i].resolve();bt=[],Ft=[],ne.removeEventListener("pointerdown",Ma),ne.removeEventListener("pointermove",ka),ne.removeEventListener("pointerup",ur),ne.removeEventListener("pointercancel",ur),ne.removeEventListener("pointerleave",Oa),ne.removeEventListener("wheel",ir),Or&&Or.removeEventListener("click",Za),Ur&&Ur.removeEventListener("click",Ja),window.removeEventListener("pointermove",Ua),document.documentElement.removeEventListener("mouseleave",Xa),document.removeEventListener("themechange",tu),mr&&mr.disconnect(),je.destroy()}return fo(),nu}var Se=[],Q=[],pe=0,Ue=0;function He(){for(var k=0;k<Se.length;k++)Se[k]();Se=[]}function rt(){Ue++;for(var k=0;k<Q.length;k++)Q[k]();Q=[]}var Ye=[],ve=[],Un=null,Wn=null,zn=null;function Ni(k,Z){for(var Y=k.composedPath?k.composedPath():[k.target],U=0;U<Y.length;U++)if(Y[U].matches&&Y[U].matches(Z))return!0;return!1}function Rr(){rt();for(var k=0;k<Ye.length;k++){Ye[k].classList.remove("active");var Z=Ye[k].closest(".sidebar");Z&&(Z.style.zIndex="")}}function fn(){for(var k=0;k<Ye.length;k++)if(Ye[k].classList.contains("active"))return!0;return!1}function Br(){rt();for(var k=Ue,Z=A(),Y=0;Y<Ye.length;Y++){var U=Ye[Y];U.classList.add("active");var ke=U.closest(".sidebar");ke&&(ke.style.zIndex="1");var de=U.querySelector(".global-graph-container");de&&(function(Lr){q(Lr,Z,void 0).then(function(ot){k!==Ue?ot():Q.push(ot)}).catch(function(ot){console.error("[Graph] Global render error:",ot)})})(de)}}function Xo(){fn()?Rr():Br()}function Ho(){He();var k=++pe,Z=A();ht(qe(Z));for(var Y=document.querySelectorAll(".graph-container"),U=0;U<Y.length;U++)(function(ke){q(ke,Z,k).then(function(de){k===pe&&Se.push(de)}).catch(function(de){console.error("[Graph] Local render error:",de)})})(Y[U])}function Xn(k){var Z=k.detail?k.detail.url:A();if(ht(qe(Z)),Ho(),Ye=Array.from(document.querySelectorAll(".global-graph-outer")),zn)for(var Y=0;Y<ve.length;Y++)ve[Y].removeEventListener("click",zn);ve=Array.from(document.querySelectorAll(".global-graph-icon")),zn=function(){Xo()};for(var Y=0;Y<ve.length;Y++)ve[Y].addEventListener("click",zn);Un&&document.removeEventListener("click",Un),Un=function(U){fn()&&!Ni(U,".global-graph-container, .global-graph-icon")&&Rr()},document.addEventListener("click",Un),Wn&&document.removeEventListener("keydown",Wn),Wn=function(U){if(U.key==="Escape"){fn()&&Rr();return}U.key==="g"&&(U.ctrlKey||U.metaKey)&&!U.shiftKey&&(U.preventDefault(),Xo())},document.addEventListener("keydown",Wn),fn()&&Br()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){Xn({detail:{url:A()}})}):Xn({detail:{url:A()}}),document.addEventListener("prenav",function(){He(),rt()}),document.addEventListener("nav",Xn),document.addEventListener("render",Xn),window.quartzGraph={version:1,recolours:!0,render:function(k,Z,Y){return q(k,Z,void 0,Y||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

// src/components/scripts/obsidian.ts
var defaultDisplayOptions = {
  arrows: false,
  textFadeThreshold: 1,
  labelWidth: 10,
  labelBackground: 0.6,
  nodeSize: 1,
  linkThickness: 3,
  imageSize: 1,
  graphStyle: "cells",
  cellSize: 10,
  organicBlend: 1,
  organicGlow: 0.25,
  lensMode: "auto",
  lensMagnification: 3,
  lensReach: 500,
  lensPull: 0.4,
  lensInset: 25,
  lensHideScale: 0.9,
  lensSmoothing: 70,
  lensTransition: 500,
  scrollSpeed: 2,
  nodeSpacing: 40,
  lensEdgePan: 60,
  hoverFade: 250
};
var defaultForceOptions = {
  centreForce: 0.52,
  repelForce: 10,
  linkForce: 0.5,
  linkDistance: 30,
  simulationStopTime: 1e3,
  stopAfter: 5,
  stopEnergy: 1e-3
};
var globalDisplayOptions = {
  ...defaultDisplayOptions,
  linkThickness: 5,
  lensMagnification: 4,
  lensPull: 0.85,
  nodeSpacing: 60,
  lensHideScale: 0.95,
  lensSmoothing: 65,
  hoverFade: 1e3
};
var globalForceOptions = {
  ...defaultForceOptions,
  repelForce: 12,
  linkForce: 0.65,
  linkDistance: 250
};

// src/components/scripts/shared.ts
var externalLinksSlug = "static/graphExternalLinks";
var graphConfigSlug = "static/graphConfig";
var linkImagesSlug = "static/graphLinkImages";
function mergeGraphConfig(defaults, overrides) {
  return {
    ...defaults,
    ...overrides,
    display: { ...defaults.display, ...overrides?.display },
    forces: { ...defaults.forces, ...overrides?.forces }
  };
}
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
var localGraphDefaults = {
  drag: false,
  zoom: false,
  maxZoomIn: 400,
  maxZoomOut: 25,
  homeButton: false,
  homePage: "index",
  locateButton: false,
  focusCurrentOnOpen: false,
  depth: 1,
  scale: 1,
  fontSize: 1,
  showTags: true,
  tagToggle: true,
  showExternalLinks: true,
  showLinkImages: true,
  focusNodes: false,
  display: defaultDisplayOptions,
  forces: defaultForceOptions
};
var defaultOptions = {
  localGraph: localGraphDefaults,
  // The whole graph, focusing on a highlighted neighbourhood. It zooms, and it opens on the
  // current page, highlighted, with buttons that go to the home page and back to it.
  globalGraph: {
    ...localGraphDefaults,
    drag: true,
    depth: -1,
    focusNodes: true,
    zoom: true,
    homeButton: true,
    locateButton: true,
    focusCurrentOnOpen: true,
    display: globalDisplayOptions,
    forces: globalForceOptions
  }
};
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
function resolveGraphOptions(userOpts) {
  return {
    localGraph: mergeGraphConfig(defaultOptions.localGraph, userOpts?.localGraph),
    globalGraph: mergeGraphConfig(defaultOptions.globalGraph, userOpts?.globalGraph)
  };
}
var globalGraphLabel = "Open global graph";
var Graph_default = ((userOpts) => {
  const Graph = ({ displayClass, cfg }) => {
    const { localGraph, globalGraph } = resolveGraphOptions(userOpts);
    return /* @__PURE__ */ u2("div", { class: classNames(displayClass, "graph"), children: [
      /* @__PURE__ */ u2("h3", { children: i18n(cfg.locale ?? "en-US").components.graph.title }),
      /* @__PURE__ */ u2("div", { class: "graph-outer", style: sizeStyle(localGraph), children: [
        /* @__PURE__ */ u2("div", { class: "graph-container", "data-cfg": JSON.stringify(localGraph) }),
        /* @__PURE__ */ u2(
          "button",
          {
            type: "button",
            class: "global-graph-icon",
            "aria-label": globalGraphLabel,
            "data-tooltip": globalGraphLabel,
            children: /* @__PURE__ */ u2(
              "svg",
              {
                xmlns: "http://www.w3.org/2000/svg",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "aria-hidden": "true",
                children: [
                  /* @__PURE__ */ u2("polyline", { points: "15 3 21 3 21 9" }),
                  /* @__PURE__ */ u2("polyline", { points: "9 21 3 21 3 15" }),
                  /* @__PURE__ */ u2("line", { x1: "21", y1: "3", x2: "14", y2: "10" }),
                  /* @__PURE__ */ u2("line", { x1: "3", y1: "21", x2: "10", y2: "14" })
                ]
              }
            )
          }
        )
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
function simplifySlug(fp) {
  const res = stripSlashes(trimSuffix(fp, "index"), true);
  return res.length === 0 ? "/" : res;
}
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
function endsWith(s2, suffix) {
  return s2 === suffix || s2.endsWith("/" + suffix);
}
function trimSuffix(s2, suffix) {
  if (endsWith(s2, suffix)) {
    s2 = s2.slice(0, -suffix.length);
  }
  return s2;
}
function stripSlashes(s2, onlyStripPrefix) {
  if (s2.startsWith("/")) {
    s2 = s2.substring(1);
  }
  if (!onlyStripPrefix && s2.endsWith("/")) {
    s2 = s2.slice(0, -1);
  }
  return s2;
}

// src/emitter.ts
var httpUrl = /^https?:\/\//i;
var otherScheme = /^([a-z][a-z\d+\-.]*:|\/\/)/i;
function pageUrl(slug2) {
  return "https://quartz.invalid/" + simplifySlug(slug2).replace(/^\/+/, "");
}
function withoutFragment(url) {
  return url.split("#")[0] ?? url;
}
function collapseSpace(text) {
  return text.replace(/\s+/g, " ").trim();
}
function* listedPages(content) {
  for (const [tree, file] of content) {
    const data = file.data ?? {};
    if (data.unlisted === true || !data.slug) continue;
    yield [tree, data.slug];
  }
}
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
function firstImage(el) {
  for (const child of el.children) {
    if (child.type !== "element") continue;
    if (child.tagName === "img" && typeof child.properties?.src === "string") return child;
    const nested = firstImage(child);
    if (nested) return nested;
  }
  return null;
}
function imageAlt(el) {
  const alt = firstImage(el)?.properties?.alt;
  return typeof alt === "string" ? collapseSpace(alt) : "";
}
function resolveImageSrc(src, slug2) {
  const trimmed = src.trim();
  if (!trimmed) return null;
  if (httpUrl.test(trimmed)) return trimmed;
  if (otherScheme.test(trimmed)) return null;
  const url = new URL(trimmed, pageUrl(slug2));
  const path2 = url.pathname.replace(/^\/+/, "");
  return path2 ? path2 + url.search : null;
}
function linkTarget(el, slug2) {
  const href = el.properties?.href;
  if (typeof href !== "string" || href === "" || href.startsWith("#")) return null;
  if (httpUrl.test(href)) return withoutFragment(href);
  if (otherScheme.test(href)) return null;
  const dataSlug = el.properties?.["data-slug"] ?? el.properties?.dataSlug;
  let full;
  if (typeof dataSlug === "string" && dataSlug !== "") {
    full = dataSlug;
  } else {
    const url = new URL(href, pageUrl(slug2));
    let pathname = url.pathname;
    if (pathname.endsWith("/")) pathname += "index";
    try {
      full = decodeURIComponent(pathname.replace(/^\/+/, ""));
    } catch (_err) {
      return null;
    }
  }
  return simplifySlug(full);
}
function collectLinkImages(tree, slug2) {
  const images = /* @__PURE__ */ new Map();
  visitElements(tree.children, (el) => {
    if (el.tagName !== "a") return;
    const img = firstImage(el);
    if (!img) return;
    const target = linkTarget(el, slug2);
    if (target === null || images.has(target)) return;
    const src = resolveImageSrc(String(img.properties?.src), slug2);
    if (src !== null) images.set(target, src);
  });
  return images;
}
function buildLinkImagesIndex(content) {
  const index = {};
  for (const [tree, slug2] of listedPages(content)) {
    for (const [target, src] of collectLinkImages(tree, slug2)) {
      if (!Object.prototype.hasOwnProperty.call(index, target)) index[target] = src;
    }
  }
  return index;
}
function collectExternalLinks(tree) {
  const links = /* @__PURE__ */ new Map();
  visitElements(tree.children, (el) => {
    if (el.tagName !== "a") return;
    const href = el.properties?.href;
    if (typeof href !== "string" || !httpUrl.test(href)) return;
    const url = withoutFragment(href);
    if (links.has(url)) return;
    const text = collapseSpace(textContent(el)) || imageAlt(el);
    links.set(url, text && text !== href && text !== url ? text : fallbackLabel(url));
  });
  return Array.from(links, ([url, text]) => ({ url, text }));
}
function buildExternalLinksIndex(content) {
  const index = {};
  for (const [tree, slug2] of listedPages(content)) {
    const links = collectExternalLinks(tree);
    if (links.length > 0) {
      index[slug2] = links;
    }
  }
  return index;
}
var GraphExternalLinks = (opts) => {
  const graphs = [opts?.localGraph, opts?.globalGraph];
  const externalEnabled = graphs.some((g2) => g2?.showExternalLinks !== false);
  const imagesEnabled = graphs.some((g2) => g2?.showLinkImages !== false);
  async function write(ctx, slug2, data) {
    const fp = joinSegments(ctx.argv.output, slug2 + ".json");
    await fs.mkdir(path.dirname(fp), { recursive: true });
    await fs.writeFile(fp, JSON.stringify(data));
    return fp;
  }
  const emitAll = (ctx, content) => {
    const files = [write(ctx, graphConfigSlug, resolveGraphOptions(opts))];
    if (externalEnabled) {
      files.push(write(ctx, externalLinksSlug, buildExternalLinksIndex(content)));
    }
    if (imagesEnabled) {
      files.push(write(ctx, linkImagesSlug, buildLinkImagesIndex(content)));
    }
    return Promise.all(files);
  };
  return {
    name: "GraphExternalLinks",
    emit: emitAll,
    partialEmit: emitAll
  };
};

export { Graph_default as Graph, GraphExternalLinks };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map