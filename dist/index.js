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
var graph_inline_default = 'var vs=Object.defineProperty;var gs=(e,t,r)=>t in e?vs(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Nr=(e,t,r)=>gs(e,typeof t!="symbol"?t+"":t,r);var wc=Object.hasOwnProperty;var Ia,pe,Pa,Ds,It,Ma,Na,Ga,Wu,Or,Jn,Oa,Yu,zu,Xu,_s,Ua={},Wr=[],Fs=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,zr=Array.isArray;function Et(e,t){for(var r in t)e[r]=t[r];return e}function ju(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Hu(e,t,r,o,a){var l={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Pa,__i:-1,__u:0};return a==null&&pe.vnode!=null&&pe.vnode(l),l}function xn(e){return e.children}function Ur(e,t){this.props=e,this.context=t}function bn(e,t){if(t==null)return e.__?bn(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?bn(e):null}function bs(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],l=Et({},t);l.__v=t.__v+1,pe.vnode&&pe.vnode(l),Xa(e.__P,l,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??bn(t),!!(32&t.__u),a),l.__v=t.__v,l.__.__k[l.__i]=l,Es(o,l,a),t.__e=t.__=null,l.__e!=r&&Wa(l)}}function Wa(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Wa(e)}function La(e){(!e.__d&&(e.__d=!0)&&It.push(e)&&!Hr.__r++||Ma!=pe.debounceRendering)&&((Ma=pe.debounceRendering)||Na)(Hr)}function Hr(){try{for(var e,t=1;It.length;)It.length>t&&It.sort(Ga),e=It.shift(),t=It.length,bs(e)}finally{It.length=Hr.__r=0}}function Ha(e,t,r,o,a,l,s,c,d,h,p){var u,f,g,D,b,S,B,M=o&&o.__k||Wr,L=t.length;for(d=xs(r,t,M,d,L),u=0;u<L;u++)(g=r.__k[u])!=null&&(f=g.__i!=-1&&M[g.__i]||Ua,g.__i=u,S=Xa(e,g,f,a,l,s,c,d,h,p),D=g.__e,g.ref&&f.ref!=g.ref&&(f.ref&&Vu(f.ref,null,g),p.push(g.ref,g.__c||D,g)),b==null&&D!=null&&(b=D),(B=!!(4&g.__u))||f.__k===g.__k?(d=za(g,d,e,B),B&&f.__e&&(f.__e=null)):typeof g.type=="function"&&S!==void 0?d=S:D&&(d=D.nextSibling),g.__u&=-7);return r.__e=b,d}function xs(e,t,r,o,a){var l,s,c,d,h,p=r.length,u=p,f=0;for(e.__k=new Array(a),l=0;l<a;l++)(s=t[l])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[l]=Hu(null,s,null,null,null):zr(s)?s=e.__k[l]=Hu(xn,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[l]=Hu(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[l]=s,d=l+f,s.__=e,s.__b=e.__b+1,c=null,(h=s.__i=ys(s,r,d,u))!=-1&&(u--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(a>p?f--:a<p&&f++),typeof s.type!="function"&&(s.__u|=4)):h!=d&&(h==d-1?f--:h==d+1?f++:(h>d?f--:f++,s.__u|=4))):e.__k[l]=null;if(u)for(l=0;l<p;l++)(c=r[l])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=bn(c)),Va(c,c));return o}function za(e,t,r,o){var a,l;if(typeof e.type=="function"){for(a=e.__k,l=0;a&&l<a.length;l++)a[l]&&(a[l].__=e,t=za(a[l],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=bn(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function ys(e,t,r,o){var a,l,s,c=e.key,d=e.type,h=t[r],p=h!=null&&(2&h.__u)==0;if(h===null&&c==null||p&&c==h.key&&d==h.type)return r;if(o>(p?1:0)){for(a=r-1,l=r+1;a>=0||l<t.length;)if((h=t[s=a>=0?a--:l++])!=null&&(2&h.__u)==0&&c==h.key&&d==h.type)return s}return-1}function Ba(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Fs.test(t)?r:r+"px"}function Gr(e,t,r,o,a){var l,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Ba(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Ba(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")l=t!=(t=t.replace(Oa,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+l]=r,r?o?r[Jn]=o[Jn]:(r[Jn]=Yu,e.addEventListener(t,l?Xu:zu,l)):e.removeEventListener(t,l?Xu:zu,l);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function ka(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Or]==null)t[Or]=Yu++;else if(t[Or]<r[Jn])return;return r(pe.event?pe.event(t):t)}}}function Xa(e,t,r,o,a,l,s,c,d,h){var p,u,f,g,D,b,S,B,M,L,R,x,T,C,_,F,y=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),l=[c=t.__e=r.__e]),(p=pe.__b)&&p(t);e:if(typeof y=="function"){u=s.length;try{if(M=t.props,L=y.prototype&&y.prototype.render,R=(p=y.contextType)&&o[p.__c],x=p?R?R.props.value:p.__:o,r.__c?B=(f=t.__c=r.__c).__=f.__E:(L?t.__c=f=new y(M,x):(t.__c=f=new Ur(M,x),f.constructor=y,f.render=Cs),R&&R.sub(f),f.state||(f.state={}),f.__n=o,g=f.__d=!0,f.__h=[],f._sb=[]),L&&f.__s==null&&(f.__s=f.state),L&&y.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=Et({},f.__s)),Et(f.__s,y.getDerivedStateFromProps(M,f.__s))),D=f.props,b=f.state,f.__v=t,g)L&&y.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),L&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(L&&y.getDerivedStateFromProps==null&&M!==D&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(M,x),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(M,f.__s,x)===!1){t.__v!=r.__v&&(f.props=M,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(k){k&&(k.__=t)}),Wr.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&s.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(M,f.__s,x),L&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(D,b,S)})}if(f.context=x,f.props=M,f.__P=e,f.__e=!1,T=pe.__r,C=0,L)f.state=f.__s,f.__d=!1,T&&T(t),p=f.render(f.props,f.state,f.context),Wr.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,T&&T(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++C<25);f.state=f.__s,f.getChildContext!=null&&(o=Et(Et({},o),f.getChildContext())),L&&!g&&f.getSnapshotBeforeUpdate!=null&&(S=f.getSnapshotBeforeUpdate(D,b)),_=p!=null&&p.type===xn&&p.key==null?ja(p.props.children):p,c=Ha(e,zr(_)?_:[_],t,r,o,a,l,s,c,d,h),f.base=t.__e,t.__u&=-161,f.__h.length&&s.push(f),B&&(f.__E=f.__=null)}catch(k){if(s.length=u,t.__v=null,d||l!=null){if(k.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;l!=null&&(l[l.indexOf(c)]=null),t.__e=c}else if(l!=null)for(F=l.length;F--;)ju(l[F])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),k.then||Ya(t),pe.__e(k,t,r)}}else l==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=As(r.__e,t,r,o,a,l,s,d,h);return(p=pe.diffed)&&p(t),128&t.__u?void 0:c}function Ya(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Ya))}function Es(e,t,r){for(var o=0;o<r.length;o++)Vu(r[o],r[++o],r[++o]);pe.__c&&pe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(l){l.call(a)})}catch(l){pe.__e(l,a.__v)}})}function ja(e){return typeof e!="object"||e==null||e.__b>0?e:zr(e)?e.map(ja):e.constructor!==void 0?null:Et({},e)}function As(e,t,r,o,a,l,s,c,d){var h,p,u,f,g,D,b,S=r.props||Ua,B=t.props,M=t.type;if(M=="svg"?a="http://www.w3.org/2000/svg":M=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),l!=null){for(h=0;h<l.length;h++)if((g=l[h])&&"setAttribute"in g==!!M&&(M?g.localName==M:g.nodeType==3)){e=g,l[h]=null;break}}if(e==null){if(M==null)return document.createTextNode(B);e=document.createElementNS(a,M,B.is&&B),c&&(pe.__m&&pe.__m(t,l),c=!1),l=null}if(M==null)S===B||c&&e.data==B||(e.data=B);else{if(l=M=="textarea"&&B.defaultValue!=null?null:l&&Ia.call(e.childNodes),!c&&l!=null)for(S={},h=0;h<e.attributes.length;h++)S[(g=e.attributes[h]).name]=g.value;for(h in S)g=S[h],h=="dangerouslySetInnerHTML"?u=g:h=="children"||h in B||h=="value"&&"defaultValue"in B||h=="checked"&&"defaultChecked"in B||Gr(e,h,null,g,a);for(h in B)g=B[h],h=="children"?f=g:h=="dangerouslySetInnerHTML"?p=g:h=="value"?D=g:h=="checked"?b=g:c&&typeof g!="function"||S[h]===g||Gr(e,h,g,S[h],a);if(p)c||u&&(p.__html==u.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(u&&(e.innerHTML=""),Ha(t.type=="template"?e.content:e,zr(f)?f:[f],t,r,o,M=="foreignObject"?"http://www.w3.org/1999/xhtml":a,l,s,l?l[0]:r.__k&&bn(r,0),c,d),l!=null)for(h=l.length;h--;)ju(l[h]);c&&M!="textarea"||(h="value",M=="progress"&&D==null?e.removeAttribute("value"):D!=null&&(D!==e[h]||M=="progress"&&!D||M=="option"&&D!=S[h])&&Gr(e,h,D,S[h],a),h="checked",b!=null&&b!=e[h]&&Gr(e,h,b,S[h],a))}return e}function Vu(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){pe.__e(a,r)}}function Va(e,t,r){var o,a;if(pe.unmount&&pe.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Vu(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(l){pe.__e(l,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Va(o[a],t,r||typeof e.type!="function");r||ju(e.__e),e.__c=e.__=e.__e=void 0}function Cs(e,t,r){return this.constructor(e,r)}Ia=Wr.slice,pe={__e:function(e,t,r,o){for(var a,l,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((l=a.constructor)&&l.getDerivedStateFromError!=null&&(a.setState(l.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),s=a.__d),s)return a.__E=a}catch(c){e=c}throw e}},Pa=0,Ds=function(e){return e!=null&&e.constructor===void 0},Ur.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Et({},this.state),typeof e=="function"&&(e=e(Et({},r),this.props)),e&&Et(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),La(this))},Ur.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),La(this))},Ur.prototype.render=xn,It=[],Na=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ga=function(e,t){return e.__v.__b-t.__v.__b},Hr.__r=0,Wu=Math.random().toString(8),Or="__d"+Wu,Jn="__a"+Wu,Oa=/(PointerCapture)$|Capture$/i,Yu=0,zu=ka(!1),Xu=ka(!0),_s=0;function Pt(e){let t=Ts(Rs(e,"index"),!0);return t.length===0?"/":t}function $a(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function $u(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Xr(e,t){let r=t??$u(),o=e.startsWith("/")?e:"/"+e;return r+o}function ws(e,t){return e===t||e.endsWith("/"+t)}function Rs(e,t){return ws(e,t)&&(e=e.slice(0,-t.length)),e}function Ts(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Ka(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function qa(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Yr(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function tn(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function Ku(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function j(e,t,r){return Math.min(r,Math.max(t,e))}function fe(e,t,r){return e+(t-e)*r}function we(e,t,r){let o=j((r-e)/(t-e),0,1);return o*o*(3-2*o)}function jr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Ms(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var ri=8;function Ls(e,t,r,o=ri){let a=t,l=r,s=-1,c=-1;for(let d=0;d<r;d++){let h=d*t*4;for(let p=0;p<t;p++)e[h+p*4+3]<=o||(p<a&&(a=p),p>s&&(s=p),d<l&&(l=d),c=d)}return s<0?null:{x:a,y:l,width:s-a+1,height:c-l+1}}var Bs=4096*4096;function ui(e,t,r=1){let o=j(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>Bs;)a/=2;return a}function ks(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Qa(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var Is={disc:.9,diamond:1},Ps=.98;function Ns(e,t,r,o,a=ri){let l=Ls(e,t,r,a);if(!l)return null;let s=l.x+l.width/2,c=l.y+l.height/2,d=0,h=0;for(let p=l.y;p<l.y+l.height;p++){let u=p*t*4,f=Math.abs(p+.5-c)+.5;for(let g=l.x;g<l.x+l.width;g++){if(e[u+g*4+3]<=a)continue;h++;let D=Math.abs(g+.5-s)+.5,b=o==="diamond"?D+f:Math.hypot(D,f);b>d&&(d=b)}}return{bounds:l,cover:h/(l.width*l.height),reach:d}}function Gs(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*Is[e.shape]}var Vr=128;function oi(e,t,r){let o=ks(e),a=o?o[0]/o[1]:1,l=a>=1?Vr:Math.max(1,Math.round(Vr*a)),s=a>=1?Math.max(1,Math.round(Vr/a)):Vr,c={x:0,y:0,width:l,height:s},d=Qa(l,s,{willReadFrequently:!0}),h=Qa(t,t);if(!d||!h)return null;try{d[1].drawImage(e,0,0,l,s)}catch{return null}let p=null;try{p=Ns(d[1].getImageData(0,0,l,s).data,l,s,r.shape)}catch{}let u,f,g;if(p&&p.cover<Ps&&p.reach>0)u=t/2*Gs(r)/p.reach,f=p.bounds.x+p.bounds.width/2,g=p.bounds.y+p.bounds.height/2;else{let D=Ms(p?p.bounds:c);u=t/D.width,f=D.x+D.width/2,g=D.y+D.height/2}try{h[1].drawImage(e,t/2-f*u,t/2-g*u,l*u,s*u)}catch{return null}return h[0]}var Os={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Za(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=Os[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var Ja=512;function ei(e){return String(Math.round(e*1e3)/1e3)}function Us(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,l=e.slice(o,a),s=new Map;for(let f of l.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=Za(s.get("width")),d=Za(s.get("height"));if(c!==null&&d!==null)return e;let h=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),p=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;p!==null?c!==null?d=c/p:d!==null?c=d*p:(c=p>=1?Ja:Ja*p,d=c/p):(c=c??300,d=d??150);let u=l.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${ei(c)}" height="${ei(d)}"`);return e.slice(0,o)+u+e.slice(a)}function Ws(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Hs(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Ws(e,r.type)){let o=Us(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function ti(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var ni=new Map;function ai(e){let t=ni.get(e);return t||(t=Hs(e).then(r=>ti(r,!1),()=>ti(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),ni.set(e,t)),t}function zs(e,t,r){let o=e.map((p,u)=>u).sort((p,u)=>(t[u]??0)-(t[p]??0)),a=new Array(e.length).fill(0),l=new Array(e.length).fill(0),s=0,c=0,d=0,h=0;for(let p of o){let u=e[p]??0,f=t[p]??0;s>0&&s+u>r&&(c+=d,s=0,d=0),a[p]=s,l[p]=c,s+=u,d=Math.max(d,f),h=Math.max(h,s)}return{x:a,y:l,width:h,height:c+d}}var Xs=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Ys(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function ii(e,t,r){let o=[],a=[],l=0;for(let s of e){let c=a.length>0&&s.spaced?r+s.width:s.width;a.length>0&&l+c>t?(o.push(a),a=[s],l=s.width):(a.push(s),l+=c)}return a.length>0&&o.push(a),o}function js(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let c=[];if(r(s)<=t)c.push(s);else for(let d of s.match(Xs)??[s])r(d)<=t?c.push(d):c.push(...Ys(d));c.forEach((d,h)=>o.push({text:d,width:r(d),spaced:h===0}))}if(o.length===0)return[e];let a=r(" "),l=ii(o,t,a);if(l.length>1){let s=0,c=0;for(let p of o)s+=p.width,c=Math.max(c,p.width);let d=Math.max(c,s/l.length),h=t;for(let p=0;p<20&&h-d>.25;p++){let u=(d+h)/2,f=ii(o,u,a);f.length<=l.length?(l=f,h=u):d=u}}return l.map(s=>s.map((c,d)=>d>0&&c.spaced?" "+c.text:c.text).join(""))}var $r=4;function li(e,t,r,o,a,l=2,s=0){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,l)*Math.max(o,1)),p=null;for(;;){let u=t*h;d.font=`${u}px ${r}`;let f=d.measureText("Mg"),g=f.fontBoundingBoxAscent||u*.8,D=f.fontBoundingBoxDescent||u*.25,b=Math.ceil(g+D),S=Math.min(b,Math.ceil(u*1.2)),B=C=>d.measureText(C).width;p??(p=e.map(C=>js(C,s*h,B)));let M=p.map(C=>C.map(_=>Math.ceil(B(_)))),L=M.map(C=>Math.max(0,...C)),R=p.map(C=>b+(C.length-1)*S),x=zs(L.map(C=>C+2*$r),R.map(C=>C+2*$r),a);if((x.width>a||x.height>a)&&h>.25){h*=.75;continue}c.width=j(x.width,1,a),c.height=j(x.height,1,a),d.font=`${u}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let T=p.map((C,_)=>{let F=(x.x[_]??0)+$r,y=(x.y[_]??0)+$r,k=L[_]??0,$=R[_]??0;return C.forEach((E,P)=>{let q=Math.round((k-(M[_]?.[P]??k))/2);d.fillText(E,F+q,y+P*S+g)}),{u0:F/c.width,v0:y/c.height,u1:(F+k)/c.width,v1:(y+$)/c.height,w:k/h,h:$/h}});return{canvas:c,rects:T}}}var Kr={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:0,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},si={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3,stopAfter:10,stopEnergy:.001};function qu(e){return(Math.pow(.01,1-j(e,0,1))-.01)/(1-.01)}function ci(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function fi(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function di(e,t){return j(Math.log2(e)+1-t,0,1)}function pi(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:l,nodeSize:s}=e,c=e.hideTags===!0,d=e.showTags&&!c,h=_=>c&&_!==o&&_.startsWith("tags/"),p=[],u=new Set,f=new Set,g=new Set([...t.keys()].filter(_=>!h(_)));function D(_,F){let y=_+`\n`+F;_===F||u.has(y)||(u.add(y),p.push({source:_,target:F}))}t.forEach((_,F)=>{if(g.has(F)){for(let y of _.links??[]){let k=Pt(y);g.has(k)&&D(F,k)}if(d)for(let y of _.tags??[]){if(l.includes(y))continue;let k=Pt("tags/"+y);f.add(k),D(F,k)}}});let b=new Map;for(let _ in r){let F=Pt(_);if(g.has(F))for(let y of r[_]??[])!y||typeof y.url!="string"||(b.has(y.url)||b.set(y.url,y.text||y.url),D(F,y.url))}let S=new Map;for(let _ of p)S.set(_.source,(S.get(_.source)??0)+1),S.set(_.target,(S.get(_.target)??0)+1);let B=new Set;if(a>=0){let _=[o],F=new Set([o]);for(let y=0;y<=a&&_.length>0;y++){let k=[];for(let $ of _){B.add($);for(let E of p)E.source===$&&!F.has(E.target)&&(F.add(E.target),k.push(E.target)),E.target===$&&!F.has(E.source)&&(F.add(E.source),k.push(E.source))}_=k}}else g.forEach(_=>B.add(_)),f.forEach(_=>B.add(_)),b.forEach((_,F)=>B.add(F));let M=e.linkImages??{},L=e.imageSize??1,R=_=>{let F=Object.prototype.hasOwnProperty.call(M,_)?M[_]:void 0;return typeof F=="string"&&F!==""?F:void 0},x=[],T=new Map;B.forEach(_=>{let F=b.has(_),y=!F&&_.startsWith("tags/"),k=F?b.get(_)??_:y?"#"+_.substring(5):t.get(_)?.title||_,$=R(_),E=fi(S.get(_)??0,s),P={id:_,text:k,external:F,tag:y,radius:$?E*L:E};$&&(P.image=$),x.push(P),T.set(_,P)});let C=[];for(let _ of p){let F=T.get(_.source),y=T.get(_.target);F&&y&&C.push({source:F,target:y})}return{nodes:x,links:C,linkKeys:u}}function vi(e,t,r,o){return e*(1-t*Math.max(r,o))}function Vs(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function mi(e,t,r){let o=e.map(l=>t.size===0||t.has(l.source.id)===t.has(l.target.id)),a=new Map;return e.forEach((l,s)=>{o[s]&&(a.set(l.source.id,(a.get(l.source.id)??0)+1),a.set(l.target.id,(a.get(l.target.id)??0)+1))}),e.map((l,s)=>o[s]?r/Math.min(a.get(l.source.id)??1,a.get(l.target.id)??1):0)}function hi(e){let t=[],r=null,o=Math.random,a=[];function l(){a=(r??[t]).map(c=>{let d=e();return d.initialize?.(c,o),d})}let s=(c=>{for(let d of a)d(c)});return s.initialize=(c,d)=>{t=c,d&&(o=d),l()},s.setGroups=c=>{r=c,l()},s}function $s(e){let t=[],r=new Set,o=null,a=(l=>{let s=e*l;for(let c of t){let d=o!==null&&r.has(c.id)?o:null;c.vx=(c.vx??0)+((d?d[0]:0)-(c.x??0))*s,c.vy=(c.vy??0)+((d?d[1]:0)-(c.y??0))*s}});return a.initialize=l=>{t=l},a.setFocus=(l,s)=>{r=l,o=l.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},a}function tr(e,t,r){return e>t?r>0?1-we(t,t+r,e):0:1}function Ks(){let e=[],t=new Set,r=1,o=1,a=(l=>{if(!(r===1&&o===1))for(let s of e){let c=t.has(s.id)?r:o;s.vx=(s.vx??0)*c,s.vy=(s.vy??0)*c}});return a.initialize=l=>{e=l},a.setFactors=(l,s,c)=>{t=l,r=j(s,0,1),o=j(c,0,1)},a}function gi(e,t,r,o){let a=[],l=(s=>{if(t())for(let c of a){let[d,h]=r(c);d!==0&&(c.vx=(c.vx??0)+d*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return l.initialize=s=>{a=s},l.outside=(s=0)=>{if(!t())return!1;for(let c of a){let[d,h]=r(c);if(o(d,h,s))return!0}return!1},l}function qs(e=.25){let t=new Set,r=null,o=[0,0],l=gi(e,()=>r!==null,s=>{if(o[0]=0,o[1]=0,!r||s.fx!=null||!t.has(s.id))return o;let c=s.x??0,d=s.y??0;return o[0]=j(c,r[0],r[2])-c,o[1]=j(d,r[1],r[3])-d,o},(s,c,d)=>Math.abs(s)>d||Math.abs(c)>d);return l.setBounds=(s,c)=>{t=s,r=s.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},l}function er(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:1}function Qs(){let e=new Set,t=(r=>{e.forEach(o=>{o.vx=0,o.vy=0})});return t.setStill=r=>{e=r},t}function Zs(e,t,r){let a=r*r,l=[],s=null,c=Math.random,d=null,h=0,p=()=>(c()-.5)*1e-6;function u(D){let b=0;if(D.length){let S=0,B=0,M=0;for(let L=0;L<4;L++){let R=D[L],x=R?Math.abs(R.value):0;R&&x&&(b+=R.value,S+=x,B+=x*R.x,M+=x*R.y)}D.x=B/S,D.y=M/S}else{let S=D;D.x=D.data.x??0,D.y=D.data.y??0;do b+=t;while(S=S.next)}D.value=b}function f(D,b,S,B){if(!D.value||!d)return!0;let M=D.x-(d.x??0),L=D.y-(d.y??0),R=B-b,x=M*M+L*L;if(R*R/.81<x)return M===0&&(M=p(),x+=M*M),L===0&&(L=p(),x+=L*L),x<a&&(x=Math.sqrt(a*x)),d.vx=(d.vx??0)+M*D.value*h/x,d.vy=(d.vy??0)+L*D.value*h/x,!0;if(D.length)return!1;M===0&&(M=p(),x+=M*M),L===0&&(L=p(),x+=L*L),x<a&&(x=Math.sqrt(a*x));let T=D;do{let C=t*h/x;d.vx=(d.vx??0)+M*C,d.vy=(d.vy??0)+L*C}while(T=T.next);return!1}let g=(D=>{if(s){h=D;for(let b of l)d=b,s.visit(f);d=null}});return g.initialize=(D,b)=>{b&&(c=b)},g.setStrength=(D,b)=>{t=D,a=b*b},g.setNodes=(D,b)=>{l=b.length>0?D:[],s=b.length>0?e.quadtree(b,S=>S.x??0,S=>S.y??0).visitAfter(u):null},g}function Di(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),l=Math.max(t.shown,a),s=f=>Math.max(1,Math.floor(t.fits(f))||0);if(s(l)>=e){let f=a,g=l;if(s(f)>=e)return[{radius:f,count:e}];for(let D=0;D<30;D++){let b=(f+g)/2;s(b)>=e?g=b:f=b}return[{radius:g,count:e}]}let c=f=>{let g=t.next?t.next(f):NaN;return Math.max(f+o,Number.isFinite(g)?g:0)},d=[l];for(;;){let f=d[d.length-1];if(c(a)>f)break;let g=a,D=f;for(let b=0;b<30;b++){let S=(g+D)/2;c(S)<=f?g=S:D=S}d.push(g)}let h=[],p=e;for(let f=d.length-1;f>=0&&p>0;f--){let g=Math.min(p,s(d[f]));h.push({radius:d[f],count:g}),p-=g}let u=Math.max(l+o,t.hidden||0);for(;p>0;){let f=Math.min(p,Math.max(1,Math.floor(2*Math.PI*u/o)));h.push({radius:u,count:f}),p-=f,u+=o}return h}function _i(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let l=e.x??0,s=e.y??0,c=t.map(D=>({id:D.id,theta:Math.atan2((D.y??0)-s,(D.x??0)-l)})).sort((D,b)=>D.theta-b.theta),d=r.filter(D=>D>0),h=d.reduce((D,b)=>D+b,0),p=[];d.forEach((D,b)=>{for(let S=0;S<D;S++)p.push({at:(S+(b+.5)/d.length)/D,ring:b})});for(let D=h;D<a;D++)p.push({at:(D-h+.5)/Math.max(a-h,1),ring:d.length-1});p.sort((D,b)=>D.at-b.at);let u=0,f=0;c.forEach((D,b)=>{let S=2*Math.PI*p[b].at;u+=Math.cos(D.theta-S),f+=Math.sin(D.theta-S)});let g=Math.hypot(u,f)>1e-9?Math.atan2(f,u):0;return c.forEach((D,b)=>{o.set(D.id,{angle:g+2*Math.PI*p[b].at,ring:Math.max(p[b].ring,0)})}),o}function Js(e=.1){let t=null,r=null,o=[],a=[0,0],s=gi(e,()=>t!==null&&r!==null,c=>{a[0]=0,a[1]=0;let d=t&&r&&c.fx==null?r.get(c.id):void 0;if(!d||!t)return a;let h=o[d.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*h-(c.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*h-(c.y??0),a},(c,d,h)=>Math.hypot(c,d)>h);return s.setRing=(c,d,h)=>{let p=c&&d&&d.size>0&&h.length>0&&h.every(u=>Number.isFinite(u)&&u>=0);t=p?c:null,r=p?d:null,o=p?h:[]},s}function Qu(e,t,r){let o=mi(t.links,new Set,r.linkStrength),a=er(r.lengthScale),l=()=>r.chargeStrength*a*a,s=e.forceLink(t.links).distance(r.linkDistance).strength((x,T)=>o[T]),c=hi(()=>e.forceManyBody().strength(l()).distanceMin(30*a)),d=$s(r.centreStrength),h=new Set,p=hi(()=>e.forceCollide(x=>Math.max(60*a,x.radius)).strength(.5)),u=Zs(e,l(),30*a),f=Ks(),g=Js(),D=qs(),b=new Set,S=Qs(),B=new Set,M=new Set,L=e.forceSimulation(t.nodes).force("charge",c).force("stillCharge",u).force("centre",d).force("link",s).force("collide",p).force("settle",f).force("ring",g).force("bounds",D).force("hold",S);function R(){let x=new Set;if(M.size>0)for(let F of t.nodes)M.has(F.id)&&!h.has(F.id)&&F.fx==null&&x.add(F);let T=x.size>0?t.nodes.filter(F=>!x.has(F)):t.nodes,C=Vs(T,B);c.setGroups(C),p.setGroups(C);let _=B.size>0?T.filter(F=>!B.has(F.id)):T;u.setNodes(_,[...x]),S.setStill(x),o=mi(t.links,B,r.linkStrength),x.size>0&&t.links.forEach((F,y)=>{x.has(F.source)&&x.has(F.target)&&(o[y]=0)}),s.strength((F,y)=>o[y])}return L.isolate=(x,T=!0)=>{h=x,d.setFocus(h,null),f.setFactors(h,1,1);let C=T?x:new Set;M.size===0&&C.size===B.size&&[...C].every(_=>B.has(_))||(B=C,R())},L.freeze=x=>{let T=x??new Set;T.size===0&&M.size===0||(M=T,R())},L.focusCentre=x=>{d.setFocus(h,x)},L.settle=(x,T)=>{f.setFactors(h,x,T)},L.focusBounds=(x,T=b)=>{D.setBounds(T,x)},L.focusOutOfBounds=(x=0)=>D.outside(x),L.lengthScale=x=>{let T=er(x);T!==a&&(a=T,u.setStrength(l(),30*a),R())},L.focusRing=(x,T,C)=>{g.setRing(x,T,C)},L.focusOffRing=(x=0)=>g.outside(x),L}function yn(e){return Math.min(e.margin,e.width/2,e.height/2)}function xi(e,t,r){let o=yn(e);return[j(t,o,e.width-o),j(r,o,e.height-o)]}function yi(e,t,r){let o=yn(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function Ei(e,t){return Math.max(e==="focus"?.05:1,t)}function Ai(e){return Ei(e.mode,e.magnification)}var Zu={m:1,a:0};function Ci(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Zu.m=Ei(e.mode,t.magnification),Zu.a=Math.min(1,t.amount),Zu)}function qr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function Fi(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function bi(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function ec(e,t){return e*t/((e-1)*t+1)}function tc(e,t,r){let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function En(e,t,r,o={x:0,y:0,scale:1}){let a=Ai(e),l=Ci(e),s=t-e.cx,c=r-e.cy,d=Math.hypot(s,c);if(d<1e-9){let D=b=>b<1?1/b:b;return o.x=e.cx,o.y=e.cy,o.scale=l?fe(D(a),D(l.m),l.a):D(a),o}let h=s/d,p=c/d,u=yi(e,h,p),f=d/u,g;if(e.mode==="focus"){if(g=qr(a,f),o.scale=bi(a,f,g),l){let D=qr(l.m,f);g=fe(g,D,l.a),o.scale=fe(o.scale,bi(l.m,f,D),l.a)}}else g=ec(a,f),o.scale=tc(a,f,g);return o.x=e.cx+h*g*u,o.y=e.cy+p*g*u,o}function nr(e,t,r){let o=Ai(e),a=t-e.cx,l=r-e.cy,s=Math.hypot(a,l);if(s<1e-9)return[e.cx,e.cy];let c=a/s,d=l/s,h=yi(e,c,d),p,u=Ci(e);if(u){let f=s/h,g=0,D=f>1?Fi(Math.max(o,u.m),f):1;for(let b=0;b<50;b++){let S=(g+D)/2;fe(qr(o,S),qr(u.m,S),u.a)<f?g=S:D=S}p=(g+D)/2}else if(e.mode==="focus")p=Fi(o,s/h);else{let f=o>1?o/(o-1)*.999999999:1/0,g=Math.min(s/h,f);p=g/(o-(o-1)*g)}return[e.cx+c*p*h,e.cy+d*p*h]}function rr(e,t){return!(e>1+1e-9)||!(t>0)?1:j((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Si(e,t){let r=yn(e),o=j(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function Ju(e){return 2/3*e}function wi(e,t){return t>0?we(Ju(t),t,e):1}function Qr(e,t,r,o,a,l){let s=Math.max(r-e,0,e-a),c=Math.max(o-t,0,t-l);return Math.hypot(s,c)}function eo(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var nc=.7;function Ri(e,t){return t>0?1-we(nc*t,t,e):1}function Ti(e){return Math.min(16,.25*e)}function to(e,t,r,o=1){if(!(r>0)||!(o>0))return e;let a=j(t/r,-1,1);return e*t>=0?o>1?e*(1+(o-1)*a*a):e:e*Math.max(0,1-o*a*a)}var An=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Mi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${An}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Li=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Bi=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function ki(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Ii}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var At=2048,Ii=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${At}, i / ${At}), 0);\n}`,Pi=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${An}\n${Ii}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Ni=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Gi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${An}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Oi=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Ui=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${An}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Wi=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Hi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${An}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,zi=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Xi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${An}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Yi=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Nt=class{constructor(t,r=64){Nr(this,"stride",t);Nr(this,"data");Nr(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},ur=13,ro=4,uo=8,oo=9,ao=14,io=9,qi=0,lo=1,ze=.001,rc=.8,uc=5,oc=10,ac=.15,ic=[0,0,0,.25];function lc(e){return Ku(e.light)>Ku(e.dark)?[...e.light,1]:ic}var so=24;function Qi(e,t,r=0){if(e.count===0)return null;let o=e.data,a=1/0,l=1/0,s=-1/0,c=-1/0;for(let d=0;d<e.count*ur;d+=ur){let h=Math.max(o[d+5],o[d+6],r)+t;a=Math.min(a,Math.min(o[d+1],o[d+3])-h),s=Math.max(s,Math.max(o[d+1],o[d+3])+h),l=Math.min(l,Math.min(o[d+2],o[d+4])-h),c=Math.max(c,Math.max(o[d+2],o[d+4])+h)}return[a,l,s,c]}var sc=0,ji=1,Vi=2,cc=3;function no(){return{glow:0,field:new Nt(ur),cells:new Nt(ro),lines:new Nt(uo),arrows:new Nt(oo),nodes:new Nt(ao)}}function co(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[no(),no(),no()],labels:new Nt(io)}}function nn(e){return Math.sqrt(Math.min(e,2))}var fc={hideScale:0,labelRadius:0};function dc(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function Zi(e,t,r,o=fc){let a=nn(t.k);for(let l of e){let s=l.screen;En(r,(l.sim.x??0)*t.k+t.x,(l.sim.y??0)*t.k+t.y,s),s.visibility=wi(s.scale,o.hideScale),s.scale*=a,s.labelRange=Ri(Math.hypot(s.x-r.cx,s.y-r.cy),o.labelRadius);let c=l.reveal??1;c<1&&(s.visibility*=we(0,1,c),l.revealPop&&(s.scale*=dc(c)))}}function fo(e){return e<=1?e:Math.sqrt(e)}function Ji(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let l of e){if(l.screen.visibility<=ze)continue;let s=Math.hypot(l.screen.x-t,l.screen.y-r)-Gt(l);s>=o||a.set(l.sim.id,1-we(0,o,s))}return a}function mo(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function el(e,t,r){let o=!1,a=l=>{let s=l.active?1:0,c=rn(l.highlight??0,s,r);l.highlight=c,c!==s&&(o=!0)};for(let l of e)a(l);for(let l of t)a(l);return o}function rn(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Cn(e){return e.highlight===void 0?e.active?1:0:we(0,1,e.highlight)}function mc(e,t){let r=1-j(t,0,1);return e?[0,r,1]:[r<1-ze?1:0,r,0]}function Gt(e){return e.sim.radius*e.screen.scale}function ho(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Gt(e)+4}function tl(e,t,r,o=()=>!0){let a=null,l=1/0;for(let s of e){if(!o(s)||!ho(s,t,r))continue;let c=Math.hypot(t-s.screen.x,r-s.screen.y);c<l&&(a=s,l=c)}return a}function po(e,t,r,o=null){return o&&ho(o,t,r)?o:tl(e,t,r)}function hc(e,t,r,o,a,l){let s=a-r,c=l-o,d=s*s+c*c,h=d>0?j(((e-r)*s+(t-o)*c)/d,0,1):0;return Math.hypot(e-(r+h*s),t-(o+h*c))}function pc(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let l=a.source.screen,s=a.target.screen;l.visibility<.5&&s.visibility<.5||(o=Math.min(o,hc(t,r,l.x,l.y,s.x,s.y)))}return o}function nl(e,t,r,o,a,l){return!a||!(l>0)||ho(a,r,o)||!(pc(t,r,o)<=l)?po(e,r,o,a):tl(e,r,o,s=>s.active&&s!==a)??a}function rl(e,t=co()){let{nodes:r,links:o,hoveredId:a,options:l,palette:s}=e,c=j(e.hoverAmount??(a!==null?1:0),0,1),d=R=>t.layers[R.active?Vi:ji],h=(R,x)=>{let T=mc(R.active,Cn(R));for(let C=0;C<cc;C++){let _=T[C];_>ze&&x(t.layers[C],_)}};t.labelColor=s.dark;let p=e.labelClip;t.labelClip=p&&p.radius>0?[p.x,p.y,p.radius]:[0,0,0];for(let R of t.layers)R.field.reset(),R.cells.reset(),R.lines.reset(),R.arrows.reset(),R.nodes.reset();t.labels.reset();let u=rc*c,f=R=>l.focusOnHover?u*(1-Cn(R)):0,g=Yr(s.lightgray,s.light,u),D=Yr(s.gray,s.light,u),b=(R,x,T)=>tn(R,x,g,s.gray,Cn(T)),S=(R,x,T)=>tn(R,x,D,s.gray,Cn(T));if(l.organic){let R=l.organicStyle==="cells"?"cells":"goo";t.membrane={style:R,blend:uc*l.organicBlend,edgeWidth:Math.max(l.linkThickness,.5)/2,wall:lc(s)},t.lineHalfWidth=0,t.layers[sc].glow=0,t.layers[ji].glow=l.organicGlow,t.layers[Vi].glow=0;let x=R==="cells",T=x?Math.max(0,l.cellSize??oc):0,C=Yr(s.lightgray,s.gray,.3);for(let _ of r){let F=_.screen.visibility;if(F<=ze)continue;let y=f(_),k=Gt(_)+T;h(_,($,E)=>{let P=$.field.alloc(),q=$.field.data;if(q[P]=0,q[P+1]=_.screen.x,q[P+2]=_.screen.y,q[P+3]=_.screen.x,q[P+4]=_.screen.y,q[P+5]=k,q[P+6]=k,q[P+10]=F,q[P+11]=F,q[P+12]=E,!x){tn(q,P+7,_.stroke,s.light,y);return}tn(q,P+7,g,C,Cn(_));for(let Le=0;Le<3;Le++){let Je=fe(_.stroke[Le],s.light[Le],y);q[P+7+Le]=fe(q[P+7+Le],Je,ac)}let oe=$.cells.alloc(),ve=$.cells.data;ve[oe]=_.screen.x,ve[oe+1]=_.screen.y,ve[oe+2]=k*F,ve[oe+3]=0})}for(let _ of o){if(!_.drawLine)continue;let F=_.source,y=_.target;F.screen.visibility<=ze&&y.screen.visibility<=ze||h(_,({field:k},$)=>{let E=k.alloc(),P=k.data;P[E]=1,P[E+1]=F.screen.x,P[E+2]=F.screen.y,P[E+3]=y.screen.x,P[E+4]=y.screen.y,P[E+5]=Gt(F)*.55,P[E+6]=Gt(y)*.55,b(P,E+7,_),P[E+10]=F.screen.visibility,P[E+11]=y.screen.visibility,P[E+12]=$})}}else if(t.membrane=null,t.lineHalfWidth=l.linkThickness/2,l.linkThickness>0)for(let R of o){if(!R.drawLine)continue;let x=Math.min(R.source.screen.visibility,R.target.screen.visibility);if(x<=ze)continue;let T=d(R).lines,C=T.alloc(),_=T.data;_[C]=R.source.screen.x,_[C+1]=R.source.screen.y,_[C+2]=R.target.screen.x,_[C+3]=R.target.screen.y,b(_,C+4,R),_[C+7]=x}if(l.arrows){let R=2*Math.sqrt(l.linkThickness);for(let x of o){let T=x.source.screen,C=x.target.screen,_=Math.min(T.visibility,C.visibility);if(_<=ze)continue;let F=C.x-T.x,y=C.y-T.y,k=Math.hypot(F,y),$=Gt(x.target)+1;if(!(k>$+4*R))continue;let E=F/k,P=y/k,q=d(x).arrows,oe=q.alloc(),ve=q.data;ve[oe]=C.x-E*$,ve[oe+1]=C.y-P*$,ve[oe+2]=E,ve[oe+3]=P,ve[oe+4]=R,S(ve,oe+5,x),ve[oe+8]=_}}let B=a===null?void 0:r.find(R=>R.sim.id===a);for(let R of r)R!==B&&$i(d(R).nodes,R,f(R),s.light);B&&$i(d(B).nodes,B,f(B),s.light);let M=j(e.labelOpacity??1,0,1);if(M<=ze&&!r.some(R=>(R.labelPin??0)>ze))return t;let L=e.fadeHiddenLabels===!0;for(let R of r)R!==B&&Ki(t,R,l,c,M,e.bounds,L);return B&&Ki(t,B,l,c,M,e.bounds,L),t}function $i(e,t,r,o){let a=t.screen.visibility;if(a<=ze)return;let l=Gt(t),s=e.alloc(),c=e.data;c[s]=t.screen.x,c[s+1]=t.screen.y,c[s+2]=l,c[s+3]=t.shape,tn(c,s+4,t.fill,o,r),tn(c,s+7,t.stroke,o,r),c[s+10]=l*t.strokeFactor,c[s+11]=a,c[s+12]=r,c[s+13]=ul(t)?t.imageLayer:-1}function ul(e){return e.imageLayer!=null&&e.imageLayer>=0}function Ki(e,t,r,o,a,l,s=!1){if(ul(t))return;let c=Cn(t),d=j(t.labelPin??0,0,1)*(1-o*(1-c)),h=fo(t.screen.scale),p=c<1&&o<1?di(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,u=Math.max(t.screen.labelRange*a*fe(p,s?t.screen.visibility:1,c),d*t.screen.visibility);if(u<=ze)return;let f=Math.max(c,d),g=f>0?fe(h,Math.max(h,1),f):h;vc(e,t,g,u,l,d>ze)}function vc(e,t,r,o,a,l=!1){let s=t.label;if(!s||s.w<=0)return;let c=s.w*r,d=s.h*r,h=Gt(t),p=t.screen.x-c/2,u=t.screen.y+h+5*r;if(a){if(!l&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>a.width||t.screen.y-h>a.height))return;let B=a.padding;p=j(p,B,Math.max(B,a.width-B-c)),u+d>a.height-B&&(u=t.screen.y-h-5*r-d),u=Math.max(u,B)}let[f,g,D]=e.labelClip;if(!l&&D>0&&Qr(f,g,p,u,p+c,u+d)>=D)return;let b=e.labels.alloc(),S=e.labels.data;S[b]=p,S[b+1]=u,S[b+2]=c,S[b+3]=d,S[b+4]=s.u0,S[b+5]=s.v0,S[b+6]=s.u1,S[b+7]=s.v1,S[b+8]=l?-o:o}var sl=2,Dc=1,_c=new Uint32Array(4),Fc=new Float32Array([1]),ol=5,al=["u_size"];function bc(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[l,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(l);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,s),e.compileShader(c),e.attachShader(o,c),a.push(c)}return e.linkProgram(o),{program:o,shaders:a}}function xc(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function yc(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function il(e,t,r,o){let a=[];function l(T){let C=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,C),e.bufferData(e.ARRAY_BUFFER,new Float32Array(T),e.STATIC_DRAW),a.push(C),C}let s=l([-1,-1,1,-1,-1,1,1,1]),c=l([0,0,1,0,0,1,1,1]),d=l([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function p(T,C,_){let{program:F,shaders:y}=bc(e,T,C),k={program:F,vao:e.createVertexArray(),u:{},names:_,shaders:y};return h.push(k),k}function u(T,C){e.bindVertexArray(T),e.bindBuffer(e.ARRAY_BUFFER,C),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(T,C,_,F,y,k){let $=p(T,C,[...al,...k]);u($.vao,_);let E=e.createBuffer();a.push(E),e.bindBuffer(e.ARRAY_BUFFER,E);for(let[P,q,oe]of y)e.enableVertexAttribArray(P),e.vertexAttribPointer(P,q,e.FLOAT,!1,F*4,oe*4),e.vertexAttribDivisor(P,1);return e.bindVertexArray(null),{...$,instances:E}}let g=f(Gi,Oi,s,uo,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),D=f(Ui,Wi,d,oo,[[1,4,0],[2,1,4],[3,4,5]],[]),b=f(Hi,zi,s,ao,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),S=f(Xi,Yi,c,io,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),B=e.createTexture();e.bindTexture(e.TEXTURE_2D,B),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let M=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,M),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function L(T,C=e.NEAREST){let _=e.createTexture();return e.bindTexture(e.TEXTURE_2D,_),e.texStorage2D(e.TEXTURE_2D,1,T,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,C),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,C),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),_}function R(){let T=[L(e.R32UI),L(e.R32UI)],C=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,C),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let _=!0,F=T.map(k=>{let $=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,$),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,k,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,C),_&&(_=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),$});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!_){for(let k of F)e.deleteFramebuffer(k);for(let k of T)e.deleteTexture(k);return e.deleteRenderbuffer(C),null}let y=p(Pi,Ni,[...al,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return u(y.vao,s),e.bindVertexArray(null),{pass:y,ids:T,fbos:F,depth:C,data:[]}}let x=null;if(o&&e.getExtension("EXT_color_buffer_float")){let T=L(e.RGBA16F,e.LINEAR),C=L(e.R16F,e.LINEAR),_=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,_),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,T,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,C,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let F=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),F){let y=f(Mi,Li,s,ur,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),k=o==="cells"?R():null,$=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];k&&$.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let E=p(Bi,ki(!!k),$);x={field:y,fbo:_,texture:T,opacity:C,composite:E,cells:k}}else e.deleteFramebuffer(_),e.deleteTexture(T),e.deleteTexture(C)}return{buffers:a,programs:h,unchecked:!0,membrane:x,line:g,arrow:D,node:b,label:S,atlas:B,images:M}}function ll(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let l of a.shaders)e.deleteShader(l)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function cl(e,t,r,o,a){let l=Math.max(1,Math.round(t*o)),s=Math.max(1,Math.round(r*o)),c=Math.min(o,Dc),d=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=l,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let p=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!p)return null;let u=p,f=u.getExtension("KHR_parallel_shader_compile"),g=il(u,d,h,a),D=null,b=0,S=[],B=[],M=!1;function L(){!g||!D||(u.bindTexture(u.TEXTURE_2D,g.atlas),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,D),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.generateMipmap(u.TEXTURE_2D),R(u.TEXTURE_2D))}function R(E){u.texParameteri(E,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(E,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(E,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(E,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE)}let x=1;function T(){let E=g;if(!E||b===0||S.length===0)return;B.length!==S.length&&(u.deleteTexture(E.images),E.images=u.createTexture(),u.bindTexture(u.TEXTURE_2D_ARRAY,E.images),x=Math.floor(Math.log2(b))+1,u.texStorage3D(u.TEXTURE_2D_ARRAY,x,u.RGBA8,b,b,S.length),R(u.TEXTURE_2D_ARRAY),B=S.map(()=>null)),u.bindTexture(u.TEXTURE_2D_ARRAY,E.images),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let P=!1;S.forEach((q,oe)=>{!q||q===B[oe]||(u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,oe,b,b,1,u.RGBA,u.UNSIGNED_BYTE,q),B[oe]=q,P=!0)}),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),P&&u.generateMipmap(u.TEXTURE_2D_ARRAY)}function C(E){E.preventDefault(),g=null}function _(){if(!M)try{g=il(u,d,h,a),B=[],L(),T(),$.onRestored?.()}catch(E){console.error("[Graph] Could not restore WebGL:",E)}}e.addEventListener("webglcontextlost",C),e.addEventListener("webglcontextrestored",_);function F(E,P){u.bindBuffer(u.ARRAY_BUFFER,E.instances),u.bufferData(u.ARRAY_BUFFER,P.view(),u.DYNAMIC_DRAW)}function y(E){u.useProgram(E.program),u.uniform2f(E.u.u_size??null,t,r)}function k(E,P,q){if(!E.every(Number.isFinite))return[0,0,P,q];let oe=P/t,ve=q/r,Le=Math.max(0,Math.floor(E[0]*oe)-1),Je=Math.min(P,Math.ceil(E[2]*oe)+1),Ct=Math.max(0,Math.floor(E[1]*ve)-1),Ot=Math.min(q,Math.ceil(E[3]*ve)+1);return Je<=Le||Ot<=Ct?null:[Le,q-Ot,Je-Le,Ot-Ct]}let $={get organicSupported(){return!!g?.membrane},maxTextureSize:Math.min(4096,u.getParameter(u.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,u.getParameter(u.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(E){D=E,L()},setImages(E,P){E!==b&&(B=[]),b=E,S=P.slice(),T()},ready(){if(M||!g||u.isContextLost()||!g.unchecked)return!0;if(!xc(u,f,g.programs))return!1;g.unchecked=!1;try{yc(u,g.programs)}catch(E){throw ll(u,g),g=null,E}return!0},render(E){if(M||!g||u.isContextLost()||!$.ready())return;let P=g,q=1/o;u.viewport(0,0,l,s),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND);let oe=E.membrane,ve=Math.max(oe?.blend??0,.001);function Le(Q,De,ne){let et=Math.max(1,Math.ceil(ne.count/At)),ie=Q.data[De];(!ie||ie.rows<et)&&(ie&&u.deleteTexture(ie.texture),ie={texture:u.createTexture(),rows:Math.max(et,2*(ie?.rows??0))},Q.data[De]=ie,u.bindTexture(u.TEXTURE_2D,ie.texture),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,At,ie.rows,0,u.RGBA,u.FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST)),u.bindTexture(u.TEXTURE_2D,ie.texture);let _e=Math.floor(ne.count/At),Pe=ne.count-_e*At;if(_e>0&&u.texSubImage2D(u.TEXTURE_2D,0,0,0,At,_e,u.RGBA,u.FLOAT,ne.data,0),Pe>0){let Xe=_e*At*ro;u.texSubImage2D(u.TEXTURE_2D,0,0,_e,Pe,1,u.RGBA,u.FLOAT,ne.data,Xe)}return ie.texture}function Je(Q,De,ne){let et=Le(Q,ne,De.cells),ie=Q.pass;u.disable(u.BLEND),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),y(ie),u.uniform1i(ie.u.u_cells??null,2),u.uniform1i(ie.u.u_first??null,3),u.uniform1f(ie.u.u_reach??null,so),u.uniform1f(ie.u.u_depthScale??null,.5/(t+r)**2),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,et),u.bindVertexArray(ie.vao);for(let _e of[0,1])u.bindFramebuffer(u.FRAMEBUFFER,Q.fbos[_e]),u.clearBufferuiv(u.COLOR,0,_c),u.clearBufferfv(u.DEPTH,0,Fc),De.cells.count!==0&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,Q.ids[_e===0?1:0]),u.uniform1f(ie.u.u_skipFirst??null,_e),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,De.cells.count));return u.disable(u.DEPTH_TEST),u.enable(u.BLEND),et}function Ct(Q,De,ne){if(!oe)return;let et=7*ve+2,ie=Qi(De.field,et,oe.edgeWidth),_e=ie&&k(ie,l,s),Pe=ie&&k(ie,d,h);if(!_e||!Pe)return;u.enable(u.SCISSOR_TEST),u.viewport(0,0,d,h),u.scissor(Pe[0],Pe[1],Pe[2],Pe[3]),u.bindFramebuffer(u.FRAMEBUFFER,Q.fbo),u.clear(u.COLOR_BUFFER_BIT);let Xe=Q.field;F(Xe,De.field),y(Xe),u.uniform1f(Xe.u.u_pad??null,et),u.uniform1f(Xe.u.u_blend??null,ve),u.uniform1f(Xe.u.u_edge??null,oe.edgeWidth),u.blendFunc(u.ONE,u.ONE),u.bindVertexArray(Xe.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,De.field.count);let st=Q.cells,Sn=st?Je(st,De,ne):null;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,l,s),u.scissor(_e[0],_e[1],_e[2],_e[3]),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);let be=Q.composite;u.useProgram(be.program),u.uniform2f(be.u.u_canvas??null,l,s),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,Q.texture),u.uniform1i(be.u.u_field??null,0),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,Q.opacity),u.uniform1i(be.u.u_opacity??null,1),u.uniform1f(be.u.u_blend??null,ve),u.uniform1f(be.u.u_dpr??null,o),u.uniform1f(be.u.u_glow??null,De.glow),st&&Sn&&(u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,Sn),u.uniform1i(be.u.u_cells??null,2),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,st.ids[0]),u.uniform1i(be.u.u_first??null,3),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,st.ids[1]),u.uniform1i(be.u.u_second??null,4),u.uniform2f(be.u.u_size??null,t,r),u.uniform1f(be.u.u_wall??null,oe.edgeWidth),u.uniform4f(be.u.u_wallTint??null,...oe.wall),u.uniform1f(be.u.u_reach??null,so)),u.bindVertexArray(be.vao),u.drawArrays(u.TRIANGLES,0,3),u.disable(u.SCISSOR_TEST)}function Ot(Q,De){if(Q.field.count>0&&P.membrane&&Ct(P.membrane,Q,De),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),Q.lines.count>0){let ne=P.line;F(ne,Q.lines),y(ne),u.uniform1f(ne.u.u_halfWidth??null,E.lineHalfWidth),u.uniform1f(ne.u.u_aa??null,q),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Q.lines.count)}if(Q.arrows.count>0){let ne=P.arrow;F(ne,Q.arrows),y(ne),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLES,0,6,Q.arrows.count)}if(Q.nodes.count>0){let ne=P.node;F(ne,Q.nodes),y(ne),u.uniform1f(ne.u.u_aa??null,q),u.activeTexture(u.TEXTURE0+ol),u.bindTexture(u.TEXTURE_2D_ARRAY,P.images),u.uniform1i(ne.u.u_images??null,ol),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Q.nodes.count)}}if(E.layers.forEach(Ot),E.labels.count>0&&D){let Q=P.label;F(Q,E.labels),y(Q),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,P.atlas),u.uniform1i(Q.u.u_atlas??null,0);let De=E.labelColor;u.uniform3f(Q.u.u_color??null,De[0],De[1],De[2]);let ne=E.labelClip;u.uniform4f(Q.u.u_clip??null,ne[0],ne[1],ne[2],Ti(ne[2])),u.bindVertexArray(Q.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,E.labels.count)}u.bindVertexArray(null),u.disable(u.BLEND)},destroy(){M||(M=!0,e.removeEventListener("webglcontextlost",C),e.removeEventListener("webglcontextrestored",_),g&&!u.isContextLost()&&ll(u,g),g=null,u.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return $}var fl="static/graphExternalLinks",dl="static/graphConfig",ml="static/graphLinkImages";function hl(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=.3,l=1.8,s=1,c=.5,d=.5,h=.12,p=.02,u=1e3/60,f=1.5,g=.1,D=.05,b=4,S=.05,B=.8,M=.3;function L(F,y){return typeof F=="number"&&isFinite(F)?F:y}function R(F){var y=Array.isArray(F)?F[0]:F,k=Array.isArray(F)?F[1]:F;return y>0&&k>0?[y/2,k/2]:null}function x(){var F=$a(),y=$u();return y&&F.startsWith(y.replace(/^\\//,""))&&(F=F.slice(y.replace(/^\\//,"").length),F.startsWith("/")&&(F=F.slice(1))),F}function T(F){var y=document.querySelector(\'script[src="\'+F+\'"]\');return y?Promise.resolve():new Promise(function(k,$){var E=document.createElement("script");E.src=F,E.crossOrigin="anonymous",E.onload=k,E.onerror=$,document.head.appendChild(E)})}function C(F,y){F.textContent=y,F.style.display="flex",F.style.alignItems="center",F.style.justifyContent="center",F.style.color="var(--gray)",F.style.fontSize="0.9rem"}T("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){_()}).catch(function(F){console.error("[Graph] Failed to load libraries:",F);for(var y=document.querySelectorAll(".graph-container"),k=0;k<y.length;k++)C(y[k],"Graph could not load. Check your network connection.")});function _(){var F=window.d3;if(!F){console.error("[Graph] Libraries not loaded");return}var y="graph-visited",k="graph-hide-tags",$=!1;try{$=localStorage.getItem(k)==="true"}catch{}function E(I){$=I;try{localStorage.setItem(k,I?"true":"false")}catch{}}function P(){go(),Rn()&&Jr()}var q=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',oe=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\';function ve(I,ue,K,z,je){var de=document.createElement("button");return de.type="button",de.className=ue,de.innerHTML=K,de.setAttribute("data-tooltip",z),de.setAttribute("aria-label",z),de.addEventListener("click",je),I.appendChild(de),de}function Le(I,ue){var K=ve(I,"graph-tags-toggle",q,ue?"Show tags":"Hide tags",function(){E(!$),P()});K.setAttribute("aria-pressed",ue?"true":"false"),K.setAttribute("aria-label","Hide tags")}var Je=new Map;function Ct(I,ue){return Je.has(I)||Je.set(I,fetch(Xr(I+".json")).then(function(K){return K.ok?K.json():{}}).catch(function(K){return console.warn("[Graph] Could not load "+ue+":",K),{}})),Je.get(I)}function Ot(I){return/^https?:\\/\\//i.test(I)?I:Xr(I)}function Q(){return new Set(JSON.parse(localStorage.getItem(y)||"[]"))}function De(I){var ue=Q();ue.add(I),localStorage.setItem(y,JSON.stringify(Array.from(ue)))}function ne(I,ue){if(!I)return ue;var K=document.createElement("div");K.style.color=I,K.style.position="absolute",K.style.visibility="hidden",document.body.appendChild(K);var z=getComputedStyle(K).color;return K.remove(),z||ue}function et(I){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(I).catch(function(){}),new Promise(function(ue){setTimeout(ue,1500)})])}async function ie(I,ue,K,z){var je=!!z;z=z||{};var de=Pt(ue);de===""&&(de="index");var eu=Q();Ka(I);function ct(){return K!==void 0&&K!==Xe}if(ct())return function(){};var ge=JSON.parse(I.dataset.cfg||"{}");if(z.baseConfig==="global"||z.baseConfig==="local"){var vl=await Ct(dl,"the graph settings");if(ct())return function(){};var tu=vl[z.baseConfig==="local"?"localGraph":"globalGraph"];tu&&typeof tu=="object"?ge=hl(tu,ge):console.warn("[Graph] No graph settings to start from; using the defaults.")}var ft=ge.display||{},gl=ge.forces||{},Dl=ge.drag,Tn=ge.hover!==!1,Do=ge.tapAction==="select",_o=L(ge.scale,1),_l=L(ge.fontSize,.6),Fl=!!ge.focusOnHover,Fo=ge.zoom===!0,sr=Fo&&(!je||z.zoom===!0),bo=j(L(ge.maxZoomOut,25),1,100)/100,xo=j(L(ge.maxZoomIn,400),100,1e4)/100,yo=!je&&ge.homeButton===!0,bl=!je&&ge.focusCurrent===!0;function se(n,i=-1/0,m=1/0){return j(L(ft[n],Kr[n]),i,m)}function Eo(n){return typeof ft[n]=="boolean"?ft[n]:Kr[n]}function dt(n){return L(gl[n],si[n])}var Mn={organic:Eo("organic"),organicStyle:ft.organicStyle==="goo"||ft.organicStyle==="cells"?ft.organicStyle:Kr.organicStyle,cellSize:se("cellSize",0,60),organicBlend:se("organicBlend",.05,10),organicGlow:se("organicGlow",0,1),linkThickness:se("linkThickness",0),arrows:Eo("arrows"),textFadeThreshold:se("textFadeThreshold"),focusOnHover:Fl},xl=getComputedStyle(document.documentElement),Ao=xl.getPropertyValue("--bodyFont").trim()||"sans-serif",nu=_l*15,yl=et(nu+"px "+Ao),El=ge.showExternalLinks!==!1?Ct(fl,"external links"):Promise.resolve({}),Al=ge.showLinkImages!==!1?Ct(ml,"link images"):Promise.resolve({}),ru;try{var Co=await fetchData;ru=new Map;for(var So in Co)ru.set(Pt(So),Co[So])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var uu=!je&&!!ge.showTags&&ge.tagToggle!==!1,wo=uu&&$,Cl=await El||{},Sl=await Al||{};if(ct())return function(){};for(var me=pi({data:ru,externalLinks:Cl,slug:de,depth:ge.depth,showTags:!!ge.showTags,hideTags:wo,removeTags:ge.removeTags||[],nodeSize:se("nodeSize",0),linkImages:Sl,imageSize:se("imageSize",.5,5)}),Ve=new Map,cr=0;cr<me.nodes.length;cr++)Ve.set(me.nodes[cr].id,me.nodes[cr]);var Ne=null;if(Array.isArray(z.initial)&&(Ne=new Set(z.initial.filter(function(n){return Ve.has(n)}))),z.positions)for(var Ro in z.positions){var ou=Ve.get(Ro),Ln=z.positions[Ro];ou&&Ln&&isFinite(Ln[0])&&isFinite(Ln[1])&&(ou.x=Ln[0],ou.y=Ln[1])}function mt(n){return Ne===null||Ne.has(n)}function wl(){return Ne===null?me:{nodes:me.nodes.filter(function(n){return Ne.has(n.id)}),links:me.links.filter(function(n){return Ne.has(n.source.id)&&Ne.has(n.target.id)}),linkKeys:me.linkKeys}}var To=Math.max(0,dt("linkDistance")),Ut=er(z.spacing),ht=To*Ut,fr={centreStrength:qu(dt("centreForce")),chargeStrength:ci(dt("repelForce")),linkStrength:qu(dt("linkForce")),linkDistance:ht,lengthScale:Ut};if(await yl,ct())return function(){};var pt={};function Mo(){var n=getComputedStyle(document.documentElement);function i(m,v){return qa(ne(n.getPropertyValue(m).trim(),v))}pt.secondary=i("--secondary","#c792ea"),pt.tertiary=i("--tertiary","#82aaff"),pt.gray=i("--gray","#6c6c6c"),pt.lightgray=i("--lightgray","#d4d4d4"),pt.dark=i("--dark","#1a1a1a"),pt.light=i("--light","#f5f5f5")}Mo();var Z=I.offsetWidth,J=I.offsetHeight||250,au=Math.min(window.devicePixelRatio||1,sl),re=document.createElement("canvas");re.style.display="block",re.style.touchAction="none",I.appendChild(re);var $e=null;try{$e=cl(re,Z,J,au,Mn.organic?Mn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!$e)return re.remove(),C(I,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Mn.organic=Mn.organic&&$e.organicSupported;var iu=null;if(yo||uu){var un=document.createElement("div");un.className="graph-controls",I.appendChild(un),yo&&(iu=ve(un,"graph-home",oe,"Go to the current page",Nu)),uu&&Le(un,wo)}var ae=ft.lens==="focus"||ft.lens==="scroll"?ft.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",lu=Tn&&ae==="focus",su=se("lensMagnification",1,16),Ge=su,cu=se("lensReach",0),fu=se("lensPull",0,.9),Lo=cu>0?1-fu:1,Bo=se("lensTransition",0),Wt=se("lensSpread",0,200),ko=se("nodeSpacing",0,1e3),Io=se("lensEdgePan",0,1e3),Rl=se("hoverLinkSlack",0),Po=se("hoverShift",0,4),No=se("hoverEdgeBias",0,8),Tl=se("hoverFade",0),Go=se("hoverDelay",0),Ml=se("scrollSpeed",.1,10),Ll=Math.max(0,dt("hoverRestHold")),Bl=Math.max(0,dt("hoverFocusHold")),dr=Math.max(0,dt("hoverSettleFade")),du=Math.max(0,dt("stopAfter"))*1e3,Oo=j(dt("stopEnergy"),0,100)/100,Uo=se("lensLinkPull",0,.9),kl=se("lensLinkPullRadius",0),Il=Math.min(.9,Uo*l),Bn=se("lensInset",0,Math.min(Z,J)/3),on={hideScale:se("lensHideScale",0,1),labelRadius:se("lensLabelRadius",0)},Pl=1-se("lensSmoothing",0,.95),mu=rr(Ge,s),Nl=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Ht=!1,mr=0,Wo=li(me.nodes.map(function(n){return n.text}),nu,Ao,au,$e.maxTextureSize,fo(Ge*nn(2)),se("labelWidth",0)*nu);$e.setLabelAtlas(Wo.canvas);function hu(n){var i=pt[n.tint];n.stroke=i,n.fill=n.hollow||n.imageLayer!=null?pt.light:i}for(var hr=[],tt=new Map,pr=0;pr<me.nodes.length;pr++){var vt=me.nodes[pr],Ho=vt.tag||vt.external,pu={sim:vt,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:vt.external?lo:qi,tint:vt.id===de||vt.external?"secondary":eu.has(vt.id)||vt.tag?"tertiary":"gray",hollow:Ho,fill:null,stroke:null,strokeFactor:Ho?.25:0,label:Wo.rects[pr],active:!1,highlight:0,labelPin:0,reveal:1};hu(pu),hr.push(pu),tt.set(vt.id,pu)}for(var an=hr.filter(function(n){return!!n.sim.image}).slice(0,$e.maxImageLayers),vu=0,gu=0;gu<an.length;gu++)vu=Math.max(vu,an[gu].sim.radius);var zo=ui(vu*Ge*nn(2),au,an.length),Du=an.map(function(){return null}),vr=!1;an.forEach(function(n,i){ai(Ot(n.sim.image)).then(function(m){if(!(Yn||!m)){var v=oi(m,zo,{shape:n.shape===lo?"diamond":"disc",ring:h});v&&(Du[i]=v,vr=!0,Zt())}})});function Gl(){$e.setImages(zo,Du),an.forEach(function(n,i){Du[i]&&(n.imageLayer=i,n.strokeFactor=h,hu(n))})}for(var gr=0,_u=0;_u<me.nodes.length;_u++)gr=Math.max(gr,me.nodes[_u].radius);var Ol=me.links.map(function(n){var i=me.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:tt.get(n.source.id),target:tt.get(n.target.id),drawLine:!(i&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),ln,Fe,Re,Ke;function Xo(){ln=wl(),Fe=ln.nodes,Re=hr.filter(function(n){return mt(n.sim.id)}),Ke=Ol.filter(function(n){return mt(n.source.sim.id)&&mt(n.target.sim.id)})}var te,Yo,sn,Dr,_r;function jo(){te=Qu(F,ln,fr),te.stop(),Yo=te.force("link"),sn=ln.links.map(function(){return ht}),Dr=sn.slice(),_r=!0,kt=null,Xn=!0}Xo(),jo();var X={mode:ae,width:Z,height:J,margin:Bn,cx:Z/2,cy:J/2,magnification:ae==="focus"?1:Ge,mix:ae==="focus"?{magnification:Ge,amount:0}:null},kn=[Z/2,J/2],wt=1,nt=null,cn=ae==="focus"?0:1,fn=cn,In=new Map,Rt=!0,Oe=!0,U={k:1,x:Z/2,y:J/2},dn=!0,Ee=null,he=[0,0],Ce=null,rt=null,Fr=!1,zt=1,Xt=1,Be=null,Yt=1,Se=null,ut=null;function mn(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=0;i<Fe.length;i++){var m=Fe[i];m.x<n.minX&&(n.minX=m.x),m.x>n.maxX&&(n.maxX=m.x),m.y<n.minY&&(n.minY=m.y),m.y>n.maxY&&(n.maxY=m.y)}return n}function Pn(){var n=mn();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Ul(n){return Math.min(gr*nn(n),Math.min(Z,J)/8)}function Vo(n,i){var m=2*(Bn+Math.min(i,Math.min(Z,J)/8)),v=Math.max(Z-m,1)/Math.max(n.maxX-n.minX,1),A=Math.max(J-m,1)/Math.max(n.maxY-n.minY,1);return j(Math.min(v,A,1)*_o,e,t)}function Wl(n){if(!(ko>0)||Fe.length<2)return 0;var i=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),m=Math.min(ko/Math.sqrt(i/Fe.length),1)*_o;return j(m,e,t)}function Fu(n,i){return Math.max(n/2-Bn-Ul(i),1)/i}function br(n,i,m,v,A,w){var N=Fu(v,A);return m-i<=2*N?w?j(n,m-N,i+N):(i+m)/2:j(n,i+N,m-N)}function $o(n,i,m){return rt?[br(rt[0],n.minX,n.maxX,Z,i,m),br(rt[1],n.minY,n.maxY,J,i,m)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function Nn(){return[(Z/2-U.x)/U.k,(J/2-U.y)/U.k]}var Ko=!!z.stableFit;function Hl(n){var i=Math.max(Z/2-Bn,1),m=Math.max(J/2-Bn,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-i),minY:Math.min(isFinite(n.minY)?n.minY:0,-m),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,i),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,m)}}function bu(n){var i=n||mn();if(Ko&&(i=Hl(i)),!isFinite(i.minX))return Fr=!1,{k:zt,base:1,x:Z/2,y:J/2};var m=Vo(i,0);m=Vo(i,gr*nn(m));var v=m;m=Math.max(m,Wl(i));var A=xu(m);Fr=A>v*(1+1e-6);var w=ae==="scroll"&&Ee?Ee:$o(i,A);return{k:A,base:m,x:Z/2-A*w[0],y:J/2-A*w[1]}}function xu(n){return j(n*zt,e,t)}function zl(n){if(zt===Xt)return Se||(Be=null),!1;var i=dn?1:jr(M,n),m=Math.exp(fe(Math.log(zt),Math.log(Xt),i));return Math.abs(m/Xt-1)<.001&&(m=Xt),zt=m,!0}function qo(n){var i=nr(X,Be.screen[0],Be.screen[1]);return[Be.world[0]+(Z/2-i[0])/n,Be.world[1]+(J/2-i[1])/n]}function Qo(n,i){if(Xt=j(n,bo,xo),Be=null,i){var m=gt(i[0],i[1]);isFinite(m[0])&&isFinite(m[1])&&(Be={screen:i,world:m})}Be&&(ut=null,Ce=null),le()}function Zo(n,i,m){return n<m?-we(0,1,(m-n)/m):n>i-m?we(0,1,(n-(i-m))/m):0}function Xl(n,i){if(Fr)return!0;if(!n||!(U.k>0)||!isFinite(i.minX))return!1;var m=Nn(),v=Fu(Z,U.k),A=Fu(J,U.k);return i.minX<m[0]-v||i.maxX>m[0]+v||i.minY<m[1]-A||i.maxY>m[1]+A}function Yl(n,i,m){if(!(Io>0)||!Ie||!Ht||We)return!1;var v=Math.min(Io,Math.min(Z,J)/3),A=Zo(Ie[0],Z,v),w=Zo(Ie[1],J,v);if(A===0&&w===0||!Xl(i,m))return!1;var N=B*Math.min(Z,J)*n/1e3/Math.max(U.k,1e-9),O=rt||Nn(),G=[br(O[0]+A*N,m.minX,m.maxX,Z,U.k,i),br(O[1]+w*N,m.minY,m.maxY,J,U.k,i)];rt=G;var Y=Math.abs(G[0]-O[0])+Math.abs(G[1]-O[1])>1e-9;return Y&&(ut=null),Y}function Jo(){return!ut||!Bt(ut)?!1:(rt=[ut.x,ut.y],!0)}function jl(n){var i=dn?1:jr(Pl,n),m=dn?1:n/Bo,v=!1,A=.15;nt&&(nt.t=dn?1:rn(nt.t,1,n/nt.ms),Vl(fe(nt.from,nt.to,we(0,1,nt.t))),nt.t>=1&&(nt=null,Ue&&Rr()),v=!0,Oe=!0);var w=zl(n);if(w&&(v=!0,Oe=!0),dn){Jo();var N=bu();Gn(N.k,N.x,N.y),Yt=N.base,v=!0,Oe=!0}else if(ae==="scroll"){if(Ce&&!H){var O=Ee||Pn(),G=yu(Ce.at()),Y=fe(O[0],G[0],i),ee=fe(O[1],G[1],i);Ee=[Y,ee],Ce.reached||(Oe=!0),Math.hypot(G[0]-Y,G[1]-ee)*U.k*Ge<.5&&(Ee=Ce.release?null:G,Ce.hold?Ce.reached=!0:Ce=null)}var W=Ue||it()?Yt:fe(Yt,bu().base,A);Yt=W;var V=xu(W);Be&&(Ee=yu(qo(V)));var Ae=Ee||Pn();Gn(V,Z/2-V*Ae[0],J/2-V*Ae[1])&&(v=!0)}else{var xe=ce||it()&&!We,ye=mn(),Te=Yl(n,xe,ye);Te&&(Oe=!0);var Me=Jo(),xt=bu(ye),_n=xe?Yt:fe(Yt,xt.base,A);Yt=_n;var Qe=xu(_n);if(Be&&(rt=qo(Qe)),!xe||Te||w||Be||Me)if(rt){var Ze=$o(ye,Qe,xe),jn=Z/2-Qe*Ze[0],He=J/2-Qe*Ze[1],Vn=xe&&!Me||Te||Be;(Vn?Gn(Qe,jn,He):Gn(Qe,fe(U.x,jn,A),fe(U.y,He,A)))&&(v=!0)}else Gn(Qe,fe(U.x,xt.x,A),fe(U.y,xt.y,A))&&(v=!0)}if(ae==="focus"){var Jt=xi(X,kn[0],kn[1]),lt=ce?1:i,$n=fe(X.cx,Jt[0],lt),Kn=fe(X.cy,Jt[1],lt),en=fe(X.magnification,wt,i);(Math.abs(en-wt)<.001||cn>=1)&&(en=wt);var Fn=rn(cn,fn,m);(Math.abs($n-X.cx)>.01||Math.abs(Kn-X.cy)>.01||Fn!==cn||en!==X.magnification)&&(v=!0,Oe=!0),X.cx=$n,X.cy=Kn,cn=Fn,X.magnification=en,X.mix.amount=we(0,1,cn)}else if(!H&&(he[0]!==0||he[1]!==0)){ea(he[0]*n,he[1]*n);var qn=Math.pow(.94,n/16);he[0]*=qn,he[1]*=qn,Math.hypot(he[0],he[1])<.01&&(he=[0,0]),v=!0}var Pr=!Nl||Ht||H?1:0,Qn=rn(mr,Pr,m);return Qn!==mr&&(v=!0),mr=Qn,dn=!1,v}function Vl(n){Ge=n,mu=rr(n,s),X.mix?X.mix.magnification=n:X.magnification=n}function Gn(n,i,m){var v=Math.abs(n-U.k)>U.k*1e-4||Math.abs(i-U.x)>.01||Math.abs(m-U.y)>.01;return U={k:n,x:i,y:m},v}function yu(n){var i=mn();return isFinite(i.minX)?[j(n[0],i.minX,i.maxX),j(n[1],i.minY,i.maxY)]:n}function ea(n,i){Ee||(Ee=Pn());var m=Ml/(U.k*Ge),v=[Ee[0]-n*m,Ee[1]-i*m];Ee=yu(v),Oe=!0,Ee[0]!==v[0]&&(he[0]=0),Ee[1]!==v[1]&&(he[1]=0)}function gt(n,i){var m=nr(X,n,i);return[(m[0]-U.x)/U.k,(m[1]-U.y)/U.k]}var ke=null,On=[],ot=!0,H=null,ce=null,xr=!1,Tt=!1,Dt=null,_t=new Set,Ue=null,Ie=null,at=null,yr=0,Eu=!1,Un=null,ta=0,hn=0,jt=null;$e.onRestored=le;function pn(){return ke!==null&&tt.get(ke)||null}function it(){return Tt&&!Lr?null:pn()}var Au=null,Er=new Set;function Cu(){var n=it();n!==Au&&(at=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,Rr(),Wn(),Vt(.2),le())}function na(){Tt&&(Tt=!1,ut=null,Cu())}function Vt(n){te.alpha()<n&&(te.alpha(n),wu())}var Su=performance.now(),Ar=[0,0],Cr=[1/0,1/0];function wu(){Su=performance.now(),Ar=[0,0],Cr=[1/0,1/0]}function ra(n,i){var m=Math.min(dr,du),v=du>0?tr(i-Su,du-m,m):1;return Math.min(v,tr(i-Cr[n],0,dr))}function $l(n){if(Oo>0){for(var i=!!(it()||ce),m=i?_t:null,v=[0,0],A=0;A<Fe.length;A++){var w=Fe[A],N=(w.vx||0)*(w.vx||0)+(w.vy||0)*(w.vy||0);isFinite(N)&&(v[m&&m.has(w.id)?0:1]+=N)}for(var O=0;O<2;O++)v[O]>Ar[O]?Ar[O]=v[O]:Cr[O]===1/0&&v[O]<Oo*Ar[O]&&(Cr[O]=n)}}function Wn(){var n=it();n!==Au&&Er.clear(),Au=n;var i=ce||(n?n.sim:null);Dt&&Dt!==i&&(Dt.fx=null,Dt.fy=null),i&&i!==Dt&&(i.fx=i.x,i.fy=i.y),Dt=i,te.isolate(n||ce?_t:new Set,!ce),te.focusCentre(n||ce?at:null),te.alphaTarget(ce?.3:n?.18:0),wu(),Xn=!0}function Ru(){Un=null,hn&&(clearTimeout(hn),hn=0);var n=jt;jt=null,n&&n!==Dt&&n!==ce&&n!==bt&&(n.fx=null,n.fy=null)}function Tu(n){if(n===null||_t.has(n)||Go<=0){var i=Un!==null;Ye(n),i&&(re.style.cursor=$t(pn()));return}var m=performance.now();if(n!==Un){Ru(),Un=n,ta=m;var v=tt.get(n)||null;re.style.cursor=$t(v),v&&v.sim.fx==null&&(jt=v.sim,jt.fx=jt.x,jt.fy=jt.y)}var A=ta+Go-m;if(A<=0){Ye(n);return}hn||(hn=setTimeout(function(){hn=0,le()},A))}function Ye(n){if(Ru(),n!==ke){ke=n,_t=mo(Re,Ke,n);var i=pn();at=i&&isFinite(i.sim.x)&&isFinite(i.sim.y)?[i.sim.x,i.sim.y]:null,ae==="scroll"&&n!==null&&!Ee&&(Ee=Pn()),Rr(),Wn(),Vt(.2),ae==="focus"&&(re.style.cursor=$t(pn())),le(),typeof z.onHover=="function"&&On.push(n)}}function Kl(n,i){var m=Z/2,v=J/2,A=to(i[0]-n[0],(n[0]+i[0])/2-m,m,No),w=to(i[1]-n[1],(n[1]+i[1])/2-v,v,No);if(!(A===0&&w===0)){var N=gt(n[0],n[1]),O=gt(n[0]+A,n[1]+w),G=(N[0]-O[0])*Po,Y=(N[1]-O[1])*Po;if(!(!isFinite(G)||!isFinite(Y)||G===0&&Y===0)){for(var ee=0;ee<Re.length;ee++)if(Re[ee].active){var W=Re[ee].sim;W.x+=G,W.y+=Y,W.fx!=null&&(W.fx+=G),W.fy!=null&&(W.fy+=Y)}at&&(at=[at[0]+G,at[1]+Y],te.focusCentre(at)),Rt=!0,Oe=!0,le()}}}function ua(n){return!(typeof z.canOpen=="function"&&!z.canOpen(n))}function $t(n){return n&&ua(n.sim.id)?"pointer":""}function oa(n){ua(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Xr(n.id))}function vn(n){var i=re.getBoundingClientRect();return[n.clientX-i.left,n.clientY-i.top]}function gn(n){return po(Re,n[0],n[1],pn())}function Mu(n){var i=nl(Re,Ke,n[0],n[1],pn(),Rl);return i?i.sim.id:null}function ql(){return Mu([X.cx,X.cy])}function aa(n){return ke!==null&&!(n&&_t.has(n.sim.id))}function ia(n){if(re.setPointerCapture)try{re.setPointerCapture(n)}catch{}}function la(n){if(H&&n.pointerId!==H.id){n.pointerType==="touch"&&Ql(n);return}if(!(H||n.pointerType==="mouse"&&n.button!==0)){Zt();var i=vn(n);Ie=i,n.pointerType!=="touch"&&(Ht=!0);var m=gn(i),v=ae==="focus"&&n.pointerType!=="touch"&&aa(m);na(),H={id:n.pointerId,start:i,last:i,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ae==="scroll"&&Math.hypot(he[0],he[1])>p,clearsOnly:v},he=[0,0],ia(n.pointerId),ae==="focus"?(kn=i,We||(fn=1,wt=Lo),v?Ye(null):(m&&Dl&&n.pointerType==="mouse"&&(ce=m.sim,Wn(),Vt(.3)),(Tn||ce)&&Ye(m?m.sim.id:null))):(Ce=null,Tn&&!Do&&(xr=!0),le())}}function sa(n){if(fa(n)){Zl(n);return}Zt();var i=vn(n),m=Ie;if(Ie=i,!H||n.pointerId!==H.id){if(n.pointerType==="touch")return;Ht||le(),Ht=!0;var v=!1;if(Tt&&ae==="focus"){var A=gn(i);if(!A||!_t.has(A.sim.id)){re.style.cursor=$t(A);return}na(),v=!0,lu||Ye(null)}if(!lu){re.style.cursor=$t(gn(i));return}var w=ke;Tu(Mu(i)),m&&!v&&ke!==null&&ke===w&&Kl(m,i);return}var N=i[0]-H.last[0],O=i[1]-H.last[1],G=Math.max(n.timeStamp-H.lastTime,1);H.last=i,H.lastTime=n.timeStamp,Math.hypot(i[0]-H.start[0],i[1]-H.start[1])>6&&(H.moved=!0),ae==="focus"?kn=i:H.moved&&(ea(N,O),he=[.7*he[0]+.3*N/G,.7*he[1]+.3*O/G]),le()}function Sr(n){if(fa(n)){Jl(n);return}if(!(!H||n.pointerId!==H.id)){Zt();var i=vn(n),m=!H.moved&&!H.stopsFling&&!H.clearsOnly&&n.timeStamp-H.startTime<500;if(n.timeStamp-H.lastTime>80&&(he=[0,0]),ce&&(ce=null,Wn()),H=null,ae==="focus"&&n.pointerType!=="mouse"&&(fn=0,wt=1),n.type==="pointerup"&&m){var v=gn(i);if(ae==="scroll"&&Do){if(v&&v.sim.id===ke)oa(v.sim);else if(aa(v))Ye(null);else if(v){Ye(v.sim.id);var A=v.sim;Ce={at:function(){return[A.x,A.y]},hold:!0}}else{Ye(null);var w=gt(i[0],i[1]);isFinite(w[0])&&isFinite(w[1])&&(Ce={at:function(){return w}})}Ce&&(he=[0,0])}else v&&oa(v.sim)}if(ae!=="scroll"&&(n.pointerType==="touch"||!Tn)&&Ye(null),!lu&&n.pointerType!=="touch"){var N=$t(gn(i));N&&(re.style.cursor=N)}le()}}function Ql(n){if(!(!sr||Se||ce)){var i=vn(n),m=ca(H.last,i),v=gt(m[0],m[1]);!isFinite(v[0])||!isFinite(v[1])||(Zt(),Se={id:n.pointerId,at:i,d0:Math.max(da(i),1),z0:zt,world:v},H.moved=!0,he=[0,0],Ce=null,ut=null,ia(n.pointerId),ma())}}function ca(n,i){return[(n[0]+i[0])/2,(n[1]+i[1])/2]}function fa(n){return!!Se&&(n.pointerId===H.id||n.pointerId===Se.id)}function da(n){return Math.hypot(n[0]-H.last[0],n[1]-H.last[1])}function Zl(n){var i=vn(n);n.pointerId===Se.id?Se.at=i:(H.last=i,H.lastTime=n.timeStamp),ma()}function ma(){var n=da(Se.at);zt=Xt=j(Se.z0*n/Se.d0,bo,xo),Be={screen:ca(H.last,Se.at),world:Se.world},Oe=!0,le()}function Jl(n){n.pointerId===H.id&&(H.id=Se.id,H.start=H.last=Se.at,H.startTime=H.lastTime=n.timeStamp),Se=null,Be=null,he=[0,0],le()}function wr(n){n.preventDefault();var i=n.deltaMode===1?.05:n.deltaMode?1:.002,m=-n.deltaY*i*(n.ctrlKey?10:1);!isFinite(m)||m===0||Qo(Xt*Math.pow(2,m),vn(n))}function ha(n){H||n.pointerType==="touch"||(Ie=null,Ht=!1,le(),ae==="scroll"?re.style.cursor="":Tt||Tu(null))}function pa(n){ae!=="focus"||n.pointerType==="touch"||H&&n.pointerId===H.id||(Dn=[n.clientX,n.clientY],va=!!un&&n.target instanceof Node&&un.contains(n.target),ga())}var va=!1;function ga(){if(Dn){var n=re.getBoundingClientRect(),i=n.left,m=n.top,v=n.left+n.width,A=n.top+n.height;if(We&&We.box){var w=n.left+n.width/2,N=n.top+n.height/2;i=w-We.box[0],v=w+We.box[0],m=N-We.box[1],A=N+We.box[1]}var O=Qr(Dn[0],Dn[1],i,m,v,A),G,Y;We?(G=1-We.pull*eo(O,cu),Y=0):va?(G=1,Y=0):(G=O>0?1-fu*eo(O,cu):Lo,Y=O>0?0:1),!(Y===0&&fn===0&&G===1&&wt===1)&&(kn=[Dn[0]-n.left,Dn[1]-n.top],wt=G,fn=Y,le())}}function Da(){H||(Ht=!1,fn=0,wt=1,le())}re.addEventListener("pointerdown",la),re.addEventListener("pointermove",sa),re.addEventListener("pointerup",Sr),re.addEventListener("pointercancel",Sr),re.addEventListener("pointerleave",ha),sr&&re.addEventListener("wheel",wr,{passive:!1}),window.addEventListener("pointermove",pa,{passive:!0}),document.documentElement.addEventListener("mouseleave",Da);var _a=co(),Lu={x:X.cx,y:X.cy,radius:on.labelRadius},Kt={nodes:Re,links:Ke,hoveredId:null,options:Mn,palette:pt,bounds:{width:Z,height:J,padding:4},labelClip:Lu,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ae==="scroll"&&Wt>0};function es(){if(ae==="scroll"||Er.size===0||!it()||!(U.k>0)){te.focusBounds(null);return}var n=Si(X,mu);te.focusBounds([(n[0]-U.x)/U.k,(n[1]-U.y)/U.k,(n[2]-U.x)/U.k,(n[3]-U.y)/U.k],Er)}function Bu(n){var i=Z<=J?En(X,X.cx+n,X.cy):En(X,X.cx,X.cy+n);return{radius:Math.hypot(i.x-X.cx,i.y-X.cy),scale:i.scale}}function ku(n){var i=Z<=J?nr(X,X.cx+n,X.cy):nr(X,X.cx,X.cy+n);return Math.hypot(i[0]-X.cx,i[1]-X.cy)}function ts(n){if(ae!=="scroll"||!(Wt>0)||!n)return null;var i=[],m=0;if(_t.forEach(function(W){var V=tt.get(W);V&&W!==n.sim.id&&(i.push(V.sim),m=Math.max(m,V.sim.radius))}),i.length===0)return null;var v=nn(U.k),A=m*v,w=n.sim.radius*v*Ge,N=ku(w+.75*Wt),O=ku(w+.75*Wt+A*Bu(N).scale),G=ns(),Y=on.hideScale>0?rr(Ge,on.hideScale):.9,ee=Di(i.length,{inner:O,shown:.95*Math.max(mu,Y)*G,hidden:on.hideScale>0?rr(Ge,Ju(on.hideScale))*rs():0,spacing:Wt/Ge+2*A,fits:function(W){var V=Bu(W);return 2*Math.PI*V.radius/(Wt+2*A*V.scale)},next:function(W){var V=Bu(W);return ku(V.radius+Wt+2*A*V.scale)}});return ee.length===0?null:{hub:n.sim,slots:_i(n.sim,i,ee.map(function(W){return W.count})),radii:ee.map(function(W){return W.radius}),world:ee.map(function(W){return W.radius/U.k})}}function ns(){return Math.max(Math.min(Z,J)/2-yn(X),1)}function rs(){var n=yn(X);return Math.max(Math.hypot(Z/2-n,J/2-n),1)}function Rr(){Ue=ts(it()),Ue?te.focusRing(Ue.hub,Ue.slots,Ue.world):te.focusRing(null,null,[]),Rt=!0,Oe=!0}function us(){if(Rt){Rt=!1;var n=Oe;Oe=!1;var i=it()?Il:Uo*(X.mix?X.mix.amount:1),m=!!Ue&&U.k>0;if(!(i===0&&_r&&!m)){In.clear();var v=it();v?In.set(v.sim.id,1):i>0&&Ji(Re,X.cx,X.cy,kl,In);for(var A=0,w=0;w<ln.links.length;w++){var N=ln.links[w],O=null;m&&(N.source===Ue.hub?O=Ue.slots.get(N.target.id):N.target===Ue.hub&&(O=Ue.slots.get(N.source.id)));var G=O?Ue.world[O.ring]:vi(ht,i,In.get(N.source.id)||0,In.get(N.target.id)||0);Dr[w]=G,A=Math.max(A,Math.abs(G-sn[w]))}if(A>r*Math.max(ht,1)){var Y=sn;sn=Dr,Dr=Y,_r=i===0&&!m,Yo.distance(function(ee,W){return sn[W]}),n&&Vt(o)}}}}var Fa=Math.max(0,L(z.revealFade,600)),Tr=!1,Mt=[],Ft=new Set,qt=null,Mr=[],Lt=[],Hn=null,Iu=0,qe=null,zn=!1,We=null,Dn=null;function ba(n,i){return typeof n=="string"?n:typeof n=="function"?n(i):n&&typeof n=="object"?n[i]:null}function Bt(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function xa(){for(var n=0,i=0,m=0,v=0;v<Fe.length;v++)Bt(Fe[v])&&(n+=Fe[v].x,i+=Fe[v].y,m++);return m>0?[n/m,i/m]:null}function os(n,i,m,v,A){if(n.vx=0,n.vy=0,!Bt(n)){if(v){var w=gt(Z/2,J/2);if(isFinite(w[0])&&isFinite(w[1])){var N=Math.random()*2*Math.PI,O=1/Math.max(U.k,1e-9);n.x=w[0]+Math.cos(N)*O,n.y=w[1]+Math.sin(N)*O;return}}var G=i!=null&&mt(i)?Ve.get(i):null;if(!Bt(G)){G=null;for(var Y=0;Y<me.links.length&&!G;Y++){var ee=me.links[Y],W=ee.source===n?ee.target:ee.target===n?ee.source:null;W&&mt(W.id)&&Bt(W)&&(G=W)}}var V,Ae,xe,ye;if(G)Ae=G.x,xe=G.y,V=A&&Math.hypot(Ae-A[0],xe-A[1])>=1?Math.atan2(xe-A[1],Ae-A[0]):Math.random()*2*Math.PI,V+=(Math.random()-.5)*(Math.PI/1.5),ye=G.radius+n.radius+4;else{var Te=mn();Ae=A?A[0]:0,xe=A?A[1]:0,V=Math.random()*2*Math.PI,ye=isFinite(Te.minX)?Math.hypot(Te.maxX-Te.minX,Te.maxY-Te.minY)/2+Math.max(ht,30):Math.random()*10}if(n.x=Ae+Math.cos(V)*ye,n.y=xe+Math.sin(V)*ye,m&&G){var Me=Math.max(.6*ht,3*(G.radius+n.radius))/1.5;n.vx=Math.cos(V)*Me,n.vy=Math.sin(V)*Me}}}function ya(n){var i=te.alpha();te.stop(),Xo(),Kt.nodes=Re,Kt.links=Ea(),jo(),te.alpha(Math.max(i,n)),_t=mo(Re,Ke,ke),Rr(),Wn(),le()}function as(){if(Mt.length!==0){var n=Mt;if(Mt=[],Ne===null){for(var i=0;i<n.length;i++)n[i].resolve();return}for(var m=xa(),v=0,A=0;A<n.length;A++){var w=n[A],N=w.ids,O={nodes:[],whenSeen:w.whenSeen,pending:w.whenSeen,resolve:w.resolve};if(Lt.push(O),w.whenSeen){Mr.push({request:w,wait:O});continue}for(var G=0;G<N.length;G++){var Y=N[G],ee=Ve.get(Y);if(!(!ee||Ne.has(Y))){var W=!!w.pop;os(ee,ba(w.from,Y),W,!!w.centre,m),Ne.add(Y),Br.add(Y),Er.add(Y);var V=tt.get(Y);V.revealMs=Math.max(0,L(w.fade,Fa)),V.revealPop=W,V.highlight=0,V.reveal=V.revealMs>0?0:1,V.reveal<1&&(Tr=!0),O.nodes.push(V),v++}}}!qt&&Mr.length>0&&Aa(),v!==0&&ya(.3)}}function Ea(){return Ft.size===0?Ke:Ke.filter(function(n){return!Ft.has(n.source)&&!Ft.has(n.target)})}function Aa(){var n=Mr.shift(),i=new Map,m=[];function v(Zn){var yt={};for(var Ta in Zn)yt[Ta]=Zn[Ta];return delete yt.index,yt.vx=0,yt.vy=0,yt.fx=null,yt.fy=null,i.set(Zn.id,yt),m.push(yt),yt}for(var A=[],w=0;w<Fe.length;w++){var N=Fe[w];if(Bt(N)){var O=v(N);O.fx=N.x,O.fy=N.y,A.push([N,N.x,N.y])}}for(var G=[],Y=n.request,ee=0;ee<Y.ids.length;ee++){var W=Y.ids[ee];!Ve.has(W)||Ne.has(W)||i.has(W)||(v(Ve.get(W)),G.push(W))}for(var V=new Map,Ae=0;Ae<me.links.length;Ae++){var xe=me.links[Ae],ye=xe.source.id,Te=xe.target.id;!i.has(ye)||!i.has(Te)||(V.has(ye)||V.set(ye,[]),V.has(Te)||V.set(Te,[]),V.get(ye).push(Te),V.get(Te).push(ye))}for(var Me=xa(),xt=mn(),_n=new Set(A.map(function(Zn){return Zn[0].id})),Qe=0;Qe<G.length;Qe++){for(var Ze=i.get(G[Qe]),jn=ba(Y.from,Ze.id),He=_n.has(jn)?i.get(jn):null,Vn=V.get(Ze.id)||[],Jt=0;Jt<Vn.length&&!He;Jt++)_n.has(Vn[Jt])&&(He=i.get(Vn[Jt]));var lt;if(He){lt=Me&&Math.hypot(He.x-Me[0],He.y-Me[1])>=1?Math.atan2(He.y-Me[1],He.x-Me[0]):Math.random()*2*Math.PI,lt+=(Math.random()-.5)*(Math.PI/1.5);var $n=He.radius+Ze.radius+4;Ze.x=He.x+Math.cos(lt)*$n,Ze.y=He.y+Math.sin(lt)*$n}else{lt=Math.random()*2*Math.PI;var Kn=isFinite(xt.minX)?Math.hypot(xt.maxX-xt.minX,xt.maxY-xt.minY)/2+Math.max(ht,30):Math.random()*10;Ze.x=(Me?Me[0]:0)+Math.cos(lt)*Kn,Ze.y=(Me?Me[1]:0)+Math.sin(lt)*Kn}_n.add(Ze.id)}for(var en=[],Fn=0;Fn<me.links.length;Fn++){var qn=me.links[Fn],Pr=i.get(qn.source.id),Qn=i.get(qn.target.id);Pr&&Qn&&en.push({source:Pr,target:Qn})}var Uu=Qu(F,{nodes:m,links:en,linkKeys:me.linkKeys},fr);Uu.stop(),Uu.alpha(1),qt={sim:Uu,copyById:i,fresh:G,shown:A,job:n}}function is(){if(qt){var n=qt.sim,i=performance.now()+b;do n.tick();while(n.alpha()>=D&&performance.now()<i);n.alpha()<D&&ls()}}function ls(){var n=qt;qt=null;for(var i=0,m=0,v=0;v<n.shown.length;v++)i+=n.shown[v][0].x-n.shown[v][1],m+=n.shown[v][0].y-n.shown[v][2];n.shown.length>0&&(i/=n.shown.length,m/=n.shown.length);for(var A=n.job.request,w=n.job.wait,N=0,O=0;O<n.fresh.length;O++){var G=n.fresh[O];if(!Ne.has(G)){var Y=Ve.get(G),ee=n.copyById.get(G);Y.x=ee.x+i,Y.y=ee.y+m,Y.vx=0,Y.vy=0,Ne.add(G);var W=tt.get(G);W.revealMs=Math.max(0,L(A.fade,Fa)),W.revealPop=!!A.pop,W.highlight=0,W.reveal=0,Ft.add(W),w.nodes.push(W),N++}}w.pending=!1,N>0&&(ae==="scroll"?!Ee&&!Ce&&(Ee=Nn()):rt||(rt=Nn()),ya(S)),Mr.length>0&&Aa(),le()}function ss(){var n=!1;Ft.forEach(function(i){var m=i.screen,v=i.sim.radius*m.scale;m.x+v<0||m.y+v<0||m.x-v>Z||m.y-v>J||(Ft.delete(i),i.reveal=i.revealMs>0?0:1,i.reveal<1&&(Tr=!0),n=!0)}),n&&(Kt.links=Ea(),ot=!0)}function cs(){for(var n=[],i=0;i<Lt.length;i++){var m=Lt[i],v=!m.pending&&m.nodes.every(function(A){return A.reveal>=1||Ft.has(A)});v?m.resolve():n.push(m)}Lt=n}function fs(n){if(!Tr)return!1;for(var i=!1,m=0;m<Re.length;m++){var v=Re[m];v.reveal>=1||Ft.has(v)||(v.reveal=rn(v.reveal,1,n/v.revealMs),v.reveal<1&&(i=!0))}return Tr=i,!0}var bt=null;function Ca(){bt&&bt!==Dt&&bt!==ce&&(bt.fx=null,bt.fy=null),bt=null}function ds(n){zn=!1;var i=Hn!==null&&mt(Hn)?Ve.get(Hn):null;if(!i||!Bt(i)||!Ie||H||!(Iu>0)||i===Dt||i===ce){Ca();return}bt!==i&&Ca(),bt=i;var m=Ie[0],v=Ie[1];qe&&(m=Z/2+qe[0]*Math.tanh((m-Z/2)/qe[0]),v=J/2+qe[1]*Math.tanh((v-J/2)/qe[1]));var A=gt(m,v),w=A[0]-i.x,N=A[1]-i.y,O=Math.hypot(w,N);if(isFinite(O)&&O>=.5){var G=O*jr(.04,n),Y=Iu*n/1e3/Math.max(U.k,1e-9),ee=Math.min(O,G,Y);i.x+=w/O*ee,i.y+=N/O*ee,zn=!0}if(qe){var W=En(X,i.x*U.k+U.x,i.y*U.k+U.y),V=j(W.x,Z/2-qe[0],Z/2+qe[0]),Ae=j(W.y,J/2-qe[1],J/2+qe[1]);if(V!==W.x||Ae!==W.y){var xe=gt(V,Ae);isFinite(xe[0])&&isFinite(xe[1])&&(i.x=xe[0],i.y=xe[1],zn=!0)}}if(i.fx=i.x,i.fy=i.y,!!zn){Rt=!0,Oe=!0,le();for(var ye=0;ye<Ke.length;ye++)if(Ke[ye].source.sim===i||Ke[ye].target.sim===i){Vt(.05);break}}}function ms(){if(On.length!==0){var n=On;On=[];for(var i=0;i<n.length;i++)try{z.onHover(n[i])}catch(m){console.error("[Graph] Director error:",m)}}}var Pu={nodes:function(){return me.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return me.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return Ve.has(n)&&mt(n)},reveal:function(n,i,m){var v={ids:[].concat(n||[]),from:i,fade:m&&m.fade,pop:!!(m&&m.pop),centre:!!(m&&m.centre),whenSeen:!!(m&&m.whenSeen),resolve:null},A=new Promise(function(w){v.resolve=w});return Mt.push(v),le(),A},follow:function(n,i,m){Hn=n??null,Iu=L(i,120),qe=R(m),le()},lensOutside:function(n){n?We={box:R(n.box),pull:j(L(n.pull,fu),0,.9)}:We=null,ga(),le()},magnify:function(n,i){var m=n==null?su:j(L(n,su),1,16),v=Math.max(0,L(i,Bo));nt={from:Ge,to:m,t:0,ms:v},le()},lensMode:function(){return ae},unfocus:function(){xr=!1,Tt=!1,ut=null,Ye(null),he=[0,0],ae==="scroll"&&(Ce={at:Pn,release:!0}),le()},focus:function(n){if(n==null){Pu.unfocus();return}var i=tt.get(n);if(!(!i||!mt(n))){if(xr=!1,Tt=!0,Ye(n),Cu(),he=[0,0],ae==="scroll"){var m=i.sim;Ce={at:function(){return[m.x,m.y]},hold:!0}}else re.style.cursor=$t(Ie?gn(Ie):null);le()}},setStableFit:function(n){Ko=!!n,le()},pinLabel:function(n,i){var m=tt.get(n);m&&(m.labelPin=i===!1?0:typeof i=="number"?j(i,0,1):1,le())},positions:function(){for(var n={},i=0;i<Fe.length;i++)Bt(Fe[i])&&(n[Fe[i].id]=[Fe[i].x,Fe[i].y]);return n},spacing:function(n){var i=er(n);i!==Ut&&(Ut=i,ht=To*Ut,fr.linkDistance=ht,fr.lengthScale=Ut,te.lengthScale(Ut),_r=!1,Rt=!0,Vt(a),le())},hovered:function(){return ke},allowZoom:function(n){sr=Fo&&!!n,sr?re.addEventListener("wheel",wr,{passive:!1}):(re.removeEventListener("wheel",wr),Se=null)}};function Nu(){var n=Ve.get(de);!n||!mt(de)||(Qo(1),Pu.focus(de),ae==="focus"&&(ut=n))}bl&&Nu();var kt=null,Xn=!1,Lr=!1,Br=new Set;function Sa(){return!Lr&&te.alpha()<D&&(Lr=!0,Cu()),Lr}function hs(){if(Sa()){if(Br.size>0&&te.alpha()<D&&(Br.clear(),Xn=!0),!Fr||!(U.k>0)){kt&&(kt=null,te.freeze(null));return}var n=Nn();if(!(kt&&!Xn&&Math.abs(n[0]-kt.x)*U.k<g*Z&&Math.abs(n[1]-kt.y)*U.k<g*J&&Math.abs(U.k/kt.k-1)<g)){Xn=!1;for(var i=f*Z/2/U.k,m=f*J/2/U.k,v=new Set,A=0;A<Fe.length;A++){var w=Fe[A];w===ce||w.id===Hn||_t.has(w.id)||Br.has(w.id)||(Math.abs(w.x-n[0])>i||Math.abs(w.y-n[1])>m)&&v.add(w.id)}kt={x:n[0],y:n[1],k:U.k},te.freeze(v)}}}var Yn=!1,Gu=!1,Qt=performance.now(),kr=!0;function Zt(){!Gu||Yn||(Gu=!1,Qt=performance.now()-u,requestAnimationFrame(Ou))}function le(){ot=!0,Zt()}function wa(){Mo(),hr.forEach(hu),le()}document.addEventListener("themechange",wa);var Ir=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){kr=n[n.length-1].isIntersecting,kr&&Zt()}):null;Ir&&Ir.observe(re);function ps(){try{return $e.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),Ra(),C(I,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function Ou(n){if(!Yn){var i=j((n||performance.now())-Qt,0,50);Qt=n||performance.now(),ms();var m=jl(i);if(m&&(ot=!0,Rt=!0),as(),fs(i)&&(ot=!0),ds(i),hs(),ce&&H){var v=gt(H.last[0],H.last[1]),A=Math.hypot(v[0]-ce.x,v[1]-ce.y);A>d/Math.max(U.k,1e-9)&&(wu(),Vt(.3)),ce.fx=ce.x=v[0],ce.fy=ce.y=v[1],at=[v[0],v[1]],te.focusCentre(at),ot=!0}var w=!1;es();var N=ra(1,Qt);if(it()||ce){var O=Qt-Su,G=Math.min(tr(O,Bl,dr),ra(0,Qt)),Y=ce?G:Math.min(tr(O,Ll,dr),N);te.settle(G,Y);var ee=c/Math.max(U.k,1e-9);w=G===0&&Y===0&&!te.focusOutOfBounds(ee)&&!te.focusOffRing(ee)}else te.settle(1,N),N===0&&(w=!0,te.alpha(0));if(!w&&te.alpha()>=te.alphaMin()&&(te.tick(),$l(Qt),ot=!0,Rt=!0),is(),Sa(),vr&&(vr=!1,Gl(),ot=!0),(ot||Eu)&&kr&&ps()){ot=!1,Zi(Re,U,X,on),Ft.size>0&&ss(),Lt.length>0&&cs(),Tt||(ae==="scroll"?xr&&Ye(ql()):(ke!==null||Un!==null||zn&&Tn)&&Ie&&!H&&Tu(Mu(Ie)));var W=i/Tl,V=ke!==null?1:0;yr=rn(yr,V,W),Eu=el(Re,Ke,W)||yr!==V,Kt.hoveredId=ke,Kt.hoverAmount=we(0,1,yr),Lu.x=X.cx,Lu.y=X.cy,Kt.labelOpacity=we(0,1,mr),rl(Kt,_a),$e.render(_a)}if(!Yn){us();var Ae=kr&&(ot||Eu)||m||Mt.length>0||qt!==null||On.length>0||vr||!w&&te.alpha()>=te.alphaMin();Ae?requestAnimationFrame(Ou):Gu=!0}}}if(typeof z.attach=="function")try{z.attach(Pu)}catch(n){console.error("[Graph] Director error:",n)}function Ra(){Yn=!0,Ru(),te.stop();for(var n=0;n<Lt.length;n++)Lt[n].resolve();for(var i=0;i<Mt.length;i++)Mt[i].resolve();Lt=[],Mt=[],re.removeEventListener("pointerdown",la),re.removeEventListener("pointermove",sa),re.removeEventListener("pointerup",Sr),re.removeEventListener("pointercancel",Sr),re.removeEventListener("pointerleave",ha),re.removeEventListener("wheel",wr),iu&&iu.removeEventListener("click",Nu),window.removeEventListener("pointermove",pa),document.documentElement.removeEventListener("mouseleave",Da),document.removeEventListener("themechange",wa),Ir&&Ir.disconnect(),$e.destroy()}return Ou(),Ra}var _e=[],Pe=[],Xe=0,st=0;function Sn(){for(var I=0;I<_e.length;I++)_e[I]();_e=[]}function be(){st++;for(var I=0;I<Pe.length;I++)Pe[I]();Pe=[]}var St=[],wn=[],or=null,ar=null,ir=null;function pl(I,ue){for(var K=I.composedPath?I.composedPath():[I.target],z=0;z<K.length;z++)if(K[z].matches&&K[z].matches(ue))return!0;return!1}function Zr(){be();for(var I=0;I<St.length;I++){St[I].classList.remove("active");var ue=St[I].closest(".sidebar");ue&&(ue.style.zIndex="")}}function Rn(){for(var I=0;I<St.length;I++)if(St[I].classList.contains("active"))return!0;return!1}function Jr(){be();for(var I=st,ue=x(),K=0;K<St.length;K++){var z=St[K];z.classList.add("active");var je=z.closest(".sidebar");je&&(je.style.zIndex="1");var de=z.querySelector(".global-graph-container");de&&(function(eu){ie(eu,ue,void 0).then(function(ct){I!==st?ct():Pe.push(ct)}).catch(function(ct){console.error("[Graph] Global render error:",ct)})})(de)}}function vo(){Rn()?Zr():Jr()}function go(){Sn();var I=++Xe,ue=x();De(ue);for(var K=document.querySelectorAll(".graph-container"),z=0;z<K.length;z++)(function(je){ie(je,ue,I).then(function(de){I===Xe&&_e.push(de)}).catch(function(de){console.error("[Graph] Local render error:",de)})})(K[z])}function lr(I){var ue=I.detail?I.detail.url:x();if(De(Pt(ue)),go(),St=Array.from(document.querySelectorAll(".global-graph-outer")),ir)for(var K=0;K<wn.length;K++)wn[K].removeEventListener("click",ir);wn=Array.from(document.querySelectorAll(".global-graph-icon")),ir=function(){vo()};for(var K=0;K<wn.length;K++)wn[K].addEventListener("click",ir);or&&document.removeEventListener("click",or),or=function(z){Rn()&&!pl(z,".global-graph-container, .global-graph-icon")&&Zr()},document.addEventListener("click",or),ar&&document.removeEventListener("keydown",ar),ar=function(z){if(z.key==="Escape"){Rn()&&Zr();return}z.key==="g"&&(z.ctrlKey||z.metaKey)&&!z.shiftKey&&(z.preventDefault(),vo())},document.addEventListener("keydown",ar),Rn()&&Jr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){lr({detail:{url:x()}})}):lr({detail:{url:x()}}),document.addEventListener("prenav",function(){Sn(),be()}),document.addEventListener("nav",lr),document.addEventListener("render",lr),window.quartzGraph={version:1,recolours:!0,render:function(I,ue,K){return ie(I,ue,void 0,K||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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