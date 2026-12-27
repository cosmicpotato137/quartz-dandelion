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
var graph_inline_default = 'var dl=Object.defineProperty;var ml=(e,t,r)=>t in e?dl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Lr=(e,t,r)=>ml(e,typeof t!="symbol"?t+"":t,r);var Ec=Object.hasOwnProperty;var Ma,ve,La,hl,Lt,Sa,Ba,ka,Nu,kr,Qn,Ia,Wu,Ou,Uu,pl,Pa={},Pr=[],vl=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Gr=Array.isArray;function xt(e,t){for(var r in t)e[r]=t[r];return e}function Hu(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Gu(e,t,r,o,a){var s={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++La,__i:-1,__u:0};return a==null&&ve.vnode!=null&&ve.vnode(s),s}function bn(e){return e.children}function Ir(e,t){this.props=e,this.context=t}function Fn(e,t){if(t==null)return e.__?Fn(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Fn(e):null}function gl(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],s=xt({},t);s.__v=t.__v+1,ve.vnode&&ve.vnode(s),Ua(e.__P,s,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??Fn(t),!!(32&t.__u),a),s.__v=t.__v,s.__.__k[s.__i]=s,Fl(o,s,a),t.__e=t.__=null,s.__e!=r&&Na(s)}}function Na(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Na(e)}function wa(e){(!e.__d&&(e.__d=!0)&&Lt.push(e)&&!Nr.__r++||Sa!=ve.debounceRendering)&&((Sa=ve.debounceRendering)||Ba)(Nr)}function Nr(){try{for(var e,t=1;Lt.length;)Lt.length>t&&Lt.sort(ka),e=Lt.shift(),t=Lt.length,gl(e)}finally{Lt.length=Nr.__r=0}}function Ga(e,t,r,o,a,s,l,c,d,h,v){var u,f,D,_,F,A,L,C=o&&o.__k||Pr,R=t.length;for(d=Dl(r,t,C,d,R),u=0;u<R;u++)(D=r.__k[u])!=null&&(f=D.__i!=-1&&C[D.__i]||Pa,D.__i=u,A=Ua(e,D,f,a,s,l,c,d,h,v),_=D.__e,D.ref&&f.ref!=D.ref&&(f.ref&&zu(f.ref,null,D),v.push(D.ref,D.__c||_,D)),F==null&&_!=null&&(F=_),(L=!!(4&D.__u))||f.__k===D.__k?(d=Oa(D,d,e,L),L&&f.__e&&(f.__e=null)):typeof D.type=="function"&&A!==void 0?d=A:_&&(d=_.nextSibling),D.__u&=-7);return r.__e=F,d}function Dl(e,t,r,o,a){var s,l,c,d,h,v=r.length,u=v,f=0;for(e.__k=new Array(a),s=0;s<a;s++)(l=t[s])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[s]=Gu(null,l,null,null,null):Gr(l)?l=e.__k[s]=Gu(bn,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[s]=Gu(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[s]=l,d=s+f,l.__=e,l.__b=e.__b+1,c=null,(h=l.__i=_l(l,r,d,u))!=-1&&(u--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(a>v?f--:a<v&&f++),typeof l.type!="function"&&(l.__u|=4)):h!=d&&(h==d-1?f--:h==d+1?f++:(h>d?f--:f++,l.__u|=4))):e.__k[s]=null;if(u)for(s=0;s<v;s++)(c=r[s])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=Fn(c)),za(c,c));return o}function Oa(e,t,r,o){var a,s;if(typeof e.type=="function"){for(a=e.__k,s=0;a&&s<a.length;s++)a[s]&&(a[s].__=e,t=Oa(a[s],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Fn(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function _l(e,t,r,o){var a,s,l,c=e.key,d=e.type,h=t[r],v=h!=null&&(2&h.__u)==0;if(h===null&&c==null||v&&c==h.key&&d==h.type)return r;if(o>(v?1:0)){for(a=r-1,s=r+1;a>=0||s<t.length;)if((h=t[l=a>=0?a--:s++])!=null&&(2&h.__u)==0&&c==h.key&&d==h.type)return l}return-1}function Ra(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||vl.test(t)?r:r+"px"}function Br(e,t,r,o,a){var s,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Ra(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Ra(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")s=t!=(t=t.replace(Ia,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+s]=r,r?o?r[Qn]=o[Qn]:(r[Qn]=Wu,e.addEventListener(t,s?Uu:Ou,s)):e.removeEventListener(t,s?Uu:Ou,s);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Ta(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[kr]==null)t[kr]=Wu++;else if(t[kr]<r[Qn])return;return r(ve.event?ve.event(t):t)}}}function Ua(e,t,r,o,a,s,l,c,d,h){var v,u,f,D,_,F,A,L,C,R,b,M,O,y,p,E,w=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),s=[c=t.__e=r.__e]),(v=ve.__b)&&v(t);e:if(typeof w=="function"){u=l.length;try{if(C=t.props,R=w.prototype&&w.prototype.render,b=(v=w.contextType)&&o[v.__c],M=v?b?b.props.value:v.__:o,r.__c?L=(f=t.__c=r.__c).__=f.__E:(R?t.__c=f=new w(C,M):(t.__c=f=new Ir(C,M),f.constructor=w,f.render=xl),b&&b.sub(f),f.state||(f.state={}),f.__n=o,D=f.__d=!0,f.__h=[],f._sb=[]),R&&f.__s==null&&(f.__s=f.state),R&&w.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=xt({},f.__s)),xt(f.__s,w.getDerivedStateFromProps(C,f.__s))),_=f.props,F=f.state,f.__v=t,D)R&&w.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),R&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(R&&w.getDerivedStateFromProps==null&&C!==_&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(C,M),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(C,f.__s,M)===!1){t.__v!=r.__v&&(f.props=C,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(G){G&&(G.__=t)}),Pr.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&l.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(C,f.__s,M),R&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(_,F,A)})}if(f.context=M,f.props=C,f.__P=e,f.__e=!1,O=ve.__r,y=0,R)f.state=f.__s,f.__d=!1,O&&O(t),v=f.render(f.props,f.state,f.context),Pr.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,O&&O(t),v=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++y<25);f.state=f.__s,f.getChildContext!=null&&(o=xt(xt({},o),f.getChildContext())),R&&!D&&f.getSnapshotBeforeUpdate!=null&&(A=f.getSnapshotBeforeUpdate(_,F)),p=v!=null&&v.type===bn&&v.key==null?Ha(v.props.children):v,c=Ga(e,Gr(p)?p:[p],t,r,o,a,s,l,c,d,h),f.base=t.__e,t.__u&=-161,f.__h.length&&l.push(f),L&&(f.__E=f.__=null)}catch(G){if(l.length=u,t.__v=null,d||s!=null){if(G.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;s!=null&&(s[s.indexOf(c)]=null),t.__e=c}else if(s!=null)for(E=s.length;E--;)Hu(s[E])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),G.then||Wa(t),ve.__e(G,t,r)}}else s==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=bl(r.__e,t,r,o,a,s,l,d,h);return(v=ve.diffed)&&v(t),128&t.__u?void 0:c}function Wa(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Wa))}function Fl(e,t,r){for(var o=0;o<r.length;o++)zu(r[o],r[++o],r[++o]);ve.__c&&ve.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(s){s.call(a)})}catch(s){ve.__e(s,a.__v)}})}function Ha(e){return typeof e!="object"||e==null||e.__b>0?e:Gr(e)?e.map(Ha):e.constructor!==void 0?null:xt({},e)}function bl(e,t,r,o,a,s,l,c,d){var h,v,u,f,D,_,F,A=r.props||Pa,L=t.props,C=t.type;if(C=="svg"?a="http://www.w3.org/2000/svg":C=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),s!=null){for(h=0;h<s.length;h++)if((D=s[h])&&"setAttribute"in D==!!C&&(C?D.localName==C:D.nodeType==3)){e=D,s[h]=null;break}}if(e==null){if(C==null)return document.createTextNode(L);e=document.createElementNS(a,C,L.is&&L),c&&(ve.__m&&ve.__m(t,s),c=!1),s=null}if(C==null)A===L||c&&e.data==L||(e.data=L);else{if(s=C=="textarea"&&L.defaultValue!=null?null:s&&Ma.call(e.childNodes),!c&&s!=null)for(A={},h=0;h<e.attributes.length;h++)A[(D=e.attributes[h]).name]=D.value;for(h in A)D=A[h],h=="dangerouslySetInnerHTML"?u=D:h=="children"||h in L||h=="value"&&"defaultValue"in L||h=="checked"&&"defaultChecked"in L||Br(e,h,null,D,a);for(h in L)D=L[h],h=="children"?f=D:h=="dangerouslySetInnerHTML"?v=D:h=="value"?_=D:h=="checked"?F=D:c&&typeof D!="function"||A[h]===D||Br(e,h,D,A[h],a);if(v)c||u&&(v.__html==u.__html||v.__html==e.innerHTML)||(e.innerHTML=v.__html),t.__k=[];else if(u&&(e.innerHTML=""),Ga(t.type=="template"?e.content:e,Gr(f)?f:[f],t,r,o,C=="foreignObject"?"http://www.w3.org/1999/xhtml":a,s,l,s?s[0]:r.__k&&Fn(r,0),c,d),s!=null)for(h=s.length;h--;)Hu(s[h]);c&&C!="textarea"||(h="value",C=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[h]||C=="progress"&&!_||C=="option"&&_!=A[h])&&Br(e,h,_,A[h],a),h="checked",F!=null&&F!=e[h]&&Br(e,h,F,A[h],a))}return e}function zu(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){ve.__e(a,r)}}function za(e,t,r){var o,a;if(ve.unmount&&ve.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||zu(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(s){ve.__e(s,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&za(o[a],t,r||typeof e.type!="function");r||Hu(e.__e),e.__c=e.__=e.__e=void 0}function xl(e,t,r){return this.constructor(e,r)}Ma=Pr.slice,ve={__e:function(e,t,r,o){for(var a,s,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((s=a.constructor)&&s.getDerivedStateFromError!=null&&(a.setState(s.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(c){e=c}throw e}},La=0,hl=function(e){return e!=null&&e.constructor===void 0},Ir.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=xt({},this.state),typeof e=="function"&&(e=e(xt({},r),this.props)),e&&xt(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),wa(this))},Ir.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),wa(this))},Ir.prototype.render=bn,Lt=[],Ba=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ka=function(e,t){return e.__v.__b-t.__v.__b},Nr.__r=0,Nu=Math.random().toString(8),kr="__d"+Nu,Qn="__a"+Nu,Ia=/(PointerCapture)$|Capture$/i,Wu=0,Ou=Ta(!1),Uu=Ta(!0),pl=0;function Bt(e){let t=Cl(Al(e,"index"),!0);return t.length===0?"/":t}function Xa(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Xu(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Or(e,t){let r=t??Xu(),o=e.startsWith("/")?e:"/"+e;return r+o}function El(e,t){return e===t||e.endsWith("/"+t)}function Al(e,t){return El(e,t)&&(e=e.slice(0,-t.length)),e}function Cl(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Ya(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function ja(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Ur(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Qt(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function Yu(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function j(e,t,r){return Math.min(r,Math.max(t,e))}function de(e,t,r){return e+(t-e)*r}function Re(e,t,r){let o=j((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Wr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Sl(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Ja=8;function wl(e,t,r,o=Ja){let a=t,s=r,l=-1,c=-1;for(let d=0;d<r;d++){let h=d*t*4;for(let v=0;v<t;v++)e[h+v*4+3]<=o||(v<a&&(a=v),v>l&&(l=v),d<s&&(s=d),c=d)}return l<0?null:{x:a,y:s,width:l-a+1,height:c-s+1}}var Rl=4096*4096;function ei(e,t,r=1){let o=j(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>Rl;)a/=2;return a}function Tl(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Va(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var Ml={disc:.9,diamond:1},Ll=.98;function Bl(e,t,r,o,a=Ja){let s=wl(e,t,r,a);if(!s)return null;let l=s.x+s.width/2,c=s.y+s.height/2,d=0,h=0;for(let v=s.y;v<s.y+s.height;v++){let u=v*t*4,f=Math.abs(v+.5-c)+.5;for(let D=s.x;D<s.x+s.width;D++){if(e[u+D*4+3]<=a)continue;h++;let _=Math.abs(D+.5-l)+.5,F=o==="diamond"?_+f:Math.hypot(_,f);F>d&&(d=F)}}return{bounds:s,cover:h/(s.width*s.height),reach:d}}function kl(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*Ml[e.shape]}var Hr=128;function ti(e,t,r){let o=Tl(e),a=o?o[0]/o[1]:1,s=a>=1?Hr:Math.max(1,Math.round(Hr*a)),l=a>=1?Math.max(1,Math.round(Hr/a)):Hr,c={x:0,y:0,width:s,height:l},d=Va(s,l,{willReadFrequently:!0}),h=Va(t,t);if(!d||!h)return null;try{d[1].drawImage(e,0,0,s,l)}catch{return null}let v=null;try{v=Bl(d[1].getImageData(0,0,s,l).data,s,l,r.shape)}catch{}let u,f,D;if(v&&v.cover<Ll&&v.reach>0)u=t/2*kl(r)/v.reach,f=v.bounds.x+v.bounds.width/2,D=v.bounds.y+v.bounds.height/2;else{let _=Sl(v?v.bounds:c);u=t/_.width,f=_.x+_.width/2,D=_.y+_.height/2}try{h[1].drawImage(e,t/2-f*u,t/2-D*u,s*u,l*u)}catch{return null}return h[0]}var Il={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function $a(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=Il[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var Ka=512;function qa(e){return String(Math.round(e*1e3)/1e3)}function Pl(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,s=e.slice(o,a),l=new Map;for(let f of s.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))l.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=$a(l.get("width")),d=$a(l.get("height"));if(c!==null&&d!==null)return e;let h=(l.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),v=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;v!==null?c!==null?d=c/v:d!==null?c=d*v:(c=v>=1?Ka:Ka*v,d=c/v):(c=c??300,d=d??150);let u=s.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${qa(c)}" height="${qa(d)}"`);return e.slice(0,o)+u+e.slice(a)}function Nl(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Gl(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Nl(e,r.type)){let o=Pl(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function Qa(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var Za=new Map;function ni(e){let t=Za.get(e);return t||(t=Gl(e).then(r=>Qa(r,!1),()=>Qa(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),Za.set(e,t)),t}function Ol(e,t,r){let o=e.map((v,u)=>u).sort((v,u)=>(t[u]??0)-(t[v]??0)),a=new Array(e.length).fill(0),s=new Array(e.length).fill(0),l=0,c=0,d=0,h=0;for(let v of o){let u=e[v]??0,f=t[v]??0;l>0&&l+u>r&&(c+=d,l=0,d=0),a[v]=l,s[v]=c,l+=u,d=Math.max(d,f),h=Math.max(h,l)}return{x:a,y:s,width:h,height:c+d}}var Ul=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Wl(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function ri(e,t,r){let o=[],a=[],s=0;for(let l of e){let c=a.length>0&&l.spaced?r+l.width:l.width;a.length>0&&s+c>t?(o.push(a),a=[l],s=l.width):(a.push(l),s+=c)}return a.length>0&&o.push(a),o}function Hl(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let l of e.split(/\\s+/)){if(l==="")continue;let c=[];if(r(l)<=t)c.push(l);else for(let d of l.match(Ul)??[l])r(d)<=t?c.push(d):c.push(...Wl(d));c.forEach((d,h)=>o.push({text:d,width:r(d),spaced:h===0}))}if(o.length===0)return[e];let a=r(" "),s=ri(o,t,a);if(s.length>1){let l=0,c=0;for(let v of o)l+=v.width,c=Math.max(c,v.width);let d=Math.max(c,l/s.length),h=t;for(let v=0;v<20&&h-d>.25;v++){let u=(d+h)/2,f=ri(o,u,a);f.length<=s.length?(s=f,h=u):d=u}}return s.map(l=>l.map((c,d)=>d>0&&c.spaced?" "+c.text:c.text).join(""))}var zr=4;function ui(e,t,r,o,a,s=2,l=0){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,s)*Math.max(o,1)),v=null;for(;;){let u=t*h;d.font=`${u}px ${r}`;let f=d.measureText("Mg"),D=f.fontBoundingBoxAscent||u*.8,_=f.fontBoundingBoxDescent||u*.25,F=Math.ceil(D+_),A=Math.min(F,Math.ceil(u*1.2)),L=y=>d.measureText(y).width;v??(v=e.map(y=>Hl(y,l*h,L)));let C=v.map(y=>y.map(p=>Math.ceil(L(p)))),R=C.map(y=>Math.max(0,...y)),b=v.map(y=>F+(y.length-1)*A),M=Ol(R.map(y=>y+2*zr),b.map(y=>y+2*zr),a);if((M.width>a||M.height>a)&&h>.25){h*=.75;continue}c.width=j(M.width,1,a),c.height=j(M.height,1,a),d.font=`${u}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let O=v.map((y,p)=>{let E=(M.x[p]??0)+zr,w=(M.y[p]??0)+zr,G=R[p]??0,$=b[p]??0;return y.forEach((S,k)=>{let q=Math.round((G-(C[p]?.[k]??G))/2);d.fillText(S,E+q,w+k*A+D)}),{u0:E/c.width,v0:w/c.height,u1:(E+G)/c.width,v1:(w+$)/c.height,w:G/h,h:$/h}});return{canvas:c,rects:O}}}var Xr={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:0,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},oi={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3,stopAfter:10,stopEnergy:.001};function ju(e){return(Math.pow(.01,1-j(e,0,1))-.01)/(1-.01)}function ai(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function ii(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function si(e,t){return j(Math.log2(e)+1-t,0,1)}function fi(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:s,nodeSize:l}=e,c=e.hideTags===!0,d=e.showTags&&!c,h=p=>c&&p!==o&&p.startsWith("tags/"),v=[],u=new Set,f=new Set,D=new Set([...t.keys()].filter(p=>!h(p)));function _(p,E){let w=p+`\n`+E;p===E||u.has(w)||(u.add(w),v.push({source:p,target:E}))}t.forEach((p,E)=>{if(D.has(E)){for(let w of p.links??[]){let G=Bt(w);D.has(G)&&_(E,G)}if(d)for(let w of p.tags??[]){if(s.includes(w))continue;let G=Bt("tags/"+w);f.add(G),_(E,G)}}});let F=new Map;for(let p in r){let E=Bt(p);if(D.has(E))for(let w of r[p]??[])!w||typeof w.url!="string"||(F.has(w.url)||F.set(w.url,w.text||w.url),_(E,w.url))}let A=new Map;for(let p of v)A.set(p.source,(A.get(p.source)??0)+1),A.set(p.target,(A.get(p.target)??0)+1);let L=new Set;if(a>=0){let p=[o],E=new Set([o]);for(let w=0;w<=a&&p.length>0;w++){let G=[];for(let $ of p){L.add($);for(let S of v)S.source===$&&!E.has(S.target)&&(E.add(S.target),G.push(S.target)),S.target===$&&!E.has(S.source)&&(E.add(S.source),G.push(S.source))}p=G}}else D.forEach(p=>L.add(p)),f.forEach(p=>L.add(p)),F.forEach((p,E)=>L.add(E));let C=e.linkImages??{},R=e.imageSize??1,b=p=>{let E=Object.prototype.hasOwnProperty.call(C,p)?C[p]:void 0;return typeof E=="string"&&E!==""?E:void 0},M=[],O=new Map;L.forEach(p=>{let E=F.has(p),w=!E&&p.startsWith("tags/"),G=E?F.get(p)??p:w?"#"+p.substring(5):t.get(p)?.title||p,$=b(p),S=ii(A.get(p)??0,l),k={id:p,text:G,external:E,tag:w,radius:$?S*R:S};$&&(k.image=$),M.push(k),O.set(p,k)});let y=[];for(let p of v){let E=O.get(p.source),w=O.get(p.target);E&&w&&y.push({source:E,target:w})}return{nodes:M,links:y,linkKeys:u}}function di(e,t,r,o){return e*(1-t*Math.max(r,o))}function zl(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function li(e,t,r){let o=e.map(s=>t.size===0||t.has(s.source.id)===t.has(s.target.id)),a=new Map;return e.forEach((s,l)=>{o[l]&&(a.set(s.source.id,(a.get(s.source.id)??0)+1),a.set(s.target.id,(a.get(s.target.id)??0)+1))}),e.map((s,l)=>o[l]?r/Math.min(a.get(s.source.id)??1,a.get(s.target.id)??1):0)}function ci(e){let t=[],r=null,o=Math.random,a=[];function s(){a=(r??[t]).map(c=>{let d=e();return d.initialize?.(c,o),d})}let l=(c=>{for(let d of a)d(c)});return l.initialize=(c,d)=>{t=c,d&&(o=d),s()},l.setGroups=c=>{r=c,s()},l}function Xl(e){let t=[],r=new Set,o=null,a=(s=>{let l=e*s;for(let c of t){let d=o!==null&&r.has(c.id)?o:null;c.vx=(c.vx??0)+((d?d[0]:0)-(c.x??0))*l,c.vy=(c.vy??0)+((d?d[1]:0)-(c.y??0))*l}});return a.initialize=s=>{t=s},a.setFocus=(s,l)=>{r=s,o=s.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function Zn(e,t,r){return e>t?r>0?1-Re(t,t+r,e):0:1}function Yl(){let e=[],t=new Set,r=1,o=1,a=(s=>{if(!(r===1&&o===1))for(let l of e){let c=t.has(l.id)?r:o;l.vx=(l.vx??0)*c,l.vy=(l.vy??0)*c}});return a.initialize=s=>{e=s},a.setFactors=(s,l,c)=>{t=s,r=j(l,0,1),o=j(c,0,1)},a}function mi(e,t,r,o){let a=[],s=(l=>{if(t())for(let c of a){let[d,h]=r(c);d!==0&&(c.vx=(c.vx??0)+d*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return s.initialize=l=>{a=l},s.outside=(l=0)=>{if(!t())return!1;for(let c of a){let[d,h]=r(c);if(o(d,h,l))return!0}return!1},s}function jl(e=.25){let t=new Set,r=null,o=[0,0],s=mi(e,()=>r!==null,l=>{if(o[0]=0,o[1]=0,!r||l.fx!=null||!t.has(l.id))return o;let c=l.x??0,d=l.y??0;return o[0]=j(c,r[0],r[2])-c,o[1]=j(d,r[1],r[3])-d,o},(l,c,d)=>Math.abs(l)>d||Math.abs(c)>d);return s.setBounds=(l,c)=>{t=l,r=l.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},s}function Vl(){let e=new Set,t=(r=>{e.forEach(o=>{o.vx=0,o.vy=0})});return t.setStill=r=>{e=r},t}function $l(e,t,r){let a=r*r,s=[],l=null,c=Math.random,d=null,h=0,v=()=>(c()-.5)*1e-6;function u(_){let F=0;if(_.length){let A=0,L=0,C=0;for(let R=0;R<4;R++){let b=_[R],M=b?Math.abs(b.value):0;b&&M&&(F+=b.value,A+=M,L+=M*b.x,C+=M*b.y)}_.x=L/A,_.y=C/A}else{let A=_;_.x=_.data.x??0,_.y=_.data.y??0;do F+=t;while(A=A.next)}_.value=F}function f(_,F,A,L){if(!_.value||!d)return!0;let C=_.x-(d.x??0),R=_.y-(d.y??0),b=L-F,M=C*C+R*R;if(b*b/.81<M)return C===0&&(C=v(),M+=C*C),R===0&&(R=v(),M+=R*R),M<a&&(M=Math.sqrt(a*M)),d.vx=(d.vx??0)+C*_.value*h/M,d.vy=(d.vy??0)+R*_.value*h/M,!0;if(_.length)return!1;C===0&&(C=v(),M+=C*C),R===0&&(R=v(),M+=R*R),M<a&&(M=Math.sqrt(a*M));let O=_;do{let y=t*h/M;d.vx=(d.vx??0)+C*y,d.vy=(d.vy??0)+R*y}while(O=O.next);return!1}let D=(_=>{if(l){h=_;for(let F of s)d=F,l.visit(f);d=null}});return D.initialize=(_,F)=>{F&&(c=F)},D.setNodes=(_,F)=>{s=F.length>0?_:[],l=F.length>0?e.quadtree(F,A=>A.x??0,A=>A.y??0).visitAfter(u):null},D}function hi(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),s=Math.max(t.shown,a),l=f=>Math.max(1,Math.floor(t.fits(f))||0);if(l(s)>=e){let f=a,D=s;if(l(f)>=e)return[{radius:f,count:e}];for(let _=0;_<30;_++){let F=(f+D)/2;l(F)>=e?D=F:f=F}return[{radius:D,count:e}]}let c=f=>{let D=t.next?t.next(f):NaN;return Math.max(f+o,Number.isFinite(D)?D:0)},d=[s];for(;;){let f=d[d.length-1];if(c(a)>f)break;let D=a,_=f;for(let F=0;F<30;F++){let A=(D+_)/2;c(A)<=f?D=A:_=A}d.push(D)}let h=[],v=e;for(let f=d.length-1;f>=0&&v>0;f--){let D=Math.min(v,l(d[f]));h.push({radius:d[f],count:D}),v-=D}let u=Math.max(s+o,t.hidden||0);for(;v>0;){let f=Math.min(v,Math.max(1,Math.floor(2*Math.PI*u/o)));h.push({radius:u,count:f}),v-=f,u+=o}return h}function pi(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let s=e.x??0,l=e.y??0,c=t.map(_=>({id:_.id,theta:Math.atan2((_.y??0)-l,(_.x??0)-s)})).sort((_,F)=>_.theta-F.theta),d=r.filter(_=>_>0),h=d.reduce((_,F)=>_+F,0),v=[];d.forEach((_,F)=>{for(let A=0;A<_;A++)v.push({at:(A+(F+.5)/d.length)/_,ring:F})});for(let _=h;_<a;_++)v.push({at:(_-h+.5)/Math.max(a-h,1),ring:d.length-1});v.sort((_,F)=>_.at-F.at);let u=0,f=0;c.forEach((_,F)=>{let A=2*Math.PI*v[F].at;u+=Math.cos(_.theta-A),f+=Math.sin(_.theta-A)});let D=Math.hypot(u,f)>1e-9?Math.atan2(f,u):0;return c.forEach((_,F)=>{o.set(_.id,{angle:D+2*Math.PI*v[F].at,ring:Math.max(v[F].ring,0)})}),o}function Kl(e=.1){let t=null,r=null,o=[],a=[0,0],l=mi(e,()=>t!==null&&r!==null,c=>{a[0]=0,a[1]=0;let d=t&&r&&c.fx==null?r.get(c.id):void 0;if(!d||!t)return a;let h=o[d.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*h-(c.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*h-(c.y??0),a},(c,d,h)=>Math.hypot(c,d)>h);return l.setRing=(c,d,h)=>{let v=c&&d&&d.size>0&&h.length>0&&h.every(u=>Number.isFinite(u)&&u>=0);t=v?c:null,r=v?d:null,o=v?h:[]},l}function Vu(e,t,r){let o=li(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((R,b)=>o[b]),s=ci(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=Xl(r.centreStrength),c=new Set,d=ci(()=>e.forceCollide(R=>Math.max(60,R.radius)).strength(.5)),h=$l(e,r.chargeStrength,30),v=Yl(),u=Kl(),f=jl(),D=new Set,_=Vl(),F=new Set,A=new Set,L=e.forceSimulation(t.nodes).force("charge",s).force("stillCharge",h).force("centre",l).force("link",a).force("collide",d).force("settle",v).force("ring",u).force("bounds",f).force("hold",_);function C(){let R=new Set;if(A.size>0)for(let y of t.nodes)A.has(y.id)&&!c.has(y.id)&&y.fx==null&&R.add(y);let b=R.size>0?t.nodes.filter(y=>!R.has(y)):t.nodes,M=zl(b,F);s.setGroups(M),d.setGroups(M);let O=F.size>0?b.filter(y=>!F.has(y.id)):b;h.setNodes(O,[...R]),_.setStill(R),o=li(t.links,F,r.linkStrength),R.size>0&&t.links.forEach((y,p)=>{R.has(y.source)&&R.has(y.target)&&(o[p]=0)}),a.strength((y,p)=>o[p])}return L.isolate=(R,b=!0)=>{c=R,l.setFocus(c,null),v.setFactors(c,1,1);let M=b?R:new Set;A.size===0&&M.size===F.size&&[...M].every(O=>F.has(O))||(F=M,C())},L.freeze=R=>{let b=R??new Set;b.size===0&&A.size===0||(A=b,C())},L.focusCentre=R=>{l.setFocus(c,R)},L.settle=(R,b)=>{v.setFactors(c,R,b)},L.focusBounds=(R,b=D)=>{f.setBounds(b,R)},L.focusOutOfBounds=(R=0)=>f.outside(R),L.focusRing=(R,b,M)=>{u.setRing(R,b,M)},L.focusOffRing=(R=0)=>u.outside(R),L}function xn(e){return Math.min(e.margin,e.width/2,e.height/2)}function Di(e,t,r){let o=xn(e);return[j(t,o,e.width-o),j(r,o,e.height-o)]}function _i(e,t,r){let o=xn(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function Fi(e,t){return Math.max(e==="focus"?.05:1,t)}function bi(e){return Fi(e.mode,e.magnification)}var $u={m:1,a:0};function xi(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:($u.m=Fi(e.mode,t.magnification),$u.a=Math.min(1,t.amount),$u)}function Yr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function vi(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function gi(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function ql(e,t){return e*t/((e-1)*t+1)}function Ql(e,t,r){let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function yn(e,t,r,o={x:0,y:0,scale:1}){let a=bi(e),s=xi(e),l=t-e.cx,c=r-e.cy,d=Math.hypot(l,c);if(d<1e-9){let _=F=>F<1?1/F:F;return o.x=e.cx,o.y=e.cy,o.scale=s?de(_(a),_(s.m),s.a):_(a),o}let h=l/d,v=c/d,u=_i(e,h,v),f=d/u,D;if(e.mode==="focus"){if(D=Yr(a,f),o.scale=gi(a,f,D),s){let _=Yr(s.m,f);D=de(D,_,s.a),o.scale=de(o.scale,gi(s.m,f,_),s.a)}}else D=ql(a,f),o.scale=Ql(a,f,D);return o.x=e.cx+h*D*u,o.y=e.cy+v*D*u,o}function Jn(e,t,r){let o=bi(e),a=t-e.cx,s=r-e.cy,l=Math.hypot(a,s);if(l<1e-9)return[e.cx,e.cy];let c=a/l,d=s/l,h=_i(e,c,d),v,u=xi(e);if(u){let f=l/h,D=0,_=f>1?vi(Math.max(o,u.m),f):1;for(let F=0;F<50;F++){let A=(D+_)/2;de(Yr(o,A),Yr(u.m,A),u.a)<f?D=A:_=A}v=(D+_)/2}else if(e.mode==="focus")v=vi(o,l/h);else{let f=o>1?o/(o-1)*.999999999:1/0,D=Math.min(l/h,f);v=D/(o-(o-1)*D)}return[e.cx+c*v*h,e.cy+d*v*h]}function er(e,t){return!(e>1+1e-9)||!(t>0)?1:j((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function yi(e,t){let r=xn(e),o=j(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function Ku(e){return 2/3*e}function Ei(e,t){return t>0?Re(Ku(t),t,e):1}function jr(e,t,r,o,a,s){let l=Math.max(r-e,0,e-a),c=Math.max(o-t,0,t-s);return Math.hypot(l,c)}function qu(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Zl=.7;function Ai(e,t){return t>0?1-Re(Zl*t,t,e):1}function Ci(e){return Math.min(16,.25*e)}function Qu(e,t,r,o=1){if(!(r>0)||!(o>0))return e;let a=j(t/r,-1,1);return e*t>=0?o>1?e*(1+(o-1)*a*a):e:e*Math.max(0,1-o*a*a)}var En=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Si=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${En}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,wi=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Ri=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Ti(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Mi}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var yt=2048,Mi=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${yt}, i / ${yt}), 0);\n}`,Li=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${En}\n${Mi}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Bi=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,ki=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${En}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Ii=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Pi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${En}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Ni=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Gi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${En}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Oi=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Ui=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${En}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Wi=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var kt=class{constructor(t,r=64){Lr(this,"stride",t);Lr(this,"data");Lr(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},tr=13,Ju=4,eo=8,to=9,no=14,ro=9,ji=0,uo=1,He=.001,Jl=.8,ec=5,tc=10,nc=.15,rc=[0,0,0,.25];function uc(e){return Yu(e.light)>Yu(e.dark)?[...e.light,1]:rc}var oo=24;function Vi(e,t,r=0){if(e.count===0)return null;let o=e.data,a=1/0,s=1/0,l=-1/0,c=-1/0;for(let d=0;d<e.count*tr;d+=tr){let h=Math.max(o[d+5],o[d+6],r)+t;a=Math.min(a,Math.min(o[d+1],o[d+3])-h),l=Math.max(l,Math.max(o[d+1],o[d+3])+h),s=Math.min(s,Math.min(o[d+2],o[d+4])-h),c=Math.max(c,Math.max(o[d+2],o[d+4])+h)}return[a,s,l,c]}var oc=0,Hi=1,zi=2,ac=3;function Zu(){return{glow:0,field:new kt(tr),cells:new kt(Ju),lines:new kt(eo),arrows:new kt(to),nodes:new kt(no)}}function ao(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Zu(),Zu(),Zu()],labels:new kt(ro)}}function Zt(e){return Math.sqrt(Math.min(e,2))}var ic={hideScale:0,labelRadius:0};function sc(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function $i(e,t,r,o=ic){let a=Zt(t.k);for(let s of e){let l=s.screen;yn(r,(s.sim.x??0)*t.k+t.x,(s.sim.y??0)*t.k+t.y,l),l.visibility=Ei(l.scale,o.hideScale),l.scale*=a,l.labelRange=Ai(Math.hypot(l.x-r.cx,l.y-r.cy),o.labelRadius);let c=s.reveal??1;c<1&&(l.visibility*=Re(0,1,c),s.revealPop&&(l.scale*=sc(c)))}}function io(e){return e<=1?e:Math.sqrt(e)}function Ki(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let s of e){if(s.screen.visibility<=He)continue;let l=Math.hypot(s.screen.x-t,s.screen.y-r)-It(s);l>=o||a.set(s.sim.id,1-Re(0,o,l))}return a}function so(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function qi(e,t,r){let o=!1,a=s=>{let l=s.active?1:0,c=Jt(s.highlight??0,l,r);s.highlight=c,c!==l&&(o=!0)};for(let s of e)a(s);for(let s of t)a(s);return o}function Jt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function An(e){return e.highlight===void 0?e.active?1:0:Re(0,1,e.highlight)}function lc(e,t){let r=1-j(t,0,1);return e?[0,r,1]:[r<1-He?1:0,r,0]}function It(e){return e.sim.radius*e.screen.scale}function lo(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<It(e)+4}function Qi(e,t,r,o=()=>!0){let a=null,s=1/0;for(let l of e){if(!o(l)||!lo(l,t,r))continue;let c=Math.hypot(t-l.screen.x,r-l.screen.y);c<s&&(a=l,s=c)}return a}function co(e,t,r,o=null){return o&&lo(o,t,r)?o:Qi(e,t,r)}function cc(e,t,r,o,a,s){let l=a-r,c=s-o,d=l*l+c*c,h=d>0?j(((e-r)*l+(t-o)*c)/d,0,1):0;return Math.hypot(e-(r+h*l),t-(o+h*c))}function fc(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let s=a.source.screen,l=a.target.screen;s.visibility<.5&&l.visibility<.5||(o=Math.min(o,cc(t,r,s.x,s.y,l.x,l.y)))}return o}function Zi(e,t,r,o,a,s){return!a||!(s>0)||lo(a,r,o)||!(fc(t,r,o)<=s)?co(e,r,o,a):Qi(e,r,o,l=>l.active&&l!==a)??a}function Ji(e,t=ao()){let{nodes:r,links:o,hoveredId:a,options:s,palette:l}=e,c=j(e.hoverAmount??(a!==null?1:0),0,1),d=b=>t.layers[b.active?zi:Hi],h=(b,M)=>{let O=lc(b.active,An(b));for(let y=0;y<ac;y++){let p=O[y];p>He&&M(t.layers[y],p)}};t.labelColor=l.dark;let v=e.labelClip;t.labelClip=v&&v.radius>0?[v.x,v.y,v.radius]:[0,0,0];for(let b of t.layers)b.field.reset(),b.cells.reset(),b.lines.reset(),b.arrows.reset(),b.nodes.reset();t.labels.reset();let u=Jl*c,f=b=>s.focusOnHover?u*(1-An(b)):0,D=Ur(l.lightgray,l.light,u),_=Ur(l.gray,l.light,u),F=(b,M,O)=>Qt(b,M,D,l.gray,An(O)),A=(b,M,O)=>Qt(b,M,_,l.gray,An(O));if(s.organic){let b=s.organicStyle==="cells"?"cells":"goo";t.membrane={style:b,blend:ec*s.organicBlend,edgeWidth:Math.max(s.linkThickness,.5)/2,wall:uc(l)},t.lineHalfWidth=0,t.layers[oc].glow=0,t.layers[Hi].glow=s.organicGlow,t.layers[zi].glow=0;let M=b==="cells",O=M?Math.max(0,s.cellSize??tc):0,y=Ur(l.lightgray,l.gray,.3);for(let p of r){let E=p.screen.visibility;if(E<=He)continue;let w=f(p),G=It(p)+O;h(p,($,S)=>{let k=$.field.alloc(),q=$.field.data;if(q[k]=0,q[k+1]=p.screen.x,q[k+2]=p.screen.y,q[k+3]=p.screen.x,q[k+4]=p.screen.y,q[k+5]=G,q[k+6]=G,q[k+10]=E,q[k+11]=E,q[k+12]=S,!M){Qt(q,k+7,p.stroke,l.light,w);return}Qt(q,k+7,D,y,An(p));for(let Ce=0;Ce<3;Ce++){let et=de(p.stroke[Ce],l.light[Ce],w);q[k+7+Ce]=de(q[k+7+Ce],et,nc)}let ue=$.cells.alloc(),De=$.cells.data;De[ue]=p.screen.x,De[ue+1]=p.screen.y,De[ue+2]=G*E,De[ue+3]=0})}for(let p of o){if(!p.drawLine)continue;let E=p.source,w=p.target;E.screen.visibility<=He&&w.screen.visibility<=He||h(p,({field:G},$)=>{let S=G.alloc(),k=G.data;k[S]=1,k[S+1]=E.screen.x,k[S+2]=E.screen.y,k[S+3]=w.screen.x,k[S+4]=w.screen.y,k[S+5]=It(E)*.55,k[S+6]=It(w)*.55,F(k,S+7,p),k[S+10]=E.screen.visibility,k[S+11]=w.screen.visibility,k[S+12]=$})}}else if(t.membrane=null,t.lineHalfWidth=s.linkThickness/2,s.linkThickness>0)for(let b of o){if(!b.drawLine)continue;let M=Math.min(b.source.screen.visibility,b.target.screen.visibility);if(M<=He)continue;let O=d(b).lines,y=O.alloc(),p=O.data;p[y]=b.source.screen.x,p[y+1]=b.source.screen.y,p[y+2]=b.target.screen.x,p[y+3]=b.target.screen.y,F(p,y+4,b),p[y+7]=M}if(s.arrows){let b=2*Math.sqrt(s.linkThickness);for(let M of o){let O=M.source.screen,y=M.target.screen,p=Math.min(O.visibility,y.visibility);if(p<=He)continue;let E=y.x-O.x,w=y.y-O.y,G=Math.hypot(E,w),$=It(M.target)+1;if(!(G>$+4*b))continue;let S=E/G,k=w/G,q=d(M).arrows,ue=q.alloc(),De=q.data;De[ue]=y.x-S*$,De[ue+1]=y.y-k*$,De[ue+2]=S,De[ue+3]=k,De[ue+4]=b,A(De,ue+5,M),De[ue+8]=p}}let L=a===null?void 0:r.find(b=>b.sim.id===a);for(let b of r)b!==L&&Xi(d(b).nodes,b,f(b),l.light);L&&Xi(d(L).nodes,L,f(L),l.light);let C=j(e.labelOpacity??1,0,1);if(C<=He&&!r.some(b=>(b.labelPin??0)>He))return t;let R=e.fadeHiddenLabels===!0;for(let b of r)b!==L&&Yi(t,b,s,c,C,e.bounds,R);return L&&Yi(t,L,s,c,C,e.bounds,R),t}function Xi(e,t,r,o){let a=t.screen.visibility;if(a<=He)return;let s=It(t),l=e.alloc(),c=e.data;c[l]=t.screen.x,c[l+1]=t.screen.y,c[l+2]=s,c[l+3]=t.shape,Qt(c,l+4,t.fill,o,r),Qt(c,l+7,t.stroke,o,r),c[l+10]=s*t.strokeFactor,c[l+11]=a,c[l+12]=r,c[l+13]=es(t)?t.imageLayer:-1}function es(e){return e.imageLayer!=null&&e.imageLayer>=0}function Yi(e,t,r,o,a,s,l=!1){if(es(t))return;let c=An(t),d=j(t.labelPin??0,0,1)*(1-o*(1-c)),h=io(t.screen.scale),v=c<1&&o<1?si(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,u=Math.max(t.screen.labelRange*a*de(v,l?t.screen.visibility:1,c),d*t.screen.visibility);if(u<=He)return;let f=Math.max(c,d),D=f>0?de(h,Math.max(h,1),f):h;dc(e,t,D,u,s,d>He)}function dc(e,t,r,o,a,s=!1){let l=t.label;if(!l||l.w<=0)return;let c=l.w*r,d=l.h*r,h=It(t),v=t.screen.x-c/2,u=t.screen.y+h+5*r;if(a){if(!s&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>a.width||t.screen.y-h>a.height))return;let L=a.padding;v=j(v,L,Math.max(L,a.width-L-c)),u+d>a.height-L&&(u=t.screen.y-h-5*r-d),u=Math.max(u,L)}let[f,D,_]=e.labelClip;if(!s&&_>0&&jr(f,D,v,u,v+c,u+d)>=_)return;let F=e.labels.alloc(),A=e.labels.data;A[F]=v,A[F+1]=u,A[F+2]=c,A[F+3]=d,A[F+4]=l.u0,A[F+5]=l.v0,A[F+6]=l.u1,A[F+7]=l.v1,A[F+8]=s?-o:o}var os=2,hc=1,pc=new Uint32Array(4),vc=new Float32Array([1]),ts=5,ns=["u_size"];function gc(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[s,l]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(s);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,l),e.compileShader(c),e.attachShader(o,c),a.push(c)}return e.linkProgram(o),{program:o,shaders:a}}function Dc(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function _c(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function rs(e,t,r,o){let a=[];function s(O){let y=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,y),e.bufferData(e.ARRAY_BUFFER,new Float32Array(O),e.STATIC_DRAW),a.push(y),y}let l=s([-1,-1,1,-1,-1,1,1,1]),c=s([0,0,1,0,0,1,1,1]),d=s([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function v(O,y,p){let{program:E,shaders:w}=gc(e,O,y),G={program:E,vao:e.createVertexArray(),u:{},names:p,shaders:w};return h.push(G),G}function u(O,y){e.bindVertexArray(O),e.bindBuffer(e.ARRAY_BUFFER,y),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(O,y,p,E,w,G){let $=v(O,y,[...ns,...G]);u($.vao,p);let S=e.createBuffer();a.push(S),e.bindBuffer(e.ARRAY_BUFFER,S);for(let[k,q,ue]of w)e.enableVertexAttribArray(k),e.vertexAttribPointer(k,q,e.FLOAT,!1,E*4,ue*4),e.vertexAttribDivisor(k,1);return e.bindVertexArray(null),{...$,instances:S}}let D=f(ki,Ii,l,eo,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),_=f(Pi,Ni,d,to,[[1,4,0],[2,1,4],[3,4,5]],[]),F=f(Gi,Oi,l,no,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),A=f(Ui,Wi,c,ro,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),L=e.createTexture();e.bindTexture(e.TEXTURE_2D,L),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let C=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,C),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function R(O,y=e.NEAREST){let p=e.createTexture();return e.bindTexture(e.TEXTURE_2D,p),e.texStorage2D(e.TEXTURE_2D,1,O,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),p}function b(){let O=[R(e.R32UI),R(e.R32UI)],y=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,y),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let p=!0,E=O.map(G=>{let $=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,$),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,G,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,y),p&&(p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),$});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!p){for(let G of E)e.deleteFramebuffer(G);for(let G of O)e.deleteTexture(G);return e.deleteRenderbuffer(y),null}let w=v(Li,Bi,[...ns,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return u(w.vao,l),e.bindVertexArray(null),{pass:w,ids:O,fbos:E,depth:y,data:[]}}let M=null;if(o&&e.getExtension("EXT_color_buffer_float")){let O=R(e.RGBA16F,e.LINEAR),y=R(e.R16F,e.LINEAR),p=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,p),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,O,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,y,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let E=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),E){let w=f(Si,wi,l,tr,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),G=o==="cells"?b():null,$=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];G&&$.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let S=v(Ri,Ti(!!G),$);M={field:w,fbo:p,texture:O,opacity:y,composite:S,cells:G}}else e.deleteFramebuffer(p),e.deleteTexture(O),e.deleteTexture(y)}return{buffers:a,programs:h,unchecked:!0,membrane:M,line:D,arrow:_,node:F,label:A,atlas:L,images:C}}function us(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let s of a.shaders)e.deleteShader(s)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function as(e,t,r,o,a){let s=Math.max(1,Math.round(t*o)),l=Math.max(1,Math.round(r*o)),c=Math.min(o,hc),d=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=s,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let v=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!v)return null;let u=v,f=u.getExtension("KHR_parallel_shader_compile"),D=rs(u,d,h,a),_=null,F=0,A=[],L=[],C=!1;function R(){!D||!_||(u.bindTexture(u.TEXTURE_2D,D.atlas),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,_),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.generateMipmap(u.TEXTURE_2D),b(u.TEXTURE_2D))}function b(S){u.texParameteri(S,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(S,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(S,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(S,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE)}let M=1;function O(){let S=D;if(!S||F===0||A.length===0)return;L.length!==A.length&&(u.deleteTexture(S.images),S.images=u.createTexture(),u.bindTexture(u.TEXTURE_2D_ARRAY,S.images),M=Math.floor(Math.log2(F))+1,u.texStorage3D(u.TEXTURE_2D_ARRAY,M,u.RGBA8,F,F,A.length),b(u.TEXTURE_2D_ARRAY),L=A.map(()=>null)),u.bindTexture(u.TEXTURE_2D_ARRAY,S.images),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let k=!1;A.forEach((q,ue)=>{!q||q===L[ue]||(u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,ue,F,F,1,u.RGBA,u.UNSIGNED_BYTE,q),L[ue]=q,k=!0)}),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),k&&u.generateMipmap(u.TEXTURE_2D_ARRAY)}function y(S){S.preventDefault(),D=null}function p(){if(!C)try{D=rs(u,d,h,a),L=[],R(),O(),$.onRestored?.()}catch(S){console.error("[Graph] Could not restore WebGL:",S)}}e.addEventListener("webglcontextlost",y),e.addEventListener("webglcontextrestored",p);function E(S,k){u.bindBuffer(u.ARRAY_BUFFER,S.instances),u.bufferData(u.ARRAY_BUFFER,k.view(),u.DYNAMIC_DRAW)}function w(S){u.useProgram(S.program),u.uniform2f(S.u.u_size??null,t,r)}function G(S,k,q){if(!S.every(Number.isFinite))return[0,0,k,q];let ue=k/t,De=q/r,Ce=Math.max(0,Math.floor(S[0]*ue)-1),et=Math.min(k,Math.ceil(S[2]*ue)+1),en=Math.max(0,Math.floor(S[1]*De)-1),Et=Math.min(q,Math.ceil(S[3]*De)+1);return et<=Ce||Et<=en?null:[Ce,q-Et,et-Ce,Et-en]}let $={get organicSupported(){return!!D?.membrane},maxTextureSize:Math.min(4096,u.getParameter(u.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,u.getParameter(u.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(S){_=S,R()},setImages(S,k){S!==F&&(L=[]),F=S,A=k.slice(),O()},ready(){if(C||!D||u.isContextLost()||!D.unchecked)return!0;if(!Dc(u,f,D.programs))return!1;D.unchecked=!1;try{_c(u,D.programs)}catch(S){throw us(u,D),D=null,S}return!0},render(S){if(C||!D||u.isContextLost()||!$.ready())return;let k=D,q=1/o;u.viewport(0,0,s,l),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND);let ue=S.membrane,De=Math.max(ue?.blend??0,.001);function Ce(Q,_e,te){let ze=Math.max(1,Math.ceil(te.count/yt)),ae=Q.data[_e];(!ae||ae.rows<ze)&&(ae&&u.deleteTexture(ae.texture),ae={texture:u.createTexture(),rows:Math.max(ze,2*(ae?.rows??0))},Q.data[_e]=ae,u.bindTexture(u.TEXTURE_2D,ae.texture),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,yt,ae.rows,0,u.RGBA,u.FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST)),u.bindTexture(u.TEXTURE_2D,ae.texture);let Fe=Math.floor(te.count/yt),Xe=te.count-Fe*yt;if(Fe>0&&u.texSubImage2D(u.TEXTURE_2D,0,0,0,yt,Fe,u.RGBA,u.FLOAT,te.data,0),Xe>0){let Ye=Fe*yt*Ju;u.texSubImage2D(u.TEXTURE_2D,0,0,Fe,Xe,1,u.RGBA,u.FLOAT,te.data,Ye)}return ae.texture}function et(Q,_e,te){let ze=Ce(Q,te,_e.cells),ae=Q.pass;u.disable(u.BLEND),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),w(ae),u.uniform1i(ae.u.u_cells??null,2),u.uniform1i(ae.u.u_first??null,3),u.uniform1f(ae.u.u_reach??null,oo),u.uniform1f(ae.u.u_depthScale??null,.5/(t+r)**2),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,ze),u.bindVertexArray(ae.vao);for(let Fe of[0,1])u.bindFramebuffer(u.FRAMEBUFFER,Q.fbos[Fe]),u.clearBufferuiv(u.COLOR,0,pc),u.clearBufferfv(u.DEPTH,0,vc),_e.cells.count!==0&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,Q.ids[Fe===0?1:0]),u.uniform1f(ae.u.u_skipFirst??null,Fe),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,_e.cells.count));return u.disable(u.DEPTH_TEST),u.enable(u.BLEND),ze}function en(Q,_e,te){if(!ue)return;let ze=7*De+2,ae=Vi(_e.field,ze,ue.edgeWidth),Fe=ae&&G(ae,s,l),Xe=ae&&G(ae,d,h);if(!Fe||!Xe)return;u.enable(u.SCISSOR_TEST),u.viewport(0,0,d,h),u.scissor(Xe[0],Xe[1],Xe[2],Xe[3]),u.bindFramebuffer(u.FRAMEBUFFER,Q.fbo),u.clear(u.COLOR_BUFFER_BIT);let Ye=Q.field;E(Ye,_e.field),w(Ye),u.uniform1f(Ye.u.u_pad??null,ze),u.uniform1f(Ye.u.u_blend??null,De),u.uniform1f(Ye.u.u_edge??null,ue.edgeWidth),u.blendFunc(u.ONE,u.ONE),u.bindVertexArray(Ye.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,_e.field.count);let At=Q.cells,tn=At?et(At,_e,te):null;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,s,l),u.scissor(Fe[0],Fe[1],Fe[2],Fe[3]),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);let fe=Q.composite;u.useProgram(fe.program),u.uniform2f(fe.u.u_canvas??null,s,l),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,Q.texture),u.uniform1i(fe.u.u_field??null,0),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,Q.opacity),u.uniform1i(fe.u.u_opacity??null,1),u.uniform1f(fe.u.u_blend??null,De),u.uniform1f(fe.u.u_dpr??null,o),u.uniform1f(fe.u.u_glow??null,_e.glow),At&&tn&&(u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,tn),u.uniform1i(fe.u.u_cells??null,2),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,At.ids[0]),u.uniform1i(fe.u.u_first??null,3),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,At.ids[1]),u.uniform1i(fe.u.u_second??null,4),u.uniform2f(fe.u.u_size??null,t,r),u.uniform1f(fe.u.u_wall??null,ue.edgeWidth),u.uniform4f(fe.u.u_wallTint??null,...ue.wall),u.uniform1f(fe.u.u_reach??null,oo)),u.bindVertexArray(fe.vao),u.drawArrays(u.TRIANGLES,0,3),u.disable(u.SCISSOR_TEST)}function Et(Q,_e){if(Q.field.count>0&&k.membrane&&en(k.membrane,Q,_e),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),Q.lines.count>0){let te=k.line;E(te,Q.lines),w(te),u.uniform1f(te.u.u_halfWidth??null,S.lineHalfWidth),u.uniform1f(te.u.u_aa??null,q),u.bindVertexArray(te.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Q.lines.count)}if(Q.arrows.count>0){let te=k.arrow;E(te,Q.arrows),w(te),u.bindVertexArray(te.vao),u.drawArraysInstanced(u.TRIANGLES,0,6,Q.arrows.count)}if(Q.nodes.count>0){let te=k.node;E(te,Q.nodes),w(te),u.uniform1f(te.u.u_aa??null,q),u.activeTexture(u.TEXTURE0+ts),u.bindTexture(u.TEXTURE_2D_ARRAY,k.images),u.uniform1i(te.u.u_images??null,ts),u.bindVertexArray(te.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Q.nodes.count)}}if(S.layers.forEach(Et),S.labels.count>0&&_){let Q=k.label;E(Q,S.labels),w(Q),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,k.atlas),u.uniform1i(Q.u.u_atlas??null,0);let _e=S.labelColor;u.uniform3f(Q.u.u_color??null,_e[0],_e[1],_e[2]);let te=S.labelClip;u.uniform4f(Q.u.u_clip??null,te[0],te[1],te[2],Ci(te[2])),u.bindVertexArray(Q.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,S.labels.count)}u.bindVertexArray(null),u.disable(u.BLEND)},destroy(){C||(C=!0,e.removeEventListener("webglcontextlost",y),e.removeEventListener("webglcontextrestored",p),D&&!u.isContextLost()&&us(u,D),D=null,u.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return $}var is="static/graphExternalLinks",ss="static/graphConfig",ls="static/graphLinkImages";function cs(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,s=1,l=.5,c=.5,d=.12,h=.02,v=1e3/60,u=1.5,f=.1,D=.05,_=4,F=.05,A=.8,L=.3;function C(p,E){return typeof p=="number"&&isFinite(p)?p:E}function R(p){var E=Array.isArray(p)?p[0]:p,w=Array.isArray(p)?p[1]:p;return E>0&&w>0?[E/2,w/2]:null}function b(){var p=Xa(),E=Xu();return E&&p.startsWith(E.replace(/^\\//,""))&&(p=p.slice(E.replace(/^\\//,"").length),p.startsWith("/")&&(p=p.slice(1))),p}function M(p){var E=document.querySelector(\'script[src="\'+p+\'"]\');return E?Promise.resolve():new Promise(function(w,G){var $=document.createElement("script");$.src=p,$.crossOrigin="anonymous",$.onload=w,$.onerror=G,document.head.appendChild($)})}function O(p,E){p.textContent=E,p.style.display="flex",p.style.alignItems="center",p.style.justifyContent="center",p.style.color="var(--gray)",p.style.fontSize="0.9rem"}M("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){y()}).catch(function(p){console.error("[Graph] Failed to load libraries:",p);for(var E=document.querySelectorAll(".graph-container"),w=0;w<E.length;w++)O(E[w],"Graph could not load. Check your network connection.")});function y(){var p=window.d3;if(!p){console.error("[Graph] Libraries not loaded");return}var E="graph-visited",w="graph-hide-tags",G=!1;try{G=localStorage.getItem(w)==="true"}catch{}function $(B){G=B;try{localStorage.setItem(w,B?"true":"false")}catch{}}function S(){mo(),Sn()&&$r()}var k=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',q=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\';function ue(B,oe,K,z,Ve){var me=document.createElement("button");return me.type="button",me.className=oe,me.innerHTML=K,me.setAttribute("data-tooltip",z),me.setAttribute("aria-label",z),me.addEventListener("click",Ve),B.appendChild(me),me}function De(B,oe){var K=ue(B,"graph-tags-toggle",k,oe?"Show tags":"Hide tags",function(){$(!G),S()});K.setAttribute("aria-pressed",oe?"true":"false"),K.setAttribute("aria-label","Hide tags")}var Ce=new Map;function et(B,oe){return Ce.has(B)||Ce.set(B,fetch(Or(B+".json")).then(function(K){return K.ok?K.json():{}}).catch(function(K){return console.warn("[Graph] Could not load "+oe+":",K),{}})),Ce.get(B)}function en(B){return/^https?:\\/\\//i.test(B)?B:Or(B)}function Et(){return new Set(JSON.parse(localStorage.getItem(E)||"[]"))}function Q(B){var oe=Et();oe.add(B),localStorage.setItem(E,JSON.stringify(Array.from(oe)))}function _e(B,oe){if(!B)return oe;var K=document.createElement("div");K.style.color=B,K.style.position="absolute",K.style.visibility="hidden",document.body.appendChild(K);var z=getComputedStyle(K).color;return K.remove(),z||oe}function te(B){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(B).catch(function(){}),new Promise(function(oe){setTimeout(oe,1500)})])}async function ze(B,oe,K,z){var Ve=!!z;z=z||{};var me=Bt(oe);me===""&&(me="index");var Kr=Et();Ya(B);function lt(){return K!==void 0&&K!==Xe}if(lt())return function(){};var ge=JSON.parse(B.dataset.cfg||"{}");if(z.baseConfig==="global"||z.baseConfig==="local"){var ds=await et(ss,"the graph settings");if(lt())return function(){};var qr=ds[z.baseConfig==="local"?"localGraph":"globalGraph"];qr&&typeof qr=="object"?ge=cs(qr,ge):console.warn("[Graph] No graph settings to start from; using the defaults.")}var ct=ge.display||{},ms=ge.forces||{},hs=ge.drag,wn=ge.hover!==!1,ho=ge.tapAction==="select",po=C(ge.scale,1),ps=C(ge.fontSize,.6),vs=!!ge.focusOnHover,vo=ge.zoom===!0,ar=vo&&(!Ve||z.zoom===!0),go=j(C(ge.maxZoomOut,25),1,100)/100,Do=j(C(ge.maxZoomIn,400),100,1e4)/100,_o=!Ve&&ge.homeButton===!0,gs=!Ve&&ge.focusCurrent===!0;function se(n,i=-1/0,m=1/0){return j(C(ct[n],Xr[n]),i,m)}function Fo(n){return typeof ct[n]=="boolean"?ct[n]:Xr[n]}function ft(n){return C(ms[n],oi[n])}var Rn={organic:Fo("organic"),organicStyle:ct.organicStyle==="goo"||ct.organicStyle==="cells"?ct.organicStyle:Xr.organicStyle,cellSize:se("cellSize",0,60),organicBlend:se("organicBlend",.05,10),organicGlow:se("organicGlow",0,1),linkThickness:se("linkThickness",0),arrows:Fo("arrows"),textFadeThreshold:se("textFadeThreshold"),focusOnHover:vs},Ds=getComputedStyle(document.documentElement),bo=Ds.getPropertyValue("--bodyFont").trim()||"sans-serif",Qr=ps*15,_s=te(Qr+"px "+bo),Fs=ge.showExternalLinks!==!1?et(is,"external links"):Promise.resolve({}),bs=ge.showLinkImages!==!1?et(ls,"link images"):Promise.resolve({}),Zr;try{var xo=await fetchData;Zr=new Map;for(var yo in xo)Zr.set(Bt(yo),xo[yo])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var Jr=!Ve&&!!ge.showTags&&ge.tagToggle!==!1,Eo=Jr&&G,xs=await Fs||{},ys=await bs||{};if(lt())return function(){};for(var he=fi({data:Zr,externalLinks:xs,slug:me,depth:ge.depth,showTags:!!ge.showTags,hideTags:Eo,removeTags:ge.removeTags||[],nodeSize:se("nodeSize",0),linkImages:ys,imageSize:se("imageSize",.5,5)}),$e=new Map,ir=0;ir<he.nodes.length;ir++)$e.set(he.nodes[ir].id,he.nodes[ir]);var Pe=null;if(Array.isArray(z.initial)&&(Pe=new Set(z.initial.filter(function(n){return $e.has(n)}))),z.positions)for(var Ao in z.positions){var eu=$e.get(Ao),Tn=z.positions[Ao];eu&&Tn&&isFinite(Tn[0])&&isFinite(Tn[1])&&(eu.x=Tn[0],eu.y=Tn[1])}function dt(n){return Pe===null||Pe.has(n)}function Es(){return Pe===null?he:{nodes:he.nodes.filter(function(n){return Pe.has(n.id)}),links:he.links.filter(function(n){return Pe.has(n.source.id)&&Pe.has(n.target.id)}),linkKeys:he.linkKeys}}var Pt=Math.max(0,ft("linkDistance")),Co={centreStrength:ju(ft("centreForce")),chargeStrength:ai(ft("repelForce")),linkStrength:ju(ft("linkForce")),linkDistance:Pt};if(await _s,lt())return function(){};var mt={};function So(){var n=getComputedStyle(document.documentElement);function i(m,g){return ja(_e(n.getPropertyValue(m).trim(),g))}mt.secondary=i("--secondary","#c792ea"),mt.tertiary=i("--tertiary","#82aaff"),mt.gray=i("--gray","#6c6c6c"),mt.lightgray=i("--lightgray","#d4d4d4"),mt.dark=i("--dark","#1a1a1a"),mt.light=i("--light","#f5f5f5")}So();var Z=B.offsetWidth,J=B.offsetHeight||250,tu=Math.min(window.devicePixelRatio||1,os),ne=document.createElement("canvas");ne.style.display="block",ne.style.touchAction="none",B.appendChild(ne);var Ke=null;try{Ke=as(ne,Z,J,tu,Rn.organic?Rn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!Ke)return ne.remove(),O(B,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Rn.organic=Rn.organic&&Ke.organicSupported;var nu=null;if(_o||Jr){var nn=document.createElement("div");nn.className="graph-controls",B.appendChild(nn),_o&&(nu=ue(nn,"graph-home",q,"Go to the current page",Bu)),Jr&&De(nn,Eo)}var ie=ct.lens==="focus"||ct.lens==="scroll"?ct.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",ru=wn&&ie==="focus",uu=se("lensMagnification",1,16),Ne=uu,ou=se("lensReach",0),au=se("lensPull",0,.9),wo=ou>0?1-au:1,Ro=se("lensTransition",0),Nt=se("lensSpread",0,200),To=se("nodeSpacing",0,1e3),Mo=se("lensEdgePan",0,1e3),As=se("hoverLinkSlack",0),Lo=se("hoverShift",0,4),Bo=se("hoverEdgeBias",0,8),Cs=se("hoverFade",0),ko=se("hoverDelay",0),Ss=se("scrollSpeed",.1,10),ws=Math.max(0,ft("hoverRestHold")),Rs=Math.max(0,ft("hoverFocusHold")),sr=Math.max(0,ft("hoverSettleFade")),iu=Math.max(0,ft("stopAfter"))*1e3,Io=j(ft("stopEnergy"),0,100)/100,Po=se("lensLinkPull",0,.9),Ts=se("lensLinkPullRadius",0),Ms=Math.min(.9,Po*a),Mn=se("lensInset",0,Math.min(Z,J)/3),rn={hideScale:se("lensHideScale",0,1),labelRadius:se("lensLabelRadius",0)},Ls=1-se("lensSmoothing",0,.95),su=er(Ne,s),Bs=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Gt=!1,lr=0,No=ui(he.nodes.map(function(n){return n.text}),Qr,bo,tu,Ke.maxTextureSize,io(Ne*Zt(2)),se("labelWidth",0)*Qr);Ke.setLabelAtlas(No.canvas);function lu(n){var i=mt[n.tint];n.stroke=i,n.fill=n.hollow||n.imageLayer!=null?mt.light:i}for(var cr=[],tt=new Map,fr=0;fr<he.nodes.length;fr++){var ht=he.nodes[fr],Go=ht.tag||ht.external,cu={sim:ht,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:ht.external?uo:ji,tint:ht.id===me||ht.external?"secondary":Kr.has(ht.id)||ht.tag?"tertiary":"gray",hollow:Go,fill:null,stroke:null,strokeFactor:Go?.25:0,label:No.rects[fr],active:!1,highlight:0,labelPin:0,reveal:1};lu(cu),cr.push(cu),tt.set(ht.id,cu)}for(var un=cr.filter(function(n){return!!n.sim.image}).slice(0,Ke.maxImageLayers),fu=0,du=0;du<un.length;du++)fu=Math.max(fu,un[du].sim.radius);var Oo=ei(fu*Ne*Zt(2),tu,un.length),mu=un.map(function(){return null}),dr=!1;un.forEach(function(n,i){ni(en(n.sim.image)).then(function(m){if(!(zn||!m)){var g=ti(m,Oo,{shape:n.shape===uo?"diamond":"disc",ring:d});g&&(mu[i]=g,dr=!0,$t())}})});function ks(){Ke.setImages(Oo,mu),un.forEach(function(n,i){mu[i]&&(n.imageLayer=i,n.strokeFactor=d,lu(n))})}for(var mr=0,hu=0;hu<he.nodes.length;hu++)mr=Math.max(mr,he.nodes[hu].radius);var Is=he.links.map(function(n){var i=he.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:tt.get(n.source.id),target:tt.get(n.target.id),drawLine:!(i&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),on,be,Te,qe;function Uo(){on=Es(),be=on.nodes,Te=cr.filter(function(n){return dt(n.sim.id)}),qe=Is.filter(function(n){return dt(n.source.sim.id)&&dt(n.target.sim.id)})}var re,Wo,an,hr,pu;function Ho(){re=Vu(p,on,Co),re.stop(),Wo=re.force("link"),an=on.links.map(function(){return Pt}),hr=an.slice(),pu=!0,Mt=null,Hn=!0}Uo(),Ho();var X={mode:ie,width:Z,height:J,margin:Mn,cx:Z/2,cy:J/2,magnification:ie==="focus"?1:Ne,mix:ie==="focus"?{magnification:Ne,amount:0}:null},Ln=[Z/2,J/2],Ct=1,nt=null,sn=ie==="focus"?0:1,ln=sn,Bn=new Map,Ot=!0,Ge=!0,U={k:1,x:Z/2,y:J/2},cn=!0,Ee=null,pe=[0,0],Se=null,rt=null,pr=!1,Ut=1,Wt=1,Be=null,Ht=1,we=null,ut=null;function fn(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=0;i<be.length;i++){var m=be[i];m.x<n.minX&&(n.minX=m.x),m.x>n.maxX&&(n.maxX=m.x),m.y<n.minY&&(n.minY=m.y),m.y>n.maxY&&(n.maxY=m.y)}return n}function kn(){var n=fn();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Ps(n){return Math.min(mr*Zt(n),Math.min(Z,J)/8)}function zo(n,i){var m=2*(Mn+Math.min(i,Math.min(Z,J)/8)),g=Math.max(Z-m,1)/Math.max(n.maxX-n.minX,1),x=Math.max(J-m,1)/Math.max(n.maxY-n.minY,1);return j(Math.min(g,x,1)*po,e,t)}function Ns(n){if(!(To>0)||be.length<2)return 0;var i=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),m=Math.min(To/Math.sqrt(i/be.length),1)*po;return j(m,e,t)}function vu(n,i){return Math.max(n/2-Mn-Ps(i),1)/i}function vr(n,i,m,g,x,T){var I=vu(g,x);return m-i<=2*I?T?j(n,m-I,i+I):(i+m)/2:j(n,i+I,m-I)}function Xo(n,i,m){return rt?[vr(rt[0],n.minX,n.maxX,Z,i,m),vr(rt[1],n.minY,n.maxY,J,i,m)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function In(){return[(Z/2-U.x)/U.k,(J/2-U.y)/U.k]}var Yo=!!z.stableFit;function Gs(n){var i=Math.max(Z/2-Mn,1),m=Math.max(J/2-Mn,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-i),minY:Math.min(isFinite(n.minY)?n.minY:0,-m),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,i),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,m)}}function gu(n){var i=n||fn();if(Yo&&(i=Gs(i)),!isFinite(i.minX))return pr=!1,{k:Ut,base:1,x:Z/2,y:J/2};var m=zo(i,0);m=zo(i,mr*Zt(m));var g=m;m=Math.max(m,Ns(i));var x=Du(m);pr=x>g*(1+1e-6);var T=ie==="scroll"&&Ee?Ee:Xo(i,x);return{k:x,base:m,x:Z/2-x*T[0],y:J/2-x*T[1]}}function Du(n){return j(n*Ut,e,t)}function Os(n){if(Ut===Wt)return we||(Be=null),!1;var i=cn?1:Wr(L,n),m=Math.exp(de(Math.log(Ut),Math.log(Wt),i));return Math.abs(m/Wt-1)<.001&&(m=Wt),Ut=m,!0}function jo(n){var i=Jn(X,Be.screen[0],Be.screen[1]);return[Be.world[0]+(Z/2-i[0])/n,Be.world[1]+(J/2-i[1])/n]}function Vo(n,i){if(Wt=j(n,go,Do),Be=null,i){var m=pt(i[0],i[1]);isFinite(m[0])&&isFinite(m[1])&&(Be={screen:i,world:m})}Be&&(ut=null,Se=null),le()}function $o(n,i,m){return n<m?-Re(0,1,(m-n)/m):n>i-m?Re(0,1,(n-(i-m))/m):0}function Us(n,i){if(pr)return!0;if(!n||!(U.k>0)||!isFinite(i.minX))return!1;var m=In(),g=vu(Z,U.k),x=vu(J,U.k);return i.minX<m[0]-g||i.maxX>m[0]+g||i.minY<m[1]-x||i.maxY>m[1]+x}function Ws(n,i,m){if(!(Mo>0)||!Ie||!Gt||Ue)return!1;var g=Math.min(Mo,Math.min(Z,J)/3),x=$o(Ie[0],Z,g),T=$o(Ie[1],J,g);if(x===0&&T===0||!Us(i,m))return!1;var I=A*Math.min(Z,J)*n/1e3/Math.max(U.k,1e-9),N=rt||In(),P=[vr(N[0]+x*I,m.minX,m.maxX,Z,U.k,i),vr(N[1]+T*I,m.minY,m.maxY,J,U.k,i)];rt=P;var Y=Math.abs(P[0]-N[0])+Math.abs(P[1]-N[1])>1e-9;return Y&&(ut=null),Y}function Ko(){return!ut||!Tt(ut)?!1:(rt=[ut.x,ut.y],!0)}function Hs(n){var i=cn?1:Wr(Ls,n),m=cn?1:n/Ro,g=!1,x=.15;nt&&(nt.t=cn?1:Jt(nt.t,1,n/nt.ms),zs(de(nt.from,nt.to,Re(0,1,nt.t))),nt.t>=1&&(nt=null,Oe&&Er()),g=!0,Ge=!0);var T=Os(n);if(T&&(g=!0,Ge=!0),cn){Ko();var I=gu();Pn(I.k,I.x,I.y),Ht=I.base,g=!0,Ge=!0}else if(ie==="scroll"){if(Se&&!H){var N=Ee||kn(),P=_u(Se.at()),Y=de(N[0],P[0],i),ee=de(N[1],P[1],i);Ee=[Y,ee],Se.reached||(Ge=!0),Math.hypot(P[0]-Y,P[1]-ee)*U.k*Ne<.5&&(Ee=Se.release?null:P,Se.hold?Se.reached=!0:Se=null)}var W=Oe||it()?Ht:de(Ht,gu().base,x);Ht=W;var V=Du(W);Be&&(Ee=_u(jo(V)));var Ae=Ee||kn();Pn(V,Z/2-V*Ae[0],J/2-V*Ae[1])&&(g=!0)}else{var xe=ce||it()&&!Ue,ye=fn(),Me=Ws(n,xe,ye);Me&&(Ge=!0);var Le=Ko(),Ft=gu(ye),Dn=xe?Ht:de(Ht,Ft.base,x);Ht=Dn;var Ze=Du(Dn);if(Be&&(rt=jo(Ze)),!xe||Me||T||Be||Le)if(rt){var Je=Xo(ye,Ze,xe),Xn=Z/2-Ze*Je[0],We=J/2-Ze*Je[1],Yn=xe&&!Le||Me||Be;(Yn?Pn(Ze,Xn,We):Pn(Ze,de(U.x,Xn,x),de(U.y,We,x)))&&(g=!0)}else Pn(Ze,de(U.x,Ft.x,x),de(U.y,Ft.y,x))&&(g=!0)}if(ie==="focus"){var Kt=Di(X,Ln[0],Ln[1]),st=ce?1:i,jn=de(X.cx,Kt[0],st),Vn=de(X.cy,Kt[1],st),qt=de(X.magnification,Ct,i);(Math.abs(qt-Ct)<.001||sn>=1)&&(qt=Ct);var _n=Jt(sn,ln,m);(Math.abs(jn-X.cx)>.01||Math.abs(Vn-X.cy)>.01||_n!==sn||qt!==X.magnification)&&(g=!0,Ge=!0),X.cx=jn,X.cy=Vn,sn=_n,X.magnification=qt,X.mix.amount=Re(0,1,sn)}else if(!H&&(pe[0]!==0||pe[1]!==0)){qo(pe[0]*n,pe[1]*n);var $n=Math.pow(.94,n/16);pe[0]*=$n,pe[1]*=$n,Math.hypot(pe[0],pe[1])<.01&&(pe=[0,0]),g=!0}var Mr=!Bs||Gt||H?1:0,Kn=Jt(lr,Mr,m);return Kn!==lr&&(g=!0),lr=Kn,cn=!1,g}function zs(n){Ne=n,su=er(n,s),X.mix?X.mix.magnification=n:X.magnification=n}function Pn(n,i,m){var g=Math.abs(n-U.k)>U.k*1e-4||Math.abs(i-U.x)>.01||Math.abs(m-U.y)>.01;return U={k:n,x:i,y:m},g}function _u(n){var i=fn();return isFinite(i.minX)?[j(n[0],i.minX,i.maxX),j(n[1],i.minY,i.maxY)]:n}function qo(n,i){Ee||(Ee=kn());var m=Ss/(U.k*Ne),g=[Ee[0]-n*m,Ee[1]-i*m];Ee=_u(g),Ge=!0,Ee[0]!==g[0]&&(pe[0]=0),Ee[1]!==g[1]&&(pe[1]=0)}function pt(n,i){var m=Jn(X,n,i);return[(m[0]-U.x)/U.k,(m[1]-U.y)/U.k]}var ke=null,Nn=[],ot=!0,H=null,ce=null,gr=!1,St=!1,vt=null,gt=new Set,Oe=null,Ie=null,at=null,Dr=0,Fu=!1,Gn=null,Qo=0,dn=0,zt=null;Ke.onRestored=le;function mn(){return ke!==null&&tt.get(ke)||null}function it(){return St&&!Sr?null:mn()}var bu=null,_r=new Set;function xu(){var n=it();n!==bu&&(at=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,Er(),On(),hn(.2),le())}function Zo(){St&&(St=!1,ut=null,xu())}function hn(n){re.alpha()<n&&(re.alpha(n),Eu())}var yu=performance.now(),Fr=[0,0],br=[1/0,1/0];function Eu(){yu=performance.now(),Fr=[0,0],br=[1/0,1/0]}function Jo(n,i){var m=Math.min(sr,iu),g=iu>0?Zn(i-yu,iu-m,m):1;return Math.min(g,Zn(i-br[n],0,sr))}function Xs(n){if(Io>0){for(var i=!!(it()||ce),m=i?gt:null,g=[0,0],x=0;x<be.length;x++){var T=be[x],I=(T.vx||0)*(T.vx||0)+(T.vy||0)*(T.vy||0);isFinite(I)&&(g[m&&m.has(T.id)?0:1]+=I)}for(var N=0;N<2;N++)g[N]>Fr[N]?Fr[N]=g[N]:br[N]===1/0&&g[N]<Io*Fr[N]&&(br[N]=n)}}function On(){var n=it();n!==bu&&_r.clear(),bu=n;var i=ce||(n?n.sim:null);vt&&vt!==i&&(vt.fx=null,vt.fy=null),i&&i!==vt&&(i.fx=i.x,i.fy=i.y),vt=i,re.isolate(n||ce?gt:new Set,!ce),re.focusCentre(n||ce?at:null),re.alphaTarget(ce?.3:n?.18:0),Eu(),Hn=!0}function Au(){Gn=null,dn&&(clearTimeout(dn),dn=0);var n=zt;zt=null,n&&n!==vt&&n!==ce&&n!==_t&&(n.fx=null,n.fy=null)}function Cu(n){if(n===null||gt.has(n)||ko<=0){var i=Gn!==null;je(n),i&&(ne.style.cursor=Xt(mn()));return}var m=performance.now();if(n!==Gn){Au(),Gn=n,Qo=m;var g=tt.get(n)||null;ne.style.cursor=Xt(g),g&&g.sim.fx==null&&(zt=g.sim,zt.fx=zt.x,zt.fy=zt.y)}var x=Qo+ko-m;if(x<=0){je(n);return}dn||(dn=setTimeout(function(){dn=0,le()},x))}function je(n){if(Au(),n!==ke){ke=n,gt=so(Te,qe,n);var i=mn();at=i&&isFinite(i.sim.x)&&isFinite(i.sim.y)?[i.sim.x,i.sim.y]:null,ie==="scroll"&&n!==null&&!Ee&&(Ee=kn()),Er(),On(),hn(.2),ie==="focus"&&(ne.style.cursor=Xt(mn())),le(),typeof z.onHover=="function"&&Nn.push(n)}}function Ys(n,i){var m=Z/2,g=J/2,x=Qu(i[0]-n[0],(n[0]+i[0])/2-m,m,Bo),T=Qu(i[1]-n[1],(n[1]+i[1])/2-g,g,Bo);if(!(x===0&&T===0)){var I=pt(n[0],n[1]),N=pt(n[0]+x,n[1]+T),P=(I[0]-N[0])*Lo,Y=(I[1]-N[1])*Lo;if(!(!isFinite(P)||!isFinite(Y)||P===0&&Y===0)){for(var ee=0;ee<Te.length;ee++)if(Te[ee].active){var W=Te[ee].sim;W.x+=P,W.y+=Y,W.fx!=null&&(W.fx+=P),W.fy!=null&&(W.fy+=Y)}at&&(at=[at[0]+P,at[1]+Y],re.focusCentre(at)),Ot=!0,Ge=!0,le()}}}function ea(n){return!(typeof z.canOpen=="function"&&!z.canOpen(n))}function Xt(n){return n&&ea(n.sim.id)?"pointer":""}function ta(n){ea(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Or(n.id))}function pn(n){var i=ne.getBoundingClientRect();return[n.clientX-i.left,n.clientY-i.top]}function vn(n){return co(Te,n[0],n[1],mn())}function Su(n){var i=Zi(Te,qe,n[0],n[1],mn(),As);return i?i.sim.id:null}function js(){return Su([X.cx,X.cy])}function na(n){return ke!==null&&!(n&&gt.has(n.sim.id))}function ra(n){if(ne.setPointerCapture)try{ne.setPointerCapture(n)}catch{}}function ua(n){if(H&&n.pointerId!==H.id){n.pointerType==="touch"&&Vs(n);return}if(!(H||n.pointerType==="mouse"&&n.button!==0)){$t();var i=pn(n);Ie=i,n.pointerType!=="touch"&&(Gt=!0);var m=vn(i),g=ie==="focus"&&n.pointerType!=="touch"&&na(m);Zo(),H={id:n.pointerId,start:i,last:i,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ie==="scroll"&&Math.hypot(pe[0],pe[1])>h,clearsOnly:g},pe=[0,0],ra(n.pointerId),ie==="focus"?(Ln=i,Ue||(ln=1,Ct=wo),g?je(null):(m&&hs&&n.pointerType==="mouse"&&(ce=m.sim,On(),hn(.3)),(wn||ce)&&je(m?m.sim.id:null))):(Se=null,wn&&!ho&&(gr=!0),le())}}function oa(n){if(ia(n)){$s(n);return}$t();var i=pn(n),m=Ie;if(Ie=i,!H||n.pointerId!==H.id){if(n.pointerType==="touch")return;Gt||le(),Gt=!0;var g=!1;if(St&&ie==="focus"){var x=vn(i);if(!x||!gt.has(x.sim.id)){ne.style.cursor=Xt(x);return}Zo(),g=!0,ru||je(null)}if(!ru){ne.style.cursor=Xt(vn(i));return}var T=ke;Cu(Su(i)),m&&!g&&ke!==null&&ke===T&&Ys(m,i);return}var I=i[0]-H.last[0],N=i[1]-H.last[1],P=Math.max(n.timeStamp-H.lastTime,1);H.last=i,H.lastTime=n.timeStamp,Math.hypot(i[0]-H.start[0],i[1]-H.start[1])>6&&(H.moved=!0),ie==="focus"?Ln=i:H.moved&&(qo(I,N),pe=[.7*pe[0]+.3*I/P,.7*pe[1]+.3*N/P]),le()}function xr(n){if(ia(n)){Ks(n);return}if(!(!H||n.pointerId!==H.id)){$t();var i=pn(n),m=!H.moved&&!H.stopsFling&&!H.clearsOnly&&n.timeStamp-H.startTime<500;if(n.timeStamp-H.lastTime>80&&(pe=[0,0]),ce&&(ce=null,On()),H=null,ie==="focus"&&n.pointerType!=="mouse"&&(ln=0,Ct=1),n.type==="pointerup"&&m){var g=vn(i);if(ie==="scroll"&&ho){if(g&&g.sim.id===ke)ta(g.sim);else if(na(g))je(null);else if(g){je(g.sim.id);var x=g.sim;Se={at:function(){return[x.x,x.y]},hold:!0}}else{je(null);var T=pt(i[0],i[1]);isFinite(T[0])&&isFinite(T[1])&&(Se={at:function(){return T}})}Se&&(pe=[0,0])}else g&&ta(g.sim)}if(ie!=="scroll"&&(n.pointerType==="touch"||!wn)&&je(null),!ru&&n.pointerType!=="touch"){var I=Xt(vn(i));I&&(ne.style.cursor=I)}le()}}function Vs(n){if(!(!ar||we||ce)){var i=pn(n),m=aa(H.last,i),g=pt(m[0],m[1]);!isFinite(g[0])||!isFinite(g[1])||($t(),we={id:n.pointerId,at:i,d0:Math.max(sa(i),1),z0:Ut,world:g},H.moved=!0,pe=[0,0],Se=null,ut=null,ra(n.pointerId),la())}}function aa(n,i){return[(n[0]+i[0])/2,(n[1]+i[1])/2]}function ia(n){return!!we&&(n.pointerId===H.id||n.pointerId===we.id)}function sa(n){return Math.hypot(n[0]-H.last[0],n[1]-H.last[1])}function $s(n){var i=pn(n);n.pointerId===we.id?we.at=i:(H.last=i,H.lastTime=n.timeStamp),la()}function la(){var n=sa(we.at);Ut=Wt=j(we.z0*n/we.d0,go,Do),Be={screen:aa(H.last,we.at),world:we.world},Ge=!0,le()}function Ks(n){n.pointerId===H.id&&(H.id=we.id,H.start=H.last=we.at,H.startTime=H.lastTime=n.timeStamp),we=null,Be=null,pe=[0,0],le()}function yr(n){n.preventDefault();var i=n.deltaMode===1?.05:n.deltaMode?1:.002,m=-n.deltaY*i*(n.ctrlKey?10:1);!isFinite(m)||m===0||Vo(Wt*Math.pow(2,m),pn(n))}function ca(n){H||n.pointerType==="touch"||(Ie=null,Gt=!1,le(),ie==="scroll"?ne.style.cursor="":St||Cu(null))}function fa(n){ie!=="focus"||n.pointerType==="touch"||H&&n.pointerId===H.id||(gn=[n.clientX,n.clientY],da=!!nn&&n.target instanceof Node&&nn.contains(n.target),ma())}var da=!1;function ma(){if(gn){var n=ne.getBoundingClientRect(),i=n.left,m=n.top,g=n.left+n.width,x=n.top+n.height;if(Ue&&Ue.box){var T=n.left+n.width/2,I=n.top+n.height/2;i=T-Ue.box[0],g=T+Ue.box[0],m=I-Ue.box[1],x=I+Ue.box[1]}var N=jr(gn[0],gn[1],i,m,g,x),P,Y;Ue?(P=1-Ue.pull*qu(N,ou),Y=0):da?(P=1,Y=0):(P=N>0?1-au*qu(N,ou):wo,Y=N>0?0:1),!(Y===0&&ln===0&&P===1&&Ct===1)&&(Ln=[gn[0]-n.left,gn[1]-n.top],Ct=P,ln=Y,le())}}function ha(){H||(Gt=!1,ln=0,Ct=1,le())}ne.addEventListener("pointerdown",ua),ne.addEventListener("pointermove",oa),ne.addEventListener("pointerup",xr),ne.addEventListener("pointercancel",xr),ne.addEventListener("pointerleave",ca),ar&&ne.addEventListener("wheel",yr,{passive:!1}),window.addEventListener("pointermove",fa,{passive:!0}),document.documentElement.addEventListener("mouseleave",ha);var pa=ao(),wu={x:X.cx,y:X.cy,radius:rn.labelRadius},Yt={nodes:Te,links:qe,hoveredId:null,options:Rn,palette:mt,bounds:{width:Z,height:J,padding:4},labelClip:wu,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ie==="scroll"&&Nt>0};function qs(){if(_r.size===0||!it()||!(U.k>0)){re.focusBounds(null);return}var n=yi(X,su);re.focusBounds([(n[0]-U.x)/U.k,(n[1]-U.y)/U.k,(n[2]-U.x)/U.k,(n[3]-U.y)/U.k],_r)}function Ru(n){var i=Z<=J?yn(X,X.cx+n,X.cy):yn(X,X.cx,X.cy+n);return{radius:Math.hypot(i.x-X.cx,i.y-X.cy),scale:i.scale}}function Tu(n){var i=Z<=J?Jn(X,X.cx+n,X.cy):Jn(X,X.cx,X.cy+n);return Math.hypot(i[0]-X.cx,i[1]-X.cy)}function Qs(n){if(ie!=="scroll"||!(Nt>0)||!n)return null;var i=[],m=0;if(gt.forEach(function(W){var V=tt.get(W);V&&W!==n.sim.id&&(i.push(V.sim),m=Math.max(m,V.sim.radius))}),i.length===0)return null;var g=Zt(U.k),x=m*g,T=n.sim.radius*g*Ne,I=Tu(T+.75*Nt),N=Tu(T+.75*Nt+x*Ru(I).scale),P=Zs(),Y=rn.hideScale>0?er(Ne,rn.hideScale):.9,ee=hi(i.length,{inner:N,shown:.95*Math.max(su,Y)*P,hidden:rn.hideScale>0?er(Ne,Ku(rn.hideScale))*Js():0,spacing:Nt/Ne+2*x,fits:function(W){var V=Ru(W);return 2*Math.PI*V.radius/(Nt+2*x*V.scale)},next:function(W){var V=Ru(W);return Tu(V.radius+Nt+2*x*V.scale)}});return ee.length===0?null:{hub:n.sim,slots:pi(n.sim,i,ee.map(function(W){return W.count})),radii:ee.map(function(W){return W.radius}),world:ee.map(function(W){return W.radius/U.k})}}function Zs(){return Math.max(Math.min(Z,J)/2-xn(X),1)}function Js(){var n=xn(X);return Math.max(Math.hypot(Z/2-n,J/2-n),1)}function Er(){Oe=Qs(it()),Oe?re.focusRing(Oe.hub,Oe.slots,Oe.world):re.focusRing(null,null,[]),Ot=!0,Ge=!0}function el(){if(Ot){Ot=!1;var n=Ge;Ge=!1;var i=it()?Ms:Po*(X.mix?X.mix.amount:1),m=!!Oe&&U.k>0;if(!(i===0&&pu&&!m)){Bn.clear();var g=it();g?Bn.set(g.sim.id,1):i>0&&Ki(Te,X.cx,X.cy,Ts,Bn);for(var x=0,T=0;T<on.links.length;T++){var I=on.links[T],N=null;m&&(I.source===Oe.hub?N=Oe.slots.get(I.target.id):I.target===Oe.hub&&(N=Oe.slots.get(I.source.id)));var P=N?Oe.world[N.ring]:di(Pt,i,Bn.get(I.source.id)||0,Bn.get(I.target.id)||0);hr[T]=P,x=Math.max(x,Math.abs(P-an[T]))}if(x>r*Math.max(Pt,1)){var Y=an;an=hr,hr=Y,pu=i===0&&!m,Wo.distance(function(ee,W){return an[W]}),n&&hn(o)}}}}var va=Math.max(0,C(z.revealFade,600)),Ar=!1,wt=[],Dt=new Set,jt=null,Cr=[],Rt=[],Un=null,Mu=0,Qe=null,Wn=!1,Ue=null,gn=null;function ga(n,i){return typeof n=="string"?n:typeof n=="function"?n(i):n&&typeof n=="object"?n[i]:null}function Tt(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function Da(){for(var n=0,i=0,m=0,g=0;g<be.length;g++)Tt(be[g])&&(n+=be[g].x,i+=be[g].y,m++);return m>0?[n/m,i/m]:null}function tl(n,i,m,g,x){if(n.vx=0,n.vy=0,!Tt(n)){if(g){var T=pt(Z/2,J/2);if(isFinite(T[0])&&isFinite(T[1])){var I=Math.random()*2*Math.PI,N=1/Math.max(U.k,1e-9);n.x=T[0]+Math.cos(I)*N,n.y=T[1]+Math.sin(I)*N;return}}var P=i!=null&&dt(i)?$e.get(i):null;if(!Tt(P)){P=null;for(var Y=0;Y<he.links.length&&!P;Y++){var ee=he.links[Y],W=ee.source===n?ee.target:ee.target===n?ee.source:null;W&&dt(W.id)&&Tt(W)&&(P=W)}}var V,Ae,xe,ye;if(P)Ae=P.x,xe=P.y,V=x&&Math.hypot(Ae-x[0],xe-x[1])>=1?Math.atan2(xe-x[1],Ae-x[0]):Math.random()*2*Math.PI,V+=(Math.random()-.5)*(Math.PI/1.5),ye=P.radius+n.radius+4;else{var Me=fn();Ae=x?x[0]:0,xe=x?x[1]:0,V=Math.random()*2*Math.PI,ye=isFinite(Me.minX)?Math.hypot(Me.maxX-Me.minX,Me.maxY-Me.minY)/2+Math.max(Pt,30):Math.random()*10}if(n.x=Ae+Math.cos(V)*ye,n.y=xe+Math.sin(V)*ye,m&&P){var Le=Math.max(.6*Pt,3*(P.radius+n.radius))/1.5;n.vx=Math.cos(V)*Le,n.vy=Math.sin(V)*Le}}}function _a(n){var i=re.alpha();re.stop(),Uo(),Yt.nodes=Te,Yt.links=Fa(),Ho(),re.alpha(Math.max(i,n)),gt=so(Te,qe,ke),Er(),On(),le()}function nl(){if(wt.length!==0){var n=wt;if(wt=[],Pe===null){for(var i=0;i<n.length;i++)n[i].resolve();return}for(var m=Da(),g=0,x=0;x<n.length;x++){var T=n[x],I=T.ids,N={nodes:[],whenSeen:T.whenSeen,pending:T.whenSeen,resolve:T.resolve};if(Rt.push(N),T.whenSeen){Cr.push({request:T,wait:N});continue}for(var P=0;P<I.length;P++){var Y=I[P],ee=$e.get(Y);if(!(!ee||Pe.has(Y))){var W=!!T.pop;tl(ee,ga(T.from,Y),W,!!T.centre,m),Pe.add(Y),wr.add(Y),_r.add(Y);var V=tt.get(Y);V.revealMs=Math.max(0,C(T.fade,va)),V.revealPop=W,V.highlight=0,V.reveal=V.revealMs>0?0:1,V.reveal<1&&(Ar=!0),N.nodes.push(V),g++}}}!jt&&Cr.length>0&&ba(),g!==0&&_a(.3)}}function Fa(){return Dt.size===0?qe:qe.filter(function(n){return!Dt.has(n.source)&&!Dt.has(n.target)})}function ba(){var n=Cr.shift(),i=new Map,m=[];function g(qn){var bt={};for(var Ca in qn)bt[Ca]=qn[Ca];return delete bt.index,bt.vx=0,bt.vy=0,bt.fx=null,bt.fy=null,i.set(qn.id,bt),m.push(bt),bt}for(var x=[],T=0;T<be.length;T++){var I=be[T];if(Tt(I)){var N=g(I);N.fx=I.x,N.fy=I.y,x.push([I,I.x,I.y])}}for(var P=[],Y=n.request,ee=0;ee<Y.ids.length;ee++){var W=Y.ids[ee];!$e.has(W)||Pe.has(W)||i.has(W)||(g($e.get(W)),P.push(W))}for(var V=new Map,Ae=0;Ae<he.links.length;Ae++){var xe=he.links[Ae],ye=xe.source.id,Me=xe.target.id;!i.has(ye)||!i.has(Me)||(V.has(ye)||V.set(ye,[]),V.has(Me)||V.set(Me,[]),V.get(ye).push(Me),V.get(Me).push(ye))}for(var Le=Da(),Ft=fn(),Dn=new Set(x.map(function(qn){return qn[0].id})),Ze=0;Ze<P.length;Ze++){for(var Je=i.get(P[Ze]),Xn=ga(Y.from,Je.id),We=Dn.has(Xn)?i.get(Xn):null,Yn=V.get(Je.id)||[],Kt=0;Kt<Yn.length&&!We;Kt++)Dn.has(Yn[Kt])&&(We=i.get(Yn[Kt]));var st;if(We){st=Le&&Math.hypot(We.x-Le[0],We.y-Le[1])>=1?Math.atan2(We.y-Le[1],We.x-Le[0]):Math.random()*2*Math.PI,st+=(Math.random()-.5)*(Math.PI/1.5);var jn=We.radius+Je.radius+4;Je.x=We.x+Math.cos(st)*jn,Je.y=We.y+Math.sin(st)*jn}else{st=Math.random()*2*Math.PI;var Vn=isFinite(Ft.minX)?Math.hypot(Ft.maxX-Ft.minX,Ft.maxY-Ft.minY)/2+Math.max(Pt,30):Math.random()*10;Je.x=(Le?Le[0]:0)+Math.cos(st)*Vn,Je.y=(Le?Le[1]:0)+Math.sin(st)*Vn}Dn.add(Je.id)}for(var qt=[],_n=0;_n<he.links.length;_n++){var $n=he.links[_n],Mr=i.get($n.source.id),Kn=i.get($n.target.id);Mr&&Kn&&qt.push({source:Mr,target:Kn})}var Pu=Vu(p,{nodes:m,links:qt,linkKeys:he.linkKeys},Co);Pu.stop(),Pu.alpha(1),jt={sim:Pu,copyById:i,fresh:P,shown:x,job:n}}function rl(){if(jt){var n=jt.sim,i=performance.now()+_;do n.tick();while(n.alpha()>=D&&performance.now()<i);n.alpha()<D&&ul()}}function ul(){var n=jt;jt=null;for(var i=0,m=0,g=0;g<n.shown.length;g++)i+=n.shown[g][0].x-n.shown[g][1],m+=n.shown[g][0].y-n.shown[g][2];n.shown.length>0&&(i/=n.shown.length,m/=n.shown.length);for(var x=n.job.request,T=n.job.wait,I=0,N=0;N<n.fresh.length;N++){var P=n.fresh[N];if(!Pe.has(P)){var Y=$e.get(P),ee=n.copyById.get(P);Y.x=ee.x+i,Y.y=ee.y+m,Y.vx=0,Y.vy=0,Pe.add(P);var W=tt.get(P);W.revealMs=Math.max(0,C(x.fade,va)),W.revealPop=!!x.pop,W.highlight=0,W.reveal=0,Dt.add(W),T.nodes.push(W),I++}}T.pending=!1,I>0&&(ie==="scroll"?!Ee&&!Se&&(Ee=In()):rt||(rt=In()),_a(F)),Cr.length>0&&ba(),le()}function ol(){var n=!1;Dt.forEach(function(i){var m=i.screen,g=i.sim.radius*m.scale;m.x+g<0||m.y+g<0||m.x-g>Z||m.y-g>J||(Dt.delete(i),i.reveal=i.revealMs>0?0:1,i.reveal<1&&(Ar=!0),n=!0)}),n&&(Yt.links=Fa(),ot=!0)}function al(){for(var n=[],i=0;i<Rt.length;i++){var m=Rt[i],g=!m.pending&&m.nodes.every(function(x){return x.reveal>=1||Dt.has(x)});g?m.resolve():n.push(m)}Rt=n}function il(n){if(!Ar)return!1;for(var i=!1,m=0;m<Te.length;m++){var g=Te[m];g.reveal>=1||Dt.has(g)||(g.reveal=Jt(g.reveal,1,n/g.revealMs),g.reveal<1&&(i=!0))}return Ar=i,!0}var _t=null;function xa(){_t&&_t!==vt&&_t!==ce&&(_t.fx=null,_t.fy=null),_t=null}function sl(n){Wn=!1;var i=Un!==null&&dt(Un)?$e.get(Un):null;if(!i||!Tt(i)||!Ie||H||!(Mu>0)||i===vt||i===ce){xa();return}_t!==i&&xa(),_t=i;var m=Ie[0],g=Ie[1];Qe&&(m=Z/2+Qe[0]*Math.tanh((m-Z/2)/Qe[0]),g=J/2+Qe[1]*Math.tanh((g-J/2)/Qe[1]));var x=pt(m,g),T=x[0]-i.x,I=x[1]-i.y,N=Math.hypot(T,I);if(isFinite(N)&&N>=.5){var P=N*Wr(.04,n),Y=Mu*n/1e3/Math.max(U.k,1e-9),ee=Math.min(N,P,Y);i.x+=T/N*ee,i.y+=I/N*ee,Wn=!0}if(Qe){var W=yn(X,i.x*U.k+U.x,i.y*U.k+U.y),V=j(W.x,Z/2-Qe[0],Z/2+Qe[0]),Ae=j(W.y,J/2-Qe[1],J/2+Qe[1]);if(V!==W.x||Ae!==W.y){var xe=pt(V,Ae);isFinite(xe[0])&&isFinite(xe[1])&&(i.x=xe[0],i.y=xe[1],Wn=!0)}}if(i.fx=i.x,i.fy=i.y,!!Wn){Ot=!0,Ge=!0,le();for(var ye=0;ye<qe.length;ye++)if(qe[ye].source.sim===i||qe[ye].target.sim===i){hn(.05);break}}}function ll(){if(Nn.length!==0){var n=Nn;Nn=[];for(var i=0;i<n.length;i++)try{z.onHover(n[i])}catch(m){console.error("[Graph] Director error:",m)}}}var Lu={nodes:function(){return he.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return he.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return $e.has(n)&&dt(n)},reveal:function(n,i,m){var g={ids:[].concat(n||[]),from:i,fade:m&&m.fade,pop:!!(m&&m.pop),centre:!!(m&&m.centre),whenSeen:!!(m&&m.whenSeen),resolve:null},x=new Promise(function(T){g.resolve=T});return wt.push(g),le(),x},follow:function(n,i,m){Un=n??null,Mu=C(i,120),Qe=R(m),le()},lensOutside:function(n){n?Ue={box:R(n.box),pull:j(C(n.pull,au),0,.9)}:Ue=null,ma(),le()},magnify:function(n,i){var m=n==null?uu:j(C(n,uu),1,16),g=Math.max(0,C(i,Ro));nt={from:Ne,to:m,t:0,ms:g},le()},lensMode:function(){return ie},unfocus:function(){gr=!1,St=!1,ut=null,je(null),pe=[0,0],ie==="scroll"&&(Se={at:kn,release:!0}),le()},focus:function(n){if(n==null){Lu.unfocus();return}var i=tt.get(n);if(!(!i||!dt(n))){if(gr=!1,St=!0,je(n),xu(),pe=[0,0],ie==="scroll"){var m=i.sim;Se={at:function(){return[m.x,m.y]},hold:!0}}else ne.style.cursor=Xt(Ie?vn(Ie):null);le()}},setStableFit:function(n){Yo=!!n,le()},pinLabel:function(n,i){var m=tt.get(n);m&&(m.labelPin=i===!1?0:typeof i=="number"?j(i,0,1):1,le())},positions:function(){for(var n={},i=0;i<be.length;i++)Tt(be[i])&&(n[be[i].id]=[be[i].x,be[i].y]);return n},hovered:function(){return ke},allowZoom:function(n){ar=vo&&!!n,ar?ne.addEventListener("wheel",yr,{passive:!1}):(ne.removeEventListener("wheel",yr),we=null)}};function Bu(){var n=$e.get(me);!n||!dt(me)||(Vo(1),Lu.focus(me),ie==="focus"&&(ut=n))}gs&&Bu();var Mt=null,Hn=!1,Sr=!1,wr=new Set;function ya(){return!Sr&&re.alpha()<D&&(Sr=!0,xu()),Sr}function cl(){if(ya()){if(wr.size>0&&re.alpha()<D&&(wr.clear(),Hn=!0),!pr||!(U.k>0)){Mt&&(Mt=null,re.freeze(null));return}var n=In();if(!(Mt&&!Hn&&Math.abs(n[0]-Mt.x)*U.k<f*Z&&Math.abs(n[1]-Mt.y)*U.k<f*J&&Math.abs(U.k/Mt.k-1)<f)){Hn=!1;for(var i=u*Z/2/U.k,m=u*J/2/U.k,g=new Set,x=0;x<be.length;x++){var T=be[x];T===ce||T.id===Un||gt.has(T.id)||wr.has(T.id)||(Math.abs(T.x-n[0])>i||Math.abs(T.y-n[1])>m)&&g.add(T.id)}Mt={x:n[0],y:n[1],k:U.k},re.freeze(g)}}}var zn=!1,ku=!1,Vt=performance.now(),Rr=!0;function $t(){!ku||zn||(ku=!1,Vt=performance.now()-v,requestAnimationFrame(Iu))}function le(){ot=!0,$t()}function Ea(){So(),cr.forEach(lu),le()}document.addEventListener("themechange",Ea);var Tr=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){Rr=n[n.length-1].isIntersecting,Rr&&$t()}):null;Tr&&Tr.observe(ne);function fl(){try{return Ke.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),Aa(),O(B,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function Iu(n){if(!zn){var i=j((n||performance.now())-Vt,0,50);Vt=n||performance.now(),ll();var m=Hs(i);if(m&&(ot=!0,Ot=!0),nl(),il(i)&&(ot=!0),sl(i),cl(),ce&&H){var g=pt(H.last[0],H.last[1]),x=Math.hypot(g[0]-ce.x,g[1]-ce.y);x>c/Math.max(U.k,1e-9)&&(Eu(),hn(.3)),ce.fx=ce.x=g[0],ce.fy=ce.y=g[1],at=[g[0],g[1]],re.focusCentre(at),ot=!0}var T=!1;qs();var I=Jo(1,Vt);if(it()||ce){var N=Vt-yu,P=Math.min(Zn(N,Rs,sr),Jo(0,Vt)),Y=ce?P:Math.min(Zn(N,ws,sr),I);re.settle(P,Y);var ee=l/Math.max(U.k,1e-9);T=P===0&&Y===0&&!re.focusOutOfBounds(ee)&&!re.focusOffRing(ee)}else re.settle(1,I),I===0&&(T=!0,re.alpha(0));if(!T&&re.alpha()>=re.alphaMin()&&(re.tick(),Xs(Vt),ot=!0,Ot=!0),rl(),ya(),dr&&(dr=!1,ks(),ot=!0),(ot||Fu)&&Rr&&fl()){ot=!1,$i(Te,U,X,rn),Dt.size>0&&ol(),Rt.length>0&&al(),St||(ie==="scroll"?gr&&je(js()):(ke!==null||Gn!==null||Wn&&wn)&&Ie&&!H&&Cu(Su(Ie)));var W=i/Cs,V=ke!==null?1:0;Dr=Jt(Dr,V,W),Fu=qi(Te,qe,W)||Dr!==V,Yt.hoveredId=ke,Yt.hoverAmount=Re(0,1,Dr),wu.x=X.cx,wu.y=X.cy,Yt.labelOpacity=Re(0,1,lr),Ji(Yt,pa),Ke.render(pa)}if(!zn){el();var Ae=Rr&&(ot||Fu)||m||wt.length>0||jt!==null||Nn.length>0||dr||!T&&re.alpha()>=re.alphaMin();Ae?requestAnimationFrame(Iu):ku=!0}}}if(typeof z.attach=="function")try{z.attach(Lu)}catch(n){console.error("[Graph] Director error:",n)}function Aa(){zn=!0,Au(),re.stop();for(var n=0;n<Rt.length;n++)Rt[n].resolve();for(var i=0;i<wt.length;i++)wt[i].resolve();Rt=[],wt=[],ne.removeEventListener("pointerdown",ua),ne.removeEventListener("pointermove",oa),ne.removeEventListener("pointerup",xr),ne.removeEventListener("pointercancel",xr),ne.removeEventListener("pointerleave",ca),ne.removeEventListener("wheel",yr),nu&&nu.removeEventListener("click",Bu),window.removeEventListener("pointermove",fa),document.documentElement.removeEventListener("mouseleave",ha),document.removeEventListener("themechange",Ea),Tr&&Tr.disconnect(),Ke.destroy()}return Iu(),Aa}var ae=[],Fe=[],Xe=0,Ye=0;function At(){for(var B=0;B<ae.length;B++)ae[B]();ae=[]}function tn(){Ye++;for(var B=0;B<Fe.length;B++)Fe[B]();Fe=[]}var fe=[],Cn=[],nr=null,rr=null,ur=null;function fs(B,oe){for(var K=B.composedPath?B.composedPath():[B.target],z=0;z<K.length;z++)if(K[z].matches&&K[z].matches(oe))return!0;return!1}function Vr(){tn();for(var B=0;B<fe.length;B++){fe[B].classList.remove("active");var oe=fe[B].closest(".sidebar");oe&&(oe.style.zIndex="")}}function Sn(){for(var B=0;B<fe.length;B++)if(fe[B].classList.contains("active"))return!0;return!1}function $r(){tn();for(var B=Ye,oe=b(),K=0;K<fe.length;K++){var z=fe[K];z.classList.add("active");var Ve=z.closest(".sidebar");Ve&&(Ve.style.zIndex="1");var me=z.querySelector(".global-graph-container");me&&(function(Kr){ze(Kr,oe,void 0).then(function(lt){B!==Ye?lt():Fe.push(lt)}).catch(function(lt){console.error("[Graph] Global render error:",lt)})})(me)}}function fo(){Sn()?Vr():$r()}function mo(){At();var B=++Xe,oe=b();Q(oe);for(var K=document.querySelectorAll(".graph-container"),z=0;z<K.length;z++)(function(Ve){ze(Ve,oe,B).then(function(me){B===Xe&&ae.push(me)}).catch(function(me){console.error("[Graph] Local render error:",me)})})(K[z])}function or(B){var oe=B.detail?B.detail.url:b();if(Q(Bt(oe)),mo(),fe=Array.from(document.querySelectorAll(".global-graph-outer")),ur)for(var K=0;K<Cn.length;K++)Cn[K].removeEventListener("click",ur);Cn=Array.from(document.querySelectorAll(".global-graph-icon")),ur=function(){fo()};for(var K=0;K<Cn.length;K++)Cn[K].addEventListener("click",ur);nr&&document.removeEventListener("click",nr),nr=function(z){Sn()&&!fs(z,".global-graph-container, .global-graph-icon")&&Vr()},document.addEventListener("click",nr),rr&&document.removeEventListener("keydown",rr),rr=function(z){if(z.key==="Escape"){Sn()&&Vr();return}z.key==="g"&&(z.ctrlKey||z.metaKey)&&!z.shiftKey&&(z.preventDefault(),fo())},document.addEventListener("keydown",rr),Sn()&&$r()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){or({detail:{url:b()}})}):or({detail:{url:b()}}),document.addEventListener("prenav",function(){At(),tn()}),document.addEventListener("nav",or),document.addEventListener("render",or),window.quartzGraph={version:1,recolours:!0,render:function(B,oe,K){return ze(B,oe,void 0,K||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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