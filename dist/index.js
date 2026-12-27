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
var graph_inline_default = 'var ts=Object.defineProperty;var ns=(e,t,r)=>t in e?ts(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Rr=(e,t,r)=>ns(e,typeof t!="symbol"?t+"":t,r);var mc=Object.hasOwnProperty;var ba,pe,xa,rs,Bt,ga,ya,Ea,To,Tr,Kn,Aa,ko,Lo,Bo,os,Ca={},Lr=[],us=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,kr=Array.isArray;function yt(e,t){for(var r in t)e[r]=t[r];return e}function Io(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Mo(e,t,r,u,a){var i={type:e,props:t,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++xa,__i:-1,__u:0};return a==null&&pe.vnode!=null&&pe.vnode(i),i}function Fn(e){return e.children}function Mr(e,t){this.props=e,this.context=t}function _n(e,t){if(t==null)return e.__?_n(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?_n(e):null}function as(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,u=[],a=[],i=yt({},t);i.__v=t.__v+1,pe.vnode&&pe.vnode(i),Ta(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,u,r??_n(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,ss(u,i,a),t.__e=t.__=null,i.__e!=r&&Sa(i)}}function Sa(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Sa(e)}function Da(e){(!e.__d&&(e.__d=!0)&&Bt.push(e)&&!Br.__r++||ga!=pe.debounceRendering)&&((ga=pe.debounceRendering)||ya)(Br)}function Br(){try{for(var e,t=1;Bt.length;)Bt.length>t&&Bt.sort(Ea),e=Bt.shift(),t=Bt.length,as(e)}finally{Bt.length=Br.__r=0}}function Ra(e,t,r,u,a,i,s,c,d,h,v){var o,f,D,_,F,A,L,S=u&&u.__k||Lr,T=t.length;for(d=is(r,t,S,d,T),o=0;o<T;o++)(D=r.__k[o])!=null&&(f=D.__i!=-1&&S[D.__i]||Ca,D.__i=o,A=Ta(e,D,f,a,i,s,c,d,h,v),_=D.__e,D.ref&&f.ref!=D.ref&&(f.ref&&Po(f.ref,null,D),v.push(D.ref,D.__c||_,D)),F==null&&_!=null&&(F=_),(L=!!(4&D.__u))||f.__k===D.__k?(d=wa(D,d,e,L),L&&f.__e&&(f.__e=null)):typeof D.type=="function"&&A!==void 0?d=A:_&&(d=_.nextSibling),D.__u&=-7);return r.__e=F,d}function is(e,t,r,u,a){var i,s,c,d,h,v=r.length,o=v,f=0;for(e.__k=new Array(a),i=0;i<a;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[i]=Mo(null,s,null,null,null):kr(s)?s=e.__k[i]=Mo(Fn,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[i]=Mo(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[i]=s,d=i+f,s.__=e,s.__b=e.__b+1,c=null,(h=s.__i=ls(s,r,d,o))!=-1&&(o--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(a>v?f--:a<v&&f++),typeof s.type!="function"&&(s.__u|=4)):h!=d&&(h==d-1?f--:h==d+1?f++:(h>d?f--:f++,s.__u|=4))):e.__k[i]=null;if(o)for(i=0;i<v;i++)(c=r[i])!=null&&(2&c.__u)==0&&(c.__e==u&&(u=_n(c)),Ba(c,c));return u}function wa(e,t,r,u){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=wa(a[i],t,r,u));return t}e.__e!=t&&(u&&(t&&e.type&&!t.parentNode&&(t=_n(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function ls(e,t,r,u){var a,i,s,c=e.key,d=e.type,h=t[r],v=h!=null&&(2&h.__u)==0;if(h===null&&c==null||v&&c==h.key&&d==h.type)return r;if(u>(v?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((h=t[s=a>=0?a--:i++])!=null&&(2&h.__u)==0&&c==h.key&&d==h.type)return s}return-1}function _a(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||us.test(t)?r:r+"px"}function wr(e,t,r,u,a){var i,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(t in u)r&&t in r||_a(e.style,t,"");if(r)for(t in r)u&&r[t]==u[t]||_a(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Aa,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?u?r[Kn]=u[Kn]:(r[Kn]=ko,e.addEventListener(t,i?Bo:Lo,i)):e.removeEventListener(t,i?Bo:Lo,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Fa(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Tr]==null)t[Tr]=ko++;else if(t[Tr]<r[Kn])return;return r(pe.event?pe.event(t):t)}}}function Ta(e,t,r,u,a,i,s,c,d,h){var v,o,f,D,_,F,A,L,S,T,b,M,P,y,p,E,w=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),i=[c=t.__e=r.__e]),(v=pe.__b)&&v(t);e:if(typeof w=="function"){o=s.length;try{if(S=t.props,T=w.prototype&&w.prototype.render,b=(v=w.contextType)&&u[v.__c],M=v?b?b.props.value:v.__:u,r.__c?L=(f=t.__c=r.__c).__=f.__E:(T?t.__c=f=new w(S,M):(t.__c=f=new Mr(S,M),f.constructor=w,f.render=fs),b&&b.sub(f),f.state||(f.state={}),f.__n=u,D=f.__d=!0,f.__h=[],f._sb=[]),T&&f.__s==null&&(f.__s=f.state),T&&w.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=yt({},f.__s)),yt(f.__s,w.getDerivedStateFromProps(S,f.__s))),_=f.props,F=f.state,f.__v=t,D)T&&w.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),T&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(T&&w.getDerivedStateFromProps==null&&S!==_&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(S,M),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(S,f.__s,M)===!1){t.__v!=r.__v&&(f.props=S,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(I){I&&(I.__=t)}),Lr.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&s.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(S,f.__s,M),T&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(_,F,A)})}if(f.context=M,f.props=S,f.__P=e,f.__e=!1,P=pe.__r,y=0,T)f.state=f.__s,f.__d=!1,P&&P(t),v=f.render(f.props,f.state,f.context),Lr.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,P&&P(t),v=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++y<25);f.state=f.__s,f.getChildContext!=null&&(u=yt(yt({},u),f.getChildContext())),T&&!D&&f.getSnapshotBeforeUpdate!=null&&(A=f.getSnapshotBeforeUpdate(_,F)),p=v!=null&&v.type===Fn&&v.key==null?La(v.props.children):v,c=Ra(e,kr(p)?p:[p],t,r,u,a,i,s,c,d,h),f.base=t.__e,t.__u&=-161,f.__h.length&&s.push(f),L&&(f.__E=f.__=null)}catch(I){if(s.length=o,t.__v=null,d||i!=null){if(I.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),t.__e=c}else if(i!=null)for(E=i.length;E--;)Io(i[E])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),I.then||Ma(t),pe.__e(I,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=cs(r.__e,t,r,u,a,i,s,d,h);return(v=pe.diffed)&&v(t),128&t.__u?void 0:c}function Ma(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Ma))}function ss(e,t,r){for(var u=0;u<r.length;u++)Po(r[u],r[++u],r[++u]);pe.__c&&pe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){pe.__e(i,a.__v)}})}function La(e){return typeof e!="object"||e==null||e.__b>0?e:kr(e)?e.map(La):e.constructor!==void 0?null:yt({},e)}function cs(e,t,r,u,a,i,s,c,d){var h,v,o,f,D,_,F,A=r.props||Ca,L=t.props,S=t.type;if(S=="svg"?a="http://www.w3.org/2000/svg":S=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(h=0;h<i.length;h++)if((D=i[h])&&"setAttribute"in D==!!S&&(S?D.localName==S:D.nodeType==3)){e=D,i[h]=null;break}}if(e==null){if(S==null)return document.createTextNode(L);e=document.createElementNS(a,S,L.is&&L),c&&(pe.__m&&pe.__m(t,i),c=!1),i=null}if(S==null)A===L||c&&e.data==L||(e.data=L);else{if(i=S=="textarea"&&L.defaultValue!=null?null:i&&ba.call(e.childNodes),!c&&i!=null)for(A={},h=0;h<e.attributes.length;h++)A[(D=e.attributes[h]).name]=D.value;for(h in A)D=A[h],h=="dangerouslySetInnerHTML"?o=D:h=="children"||h in L||h=="value"&&"defaultValue"in L||h=="checked"&&"defaultChecked"in L||wr(e,h,null,D,a);for(h in L)D=L[h],h=="children"?f=D:h=="dangerouslySetInnerHTML"?v=D:h=="value"?_=D:h=="checked"?F=D:c&&typeof D!="function"||A[h]===D||wr(e,h,D,A[h],a);if(v)c||o&&(v.__html==o.__html||v.__html==e.innerHTML)||(e.innerHTML=v.__html),t.__k=[];else if(o&&(e.innerHTML=""),Ra(t.type=="template"?e.content:e,kr(f)?f:[f],t,r,u,S=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,s,i?i[0]:r.__k&&_n(r,0),c,d),i!=null)for(h=i.length;h--;)Io(i[h]);c&&S!="textarea"||(h="value",S=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[h]||S=="progress"&&!_||S=="option"&&_!=A[h])&&wr(e,h,_,A[h],a),h="checked",F!=null&&F!=e[h]&&wr(e,h,F,A[h],a))}return e}function Po(e,t,r){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&t==null||(e.__u=e(t))}else e.current=t}catch(a){pe.__e(a,r)}}function Ba(e,t,r){var u,a;if(pe.unmount&&pe.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||Po(u,null,t)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(i){pe.__e(i,t)}u.base=u.__P=u.__n=null}if(u=e.__k)for(a=0;a<u.length;a++)u[a]&&Ba(u[a],t,r||typeof e.type!="function");r||Io(e.__e),e.__c=e.__=e.__e=void 0}function fs(e,t,r){return this.constructor(e,r)}ba=Lr.slice,pe={__e:function(e,t,r,u){for(var a,i,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,u||{}),s=a.__d),s)return a.__E=a}catch(c){e=c}throw e}},xa=0,rs=function(e){return e!=null&&e.constructor===void 0},Mr.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=yt({},this.state),typeof e=="function"&&(e=e(yt({},r),this.props)),e&&yt(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Da(this))},Mr.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Da(this))},Mr.prototype.render=Fn,Bt=[],ya=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ea=function(e,t){return e.__v.__b-t.__v.__b},Br.__r=0,To=Math.random().toString(8),Tr="__d"+To,Kn="__a"+To,Aa=/(PointerCapture)$|Capture$/i,ko=0,Lo=Fa(!1),Bo=Fa(!0),os=0;function kt(e){let t=ps(hs(e,"index"),!0);return t.length===0?"/":t}function ka(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function No(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Ir(e,t){let r=t??No(),u=e.startsWith("/")?e:"/"+e;return r+u}function ms(e,t){return e===t||e.endsWith("/"+t)}function hs(e,t){return ms(e,t)&&(e=e.slice(0,-t.length)),e}function ps(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Ia(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Pa(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let a=u[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Pr(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Zt(e,t,r,u,a){e[t]=r[0]+(u[0]-r[0])*a,e[t+1]=r[1]+(u[1]-r[1])*a,e[t+2]=r[2]+(u[2]-r[2])*a}function Go(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function X(e,t,r){return Math.min(r,Math.max(t,e))}function de(e,t,r){return e+(t-e)*r}function Ae(e,t,r){let u=X((r-e)/(t-e),0,1);return u*u*(3-2*u)}function Nr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function vs(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var za=8;function gs(e,t,r,u=za){let a=t,i=r,s=-1,c=-1;for(let d=0;d<r;d++){let h=d*t*4;for(let v=0;v<t;v++)e[h+v*4+3]<=u||(v<a&&(a=v),v>s&&(s=v),d<i&&(i=d),c=d)}return s<0?null:{x:a,y:i,width:s-a+1,height:c-i+1}}var Ds=4096*4096;function Xa(e,t,r=1){let u=X(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(u)));for(;a>32&&r*a*a>Ds;)a/=2;return a}function _s(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Na(e,t,r){let u=document.createElement("canvas");u.width=e,u.height=t;let a=u.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[u,a]):null}var Fs={disc:.9,diamond:1},bs=.98;function xs(e,t,r,u,a=za){let i=gs(e,t,r,a);if(!i)return null;let s=i.x+i.width/2,c=i.y+i.height/2,d=0,h=0;for(let v=i.y;v<i.y+i.height;v++){let o=v*t*4,f=Math.abs(v+.5-c)+.5;for(let D=i.x;D<i.x+i.width;D++){if(e[o+D*4+3]<=a)continue;h++;let _=Math.abs(D+.5-s)+.5,F=u==="diamond"?_+f:Math.hypot(_,f);F>d&&(d=F)}}return{bounds:i,cover:h/(i.width*i.height),reach:d}}function ys(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*Fs[e.shape]}var Gr=128;function Ya(e,t,r){let u=_s(e),a=u?u[0]/u[1]:1,i=a>=1?Gr:Math.max(1,Math.round(Gr*a)),s=a>=1?Math.max(1,Math.round(Gr/a)):Gr,c={x:0,y:0,width:i,height:s},d=Na(i,s,{willReadFrequently:!0}),h=Na(t,t);if(!d||!h)return null;try{d[1].drawImage(e,0,0,i,s)}catch{return null}let v=null;try{v=xs(d[1].getImageData(0,0,i,s).data,i,s,r.shape)}catch{}let o,f,D;if(v&&v.cover<bs&&v.reach>0)o=t/2*ys(r)/v.reach,f=v.bounds.x+v.bounds.width/2,D=v.bounds.y+v.bounds.height/2;else{let _=vs(v?v.bounds:c);o=t/_.width,f=_.x+_.width/2,D=_.y+_.height/2}try{h[1].drawImage(e,t/2-f*o,t/2-D*o,i*o,s*o)}catch{return null}return h[0]}var Es={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Ga(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=Es[t[2].toLowerCase()],u=r===void 0?Number.NaN:parseFloat(t[1])*r;return u>0&&Number.isFinite(u)?u:null}var Oa=512;function Ua(e){return String(Math.round(e*1e3)/1e3)}function As(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let u=r.index,a=u+r[0].length,i=e.slice(u,a),s=new Map;for(let f of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=Ga(s.get("width")),d=Ga(s.get("height"));if(c!==null&&d!==null)return e;let h=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),v=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;v!==null?c!==null?d=c/v:d!==null?c=d*v:(c=v>=1?Oa:Oa*v,d=c/v):(c=c??300,d=d??150);let o=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Ua(c)}" height="${Ua(d)}"`);return e.slice(0,u)+o+e.slice(a)}function Cs(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Ss(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Cs(e,r.type)){let u=As(await r.text());if(u!==null)return URL.createObjectURL(new Blob([u],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function Wa(e,t){return new Promise(r=>{let u=new Image;t&&(u.crossOrigin="anonymous"),u.decoding="async",u.onload=()=>r(u),u.onerror=()=>r(null),u.src=e})}var Ha=new Map;function ja(e){let t=Ha.get(e);return t||(t=Ss(e).then(r=>Wa(r,!1),()=>Wa(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),Ha.set(e,t)),t}function Rs(e,t,r){let u=e.map((v,o)=>o).sort((v,o)=>(t[o]??0)-(t[v]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),s=0,c=0,d=0,h=0;for(let v of u){let o=e[v]??0,f=t[v]??0;s>0&&s+o>r&&(c+=d,s=0,d=0),a[v]=s,i[v]=c,s+=o,d=Math.max(d,f),h=Math.max(h,s)}return{x:a,y:i,width:h,height:c+d}}var ws=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Ts(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function Va(e,t,r){let u=[],a=[],i=0;for(let s of e){let c=a.length>0&&s.spaced?r+s.width:s.width;a.length>0&&i+c>t?(u.push(a),a=[s],i=s.width):(a.push(s),i+=c)}return a.length>0&&u.push(a),u}function Ms(e,t,r){if(!(t>0)||r(e)<=t)return[e];let u=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let c=[];if(r(s)<=t)c.push(s);else for(let d of s.match(ws)??[s])r(d)<=t?c.push(d):c.push(...Ts(d));c.forEach((d,h)=>u.push({text:d,width:r(d),spaced:h===0}))}if(u.length===0)return[e];let a=r(" "),i=Va(u,t,a);if(i.length>1){let s=0,c=0;for(let v of u)s+=v.width,c=Math.max(c,v.width);let d=Math.max(c,s/i.length),h=t;for(let v=0;v<20&&h-d>.25;v++){let o=(d+h)/2,f=Va(u,o,a);f.length<=i.length?(i=f,h=o):d=o}}return i.map(s=>s.map((c,d)=>d>0&&c.spaced?" "+c.text:c.text).join(""))}var Or=4;function $a(e,t,r,u,a,i=2,s=0){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,i)*Math.max(u,1)),v=null;for(;;){let o=t*h;d.font=`${o}px ${r}`;let f=d.measureText("Mg"),D=f.fontBoundingBoxAscent||o*.8,_=f.fontBoundingBoxDescent||o*.25,F=Math.ceil(D+_),A=Math.min(F,Math.ceil(o*1.2)),L=y=>d.measureText(y).width;v??(v=e.map(y=>Ms(y,s*h,L)));let S=v.map(y=>y.map(p=>Math.ceil(L(p)))),T=S.map(y=>Math.max(0,...y)),b=v.map(y=>F+(y.length-1)*A),M=Rs(T.map(y=>y+2*Or),b.map(y=>y+2*Or),a);if((M.width>a||M.height>a)&&h>.25){h*=.75;continue}c.width=X(M.width,1,a),c.height=X(M.height,1,a),d.font=`${o}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let P=v.map((y,p)=>{let E=(M.x[p]??0)+Or,w=(M.y[p]??0)+Or,I=T[p]??0,$=b[p]??0;return y.forEach((R,k)=>{let q=Math.round((I-(S[p]?.[k]??I))/2);d.fillText(R,E+q,w+k*A+D)}),{u0:E/c.width,v0:w/c.height,u1:(E+I)/c.width,v1:(w+$)/c.height,w:I/h,h:$/h}});return{canvas:c,rects:P}}}var Ur={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:0,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},Ka={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3,stopAfter:10,stopEnergy:.001};function Oo(e){return(Math.pow(.01,1-X(e,0,1))-.01)/(1-.01)}function qa(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Qa(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Za(e,t){return X(Math.log2(e)+1-t,0,1)}function ti(e){let{data:t,externalLinks:r,slug:u,depth:a,removeTags:i,nodeSize:s}=e,c=e.hideTags===!0,d=e.showTags&&!c,h=p=>c&&p!==u&&p.startsWith("tags/"),v=[],o=new Set,f=new Set,D=new Set([...t.keys()].filter(p=>!h(p)));function _(p,E){let w=p+`\n`+E;p===E||o.has(w)||(o.add(w),v.push({source:p,target:E}))}t.forEach((p,E)=>{if(D.has(E)){for(let w of p.links??[]){let I=kt(w);D.has(I)&&_(E,I)}if(d)for(let w of p.tags??[]){if(i.includes(w))continue;let I=kt("tags/"+w);f.add(I),_(E,I)}}});let F=new Map;for(let p in r){let E=kt(p);if(D.has(E))for(let w of r[p]??[])!w||typeof w.url!="string"||(F.has(w.url)||F.set(w.url,w.text||w.url),_(E,w.url))}let A=new Map;for(let p of v)A.set(p.source,(A.get(p.source)??0)+1),A.set(p.target,(A.get(p.target)??0)+1);let L=new Set;if(a>=0){let p=[u],E=new Set([u]);for(let w=0;w<=a&&p.length>0;w++){let I=[];for(let $ of p){L.add($);for(let R of v)R.source===$&&!E.has(R.target)&&(E.add(R.target),I.push(R.target)),R.target===$&&!E.has(R.source)&&(E.add(R.source),I.push(R.source))}p=I}}else D.forEach(p=>L.add(p)),f.forEach(p=>L.add(p)),F.forEach((p,E)=>L.add(E));let S=e.linkImages??{},T=e.imageSize??1,b=p=>{let E=Object.prototype.hasOwnProperty.call(S,p)?S[p]:void 0;return typeof E=="string"&&E!==""?E:void 0},M=[],P=new Map;L.forEach(p=>{let E=F.has(p),w=!E&&p.startsWith("tags/"),I=E?F.get(p)??p:w?"#"+p.substring(5):t.get(p)?.title||p,$=b(p),R=Qa(A.get(p)??0,s),k={id:p,text:I,external:E,tag:w,radius:$?R*T:R};$&&(k.image=$),M.push(k),P.set(p,k)});let y=[];for(let p of v){let E=P.get(p.source),w=P.get(p.target);E&&w&&y.push({source:E,target:w})}return{nodes:M,links:y,linkKeys:o}}function ni(e,t,r,u){return e*(1-t*Math.max(r,u))}function Ls(e,t){if(t.size===0)return[e];let r=[],u=[];for(let a of e)(t.has(a.id)?r:u).push(a);return[r,u].filter(a=>a.length>0)}function Ja(e,t,r){let u=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,s)=>{u[s]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,s)=>u[s]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function ei(e){let t=[],r=null,u=Math.random,a=[];function i(){a=(r??[t]).map(c=>{let d=e();return d.initialize?.(c,u),d})}let s=(c=>{for(let d of a)d(c)});return s.initialize=(c,d)=>{t=c,d&&(u=d),i()},s.setGroups=c=>{r=c,i()},s}function Bs(e){let t=[],r=new Set,u=null,a=(i=>{let s=e*i;for(let c of t){let d=u!==null&&r.has(c.id)?u:null;c.vx=(c.vx??0)+((d?d[0]:0)-(c.x??0))*s,c.vy=(c.vy??0)+((d?d[1]:0)-(c.y??0))*s}});return a.initialize=i=>{t=i},a.setFocus=(i,s)=>{r=i,u=i.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},a}function Uo(e,t,r){return e>t?r>0?1-Ae(t,t+r,e):0:1}function ks(){let e=[],t=new Set,r=1,u=1,a=(i=>{if(!(r===1&&u===1))for(let s of e){let c=t.has(s.id)?r:u;s.vx=(s.vx??0)*c,s.vy=(s.vy??0)*c}});return a.initialize=i=>{e=i},a.setFactors=(i,s,c)=>{t=i,r=X(s,0,1),u=X(c,0,1)},a}function ri(e,t,r,u){let a=[],i=(s=>{if(t())for(let c of a){let[d,h]=r(c);d!==0&&(c.vx=(c.vx??0)+d*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return i.initialize=s=>{a=s},i.outside=(s=0)=>{if(!t())return!1;for(let c of a){let[d,h]=r(c);if(u(d,h,s))return!0}return!1},i}function Is(e=.25){let t=new Set,r=null,u=[0,0],i=ri(e,()=>r!==null,s=>{if(u[0]=0,u[1]=0,!r||s.fx!=null||!t.has(s.id))return u;let c=s.x??0,d=s.y??0;return u[0]=X(c,r[0],r[2])-c,u[1]=X(d,r[1],r[3])-d,u},(s,c,d)=>Math.abs(s)>d||Math.abs(c)>d);return i.setBounds=(s,c)=>{t=s,r=s.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},i}function Ps(){let e=new Set,t=(r=>{e.forEach(u=>{u.vx=0,u.vy=0})});return t.setStill=r=>{e=r},t}function Ns(e,t,r){let a=r*r,i=[],s=null,c=Math.random,d=null,h=0,v=()=>(c()-.5)*1e-6;function o(_){let F=0;if(_.length){let A=0,L=0,S=0;for(let T=0;T<4;T++){let b=_[T],M=b?Math.abs(b.value):0;b&&M&&(F+=b.value,A+=M,L+=M*b.x,S+=M*b.y)}_.x=L/A,_.y=S/A}else{let A=_;_.x=_.data.x??0,_.y=_.data.y??0;do F+=t;while(A=A.next)}_.value=F}function f(_,F,A,L){if(!_.value||!d)return!0;let S=_.x-(d.x??0),T=_.y-(d.y??0),b=L-F,M=S*S+T*T;if(b*b/.81<M)return S===0&&(S=v(),M+=S*S),T===0&&(T=v(),M+=T*T),M<a&&(M=Math.sqrt(a*M)),d.vx=(d.vx??0)+S*_.value*h/M,d.vy=(d.vy??0)+T*_.value*h/M,!0;if(_.length)return!1;S===0&&(S=v(),M+=S*S),T===0&&(T=v(),M+=T*T),M<a&&(M=Math.sqrt(a*M));let P=_;do{let y=t*h/M;d.vx=(d.vx??0)+S*y,d.vy=(d.vy??0)+T*y}while(P=P.next);return!1}let D=(_=>{if(s){h=_;for(let F of i)d=F,s.visit(f);d=null}});return D.initialize=(_,F)=>{F&&(c=F)},D.setNodes=(_,F)=>{i=F.length>0?_:[],s=F.length>0?e.quadtree(F,A=>A.x??0,A=>A.y??0).visitAfter(o):null},D}function oi(e,t){let{inner:r,spacing:u}=t;if(!(e>=1)||!(u>0)||!Number.isFinite(r+t.shown+u))return[];let a=Math.max(r,0),i=Math.max(t.shown,a),s=f=>Math.max(1,Math.floor(t.fits(f))||0);if(s(i)>=e){let f=a,D=i;if(s(f)>=e)return[{radius:f,count:e}];for(let _=0;_<30;_++){let F=(f+D)/2;s(F)>=e?D=F:f=F}return[{radius:D,count:e}]}let c=f=>{let D=t.next?t.next(f):NaN;return Math.max(f+u,Number.isFinite(D)?D:0)},d=[i];for(;;){let f=d[d.length-1];if(c(a)>f)break;let D=a,_=f;for(let F=0;F<30;F++){let A=(D+_)/2;c(A)<=f?D=A:_=A}d.push(D)}let h=[],v=e;for(let f=d.length-1;f>=0&&v>0;f--){let D=Math.min(v,s(d[f]));h.push({radius:d[f],count:D}),v-=D}let o=Math.max(i+u,t.hidden||0);for(;v>0;){let f=Math.min(v,Math.max(1,Math.floor(2*Math.PI*o/u)));h.push({radius:o,count:f}),v-=f,o+=u}return h}function ui(e,t,r){let u=new Map,a=t.length;if(a===0)return u;let i=e.x??0,s=e.y??0,c=t.map(_=>({id:_.id,theta:Math.atan2((_.y??0)-s,(_.x??0)-i)})).sort((_,F)=>_.theta-F.theta),d=r.filter(_=>_>0),h=d.reduce((_,F)=>_+F,0),v=[];d.forEach((_,F)=>{for(let A=0;A<_;A++)v.push({at:(A+(F+.5)/d.length)/_,ring:F})});for(let _=h;_<a;_++)v.push({at:(_-h+.5)/Math.max(a-h,1),ring:d.length-1});v.sort((_,F)=>_.at-F.at);let o=0,f=0;c.forEach((_,F)=>{let A=2*Math.PI*v[F].at;o+=Math.cos(_.theta-A),f+=Math.sin(_.theta-A)});let D=Math.hypot(o,f)>1e-9?Math.atan2(f,o):0;return c.forEach((_,F)=>{u.set(_.id,{angle:D+2*Math.PI*v[F].at,ring:Math.max(v[F].ring,0)})}),u}function Gs(e=.1){let t=null,r=null,u=[],a=[0,0],s=ri(e,()=>t!==null&&r!==null,c=>{a[0]=0,a[1]=0;let d=t&&r&&c.fx==null?r.get(c.id):void 0;if(!d||!t)return a;let h=u[d.ring]??u[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*h-(c.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*h-(c.y??0),a},(c,d,h)=>Math.hypot(c,d)>h);return s.setRing=(c,d,h)=>{let v=c&&d&&d.size>0&&h.length>0&&h.every(o=>Number.isFinite(o)&&o>=0);t=v?c:null,r=v?d:null,u=v?h:[]},s}function Wo(e,t,r){let u=Ja(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((T,b)=>u[b]),i=ei(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),s=Bs(r.centreStrength),c=new Set,d=ei(()=>e.forceCollide(T=>Math.max(60,T.radius)).strength(.5)),h=Ns(e,r.chargeStrength,30),v=ks(),o=Gs(),f=Is(),D=Ps(),_=null,F=new Set,A=new Set,L=e.forceSimulation(t.nodes).force("charge",i).force("stillCharge",h).force("centre",s).force("link",a).force("collide",d).force("settle",v).force("ring",o).force("bounds",f).force("hold",D);function S(){let T=new Set;if(A.size>0)for(let y of t.nodes)A.has(y.id)&&!c.has(y.id)&&y.fx==null&&T.add(y);let b=T.size>0?t.nodes.filter(y=>!T.has(y)):t.nodes,M=Ls(b,F);i.setGroups(M),d.setGroups(M);let P=F.size>0?b.filter(y=>!F.has(y.id)):b;h.setNodes(P,[...T]),D.setStill(T),u=Ja(t.links,F,r.linkStrength),T.size>0&&t.links.forEach((y,p)=>{T.has(y.source)&&T.has(y.target)&&(u[p]=0)}),a.strength((y,p)=>u[p])}return L.isolate=(T,b=!0)=>{c=T,s.setFocus(c,null),v.setFactors(c,1,1),f.setBounds(c,_);let M=b?T:new Set;A.size===0&&M.size===F.size&&[...M].every(P=>F.has(P))||(F=M,S())},L.freeze=T=>{let b=T??new Set;b.size===0&&A.size===0||(A=b,S())},L.focusCentre=T=>{s.setFocus(c,T)},L.settle=(T,b)=>{v.setFactors(c,T,b)},L.focusBounds=T=>{_=T,f.setBounds(c,_)},L.focusOutOfBounds=(T=0)=>f.outside(T),L.focusRing=(T,b,M)=>{o.setRing(T,b,M)},L.focusOffRing=(T=0)=>o.outside(T),L}function bn(e){return Math.min(e.margin,e.width/2,e.height/2)}function li(e,t,r){let u=bn(e);return[X(t,u,e.width-u),X(r,u,e.height-u)]}function si(e,t,r){let u=bn(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-u-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-u)/-t)),r>1e-9?a=Math.min(a,(e.height-u-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-u)/-r)),Math.max(a,1e-6)}function ci(e,t){return Math.max(e==="focus"?.05:1,t)}function fi(e){return ci(e.mode,e.magnification)}var Ho={m:1,a:0};function di(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Ho.m=ci(e.mode,t.magnification),Ho.a=Math.min(1,t.amount),Ho)}function Wr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function ai(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function ii(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let u=(e-1)*t+1;return Math.sqrt(e/(u*u)*(r/t))}function Os(e,t){return e*t/((e-1)*t+1)}function Us(e,t,r){let u=(e-1)*t+1;return Math.sqrt(e/(u*u)*(r/t))}function xn(e,t,r,u={x:0,y:0,scale:1}){let a=fi(e),i=di(e),s=t-e.cx,c=r-e.cy,d=Math.hypot(s,c);if(d<1e-9){let _=F=>F<1?1/F:F;return u.x=e.cx,u.y=e.cy,u.scale=i?de(_(a),_(i.m),i.a):_(a),u}let h=s/d,v=c/d,o=si(e,h,v),f=d/o,D;if(e.mode==="focus"){if(D=Wr(a,f),u.scale=ii(a,f,D),i){let _=Wr(i.m,f);D=de(D,_,i.a),u.scale=de(u.scale,ii(i.m,f,_),i.a)}}else D=Os(a,f),u.scale=Us(a,f,D);return u.x=e.cx+h*D*o,u.y=e.cy+v*D*o,u}function qn(e,t,r){let u=fi(e),a=t-e.cx,i=r-e.cy,s=Math.hypot(a,i);if(s<1e-9)return[e.cx,e.cy];let c=a/s,d=i/s,h=si(e,c,d),v,o=di(e);if(o){let f=s/h,D=0,_=f>1?ai(Math.max(u,o.m),f):1;for(let F=0;F<50;F++){let A=(D+_)/2;de(Wr(u,A),Wr(o.m,A),o.a)<f?D=A:_=A}v=(D+_)/2}else if(e.mode==="focus")v=ai(u,s/h);else{let f=u>1?u/(u-1)*.999999999:1/0,D=Math.min(s/h,f);v=D/(u-(u-1)*D)}return[e.cx+c*v*h,e.cy+d*v*h]}function Qn(e,t){return!(e>1+1e-9)||!(t>0)?1:X((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function mi(e,t){let r=bn(e),u=X(t,0,1);return[e.cx-u*Math.max(e.cx-r,0),e.cy-u*Math.max(e.cy-r,0),e.cx+u*Math.max(e.width-r-e.cx,0),e.cy+u*Math.max(e.height-r-e.cy,0)]}function zo(e){return 2/3*e}function hi(e,t){return t>0?Ae(zo(t),t,e):1}function Hr(e,t,r,u,a,i){let s=Math.max(r-e,0,e-a),c=Math.max(u-t,0,t-i);return Math.hypot(s,c)}function Xo(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Ws=.7;function pi(e,t){return t>0?1-Ae(Ws*t,t,e):1}function vi(e){return Math.min(16,.25*e)}function Yo(e,t,r,u=1){if(!(r>0)||!(u>0))return e;let a=X(t/r,-1,1);return e*t>=0?u>1?e*(1+(u-1)*a*a):e:e*Math.max(0,1-u*a*a)}var yn=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var gi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${yn}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Di=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,_i=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Fi(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${bi}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Et=2048,bi=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Et}, i / ${Et}), 0);\n}`,xi=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${yn}\n${bi}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,yi=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Ei=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${yn}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Ai=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Ci=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${yn}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Si=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Ri=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${yn}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,wi=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Ti=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${yn}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Mi=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var It=class{constructor(t,r=64){Rr(this,"stride",t);Rr(this,"data");Rr(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Zn=13,Vo=4,$o=8,Ko=9,qo=14,Qo=9,Pi=0,Zo=1,Xe=.001,Hs=.8,zs=5,Xs=10,Ys=.15,js=[0,0,0,.25];function Vs(e){return Go(e.light)>Go(e.dark)?[...e.light,1]:js}var Jo=24;function Ni(e,t,r=0){if(e.count===0)return null;let u=e.data,a=1/0,i=1/0,s=-1/0,c=-1/0;for(let d=0;d<e.count*Zn;d+=Zn){let h=Math.max(u[d+5],u[d+6],r)+t;a=Math.min(a,Math.min(u[d+1],u[d+3])-h),s=Math.max(s,Math.max(u[d+1],u[d+3])+h),i=Math.min(i,Math.min(u[d+2],u[d+4])-h),c=Math.max(c,Math.max(u[d+2],u[d+4])+h)}return[a,i,s,c]}var $s=0,Li=1,Bi=2,Ks=3;function jo(){return{glow:0,field:new It(Zn),cells:new It(Vo),lines:new It($o),arrows:new It(Ko),nodes:new It(qo)}}function eu(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[jo(),jo(),jo()],labels:new It(Qo)}}function Jt(e){return Math.sqrt(Math.min(e,2))}var qs={hideScale:0,labelRadius:0};function Qs(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function Gi(e,t,r,u=qs){let a=Jt(t.k);for(let i of e){let s=i.screen;xn(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,s),s.visibility=hi(s.scale,u.hideScale),s.scale*=a,s.labelRange=pi(Math.hypot(s.x-r.cx,s.y-r.cy),u.labelRadius);let c=i.reveal??1;c<1&&(s.visibility*=Ae(0,1,c),i.revealPop&&(s.scale*=Qs(c)))}}function tu(e){return e<=1?e:Math.sqrt(e)}function Oi(e,t,r,u,a=new Map){if(a.clear(),!(u>0))return a;for(let i of e){if(i.screen.visibility<=Xe)continue;let s=Math.hypot(i.screen.x-t,i.screen.y-r)-Pt(i);s>=u||a.set(i.sim.id,1-Ae(0,u,s))}return a}function nu(e,t,r){let u=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(u.add(a.source.sim.id),u.add(a.target.sim.id));r!==null&&u.add(r);for(let a of e)a.active=u.has(a.sim.id);return u}function Ui(e,t,r){let u=!1,a=i=>{let s=i.active?1:0,c=en(i.highlight??0,s,r);i.highlight=c,c!==s&&(u=!0)};for(let i of e)a(i);for(let i of t)a(i);return u}function en(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function En(e){return e.highlight===void 0?e.active?1:0:Ae(0,1,e.highlight)}function Zs(e,t){let r=1-X(t,0,1);return e?[0,r,1]:[r<1-Xe?1:0,r,0]}function Pt(e){return e.sim.radius*e.screen.scale}function ru(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Pt(e)+4}function Wi(e,t,r,u=()=>!0){let a=null,i=1/0;for(let s of e){if(!u(s)||!ru(s,t,r))continue;let c=Math.hypot(t-s.screen.x,r-s.screen.y);c<i&&(a=s,i=c)}return a}function ou(e,t,r,u=null){return u&&ru(u,t,r)?u:Wi(e,t,r)}function Js(e,t,r,u,a,i){let s=a-r,c=i-u,d=s*s+c*c,h=d>0?X(((e-r)*s+(t-u)*c)/d,0,1):0;return Math.hypot(e-(r+h*s),t-(u+h*c))}function ec(e,t,r){let u=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,s=a.target.screen;i.visibility<.5&&s.visibility<.5||(u=Math.min(u,Js(t,r,i.x,i.y,s.x,s.y)))}return u}function Hi(e,t,r,u,a,i){return!a||!(i>0)||ru(a,r,u)||!(ec(t,r,u)<=i)?ou(e,r,u,a):Wi(e,r,u,s=>s.active&&s!==a)??a}function zi(e,t=eu()){let{nodes:r,links:u,hoveredId:a,options:i,palette:s}=e,c=X(e.hoverAmount??(a!==null?1:0),0,1),d=b=>t.layers[b.active?Bi:Li],h=(b,M)=>{let P=Zs(b.active,En(b));for(let y=0;y<Ks;y++){let p=P[y];p>Xe&&M(t.layers[y],p)}};t.labelColor=s.dark;let v=e.labelClip;t.labelClip=v&&v.radius>0?[v.x,v.y,v.radius]:[0,0,0];for(let b of t.layers)b.field.reset(),b.cells.reset(),b.lines.reset(),b.arrows.reset(),b.nodes.reset();t.labels.reset();let o=Hs*c,f=b=>i.focusOnHover?o*(1-En(b)):0,D=Pr(s.lightgray,s.light,o),_=Pr(s.gray,s.light,o),F=(b,M,P)=>Zt(b,M,D,s.gray,En(P)),A=(b,M,P)=>Zt(b,M,_,s.gray,En(P));if(i.organic){let b=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:b,blend:zs*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2,wall:Vs(s)},t.lineHalfWidth=0,t.layers[$s].glow=0,t.layers[Li].glow=i.organicGlow,t.layers[Bi].glow=0;let M=b==="cells",P=M?Math.max(0,i.cellSize??Xs):0,y=Pr(s.lightgray,s.gray,.3);for(let p of r){let E=p.screen.visibility;if(E<=Xe)continue;let w=f(p),I=Pt(p)+P;h(p,($,R)=>{let k=$.field.alloc(),q=$.field.data;if(q[k]=0,q[k+1]=p.screen.x,q[k+2]=p.screen.y,q[k+3]=p.screen.x,q[k+4]=p.screen.y,q[k+5]=I,q[k+6]=I,q[k+10]=E,q[k+11]=E,q[k+12]=R,!M){Zt(q,k+7,p.stroke,s.light,w);return}Zt(q,k+7,D,y,En(p));for(let Be=0;Be<3;Be++){let et=de(p.stroke[Be],s.light[Be],w);q[k+7+Be]=de(q[k+7+Be],et,Ys)}let ue=$.cells.alloc(),De=$.cells.data;De[ue]=p.screen.x,De[ue+1]=p.screen.y,De[ue+2]=I*E,De[ue+3]=0})}for(let p of u){if(!p.drawLine)continue;let E=p.source,w=p.target;E.screen.visibility<=Xe&&w.screen.visibility<=Xe||h(p,({field:I},$)=>{let R=I.alloc(),k=I.data;k[R]=1,k[R+1]=E.screen.x,k[R+2]=E.screen.y,k[R+3]=w.screen.x,k[R+4]=w.screen.y,k[R+5]=Pt(E)*.55,k[R+6]=Pt(w)*.55,F(k,R+7,p),k[R+10]=E.screen.visibility,k[R+11]=w.screen.visibility,k[R+12]=$})}}else if(t.membrane=null,t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let b of u){if(!b.drawLine)continue;let M=Math.min(b.source.screen.visibility,b.target.screen.visibility);if(M<=Xe)continue;let P=d(b).lines,y=P.alloc(),p=P.data;p[y]=b.source.screen.x,p[y+1]=b.source.screen.y,p[y+2]=b.target.screen.x,p[y+3]=b.target.screen.y,F(p,y+4,b),p[y+7]=M}if(i.arrows){let b=2*Math.sqrt(i.linkThickness);for(let M of u){let P=M.source.screen,y=M.target.screen,p=Math.min(P.visibility,y.visibility);if(p<=Xe)continue;let E=y.x-P.x,w=y.y-P.y,I=Math.hypot(E,w),$=Pt(M.target)+1;if(!(I>$+4*b))continue;let R=E/I,k=w/I,q=d(M).arrows,ue=q.alloc(),De=q.data;De[ue]=y.x-R*$,De[ue+1]=y.y-k*$,De[ue+2]=R,De[ue+3]=k,De[ue+4]=b,A(De,ue+5,M),De[ue+8]=p}}let L=a===null?void 0:r.find(b=>b.sim.id===a);for(let b of r)b!==L&&ki(d(b).nodes,b,f(b),s.light);L&&ki(d(L).nodes,L,f(L),s.light);let S=X(e.labelOpacity??1,0,1);if(S<=Xe&&!r.some(b=>(b.labelPin??0)>Xe))return t;let T=e.fadeHiddenLabels===!0;for(let b of r)b!==L&&Ii(t,b,i,c,S,e.bounds,T);return L&&Ii(t,L,i,c,S,e.bounds,T),t}function ki(e,t,r,u){let a=t.screen.visibility;if(a<=Xe)return;let i=Pt(t),s=e.alloc(),c=e.data;c[s]=t.screen.x,c[s+1]=t.screen.y,c[s+2]=i,c[s+3]=t.shape,Zt(c,s+4,t.fill,u,r),Zt(c,s+7,t.stroke,u,r),c[s+10]=i*t.strokeFactor,c[s+11]=a,c[s+12]=r,c[s+13]=Xi(t)?t.imageLayer:-1}function Xi(e){return e.imageLayer!=null&&e.imageLayer>=0}function Ii(e,t,r,u,a,i,s=!1){if(Xi(t))return;let c=En(t),d=X(t.labelPin??0,0,1)*(1-u*(1-c)),h=tu(t.screen.scale),v=c<1&&u<1?Za(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-u):0,o=Math.max(t.screen.labelRange*a*de(v,s?t.screen.visibility:1,c),d*t.screen.visibility);if(o<=Xe)return;let f=Math.max(c,d),D=f>0?de(h,Math.max(h,1),f):h;tc(e,t,D,o,i,d>Xe)}function tc(e,t,r,u,a,i=!1){let s=t.label;if(!s||s.w<=0)return;let c=s.w*r,d=s.h*r,h=Pt(t),v=t.screen.x-c/2,o=t.screen.y+h+5*r;if(a){if(!i&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>a.width||t.screen.y-h>a.height))return;let L=a.padding;v=X(v,L,Math.max(L,a.width-L-c)),o+d>a.height-L&&(o=t.screen.y-h-5*r-d),o=Math.max(o,L)}let[f,D,_]=e.labelClip;if(!i&&_>0&&Hr(f,D,v,o,v+c,o+d)>=_)return;let F=e.labels.alloc(),A=e.labels.data;A[F]=v,A[F+1]=o,A[F+2]=c,A[F+3]=d,A[F+4]=s.u0,A[F+5]=s.v0,A[F+6]=s.u1,A[F+7]=s.v1,A[F+8]=i?-u:u}var Ki=2,rc=1,oc=new Uint32Array(4),uc=new Float32Array([1]),Yi=5,ji=["u_size"];function ac(e,t,r){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");let a=[];for(let[i,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(i);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,s),e.compileShader(c),e.attachShader(u,c),a.push(c)}return e.linkProgram(u),{program:u,shaders:a}}function ic(e,t,r){return t?r.every(u=>e.getProgramParameter(u.program,t.COMPLETION_STATUS_KHR)):!0}function lc(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let u=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...u].join(`\n`))}for(let r of t){for(let u of r.names)r.u[u]=e.getUniformLocation(r.program,u);for(let u of r.shaders)e.deleteShader(u);r.shaders=[]}}function Vi(e,t,r,u){let a=[];function i(P){let y=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,y),e.bufferData(e.ARRAY_BUFFER,new Float32Array(P),e.STATIC_DRAW),a.push(y),y}let s=i([-1,-1,1,-1,-1,1,1,1]),c=i([0,0,1,0,0,1,1,1]),d=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function v(P,y,p){let{program:E,shaders:w}=ac(e,P,y),I={program:E,vao:e.createVertexArray(),u:{},names:p,shaders:w};return h.push(I),I}function o(P,y){e.bindVertexArray(P),e.bindBuffer(e.ARRAY_BUFFER,y),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(P,y,p,E,w,I){let $=v(P,y,[...ji,...I]);o($.vao,p);let R=e.createBuffer();a.push(R),e.bindBuffer(e.ARRAY_BUFFER,R);for(let[k,q,ue]of w)e.enableVertexAttribArray(k),e.vertexAttribPointer(k,q,e.FLOAT,!1,E*4,ue*4),e.vertexAttribDivisor(k,1);return e.bindVertexArray(null),{...$,instances:R}}let D=f(Ei,Ai,s,$o,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),_=f(Ci,Si,d,Ko,[[1,4,0],[2,1,4],[3,4,5]],[]),F=f(Ri,wi,s,qo,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),A=f(Ti,Mi,c,Qo,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),L=e.createTexture();e.bindTexture(e.TEXTURE_2D,L),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let S=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,S),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function T(P,y=e.NEAREST){let p=e.createTexture();return e.bindTexture(e.TEXTURE_2D,p),e.texStorage2D(e.TEXTURE_2D,1,P,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),p}function b(){let P=[T(e.R32UI),T(e.R32UI)],y=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,y),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let p=!0,E=P.map(I=>{let $=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,$),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,I,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,y),p&&(p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),$});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!p){for(let I of E)e.deleteFramebuffer(I);for(let I of P)e.deleteTexture(I);return e.deleteRenderbuffer(y),null}let w=v(xi,yi,[...ji,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return o(w.vao,s),e.bindVertexArray(null),{pass:w,ids:P,fbos:E,depth:y,data:[]}}let M=null;if(u&&e.getExtension("EXT_color_buffer_float")){let P=T(e.RGBA16F,e.LINEAR),y=T(e.R16F,e.LINEAR),p=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,p),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,P,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,y,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let E=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),E){let w=f(gi,Di,s,Zn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),I=u==="cells"?b():null,$=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];I&&$.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let R=v(_i,Fi(!!I),$);M={field:w,fbo:p,texture:P,opacity:y,composite:R,cells:I}}else e.deleteFramebuffer(p),e.deleteTexture(P),e.deleteTexture(y)}return{buffers:a,programs:h,unchecked:!0,membrane:M,line:D,arrow:_,node:F,label:A,atlas:L,images:S}}function $i(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let i of a.shaders)e.deleteShader(i)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let u=r?.cells;if(u){for(let a of u.fbos)e.deleteFramebuffer(a);for(let a of u.ids)e.deleteTexture(a);for(let a of u.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(u.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function qi(e,t,r,u,a){let i=Math.max(1,Math.round(t*u)),s=Math.max(1,Math.round(r*u)),c=Math.min(u,rc),d=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=i,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let v=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!v)return null;let o=v,f=o.getExtension("KHR_parallel_shader_compile"),D=Vi(o,d,h,a),_=null,F=0,A=[],L=[],S=!1;function T(){!D||!_||(o.bindTexture(o.TEXTURE_2D,D.atlas),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,_),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.generateMipmap(o.TEXTURE_2D),b(o.TEXTURE_2D))}function b(R){o.texParameteri(R,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(R,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(R,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(R,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}let M=1;function P(){let R=D;if(!R||F===0||A.length===0)return;L.length!==A.length&&(o.deleteTexture(R.images),R.images=o.createTexture(),o.bindTexture(o.TEXTURE_2D_ARRAY,R.images),M=Math.floor(Math.log2(F))+1,o.texStorage3D(o.TEXTURE_2D_ARRAY,M,o.RGBA8,F,F,A.length),b(o.TEXTURE_2D_ARRAY),L=A.map(()=>null)),o.bindTexture(o.TEXTURE_2D_ARRAY,R.images),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let k=!1;A.forEach((q,ue)=>{!q||q===L[ue]||(o.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ue,F,F,1,o.RGBA,o.UNSIGNED_BYTE,q),L[ue]=q,k=!0)}),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),k&&o.generateMipmap(o.TEXTURE_2D_ARRAY)}function y(R){R.preventDefault(),D=null}function p(){if(!S)try{D=Vi(o,d,h,a),L=[],T(),P(),$.onRestored?.()}catch(R){console.error("[Graph] Could not restore WebGL:",R)}}e.addEventListener("webglcontextlost",y),e.addEventListener("webglcontextrestored",p);function E(R,k){o.bindBuffer(o.ARRAY_BUFFER,R.instances),o.bufferData(o.ARRAY_BUFFER,k.view(),o.DYNAMIC_DRAW)}function w(R){o.useProgram(R.program),o.uniform2f(R.u.u_size??null,t,r)}function I(R,k,q){if(!R.every(Number.isFinite))return[0,0,k,q];let ue=k/t,De=q/r,Be=Math.max(0,Math.floor(R[0]*ue)-1),et=Math.min(k,Math.ceil(R[2]*ue)+1),At=Math.max(0,Math.floor(R[1]*De)-1),Nt=Math.min(q,Math.ceil(R[3]*De)+1);return et<=Be||Nt<=At?null:[Be,q-Nt,et-Be,Nt-At]}let $={get organicSupported(){return!!D?.membrane},maxTextureSize:Math.min(4096,o.getParameter(o.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,o.getParameter(o.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(R){_=R,T()},setImages(R,k){R!==F&&(L=[]),F=R,A=k.slice(),P()},ready(){if(S||!D||o.isContextLost()||!D.unchecked)return!0;if(!ic(o,f,D.programs))return!1;D.unchecked=!1;try{lc(o,D.programs)}catch(R){throw $i(o,D),D=null,R}return!0},render(R){if(S||!D||o.isContextLost()||!$.ready())return;let k=D,q=1/u;o.viewport(0,0,i,s),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.enable(o.BLEND);let ue=R.membrane,De=Math.max(ue?.blend??0,.001);function Be(Q,_e,ne){let tt=Math.max(1,Math.ceil(ne.count/Et)),le=Q.data[_e];(!le||le.rows<tt)&&(le&&o.deleteTexture(le.texture),le={texture:o.createTexture(),rows:Math.max(tt,2*(le?.rows??0))},Q.data[_e]=le,o.bindTexture(o.TEXTURE_2D,le.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA32F,Et,le.rows,0,o.RGBA,o.FLOAT,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST)),o.bindTexture(o.TEXTURE_2D,le.texture);let Fe=Math.floor(ne.count/Et),Ne=ne.count-Fe*Et;if(Fe>0&&o.texSubImage2D(o.TEXTURE_2D,0,0,0,Et,Fe,o.RGBA,o.FLOAT,ne.data,0),Ne>0){let Ye=Fe*Et*Vo;o.texSubImage2D(o.TEXTURE_2D,0,0,Fe,Ne,1,o.RGBA,o.FLOAT,ne.data,Ye)}return le.texture}function et(Q,_e,ne){let tt=Be(Q,ne,_e.cells),le=Q.pass;o.disable(o.BLEND),o.enable(o.DEPTH_TEST),o.depthFunc(o.LESS),w(le),o.uniform1i(le.u.u_cells??null,2),o.uniform1i(le.u.u_first??null,3),o.uniform1f(le.u.u_reach??null,Jo),o.uniform1f(le.u.u_depthScale??null,.5/(t+r)**2),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,tt),o.bindVertexArray(le.vao);for(let Fe of[0,1])o.bindFramebuffer(o.FRAMEBUFFER,Q.fbos[Fe]),o.clearBufferuiv(o.COLOR,0,oc),o.clearBufferfv(o.DEPTH,0,uc),_e.cells.count!==0&&(o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,Q.ids[Fe===0?1:0]),o.uniform1f(le.u.u_skipFirst??null,Fe),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,_e.cells.count));return o.disable(o.DEPTH_TEST),o.enable(o.BLEND),tt}function At(Q,_e,ne){if(!ue)return;let tt=7*De+2,le=Ni(_e.field,tt,ue.edgeWidth),Fe=le&&I(le,i,s),Ne=le&&I(le,d,h);if(!Fe||!Ne)return;o.enable(o.SCISSOR_TEST),o.viewport(0,0,d,h),o.scissor(Ne[0],Ne[1],Ne[2],Ne[3]),o.bindFramebuffer(o.FRAMEBUFFER,Q.fbo),o.clear(o.COLOR_BUFFER_BIT);let Ye=Q.field;E(Ye,_e.field),w(Ye),o.uniform1f(Ye.u.u_pad??null,tt),o.uniform1f(Ye.u.u_blend??null,De),o.uniform1f(Ye.u.u_edge??null,ue.edgeWidth),o.blendFunc(o.ONE,o.ONE),o.bindVertexArray(Ye.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,_e.field.count);let lt=Q.cells,An=lt?et(lt,_e,ne):null;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,i,s),o.scissor(Fe[0],Fe[1],Fe[2],Fe[3]),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA);let xe=Q.composite;o.useProgram(xe.program),o.uniform2f(xe.u.u_canvas??null,i,s),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,Q.texture),o.uniform1i(xe.u.u_field??null,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,Q.opacity),o.uniform1i(xe.u.u_opacity??null,1),o.uniform1f(xe.u.u_blend??null,De),o.uniform1f(xe.u.u_dpr??null,u),o.uniform1f(xe.u.u_glow??null,_e.glow),lt&&An&&(o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,An),o.uniform1i(xe.u.u_cells??null,2),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,lt.ids[0]),o.uniform1i(xe.u.u_first??null,3),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,lt.ids[1]),o.uniform1i(xe.u.u_second??null,4),o.uniform2f(xe.u.u_size??null,t,r),o.uniform1f(xe.u.u_wall??null,ue.edgeWidth),o.uniform4f(xe.u.u_wallTint??null,...ue.wall),o.uniform1f(xe.u.u_reach??null,Jo)),o.bindVertexArray(xe.vao),o.drawArrays(o.TRIANGLES,0,3),o.disable(o.SCISSOR_TEST)}function Nt(Q,_e){if(Q.field.count>0&&k.membrane&&At(k.membrane,Q,_e),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),Q.lines.count>0){let ne=k.line;E(ne,Q.lines),w(ne),o.uniform1f(ne.u.u_halfWidth??null,R.lineHalfWidth),o.uniform1f(ne.u.u_aa??null,q),o.bindVertexArray(ne.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,Q.lines.count)}if(Q.arrows.count>0){let ne=k.arrow;E(ne,Q.arrows),w(ne),o.bindVertexArray(ne.vao),o.drawArraysInstanced(o.TRIANGLES,0,6,Q.arrows.count)}if(Q.nodes.count>0){let ne=k.node;E(ne,Q.nodes),w(ne),o.uniform1f(ne.u.u_aa??null,q),o.activeTexture(o.TEXTURE0+Yi),o.bindTexture(o.TEXTURE_2D_ARRAY,k.images),o.uniform1i(ne.u.u_images??null,Yi),o.bindVertexArray(ne.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,Q.nodes.count)}}if(R.layers.forEach(Nt),R.labels.count>0&&_){let Q=k.label;E(Q,R.labels),w(Q),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,k.atlas),o.uniform1i(Q.u.u_atlas??null,0);let _e=R.labelColor;o.uniform3f(Q.u.u_color??null,_e[0],_e[1],_e[2]);let ne=R.labelClip;o.uniform4f(Q.u.u_clip??null,ne[0],ne[1],ne[2],vi(ne[2])),o.bindVertexArray(Q.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,R.labels.count)}o.bindVertexArray(null),o.disable(o.BLEND)},destroy(){S||(S=!0,e.removeEventListener("webglcontextlost",y),e.removeEventListener("webglcontextrestored",p),D&&!o.isContextLost()&&$i(o,D),D=null,o.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return $}var Qi="static/graphExternalLinks",Zi="static/graphConfig",Ji="static/graphLinkImages";function el(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,u=.1,a=1.8,i=1,s=.5,c=.5,d=.12,h=.02,v=1e3/60,o=1.5,f=.1,D=.05,_=4,F=.05,A=.8,L=.3;function S(p,E){return typeof p=="number"&&isFinite(p)?p:E}function T(p){var E=Array.isArray(p)?p[0]:p,w=Array.isArray(p)?p[1]:p;return E>0&&w>0?[E/2,w/2]:null}function b(){var p=ka(),E=No();return E&&p.startsWith(E.replace(/^\\//,""))&&(p=p.slice(E.replace(/^\\//,"").length),p.startsWith("/")&&(p=p.slice(1))),p}function M(p){var E=document.querySelector(\'script[src="\'+p+\'"]\');return E?Promise.resolve():new Promise(function(w,I){var $=document.createElement("script");$.src=p,$.crossOrigin="anonymous",$.onload=w,$.onerror=I,document.head.appendChild($)})}function P(p,E){p.textContent=E,p.style.display="flex",p.style.alignItems="center",p.style.justifyContent="center",p.style.color="var(--gray)",p.style.fontSize="0.9rem"}M("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){y()}).catch(function(p){console.error("[Graph] Failed to load libraries:",p);for(var E=document.querySelectorAll(".graph-container"),w=0;w<E.length;w++)P(E[w],"Graph could not load. Check your network connection.")});function y(){var p=window.d3;if(!p){console.error("[Graph] Libraries not loaded");return}var E="graph-visited",w="graph-hide-tags",I=!1;try{I=localStorage.getItem(w)==="true"}catch{}function $(B){I=B;try{localStorage.setItem(w,B?"true":"false")}catch{}}function R(){au(),Sn()&&Xr()}var k=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',q=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\';function ue(B,te,V,z,je){var ve=document.createElement("button");return ve.type="button",ve.className=te,ve.innerHTML=V,ve.setAttribute("data-tooltip",z),ve.addEventListener("click",je),B.appendChild(ve),ve}function De(B,te){var V=ue(B,"graph-tags-toggle",k,te?"Show tags":"Hide tags",function(){$(!I),R()});V.setAttribute("aria-pressed",te?"true":"false"),V.setAttribute("aria-label","Hide tags")}function Be(B,te){var V="Go to the current page";ue(B,"graph-home",q,V,te).setAttribute("aria-label",V)}var et=new Map;function At(B,te){return et.has(B)||et.set(B,fetch(Ir(B+".json")).then(function(V){return V.ok?V.json():{}}).catch(function(V){return console.warn("[Graph] Could not load "+te+":",V),{}})),et.get(B)}function Nt(B){return/^https?:\\/\\//i.test(B)?B:Ir(B)}function Q(){return new Set(JSON.parse(localStorage.getItem(E)||"[]"))}function _e(B){var te=Q();te.add(B),localStorage.setItem(E,JSON.stringify(Array.from(te)))}function ne(B,te){if(!B)return te;var V=document.createElement("div");V.style.color=B,V.style.position="absolute",V.style.visibility="hidden",document.body.appendChild(V);var z=getComputedStyle(V).color;return V.remove(),z||te}function tt(B){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(B).catch(function(){}),new Promise(function(te){setTimeout(te,1500)})])}async function le(B,te,V,z){var je=!!z;z=z||{};var ve=kt(te);ve===""&&(ve="index");var Yr=Q();Ia(B);function st(){return V!==void 0&&V!==Ye}if(st())return function(){};var ge=JSON.parse(B.dataset.cfg||"{}");if(z.baseConfig==="global"||z.baseConfig==="local"){var nl=await At(Zi,"the graph settings");if(st())return function(){};var jr=nl[z.baseConfig==="local"?"localGraph":"globalGraph"];jr&&typeof jr=="object"?ge=el(jr,ge):console.warn("[Graph] No graph settings to start from; using the defaults.")}var ct=ge.display||{},rl=ge.forces||{},ol=ge.drag,Rn=ge.hover!==!1,iu=ge.tapAction==="select",lu=S(ge.scale,1),ul=S(ge.fontSize,.6),al=!!ge.focusOnHover,Vr=ge.zoom===!0,rr=Vr&&(!je||z.zoom===!0),su=X(S(ge.maxZoomOut,25),1,100)/100,cu=X(S(ge.maxZoomIn,400),100,1e4)/100,fu=!je&&ge.homeButton===!0,il=!je&&ge.focusCurrent===!0;function ce(n,l=-1/0,m=1/0){return X(S(ct[n],Ur[n]),l,m)}function du(n){return typeof ct[n]=="boolean"?ct[n]:Ur[n]}function ft(n){return S(rl[n],Ka[n])}var wn={organic:du("organic"),organicStyle:ct.organicStyle==="goo"||ct.organicStyle==="cells"?ct.organicStyle:Ur.organicStyle,cellSize:ce("cellSize",0,60),organicBlend:ce("organicBlend",.05,10),organicGlow:ce("organicGlow",0,1),linkThickness:ce("linkThickness",0),arrows:du("arrows"),textFadeThreshold:ce("textFadeThreshold"),focusOnHover:al},ll=getComputedStyle(document.documentElement),mu=ll.getPropertyValue("--bodyFont").trim()||"sans-serif",$r=ul*15,sl=tt($r+"px "+mu),cl=ge.showExternalLinks!==!1?At(Qi,"external links"):Promise.resolve({}),fl=ge.showLinkImages!==!1?At(Ji,"link images"):Promise.resolve({}),Kr;try{var hu=await fetchData;Kr=new Map;for(var pu in hu)Kr.set(kt(pu),hu[pu])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var qr=!je&&!!ge.showTags&&ge.tagToggle!==!1,vu=qr&&I,dl=await cl||{},ml=await fl||{};if(st())return function(){};for(var me=ti({data:Kr,externalLinks:dl,slug:ve,depth:ge.depth,showTags:!!ge.showTags,hideTags:vu,removeTags:ge.removeTags||[],nodeSize:ce("nodeSize",0),linkImages:ml,imageSize:ce("imageSize",.5,5)}),Ve=new Map,or=0;or<me.nodes.length;or++)Ve.set(me.nodes[or].id,me.nodes[or]);var Ge=null;if(Array.isArray(z.initial)&&(Ge=new Set(z.initial.filter(function(n){return Ve.has(n)}))),z.positions)for(var gu in z.positions){var Qr=Ve.get(gu),Tn=z.positions[gu];Qr&&Tn&&isFinite(Tn[0])&&isFinite(Tn[1])&&(Qr.x=Tn[0],Qr.y=Tn[1])}function dt(n){return Ge===null||Ge.has(n)}function hl(){return Ge===null?me:{nodes:me.nodes.filter(function(n){return Ge.has(n.id)}),links:me.links.filter(function(n){return Ge.has(n.source.id)&&Ge.has(n.target.id)}),linkKeys:me.linkKeys}}var Gt=Math.max(0,ft("linkDistance")),Du={centreStrength:Oo(ft("centreForce")),chargeStrength:qa(ft("repelForce")),linkStrength:Oo(ft("linkForce")),linkDistance:Gt};if(await sl,st())return function(){};var mt={};function _u(){var n=getComputedStyle(document.documentElement);function l(m,g){return Pa(ne(n.getPropertyValue(m).trim(),g))}mt.secondary=l("--secondary","#c792ea"),mt.tertiary=l("--tertiary","#82aaff"),mt.gray=l("--gray","#6c6c6c"),mt.lightgray=l("--lightgray","#d4d4d4"),mt.dark=l("--dark","#1a1a1a"),mt.light=l("--light","#f5f5f5")}_u();var Z=B.offsetWidth,J=B.offsetHeight||250,Zr=Math.min(window.devicePixelRatio||1,Ki),re=document.createElement("canvas");re.style.display="block",re.style.touchAction="none",B.appendChild(re);var $e=null;try{$e=qi(re,Z,J,Zr,wn.organic?wn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!$e)return re.remove(),P(B,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};if(wn.organic=wn.organic&&$e.organicSupported,fu||qr){var ur=document.createElement("div");ur.className="graph-controls",B.appendChild(ur),fu&&Be(ur,ca),qr&&De(ur,vu)}var ie=ct.lens==="focus"||ct.lens==="scroll"?ct.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Jr=Rn&&ie==="focus",eo=ce("lensMagnification",1,16),Oe=eo,to=ce("lensReach",0),no=ce("lensPull",0,.9),Fu=to>0?1-no:1,bu=ce("lensTransition",0),Ot=ce("lensSpread",0,200),xu=ce("nodeSpacing",0,1e3),yu=ce("lensEdgePan",0,1e3),pl=ce("hoverLinkSlack",0),Eu=ce("hoverShift",0,4),Au=ce("hoverEdgeBias",0,8),vl=ce("hoverFade",0),Cu=ce("hoverDelay",0),gl=ce("scrollSpeed",.1,10),Dl=Math.max(0,ft("hoverRestHold")),_l=Math.max(0,ft("hoverFocusHold")),Mn=Math.max(0,ft("hoverSettleFade")),Ln=Math.max(0,ft("stopAfter"))*1e3,Su=X(ft("stopEnergy"),0,100)/100,Ru=ce("lensLinkPull",0,.9),Fl=ce("lensLinkPullRadius",0),bl=Math.min(.9,Ru*a),Bn=ce("lensInset",0,Math.min(Z,J)/3),tn={hideScale:ce("lensHideScale",0,1),labelRadius:ce("lensLabelRadius",0)},xl=1-ce("lensSmoothing",0,.95),ro=Qn(Oe,i),yl=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Ut=!1,ar=0,wu=$a(me.nodes.map(function(n){return n.text}),$r,mu,Zr,$e.maxTextureSize,tu(Oe*Jt(2)),ce("labelWidth",0)*$r);$e.setLabelAtlas(wu.canvas);function oo(n){var l=mt[n.tint];n.stroke=l,n.fill=n.hollow||n.imageLayer!=null?mt.light:l}for(var ir=[],nt=new Map,lr=0;lr<me.nodes.length;lr++){var ht=me.nodes[lr],Tu=ht.tag||ht.external,uo={sim:ht,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:ht.external?Zo:Pi,tint:ht.id===ve||ht.external?"secondary":Yr.has(ht.id)||ht.tag?"tertiary":"gray",hollow:Tu,fill:null,stroke:null,strokeFactor:Tu?.25:0,label:wu.rects[lr],active:!1,highlight:0,labelPin:0,reveal:1};oo(uo),ir.push(uo),nt.set(ht.id,uo)}for(var nn=ir.filter(function(n){return!!n.sim.image}).slice(0,$e.maxImageLayers),ao=0,io=0;io<nn.length;io++)ao=Math.max(ao,nn[io].sim.radius);var Mu=Xa(ao*Oe*Jt(2),Zr,nn.length),lo=nn.map(function(){return null}),sr=!1;nn.forEach(function(n,l){ja(Nt(n.sim.image)).then(function(m){if(!(zn||!m)){var g=Ya(m,Mu,{shape:n.shape===Zo?"diamond":"disc",ring:d});g&&(lo[l]=g,sr=!0,Kt())}})});function El(){$e.setImages(Mu,lo),nn.forEach(function(n,l){lo[l]&&(n.imageLayer=l,n.strokeFactor=d,oo(n))})}for(var cr=0,so=0;so<me.nodes.length;so++)cr=Math.max(cr,me.nodes[so].radius);var Al=me.links.map(function(n){var l=me.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:nt.get(n.source.id),target:nt.get(n.target.id),drawLine:!(l&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),rn,be,Re,Ke;function Lu(){rn=hl(),be=rn.nodes,Re=ir.filter(function(n){return dt(n.sim.id)}),Ke=Al.filter(function(n){return dt(n.source.sim.id)&&dt(n.target.sim.id)})}var oe,Bu,on,fr,co;function ku(){oe=Wo(p,rn,Du),oe.stop(),Bu=oe.force("link"),on=rn.links.map(function(){return Gt}),fr=on.slice(),co=!0,Mt=null,Hn=!0}Lu(),ku();var H={mode:ie,width:Z,height:J,margin:Bn,cx:Z/2,cy:J/2,magnification:ie==="focus"?1:Oe,mix:ie==="focus"?{magnification:Oe,amount:0}:null},kn=[Z/2,J/2],St=1,rt=null,un=ie==="focus"?0:1,an=un,In=new Map,Wt=!0,U={k:1,x:Z/2,y:J/2},ln=!0,Ee=null,he=[0,0],ke=null,qe=null,dr=!1,Ht=1,Rt=1,we=null,zt=1,ae=null,Te=null;function Xt(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},l=0;l<be.length;l++){var m=be[l];m.x<n.minX&&(n.minX=m.x),m.x>n.maxX&&(n.maxX=m.x),m.y<n.minY&&(n.minY=m.y),m.y>n.maxY&&(n.maxY=m.y)}return n}function Pn(){var n=Xt();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Cl(n){return Math.min(cr*Jt(n),Math.min(Z,J)/8)}function Iu(n,l){var m=2*(Bn+Math.min(l,Math.min(Z,J)/8)),g=Math.max(Z-m,1)/Math.max(n.maxX-n.minX,1),x=Math.max(J-m,1)/Math.max(n.maxY-n.minY,1);return X(Math.min(g,x,1)*lu,e,t)}function Sl(n){if(!(xu>0)||be.length<2)return 0;var l=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),m=Math.min(xu/Math.sqrt(l/be.length),1)*lu;return X(m,e,t)}function mr(n,l,m,g,x){var C=Math.max(g/2-Bn-Cl(x),1)/x;return m-l<=2*C?(l+m)/2:X(n,l+C,m-C)}function Pu(n,l){return qe?[mr(qe[0],n.minX,n.maxX,Z,l),mr(qe[1],n.minY,n.maxY,J,l)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function hr(){return[(Z/2-U.x)/U.k,(J/2-U.y)/U.k]}var Nu=!!z.stableFit;function Rl(n){var l=Math.max(Z/2-Bn,1),m=Math.max(J/2-Bn,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-l),minY:Math.min(isFinite(n.minY)?n.minY:0,-m),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,l),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,m)}}function fo(){var n=Xt();if(Nu&&(n=Rl(n)),!isFinite(n.minX))return dr=!1,{k:Ht,base:1,x:Z/2,y:J/2};var l=Iu(n,0);l=Iu(n,cr*Jt(l));var m=l;l=Math.max(l,Sl(n));var g=mo(l);dr=g>m*(1+1e-6);var x=ie==="scroll"&&Ee?Ee:Pu(n,g);return{k:g,base:l,x:Z/2-g*x[0],y:J/2-g*x[1]}}function mo(n){return X(n*Ht,e,t)}function wl(n){if(Ht===Rt)return ae||(we=null),!1;var l=ln?1:Nr(L,n),m=Math.exp(de(Math.log(Ht),Math.log(Rt),l));return Math.abs(m/Rt-1)<.001&&(m=Rt),Ht=m,!0}function Gu(n){var l=qn(H,we.screen[0],we.screen[1]);return[we.world[0]+(Z/2-l[0])/n,we.world[1]+(J/2-l[1])/n]}function Tl(n,l){if(Rt=X(n,su,cu),we=null,l){var m=pt(l[0],l[1]);isFinite(m[0])&&isFinite(m[1])&&(we={screen:l,world:m})}we&&(Te=null,ke=null),se()}function Ou(n,l,m){return n<m?-Ae(0,1,(m-n)/m):n>l-m?Ae(0,1,(n-(l-m))/m):0}function Ml(n){if(!(yu>0)||!dr||!Pe||!Ut||We)return!1;var l=Math.min(yu,Math.min(Z,J)/3),m=Ou(Pe[0],Z,l),g=Ou(Pe[1],J,l);if(m===0&&g===0)return!1;var x=A*Math.min(Z,J)*n/1e3/Math.max(U.k,1e-9),C=qe||hr(),O=Xt(),G=[mr(C[0]+m*x,O.minX,O.maxX,Z,U.k),mr(C[1]+g*x,O.minY,O.maxY,J,U.k)];qe=G;var N=Math.abs(G[0]-C[0])+Math.abs(G[1]-C[1])>1e-9;return N&&(Te=null),N}function Ll(n){var l=ln?1:Nr(xl,n),m=ln?1:n/bu,g=!1,x=.15;rt&&(rt.t=ln?1:en(rt.t,1,n/rt.ms),Bl(de(rt.from,rt.to,Ae(0,1,rt.t))),rt.t>=1&&(rt=null,Ue&&Fr()),g=!0);var C=wl(n);if(C&&(g=!0),ln){ie==="focus"&&Te&&Ft(Te)&&(qe=[Te.x,Te.y]);var O=fo();U={k:O.k,x:O.x,y:O.y},zt=O.base,g=!0}else if(ie==="scroll"){if(ke&&!Y){var G=Ee||Pn(),N=ho(ke.at()),K=de(G[0],N[0],l),ee=de(G[1],N[1],l);Ee=[K,ee],Math.hypot(N[0]-K,N[1]-ee)*U.k*Oe<.5&&(Ee=ke.release?null:N,ke.hold||(ke=null))}var W=Ue||at()?zt:de(zt,fo().base,x);zt=W;var j=mo(W);we&&(Ee=ho(Gu(j)));var Ce=Ee||Pn();pr(j,Z/2-j*Ce[0],J/2-j*Ce[1])&&(g=!0)}else{var Se=Ml(n);Te&&Ft(Te)&&(qe=[Te.x,Te.y]);var ye=fe||at()&&!We,Me=fo(),Le=ye?zt:de(zt,Me.base,x);zt=Le;var He=mo(Le);if(we&&(qe=Gu(He)),!(ye&&!Se&&!C&&!we))if(qe){var vn=Pu(Xt(),He),gn=Z/2-He*vn[0],Je=J/2-He*vn[1],Sr=ye||Se||we;(Sr?pr(He,gn,Je):pr(He,de(U.x,gn,x),de(U.y,Je,x)))&&(g=!0)}else pr(He,de(U.x,Me.x,x),de(U.y,Me.y,x))&&(g=!0)}if(ie==="focus"){var ze=li(H,kn[0],kn[1]),Dn=fe?1:l,qt=de(H.cx,ze[0],Dn),it=de(H.cy,ze[1],Dn),Qt=de(H.magnification,St,l);(Math.abs(Qt-St)<.001||un>=1)&&(Qt=St);var Xn=en(un,an,m);(Math.abs(qt-H.cx)>.01||Math.abs(it-H.cy)>.01||Xn!==un||Qt!==H.magnification)&&(g=!0),H.cx=qt,H.cy=it,un=Xn,H.magnification=Qt,H.mix.amount=Ae(0,1,un)}else if(!Y&&(he[0]!==0||he[1]!==0)){Uu(he[0]*n,he[1]*n);var Yn=Math.pow(.94,n/16);he[0]*=Yn,he[1]*=Yn,Math.hypot(he[0],he[1])<.01&&(he=[0,0]),g=!0}var jn=!yl||Ut||Y?1:0,Vn=en(ar,jn,m);return Vn!==ar&&(g=!0),ar=Vn,ln=!1,g}function Bl(n){Oe=n,ro=Qn(n,i),H.mix?H.mix.magnification=n:H.magnification=n}function pr(n,l,m){var g=Math.abs(n-U.k)>U.k*1e-4||Math.abs(l-U.x)>.01||Math.abs(m-U.y)>.01;return U={k:n,x:l,y:m},g}function ho(n){var l=Xt();return isFinite(l.minX)?[X(n[0],l.minX,l.maxX),X(n[1],l.minY,l.maxY)]:n}function Uu(n,l){Ee||(Ee=Pn());var m=gl/(U.k*Oe),g=[Ee[0]-n*m,Ee[1]-l*m];Ee=ho(g),Ee[0]!==g[0]&&(he[0]=0),Ee[1]!==g[1]&&(he[1]=0)}function pt(n,l){var m=qn(H,n,l);return[(m[0]-U.x)/U.k,(m[1]-U.y)/U.k]}var Ie=null,Nn=[],ot=!0,Y=null,fe=null,vr=!1,vt=!1,gt=null,Dt=new Set,Ue=null,Pe=null,ut=null,gr=0,po=!1,vo=0,Gn=null,Wu=0,sn=0,Yt=null;$e.onRestored=se;function cn(){return Ie!==null&&nt.get(Ie)||null}function at(){return vt&&!yr?null:cn()}var Hu=null;function go(){var n=at();n!==Hu&&(ut=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,Fr(),On(),fn(.2),se())}function zu(){vt&&(vt=!1,Te=null,go())}function fn(n){oe.alpha()<n&&(oe.alpha(n),Do())}var Xu=performance.now(),Dr=[0,0],dn=[1/0,1/0];function Do(){Xu=performance.now(),Dr=[0,0],dn=[1/0,1/0]}function Yu(n,l){var m=1;if(Ln>0){var g=Math.min(Mn,Ln),x=l-Xu;m=g>0?1-Ae(Ln-g,Ln,x):x>=Ln?0:1}return dn[n]!==1/0&&(m=Math.min(m,Mn>0?1-Ae(dn[n],dn[n]+Mn,l):0)),m}function kl(n){if(Su>0){for(var l=!!(at()||fe),m=l?Dt:null,g=[0,0],x=0;x<be.length;x++){var C=be[x],O=(C.vx||0)*(C.vx||0)+(C.vy||0)*(C.vy||0);isFinite(O)&&(g[m&&m.has(C.id)?0:1]+=O)}for(var G=0;G<2;G++)g[G]>Dr[G]?Dr[G]=g[G]:dn[G]===1/0&&g[G]<Su*Dr[G]&&(dn[G]=n)}}function On(){var n=at();Hu=n;var l=fe||(n?n.sim:null);gt&&gt!==l&&(gt.fx=null,gt.fy=null),l&&l!==gt&&(l.fx=l.x,l.fy=l.y),gt=l,oe.isolate(n||fe?Dt:new Set,!fe),oe.focusCentre(n||fe?ut:null),oe.alphaTarget(fe?.3:n?.18:0),vo=performance.now(),Do(),Hn=!0}function _o(){Gn=null,sn&&(clearTimeout(sn),sn=0);var n=Yt;Yt=null,n&&n!==gt&&n!==fe&&n!==bt&&(n.fx=null,n.fy=null)}function Fo(n){if(n===null||Dt.has(n)||Cu<=0){var l=Gn!==null;Qe(n),l&&(re.style.cursor=jt(cn()));return}var m=performance.now();if(n!==Gn){_o(),Gn=n,Wu=m;var g=nt.get(n)||null;re.style.cursor=jt(g),g&&g.sim.fx==null&&(Yt=g.sim,Yt.fx=Yt.x,Yt.fy=Yt.y)}var x=Wu+Cu-m;if(x<=0){Qe(n);return}sn||(sn=setTimeout(function(){sn=0,se()},x))}function Qe(n){if(_o(),n!==Ie){Ie=n,Dt=nu(Re,Ke,n);var l=cn();ut=l&&isFinite(l.sim.x)&&isFinite(l.sim.y)?[l.sim.x,l.sim.y]:null,ie==="scroll"&&n!==null&&!Ee&&(Ee=Pn()),Fr(),On(),fn(.2),ie==="focus"&&(re.style.cursor=jt(cn())),se(),typeof z.onHover=="function"&&Nn.push(n)}}function Il(n,l){var m=Z/2,g=J/2,x=Yo(l[0]-n[0],(n[0]+l[0])/2-m,m,Au),C=Yo(l[1]-n[1],(n[1]+l[1])/2-g,g,Au);if(!(x===0&&C===0)){var O=pt(n[0],n[1]),G=pt(n[0]+x,n[1]+C),N=(O[0]-G[0])*Eu,K=(O[1]-G[1])*Eu;if(!(!isFinite(N)||!isFinite(K)||N===0&&K===0)){for(var ee=0;ee<Re.length;ee++)if(Re[ee].active){var W=Re[ee].sim;W.x+=N,W.y+=K,W.fx!=null&&(W.fx+=N),W.fy!=null&&(W.fy+=K)}ut&&(ut=[ut[0]+N,ut[1]+K],oe.focusCentre(ut)),Wt=!0,se()}}}function ju(n){return!(typeof z.canOpen=="function"&&!z.canOpen(n))}function jt(n){return n&&ju(n.sim.id)?"pointer":""}function Vu(n){ju(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Ir(n.id))}function mn(n){var l=re.getBoundingClientRect();return[n.clientX-l.left,n.clientY-l.top]}function hn(n){return ou(Re,n[0],n[1],cn())}function bo(n){var l=Hi(Re,Ke,n[0],n[1],cn(),pl);return l?l.sim.id:null}function Pl(){return bo([H.cx,H.cy])}function $u(n){if(Y&&n.pointerId!==Y.id){n.pointerType==="touch"&&Nl(n);return}if(!(Y||n.pointerType==="mouse"&&n.button!==0)){Kt(),Te=null;var l=mn(n);Pe=l,n.pointerType!=="touch"&&(Ut=!0);var m=hn(l),g=vt&&ie==="focus"&&n.pointerType!=="touch"&&!m;if(g||zu(),Y={id:n.pointerId,start:l,last:l,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ie==="scroll"&&Math.hypot(he[0],he[1])>h},he=[0,0],re.setPointerCapture)try{re.setPointerCapture(n.pointerId)}catch{}ie==="focus"?(kn=l,We||(an=1,St=Fu),m&&ol&&n.pointerType==="mouse"&&(fe=m.sim,On(),fn(.3)),(Rn||fe)&&!g&&Qe(m?m.sim.id:null)):(ke=null,Rn&&!iu&&(vr=!0),se())}}function Ku(n){if(ae&&(n.pointerId===ae.a||n.pointerId===ae.b)){qu(n);return}Kt();var l=mn(n),m=Pe;if(Pe=l,!Y||n.pointerId!==Y.id){if(n.pointerType==="touch")return;Ut||se(),Ut=!0;var g=!1;if(vt&&ie==="focus"){var x=hn(l);if(!x||!Dt.has(x.sim.id)){re.style.cursor=jt(x);return}zu(),g=!0,Jr||Qe(null)}if(!Jr){re.style.cursor=jt(hn(l));return}var C=Ie;Fo(bo(l)),m&&!g&&Ie!==null&&Ie===C&&Il(m,l);return}var O=l[0]-Y.last[0],G=l[1]-Y.last[1],N=Math.max(n.timeStamp-Y.lastTime,1);Y.last=l,Y.lastTime=n.timeStamp,Math.hypot(l[0]-Y.start[0],l[1]-Y.start[1])>6&&(Y.moved=!0),ie==="focus"?kn=l:Y.moved&&(Uu(O,G),he=[.7*he[0]+.3*O/N,.7*he[1]+.3*G/N]),se()}function _r(n){if(ae&&(n.pointerId===ae.a||n.pointerId===ae.b)){Gl(n);return}if(!(!Y||n.pointerId!==Y.id)){Kt();var l=mn(n),m=!Y.moved&&!Y.stopsFling&&n.timeStamp-Y.startTime<500;if(n.timeStamp-Y.lastTime>80&&(he=[0,0]),fe&&(fe=null,On()),Y=null,ie==="focus"&&n.pointerType!=="mouse"&&(an=0,St=1),n.type==="pointerup"&&m){var g=hn(l);if(ie==="scroll"&&iu){if(g&&g.sim.id===Ie)Vu(g.sim);else if(Ie!==null&&!(g&&Dt.has(g.sim.id)))Qe(null);else if(g){Qe(g.sim.id);var x=g.sim;ke={at:function(){return[x.x,x.y]},hold:!0}}else{Qe(null);var C=pt(l[0],l[1]);isFinite(C[0])&&isFinite(C[1])&&(ke={at:function(){return C}})}ke&&(he=[0,0])}else g&&Vu(g.sim)}if(ie!=="scroll"&&(n.pointerType==="touch"||!Rn)&&Qe(null),!Jr&&n.pointerType!=="touch"){var O=jt(hn(l));O&&(re.style.cursor=O)}se()}}function Nl(n){if(!(!rr||ae||fe)){var l=Y.last,m=mn(n),g=[(l[0]+m[0])/2,(l[1]+m[1])/2],x=pt(g[0],g[1]);if(!(!isFinite(x[0])||!isFinite(x[1]))){if(Kt(),ae={a:Y.id,b:n.pointerId,pa:l,pb:m,d0:Math.max(Math.hypot(m[0]-l[0],m[1]-l[1]),1),z0:Ht,world:x},Y.moved=!0,he=[0,0],ke=null,Te=null,re.setPointerCapture)try{re.setPointerCapture(n.pointerId)}catch{}qu(null)}}}function qu(n){if(n){var l=mn(n);n.pointerId===ae.a?ae.pa=l:ae.pb=l,Y&&n.pointerId===Y.id&&(Y.last=l,Y.lastTime=n.timeStamp)}var m=Math.hypot(ae.pb[0]-ae.pa[0],ae.pb[1]-ae.pa[1]);Ht=Rt=X(ae.z0*m/ae.d0,su,cu),we={screen:[(ae.pa[0]+ae.pb[0])/2,(ae.pa[1]+ae.pb[1])/2],world:ae.world},se()}function Gl(n){var l=n.pointerId===ae.a?ae.b:ae.a,m=n.pointerId===ae.a?ae.pb:ae.pa;ae=null,we=null,he=[0,0],Y&&n.pointerId===Y.id&&(Y={id:l,start:m,last:m,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!0,stopsFling:!1}),se()}function Qu(n){if(rr){n.preventDefault();var l=n.deltaMode===1?.05:n.deltaMode?1:.002,m=-n.deltaY*l*(n.ctrlKey?10:1);!isFinite(m)||m===0||Tl(Rt*Math.pow(2,m),mn(n))}}function Zu(n){Y||n.pointerType==="touch"||(Pe=null,Ut=!1,se(),ie==="scroll"?re.style.cursor="":vt||Fo(null))}function Ju(n){ie!=="focus"||n.pointerType==="touch"||Y&&n.pointerId===Y.id||(pn=[n.clientX,n.clientY],ea())}function ea(){if(pn){var n=re.getBoundingClientRect(),l=n.left,m=n.top,g=n.left+n.width,x=n.top+n.height;if(We&&We.box){var C=n.left+n.width/2,O=n.top+n.height/2;l=C-We.box[0],g=C+We.box[0],m=O-We.box[1],x=O+We.box[1]}var G=Hr(pn[0],pn[1],l,m,g,x),N,K;We?(N=1-We.pull*Xo(G,to),K=0):(N=G>0?1-no*Xo(G,to):Fu,K=G>0?0:1),!(K===0&&an===0&&N===1&&St===1)&&(kn=[pn[0]-n.left,pn[1]-n.top],St=N,an=K,se())}}function ta(){Y||(Ut=!1,an=0,St=1,se())}re.addEventListener("pointerdown",$u),re.addEventListener("pointermove",Ku),re.addEventListener("pointerup",_r),re.addEventListener("pointercancel",_r),re.addEventListener("pointerleave",Zu),Vr&&re.addEventListener("wheel",Qu,{passive:!1}),window.addEventListener("pointermove",Ju,{passive:!0}),document.documentElement.addEventListener("mouseleave",ta);var na=eu(),xo={x:H.cx,y:H.cy,radius:tn.labelRadius},Vt={nodes:Re,links:Ke,hoveredId:null,options:wn,palette:mt,bounds:{width:Z,height:J,padding:4},labelClip:xo,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ie==="scroll"&&Ot>0};function Ol(){if(ie==="scroll"||!at()||!(U.k>0)){oe.focusBounds(null);return}var n=mi(H,ro);oe.focusBounds([(n[0]-U.x)/U.k,(n[1]-U.y)/U.k,(n[2]-U.x)/U.k,(n[3]-U.y)/U.k])}function yo(n){var l=Z<=J?xn(H,H.cx+n,H.cy):xn(H,H.cx,H.cy+n);return{radius:Math.hypot(l.x-H.cx,l.y-H.cy),scale:l.scale}}function Eo(n){var l=Z<=J?qn(H,H.cx+n,H.cy):qn(H,H.cx,H.cy+n);return Math.hypot(l[0]-H.cx,l[1]-H.cy)}function Ul(n){if(ie!=="scroll"||!(Ot>0)||!n)return null;var l=[],m=0;if(Dt.forEach(function(W){var j=nt.get(W);j&&W!==n.sim.id&&(l.push(j.sim),m=Math.max(m,j.sim.radius))}),l.length===0)return null;var g=Jt(U.k),x=m*g,C=n.sim.radius*g*Oe,O=Eo(C+.75*Ot),G=Eo(C+.75*Ot+x*yo(O).scale),N=Wl(),K=tn.hideScale>0?Qn(Oe,tn.hideScale):.9,ee=oi(l.length,{inner:G,shown:.95*Math.max(ro,K)*N,hidden:tn.hideScale>0?Qn(Oe,zo(tn.hideScale))*Hl():0,spacing:Ot/Oe+2*x,fits:function(W){var j=yo(W);return 2*Math.PI*j.radius/(Ot+2*x*j.scale)},next:function(W){var j=yo(W);return Eo(j.radius+Ot+2*x*j.scale)}});return ee.length===0?null:{hub:n.sim,slots:ui(n.sim,l,ee.map(function(W){return W.count})),radii:ee.map(function(W){return W.radius}),world:ee.map(function(W){return W.radius/U.k})}}function Wl(){return Math.max(Math.min(Z,J)/2-bn(H),1)}function Hl(){var n=bn(H);return Math.max(Math.hypot(Z/2-n,J/2-n),1)}function Fr(){Ue=Ul(at()),Ue?oe.focusRing(Ue.hub,Ue.slots,Ue.world):oe.focusRing(null,null,[]),Wt=!0}function zl(){if(Wt){Wt=!1;var n=at()?bl:Ru*(H.mix?H.mix.amount:1),l=!!Ue&&U.k>0;if(!(n===0&&co&&!l)){In.clear();var m=at();m?In.set(m.sim.id,1):n>0&&Oi(Re,H.cx,H.cy,Fl,In);for(var g=0,x=0;x<rn.links.length;x++){var C=rn.links[x],O=null;l&&(C.source===Ue.hub?O=Ue.slots.get(C.target.id):C.target===Ue.hub&&(O=Ue.slots.get(C.source.id)));var G=O?Ue.world[O.ring]:ni(Gt,n,In.get(C.source.id)||0,In.get(C.target.id)||0);fr[x]=G,g=Math.max(g,Math.abs(G-on[x]))}if(g>r*Math.max(Gt,1)){var N=on;on=fr,fr=N,co=n===0&&!l,Bu.distance(function(K,ee){return on[ee]}),fn(u)}}}}var ra=Math.max(0,S(z.revealFade,600)),br=!1,wt=[],_t=new Set,$t=null,xr=[],Tt=[],Un=null,Ao=0,Ze=null,Wn=!1,We=null,pn=null;function oa(n,l){return typeof n=="string"?n:typeof n=="function"?n(l):n&&typeof n=="object"?n[l]:null}function Ft(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function ua(){for(var n=0,l=0,m=0,g=0;g<be.length;g++)Ft(be[g])&&(n+=be[g].x,l+=be[g].y,m++);return m>0?[n/m,l/m]:null}function Xl(n,l,m,g,x){if(n.vx=0,n.vy=0,!Ft(n)){if(g){var C=pt(Z/2,J/2);if(isFinite(C[0])&&isFinite(C[1])){var O=Math.random()*2*Math.PI,G=1/Math.max(U.k,1e-9);n.x=C[0]+Math.cos(O)*G,n.y=C[1]+Math.sin(O)*G;return}}var N=l!=null&&dt(l)?Ve.get(l):null;if(!Ft(N)){N=null;for(var K=0;K<me.links.length&&!N;K++){var ee=me.links[K],W=ee.source===n?ee.target:ee.target===n?ee.source:null;W&&dt(W.id)&&Ft(W)&&(N=W)}}var j,Ce,Se,ye;if(N)Ce=N.x,Se=N.y,j=x&&Math.hypot(Ce-x[0],Se-x[1])>=1?Math.atan2(Se-x[1],Ce-x[0]):Math.random()*2*Math.PI,j+=(Math.random()-.5)*(Math.PI/1.5),ye=N.radius+n.radius+4;else{var Me=Xt();Ce=x?x[0]:0,Se=x?x[1]:0,j=Math.random()*2*Math.PI,ye=isFinite(Me.minX)?Math.hypot(Me.maxX-Me.minX,Me.maxY-Me.minY)/2+Math.max(Gt,30):Math.random()*10}if(n.x=Ce+Math.cos(j)*ye,n.y=Se+Math.sin(j)*ye,m&&N){var Le=Math.max(.6*Gt,3*(N.radius+n.radius))/1.5;n.vx=Math.cos(j)*Le,n.vy=Math.sin(j)*Le}}}function aa(n){var l=oe.alpha();oe.stop(),Lu(),Vt.nodes=Re,Vt.links=ia(),ku(),oe.alpha(Math.max(l,n)),Dt=nu(Re,Ke,Ie),Fr(),On(),se()}function Yl(){if(wt.length!==0){var n=wt;if(wt=[],Ge===null){for(var l=0;l<n.length;l++)n[l].resolve();return}for(var m=ua(),g=0,x=0;x<n.length;x++){var C=n[x],O=C.ids,G={nodes:[],whenSeen:C.whenSeen,pending:C.whenSeen,resolve:C.resolve};if(Tt.push(G),C.whenSeen){xr.push({request:C,wait:G});continue}for(var N=0;N<O.length;N++){var K=O[N],ee=Ve.get(K);if(!(!ee||Ge.has(K))){var W=!!C.pop;Xl(ee,oa(C.from,K),W,!!C.centre,m),Ge.add(K),Er.add(K);var j=nt.get(K);j.revealMs=Math.max(0,S(C.fade,ra)),j.revealPop=W,j.highlight=0,j.reveal=j.revealMs>0?0:1,j.reveal<1&&(br=!0),G.nodes.push(j),g++}}}!$t&&xr.length>0&&la(),g!==0&&aa(.3)}}function ia(){return _t.size===0?Ke:Ke.filter(function(n){return!_t.has(n.source)&&!_t.has(n.target)})}function la(){var n=xr.shift(),l=new Map,m=[];function g($n){var xt={};for(var va in $n)xt[va]=$n[va];return delete xt.index,xt.vx=0,xt.vy=0,xt.fx=null,xt.fy=null,l.set($n.id,xt),m.push(xt),xt}for(var x=[],C=0;C<be.length;C++){var O=be[C];if(Ft(O)){var G=g(O);G.fx=O.x,G.fy=O.y,x.push([O,O.x,O.y])}}for(var N=[],K=n.request,ee=0;ee<K.ids.length;ee++){var W=K.ids[ee];!Ve.has(W)||Ge.has(W)||l.has(W)||(g(Ve.get(W)),N.push(W))}for(var j=new Map,Ce=0;Ce<me.links.length;Ce++){var Se=me.links[Ce],ye=Se.source.id,Me=Se.target.id;!l.has(ye)||!l.has(Me)||(j.has(ye)||j.set(ye,[]),j.has(Me)||j.set(Me,[]),j.get(ye).push(Me),j.get(Me).push(ye))}for(var Le=ua(),He=Xt(),vn=new Set(x.map(function($n){return $n[0].id})),gn=0;gn<N.length;gn++){for(var Je=l.get(N[gn]),Sr=oa(K.from,Je.id),ze=vn.has(Sr)?l.get(Sr):null,Dn=j.get(Je.id)||[],qt=0;qt<Dn.length&&!ze;qt++)vn.has(Dn[qt])&&(ze=l.get(Dn[qt]));var it;if(ze){it=Le&&Math.hypot(ze.x-Le[0],ze.y-Le[1])>=1?Math.atan2(ze.y-Le[1],ze.x-Le[0]):Math.random()*2*Math.PI,it+=(Math.random()-.5)*(Math.PI/1.5);var Qt=ze.radius+Je.radius+4;Je.x=ze.x+Math.cos(it)*Qt,Je.y=ze.y+Math.sin(it)*Qt}else{it=Math.random()*2*Math.PI;var Xn=isFinite(He.minX)?Math.hypot(He.maxX-He.minX,He.maxY-He.minY)/2+Math.max(Gt,30):Math.random()*10;Je.x=(Le?Le[0]:0)+Math.cos(it)*Xn,Je.y=(Le?Le[1]:0)+Math.sin(it)*Xn}vn.add(Je.id)}for(var Yn=[],jn=0;jn<me.links.length;jn++){var Vn=me.links[jn],ha=l.get(Vn.source.id),pa=l.get(Vn.target.id);ha&&pa&&Yn.push({source:ha,target:pa})}var wo=Wo(p,{nodes:m,links:Yn,linkKeys:me.linkKeys},Du);wo.stop(),wo.alpha(1),$t={sim:wo,copyById:l,fresh:N,shown:x,job:n}}function jl(){if($t){var n=$t.sim,l=performance.now()+_;do n.tick();while(n.alpha()>=D&&performance.now()<l);n.alpha()<D&&Vl()}}function Vl(){var n=$t;$t=null;for(var l=0,m=0,g=0;g<n.shown.length;g++)l+=n.shown[g][0].x-n.shown[g][1],m+=n.shown[g][0].y-n.shown[g][2];n.shown.length>0&&(l/=n.shown.length,m/=n.shown.length);for(var x=n.job.request,C=n.job.wait,O=0,G=0;G<n.fresh.length;G++){var N=n.fresh[G];if(!Ge.has(N)){var K=Ve.get(N),ee=n.copyById.get(N);K.x=ee.x+l,K.y=ee.y+m,K.vx=0,K.vy=0,Ge.add(N);var W=nt.get(N);W.revealMs=Math.max(0,S(x.fade,ra)),W.revealPop=!!x.pop,W.highlight=0,W.reveal=0,_t.add(W),C.nodes.push(W),O++}}C.pending=!1,O>0&&(ie==="scroll"?!Ee&&!ke&&(Ee=hr()):qe||(qe=hr()),aa(F)),xr.length>0&&la(),se()}function $l(){var n=!1;_t.forEach(function(l){var m=l.screen,g=l.sim.radius*m.scale;m.x+g<0||m.y+g<0||m.x-g>Z||m.y-g>J||(_t.delete(l),l.reveal=l.revealMs>0?0:1,l.reveal<1&&(br=!0),n=!0)}),n&&(Vt.links=ia(),ot=!0)}function Kl(){for(var n=[],l=0;l<Tt.length;l++){var m=Tt[l],g=!m.pending&&m.nodes.every(function(x){return x.reveal>=1||_t.has(x)});g?m.resolve():n.push(m)}Tt=n}function ql(n){if(!br)return!1;for(var l=!1,m=0;m<Re.length;m++){var g=Re[m];g.reveal>=1||_t.has(g)||(g.reveal=en(g.reveal,1,n/g.revealMs),g.reveal<1&&(l=!0))}return br=l,!0}var bt=null;function sa(){bt&&bt!==gt&&bt!==fe&&(bt.fx=null,bt.fy=null),bt=null}function Ql(n){Wn=!1;var l=Un!==null&&dt(Un)?Ve.get(Un):null;if(!l||!Ft(l)||!Pe||Y||!(Ao>0)||l===gt||l===fe){sa();return}bt!==l&&sa(),bt=l;var m=Pe[0],g=Pe[1];Ze&&(m=Z/2+Ze[0]*Math.tanh((m-Z/2)/Ze[0]),g=J/2+Ze[1]*Math.tanh((g-J/2)/Ze[1]));var x=pt(m,g),C=x[0]-l.x,O=x[1]-l.y,G=Math.hypot(C,O);if(isFinite(G)&&G>=.5){var N=G*Nr(.04,n),K=Ao*n/1e3/Math.max(U.k,1e-9),ee=Math.min(G,N,K);l.x+=C/G*ee,l.y+=O/G*ee,Wn=!0}if(Ze){var W=xn(H,l.x*U.k+U.x,l.y*U.k+U.y),j=X(W.x,Z/2-Ze[0],Z/2+Ze[0]),Ce=X(W.y,J/2-Ze[1],J/2+Ze[1]);if(j!==W.x||Ce!==W.y){var Se=pt(j,Ce);isFinite(Se[0])&&isFinite(Se[1])&&(l.x=Se[0],l.y=Se[1],Wn=!0)}}if(l.fx=l.x,l.fy=l.y,!!Wn){Wt=!0,se();for(var ye=0;ye<Ke.length;ye++)if(Ke[ye].source.sim===l||Ke[ye].target.sim===l){fn(.05);break}}}function Zl(){if(Nn.length!==0){var n=Nn;Nn=[];for(var l=0;l<n.length;l++)try{z.onHover(n[l])}catch(m){console.error("[Graph] Director error:",m)}}}var Co={nodes:function(){return me.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return me.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return Ve.has(n)&&dt(n)},reveal:function(n,l,m){var g={ids:[].concat(n||[]),from:l,fade:m&&m.fade,pop:!!(m&&m.pop),centre:!!(m&&m.centre),whenSeen:!!(m&&m.whenSeen),resolve:null},x=new Promise(function(C){g.resolve=C});return wt.push(g),se(),x},follow:function(n,l,m){Un=n??null,Ao=S(l,120),Ze=T(m),se()},lensOutside:function(n){n?We={box:T(n.box),pull:X(S(n.pull,no),0,.9)}:We=null,ea(),se()},magnify:function(n,l){var m=n==null?eo:X(S(n,eo),1,16),g=Math.max(0,S(l,bu));rt={from:Oe,to:m,t:0,ms:g},se()},lensMode:function(){return ie},unfocus:function(){vr=!1,vt=!1,Te=null,Qe(null),he=[0,0],ie==="scroll"&&(ke={at:Pn,release:!0}),se()},focus:function(n){if(n==null){Co.unfocus();return}var l=nt.get(n);if(!(!l||!dt(n))){if(vr=!1,vt=!0,Qe(n),go(),he=[0,0],ie==="scroll"){var m=l.sim;ke={at:function(){return[m.x,m.y]},hold:!0}}else re.style.cursor=jt(Pe?hn(Pe):null);se()}},setStableFit:function(n){Nu=!!n,se()},pinLabel:function(n,l){var m=nt.get(n);m&&(m.labelPin=l===!1?0:typeof l=="number"?X(l,0,1):1,se())},positions:function(){for(var n={},l=0;l<be.length;l++)Ft(be[l])&&(n[be[l].id]=[be[l].x,be[l].y]);return n},hovered:function(){return Ie},allowZoom:function(n){rr=Vr&&!!n,rr||(ae=null)}};function ca(){var n=Ve.get(ve);!n||!dt(ve)||(Rt=1,we=null,Co.focus(ve),ie==="focus"&&(Te=n),se())}il&&ca();var Mt=null,Hn=!1,yr=!1,Er=new Set;function fa(){return!yr&&oe.alpha()<D&&(yr=!0),yr}function Jl(){if(fa()){if(Er.size>0&&oe.alpha()<D&&(Er.clear(),Hn=!0),!dr||!(U.k>0)){Mt&&(Mt=null,oe.freeze(null));return}var n=hr();if(!(Mt&&!Hn&&Math.abs(n[0]-Mt.x)*U.k<f*Z&&Math.abs(n[1]-Mt.y)*U.k<f*J&&Math.abs(U.k/Mt.k-1)<f)){Hn=!1;for(var l=o*Z/2/U.k,m=o*J/2/U.k,g=new Set,x=0;x<be.length;x++){var C=be[x];C===fe||C.id===Un||Dt.has(C.id)||Er.has(C.id)||(Math.abs(C.x-n[0])>l||Math.abs(C.y-n[1])>m)&&g.add(C.id)}Mt={x:n[0],y:n[1],k:U.k},oe.freeze(g)}}}var zn=!1,So=!1,Lt=performance.now(),Ar=!0;function Kt(){!So||zn||(So=!1,Lt=performance.now()-v,requestAnimationFrame(Ro))}function se(){ot=!0,Kt()}function da(){_u(),ir.forEach(oo),se()}document.addEventListener("themechange",da);var Cr=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){Ar=n[n.length-1].isIntersecting,Ar&&Kt()}):null;Cr&&Cr.observe(re);function es(){try{return $e.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),ma(),P(B,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function Ro(n){if(!zn){var l=X((n||performance.now())-Lt,0,50);Lt=n||performance.now(),Zl();var m=Ll(l);if(m&&(ot=!0,Wt=!0),Yl(),ql(l)&&(ot=!0),Ql(l),Jl(),fe&&Y){var g=pt(Y.last[0],Y.last[1]),x=Math.hypot(g[0]-fe.x,g[1]-fe.y);x>c/Math.max(U.k,1e-9)&&(vo=Lt,Do(),fn(.3)),fe.fx=fe.x=g[0],fe.fy=fe.y=g[1],ut=[g[0],g[1]],oe.focusCentre(ut),ot=!0}var C=!1;Ol();var O=Yu(1,Lt);if(at()||fe){var G=Lt-vo,N=Math.min(Uo(G,_l,Mn),Yu(0,Lt)),K=fe?N:Math.min(Uo(G,Dl,Mn),O);oe.settle(N,K);var ee=s/Math.max(U.k,1e-9);C=N===0&&K===0&&!oe.focusOutOfBounds(ee)&&!oe.focusOffRing(ee)}else oe.settle(1,O),O===0&&(C=!0,oe.alpha(0));if(!C&&oe.alpha()>=oe.alphaMin()&&(oe.tick(),kl(Lt),ot=!0,Wt=!0),jl(),fa(),go(),sr&&(sr=!1,El(),ot=!0),(ot||po)&&Ar&&es()){ot=!1,Gi(Re,U,H,tn),_t.size>0&&$l(),Tt.length>0&&Kl(),vt||(ie==="scroll"?vr&&Qe(Pl()):(Ie!==null||Gn!==null||Wn&&Rn)&&Pe&&!Y&&Fo(bo(Pe)));var W=l/vl,j=Ie!==null?1:0;gr=en(gr,j,W),po=Ui(Re,Ke,W)||gr!==j,Vt.hoveredId=Ie,Vt.hoverAmount=Ae(0,1,gr),xo.x=H.cx,xo.y=H.cy,Vt.labelOpacity=Ae(0,1,ar),zi(Vt,na),$e.render(na)}if(!zn){zl();var Ce=Ar&&(ot||po)||m||wt.length>0||$t!==null||Nn.length>0||sr||!C&&oe.alpha()>=oe.alphaMin();Ce?requestAnimationFrame(Ro):So=!0}}}if(typeof z.attach=="function")try{z.attach(Co)}catch(n){console.error("[Graph] Director error:",n)}function ma(){zn=!0,_o(),oe.stop();for(var n=0;n<Tt.length;n++)Tt[n].resolve();for(var l=0;l<wt.length;l++)wt[l].resolve();Tt=[],wt=[],re.removeEventListener("pointerdown",$u),re.removeEventListener("pointermove",Ku),re.removeEventListener("pointerup",_r),re.removeEventListener("pointercancel",_r),re.removeEventListener("pointerleave",Zu),re.removeEventListener("wheel",Qu),window.removeEventListener("pointermove",Ju),document.documentElement.removeEventListener("mouseleave",ta),document.removeEventListener("themechange",da),Cr&&Cr.disconnect(),$e.destroy()}return Ro(),ma}var Fe=[],Ne=[],Ye=0,lt=0;function An(){for(var B=0;B<Fe.length;B++)Fe[B]();Fe=[]}function xe(){lt++;for(var B=0;B<Ne.length;B++)Ne[B]();Ne=[]}var Ct=[],Cn=[],Jn=null,er=null,tr=null;function tl(B,te){for(var V=B.composedPath?B.composedPath():[B.target],z=0;z<V.length;z++)if(V[z].matches&&V[z].matches(te))return!0;return!1}function zr(){xe();for(var B=0;B<Ct.length;B++){Ct[B].classList.remove("active");var te=Ct[B].closest(".sidebar");te&&(te.style.zIndex="")}}function Sn(){for(var B=0;B<Ct.length;B++)if(Ct[B].classList.contains("active"))return!0;return!1}function Xr(){xe();for(var B=lt,te=b(),V=0;V<Ct.length;V++){var z=Ct[V];z.classList.add("active");var je=z.closest(".sidebar");je&&(je.style.zIndex="1");var ve=z.querySelector(".global-graph-container");ve&&(function(Yr){le(Yr,te,void 0).then(function(st){B!==lt?st():Ne.push(st)}).catch(function(st){console.error("[Graph] Global render error:",st)})})(ve)}}function uu(){Sn()?zr():Xr()}function au(){An();var B=++Ye,te=b();_e(te);for(var V=document.querySelectorAll(".graph-container"),z=0;z<V.length;z++)(function(je){le(je,te,B).then(function(ve){B===Ye&&Fe.push(ve)}).catch(function(ve){console.error("[Graph] Local render error:",ve)})})(V[z])}function nr(B){var te=B.detail?B.detail.url:b();if(_e(kt(te)),au(),Ct=Array.from(document.querySelectorAll(".global-graph-outer")),tr)for(var V=0;V<Cn.length;V++)Cn[V].removeEventListener("click",tr);Cn=Array.from(document.querySelectorAll(".global-graph-icon")),tr=function(){uu()};for(var V=0;V<Cn.length;V++)Cn[V].addEventListener("click",tr);Jn&&document.removeEventListener("click",Jn),Jn=function(z){Sn()&&!tl(z,".global-graph-container, .global-graph-icon")&&zr()},document.addEventListener("click",Jn),er&&document.removeEventListener("keydown",er),er=function(z){if(z.key==="Escape"){Sn()&&zr();return}z.key==="g"&&(z.ctrlKey||z.metaKey)&&!z.shiftKey&&(z.preventDefault(),uu())},document.addEventListener("keydown",er),Sn()&&Xr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){nr({detail:{url:b()}})}):nr({detail:{url:b()}}),document.addEventListener("prenav",function(){An(),xe()}),document.addEventListener("nav",nr),document.addEventListener("render",nr),window.quartzGraph={version:1,recolours:!0,render:function(B,te,V){return le(B,te,void 0,V||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

// src/components/scripts/obsidian.ts
var defaultDisplayOptions = {
  arrows: false,
  textFadeThreshold: 0,
  labelWidth: 10,
  nodeSize: 1,
  linkThickness: 1,
  imageSize: 2,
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
  lensSpread: 0,
  scrollSpeed: 2,
  nodeSpacing: 40,
  lensEdgePan: 60,
  hoverLinkSlack: 14,
  hoverShift: 1,
  hoverEdgeBias: 1,
  hoverFade: 250,
  hoverDelay: 200
};
var defaultForceOptions = {
  centreForce: 0.52,
  repelForce: 10,
  linkForce: 1,
  linkDistance: 250,
  hoverRestHold: 1e3,
  hoverFocusHold: 2e3,
  hoverSettleFade: 1e3,
  stopAfter: 10,
  stopEnergy: 1e-3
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
  drag: true,
  zoom: false,
  maxZoomIn: 400,
  maxZoomOut: 25,
  homeButton: false,
  focusCurrent: false,
  depth: 1,
  scale: 1,
  fontSize: 0.6,
  showTags: true,
  tagToggle: true,
  showExternalLinks: true,
  showLinkImages: true,
  removeTags: [],
  hover: true,
  focusOnHover: false,
  tapAction: "open",
  display: defaultDisplayOptions,
  forces: defaultForceOptions
};
var defaultOptions = {
  localGraph: localGraphDefaults,
  // The whole graph, focusing on a hovered neighbourhood, and taps select. It zooms, and it opens
  // on the current page, highlighted, with a button that goes back to it.
  globalGraph: {
    ...localGraphDefaults,
    depth: -1,
    focusOnHover: true,
    tapAction: "select",
    zoom: true,
    homeButton: true,
    focusCurrent: true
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