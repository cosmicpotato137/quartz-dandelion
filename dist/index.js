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
var graph_inline_default = 'var rs=Object.defineProperty;var os=(e,t,r)=>t in e?rs(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Lr=(e,t,r)=>os(e,typeof t!="symbol"?t+"":t,r);var gc=Object.hasOwnProperty;var Eu,pe,Au,as,Mt,Fu,Cu,Su,Io,kr,Vn,wu,Uo,Go,Oo,us,Ru={},Ir=[],is=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Gr=Array.isArray;function _t(e,t){for(var r in t)e[r]=t[r];return e}function Wo(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function No(e,t,r,a,u){var i={type:e,props:t,key:r,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:u??++Au,__i:-1,__u:0};return u==null&&pe.vnode!=null&&pe.vnode(i),i}function _n(e){return e.children}function Pr(e,t){this.props=e,this.context=t}function gn(e,t){if(t==null)return e.__?gn(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?gn(e):null}function ls(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,a=[],u=[],i=_t({},t);i.__v=t.__v+1,pe.vnode&&pe.vnode(i),Bu(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,a,r??gn(t),!!(32&t.__u),u),i.__v=t.__v,i.__.__k[i.__i]=i,fs(a,i,u),t.__e=t.__=null,i.__e!=r&&Tu(i)}}function Tu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Tu(e)}function bu(e){(!e.__d&&(e.__d=!0)&&Mt.push(e)&&!Nr.__r++||Fu!=pe.debounceRendering)&&((Fu=pe.debounceRendering)||Cu)(Nr)}function Nr(){try{for(var e,t=1;Mt.length;)Mt.length>t&&Mt.sort(Su),e=Mt.shift(),t=Mt.length,ls(e)}finally{Mt.length=Nr.__r=0}}function Mu(e,t,r,a,u,i,s,c,m,h,p){var o,d,v,g,b,L,P,S=a&&a.__k||Ir,x=t.length;for(m=ss(r,t,S,m,x),o=0;o<x;o++)(v=r.__k[o])!=null&&(d=v.__i!=-1&&S[v.__i]||Ru,v.__i=o,L=Bu(e,v,d,u,i,s,c,m,h,p),g=v.__e,v.ref&&d.ref!=v.ref&&(d.ref&&zo(d.ref,null,v),p.push(v.ref,v.__c||g,v)),b==null&&g!=null&&(b=g),(P=!!(4&v.__u))||d.__k===v.__k?(m=Lu(v,m,e,P),P&&d.__e&&(d.__e=null)):typeof v.type=="function"&&L!==void 0?m=L:g&&(m=g.nextSibling),v.__u&=-7);return r.__e=b,m}function ss(e,t,r,a,u){var i,s,c,m,h,p=r.length,o=p,d=0;for(e.__k=new Array(u),i=0;i<u;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[i]=No(null,s,null,null,null):Gr(s)?s=e.__k[i]=No(_n,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[i]=No(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[i]=s,m=i+d,s.__=e,s.__b=e.__b+1,c=null,(h=s.__i=cs(s,r,m,o))!=-1&&(o--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(u>p?d--:u<p&&d++),typeof s.type!="function"&&(s.__u|=4)):h!=m&&(h==m-1?d--:h==m+1?d++:(h>m?d--:d++,s.__u|=4))):e.__k[i]=null;if(o)for(i=0;i<p;i++)(c=r[i])!=null&&(2&c.__u)==0&&(c.__e==a&&(a=gn(c)),Iu(c,c));return a}function Lu(e,t,r,a){var u,i;if(typeof e.type=="function"){for(u=e.__k,i=0;u&&i<u.length;i++)u[i]&&(u[i].__=e,t=Lu(u[i],t,r,a));return t}e.__e!=t&&(a&&(t&&e.type&&!t.parentNode&&(t=gn(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function cs(e,t,r,a){var u,i,s,c=e.key,m=e.type,h=t[r],p=h!=null&&(2&h.__u)==0;if(h===null&&c==null||p&&c==h.key&&m==h.type)return r;if(a>(p?1:0)){for(u=r-1,i=r+1;u>=0||i<t.length;)if((h=t[s=u>=0?u--:i++])!=null&&(2&h.__u)==0&&c==h.key&&m==h.type)return s}return-1}function xu(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||is.test(t)?r:r+"px"}function Br(e,t,r,a,u){var i,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof a=="string"&&(e.style.cssText=a=""),a)for(t in a)r&&t in r||xu(e.style,t,"");if(r)for(t in r)a&&r[t]==a[t]||xu(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(wu,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?a?r[Vn]=a[Vn]:(r[Vn]=Uo,e.addEventListener(t,i?Oo:Go,i)):e.removeEventListener(t,i?Oo:Go,i);else{if(u=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function yu(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[kr]==null)t[kr]=Uo++;else if(t[kr]<r[Vn])return;return r(pe.event?pe.event(t):t)}}}function Bu(e,t,r,a,u,i,s,c,m,h){var p,o,d,v,g,b,L,P,S,x,A,F,B,w,T,C,_=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(m=!!(32&r.__u),i=[c=t.__e=r.__e]),(p=pe.__b)&&p(t);e:if(typeof _=="function"){o=s.length;try{if(S=t.props,x=_.prototype&&_.prototype.render,A=(p=_.contextType)&&a[p.__c],F=p?A?A.props.value:p.__:a,r.__c?P=(d=t.__c=r.__c).__=d.__E:(x?t.__c=d=new _(S,F):(t.__c=d=new Pr(S,F),d.constructor=_,d.render=ms),A&&A.sub(d),d.state||(d.state={}),d.__n=a,v=d.__d=!0,d.__h=[],d._sb=[]),x&&d.__s==null&&(d.__s=d.state),x&&_.getDerivedStateFromProps!=null&&(d.__s==d.state&&(d.__s=_t({},d.__s)),_t(d.__s,_.getDerivedStateFromProps(S,d.__s))),g=d.props,b=d.state,d.__v=t,v)x&&_.getDerivedStateFromProps==null&&d.componentWillMount!=null&&d.componentWillMount(),x&&d.componentDidMount!=null&&d.__h.push(d.componentDidMount);else{if(x&&_.getDerivedStateFromProps==null&&S!==g&&d.componentWillReceiveProps!=null&&d.componentWillReceiveProps(S,F),t.__v==r.__v||!d.__e&&d.shouldComponentUpdate!=null&&d.shouldComponentUpdate(S,d.__s,F)===!1){t.__v!=r.__v&&(d.props=S,d.state=d.__s,d.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(R){R&&(R.__=t)}),Ir.push.apply(d.__h,d._sb),d._sb=[],d.__h.length&&s.push(d);break e}d.componentWillUpdate!=null&&d.componentWillUpdate(S,d.__s,F),x&&d.componentDidUpdate!=null&&d.__h.push(function(){d.componentDidUpdate(g,b,L)})}if(d.context=F,d.props=S,d.__P=e,d.__e=!1,B=pe.__r,w=0,x)d.state=d.__s,d.__d=!1,B&&B(t),p=d.render(d.props,d.state,d.context),Ir.push.apply(d.__h,d._sb),d._sb=[];else do d.__d=!1,B&&B(t),p=d.render(d.props,d.state,d.context),d.state=d.__s;while(d.__d&&++w<25);d.state=d.__s,d.getChildContext!=null&&(a=_t(_t({},a),d.getChildContext())),x&&!v&&d.getSnapshotBeforeUpdate!=null&&(L=d.getSnapshotBeforeUpdate(g,b)),T=p!=null&&p.type===_n&&p.key==null?Pu(p.props.children):p,c=Mu(e,Gr(T)?T:[T],t,r,a,u,i,s,c,m,h),d.base=t.__e,t.__u&=-161,d.__h.length&&s.push(d),P&&(d.__E=d.__=null)}catch(R){if(s.length=o,t.__v=null,m||i!=null){if(R.then){for(t.__u|=m?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),t.__e=c}else if(i!=null)for(C=i.length;C--;)Wo(i[C])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),R.then||ku(t),pe.__e(R,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=ds(r.__e,t,r,a,u,i,s,m,h);return(p=pe.diffed)&&p(t),128&t.__u?void 0:c}function ku(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(ku))}function fs(e,t,r){for(var a=0;a<r.length;a++)zo(r[a],r[++a],r[++a]);pe.__c&&pe.__c(t,e),e.some(function(u){try{e=u.__h,u.__h=[],e.some(function(i){i.call(u)})}catch(i){pe.__e(i,u.__v)}})}function Pu(e){return typeof e!="object"||e==null||e.__b>0?e:Gr(e)?e.map(Pu):e.constructor!==void 0?null:_t({},e)}function ds(e,t,r,a,u,i,s,c,m){var h,p,o,d,v,g,b,L=r.props||Ru,P=t.props,S=t.type;if(S=="svg"?u="http://www.w3.org/2000/svg":S=="math"?u="http://www.w3.org/1998/Math/MathML":u||(u="http://www.w3.org/1999/xhtml"),i!=null){for(h=0;h<i.length;h++)if((v=i[h])&&"setAttribute"in v==!!S&&(S?v.localName==S:v.nodeType==3)){e=v,i[h]=null;break}}if(e==null){if(S==null)return document.createTextNode(P);e=document.createElementNS(u,S,P.is&&P),c&&(pe.__m&&pe.__m(t,i),c=!1),i=null}if(S==null)L===P||c&&e.data==P||(e.data=P);else{if(i=S=="textarea"&&P.defaultValue!=null?null:i&&Eu.call(e.childNodes),!c&&i!=null)for(L={},h=0;h<e.attributes.length;h++)L[(v=e.attributes[h]).name]=v.value;for(h in L)v=L[h],h=="dangerouslySetInnerHTML"?o=v:h=="children"||h in P||h=="value"&&"defaultValue"in P||h=="checked"&&"defaultChecked"in P||Br(e,h,null,v,u);for(h in P)v=P[h],h=="children"?d=v:h=="dangerouslySetInnerHTML"?p=v:h=="value"?g=v:h=="checked"?b=v:c&&typeof v!="function"||L[h]===v||Br(e,h,v,L[h],u);if(p)c||o&&(p.__html==o.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(o&&(e.innerHTML=""),Mu(t.type=="template"?e.content:e,Gr(d)?d:[d],t,r,a,S=="foreignObject"?"http://www.w3.org/1999/xhtml":u,i,s,i?i[0]:r.__k&&gn(r,0),c,m),i!=null)for(h=i.length;h--;)Wo(i[h]);c&&S!="textarea"||(h="value",S=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[h]||S=="progress"&&!g||S=="option"&&g!=L[h])&&Br(e,h,g,L[h],u),h="checked",b!=null&&b!=e[h]&&Br(e,h,b,L[h],u))}return e}function zo(e,t,r){try{if(typeof e=="function"){var a=typeof e.__u=="function";a&&e.__u(),a&&t==null||(e.__u=e(t))}else e.current=t}catch(u){pe.__e(u,r)}}function Iu(e,t,r){var a,u;if(pe.unmount&&pe.unmount(e),(a=e.ref)&&(a.current&&a.current!=e.__e||zo(a,null,t)),(a=e.__c)!=null){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(i){pe.__e(i,t)}a.base=a.__P=a.__n=null}if(a=e.__k)for(u=0;u<a.length;u++)a[u]&&Iu(a[u],t,r||typeof e.type!="function");r||Wo(e.__e),e.__c=e.__=e.__e=void 0}function ms(e,t,r){return this.constructor(e,r)}Eu=Ir.slice,pe={__e:function(e,t,r,a){for(var u,i,s;t=t.__;)if((u=t.__c)&&!u.__)try{if((i=u.constructor)&&i.getDerivedStateFromError!=null&&(u.setState(i.getDerivedStateFromError(e)),s=u.__d),u.componentDidCatch!=null&&(u.componentDidCatch(e,a||{}),s=u.__d),s)return u.__E=u}catch(c){e=c}throw e}},Au=0,as=function(e){return e!=null&&e.constructor===void 0},Pr.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=_t({},this.state),typeof e=="function"&&(e=e(_t({},r),this.props)),e&&_t(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),bu(this))},Pr.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),bu(this))},Pr.prototype.render=_n,Mt=[],Cu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Su=function(e,t){return e.__v.__b-t.__v.__b},Nr.__r=0,Io=Math.random().toString(8),kr="__d"+Io,Vn="__a"+Io,wu=/(PointerCapture)$|Capture$/i,Uo=0,Go=yu(!1),Oo=yu(!0),us=0;function Ze(e){let t=gs(vs(e,"index"),!0);return t.length===0?"/":t}function Nu(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Xo(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Or(e,t){let r=t??Xo(),a=e.startsWith("/")?e:"/"+e;return r+a}function ps(e,t){return e===t||e.endsWith("/"+t)}function vs(e,t){return ps(e,t)&&(e=e.slice(0,-t.length)),e}function gs(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Gu(e){let t=e.split("/"),r=[];for(let a=0;a<t.length;a++)r.push(t.slice(0,a+1).join("/"));return r}function Ou(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Uu(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let a=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(a){let u=a[1]??"";return u.length===3&&(u=u.replace(/./g,"$&$&")),[parseInt(u.slice(0,2),16)/255,parseInt(u.slice(2,4),16)/255,parseInt(u.slice(4,6),16)/255]}return t}function Ur(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Qt(e,t,r,a,u){e[t]=r[0]+(a[0]-r[0])*u,e[t+1]=r[1]+(a[1]-r[1])*u,e[t+2]=r[2]+(a[2]-r[2])*u}function Ho(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function j(e,t,r){return Math.min(r,Math.max(t,e))}function fe(e,t,r){return e+(t-e)*r}function Me(e,t,r){let a=j((r-e)/(t-e),0,1);return a*a*(3-2*a)}function Wr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function _s(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Vu=8;function Ds(e,t,r,a=Vu){let u=t,i=r,s=-1,c=-1;for(let m=0;m<r;m++){let h=m*t*4;for(let p=0;p<t;p++)e[h+p*4+3]<=a||(p<u&&(u=p),p>s&&(s=p),m<i&&(i=m),c=m)}return s<0?null:{x:u,y:i,width:s-u+1,height:c-i+1}}var Fs=4096*4096;function $u(e,t,r=1){let a=j(2*e*Math.max(t,1),32,256),u=Math.pow(2,Math.ceil(Math.log2(a)));for(;u>32&&r*u*u>Fs;)u/=2;return u}function bs(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Wu(e,t,r){let a=document.createElement("canvas");a.width=e,a.height=t;let u=a.getContext("2d",r);return u?(u.imageSmoothingEnabled=!0,u.imageSmoothingQuality="high",[a,u]):null}var xs={disc:.9,diamond:1},ys=.98;function Es(e,t,r,a,u=Vu){let i=Ds(e,t,r,u);if(!i)return null;let s=i.x+i.width/2,c=i.y+i.height/2,m=0,h=0;for(let p=i.y;p<i.y+i.height;p++){let o=p*t*4,d=Math.abs(p+.5-c)+.5;for(let v=i.x;v<i.x+i.width;v++){if(e[o+v*4+3]<=u)continue;h++;let g=Math.abs(v+.5-s)+.5,b=a==="diamond"?g+d:Math.hypot(g,d);b>m&&(m=b)}}return{bounds:i,cover:h/(i.width*i.height),reach:m}}function As(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*xs[e.shape]}var zr=128;function Ku(e,t,r){let a=bs(e),u=a?a[0]/a[1]:1,i=u>=1?zr:Math.max(1,Math.round(zr*u)),s=u>=1?Math.max(1,Math.round(zr/u)):zr,c={x:0,y:0,width:i,height:s},m=Wu(i,s,{willReadFrequently:!0}),h=Wu(t,t);if(!m||!h)return null;try{m[1].drawImage(e,0,0,i,s)}catch{return null}let p=null;try{p=Es(m[1].getImageData(0,0,i,s).data,i,s,r.shape)}catch{}let o,d,v;if(p&&p.cover<ys&&p.reach>0)o=t/2*As(r)/p.reach,d=p.bounds.x+p.bounds.width/2,v=p.bounds.y+p.bounds.height/2;else{let g=_s(p?p.bounds:c);o=t/g.width,d=g.x+g.width/2,v=g.y+g.height/2}try{h[1].drawImage(e,t/2-d*o,t/2-v*o,i*o,s*o)}catch{return null}return h[0]}var Cs={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function zu(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=Cs[t[2].toLowerCase()],a=r===void 0?Number.NaN:parseFloat(t[1])*r;return a>0&&Number.isFinite(a)?a:null}var Xu=512;function Hu(e){return String(Math.round(e*1e3)/1e3)}function Ss(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,d=>" ".repeat(d.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let a=r.index,u=a+r[0].length,i=e.slice(a,u),s=new Map;for(let d of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(d[1].toLowerCase(),d[2]??d[3]??"");let c=zu(s.get("width")),m=zu(s.get("height"));if(c!==null&&m!==null)return e;let h=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),p=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;p!==null?c!==null?m=c/p:m!==null?c=m*p:(c=p>=1?Xu:Xu*p,m=c/p):(c=c??300,m=m??150);let o=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Hu(c)}" height="${Hu(m)}"`);return e.slice(0,a)+o+e.slice(u)}function ws(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Rs(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(ws(e,r.type)){let a=Ss(await r.text());if(a!==null)return URL.createObjectURL(new Blob([a],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function Yu(e,t){return new Promise(r=>{let a=new Image;t&&(a.crossOrigin="anonymous"),a.decoding="async",a.onload=()=>r(a),a.onerror=()=>r(null),a.src=e})}var ju=new Map;function qu(e){let t=ju.get(e);return t||(t=Rs(e).then(r=>Yu(r,!1),()=>Yu(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),ju.set(e,t)),t}function Ts(e,t,r){let a=e.map((p,o)=>o).sort((p,o)=>(t[o]??0)-(t[p]??0)),u=new Array(e.length).fill(0),i=new Array(e.length).fill(0),s=0,c=0,m=0,h=0;for(let p of a){let o=e[p]??0,d=t[p]??0;s>0&&s+o>r&&(c+=m,s=0,m=0),u[p]=s,i[p]=c,s+=o,m=Math.max(m,d),h=Math.max(h,s)}return{x:u,y:i,width:h,height:c+m}}var Ms=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Ls(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function Qu(e,t,r){let a=[],u=[],i=0;for(let s of e){let c=u.length>0&&s.spaced?r+s.width:s.width;u.length>0&&i+c>t?(a.push(u),u=[s],i=s.width):(u.push(s),i+=c)}return u.length>0&&a.push(u),a}function Bs(e,t,r){if(!(t>0)||r(e)<=t)return[e];let a=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let c=[];if(r(s)<=t)c.push(s);else for(let m of s.match(Ms)??[s])r(m)<=t?c.push(m):c.push(...Ls(m));c.forEach((m,h)=>a.push({text:m,width:r(m),spaced:h===0}))}if(a.length===0)return[e];let u=r(" "),i=Qu(a,t,u);if(i.length>1){let s=0,c=0;for(let p of a)s+=p.width,c=Math.max(c,p.width);let m=Math.max(c,s/i.length),h=t;for(let p=0;p<20&&h-m>.25;p++){let o=(m+h)/2,d=Qu(a,o,u);d.length<=i.length?(i=d,h=o):m=o}}return i.map(s=>s.map((c,m)=>m>0&&c.spaced?" "+c.text:c.text).join(""))}var Xr=4;function Zu(e,t,r,a,u,i=2,s=0){let c=document.createElement("canvas"),m=c.getContext("2d");if(!m)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,i)*Math.max(a,1)),p=null;for(;;){let o=t*h;m.font=`${o}px ${r}`;let d=m.measureText("Mg"),v=d.fontBoundingBoxAscent||o*.8,g=d.fontBoundingBoxDescent||o*.25,b=Math.ceil(v+g),L=Math.min(b,Math.ceil(o*1.2)),P=w=>m.measureText(w).width;p??(p=e.map(w=>Bs(w,s*h,P)));let S=p.map(w=>w.map(T=>Math.ceil(P(T)))),x=S.map(w=>Math.max(0,...w)),A=p.map(w=>b+(w.length-1)*L),F=Ts(x.map(w=>w+2*Xr),A.map(w=>w+2*Xr),u);if((F.width>u||F.height>u)&&h>.25){h*=.75;continue}c.width=j(F.width,1,u),c.height=j(F.height,1,u),m.font=`${o}px ${r}`,m.fillStyle="#fff",m.textBaseline="alphabetic";let B=p.map((w,T)=>{let C=(F.x[T]??0)+Xr,_=(F.y[T]??0)+Xr,R=x[T]??0,N=A[T]??0;return w.forEach((y,k)=>{let X=Math.round((R-(S[T]?.[k]??R))/2);m.fillText(y,C+X,_+k*L+v)}),{u0:C/c.width,v0:_/c.height,u1:(C+R)/c.width,v1:(_+N)/c.height,w:R/h,h:N/h}});return{canvas:c,rects:B}}}var $n={arrows:!1,textFadeThreshold:-1,labelWidth:10,labelBackground:.6,nodeSize:1,linkThickness:3,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:3,lensReach:1e3,lensPull:.4,lensLinkPull:.2,lensLinkPullRadius:300,lensInset:24,lensHideScale:.9,lensLabelRadius:120,lensSmoothing:.7,lensTransition:400,lensSpread:0,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverFade:250},Yo={centreForce:.52,repelForce:10,linkForce:.5,linkDistance:30,hoverRestHold:1e3,hoverFocusHold:500,hoverSettleFade:1e3,stopAfter:10,stopEnergy:.001},Ic={...$n,nodeSize:2,linkThickness:5,lensMagnification:4,lensPull:.9,nodeSpacing:60,lensHideScale:.95,lensLabelRadius:300,lensSmoothing:.8,hoverFade:1e3},Nc={...Yo,repelForce:20,linkForce:.4,linkDistance:150};function jo(e){return(Math.pow(.01,1-j(e,0,1))-.01)/(1-.01)}function Ju(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function ei(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function ti(e,t){return j(Math.log2(e)+1-t,0,1)}function oi(e){let{data:t,externalLinks:r,slug:a,depth:u,removeTags:i,nodeSize:s}=e,c=e.hideTags===!0,m=e.showTags&&!c,h=_=>c&&_!==a&&_.startsWith("tags/"),p=[],o=new Set,d=new Set,v=new Set([...t.keys()].filter(_=>!h(_)));function g(_,R){let N=_+`\n`+R;_===R||o.has(N)||(o.add(N),p.push({source:_,target:R}))}let b=a==="tags/"||a==="tags",L=!b&&a.startsWith("tags/");t.forEach((_,R)=>{if(v.has(R)){for(let N of _.links??[]){let y=Ze(N);v.has(y)&&g(R,y)}for(let N of _.tags??[]){let y=Ze("tags/"+N);m&&!i.includes(N)&&(d.add(y),g(R,y)),b&&!i.includes(N)?g(a,y):L&&Gu(N).some(k=>Ze("tags/"+k)===a)&&g(R,a)}}});let P=new Map;for(let _ in r){let R=Ze(_);if(v.has(R))for(let N of r[_]??[])!N||typeof N.url!="string"||(P.has(N.url)||P.set(N.url,N.text||N.url),g(R,N.url))}let S=new Map;for(let _ of p)S.set(_.source,(S.get(_.source)??0)+1),S.set(_.target,(S.get(_.target)??0)+1);let x=new Set;if(u>=0){let _=[a],R=new Set([a]);for(let N=0;N<=u&&_.length>0;N++){let y=[];for(let k of _){x.add(k);for(let X of p)X.source===k&&!R.has(X.target)&&(R.add(X.target),y.push(X.target)),X.target===k&&!R.has(X.source)&&(R.add(X.source),y.push(X.source))}_=y}}else if(v.forEach(_=>x.add(_)),d.forEach(_=>x.add(_)),P.forEach((_,R)=>x.add(R)),b||L){x.add(a);for(let _ of p)_.source===a&&x.add(_.target),_.target===a&&x.add(_.source)}let A=e.linkImages??{},F=e.imageSize??1,B=_=>{let R=Object.prototype.hasOwnProperty.call(A,_)?A[_]:void 0;return typeof R=="string"&&R!==""?R:void 0},w=[],T=new Map;x.forEach(_=>{let R=P.has(_),N=!R&&_.startsWith("tags/"),y=R?P.get(_)??_:_==="tags/"?t.get(_)?.title||"Tags":N?"#"+_.substring(5):t.get(_)?.title||_,k=B(_),X=ei(S.get(_)??0,s),ee={id:_,text:y,external:R,tag:N,radius:k?X*F:X};k&&(ee.image=k),w.push(ee),T.set(_,ee)});let C=[];for(let _ of p){let R=T.get(_.source),N=T.get(_.target);R&&N&&C.push({source:R,target:N})}return{nodes:w,links:C,linkKeys:o}}function ai(e,t,r,a){return e*(1-t*Math.max(r,a))}function ks(e,t){if(t.size===0)return[e];let r=[],a=[];for(let u of e)(t.has(u.id)?r:a).push(u);return[r,a].filter(u=>u.length>0)}function ni(e,t,r){let a=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),u=new Map;return e.forEach((i,s)=>{a[s]&&(u.set(i.source.id,(u.get(i.source.id)??0)+1),u.set(i.target.id,(u.get(i.target.id)??0)+1))}),e.map((i,s)=>a[s]?r/Math.min(u.get(i.source.id)??1,u.get(i.target.id)??1):0)}function ri(e){let t=[],r=null,a=Math.random,u=[];function i(){u=(r??[t]).map(c=>{let m=e();return m.initialize?.(c,a),m})}let s=(c=>{for(let m of u)m(c)});return s.initialize=(c,m)=>{t=c,m&&(a=m),i()},s.setGroups=c=>{r=c,i()},s}function Ps(e){let t=[],r=new Set,a=null,u=(i=>{let s=e*i;for(let c of t){let m=a!==null&&r.has(c.id)?a:null;c.vx=(c.vx??0)+((m?m[0]:0)-(c.x??0))*s,c.vy=(c.vy??0)+((m?m[1]:0)-(c.y??0))*s}});return u.initialize=i=>{t=i},u.setFocus=(i,s)=>{r=i,a=i.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},u}function qn(e,t,r){return e>t?r>0?1-Me(t,t+r,e):0:1}function Is(){let e=[],t=new Set,r=1,a=1,u=(i=>{if(!(r===1&&a===1))for(let s of e){let c=t.has(s.id)?r:a;s.vx=(s.vx??0)*c,s.vy=(s.vy??0)*c}});return u.initialize=i=>{e=i},u.setFactors=(i,s,c)=>{t=i,r=j(s,0,1),a=j(c,0,1)},u}function ui(e,t,r,a){let u=[],i=(s=>{if(t())for(let c of u){let[m,h]=r(c);m!==0&&(c.vx=(c.vx??0)+m*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return i.initialize=s=>{u=s},i.outside=(s=0)=>{if(!t())return!1;for(let c of u){let[m,h]=r(c);if(a(m,h,s))return!0}return!1},i}function Ns(e=.25){let t=new Set,r=null,a=[0,0],i=ui(e,()=>r!==null,s=>{if(a[0]=0,a[1]=0,!r||s.fx!=null||!t.has(s.id))return a;let c=s.x??0,m=s.y??0;return a[0]=j(c,r[0],r[2])-c,a[1]=j(m,r[1],r[3])-m,a},(s,c,m)=>Math.abs(s)>m||Math.abs(c)>m);return i.setBounds=(s,c)=>{t=s,r=s.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},i}function Kn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:1}function Gs(){let e=new Set,t=(r=>{e.forEach(a=>{a.vx=0,a.vy=0})});return t.setStill=r=>{e=r},t}function Os(e,t,r){let u=r*r,i=[],s=null,c=Math.random,m=null,h=0,p=()=>(c()-.5)*1e-6;function o(g){let b=0;if(g.length){let L=0,P=0,S=0;for(let x=0;x<4;x++){let A=g[x],F=A?Math.abs(A.value):0;A&&F&&(b+=A.value,L+=F,P+=F*A.x,S+=F*A.y)}g.x=P/L,g.y=S/L}else{let L=g;g.x=g.data.x??0,g.y=g.data.y??0;do b+=t;while(L=L.next)}g.value=b}function d(g,b,L,P){if(!g.value||!m)return!0;let S=g.x-(m.x??0),x=g.y-(m.y??0),A=P-b,F=S*S+x*x;if(A*A/.81<F)return S===0&&(S=p(),F+=S*S),x===0&&(x=p(),F+=x*x),F<u&&(F=Math.sqrt(u*F)),m.vx=(m.vx??0)+S*g.value*h/F,m.vy=(m.vy??0)+x*g.value*h/F,!0;if(g.length)return!1;S===0&&(S=p(),F+=S*S),x===0&&(x=p(),F+=x*x),F<u&&(F=Math.sqrt(u*F));let B=g;do{let w=t*h/F;m.vx=(m.vx??0)+S*w,m.vy=(m.vy??0)+x*w}while(B=B.next);return!1}let v=(g=>{if(s){h=g;for(let b of i)m=b,s.visit(d);m=null}});return v.initialize=(g,b)=>{b&&(c=b)},v.setStrength=(g,b)=>{t=g,u=b*b},v.setNodes=(g,b)=>{i=b.length>0?g:[],s=b.length>0?e.quadtree(b,L=>L.x??0,L=>L.y??0).visitAfter(o):null},v}function ii(e,t){let{inner:r,spacing:a}=t;if(!(e>=1)||!(a>0)||!Number.isFinite(r+t.shown+a))return[];let u=Math.max(r,0),i=Math.max(t.shown,u),s=d=>Math.max(1,Math.floor(t.fits(d))||0);if(s(i)>=e){let d=u,v=i;if(s(d)>=e)return[{radius:d,count:e}];for(let g=0;g<30;g++){let b=(d+v)/2;s(b)>=e?v=b:d=b}return[{radius:v,count:e}]}let c=d=>{let v=t.next?t.next(d):NaN;return Math.max(d+a,Number.isFinite(v)?v:0)},m=[i];for(;;){let d=m[m.length-1];if(c(u)>d)break;let v=u,g=d;for(let b=0;b<30;b++){let L=(v+g)/2;c(L)<=d?v=L:g=L}m.push(v)}let h=[],p=e;for(let d=m.length-1;d>=0&&p>0;d--){let v=Math.min(p,s(m[d]));h.push({radius:m[d],count:v}),p-=v}let o=Math.max(i+a,t.hidden||0);for(;p>0;){let d=Math.min(p,Math.max(1,Math.floor(2*Math.PI*o/a)));h.push({radius:o,count:d}),p-=d,o+=a}return h}function li(e,t,r){let a=new Map,u=t.length;if(u===0)return a;let i=e.x??0,s=e.y??0,c=t.map(g=>({id:g.id,theta:Math.atan2((g.y??0)-s,(g.x??0)-i)})).sort((g,b)=>g.theta-b.theta),m=r.filter(g=>g>0),h=m.reduce((g,b)=>g+b,0),p=[];m.forEach((g,b)=>{for(let L=0;L<g;L++)p.push({at:(L+(b+.5)/m.length)/g,ring:b})});for(let g=h;g<u;g++)p.push({at:(g-h+.5)/Math.max(u-h,1),ring:m.length-1});p.sort((g,b)=>g.at-b.at);let o=0,d=0;c.forEach((g,b)=>{let L=2*Math.PI*p[b].at;o+=Math.cos(g.theta-L),d+=Math.sin(g.theta-L)});let v=Math.hypot(o,d)>1e-9?Math.atan2(d,o):0;return c.forEach((g,b)=>{a.set(g.id,{angle:v+2*Math.PI*p[b].at,ring:Math.max(p[b].ring,0)})}),a}function Us(e=.1){let t=null,r=null,a=[],u=[0,0],s=ui(e,()=>t!==null&&r!==null,c=>{u[0]=0,u[1]=0;let m=t&&r&&c.fx==null?r.get(c.id):void 0;if(!m||!t)return u;let h=a[m.ring]??a[0]??0;return u[0]=(t.x??0)+Math.cos(m.angle)*h-(c.x??0),u[1]=(t.y??0)+Math.sin(m.angle)*h-(c.y??0),u},(c,m,h)=>Math.hypot(c,m)>h);return s.setRing=(c,m,h)=>{let p=c&&m&&m.size>0&&h.length>0&&h.every(o=>Number.isFinite(o)&&o>=0);t=p?c:null,r=p?m:null,a=p?h:[]},s}function Vo(e,t,r){let a=ni(t.links,new Set,r.linkStrength),u=Kn(r.lengthScale),i=()=>r.chargeStrength*u*u,s=e.forceLink(t.links).distance(r.linkDistance).strength((F,B)=>a[B]),c=ri(()=>e.forceManyBody().strength(i()).distanceMin(30*u)),m=Ps(r.centreStrength),h=new Set,p=ri(()=>e.forceCollide(F=>Math.max(60*u,F.radius)).strength(.5)),o=Os(e,i(),30*u),d=Is(),v=Us(),g=Ns(),b=new Set,L=Gs(),P=new Set,S=new Set,x=e.forceSimulation(t.nodes).force("charge",c).force("stillCharge",o).force("centre",m).force("link",s).force("collide",p).force("settle",d).force("ring",v).force("bounds",g).force("hold",L);function A(){let F=new Set;if(S.size>0)for(let C of t.nodes)S.has(C.id)&&!h.has(C.id)&&C.fx==null&&F.add(C);let B=F.size>0?t.nodes.filter(C=>!F.has(C)):t.nodes,w=ks(B,P);c.setGroups(w),p.setGroups(w);let T=P.size>0?B.filter(C=>!P.has(C.id)):B;o.setNodes(T,[...F]),L.setStill(F),a=ni(t.links,P,r.linkStrength),F.size>0&&t.links.forEach((C,_)=>{F.has(C.source)&&F.has(C.target)&&(a[_]=0)}),s.strength((C,_)=>a[_])}return x.isolate=(F,B=!0)=>{h=F,m.setFocus(h,null),d.setFactors(h,1,1);let w=B?F:new Set;S.size===0&&w.size===P.size&&[...w].every(T=>P.has(T))||(P=w,A())},x.freeze=F=>{let B=F??new Set;B.size===0&&S.size===0||(S=B,A())},x.focusCentre=F=>{m.setFocus(h,F)},x.settle=(F,B)=>{d.setFactors(h,F,B)},x.focusBounds=(F,B=b)=>{g.setBounds(B,F)},x.focusOutOfBounds=(F=0)=>g.outside(F),x.lengthScale=F=>{let B=Kn(F);B!==u&&(u=B,o.setStrength(i(),30*u),A())},x.focusRing=(F,B,w)=>{v.setRing(F,B,w)},x.focusOffRing=(F=0)=>v.outside(F),x}function Dn(e){return Math.min(e.margin,e.width/2,e.height/2)}function fi(e,t,r){let a=Dn(e);return[j(t,a,e.width-a),j(r,a,e.height-a)]}function di(e,t,r){let a=Dn(e),u=1/0;return t>1e-9?u=Math.min(u,(e.width-a-e.cx)/t):t<-1e-9&&(u=Math.min(u,(e.cx-a)/-t)),r>1e-9?u=Math.min(u,(e.height-a-e.cy)/r):r<-1e-9&&(u=Math.min(u,(e.cy-a)/-r)),Math.max(u,1e-6)}function mi(e,t){return Math.max(e==="focus"?.05:1,t)}function hi(e){return mi(e.mode,e.magnification)}var $o={m:1,a:0};function pi(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:($o.m=mi(e.mode,t.magnification),$o.a=Math.min(1,t.amount),$o)}function Hr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function si(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function ci(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let a=(e-1)*t+1;return Math.sqrt(e/(a*a)*(r/t))}function Ws(e,t){return e*t/((e-1)*t+1)}function zs(e,t,r){let a=(e-1)*t+1;return Math.sqrt(e/(a*a)*(r/t))}function Fn(e,t,r,a={x:0,y:0,scale:1}){let u=hi(e),i=pi(e),s=t-e.cx,c=r-e.cy,m=Math.hypot(s,c);if(m<1e-9){let g=b=>b<1?1/b:b;return a.x=e.cx,a.y=e.cy,a.scale=i?fe(g(u),g(i.m),i.a):g(u),a}let h=s/m,p=c/m,o=di(e,h,p),d=m/o,v;if(e.mode==="focus"){if(v=Hr(u,d),a.scale=ci(u,d,v),i){let g=Hr(i.m,d);v=fe(v,g,i.a),a.scale=fe(a.scale,ci(i.m,d,g),i.a)}}else v=Ws(u,d),a.scale=zs(u,d,v);return a.x=e.cx+h*v*o,a.y=e.cy+p*v*o,a}function Qn(e,t,r){let a=hi(e),u=t-e.cx,i=r-e.cy,s=Math.hypot(u,i);if(s<1e-9)return[e.cx,e.cy];let c=u/s,m=i/s,h=di(e,c,m),p,o=pi(e);if(o){let d=s/h,v=0,g=d>1?si(Math.max(a,o.m),d):1;for(let b=0;b<50;b++){let L=(v+g)/2;fe(Hr(a,L),Hr(o.m,L),o.a)<d?v=L:g=L}p=(v+g)/2}else if(e.mode==="focus")p=si(a,s/h);else{let d=a>1?a/(a-1)*.999999999:1/0,v=Math.min(s/h,d);p=v/(a-(a-1)*v)}return[e.cx+c*p*h,e.cy+m*p*h]}function Zn(e,t){return!(e>1+1e-9)||!(t>0)?1:j((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function vi(e,t){let r=Dn(e),a=j(t,0,1);return[e.cx-a*Math.max(e.cx-r,0),e.cy-a*Math.max(e.cy-r,0),e.cx+a*Math.max(e.width-r-e.cx,0),e.cy+a*Math.max(e.height-r-e.cy,0)]}function Ko(e){return 2/3*e}function gi(e,t){return t>0?Me(Ko(t),t,e):1}function Yr(e,t,r,a,u,i){let s=Math.max(r-e,0,e-u),c=Math.max(a-t,0,t-i);return Math.hypot(s,c)}function qo(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Xs=.7;function _i(e,t){return t>0?1-Me(Xs*t,t,e):1}function Di(e){return Math.min(16,.25*e)}var bn=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Fi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${bn}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,bi=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,xi=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function yi(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Ei}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Dt=2048,Ei=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Dt}, i / ${Dt}), 0);\n}`,Ai=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${bn}\n${Ei}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Ci=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Si=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${bn}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,wi=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Ri=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${bn}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Ti=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Mi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${bn}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Li=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Bi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\nlayout(location = 4) in float a_scale;\nuniform vec3 u_bgPad;  // background padding across, up and down, corner radius (CSS px at scale 1)\nuniform vec4 u_bg;     // background colour, opacity\n${bn}\nout vec2 v_uv;\nout vec2 v_pos;\nout vec2 v_local;\nflat out vec4 v_uvRect;\nflat out vec4 v_box;\nflat out float v_scale;\nflat out float v_alpha;\nvoid main() {\n  // Without a background the quad is just the text\'s; with one it reaches past it by the padding.\n  vec2 pad = u_bg.a > 0.0 ? u_bgPad.xy * a_scale : vec2(0.0);\n  v_local = -pad + a_corner * (a_rect.zw + 2.0 * pad);\n  v_pos = a_rect.xy + v_local;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, v_local / max(a_rect.zw, vec2(1e-3)));\n  v_uvRect = a_uv;\n  v_box = vec4(a_rect.zw, pad);\n  v_scale = a_scale;\n  v_alpha = a_alpha;\n}`,ki=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nin vec2 v_local;\nflat in vec4 v_uvRect;\nflat in vec4 v_box;   // text width, height, padding across, up and down (CSS pixels)\nflat in float v_scale;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_bg;\nuniform vec3 u_bgPad;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // Sampled before any branch, so mipmapping sees every pixel of the quad; nothing is taken from\n  // outside the label\'s own text, where the atlas holds other labels.\n  float t = texture(u_atlas, clamp(v_uv, v_uvRect.xy, v_uvRect.zw)).a;\n  vec2 size = v_box.xy;\n  vec2 inside = step(vec2(0.0), v_local) * step(v_local, size);\n  t *= inside.x * inside.y;\n  float b = 0.0;\n  if (u_bg.a > 0.0) {\n    // A rounded box round the text, its edge smoothed over a pixel.\n    vec2 box = size * 0.5 + v_box.zw;\n    float r = min(u_bgPad.z * v_scale, min(box.x, box.y));\n    vec2 q = abs(v_local - size * 0.5) - box + r;\n    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n    b = u_bg.a * clamp(0.5 - d / max(fwidth(d), 1e-3), 0.0, 1.0);\n  }\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  // The text over its background, premultiplied.\n  vec4 col = vec4(u_color * t + u_bg.rgb * b * (1.0 - t), t + b * (1.0 - t)) * a;\n  if (col.a <= 0.0) discard;\n  outColor = col;\n}`;var Lt=class{constructor(t,r=64){Lr(this,"stride",t);Lr(this,"data");Lr(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Jn=13,Zo=4,Jo=8,ea=9,ta=14,na=10,jr=[3,1,3],Oi=0,ra=1,Xe=.001,Hs=.3,Ys=.8,js=5,Vs=10,$s=.15,Ks=[0,0,0,.25];function qs(e){return Ho(e.light)>Ho(e.dark)?[...e.light,1]:Ks}var oa=24;function Ui(e,t,r=0){if(e.count===0)return null;let a=e.data,u=1/0,i=1/0,s=-1/0,c=-1/0;for(let m=0;m<e.count*Jn;m+=Jn){let h=Math.max(a[m+5],a[m+6],r)+t;u=Math.min(u,Math.min(a[m+1],a[m+3])-h),s=Math.max(s,Math.max(a[m+1],a[m+3])+h),i=Math.min(i,Math.min(a[m+2],a[m+4])-h),c=Math.max(c,Math.max(a[m+2],a[m+4])+h)}return[u,i,s,c]}var Qs=0,Pi=1,Ii=2,Zs=3;function Qo(){return{glow:0,field:new Lt(Jn),cells:new Lt(Zo),lines:new Lt(Jo),arrows:new Lt(ea),nodes:new Lt(ta)}}function aa(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelBackground:[0,0,0,0],labelClip:[0,0,0],layers:[Qo(),Qo(),Qo()],labels:new Lt(na)}}function Jt(e){return Math.sqrt(Math.min(e,2))}var Js={hideScale:0,labelRadius:0};function ec(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function Wi(e,t,r,a=Js){let u=Jt(t.k);for(let i of e){let s=i.screen;Fn(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,s),s.visibility=gi(s.scale,a.hideScale),s.scale*=u,s.labelRange=_i(Math.hypot(s.x-r.cx,s.y-r.cy),a.labelRadius);let c=i.reveal??1;c<1&&(s.visibility*=Me(0,1,c),i.revealPop&&(s.scale*=ec(c)))}}function ua(e){return e<=1?e:Math.sqrt(e)}function zi(e,t,r,a,u=new Map){if(u.clear(),!(a>0))return u;for(let i of e){if(i.screen.visibility<=Xe)continue;let s=Math.hypot(i.screen.x-t,i.screen.y-r)-Bt(i);s>=a||u.set(i.sim.id,1-Me(0,a,s))}return u}function ia(e,t,r){let a=new Set;for(let u of t)u.active=r!==null&&(u.source.sim.id===r||u.target.sim.id===r),u.active&&(a.add(u.source.sim.id),a.add(u.target.sim.id));r!==null&&a.add(r);for(let u of e)u.active=a.has(u.sim.id);return a}function Xi(e,t,r){let a=!1,u=i=>{let s=i.active?1:0,c=en(i.highlight??0,s,r);i.highlight=c,c!==s&&(a=!0)};for(let i of e)u(i);for(let i of t)u(i);return a}function en(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Zt(e){return e.highlight===void 0?e.active?1:0:Me(0,1,e.highlight)}function tc(e,t){let r=1-j(t,0,1);return e?[0,r,1]:[r<1-Xe?1:0,r,0]}function Bt(e){return e.sim.radius*e.screen.scale}function Hi(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Bt(e)+4}function nc(e,t,r){let a=null,u=1/0;for(let i of e){if(!Hi(i,t,r))continue;let s=Math.hypot(t-i.screen.x,r-i.screen.y);s<u&&(a=i,u=s)}return a}function rc(e,t,r){let a=e.labelBox;return!a||a.alpha<Hs||t<a.left||t>a.right||r<a.top||r>a.bottom?!1:!a.clip||Math.hypot(t-a.clip[0],r-a.clip[1])<=a.clip[2]}function oc(e,t,r){let a=null;for(let u of e)rc(u,t,r)&&(!a||u.labelBox.order>a.labelBox.order)&&(a=u);return a}function Yi(e,t,r,a=null){return a&&Hi(a,t,r)?a:oc(e,t,r)??nc(e,t,r)}function ji(e,t=aa()){let{nodes:r,links:a,hoveredId:u,options:i,palette:s}=e,c=j(e.hoverAmount??(u!==null?1:0),0,1),m=A=>t.layers[A.active?Ii:Pi],h=(A,F)=>{let B=tc(A.active,Zt(A));for(let w=0;w<Zs;w++){let T=B[w];T>Xe&&F(t.layers[w],T)}};t.labelColor=s.dark,t.labelBackground=[...s.light,j(i.labelBackground??0,0,1)];let p=e.labelClip;t.labelClip=p&&p.radius>0?[p.x,p.y,p.radius]:[0,0,0];for(let A of t.layers)A.field.reset(),A.cells.reset(),A.lines.reset(),A.arrows.reset(),A.nodes.reset();t.labels.reset();let o=Ys*c,d=A=>i.focusOnHover?o*(1-Zt(A)):0,v=Ur(s.lightgray,s.light,o),g=Ur(s.gray,s.light,o),b=(A,F,B)=>Qt(A,F,v,s.gray,Zt(B)),L=(A,F,B)=>Qt(A,F,g,s.gray,Zt(B));if(i.organic){let A=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:A,blend:js*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2,wall:qs(s)},t.lineHalfWidth=0,t.layers[Qs].glow=0,t.layers[Pi].glow=i.organicGlow,t.layers[Ii].glow=0;let F=A==="cells",B=F?Math.max(0,i.cellSize??Vs):0,w=Ur(s.lightgray,s.gray,.3);for(let T of r){let C=T.screen.visibility;if(C<=Xe)continue;let _=d(T),R=Bt(T)+B;h(T,(N,y)=>{let k=N.field.alloc(),X=N.field.data;if(X[k]=0,X[k+1]=T.screen.x,X[k+2]=T.screen.y,X[k+3]=T.screen.x,X[k+4]=T.screen.y,X[k+5]=R,X[k+6]=R,X[k+10]=C,X[k+11]=C,X[k+12]=y,!F){Qt(X,k+7,T.stroke,s.light,_);return}Qt(X,k+7,v,w,Zt(T));for(let we=0;we<3;we++){let Ft=fe(T.stroke[we],s.light[we],_);X[k+7+we]=fe(X[k+7+we],Ft,$s)}let ee=N.cells.alloc(),ge=N.cells.data;ge[ee]=T.screen.x,ge[ee+1]=T.screen.y,ge[ee+2]=R*C,ge[ee+3]=0})}for(let T of a){if(!T.drawLine)continue;let C=T.source,_=T.target;C.screen.visibility<=Xe&&_.screen.visibility<=Xe||h(T,({field:R},N)=>{let y=R.alloc(),k=R.data;k[y]=1,k[y+1]=C.screen.x,k[y+2]=C.screen.y,k[y+3]=_.screen.x,k[y+4]=_.screen.y,k[y+5]=Bt(C)*.55,k[y+6]=Bt(_)*.55,b(k,y+7,T),k[y+10]=C.screen.visibility,k[y+11]=_.screen.visibility,k[y+12]=N})}}else if(t.membrane=null,t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let A of a){if(!A.drawLine)continue;let F=Math.min(A.source.screen.visibility,A.target.screen.visibility);if(F<=Xe)continue;let B=m(A).lines,w=B.alloc(),T=B.data;T[w]=A.source.screen.x,T[w+1]=A.source.screen.y,T[w+2]=A.target.screen.x,T[w+3]=A.target.screen.y,b(T,w+4,A),T[w+7]=F}if(i.arrows){let A=2*Math.sqrt(i.linkThickness);for(let F of a){let B=F.source.screen,w=F.target.screen,T=Math.min(B.visibility,w.visibility);if(T<=Xe)continue;let C=w.x-B.x,_=w.y-B.y,R=Math.hypot(C,_),N=Bt(F.target)+1;if(!(R>N+4*A))continue;let y=C/R,k=_/R,X=m(F).arrows,ee=X.alloc(),ge=X.data;ge[ee]=w.x-y*N,ge[ee+1]=w.y-k*N,ge[ee+2]=y,ge[ee+3]=k,ge[ee+4]=A,L(ge,ee+5,F),ge[ee+8]=T}}let P=u===null?void 0:r.find(A=>A.sim.id===u);for(let A of r)A!==P&&Ni(m(A).nodes,A,d(A),s.light);P&&Ni(m(P).nodes,P,d(P),s.light);for(let A of r)A.labelBox&&(A.labelBox.alpha=0);let S=j(e.labelOpacity??1,0,1);if(S<=Xe&&!r.some(A=>(A.labelPin??0)>Xe))return t;let x=e.plainLabels===!0;for(let A of r)A!==P&&Gi(t,A,i,c,S,e.bounds,x);return P&&Gi(t,P,i,c,S,e.bounds,x),t}function Ni(e,t,r,a){let u=t.screen.visibility;if(u<=Xe)return;let i=Bt(t),s=e.alloc(),c=e.data;c[s]=t.screen.x,c[s+1]=t.screen.y,c[s+2]=i,c[s+3]=t.shape,Qt(c,s+4,t.fill,a,r),Qt(c,s+7,t.stroke,a,r),c[s+10]=i*t.strokeFactor,c[s+11]=u,c[s+12]=r,c[s+13]=Vi(t)?t.imageLayer:-1}function Vi(e){return e.imageLayer!=null&&e.imageLayer>=0}function Gi(e,t,r,a,u,i,s=!1){if(Vi(t))return;let c=s?0:Zt(t),m=a*(1-Zt(t)),h=j(t.labelPin??0,0,1)*(1-m),p=ua(t.screen.scale),o=s?1-m:1-a,d=c<1&&o>0?ti(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*o:0,v=Math.max(t.screen.labelRange*u*fe(d,1,c),h*t.screen.visibility);if(v<=Xe)return;let g=Math.max(c,h),b=g>0?fe(p,Math.max(p,1),g):p;ac(e,t,b,v,i,h>Xe)}function ac(e,t,r,a,u,i=!1){let s=t.label;if(!s||s.w<=0)return;let c=s.w*r,m=s.h*r,h=Bt(t),p=t.screen.x-c/2,o=t.screen.y+h+5*r;if(u){if(!i&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>u.width||t.screen.y-h>u.height))return;let A=u.padding;p=j(p,A,Math.max(A,u.width-A-c)),o+m>u.height-A&&(o=t.screen.y-h-5*r-m),o=Math.max(o,A)}let[d,v,g]=e.labelClip;if(!i&&g>0&&Yr(d,v,p,o,p+c,o+m)>=g)return;let b=t.labelBox??(t.labelBox={left:0,top:0,right:0,bottom:0,alpha:0,order:0,clip:null}),L=jr[0]*r,P=jr[1]*r;b.left=p-L,b.top=o-P,b.right=p+c+L,b.bottom=o+m+P,b.alpha=a,b.order=e.labels.count,b.clip=!i&&g>0?e.labelClip:null;let S=e.labels.alloc(),x=e.labels.data;x[S]=p,x[S+1]=o,x[S+2]=c,x[S+3]=m,x[S+4]=s.u0,x[S+5]=s.v0,x[S+6]=s.u1,x[S+7]=s.v1,x[S+8]=i?-a:a,x[S+9]=r}var Zi=2,ic=1,lc=new Uint32Array(4),sc=new Float32Array([1]),$i=5,Ki=["u_size"];function cc(e,t,r){let a=e.createProgram();if(!a)throw new Error("could not create a WebGL program");let u=[];for(let[i,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(i);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,s),e.compileShader(c),e.attachShader(a,c),u.push(c)}return e.linkProgram(a),{program:a,shaders:u}}function fc(e,t,r){return t?r.every(a=>e.getProgramParameter(a.program,t.COMPLETION_STATUS_KHR)):!0}function dc(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let a=r.shaders.map(u=>e.getShaderInfoLog(u)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...a].join(`\n`))}for(let r of t){for(let a of r.names)r.u[a]=e.getUniformLocation(r.program,a);for(let a of r.shaders)e.deleteShader(a);r.shaders=[]}}function qi(e,t,r,a){let u=[];function i(B){let w=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,w),e.bufferData(e.ARRAY_BUFFER,new Float32Array(B),e.STATIC_DRAW),u.push(w),w}let s=i([-1,-1,1,-1,-1,1,1,1]),c=i([0,0,1,0,0,1,1,1]),m=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function p(B,w,T){let{program:C,shaders:_}=cc(e,B,w),R={program:C,vao:e.createVertexArray(),u:{},names:T,shaders:_};return h.push(R),R}function o(B,w){e.bindVertexArray(B),e.bindBuffer(e.ARRAY_BUFFER,w),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function d(B,w,T,C,_,R){let N=p(B,w,[...Ki,...R]);o(N.vao,T);let y=e.createBuffer();u.push(y),e.bindBuffer(e.ARRAY_BUFFER,y);for(let[k,X,ee]of _)e.enableVertexAttribArray(k),e.vertexAttribPointer(k,X,e.FLOAT,!1,C*4,ee*4),e.vertexAttribDivisor(k,1);return e.bindVertexArray(null),{...N,instances:y}}let v=d(Si,wi,s,Jo,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),g=d(Ri,Ti,m,ea,[[1,4,0],[2,1,4],[3,4,5]],[]),b=d(Mi,Li,s,ta,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),L=d(Bi,ki,c,na,[[1,4,0],[2,4,4],[3,1,8],[4,1,9]],["u_atlas","u_color","u_clip","u_bg","u_bgPad"]),P=e.createTexture();e.bindTexture(e.TEXTURE_2D,P),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let S=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,S),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function x(B,w=e.NEAREST){let T=e.createTexture();return e.bindTexture(e.TEXTURE_2D,T),e.texStorage2D(e.TEXTURE_2D,1,B,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,w),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,w),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),T}function A(){let B=[x(e.R32UI),x(e.R32UI)],w=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,w),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let T=!0,C=B.map(R=>{let N=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,N),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,R,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,w),T&&(T=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),N});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!T){for(let R of C)e.deleteFramebuffer(R);for(let R of B)e.deleteTexture(R);return e.deleteRenderbuffer(w),null}let _=p(Ai,Ci,[...Ki,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return o(_.vao,s),e.bindVertexArray(null),{pass:_,ids:B,fbos:C,depth:w,data:[]}}let F=null;if(a&&e.getExtension("EXT_color_buffer_float")){let B=x(e.RGBA16F,e.LINEAR),w=x(e.R16F,e.LINEAR),T=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,T),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,B,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,w,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let C=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),C){let _=d(Fi,bi,s,Jn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),R=a==="cells"?A():null,N=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];R&&N.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let y=p(xi,yi(!!R),N);F={field:_,fbo:T,texture:B,opacity:w,composite:y,cells:R}}else e.deleteFramebuffer(T),e.deleteTexture(B),e.deleteTexture(w)}return{buffers:u,programs:h,unchecked:!0,membrane:F,line:v,arrow:g,node:b,label:L,atlas:P,images:S}}function Qi(e,t){for(let u of t.buffers)e.deleteBuffer(u);let r=t.membrane;for(let u of t.programs){e.deleteProgram(u.program),e.deleteVertexArray(u.vao);for(let i of u.shaders)e.deleteShader(i)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let a=r?.cells;if(a){for(let u of a.fbos)e.deleteFramebuffer(u);for(let u of a.ids)e.deleteTexture(u);for(let u of a.data)u&&e.deleteTexture(u.texture);e.deleteRenderbuffer(a.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Ji(e,t,r,a,u){let i=Math.max(1,Math.round(t*a)),s=Math.max(1,Math.round(r*a)),c=Math.min(a,ic),m=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=i,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let p=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!p)return null;let o=p,d=o.getExtension("KHR_parallel_shader_compile"),v=qi(o,m,h,u),g=null,b=0,L=[],P=[],S=!1;function x(){!v||!g||(o.bindTexture(o.TEXTURE_2D,v.atlas),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,g),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.generateMipmap(o.TEXTURE_2D),A(o.TEXTURE_2D))}function A(y){o.texParameteri(y,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(y,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(y,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(y,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}let F=1;function B(){let y=v;if(!y||b===0||L.length===0)return;P.length!==L.length&&(o.deleteTexture(y.images),y.images=o.createTexture(),o.bindTexture(o.TEXTURE_2D_ARRAY,y.images),F=Math.floor(Math.log2(b))+1,o.texStorage3D(o.TEXTURE_2D_ARRAY,F,o.RGBA8,b,b,L.length),A(o.TEXTURE_2D_ARRAY),P=L.map(()=>null)),o.bindTexture(o.TEXTURE_2D_ARRAY,y.images),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let k=!1;L.forEach((X,ee)=>{!X||X===P[ee]||(o.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ee,b,b,1,o.RGBA,o.UNSIGNED_BYTE,X),P[ee]=X,k=!0)}),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),k&&o.generateMipmap(o.TEXTURE_2D_ARRAY)}function w(y){y.preventDefault(),v=null}function T(){if(!S)try{v=qi(o,m,h,u),P=[],x(),B(),N.onRestored?.()}catch(y){console.error("[Graph] Could not restore WebGL:",y)}}e.addEventListener("webglcontextlost",w),e.addEventListener("webglcontextrestored",T);function C(y,k){o.bindBuffer(o.ARRAY_BUFFER,y.instances),o.bufferData(o.ARRAY_BUFFER,k.view(),o.DYNAMIC_DRAW)}function _(y){o.useProgram(y.program),o.uniform2f(y.u.u_size??null,t,r)}function R(y,k,X){if(!y.every(Number.isFinite))return[0,0,k,X];let ee=k/t,ge=X/r,we=Math.max(0,Math.floor(y[0]*ee)-1),Ft=Math.min(k,Math.ceil(y[2]*ee)+1),bt=Math.max(0,Math.floor(y[1]*ge)-1),ut=Math.min(X,Math.ceil(y[3]*ge)+1);return Ft<=we||ut<=bt?null:[we,X-ut,Ft-we,ut-bt]}let N={get organicSupported(){return!!v?.membrane},maxTextureSize:Math.min(4096,o.getParameter(o.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,o.getParameter(o.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(y){g=y,x()},setImages(y,k){y!==b&&(P=[]),b=y,L=k.slice(),B()},ready(){if(S||!v||o.isContextLost()||!v.unchecked)return!0;if(!fc(o,d,v.programs))return!1;v.unchecked=!1;try{dc(o,v.programs)}catch(y){throw Qi(o,v),v=null,y}return!0},render(y){if(S||!v||o.isContextLost()||!N.ready())return;let k=v,X=1/a;o.viewport(0,0,i,s),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.enable(o.BLEND);let ee=y.membrane,ge=Math.max(ee?.blend??0,.001);function we(Q,_e,te){let He=Math.max(1,Math.ceil(te.count/Dt)),ae=Q.data[_e];(!ae||ae.rows<He)&&(ae&&o.deleteTexture(ae.texture),ae={texture:o.createTexture(),rows:Math.max(He,2*(ae?.rows??0))},Q.data[_e]=ae,o.bindTexture(o.TEXTURE_2D,ae.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA32F,Dt,ae.rows,0,o.RGBA,o.FLOAT,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST)),o.bindTexture(o.TEXTURE_2D,ae.texture);let De=Math.floor(te.count/Dt),ye=te.count-De*Dt;if(De>0&&o.texSubImage2D(o.TEXTURE_2D,0,0,0,Dt,De,o.RGBA,o.FLOAT,te.data,0),ye>0){let ke=De*Dt*Zo;o.texSubImage2D(o.TEXTURE_2D,0,0,De,ye,1,o.RGBA,o.FLOAT,te.data,ke)}return ae.texture}function Ft(Q,_e,te){let He=we(Q,te,_e.cells),ae=Q.pass;o.disable(o.BLEND),o.enable(o.DEPTH_TEST),o.depthFunc(o.LESS),_(ae),o.uniform1i(ae.u.u_cells??null,2),o.uniform1i(ae.u.u_first??null,3),o.uniform1f(ae.u.u_reach??null,oa),o.uniform1f(ae.u.u_depthScale??null,.5/(t+r)**2),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,He),o.bindVertexArray(ae.vao);for(let De of[0,1])o.bindFramebuffer(o.FRAMEBUFFER,Q.fbos[De]),o.clearBufferuiv(o.COLOR,0,lc),o.clearBufferfv(o.DEPTH,0,sc),_e.cells.count!==0&&(o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,Q.ids[De===0?1:0]),o.uniform1f(ae.u.u_skipFirst??null,De),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,_e.cells.count));return o.disable(o.DEPTH_TEST),o.enable(o.BLEND),He}function bt(Q,_e,te){if(!ee)return;let He=7*ge+2,ae=Ui(_e.field,He,ee.edgeWidth),De=ae&&R(ae,i,s),ye=ae&&R(ae,m,h);if(!De||!ye)return;o.enable(o.SCISSOR_TEST),o.viewport(0,0,m,h),o.scissor(ye[0],ye[1],ye[2],ye[3]),o.bindFramebuffer(o.FRAMEBUFFER,Q.fbo),o.clear(o.COLOR_BUFFER_BIT);let ke=Q.field;C(ke,_e.field),_(ke),o.uniform1f(ke.u.u_pad??null,He),o.uniform1f(ke.u.u_blend??null,ge),o.uniform1f(ke.u.u_edge??null,ee.edgeWidth),o.blendFunc(o.ONE,o.ONE),o.bindVertexArray(ke.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,_e.field.count);let it=Q.cells,tn=it?Ft(it,_e,te):null;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,i,s),o.scissor(De[0],De[1],De[2],De[3]),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA);let Ee=Q.composite;o.useProgram(Ee.program),o.uniform2f(Ee.u.u_canvas??null,i,s),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,Q.texture),o.uniform1i(Ee.u.u_field??null,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,Q.opacity),o.uniform1i(Ee.u.u_opacity??null,1),o.uniform1f(Ee.u.u_blend??null,ge),o.uniform1f(Ee.u.u_dpr??null,a),o.uniform1f(Ee.u.u_glow??null,_e.glow),it&&tn&&(o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,tn),o.uniform1i(Ee.u.u_cells??null,2),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,it.ids[0]),o.uniform1i(Ee.u.u_first??null,3),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,it.ids[1]),o.uniform1i(Ee.u.u_second??null,4),o.uniform2f(Ee.u.u_size??null,t,r),o.uniform1f(Ee.u.u_wall??null,ee.edgeWidth),o.uniform4f(Ee.u.u_wallTint??null,...ee.wall),o.uniform1f(Ee.u.u_reach??null,oa)),o.bindVertexArray(Ee.vao),o.drawArrays(o.TRIANGLES,0,3),o.disable(o.SCISSOR_TEST)}function ut(Q,_e){if(Q.field.count>0&&k.membrane&&bt(k.membrane,Q,_e),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),Q.lines.count>0){let te=k.line;C(te,Q.lines),_(te),o.uniform1f(te.u.u_halfWidth??null,y.lineHalfWidth),o.uniform1f(te.u.u_aa??null,X),o.bindVertexArray(te.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,Q.lines.count)}if(Q.arrows.count>0){let te=k.arrow;C(te,Q.arrows),_(te),o.bindVertexArray(te.vao),o.drawArraysInstanced(o.TRIANGLES,0,6,Q.arrows.count)}if(Q.nodes.count>0){let te=k.node;C(te,Q.nodes),_(te),o.uniform1f(te.u.u_aa??null,X),o.activeTexture(o.TEXTURE0+$i),o.bindTexture(o.TEXTURE_2D_ARRAY,k.images),o.uniform1i(te.u.u_images??null,$i),o.bindVertexArray(te.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,Q.nodes.count)}}if(y.layers.forEach(ut),y.labels.count>0&&g){let Q=k.label;C(Q,y.labels),_(Q),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,k.atlas),o.uniform1i(Q.u.u_atlas??null,0);let _e=y.labelColor;o.uniform3f(Q.u.u_color??null,_e[0],_e[1],_e[2]);let te=y.labelBackground;o.uniform4f(Q.u.u_bg??null,te[0],te[1],te[2],te[3]);let[He,ae,De]=jr;o.uniform3f(Q.u.u_bgPad??null,He,ae,De);let ye=y.labelClip;o.uniform4f(Q.u.u_clip??null,ye[0],ye[1],ye[2],Di(ye[2])),o.bindVertexArray(Q.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,y.labels.count)}o.bindVertexArray(null),o.disable(o.BLEND)},destroy(){S||(S=!0,e.removeEventListener("webglcontextlost",w),e.removeEventListener("webglcontextrestored",T),v&&!o.isContextLost()&&Qi(o,v),v=null,o.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return N}var el="static/graphExternalLinks",tl="static/graphConfig",nl="static/graphLinkImages";function rl(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,a=.1,u=.3,i=1.8,s=1,c=.5,m=.5,h=.12,p=.02,o=1e3/60,d=1.5,v=.1,g=.05,b=4,L=.05,P=.8,S=.3;function x(C,_){return typeof C=="number"&&isFinite(C)?C:_}function A(C){var _=Array.isArray(C)?C[0]:C,R=Array.isArray(C)?C[1]:C;return _>0&&R>0?[_/2,R/2]:null}function F(){var C=Nu(),_=Xo();return _&&C.startsWith(_.replace(/^\\//,""))&&(C=C.slice(_.replace(/^\\//,"").length),C.startsWith("/")&&(C=C.slice(1))),C}function B(C){var _=document.querySelector(\'script[src="\'+C+\'"]\');return _?Promise.resolve():new Promise(function(R,N){var y=document.createElement("script");y.src=C,y.crossOrigin="anonymous",y.onload=R,y.onerror=N,document.head.appendChild(y)})}function w(C,_){C.textContent=_,C.style.display="flex",C.style.alignItems="center",C.style.justifyContent="center",C.style.color="var(--gray)",C.style.fontSize="0.9rem"}B("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){T()}).catch(function(C){console.error("[Graph] Failed to load libraries:",C);for(var _=document.querySelectorAll(".graph-container"),R=0;R<_.length;R++)w(_[R],"Graph could not load. Check your network connection.")});function T(){var C=window.d3;if(!C){console.error("[Graph] Libraries not loaded");return}var _="graph-visited",R="graph-hide-tags",N=!1;try{N=localStorage.getItem(R)==="true"}catch{}function y(I){N=I;try{localStorage.setItem(R,I?"true":"false")}catch{}}function k(){sa(),yn()&&Kr()}var X=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',ee=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\',ge=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>\';function we(I,re,q,H,Ye){var ve=document.createElement("button");return ve.type="button",ve.className=re,ve.innerHTML=q,ve.setAttribute("data-tooltip",H),ve.setAttribute("aria-label",H),ve.addEventListener("click",Ye),I.appendChild(ve),ve}function Ft(I,re){var q=we(I,"graph-tags-toggle",X,re?"Show tags":"Hide tags",function(){y(!N),k()});q.setAttribute("aria-pressed",re?"true":"false"),q.setAttribute("aria-label","Hide tags")}var bt=new Map;function ut(I,re){return bt.has(I)||bt.set(I,fetch(Or(I+".json")).then(function(q){return q.ok?q.json():{}}).catch(function(q){return console.warn("[Graph] Could not load "+re+":",q),{}})),bt.get(I)}function Q(I){return/^https?:\\/\\//i.test(I)?I:Or(I)}function _e(){return new Set(JSON.parse(localStorage.getItem(_)||"[]"))}function te(I){var re=_e();re.add(I),localStorage.setItem(_,JSON.stringify(Array.from(re)))}function He(I,re){if(!I)return re;var q=document.createElement("div");q.style.color=I,q.style.position="absolute",q.style.visibility="hidden",document.body.appendChild(q);var H=getComputedStyle(q).color;return q.remove(),H||re}function ae(I){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(I).catch(function(){}),new Promise(function(re){setTimeout(re,1500)})])}async function De(I,re,q,H){var Ye=!!H;H=H||{};var ve=Ze(re);ve===""&&(ve="index");var qr=_e();Ou(I);function lt(){return q!==void 0&&q!==it}if(lt())return function(){};var de=JSON.parse(I.dataset.cfg||"{}");if(H.baseConfig==="global"||H.baseConfig==="local"){var al=await ut(tl,"the graph settings");if(lt())return function(){};var Qr=al[H.baseConfig==="local"?"localGraph":"globalGraph"];Qr&&typeof Qr=="object"?de=rl(Qr,de):console.warn("[Graph] No graph settings to start from; using the defaults.")}var st=de.display||{},ul=de.forces||{},il=de.drag,ca=x(de.scale,1),ll=x(de.fontSize,.6),sl=!!de.focusOnHover,fa=de.zoom===!0,or=fa&&(!Ye||H.zoom===!0),da=j(x(de.maxZoomOut,25),1,100)/100,ma=j(x(de.maxZoomIn,400),100,1e4)/100,ha=!Ye&&de.homeButton===!0,pa=!Ye&&de.locateButton===!0,cl=!Ye&&de.focusCurrent===!0,En=typeof de.homePage=="string"?de.homePage.trim():"";En=Ze(En.replace(/^\\/+/,"").replace(/\\.md$/i,"")),En===""&&(En="index");function le(n,l=-1/0,f=1/0){return j(x(st[n],$n[n]),l,f)}function va(n){return typeof st[n]=="boolean"?st[n]:$n[n]}function ct(n){return x(ul[n],Yo[n])}var An={organic:va("organic"),organicStyle:st.organicStyle==="goo"||st.organicStyle==="cells"?st.organicStyle:$n.organicStyle,cellSize:le("cellSize",0,60),organicBlend:le("organicBlend",.05,10),organicGlow:le("organicGlow",0,1),linkThickness:le("linkThickness",0),arrows:va("arrows"),textFadeThreshold:le("textFadeThreshold"),focusOnHover:sl,labelBackground:le("labelBackground",0,1)},fl=getComputedStyle(document.documentElement),ga=fl.getPropertyValue("--bodyFont").trim()||"sans-serif",Zr=ll*15,dl=ae(Zr+"px "+ga),ml=de.showExternalLinks!==!1?ut(el,"external links"):Promise.resolve({}),hl=de.showLinkImages!==!1?ut(nl,"link images"):Promise.resolve({}),Jr;try{var _a=await fetchData;Jr=new Map;for(var Da in _a)Jr.set(Ze(Da),_a[Da])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var eo=!Ye&&!!de.showTags&&de.tagToggle!==!1,Fa=eo&&N,pl=await ml||{},vl=await hl||{};if(lt())return function(){};for(var me=oi({data:Jr,externalLinks:pl,slug:ve,depth:de.depth,showTags:!!de.showTags,hideTags:Fa,removeTags:de.removeTags||[],nodeSize:le("nodeSize",0),linkImages:vl,imageSize:le("imageSize",.5,5)}),Pe=new Map,ar=0;ar<me.nodes.length;ar++)Pe.set(me.nodes[ar].id,me.nodes[ar]);var Ie=null;if(Array.isArray(H.initial)&&(Ie=new Set(H.initial.filter(function(n){return Pe.has(n)}))),H.positions)for(var ba in H.positions){var to=Pe.get(ba),Cn=H.positions[ba];to&&Cn&&isFinite(Cn[0])&&isFinite(Cn[1])&&(to.x=Cn[0],to.y=Cn[1])}function ft(n){return Ie===null||Ie.has(n)}function gl(){return Ie===null?me:{nodes:me.nodes.filter(function(n){return Ie.has(n.id)}),links:me.links.filter(function(n){return Ie.has(n.source.id)&&Ie.has(n.target.id)}),linkKeys:me.linkKeys}}var xa=Math.max(0,ct("linkDistance")),kt=Kn(H.spacing),dt=xa*kt,ur={centreStrength:jo(ct("centreForce")),chargeStrength:Ju(ct("repelForce")),linkStrength:jo(ct("linkForce")),linkDistance:dt,lengthScale:kt};if(await dl,lt())return function(){};var mt={};function ya(){var n=getComputedStyle(document.documentElement);function l(f,D){return Uu(He(n.getPropertyValue(f).trim(),D))}mt.secondary=l("--secondary","#c792ea"),mt.tertiary=l("--tertiary","#82aaff"),mt.gray=l("--gray","#6c6c6c"),mt.lightgray=l("--lightgray","#d4d4d4"),mt.dark=l("--dark","#1a1a1a"),mt.light=l("--light","#f5f5f5")}ya();var Z=I.offsetWidth,J=I.offsetHeight||250,no=Math.min(window.devicePixelRatio||1,Zi),oe=document.createElement("canvas");oe.style.display="block",oe.style.touchAction="none",I.appendChild(oe);var Ve=null;try{Ve=Ji(oe,Z,J,no,An.organic?An.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!Ve)return oe.remove(),w(I,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};An.organic=An.organic&&Ve.organicSupported;var ro=null,oo=null;if(ha||pa||eo){var Pt=document.createElement("div");Pt.className="graph-controls",I.appendChild(Pt),ha&&(ro=we(Pt,"graph-home",ee,"Go to the home page",hu)),pa&&(oo=we(Pt,"graph-locate",ge,"Go to the current page",pu)),eo&&Ft(Pt,Fa)}var se=st.lens==="focus"||st.lens==="scroll"?st.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",ao=le("lensMagnification",1,16),Ne=ao,uo=le("lensReach",0),io=le("lensPull",0,.9),Ea=uo>0?1-io:1,Aa=le("lensTransition",0),nn=le("lensSpread",0,200),Ca=le("nodeSpacing",0,1e3),Sa=le("lensEdgePan",0,1e3),_l=le("hoverFade",0),Dl=le("scrollSpeed",.1,10),Fl=Math.max(0,ct("hoverRestHold")),bl=Math.max(0,ct("hoverFocusHold")),ir=Math.max(0,ct("hoverSettleFade")),lo=Math.max(0,ct("stopAfter"))*1e3,wa=j(ct("stopEnergy"),0,100)/100,Ra=le("lensLinkPull",0,.9),xl=le("lensLinkPullRadius",0),yl=Math.min(.9,Ra*i),Sn=le("lensInset",0,Math.min(Z,J)/3),rn={hideScale:le("lensHideScale",0,1),labelRadius:le("lensLabelRadius",0)},El=1-le("lensSmoothing",0,.95),so=Zn(Ne,s),Al=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),It=!1,lr=0,Ta=Zu(me.nodes.map(function(n){return n.text}),Zr,ga,no,Ve.maxTextureSize,ua(Ne*Jt(2)),le("labelWidth",0)*Zr);Ve.setLabelAtlas(Ta.canvas);function co(n){var l=mt[n.tint];n.stroke=l,n.fill=n.hollow||n.imageLayer!=null?mt.light:l}for(var sr=[],ht=new Map,cr=0;cr<me.nodes.length;cr++){var yt=me.nodes[cr],Ma=yt.tag||yt.external,fo={sim:yt,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:yt.external?ra:Oi,tint:yt.id===ve||yt.external?"secondary":qr.has(yt.id)?"tertiary":"gray",hollow:Ma,fill:null,stroke:null,strokeFactor:Ma?.25:0,label:Ta.rects[cr],active:!1,highlight:0,labelPin:0,reveal:1};co(fo),sr.push(fo),ht.set(yt.id,fo)}for(var on=sr.filter(function(n){return!!n.sim.image}).slice(0,Ve.maxImageLayers),mo=0,ho=0;ho<on.length;ho++)mo=Math.max(mo,on[ho].sim.radius);var La=$u(mo*Ne*Jt(2),no,on.length),po=on.map(function(){return null}),fr=!1;on.forEach(function(n,l){qu(Q(n.sim.image)).then(function(f){if(!(On||!f)){var D=Ku(f,La,{shape:n.shape===ra?"diamond":"disc",ring:h});D&&(po[l]=D,fr=!0,$t())}})});function Cl(){Ve.setImages(La,po),on.forEach(function(n,l){po[l]&&(n.imageLayer=l,n.strokeFactor=h,co(n))})}for(var dr=0,vo=0;vo<me.nodes.length;vo++)dr=Math.max(dr,me.nodes[vo].radius);var Sl=me.links.map(function(n){var l=me.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:ht.get(n.source.id),target:ht.get(n.target.id),drawLine:!(l&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),an,Fe,$e,Je;function Ba(){an=gl(),Fe=an.nodes,$e=sr.filter(function(n){return ft(n.sim.id)}),Je=Sl.filter(function(n){return ft(n.source.sim.id)&&ft(n.target.sim.id)})}var ne,ka,un,mr,hr;function Pa(){ne=Vo(C,an,ur),ne.stop(),ka=ne.force("link"),un=an.links.map(function(){return dt}),mr=un.slice(),hr=!0,Tt=null,Gn=!0}Ba(),Pa();var V={mode:se,width:Z,height:J,margin:Sn,cx:Z/2,cy:J/2,magnification:se==="focus"?1:Ne,mix:se==="focus"?{magnification:Ne,amount:0}:null},wn=[Z/2,J/2],Et=1,et=null,ln=se==="focus"?0:1,sn=ln,Rn=new Map,Nt=!0,je=!0,U={k:1,x:Z/2,y:J/2},cn=!0,Ae=null,he=[0,0],Re=null,tt=null,pr=!1,Gt=1,Ot=1,Be=null,Ut=1,Te=null,nt=null;function fn(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},l=0;l<Fe.length;l++){var f=Fe[l];f.x<n.minX&&(n.minX=f.x),f.x>n.maxX&&(n.maxX=f.x),f.y<n.minY&&(n.minY=f.y),f.y>n.maxY&&(n.maxY=f.y)}return n}function Tn(){var n=fn();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function wl(n){return Math.min(dr*Jt(n),Math.min(Z,J)/8)}function Ia(n,l){var f=2*(Sn+Math.min(l,Math.min(Z,J)/8)),D=Math.max(Z-f,1)/Math.max(n.maxX-n.minX,1),E=Math.max(J-f,1)/Math.max(n.maxY-n.minY,1);return j(Math.min(D,E,1)*ca,e,t)}function Rl(n){if(!(Ca>0)||Fe.length<2)return 0;var l=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),f=Math.min(Ca/Math.sqrt(l/Fe.length),1)*ca;return j(f,e,t)}function go(n,l){return Math.max(n/2-Sn-wl(l),1)/l}function vr(n,l,f,D,E,M){var O=go(D,E);return f-l<=2*O?M?j(n,f-O,l+O):(l+f)/2:j(n,l+O,f-O)}function Na(n,l,f){return tt?[vr(tt[0],n.minX,n.maxX,Z,l,f),vr(tt[1],n.minY,n.maxY,J,l,f)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function Mn(){return[(Z/2-U.x)/U.k,(J/2-U.y)/U.k]}var Ga=!!H.stableFit;function Tl(n){var l=Math.max(Z/2-Sn,1),f=Math.max(J/2-Sn,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-l),minY:Math.min(isFinite(n.minY)?n.minY:0,-f),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,l),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,f)}}function _o(n){var l=n||fn();if(Ga&&(l=Tl(l)),!isFinite(l.minX))return pr=!1,{k:Gt,base:1,x:Z/2,y:J/2};var f=Ia(l,0);f=Ia(l,dr*Jt(f));var D=f;f=Math.max(f,Rl(l));var E=Do(f);pr=E>D*(1+1e-6);var M=se==="scroll"&&Ae?Ae:Na(l,E);return{k:E,base:f,x:Z/2-E*M[0],y:J/2-E*M[1]}}function Do(n){return j(n*Gt,e,t)}function Ml(n){if(Gt===Ot)return Te||(Be=null),!1;var l=cn?1:Wr(S,n),f=Math.exp(fe(Math.log(Gt),Math.log(Ot),l));return Math.abs(f/Ot-1)<.001&&(f=Ot),Gt=f,!0}function Oa(n){var l=Qn(V,Be.screen[0],Be.screen[1]);return[Be.world[0]+(Z/2-l[0])/n,Be.world[1]+(J/2-l[1])/n]}function Ua(n,l){if(Ot=j(n,da,ma),Be=null,l){var f=Wt(l[0],l[1]);isFinite(f[0])&&isFinite(f[1])&&(Be={screen:l,world:f})}Be&&(nt=null,Re=null),ie()}function Wa(n,l,f){return n<f?-Me(0,1,(f-n)/f):n>l-f?Me(0,1,(n-(l-f))/f):0}function Ll(n,l){if(pr)return!0;if(!n||!(U.k>0)||!isFinite(l.minX))return!1;var f=Mn(),D=go(Z,U.k),E=go(J,U.k);return l.minX<f[0]-D||l.maxX>f[0]+D||l.minY<f[1]-E||l.maxY>f[1]+E}function Bl(n,l,f){if(!(Sa>0)||!Ue||!It||We)return!1;var D=Math.min(Sa,Math.min(Z,J)/3),E=Wa(Ue[0],Z,D),M=Wa(Ue[1],J,D);if(E===0&&M===0||!Ll(l,f))return!1;var O=P*Math.min(Z,J)*n/1e3/Math.max(U.k,1e-9),z=tt||Mn(),G=[vr(z[0]+E*O,f.minX,f.maxX,Z,U.k,l),vr(z[1]+M*O,f.minY,f.maxY,J,U.k,l)];tt=G;var K=Math.abs(G[0]-z[0])+Math.abs(G[1]-z[1])>1e-9;return K&&(nt=null),K}function za(){return!nt||!wt(nt)?!1:(tt=[nt.x,nt.y],!0)}function kl(n){var l=cn?1:Wr(El,n),f=cn?1:n/Aa,D=!1,E=.15;et&&(et.t=cn?1:en(et.t,1,n/et.ms),Pl(fe(et.from,et.to,Me(0,1,et.t))),et.t>=1&&(et=null,Oe&&Er()),D=!0,je=!0);var M=Ml(n);if(M&&(D=!0,je=!0),cn){za();var O=_o();Ln(O.k,O.x,O.y),Ut=O.base,D=!0,je=!0}else if(se==="scroll"){if(Re&&!W){var z=Ae||Tn(),G=Fo(Re.at()),K=fe(z[0],G[0],l),ue=fe(z[1],G[1],l);Ae=[K,ue],Re.reached||(je=!0),Math.hypot(G[0]-K,G[1]-ue)*U.k*Ne<.5&&(Ae=Re.release?null:G,Re.hold?Re.reached=!0:Re=null)}var $=Oe||ot()?Ut:fe(Ut,_o().base,E);Ut=$;var Y=Do($);Be&&(Ae=Fo(Oa(Y)));var Ce=Ae||Tn();Ln(Y,Z/2-Y*Ce[0],J/2-Y*Ce[1])&&(D=!0)}else{var Se=ce||ot()&&!We,xe=fn(),be=Bl(n,Se,xe);be&&(je=!0);var Le=za(),vt=_o(xe),pn=Se?Ut:fe(Ut,vt.base,E);Ut=pn;var qe=Do(pn);if(Be&&(tt=Oa(qe)),!Se||be||M||Be||Le)if(tt){var Qe=Na(xe,qe,Se),Un=Z/2-qe*Qe[0],ze=J/2-qe*Qe[1],Wn=Se&&!Le||be||Be;(Wn?Ln(qe,Un,ze):Ln(qe,fe(U.x,Un,E),fe(U.y,ze,E)))&&(D=!0)}else Ln(qe,fe(U.x,vt.x,E),fe(U.y,vt.y,E))&&(D=!0)}if(se==="focus"){var Kt=fi(V,wn[0],wn[1]),at=ce?1:l,zn=fe(V.cx,Kt[0],at),Xn=fe(V.cy,Kt[1],at),qt=fe(V.magnification,Et,l);(Math.abs(qt-Et)<.001||ln>=1)&&(qt=Et);var vn=en(ln,sn,f);(Math.abs(zn-V.cx)>.01||Math.abs(Xn-V.cy)>.01||vn!==ln||qt!==V.magnification)&&(D=!0,je=!0),V.cx=zn,V.cy=Xn,ln=vn,V.magnification=qt,V.mix.amount=Me(0,1,ln)}else if(!W&&(he[0]!==0||he[1]!==0)){Xa(he[0]*n,he[1]*n);var Hn=Math.pow(.94,n/16);he[0]*=Hn,he[1]*=Hn,Math.hypot(he[0],he[1])<.01&&(he=[0,0]),D=!0}var Mr=!Al||It||W?1:0,Yn=en(lr,Mr,f);return Yn!==lr&&(D=!0),lr=Yn,cn=!1,D}function Pl(n){Ne=n,so=Zn(n,s),V.mix?V.mix.magnification=n:V.magnification=n}function Ln(n,l,f){var D=Math.abs(n-U.k)>U.k*1e-4||Math.abs(l-U.x)>.01||Math.abs(f-U.y)>.01;return U={k:n,x:l,y:f},D}function Fo(n){var l=fn();return isFinite(l.minX)?[j(n[0],l.minX,l.maxX),j(n[1],l.minY,l.maxY)]:n}function Xa(n,l){Ae||(Ae=Tn());var f=Dl/(U.k*Ne),D=[Ae[0]-n*f,Ae[1]-l*f];Ae=Fo(D),je=!0,Ae[0]!==D[0]&&(he[0]=0),Ae[1]!==D[1]&&(he[1]=0)}function Wt(n,l){var f=Qn(V,n,l);return[(f[0]-U.x)/U.k,(f[1]-U.y)/U.k]}var Ge=null,Bn=[],rt=!0,W=null,ce=null,kn=!1,At=null,zt=new Set,Oe=null,Ue=null,Pn=null,gr=0,bo=!1;Ve.onRestored=ie;function xo(){return Ge!==null&&ht.get(Ge)||null}function ot(){return kn&&!Sr?null:xo()}var yo=null,_r=new Set;function Eo(){var n=ot();n!==yo&&(Pn=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,Er(),In(),Xt(.2),ie())}function Il(){kn&&(kn=!1,nt=null,Eo())}function Xt(n){ne.alpha()<n&&(ne.alpha(n),Co())}var Ao=performance.now(),Dr=[0,0],Fr=[1/0,1/0];function Co(){Ao=performance.now(),Dr=[0,0],Fr=[1/0,1/0]}function Ha(n,l){var f=Math.min(ir,lo),D=lo>0?qn(l-Ao,lo-f,f):1;return Math.min(D,qn(l-Fr[n],0,ir))}function Nl(n){if(wa>0){for(var l=!!(ot()||ce),f=l?zt:null,D=[0,0],E=0;E<Fe.length;E++){var M=Fe[E],O=(M.vx||0)*(M.vx||0)+(M.vy||0)*(M.vy||0);isFinite(O)&&(D[f&&f.has(M.id)?0:1]+=O)}for(var z=0;z<2;z++)D[z]>Dr[z]?Dr[z]=D[z]:Fr[z]===1/0&&D[z]<wa*Dr[z]&&(Fr[z]=n)}}function In(){var n=ot();n!==yo&&_r.clear(),yo=n;var l=ce||(n?n.sim:null);At&&At!==l&&(At.fx=null,At.fy=null),l&&l!==At&&(l.fx=l.x,l.fy=l.y),At=l,ne.isolate(n||ce?zt:new Set,!ce),ne.focusCentre(n||ce?Pn:null),ne.alphaTarget(ce?.3:n?.18:0),Co(),Gn=!0}function Ht(n){if(n!==Ge){Ge=n,zt=ia($e,Je,n);var l=xo();Pn=l&&isFinite(l.sim.x)&&isFinite(l.sim.y)?[l.sim.x,l.sim.y]:null,se==="scroll"&&n!==null&&!Ae&&(Ae=Tn()),Er(),In(),Xt(.2),se==="focus"&&(oe.style.cursor=br(Ue&&mn(Ue))),ie(),typeof H.onHover=="function"&&Bn.push(n)}}function Ya(n){return!(typeof H.canOpen=="function"&&!H.canOpen(n))}function br(n){return n&&(n.sim.id!==Ge||Ya(n.sim.id))?"pointer":""}function ja(n){Ya(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Or(n.id))}function dn(n){var l=oe.getBoundingClientRect();return[n.clientX-l.left,n.clientY-l.top]}function mn(n){return Yi($e,n[0],n[1],xo())}function Va(n){return Ge!==null&&!(n&&zt.has(n.sim.id))}function $a(n){if(oe.setPointerCapture)try{oe.setPointerCapture(n)}catch{}}function Ka(n){if(W&&n.pointerId!==W.id){n.pointerType==="touch"&&Gl(n);return}if(!(W||n.pointerType==="mouse"&&n.button!==0)){$t();var l=dn(n);Ue=l,n.pointerType!=="touch"&&(It=!0);var f=mn(l),D=se==="focus"&&Va(f);Il(),W={id:n.pointerId,start:l,last:l,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:se==="scroll"&&Math.hypot(he[0],he[1])>p,clearsOnly:D},he=[0,0],$a(n.pointerId),se==="focus"?(wn=l,We||(sn=1,Et=Ea),D?Ht(null):(f&&il&&n.pointerType==="mouse"&&(ce=f.sim,In(),Xt(.3)),f&&f.sim.id!==Ge&&(W.selects=!0),Ht(f?f.sim.id:null))):(Re=null,ie())}}function qa(n){if(Za(n)){Ol(n);return}$t();var l=dn(n);if(Ue=l,!W||n.pointerId!==W.id){if(n.pointerType==="touch")return;It||ie(),It=!0,oe.style.cursor=br(mn(l));return}var f=l[0]-W.last[0],D=l[1]-W.last[1],E=Math.max(n.timeStamp-W.lastTime,1);W.last=l,W.lastTime=n.timeStamp,Math.hypot(l[0]-W.start[0],l[1]-W.start[1])>6&&(W.moved=!0),se==="focus"?wn=l:W.moved&&(Xa(f,D),he=[.7*he[0]+.3*f/E,.7*he[1]+.3*D/E]),ie()}function xr(n){if(Za(n)){Ul(n);return}if(!(!W||n.pointerId!==W.id)){$t();var l=dn(n),f=!W.moved&&!W.stopsFling&&!W.clearsOnly&&n.timeStamp-W.startTime<500,D=!!W.selects;if(n.timeStamp-W.lastTime>80&&(he=[0,0]),ce&&(ce=null,In()),W=null,se==="focus"&&n.pointerType!=="mouse"&&(sn=0,Et=1),n.type==="pointerup"&&f){var E=mn(l);if(se==="scroll"){if(E&&E.sim.id===Ge)ja(E.sim);else if(Va(E))Ht(null);else if(E){Ht(E.sim.id);var M=E.sim;Re={at:function(){return[M.x,M.y]},hold:!0}}else{Ht(null);var O=Wt(l[0],l[1]);isFinite(O[0])&&isFinite(O[1])&&(Re={at:function(){return O}})}Re&&(he=[0,0])}else E&&!D&&E.sim.id===Ge&&ja(E.sim)}n.pointerType!=="touch"&&(oe.style.cursor=br(mn(l))),ie()}}function Gl(n){if(!(!or||Te||ce)){var l=dn(n),f=Qa(W.last,l),D=Wt(f[0],f[1]);!isFinite(D[0])||!isFinite(D[1])||($t(),Te={id:n.pointerId,at:l,d0:Math.max(Ja(l),1),z0:Gt,world:D},W.moved=!0,he=[0,0],Re=null,nt=null,$a(n.pointerId),eu())}}function Qa(n,l){return[(n[0]+l[0])/2,(n[1]+l[1])/2]}function Za(n){return!!Te&&(n.pointerId===W.id||n.pointerId===Te.id)}function Ja(n){return Math.hypot(n[0]-W.last[0],n[1]-W.last[1])}function Ol(n){var l=dn(n);n.pointerId===Te.id?Te.at=l:(W.last=l,W.lastTime=n.timeStamp),eu()}function eu(){var n=Ja(Te.at);Gt=Ot=j(Te.z0*n/Te.d0,da,ma),Be={screen:Qa(W.last,Te.at),world:Te.world},je=!0,ie()}function Ul(n){n.pointerId===W.id&&(W.id=Te.id,W.start=W.last=Te.at,W.startTime=W.lastTime=n.timeStamp),Te=null,Be=null,he=[0,0],ie()}function yr(n){n.preventDefault();var l=n.deltaMode===1?.05:n.deltaMode?1:.002,f=-n.deltaY*l*(n.ctrlKey?10:1);!isFinite(f)||f===0||Ua(Ot*Math.pow(2,f),dn(n))}function tu(n){W||n.pointerType==="touch"||(Ue=null,It=!1,ie(),oe.style.cursor="")}function nu(n){se!=="focus"||n.pointerType==="touch"||W&&n.pointerId===W.id||(hn=[n.clientX,n.clientY],ru=!!Pt&&n.target instanceof Node&&Pt.contains(n.target),ou())}var ru=!1;function ou(){if(hn){var n=oe.getBoundingClientRect(),l=n.left,f=n.top,D=n.left+n.width,E=n.top+n.height;if(We&&We.box){var M=n.left+n.width/2,O=n.top+n.height/2;l=M-We.box[0],D=M+We.box[0],f=O-We.box[1],E=O+We.box[1]}var z=Yr(hn[0],hn[1],l,f,D,E),G,K;We?(G=1-We.pull*qo(z,uo),K=0):ru?(G=1,K=0):(G=z>0?1-io*qo(z,uo):Ea,K=z>0?0:1),!(K===0&&sn===0&&G===1&&Et===1)&&(wn=[hn[0]-n.left,hn[1]-n.top],Et=G,sn=K,ie())}}function au(){W||(It=!1,sn=0,Et=1,ie())}oe.addEventListener("pointerdown",Ka),oe.addEventListener("pointermove",qa),oe.addEventListener("pointerup",xr),oe.addEventListener("pointercancel",xr),oe.addEventListener("pointerleave",tu),or&&oe.addEventListener("wheel",yr,{passive:!1}),window.addEventListener("pointermove",nu,{passive:!0}),document.documentElement.addEventListener("mouseleave",au);var uu=aa(),So={x:V.cx,y:V.cy,radius:rn.labelRadius},Yt={nodes:$e,links:Je,hoveredId:null,options:An,palette:mt,bounds:{width:Z,height:J,padding:4},labelClip:So,labelOpacity:0,hoverAmount:0,plainLabels:se==="scroll"};function Wl(){if(se==="scroll"||_r.size===0||!ot()||!(U.k>0)){ne.focusBounds(null);return}var n=vi(V,so);ne.focusBounds([(n[0]-U.x)/U.k,(n[1]-U.y)/U.k,(n[2]-U.x)/U.k,(n[3]-U.y)/U.k],_r)}function wo(n){var l=Z<=J?Fn(V,V.cx+n,V.cy):Fn(V,V.cx,V.cy+n);return{radius:Math.hypot(l.x-V.cx,l.y-V.cy),scale:l.scale}}function Ro(n){var l=Z<=J?Qn(V,V.cx+n,V.cy):Qn(V,V.cx,V.cy+n);return Math.hypot(l[0]-V.cx,l[1]-V.cy)}function zl(n){if(se!=="scroll"||!(nn>0)||!n)return null;var l=[],f=0;if(zt.forEach(function($){var Y=ht.get($);Y&&$!==n.sim.id&&(l.push(Y.sim),f=Math.max(f,Y.sim.radius))}),l.length===0)return null;var D=Jt(U.k),E=f*D,M=n.sim.radius*D*Ne,O=Ro(M+.75*nn),z=Ro(M+.75*nn+E*wo(O).scale),G=Xl(),K=rn.hideScale>0?Zn(Ne,rn.hideScale):.9,ue=ii(l.length,{inner:z,shown:.95*Math.max(so,K)*G,hidden:rn.hideScale>0?Zn(Ne,Ko(rn.hideScale))*Hl():0,spacing:nn/Ne+2*E,fits:function($){var Y=wo($);return 2*Math.PI*Y.radius/(nn+2*E*Y.scale)},next:function($){var Y=wo($);return Ro(Y.radius+nn+2*E*Y.scale)}});return ue.length===0?null:{hub:n.sim,slots:li(n.sim,l,ue.map(function($){return $.count})),radii:ue.map(function($){return $.radius}),world:ue.map(function($){return $.radius/U.k})}}function Xl(){return Math.max(Math.min(Z,J)/2-Dn(V),1)}function Hl(){var n=Dn(V);return Math.max(Math.hypot(Z/2-n,J/2-n),1)}function Er(){Oe=zl(ot()),Oe?ne.focusRing(Oe.hub,Oe.slots,Oe.world):ne.focusRing(null,null,[]),Nt=!0,je=!0}function Yl(){if(Nt){Nt=!1;var n=je;je=!1;var l=ot()?yl:Ra*(V.mix?V.mix.amount:1),f=!!Oe&&U.k>0;if(!(l===0&&hr&&!f)){Rn.clear();var D=ot();D?Rn.set(D.sim.id,1):l>0&&zi($e,V.cx,V.cy,xl,Rn);for(var E=0,M=0;M<an.links.length;M++){var O=an.links[M],z=null;f&&(O.source===Oe.hub?z=Oe.slots.get(O.target.id):O.target===Oe.hub&&(z=Oe.slots.get(O.source.id)));var G=z?Oe.world[z.ring]:ai(dt,l,Rn.get(O.source.id)||0,Rn.get(O.target.id)||0);mr[M]=G,E=Math.max(E,Math.abs(G-un[M]))}if(E>r*Math.max(dt,1)){var K=un;un=mr,mr=K,hr=l===0&&!f,ka.distance(function(ue,$){return un[$]}),n&&Xt(a)}}}}var iu=Math.max(0,x(H.revealFade,600)),Ar=!1,Ct=[],pt=new Set,jt=null,Cr=[],St=[],Nn=null,To=0,Ke=null,We=null,hn=null;function lu(n,l){return typeof n=="string"?n:typeof n=="function"?n(l):n&&typeof n=="object"?n[l]:null}function wt(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function su(){for(var n=0,l=0,f=0,D=0;D<Fe.length;D++)wt(Fe[D])&&(n+=Fe[D].x,l+=Fe[D].y,f++);return f>0?[n/f,l/f]:null}function jl(n,l,f,D,E){if(n.vx=0,n.vy=0,!wt(n)){if(D){var M=Wt(Z/2,J/2);if(isFinite(M[0])&&isFinite(M[1])){var O=Math.random()*2*Math.PI,z=1/Math.max(U.k,1e-9);n.x=M[0]+Math.cos(O)*z,n.y=M[1]+Math.sin(O)*z;return}}var G=l!=null&&ft(l)?Pe.get(l):null;if(!wt(G)){G=null;for(var K=0;K<me.links.length&&!G;K++){var ue=me.links[K],$=ue.source===n?ue.target:ue.target===n?ue.source:null;$&&ft($.id)&&wt($)&&(G=$)}}var Y,Ce,Se,xe;if(G)Ce=G.x,Se=G.y,Y=E&&Math.hypot(Ce-E[0],Se-E[1])>=1?Math.atan2(Se-E[1],Ce-E[0]):Math.random()*2*Math.PI,Y+=(Math.random()-.5)*(Math.PI/1.5),xe=G.radius+n.radius+4;else{var be=fn();Ce=E?E[0]:0,Se=E?E[1]:0,Y=Math.random()*2*Math.PI,xe=isFinite(be.minX)?Math.hypot(be.maxX-be.minX,be.maxY-be.minY)/2+Math.max(dt,30):Math.random()*10}if(n.x=Ce+Math.cos(Y)*xe,n.y=Se+Math.sin(Y)*xe,f&&G){var Le=Math.max(.6*dt,3*(G.radius+n.radius))/1.5;n.vx=Math.cos(Y)*Le,n.vy=Math.sin(Y)*Le}}}function cu(n){var l=ne.alpha();ne.stop(),Ba(),Yt.nodes=$e,Yt.links=fu(),Pa(),ne.alpha(Math.max(l,n)),zt=ia($e,Je,Ge),Er(),In(),ie()}function Vl(){if(Ct.length!==0){var n=Ct;if(Ct=[],Ie===null){for(var l=0;l<n.length;l++)n[l].resolve();return}for(var f=su(),D=0,E=0;E<n.length;E++){var M=n[E],O=M.ids,z={nodes:[],whenSeen:M.whenSeen,pending:M.whenSeen,resolve:M.resolve};if(St.push(z),M.whenSeen){Cr.push({request:M,wait:z});continue}for(var G=0;G<O.length;G++){var K=O[G],ue=Pe.get(K);if(!(!ue||Ie.has(K))){var $=!!M.pop;jl(ue,lu(M.from,K),$,!!M.centre,f),Ie.add(K),wr.add(K),_r.add(K);var Y=ht.get(K);Y.revealMs=Math.max(0,x(M.fade,iu)),Y.revealPop=$,Y.highlight=0,Y.reveal=Y.revealMs>0?0:1,Y.reveal<1&&(Ar=!0),z.nodes.push(Y),D++}}}!jt&&Cr.length>0&&du(),D!==0&&cu(.3)}}function fu(){return pt.size===0?Je:Je.filter(function(n){return!pt.has(n.source)&&!pt.has(n.target)})}function du(){var n=Cr.shift(),l=new Map,f=[];function D(jn){var gt={};for(var Du in jn)gt[Du]=jn[Du];return delete gt.index,gt.vx=0,gt.vy=0,gt.fx=null,gt.fy=null,l.set(jn.id,gt),f.push(gt),gt}for(var E=[],M=0;M<Fe.length;M++){var O=Fe[M];if(wt(O)){var z=D(O);z.fx=O.x,z.fy=O.y,E.push([O,O.x,O.y])}}for(var G=[],K=n.request,ue=0;ue<K.ids.length;ue++){var $=K.ids[ue];!Pe.has($)||Ie.has($)||l.has($)||(D(Pe.get($)),G.push($))}for(var Y=new Map,Ce=0;Ce<me.links.length;Ce++){var Se=me.links[Ce],xe=Se.source.id,be=Se.target.id;!l.has(xe)||!l.has(be)||(Y.has(xe)||Y.set(xe,[]),Y.has(be)||Y.set(be,[]),Y.get(xe).push(be),Y.get(be).push(xe))}for(var Le=su(),vt=fn(),pn=new Set(E.map(function(jn){return jn[0].id})),qe=0;qe<G.length;qe++){for(var Qe=l.get(G[qe]),Un=lu(K.from,Qe.id),ze=pn.has(Un)?l.get(Un):null,Wn=Y.get(Qe.id)||[],Kt=0;Kt<Wn.length&&!ze;Kt++)pn.has(Wn[Kt])&&(ze=l.get(Wn[Kt]));var at;if(ze){at=Le&&Math.hypot(ze.x-Le[0],ze.y-Le[1])>=1?Math.atan2(ze.y-Le[1],ze.x-Le[0]):Math.random()*2*Math.PI,at+=(Math.random()-.5)*(Math.PI/1.5);var zn=ze.radius+Qe.radius+4;Qe.x=ze.x+Math.cos(at)*zn,Qe.y=ze.y+Math.sin(at)*zn}else{at=Math.random()*2*Math.PI;var Xn=isFinite(vt.minX)?Math.hypot(vt.maxX-vt.minX,vt.maxY-vt.minY)/2+Math.max(dt,30):Math.random()*10;Qe.x=(Le?Le[0]:0)+Math.cos(at)*Xn,Qe.y=(Le?Le[1]:0)+Math.sin(at)*Xn}pn.add(Qe.id)}for(var qt=[],vn=0;vn<me.links.length;vn++){var Hn=me.links[vn],Mr=l.get(Hn.source.id),Yn=l.get(Hn.target.id);Mr&&Yn&&qt.push({source:Mr,target:Yn})}var Po=Vo(C,{nodes:f,links:qt,linkKeys:me.linkKeys},ur);Po.stop(),Po.alpha(1),jt={sim:Po,copyById:l,fresh:G,shown:E,job:n}}function $l(){if(jt){var n=jt.sim,l=performance.now()+b;do n.tick();while(n.alpha()>=g&&performance.now()<l);n.alpha()<g&&Kl()}}function Kl(){var n=jt;jt=null;for(var l=0,f=0,D=0;D<n.shown.length;D++)l+=n.shown[D][0].x-n.shown[D][1],f+=n.shown[D][0].y-n.shown[D][2];n.shown.length>0&&(l/=n.shown.length,f/=n.shown.length);for(var E=n.job.request,M=n.job.wait,O=0,z=0;z<n.fresh.length;z++){var G=n.fresh[z];if(!Ie.has(G)){var K=Pe.get(G),ue=n.copyById.get(G);K.x=ue.x+l,K.y=ue.y+f,K.vx=0,K.vy=0,Ie.add(G);var $=ht.get(G);$.revealMs=Math.max(0,x(E.fade,iu)),$.revealPop=!!E.pop,$.highlight=0,$.reveal=0,pt.add($),M.nodes.push($),O++}}M.pending=!1,O>0&&(se==="scroll"?!Ae&&!Re&&(Ae=Mn()):tt||(tt=Mn()),cu(L)),Cr.length>0&&du(),ie()}function ql(){var n=!1;pt.forEach(function(l){var f=l.screen,D=l.sim.radius*f.scale;f.x+D<0||f.y+D<0||f.x-D>Z||f.y-D>J||(pt.delete(l),l.reveal=l.revealMs>0?0:1,l.reveal<1&&(Ar=!0),n=!0)}),n&&(Yt.links=fu(),rt=!0)}function Ql(){for(var n=[],l=0;l<St.length;l++){var f=St[l],D=!f.pending&&f.nodes.every(function(E){return E.reveal>=1||pt.has(E)});D?f.resolve():n.push(f)}St=n}function Zl(n){if(!Ar)return!1;for(var l=!1,f=0;f<$e.length;f++){var D=$e[f];D.reveal>=1||pt.has(D)||(D.reveal=en(D.reveal,1,n/D.revealMs),D.reveal<1&&(l=!0))}return Ar=l,!0}var Rt=null;function mu(){Rt&&Rt!==At&&Rt!==ce&&(Rt.fx=null,Rt.fy=null),Rt=null}function Jl(n){var l=!1,f=Nn!==null&&ft(Nn)?Pe.get(Nn):null;if(!f||!wt(f)||!Ue||W||!(To>0)||f===At||f===ce){mu();return}Rt!==f&&mu(),Rt=f;var D=Ue[0],E=Ue[1];Ke&&(D=Z/2+Ke[0]*Math.tanh((D-Z/2)/Ke[0]),E=J/2+Ke[1]*Math.tanh((E-J/2)/Ke[1]));var M=Wt(D,E),O=M[0]-f.x,z=M[1]-f.y,G=Math.hypot(O,z);if(isFinite(G)&&G>=.5){var K=G*Wr(.04,n),ue=To*n/1e3/Math.max(U.k,1e-9),$=Math.min(G,K,ue);f.x+=O/G*$,f.y+=z/G*$,l=!0}if(Ke){var Y=Fn(V,f.x*U.k+U.x,f.y*U.k+U.y),Ce=j(Y.x,Z/2-Ke[0],Z/2+Ke[0]),Se=j(Y.y,J/2-Ke[1],J/2+Ke[1]);if(Ce!==Y.x||Se!==Y.y){var xe=Wt(Ce,Se);isFinite(xe[0])&&isFinite(xe[1])&&(f.x=xe[0],f.y=xe[1],l=!0)}}if(f.fx=f.x,f.fy=f.y,!!l){Nt=!0,je=!0,ie();for(var be=0;be<Je.length;be++)if(Je[be].source.sim===f||Je[be].target.sim===f){Xt(.05);break}}}function es(){if(Bn.length!==0){var n=Bn;Bn=[];for(var l=0;l<n.length;l++)try{H.onHover(n[l])}catch(f){console.error("[Graph] Director error:",f)}}}var Mo={nodes:function(){return me.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return me.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return Pe.has(n)&&ft(n)},reveal:function(n,l,f){var D={ids:[].concat(n||[]),from:l,fade:f&&f.fade,pop:!!(f&&f.pop),centre:!!(f&&f.centre),whenSeen:!!(f&&f.whenSeen),resolve:null},E=new Promise(function(M){D.resolve=M});return Ct.push(D),ie(),E},follow:function(n,l,f){Nn=n??null,To=x(l,120),Ke=A(f),ie()},lensOutside:function(n){n?We={box:A(n.box),pull:j(x(n.pull,io),0,.9)}:We=null,ou(),ie()},magnify:function(n,l){var f=n==null?ao:j(x(n,ao),1,16),D=Math.max(0,x(l,Aa));et={from:Ne,to:f,t:0,ms:D},ie()},lensMode:function(){return se},unfocus:function(){kn=!1,nt=null,Ht(null),he=[0,0],se==="scroll"&&(Re={at:Tn,release:!0}),ie()},focus:function(n){if(n==null){Mo.unfocus();return}var l=ht.get(n);if(!(!l||!ft(n))){if(kn=!0,Ht(n),Eo(),he=[0,0],se==="scroll"){var f=l.sim;Re={at:function(){return[f.x,f.y]},hold:!0}}else oe.style.cursor=br(Ue?mn(Ue):null);ie()}},setStableFit:function(n){Ga=!!n,ie()},pinLabel:function(n,l){var f=ht.get(n);f&&(f.labelPin=l===!1?0:typeof l=="number"?j(l,0,1):1,ie())},positions:function(){for(var n={},l=0;l<Fe.length;l++)wt(Fe[l])&&(n[Fe[l].id]=[Fe[l].x,Fe[l].y]);return n},spacing:function(n){var l=Kn(n);l!==kt&&(kt=l,dt=xa*kt,ur.linkDistance=dt,ur.lengthScale=kt,ne.lengthScale(kt),hr=!1,Nt=!0,Xt(u),ie())},hovered:function(){return Ge},allowZoom:function(n){or=fa&&!!n,or?oe.addEventListener("wheel",yr,{passive:!1}):(oe.removeEventListener("wheel",yr),Te=null)}};function Lo(n,l){!Pe.has(n)&&Pe.has(n+"/")&&(n=n+"/");var f=Pe.get(n);!f||!ft(n)||(l&&Ua(1),Mo.focus(n),se==="focus"&&(nt=f))}function hu(){Lo(En,!0)}function pu(){Lo(ve,!1)}cl&&Lo(ve,!0);var Tt=null,Gn=!1,Sr=!1,wr=new Set;function vu(){return!Sr&&ne.alpha()<g&&(Sr=!0,Eo()),Sr}function ts(){if(vu()){if(wr.size>0&&ne.alpha()<g&&(wr.clear(),Gn=!0),!pr||!(U.k>0)){Tt&&(Tt=null,ne.freeze(null));return}var n=Mn();if(!(Tt&&!Gn&&Math.abs(n[0]-Tt.x)*U.k<v*Z&&Math.abs(n[1]-Tt.y)*U.k<v*J&&Math.abs(U.k/Tt.k-1)<v)){Gn=!1;for(var l=d*Z/2/U.k,f=d*J/2/U.k,D=new Set,E=0;E<Fe.length;E++){var M=Fe[E];M===ce||M.id===Nn||zt.has(M.id)||wr.has(M.id)||(Math.abs(M.x-n[0])>l||Math.abs(M.y-n[1])>f)&&D.add(M.id)}Tt={x:n[0],y:n[1],k:U.k},ne.freeze(D)}}}var On=!1,Bo=!1,Vt=performance.now(),Rr=!0;function $t(){!Bo||On||(Bo=!1,Vt=performance.now()-o,requestAnimationFrame(ko))}function ie(){rt=!0,$t()}function gu(){ya(),sr.forEach(co),ie()}document.addEventListener("themechange",gu);var Tr=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){Rr=n[n.length-1].isIntersecting,Rr&&$t()}):null;Tr&&Tr.observe(oe);function ns(){try{return Ve.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),_u(),w(I,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function ko(n){if(!On){var l=j((n||performance.now())-Vt,0,50);Vt=n||performance.now(),es();var f=kl(l);if(f&&(rt=!0,Nt=!0),Vl(),Zl(l)&&(rt=!0),Jl(l),ts(),ce&&W){var D=Wt(W.last[0],W.last[1]),E=Math.hypot(D[0]-ce.x,D[1]-ce.y);E>m/Math.max(U.k,1e-9)&&(Co(),Xt(.3)),ce.fx=ce.x=D[0],ce.fy=ce.y=D[1],Pn=[D[0],D[1]],ne.focusCentre(Pn),rt=!0}var M=!1;Wl();var O=Ha(1,Vt);if(ot()||ce){var z=Vt-Ao,G=Math.min(qn(z,bl,ir),Ha(0,Vt)),K=ce?G:Math.min(qn(z,Fl,ir),O);ne.settle(G,K);var ue=c/Math.max(U.k,1e-9);M=G===0&&K===0&&!ne.focusOutOfBounds(ue)&&!ne.focusOffRing(ue)}else ne.settle(1,O),O===0&&(M=!0,ne.alpha(0));if(!M&&ne.alpha()>=ne.alphaMin()&&(ne.tick(),Nl(Vt),rt=!0,Nt=!0),$l(),vu(),fr&&(fr=!1,Cl(),rt=!0),(rt||bo)&&Rr&&ns()){rt=!1,Wi($e,U,V,rn),pt.size>0&&ql(),St.length>0&&Ql();var $=l/_l,Y=Ge!==null?1:0;gr=en(gr,Y,$),bo=Xi($e,Je,$)||gr!==Y,Yt.hoveredId=Ge,Yt.hoverAmount=Me(0,1,gr),So.x=V.cx,So.y=V.cy,Yt.labelOpacity=Me(0,1,lr),ji(Yt,uu),Ve.render(uu)}if(!On){Yl();var Ce=Rr&&(rt||bo)||f||Ct.length>0||jt!==null||Bn.length>0||fr||!M&&ne.alpha()>=ne.alphaMin();Ce?requestAnimationFrame(ko):Bo=!0}}}if(typeof H.attach=="function")try{H.attach(Mo)}catch(n){console.error("[Graph] Director error:",n)}function _u(){On=!0,ne.stop();for(var n=0;n<St.length;n++)St[n].resolve();for(var l=0;l<Ct.length;l++)Ct[l].resolve();St=[],Ct=[],oe.removeEventListener("pointerdown",Ka),oe.removeEventListener("pointermove",qa),oe.removeEventListener("pointerup",xr),oe.removeEventListener("pointercancel",xr),oe.removeEventListener("pointerleave",tu),oe.removeEventListener("wheel",yr),ro&&ro.removeEventListener("click",hu),oo&&oo.removeEventListener("click",pu),window.removeEventListener("pointermove",nu),document.documentElement.removeEventListener("mouseleave",au),document.removeEventListener("themechange",gu),Tr&&Tr.disconnect(),Ve.destroy()}return ko(),_u}var ye=[],ke=[],it=0,tn=0;function Ee(){for(var I=0;I<ye.length;I++)ye[I]();ye=[]}function Vr(){tn++;for(var I=0;I<ke.length;I++)ke[I]();ke=[]}var xt=[],xn=[],er=null,tr=null,nr=null;function ol(I,re){for(var q=I.composedPath?I.composedPath():[I.target],H=0;H<q.length;H++)if(q[H].matches&&q[H].matches(re))return!0;return!1}function $r(){Vr();for(var I=0;I<xt.length;I++){xt[I].classList.remove("active");var re=xt[I].closest(".sidebar");re&&(re.style.zIndex="")}}function yn(){for(var I=0;I<xt.length;I++)if(xt[I].classList.contains("active"))return!0;return!1}function Kr(){Vr();for(var I=tn,re=F(),q=0;q<xt.length;q++){var H=xt[q];H.classList.add("active");var Ye=H.closest(".sidebar");Ye&&(Ye.style.zIndex="1");var ve=H.querySelector(".global-graph-container");ve&&(function(qr){De(qr,re,void 0).then(function(lt){I!==tn?lt():ke.push(lt)}).catch(function(lt){console.error("[Graph] Global render error:",lt)})})(ve)}}function la(){yn()?$r():Kr()}function sa(){Ee();var I=++it,re=F();te(Ze(re));for(var q=document.querySelectorAll(".graph-container"),H=0;H<q.length;H++)(function(Ye){De(Ye,re,I).then(function(ve){I===it&&ye.push(ve)}).catch(function(ve){console.error("[Graph] Local render error:",ve)})})(q[H])}function rr(I){var re=I.detail?I.detail.url:F();if(te(Ze(re)),sa(),xt=Array.from(document.querySelectorAll(".global-graph-outer")),nr)for(var q=0;q<xn.length;q++)xn[q].removeEventListener("click",nr);xn=Array.from(document.querySelectorAll(".global-graph-icon")),nr=function(){la()};for(var q=0;q<xn.length;q++)xn[q].addEventListener("click",nr);er&&document.removeEventListener("click",er),er=function(H){yn()&&!ol(H,".global-graph-container, .global-graph-icon")&&$r()},document.addEventListener("click",er),tr&&document.removeEventListener("keydown",tr),tr=function(H){if(H.key==="Escape"){yn()&&$r();return}H.key==="g"&&(H.ctrlKey||H.metaKey)&&!H.shiftKey&&(H.preventDefault(),la())},document.addEventListener("keydown",tr),yn()&&Kr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){rr({detail:{url:F()}})}):rr({detail:{url:F()}}),document.addEventListener("prenav",function(){Ee(),Vr()}),document.addEventListener("nav",rr),document.addEventListener("render",rr),window.quartzGraph={version:1,recolours:!0,render:function(I,re,q){return De(I,re,void 0,q||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

// src/components/scripts/obsidian.ts
var defaultDisplayOptions = {
  arrows: false,
  textFadeThreshold: -1,
  labelWidth: 10,
  labelBackground: 0.6,
  nodeSize: 1,
  linkThickness: 3,
  imageSize: 2,
  organic: true,
  organicStyle: "cells",
  cellSize: 10,
  organicBlend: 1,
  organicGlow: 0.25,
  lens: "auto",
  lensMagnification: 3,
  lensReach: 1e3,
  lensPull: 0.4,
  lensLinkPull: 0.2,
  lensLinkPullRadius: 300,
  lensInset: 24,
  lensHideScale: 0.9,
  lensLabelRadius: 120,
  lensSmoothing: 0.7,
  lensTransition: 400,
  lensSpread: 0,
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
  hoverRestHold: 1e3,
  hoverFocusHold: 500,
  hoverSettleFade: 1e3,
  stopAfter: 10,
  stopEnergy: 1e-3
};
var globalDisplayOptions = {
  ...defaultDisplayOptions,
  nodeSize: 2,
  linkThickness: 5,
  lensMagnification: 4,
  lensPull: 0.9,
  nodeSpacing: 60,
  lensHideScale: 0.95,
  lensLabelRadius: 300,
  lensSmoothing: 0.8,
  hoverFade: 1e3
};
var globalForceOptions = {
  ...defaultForceOptions,
  repelForce: 20,
  linkForce: 0.4,
  linkDistance: 150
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
  focusCurrent: false,
  depth: 1,
  scale: 1,
  fontSize: 1,
  showTags: true,
  tagToggle: true,
  showExternalLinks: true,
  showLinkImages: true,
  removeTags: [],
  focusOnHover: false,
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
    removeTags: ["#"],
    focusOnHover: true,
    zoom: true,
    homeButton: true,
    locateButton: true,
    focusCurrent: true,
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