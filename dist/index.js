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
var graph_inline_default = 'var ys=Object.defineProperty;var Es=(e,t,r)=>t in e?ys(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Gr=(e,t,r)=>Es(e,typeof t!="symbol"?t+"":t,r);var Ic=Object.hasOwnProperty;var Wa,pe,Ha,As,Nt,Na,za,Xa,Yo,Ur,er,Ya,Ko,Vo,$o,Cs,ja={},Hr=[],Ss=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Xr=Array.isArray;function Et(e,t){for(var r in t)e[r]=t[r];return e}function qo(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function jo(e,t,r,o,a){var l={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Ha,__i:-1,__u:0};return a==null&&pe.vnode!=null&&pe.vnode(l),l}function yn(e){return e.children}function Wr(e,t){this.props=e,this.context=t}function xn(e,t){if(t==null)return e.__?xn(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?xn(e):null}function ws(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],l=Et({},t);l.__v=t.__v+1,pe.vnode&&pe.vnode(l),qa(e.__P,l,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??xn(t),!!(32&t.__u),a),l.__v=t.__v,l.__.__k[l.__i]=l,Ms(o,l,a),t.__e=t.__=null,l.__e!=r&&Va(l)}}function Va(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Va(e)}function Ga(e){(!e.__d&&(e.__d=!0)&&Nt.push(e)&&!zr.__r++||Na!=pe.debounceRendering)&&((Na=pe.debounceRendering)||za)(zr)}function zr(){try{for(var e,t=1;Nt.length;)Nt.length>t&&Nt.sort(Xa),e=Nt.shift(),t=Nt.length,ws(e)}finally{Nt.length=zr.__r=0}}function $a(e,t,r,o,a,l,s,c,d,h,p){var u,f,g,D,b,T,k,M=o&&o.__k||Hr,S=t.length;for(d=Rs(r,t,M,d,S),u=0;u<S;u++)(g=r.__k[u])!=null&&(f=g.__i!=-1&&M[g.__i]||ja,g.__i=u,T=qa(e,g,f,a,l,s,c,d,h,p),D=g.__e,g.ref&&f.ref!=g.ref&&(f.ref&&Qo(f.ref,null,g),p.push(g.ref,g.__c||D,g)),b==null&&D!=null&&(b=D),(k=!!(4&g.__u))||f.__k===g.__k?(d=Ka(g,d,e,k),k&&f.__e&&(f.__e=null)):typeof g.type=="function"&&T!==void 0?d=T:D&&(d=D.nextSibling),g.__u&=-7);return r.__e=b,d}function Rs(e,t,r,o,a){var l,s,c,d,h,p=r.length,u=p,f=0;for(e.__k=new Array(a),l=0;l<a;l++)(s=t[l])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[l]=jo(null,s,null,null,null):Xr(s)?s=e.__k[l]=jo(yn,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[l]=jo(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[l]=s,d=l+f,s.__=e,s.__b=e.__b+1,c=null,(h=s.__i=Ts(s,r,d,u))!=-1&&(u--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(a>p?f--:a<p&&f++),typeof s.type!="function"&&(s.__u|=4)):h!=d&&(h==d-1?f--:h==d+1?f++:(h>d?f--:f++,s.__u|=4))):e.__k[l]=null;if(u)for(l=0;l<p;l++)(c=r[l])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=xn(c)),Ja(c,c));return o}function Ka(e,t,r,o){var a,l;if(typeof e.type=="function"){for(a=e.__k,l=0;a&&l<a.length;l++)a[l]&&(a[l].__=e,t=Ka(a[l],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=xn(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Ts(e,t,r,o){var a,l,s,c=e.key,d=e.type,h=t[r],p=h!=null&&(2&h.__u)==0;if(h===null&&c==null||p&&c==h.key&&d==h.type)return r;if(o>(p?1:0)){for(a=r-1,l=r+1;a>=0||l<t.length;)if((h=t[s=a>=0?a--:l++])!=null&&(2&h.__u)==0&&c==h.key&&d==h.type)return s}return-1}function Oa(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Ss.test(t)?r:r+"px"}function Or(e,t,r,o,a){var l,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Oa(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Oa(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")l=t!=(t=t.replace(Ya,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+l]=r,r?o?r[er]=o[er]:(r[er]=Ko,e.addEventListener(t,l?$o:Vo,l)):e.removeEventListener(t,l?$o:Vo,l);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Ua(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Ur]==null)t[Ur]=Ko++;else if(t[Ur]<r[er])return;return r(pe.event?pe.event(t):t)}}}function qa(e,t,r,o,a,l,s,c,d,h){var p,u,f,g,D,b,T,k,M,S,w,F,B,A,L,x,_=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),l=[c=t.__e=r.__e]),(p=pe.__b)&&p(t);e:if(typeof _=="function"){u=s.length;try{if(M=t.props,S=_.prototype&&_.prototype.render,w=(p=_.contextType)&&o[p.__c],F=p?w?w.props.value:p.__:o,r.__c?k=(f=t.__c=r.__c).__=f.__E:(S?t.__c=f=new _(M,F):(t.__c=f=new Wr(M,F),f.constructor=_,f.render=Bs),w&&w.sub(f),f.state||(f.state={}),f.__n=o,g=f.__d=!0,f.__h=[],f._sb=[]),S&&f.__s==null&&(f.__s=f.state),S&&_.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=Et({},f.__s)),Et(f.__s,_.getDerivedStateFromProps(M,f.__s))),D=f.props,b=f.state,f.__v=t,g)S&&_.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),S&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(S&&_.getDerivedStateFromProps==null&&M!==D&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(M,F),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(M,f.__s,F)===!1){t.__v!=r.__v&&(f.props=M,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(C){C&&(C.__=t)}),Hr.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&s.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(M,f.__s,F),S&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(D,b,T)})}if(f.context=F,f.props=M,f.__P=e,f.__e=!1,B=pe.__r,A=0,S)f.state=f.__s,f.__d=!1,B&&B(t),p=f.render(f.props,f.state,f.context),Hr.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,B&&B(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++A<25);f.state=f.__s,f.getChildContext!=null&&(o=Et(Et({},o),f.getChildContext())),S&&!g&&f.getSnapshotBeforeUpdate!=null&&(T=f.getSnapshotBeforeUpdate(D,b)),L=p!=null&&p.type===yn&&p.key==null?Za(p.props.children):p,c=$a(e,Xr(L)?L:[L],t,r,o,a,l,s,c,d,h),f.base=t.__e,t.__u&=-161,f.__h.length&&s.push(f),k&&(f.__E=f.__=null)}catch(C){if(s.length=u,t.__v=null,d||l!=null){if(C.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;l!=null&&(l[l.indexOf(c)]=null),t.__e=c}else if(l!=null)for(x=l.length;x--;)qo(l[x])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),C.then||Qa(t),pe.__e(C,t,r)}}else l==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=Ls(r.__e,t,r,o,a,l,s,d,h);return(p=pe.diffed)&&p(t),128&t.__u?void 0:c}function Qa(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Qa))}function Ms(e,t,r){for(var o=0;o<r.length;o++)Qo(r[o],r[++o],r[++o]);pe.__c&&pe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(l){l.call(a)})}catch(l){pe.__e(l,a.__v)}})}function Za(e){return typeof e!="object"||e==null||e.__b>0?e:Xr(e)?e.map(Za):e.constructor!==void 0?null:Et({},e)}function Ls(e,t,r,o,a,l,s,c,d){var h,p,u,f,g,D,b,T=r.props||ja,k=t.props,M=t.type;if(M=="svg"?a="http://www.w3.org/2000/svg":M=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),l!=null){for(h=0;h<l.length;h++)if((g=l[h])&&"setAttribute"in g==!!M&&(M?g.localName==M:g.nodeType==3)){e=g,l[h]=null;break}}if(e==null){if(M==null)return document.createTextNode(k);e=document.createElementNS(a,M,k.is&&k),c&&(pe.__m&&pe.__m(t,l),c=!1),l=null}if(M==null)T===k||c&&e.data==k||(e.data=k);else{if(l=M=="textarea"&&k.defaultValue!=null?null:l&&Wa.call(e.childNodes),!c&&l!=null)for(T={},h=0;h<e.attributes.length;h++)T[(g=e.attributes[h]).name]=g.value;for(h in T)g=T[h],h=="dangerouslySetInnerHTML"?u=g:h=="children"||h in k||h=="value"&&"defaultValue"in k||h=="checked"&&"defaultChecked"in k||Or(e,h,null,g,a);for(h in k)g=k[h],h=="children"?f=g:h=="dangerouslySetInnerHTML"?p=g:h=="value"?D=g:h=="checked"?b=g:c&&typeof g!="function"||T[h]===g||Or(e,h,g,T[h],a);if(p)c||u&&(p.__html==u.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(u&&(e.innerHTML=""),$a(t.type=="template"?e.content:e,Xr(f)?f:[f],t,r,o,M=="foreignObject"?"http://www.w3.org/1999/xhtml":a,l,s,l?l[0]:r.__k&&xn(r,0),c,d),l!=null)for(h=l.length;h--;)qo(l[h]);c&&M!="textarea"||(h="value",M=="progress"&&D==null?e.removeAttribute("value"):D!=null&&(D!==e[h]||M=="progress"&&!D||M=="option"&&D!=T[h])&&Or(e,h,D,T[h],a),h="checked",b!=null&&b!=e[h]&&Or(e,h,b,T[h],a))}return e}function Qo(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){pe.__e(a,r)}}function Ja(e,t,r){var o,a;if(pe.unmount&&pe.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Qo(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(l){pe.__e(l,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Ja(o[a],t,r||typeof e.type!="function");r||qo(e.__e),e.__c=e.__=e.__e=void 0}function Bs(e,t,r){return this.constructor(e,r)}Wa=Hr.slice,pe={__e:function(e,t,r,o){for(var a,l,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((l=a.constructor)&&l.getDerivedStateFromError!=null&&(a.setState(l.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),s=a.__d),s)return a.__E=a}catch(c){e=c}throw e}},Ha=0,As=function(e){return e!=null&&e.constructor===void 0},Wr.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Et({},this.state),typeof e=="function"&&(e=e(Et({},r),this.props)),e&&Et(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Ga(this))},Wr.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Ga(this))},Wr.prototype.render=yn,Nt=[],za=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Xa=function(e,t){return e.__v.__b-t.__v.__b},zr.__r=0,Yo=Math.random().toString(8),Ur="__d"+Yo,er="__a"+Yo,Ya=/(PointerCapture)$|Capture$/i,Ko=0,Vo=Ua(!1),$o=Ua(!0),Cs=0;function lt(e){let t=Ns(Ps(e,"index"),!0);return t.length===0?"/":t}function ei(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Zo(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Yr(e,t){let r=t??Zo(),o=e.startsWith("/")?e:"/"+e;return r+o}function Is(e,t){return e===t||e.endsWith("/"+t)}function Ps(e,t){return Is(e,t)&&(e=e.slice(0,-t.length)),e}function Ns(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function ti(e){let t=e.split("/"),r=[];for(let o=0;o<t.length;o++)r.push(t.slice(0,o+1).join("/"));return r}function ni(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function ri(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function jr(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function nn(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function Jo(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function $(e,t,r){return Math.min(r,Math.max(t,e))}function de(e,t,r){return e+(t-e)*r}function Re(e,t,r){let o=$((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Vr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Gs(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var ci=8;function Os(e,t,r,o=ci){let a=t,l=r,s=-1,c=-1;for(let d=0;d<r;d++){let h=d*t*4;for(let p=0;p<t;p++)e[h+p*4+3]<=o||(p<a&&(a=p),p>s&&(s=p),d<l&&(l=d),c=d)}return s<0?null:{x:a,y:l,width:s-a+1,height:c-l+1}}var Us=4096*4096;function fi(e,t,r=1){let o=$(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>Us;)a/=2;return a}function Ws(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function oi(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var Hs={disc:.9,diamond:1},zs=.98;function Xs(e,t,r,o,a=ci){let l=Os(e,t,r,a);if(!l)return null;let s=l.x+l.width/2,c=l.y+l.height/2,d=0,h=0;for(let p=l.y;p<l.y+l.height;p++){let u=p*t*4,f=Math.abs(p+.5-c)+.5;for(let g=l.x;g<l.x+l.width;g++){if(e[u+g*4+3]<=a)continue;h++;let D=Math.abs(g+.5-s)+.5,b=o==="diamond"?D+f:Math.hypot(D,f);b>d&&(d=b)}}return{bounds:l,cover:h/(l.width*l.height),reach:d}}function Ys(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*Hs[e.shape]}var $r=128;function di(e,t,r){let o=Ws(e),a=o?o[0]/o[1]:1,l=a>=1?$r:Math.max(1,Math.round($r*a)),s=a>=1?Math.max(1,Math.round($r/a)):$r,c={x:0,y:0,width:l,height:s},d=oi(l,s,{willReadFrequently:!0}),h=oi(t,t);if(!d||!h)return null;try{d[1].drawImage(e,0,0,l,s)}catch{return null}let p=null;try{p=Xs(d[1].getImageData(0,0,l,s).data,l,s,r.shape)}catch{}let u,f,g;if(p&&p.cover<zs&&p.reach>0)u=t/2*Ys(r)/p.reach,f=p.bounds.x+p.bounds.width/2,g=p.bounds.y+p.bounds.height/2;else{let D=Gs(p?p.bounds:c);u=t/D.width,f=D.x+D.width/2,g=D.y+D.height/2}try{h[1].drawImage(e,t/2-f*u,t/2-g*u,l*u,s*u)}catch{return null}return h[0]}var js={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function ui(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=js[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var ai=512;function ii(e){return String(Math.round(e*1e3)/1e3)}function Vs(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,l=e.slice(o,a),s=new Map;for(let f of l.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=ui(s.get("width")),d=ui(s.get("height"));if(c!==null&&d!==null)return e;let h=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),p=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;p!==null?c!==null?d=c/p:d!==null?c=d*p:(c=p>=1?ai:ai*p,d=c/p):(c=c??300,d=d??150);let u=l.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${ii(c)}" height="${ii(d)}"`);return e.slice(0,o)+u+e.slice(a)}function $s(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Ks(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if($s(e,r.type)){let o=Vs(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function li(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var si=new Map;function mi(e){let t=si.get(e);return t||(t=Ks(e).then(r=>li(r,!1),()=>li(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),si.set(e,t)),t}function qs(e,t,r){let o=e.map((p,u)=>u).sort((p,u)=>(t[u]??0)-(t[p]??0)),a=new Array(e.length).fill(0),l=new Array(e.length).fill(0),s=0,c=0,d=0,h=0;for(let p of o){let u=e[p]??0,f=t[p]??0;s>0&&s+u>r&&(c+=d,s=0,d=0),a[p]=s,l[p]=c,s+=u,d=Math.max(d,f),h=Math.max(h,s)}return{x:a,y:l,width:h,height:c+d}}var Qs=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Zs(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function hi(e,t,r){let o=[],a=[],l=0;for(let s of e){let c=a.length>0&&s.spaced?r+s.width:s.width;a.length>0&&l+c>t?(o.push(a),a=[s],l=s.width):(a.push(s),l+=c)}return a.length>0&&o.push(a),o}function Js(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let c=[];if(r(s)<=t)c.push(s);else for(let d of s.match(Qs)??[s])r(d)<=t?c.push(d):c.push(...Zs(d));c.forEach((d,h)=>o.push({text:d,width:r(d),spaced:h===0}))}if(o.length===0)return[e];let a=r(" "),l=hi(o,t,a);if(l.length>1){let s=0,c=0;for(let p of o)s+=p.width,c=Math.max(c,p.width);let d=Math.max(c,s/l.length),h=t;for(let p=0;p<20&&h-d>.25;p++){let u=(d+h)/2,f=hi(o,u,a);f.length<=l.length?(l=f,h=u):d=u}}return l.map(s=>s.map((c,d)=>d>0&&c.spaced?" "+c.text:c.text).join(""))}var Kr=4;function pi(e,t,r,o,a,l=2,s=0){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,l)*Math.max(o,1)),p=null;for(;;){let u=t*h;d.font=`${u}px ${r}`;let f=d.measureText("Mg"),g=f.fontBoundingBoxAscent||u*.8,D=f.fontBoundingBoxDescent||u*.25,b=Math.ceil(g+D),T=Math.min(b,Math.ceil(u*1.2)),k=A=>d.measureText(A).width;p??(p=e.map(A=>Js(A,s*h,k)));let M=p.map(A=>A.map(L=>Math.ceil(k(L)))),S=M.map(A=>Math.max(0,...A)),w=p.map(A=>b+(A.length-1)*T),F=qs(S.map(A=>A+2*Kr),w.map(A=>A+2*Kr),a);if((F.width>a||F.height>a)&&h>.25){h*=.75;continue}c.width=$(F.width,1,a),c.height=$(F.height,1,a),d.font=`${u}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let B=p.map((A,L)=>{let x=(F.x[L]??0)+Kr,_=(F.y[L]??0)+Kr,C=S[L]??0,O=w[L]??0;return A.forEach((y,I)=>{let X=Math.round((C-(M[L]?.[I]??C))/2);d.fillText(y,x+X,_+I*T+g)}),{u0:x/c.width,v0:_/c.height,u1:(x+C)/c.width,v1:(_+O)/c.height,w:C/h,h:O/h}});return{canvas:c,rects:B}}}var qr={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:0,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},vi={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3,stopAfter:10,stopEnergy:.001};function eu(e){return(Math.pow(.01,1-$(e,0,1))-.01)/(1-.01)}function gi(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Di(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function _i(e,t){return $(Math.log2(e)+1-t,0,1)}function xi(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:l,nodeSize:s}=e,c=e.hideTags===!0,d=e.showTags&&!c,h=_=>c&&_!==o&&_.startsWith("tags/"),p=[],u=new Set,f=new Set,g=new Set([...t.keys()].filter(_=>!h(_)));function D(_,C){let O=_+`\n`+C;_===C||u.has(O)||(u.add(O),p.push({source:_,target:C}))}let b=o==="tags/"||o==="tags",T=!b&&o.startsWith("tags/");t.forEach((_,C)=>{if(g.has(C)){for(let O of _.links??[]){let y=lt(O);g.has(y)&&D(C,y)}for(let O of _.tags??[]){let y=lt("tags/"+O);d&&!l.includes(O)&&(f.add(y),D(C,y)),b&&!l.includes(O)?D(o,y):T&&ti(O).some(I=>lt("tags/"+I)===o)&&D(C,o)}}});let k=new Map;for(let _ in r){let C=lt(_);if(g.has(C))for(let O of r[_]??[])!O||typeof O.url!="string"||(k.has(O.url)||k.set(O.url,O.text||O.url),D(C,O.url))}let M=new Map;for(let _ of p)M.set(_.source,(M.get(_.source)??0)+1),M.set(_.target,(M.get(_.target)??0)+1);let S=new Set;if(a>=0){let _=[o],C=new Set([o]);for(let O=0;O<=a&&_.length>0;O++){let y=[];for(let I of _){S.add(I);for(let X of p)X.source===I&&!C.has(X.target)&&(C.add(X.target),y.push(X.target)),X.target===I&&!C.has(X.source)&&(C.add(X.source),y.push(X.source))}_=y}}else if(g.forEach(_=>S.add(_)),f.forEach(_=>S.add(_)),k.forEach((_,C)=>S.add(C)),b||T){S.add(o);for(let _ of p)_.source===o&&S.add(_.target),_.target===o&&S.add(_.source)}let w=e.linkImages??{},F=e.imageSize??1,B=_=>{let C=Object.prototype.hasOwnProperty.call(w,_)?w[_]:void 0;return typeof C=="string"&&C!==""?C:void 0},A=[],L=new Map;S.forEach(_=>{let C=k.has(_),O=!C&&_.startsWith("tags/"),y=C?k.get(_)??_:_==="tags/"?t.get(_)?.title||"Tags":O?"#"+_.substring(5):t.get(_)?.title||_,I=B(_),X=Di(M.get(_)??0,s),ee={id:_,text:y,external:C,tag:O,radius:I?X*F:X};I&&(ee.image=I),A.push(ee),L.set(_,ee)});let x=[];for(let _ of p){let C=L.get(_.source),O=L.get(_.target);C&&O&&x.push({source:C,target:O})}return{nodes:A,links:x,linkKeys:u}}function yi(e,t,r,o){return e*(1-t*Math.max(r,o))}function ec(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function Fi(e,t,r){let o=e.map(l=>t.size===0||t.has(l.source.id)===t.has(l.target.id)),a=new Map;return e.forEach((l,s)=>{o[s]&&(a.set(l.source.id,(a.get(l.source.id)??0)+1),a.set(l.target.id,(a.get(l.target.id)??0)+1))}),e.map((l,s)=>o[s]?r/Math.min(a.get(l.source.id)??1,a.get(l.target.id)??1):0)}function bi(e){let t=[],r=null,o=Math.random,a=[];function l(){a=(r??[t]).map(c=>{let d=e();return d.initialize?.(c,o),d})}let s=(c=>{for(let d of a)d(c)});return s.initialize=(c,d)=>{t=c,d&&(o=d),l()},s.setGroups=c=>{r=c,l()},s}function tc(e){let t=[],r=new Set,o=null,a=(l=>{let s=e*l;for(let c of t){let d=o!==null&&r.has(c.id)?o:null;c.vx=(c.vx??0)+((d?d[0]:0)-(c.x??0))*s,c.vy=(c.vy??0)+((d?d[1]:0)-(c.y??0))*s}});return a.initialize=l=>{t=l},a.setFocus=(l,s)=>{r=l,o=l.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},a}function nr(e,t,r){return e>t?r>0?1-Re(t,t+r,e):0:1}function nc(){let e=[],t=new Set,r=1,o=1,a=(l=>{if(!(r===1&&o===1))for(let s of e){let c=t.has(s.id)?r:o;s.vx=(s.vx??0)*c,s.vy=(s.vy??0)*c}});return a.initialize=l=>{e=l},a.setFactors=(l,s,c)=>{t=l,r=$(s,0,1),o=$(c,0,1)},a}function Ei(e,t,r,o){let a=[],l=(s=>{if(t())for(let c of a){let[d,h]=r(c);d!==0&&(c.vx=(c.vx??0)+d*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return l.initialize=s=>{a=s},l.outside=(s=0)=>{if(!t())return!1;for(let c of a){let[d,h]=r(c);if(o(d,h,s))return!0}return!1},l}function rc(e=.25){let t=new Set,r=null,o=[0,0],l=Ei(e,()=>r!==null,s=>{if(o[0]=0,o[1]=0,!r||s.fx!=null||!t.has(s.id))return o;let c=s.x??0,d=s.y??0;return o[0]=$(c,r[0],r[2])-c,o[1]=$(d,r[1],r[3])-d,o},(s,c,d)=>Math.abs(s)>d||Math.abs(c)>d);return l.setBounds=(s,c)=>{t=s,r=s.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},l}function tr(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:1}function oc(){let e=new Set,t=(r=>{e.forEach(o=>{o.vx=0,o.vy=0})});return t.setStill=r=>{e=r},t}function uc(e,t,r){let a=r*r,l=[],s=null,c=Math.random,d=null,h=0,p=()=>(c()-.5)*1e-6;function u(D){let b=0;if(D.length){let T=0,k=0,M=0;for(let S=0;S<4;S++){let w=D[S],F=w?Math.abs(w.value):0;w&&F&&(b+=w.value,T+=F,k+=F*w.x,M+=F*w.y)}D.x=k/T,D.y=M/T}else{let T=D;D.x=D.data.x??0,D.y=D.data.y??0;do b+=t;while(T=T.next)}D.value=b}function f(D,b,T,k){if(!D.value||!d)return!0;let M=D.x-(d.x??0),S=D.y-(d.y??0),w=k-b,F=M*M+S*S;if(w*w/.81<F)return M===0&&(M=p(),F+=M*M),S===0&&(S=p(),F+=S*S),F<a&&(F=Math.sqrt(a*F)),d.vx=(d.vx??0)+M*D.value*h/F,d.vy=(d.vy??0)+S*D.value*h/F,!0;if(D.length)return!1;M===0&&(M=p(),F+=M*M),S===0&&(S=p(),F+=S*S),F<a&&(F=Math.sqrt(a*F));let B=D;do{let A=t*h/F;d.vx=(d.vx??0)+M*A,d.vy=(d.vy??0)+S*A}while(B=B.next);return!1}let g=(D=>{if(s){h=D;for(let b of l)d=b,s.visit(f);d=null}});return g.initialize=(D,b)=>{b&&(c=b)},g.setStrength=(D,b)=>{t=D,a=b*b},g.setNodes=(D,b)=>{l=b.length>0?D:[],s=b.length>0?e.quadtree(b,T=>T.x??0,T=>T.y??0).visitAfter(u):null},g}function Ai(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),l=Math.max(t.shown,a),s=f=>Math.max(1,Math.floor(t.fits(f))||0);if(s(l)>=e){let f=a,g=l;if(s(f)>=e)return[{radius:f,count:e}];for(let D=0;D<30;D++){let b=(f+g)/2;s(b)>=e?g=b:f=b}return[{radius:g,count:e}]}let c=f=>{let g=t.next?t.next(f):NaN;return Math.max(f+o,Number.isFinite(g)?g:0)},d=[l];for(;;){let f=d[d.length-1];if(c(a)>f)break;let g=a,D=f;for(let b=0;b<30;b++){let T=(g+D)/2;c(T)<=f?g=T:D=T}d.push(g)}let h=[],p=e;for(let f=d.length-1;f>=0&&p>0;f--){let g=Math.min(p,s(d[f]));h.push({radius:d[f],count:g}),p-=g}let u=Math.max(l+o,t.hidden||0);for(;p>0;){let f=Math.min(p,Math.max(1,Math.floor(2*Math.PI*u/o)));h.push({radius:u,count:f}),p-=f,u+=o}return h}function Ci(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let l=e.x??0,s=e.y??0,c=t.map(D=>({id:D.id,theta:Math.atan2((D.y??0)-s,(D.x??0)-l)})).sort((D,b)=>D.theta-b.theta),d=r.filter(D=>D>0),h=d.reduce((D,b)=>D+b,0),p=[];d.forEach((D,b)=>{for(let T=0;T<D;T++)p.push({at:(T+(b+.5)/d.length)/D,ring:b})});for(let D=h;D<a;D++)p.push({at:(D-h+.5)/Math.max(a-h,1),ring:d.length-1});p.sort((D,b)=>D.at-b.at);let u=0,f=0;c.forEach((D,b)=>{let T=2*Math.PI*p[b].at;u+=Math.cos(D.theta-T),f+=Math.sin(D.theta-T)});let g=Math.hypot(u,f)>1e-9?Math.atan2(f,u):0;return c.forEach((D,b)=>{o.set(D.id,{angle:g+2*Math.PI*p[b].at,ring:Math.max(p[b].ring,0)})}),o}function ac(e=.1){let t=null,r=null,o=[],a=[0,0],s=Ei(e,()=>t!==null&&r!==null,c=>{a[0]=0,a[1]=0;let d=t&&r&&c.fx==null?r.get(c.id):void 0;if(!d||!t)return a;let h=o[d.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*h-(c.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*h-(c.y??0),a},(c,d,h)=>Math.hypot(c,d)>h);return s.setRing=(c,d,h)=>{let p=c&&d&&d.size>0&&h.length>0&&h.every(u=>Number.isFinite(u)&&u>=0);t=p?c:null,r=p?d:null,o=p?h:[]},s}function tu(e,t,r){let o=Fi(t.links,new Set,r.linkStrength),a=tr(r.lengthScale),l=()=>r.chargeStrength*a*a,s=e.forceLink(t.links).distance(r.linkDistance).strength((F,B)=>o[B]),c=bi(()=>e.forceManyBody().strength(l()).distanceMin(30*a)),d=tc(r.centreStrength),h=new Set,p=bi(()=>e.forceCollide(F=>Math.max(60*a,F.radius)).strength(.5)),u=uc(e,l(),30*a),f=nc(),g=ac(),D=rc(),b=new Set,T=oc(),k=new Set,M=new Set,S=e.forceSimulation(t.nodes).force("charge",c).force("stillCharge",u).force("centre",d).force("link",s).force("collide",p).force("settle",f).force("ring",g).force("bounds",D).force("hold",T);function w(){let F=new Set;if(M.size>0)for(let x of t.nodes)M.has(x.id)&&!h.has(x.id)&&x.fx==null&&F.add(x);let B=F.size>0?t.nodes.filter(x=>!F.has(x)):t.nodes,A=ec(B,k);c.setGroups(A),p.setGroups(A);let L=k.size>0?B.filter(x=>!k.has(x.id)):B;u.setNodes(L,[...F]),T.setStill(F),o=Fi(t.links,k,r.linkStrength),F.size>0&&t.links.forEach((x,_)=>{F.has(x.source)&&F.has(x.target)&&(o[_]=0)}),s.strength((x,_)=>o[_])}return S.isolate=(F,B=!0)=>{h=F,d.setFocus(h,null),f.setFactors(h,1,1);let A=B?F:new Set;M.size===0&&A.size===k.size&&[...A].every(L=>k.has(L))||(k=A,w())},S.freeze=F=>{let B=F??new Set;B.size===0&&M.size===0||(M=B,w())},S.focusCentre=F=>{d.setFocus(h,F)},S.settle=(F,B)=>{f.setFactors(h,F,B)},S.focusBounds=(F,B=b)=>{D.setBounds(B,F)},S.focusOutOfBounds=(F=0)=>D.outside(F),S.lengthScale=F=>{let B=tr(F);B!==a&&(a=B,u.setStrength(l(),30*a),w())},S.focusRing=(F,B,A)=>{g.setRing(F,B,A)},S.focusOffRing=(F=0)=>g.outside(F),S}function En(e){return Math.min(e.margin,e.width/2,e.height/2)}function Ri(e,t,r){let o=En(e);return[$(t,o,e.width-o),$(r,o,e.height-o)]}function Ti(e,t,r){let o=En(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function Mi(e,t){return Math.max(e==="focus"?.05:1,t)}function Li(e){return Mi(e.mode,e.magnification)}var nu={m:1,a:0};function Bi(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(nu.m=Mi(e.mode,t.magnification),nu.a=Math.min(1,t.amount),nu)}function Qr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function Si(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function wi(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function ic(e,t){return e*t/((e-1)*t+1)}function lc(e,t,r){let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function An(e,t,r,o={x:0,y:0,scale:1}){let a=Li(e),l=Bi(e),s=t-e.cx,c=r-e.cy,d=Math.hypot(s,c);if(d<1e-9){let D=b=>b<1?1/b:b;return o.x=e.cx,o.y=e.cy,o.scale=l?de(D(a),D(l.m),l.a):D(a),o}let h=s/d,p=c/d,u=Ti(e,h,p),f=d/u,g;if(e.mode==="focus"){if(g=Qr(a,f),o.scale=wi(a,f,g),l){let D=Qr(l.m,f);g=de(g,D,l.a),o.scale=de(o.scale,wi(l.m,f,D),l.a)}}else g=ic(a,f),o.scale=lc(a,f,g);return o.x=e.cx+h*g*u,o.y=e.cy+p*g*u,o}function rr(e,t,r){let o=Li(e),a=t-e.cx,l=r-e.cy,s=Math.hypot(a,l);if(s<1e-9)return[e.cx,e.cy];let c=a/s,d=l/s,h=Ti(e,c,d),p,u=Bi(e);if(u){let f=s/h,g=0,D=f>1?Si(Math.max(o,u.m),f):1;for(let b=0;b<50;b++){let T=(g+D)/2;de(Qr(o,T),Qr(u.m,T),u.a)<f?g=T:D=T}p=(g+D)/2}else if(e.mode==="focus")p=Si(o,s/h);else{let f=o>1?o/(o-1)*.999999999:1/0,g=Math.min(s/h,f);p=g/(o-(o-1)*g)}return[e.cx+c*p*h,e.cy+d*p*h]}function or(e,t){return!(e>1+1e-9)||!(t>0)?1:$((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function ki(e,t){let r=En(e),o=$(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function ru(e){return 2/3*e}function Ii(e,t){return t>0?Re(ru(t),t,e):1}function Zr(e,t,r,o,a,l){let s=Math.max(r-e,0,e-a),c=Math.max(o-t,0,t-l);return Math.hypot(s,c)}function ou(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var sc=.7;function Pi(e,t){return t>0?1-Re(sc*t,t,e):1}function Ni(e){return Math.min(16,.25*e)}function uu(e,t,r,o=1){if(!(r>0)||!(o>0))return e;let a=$(t/r,-1,1);return e*t>=0?o>1?e*(1+(o-1)*a*a):e:e*Math.max(0,1-o*a*a)}var Cn=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Gi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Cn}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Oi=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Ui=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Wi(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Hi}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var At=2048,Hi=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${At}, i / ${At}), 0);\n}`,zi=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Cn}\n${Hi}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Xi=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Yi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Cn}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,ji=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Vi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Cn}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,$i=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Ki=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${Cn}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,qi=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Qi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Cn}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Zi=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Gt=class{constructor(t,r=64){Gr(this,"stride",t);Gr(this,"data");Gr(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},ur=13,iu=4,lu=8,su=9,cu=14,fu=9,rl=0,du=1,Ye=.001,cc=.8,fc=5,dc=10,mc=.15,hc=[0,0,0,.25];function pc(e){return Jo(e.light)>Jo(e.dark)?[...e.light,1]:hc}var mu=24;function ol(e,t,r=0){if(e.count===0)return null;let o=e.data,a=1/0,l=1/0,s=-1/0,c=-1/0;for(let d=0;d<e.count*ur;d+=ur){let h=Math.max(o[d+5],o[d+6],r)+t;a=Math.min(a,Math.min(o[d+1],o[d+3])-h),s=Math.max(s,Math.max(o[d+1],o[d+3])+h),l=Math.min(l,Math.min(o[d+2],o[d+4])-h),c=Math.max(c,Math.max(o[d+2],o[d+4])+h)}return[a,l,s,c]}var vc=0,Ji=1,el=2,gc=3;function au(){return{glow:0,field:new Gt(ur),cells:new Gt(iu),lines:new Gt(lu),arrows:new Gt(su),nodes:new Gt(cu)}}function hu(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[au(),au(),au()],labels:new Gt(fu)}}function rn(e){return Math.sqrt(Math.min(e,2))}var Dc={hideScale:0,labelRadius:0};function _c(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function ul(e,t,r,o=Dc){let a=rn(t.k);for(let l of e){let s=l.screen;An(r,(l.sim.x??0)*t.k+t.x,(l.sim.y??0)*t.k+t.y,s),s.visibility=Ii(s.scale,o.hideScale),s.scale*=a,s.labelRange=Pi(Math.hypot(s.x-r.cx,s.y-r.cy),o.labelRadius);let c=l.reveal??1;c<1&&(s.visibility*=Re(0,1,c),l.revealPop&&(s.scale*=_c(c)))}}function pu(e){return e<=1?e:Math.sqrt(e)}function al(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let l of e){if(l.screen.visibility<=Ye)continue;let s=Math.hypot(l.screen.x-t,l.screen.y-r)-Ot(l);s>=o||a.set(l.sim.id,1-Re(0,o,s))}return a}function vu(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function il(e,t,r){let o=!1,a=l=>{let s=l.active?1:0,c=on(l.highlight??0,s,r);l.highlight=c,c!==s&&(o=!0)};for(let l of e)a(l);for(let l of t)a(l);return o}function on(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Sn(e){return e.highlight===void 0?e.active?1:0:Re(0,1,e.highlight)}function Fc(e,t){let r=1-$(t,0,1);return e?[0,r,1]:[r<1-Ye?1:0,r,0]}function Ot(e){return e.sim.radius*e.screen.scale}function gu(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Ot(e)+4}function ll(e,t,r,o=()=>!0){let a=null,l=1/0;for(let s of e){if(!o(s)||!gu(s,t,r))continue;let c=Math.hypot(t-s.screen.x,r-s.screen.y);c<l&&(a=s,l=c)}return a}function Du(e,t,r,o=null){return o&&gu(o,t,r)?o:ll(e,t,r)}function bc(e,t,r,o,a,l){let s=a-r,c=l-o,d=s*s+c*c,h=d>0?$(((e-r)*s+(t-o)*c)/d,0,1):0;return Math.hypot(e-(r+h*s),t-(o+h*c))}function xc(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let l=a.source.screen,s=a.target.screen;l.visibility<.5&&s.visibility<.5||(o=Math.min(o,bc(t,r,l.x,l.y,s.x,s.y)))}return o}function sl(e,t,r,o,a,l){return!a||!(l>0)||gu(a,r,o)||!(xc(t,r,o)<=l)?Du(e,r,o,a):ll(e,r,o,s=>s.active&&s!==a)??a}function cl(e,t=hu()){let{nodes:r,links:o,hoveredId:a,options:l,palette:s}=e,c=$(e.hoverAmount??(a!==null?1:0),0,1),d=w=>t.layers[w.active?el:Ji],h=(w,F)=>{let B=Fc(w.active,Sn(w));for(let A=0;A<gc;A++){let L=B[A];L>Ye&&F(t.layers[A],L)}};t.labelColor=s.dark;let p=e.labelClip;t.labelClip=p&&p.radius>0?[p.x,p.y,p.radius]:[0,0,0];for(let w of t.layers)w.field.reset(),w.cells.reset(),w.lines.reset(),w.arrows.reset(),w.nodes.reset();t.labels.reset();let u=cc*c,f=w=>l.focusOnHover?u*(1-Sn(w)):0,g=jr(s.lightgray,s.light,u),D=jr(s.gray,s.light,u),b=(w,F,B)=>nn(w,F,g,s.gray,Sn(B)),T=(w,F,B)=>nn(w,F,D,s.gray,Sn(B));if(l.organic){let w=l.organicStyle==="cells"?"cells":"goo";t.membrane={style:w,blend:fc*l.organicBlend,edgeWidth:Math.max(l.linkThickness,.5)/2,wall:pc(s)},t.lineHalfWidth=0,t.layers[vc].glow=0,t.layers[Ji].glow=l.organicGlow,t.layers[el].glow=0;let F=w==="cells",B=F?Math.max(0,l.cellSize??dc):0,A=jr(s.lightgray,s.gray,.3);for(let L of r){let x=L.screen.visibility;if(x<=Ye)continue;let _=f(L),C=Ot(L)+B;h(L,(O,y)=>{let I=O.field.alloc(),X=O.field.data;if(X[I]=0,X[I+1]=L.screen.x,X[I+2]=L.screen.y,X[I+3]=L.screen.x,X[I+4]=L.screen.y,X[I+5]=C,X[I+6]=C,X[I+10]=x,X[I+11]=x,X[I+12]=y,!F){nn(X,I+7,L.stroke,s.light,_);return}nn(X,I+7,g,A,Sn(L));for(let Ce=0;Ce<3;Ce++){let Ct=de(L.stroke[Ce],s.light[Ce],_);X[I+7+Ce]=de(X[I+7+Ce],Ct,mc)}let ee=O.cells.alloc(),ge=O.cells.data;ge[ee]=L.screen.x,ge[ee+1]=L.screen.y,ge[ee+2]=C*x,ge[ee+3]=0})}for(let L of o){if(!L.drawLine)continue;let x=L.source,_=L.target;x.screen.visibility<=Ye&&_.screen.visibility<=Ye||h(L,({field:C},O)=>{let y=C.alloc(),I=C.data;I[y]=1,I[y+1]=x.screen.x,I[y+2]=x.screen.y,I[y+3]=_.screen.x,I[y+4]=_.screen.y,I[y+5]=Ot(x)*.55,I[y+6]=Ot(_)*.55,b(I,y+7,L),I[y+10]=x.screen.visibility,I[y+11]=_.screen.visibility,I[y+12]=O})}}else if(t.membrane=null,t.lineHalfWidth=l.linkThickness/2,l.linkThickness>0)for(let w of o){if(!w.drawLine)continue;let F=Math.min(w.source.screen.visibility,w.target.screen.visibility);if(F<=Ye)continue;let B=d(w).lines,A=B.alloc(),L=B.data;L[A]=w.source.screen.x,L[A+1]=w.source.screen.y,L[A+2]=w.target.screen.x,L[A+3]=w.target.screen.y,b(L,A+4,w),L[A+7]=F}if(l.arrows){let w=2*Math.sqrt(l.linkThickness);for(let F of o){let B=F.source.screen,A=F.target.screen,L=Math.min(B.visibility,A.visibility);if(L<=Ye)continue;let x=A.x-B.x,_=A.y-B.y,C=Math.hypot(x,_),O=Ot(F.target)+1;if(!(C>O+4*w))continue;let y=x/C,I=_/C,X=d(F).arrows,ee=X.alloc(),ge=X.data;ge[ee]=A.x-y*O,ge[ee+1]=A.y-I*O,ge[ee+2]=y,ge[ee+3]=I,ge[ee+4]=w,T(ge,ee+5,F),ge[ee+8]=L}}let k=a===null?void 0:r.find(w=>w.sim.id===a);for(let w of r)w!==k&&tl(d(w).nodes,w,f(w),s.light);k&&tl(d(k).nodes,k,f(k),s.light);let M=$(e.labelOpacity??1,0,1);if(M<=Ye&&!r.some(w=>(w.labelPin??0)>Ye))return t;let S=e.fadeHiddenLabels===!0;for(let w of r)w!==k&&nl(t,w,l,c,M,e.bounds,S);return k&&nl(t,k,l,c,M,e.bounds,S),t}function tl(e,t,r,o){let a=t.screen.visibility;if(a<=Ye)return;let l=Ot(t),s=e.alloc(),c=e.data;c[s]=t.screen.x,c[s+1]=t.screen.y,c[s+2]=l,c[s+3]=t.shape,nn(c,s+4,t.fill,o,r),nn(c,s+7,t.stroke,o,r),c[s+10]=l*t.strokeFactor,c[s+11]=a,c[s+12]=r,c[s+13]=fl(t)?t.imageLayer:-1}function fl(e){return e.imageLayer!=null&&e.imageLayer>=0}function nl(e,t,r,o,a,l,s=!1){if(fl(t))return;let c=Sn(t),d=$(t.labelPin??0,0,1)*(1-o*(1-c)),h=pu(t.screen.scale),p=c<1&&o<1?_i(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,u=Math.max(t.screen.labelRange*a*de(p,s?t.screen.visibility:1,c),d*t.screen.visibility);if(u<=Ye)return;let f=Math.max(c,d),g=f>0?de(h,Math.max(h,1),f):h;yc(e,t,g,u,l,d>Ye)}function yc(e,t,r,o,a,l=!1){let s=t.label;if(!s||s.w<=0)return;let c=s.w*r,d=s.h*r,h=Ot(t),p=t.screen.x-c/2,u=t.screen.y+h+5*r;if(a){if(!l&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>a.width||t.screen.y-h>a.height))return;let k=a.padding;p=$(p,k,Math.max(k,a.width-k-c)),u+d>a.height-k&&(u=t.screen.y-h-5*r-d),u=Math.max(u,k)}let[f,g,D]=e.labelClip;if(!l&&D>0&&Zr(f,g,p,u,p+c,u+d)>=D)return;let b=e.labels.alloc(),T=e.labels.data;T[b]=p,T[b+1]=u,T[b+2]=c,T[b+3]=d,T[b+4]=s.u0,T[b+5]=s.v0,T[b+6]=s.u1,T[b+7]=s.v1,T[b+8]=l?-o:o}var vl=2,Ac=1,Cc=new Uint32Array(4),Sc=new Float32Array([1]),dl=5,ml=["u_size"];function wc(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[l,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(l);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,s),e.compileShader(c),e.attachShader(o,c),a.push(c)}return e.linkProgram(o),{program:o,shaders:a}}function Rc(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function Tc(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function hl(e,t,r,o){let a=[];function l(B){let A=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,new Float32Array(B),e.STATIC_DRAW),a.push(A),A}let s=l([-1,-1,1,-1,-1,1,1,1]),c=l([0,0,1,0,0,1,1,1]),d=l([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function p(B,A,L){let{program:x,shaders:_}=wc(e,B,A),C={program:x,vao:e.createVertexArray(),u:{},names:L,shaders:_};return h.push(C),C}function u(B,A){e.bindVertexArray(B),e.bindBuffer(e.ARRAY_BUFFER,A),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(B,A,L,x,_,C){let O=p(B,A,[...ml,...C]);u(O.vao,L);let y=e.createBuffer();a.push(y),e.bindBuffer(e.ARRAY_BUFFER,y);for(let[I,X,ee]of _)e.enableVertexAttribArray(I),e.vertexAttribPointer(I,X,e.FLOAT,!1,x*4,ee*4),e.vertexAttribDivisor(I,1);return e.bindVertexArray(null),{...O,instances:y}}let g=f(Yi,ji,s,lu,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),D=f(Vi,$i,d,su,[[1,4,0],[2,1,4],[3,4,5]],[]),b=f(Ki,qi,s,cu,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),T=f(Qi,Zi,c,fu,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),k=e.createTexture();e.bindTexture(e.TEXTURE_2D,k),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let M=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,M),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function S(B,A=e.NEAREST){let L=e.createTexture();return e.bindTexture(e.TEXTURE_2D,L),e.texStorage2D(e.TEXTURE_2D,1,B,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),L}function w(){let B=[S(e.R32UI),S(e.R32UI)],A=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,A),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let L=!0,x=B.map(C=>{let O=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,O),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,C,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,A),L&&(L=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),O});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!L){for(let C of x)e.deleteFramebuffer(C);for(let C of B)e.deleteTexture(C);return e.deleteRenderbuffer(A),null}let _=p(zi,Xi,[...ml,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return u(_.vao,s),e.bindVertexArray(null),{pass:_,ids:B,fbos:x,depth:A,data:[]}}let F=null;if(o&&e.getExtension("EXT_color_buffer_float")){let B=S(e.RGBA16F,e.LINEAR),A=S(e.R16F,e.LINEAR),L=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,L),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,B,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,A,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let x=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),x){let _=f(Gi,Oi,s,ur,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),C=o==="cells"?w():null,O=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];C&&O.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let y=p(Ui,Wi(!!C),O);F={field:_,fbo:L,texture:B,opacity:A,composite:y,cells:C}}else e.deleteFramebuffer(L),e.deleteTexture(B),e.deleteTexture(A)}return{buffers:a,programs:h,unchecked:!0,membrane:F,line:g,arrow:D,node:b,label:T,atlas:k,images:M}}function pl(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let l of a.shaders)e.deleteShader(l)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function gl(e,t,r,o,a){let l=Math.max(1,Math.round(t*o)),s=Math.max(1,Math.round(r*o)),c=Math.min(o,Ac),d=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=l,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let p=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!p)return null;let u=p,f=u.getExtension("KHR_parallel_shader_compile"),g=hl(u,d,h,a),D=null,b=0,T=[],k=[],M=!1;function S(){!g||!D||(u.bindTexture(u.TEXTURE_2D,g.atlas),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,D),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.generateMipmap(u.TEXTURE_2D),w(u.TEXTURE_2D))}function w(y){u.texParameteri(y,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(y,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(y,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(y,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE)}let F=1;function B(){let y=g;if(!y||b===0||T.length===0)return;k.length!==T.length&&(u.deleteTexture(y.images),y.images=u.createTexture(),u.bindTexture(u.TEXTURE_2D_ARRAY,y.images),F=Math.floor(Math.log2(b))+1,u.texStorage3D(u.TEXTURE_2D_ARRAY,F,u.RGBA8,b,b,T.length),w(u.TEXTURE_2D_ARRAY),k=T.map(()=>null)),u.bindTexture(u.TEXTURE_2D_ARRAY,y.images),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let I=!1;T.forEach((X,ee)=>{!X||X===k[ee]||(u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,ee,b,b,1,u.RGBA,u.UNSIGNED_BYTE,X),k[ee]=X,I=!0)}),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),I&&u.generateMipmap(u.TEXTURE_2D_ARRAY)}function A(y){y.preventDefault(),g=null}function L(){if(!M)try{g=hl(u,d,h,a),k=[],S(),B(),O.onRestored?.()}catch(y){console.error("[Graph] Could not restore WebGL:",y)}}e.addEventListener("webglcontextlost",A),e.addEventListener("webglcontextrestored",L);function x(y,I){u.bindBuffer(u.ARRAY_BUFFER,y.instances),u.bufferData(u.ARRAY_BUFFER,I.view(),u.DYNAMIC_DRAW)}function _(y){u.useProgram(y.program),u.uniform2f(y.u.u_size??null,t,r)}function C(y,I,X){if(!y.every(Number.isFinite))return[0,0,I,X];let ee=I/t,ge=X/r,Ce=Math.max(0,Math.floor(y[0]*ee)-1),Ct=Math.min(I,Math.ceil(y[2]*ee)+1),St=Math.max(0,Math.floor(y[1]*ge)-1),st=Math.min(X,Math.ceil(y[3]*ge)+1);return Ct<=Ce||st<=St?null:[Ce,X-st,Ct-Ce,st-St]}let O={get organicSupported(){return!!g?.membrane},maxTextureSize:Math.min(4096,u.getParameter(u.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,u.getParameter(u.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(y){D=y,S()},setImages(y,I){y!==b&&(k=[]),b=y,T=I.slice(),B()},ready(){if(M||!g||u.isContextLost()||!g.unchecked)return!0;if(!Rc(u,f,g.programs))return!1;g.unchecked=!1;try{Tc(u,g.programs)}catch(y){throw pl(u,g),g=null,y}return!0},render(y){if(M||!g||u.isContextLost()||!O.ready())return;let I=g,X=1/o;u.viewport(0,0,l,s),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND);let ee=y.membrane,ge=Math.max(ee?.blend??0,.001);function Ce(J,De,ne){let Je=Math.max(1,Math.ceil(ne.count/At)),se=J.data[De];(!se||se.rows<Je)&&(se&&u.deleteTexture(se.texture),se={texture:u.createTexture(),rows:Math.max(Je,2*(se?.rows??0))},J.data[De]=se,u.bindTexture(u.TEXTURE_2D,se.texture),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,At,se.rows,0,u.RGBA,u.FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST)),u.bindTexture(u.TEXTURE_2D,se.texture);let Fe=Math.floor(ne.count/At),Pe=ne.count-Fe*At;if(Fe>0&&u.texSubImage2D(u.TEXTURE_2D,0,0,0,At,Fe,u.RGBA,u.FLOAT,ne.data,0),Pe>0){let Ne=Fe*At*iu;u.texSubImage2D(u.TEXTURE_2D,0,0,Fe,Pe,1,u.RGBA,u.FLOAT,ne.data,Ne)}return se.texture}function Ct(J,De,ne){let Je=Ce(J,ne,De.cells),se=J.pass;u.disable(u.BLEND),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),_(se),u.uniform1i(se.u.u_cells??null,2),u.uniform1i(se.u.u_first??null,3),u.uniform1f(se.u.u_reach??null,mu),u.uniform1f(se.u.u_depthScale??null,.5/(t+r)**2),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,Je),u.bindVertexArray(se.vao);for(let Fe of[0,1])u.bindFramebuffer(u.FRAMEBUFFER,J.fbos[Fe]),u.clearBufferuiv(u.COLOR,0,Cc),u.clearBufferfv(u.DEPTH,0,Sc),De.cells.count!==0&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,J.ids[Fe===0?1:0]),u.uniform1f(se.u.u_skipFirst??null,Fe),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,De.cells.count));return u.disable(u.DEPTH_TEST),u.enable(u.BLEND),Je}function St(J,De,ne){if(!ee)return;let Je=7*ge+2,se=ol(De.field,Je,ee.edgeWidth),Fe=se&&C(se,l,s),Pe=se&&C(se,d,h);if(!Fe||!Pe)return;u.enable(u.SCISSOR_TEST),u.viewport(0,0,d,h),u.scissor(Pe[0],Pe[1],Pe[2],Pe[3]),u.bindFramebuffer(u.FRAMEBUFFER,J.fbo),u.clear(u.COLOR_BUFFER_BIT);let Ne=J.field;x(Ne,De.field),_(Ne),u.uniform1f(Ne.u.u_pad??null,Je),u.uniform1f(Ne.u.u_blend??null,ge),u.uniform1f(Ne.u.u_edge??null,ee.edgeWidth),u.blendFunc(u.ONE,u.ONE),u.bindVertexArray(Ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,De.field.count);let ct=J.cells,un=ct?Ct(ct,De,ne):null;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,l,s),u.scissor(Fe[0],Fe[1],Fe[2],Fe[3]),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);let ye=J.composite;u.useProgram(ye.program),u.uniform2f(ye.u.u_canvas??null,l,s),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,J.texture),u.uniform1i(ye.u.u_field??null,0),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,J.opacity),u.uniform1i(ye.u.u_opacity??null,1),u.uniform1f(ye.u.u_blend??null,ge),u.uniform1f(ye.u.u_dpr??null,o),u.uniform1f(ye.u.u_glow??null,De.glow),ct&&un&&(u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,un),u.uniform1i(ye.u.u_cells??null,2),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,ct.ids[0]),u.uniform1i(ye.u.u_first??null,3),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,ct.ids[1]),u.uniform1i(ye.u.u_second??null,4),u.uniform2f(ye.u.u_size??null,t,r),u.uniform1f(ye.u.u_wall??null,ee.edgeWidth),u.uniform4f(ye.u.u_wallTint??null,...ee.wall),u.uniform1f(ye.u.u_reach??null,mu)),u.bindVertexArray(ye.vao),u.drawArrays(u.TRIANGLES,0,3),u.disable(u.SCISSOR_TEST)}function st(J,De){if(J.field.count>0&&I.membrane&&St(I.membrane,J,De),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),J.lines.count>0){let ne=I.line;x(ne,J.lines),_(ne),u.uniform1f(ne.u.u_halfWidth??null,y.lineHalfWidth),u.uniform1f(ne.u.u_aa??null,X),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,J.lines.count)}if(J.arrows.count>0){let ne=I.arrow;x(ne,J.arrows),_(ne),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLES,0,6,J.arrows.count)}if(J.nodes.count>0){let ne=I.node;x(ne,J.nodes),_(ne),u.uniform1f(ne.u.u_aa??null,X),u.activeTexture(u.TEXTURE0+dl),u.bindTexture(u.TEXTURE_2D_ARRAY,I.images),u.uniform1i(ne.u.u_images??null,dl),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,J.nodes.count)}}if(y.layers.forEach(st),y.labels.count>0&&D){let J=I.label;x(J,y.labels),_(J),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,I.atlas),u.uniform1i(J.u.u_atlas??null,0);let De=y.labelColor;u.uniform3f(J.u.u_color??null,De[0],De[1],De[2]);let ne=y.labelClip;u.uniform4f(J.u.u_clip??null,ne[0],ne[1],ne[2],Ni(ne[2])),u.bindVertexArray(J.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,y.labels.count)}u.bindVertexArray(null),u.disable(u.BLEND)},destroy(){M||(M=!0,e.removeEventListener("webglcontextlost",A),e.removeEventListener("webglcontextrestored",L),g&&!u.isContextLost()&&pl(u,g),g=null,u.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return O}var Dl="static/graphExternalLinks",_l="static/graphConfig",Fl="static/graphLinkImages";function bl(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=.3,l=1.8,s=1,c=.5,d=.5,h=.12,p=.02,u=1e3/60,f=1.5,g=.1,D=.05,b=4,T=.05,k=.8,M=.3;function S(x,_){return typeof x=="number"&&isFinite(x)?x:_}function w(x){var _=Array.isArray(x)?x[0]:x,C=Array.isArray(x)?x[1]:x;return _>0&&C>0?[_/2,C/2]:null}function F(){var x=ei(),_=Zo();return _&&x.startsWith(_.replace(/^\\//,""))&&(x=x.slice(_.replace(/^\\//,"").length),x.startsWith("/")&&(x=x.slice(1))),x}function B(x){var _=document.querySelector(\'script[src="\'+x+\'"]\');return _?Promise.resolve():new Promise(function(C,O){var y=document.createElement("script");y.src=x,y.crossOrigin="anonymous",y.onload=C,y.onerror=O,document.head.appendChild(y)})}function A(x,_){x.textContent=_,x.style.display="flex",x.style.alignItems="center",x.style.justifyContent="center",x.style.color="var(--gray)",x.style.fontSize="0.9rem"}B("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){L()}).catch(function(x){console.error("[Graph] Failed to load libraries:",x);for(var _=document.querySelectorAll(".graph-container"),C=0;C<_.length;C++)A(_[C],"Graph could not load. Check your network connection.")});function L(){var x=window.d3;if(!x){console.error("[Graph] Libraries not loaded");return}var _="graph-visited",C="graph-hide-tags",O=!1;try{O=localStorage.getItem(C)==="true"}catch{}function y(P){O=P;try{localStorage.setItem(C,P?"true":"false")}catch{}}function I(){Fu(),Rn()&&to()}var X=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',ee=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\',ge=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>\';function Ce(P,ue,q,Y,je){var ve=document.createElement("button");return ve.type="button",ve.className=ue,ve.innerHTML=q,ve.setAttribute("data-tooltip",Y),ve.setAttribute("aria-label",Y),ve.addEventListener("click",je),P.appendChild(ve),ve}function Ct(P,ue){var q=Ce(P,"graph-tags-toggle",X,ue?"Show tags":"Hide tags",function(){y(!O),I()});q.setAttribute("aria-pressed",ue?"true":"false"),q.setAttribute("aria-label","Hide tags")}var St=new Map;function st(P,ue){return St.has(P)||St.set(P,fetch(Yr(P+".json")).then(function(q){return q.ok?q.json():{}}).catch(function(q){return console.warn("[Graph] Could not load "+ue+":",q),{}})),St.get(P)}function J(P){return/^https?:\\/\\//i.test(P)?P:Yr(P)}function De(){return new Set(JSON.parse(localStorage.getItem(_)||"[]"))}function ne(P){var ue=De();ue.add(P),localStorage.setItem(_,JSON.stringify(Array.from(ue)))}function Je(P,ue){if(!P)return ue;var q=document.createElement("div");q.style.color=P,q.style.position="absolute",q.style.visibility="hidden",document.body.appendChild(q);var Y=getComputedStyle(q).color;return q.remove(),Y||ue}function se(P){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(P).catch(function(){}),new Promise(function(ue){setTimeout(ue,1500)})])}async function Fe(P,ue,q,Y){var je=!!Y;Y=Y||{};var ve=lt(ue);ve===""&&(ve="index");var no=De();ni(P);function ft(){return q!==void 0&&q!==ct}if(ft())return function(){};var fe=JSON.parse(P.dataset.cfg||"{}");if(Y.baseConfig==="global"||Y.baseConfig==="local"){var yl=await st(_l,"the graph settings");if(ft())return function(){};var ro=yl[Y.baseConfig==="local"?"localGraph":"globalGraph"];ro&&typeof ro=="object"?fe=bl(ro,fe):console.warn("[Graph] No graph settings to start from; using the defaults.")}var dt=fe.display||{},El=fe.forces||{},Al=fe.drag,Tn=fe.hover!==!1,bu=fe.tapAction==="select",xu=S(fe.scale,1),Cl=S(fe.fontSize,.6),Sl=!!fe.focusOnHover,yu=fe.zoom===!0,cr=yu&&(!je||Y.zoom===!0),Eu=$(S(fe.maxZoomOut,25),1,100)/100,Au=$(S(fe.maxZoomIn,400),100,1e4)/100,Cu=!je&&fe.homeButton===!0,Su=!je&&fe.locateButton===!0,wl=!je&&fe.focusCurrent===!0,Mn=typeof fe.homePage=="string"?fe.homePage.trim():"";Mn=lt(Mn.replace(/^\\/+/,"").replace(/\\.md$/i,"")),Mn===""&&(Mn="index");function le(n,i=-1/0,m=1/0){return $(S(dt[n],qr[n]),i,m)}function wu(n){return typeof dt[n]=="boolean"?dt[n]:qr[n]}function mt(n){return S(El[n],vi[n])}var Ln={organic:wu("organic"),organicStyle:dt.organicStyle==="goo"||dt.organicStyle==="cells"?dt.organicStyle:qr.organicStyle,cellSize:le("cellSize",0,60),organicBlend:le("organicBlend",.05,10),organicGlow:le("organicGlow",0,1),linkThickness:le("linkThickness",0),arrows:wu("arrows"),textFadeThreshold:le("textFadeThreshold"),focusOnHover:Sl},Rl=getComputedStyle(document.documentElement),Ru=Rl.getPropertyValue("--bodyFont").trim()||"sans-serif",oo=Cl*15,Tl=se(oo+"px "+Ru),Ml=fe.showExternalLinks!==!1?st(Dl,"external links"):Promise.resolve({}),Ll=fe.showLinkImages!==!1?st(Fl,"link images"):Promise.resolve({}),uo;try{var Tu=await fetchData;uo=new Map;for(var Mu in Tu)uo.set(lt(Mu),Tu[Mu])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var ao=!je&&!!fe.showTags&&fe.tagToggle!==!1,Lu=ao&&O,Bl=await Ml||{},kl=await Ll||{};if(ft())return function(){};for(var me=xi({data:uo,externalLinks:Bl,slug:ve,depth:fe.depth,showTags:!!fe.showTags,hideTags:Lu,removeTags:fe.removeTags||[],nodeSize:le("nodeSize",0),linkImages:kl,imageSize:le("imageSize",.5,5)}),Ge=new Map,fr=0;fr<me.nodes.length;fr++)Ge.set(me.nodes[fr].id,me.nodes[fr]);var Oe=null;if(Array.isArray(Y.initial)&&(Oe=new Set(Y.initial.filter(function(n){return Ge.has(n)}))),Y.positions)for(var Bu in Y.positions){var io=Ge.get(Bu),Bn=Y.positions[Bu];io&&Bn&&isFinite(Bn[0])&&isFinite(Bn[1])&&(io.x=Bn[0],io.y=Bn[1])}function ht(n){return Oe===null||Oe.has(n)}function Il(){return Oe===null?me:{nodes:me.nodes.filter(function(n){return Oe.has(n.id)}),links:me.links.filter(function(n){return Oe.has(n.source.id)&&Oe.has(n.target.id)}),linkKeys:me.linkKeys}}var ku=Math.max(0,mt("linkDistance")),Ut=tr(Y.spacing),pt=ku*Ut,dr={centreStrength:eu(mt("centreForce")),chargeStrength:gi(mt("repelForce")),linkStrength:eu(mt("linkForce")),linkDistance:pt,lengthScale:Ut};if(await Tl,ft())return function(){};var vt={};function Iu(){var n=getComputedStyle(document.documentElement);function i(m,v){return ri(Je(n.getPropertyValue(m).trim(),v))}vt.secondary=i("--secondary","#c792ea"),vt.tertiary=i("--tertiary","#82aaff"),vt.gray=i("--gray","#6c6c6c"),vt.lightgray=i("--lightgray","#d4d4d4"),vt.dark=i("--dark","#1a1a1a"),vt.light=i("--light","#f5f5f5")}Iu();var Q=P.offsetWidth,Z=P.offsetHeight||250,lo=Math.min(window.devicePixelRatio||1,vl),oe=document.createElement("canvas");oe.style.display="block",oe.style.touchAction="none",P.appendChild(oe);var $e=null;try{$e=gl(oe,Q,Z,lo,Ln.organic?Ln.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!$e)return oe.remove(),A(P,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Ln.organic=Ln.organic&&$e.organicSupported;var so=null,co=null;if(Cu||Su||ao){var Wt=document.createElement("div");Wt.className="graph-controls",P.appendChild(Wt),Cu&&(so=Ce(Wt,"graph-home",ee,"Go to the home page",Ma)),Su&&(co=Ce(Wt,"graph-locate",ge,"Go to the current page",La)),ao&&Ct(Wt,Lu)}var ae=dt.lens==="focus"||dt.lens==="scroll"?dt.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",fo=Tn&&ae==="focus",mo=le("lensMagnification",1,16),Ue=mo,ho=le("lensReach",0),po=le("lensPull",0,.9),Pu=ho>0?1-po:1,Nu=le("lensTransition",0),Ht=le("lensSpread",0,200),Gu=le("nodeSpacing",0,1e3),Ou=le("lensEdgePan",0,1e3),Pl=le("hoverLinkSlack",0),Uu=le("hoverShift",0,4),Wu=le("hoverEdgeBias",0,8),Nl=le("hoverFade",0),Hu=le("hoverDelay",0),Gl=le("scrollSpeed",.1,10),Ol=Math.max(0,mt("hoverRestHold")),Ul=Math.max(0,mt("hoverFocusHold")),mr=Math.max(0,mt("hoverSettleFade")),vo=Math.max(0,mt("stopAfter"))*1e3,zu=$(mt("stopEnergy"),0,100)/100,Xu=le("lensLinkPull",0,.9),Wl=le("lensLinkPullRadius",0),Hl=Math.min(.9,Xu*l),kn=le("lensInset",0,Math.min(Q,Z)/3),an={hideScale:le("lensHideScale",0,1),labelRadius:le("lensLabelRadius",0)},zl=1-le("lensSmoothing",0,.95),go=or(Ue,s),Xl=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),zt=!1,hr=0,Yu=pi(me.nodes.map(function(n){return n.text}),oo,Ru,lo,$e.maxTextureSize,pu(Ue*rn(2)),le("labelWidth",0)*oo);$e.setLabelAtlas(Yu.canvas);function Do(n){var i=vt[n.tint];n.stroke=i,n.fill=n.hollow||n.imageLayer!=null?vt.light:i}for(var pr=[],et=new Map,vr=0;vr<me.nodes.length;vr++){var gt=me.nodes[vr],ju=gt.tag||gt.external,_o={sim:gt,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:gt.external?du:rl,tint:gt.id===ve||gt.external?"secondary":no.has(gt.id)||gt.tag?"tertiary":"gray",hollow:ju,fill:null,stroke:null,strokeFactor:ju?.25:0,label:Yu.rects[vr],active:!1,highlight:0,labelPin:0,reveal:1};Do(_o),pr.push(_o),et.set(gt.id,_o)}for(var ln=pr.filter(function(n){return!!n.sim.image}).slice(0,$e.maxImageLayers),Fo=0,bo=0;bo<ln.length;bo++)Fo=Math.max(Fo,ln[bo].sim.radius);var Vu=fi(Fo*Ue*rn(2),lo,ln.length),xo=ln.map(function(){return null}),gr=!1;ln.forEach(function(n,i){mi(J(n.sim.image)).then(function(m){if(!(jn||!m)){var v=di(m,Vu,{shape:n.shape===du?"diamond":"disc",ring:h});v&&(xo[i]=v,gr=!0,Jt())}})});function Yl(){$e.setImages(Vu,xo),ln.forEach(function(n,i){xo[i]&&(n.imageLayer=i,n.strokeFactor=h,Do(n))})}for(var Dr=0,yo=0;yo<me.nodes.length;yo++)Dr=Math.max(Dr,me.nodes[yo].radius);var jl=me.links.map(function(n){var i=me.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:et.get(n.source.id),target:et.get(n.target.id),drawLine:!(i&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),sn,_e,Te,Ke;function $u(){sn=Il(),_e=sn.nodes,Te=pr.filter(function(n){return ht(n.sim.id)}),Ke=jl.filter(function(n){return ht(n.source.sim.id)&&ht(n.target.sim.id)})}var re,Ku,cn,_r,Fr;function qu(){re=tu(x,sn,dr),re.stop(),Ku=re.force("link"),cn=sn.links.map(function(){return pt}),_r=cn.slice(),Fr=!0,Pt=null,Yn=!0}$u(),qu();var j={mode:ae,width:Q,height:Z,margin:kn,cx:Q/2,cy:Z/2,magnification:ae==="focus"?1:Ue,mix:ae==="focus"?{magnification:Ue,amount:0}:null},In=[Q/2,Z/2],Rt=1,tt=null,fn=ae==="focus"?0:1,dn=fn,Pn=new Map,Tt=!0,We=!0,W={k:1,x:Q/2,y:Z/2},mn=!0,Ee=null,he=[0,0],Se=null,nt=null,br=!1,Xt=1,Yt=1,ke=null,jt=1,we=null,rt=null;function hn(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=0;i<_e.length;i++){var m=_e[i];m.x<n.minX&&(n.minX=m.x),m.x>n.maxX&&(n.maxX=m.x),m.y<n.minY&&(n.minY=m.y),m.y>n.maxY&&(n.maxY=m.y)}return n}function Nn(){var n=hn();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Vl(n){return Math.min(Dr*rn(n),Math.min(Q,Z)/8)}function Qu(n,i){var m=2*(kn+Math.min(i,Math.min(Q,Z)/8)),v=Math.max(Q-m,1)/Math.max(n.maxX-n.minX,1),E=Math.max(Z-m,1)/Math.max(n.maxY-n.minY,1);return $(Math.min(v,E,1)*xu,e,t)}function $l(n){if(!(Gu>0)||_e.length<2)return 0;var i=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),m=Math.min(Gu/Math.sqrt(i/_e.length),1)*xu;return $(m,e,t)}function Eo(n,i){return Math.max(n/2-kn-Vl(i),1)/i}function xr(n,i,m,v,E,R){var N=Eo(v,E);return m-i<=2*N?R?$(n,m-N,i+N):(i+m)/2:$(n,i+N,m-N)}function Zu(n,i,m){return nt?[xr(nt[0],n.minX,n.maxX,Q,i,m),xr(nt[1],n.minY,n.maxY,Z,i,m)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function Gn(){return[(Q/2-W.x)/W.k,(Z/2-W.y)/W.k]}var Ju=!!Y.stableFit;function Kl(n){var i=Math.max(Q/2-kn,1),m=Math.max(Z/2-kn,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-i),minY:Math.min(isFinite(n.minY)?n.minY:0,-m),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,i),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,m)}}function Ao(n){var i=n||hn();if(Ju&&(i=Kl(i)),!isFinite(i.minX))return br=!1,{k:Xt,base:1,x:Q/2,y:Z/2};var m=Qu(i,0);m=Qu(i,Dr*rn(m));var v=m;m=Math.max(m,$l(i));var E=Co(m);br=E>v*(1+1e-6);var R=ae==="scroll"&&Ee?Ee:Zu(i,E);return{k:E,base:m,x:Q/2-E*R[0],y:Z/2-E*R[1]}}function Co(n){return $(n*Xt,e,t)}function ql(n){if(Xt===Yt)return we||(ke=null),!1;var i=mn?1:Vr(M,n),m=Math.exp(de(Math.log(Xt),Math.log(Yt),i));return Math.abs(m/Yt-1)<.001&&(m=Yt),Xt=m,!0}function ea(n){var i=rr(j,ke.screen[0],ke.screen[1]);return[ke.world[0]+(Q/2-i[0])/n,ke.world[1]+(Z/2-i[1])/n]}function ta(n,i){if(Yt=$(n,Eu,Au),ke=null,i){var m=Dt(i[0],i[1]);isFinite(m[0])&&isFinite(m[1])&&(ke={screen:i,world:m})}ke&&(rt=null,Se=null),ie()}function na(n,i,m){return n<m?-Re(0,1,(m-n)/m):n>i-m?Re(0,1,(n-(i-m))/m):0}function Ql(n,i){if(br)return!0;if(!n||!(W.k>0)||!isFinite(i.minX))return!1;var m=Gn(),v=Eo(Q,W.k),E=Eo(Z,W.k);return i.minX<m[0]-v||i.maxX>m[0]+v||i.minY<m[1]-E||i.maxY>m[1]+E}function Zl(n,i,m){if(!(Ou>0)||!Ie||!zt||ze)return!1;var v=Math.min(Ou,Math.min(Q,Z)/3),E=na(Ie[0],Q,v),R=na(Ie[1],Z,v);if(E===0&&R===0||!Ql(i,m))return!1;var N=k*Math.min(Q,Z)*n/1e3/Math.max(W.k,1e-9),U=nt||Gn(),G=[xr(U[0]+E*N,m.minX,m.maxX,Q,W.k,i),xr(U[1]+R*N,m.minY,m.maxY,Z,W.k,i)];nt=G;var V=Math.abs(G[0]-U[0])+Math.abs(G[1]-U[1])>1e-9;return V&&(rt=null),V}function ra(){return!rt||!It(rt)?!1:(nt=[rt.x,rt.y],!0)}function Jl(n){var i=mn?1:Vr(zl,n),m=mn?1:n/Nu,v=!1,E=.15;tt&&(tt.t=mn?1:on(tt.t,1,n/tt.ms),es(de(tt.from,tt.to,Re(0,1,tt.t))),tt.t>=1&&(tt=null,He&&Tr()),v=!0,We=!0);var R=ql(n);if(R&&(v=!0,We=!0),mn){ra();var N=Ao();On(N.k,N.x,N.y),jt=N.base,v=!0,We=!0}else if(ae==="scroll"){if(Se&&!z){var U=Ee||Nn(),G=So(Se.at()),V=de(U[0],G[0],i),te=de(U[1],G[1],i);Ee=[V,te],Se.reached||(We=!0),Math.hypot(G[0]-V,G[1]-te)*W.k*Ue<.5&&(Ee=Se.release?null:G,Se.hold?Se.reached=!0:Se=null)}var H=He||at()?jt:de(jt,Ao().base,E);jt=H;var K=Co(H);ke&&(Ee=So(ea(K)));var Ae=Ee||Nn();On(K,Q/2-K*Ae[0],Z/2-K*Ae[1])&&(v=!0)}else{var be=ce||at()&&!ze,xe=hn(),Le=Zl(n,be,xe);Le&&(We=!0);var Be=ra(),xt=Ao(xe),Fn=be?jt:de(jt,xt.base,E);jt=Fn;var Qe=Co(Fn);if(ke&&(nt=ea(Qe)),!be||Le||R||ke||Be)if(nt){var Ze=Zu(xe,Qe,be),Vn=Q/2-Qe*Ze[0],Xe=Z/2-Qe*Ze[1],$n=be&&!Be||Le||ke;($n?On(Qe,Vn,Xe):On(Qe,de(W.x,Vn,E),de(W.y,Xe,E)))&&(v=!0)}else On(Qe,de(W.x,xt.x,E),de(W.y,xt.y,E))&&(v=!0)}if(ae==="focus"){var en=Ri(j,In[0],In[1]),it=ce?1:i,Kn=de(j.cx,en[0],it),qn=de(j.cy,en[1],it),tn=de(j.magnification,Rt,i);(Math.abs(tn-Rt)<.001||fn>=1)&&(tn=Rt);var bn=on(fn,dn,m);(Math.abs(Kn-j.cx)>.01||Math.abs(qn-j.cy)>.01||bn!==fn||tn!==j.magnification)&&(v=!0,We=!0),j.cx=Kn,j.cy=qn,fn=bn,j.magnification=tn,j.mix.amount=Re(0,1,fn)}else if(!z&&(he[0]!==0||he[1]!==0)){oa(he[0]*n,he[1]*n);var Qn=Math.pow(.94,n/16);he[0]*=Qn,he[1]*=Qn,Math.hypot(he[0],he[1])<.01&&(he=[0,0]),v=!0}var Nr=!Xl||zt||z?1:0,Zn=on(hr,Nr,m);return Zn!==hr&&(v=!0),hr=Zn,mn=!1,v}function es(n){Ue=n,go=or(n,s),j.mix?j.mix.magnification=n:j.magnification=n}function On(n,i,m){var v=Math.abs(n-W.k)>W.k*1e-4||Math.abs(i-W.x)>.01||Math.abs(m-W.y)>.01;return W={k:n,x:i,y:m},v}function So(n){var i=hn();return isFinite(i.minX)?[$(n[0],i.minX,i.maxX),$(n[1],i.minY,i.maxY)]:n}function oa(n,i){Ee||(Ee=Nn());var m=Gl/(W.k*Ue),v=[Ee[0]-n*m,Ee[1]-i*m];Ee=So(v),We=!0,Ee[0]!==v[0]&&(he[0]=0),Ee[1]!==v[1]&&(he[1]=0)}function Dt(n,i){var m=rr(j,n,i);return[(m[0]-W.x)/W.k,(m[1]-W.y)/W.k]}var Me=null,Un=[],ot=!0,z=null,ce=null,yr=!1,Mt=!1,_t=null,Lt=new Set,He=null,Ie=null,ut=null,Er=0,wo=!1,Wn=null,ua=0,pn=0,Vt=null;$e.onRestored=ie;function vn(){return Me!==null&&et.get(Me)||null}function at(){return Mt&&!Br?null:vn()}var Ro=null,Ar=new Set;function To(){var n=at();n!==Ro&&(ut=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,Tr(),Hn(),$t(.2),ie())}function aa(){Mt&&(Mt=!1,rt=null,To())}function $t(n){re.alpha()<n&&(re.alpha(n),Lo())}var Mo=performance.now(),Cr=[0,0],Sr=[1/0,1/0];function Lo(){Mo=performance.now(),Cr=[0,0],Sr=[1/0,1/0]}function ia(n,i){var m=Math.min(mr,vo),v=vo>0?nr(i-Mo,vo-m,m):1;return Math.min(v,nr(i-Sr[n],0,mr))}function ts(n){if(zu>0){for(var i=!!(at()||ce),m=i?Lt:null,v=[0,0],E=0;E<_e.length;E++){var R=_e[E],N=(R.vx||0)*(R.vx||0)+(R.vy||0)*(R.vy||0);isFinite(N)&&(v[m&&m.has(R.id)?0:1]+=N)}for(var U=0;U<2;U++)v[U]>Cr[U]?Cr[U]=v[U]:Sr[U]===1/0&&v[U]<zu*Cr[U]&&(Sr[U]=n)}}function Hn(){var n=at();n!==Ro&&Ar.clear(),Ro=n;var i=ce||(n?n.sim:null);_t&&_t!==i&&(_t.fx=null,_t.fy=null),i&&i!==_t&&(i.fx=i.x,i.fy=i.y),_t=i,re.isolate(n||ce?Lt:new Set,!ce),re.focusCentre(n||ce?ut:null),re.alphaTarget(ce?.3:n?.18:0),Lo(),Yn=!0}function Bo(){Wn=null,pn&&(clearTimeout(pn),pn=0);var n=Vt;Vt=null,n&&n!==_t&&n!==ce&&n!==bt&&(n.fx=null,n.fy=null)}function ko(n){if(n===null||n===Me||Hu<=0){var i=Wn!==null;Ve(n),i&&(oe.style.cursor=Kt(vn()));return}var m=performance.now();if(n!==Wn){Bo(),Wn=n,ua=m;var v=et.get(n)||null;oe.style.cursor=Kt(v),v&&v.sim.fx==null&&(Vt=v.sim,Vt.fx=Vt.x,Vt.fy=Vt.y)}var E=ua+Hu-m;if(E<=0){Ve(n);return}pn||(pn=setTimeout(function(){pn=0,ie()},E))}function Ve(n){if(Bo(),n!==Me){Me=n,Lt=vu(Te,Ke,n);var i=vn();ut=i&&isFinite(i.sim.x)&&isFinite(i.sim.y)?[i.sim.x,i.sim.y]:null,ae==="scroll"&&n!==null&&!Ee&&(Ee=Nn()),Tr(),Hn(),$t(.2),ae==="focus"&&(oe.style.cursor=Kt(vn())),ie(),typeof Y.onHover=="function"&&Un.push(n)}}function ns(n,i){var m=Q/2,v=Z/2,E=uu(i[0]-n[0],(n[0]+i[0])/2-m,m,Wu),R=uu(i[1]-n[1],(n[1]+i[1])/2-v,v,Wu);if(!(E===0&&R===0)){var N=Dt(n[0],n[1]),U=Dt(n[0]+E,n[1]+R),G=(N[0]-U[0])*Uu,V=(N[1]-U[1])*Uu;if(!(!isFinite(G)||!isFinite(V)||G===0&&V===0)){for(var te=0;te<Te.length;te++)if(Te[te].active){var H=Te[te].sim;H.x+=G,H.y+=V,H.fx!=null&&(H.fx+=G),H.fy!=null&&(H.fy+=V)}ut&&(ut=[ut[0]+G,ut[1]+V],re.focusCentre(ut)),Tt=!0,We=!0,ie()}}}function la(n){return!(typeof Y.canOpen=="function"&&!Y.canOpen(n))}function Kt(n){return n&&la(n.sim.id)?"pointer":""}function sa(n){la(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Yr(n.id))}function gn(n){var i=oe.getBoundingClientRect();return[n.clientX-i.left,n.clientY-i.top]}function Dn(n){return Du(Te,n[0],n[1],vn())}function Io(n){var i=sl(Te,Ke,n[0],n[1],vn(),Pl);return i?i.sim.id:null}function rs(){return Io([j.cx,j.cy])}function ca(n){return Me!==null&&!(n&&Lt.has(n.sim.id))}function fa(n){if(oe.setPointerCapture)try{oe.setPointerCapture(n)}catch{}}function da(n){if(z&&n.pointerId!==z.id){n.pointerType==="touch"&&os(n);return}if(!(z||n.pointerType==="mouse"&&n.button!==0)){Jt();var i=gn(n);Ie=i,n.pointerType!=="touch"&&(zt=!0);var m=Dn(i),v=ae==="focus"&&n.pointerType!=="touch"&&ca(m);aa(),z={id:n.pointerId,start:i,last:i,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ae==="scroll"&&Math.hypot(he[0],he[1])>p,clearsOnly:v},he=[0,0],fa(n.pointerId),ae==="focus"?(In=i,ze||(dn=1,Rt=Pu),v?Ve(null):(m&&Al&&n.pointerType==="mouse"&&(ce=m.sim,Hn(),$t(.3)),(Tn||ce)&&Ve(m?m.sim.id:null))):(Se=null,Tn&&!bu&&(yr=!0),ie())}}function ma(n){if(pa(n)){us(n);return}Jt();var i=gn(n),m=Ie;if(Ie=i,!z||n.pointerId!==z.id){if(n.pointerType==="touch")return;zt||ie(),zt=!0;var v=!1;if(Mt&&ae==="focus"){var E=Dn(i);if(!E||!Lt.has(E.sim.id)){oe.style.cursor=Kt(E);return}aa(),v=!0,fo||Ve(null)}if(!fo){oe.style.cursor=Kt(Dn(i));return}var R=Me;ko(Io(i)),m&&!v&&Me!==null&&Me===R&&ns(m,i);return}var N=i[0]-z.last[0],U=i[1]-z.last[1],G=Math.max(n.timeStamp-z.lastTime,1);z.last=i,z.lastTime=n.timeStamp,Math.hypot(i[0]-z.start[0],i[1]-z.start[1])>6&&(z.moved=!0),ae==="focus"?In=i:z.moved&&(oa(N,U),he=[.7*he[0]+.3*N/G,.7*he[1]+.3*U/G]),ie()}function wr(n){if(pa(n)){as(n);return}if(!(!z||n.pointerId!==z.id)){Jt();var i=gn(n),m=!z.moved&&!z.stopsFling&&!z.clearsOnly&&n.timeStamp-z.startTime<500;if(n.timeStamp-z.lastTime>80&&(he=[0,0]),ce&&(ce=null,Hn()),z=null,ae==="focus"&&n.pointerType!=="mouse"&&(dn=0,Rt=1),n.type==="pointerup"&&m){var v=Dn(i);if(ae==="scroll"&&bu){if(v&&v.sim.id===Me)sa(v.sim);else if(ca(v))Ve(null);else if(v){Ve(v.sim.id);var E=v.sim;Se={at:function(){return[E.x,E.y]},hold:!0}}else{Ve(null);var R=Dt(i[0],i[1]);isFinite(R[0])&&isFinite(R[1])&&(Se={at:function(){return R}})}Se&&(he=[0,0])}else v&&sa(v.sim)}if(ae!=="scroll"&&(n.pointerType==="touch"||!Tn)&&Ve(null),!fo&&n.pointerType!=="touch"){var N=Kt(Dn(i));N&&(oe.style.cursor=N)}ie()}}function os(n){if(!(!cr||we||ce)){var i=gn(n),m=ha(z.last,i),v=Dt(m[0],m[1]);!isFinite(v[0])||!isFinite(v[1])||(Jt(),we={id:n.pointerId,at:i,d0:Math.max(va(i),1),z0:Xt,world:v},z.moved=!0,he=[0,0],Se=null,rt=null,fa(n.pointerId),ga())}}function ha(n,i){return[(n[0]+i[0])/2,(n[1]+i[1])/2]}function pa(n){return!!we&&(n.pointerId===z.id||n.pointerId===we.id)}function va(n){return Math.hypot(n[0]-z.last[0],n[1]-z.last[1])}function us(n){var i=gn(n);n.pointerId===we.id?we.at=i:(z.last=i,z.lastTime=n.timeStamp),ga()}function ga(){var n=va(we.at);Xt=Yt=$(we.z0*n/we.d0,Eu,Au),ke={screen:ha(z.last,we.at),world:we.world},We=!0,ie()}function as(n){n.pointerId===z.id&&(z.id=we.id,z.start=z.last=we.at,z.startTime=z.lastTime=n.timeStamp),we=null,ke=null,he=[0,0],ie()}function Rr(n){n.preventDefault();var i=n.deltaMode===1?.05:n.deltaMode?1:.002,m=-n.deltaY*i*(n.ctrlKey?10:1);!isFinite(m)||m===0||ta(Yt*Math.pow(2,m),gn(n))}function Da(n){z||n.pointerType==="touch"||(Ie=null,zt=!1,ie(),ae==="scroll"?oe.style.cursor="":Mt||ko(null))}function _a(n){ae!=="focus"||n.pointerType==="touch"||z&&n.pointerId===z.id||(_n=[n.clientX,n.clientY],Fa=!!Wt&&n.target instanceof Node&&Wt.contains(n.target),ba())}var Fa=!1;function ba(){if(_n){var n=oe.getBoundingClientRect(),i=n.left,m=n.top,v=n.left+n.width,E=n.top+n.height;if(ze&&ze.box){var R=n.left+n.width/2,N=n.top+n.height/2;i=R-ze.box[0],v=R+ze.box[0],m=N-ze.box[1],E=N+ze.box[1]}var U=Zr(_n[0],_n[1],i,m,v,E),G,V;ze?(G=1-ze.pull*ou(U,ho),V=0):Fa?(G=1,V=0):(G=U>0?1-po*ou(U,ho):Pu,V=U>0?0:1),!(V===0&&dn===0&&G===1&&Rt===1)&&(In=[_n[0]-n.left,_n[1]-n.top],Rt=G,dn=V,ie())}}function xa(){z||(zt=!1,dn=0,Rt=1,ie())}oe.addEventListener("pointerdown",da),oe.addEventListener("pointermove",ma),oe.addEventListener("pointerup",wr),oe.addEventListener("pointercancel",wr),oe.addEventListener("pointerleave",Da),cr&&oe.addEventListener("wheel",Rr,{passive:!1}),window.addEventListener("pointermove",_a,{passive:!0}),document.documentElement.addEventListener("mouseleave",xa);var ya=hu(),Po={x:j.cx,y:j.cy,radius:an.labelRadius},qt={nodes:Te,links:Ke,hoveredId:null,options:Ln,palette:vt,bounds:{width:Q,height:Z,padding:4},labelClip:Po,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ae==="scroll"&&Ht>0};function is(){if(ae==="scroll"||Ar.size===0||!at()||!(W.k>0)){re.focusBounds(null);return}var n=ki(j,go);re.focusBounds([(n[0]-W.x)/W.k,(n[1]-W.y)/W.k,(n[2]-W.x)/W.k,(n[3]-W.y)/W.k],Ar)}function No(n){var i=Q<=Z?An(j,j.cx+n,j.cy):An(j,j.cx,j.cy+n);return{radius:Math.hypot(i.x-j.cx,i.y-j.cy),scale:i.scale}}function Go(n){var i=Q<=Z?rr(j,j.cx+n,j.cy):rr(j,j.cx,j.cy+n);return Math.hypot(i[0]-j.cx,i[1]-j.cy)}function ls(n){if(ae!=="scroll"||!(Ht>0)||!n)return null;var i=[],m=0;if(Lt.forEach(function(H){var K=et.get(H);K&&H!==n.sim.id&&(i.push(K.sim),m=Math.max(m,K.sim.radius))}),i.length===0)return null;var v=rn(W.k),E=m*v,R=n.sim.radius*v*Ue,N=Go(R+.75*Ht),U=Go(R+.75*Ht+E*No(N).scale),G=ss(),V=an.hideScale>0?or(Ue,an.hideScale):.9,te=Ai(i.length,{inner:U,shown:.95*Math.max(go,V)*G,hidden:an.hideScale>0?or(Ue,ru(an.hideScale))*cs():0,spacing:Ht/Ue+2*E,fits:function(H){var K=No(H);return 2*Math.PI*K.radius/(Ht+2*E*K.scale)},next:function(H){var K=No(H);return Go(K.radius+Ht+2*E*K.scale)}});return te.length===0?null:{hub:n.sim,slots:Ci(n.sim,i,te.map(function(H){return H.count})),radii:te.map(function(H){return H.radius}),world:te.map(function(H){return H.radius/W.k})}}function ss(){return Math.max(Math.min(Q,Z)/2-En(j),1)}function cs(){var n=En(j);return Math.max(Math.hypot(Q/2-n,Z/2-n),1)}function Tr(){He=ls(at()),He?re.focusRing(He.hub,He.slots,He.world):re.focusRing(null,null,[]),Tt=!0,We=!0}function fs(){if(Tt){Tt=!1;var n=We;We=!1;var i=at()?Hl:Xu*(j.mix?j.mix.amount:1),m=!!He&&W.k>0;if(!(i===0&&Fr&&!m)){Pn.clear();var v=at();v?Pn.set(v.sim.id,1):i>0&&al(Te,j.cx,j.cy,Wl,Pn);for(var E=0,R=0;R<sn.links.length;R++){var N=sn.links[R],U=null;m&&(N.source===He.hub?U=He.slots.get(N.target.id):N.target===He.hub&&(U=He.slots.get(N.source.id)));var G=U?He.world[U.ring]:yi(pt,i,Pn.get(N.source.id)||0,Pn.get(N.target.id)||0);_r[R]=G,E=Math.max(E,Math.abs(G-cn[R]))}if(E>r*Math.max(pt,1)){var V=cn;cn=_r,_r=V,Fr=i===0&&!m,Ku.distance(function(te,H){return cn[H]}),n&&$t(o)}}}}var Ea=Math.max(0,S(Y.revealFade,600)),Mr=!1,Bt=[],Ft=new Set,Qt=null,Lr=[],kt=[],zn=null,Oo=0,qe=null,Xn=!1,ze=null,_n=null;function Aa(n,i){return typeof n=="string"?n:typeof n=="function"?n(i):n&&typeof n=="object"?n[i]:null}function It(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function Ca(){for(var n=0,i=0,m=0,v=0;v<_e.length;v++)It(_e[v])&&(n+=_e[v].x,i+=_e[v].y,m++);return m>0?[n/m,i/m]:null}function ds(n,i,m,v,E){if(n.vx=0,n.vy=0,!It(n)){if(v){var R=Dt(Q/2,Z/2);if(isFinite(R[0])&&isFinite(R[1])){var N=Math.random()*2*Math.PI,U=1/Math.max(W.k,1e-9);n.x=R[0]+Math.cos(N)*U,n.y=R[1]+Math.sin(N)*U;return}}var G=i!=null&&ht(i)?Ge.get(i):null;if(!It(G)){G=null;for(var V=0;V<me.links.length&&!G;V++){var te=me.links[V],H=te.source===n?te.target:te.target===n?te.source:null;H&&ht(H.id)&&It(H)&&(G=H)}}var K,Ae,be,xe;if(G)Ae=G.x,be=G.y,K=E&&Math.hypot(Ae-E[0],be-E[1])>=1?Math.atan2(be-E[1],Ae-E[0]):Math.random()*2*Math.PI,K+=(Math.random()-.5)*(Math.PI/1.5),xe=G.radius+n.radius+4;else{var Le=hn();Ae=E?E[0]:0,be=E?E[1]:0,K=Math.random()*2*Math.PI,xe=isFinite(Le.minX)?Math.hypot(Le.maxX-Le.minX,Le.maxY-Le.minY)/2+Math.max(pt,30):Math.random()*10}if(n.x=Ae+Math.cos(K)*xe,n.y=be+Math.sin(K)*xe,m&&G){var Be=Math.max(.6*pt,3*(G.radius+n.radius))/1.5;n.vx=Math.cos(K)*Be,n.vy=Math.sin(K)*Be}}}function Sa(n){var i=re.alpha();re.stop(),$u(),qt.nodes=Te,qt.links=wa(),qu(),re.alpha(Math.max(i,n)),Lt=vu(Te,Ke,Me),Tr(),Hn(),ie()}function ms(){if(Bt.length!==0){var n=Bt;if(Bt=[],Oe===null){for(var i=0;i<n.length;i++)n[i].resolve();return}for(var m=Ca(),v=0,E=0;E<n.length;E++){var R=n[E],N=R.ids,U={nodes:[],whenSeen:R.whenSeen,pending:R.whenSeen,resolve:R.resolve};if(kt.push(U),R.whenSeen){Lr.push({request:R,wait:U});continue}for(var G=0;G<N.length;G++){var V=N[G],te=Ge.get(V);if(!(!te||Oe.has(V))){var H=!!R.pop;ds(te,Aa(R.from,V),H,!!R.centre,m),Oe.add(V),kr.add(V),Ar.add(V);var K=et.get(V);K.revealMs=Math.max(0,S(R.fade,Ea)),K.revealPop=H,K.highlight=0,K.reveal=K.revealMs>0?0:1,K.reveal<1&&(Mr=!0),U.nodes.push(K),v++}}}!Qt&&Lr.length>0&&Ra(),v!==0&&Sa(.3)}}function wa(){return Ft.size===0?Ke:Ke.filter(function(n){return!Ft.has(n.source)&&!Ft.has(n.target)})}function Ra(){var n=Lr.shift(),i=new Map,m=[];function v(Jn){var yt={};for(var Pa in Jn)yt[Pa]=Jn[Pa];return delete yt.index,yt.vx=0,yt.vy=0,yt.fx=null,yt.fy=null,i.set(Jn.id,yt),m.push(yt),yt}for(var E=[],R=0;R<_e.length;R++){var N=_e[R];if(It(N)){var U=v(N);U.fx=N.x,U.fy=N.y,E.push([N,N.x,N.y])}}for(var G=[],V=n.request,te=0;te<V.ids.length;te++){var H=V.ids[te];!Ge.has(H)||Oe.has(H)||i.has(H)||(v(Ge.get(H)),G.push(H))}for(var K=new Map,Ae=0;Ae<me.links.length;Ae++){var be=me.links[Ae],xe=be.source.id,Le=be.target.id;!i.has(xe)||!i.has(Le)||(K.has(xe)||K.set(xe,[]),K.has(Le)||K.set(Le,[]),K.get(xe).push(Le),K.get(Le).push(xe))}for(var Be=Ca(),xt=hn(),Fn=new Set(E.map(function(Jn){return Jn[0].id})),Qe=0;Qe<G.length;Qe++){for(var Ze=i.get(G[Qe]),Vn=Aa(V.from,Ze.id),Xe=Fn.has(Vn)?i.get(Vn):null,$n=K.get(Ze.id)||[],en=0;en<$n.length&&!Xe;en++)Fn.has($n[en])&&(Xe=i.get($n[en]));var it;if(Xe){it=Be&&Math.hypot(Xe.x-Be[0],Xe.y-Be[1])>=1?Math.atan2(Xe.y-Be[1],Xe.x-Be[0]):Math.random()*2*Math.PI,it+=(Math.random()-.5)*(Math.PI/1.5);var Kn=Xe.radius+Ze.radius+4;Ze.x=Xe.x+Math.cos(it)*Kn,Ze.y=Xe.y+Math.sin(it)*Kn}else{it=Math.random()*2*Math.PI;var qn=isFinite(xt.minX)?Math.hypot(xt.maxX-xt.minX,xt.maxY-xt.minY)/2+Math.max(pt,30):Math.random()*10;Ze.x=(Be?Be[0]:0)+Math.cos(it)*qn,Ze.y=(Be?Be[1]:0)+Math.sin(it)*qn}Fn.add(Ze.id)}for(var tn=[],bn=0;bn<me.links.length;bn++){var Qn=me.links[bn],Nr=i.get(Qn.source.id),Zn=i.get(Qn.target.id);Nr&&Zn&&tn.push({source:Nr,target:Zn})}var Xo=tu(x,{nodes:m,links:tn,linkKeys:me.linkKeys},dr);Xo.stop(),Xo.alpha(1),Qt={sim:Xo,copyById:i,fresh:G,shown:E,job:n}}function hs(){if(Qt){var n=Qt.sim,i=performance.now()+b;do n.tick();while(n.alpha()>=D&&performance.now()<i);n.alpha()<D&&ps()}}function ps(){var n=Qt;Qt=null;for(var i=0,m=0,v=0;v<n.shown.length;v++)i+=n.shown[v][0].x-n.shown[v][1],m+=n.shown[v][0].y-n.shown[v][2];n.shown.length>0&&(i/=n.shown.length,m/=n.shown.length);for(var E=n.job.request,R=n.job.wait,N=0,U=0;U<n.fresh.length;U++){var G=n.fresh[U];if(!Oe.has(G)){var V=Ge.get(G),te=n.copyById.get(G);V.x=te.x+i,V.y=te.y+m,V.vx=0,V.vy=0,Oe.add(G);var H=et.get(G);H.revealMs=Math.max(0,S(E.fade,Ea)),H.revealPop=!!E.pop,H.highlight=0,H.reveal=0,Ft.add(H),R.nodes.push(H),N++}}R.pending=!1,N>0&&(ae==="scroll"?!Ee&&!Se&&(Ee=Gn()):nt||(nt=Gn()),Sa(T)),Lr.length>0&&Ra(),ie()}function vs(){var n=!1;Ft.forEach(function(i){var m=i.screen,v=i.sim.radius*m.scale;m.x+v<0||m.y+v<0||m.x-v>Q||m.y-v>Z||(Ft.delete(i),i.reveal=i.revealMs>0?0:1,i.reveal<1&&(Mr=!0),n=!0)}),n&&(qt.links=wa(),ot=!0)}function gs(){for(var n=[],i=0;i<kt.length;i++){var m=kt[i],v=!m.pending&&m.nodes.every(function(E){return E.reveal>=1||Ft.has(E)});v?m.resolve():n.push(m)}kt=n}function Ds(n){if(!Mr)return!1;for(var i=!1,m=0;m<Te.length;m++){var v=Te[m];v.reveal>=1||Ft.has(v)||(v.reveal=on(v.reveal,1,n/v.revealMs),v.reveal<1&&(i=!0))}return Mr=i,!0}var bt=null;function Ta(){bt&&bt!==_t&&bt!==ce&&(bt.fx=null,bt.fy=null),bt=null}function _s(n){Xn=!1;var i=zn!==null&&ht(zn)?Ge.get(zn):null;if(!i||!It(i)||!Ie||z||!(Oo>0)||i===_t||i===ce){Ta();return}bt!==i&&Ta(),bt=i;var m=Ie[0],v=Ie[1];qe&&(m=Q/2+qe[0]*Math.tanh((m-Q/2)/qe[0]),v=Z/2+qe[1]*Math.tanh((v-Z/2)/qe[1]));var E=Dt(m,v),R=E[0]-i.x,N=E[1]-i.y,U=Math.hypot(R,N);if(isFinite(U)&&U>=.5){var G=U*Vr(.04,n),V=Oo*n/1e3/Math.max(W.k,1e-9),te=Math.min(U,G,V);i.x+=R/U*te,i.y+=N/U*te,Xn=!0}if(qe){var H=An(j,i.x*W.k+W.x,i.y*W.k+W.y),K=$(H.x,Q/2-qe[0],Q/2+qe[0]),Ae=$(H.y,Z/2-qe[1],Z/2+qe[1]);if(K!==H.x||Ae!==H.y){var be=Dt(K,Ae);isFinite(be[0])&&isFinite(be[1])&&(i.x=be[0],i.y=be[1],Xn=!0)}}if(i.fx=i.x,i.fy=i.y,!!Xn){Tt=!0,We=!0,ie();for(var xe=0;xe<Ke.length;xe++)if(Ke[xe].source.sim===i||Ke[xe].target.sim===i){$t(.05);break}}}function Fs(){if(Un.length!==0){var n=Un;Un=[];for(var i=0;i<n.length;i++)try{Y.onHover(n[i])}catch(m){console.error("[Graph] Director error:",m)}}}var Uo={nodes:function(){return me.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return me.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return Ge.has(n)&&ht(n)},reveal:function(n,i,m){var v={ids:[].concat(n||[]),from:i,fade:m&&m.fade,pop:!!(m&&m.pop),centre:!!(m&&m.centre),whenSeen:!!(m&&m.whenSeen),resolve:null},E=new Promise(function(R){v.resolve=R});return Bt.push(v),ie(),E},follow:function(n,i,m){zn=n??null,Oo=S(i,120),qe=w(m),ie()},lensOutside:function(n){n?ze={box:w(n.box),pull:$(S(n.pull,po),0,.9)}:ze=null,ba(),ie()},magnify:function(n,i){var m=n==null?mo:$(S(n,mo),1,16),v=Math.max(0,S(i,Nu));tt={from:Ue,to:m,t:0,ms:v},ie()},lensMode:function(){return ae},unfocus:function(){yr=!1,Mt=!1,rt=null,Ve(null),he=[0,0],ae==="scroll"&&(Se={at:Nn,release:!0}),ie()},focus:function(n){if(n==null){Uo.unfocus();return}var i=et.get(n);if(!(!i||!ht(n))){if(yr=!1,Mt=!0,Ve(n),To(),he=[0,0],ae==="scroll"){var m=i.sim;Se={at:function(){return[m.x,m.y]},hold:!0}}else oe.style.cursor=Kt(Ie?Dn(Ie):null);ie()}},setStableFit:function(n){Ju=!!n,ie()},pinLabel:function(n,i){var m=et.get(n);m&&(m.labelPin=i===!1?0:typeof i=="number"?$(i,0,1):1,ie())},positions:function(){for(var n={},i=0;i<_e.length;i++)It(_e[i])&&(n[_e[i].id]=[_e[i].x,_e[i].y]);return n},spacing:function(n){var i=tr(n);i!==Ut&&(Ut=i,pt=ku*Ut,dr.linkDistance=pt,dr.lengthScale=Ut,re.lengthScale(Ut),Fr=!1,Tt=!0,$t(a),ie())},hovered:function(){return Me},allowZoom:function(n){cr=yu&&!!n,cr?oe.addEventListener("wheel",Rr,{passive:!1}):(oe.removeEventListener("wheel",Rr),we=null)}};function Wo(n,i){!Ge.has(n)&&Ge.has(n+"/")&&(n=n+"/");var m=Ge.get(n);!m||!ht(n)||(i&&ta(1),Uo.focus(n),ae==="focus"&&(rt=m))}function Ma(){Wo(Mn,!0)}function La(){Wo(ve,!1)}wl&&Wo(ve,!0);var Pt=null,Yn=!1,Br=!1,kr=new Set;function Ba(){return!Br&&re.alpha()<D&&(Br=!0,To()),Br}function bs(){if(Ba()){if(kr.size>0&&re.alpha()<D&&(kr.clear(),Yn=!0),!br||!(W.k>0)){Pt&&(Pt=null,re.freeze(null));return}var n=Gn();if(!(Pt&&!Yn&&Math.abs(n[0]-Pt.x)*W.k<g*Q&&Math.abs(n[1]-Pt.y)*W.k<g*Z&&Math.abs(W.k/Pt.k-1)<g)){Yn=!1;for(var i=f*Q/2/W.k,m=f*Z/2/W.k,v=new Set,E=0;E<_e.length;E++){var R=_e[E];R===ce||R.id===zn||Lt.has(R.id)||kr.has(R.id)||(Math.abs(R.x-n[0])>i||Math.abs(R.y-n[1])>m)&&v.add(R.id)}Pt={x:n[0],y:n[1],k:W.k},re.freeze(v)}}}var jn=!1,Ho=!1,Zt=performance.now(),Ir=!0;function Jt(){!Ho||jn||(Ho=!1,Zt=performance.now()-u,requestAnimationFrame(zo))}function ie(){ot=!0,Jt()}function ka(){Iu(),pr.forEach(Do),ie()}document.addEventListener("themechange",ka);var Pr=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){Ir=n[n.length-1].isIntersecting,Ir&&Jt()}):null;Pr&&Pr.observe(oe);function xs(){try{return $e.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),Ia(),A(P,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function zo(n){if(!jn){var i=$((n||performance.now())-Zt,0,50);Zt=n||performance.now(),Fs();var m=Jl(i);if(m&&(ot=!0,Tt=!0),ms(),Ds(i)&&(ot=!0),_s(i),bs(),ce&&z){var v=Dt(z.last[0],z.last[1]),E=Math.hypot(v[0]-ce.x,v[1]-ce.y);E>d/Math.max(W.k,1e-9)&&(Lo(),$t(.3)),ce.fx=ce.x=v[0],ce.fy=ce.y=v[1],ut=[v[0],v[1]],re.focusCentre(ut),ot=!0}var R=!1;is();var N=ia(1,Zt);if(at()||ce){var U=Zt-Mo,G=Math.min(nr(U,Ul,mr),ia(0,Zt)),V=ce?G:Math.min(nr(U,Ol,mr),N);re.settle(G,V);var te=c/Math.max(W.k,1e-9);R=G===0&&V===0&&!re.focusOutOfBounds(te)&&!re.focusOffRing(te)}else re.settle(1,N),N===0&&(R=!0,re.alpha(0));if(!R&&re.alpha()>=re.alphaMin()&&(re.tick(),ts(Zt),ot=!0,Tt=!0),hs(),Ba(),gr&&(gr=!1,Yl(),ot=!0),(ot||wo)&&Ir&&xs()){ot=!1,ul(Te,W,j,an),Ft.size>0&&vs(),kt.length>0&&gs(),Mt||(ae==="scroll"?yr&&Ve(rs()):(Me!==null||Wn!==null||Xn&&Tn)&&Ie&&!z&&ko(Io(Ie)));var H=i/Nl,K=Me!==null?1:0;Er=on(Er,K,H),wo=il(Te,Ke,H)||Er!==K,qt.hoveredId=Me,qt.hoverAmount=Re(0,1,Er),Po.x=j.cx,Po.y=j.cy,qt.labelOpacity=Re(0,1,hr),cl(qt,ya),$e.render(ya)}if(!jn){fs();var Ae=Ir&&(ot||wo)||m||Bt.length>0||Qt!==null||Un.length>0||gr||!R&&re.alpha()>=re.alphaMin();Ae?requestAnimationFrame(zo):Ho=!0}}}if(typeof Y.attach=="function")try{Y.attach(Uo)}catch(n){console.error("[Graph] Director error:",n)}function Ia(){jn=!0,Bo(),re.stop();for(var n=0;n<kt.length;n++)kt[n].resolve();for(var i=0;i<Bt.length;i++)Bt[i].resolve();kt=[],Bt=[],oe.removeEventListener("pointerdown",da),oe.removeEventListener("pointermove",ma),oe.removeEventListener("pointerup",wr),oe.removeEventListener("pointercancel",wr),oe.removeEventListener("pointerleave",Da),oe.removeEventListener("wheel",Rr),so&&so.removeEventListener("click",Ma),co&&co.removeEventListener("click",La),window.removeEventListener("pointermove",_a),document.documentElement.removeEventListener("mouseleave",xa),document.removeEventListener("themechange",ka),Pr&&Pr.disconnect(),$e.destroy()}return zo(),Ia}var Pe=[],Ne=[],ct=0,un=0;function ye(){for(var P=0;P<Pe.length;P++)Pe[P]();Pe=[]}function Jr(){un++;for(var P=0;P<Ne.length;P++)Ne[P]();Ne=[]}var wt=[],wn=[],ar=null,ir=null,lr=null;function xl(P,ue){for(var q=P.composedPath?P.composedPath():[P.target],Y=0;Y<q.length;Y++)if(q[Y].matches&&q[Y].matches(ue))return!0;return!1}function eo(){Jr();for(var P=0;P<wt.length;P++){wt[P].classList.remove("active");var ue=wt[P].closest(".sidebar");ue&&(ue.style.zIndex="")}}function Rn(){for(var P=0;P<wt.length;P++)if(wt[P].classList.contains("active"))return!0;return!1}function to(){Jr();for(var P=un,ue=F(),q=0;q<wt.length;q++){var Y=wt[q];Y.classList.add("active");var je=Y.closest(".sidebar");je&&(je.style.zIndex="1");var ve=Y.querySelector(".global-graph-container");ve&&(function(no){Fe(no,ue,void 0).then(function(ft){P!==un?ft():Ne.push(ft)}).catch(function(ft){console.error("[Graph] Global render error:",ft)})})(ve)}}function _u(){Rn()?eo():to()}function Fu(){ye();var P=++ct,ue=F();ne(ue);for(var q=document.querySelectorAll(".graph-container"),Y=0;Y<q.length;Y++)(function(je){Fe(je,ue,P).then(function(ve){P===ct&&Pe.push(ve)}).catch(function(ve){console.error("[Graph] Local render error:",ve)})})(q[Y])}function sr(P){var ue=P.detail?P.detail.url:F();if(ne(lt(ue)),Fu(),wt=Array.from(document.querySelectorAll(".global-graph-outer")),lr)for(var q=0;q<wn.length;q++)wn[q].removeEventListener("click",lr);wn=Array.from(document.querySelectorAll(".global-graph-icon")),lr=function(){_u()};for(var q=0;q<wn.length;q++)wn[q].addEventListener("click",lr);ar&&document.removeEventListener("click",ar),ar=function(Y){Rn()&&!xl(Y,".global-graph-container, .global-graph-icon")&&eo()},document.addEventListener("click",ar),ir&&document.removeEventListener("keydown",ir),ir=function(Y){if(Y.key==="Escape"){Rn()&&eo();return}Y.key==="g"&&(Y.ctrlKey||Y.metaKey)&&!Y.shiftKey&&(Y.preventDefault(),_u())},document.addEventListener("keydown",ir),Rn()&&to()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){sr({detail:{url:F()}})}):sr({detail:{url:F()}}),document.addEventListener("prenav",function(){ye(),Jr()}),document.addEventListener("nav",sr),document.addEventListener("render",sr),window.quartzGraph={version:1,recolours:!0,render:function(P,ue,q){return Fe(P,ue,void 0,q||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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
  homePage: "index",
  locateButton: false,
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
  // on the current page, highlighted, with buttons that go to the home page and back to it.
  globalGraph: {
    ...localGraphDefaults,
    depth: -1,
    focusOnHover: true,
    tapAction: "select",
    zoom: true,
    homeButton: true,
    locateButton: true,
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