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
var graph_inline_default = 'var ol=Object.defineProperty;var al=(e,t,r)=>t in e?ol(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Mr=(e,t,r)=>al(e,typeof t!="symbol"?t+"":t,r);var gc=Object.hasOwnProperty;var Aa,pe,Ca,il,Pt,ba,Sa,wa,Bu,Br,Jn,Ra,Nu,Iu,Pu,sl,Ta={},Ir=[],ll=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Nr=Array.isArray;function yt(e,t){for(var r in t)e[r]=t[r];return e}function Gu(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function ku(e,t,r,o,a){var s={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Ca,__i:-1,__u:0};return a==null&&pe.vnode!=null&&pe.vnode(s),s}function En(e){return e.children}function kr(e,t){this.props=e,this.context=t}function yn(e,t){if(t==null)return e.__?yn(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?yn(e):null}function cl(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],s=yt({},t);s.__v=t.__v+1,pe.vnode&&pe.vnode(s),ka(e.__P,s,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??yn(t),!!(32&t.__u),a),s.__v=t.__v,s.__.__k[s.__i]=s,ml(o,s,a),t.__e=t.__=null,s.__e!=r&&Ma(s)}}function Ma(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Ma(e)}function xa(e){(!e.__d&&(e.__d=!0)&&Pt.push(e)&&!Pr.__r++||ba!=pe.debounceRendering)&&((ba=pe.debounceRendering)||Sa)(Pr)}function Pr(){try{for(var e,t=1;Pt.length;)Pt.length>t&&Pt.sort(wa),e=Pt.shift(),t=Pt.length,cl(e)}finally{Pt.length=Pr.__r=0}}function La(e,t,r,o,a,s,l,c,d,h,p){var u,f,D,_,b,y,k,F=o&&o.__k||Ir,L=t.length;for(d=fl(r,t,F,d,L),u=0;u<L;u++)(D=r.__k[u])!=null&&(f=D.__i!=-1&&F[D.__i]||Ta,D.__i=u,y=ka(e,D,f,a,s,l,c,d,h,p),_=D.__e,D.ref&&f.ref!=D.ref&&(f.ref&&Ou(f.ref,null,D),p.push(D.ref,D.__c||_,D)),b==null&&_!=null&&(b=_),(k=!!(4&D.__u))||f.__k===D.__k?(d=Ba(D,d,e,k),k&&f.__e&&(f.__e=null)):typeof D.type=="function"&&y!==void 0?d=y:_&&(d=_.nextSibling),D.__u&=-7);return r.__e=b,d}function fl(e,t,r,o,a){var s,l,c,d,h,p=r.length,u=p,f=0;for(e.__k=new Array(a),s=0;s<a;s++)(l=t[s])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[s]=ku(null,l,null,null,null):Nr(l)?l=e.__k[s]=ku(En,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[s]=ku(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[s]=l,d=s+f,l.__=e,l.__b=e.__b+1,c=null,(h=l.__i=dl(l,r,d,u))!=-1&&(u--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(a>p?f--:a<p&&f++),typeof l.type!="function"&&(l.__u|=4)):h!=d&&(h==d-1?f--:h==d+1?f++:(h>d?f--:f++,l.__u|=4))):e.__k[s]=null;if(u)for(s=0;s<p;s++)(c=r[s])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=yn(c)),Na(c,c));return o}function Ba(e,t,r,o){var a,s;if(typeof e.type=="function"){for(a=e.__k,s=0;a&&s<a.length;s++)a[s]&&(a[s].__=e,t=Ba(a[s],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=yn(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function dl(e,t,r,o){var a,s,l,c=e.key,d=e.type,h=t[r],p=h!=null&&(2&h.__u)==0;if(h===null&&c==null||p&&c==h.key&&d==h.type)return r;if(o>(p?1:0)){for(a=r-1,s=r+1;a>=0||s<t.length;)if((h=t[l=a>=0?a--:s++])!=null&&(2&h.__u)==0&&c==h.key&&d==h.type)return l}return-1}function ya(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||ll.test(t)?r:r+"px"}function Lr(e,t,r,o,a){var s,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||ya(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||ya(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")s=t!=(t=t.replace(Ra,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+s]=r,r?o?r[Jn]=o[Jn]:(r[Jn]=Nu,e.addEventListener(t,s?Pu:Iu,s)):e.removeEventListener(t,s?Pu:Iu,s);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Ea(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Br]==null)t[Br]=Nu++;else if(t[Br]<r[Jn])return;return r(pe.event?pe.event(t):t)}}}function ka(e,t,r,o,a,s,l,c,d,h){var p,u,f,D,_,b,y,k,F,L,E,T,M,R,v,A,S=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),s=[c=t.__e=r.__e]),(p=pe.__b)&&p(t);e:if(typeof S=="function"){u=l.length;try{if(F=t.props,L=S.prototype&&S.prototype.render,E=(p=S.contextType)&&o[p.__c],T=p?E?E.props.value:p.__:o,r.__c?k=(f=t.__c=r.__c).__=f.__E:(L?t.__c=f=new S(F,T):(t.__c=f=new kr(F,T),f.constructor=S,f.render=pl),E&&E.sub(f),f.state||(f.state={}),f.__n=o,D=f.__d=!0,f.__h=[],f._sb=[]),L&&f.__s==null&&(f.__s=f.state),L&&S.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=yt({},f.__s)),yt(f.__s,S.getDerivedStateFromProps(F,f.__s))),_=f.props,b=f.state,f.__v=t,D)L&&S.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),L&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(L&&S.getDerivedStateFromProps==null&&F!==_&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(F,T),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(F,f.__s,T)===!1){t.__v!=r.__v&&(f.props=F,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(O){O&&(O.__=t)}),Ir.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&l.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(F,f.__s,T),L&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(_,b,y)})}if(f.context=T,f.props=F,f.__P=e,f.__e=!1,M=pe.__r,R=0,L)f.state=f.__s,f.__d=!1,M&&M(t),p=f.render(f.props,f.state,f.context),Ir.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,M&&M(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++R<25);f.state=f.__s,f.getChildContext!=null&&(o=yt(yt({},o),f.getChildContext())),L&&!D&&f.getSnapshotBeforeUpdate!=null&&(y=f.getSnapshotBeforeUpdate(_,b)),v=p!=null&&p.type===En&&p.key==null?Pa(p.props.children):p,c=La(e,Nr(v)?v:[v],t,r,o,a,s,l,c,d,h),f.base=t.__e,t.__u&=-161,f.__h.length&&l.push(f),k&&(f.__E=f.__=null)}catch(O){if(l.length=u,t.__v=null,d||s!=null){if(O.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;s!=null&&(s[s.indexOf(c)]=null),t.__e=c}else if(s!=null)for(A=s.length;A--;)Gu(s[A])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),O.then||Ia(t),pe.__e(O,t,r)}}else s==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=hl(r.__e,t,r,o,a,s,l,d,h);return(p=pe.diffed)&&p(t),128&t.__u?void 0:c}function Ia(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Ia))}function ml(e,t,r){for(var o=0;o<r.length;o++)Ou(r[o],r[++o],r[++o]);pe.__c&&pe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(s){s.call(a)})}catch(s){pe.__e(s,a.__v)}})}function Pa(e){return typeof e!="object"||e==null||e.__b>0?e:Nr(e)?e.map(Pa):e.constructor!==void 0?null:yt({},e)}function hl(e,t,r,o,a,s,l,c,d){var h,p,u,f,D,_,b,y=r.props||Ta,k=t.props,F=t.type;if(F=="svg"?a="http://www.w3.org/2000/svg":F=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),s!=null){for(h=0;h<s.length;h++)if((D=s[h])&&"setAttribute"in D==!!F&&(F?D.localName==F:D.nodeType==3)){e=D,s[h]=null;break}}if(e==null){if(F==null)return document.createTextNode(k);e=document.createElementNS(a,F,k.is&&k),c&&(pe.__m&&pe.__m(t,s),c=!1),s=null}if(F==null)y===k||c&&e.data==k||(e.data=k);else{if(s=F=="textarea"&&k.defaultValue!=null?null:s&&Aa.call(e.childNodes),!c&&s!=null)for(y={},h=0;h<e.attributes.length;h++)y[(D=e.attributes[h]).name]=D.value;for(h in y)D=y[h],h=="dangerouslySetInnerHTML"?u=D:h=="children"||h in k||h=="value"&&"defaultValue"in k||h=="checked"&&"defaultChecked"in k||Lr(e,h,null,D,a);for(h in k)D=k[h],h=="children"?f=D:h=="dangerouslySetInnerHTML"?p=D:h=="value"?_=D:h=="checked"?b=D:c&&typeof D!="function"||y[h]===D||Lr(e,h,D,y[h],a);if(p)c||u&&(p.__html==u.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(u&&(e.innerHTML=""),La(t.type=="template"?e.content:e,Nr(f)?f:[f],t,r,o,F=="foreignObject"?"http://www.w3.org/1999/xhtml":a,s,l,s?s[0]:r.__k&&yn(r,0),c,d),s!=null)for(h=s.length;h--;)Gu(s[h]);c&&F!="textarea"||(h="value",F=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[h]||F=="progress"&&!_||F=="option"&&_!=y[h])&&Lr(e,h,_,y[h],a),h="checked",b!=null&&b!=e[h]&&Lr(e,h,b,y[h],a))}return e}function Ou(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){pe.__e(a,r)}}function Na(e,t,r){var o,a;if(pe.unmount&&pe.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Ou(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(s){pe.__e(s,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Na(o[a],t,r||typeof e.type!="function");r||Gu(e.__e),e.__c=e.__=e.__e=void 0}function pl(e,t,r){return this.constructor(e,r)}Aa=Ir.slice,pe={__e:function(e,t,r,o){for(var a,s,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((s=a.constructor)&&s.getDerivedStateFromError!=null&&(a.setState(s.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(c){e=c}throw e}},Ca=0,il=function(e){return e!=null&&e.constructor===void 0},kr.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=yt({},this.state),typeof e=="function"&&(e=e(yt({},r),this.props)),e&&yt(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),xa(this))},kr.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),xa(this))},kr.prototype.render=En,Pt=[],Sa=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,wa=function(e,t){return e.__v.__b-t.__v.__b},Pr.__r=0,Bu=Math.random().toString(8),Br="__d"+Bu,Jn="__a"+Bu,Ra=/(PointerCapture)$|Capture$/i,Nu=0,Iu=Ea(!1),Pu=Ea(!0),sl=0;function Nt(e){let t=_l(Dl(e,"index"),!0);return t.length===0?"/":t}function Ga(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Uu(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Gr(e,t){let r=t??Uu(),o=e.startsWith("/")?e:"/"+e;return r+o}function gl(e,t){return e===t||e.endsWith("/"+t)}function Dl(e,t){return gl(e,t)&&(e=e.slice(0,-t.length)),e}function _l(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Oa(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Ua(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Or(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function tn(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function Wu(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function X(e,t,r){return Math.min(r,Math.max(t,e))}function de(e,t,r){return e+(t-e)*r}function Ce(e,t,r){let o=X((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Ur(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Fl(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Va=8;function bl(e,t,r,o=Va){let a=t,s=r,l=-1,c=-1;for(let d=0;d<r;d++){let h=d*t*4;for(let p=0;p<t;p++)e[h+p*4+3]<=o||(p<a&&(a=p),p>l&&(l=p),d<s&&(s=d),c=d)}return l<0?null:{x:a,y:s,width:l-a+1,height:c-s+1}}var xl=4096*4096;function $a(e,t,r=1){let o=X(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>xl;)a/=2;return a}function yl(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Wa(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var El={disc:.9,diamond:1},Al=.98;function Cl(e,t,r,o,a=Va){let s=bl(e,t,r,a);if(!s)return null;let l=s.x+s.width/2,c=s.y+s.height/2,d=0,h=0;for(let p=s.y;p<s.y+s.height;p++){let u=p*t*4,f=Math.abs(p+.5-c)+.5;for(let D=s.x;D<s.x+s.width;D++){if(e[u+D*4+3]<=a)continue;h++;let _=Math.abs(D+.5-l)+.5,b=o==="diamond"?_+f:Math.hypot(_,f);b>d&&(d=b)}}return{bounds:s,cover:h/(s.width*s.height),reach:d}}function Sl(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*El[e.shape]}var Wr=128;function Ka(e,t,r){let o=yl(e),a=o?o[0]/o[1]:1,s=a>=1?Wr:Math.max(1,Math.round(Wr*a)),l=a>=1?Math.max(1,Math.round(Wr/a)):Wr,c={x:0,y:0,width:s,height:l},d=Wa(s,l,{willReadFrequently:!0}),h=Wa(t,t);if(!d||!h)return null;try{d[1].drawImage(e,0,0,s,l)}catch{return null}let p=null;try{p=Cl(d[1].getImageData(0,0,s,l).data,s,l,r.shape)}catch{}let u,f,D;if(p&&p.cover<Al&&p.reach>0)u=t/2*Sl(r)/p.reach,f=p.bounds.x+p.bounds.width/2,D=p.bounds.y+p.bounds.height/2;else{let _=Fl(p?p.bounds:c);u=t/_.width,f=_.x+_.width/2,D=_.y+_.height/2}try{h[1].drawImage(e,t/2-f*u,t/2-D*u,s*u,l*u)}catch{return null}return h[0]}var wl={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Ha(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=wl[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var za=512;function Xa(e){return String(Math.round(e*1e3)/1e3)}function Rl(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,s=e.slice(o,a),l=new Map;for(let f of s.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))l.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=Ha(l.get("width")),d=Ha(l.get("height"));if(c!==null&&d!==null)return e;let h=(l.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),p=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;p!==null?c!==null?d=c/p:d!==null?c=d*p:(c=p>=1?za:za*p,d=c/p):(c=c??300,d=d??150);let u=s.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Xa(c)}" height="${Xa(d)}"`);return e.slice(0,o)+u+e.slice(a)}function Tl(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Ml(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Tl(e,r.type)){let o=Rl(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function Ya(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var ja=new Map;function qa(e){let t=ja.get(e);return t||(t=Ml(e).then(r=>Ya(r,!1),()=>Ya(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),ja.set(e,t)),t}function Ll(e,t,r){let o=e.map((p,u)=>u).sort((p,u)=>(t[u]??0)-(t[p]??0)),a=new Array(e.length).fill(0),s=new Array(e.length).fill(0),l=0,c=0,d=0,h=0;for(let p of o){let u=e[p]??0,f=t[p]??0;l>0&&l+u>r&&(c+=d,l=0,d=0),a[p]=l,s[p]=c,l+=u,d=Math.max(d,f),h=Math.max(h,l)}return{x:a,y:s,width:h,height:c+d}}var Bl=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function kl(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function Qa(e,t,r){let o=[],a=[],s=0;for(let l of e){let c=a.length>0&&l.spaced?r+l.width:l.width;a.length>0&&s+c>t?(o.push(a),a=[l],s=l.width):(a.push(l),s+=c)}return a.length>0&&o.push(a),o}function Il(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let l of e.split(/\\s+/)){if(l==="")continue;let c=[];if(r(l)<=t)c.push(l);else for(let d of l.match(Bl)??[l])r(d)<=t?c.push(d):c.push(...kl(d));c.forEach((d,h)=>o.push({text:d,width:r(d),spaced:h===0}))}if(o.length===0)return[e];let a=r(" "),s=Qa(o,t,a);if(s.length>1){let l=0,c=0;for(let p of o)l+=p.width,c=Math.max(c,p.width);let d=Math.max(c,l/s.length),h=t;for(let p=0;p<20&&h-d>.25;p++){let u=(d+h)/2,f=Qa(o,u,a);f.length<=s.length?(s=f,h=u):d=u}}return s.map(l=>l.map((c,d)=>d>0&&c.spaced?" "+c.text:c.text).join(""))}var Hr=4;function Za(e,t,r,o,a,s=2,l=0){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,s)*Math.max(o,1)),p=null;for(;;){let u=t*h;d.font=`${u}px ${r}`;let f=d.measureText("Mg"),D=f.fontBoundingBoxAscent||u*.8,_=f.fontBoundingBoxDescent||u*.25,b=Math.ceil(D+_),y=Math.min(b,Math.ceil(u*1.2)),k=R=>d.measureText(R).width;p??(p=e.map(R=>Il(R,l*h,k)));let F=p.map(R=>R.map(v=>Math.ceil(k(v)))),L=F.map(R=>Math.max(0,...R)),E=p.map(R=>b+(R.length-1)*y),T=Ll(L.map(R=>R+2*Hr),E.map(R=>R+2*Hr),a);if((T.width>a||T.height>a)&&h>.25){h*=.75;continue}c.width=X(T.width,1,a),c.height=X(T.height,1,a),d.font=`${u}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let M=p.map((R,v)=>{let A=(T.x[v]??0)+Hr,S=(T.y[v]??0)+Hr,O=L[v]??0,K=E[v]??0;return R.forEach((C,P)=>{let q=Math.round((O-(F[v]?.[P]??O))/2);d.fillText(C,A+q,S+P*y+D)}),{u0:A/c.width,v0:S/c.height,u1:(A+O)/c.width,v1:(S+K)/c.height,w:O/h,h:K/h}});return{canvas:c,rects:M}}}var zr={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:0,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},Ja={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3,stopAfter:10,stopEnergy:.001};function Hu(e){return(Math.pow(.01,1-X(e,0,1))-.01)/(1-.01)}function ei(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function ti(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function ni(e,t){return X(Math.log2(e)+1-t,0,1)}function oi(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:s,nodeSize:l}=e,c=e.hideTags===!0,d=e.showTags&&!c,h=v=>c&&v!==o&&v.startsWith("tags/"),p=[],u=new Set,f=new Set,D=new Set([...t.keys()].filter(v=>!h(v)));function _(v,A){let S=v+`\n`+A;v===A||u.has(S)||(u.add(S),p.push({source:v,target:A}))}t.forEach((v,A)=>{if(D.has(A)){for(let S of v.links??[]){let O=Nt(S);D.has(O)&&_(A,O)}if(d)for(let S of v.tags??[]){if(s.includes(S))continue;let O=Nt("tags/"+S);f.add(O),_(A,O)}}});let b=new Map;for(let v in r){let A=Nt(v);if(D.has(A))for(let S of r[v]??[])!S||typeof S.url!="string"||(b.has(S.url)||b.set(S.url,S.text||S.url),_(A,S.url))}let y=new Map;for(let v of p)y.set(v.source,(y.get(v.source)??0)+1),y.set(v.target,(y.get(v.target)??0)+1);let k=new Set;if(a>=0){let v=[o],A=new Set([o]);for(let S=0;S<=a&&v.length>0;S++){let O=[];for(let K of v){k.add(K);for(let C of p)C.source===K&&!A.has(C.target)&&(A.add(C.target),O.push(C.target)),C.target===K&&!A.has(C.source)&&(A.add(C.source),O.push(C.source))}v=O}}else D.forEach(v=>k.add(v)),f.forEach(v=>k.add(v)),b.forEach((v,A)=>k.add(A));let F=e.linkImages??{},L=e.imageSize??1,E=v=>{let A=Object.prototype.hasOwnProperty.call(F,v)?F[v]:void 0;return typeof A=="string"&&A!==""?A:void 0},T=[],M=new Map;k.forEach(v=>{let A=b.has(v),S=!A&&v.startsWith("tags/"),O=A?b.get(v)??v:S?"#"+v.substring(5):t.get(v)?.title||v,K=E(v),C=ti(y.get(v)??0,l),P={id:v,text:O,external:A,tag:S,radius:K?C*L:C};K&&(P.image=K),T.push(P),M.set(v,P)});let R=[];for(let v of p){let A=M.get(v.source),S=M.get(v.target);A&&S&&R.push({source:A,target:S})}return{nodes:T,links:R,linkKeys:u}}function ai(e,t,r,o){return e*(1-t*Math.max(r,o))}function Pl(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function ri(e,t,r){let o=e.map(s=>t.size===0||t.has(s.source.id)===t.has(s.target.id)),a=new Map;return e.forEach((s,l)=>{o[l]&&(a.set(s.source.id,(a.get(s.source.id)??0)+1),a.set(s.target.id,(a.get(s.target.id)??0)+1))}),e.map((s,l)=>o[l]?r/Math.min(a.get(s.source.id)??1,a.get(s.target.id)??1):0)}function ui(e){let t=[],r=null,o=Math.random,a=[];function s(){a=(r??[t]).map(c=>{let d=e();return d.initialize?.(c,o),d})}let l=(c=>{for(let d of a)d(c)});return l.initialize=(c,d)=>{t=c,d&&(o=d),s()},l.setGroups=c=>{r=c,s()},l}function Nl(e){let t=[],r=new Set,o=null,a=(s=>{let l=e*s;for(let c of t){let d=o!==null&&r.has(c.id)?o:null;c.vx=(c.vx??0)+((d?d[0]:0)-(c.x??0))*l,c.vy=(c.vy??0)+((d?d[1]:0)-(c.y??0))*l}});return a.initialize=s=>{t=s},a.setFocus=(s,l)=>{r=s,o=s.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function zu(e,t,r){return e>t?r>0?1-Ce(t,t+r,e):0:1}function Gl(){let e=[],t=new Set,r=1,o=1,a=(s=>{if(!(r===1&&o===1))for(let l of e){let c=t.has(l.id)?r:o;l.vx=(l.vx??0)*c,l.vy=(l.vy??0)*c}});return a.initialize=s=>{e=s},a.setFactors=(s,l,c)=>{t=s,r=X(l,0,1),o=X(c,0,1)},a}function ii(e,t,r,o){let a=[],s=(l=>{if(t())for(let c of a){let[d,h]=r(c);d!==0&&(c.vx=(c.vx??0)+d*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return s.initialize=l=>{a=l},s.outside=(l=0)=>{if(!t())return!1;for(let c of a){let[d,h]=r(c);if(o(d,h,l))return!0}return!1},s}function Ol(e=.25){let t=new Set,r=null,o=[0,0],s=ii(e,()=>r!==null,l=>{if(o[0]=0,o[1]=0,!r||l.fx!=null||!t.has(l.id))return o;let c=l.x??0,d=l.y??0;return o[0]=X(c,r[0],r[2])-c,o[1]=X(d,r[1],r[3])-d,o},(l,c,d)=>Math.abs(l)>d||Math.abs(c)>d);return s.setBounds=(l,c)=>{t=l,r=l.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},s}function Ul(){let e=new Set,t=(r=>{e.forEach(o=>{o.vx=0,o.vy=0})});return t.setStill=r=>{e=r},t}function Wl(e,t,r){let a=r*r,s=[],l=null,c=Math.random,d=null,h=0,p=()=>(c()-.5)*1e-6;function u(_){let b=0;if(_.length){let y=0,k=0,F=0;for(let L=0;L<4;L++){let E=_[L],T=E?Math.abs(E.value):0;E&&T&&(b+=E.value,y+=T,k+=T*E.x,F+=T*E.y)}_.x=k/y,_.y=F/y}else{let y=_;_.x=_.data.x??0,_.y=_.data.y??0;do b+=t;while(y=y.next)}_.value=b}function f(_,b,y,k){if(!_.value||!d)return!0;let F=_.x-(d.x??0),L=_.y-(d.y??0),E=k-b,T=F*F+L*L;if(E*E/.81<T)return F===0&&(F=p(),T+=F*F),L===0&&(L=p(),T+=L*L),T<a&&(T=Math.sqrt(a*T)),d.vx=(d.vx??0)+F*_.value*h/T,d.vy=(d.vy??0)+L*_.value*h/T,!0;if(_.length)return!1;F===0&&(F=p(),T+=F*F),L===0&&(L=p(),T+=L*L),T<a&&(T=Math.sqrt(a*T));let M=_;do{let R=t*h/T;d.vx=(d.vx??0)+F*R,d.vy=(d.vy??0)+L*R}while(M=M.next);return!1}let D=(_=>{if(l){h=_;for(let b of s)d=b,l.visit(f);d=null}});return D.initialize=(_,b)=>{b&&(c=b)},D.setNodes=(_,b)=>{s=b.length>0?_:[],l=b.length>0?e.quadtree(b,y=>y.x??0,y=>y.y??0).visitAfter(u):null},D}function si(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),s=Math.max(t.shown,a),l=f=>Math.max(1,Math.floor(t.fits(f))||0);if(l(s)>=e){let f=a,D=s;if(l(f)>=e)return[{radius:f,count:e}];for(let _=0;_<30;_++){let b=(f+D)/2;l(b)>=e?D=b:f=b}return[{radius:D,count:e}]}let c=f=>{let D=t.next?t.next(f):NaN;return Math.max(f+o,Number.isFinite(D)?D:0)},d=[s];for(;;){let f=d[d.length-1];if(c(a)>f)break;let D=a,_=f;for(let b=0;b<30;b++){let y=(D+_)/2;c(y)<=f?D=y:_=y}d.push(D)}let h=[],p=e;for(let f=d.length-1;f>=0&&p>0;f--){let D=Math.min(p,l(d[f]));h.push({radius:d[f],count:D}),p-=D}let u=Math.max(s+o,t.hidden||0);for(;p>0;){let f=Math.min(p,Math.max(1,Math.floor(2*Math.PI*u/o)));h.push({radius:u,count:f}),p-=f,u+=o}return h}function li(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let s=e.x??0,l=e.y??0,c=t.map(_=>({id:_.id,theta:Math.atan2((_.y??0)-l,(_.x??0)-s)})).sort((_,b)=>_.theta-b.theta),d=r.filter(_=>_>0),h=d.reduce((_,b)=>_+b,0),p=[];d.forEach((_,b)=>{for(let y=0;y<_;y++)p.push({at:(y+(b+.5)/d.length)/_,ring:b})});for(let _=h;_<a;_++)p.push({at:(_-h+.5)/Math.max(a-h,1),ring:d.length-1});p.sort((_,b)=>_.at-b.at);let u=0,f=0;c.forEach((_,b)=>{let y=2*Math.PI*p[b].at;u+=Math.cos(_.theta-y),f+=Math.sin(_.theta-y)});let D=Math.hypot(u,f)>1e-9?Math.atan2(f,u):0;return c.forEach((_,b)=>{o.set(_.id,{angle:D+2*Math.PI*p[b].at,ring:Math.max(p[b].ring,0)})}),o}function Hl(e=.1){let t=null,r=null,o=[],a=[0,0],l=ii(e,()=>t!==null&&r!==null,c=>{a[0]=0,a[1]=0;let d=t&&r&&c.fx==null?r.get(c.id):void 0;if(!d||!t)return a;let h=o[d.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*h-(c.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*h-(c.y??0),a},(c,d,h)=>Math.hypot(c,d)>h);return l.setRing=(c,d,h)=>{let p=c&&d&&d.size>0&&h.length>0&&h.every(u=>Number.isFinite(u)&&u>=0);t=p?c:null,r=p?d:null,o=p?h:[]},l}function Xu(e,t,r){let o=ri(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((F,L)=>o[L]),s=ui(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=Nl(r.centreStrength),c=new Set,d=ui(()=>e.forceCollide(F=>Math.max(60,F.radius)).strength(.5)),h=Wl(e,r.chargeStrength,30),p=Gl(),u=Hl(),f=Ol(),D=Ul(),_=new Set,b=new Set,y=e.forceSimulation(t.nodes).force("charge",s).force("stillCharge",h).force("centre",l).force("link",a).force("collide",d).force("settle",p).force("ring",u).force("bounds",f).force("hold",D);function k(){let F=new Set;if(b.size>0)for(let M of t.nodes)b.has(M.id)&&!c.has(M.id)&&M.fx==null&&F.add(M);let L=F.size>0?t.nodes.filter(M=>!F.has(M)):t.nodes,E=Pl(L,_);s.setGroups(E),d.setGroups(E);let T=_.size>0?L.filter(M=>!_.has(M.id)):L;h.setNodes(T,[...F]),D.setStill(F),o=ri(t.links,_,r.linkStrength),F.size>0&&t.links.forEach((M,R)=>{F.has(M.source)&&F.has(M.target)&&(o[R]=0)}),a.strength((M,R)=>o[R])}return y.isolate=(F,L=!0)=>{c=F,l.setFocus(c,null),p.setFactors(c,1,1);let E=L?F:new Set;b.size===0&&E.size===_.size&&[...E].every(T=>_.has(T))||(_=E,k())},y.freeze=F=>{let L=F??new Set;L.size===0&&b.size===0||(b=L,k())},y.focusCentre=F=>{l.setFocus(c,F)},y.settle=(F,L)=>{p.setFactors(c,F,L)},y.focusBounds=(F,L=new Set)=>{f.setBounds(L,F)},y.focusOutOfBounds=(F=0)=>f.outside(F),y.focusRing=(F,L,E)=>{u.setRing(F,L,E)},y.focusOffRing=(F=0)=>u.outside(F),y}function An(e){return Math.min(e.margin,e.width/2,e.height/2)}function di(e,t,r){let o=An(e);return[X(t,o,e.width-o),X(r,o,e.height-o)]}function mi(e,t,r){let o=An(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function hi(e,t){return Math.max(e==="focus"?.05:1,t)}function pi(e){return hi(e.mode,e.magnification)}var Yu={m:1,a:0};function vi(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Yu.m=hi(e.mode,t.magnification),Yu.a=Math.min(1,t.amount),Yu)}function Xr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function ci(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function fi(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function zl(e,t){return e*t/((e-1)*t+1)}function Xl(e,t,r){let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Cn(e,t,r,o={x:0,y:0,scale:1}){let a=pi(e),s=vi(e),l=t-e.cx,c=r-e.cy,d=Math.hypot(l,c);if(d<1e-9){let _=b=>b<1?1/b:b;return o.x=e.cx,o.y=e.cy,o.scale=s?de(_(a),_(s.m),s.a):_(a),o}let h=l/d,p=c/d,u=mi(e,h,p),f=d/u,D;if(e.mode==="focus"){if(D=Xr(a,f),o.scale=fi(a,f,D),s){let _=Xr(s.m,f);D=de(D,_,s.a),o.scale=de(o.scale,fi(s.m,f,_),s.a)}}else D=zl(a,f),o.scale=Xl(a,f,D);return o.x=e.cx+h*D*u,o.y=e.cy+p*D*u,o}function er(e,t,r){let o=pi(e),a=t-e.cx,s=r-e.cy,l=Math.hypot(a,s);if(l<1e-9)return[e.cx,e.cy];let c=a/l,d=s/l,h=mi(e,c,d),p,u=vi(e);if(u){let f=l/h,D=0,_=f>1?ci(Math.max(o,u.m),f):1;for(let b=0;b<50;b++){let y=(D+_)/2;de(Xr(o,y),Xr(u.m,y),u.a)<f?D=y:_=y}p=(D+_)/2}else if(e.mode==="focus")p=ci(o,l/h);else{let f=o>1?o/(o-1)*.999999999:1/0,D=Math.min(l/h,f);p=D/(o-(o-1)*D)}return[e.cx+c*p*h,e.cy+d*p*h]}function tr(e,t){return!(e>1+1e-9)||!(t>0)?1:X((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function gi(e,t){let r=An(e),o=X(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function ju(e){return 2/3*e}function Di(e,t){return t>0?Ce(ju(t),t,e):1}function Yr(e,t,r,o,a,s){let l=Math.max(r-e,0,e-a),c=Math.max(o-t,0,t-s);return Math.hypot(l,c)}function Vu(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Yl=.7;function _i(e,t){return t>0?1-Ce(Yl*t,t,e):1}function Fi(e){return Math.min(16,.25*e)}function $u(e,t,r,o=1){if(!(r>0)||!(o>0))return e;let a=X(t/r,-1,1);return e*t>=0?o>1?e*(1+(o-1)*a*a):e:e*Math.max(0,1-o*a*a)}var Sn=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var bi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Sn}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,xi=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,yi=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Ei(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Ai}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Et=2048,Ai=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Et}, i / ${Et}), 0);\n}`,Ci=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Sn}\n${Ai}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Si=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,wi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Sn}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Ri=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Ti=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Sn}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Mi=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Li=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${Sn}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Bi=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,ki=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Sn}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Ii=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Gt=class{constructor(t,r=64){Mr(this,"stride",t);Mr(this,"data");Mr(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},nr=13,qu=4,Qu=8,Zu=9,Ju=14,eo=9,Ui=0,to=1,ze=.001,jl=.8,Vl=5,$l=10,Kl=.15,ql=[0,0,0,.25];function Ql(e){return Wu(e.light)>Wu(e.dark)?[...e.light,1]:ql}var no=24;function Wi(e,t,r=0){if(e.count===0)return null;let o=e.data,a=1/0,s=1/0,l=-1/0,c=-1/0;for(let d=0;d<e.count*nr;d+=nr){let h=Math.max(o[d+5],o[d+6],r)+t;a=Math.min(a,Math.min(o[d+1],o[d+3])-h),l=Math.max(l,Math.max(o[d+1],o[d+3])+h),s=Math.min(s,Math.min(o[d+2],o[d+4])-h),c=Math.max(c,Math.max(o[d+2],o[d+4])+h)}return[a,s,l,c]}var Zl=0,Pi=1,Ni=2,Jl=3;function Ku(){return{glow:0,field:new Gt(nr),cells:new Gt(qu),lines:new Gt(Qu),arrows:new Gt(Zu),nodes:new Gt(Ju)}}function ro(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Ku(),Ku(),Ku()],labels:new Gt(eo)}}function nn(e){return Math.sqrt(Math.min(e,2))}var ec={hideScale:0,labelRadius:0};function tc(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function Hi(e,t,r,o=ec){let a=nn(t.k);for(let s of e){let l=s.screen;Cn(r,(s.sim.x??0)*t.k+t.x,(s.sim.y??0)*t.k+t.y,l),l.visibility=Di(l.scale,o.hideScale),l.scale*=a,l.labelRange=_i(Math.hypot(l.x-r.cx,l.y-r.cy),o.labelRadius);let c=s.reveal??1;c<1&&(l.visibility*=Ce(0,1,c),s.revealPop&&(l.scale*=tc(c)))}}function uo(e){return e<=1?e:Math.sqrt(e)}function zi(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let s of e){if(s.screen.visibility<=ze)continue;let l=Math.hypot(s.screen.x-t,s.screen.y-r)-Ot(s);l>=o||a.set(s.sim.id,1-Ce(0,o,l))}return a}function oo(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function Xi(e,t,r){let o=!1,a=s=>{let l=s.active?1:0,c=rn(s.highlight??0,l,r);s.highlight=c,c!==l&&(o=!0)};for(let s of e)a(s);for(let s of t)a(s);return o}function rn(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function wn(e){return e.highlight===void 0?e.active?1:0:Ce(0,1,e.highlight)}function nc(e,t){let r=1-X(t,0,1);return e?[0,r,1]:[r<1-ze?1:0,r,0]}function Ot(e){return e.sim.radius*e.screen.scale}function ao(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Ot(e)+4}function Yi(e,t,r,o=()=>!0){let a=null,s=1/0;for(let l of e){if(!o(l)||!ao(l,t,r))continue;let c=Math.hypot(t-l.screen.x,r-l.screen.y);c<s&&(a=l,s=c)}return a}function io(e,t,r,o=null){return o&&ao(o,t,r)?o:Yi(e,t,r)}function rc(e,t,r,o,a,s){let l=a-r,c=s-o,d=l*l+c*c,h=d>0?X(((e-r)*l+(t-o)*c)/d,0,1):0;return Math.hypot(e-(r+h*l),t-(o+h*c))}function uc(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let s=a.source.screen,l=a.target.screen;s.visibility<.5&&l.visibility<.5||(o=Math.min(o,rc(t,r,s.x,s.y,l.x,l.y)))}return o}function ji(e,t,r,o,a,s){return!a||!(s>0)||ao(a,r,o)||!(uc(t,r,o)<=s)?io(e,r,o,a):Yi(e,r,o,l=>l.active&&l!==a)??a}function Vi(e,t=ro()){let{nodes:r,links:o,hoveredId:a,options:s,palette:l}=e,c=X(e.hoverAmount??(a!==null?1:0),0,1),d=E=>t.layers[E.active?Ni:Pi],h=(E,T)=>{let M=nc(E.active,wn(E));for(let R=0;R<Jl;R++){let v=M[R];v>ze&&T(t.layers[R],v)}};t.labelColor=l.dark;let p=e.labelClip;t.labelClip=p&&p.radius>0?[p.x,p.y,p.radius]:[0,0,0];for(let E of t.layers)E.field.reset(),E.cells.reset(),E.lines.reset(),E.arrows.reset(),E.nodes.reset();t.labels.reset();let u=jl*c,f=E=>s.focusOnHover?u*(1-wn(E)):0,D=Or(l.lightgray,l.light,u),_=Or(l.gray,l.light,u),b=(E,T,M)=>tn(E,T,D,l.gray,wn(M)),y=(E,T,M)=>tn(E,T,_,l.gray,wn(M));if(s.organic){let E=s.organicStyle==="cells"?"cells":"goo";t.membrane={style:E,blend:Vl*s.organicBlend,edgeWidth:Math.max(s.linkThickness,.5)/2,wall:Ql(l)},t.lineHalfWidth=0,t.layers[Zl].glow=0,t.layers[Pi].glow=s.organicGlow,t.layers[Ni].glow=0;let T=E==="cells",M=T?Math.max(0,s.cellSize??$l):0,R=Or(l.lightgray,l.gray,.3);for(let v of r){let A=v.screen.visibility;if(A<=ze)continue;let S=f(v),O=Ot(v)+M;h(v,(K,C)=>{let P=K.field.alloc(),q=K.field.data;if(q[P]=0,q[P+1]=v.screen.x,q[P+2]=v.screen.y,q[P+3]=v.screen.x,q[P+4]=v.screen.y,q[P+5]=O,q[P+6]=O,q[P+10]=A,q[P+11]=A,q[P+12]=C,!T){tn(q,P+7,v.stroke,l.light,S);return}tn(q,P+7,D,R,wn(v));for(let Ie=0;Ie<3;Ie++){let tt=de(v.stroke[Ie],l.light[Ie],S);q[P+7+Ie]=de(q[P+7+Ie],tt,Kl)}let oe=K.cells.alloc(),De=K.cells.data;De[oe]=v.screen.x,De[oe+1]=v.screen.y,De[oe+2]=O*A,De[oe+3]=0})}for(let v of o){if(!v.drawLine)continue;let A=v.source,S=v.target;A.screen.visibility<=ze&&S.screen.visibility<=ze||h(v,({field:O},K)=>{let C=O.alloc(),P=O.data;P[C]=1,P[C+1]=A.screen.x,P[C+2]=A.screen.y,P[C+3]=S.screen.x,P[C+4]=S.screen.y,P[C+5]=Ot(A)*.55,P[C+6]=Ot(S)*.55,b(P,C+7,v),P[C+10]=A.screen.visibility,P[C+11]=S.screen.visibility,P[C+12]=K})}}else if(t.membrane=null,t.lineHalfWidth=s.linkThickness/2,s.linkThickness>0)for(let E of o){if(!E.drawLine)continue;let T=Math.min(E.source.screen.visibility,E.target.screen.visibility);if(T<=ze)continue;let M=d(E).lines,R=M.alloc(),v=M.data;v[R]=E.source.screen.x,v[R+1]=E.source.screen.y,v[R+2]=E.target.screen.x,v[R+3]=E.target.screen.y,b(v,R+4,E),v[R+7]=T}if(s.arrows){let E=2*Math.sqrt(s.linkThickness);for(let T of o){let M=T.source.screen,R=T.target.screen,v=Math.min(M.visibility,R.visibility);if(v<=ze)continue;let A=R.x-M.x,S=R.y-M.y,O=Math.hypot(A,S),K=Ot(T.target)+1;if(!(O>K+4*E))continue;let C=A/O,P=S/O,q=d(T).arrows,oe=q.alloc(),De=q.data;De[oe]=R.x-C*K,De[oe+1]=R.y-P*K,De[oe+2]=C,De[oe+3]=P,De[oe+4]=E,y(De,oe+5,T),De[oe+8]=v}}let k=a===null?void 0:r.find(E=>E.sim.id===a);for(let E of r)E!==k&&Gi(d(E).nodes,E,f(E),l.light);k&&Gi(d(k).nodes,k,f(k),l.light);let F=X(e.labelOpacity??1,0,1);if(F<=ze&&!r.some(E=>(E.labelPin??0)>ze))return t;let L=e.fadeHiddenLabels===!0;for(let E of r)E!==k&&Oi(t,E,s,c,F,e.bounds,L);return k&&Oi(t,k,s,c,F,e.bounds,L),t}function Gi(e,t,r,o){let a=t.screen.visibility;if(a<=ze)return;let s=Ot(t),l=e.alloc(),c=e.data;c[l]=t.screen.x,c[l+1]=t.screen.y,c[l+2]=s,c[l+3]=t.shape,tn(c,l+4,t.fill,o,r),tn(c,l+7,t.stroke,o,r),c[l+10]=s*t.strokeFactor,c[l+11]=a,c[l+12]=r,c[l+13]=$i(t)?t.imageLayer:-1}function $i(e){return e.imageLayer!=null&&e.imageLayer>=0}function Oi(e,t,r,o,a,s,l=!1){if($i(t))return;let c=wn(t),d=X(t.labelPin??0,0,1)*(1-o*(1-c)),h=uo(t.screen.scale),p=c<1&&o<1?ni(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,u=Math.max(t.screen.labelRange*a*de(p,l?t.screen.visibility:1,c),d*t.screen.visibility);if(u<=ze)return;let f=Math.max(c,d),D=f>0?de(h,Math.max(h,1),f):h;oc(e,t,D,u,s,d>ze)}function oc(e,t,r,o,a,s=!1){let l=t.label;if(!l||l.w<=0)return;let c=l.w*r,d=l.h*r,h=Ot(t),p=t.screen.x-c/2,u=t.screen.y+h+5*r;if(a){if(!s&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>a.width||t.screen.y-h>a.height))return;let k=a.padding;p=X(p,k,Math.max(k,a.width-k-c)),u+d>a.height-k&&(u=t.screen.y-h-5*r-d),u=Math.max(u,k)}let[f,D,_]=e.labelClip;if(!s&&_>0&&Yr(f,D,p,u,p+c,u+d)>=_)return;let b=e.labels.alloc(),y=e.labels.data;y[b]=p,y[b+1]=u,y[b+2]=c,y[b+3]=d,y[b+4]=l.u0,y[b+5]=l.v0,y[b+6]=l.u1,y[b+7]=l.v1,y[b+8]=s?-o:o}var Ji=2,ic=1,sc=new Uint32Array(4),lc=new Float32Array([1]),Ki=5,qi=["u_size"];function cc(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[s,l]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(s);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,l),e.compileShader(c),e.attachShader(o,c),a.push(c)}return e.linkProgram(o),{program:o,shaders:a}}function fc(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function dc(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function Qi(e,t,r,o){let a=[];function s(M){let R=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,R),e.bufferData(e.ARRAY_BUFFER,new Float32Array(M),e.STATIC_DRAW),a.push(R),R}let l=s([-1,-1,1,-1,-1,1,1,1]),c=s([0,0,1,0,0,1,1,1]),d=s([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function p(M,R,v){let{program:A,shaders:S}=cc(e,M,R),O={program:A,vao:e.createVertexArray(),u:{},names:v,shaders:S};return h.push(O),O}function u(M,R){e.bindVertexArray(M),e.bindBuffer(e.ARRAY_BUFFER,R),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(M,R,v,A,S,O){let K=p(M,R,[...qi,...O]);u(K.vao,v);let C=e.createBuffer();a.push(C),e.bindBuffer(e.ARRAY_BUFFER,C);for(let[P,q,oe]of S)e.enableVertexAttribArray(P),e.vertexAttribPointer(P,q,e.FLOAT,!1,A*4,oe*4),e.vertexAttribDivisor(P,1);return e.bindVertexArray(null),{...K,instances:C}}let D=f(wi,Ri,l,Qu,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),_=f(Ti,Mi,d,Zu,[[1,4,0],[2,1,4],[3,4,5]],[]),b=f(Li,Bi,l,Ju,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),y=f(ki,Ii,c,eo,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),k=e.createTexture();e.bindTexture(e.TEXTURE_2D,k),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let F=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,F),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function L(M,R=e.NEAREST){let v=e.createTexture();return e.bindTexture(e.TEXTURE_2D,v),e.texStorage2D(e.TEXTURE_2D,1,M,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,R),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,R),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),v}function E(){let M=[L(e.R32UI),L(e.R32UI)],R=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,R),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let v=!0,A=M.map(O=>{let K=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,K),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,O,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,R),v&&(v=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),K});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!v){for(let O of A)e.deleteFramebuffer(O);for(let O of M)e.deleteTexture(O);return e.deleteRenderbuffer(R),null}let S=p(Ci,Si,[...qi,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return u(S.vao,l),e.bindVertexArray(null),{pass:S,ids:M,fbos:A,depth:R,data:[]}}let T=null;if(o&&e.getExtension("EXT_color_buffer_float")){let M=L(e.RGBA16F,e.LINEAR),R=L(e.R16F,e.LINEAR),v=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,v),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,M,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,R,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let A=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),A){let S=f(bi,xi,l,nr,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),O=o==="cells"?E():null,K=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];O&&K.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let C=p(yi,Ei(!!O),K);T={field:S,fbo:v,texture:M,opacity:R,composite:C,cells:O}}else e.deleteFramebuffer(v),e.deleteTexture(M),e.deleteTexture(R)}return{buffers:a,programs:h,unchecked:!0,membrane:T,line:D,arrow:_,node:b,label:y,atlas:k,images:F}}function Zi(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let s of a.shaders)e.deleteShader(s)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function es(e,t,r,o,a){let s=Math.max(1,Math.round(t*o)),l=Math.max(1,Math.round(r*o)),c=Math.min(o,ic),d=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=s,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let p=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!p)return null;let u=p,f=u.getExtension("KHR_parallel_shader_compile"),D=Qi(u,d,h,a),_=null,b=0,y=[],k=[],F=!1;function L(){!D||!_||(u.bindTexture(u.TEXTURE_2D,D.atlas),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,_),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.generateMipmap(u.TEXTURE_2D),E(u.TEXTURE_2D))}function E(C){u.texParameteri(C,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(C,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(C,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(C,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE)}let T=1;function M(){let C=D;if(!C||b===0||y.length===0)return;k.length!==y.length&&(u.deleteTexture(C.images),C.images=u.createTexture(),u.bindTexture(u.TEXTURE_2D_ARRAY,C.images),T=Math.floor(Math.log2(b))+1,u.texStorage3D(u.TEXTURE_2D_ARRAY,T,u.RGBA8,b,b,y.length),E(u.TEXTURE_2D_ARRAY),k=y.map(()=>null)),u.bindTexture(u.TEXTURE_2D_ARRAY,C.images),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let P=!1;y.forEach((q,oe)=>{!q||q===k[oe]||(u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,oe,b,b,1,u.RGBA,u.UNSIGNED_BYTE,q),k[oe]=q,P=!0)}),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),P&&u.generateMipmap(u.TEXTURE_2D_ARRAY)}function R(C){C.preventDefault(),D=null}function v(){if(!F)try{D=Qi(u,d,h,a),k=[],L(),M(),K.onRestored?.()}catch(C){console.error("[Graph] Could not restore WebGL:",C)}}e.addEventListener("webglcontextlost",R),e.addEventListener("webglcontextrestored",v);function A(C,P){u.bindBuffer(u.ARRAY_BUFFER,C.instances),u.bufferData(u.ARRAY_BUFFER,P.view(),u.DYNAMIC_DRAW)}function S(C){u.useProgram(C.program),u.uniform2f(C.u.u_size??null,t,r)}function O(C,P,q){if(!C.every(Number.isFinite))return[0,0,P,q];let oe=P/t,De=q/r,Ie=Math.max(0,Math.floor(C[0]*oe)-1),tt=Math.min(P,Math.ceil(C[2]*oe)+1),At=Math.max(0,Math.floor(C[1]*De)-1),Ut=Math.min(q,Math.ceil(C[3]*De)+1);return tt<=Ie||Ut<=At?null:[Ie,q-Ut,tt-Ie,Ut-At]}let K={get organicSupported(){return!!D?.membrane},maxTextureSize:Math.min(4096,u.getParameter(u.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,u.getParameter(u.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(C){_=C,L()},setImages(C,P){C!==b&&(k=[]),b=C,y=P.slice(),M()},ready(){if(F||!D||u.isContextLost()||!D.unchecked)return!0;if(!fc(u,f,D.programs))return!1;D.unchecked=!1;try{dc(u,D.programs)}catch(C){throw Zi(u,D),D=null,C}return!0},render(C){if(F||!D||u.isContextLost()||!K.ready())return;let P=D,q=1/o;u.viewport(0,0,s,l),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND);let oe=C.membrane,De=Math.max(oe?.blend??0,.001);function Ie(Q,_e,ne){let nt=Math.max(1,Math.ceil(ne.count/Et)),se=Q.data[_e];(!se||se.rows<nt)&&(se&&u.deleteTexture(se.texture),se={texture:u.createTexture(),rows:Math.max(nt,2*(se?.rows??0))},Q.data[_e]=se,u.bindTexture(u.TEXTURE_2D,se.texture),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,Et,se.rows,0,u.RGBA,u.FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST)),u.bindTexture(u.TEXTURE_2D,se.texture);let Fe=Math.floor(ne.count/Et),Ne=ne.count-Fe*Et;if(Fe>0&&u.texSubImage2D(u.TEXTURE_2D,0,0,0,Et,Fe,u.RGBA,u.FLOAT,ne.data,0),Ne>0){let Xe=Fe*Et*qu;u.texSubImage2D(u.TEXTURE_2D,0,0,Fe,Ne,1,u.RGBA,u.FLOAT,ne.data,Xe)}return se.texture}function tt(Q,_e,ne){let nt=Ie(Q,ne,_e.cells),se=Q.pass;u.disable(u.BLEND),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),S(se),u.uniform1i(se.u.u_cells??null,2),u.uniform1i(se.u.u_first??null,3),u.uniform1f(se.u.u_reach??null,no),u.uniform1f(se.u.u_depthScale??null,.5/(t+r)**2),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,nt),u.bindVertexArray(se.vao);for(let Fe of[0,1])u.bindFramebuffer(u.FRAMEBUFFER,Q.fbos[Fe]),u.clearBufferuiv(u.COLOR,0,sc),u.clearBufferfv(u.DEPTH,0,lc),_e.cells.count!==0&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,Q.ids[Fe===0?1:0]),u.uniform1f(se.u.u_skipFirst??null,Fe),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,_e.cells.count));return u.disable(u.DEPTH_TEST),u.enable(u.BLEND),nt}function At(Q,_e,ne){if(!oe)return;let nt=7*De+2,se=Wi(_e.field,nt,oe.edgeWidth),Fe=se&&O(se,s,l),Ne=se&&O(se,d,h);if(!Fe||!Ne)return;u.enable(u.SCISSOR_TEST),u.viewport(0,0,d,h),u.scissor(Ne[0],Ne[1],Ne[2],Ne[3]),u.bindFramebuffer(u.FRAMEBUFFER,Q.fbo),u.clear(u.COLOR_BUFFER_BIT);let Xe=Q.field;A(Xe,_e.field),S(Xe),u.uniform1f(Xe.u.u_pad??null,nt),u.uniform1f(Xe.u.u_blend??null,De),u.uniform1f(Xe.u.u_edge??null,oe.edgeWidth),u.blendFunc(u.ONE,u.ONE),u.bindVertexArray(Xe.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,_e.field.count);let ct=Q.cells,Rn=ct?tt(ct,_e,ne):null;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,s,l),u.scissor(Fe[0],Fe[1],Fe[2],Fe[3]),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);let xe=Q.composite;u.useProgram(xe.program),u.uniform2f(xe.u.u_canvas??null,s,l),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,Q.texture),u.uniform1i(xe.u.u_field??null,0),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,Q.opacity),u.uniform1i(xe.u.u_opacity??null,1),u.uniform1f(xe.u.u_blend??null,De),u.uniform1f(xe.u.u_dpr??null,o),u.uniform1f(xe.u.u_glow??null,_e.glow),ct&&Rn&&(u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,Rn),u.uniform1i(xe.u.u_cells??null,2),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,ct.ids[0]),u.uniform1i(xe.u.u_first??null,3),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,ct.ids[1]),u.uniform1i(xe.u.u_second??null,4),u.uniform2f(xe.u.u_size??null,t,r),u.uniform1f(xe.u.u_wall??null,oe.edgeWidth),u.uniform4f(xe.u.u_wallTint??null,...oe.wall),u.uniform1f(xe.u.u_reach??null,no)),u.bindVertexArray(xe.vao),u.drawArrays(u.TRIANGLES,0,3),u.disable(u.SCISSOR_TEST)}function Ut(Q,_e){if(Q.field.count>0&&P.membrane&&At(P.membrane,Q,_e),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),Q.lines.count>0){let ne=P.line;A(ne,Q.lines),S(ne),u.uniform1f(ne.u.u_halfWidth??null,C.lineHalfWidth),u.uniform1f(ne.u.u_aa??null,q),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Q.lines.count)}if(Q.arrows.count>0){let ne=P.arrow;A(ne,Q.arrows),S(ne),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLES,0,6,Q.arrows.count)}if(Q.nodes.count>0){let ne=P.node;A(ne,Q.nodes),S(ne),u.uniform1f(ne.u.u_aa??null,q),u.activeTexture(u.TEXTURE0+Ki),u.bindTexture(u.TEXTURE_2D_ARRAY,P.images),u.uniform1i(ne.u.u_images??null,Ki),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Q.nodes.count)}}if(C.layers.forEach(Ut),C.labels.count>0&&_){let Q=P.label;A(Q,C.labels),S(Q),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,P.atlas),u.uniform1i(Q.u.u_atlas??null,0);let _e=C.labelColor;u.uniform3f(Q.u.u_color??null,_e[0],_e[1],_e[2]);let ne=C.labelClip;u.uniform4f(Q.u.u_clip??null,ne[0],ne[1],ne[2],Fi(ne[2])),u.bindVertexArray(Q.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,C.labels.count)}u.bindVertexArray(null),u.disable(u.BLEND)},destroy(){F||(F=!0,e.removeEventListener("webglcontextlost",R),e.removeEventListener("webglcontextrestored",v),D&&!u.isContextLost()&&Zi(u,D),D=null,u.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return K}var ts="static/graphExternalLinks",ns="static/graphConfig",rs="static/graphLinkImages";function us(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,s=1,l=.5,c=.5,d=.12,h=.02,p=1e3/60,u=1.5,f=.1,D=.05,_=4,b=.05,y=.8,k=.3;function F(v,A){return typeof v=="number"&&isFinite(v)?v:A}function L(v){var A=Array.isArray(v)?v[0]:v,S=Array.isArray(v)?v[1]:v;return A>0&&S>0?[A/2,S/2]:null}function E(){var v=Ga(),A=Uu();return A&&v.startsWith(A.replace(/^\\//,""))&&(v=v.slice(A.replace(/^\\//,"").length),v.startsWith("/")&&(v=v.slice(1))),v}function T(v){var A=document.querySelector(\'script[src="\'+v+\'"]\');return A?Promise.resolve():new Promise(function(S,O){var K=document.createElement("script");K.src=v,K.crossOrigin="anonymous",K.onload=S,K.onerror=O,document.head.appendChild(K)})}function M(v,A){v.textContent=A,v.style.display="flex",v.style.alignItems="center",v.style.justifyContent="center",v.style.color="var(--gray)",v.style.fontSize="0.9rem"}T("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){R()}).catch(function(v){console.error("[Graph] Failed to load libraries:",v);for(var A=document.querySelectorAll(".graph-container"),S=0;S<A.length;S++)M(A[S],"Graph could not load. Check your network connection.")});function R(){var v=window.d3;if(!v){console.error("[Graph] Libraries not loaded");return}var A="graph-visited",S="graph-hide-tags",O=!1;try{O=localStorage.getItem(S)==="true"}catch{}function K(B){O=B;try{localStorage.setItem(S,B?"true":"false")}catch{}}function C(){lo(),Mn()&&Vr()}var P=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',q=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\';function oe(B,te,$,Y,Ve){var ve=document.createElement("button");return ve.type="button",ve.className=te,ve.innerHTML=$,ve.setAttribute("data-tooltip",Y),ve.addEventListener("click",Ve),B.appendChild(ve),ve}function De(B,te){var $=oe(B,"graph-tags-toggle",P,te?"Show tags":"Hide tags",function(){K(!O),C()});$.setAttribute("aria-pressed",te?"true":"false"),$.setAttribute("aria-label","Hide tags")}function Ie(B,te){var $="Go to the current page";oe(B,"graph-home",q,$,te).setAttribute("aria-label",$)}var tt=new Map;function At(B,te){return tt.has(B)||tt.set(B,fetch(Gr(B+".json")).then(function($){return $.ok?$.json():{}}).catch(function($){return console.warn("[Graph] Could not load "+te+":",$),{}})),tt.get(B)}function Ut(B){return/^https?:\\/\\//i.test(B)?B:Gr(B)}function Q(){return new Set(JSON.parse(localStorage.getItem(A)||"[]"))}function _e(B){var te=Q();te.add(B),localStorage.setItem(A,JSON.stringify(Array.from(te)))}function ne(B,te){if(!B)return te;var $=document.createElement("div");$.style.color=B,$.style.position="absolute",$.style.visibility="hidden",document.body.appendChild($);var Y=getComputedStyle($).color;return $.remove(),Y||te}function nt(B){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(B).catch(function(){}),new Promise(function(te){setTimeout(te,1500)})])}async function se(B,te,$,Y){var Ve=!!Y;Y=Y||{};var ve=Nt(te);ve===""&&(ve="index");var $r=Q();Oa(B);function ft(){return $!==void 0&&$!==Xe}if(ft())return function(){};var ge=JSON.parse(B.dataset.cfg||"{}");if(Y.baseConfig==="global"||Y.baseConfig==="local"){var as=await At(ns,"the graph settings");if(ft())return function(){};var Kr=as[Y.baseConfig==="local"?"localGraph":"globalGraph"];Kr&&typeof Kr=="object"?ge=us(Kr,ge):console.warn("[Graph] No graph settings to start from; using the defaults.")}var dt=ge.display||{},is=ge.forces||{},ss=ge.drag,Ln=ge.hover!==!1,co=ge.tapAction==="select",fo=F(ge.scale,1),ls=F(ge.fontSize,.6),cs=!!ge.focusOnHover,qr=ge.zoom===!0,ir=qr&&(!Ve||Y.zoom===!0),mo=X(F(ge.maxZoomOut,25),1,100)/100,ho=X(F(ge.maxZoomIn,400),100,1e4)/100,po=!Ve&&ge.homeButton===!0,fs=!Ve&&ge.focusCurrent===!0;function ce(n,i=-1/0,m=1/0){return X(F(dt[n],zr[n]),i,m)}function vo(n){return typeof dt[n]=="boolean"?dt[n]:zr[n]}function mt(n){return F(is[n],Ja[n])}var Bn={organic:vo("organic"),organicStyle:dt.organicStyle==="goo"||dt.organicStyle==="cells"?dt.organicStyle:zr.organicStyle,cellSize:ce("cellSize",0,60),organicBlend:ce("organicBlend",.05,10),organicGlow:ce("organicGlow",0,1),linkThickness:ce("linkThickness",0),arrows:vo("arrows"),textFadeThreshold:ce("textFadeThreshold"),focusOnHover:cs},ds=getComputedStyle(document.documentElement),go=ds.getPropertyValue("--bodyFont").trim()||"sans-serif",Qr=ls*15,ms=nt(Qr+"px "+go),hs=ge.showExternalLinks!==!1?At(ts,"external links"):Promise.resolve({}),ps=ge.showLinkImages!==!1?At(rs,"link images"):Promise.resolve({}),Zr;try{var Do=await fetchData;Zr=new Map;for(var _o in Do)Zr.set(Nt(_o),Do[_o])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var Jr=!Ve&&!!ge.showTags&&ge.tagToggle!==!1,Fo=Jr&&O,vs=await hs||{},gs=await ps||{};if(ft())return function(){};for(var me=oi({data:Zr,externalLinks:vs,slug:ve,depth:ge.depth,showTags:!!ge.showTags,hideTags:Fo,removeTags:ge.removeTags||[],nodeSize:ce("nodeSize",0),linkImages:gs,imageSize:ce("imageSize",.5,5)}),$e=new Map,sr=0;sr<me.nodes.length;sr++)$e.set(me.nodes[sr].id,me.nodes[sr]);var Ge=null;if(Array.isArray(Y.initial)&&(Ge=new Set(Y.initial.filter(function(n){return $e.has(n)}))),Y.positions)for(var bo in Y.positions){var eu=$e.get(bo),kn=Y.positions[bo];eu&&kn&&isFinite(kn[0])&&isFinite(kn[1])&&(eu.x=kn[0],eu.y=kn[1])}function ht(n){return Ge===null||Ge.has(n)}function Ds(){return Ge===null?me:{nodes:me.nodes.filter(function(n){return Ge.has(n.id)}),links:me.links.filter(function(n){return Ge.has(n.source.id)&&Ge.has(n.target.id)}),linkKeys:me.linkKeys}}var Wt=Math.max(0,mt("linkDistance")),xo={centreStrength:Hu(mt("centreForce")),chargeStrength:ei(mt("repelForce")),linkStrength:Hu(mt("linkForce")),linkDistance:Wt};if(await ms,ft())return function(){};var pt={};function yo(){var n=getComputedStyle(document.documentElement);function i(m,g){return Ua(ne(n.getPropertyValue(m).trim(),g))}pt.secondary=i("--secondary","#c792ea"),pt.tertiary=i("--tertiary","#82aaff"),pt.gray=i("--gray","#6c6c6c"),pt.lightgray=i("--lightgray","#d4d4d4"),pt.dark=i("--dark","#1a1a1a"),pt.light=i("--light","#f5f5f5")}yo();var Z=B.offsetWidth,J=B.offsetHeight||250,tu=Math.min(window.devicePixelRatio||1,Ji),re=document.createElement("canvas");re.style.display="block",re.style.touchAction="none",B.appendChild(re);var Ke=null;try{Ke=es(re,Z,J,tu,Bn.organic?Bn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!Ke)return re.remove(),M(B,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};if(Bn.organic=Bn.organic&&Ke.organicSupported,po||Jr){var un=document.createElement("div");un.className="graph-controls",B.appendChild(un),po&&Ie(un,pa),Jr&&De(un,Fo)}var ie=dt.lens==="focus"||dt.lens==="scroll"?dt.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",nu=Ln&&ie==="focus",ru=ce("lensMagnification",1,16),Oe=ru,uu=ce("lensReach",0),ou=ce("lensPull",0,.9),Eo=uu>0?1-ou:1,Ao=ce("lensTransition",0),Ht=ce("lensSpread",0,200),Co=ce("nodeSpacing",0,1e3),So=ce("lensEdgePan",0,1e3),_s=ce("hoverLinkSlack",0),wo=ce("hoverShift",0,4),Ro=ce("hoverEdgeBias",0,8),Fs=ce("hoverFade",0),To=ce("hoverDelay",0),bs=ce("scrollSpeed",.1,10),xs=Math.max(0,mt("hoverRestHold")),ys=Math.max(0,mt("hoverFocusHold")),In=Math.max(0,mt("hoverSettleFade")),Pn=Math.max(0,mt("stopAfter"))*1e3,Mo=X(mt("stopEnergy"),0,100)/100,Lo=ce("lensLinkPull",0,.9),Es=ce("lensLinkPullRadius",0),As=Math.min(.9,Lo*a),zt=ce("lensInset",0,Math.min(Z,J)/3),on={hideScale:ce("lensHideScale",0,1),labelRadius:ce("lensLabelRadius",0)},Cs=1-ce("lensSmoothing",0,.95),au=tr(Oe,s),Ss=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Xt=!1,lr=0,Bo=Za(me.nodes.map(function(n){return n.text}),Qr,go,tu,Ke.maxTextureSize,uo(Oe*nn(2)),ce("labelWidth",0)*Qr);Ke.setLabelAtlas(Bo.canvas);function iu(n){var i=pt[n.tint];n.stroke=i,n.fill=n.hollow||n.imageLayer!=null?pt.light:i}for(var cr=[],rt=new Map,fr=0;fr<me.nodes.length;fr++){var vt=me.nodes[fr],ko=vt.tag||vt.external,su={sim:vt,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:vt.external?to:Ui,tint:vt.id===ve||vt.external?"secondary":$r.has(vt.id)||vt.tag?"tertiary":"gray",hollow:ko,fill:null,stroke:null,strokeFactor:ko?.25:0,label:Bo.rects[fr],active:!1,highlight:0,labelPin:0,reveal:1};iu(su),cr.push(su),rt.set(vt.id,su)}for(var an=cr.filter(function(n){return!!n.sim.image}).slice(0,Ke.maxImageLayers),lu=0,cu=0;cu<an.length;cu++)lu=Math.max(lu,an[cu].sim.radius);var Io=$a(lu*Oe*nn(2),tu,an.length),fu=an.map(function(){return null}),dr=!1;an.forEach(function(n,i){qa(Ut(n.sim.image)).then(function(m){if(!(Vn||!m)){var g=Ka(m,Io,{shape:n.shape===to?"diamond":"disc",ring:d});g&&(fu[i]=g,dr=!0,Zt())}})});function ws(){Ke.setImages(Io,fu),an.forEach(function(n,i){fu[i]&&(n.imageLayer=i,n.strokeFactor=d,iu(n))})}for(var mr=0,du=0;du<me.nodes.length;du++)mr=Math.max(mr,me.nodes[du].radius);var Rs=me.links.map(function(n){var i=me.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:rt.get(n.source.id),target:rt.get(n.target.id),drawLine:!(i&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),sn,be,Me,qe;function Po(){sn=Ds(),be=sn.nodes,Me=cr.filter(function(n){return ht(n.sim.id)}),qe=Rs.filter(function(n){return ht(n.source.sim.id)&&ht(n.target.sim.id)})}var ue,No,ln,hr,mu;function Go(){ue=Xu(v,sn,xo),ue.stop(),No=ue.force("link"),ln=sn.links.map(function(){return Wt}),hr=ln.slice(),mu=!0,Bt=null,jn=!0}Po(),Go();var H={mode:ie,width:Z,height:J,margin:zt,cx:Z/2,cy:J/2,magnification:ie==="focus"?1:Oe,mix:ie==="focus"?{magnification:Oe,amount:0}:null},Nn=[Z/2,J/2],St=1,ut=null,cn=ie==="focus"?0:1,fn=cn,Gn=new Map,Yt=!0,Ue=!0,U={k:1,x:Z/2,y:J/2},dn=!0,Ae=null,he=[0,0],we=null,Qe=null,pr=!1,jt=1,wt=1,Re=null,Vt=1,ae=null,Le=null;function Rt(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=0;i<be.length;i++){var m=be[i];m.x<n.minX&&(n.minX=m.x),m.x>n.maxX&&(n.maxX=m.x),m.y<n.minY&&(n.minY=m.y),m.y>n.maxY&&(n.maxY=m.y)}return n}function On(){var n=Rt();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Oo(n){return Math.min(mr*nn(n),Math.min(Z,J)/8)}function Uo(n,i){var m=2*(zt+Math.min(i,Math.min(Z,J)/8)),g=Math.max(Z-m,1)/Math.max(n.maxX-n.minX,1),x=Math.max(J-m,1)/Math.max(n.maxY-n.minY,1);return X(Math.min(g,x,1)*fo,e,t)}function Ts(n){if(!(Co>0)||be.length<2)return 0;var i=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),m=Math.min(Co/Math.sqrt(i/be.length),1)*fo;return X(m,e,t)}function vr(n,i,m,g,x,w){var I=Math.max(g/2-zt-Oo(x),1)/x;return m-i<=2*I?w?X(n,m-I,i+I):(i+m)/2:X(n,i+I,m-I)}function Wo(n,i,m){return Qe?[vr(Qe[0],n.minX,n.maxX,Z,i,m),vr(Qe[1],n.minY,n.maxY,J,i,m)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function Un(){return[(Z/2-U.x)/U.k,(J/2-U.y)/U.k]}var Ho=!!Y.stableFit;function Ms(n){var i=Math.max(Z/2-zt,1),m=Math.max(J/2-zt,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-i),minY:Math.min(isFinite(n.minY)?n.minY:0,-m),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,i),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,m)}}function hu(){var n=Rt();if(Ho&&(n=Ms(n)),!isFinite(n.minX))return pr=!1,{k:jt,base:1,x:Z/2,y:J/2};var i=Uo(n,0);i=Uo(n,mr*nn(i));var m=i;i=Math.max(i,Ts(n));var g=pu(i);pr=g>m*(1+1e-6);var x=ie==="scroll"&&Ae?Ae:Wo(n,g);return{k:g,base:i,x:Z/2-g*x[0],y:J/2-g*x[1]}}function pu(n){return X(n*jt,e,t)}function Ls(n){if(jt===wt)return ae||(Re=null),!1;var i=dn?1:Ur(k,n),m=Math.exp(de(Math.log(jt),Math.log(wt),i));return Math.abs(m/wt-1)<.001&&(m=wt),jt=m,!0}function zo(n){var i=er(H,Re.screen[0],Re.screen[1]);return[Re.world[0]+(Z/2-i[0])/n,Re.world[1]+(J/2-i[1])/n]}function Bs(n,i){if(wt=X(n,mo,ho),Re=null,i){var m=gt(i[0],i[1]);isFinite(m[0])&&isFinite(m[1])&&(Re={screen:i,world:m})}Re&&(Le=null,we=null),le()}function Xo(n,i,m){return n<m?-Ce(0,1,(m-n)/m):n>i-m?Ce(0,1,(n-(i-m))/m):0}function ks(n){if(pr)return!0;if(!n||!(U.k>0))return!1;var i=Rt();if(!isFinite(i.minX))return!1;var m=Un(),g=Oo(U.k),x=Math.max(Z/2-zt-g,1)/U.k,w=Math.max(J/2-zt-g,1)/U.k;return i.minX<m[0]-x||i.maxX>m[0]+x||i.minY<m[1]-w||i.maxY>m[1]+w}function Is(n,i){if(!(So>0)||!Pe||!Xt||He)return!1;var m=Math.min(So,Math.min(Z,J)/3),g=Xo(Pe[0],Z,m),x=Xo(Pe[1],J,m);if(g===0&&x===0||!ks(i))return!1;var w=y*Math.min(Z,J)*n/1e3/Math.max(U.k,1e-9),I=Qe||Un(),G=Rt(),N=[vr(I[0]+g*w,G.minX,G.maxX,Z,U.k,i),vr(I[1]+x*w,G.minY,G.maxY,J,U.k,i)];Qe=N;var z=Math.abs(N[0]-I[0])+Math.abs(N[1]-I[1])>1e-9;return z&&(Le=null),z}function Ps(n){var i=dn?1:Ur(Cs,n),m=dn?1:n/Ao,g=!1,x=.15;ut&&(ut.t=dn?1:rn(ut.t,1,n/ut.ms),Ns(de(ut.from,ut.to,Ce(0,1,ut.t))),ut.t>=1&&(ut=null,We&&yr()),g=!0,Ue=!0);var w=Ls(n);if(w&&(g=!0,Ue=!0),dn){ie==="focus"&&Le&&Ft(Le)&&(Qe=[Le.x,Le.y]);var I=hu();U={k:I.k,x:I.x,y:I.y},Vt=I.base,g=!0,Ue=!0}else if(ie==="scroll"){if(we&&!j){var G=Ae||On(),N=vu(we.at()),z=de(G[0],N[0],i),ee=de(G[1],N[1],i);Ae=[z,ee],we.reached||(Ue=!0),Math.hypot(N[0]-z,N[1]-ee)*U.k*Oe<.5&&(Ae=we.release?null:N,we.hold?we.reached=!0:we=null)}var W=We||st()?Vt:de(Vt,hu().base,x);Vt=W;var V=pu(W);Re&&(Ae=vu(zo(V)),Ue=!0);var Se=Ae||On();gr(V,Z/2-V*Se[0],J/2-V*Se[1])&&(g=!0)}else{var ye=fe||st()&&!He,Ee=Is(n,ye),ke=!!Le&&Ft(Le);ke&&(Qe=[Le.x,Le.y]);var Te=hu(),It=ye?Vt:de(Vt,Te.base,x);Vt=It;var Je=pu(It);if(Re&&(Qe=zo(Je)),(Ee||Re)&&(Ue=!0),!(ye&&!Ee&&!w&&!Re&&!ke))if(Qe){var Fn=Wo(Rt(),Je,ye),et=Z/2-Je*Fn[0],$n=J/2-Je*Fn[1],je=ye&&!ke||Ee||Re;(je?gr(Je,et,$n):gr(Je,de(U.x,et,x),de(U.y,$n,x)))&&(g=!0)}else gr(Je,de(U.x,Te.x,x),de(U.y,Te.y,x))&&(g=!0)}if(ie==="focus"){var bn=di(H,Nn[0],Nn[1]),Jt=fe?1:i,lt=de(H.cx,bn[0],Jt),Kn=de(H.cy,bn[1],Jt),en=de(H.magnification,St,i);(Math.abs(en-St)<.001||cn>=1)&&(en=St);var qn=rn(cn,fn,m);(Math.abs(lt-H.cx)>.01||Math.abs(Kn-H.cy)>.01||qn!==cn||en!==H.magnification)&&(g=!0,Ue=!0),H.cx=lt,H.cy=Kn,cn=qn,H.magnification=en,H.mix.amount=Ce(0,1,cn)}else if(!j&&(he[0]!==0||he[1]!==0)){Yo(he[0]*n,he[1]*n);var xn=Math.pow(.94,n/16);he[0]*=xn,he[1]*=xn,Math.hypot(he[0],he[1])<.01&&(he=[0,0]),g=!0}var Tr=!Ss||Xt||j?1:0,Qn=rn(lr,Tr,m);return Qn!==lr&&(g=!0),lr=Qn,dn=!1,g}function Ns(n){Oe=n,au=tr(n,s),H.mix?H.mix.magnification=n:H.magnification=n}function gr(n,i,m){var g=Math.abs(n-U.k)>U.k*1e-4||Math.abs(i-U.x)>.01||Math.abs(m-U.y)>.01;return U={k:n,x:i,y:m},g}function vu(n){var i=Rt();return isFinite(i.minX)?[X(n[0],i.minX,i.maxX),X(n[1],i.minY,i.maxY)]:n}function Yo(n,i){Ae||(Ae=On());var m=bs/(U.k*Oe),g=[Ae[0]-n*m,Ae[1]-i*m];Ae=vu(g),Ue=!0,Ae[0]!==g[0]&&(he[0]=0),Ae[1]!==g[1]&&(he[1]=0)}function gt(n,i){var m=er(H,n,i);return[(m[0]-U.x)/U.k,(m[1]-U.y)/U.k]}var Be=null,Wn=[],ot=!0,j=null,fe=null,Dr=!1,Tt=!1,Dt=null,at=new Set,We=null,Pe=null,it=null,_r=0,gu=!1,Du=0,Hn=null,jo=0,mn=0,$t=null;Ke.onRestored=le;function hn(){return Be!==null&&rt.get(Be)||null}function st(){return Tt&&!Cr?null:hn()}var _u=null,Fr=new Set;function Fu(){var n=st();n!==_u&&(it=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,yr(),zn(),pn(.2),le())}function Vo(){Tt&&(Tt=!1,Le=null,Fu())}function pn(n){ue.alpha()<n&&(ue.alpha(n),bu())}var $o=performance.now(),br=[0,0],vn=[1/0,1/0];function bu(){$o=performance.now(),br=[0,0],vn=[1/0,1/0]}function Ko(n,i){var m=1;if(Pn>0){var g=Math.min(In,Pn),x=i-$o;m=g>0?1-Ce(Pn-g,Pn,x):x>=Pn?0:1}return vn[n]!==1/0&&(m=Math.min(m,In>0?1-Ce(vn[n],vn[n]+In,i):0)),m}function Gs(n){if(Mo>0){for(var i=!!(st()||fe),m=i?at:null,g=[0,0],x=0;x<be.length;x++){var w=be[x],I=(w.vx||0)*(w.vx||0)+(w.vy||0)*(w.vy||0);isFinite(I)&&(g[m&&m.has(w.id)?0:1]+=I)}for(var G=0;G<2;G++)g[G]>br[G]?br[G]=g[G]:vn[G]===1/0&&g[G]<Mo*br[G]&&(vn[G]=n)}}function zn(){var n=st();n!==_u&&Fr.clear(),_u=n;var i=fe||(n?n.sim:null);Dt&&Dt!==i&&(Dt.fx=null,Dt.fy=null),i&&i!==Dt&&(i.fx=i.x,i.fy=i.y),Dt=i,ue.isolate(n||fe?at:new Set,!fe),ue.focusCentre(n||fe?it:null),ue.alphaTarget(fe?.3:n?.18:0),Du=performance.now(),bu(),jn=!0}function xu(){Hn=null,mn&&(clearTimeout(mn),mn=0);var n=$t;$t=null,n&&n!==Dt&&n!==fe&&n!==bt&&(n.fx=null,n.fy=null)}function yu(n){if(n===null||at.has(n)||To<=0){var i=Hn!==null;Ye(n),i&&(re.style.cursor=Kt(hn()));return}var m=performance.now();if(n!==Hn){xu(),Hn=n,jo=m;var g=rt.get(n)||null;re.style.cursor=Kt(g),g&&g.sim.fx==null&&($t=g.sim,$t.fx=$t.x,$t.fy=$t.y)}var x=jo+To-m;if(x<=0){Ye(n);return}mn||(mn=setTimeout(function(){mn=0,le()},x))}function Ye(n){if(xu(),n!==Be){Be=n,at=oo(Me,qe,n);var i=hn();it=i&&isFinite(i.sim.x)&&isFinite(i.sim.y)?[i.sim.x,i.sim.y]:null,ie==="scroll"&&n!==null&&!Ae&&(Ae=On()),yr(),zn(),pn(.2),ie==="focus"&&(re.style.cursor=Kt(hn())),le(),typeof Y.onHover=="function"&&Wn.push(n)}}function Os(n,i){var m=Z/2,g=J/2,x=$u(i[0]-n[0],(n[0]+i[0])/2-m,m,Ro),w=$u(i[1]-n[1],(n[1]+i[1])/2-g,g,Ro);if(!(x===0&&w===0)){var I=gt(n[0],n[1]),G=gt(n[0]+x,n[1]+w),N=(I[0]-G[0])*wo,z=(I[1]-G[1])*wo;if(!(!isFinite(N)||!isFinite(z)||N===0&&z===0)){for(var ee=0;ee<Me.length;ee++)if(Me[ee].active){var W=Me[ee].sim;W.x+=N,W.y+=z,W.fx!=null&&(W.fx+=N),W.fy!=null&&(W.fy+=z)}it&&(it=[it[0]+N,it[1]+z],ue.focusCentre(it)),Yt=!0,Ue=!0,le()}}}function qo(n){return!(typeof Y.canOpen=="function"&&!Y.canOpen(n))}function Kt(n){return n&&qo(n.sim.id)?"pointer":""}function Qo(n){qo(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Gr(n.id))}function gn(n){var i=re.getBoundingClientRect();return[n.clientX-i.left,n.clientY-i.top]}function Dn(n){return io(Me,n[0],n[1],hn())}function Eu(n){var i=ji(Me,qe,n[0],n[1],hn(),_s);return i?i.sim.id:null}function Us(){return Eu([H.cx,H.cy])}function Zo(n){if(j&&n.pointerId!==j.id){n.pointerType==="touch"&&Ws(n);return}if(!(j||n.pointerType==="mouse"&&n.button!==0)){Zt(),Le=null;var i=gn(n);Pe=i,n.pointerType!=="touch"&&(Xt=!0);var m=Dn(i),g=ie==="focus"&&n.pointerType!=="touch"&&Be!==null&&!(m&&at.has(m.sim.id));if(Vo(),j={id:n.pointerId,start:i,last:i,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ie==="scroll"&&Math.hypot(he[0],he[1])>h,clearsOnly:g},he=[0,0],re.setPointerCapture)try{re.setPointerCapture(n.pointerId)}catch{}ie==="focus"?(Nn=i,He||(fn=1,St=Eo),g?Ye(null):(m&&ss&&n.pointerType==="mouse"&&(fe=m.sim,zn(),pn(.3)),(Ln||fe)&&Ye(m?m.sim.id:null))):(we=null,Ln&&!co&&(Dr=!0),le())}}function Jo(n){if(ae&&(n.pointerId===ae.a||n.pointerId===ae.b)){ea(n);return}Zt();var i=gn(n),m=Pe;if(Pe=i,!j||n.pointerId!==j.id){if(n.pointerType==="touch")return;Xt||le(),Xt=!0;var g=!1;if(Tt&&ie==="focus"){var x=Dn(i);if(!x||!at.has(x.sim.id)){re.style.cursor=Kt(x);return}Vo(),g=!0,nu||Ye(null)}if(!nu){re.style.cursor=Kt(Dn(i));return}var w=Be;yu(Eu(i)),m&&!g&&Be!==null&&Be===w&&Os(m,i);return}var I=i[0]-j.last[0],G=i[1]-j.last[1],N=Math.max(n.timeStamp-j.lastTime,1);j.last=i,j.lastTime=n.timeStamp,Math.hypot(i[0]-j.start[0],i[1]-j.start[1])>6&&(j.moved=!0),ie==="focus"?Nn=i:j.moved&&(Yo(I,G),he=[.7*he[0]+.3*I/N,.7*he[1]+.3*G/N]),le()}function xr(n){if(ae&&(n.pointerId===ae.a||n.pointerId===ae.b)){Hs(n);return}if(!(!j||n.pointerId!==j.id)){Zt();var i=gn(n),m=!j.moved&&!j.stopsFling&&!j.clearsOnly&&n.timeStamp-j.startTime<500;if(n.timeStamp-j.lastTime>80&&(he=[0,0]),fe&&(fe=null,zn()),j=null,ie==="focus"&&n.pointerType!=="mouse"&&(fn=0,St=1),n.type==="pointerup"&&m){var g=Dn(i);if(ie==="scroll"&&co){if(g&&g.sim.id===Be)Qo(g.sim);else if(Be!==null&&!(g&&at.has(g.sim.id)))Ye(null);else if(g){Ye(g.sim.id);var x=g.sim;we={at:function(){return[x.x,x.y]},hold:!0}}else{Ye(null);var w=gt(i[0],i[1]);isFinite(w[0])&&isFinite(w[1])&&(we={at:function(){return w}})}we&&(he=[0,0])}else g&&Qo(g.sim)}if(ie!=="scroll"&&(n.pointerType==="touch"||!Ln)&&Ye(null),!nu&&n.pointerType!=="touch"){var I=Kt(Dn(i));I&&(re.style.cursor=I)}le()}}function Ws(n){if(!(!ir||ae||fe)){var i=j.last,m=gn(n),g=[(i[0]+m[0])/2,(i[1]+m[1])/2],x=gt(g[0],g[1]);if(!(!isFinite(x[0])||!isFinite(x[1]))){if(Zt(),ae={a:j.id,b:n.pointerId,pa:i,pb:m,d0:Math.max(Math.hypot(m[0]-i[0],m[1]-i[1]),1),z0:jt,world:x},j.moved=!0,he=[0,0],we=null,Le=null,re.setPointerCapture)try{re.setPointerCapture(n.pointerId)}catch{}ea(null)}}}function ea(n){if(n){var i=gn(n);n.pointerId===ae.a?ae.pa=i:ae.pb=i,j&&n.pointerId===j.id&&(j.last=i,j.lastTime=n.timeStamp)}var m=Math.hypot(ae.pb[0]-ae.pa[0],ae.pb[1]-ae.pa[1]);jt=wt=X(ae.z0*m/ae.d0,mo,ho),Re={screen:[(ae.pa[0]+ae.pb[0])/2,(ae.pa[1]+ae.pb[1])/2],world:ae.world},le()}function Hs(n){var i=n.pointerId===ae.a?ae.b:ae.a,m=n.pointerId===ae.a?ae.pb:ae.pa;ae=null,Re=null,he=[0,0],j&&n.pointerId===j.id&&(j={id:i,start:m,last:m,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!0,stopsFling:!1}),le()}function ta(n){if(ir){n.preventDefault();var i=n.deltaMode===1?.05:n.deltaMode?1:.002,m=-n.deltaY*i*(n.ctrlKey?10:1);!isFinite(m)||m===0||Bs(wt*Math.pow(2,m),gn(n))}}function na(n){j||n.pointerType==="touch"||(Pe=null,Xt=!1,le(),ie==="scroll"?re.style.cursor="":Tt||yu(null))}function ra(n){ie!=="focus"||n.pointerType==="touch"||j&&n.pointerId===j.id||(_n=[n.clientX,n.clientY],ua=!!un&&n.target instanceof Node&&un.contains(n.target),oa())}var ua=!1;function oa(){if(_n){var n=re.getBoundingClientRect(),i=n.left,m=n.top,g=n.left+n.width,x=n.top+n.height;if(He&&He.box){var w=n.left+n.width/2,I=n.top+n.height/2;i=w-He.box[0],g=w+He.box[0],m=I-He.box[1],x=I+He.box[1]}var G=Yr(_n[0],_n[1],i,m,g,x),N,z;He?(N=1-He.pull*Vu(G,uu),z=0):ua?(N=1,z=0):(N=G>0?1-ou*Vu(G,uu):Eo,z=G>0?0:1),!(z===0&&fn===0&&N===1&&St===1)&&(Nn=[_n[0]-n.left,_n[1]-n.top],St=N,fn=z,le())}}function aa(){j||(Xt=!1,fn=0,St=1,le())}re.addEventListener("pointerdown",Zo),re.addEventListener("pointermove",Jo),re.addEventListener("pointerup",xr),re.addEventListener("pointercancel",xr),re.addEventListener("pointerleave",na),qr&&re.addEventListener("wheel",ta,{passive:!1}),window.addEventListener("pointermove",ra,{passive:!0}),document.documentElement.addEventListener("mouseleave",aa);var ia=ro(),Au={x:H.cx,y:H.cy,radius:on.labelRadius},qt={nodes:Me,links:qe,hoveredId:null,options:Bn,palette:pt,bounds:{width:Z,height:J,padding:4},labelClip:Au,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ie==="scroll"&&Ht>0};function zs(){if(Fr.size===0||!st()||!(U.k>0)){ue.focusBounds(null);return}var n=gi(H,au);ue.focusBounds([(n[0]-U.x)/U.k,(n[1]-U.y)/U.k,(n[2]-U.x)/U.k,(n[3]-U.y)/U.k],Fr)}function Cu(n){var i=Z<=J?Cn(H,H.cx+n,H.cy):Cn(H,H.cx,H.cy+n);return{radius:Math.hypot(i.x-H.cx,i.y-H.cy),scale:i.scale}}function Su(n){var i=Z<=J?er(H,H.cx+n,H.cy):er(H,H.cx,H.cy+n);return Math.hypot(i[0]-H.cx,i[1]-H.cy)}function Xs(n){if(ie!=="scroll"||!(Ht>0)||!n)return null;var i=[],m=0;if(at.forEach(function(W){var V=rt.get(W);V&&W!==n.sim.id&&(i.push(V.sim),m=Math.max(m,V.sim.radius))}),i.length===0)return null;var g=nn(U.k),x=m*g,w=n.sim.radius*g*Oe,I=Su(w+.75*Ht),G=Su(w+.75*Ht+x*Cu(I).scale),N=Ys(),z=on.hideScale>0?tr(Oe,on.hideScale):.9,ee=si(i.length,{inner:G,shown:.95*Math.max(au,z)*N,hidden:on.hideScale>0?tr(Oe,ju(on.hideScale))*js():0,spacing:Ht/Oe+2*x,fits:function(W){var V=Cu(W);return 2*Math.PI*V.radius/(Ht+2*x*V.scale)},next:function(W){var V=Cu(W);return Su(V.radius+Ht+2*x*V.scale)}});return ee.length===0?null:{hub:n.sim,slots:li(n.sim,i,ee.map(function(W){return W.count})),radii:ee.map(function(W){return W.radius}),world:ee.map(function(W){return W.radius/U.k})}}function Ys(){return Math.max(Math.min(Z,J)/2-An(H),1)}function js(){var n=An(H);return Math.max(Math.hypot(Z/2-n,J/2-n),1)}function yr(){We=Xs(st()),We?ue.focusRing(We.hub,We.slots,We.world):ue.focusRing(null,null,[]),Yt=!0,Ue=!0}function Vs(){if(Yt){Yt=!1;var n=Ue;Ue=!1;var i=st()?As:Lo*(H.mix?H.mix.amount:1),m=!!We&&U.k>0;if(!(i===0&&mu&&!m)){Gn.clear();var g=st();g?Gn.set(g.sim.id,1):i>0&&zi(Me,H.cx,H.cy,Es,Gn);for(var x=0,w=0;w<sn.links.length;w++){var I=sn.links[w],G=null;m&&(I.source===We.hub?G=We.slots.get(I.target.id):I.target===We.hub&&(G=We.slots.get(I.source.id)));var N=G?We.world[G.ring]:ai(Wt,i,Gn.get(I.source.id)||0,Gn.get(I.target.id)||0);hr[w]=N,x=Math.max(x,Math.abs(N-ln[w]))}if(x>r*Math.max(Wt,1)){var z=ln;ln=hr,hr=z,mu=i===0&&!m,No.distance(function(ee,W){return ln[W]}),n&&pn(o)}}}}var sa=Math.max(0,F(Y.revealFade,600)),Er=!1,Mt=[],_t=new Set,Qt=null,Ar=[],Lt=[],Xn=null,wu=0,Ze=null,Yn=!1,He=null,_n=null;function la(n,i){return typeof n=="string"?n:typeof n=="function"?n(i):n&&typeof n=="object"?n[i]:null}function Ft(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function ca(){for(var n=0,i=0,m=0,g=0;g<be.length;g++)Ft(be[g])&&(n+=be[g].x,i+=be[g].y,m++);return m>0?[n/m,i/m]:null}function $s(n,i,m,g,x){if(n.vx=0,n.vy=0,!Ft(n)){if(g){var w=gt(Z/2,J/2);if(isFinite(w[0])&&isFinite(w[1])){var I=Math.random()*2*Math.PI,G=1/Math.max(U.k,1e-9);n.x=w[0]+Math.cos(I)*G,n.y=w[1]+Math.sin(I)*G;return}}var N=i!=null&&ht(i)?$e.get(i):null;if(!Ft(N)){N=null;for(var z=0;z<me.links.length&&!N;z++){var ee=me.links[z],W=ee.source===n?ee.target:ee.target===n?ee.source:null;W&&ht(W.id)&&Ft(W)&&(N=W)}}var V,Se,ye,Ee;if(N)Se=N.x,ye=N.y,V=x&&Math.hypot(Se-x[0],ye-x[1])>=1?Math.atan2(ye-x[1],Se-x[0]):Math.random()*2*Math.PI,V+=(Math.random()-.5)*(Math.PI/1.5),Ee=N.radius+n.radius+4;else{var ke=Rt();Se=x?x[0]:0,ye=x?x[1]:0,V=Math.random()*2*Math.PI,Ee=isFinite(ke.minX)?Math.hypot(ke.maxX-ke.minX,ke.maxY-ke.minY)/2+Math.max(Wt,30):Math.random()*10}if(n.x=Se+Math.cos(V)*Ee,n.y=ye+Math.sin(V)*Ee,m&&N){var Te=Math.max(.6*Wt,3*(N.radius+n.radius))/1.5;n.vx=Math.cos(V)*Te,n.vy=Math.sin(V)*Te}}}function fa(n){var i=ue.alpha();ue.stop(),Po(),qt.nodes=Me,qt.links=da(),Go(),ue.alpha(Math.max(i,n)),at=oo(Me,qe,Be),yr(),zn(),le()}function Ks(){if(Mt.length!==0){var n=Mt;if(Mt=[],Ge===null){for(var i=0;i<n.length;i++)n[i].resolve();return}for(var m=ca(),g=0,x=0;x<n.length;x++){var w=n[x],I=w.ids,G={nodes:[],whenSeen:w.whenSeen,pending:w.whenSeen,resolve:w.resolve};if(Lt.push(G),w.whenSeen){Ar.push({request:w,wait:G});continue}for(var N=0;N<I.length;N++){var z=I[N],ee=$e.get(z);if(!(!ee||Ge.has(z))){var W=!!w.pop;$s(ee,la(w.from,z),W,!!w.centre,m),Ge.add(z),Sr.add(z),Fr.add(z);var V=rt.get(z);V.revealMs=Math.max(0,F(w.fade,sa)),V.revealPop=W,V.highlight=0,V.reveal=V.revealMs>0?0:1,V.reveal<1&&(Er=!0),G.nodes.push(V),g++}}}!Qt&&Ar.length>0&&ma(),g!==0&&fa(.3)}}function da(){return _t.size===0?qe:qe.filter(function(n){return!_t.has(n.source)&&!_t.has(n.target)})}function ma(){var n=Ar.shift(),i=new Map,m=[];function g(Zn){var xt={};for(var Fa in Zn)xt[Fa]=Zn[Fa];return delete xt.index,xt.vx=0,xt.vy=0,xt.fx=null,xt.fy=null,i.set(Zn.id,xt),m.push(xt),xt}for(var x=[],w=0;w<be.length;w++){var I=be[w];if(Ft(I)){var G=g(I);G.fx=I.x,G.fy=I.y,x.push([I,I.x,I.y])}}for(var N=[],z=n.request,ee=0;ee<z.ids.length;ee++){var W=z.ids[ee];!$e.has(W)||Ge.has(W)||i.has(W)||(g($e.get(W)),N.push(W))}for(var V=new Map,Se=0;Se<me.links.length;Se++){var ye=me.links[Se],Ee=ye.source.id,ke=ye.target.id;!i.has(Ee)||!i.has(ke)||(V.has(Ee)||V.set(Ee,[]),V.has(ke)||V.set(ke,[]),V.get(Ee).push(ke),V.get(ke).push(Ee))}for(var Te=ca(),It=Rt(),Je=new Set(x.map(function(Zn){return Zn[0].id})),Fn=0;Fn<N.length;Fn++){for(var et=i.get(N[Fn]),$n=la(z.from,et.id),je=Je.has($n)?i.get($n):null,bn=V.get(et.id)||[],Jt=0;Jt<bn.length&&!je;Jt++)Je.has(bn[Jt])&&(je=i.get(bn[Jt]));var lt;if(je){lt=Te&&Math.hypot(je.x-Te[0],je.y-Te[1])>=1?Math.atan2(je.y-Te[1],je.x-Te[0]):Math.random()*2*Math.PI,lt+=(Math.random()-.5)*(Math.PI/1.5);var Kn=je.radius+et.radius+4;et.x=je.x+Math.cos(lt)*Kn,et.y=je.y+Math.sin(lt)*Kn}else{lt=Math.random()*2*Math.PI;var en=isFinite(It.minX)?Math.hypot(It.maxX-It.minX,It.maxY-It.minY)/2+Math.max(Wt,30):Math.random()*10;et.x=(Te?Te[0]:0)+Math.cos(lt)*en,et.y=(Te?Te[1]:0)+Math.sin(lt)*en}Je.add(et.id)}for(var qn=[],xn=0;xn<me.links.length;xn++){var Tr=me.links[xn],Qn=i.get(Tr.source.id),_a=i.get(Tr.target.id);Qn&&_a&&qn.push({source:Qn,target:_a})}var Lu=Xu(v,{nodes:m,links:qn,linkKeys:me.linkKeys},xo);Lu.stop(),Lu.alpha(1),Qt={sim:Lu,copyById:i,fresh:N,shown:x,job:n}}function qs(){if(Qt){var n=Qt.sim,i=performance.now()+_;do n.tick();while(n.alpha()>=D&&performance.now()<i);n.alpha()<D&&Qs()}}function Qs(){var n=Qt;Qt=null;for(var i=0,m=0,g=0;g<n.shown.length;g++)i+=n.shown[g][0].x-n.shown[g][1],m+=n.shown[g][0].y-n.shown[g][2];n.shown.length>0&&(i/=n.shown.length,m/=n.shown.length);for(var x=n.job.request,w=n.job.wait,I=0,G=0;G<n.fresh.length;G++){var N=n.fresh[G];if(!Ge.has(N)){var z=$e.get(N),ee=n.copyById.get(N);z.x=ee.x+i,z.y=ee.y+m,z.vx=0,z.vy=0,Ge.add(N);var W=rt.get(N);W.revealMs=Math.max(0,F(x.fade,sa)),W.revealPop=!!x.pop,W.highlight=0,W.reveal=0,_t.add(W),w.nodes.push(W),I++}}w.pending=!1,I>0&&(ie==="scroll"?!Ae&&!we&&(Ae=Un()):Qe||(Qe=Un()),fa(b)),Ar.length>0&&ma(),le()}function Zs(){var n=!1;_t.forEach(function(i){var m=i.screen,g=i.sim.radius*m.scale;m.x+g<0||m.y+g<0||m.x-g>Z||m.y-g>J||(_t.delete(i),i.reveal=i.revealMs>0?0:1,i.reveal<1&&(Er=!0),n=!0)}),n&&(qt.links=da(),ot=!0)}function Js(){for(var n=[],i=0;i<Lt.length;i++){var m=Lt[i],g=!m.pending&&m.nodes.every(function(x){return x.reveal>=1||_t.has(x)});g?m.resolve():n.push(m)}Lt=n}function el(n){if(!Er)return!1;for(var i=!1,m=0;m<Me.length;m++){var g=Me[m];g.reveal>=1||_t.has(g)||(g.reveal=rn(g.reveal,1,n/g.revealMs),g.reveal<1&&(i=!0))}return Er=i,!0}var bt=null;function ha(){bt&&bt!==Dt&&bt!==fe&&(bt.fx=null,bt.fy=null),bt=null}function tl(n){Yn=!1;var i=Xn!==null&&ht(Xn)?$e.get(Xn):null;if(!i||!Ft(i)||!Pe||j||!(wu>0)||i===Dt||i===fe){ha();return}bt!==i&&ha(),bt=i;var m=Pe[0],g=Pe[1];Ze&&(m=Z/2+Ze[0]*Math.tanh((m-Z/2)/Ze[0]),g=J/2+Ze[1]*Math.tanh((g-J/2)/Ze[1]));var x=gt(m,g),w=x[0]-i.x,I=x[1]-i.y,G=Math.hypot(w,I);if(isFinite(G)&&G>=.5){var N=G*Ur(.04,n),z=wu*n/1e3/Math.max(U.k,1e-9),ee=Math.min(G,N,z);i.x+=w/G*ee,i.y+=I/G*ee,Yn=!0}if(Ze){var W=Cn(H,i.x*U.k+U.x,i.y*U.k+U.y),V=X(W.x,Z/2-Ze[0],Z/2+Ze[0]),Se=X(W.y,J/2-Ze[1],J/2+Ze[1]);if(V!==W.x||Se!==W.y){var ye=gt(V,Se);isFinite(ye[0])&&isFinite(ye[1])&&(i.x=ye[0],i.y=ye[1],Yn=!0)}}if(i.fx=i.x,i.fy=i.y,!!Yn){Yt=!0,Ue=!0,le();for(var Ee=0;Ee<qe.length;Ee++)if(qe[Ee].source.sim===i||qe[Ee].target.sim===i){pn(.05);break}}}function nl(){if(Wn.length!==0){var n=Wn;Wn=[];for(var i=0;i<n.length;i++)try{Y.onHover(n[i])}catch(m){console.error("[Graph] Director error:",m)}}}var Ru={nodes:function(){return me.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return me.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return $e.has(n)&&ht(n)},reveal:function(n,i,m){var g={ids:[].concat(n||[]),from:i,fade:m&&m.fade,pop:!!(m&&m.pop),centre:!!(m&&m.centre),whenSeen:!!(m&&m.whenSeen),resolve:null},x=new Promise(function(w){g.resolve=w});return Mt.push(g),le(),x},follow:function(n,i,m){Xn=n??null,wu=F(i,120),Ze=L(m),le()},lensOutside:function(n){n?He={box:L(n.box),pull:X(F(n.pull,ou),0,.9)}:He=null,oa(),le()},magnify:function(n,i){var m=n==null?ru:X(F(n,ru),1,16),g=Math.max(0,F(i,Ao));ut={from:Oe,to:m,t:0,ms:g},le()},lensMode:function(){return ie},unfocus:function(){Dr=!1,Tt=!1,Le=null,Ye(null),he=[0,0],ie==="scroll"&&(we={at:On,release:!0}),le()},focus:function(n){if(n==null){Ru.unfocus();return}var i=rt.get(n);if(!(!i||!ht(n))){if(Dr=!1,Tt=!0,Ye(n),Fu(),he=[0,0],ie==="scroll"){var m=i.sim;we={at:function(){return[m.x,m.y]},hold:!0}}else re.style.cursor=Kt(Pe?Dn(Pe):null);le()}},setStableFit:function(n){Ho=!!n,le()},pinLabel:function(n,i){var m=rt.get(n);m&&(m.labelPin=i===!1?0:typeof i=="number"?X(i,0,1):1,le())},positions:function(){for(var n={},i=0;i<be.length;i++)Ft(be[i])&&(n[be[i].id]=[be[i].x,be[i].y]);return n},hovered:function(){return Be},allowZoom:function(n){ir=qr&&!!n,ir||(ae=null)}};function pa(){var n=$e.get(ve);!n||!ht(ve)||(wt=1,Re=null,Ru.focus(ve),ie==="focus"&&(Le=n),le())}fs&&pa();var Bt=null,jn=!1,Cr=!1,Sr=new Set;function va(){return!Cr&&ue.alpha()<D&&(Cr=!0),Cr}function rl(){if(va()){if(Sr.size>0&&ue.alpha()<D&&(Sr.clear(),jn=!0),!pr||!(U.k>0)){Bt&&(Bt=null,ue.freeze(null));return}var n=Un();if(!(Bt&&!jn&&Math.abs(n[0]-Bt.x)*U.k<f*Z&&Math.abs(n[1]-Bt.y)*U.k<f*J&&Math.abs(U.k/Bt.k-1)<f)){jn=!1;for(var i=u*Z/2/U.k,m=u*J/2/U.k,g=new Set,x=0;x<be.length;x++){var w=be[x];w===fe||w.id===Xn||at.has(w.id)||Sr.has(w.id)||(Math.abs(w.x-n[0])>i||Math.abs(w.y-n[1])>m)&&g.add(w.id)}Bt={x:n[0],y:n[1],k:U.k},ue.freeze(g)}}}var Vn=!1,Tu=!1,kt=performance.now(),wr=!0;function Zt(){!Tu||Vn||(Tu=!1,kt=performance.now()-p,requestAnimationFrame(Mu))}function le(){ot=!0,Zt()}function ga(){yo(),cr.forEach(iu),le()}document.addEventListener("themechange",ga);var Rr=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){wr=n[n.length-1].isIntersecting,wr&&Zt()}):null;Rr&&Rr.observe(re);function ul(){try{return Ke.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),Da(),M(B,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function Mu(n){if(!Vn){var i=X((n||performance.now())-kt,0,50);kt=n||performance.now(),nl();var m=Ps(i);if(m&&(ot=!0,Yt=!0),Ks(),el(i)&&(ot=!0),tl(i),rl(),fe&&j){var g=gt(j.last[0],j.last[1]),x=Math.hypot(g[0]-fe.x,g[1]-fe.y);x>c/Math.max(U.k,1e-9)&&(Du=kt,bu(),pn(.3)),fe.fx=fe.x=g[0],fe.fy=fe.y=g[1],it=[g[0],g[1]],ue.focusCentre(it),ot=!0}var w=!1;zs();var I=Ko(1,kt);if(st()||fe){var G=kt-Du,N=Math.min(zu(G,ys,In),Ko(0,kt)),z=fe?N:Math.min(zu(G,xs,In),I);ue.settle(N,z);var ee=l/Math.max(U.k,1e-9);w=N===0&&z===0&&!ue.focusOutOfBounds(ee)&&!ue.focusOffRing(ee)}else ue.settle(1,I),I===0&&(w=!0,ue.alpha(0));if(!w&&ue.alpha()>=ue.alphaMin()&&(ue.tick(),Gs(kt),ot=!0,Yt=!0),qs(),va(),Fu(),dr&&(dr=!1,ws(),ot=!0),(ot||gu)&&wr&&ul()){ot=!1,Hi(Me,U,H,on),_t.size>0&&Zs(),Lt.length>0&&Js(),Tt||(ie==="scroll"?Dr&&Ye(Us()):(Be!==null||Hn!==null||Yn&&Ln)&&Pe&&!j&&yu(Eu(Pe)));var W=i/Fs,V=Be!==null?1:0;_r=rn(_r,V,W),gu=Xi(Me,qe,W)||_r!==V,qt.hoveredId=Be,qt.hoverAmount=Ce(0,1,_r),Au.x=H.cx,Au.y=H.cy,qt.labelOpacity=Ce(0,1,lr),Vi(qt,ia),Ke.render(ia)}if(!Vn){Vs();var Se=wr&&(ot||gu)||m||Mt.length>0||Qt!==null||Wn.length>0||dr||!w&&ue.alpha()>=ue.alphaMin();Se?requestAnimationFrame(Mu):Tu=!0}}}if(typeof Y.attach=="function")try{Y.attach(Ru)}catch(n){console.error("[Graph] Director error:",n)}function Da(){Vn=!0,xu(),ue.stop();for(var n=0;n<Lt.length;n++)Lt[n].resolve();for(var i=0;i<Mt.length;i++)Mt[i].resolve();Lt=[],Mt=[],re.removeEventListener("pointerdown",Zo),re.removeEventListener("pointermove",Jo),re.removeEventListener("pointerup",xr),re.removeEventListener("pointercancel",xr),re.removeEventListener("pointerleave",na),re.removeEventListener("wheel",ta),window.removeEventListener("pointermove",ra),document.documentElement.removeEventListener("mouseleave",aa),document.removeEventListener("themechange",ga),Rr&&Rr.disconnect(),Ke.destroy()}return Mu(),Da}var Fe=[],Ne=[],Xe=0,ct=0;function Rn(){for(var B=0;B<Fe.length;B++)Fe[B]();Fe=[]}function xe(){ct++;for(var B=0;B<Ne.length;B++)Ne[B]();Ne=[]}var Ct=[],Tn=[],rr=null,ur=null,or=null;function os(B,te){for(var $=B.composedPath?B.composedPath():[B.target],Y=0;Y<$.length;Y++)if($[Y].matches&&$[Y].matches(te))return!0;return!1}function jr(){xe();for(var B=0;B<Ct.length;B++){Ct[B].classList.remove("active");var te=Ct[B].closest(".sidebar");te&&(te.style.zIndex="")}}function Mn(){for(var B=0;B<Ct.length;B++)if(Ct[B].classList.contains("active"))return!0;return!1}function Vr(){xe();for(var B=ct,te=E(),$=0;$<Ct.length;$++){var Y=Ct[$];Y.classList.add("active");var Ve=Y.closest(".sidebar");Ve&&(Ve.style.zIndex="1");var ve=Y.querySelector(".global-graph-container");ve&&(function($r){se($r,te,void 0).then(function(ft){B!==ct?ft():Ne.push(ft)}).catch(function(ft){console.error("[Graph] Global render error:",ft)})})(ve)}}function so(){Mn()?jr():Vr()}function lo(){Rn();var B=++Xe,te=E();_e(te);for(var $=document.querySelectorAll(".graph-container"),Y=0;Y<$.length;Y++)(function(Ve){se(Ve,te,B).then(function(ve){B===Xe&&Fe.push(ve)}).catch(function(ve){console.error("[Graph] Local render error:",ve)})})($[Y])}function ar(B){var te=B.detail?B.detail.url:E();if(_e(Nt(te)),lo(),Ct=Array.from(document.querySelectorAll(".global-graph-outer")),or)for(var $=0;$<Tn.length;$++)Tn[$].removeEventListener("click",or);Tn=Array.from(document.querySelectorAll(".global-graph-icon")),or=function(){so()};for(var $=0;$<Tn.length;$++)Tn[$].addEventListener("click",or);rr&&document.removeEventListener("click",rr),rr=function(Y){Mn()&&!os(Y,".global-graph-container, .global-graph-icon")&&jr()},document.addEventListener("click",rr),ur&&document.removeEventListener("keydown",ur),ur=function(Y){if(Y.key==="Escape"){Mn()&&jr();return}Y.key==="g"&&(Y.ctrlKey||Y.metaKey)&&!Y.shiftKey&&(Y.preventDefault(),so())},document.addEventListener("keydown",ur),Mn()&&Vr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){ar({detail:{url:E()}})}):ar({detail:{url:E()}}),document.addEventListener("prenav",function(){Rn(),xe()}),document.addEventListener("nav",ar),document.addEventListener("render",ar),window.quartzGraph={version:1,recolours:!0,render:function(B,te,$){return se(B,te,void 0,$||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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