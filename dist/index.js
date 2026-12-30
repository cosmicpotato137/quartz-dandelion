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
var graph_inline_default = 'var Es=Object.defineProperty;var As=(e,t,r)=>t in e?Es(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Ur=(e,t,r)=>As(e,typeof t!="symbol"?t+"":t,r);var Pc=Object.hasOwnProperty;var za,pe,Xa,Cs,Gt,Oa,Ya,ja,jo,Hr,tr,Va,qo,$o,Ko,Ss,$a={},Xr=[],ws=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,jr=Array.isArray;function yt(e,t){for(var r in t)e[r]=t[r];return e}function Qo(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Vo(e,t,r,o,a){var l={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Xa,__i:-1,__u:0};return a==null&&pe.vnode!=null&&pe.vnode(l),l}function An(e){return e.children}function zr(e,t){this.props=e,this.context=t}function En(e,t){if(t==null)return e.__?En(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?En(e):null}function Rs(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],l=yt({},t);l.__v=t.__v+1,pe.vnode&&pe.vnode(l),Za(e.__P,l,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??En(t),!!(32&t.__u),a),l.__v=t.__v,l.__.__k[l.__i]=l,Ls(o,l,a),t.__e=t.__=null,l.__e!=r&&Ka(l)}}function Ka(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Ka(e)}function Ua(e){(!e.__d&&(e.__d=!0)&&Gt.push(e)&&!Yr.__r++||Oa!=pe.debounceRendering)&&((Oa=pe.debounceRendering)||Ya)(Yr)}function Yr(){try{for(var e,t=1;Gt.length;)Gt.length>t&&Gt.sort(ja),e=Gt.shift(),t=Gt.length,Rs(e)}finally{Gt.length=Yr.__r=0}}function qa(e,t,r,o,a,l,s,c,d,h,p){var u,f,v,g,b,R,k,M=o&&o.__k||Xr,S=t.length;for(d=Ts(r,t,M,d,S),u=0;u<S;u++)(v=r.__k[u])!=null&&(f=v.__i!=-1&&M[v.__i]||$a,v.__i=u,R=Za(e,v,f,a,l,s,c,d,h,p),g=v.__e,v.ref&&f.ref!=v.ref&&(f.ref&&Zo(f.ref,null,v),p.push(v.ref,v.__c||g,v)),b==null&&g!=null&&(b=g),(k=!!(4&v.__u))||f.__k===v.__k?(d=Qa(v,d,e,k),k&&f.__e&&(f.__e=null)):typeof v.type=="function"&&R!==void 0?d=R:g&&(d=g.nextSibling),v.__u&=-7);return r.__e=b,d}function Ts(e,t,r,o,a){var l,s,c,d,h,p=r.length,u=p,f=0;for(e.__k=new Array(a),l=0;l<a;l++)(s=t[l])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[l]=Vo(null,s,null,null,null):jr(s)?s=e.__k[l]=Vo(An,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[l]=Vo(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[l]=s,d=l+f,s.__=e,s.__b=e.__b+1,c=null,(h=s.__i=Ms(s,r,d,u))!=-1&&(u--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(a>p?f--:a<p&&f++),typeof s.type!="function"&&(s.__u|=4)):h!=d&&(h==d-1?f--:h==d+1?f++:(h>d?f--:f++,s.__u|=4))):e.__k[l]=null;if(u)for(l=0;l<p;l++)(c=r[l])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=En(c)),ti(c,c));return o}function Qa(e,t,r,o){var a,l;if(typeof e.type=="function"){for(a=e.__k,l=0;a&&l<a.length;l++)a[l]&&(a[l].__=e,t=Qa(a[l],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=En(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Ms(e,t,r,o){var a,l,s,c=e.key,d=e.type,h=t[r],p=h!=null&&(2&h.__u)==0;if(h===null&&c==null||p&&c==h.key&&d==h.type)return r;if(o>(p?1:0)){for(a=r-1,l=r+1;a>=0||l<t.length;)if((h=t[s=a>=0?a--:l++])!=null&&(2&h.__u)==0&&c==h.key&&d==h.type)return s}return-1}function Wa(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||ws.test(t)?r:r+"px"}function Wr(e,t,r,o,a){var l,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Wa(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Wa(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")l=t!=(t=t.replace(Va,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+l]=r,r?o?r[tr]=o[tr]:(r[tr]=qo,e.addEventListener(t,l?Ko:$o,l)):e.removeEventListener(t,l?Ko:$o,l);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Ha(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Hr]==null)t[Hr]=qo++;else if(t[Hr]<r[tr])return;return r(pe.event?pe.event(t):t)}}}function Za(e,t,r,o,a,l,s,c,d,h){var p,u,f,v,g,b,R,k,M,S,w,F,B,A,L,y,_=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),l=[c=t.__e=r.__e]),(p=pe.__b)&&p(t);e:if(typeof _=="function"){u=s.length;try{if(M=t.props,S=_.prototype&&_.prototype.render,w=(p=_.contextType)&&o[p.__c],F=p?w?w.props.value:p.__:o,r.__c?k=(f=t.__c=r.__c).__=f.__E:(S?t.__c=f=new _(M,F):(t.__c=f=new zr(M,F),f.constructor=_,f.render=ks),w&&w.sub(f),f.state||(f.state={}),f.__n=o,v=f.__d=!0,f.__h=[],f._sb=[]),S&&f.__s==null&&(f.__s=f.state),S&&_.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=yt({},f.__s)),yt(f.__s,_.getDerivedStateFromProps(M,f.__s))),g=f.props,b=f.state,f.__v=t,v)S&&_.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),S&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(S&&_.getDerivedStateFromProps==null&&M!==g&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(M,F),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(M,f.__s,F)===!1){t.__v!=r.__v&&(f.props=M,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(C){C&&(C.__=t)}),Xr.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&s.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(M,f.__s,F),S&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(g,b,R)})}if(f.context=F,f.props=M,f.__P=e,f.__e=!1,B=pe.__r,A=0,S)f.state=f.__s,f.__d=!1,B&&B(t),p=f.render(f.props,f.state,f.context),Xr.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,B&&B(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++A<25);f.state=f.__s,f.getChildContext!=null&&(o=yt(yt({},o),f.getChildContext())),S&&!v&&f.getSnapshotBeforeUpdate!=null&&(R=f.getSnapshotBeforeUpdate(g,b)),L=p!=null&&p.type===An&&p.key==null?ei(p.props.children):p,c=qa(e,jr(L)?L:[L],t,r,o,a,l,s,c,d,h),f.base=t.__e,t.__u&=-161,f.__h.length&&s.push(f),k&&(f.__E=f.__=null)}catch(C){if(s.length=u,t.__v=null,d||l!=null){if(C.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;l!=null&&(l[l.indexOf(c)]=null),t.__e=c}else if(l!=null)for(y=l.length;y--;)Qo(l[y])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),C.then||Ja(t),pe.__e(C,t,r)}}else l==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=Bs(r.__e,t,r,o,a,l,s,d,h);return(p=pe.diffed)&&p(t),128&t.__u?void 0:c}function Ja(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Ja))}function Ls(e,t,r){for(var o=0;o<r.length;o++)Zo(r[o],r[++o],r[++o]);pe.__c&&pe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(l){l.call(a)})}catch(l){pe.__e(l,a.__v)}})}function ei(e){return typeof e!="object"||e==null||e.__b>0?e:jr(e)?e.map(ei):e.constructor!==void 0?null:yt({},e)}function Bs(e,t,r,o,a,l,s,c,d){var h,p,u,f,v,g,b,R=r.props||$a,k=t.props,M=t.type;if(M=="svg"?a="http://www.w3.org/2000/svg":M=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),l!=null){for(h=0;h<l.length;h++)if((v=l[h])&&"setAttribute"in v==!!M&&(M?v.localName==M:v.nodeType==3)){e=v,l[h]=null;break}}if(e==null){if(M==null)return document.createTextNode(k);e=document.createElementNS(a,M,k.is&&k),c&&(pe.__m&&pe.__m(t,l),c=!1),l=null}if(M==null)R===k||c&&e.data==k||(e.data=k);else{if(l=M=="textarea"&&k.defaultValue!=null?null:l&&za.call(e.childNodes),!c&&l!=null)for(R={},h=0;h<e.attributes.length;h++)R[(v=e.attributes[h]).name]=v.value;for(h in R)v=R[h],h=="dangerouslySetInnerHTML"?u=v:h=="children"||h in k||h=="value"&&"defaultValue"in k||h=="checked"&&"defaultChecked"in k||Wr(e,h,null,v,a);for(h in k)v=k[h],h=="children"?f=v:h=="dangerouslySetInnerHTML"?p=v:h=="value"?g=v:h=="checked"?b=v:c&&typeof v!="function"||R[h]===v||Wr(e,h,v,R[h],a);if(p)c||u&&(p.__html==u.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(u&&(e.innerHTML=""),qa(t.type=="template"?e.content:e,jr(f)?f:[f],t,r,o,M=="foreignObject"?"http://www.w3.org/1999/xhtml":a,l,s,l?l[0]:r.__k&&En(r,0),c,d),l!=null)for(h=l.length;h--;)Qo(l[h]);c&&M!="textarea"||(h="value",M=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[h]||M=="progress"&&!g||M=="option"&&g!=R[h])&&Wr(e,h,g,R[h],a),h="checked",b!=null&&b!=e[h]&&Wr(e,h,b,R[h],a))}return e}function Zo(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){pe.__e(a,r)}}function ti(e,t,r){var o,a;if(pe.unmount&&pe.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Zo(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(l){pe.__e(l,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&ti(o[a],t,r||typeof e.type!="function");r||Qo(e.__e),e.__c=e.__=e.__e=void 0}function ks(e,t,r){return this.constructor(e,r)}za=Xr.slice,pe={__e:function(e,t,r,o){for(var a,l,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((l=a.constructor)&&l.getDerivedStateFromError!=null&&(a.setState(l.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),s=a.__d),s)return a.__E=a}catch(c){e=c}throw e}},Xa=0,Cs=function(e){return e!=null&&e.constructor===void 0},zr.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=yt({},this.state),typeof e=="function"&&(e=e(yt({},r),this.props)),e&&yt(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Ua(this))},zr.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Ua(this))},zr.prototype.render=An,Gt=[],Ya=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ja=function(e,t){return e.__v.__b-t.__v.__b},Yr.__r=0,jo=Math.random().toString(8),Hr="__d"+jo,tr="__a"+jo,Va=/(PointerCapture)$|Capture$/i,qo=0,$o=Ha(!1),Ko=Ha(!0),Ss=0;function Je(e){let t=Gs(Ns(e,"index"),!0);return t.length===0?"/":t}function ni(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Jo(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Vr(e,t){let r=t??Jo(),o=e.startsWith("/")?e:"/"+e;return r+o}function Ps(e,t){return e===t||e.endsWith("/"+t)}function Ns(e,t){return Ps(e,t)&&(e=e.slice(0,-t.length)),e}function Gs(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function ri(e){let t=e.split("/"),r=[];for(let o=0;o<t.length;o++)r.push(t.slice(0,o+1).join("/"));return r}function oi(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function ui(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function $r(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function rn(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function eu(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function $(e,t,r){return Math.min(r,Math.max(t,e))}function de(e,t,r){return e+(t-e)*r}function Te(e,t,r){let o=$((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Kr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Os(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var di=8;function Us(e,t,r,o=di){let a=t,l=r,s=-1,c=-1;for(let d=0;d<r;d++){let h=d*t*4;for(let p=0;p<t;p++)e[h+p*4+3]<=o||(p<a&&(a=p),p>s&&(s=p),d<l&&(l=d),c=d)}return s<0?null:{x:a,y:l,width:s-a+1,height:c-l+1}}var Ws=4096*4096;function mi(e,t,r=1){let o=$(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>Ws;)a/=2;return a}function Hs(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function ai(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var zs={disc:.9,diamond:1},Xs=.98;function Ys(e,t,r,o,a=di){let l=Us(e,t,r,a);if(!l)return null;let s=l.x+l.width/2,c=l.y+l.height/2,d=0,h=0;for(let p=l.y;p<l.y+l.height;p++){let u=p*t*4,f=Math.abs(p+.5-c)+.5;for(let v=l.x;v<l.x+l.width;v++){if(e[u+v*4+3]<=a)continue;h++;let g=Math.abs(v+.5-s)+.5,b=o==="diamond"?g+f:Math.hypot(g,f);b>d&&(d=b)}}return{bounds:l,cover:h/(l.width*l.height),reach:d}}function js(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*zs[e.shape]}var qr=128;function hi(e,t,r){let o=Hs(e),a=o?o[0]/o[1]:1,l=a>=1?qr:Math.max(1,Math.round(qr*a)),s=a>=1?Math.max(1,Math.round(qr/a)):qr,c={x:0,y:0,width:l,height:s},d=ai(l,s,{willReadFrequently:!0}),h=ai(t,t);if(!d||!h)return null;try{d[1].drawImage(e,0,0,l,s)}catch{return null}let p=null;try{p=Ys(d[1].getImageData(0,0,l,s).data,l,s,r.shape)}catch{}let u,f,v;if(p&&p.cover<Xs&&p.reach>0)u=t/2*js(r)/p.reach,f=p.bounds.x+p.bounds.width/2,v=p.bounds.y+p.bounds.height/2;else{let g=Os(p?p.bounds:c);u=t/g.width,f=g.x+g.width/2,v=g.y+g.height/2}try{h[1].drawImage(e,t/2-f*u,t/2-v*u,l*u,s*u)}catch{return null}return h[0]}var Vs={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function ii(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=Vs[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var li=512;function si(e){return String(Math.round(e*1e3)/1e3)}function $s(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,l=e.slice(o,a),s=new Map;for(let f of l.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=ii(s.get("width")),d=ii(s.get("height"));if(c!==null&&d!==null)return e;let h=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),p=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;p!==null?c!==null?d=c/p:d!==null?c=d*p:(c=p>=1?li:li*p,d=c/p):(c=c??300,d=d??150);let u=l.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${si(c)}" height="${si(d)}"`);return e.slice(0,o)+u+e.slice(a)}function Ks(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function qs(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Ks(e,r.type)){let o=$s(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function ci(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var fi=new Map;function pi(e){let t=fi.get(e);return t||(t=qs(e).then(r=>ci(r,!1),()=>ci(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),fi.set(e,t)),t}function Qs(e,t,r){let o=e.map((p,u)=>u).sort((p,u)=>(t[u]??0)-(t[p]??0)),a=new Array(e.length).fill(0),l=new Array(e.length).fill(0),s=0,c=0,d=0,h=0;for(let p of o){let u=e[p]??0,f=t[p]??0;s>0&&s+u>r&&(c+=d,s=0,d=0),a[p]=s,l[p]=c,s+=u,d=Math.max(d,f),h=Math.max(h,s)}return{x:a,y:l,width:h,height:c+d}}var Zs=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Js(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function vi(e,t,r){let o=[],a=[],l=0;for(let s of e){let c=a.length>0&&s.spaced?r+s.width:s.width;a.length>0&&l+c>t?(o.push(a),a=[s],l=s.width):(a.push(s),l+=c)}return a.length>0&&o.push(a),o}function ec(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let c=[];if(r(s)<=t)c.push(s);else for(let d of s.match(Zs)??[s])r(d)<=t?c.push(d):c.push(...Js(d));c.forEach((d,h)=>o.push({text:d,width:r(d),spaced:h===0}))}if(o.length===0)return[e];let a=r(" "),l=vi(o,t,a);if(l.length>1){let s=0,c=0;for(let p of o)s+=p.width,c=Math.max(c,p.width);let d=Math.max(c,s/l.length),h=t;for(let p=0;p<20&&h-d>.25;p++){let u=(d+h)/2,f=vi(o,u,a);f.length<=l.length?(l=f,h=u):d=u}}return l.map(s=>s.map((c,d)=>d>0&&c.spaced?" "+c.text:c.text).join(""))}var Qr=4;function gi(e,t,r,o,a,l=2,s=0){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,l)*Math.max(o,1)),p=null;for(;;){let u=t*h;d.font=`${u}px ${r}`;let f=d.measureText("Mg"),v=f.fontBoundingBoxAscent||u*.8,g=f.fontBoundingBoxDescent||u*.25,b=Math.ceil(v+g),R=Math.min(b,Math.ceil(u*1.2)),k=A=>d.measureText(A).width;p??(p=e.map(A=>ec(A,s*h,k)));let M=p.map(A=>A.map(L=>Math.ceil(k(L)))),S=M.map(A=>Math.max(0,...A)),w=p.map(A=>b+(A.length-1)*R),F=Qs(S.map(A=>A+2*Qr),w.map(A=>A+2*Qr),a);if((F.width>a||F.height>a)&&h>.25){h*=.75;continue}c.width=$(F.width,1,a),c.height=$(F.height,1,a),d.font=`${u}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let B=p.map((A,L)=>{let y=(F.x[L]??0)+Qr,_=(F.y[L]??0)+Qr,C=S[L]??0,U=w[L]??0;return A.forEach((E,I)=>{let X=Math.round((C-(M[L]?.[I]??C))/2);d.fillText(E,y+X,_+I*R+v)}),{u0:y/c.width,v0:_/c.height,u1:(y+C)/c.width,v1:(_+U)/c.height,w:C/h,h:U/h}});return{canvas:c,rects:B}}}var nr={arrows:!1,textFadeThreshold:-1,labelWidth:10,nodeSize:1,linkThickness:3,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:3,lensReach:1e3,lensPull:.4,lensLinkPull:.2,lensLinkPullRadius:300,lensInset:24,lensHideScale:.9,lensLabelRadius:120,lensSmoothing:.7,lensTransition:400,lensSpread:0,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:50,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},tu={centreForce:.52,repelForce:10,linkForce:.5,linkDistance:30,hoverRestHold:1e3,hoverFocusHold:500,hoverSettleFade:1e3,stopAfter:10,stopEnergy:.001},tf={...nr,nodeSize:2,linkThickness:5,lensMagnification:4,lensPull:.9,nodeSpacing:60,lensHideScale:.95,lensLabelRadius:300,lensSmoothing:.8,hoverLinkSlack:80,hoverShift:1.5,hoverEdgeBias:5,hoverFade:1e3},nf={...tu,repelForce:20,linkForce:.4,linkDistance:150};function nu(e){return(Math.pow(.01,1-$(e,0,1))-.01)/(1-.01)}function Di(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function _i(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Fi(e,t){return $(Math.log2(e)+1-t,0,1)}function yi(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:l,nodeSize:s}=e,c=e.hideTags===!0,d=e.showTags&&!c,h=_=>c&&_!==o&&_.startsWith("tags/"),p=[],u=new Set,f=new Set,v=new Set([...t.keys()].filter(_=>!h(_)));function g(_,C){let U=_+`\n`+C;_===C||u.has(U)||(u.add(U),p.push({source:_,target:C}))}let b=o==="tags/"||o==="tags",R=!b&&o.startsWith("tags/");t.forEach((_,C)=>{if(v.has(C)){for(let U of _.links??[]){let E=Je(U);v.has(E)&&g(C,E)}for(let U of _.tags??[]){let E=Je("tags/"+U);d&&!l.includes(U)&&(f.add(E),g(C,E)),b&&!l.includes(U)?g(o,E):R&&ri(U).some(I=>Je("tags/"+I)===o)&&g(C,o)}}});let k=new Map;for(let _ in r){let C=Je(_);if(v.has(C))for(let U of r[_]??[])!U||typeof U.url!="string"||(k.has(U.url)||k.set(U.url,U.text||U.url),g(C,U.url))}let M=new Map;for(let _ of p)M.set(_.source,(M.get(_.source)??0)+1),M.set(_.target,(M.get(_.target)??0)+1);let S=new Set;if(a>=0){let _=[o],C=new Set([o]);for(let U=0;U<=a&&_.length>0;U++){let E=[];for(let I of _){S.add(I);for(let X of p)X.source===I&&!C.has(X.target)&&(C.add(X.target),E.push(X.target)),X.target===I&&!C.has(X.source)&&(C.add(X.source),E.push(X.source))}_=E}}else if(v.forEach(_=>S.add(_)),f.forEach(_=>S.add(_)),k.forEach((_,C)=>S.add(C)),b||R){S.add(o);for(let _ of p)_.source===o&&S.add(_.target),_.target===o&&S.add(_.source)}let w=e.linkImages??{},F=e.imageSize??1,B=_=>{let C=Object.prototype.hasOwnProperty.call(w,_)?w[_]:void 0;return typeof C=="string"&&C!==""?C:void 0},A=[],L=new Map;S.forEach(_=>{let C=k.has(_),U=!C&&_.startsWith("tags/"),E=C?k.get(_)??_:_==="tags/"?t.get(_)?.title||"Tags":U?"#"+_.substring(5):t.get(_)?.title||_,I=B(_),X=_i(M.get(_)??0,s),ee={id:_,text:E,external:C,tag:U,radius:I?X*F:X};I&&(ee.image=I),A.push(ee),L.set(_,ee)});let y=[];for(let _ of p){let C=L.get(_.source),U=L.get(_.target);C&&U&&y.push({source:C,target:U})}return{nodes:A,links:y,linkKeys:u}}function Ei(e,t,r,o){return e*(1-t*Math.max(r,o))}function tc(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function bi(e,t,r){let o=e.map(l=>t.size===0||t.has(l.source.id)===t.has(l.target.id)),a=new Map;return e.forEach((l,s)=>{o[s]&&(a.set(l.source.id,(a.get(l.source.id)??0)+1),a.set(l.target.id,(a.get(l.target.id)??0)+1))}),e.map((l,s)=>o[s]?r/Math.min(a.get(l.source.id)??1,a.get(l.target.id)??1):0)}function xi(e){let t=[],r=null,o=Math.random,a=[];function l(){a=(r??[t]).map(c=>{let d=e();return d.initialize?.(c,o),d})}let s=(c=>{for(let d of a)d(c)});return s.initialize=(c,d)=>{t=c,d&&(o=d),l()},s.setGroups=c=>{r=c,l()},s}function nc(e){let t=[],r=new Set,o=null,a=(l=>{let s=e*l;for(let c of t){let d=o!==null&&r.has(c.id)?o:null;c.vx=(c.vx??0)+((d?d[0]:0)-(c.x??0))*s,c.vy=(c.vy??0)+((d?d[1]:0)-(c.y??0))*s}});return a.initialize=l=>{t=l},a.setFocus=(l,s)=>{r=l,o=l.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},a}function or(e,t,r){return e>t?r>0?1-Te(t,t+r,e):0:1}function rc(){let e=[],t=new Set,r=1,o=1,a=(l=>{if(!(r===1&&o===1))for(let s of e){let c=t.has(s.id)?r:o;s.vx=(s.vx??0)*c,s.vy=(s.vy??0)*c}});return a.initialize=l=>{e=l},a.setFactors=(l,s,c)=>{t=l,r=$(s,0,1),o=$(c,0,1)},a}function Ai(e,t,r,o){let a=[],l=(s=>{if(t())for(let c of a){let[d,h]=r(c);d!==0&&(c.vx=(c.vx??0)+d*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return l.initialize=s=>{a=s},l.outside=(s=0)=>{if(!t())return!1;for(let c of a){let[d,h]=r(c);if(o(d,h,s))return!0}return!1},l}function oc(e=.25){let t=new Set,r=null,o=[0,0],l=Ai(e,()=>r!==null,s=>{if(o[0]=0,o[1]=0,!r||s.fx!=null||!t.has(s.id))return o;let c=s.x??0,d=s.y??0;return o[0]=$(c,r[0],r[2])-c,o[1]=$(d,r[1],r[3])-d,o},(s,c,d)=>Math.abs(s)>d||Math.abs(c)>d);return l.setBounds=(s,c)=>{t=s,r=s.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},l}function rr(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:1}function uc(){let e=new Set,t=(r=>{e.forEach(o=>{o.vx=0,o.vy=0})});return t.setStill=r=>{e=r},t}function ac(e,t,r){let a=r*r,l=[],s=null,c=Math.random,d=null,h=0,p=()=>(c()-.5)*1e-6;function u(g){let b=0;if(g.length){let R=0,k=0,M=0;for(let S=0;S<4;S++){let w=g[S],F=w?Math.abs(w.value):0;w&&F&&(b+=w.value,R+=F,k+=F*w.x,M+=F*w.y)}g.x=k/R,g.y=M/R}else{let R=g;g.x=g.data.x??0,g.y=g.data.y??0;do b+=t;while(R=R.next)}g.value=b}function f(g,b,R,k){if(!g.value||!d)return!0;let M=g.x-(d.x??0),S=g.y-(d.y??0),w=k-b,F=M*M+S*S;if(w*w/.81<F)return M===0&&(M=p(),F+=M*M),S===0&&(S=p(),F+=S*S),F<a&&(F=Math.sqrt(a*F)),d.vx=(d.vx??0)+M*g.value*h/F,d.vy=(d.vy??0)+S*g.value*h/F,!0;if(g.length)return!1;M===0&&(M=p(),F+=M*M),S===0&&(S=p(),F+=S*S),F<a&&(F=Math.sqrt(a*F));let B=g;do{let A=t*h/F;d.vx=(d.vx??0)+M*A,d.vy=(d.vy??0)+S*A}while(B=B.next);return!1}let v=(g=>{if(s){h=g;for(let b of l)d=b,s.visit(f);d=null}});return v.initialize=(g,b)=>{b&&(c=b)},v.setStrength=(g,b)=>{t=g,a=b*b},v.setNodes=(g,b)=>{l=b.length>0?g:[],s=b.length>0?e.quadtree(b,R=>R.x??0,R=>R.y??0).visitAfter(u):null},v}function Ci(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),l=Math.max(t.shown,a),s=f=>Math.max(1,Math.floor(t.fits(f))||0);if(s(l)>=e){let f=a,v=l;if(s(f)>=e)return[{radius:f,count:e}];for(let g=0;g<30;g++){let b=(f+v)/2;s(b)>=e?v=b:f=b}return[{radius:v,count:e}]}let c=f=>{let v=t.next?t.next(f):NaN;return Math.max(f+o,Number.isFinite(v)?v:0)},d=[l];for(;;){let f=d[d.length-1];if(c(a)>f)break;let v=a,g=f;for(let b=0;b<30;b++){let R=(v+g)/2;c(R)<=f?v=R:g=R}d.push(v)}let h=[],p=e;for(let f=d.length-1;f>=0&&p>0;f--){let v=Math.min(p,s(d[f]));h.push({radius:d[f],count:v}),p-=v}let u=Math.max(l+o,t.hidden||0);for(;p>0;){let f=Math.min(p,Math.max(1,Math.floor(2*Math.PI*u/o)));h.push({radius:u,count:f}),p-=f,u+=o}return h}function Si(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let l=e.x??0,s=e.y??0,c=t.map(g=>({id:g.id,theta:Math.atan2((g.y??0)-s,(g.x??0)-l)})).sort((g,b)=>g.theta-b.theta),d=r.filter(g=>g>0),h=d.reduce((g,b)=>g+b,0),p=[];d.forEach((g,b)=>{for(let R=0;R<g;R++)p.push({at:(R+(b+.5)/d.length)/g,ring:b})});for(let g=h;g<a;g++)p.push({at:(g-h+.5)/Math.max(a-h,1),ring:d.length-1});p.sort((g,b)=>g.at-b.at);let u=0,f=0;c.forEach((g,b)=>{let R=2*Math.PI*p[b].at;u+=Math.cos(g.theta-R),f+=Math.sin(g.theta-R)});let v=Math.hypot(u,f)>1e-9?Math.atan2(f,u):0;return c.forEach((g,b)=>{o.set(g.id,{angle:v+2*Math.PI*p[b].at,ring:Math.max(p[b].ring,0)})}),o}function ic(e=.1){let t=null,r=null,o=[],a=[0,0],s=Ai(e,()=>t!==null&&r!==null,c=>{a[0]=0,a[1]=0;let d=t&&r&&c.fx==null?r.get(c.id):void 0;if(!d||!t)return a;let h=o[d.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*h-(c.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*h-(c.y??0),a},(c,d,h)=>Math.hypot(c,d)>h);return s.setRing=(c,d,h)=>{let p=c&&d&&d.size>0&&h.length>0&&h.every(u=>Number.isFinite(u)&&u>=0);t=p?c:null,r=p?d:null,o=p?h:[]},s}function ru(e,t,r){let o=bi(t.links,new Set,r.linkStrength),a=rr(r.lengthScale),l=()=>r.chargeStrength*a*a,s=e.forceLink(t.links).distance(r.linkDistance).strength((F,B)=>o[B]),c=xi(()=>e.forceManyBody().strength(l()).distanceMin(30*a)),d=nc(r.centreStrength),h=new Set,p=xi(()=>e.forceCollide(F=>Math.max(60*a,F.radius)).strength(.5)),u=ac(e,l(),30*a),f=rc(),v=ic(),g=oc(),b=new Set,R=uc(),k=new Set,M=new Set,S=e.forceSimulation(t.nodes).force("charge",c).force("stillCharge",u).force("centre",d).force("link",s).force("collide",p).force("settle",f).force("ring",v).force("bounds",g).force("hold",R);function w(){let F=new Set;if(M.size>0)for(let y of t.nodes)M.has(y.id)&&!h.has(y.id)&&y.fx==null&&F.add(y);let B=F.size>0?t.nodes.filter(y=>!F.has(y)):t.nodes,A=tc(B,k);c.setGroups(A),p.setGroups(A);let L=k.size>0?B.filter(y=>!k.has(y.id)):B;u.setNodes(L,[...F]),R.setStill(F),o=bi(t.links,k,r.linkStrength),F.size>0&&t.links.forEach((y,_)=>{F.has(y.source)&&F.has(y.target)&&(o[_]=0)}),s.strength((y,_)=>o[_])}return S.isolate=(F,B=!0)=>{h=F,d.setFocus(h,null),f.setFactors(h,1,1);let A=B?F:new Set;M.size===0&&A.size===k.size&&[...A].every(L=>k.has(L))||(k=A,w())},S.freeze=F=>{let B=F??new Set;B.size===0&&M.size===0||(M=B,w())},S.focusCentre=F=>{d.setFocus(h,F)},S.settle=(F,B)=>{f.setFactors(h,F,B)},S.focusBounds=(F,B=b)=>{g.setBounds(B,F)},S.focusOutOfBounds=(F=0)=>g.outside(F),S.lengthScale=F=>{let B=rr(F);B!==a&&(a=B,u.setStrength(l(),30*a),w())},S.focusRing=(F,B,A)=>{v.setRing(F,B,A)},S.focusOffRing=(F=0)=>v.outside(F),S}function Cn(e){return Math.min(e.margin,e.width/2,e.height/2)}function Ti(e,t,r){let o=Cn(e);return[$(t,o,e.width-o),$(r,o,e.height-o)]}function Mi(e,t,r){let o=Cn(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function Li(e,t){return Math.max(e==="focus"?.05:1,t)}function Bi(e){return Li(e.mode,e.magnification)}var ou={m:1,a:0};function ki(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(ou.m=Li(e.mode,t.magnification),ou.a=Math.min(1,t.amount),ou)}function Zr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function wi(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function Ri(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function lc(e,t){return e*t/((e-1)*t+1)}function sc(e,t,r){let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Sn(e,t,r,o={x:0,y:0,scale:1}){let a=Bi(e),l=ki(e),s=t-e.cx,c=r-e.cy,d=Math.hypot(s,c);if(d<1e-9){let g=b=>b<1?1/b:b;return o.x=e.cx,o.y=e.cy,o.scale=l?de(g(a),g(l.m),l.a):g(a),o}let h=s/d,p=c/d,u=Mi(e,h,p),f=d/u,v;if(e.mode==="focus"){if(v=Zr(a,f),o.scale=Ri(a,f,v),l){let g=Zr(l.m,f);v=de(v,g,l.a),o.scale=de(o.scale,Ri(l.m,f,g),l.a)}}else v=lc(a,f),o.scale=sc(a,f,v);return o.x=e.cx+h*v*u,o.y=e.cy+p*v*u,o}function ur(e,t,r){let o=Bi(e),a=t-e.cx,l=r-e.cy,s=Math.hypot(a,l);if(s<1e-9)return[e.cx,e.cy];let c=a/s,d=l/s,h=Mi(e,c,d),p,u=ki(e);if(u){let f=s/h,v=0,g=f>1?wi(Math.max(o,u.m),f):1;for(let b=0;b<50;b++){let R=(v+g)/2;de(Zr(o,R),Zr(u.m,R),u.a)<f?v=R:g=R}p=(v+g)/2}else if(e.mode==="focus")p=wi(o,s/h);else{let f=o>1?o/(o-1)*.999999999:1/0,v=Math.min(s/h,f);p=v/(o-(o-1)*v)}return[e.cx+c*p*h,e.cy+d*p*h]}function ar(e,t){return!(e>1+1e-9)||!(t>0)?1:$((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Ii(e,t){let r=Cn(e),o=$(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function uu(e){return 2/3*e}function Pi(e,t){return t>0?Te(uu(t),t,e):1}function Jr(e,t,r,o,a,l){let s=Math.max(r-e,0,e-a),c=Math.max(o-t,0,t-l);return Math.hypot(s,c)}function au(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var cc=.7;function Ni(e,t){return t>0?1-Te(cc*t,t,e):1}function Gi(e){return Math.min(16,.25*e)}function iu(e,t,r,o=1){if(!(r>0)||!(o>0))return e;let a=$(t/r,-1,1);return e*t>=0?o>1?e*(1+(o-1)*a*a):e:e*Math.max(0,1-o*a*a)}var wn=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Oi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${wn}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Ui=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Wi=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Hi(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${zi}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Et=2048,zi=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Et}, i / ${Et}), 0);\n}`,Xi=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${wn}\n${zi}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Yi=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,ji=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${wn}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Vi=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,$i=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${wn}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Ki=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,qi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${wn}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Qi=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Zi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${wn}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Ji=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Ot=class{constructor(t,r=64){Ur(this,"stride",t);Ur(this,"data");Ur(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},ir=13,su=4,cu=8,fu=9,du=14,mu=9,ol=0,hu=1,je=.001,fc=.8,dc=5,mc=10,hc=.15,pc=[0,0,0,.25];function vc(e){return eu(e.light)>eu(e.dark)?[...e.light,1]:pc}var pu=24;function ul(e,t,r=0){if(e.count===0)return null;let o=e.data,a=1/0,l=1/0,s=-1/0,c=-1/0;for(let d=0;d<e.count*ir;d+=ir){let h=Math.max(o[d+5],o[d+6],r)+t;a=Math.min(a,Math.min(o[d+1],o[d+3])-h),s=Math.max(s,Math.max(o[d+1],o[d+3])+h),l=Math.min(l,Math.min(o[d+2],o[d+4])-h),c=Math.max(c,Math.max(o[d+2],o[d+4])+h)}return[a,l,s,c]}var gc=0,el=1,tl=2,Dc=3;function lu(){return{glow:0,field:new Ot(ir),cells:new Ot(su),lines:new Ot(cu),arrows:new Ot(fu),nodes:new Ot(du)}}function vu(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[lu(),lu(),lu()],labels:new Ot(mu)}}function on(e){return Math.sqrt(Math.min(e,2))}var _c={hideScale:0,labelRadius:0};function Fc(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function al(e,t,r,o=_c){let a=on(t.k);for(let l of e){let s=l.screen;Sn(r,(l.sim.x??0)*t.k+t.x,(l.sim.y??0)*t.k+t.y,s),s.visibility=Pi(s.scale,o.hideScale),s.scale*=a,s.labelRange=Ni(Math.hypot(s.x-r.cx,s.y-r.cy),o.labelRadius);let c=l.reveal??1;c<1&&(s.visibility*=Te(0,1,c),l.revealPop&&(s.scale*=Fc(c)))}}function gu(e){return e<=1?e:Math.sqrt(e)}function il(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let l of e){if(l.screen.visibility<=je)continue;let s=Math.hypot(l.screen.x-t,l.screen.y-r)-Ut(l);s>=o||a.set(l.sim.id,1-Te(0,o,s))}return a}function Du(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function ll(e,t,r){let o=!1,a=l=>{let s=l.active?1:0,c=un(l.highlight??0,s,r);l.highlight=c,c!==s&&(o=!0)};for(let l of e)a(l);for(let l of t)a(l);return o}function un(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Rn(e){return e.highlight===void 0?e.active?1:0:Te(0,1,e.highlight)}function bc(e,t){let r=1-$(t,0,1);return e?[0,r,1]:[r<1-je?1:0,r,0]}function Ut(e){return e.sim.radius*e.screen.scale}function _u(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Ut(e)+4}function sl(e,t,r,o=()=>!0){let a=null,l=1/0;for(let s of e){if(!o(s)||!_u(s,t,r))continue;let c=Math.hypot(t-s.screen.x,r-s.screen.y);c<l&&(a=s,l=c)}return a}function Fu(e,t,r,o=null){return o&&_u(o,t,r)?o:sl(e,t,r)}function xc(e,t,r,o,a,l){let s=a-r,c=l-o,d=s*s+c*c,h=d>0?$(((e-r)*s+(t-o)*c)/d,0,1):0;return Math.hypot(e-(r+h*s),t-(o+h*c))}function yc(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let l=a.source.screen,s=a.target.screen;l.visibility<.5&&s.visibility<.5||(o=Math.min(o,xc(t,r,l.x,l.y,s.x,s.y)))}return o}function cl(e,t,r,o,a,l){return!a||!(l>0)||_u(a,r,o)||!(yc(t,r,o)<=l)?Fu(e,r,o,a):sl(e,r,o,s=>s.active&&s!==a)??a}function fl(e,t=vu()){let{nodes:r,links:o,hoveredId:a,options:l,palette:s}=e,c=$(e.hoverAmount??(a!==null?1:0),0,1),d=w=>t.layers[w.active?tl:el],h=(w,F)=>{let B=bc(w.active,Rn(w));for(let A=0;A<Dc;A++){let L=B[A];L>je&&F(t.layers[A],L)}};t.labelColor=s.dark;let p=e.labelClip;t.labelClip=p&&p.radius>0?[p.x,p.y,p.radius]:[0,0,0];for(let w of t.layers)w.field.reset(),w.cells.reset(),w.lines.reset(),w.arrows.reset(),w.nodes.reset();t.labels.reset();let u=fc*c,f=w=>l.focusOnHover?u*(1-Rn(w)):0,v=$r(s.lightgray,s.light,u),g=$r(s.gray,s.light,u),b=(w,F,B)=>rn(w,F,v,s.gray,Rn(B)),R=(w,F,B)=>rn(w,F,g,s.gray,Rn(B));if(l.organic){let w=l.organicStyle==="cells"?"cells":"goo";t.membrane={style:w,blend:dc*l.organicBlend,edgeWidth:Math.max(l.linkThickness,.5)/2,wall:vc(s)},t.lineHalfWidth=0,t.layers[gc].glow=0,t.layers[el].glow=l.organicGlow,t.layers[tl].glow=0;let F=w==="cells",B=F?Math.max(0,l.cellSize??mc):0,A=$r(s.lightgray,s.gray,.3);for(let L of r){let y=L.screen.visibility;if(y<=je)continue;let _=f(L),C=Ut(L)+B;h(L,(U,E)=>{let I=U.field.alloc(),X=U.field.data;if(X[I]=0,X[I+1]=L.screen.x,X[I+2]=L.screen.y,X[I+3]=L.screen.x,X[I+4]=L.screen.y,X[I+5]=C,X[I+6]=C,X[I+10]=y,X[I+11]=y,X[I+12]=E,!F){rn(X,I+7,L.stroke,s.light,_);return}rn(X,I+7,v,A,Rn(L));for(let Se=0;Se<3;Se++){let At=de(L.stroke[Se],s.light[Se],_);X[I+7+Se]=de(X[I+7+Se],At,hc)}let ee=U.cells.alloc(),ge=U.cells.data;ge[ee]=L.screen.x,ge[ee+1]=L.screen.y,ge[ee+2]=C*y,ge[ee+3]=0})}for(let L of o){if(!L.drawLine)continue;let y=L.source,_=L.target;y.screen.visibility<=je&&_.screen.visibility<=je||h(L,({field:C},U)=>{let E=C.alloc(),I=C.data;I[E]=1,I[E+1]=y.screen.x,I[E+2]=y.screen.y,I[E+3]=_.screen.x,I[E+4]=_.screen.y,I[E+5]=Ut(y)*.55,I[E+6]=Ut(_)*.55,b(I,E+7,L),I[E+10]=y.screen.visibility,I[E+11]=_.screen.visibility,I[E+12]=U})}}else if(t.membrane=null,t.lineHalfWidth=l.linkThickness/2,l.linkThickness>0)for(let w of o){if(!w.drawLine)continue;let F=Math.min(w.source.screen.visibility,w.target.screen.visibility);if(F<=je)continue;let B=d(w).lines,A=B.alloc(),L=B.data;L[A]=w.source.screen.x,L[A+1]=w.source.screen.y,L[A+2]=w.target.screen.x,L[A+3]=w.target.screen.y,b(L,A+4,w),L[A+7]=F}if(l.arrows){let w=2*Math.sqrt(l.linkThickness);for(let F of o){let B=F.source.screen,A=F.target.screen,L=Math.min(B.visibility,A.visibility);if(L<=je)continue;let y=A.x-B.x,_=A.y-B.y,C=Math.hypot(y,_),U=Ut(F.target)+1;if(!(C>U+4*w))continue;let E=y/C,I=_/C,X=d(F).arrows,ee=X.alloc(),ge=X.data;ge[ee]=A.x-E*U,ge[ee+1]=A.y-I*U,ge[ee+2]=E,ge[ee+3]=I,ge[ee+4]=w,R(ge,ee+5,F),ge[ee+8]=L}}let k=a===null?void 0:r.find(w=>w.sim.id===a);for(let w of r)w!==k&&nl(d(w).nodes,w,f(w),s.light);k&&nl(d(k).nodes,k,f(k),s.light);let M=$(e.labelOpacity??1,0,1);if(M<=je&&!r.some(w=>(w.labelPin??0)>je))return t;let S=e.fadeHiddenLabels===!0;for(let w of r)w!==k&&rl(t,w,l,c,M,e.bounds,S);return k&&rl(t,k,l,c,M,e.bounds,S),t}function nl(e,t,r,o){let a=t.screen.visibility;if(a<=je)return;let l=Ut(t),s=e.alloc(),c=e.data;c[s]=t.screen.x,c[s+1]=t.screen.y,c[s+2]=l,c[s+3]=t.shape,rn(c,s+4,t.fill,o,r),rn(c,s+7,t.stroke,o,r),c[s+10]=l*t.strokeFactor,c[s+11]=a,c[s+12]=r,c[s+13]=dl(t)?t.imageLayer:-1}function dl(e){return e.imageLayer!=null&&e.imageLayer>=0}function rl(e,t,r,o,a,l,s=!1){if(dl(t))return;let c=Rn(t),d=$(t.labelPin??0,0,1)*(1-o*(1-c)),h=gu(t.screen.scale),p=c<1&&o<1?Fi(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,u=Math.max(t.screen.labelRange*a*de(p,s?t.screen.visibility:1,c),d*t.screen.visibility);if(u<=je)return;let f=Math.max(c,d),v=f>0?de(h,Math.max(h,1),f):h;Ec(e,t,v,u,l,d>je)}function Ec(e,t,r,o,a,l=!1){let s=t.label;if(!s||s.w<=0)return;let c=s.w*r,d=s.h*r,h=Ut(t),p=t.screen.x-c/2,u=t.screen.y+h+5*r;if(a){if(!l&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>a.width||t.screen.y-h>a.height))return;let k=a.padding;p=$(p,k,Math.max(k,a.width-k-c)),u+d>a.height-k&&(u=t.screen.y-h-5*r-d),u=Math.max(u,k)}let[f,v,g]=e.labelClip;if(!l&&g>0&&Jr(f,v,p,u,p+c,u+d)>=g)return;let b=e.labels.alloc(),R=e.labels.data;R[b]=p,R[b+1]=u,R[b+2]=c,R[b+3]=d,R[b+4]=s.u0,R[b+5]=s.v0,R[b+6]=s.u1,R[b+7]=s.v1,R[b+8]=l?-o:o}var gl=2,Cc=1,Sc=new Uint32Array(4),wc=new Float32Array([1]),ml=5,hl=["u_size"];function Rc(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[l,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(l);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,s),e.compileShader(c),e.attachShader(o,c),a.push(c)}return e.linkProgram(o),{program:o,shaders:a}}function Tc(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function Mc(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function pl(e,t,r,o){let a=[];function l(B){let A=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,new Float32Array(B),e.STATIC_DRAW),a.push(A),A}let s=l([-1,-1,1,-1,-1,1,1,1]),c=l([0,0,1,0,0,1,1,1]),d=l([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function p(B,A,L){let{program:y,shaders:_}=Rc(e,B,A),C={program:y,vao:e.createVertexArray(),u:{},names:L,shaders:_};return h.push(C),C}function u(B,A){e.bindVertexArray(B),e.bindBuffer(e.ARRAY_BUFFER,A),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(B,A,L,y,_,C){let U=p(B,A,[...hl,...C]);u(U.vao,L);let E=e.createBuffer();a.push(E),e.bindBuffer(e.ARRAY_BUFFER,E);for(let[I,X,ee]of _)e.enableVertexAttribArray(I),e.vertexAttribPointer(I,X,e.FLOAT,!1,y*4,ee*4),e.vertexAttribDivisor(I,1);return e.bindVertexArray(null),{...U,instances:E}}let v=f(ji,Vi,s,cu,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),g=f($i,Ki,d,fu,[[1,4,0],[2,1,4],[3,4,5]],[]),b=f(qi,Qi,s,du,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),R=f(Zi,Ji,c,mu,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),k=e.createTexture();e.bindTexture(e.TEXTURE_2D,k),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let M=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,M),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function S(B,A=e.NEAREST){let L=e.createTexture();return e.bindTexture(e.TEXTURE_2D,L),e.texStorage2D(e.TEXTURE_2D,1,B,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),L}function w(){let B=[S(e.R32UI),S(e.R32UI)],A=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,A),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let L=!0,y=B.map(C=>{let U=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,U),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,C,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,A),L&&(L=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),U});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!L){for(let C of y)e.deleteFramebuffer(C);for(let C of B)e.deleteTexture(C);return e.deleteRenderbuffer(A),null}let _=p(Xi,Yi,[...hl,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return u(_.vao,s),e.bindVertexArray(null),{pass:_,ids:B,fbos:y,depth:A,data:[]}}let F=null;if(o&&e.getExtension("EXT_color_buffer_float")){let B=S(e.RGBA16F,e.LINEAR),A=S(e.R16F,e.LINEAR),L=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,L),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,B,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,A,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let y=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),y){let _=f(Oi,Ui,s,ir,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),C=o==="cells"?w():null,U=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];C&&U.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let E=p(Wi,Hi(!!C),U);F={field:_,fbo:L,texture:B,opacity:A,composite:E,cells:C}}else e.deleteFramebuffer(L),e.deleteTexture(B),e.deleteTexture(A)}return{buffers:a,programs:h,unchecked:!0,membrane:F,line:v,arrow:g,node:b,label:R,atlas:k,images:M}}function vl(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let l of a.shaders)e.deleteShader(l)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Dl(e,t,r,o,a){let l=Math.max(1,Math.round(t*o)),s=Math.max(1,Math.round(r*o)),c=Math.min(o,Cc),d=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=l,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let p=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!p)return null;let u=p,f=u.getExtension("KHR_parallel_shader_compile"),v=pl(u,d,h,a),g=null,b=0,R=[],k=[],M=!1;function S(){!v||!g||(u.bindTexture(u.TEXTURE_2D,v.atlas),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,g),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.generateMipmap(u.TEXTURE_2D),w(u.TEXTURE_2D))}function w(E){u.texParameteri(E,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(E,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(E,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(E,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE)}let F=1;function B(){let E=v;if(!E||b===0||R.length===0)return;k.length!==R.length&&(u.deleteTexture(E.images),E.images=u.createTexture(),u.bindTexture(u.TEXTURE_2D_ARRAY,E.images),F=Math.floor(Math.log2(b))+1,u.texStorage3D(u.TEXTURE_2D_ARRAY,F,u.RGBA8,b,b,R.length),w(u.TEXTURE_2D_ARRAY),k=R.map(()=>null)),u.bindTexture(u.TEXTURE_2D_ARRAY,E.images),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let I=!1;R.forEach((X,ee)=>{!X||X===k[ee]||(u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,ee,b,b,1,u.RGBA,u.UNSIGNED_BYTE,X),k[ee]=X,I=!0)}),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),I&&u.generateMipmap(u.TEXTURE_2D_ARRAY)}function A(E){E.preventDefault(),v=null}function L(){if(!M)try{v=pl(u,d,h,a),k=[],S(),B(),U.onRestored?.()}catch(E){console.error("[Graph] Could not restore WebGL:",E)}}e.addEventListener("webglcontextlost",A),e.addEventListener("webglcontextrestored",L);function y(E,I){u.bindBuffer(u.ARRAY_BUFFER,E.instances),u.bufferData(u.ARRAY_BUFFER,I.view(),u.DYNAMIC_DRAW)}function _(E){u.useProgram(E.program),u.uniform2f(E.u.u_size??null,t,r)}function C(E,I,X){if(!E.every(Number.isFinite))return[0,0,I,X];let ee=I/t,ge=X/r,Se=Math.max(0,Math.floor(E[0]*ee)-1),At=Math.min(I,Math.ceil(E[2]*ee)+1),Ct=Math.max(0,Math.floor(E[1]*ge)-1),st=Math.min(X,Math.ceil(E[3]*ge)+1);return At<=Se||st<=Ct?null:[Se,X-st,At-Se,st-Ct]}let U={get organicSupported(){return!!v?.membrane},maxTextureSize:Math.min(4096,u.getParameter(u.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,u.getParameter(u.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(E){g=E,S()},setImages(E,I){E!==b&&(k=[]),b=E,R=I.slice(),B()},ready(){if(M||!v||u.isContextLost()||!v.unchecked)return!0;if(!Tc(u,f,v.programs))return!1;v.unchecked=!1;try{Mc(u,v.programs)}catch(E){throw vl(u,v),v=null,E}return!0},render(E){if(M||!v||u.isContextLost()||!U.ready())return;let I=v,X=1/o;u.viewport(0,0,l,s),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND);let ee=E.membrane,ge=Math.max(ee?.blend??0,.001);function Se(J,De,ne){let et=Math.max(1,Math.ceil(ne.count/Et)),se=J.data[De];(!se||se.rows<et)&&(se&&u.deleteTexture(se.texture),se={texture:u.createTexture(),rows:Math.max(et,2*(se?.rows??0))},J.data[De]=se,u.bindTexture(u.TEXTURE_2D,se.texture),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,Et,se.rows,0,u.RGBA,u.FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST)),u.bindTexture(u.TEXTURE_2D,se.texture);let Fe=Math.floor(ne.count/Et),Pe=ne.count-Fe*Et;if(Fe>0&&u.texSubImage2D(u.TEXTURE_2D,0,0,0,Et,Fe,u.RGBA,u.FLOAT,ne.data,0),Pe>0){let Ne=Fe*Et*su;u.texSubImage2D(u.TEXTURE_2D,0,0,Fe,Pe,1,u.RGBA,u.FLOAT,ne.data,Ne)}return se.texture}function At(J,De,ne){let et=Se(J,ne,De.cells),se=J.pass;u.disable(u.BLEND),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),_(se),u.uniform1i(se.u.u_cells??null,2),u.uniform1i(se.u.u_first??null,3),u.uniform1f(se.u.u_reach??null,pu),u.uniform1f(se.u.u_depthScale??null,.5/(t+r)**2),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,et),u.bindVertexArray(se.vao);for(let Fe of[0,1])u.bindFramebuffer(u.FRAMEBUFFER,J.fbos[Fe]),u.clearBufferuiv(u.COLOR,0,Sc),u.clearBufferfv(u.DEPTH,0,wc),De.cells.count!==0&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,J.ids[Fe===0?1:0]),u.uniform1f(se.u.u_skipFirst??null,Fe),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,De.cells.count));return u.disable(u.DEPTH_TEST),u.enable(u.BLEND),et}function Ct(J,De,ne){if(!ee)return;let et=7*ge+2,se=ul(De.field,et,ee.edgeWidth),Fe=se&&C(se,l,s),Pe=se&&C(se,d,h);if(!Fe||!Pe)return;u.enable(u.SCISSOR_TEST),u.viewport(0,0,d,h),u.scissor(Pe[0],Pe[1],Pe[2],Pe[3]),u.bindFramebuffer(u.FRAMEBUFFER,J.fbo),u.clear(u.COLOR_BUFFER_BIT);let Ne=J.field;y(Ne,De.field),_(Ne),u.uniform1f(Ne.u.u_pad??null,et),u.uniform1f(Ne.u.u_blend??null,ge),u.uniform1f(Ne.u.u_edge??null,ee.edgeWidth),u.blendFunc(u.ONE,u.ONE),u.bindVertexArray(Ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,De.field.count);let ct=J.cells,an=ct?At(ct,De,ne):null;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,l,s),u.scissor(Fe[0],Fe[1],Fe[2],Fe[3]),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);let ye=J.composite;u.useProgram(ye.program),u.uniform2f(ye.u.u_canvas??null,l,s),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,J.texture),u.uniform1i(ye.u.u_field??null,0),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,J.opacity),u.uniform1i(ye.u.u_opacity??null,1),u.uniform1f(ye.u.u_blend??null,ge),u.uniform1f(ye.u.u_dpr??null,o),u.uniform1f(ye.u.u_glow??null,De.glow),ct&&an&&(u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,an),u.uniform1i(ye.u.u_cells??null,2),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,ct.ids[0]),u.uniform1i(ye.u.u_first??null,3),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,ct.ids[1]),u.uniform1i(ye.u.u_second??null,4),u.uniform2f(ye.u.u_size??null,t,r),u.uniform1f(ye.u.u_wall??null,ee.edgeWidth),u.uniform4f(ye.u.u_wallTint??null,...ee.wall),u.uniform1f(ye.u.u_reach??null,pu)),u.bindVertexArray(ye.vao),u.drawArrays(u.TRIANGLES,0,3),u.disable(u.SCISSOR_TEST)}function st(J,De){if(J.field.count>0&&I.membrane&&Ct(I.membrane,J,De),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),J.lines.count>0){let ne=I.line;y(ne,J.lines),_(ne),u.uniform1f(ne.u.u_halfWidth??null,E.lineHalfWidth),u.uniform1f(ne.u.u_aa??null,X),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,J.lines.count)}if(J.arrows.count>0){let ne=I.arrow;y(ne,J.arrows),_(ne),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLES,0,6,J.arrows.count)}if(J.nodes.count>0){let ne=I.node;y(ne,J.nodes),_(ne),u.uniform1f(ne.u.u_aa??null,X),u.activeTexture(u.TEXTURE0+ml),u.bindTexture(u.TEXTURE_2D_ARRAY,I.images),u.uniform1i(ne.u.u_images??null,ml),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,J.nodes.count)}}if(E.layers.forEach(st),E.labels.count>0&&g){let J=I.label;y(J,E.labels),_(J),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,I.atlas),u.uniform1i(J.u.u_atlas??null,0);let De=E.labelColor;u.uniform3f(J.u.u_color??null,De[0],De[1],De[2]);let ne=E.labelClip;u.uniform4f(J.u.u_clip??null,ne[0],ne[1],ne[2],Gi(ne[2])),u.bindVertexArray(J.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,E.labels.count)}u.bindVertexArray(null),u.disable(u.BLEND)},destroy(){M||(M=!0,e.removeEventListener("webglcontextlost",A),e.removeEventListener("webglcontextrestored",L),v&&!u.isContextLost()&&vl(u,v),v=null,u.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return U}var _l="static/graphExternalLinks",Fl="static/graphConfig",bl="static/graphLinkImages";function xl(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=.3,l=1.8,s=1,c=.5,d=.5,h=.12,p=.02,u=1e3/60,f=1.5,v=.1,g=.05,b=4,R=.05,k=.8,M=.3;function S(y,_){return typeof y=="number"&&isFinite(y)?y:_}function w(y){var _=Array.isArray(y)?y[0]:y,C=Array.isArray(y)?y[1]:y;return _>0&&C>0?[_/2,C/2]:null}function F(){var y=ni(),_=Jo();return _&&y.startsWith(_.replace(/^\\//,""))&&(y=y.slice(_.replace(/^\\//,"").length),y.startsWith("/")&&(y=y.slice(1))),y}function B(y){var _=document.querySelector(\'script[src="\'+y+\'"]\');return _?Promise.resolve():new Promise(function(C,U){var E=document.createElement("script");E.src=y,E.crossOrigin="anonymous",E.onload=C,E.onerror=U,document.head.appendChild(E)})}function A(y,_){y.textContent=_,y.style.display="flex",y.style.alignItems="center",y.style.justifyContent="center",y.style.color="var(--gray)",y.style.fontSize="0.9rem"}B("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){L()}).catch(function(y){console.error("[Graph] Failed to load libraries:",y);for(var _=document.querySelectorAll(".graph-container"),C=0;C<_.length;C++)A(_[C],"Graph could not load. Check your network connection.")});function L(){var y=window.d3;if(!y){console.error("[Graph] Libraries not loaded");return}var _="graph-visited",C="graph-hide-tags",U=!1;try{U=localStorage.getItem(C)==="true"}catch{}function E(P){U=P;try{localStorage.setItem(C,P?"true":"false")}catch{}}function I(){xu(),Mn()&&no()}var X=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',ee=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\',ge=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>\';function Se(P,ue,q,Y,Ge){var ve=document.createElement("button");return ve.type="button",ve.className=ue,ve.innerHTML=q,ve.setAttribute("data-tooltip",Y),ve.setAttribute("aria-label",Y),ve.addEventListener("click",Ge),P.appendChild(ve),ve}function At(P,ue){var q=Se(P,"graph-tags-toggle",X,ue?"Show tags":"Hide tags",function(){E(!U),I()});q.setAttribute("aria-pressed",ue?"true":"false"),q.setAttribute("aria-label","Hide tags")}var Ct=new Map;function st(P,ue){return Ct.has(P)||Ct.set(P,fetch(Vr(P+".json")).then(function(q){return q.ok?q.json():{}}).catch(function(q){return console.warn("[Graph] Could not load "+ue+":",q),{}})),Ct.get(P)}function J(P){return/^https?:\\/\\//i.test(P)?P:Vr(P)}function De(){return new Set(JSON.parse(localStorage.getItem(_)||"[]"))}function ne(P){var ue=De();ue.add(P),localStorage.setItem(_,JSON.stringify(Array.from(ue)))}function et(P,ue){if(!P)return ue;var q=document.createElement("div");q.style.color=P,q.style.position="absolute",q.style.visibility="hidden",document.body.appendChild(q);var Y=getComputedStyle(q).color;return q.remove(),Y||ue}function se(P){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(P).catch(function(){}),new Promise(function(ue){setTimeout(ue,1500)})])}async function Fe(P,ue,q,Y){var Ge=!!Y;Y=Y||{};var ve=Je(ue);ve===""&&(ve="index");var ro=De();oi(P);function ft(){return q!==void 0&&q!==ct}if(ft())return function(){};var ce=JSON.parse(P.dataset.cfg||"{}");if(Y.baseConfig==="global"||Y.baseConfig==="local"){var El=await st(Fl,"the graph settings");if(ft())return function(){};var oo=El[Y.baseConfig==="local"?"localGraph":"globalGraph"];oo&&typeof oo=="object"?ce=xl(oo,ce):console.warn("[Graph] No graph settings to start from; using the defaults.")}var dt=ce.display||{},Al=ce.forces||{},Cl=ce.drag,ln=ce.hover!==!1,yu=ce.tapAction==="select",Eu=S(ce.scale,1),Sl=S(ce.fontSize,.6),wl=!!ce.focusOnHover,Au=ce.zoom===!0,dr=Au&&(!Ge||Y.zoom===!0),Cu=$(S(ce.maxZoomOut,25),1,100)/100,Su=$(S(ce.maxZoomIn,400),100,1e4)/100,wu=!Ge&&ce.homeButton===!0,Ru=!Ge&&ce.locateButton===!0,Rl=!Ge&&ce.focusCurrent===!0,Ln=typeof ce.homePage=="string"?ce.homePage.trim():"";Ln=Je(Ln.replace(/^\\/+/,"").replace(/\\.md$/i,"")),Ln===""&&(Ln="index");function le(n,i=-1/0,m=1/0){return $(S(dt[n],nr[n]),i,m)}function Tu(n){return typeof dt[n]=="boolean"?dt[n]:nr[n]}function mt(n){return S(Al[n],tu[n])}var Bn={organic:Tu("organic"),organicStyle:dt.organicStyle==="goo"||dt.organicStyle==="cells"?dt.organicStyle:nr.organicStyle,cellSize:le("cellSize",0,60),organicBlend:le("organicBlend",.05,10),organicGlow:le("organicGlow",0,1),linkThickness:le("linkThickness",0),arrows:Tu("arrows"),textFadeThreshold:le("textFadeThreshold"),focusOnHover:wl},Tl=getComputedStyle(document.documentElement),Mu=Tl.getPropertyValue("--bodyFont").trim()||"sans-serif",uo=Sl*15,Ml=se(uo+"px "+Mu),Ll=ce.showExternalLinks!==!1?st(_l,"external links"):Promise.resolve({}),Bl=ce.showLinkImages!==!1?st(bl,"link images"):Promise.resolve({}),ao;try{var Lu=await fetchData;ao=new Map;for(var Bu in Lu)ao.set(Je(Bu),Lu[Bu])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var io=!Ge&&!!ce.showTags&&ce.tagToggle!==!1,ku=io&&U,kl=await Ll||{},Il=await Bl||{};if(ft())return function(){};for(var me=yi({data:ao,externalLinks:kl,slug:ve,depth:ce.depth,showTags:!!ce.showTags,hideTags:ku,removeTags:ce.removeTags||[],nodeSize:le("nodeSize",0),linkImages:Il,imageSize:le("imageSize",.5,5)}),Oe=new Map,mr=0;mr<me.nodes.length;mr++)Oe.set(me.nodes[mr].id,me.nodes[mr]);var Ue=null;if(Array.isArray(Y.initial)&&(Ue=new Set(Y.initial.filter(function(n){return Oe.has(n)}))),Y.positions)for(var Iu in Y.positions){var lo=Oe.get(Iu),kn=Y.positions[Iu];lo&&kn&&isFinite(kn[0])&&isFinite(kn[1])&&(lo.x=kn[0],lo.y=kn[1])}function ht(n){return Ue===null||Ue.has(n)}function Pl(){return Ue===null?me:{nodes:me.nodes.filter(function(n){return Ue.has(n.id)}),links:me.links.filter(function(n){return Ue.has(n.source.id)&&Ue.has(n.target.id)}),linkKeys:me.linkKeys}}var Pu=Math.max(0,mt("linkDistance")),Wt=rr(Y.spacing),pt=Pu*Wt,hr={centreStrength:nu(mt("centreForce")),chargeStrength:Di(mt("repelForce")),linkStrength:nu(mt("linkForce")),linkDistance:pt,lengthScale:Wt};if(await Ml,ft())return function(){};var vt={};function Nu(){var n=getComputedStyle(document.documentElement);function i(m,D){return ui(et(n.getPropertyValue(m).trim(),D))}vt.secondary=i("--secondary","#c792ea"),vt.tertiary=i("--tertiary","#82aaff"),vt.gray=i("--gray","#6c6c6c"),vt.lightgray=i("--lightgray","#d4d4d4"),vt.dark=i("--dark","#1a1a1a"),vt.light=i("--light","#f5f5f5")}Nu();var Q=P.offsetWidth,Z=P.offsetHeight||250,so=Math.min(window.devicePixelRatio||1,gl),oe=document.createElement("canvas");oe.style.display="block",oe.style.touchAction="none",P.appendChild(oe);var $e=null;try{$e=Dl(oe,Q,Z,so,Bn.organic?Bn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!$e)return oe.remove(),A(P,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Bn.organic=Bn.organic&&$e.organicSupported;var co=null,fo=null;if(wu||Ru||io){var Ht=document.createElement("div");Ht.className="graph-controls",P.appendChild(Ht),wu&&(co=Se(Ht,"graph-home",ee,"Go to the home page",Ba)),Ru&&(fo=Se(Ht,"graph-locate",ge,"Go to the current page",ka)),io&&At(Ht,ku)}var ae=dt.lens==="focus"||dt.lens==="scroll"?dt.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",wt=!Ge&&ln&&ce.clickToNavigate===!0&&ae==="focus",mo=ln&&ae==="focus"&&!wt,ho=le("lensMagnification",1,16),We=ho,po=le("lensReach",0),vo=le("lensPull",0,.9),Gu=po>0?1-vo:1,Ou=le("lensTransition",0),zt=le("lensSpread",0,200),Uu=le("nodeSpacing",0,1e3),Wu=le("lensEdgePan",0,1e3),Nl=le("hoverLinkSlack",0),Hu=le("hoverShift",0,4),zu=le("hoverEdgeBias",0,8),Gl=le("hoverFade",0),Xu=le("hoverDelay",0),Ol=le("scrollSpeed",.1,10),Ul=Math.max(0,mt("hoverRestHold")),Wl=Math.max(0,mt("hoverFocusHold")),pr=Math.max(0,mt("hoverSettleFade")),go=Math.max(0,mt("stopAfter"))*1e3,Yu=$(mt("stopEnergy"),0,100)/100,ju=le("lensLinkPull",0,.9),Hl=le("lensLinkPullRadius",0),zl=Math.min(.9,ju*l),In=le("lensInset",0,Math.min(Q,Z)/3),sn={hideScale:le("lensHideScale",0,1),labelRadius:le("lensLabelRadius",0)},Xl=1-le("lensSmoothing",0,.95),Do=ar(We,s),Yl=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Xt=!1,vr=0,Vu=gi(me.nodes.map(function(n){return n.text}),uo,Mu,so,$e.maxTextureSize,gu(We*on(2)),le("labelWidth",0)*uo);$e.setLabelAtlas(Vu.canvas);function _o(n){var i=vt[n.tint];n.stroke=i,n.fill=n.hollow||n.imageLayer!=null?vt.light:i}for(var gr=[],tt=new Map,Dr=0;Dr<me.nodes.length;Dr++){var Rt=me.nodes[Dr],$u=Rt.tag||Rt.external,Fo={sim:Rt,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:Rt.external?hu:ol,tint:Rt.id===ve||Rt.external?"secondary":ro.has(Rt.id)?"tertiary":"gray",hollow:$u,fill:null,stroke:null,strokeFactor:$u?.25:0,label:Vu.rects[Dr],active:!1,highlight:0,labelPin:0,reveal:1};_o(Fo),gr.push(Fo),tt.set(Rt.id,Fo)}for(var cn=gr.filter(function(n){return!!n.sim.image}).slice(0,$e.maxImageLayers),bo=0,xo=0;xo<cn.length;xo++)bo=Math.max(bo,cn[xo].sim.radius);var Ku=mi(bo*We*on(2),so,cn.length),yo=cn.map(function(){return null}),_r=!1;cn.forEach(function(n,i){pi(J(n.sim.image)).then(function(m){if(!(Vn||!m)){var D=hi(m,Ku,{shape:n.shape===hu?"diamond":"disc",ring:h});D&&(yo[i]=D,_r=!0,en())}})});function jl(){$e.setImages(Ku,yo),cn.forEach(function(n,i){yo[i]&&(n.imageLayer=i,n.strokeFactor=h,_o(n))})}for(var Fr=0,Eo=0;Eo<me.nodes.length;Eo++)Fr=Math.max(Fr,me.nodes[Eo].radius);var Vl=me.links.map(function(n){var i=me.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:tt.get(n.source.id),target:tt.get(n.target.id),drawLine:!(i&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),fn,_e,Me,Ke;function qu(){fn=Pl(),_e=fn.nodes,Me=gr.filter(function(n){return ht(n.sim.id)}),Ke=Vl.filter(function(n){return ht(n.source.sim.id)&&ht(n.target.sim.id)})}var re,Qu,dn,br,xr;function Zu(){re=ru(y,fn,hr),re.stop(),Qu=re.force("link"),dn=fn.links.map(function(){return pt}),br=dn.slice(),xr=!0,Nt=null,jn=!0}qu(),Zu();var j={mode:ae,width:Q,height:Z,margin:In,cx:Q/2,cy:Z/2,magnification:ae==="focus"?1:We,mix:ae==="focus"?{magnification:We,amount:0}:null},Pn=[Q/2,Z/2],Tt=1,nt=null,mn=ae==="focus"?0:1,hn=mn,Nn=new Map,Mt=!0,He=!0,W={k:1,x:Q/2,y:Z/2},pn=!0,Ee=null,he=[0,0],we=null,rt=null,yr=!1,Yt=1,jt=1,ke=null,Vt=1,Re=null,ot=null;function vn(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=0;i<_e.length;i++){var m=_e[i];m.x<n.minX&&(n.minX=m.x),m.x>n.maxX&&(n.maxX=m.x),m.y<n.minY&&(n.minY=m.y),m.y>n.maxY&&(n.maxY=m.y)}return n}function Gn(){var n=vn();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function $l(n){return Math.min(Fr*on(n),Math.min(Q,Z)/8)}function Ju(n,i){var m=2*(In+Math.min(i,Math.min(Q,Z)/8)),D=Math.max(Q-m,1)/Math.max(n.maxX-n.minX,1),x=Math.max(Z-m,1)/Math.max(n.maxY-n.minY,1);return $(Math.min(D,x,1)*Eu,e,t)}function Kl(n){if(!(Uu>0)||_e.length<2)return 0;var i=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),m=Math.min(Uu/Math.sqrt(i/_e.length),1)*Eu;return $(m,e,t)}function Ao(n,i){return Math.max(n/2-In-$l(i),1)/i}function Er(n,i,m,D,x,T){var G=Ao(D,x);return m-i<=2*G?T?$(n,m-G,i+G):(i+m)/2:$(n,i+G,m-G)}function ea(n,i,m){return rt?[Er(rt[0],n.minX,n.maxX,Q,i,m),Er(rt[1],n.minY,n.maxY,Z,i,m)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function On(){return[(Q/2-W.x)/W.k,(Z/2-W.y)/W.k]}var ta=!!Y.stableFit;function ql(n){var i=Math.max(Q/2-In,1),m=Math.max(Z/2-In,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-i),minY:Math.min(isFinite(n.minY)?n.minY:0,-m),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,i),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,m)}}function Co(n){var i=n||vn();if(ta&&(i=ql(i)),!isFinite(i.minX))return yr=!1,{k:Yt,base:1,x:Q/2,y:Z/2};var m=Ju(i,0);m=Ju(i,Fr*on(m));var D=m;m=Math.max(m,Kl(i));var x=So(m);yr=x>D*(1+1e-6);var T=ae==="scroll"&&Ee?Ee:ea(i,x);return{k:x,base:m,x:Q/2-x*T[0],y:Z/2-x*T[1]}}function So(n){return $(n*Yt,e,t)}function Ql(n){if(Yt===jt)return Re||(ke=null),!1;var i=pn?1:Kr(M,n),m=Math.exp(de(Math.log(Yt),Math.log(jt),i));return Math.abs(m/jt-1)<.001&&(m=jt),Yt=m,!0}function na(n){var i=ur(j,ke.screen[0],ke.screen[1]);return[ke.world[0]+(Q/2-i[0])/n,ke.world[1]+(Z/2-i[1])/n]}function ra(n,i){if(jt=$(n,Cu,Su),ke=null,i){var m=gt(i[0],i[1]);isFinite(m[0])&&isFinite(m[1])&&(ke={screen:i,world:m})}ke&&(ot=null,we=null),ie()}function oa(n,i,m){return n<m?-Te(0,1,(m-n)/m):n>i-m?Te(0,1,(n-(i-m))/m):0}function Zl(n,i){if(yr)return!0;if(!n||!(W.k>0)||!isFinite(i.minX))return!1;var m=On(),D=Ao(Q,W.k),x=Ao(Z,W.k);return i.minX<m[0]-D||i.maxX>m[0]+D||i.minY<m[1]-x||i.maxY>m[1]+x}function Jl(n,i,m){if(!(Wu>0)||!Ie||!Xt||Xe)return!1;var D=Math.min(Wu,Math.min(Q,Z)/3),x=oa(Ie[0],Q,D),T=oa(Ie[1],Z,D);if(x===0&&T===0||!Zl(i,m))return!1;var G=k*Math.min(Q,Z)*n/1e3/Math.max(W.k,1e-9),N=rt||On(),O=[Er(N[0]+x*G,m.minX,m.maxX,Q,W.k,i),Er(N[1]+T*G,m.minY,m.maxY,Z,W.k,i)];rt=O;var V=Math.abs(O[0]-N[0])+Math.abs(O[1]-N[1])>1e-9;return V&&(ot=null),V}function ua(){return!ot||!Pt(ot)?!1:(rt=[ot.x,ot.y],!0)}function es(n){var i=pn?1:Kr(Xl,n),m=pn?1:n/Ou,D=!1,x=.15;nt&&(nt.t=pn?1:un(nt.t,1,n/nt.ms),ts(de(nt.from,nt.to,Te(0,1,nt.t))),nt.t>=1&&(nt=null,ze&&Lr()),D=!0,He=!0);var T=Ql(n);if(T&&(D=!0,He=!0),pn){ua();var G=Co();Un(G.k,G.x,G.y),Vt=G.base,D=!0,He=!0}else if(ae==="scroll"){if(we&&!z){var N=Ee||Gn(),O=wo(we.at()),V=de(N[0],O[0],i),te=de(N[1],O[1],i);Ee=[V,te],we.reached||(He=!0),Math.hypot(O[0]-V,O[1]-te)*W.k*We<.5&&(Ee=we.release?null:O,we.hold?we.reached=!0:we=null)}var H=ze||it()?Vt:de(Vt,Co().base,x);Vt=H;var K=So(H);ke&&(Ee=wo(na(K)));var Ce=Ee||Gn();Un(K,Q/2-K*Ce[0],Z/2-K*Ce[1])&&(D=!0)}else{var be=fe||it()&&!Xe,xe=vn(),Le=Jl(n,be,xe);Le&&(He=!0);var Be=ua(),bt=Co(xe),xn=be?Vt:de(Vt,bt.base,x);Vt=xn;var Qe=So(xn);if(ke&&(rt=na(Qe)),!be||Le||T||ke||Be)if(rt){var Ze=ea(xe,Qe,be),$n=Q/2-Qe*Ze[0],Ye=Z/2-Qe*Ze[1],Kn=be&&!Be||Le||ke;(Kn?Un(Qe,$n,Ye):Un(Qe,de(W.x,$n,x),de(W.y,Ye,x)))&&(D=!0)}else Un(Qe,de(W.x,bt.x,x),de(W.y,bt.y,x))&&(D=!0)}if(ae==="focus"){var tn=Ti(j,Pn[0],Pn[1]),lt=fe?1:i,qn=de(j.cx,tn[0],lt),Qn=de(j.cy,tn[1],lt),nn=de(j.magnification,Tt,i);(Math.abs(nn-Tt)<.001||mn>=1)&&(nn=Tt);var yn=un(mn,hn,m);(Math.abs(qn-j.cx)>.01||Math.abs(Qn-j.cy)>.01||yn!==mn||nn!==j.magnification)&&(D=!0,He=!0),j.cx=qn,j.cy=Qn,mn=yn,j.magnification=nn,j.mix.amount=Te(0,1,mn)}else if(!z&&(he[0]!==0||he[1]!==0)){aa(he[0]*n,he[1]*n);var Zn=Math.pow(.94,n/16);he[0]*=Zn,he[1]*=Zn,Math.hypot(he[0],he[1])<.01&&(he=[0,0]),D=!0}var Or=!Yl||Xt||z?1:0,Jn=un(vr,Or,m);return Jn!==vr&&(D=!0),vr=Jn,pn=!1,D}function ts(n){We=n,Do=ar(n,s),j.mix?j.mix.magnification=n:j.magnification=n}function Un(n,i,m){var D=Math.abs(n-W.k)>W.k*1e-4||Math.abs(i-W.x)>.01||Math.abs(m-W.y)>.01;return W={k:n,x:i,y:m},D}function wo(n){var i=vn();return isFinite(i.minX)?[$(n[0],i.minX,i.maxX),$(n[1],i.minY,i.maxY)]:n}function aa(n,i){Ee||(Ee=Gn());var m=Ol/(W.k*We),D=[Ee[0]-n*m,Ee[1]-i*m];Ee=wo(D),He=!0,Ee[0]!==D[0]&&(he[0]=0),Ee[1]!==D[1]&&(he[1]=0)}function gt(n,i){var m=ur(j,n,i);return[(m[0]-W.x)/W.k,(m[1]-W.y)/W.k]}var Ae=null,Wn=[],ut=!0,z=null,fe=null,Ar=!1,Lt=!1,Dt=null,Bt=new Set,ze=null,Ie=null,at=null,Cr=0,Ro=!1,Hn=null,ia=0,gn=0,$t=null;$e.onRestored=ie;function Dn(){return Ae!==null&&tt.get(Ae)||null}function it(){return Lt&&!Ir?null:Dn()}var To=null,Sr=new Set;function Mo(){var n=it();n!==To&&(at=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,Lr(),zn(),Kt(.2),ie())}function la(){Lt&&(Lt=!1,ot=null,Mo())}function Kt(n){re.alpha()<n&&(re.alpha(n),Bo())}var Lo=performance.now(),wr=[0,0],Rr=[1/0,1/0];function Bo(){Lo=performance.now(),wr=[0,0],Rr=[1/0,1/0]}function sa(n,i){var m=Math.min(pr,go),D=go>0?or(i-Lo,go-m,m):1;return Math.min(D,or(i-Rr[n],0,pr))}function ns(n){if(Yu>0){for(var i=!!(it()||fe),m=i?Bt:null,D=[0,0],x=0;x<_e.length;x++){var T=_e[x],G=(T.vx||0)*(T.vx||0)+(T.vy||0)*(T.vy||0);isFinite(G)&&(D[m&&m.has(T.id)?0:1]+=G)}for(var N=0;N<2;N++)D[N]>wr[N]?wr[N]=D[N]:Rr[N]===1/0&&D[N]<Yu*wr[N]&&(Rr[N]=n)}}function zn(){var n=it();n!==To&&Sr.clear(),To=n;var i=fe||(n?n.sim:null);Dt&&Dt!==i&&(Dt.fx=null,Dt.fy=null),i&&i!==Dt&&(i.fx=i.x,i.fy=i.y),Dt=i,re.isolate(n||fe?Bt:new Set,!fe),re.focusCentre(n||fe?at:null),re.alphaTarget(fe?.3:n?.18:0),Bo(),jn=!0}function ko(){Hn=null,gn&&(clearTimeout(gn),gn=0);var n=$t;$t=null,n&&n!==Dt&&n!==fe&&n!==Ft&&(n.fx=null,n.fy=null)}function Io(n){if(n===null||n===Ae||Xu<=0){var i=Hn!==null;Ve(n),i&&(oe.style.cursor=qt(Dn()));return}var m=performance.now();if(n!==Hn){ko(),Hn=n,ia=m;var D=tt.get(n)||null;oe.style.cursor=qt(D),D&&D.sim.fx==null&&($t=D.sim,$t.fx=$t.x,$t.fy=$t.y)}var x=ia+Xu-m;if(x<=0){Ve(n);return}gn||(gn=setTimeout(function(){gn=0,ie()},x))}function Ve(n){if(ko(),n!==Ae){Ae=n,Bt=Du(Me,Ke,n);var i=Dn();at=i&&isFinite(i.sim.x)&&isFinite(i.sim.y)?[i.sim.x,i.sim.y]:null,ae==="scroll"&&n!==null&&!Ee&&(Ee=Gn()),Lr(),zn(),Kt(.2),ae==="focus"&&(oe.style.cursor=qt(Dn())),ie(),typeof Y.onHover=="function"&&Wn.push(n)}}function rs(n,i){var m=Q/2,D=Z/2,x=iu(i[0]-n[0],(n[0]+i[0])/2-m,m,zu),T=iu(i[1]-n[1],(n[1]+i[1])/2-D,D,zu);if(!(x===0&&T===0)){var G=gt(n[0],n[1]),N=gt(n[0]+x,n[1]+T),O=(G[0]-N[0])*Hu,V=(G[1]-N[1])*Hu;if(!(!isFinite(O)||!isFinite(V)||O===0&&V===0)){for(var te=0;te<Me.length;te++)if(Me[te].active){var H=Me[te].sim;H.x+=O,H.y+=V,H.fx!=null&&(H.fx+=O),H.fy!=null&&(H.fy+=V)}at&&(at=[at[0]+O,at[1]+V],re.focusCentre(at)),Mt=!0,He=!0,ie()}}}function ca(n){return!(typeof Y.canOpen=="function"&&!Y.canOpen(n))}function qt(n){return n&&ca(n.sim.id)?"pointer":""}function fa(n){ca(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Vr(n.id))}function _n(n){var i=oe.getBoundingClientRect();return[n.clientX-i.left,n.clientY-i.top]}function Fn(n){return Fu(Me,n[0],n[1],Dn())}function Po(n){var i=cl(Me,Ke,n[0],n[1],Dn(),Nl);return i?i.sim.id:null}function os(){return Po([j.cx,j.cy])}function da(n){return Ae!==null&&!(n&&Bt.has(n.sim.id))}function ma(n){if(oe.setPointerCapture)try{oe.setPointerCapture(n)}catch{}}function ha(n){if(z&&n.pointerId!==z.id){n.pointerType==="touch"&&us(n);return}if(!(z||n.pointerType==="mouse"&&n.button!==0)){en();var i=_n(n);Ie=i,n.pointerType!=="touch"&&(Xt=!0);var m=Fn(i),D=ae==="focus"&&(n.pointerType!=="touch"||wt)&&da(m);la(),z={id:n.pointerId,start:i,last:i,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ae==="scroll"&&Math.hypot(he[0],he[1])>p,clearsOnly:D},he=[0,0],ma(n.pointerId),ae==="focus"?(Pn=i,Xe||(hn=1,Tt=Gu),D?Ve(null):(m&&Cl&&n.pointerType==="mouse"&&(fe=m.sim,zn(),Kt(.3)),wt&&m&&m.sim.id!==Ae&&(z.selects=!0),(ln||fe)&&Ve(m?m.sim.id:null))):(we=null,ln&&!yu&&(Ar=!0),ie())}}function pa(n){if(ga(n)){as(n);return}en();var i=_n(n),m=Ie;if(Ie=i,!z||n.pointerId!==z.id){if(n.pointerType==="touch")return;Xt||ie(),Xt=!0;var D=!1;if(Lt&&ae==="focus"&&!wt){var x=Fn(i);if(!x||!Bt.has(x.sim.id)){oe.style.cursor=qt(x);return}la(),D=!0,mo||Ve(null)}if(!mo){oe.style.cursor=qt(Fn(i));return}var T=Ae;Io(Po(i)),m&&!D&&Ae!==null&&Ae===T&&rs(m,i);return}var G=i[0]-z.last[0],N=i[1]-z.last[1],O=Math.max(n.timeStamp-z.lastTime,1);z.last=i,z.lastTime=n.timeStamp,Math.hypot(i[0]-z.start[0],i[1]-z.start[1])>6&&(z.moved=!0),ae==="focus"?Pn=i:z.moved&&(aa(G,N),he=[.7*he[0]+.3*G/O,.7*he[1]+.3*N/O]),ie()}function Tr(n){if(ga(n)){is(n);return}if(!(!z||n.pointerId!==z.id)){en();var i=_n(n),m=!z.moved&&!z.stopsFling&&!z.clearsOnly&&n.timeStamp-z.startTime<500,D=!!z.selects;if(n.timeStamp-z.lastTime>80&&(he=[0,0]),fe&&(fe=null,zn()),z=null,ae==="focus"&&n.pointerType!=="mouse"&&(hn=0,Tt=1),n.type==="pointerup"&&m){var x=Fn(i);if(ae==="scroll"&&yu){if(x&&x.sim.id===Ae)fa(x.sim);else if(da(x))Ve(null);else if(x){Ve(x.sim.id);var T=x.sim;we={at:function(){return[T.x,T.y]},hold:!0}}else{Ve(null);var G=gt(i[0],i[1]);isFinite(G[0])&&isFinite(G[1])&&(we={at:function(){return G}})}we&&(he=[0,0])}else x&&!(wt&&(D||x.sim.id!==Ae))&&fa(x.sim)}if(ae!=="scroll"&&!wt&&(n.pointerType==="touch"||!ln)&&Ve(null),!mo&&n.pointerType!=="touch"){var N=qt(Fn(i));N&&(oe.style.cursor=N)}ie()}}function us(n){if(!(!dr||Re||fe)){var i=_n(n),m=va(z.last,i),D=gt(m[0],m[1]);!isFinite(D[0])||!isFinite(D[1])||(en(),Re={id:n.pointerId,at:i,d0:Math.max(Da(i),1),z0:Yt,world:D},z.moved=!0,he=[0,0],we=null,ot=null,ma(n.pointerId),_a())}}function va(n,i){return[(n[0]+i[0])/2,(n[1]+i[1])/2]}function ga(n){return!!Re&&(n.pointerId===z.id||n.pointerId===Re.id)}function Da(n){return Math.hypot(n[0]-z.last[0],n[1]-z.last[1])}function as(n){var i=_n(n);n.pointerId===Re.id?Re.at=i:(z.last=i,z.lastTime=n.timeStamp),_a()}function _a(){var n=Da(Re.at);Yt=jt=$(Re.z0*n/Re.d0,Cu,Su),ke={screen:va(z.last,Re.at),world:Re.world},He=!0,ie()}function is(n){n.pointerId===z.id&&(z.id=Re.id,z.start=z.last=Re.at,z.startTime=z.lastTime=n.timeStamp),Re=null,ke=null,he=[0,0],ie()}function Mr(n){n.preventDefault();var i=n.deltaMode===1?.05:n.deltaMode?1:.002,m=-n.deltaY*i*(n.ctrlKey?10:1);!isFinite(m)||m===0||ra(jt*Math.pow(2,m),_n(n))}function Fa(n){z||n.pointerType==="touch"||(Ie=null,Xt=!1,ie(),ae==="scroll"?oe.style.cursor="":!Lt&&!wt&&Io(null))}function ba(n){ae!=="focus"||n.pointerType==="touch"||z&&n.pointerId===z.id||(bn=[n.clientX,n.clientY],xa=!!Ht&&n.target instanceof Node&&Ht.contains(n.target),ya())}var xa=!1;function ya(){if(bn){var n=oe.getBoundingClientRect(),i=n.left,m=n.top,D=n.left+n.width,x=n.top+n.height;if(Xe&&Xe.box){var T=n.left+n.width/2,G=n.top+n.height/2;i=T-Xe.box[0],D=T+Xe.box[0],m=G-Xe.box[1],x=G+Xe.box[1]}var N=Jr(bn[0],bn[1],i,m,D,x),O,V;Xe?(O=1-Xe.pull*au(N,po),V=0):xa?(O=1,V=0):(O=N>0?1-vo*au(N,po):Gu,V=N>0?0:1),!(V===0&&hn===0&&O===1&&Tt===1)&&(Pn=[bn[0]-n.left,bn[1]-n.top],Tt=O,hn=V,ie())}}function Ea(){z||(Xt=!1,hn=0,Tt=1,ie())}oe.addEventListener("pointerdown",ha),oe.addEventListener("pointermove",pa),oe.addEventListener("pointerup",Tr),oe.addEventListener("pointercancel",Tr),oe.addEventListener("pointerleave",Fa),dr&&oe.addEventListener("wheel",Mr,{passive:!1}),window.addEventListener("pointermove",ba,{passive:!0}),document.documentElement.addEventListener("mouseleave",Ea);var Aa=vu(),No={x:j.cx,y:j.cy,radius:sn.labelRadius},Qt={nodes:Me,links:Ke,hoveredId:null,options:Bn,palette:vt,bounds:{width:Q,height:Z,padding:4},labelClip:No,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ae==="scroll"&&zt>0};function ls(){if(ae==="scroll"||Sr.size===0||!it()||!(W.k>0)){re.focusBounds(null);return}var n=Ii(j,Do);re.focusBounds([(n[0]-W.x)/W.k,(n[1]-W.y)/W.k,(n[2]-W.x)/W.k,(n[3]-W.y)/W.k],Sr)}function Go(n){var i=Q<=Z?Sn(j,j.cx+n,j.cy):Sn(j,j.cx,j.cy+n);return{radius:Math.hypot(i.x-j.cx,i.y-j.cy),scale:i.scale}}function Oo(n){var i=Q<=Z?ur(j,j.cx+n,j.cy):ur(j,j.cx,j.cy+n);return Math.hypot(i[0]-j.cx,i[1]-j.cy)}function ss(n){if(ae!=="scroll"||!(zt>0)||!n)return null;var i=[],m=0;if(Bt.forEach(function(H){var K=tt.get(H);K&&H!==n.sim.id&&(i.push(K.sim),m=Math.max(m,K.sim.radius))}),i.length===0)return null;var D=on(W.k),x=m*D,T=n.sim.radius*D*We,G=Oo(T+.75*zt),N=Oo(T+.75*zt+x*Go(G).scale),O=cs(),V=sn.hideScale>0?ar(We,sn.hideScale):.9,te=Ci(i.length,{inner:N,shown:.95*Math.max(Do,V)*O,hidden:sn.hideScale>0?ar(We,uu(sn.hideScale))*fs():0,spacing:zt/We+2*x,fits:function(H){var K=Go(H);return 2*Math.PI*K.radius/(zt+2*x*K.scale)},next:function(H){var K=Go(H);return Oo(K.radius+zt+2*x*K.scale)}});return te.length===0?null:{hub:n.sim,slots:Si(n.sim,i,te.map(function(H){return H.count})),radii:te.map(function(H){return H.radius}),world:te.map(function(H){return H.radius/W.k})}}function cs(){return Math.max(Math.min(Q,Z)/2-Cn(j),1)}function fs(){var n=Cn(j);return Math.max(Math.hypot(Q/2-n,Z/2-n),1)}function Lr(){ze=ss(it()),ze?re.focusRing(ze.hub,ze.slots,ze.world):re.focusRing(null,null,[]),Mt=!0,He=!0}function ds(){if(Mt){Mt=!1;var n=He;He=!1;var i=it()?zl:ju*(j.mix?j.mix.amount:1),m=!!ze&&W.k>0;if(!(i===0&&xr&&!m)){Nn.clear();var D=it();D?Nn.set(D.sim.id,1):i>0&&il(Me,j.cx,j.cy,Hl,Nn);for(var x=0,T=0;T<fn.links.length;T++){var G=fn.links[T],N=null;m&&(G.source===ze.hub?N=ze.slots.get(G.target.id):G.target===ze.hub&&(N=ze.slots.get(G.source.id)));var O=N?ze.world[N.ring]:Ei(pt,i,Nn.get(G.source.id)||0,Nn.get(G.target.id)||0);br[T]=O,x=Math.max(x,Math.abs(O-dn[T]))}if(x>r*Math.max(pt,1)){var V=dn;dn=br,br=V,xr=i===0&&!m,Qu.distance(function(te,H){return dn[H]}),n&&Kt(o)}}}}var Ca=Math.max(0,S(Y.revealFade,600)),Br=!1,kt=[],_t=new Set,Zt=null,kr=[],It=[],Xn=null,Uo=0,qe=null,Yn=!1,Xe=null,bn=null;function Sa(n,i){return typeof n=="string"?n:typeof n=="function"?n(i):n&&typeof n=="object"?n[i]:null}function Pt(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function wa(){for(var n=0,i=0,m=0,D=0;D<_e.length;D++)Pt(_e[D])&&(n+=_e[D].x,i+=_e[D].y,m++);return m>0?[n/m,i/m]:null}function ms(n,i,m,D,x){if(n.vx=0,n.vy=0,!Pt(n)){if(D){var T=gt(Q/2,Z/2);if(isFinite(T[0])&&isFinite(T[1])){var G=Math.random()*2*Math.PI,N=1/Math.max(W.k,1e-9);n.x=T[0]+Math.cos(G)*N,n.y=T[1]+Math.sin(G)*N;return}}var O=i!=null&&ht(i)?Oe.get(i):null;if(!Pt(O)){O=null;for(var V=0;V<me.links.length&&!O;V++){var te=me.links[V],H=te.source===n?te.target:te.target===n?te.source:null;H&&ht(H.id)&&Pt(H)&&(O=H)}}var K,Ce,be,xe;if(O)Ce=O.x,be=O.y,K=x&&Math.hypot(Ce-x[0],be-x[1])>=1?Math.atan2(be-x[1],Ce-x[0]):Math.random()*2*Math.PI,K+=(Math.random()-.5)*(Math.PI/1.5),xe=O.radius+n.radius+4;else{var Le=vn();Ce=x?x[0]:0,be=x?x[1]:0,K=Math.random()*2*Math.PI,xe=isFinite(Le.minX)?Math.hypot(Le.maxX-Le.minX,Le.maxY-Le.minY)/2+Math.max(pt,30):Math.random()*10}if(n.x=Ce+Math.cos(K)*xe,n.y=be+Math.sin(K)*xe,m&&O){var Be=Math.max(.6*pt,3*(O.radius+n.radius))/1.5;n.vx=Math.cos(K)*Be,n.vy=Math.sin(K)*Be}}}function Ra(n){var i=re.alpha();re.stop(),qu(),Qt.nodes=Me,Qt.links=Ta(),Zu(),re.alpha(Math.max(i,n)),Bt=Du(Me,Ke,Ae),Lr(),zn(),ie()}function hs(){if(kt.length!==0){var n=kt;if(kt=[],Ue===null){for(var i=0;i<n.length;i++)n[i].resolve();return}for(var m=wa(),D=0,x=0;x<n.length;x++){var T=n[x],G=T.ids,N={nodes:[],whenSeen:T.whenSeen,pending:T.whenSeen,resolve:T.resolve};if(It.push(N),T.whenSeen){kr.push({request:T,wait:N});continue}for(var O=0;O<G.length;O++){var V=G[O],te=Oe.get(V);if(!(!te||Ue.has(V))){var H=!!T.pop;ms(te,Sa(T.from,V),H,!!T.centre,m),Ue.add(V),Pr.add(V),Sr.add(V);var K=tt.get(V);K.revealMs=Math.max(0,S(T.fade,Ca)),K.revealPop=H,K.highlight=0,K.reveal=K.revealMs>0?0:1,K.reveal<1&&(Br=!0),N.nodes.push(K),D++}}}!Zt&&kr.length>0&&Ma(),D!==0&&Ra(.3)}}function Ta(){return _t.size===0?Ke:Ke.filter(function(n){return!_t.has(n.source)&&!_t.has(n.target)})}function Ma(){var n=kr.shift(),i=new Map,m=[];function D(er){var xt={};for(var Ga in er)xt[Ga]=er[Ga];return delete xt.index,xt.vx=0,xt.vy=0,xt.fx=null,xt.fy=null,i.set(er.id,xt),m.push(xt),xt}for(var x=[],T=0;T<_e.length;T++){var G=_e[T];if(Pt(G)){var N=D(G);N.fx=G.x,N.fy=G.y,x.push([G,G.x,G.y])}}for(var O=[],V=n.request,te=0;te<V.ids.length;te++){var H=V.ids[te];!Oe.has(H)||Ue.has(H)||i.has(H)||(D(Oe.get(H)),O.push(H))}for(var K=new Map,Ce=0;Ce<me.links.length;Ce++){var be=me.links[Ce],xe=be.source.id,Le=be.target.id;!i.has(xe)||!i.has(Le)||(K.has(xe)||K.set(xe,[]),K.has(Le)||K.set(Le,[]),K.get(xe).push(Le),K.get(Le).push(xe))}for(var Be=wa(),bt=vn(),xn=new Set(x.map(function(er){return er[0].id})),Qe=0;Qe<O.length;Qe++){for(var Ze=i.get(O[Qe]),$n=Sa(V.from,Ze.id),Ye=xn.has($n)?i.get($n):null,Kn=K.get(Ze.id)||[],tn=0;tn<Kn.length&&!Ye;tn++)xn.has(Kn[tn])&&(Ye=i.get(Kn[tn]));var lt;if(Ye){lt=Be&&Math.hypot(Ye.x-Be[0],Ye.y-Be[1])>=1?Math.atan2(Ye.y-Be[1],Ye.x-Be[0]):Math.random()*2*Math.PI,lt+=(Math.random()-.5)*(Math.PI/1.5);var qn=Ye.radius+Ze.radius+4;Ze.x=Ye.x+Math.cos(lt)*qn,Ze.y=Ye.y+Math.sin(lt)*qn}else{lt=Math.random()*2*Math.PI;var Qn=isFinite(bt.minX)?Math.hypot(bt.maxX-bt.minX,bt.maxY-bt.minY)/2+Math.max(pt,30):Math.random()*10;Ze.x=(Be?Be[0]:0)+Math.cos(lt)*Qn,Ze.y=(Be?Be[1]:0)+Math.sin(lt)*Qn}xn.add(Ze.id)}for(var nn=[],yn=0;yn<me.links.length;yn++){var Zn=me.links[yn],Or=i.get(Zn.source.id),Jn=i.get(Zn.target.id);Or&&Jn&&nn.push({source:Or,target:Jn})}var Yo=ru(y,{nodes:m,links:nn,linkKeys:me.linkKeys},hr);Yo.stop(),Yo.alpha(1),Zt={sim:Yo,copyById:i,fresh:O,shown:x,job:n}}function ps(){if(Zt){var n=Zt.sim,i=performance.now()+b;do n.tick();while(n.alpha()>=g&&performance.now()<i);n.alpha()<g&&vs()}}function vs(){var n=Zt;Zt=null;for(var i=0,m=0,D=0;D<n.shown.length;D++)i+=n.shown[D][0].x-n.shown[D][1],m+=n.shown[D][0].y-n.shown[D][2];n.shown.length>0&&(i/=n.shown.length,m/=n.shown.length);for(var x=n.job.request,T=n.job.wait,G=0,N=0;N<n.fresh.length;N++){var O=n.fresh[N];if(!Ue.has(O)){var V=Oe.get(O),te=n.copyById.get(O);V.x=te.x+i,V.y=te.y+m,V.vx=0,V.vy=0,Ue.add(O);var H=tt.get(O);H.revealMs=Math.max(0,S(x.fade,Ca)),H.revealPop=!!x.pop,H.highlight=0,H.reveal=0,_t.add(H),T.nodes.push(H),G++}}T.pending=!1,G>0&&(ae==="scroll"?!Ee&&!we&&(Ee=On()):rt||(rt=On()),Ra(R)),kr.length>0&&Ma(),ie()}function gs(){var n=!1;_t.forEach(function(i){var m=i.screen,D=i.sim.radius*m.scale;m.x+D<0||m.y+D<0||m.x-D>Q||m.y-D>Z||(_t.delete(i),i.reveal=i.revealMs>0?0:1,i.reveal<1&&(Br=!0),n=!0)}),n&&(Qt.links=Ta(),ut=!0)}function Ds(){for(var n=[],i=0;i<It.length;i++){var m=It[i],D=!m.pending&&m.nodes.every(function(x){return x.reveal>=1||_t.has(x)});D?m.resolve():n.push(m)}It=n}function _s(n){if(!Br)return!1;for(var i=!1,m=0;m<Me.length;m++){var D=Me[m];D.reveal>=1||_t.has(D)||(D.reveal=un(D.reveal,1,n/D.revealMs),D.reveal<1&&(i=!0))}return Br=i,!0}var Ft=null;function La(){Ft&&Ft!==Dt&&Ft!==fe&&(Ft.fx=null,Ft.fy=null),Ft=null}function Fs(n){Yn=!1;var i=Xn!==null&&ht(Xn)?Oe.get(Xn):null;if(!i||!Pt(i)||!Ie||z||!(Uo>0)||i===Dt||i===fe){La();return}Ft!==i&&La(),Ft=i;var m=Ie[0],D=Ie[1];qe&&(m=Q/2+qe[0]*Math.tanh((m-Q/2)/qe[0]),D=Z/2+qe[1]*Math.tanh((D-Z/2)/qe[1]));var x=gt(m,D),T=x[0]-i.x,G=x[1]-i.y,N=Math.hypot(T,G);if(isFinite(N)&&N>=.5){var O=N*Kr(.04,n),V=Uo*n/1e3/Math.max(W.k,1e-9),te=Math.min(N,O,V);i.x+=T/N*te,i.y+=G/N*te,Yn=!0}if(qe){var H=Sn(j,i.x*W.k+W.x,i.y*W.k+W.y),K=$(H.x,Q/2-qe[0],Q/2+qe[0]),Ce=$(H.y,Z/2-qe[1],Z/2+qe[1]);if(K!==H.x||Ce!==H.y){var be=gt(K,Ce);isFinite(be[0])&&isFinite(be[1])&&(i.x=be[0],i.y=be[1],Yn=!0)}}if(i.fx=i.x,i.fy=i.y,!!Yn){Mt=!0,He=!0,ie();for(var xe=0;xe<Ke.length;xe++)if(Ke[xe].source.sim===i||Ke[xe].target.sim===i){Kt(.05);break}}}function bs(){if(Wn.length!==0){var n=Wn;Wn=[];for(var i=0;i<n.length;i++)try{Y.onHover(n[i])}catch(m){console.error("[Graph] Director error:",m)}}}var Wo={nodes:function(){return me.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return me.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return Oe.has(n)&&ht(n)},reveal:function(n,i,m){var D={ids:[].concat(n||[]),from:i,fade:m&&m.fade,pop:!!(m&&m.pop),centre:!!(m&&m.centre),whenSeen:!!(m&&m.whenSeen),resolve:null},x=new Promise(function(T){D.resolve=T});return kt.push(D),ie(),x},follow:function(n,i,m){Xn=n??null,Uo=S(i,120),qe=w(m),ie()},lensOutside:function(n){n?Xe={box:w(n.box),pull:$(S(n.pull,vo),0,.9)}:Xe=null,ya(),ie()},magnify:function(n,i){var m=n==null?ho:$(S(n,ho),1,16),D=Math.max(0,S(i,Ou));nt={from:We,to:m,t:0,ms:D},ie()},lensMode:function(){return ae},unfocus:function(){Ar=!1,Lt=!1,ot=null,Ve(null),he=[0,0],ae==="scroll"&&(we={at:Gn,release:!0}),ie()},focus:function(n){if(n==null){Wo.unfocus();return}var i=tt.get(n);if(!(!i||!ht(n))){if(Ar=!1,Lt=!0,Ve(n),Mo(),he=[0,0],ae==="scroll"){var m=i.sim;we={at:function(){return[m.x,m.y]},hold:!0}}else oe.style.cursor=qt(Ie?Fn(Ie):null);ie()}},setStableFit:function(n){ta=!!n,ie()},pinLabel:function(n,i){var m=tt.get(n);m&&(m.labelPin=i===!1?0:typeof i=="number"?$(i,0,1):1,ie())},positions:function(){for(var n={},i=0;i<_e.length;i++)Pt(_e[i])&&(n[_e[i].id]=[_e[i].x,_e[i].y]);return n},spacing:function(n){var i=rr(n);i!==Wt&&(Wt=i,pt=Pu*Wt,hr.linkDistance=pt,hr.lengthScale=Wt,re.lengthScale(Wt),xr=!1,Mt=!0,Kt(a),ie())},hovered:function(){return Ae},allowZoom:function(n){dr=Au&&!!n,dr?oe.addEventListener("wheel",Mr,{passive:!1}):(oe.removeEventListener("wheel",Mr),Re=null)}};function Ho(n,i){!Oe.has(n)&&Oe.has(n+"/")&&(n=n+"/");var m=Oe.get(n);!m||!ht(n)||(i&&ra(1),Wo.focus(n),ae==="focus"&&(ot=m))}function Ba(){Ho(Ln,!0)}function ka(){Ho(ve,!1)}Rl&&Ho(ve,!0);var Nt=null,jn=!1,Ir=!1,Pr=new Set;function Ia(){return!Ir&&re.alpha()<g&&(Ir=!0,Mo()),Ir}function xs(){if(Ia()){if(Pr.size>0&&re.alpha()<g&&(Pr.clear(),jn=!0),!yr||!(W.k>0)){Nt&&(Nt=null,re.freeze(null));return}var n=On();if(!(Nt&&!jn&&Math.abs(n[0]-Nt.x)*W.k<v*Q&&Math.abs(n[1]-Nt.y)*W.k<v*Z&&Math.abs(W.k/Nt.k-1)<v)){jn=!1;for(var i=f*Q/2/W.k,m=f*Z/2/W.k,D=new Set,x=0;x<_e.length;x++){var T=_e[x];T===fe||T.id===Xn||Bt.has(T.id)||Pr.has(T.id)||(Math.abs(T.x-n[0])>i||Math.abs(T.y-n[1])>m)&&D.add(T.id)}Nt={x:n[0],y:n[1],k:W.k},re.freeze(D)}}}var Vn=!1,zo=!1,Jt=performance.now(),Nr=!0;function en(){!zo||Vn||(zo=!1,Jt=performance.now()-u,requestAnimationFrame(Xo))}function ie(){ut=!0,en()}function Pa(){Nu(),gr.forEach(_o),ie()}document.addEventListener("themechange",Pa);var Gr=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){Nr=n[n.length-1].isIntersecting,Nr&&en()}):null;Gr&&Gr.observe(oe);function ys(){try{return $e.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),Na(),A(P,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function Xo(n){if(!Vn){var i=$((n||performance.now())-Jt,0,50);Jt=n||performance.now(),bs();var m=es(i);if(m&&(ut=!0,Mt=!0),hs(),_s(i)&&(ut=!0),Fs(i),xs(),fe&&z){var D=gt(z.last[0],z.last[1]),x=Math.hypot(D[0]-fe.x,D[1]-fe.y);x>d/Math.max(W.k,1e-9)&&(Bo(),Kt(.3)),fe.fx=fe.x=D[0],fe.fy=fe.y=D[1],at=[D[0],D[1]],re.focusCentre(at),ut=!0}var T=!1;ls();var G=sa(1,Jt);if(it()||fe){var N=Jt-Lo,O=Math.min(or(N,Wl,pr),sa(0,Jt)),V=fe?O:Math.min(or(N,Ul,pr),G);re.settle(O,V);var te=c/Math.max(W.k,1e-9);T=O===0&&V===0&&!re.focusOutOfBounds(te)&&!re.focusOffRing(te)}else re.settle(1,G),G===0&&(T=!0,re.alpha(0));if(!T&&re.alpha()>=re.alphaMin()&&(re.tick(),ns(Jt),ut=!0,Mt=!0),ps(),Ia(),_r&&(_r=!1,jl(),ut=!0),(ut||Ro)&&Nr&&ys()){ut=!1,al(Me,W,j,sn),_t.size>0&&gs(),It.length>0&&Ds(),Lt||(ae==="scroll"?Ar&&Ve(os()):!wt&&(Ae!==null||Hn!==null||Yn&&ln)&&Ie&&!z&&Io(Po(Ie)));var H=i/Gl,K=Ae!==null?1:0;Cr=un(Cr,K,H),Ro=ll(Me,Ke,H)||Cr!==K,Qt.hoveredId=Ae,Qt.hoverAmount=Te(0,1,Cr),No.x=j.cx,No.y=j.cy,Qt.labelOpacity=Te(0,1,vr),fl(Qt,Aa),$e.render(Aa)}if(!Vn){ds();var Ce=Nr&&(ut||Ro)||m||kt.length>0||Zt!==null||Wn.length>0||_r||!T&&re.alpha()>=re.alphaMin();Ce?requestAnimationFrame(Xo):zo=!0}}}if(typeof Y.attach=="function")try{Y.attach(Wo)}catch(n){console.error("[Graph] Director error:",n)}function Na(){Vn=!0,ko(),re.stop();for(var n=0;n<It.length;n++)It[n].resolve();for(var i=0;i<kt.length;i++)kt[i].resolve();It=[],kt=[],oe.removeEventListener("pointerdown",ha),oe.removeEventListener("pointermove",pa),oe.removeEventListener("pointerup",Tr),oe.removeEventListener("pointercancel",Tr),oe.removeEventListener("pointerleave",Fa),oe.removeEventListener("wheel",Mr),co&&co.removeEventListener("click",Ba),fo&&fo.removeEventListener("click",ka),window.removeEventListener("pointermove",ba),document.documentElement.removeEventListener("mouseleave",Ea),document.removeEventListener("themechange",Pa),Gr&&Gr.disconnect(),$e.destroy()}return Xo(),Na}var Pe=[],Ne=[],ct=0,an=0;function ye(){for(var P=0;P<Pe.length;P++)Pe[P]();Pe=[]}function eo(){an++;for(var P=0;P<Ne.length;P++)Ne[P]();Ne=[]}var St=[],Tn=[],lr=null,sr=null,cr=null;function yl(P,ue){for(var q=P.composedPath?P.composedPath():[P.target],Y=0;Y<q.length;Y++)if(q[Y].matches&&q[Y].matches(ue))return!0;return!1}function to(){eo();for(var P=0;P<St.length;P++){St[P].classList.remove("active");var ue=St[P].closest(".sidebar");ue&&(ue.style.zIndex="")}}function Mn(){for(var P=0;P<St.length;P++)if(St[P].classList.contains("active"))return!0;return!1}function no(){eo();for(var P=an,ue=F(),q=0;q<St.length;q++){var Y=St[q];Y.classList.add("active");var Ge=Y.closest(".sidebar");Ge&&(Ge.style.zIndex="1");var ve=Y.querySelector(".global-graph-container");ve&&(function(ro){Fe(ro,ue,void 0).then(function(ft){P!==an?ft():Ne.push(ft)}).catch(function(ft){console.error("[Graph] Global render error:",ft)})})(ve)}}function bu(){Mn()?to():no()}function xu(){ye();var P=++ct,ue=F();ne(Je(ue));for(var q=document.querySelectorAll(".graph-container"),Y=0;Y<q.length;Y++)(function(Ge){Fe(Ge,ue,P).then(function(ve){P===ct&&Pe.push(ve)}).catch(function(ve){console.error("[Graph] Local render error:",ve)})})(q[Y])}function fr(P){var ue=P.detail?P.detail.url:F();if(ne(Je(ue)),xu(),St=Array.from(document.querySelectorAll(".global-graph-outer")),cr)for(var q=0;q<Tn.length;q++)Tn[q].removeEventListener("click",cr);Tn=Array.from(document.querySelectorAll(".global-graph-icon")),cr=function(){bu()};for(var q=0;q<Tn.length;q++)Tn[q].addEventListener("click",cr);lr&&document.removeEventListener("click",lr),lr=function(Y){Mn()&&!yl(Y,".global-graph-container, .global-graph-icon")&&to()},document.addEventListener("click",lr),sr&&document.removeEventListener("keydown",sr),sr=function(Y){if(Y.key==="Escape"){Mn()&&to();return}Y.key==="g"&&(Y.ctrlKey||Y.metaKey)&&!Y.shiftKey&&(Y.preventDefault(),bu())},document.addEventListener("keydown",sr),Mn()&&no()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){fr({detail:{url:F()}})}):fr({detail:{url:F()}}),document.addEventListener("prenav",function(){ye(),eo()}),document.addEventListener("nav",fr),document.addEventListener("render",fr),window.quartzGraph={version:1,recolours:!0,render:function(P,ue,q){return Fe(P,ue,void 0,q||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

// src/components/scripts/obsidian.ts
var defaultDisplayOptions = {
  arrows: false,
  textFadeThreshold: -1,
  labelWidth: 10,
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
  hoverLinkSlack: 50,
  hoverShift: 1,
  hoverEdgeBias: 1,
  hoverFade: 250,
  hoverDelay: 200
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
  hoverLinkSlack: 80,
  hoverShift: 1.5,
  hoverEdgeBias: 5,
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
  hover: false,
  focusOnHover: false,
  clickToNavigate: false,
  tapAction: "open",
  display: defaultDisplayOptions,
  forces: defaultForceOptions
};
var defaultOptions = {
  localGraph: localGraphDefaults,
  // The whole graph, focusing on a highlighted neighbourhood, and clicks and taps select. It zooms,
  // and it opens on the current page, highlighted, with buttons that go to the home page and back
  // to it.
  globalGraph: {
    ...localGraphDefaults,
    drag: true,
    hover: true,
    depth: -1,
    removeTags: ["#"],
    focusOnHover: true,
    clickToNavigate: true,
    tapAction: "select",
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