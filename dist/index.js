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
var graph_inline_default = 'var gl=Object.defineProperty;var Dl=(e,t,r)=>t in e?gl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Nr=(e,t,r)=>Dl(e,typeof t!="symbol"?t+"":t,r);var Rc=Object.hasOwnProperty;var Ia,pe,Pa,_l,Pt,Ma,Na,Ga,Wu,Or,Jn,Oa,Yu,zu,Xu,Fl,Ua={},Wr=[],bl=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,zr=Array.isArray;function Et(e,t){for(var r in t)e[r]=t[r];return e}function ju(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Hu(e,t,r,u,a){var s={type:e,props:t,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Pa,__i:-1,__u:0};return a==null&&pe.vnode!=null&&pe.vnode(s),s}function xn(e){return e.children}function Ur(e,t){this.props=e,this.context=t}function bn(e,t){if(t==null)return e.__?bn(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?bn(e):null}function xl(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,u=[],a=[],s=Et({},t);s.__v=t.__v+1,pe.vnode&&pe.vnode(s),Xa(e.__P,s,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,u,r??bn(t),!!(32&t.__u),a),s.__v=t.__v,s.__.__k[s.__i]=s,Al(u,s,a),t.__e=t.__=null,s.__e!=r&&Wa(s)}}function Wa(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Wa(e)}function La(e){(!e.__d&&(e.__d=!0)&&Pt.push(e)&&!Hr.__r++||Ma!=pe.debounceRendering)&&((Ma=pe.debounceRendering)||Na)(Hr)}function Hr(){try{for(var e,t=1;Pt.length;)Pt.length>t&&Pt.sort(Ga),e=Pt.shift(),t=Pt.length,xl(e)}finally{Pt.length=Hr.__r=0}}function Ha(e,t,r,u,a,s,l,c,d,h,p){var o,f,g,D,b,T,k,M=u&&u.__k||Wr,S=t.length;for(d=yl(r,t,M,d,S),o=0;o<S;o++)(g=r.__k[o])!=null&&(f=g.__i!=-1&&M[g.__i]||Ua,g.__i=o,T=Xa(e,g,f,a,s,l,c,d,h,p),D=g.__e,g.ref&&f.ref!=g.ref&&(f.ref&&Vu(f.ref,null,g),p.push(g.ref,g.__c||D,g)),b==null&&D!=null&&(b=D),(k=!!(4&g.__u))||f.__k===g.__k?(d=za(g,d,e,k),k&&f.__e&&(f.__e=null)):typeof g.type=="function"&&T!==void 0?d=T:D&&(d=D.nextSibling),g.__u&=-7);return r.__e=b,d}function yl(e,t,r,u,a){var s,l,c,d,h,p=r.length,o=p,f=0;for(e.__k=new Array(a),s=0;s<a;s++)(l=t[s])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[s]=Hu(null,l,null,null,null):zr(l)?l=e.__k[s]=Hu(xn,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[s]=Hu(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[s]=l,d=s+f,l.__=e,l.__b=e.__b+1,c=null,(h=l.__i=El(l,r,d,o))!=-1&&(o--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(a>p?f--:a<p&&f++),typeof l.type!="function"&&(l.__u|=4)):h!=d&&(h==d-1?f--:h==d+1?f++:(h>d?f--:f++,l.__u|=4))):e.__k[s]=null;if(o)for(s=0;s<p;s++)(c=r[s])!=null&&(2&c.__u)==0&&(c.__e==u&&(u=bn(c)),Va(c,c));return u}function za(e,t,r,u){var a,s;if(typeof e.type=="function"){for(a=e.__k,s=0;a&&s<a.length;s++)a[s]&&(a[s].__=e,t=za(a[s],t,r,u));return t}e.__e!=t&&(u&&(t&&e.type&&!t.parentNode&&(t=bn(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function El(e,t,r,u){var a,s,l,c=e.key,d=e.type,h=t[r],p=h!=null&&(2&h.__u)==0;if(h===null&&c==null||p&&c==h.key&&d==h.type)return r;if(u>(p?1:0)){for(a=r-1,s=r+1;a>=0||s<t.length;)if((h=t[l=a>=0?a--:s++])!=null&&(2&h.__u)==0&&c==h.key&&d==h.type)return l}return-1}function Ba(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||bl.test(t)?r:r+"px"}function Gr(e,t,r,u,a){var s,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(t in u)r&&t in r||Ba(e.style,t,"");if(r)for(t in r)u&&r[t]==u[t]||Ba(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")s=t!=(t=t.replace(Oa,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+s]=r,r?u?r[Jn]=u[Jn]:(r[Jn]=Yu,e.addEventListener(t,s?Xu:zu,s)):e.removeEventListener(t,s?Xu:zu,s);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function ka(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Or]==null)t[Or]=Yu++;else if(t[Or]<r[Jn])return;return r(pe.event?pe.event(t):t)}}}function Xa(e,t,r,u,a,s,l,c,d,h){var p,o,f,g,D,b,T,k,M,S,w,F,B,A,L,x,_=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),s=[c=t.__e=r.__e]),(p=pe.__b)&&p(t);e:if(typeof _=="function"){o=l.length;try{if(M=t.props,S=_.prototype&&_.prototype.render,w=(p=_.contextType)&&u[p.__c],F=p?w?w.props.value:p.__:u,r.__c?k=(f=t.__c=r.__c).__=f.__E:(S?t.__c=f=new _(M,F):(t.__c=f=new Ur(M,F),f.constructor=_,f.render=Sl),w&&w.sub(f),f.state||(f.state={}),f.__n=u,g=f.__d=!0,f.__h=[],f._sb=[]),S&&f.__s==null&&(f.__s=f.state),S&&_.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=Et({},f.__s)),Et(f.__s,_.getDerivedStateFromProps(M,f.__s))),D=f.props,b=f.state,f.__v=t,g)S&&_.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),S&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(S&&_.getDerivedStateFromProps==null&&M!==D&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(M,F),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(M,f.__s,F)===!1){t.__v!=r.__v&&(f.props=M,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(C){C&&(C.__=t)}),Wr.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&l.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(M,f.__s,F),S&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(D,b,T)})}if(f.context=F,f.props=M,f.__P=e,f.__e=!1,B=pe.__r,A=0,S)f.state=f.__s,f.__d=!1,B&&B(t),p=f.render(f.props,f.state,f.context),Wr.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,B&&B(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++A<25);f.state=f.__s,f.getChildContext!=null&&(u=Et(Et({},u),f.getChildContext())),S&&!g&&f.getSnapshotBeforeUpdate!=null&&(T=f.getSnapshotBeforeUpdate(D,b)),L=p!=null&&p.type===xn&&p.key==null?ja(p.props.children):p,c=Ha(e,zr(L)?L:[L],t,r,u,a,s,l,c,d,h),f.base=t.__e,t.__u&=-161,f.__h.length&&l.push(f),k&&(f.__E=f.__=null)}catch(C){if(l.length=o,t.__v=null,d||s!=null){if(C.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;s!=null&&(s[s.indexOf(c)]=null),t.__e=c}else if(s!=null)for(x=s.length;x--;)ju(s[x])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),C.then||Ya(t),pe.__e(C,t,r)}}else s==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=Cl(r.__e,t,r,u,a,s,l,d,h);return(p=pe.diffed)&&p(t),128&t.__u?void 0:c}function Ya(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Ya))}function Al(e,t,r){for(var u=0;u<r.length;u++)Vu(r[u],r[++u],r[++u]);pe.__c&&pe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(s){s.call(a)})}catch(s){pe.__e(s,a.__v)}})}function ja(e){return typeof e!="object"||e==null||e.__b>0?e:zr(e)?e.map(ja):e.constructor!==void 0?null:Et({},e)}function Cl(e,t,r,u,a,s,l,c,d){var h,p,o,f,g,D,b,T=r.props||Ua,k=t.props,M=t.type;if(M=="svg"?a="http://www.w3.org/2000/svg":M=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),s!=null){for(h=0;h<s.length;h++)if((g=s[h])&&"setAttribute"in g==!!M&&(M?g.localName==M:g.nodeType==3)){e=g,s[h]=null;break}}if(e==null){if(M==null)return document.createTextNode(k);e=document.createElementNS(a,M,k.is&&k),c&&(pe.__m&&pe.__m(t,s),c=!1),s=null}if(M==null)T===k||c&&e.data==k||(e.data=k);else{if(s=M=="textarea"&&k.defaultValue!=null?null:s&&Ia.call(e.childNodes),!c&&s!=null)for(T={},h=0;h<e.attributes.length;h++)T[(g=e.attributes[h]).name]=g.value;for(h in T)g=T[h],h=="dangerouslySetInnerHTML"?o=g:h=="children"||h in k||h=="value"&&"defaultValue"in k||h=="checked"&&"defaultChecked"in k||Gr(e,h,null,g,a);for(h in k)g=k[h],h=="children"?f=g:h=="dangerouslySetInnerHTML"?p=g:h=="value"?D=g:h=="checked"?b=g:c&&typeof g!="function"||T[h]===g||Gr(e,h,g,T[h],a);if(p)c||o&&(p.__html==o.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(o&&(e.innerHTML=""),Ha(t.type=="template"?e.content:e,zr(f)?f:[f],t,r,u,M=="foreignObject"?"http://www.w3.org/1999/xhtml":a,s,l,s?s[0]:r.__k&&bn(r,0),c,d),s!=null)for(h=s.length;h--;)ju(s[h]);c&&M!="textarea"||(h="value",M=="progress"&&D==null?e.removeAttribute("value"):D!=null&&(D!==e[h]||M=="progress"&&!D||M=="option"&&D!=T[h])&&Gr(e,h,D,T[h],a),h="checked",b!=null&&b!=e[h]&&Gr(e,h,b,T[h],a))}return e}function Vu(e,t,r){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&t==null||(e.__u=e(t))}else e.current=t}catch(a){pe.__e(a,r)}}function Va(e,t,r){var u,a;if(pe.unmount&&pe.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||Vu(u,null,t)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(s){pe.__e(s,t)}u.base=u.__P=u.__n=null}if(u=e.__k)for(a=0;a<u.length;a++)u[a]&&Va(u[a],t,r||typeof e.type!="function");r||ju(e.__e),e.__c=e.__=e.__e=void 0}function Sl(e,t,r){return this.constructor(e,r)}Ia=Wr.slice,pe={__e:function(e,t,r,u){for(var a,s,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((s=a.constructor)&&s.getDerivedStateFromError!=null&&(a.setState(s.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,u||{}),l=a.__d),l)return a.__E=a}catch(c){e=c}throw e}},Pa=0,_l=function(e){return e!=null&&e.constructor===void 0},Ur.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Et({},this.state),typeof e=="function"&&(e=e(Et({},r),this.props)),e&&Et(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),La(this))},Ur.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),La(this))},Ur.prototype.render=xn,Pt=[],Na=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ga=function(e,t){return e.__v.__b-t.__v.__b},Hr.__r=0,Wu=Math.random().toString(8),Or="__d"+Wu,Jn="__a"+Wu,Oa=/(PointerCapture)$|Capture$/i,Yu=0,zu=ka(!1),Xu=ka(!0),Fl=0;function At(e){let t=Ml(Tl(e,"index"),!0);return t.length===0?"/":t}function $a(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function $u(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Xr(e,t){let r=t??$u(),u=e.startsWith("/")?e:"/"+e;return r+u}function Rl(e,t){return e===t||e.endsWith("/"+t)}function Tl(e,t){return Rl(e,t)&&(e=e.slice(0,-t.length)),e}function Ml(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Ka(e){let t=e.split("/"),r=[];for(let u=0;u<t.length;u++)r.push(t.slice(0,u+1).join("/"));return r}function qa(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Qa(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let a=u[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Yr(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function tn(e,t,r,u,a){e[t]=r[0]+(u[0]-r[0])*a,e[t+1]=r[1]+(u[1]-r[1])*a,e[t+2]=r[2]+(u[2]-r[2])*a}function Ku(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function $(e,t,r){return Math.min(r,Math.max(t,e))}function fe(e,t,r){return e+(t-e)*r}function we(e,t,r){let u=$((r-e)/(t-e),0,1);return u*u*(3-2*u)}function jr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Ll(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var ui=8;function Bl(e,t,r,u=ui){let a=t,s=r,l=-1,c=-1;for(let d=0;d<r;d++){let h=d*t*4;for(let p=0;p<t;p++)e[h+p*4+3]<=u||(p<a&&(a=p),p>l&&(l=p),d<s&&(s=d),c=d)}return l<0?null:{x:a,y:s,width:l-a+1,height:c-s+1}}var kl=4096*4096;function oi(e,t,r=1){let u=$(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(u)));for(;a>32&&r*a*a>kl;)a/=2;return a}function Il(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Za(e,t,r){let u=document.createElement("canvas");u.width=e,u.height=t;let a=u.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[u,a]):null}var Pl={disc:.9,diamond:1},Nl=.98;function Gl(e,t,r,u,a=ui){let s=Bl(e,t,r,a);if(!s)return null;let l=s.x+s.width/2,c=s.y+s.height/2,d=0,h=0;for(let p=s.y;p<s.y+s.height;p++){let o=p*t*4,f=Math.abs(p+.5-c)+.5;for(let g=s.x;g<s.x+s.width;g++){if(e[o+g*4+3]<=a)continue;h++;let D=Math.abs(g+.5-l)+.5,b=u==="diamond"?D+f:Math.hypot(D,f);b>d&&(d=b)}}return{bounds:s,cover:h/(s.width*s.height),reach:d}}function Ol(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*Pl[e.shape]}var Vr=128;function ai(e,t,r){let u=Il(e),a=u?u[0]/u[1]:1,s=a>=1?Vr:Math.max(1,Math.round(Vr*a)),l=a>=1?Math.max(1,Math.round(Vr/a)):Vr,c={x:0,y:0,width:s,height:l},d=Za(s,l,{willReadFrequently:!0}),h=Za(t,t);if(!d||!h)return null;try{d[1].drawImage(e,0,0,s,l)}catch{return null}let p=null;try{p=Gl(d[1].getImageData(0,0,s,l).data,s,l,r.shape)}catch{}let o,f,g;if(p&&p.cover<Nl&&p.reach>0)o=t/2*Ol(r)/p.reach,f=p.bounds.x+p.bounds.width/2,g=p.bounds.y+p.bounds.height/2;else{let D=Ll(p?p.bounds:c);o=t/D.width,f=D.x+D.width/2,g=D.y+D.height/2}try{h[1].drawImage(e,t/2-f*o,t/2-g*o,s*o,l*o)}catch{return null}return h[0]}var Ul={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Ja(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=Ul[t[2].toLowerCase()],u=r===void 0?Number.NaN:parseFloat(t[1])*r;return u>0&&Number.isFinite(u)?u:null}var ei=512;function ti(e){return String(Math.round(e*1e3)/1e3)}function Wl(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let u=r.index,a=u+r[0].length,s=e.slice(u,a),l=new Map;for(let f of s.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))l.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=Ja(l.get("width")),d=Ja(l.get("height"));if(c!==null&&d!==null)return e;let h=(l.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),p=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;p!==null?c!==null?d=c/p:d!==null?c=d*p:(c=p>=1?ei:ei*p,d=c/p):(c=c??300,d=d??150);let o=s.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${ti(c)}" height="${ti(d)}"`);return e.slice(0,u)+o+e.slice(a)}function Hl(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function zl(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Hl(e,r.type)){let u=Wl(await r.text());if(u!==null)return URL.createObjectURL(new Blob([u],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function ni(e,t){return new Promise(r=>{let u=new Image;t&&(u.crossOrigin="anonymous"),u.decoding="async",u.onload=()=>r(u),u.onerror=()=>r(null),u.src=e})}var ri=new Map;function ii(e){let t=ri.get(e);return t||(t=zl(e).then(r=>ni(r,!1),()=>ni(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),ri.set(e,t)),t}function Xl(e,t,r){let u=e.map((p,o)=>o).sort((p,o)=>(t[o]??0)-(t[p]??0)),a=new Array(e.length).fill(0),s=new Array(e.length).fill(0),l=0,c=0,d=0,h=0;for(let p of u){let o=e[p]??0,f=t[p]??0;l>0&&l+o>r&&(c+=d,l=0,d=0),a[p]=l,s[p]=c,l+=o,d=Math.max(d,f),h=Math.max(h,l)}return{x:a,y:s,width:h,height:c+d}}var Yl=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function jl(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function si(e,t,r){let u=[],a=[],s=0;for(let l of e){let c=a.length>0&&l.spaced?r+l.width:l.width;a.length>0&&s+c>t?(u.push(a),a=[l],s=l.width):(a.push(l),s+=c)}return a.length>0&&u.push(a),u}function Vl(e,t,r){if(!(t>0)||r(e)<=t)return[e];let u=[];for(let l of e.split(/\\s+/)){if(l==="")continue;let c=[];if(r(l)<=t)c.push(l);else for(let d of l.match(Yl)??[l])r(d)<=t?c.push(d):c.push(...jl(d));c.forEach((d,h)=>u.push({text:d,width:r(d),spaced:h===0}))}if(u.length===0)return[e];let a=r(" "),s=si(u,t,a);if(s.length>1){let l=0,c=0;for(let p of u)l+=p.width,c=Math.max(c,p.width);let d=Math.max(c,l/s.length),h=t;for(let p=0;p<20&&h-d>.25;p++){let o=(d+h)/2,f=si(u,o,a);f.length<=s.length?(s=f,h=o):d=o}}return s.map(l=>l.map((c,d)=>d>0&&c.spaced?" "+c.text:c.text).join(""))}var $r=4;function li(e,t,r,u,a,s=2,l=0){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,s)*Math.max(u,1)),p=null;for(;;){let o=t*h;d.font=`${o}px ${r}`;let f=d.measureText("Mg"),g=f.fontBoundingBoxAscent||o*.8,D=f.fontBoundingBoxDescent||o*.25,b=Math.ceil(g+D),T=Math.min(b,Math.ceil(o*1.2)),k=A=>d.measureText(A).width;p??(p=e.map(A=>Vl(A,l*h,k)));let M=p.map(A=>A.map(L=>Math.ceil(k(L)))),S=M.map(A=>Math.max(0,...A)),w=p.map(A=>b+(A.length-1)*T),F=Xl(S.map(A=>A+2*$r),w.map(A=>A+2*$r),a);if((F.width>a||F.height>a)&&h>.25){h*=.75;continue}c.width=$(F.width,1,a),c.height=$(F.height,1,a),d.font=`${o}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let B=p.map((A,L)=>{let x=(F.x[L]??0)+$r,_=(F.y[L]??0)+$r,C=S[L]??0,O=w[L]??0;return A.forEach((y,I)=>{let X=Math.round((C-(M[L]?.[I]??C))/2);d.fillText(y,x+X,_+I*T+g)}),{u0:x/c.width,v0:_/c.height,u1:(x+C)/c.width,v1:(_+O)/c.height,w:C/h,h:O/h}});return{canvas:c,rects:B}}}var Kr={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:0,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},ci={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3,stopAfter:10,stopEnergy:.001};function qu(e){return(Math.pow(.01,1-$(e,0,1))-.01)/(1-.01)}function fi(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function di(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function mi(e,t){return $(Math.log2(e)+1-t,0,1)}function vi(e){let{data:t,externalLinks:r,slug:u,depth:a,removeTags:s,nodeSize:l}=e,c=e.hideTags===!0,d=e.showTags&&!c,h=_=>c&&_!==u&&_.startsWith("tags/"),p=[],o=new Set,f=new Set,g=new Set([...t.keys()].filter(_=>!h(_)));function D(_,C){let O=_+`\n`+C;_===C||o.has(O)||(o.add(O),p.push({source:_,target:C}))}let b=u==="tags/"||u==="tags",T=!b&&u.startsWith("tags/");t.forEach((_,C)=>{if(g.has(C)){for(let O of _.links??[]){let y=At(O);g.has(y)&&D(C,y)}for(let O of _.tags??[]){let y=At("tags/"+O);d&&!s.includes(O)&&(f.add(y),D(C,y)),b&&!s.includes(O)?D(u,y):T&&Ka(O).some(I=>At("tags/"+I)===u)&&D(C,u)}}});let k=new Map;for(let _ in r){let C=At(_);if(g.has(C))for(let O of r[_]??[])!O||typeof O.url!="string"||(k.has(O.url)||k.set(O.url,O.text||O.url),D(C,O.url))}let M=new Map;for(let _ of p)M.set(_.source,(M.get(_.source)??0)+1),M.set(_.target,(M.get(_.target)??0)+1);let S=new Set;if(a>=0){let _=[u],C=new Set([u]);for(let O=0;O<=a&&_.length>0;O++){let y=[];for(let I of _){S.add(I);for(let X of p)X.source===I&&!C.has(X.target)&&(C.add(X.target),y.push(X.target)),X.target===I&&!C.has(X.source)&&(C.add(X.source),y.push(X.source))}_=y}}else if(g.forEach(_=>S.add(_)),f.forEach(_=>S.add(_)),k.forEach((_,C)=>S.add(C)),b||T){S.add(u);for(let _ of p)_.source===u&&S.add(_.target),_.target===u&&S.add(_.source)}let w=e.linkImages??{},F=e.imageSize??1,B=_=>{let C=Object.prototype.hasOwnProperty.call(w,_)?w[_]:void 0;return typeof C=="string"&&C!==""?C:void 0},A=[],L=new Map;S.forEach(_=>{let C=k.has(_),O=!C&&_.startsWith("tags/"),y=C?k.get(_)??_:_==="tags/"?t.get(_)?.title||"Tags":O?"#"+_.substring(5):t.get(_)?.title||_,I=B(_),X=di(M.get(_)??0,l),ee={id:_,text:y,external:C,tag:O,radius:I?X*F:X};I&&(ee.image=I),A.push(ee),L.set(_,ee)});let x=[];for(let _ of p){let C=L.get(_.source),O=L.get(_.target);C&&O&&x.push({source:C,target:O})}return{nodes:A,links:x,linkKeys:o}}function gi(e,t,r,u){return e*(1-t*Math.max(r,u))}function $l(e,t){if(t.size===0)return[e];let r=[],u=[];for(let a of e)(t.has(a.id)?r:u).push(a);return[r,u].filter(a=>a.length>0)}function hi(e,t,r){let u=e.map(s=>t.size===0||t.has(s.source.id)===t.has(s.target.id)),a=new Map;return e.forEach((s,l)=>{u[l]&&(a.set(s.source.id,(a.get(s.source.id)??0)+1),a.set(s.target.id,(a.get(s.target.id)??0)+1))}),e.map((s,l)=>u[l]?r/Math.min(a.get(s.source.id)??1,a.get(s.target.id)??1):0)}function pi(e){let t=[],r=null,u=Math.random,a=[];function s(){a=(r??[t]).map(c=>{let d=e();return d.initialize?.(c,u),d})}let l=(c=>{for(let d of a)d(c)});return l.initialize=(c,d)=>{t=c,d&&(u=d),s()},l.setGroups=c=>{r=c,s()},l}function Kl(e){let t=[],r=new Set,u=null,a=(s=>{let l=e*s;for(let c of t){let d=u!==null&&r.has(c.id)?u:null;c.vx=(c.vx??0)+((d?d[0]:0)-(c.x??0))*l,c.vy=(c.vy??0)+((d?d[1]:0)-(c.y??0))*l}});return a.initialize=s=>{t=s},a.setFocus=(s,l)=>{r=s,u=s.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function tr(e,t,r){return e>t?r>0?1-we(t,t+r,e):0:1}function ql(){let e=[],t=new Set,r=1,u=1,a=(s=>{if(!(r===1&&u===1))for(let l of e){let c=t.has(l.id)?r:u;l.vx=(l.vx??0)*c,l.vy=(l.vy??0)*c}});return a.initialize=s=>{e=s},a.setFactors=(s,l,c)=>{t=s,r=$(l,0,1),u=$(c,0,1)},a}function Di(e,t,r,u){let a=[],s=(l=>{if(t())for(let c of a){let[d,h]=r(c);d!==0&&(c.vx=(c.vx??0)+d*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return s.initialize=l=>{a=l},s.outside=(l=0)=>{if(!t())return!1;for(let c of a){let[d,h]=r(c);if(u(d,h,l))return!0}return!1},s}function Ql(e=.25){let t=new Set,r=null,u=[0,0],s=Di(e,()=>r!==null,l=>{if(u[0]=0,u[1]=0,!r||l.fx!=null||!t.has(l.id))return u;let c=l.x??0,d=l.y??0;return u[0]=$(c,r[0],r[2])-c,u[1]=$(d,r[1],r[3])-d,u},(l,c,d)=>Math.abs(l)>d||Math.abs(c)>d);return s.setBounds=(l,c)=>{t=l,r=l.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},s}function er(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:1}function Zl(){let e=new Set,t=(r=>{e.forEach(u=>{u.vx=0,u.vy=0})});return t.setStill=r=>{e=r},t}function Jl(e,t,r){let a=r*r,s=[],l=null,c=Math.random,d=null,h=0,p=()=>(c()-.5)*1e-6;function o(D){let b=0;if(D.length){let T=0,k=0,M=0;for(let S=0;S<4;S++){let w=D[S],F=w?Math.abs(w.value):0;w&&F&&(b+=w.value,T+=F,k+=F*w.x,M+=F*w.y)}D.x=k/T,D.y=M/T}else{let T=D;D.x=D.data.x??0,D.y=D.data.y??0;do b+=t;while(T=T.next)}D.value=b}function f(D,b,T,k){if(!D.value||!d)return!0;let M=D.x-(d.x??0),S=D.y-(d.y??0),w=k-b,F=M*M+S*S;if(w*w/.81<F)return M===0&&(M=p(),F+=M*M),S===0&&(S=p(),F+=S*S),F<a&&(F=Math.sqrt(a*F)),d.vx=(d.vx??0)+M*D.value*h/F,d.vy=(d.vy??0)+S*D.value*h/F,!0;if(D.length)return!1;M===0&&(M=p(),F+=M*M),S===0&&(S=p(),F+=S*S),F<a&&(F=Math.sqrt(a*F));let B=D;do{let A=t*h/F;d.vx=(d.vx??0)+M*A,d.vy=(d.vy??0)+S*A}while(B=B.next);return!1}let g=(D=>{if(l){h=D;for(let b of s)d=b,l.visit(f);d=null}});return g.initialize=(D,b)=>{b&&(c=b)},g.setStrength=(D,b)=>{t=D,a=b*b},g.setNodes=(D,b)=>{s=b.length>0?D:[],l=b.length>0?e.quadtree(b,T=>T.x??0,T=>T.y??0).visitAfter(o):null},g}function _i(e,t){let{inner:r,spacing:u}=t;if(!(e>=1)||!(u>0)||!Number.isFinite(r+t.shown+u))return[];let a=Math.max(r,0),s=Math.max(t.shown,a),l=f=>Math.max(1,Math.floor(t.fits(f))||0);if(l(s)>=e){let f=a,g=s;if(l(f)>=e)return[{radius:f,count:e}];for(let D=0;D<30;D++){let b=(f+g)/2;l(b)>=e?g=b:f=b}return[{radius:g,count:e}]}let c=f=>{let g=t.next?t.next(f):NaN;return Math.max(f+u,Number.isFinite(g)?g:0)},d=[s];for(;;){let f=d[d.length-1];if(c(a)>f)break;let g=a,D=f;for(let b=0;b<30;b++){let T=(g+D)/2;c(T)<=f?g=T:D=T}d.push(g)}let h=[],p=e;for(let f=d.length-1;f>=0&&p>0;f--){let g=Math.min(p,l(d[f]));h.push({radius:d[f],count:g}),p-=g}let o=Math.max(s+u,t.hidden||0);for(;p>0;){let f=Math.min(p,Math.max(1,Math.floor(2*Math.PI*o/u)));h.push({radius:o,count:f}),p-=f,o+=u}return h}function Fi(e,t,r){let u=new Map,a=t.length;if(a===0)return u;let s=e.x??0,l=e.y??0,c=t.map(D=>({id:D.id,theta:Math.atan2((D.y??0)-l,(D.x??0)-s)})).sort((D,b)=>D.theta-b.theta),d=r.filter(D=>D>0),h=d.reduce((D,b)=>D+b,0),p=[];d.forEach((D,b)=>{for(let T=0;T<D;T++)p.push({at:(T+(b+.5)/d.length)/D,ring:b})});for(let D=h;D<a;D++)p.push({at:(D-h+.5)/Math.max(a-h,1),ring:d.length-1});p.sort((D,b)=>D.at-b.at);let o=0,f=0;c.forEach((D,b)=>{let T=2*Math.PI*p[b].at;o+=Math.cos(D.theta-T),f+=Math.sin(D.theta-T)});let g=Math.hypot(o,f)>1e-9?Math.atan2(f,o):0;return c.forEach((D,b)=>{u.set(D.id,{angle:g+2*Math.PI*p[b].at,ring:Math.max(p[b].ring,0)})}),u}function ec(e=.1){let t=null,r=null,u=[],a=[0,0],l=Di(e,()=>t!==null&&r!==null,c=>{a[0]=0,a[1]=0;let d=t&&r&&c.fx==null?r.get(c.id):void 0;if(!d||!t)return a;let h=u[d.ring]??u[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*h-(c.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*h-(c.y??0),a},(c,d,h)=>Math.hypot(c,d)>h);return l.setRing=(c,d,h)=>{let p=c&&d&&d.size>0&&h.length>0&&h.every(o=>Number.isFinite(o)&&o>=0);t=p?c:null,r=p?d:null,u=p?h:[]},l}function Qu(e,t,r){let u=hi(t.links,new Set,r.linkStrength),a=er(r.lengthScale),s=()=>r.chargeStrength*a*a,l=e.forceLink(t.links).distance(r.linkDistance).strength((F,B)=>u[B]),c=pi(()=>e.forceManyBody().strength(s()).distanceMin(30*a)),d=Kl(r.centreStrength),h=new Set,p=pi(()=>e.forceCollide(F=>Math.max(60*a,F.radius)).strength(.5)),o=Jl(e,s(),30*a),f=ql(),g=ec(),D=Ql(),b=new Set,T=Zl(),k=new Set,M=new Set,S=e.forceSimulation(t.nodes).force("charge",c).force("stillCharge",o).force("centre",d).force("link",l).force("collide",p).force("settle",f).force("ring",g).force("bounds",D).force("hold",T);function w(){let F=new Set;if(M.size>0)for(let x of t.nodes)M.has(x.id)&&!h.has(x.id)&&x.fx==null&&F.add(x);let B=F.size>0?t.nodes.filter(x=>!F.has(x)):t.nodes,A=$l(B,k);c.setGroups(A),p.setGroups(A);let L=k.size>0?B.filter(x=>!k.has(x.id)):B;o.setNodes(L,[...F]),T.setStill(F),u=hi(t.links,k,r.linkStrength),F.size>0&&t.links.forEach((x,_)=>{F.has(x.source)&&F.has(x.target)&&(u[_]=0)}),l.strength((x,_)=>u[_])}return S.isolate=(F,B=!0)=>{h=F,d.setFocus(h,null),f.setFactors(h,1,1);let A=B?F:new Set;M.size===0&&A.size===k.size&&[...A].every(L=>k.has(L))||(k=A,w())},S.freeze=F=>{let B=F??new Set;B.size===0&&M.size===0||(M=B,w())},S.focusCentre=F=>{d.setFocus(h,F)},S.settle=(F,B)=>{f.setFactors(h,F,B)},S.focusBounds=(F,B=b)=>{D.setBounds(B,F)},S.focusOutOfBounds=(F=0)=>D.outside(F),S.lengthScale=F=>{let B=er(F);B!==a&&(a=B,o.setStrength(s(),30*a),w())},S.focusRing=(F,B,A)=>{g.setRing(F,B,A)},S.focusOffRing=(F=0)=>g.outside(F),S}function yn(e){return Math.min(e.margin,e.width/2,e.height/2)}function yi(e,t,r){let u=yn(e);return[$(t,u,e.width-u),$(r,u,e.height-u)]}function Ei(e,t,r){let u=yn(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-u-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-u)/-t)),r>1e-9?a=Math.min(a,(e.height-u-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-u)/-r)),Math.max(a,1e-6)}function Ai(e,t){return Math.max(e==="focus"?.05:1,t)}function Ci(e){return Ai(e.mode,e.magnification)}var Zu={m:1,a:0};function Si(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Zu.m=Ai(e.mode,t.magnification),Zu.a=Math.min(1,t.amount),Zu)}function qr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function bi(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function xi(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let u=(e-1)*t+1;return Math.sqrt(e/(u*u)*(r/t))}function tc(e,t){return e*t/((e-1)*t+1)}function nc(e,t,r){let u=(e-1)*t+1;return Math.sqrt(e/(u*u)*(r/t))}function En(e,t,r,u={x:0,y:0,scale:1}){let a=Ci(e),s=Si(e),l=t-e.cx,c=r-e.cy,d=Math.hypot(l,c);if(d<1e-9){let D=b=>b<1?1/b:b;return u.x=e.cx,u.y=e.cy,u.scale=s?fe(D(a),D(s.m),s.a):D(a),u}let h=l/d,p=c/d,o=Ei(e,h,p),f=d/o,g;if(e.mode==="focus"){if(g=qr(a,f),u.scale=xi(a,f,g),s){let D=qr(s.m,f);g=fe(g,D,s.a),u.scale=fe(u.scale,xi(s.m,f,D),s.a)}}else g=tc(a,f),u.scale=nc(a,f,g);return u.x=e.cx+h*g*o,u.y=e.cy+p*g*o,u}function nr(e,t,r){let u=Ci(e),a=t-e.cx,s=r-e.cy,l=Math.hypot(a,s);if(l<1e-9)return[e.cx,e.cy];let c=a/l,d=s/l,h=Ei(e,c,d),p,o=Si(e);if(o){let f=l/h,g=0,D=f>1?bi(Math.max(u,o.m),f):1;for(let b=0;b<50;b++){let T=(g+D)/2;fe(qr(u,T),qr(o.m,T),o.a)<f?g=T:D=T}p=(g+D)/2}else if(e.mode==="focus")p=bi(u,l/h);else{let f=u>1?u/(u-1)*.999999999:1/0,g=Math.min(l/h,f);p=g/(u-(u-1)*g)}return[e.cx+c*p*h,e.cy+d*p*h]}function rr(e,t){return!(e>1+1e-9)||!(t>0)?1:$((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function wi(e,t){let r=yn(e),u=$(t,0,1);return[e.cx-u*Math.max(e.cx-r,0),e.cy-u*Math.max(e.cy-r,0),e.cx+u*Math.max(e.width-r-e.cx,0),e.cy+u*Math.max(e.height-r-e.cy,0)]}function Ju(e){return 2/3*e}function Ri(e,t){return t>0?we(Ju(t),t,e):1}function Qr(e,t,r,u,a,s){let l=Math.max(r-e,0,e-a),c=Math.max(u-t,0,t-s);return Math.hypot(l,c)}function eo(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var rc=.7;function Ti(e,t){return t>0?1-we(rc*t,t,e):1}function Mi(e){return Math.min(16,.25*e)}function to(e,t,r,u=1){if(!(r>0)||!(u>0))return e;let a=$(t/r,-1,1);return e*t>=0?u>1?e*(1+(u-1)*a*a):e:e*Math.max(0,1-u*a*a)}var An=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Li=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${An}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Bi=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,ki=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Ii(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Pi}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Ct=2048,Pi=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Ct}, i / ${Ct}), 0);\n}`,Ni=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${An}\n${Pi}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Gi=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Oi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${An}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Ui=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Wi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${An}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Hi=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,zi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${An}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Xi=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Yi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${An}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,ji=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Nt=class{constructor(t,r=64){Nr(this,"stride",t);Nr(this,"data");Nr(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},ur=13,ro=4,uo=8,oo=9,ao=14,io=9,Qi=0,so=1,ze=.001,uc=.8,oc=5,ac=10,ic=.15,sc=[0,0,0,.25];function lc(e){return Ku(e.light)>Ku(e.dark)?[...e.light,1]:sc}var lo=24;function Zi(e,t,r=0){if(e.count===0)return null;let u=e.data,a=1/0,s=1/0,l=-1/0,c=-1/0;for(let d=0;d<e.count*ur;d+=ur){let h=Math.max(u[d+5],u[d+6],r)+t;a=Math.min(a,Math.min(u[d+1],u[d+3])-h),l=Math.max(l,Math.max(u[d+1],u[d+3])+h),s=Math.min(s,Math.min(u[d+2],u[d+4])-h),c=Math.max(c,Math.max(u[d+2],u[d+4])+h)}return[a,s,l,c]}var cc=0,Vi=1,$i=2,fc=3;function no(){return{glow:0,field:new Nt(ur),cells:new Nt(ro),lines:new Nt(uo),arrows:new Nt(oo),nodes:new Nt(ao)}}function co(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[no(),no(),no()],labels:new Nt(io)}}function nn(e){return Math.sqrt(Math.min(e,2))}var dc={hideScale:0,labelRadius:0};function mc(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function Ji(e,t,r,u=dc){let a=nn(t.k);for(let s of e){let l=s.screen;En(r,(s.sim.x??0)*t.k+t.x,(s.sim.y??0)*t.k+t.y,l),l.visibility=Ri(l.scale,u.hideScale),l.scale*=a,l.labelRange=Ti(Math.hypot(l.x-r.cx,l.y-r.cy),u.labelRadius);let c=s.reveal??1;c<1&&(l.visibility*=we(0,1,c),s.revealPop&&(l.scale*=mc(c)))}}function fo(e){return e<=1?e:Math.sqrt(e)}function es(e,t,r,u,a=new Map){if(a.clear(),!(u>0))return a;for(let s of e){if(s.screen.visibility<=ze)continue;let l=Math.hypot(s.screen.x-t,s.screen.y-r)-Gt(s);l>=u||a.set(s.sim.id,1-we(0,u,l))}return a}function mo(e,t,r){let u=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(u.add(a.source.sim.id),u.add(a.target.sim.id));r!==null&&u.add(r);for(let a of e)a.active=u.has(a.sim.id);return u}function ts(e,t,r){let u=!1,a=s=>{let l=s.active?1:0,c=rn(s.highlight??0,l,r);s.highlight=c,c!==l&&(u=!0)};for(let s of e)a(s);for(let s of t)a(s);return u}function rn(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Cn(e){return e.highlight===void 0?e.active?1:0:we(0,1,e.highlight)}function hc(e,t){let r=1-$(t,0,1);return e?[0,r,1]:[r<1-ze?1:0,r,0]}function Gt(e){return e.sim.radius*e.screen.scale}function ho(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Gt(e)+4}function ns(e,t,r,u=()=>!0){let a=null,s=1/0;for(let l of e){if(!u(l)||!ho(l,t,r))continue;let c=Math.hypot(t-l.screen.x,r-l.screen.y);c<s&&(a=l,s=c)}return a}function po(e,t,r,u=null){return u&&ho(u,t,r)?u:ns(e,t,r)}function pc(e,t,r,u,a,s){let l=a-r,c=s-u,d=l*l+c*c,h=d>0?$(((e-r)*l+(t-u)*c)/d,0,1):0;return Math.hypot(e-(r+h*l),t-(u+h*c))}function vc(e,t,r){let u=1/0;for(let a of e){if(!a.active)continue;let s=a.source.screen,l=a.target.screen;s.visibility<.5&&l.visibility<.5||(u=Math.min(u,pc(t,r,s.x,s.y,l.x,l.y)))}return u}function rs(e,t,r,u,a,s){return!a||!(s>0)||ho(a,r,u)||!(vc(t,r,u)<=s)?po(e,r,u,a):ns(e,r,u,l=>l.active&&l!==a)??a}function us(e,t=co()){let{nodes:r,links:u,hoveredId:a,options:s,palette:l}=e,c=$(e.hoverAmount??(a!==null?1:0),0,1),d=w=>t.layers[w.active?$i:Vi],h=(w,F)=>{let B=hc(w.active,Cn(w));for(let A=0;A<fc;A++){let L=B[A];L>ze&&F(t.layers[A],L)}};t.labelColor=l.dark;let p=e.labelClip;t.labelClip=p&&p.radius>0?[p.x,p.y,p.radius]:[0,0,0];for(let w of t.layers)w.field.reset(),w.cells.reset(),w.lines.reset(),w.arrows.reset(),w.nodes.reset();t.labels.reset();let o=uc*c,f=w=>s.focusOnHover?o*(1-Cn(w)):0,g=Yr(l.lightgray,l.light,o),D=Yr(l.gray,l.light,o),b=(w,F,B)=>tn(w,F,g,l.gray,Cn(B)),T=(w,F,B)=>tn(w,F,D,l.gray,Cn(B));if(s.organic){let w=s.organicStyle==="cells"?"cells":"goo";t.membrane={style:w,blend:oc*s.organicBlend,edgeWidth:Math.max(s.linkThickness,.5)/2,wall:lc(l)},t.lineHalfWidth=0,t.layers[cc].glow=0,t.layers[Vi].glow=s.organicGlow,t.layers[$i].glow=0;let F=w==="cells",B=F?Math.max(0,s.cellSize??ac):0,A=Yr(l.lightgray,l.gray,.3);for(let L of r){let x=L.screen.visibility;if(x<=ze)continue;let _=f(L),C=Gt(L)+B;h(L,(O,y)=>{let I=O.field.alloc(),X=O.field.data;if(X[I]=0,X[I+1]=L.screen.x,X[I+2]=L.screen.y,X[I+3]=L.screen.x,X[I+4]=L.screen.y,X[I+5]=C,X[I+6]=C,X[I+10]=x,X[I+11]=x,X[I+12]=y,!F){tn(X,I+7,L.stroke,l.light,_);return}tn(X,I+7,g,A,Cn(L));for(let Le=0;Le<3;Le++){let Je=fe(L.stroke[Le],l.light[Le],_);X[I+7+Le]=fe(X[I+7+Le],Je,ic)}let ee=O.cells.alloc(),ve=O.cells.data;ve[ee]=L.screen.x,ve[ee+1]=L.screen.y,ve[ee+2]=C*x,ve[ee+3]=0})}for(let L of u){if(!L.drawLine)continue;let x=L.source,_=L.target;x.screen.visibility<=ze&&_.screen.visibility<=ze||h(L,({field:C},O)=>{let y=C.alloc(),I=C.data;I[y]=1,I[y+1]=x.screen.x,I[y+2]=x.screen.y,I[y+3]=_.screen.x,I[y+4]=_.screen.y,I[y+5]=Gt(x)*.55,I[y+6]=Gt(_)*.55,b(I,y+7,L),I[y+10]=x.screen.visibility,I[y+11]=_.screen.visibility,I[y+12]=O})}}else if(t.membrane=null,t.lineHalfWidth=s.linkThickness/2,s.linkThickness>0)for(let w of u){if(!w.drawLine)continue;let F=Math.min(w.source.screen.visibility,w.target.screen.visibility);if(F<=ze)continue;let B=d(w).lines,A=B.alloc(),L=B.data;L[A]=w.source.screen.x,L[A+1]=w.source.screen.y,L[A+2]=w.target.screen.x,L[A+3]=w.target.screen.y,b(L,A+4,w),L[A+7]=F}if(s.arrows){let w=2*Math.sqrt(s.linkThickness);for(let F of u){let B=F.source.screen,A=F.target.screen,L=Math.min(B.visibility,A.visibility);if(L<=ze)continue;let x=A.x-B.x,_=A.y-B.y,C=Math.hypot(x,_),O=Gt(F.target)+1;if(!(C>O+4*w))continue;let y=x/C,I=_/C,X=d(F).arrows,ee=X.alloc(),ve=X.data;ve[ee]=A.x-y*O,ve[ee+1]=A.y-I*O,ve[ee+2]=y,ve[ee+3]=I,ve[ee+4]=w,T(ve,ee+5,F),ve[ee+8]=L}}let k=a===null?void 0:r.find(w=>w.sim.id===a);for(let w of r)w!==k&&Ki(d(w).nodes,w,f(w),l.light);k&&Ki(d(k).nodes,k,f(k),l.light);let M=$(e.labelOpacity??1,0,1);if(M<=ze&&!r.some(w=>(w.labelPin??0)>ze))return t;let S=e.fadeHiddenLabels===!0;for(let w of r)w!==k&&qi(t,w,s,c,M,e.bounds,S);return k&&qi(t,k,s,c,M,e.bounds,S),t}function Ki(e,t,r,u){let a=t.screen.visibility;if(a<=ze)return;let s=Gt(t),l=e.alloc(),c=e.data;c[l]=t.screen.x,c[l+1]=t.screen.y,c[l+2]=s,c[l+3]=t.shape,tn(c,l+4,t.fill,u,r),tn(c,l+7,t.stroke,u,r),c[l+10]=s*t.strokeFactor,c[l+11]=a,c[l+12]=r,c[l+13]=os(t)?t.imageLayer:-1}function os(e){return e.imageLayer!=null&&e.imageLayer>=0}function qi(e,t,r,u,a,s,l=!1){if(os(t))return;let c=Cn(t),d=$(t.labelPin??0,0,1)*(1-u*(1-c)),h=fo(t.screen.scale),p=c<1&&u<1?mi(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-u):0,o=Math.max(t.screen.labelRange*a*fe(p,l?t.screen.visibility:1,c),d*t.screen.visibility);if(o<=ze)return;let f=Math.max(c,d),g=f>0?fe(h,Math.max(h,1),f):h;gc(e,t,g,o,s,d>ze)}function gc(e,t,r,u,a,s=!1){let l=t.label;if(!l||l.w<=0)return;let c=l.w*r,d=l.h*r,h=Gt(t),p=t.screen.x-c/2,o=t.screen.y+h+5*r;if(a){if(!s&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>a.width||t.screen.y-h>a.height))return;let k=a.padding;p=$(p,k,Math.max(k,a.width-k-c)),o+d>a.height-k&&(o=t.screen.y-h-5*r-d),o=Math.max(o,k)}let[f,g,D]=e.labelClip;if(!s&&D>0&&Qr(f,g,p,o,p+c,o+d)>=D)return;let b=e.labels.alloc(),T=e.labels.data;T[b]=p,T[b+1]=o,T[b+2]=c,T[b+3]=d,T[b+4]=l.u0,T[b+5]=l.v0,T[b+6]=l.u1,T[b+7]=l.v1,T[b+8]=s?-u:u}var cs=2,_c=1,Fc=new Uint32Array(4),bc=new Float32Array([1]),as=5,is=["u_size"];function xc(e,t,r){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");let a=[];for(let[s,l]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(s);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,l),e.compileShader(c),e.attachShader(u,c),a.push(c)}return e.linkProgram(u),{program:u,shaders:a}}function yc(e,t,r){return t?r.every(u=>e.getProgramParameter(u.program,t.COMPLETION_STATUS_KHR)):!0}function Ec(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let u=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...u].join(`\n`))}for(let r of t){for(let u of r.names)r.u[u]=e.getUniformLocation(r.program,u);for(let u of r.shaders)e.deleteShader(u);r.shaders=[]}}function ss(e,t,r,u){let a=[];function s(B){let A=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,new Float32Array(B),e.STATIC_DRAW),a.push(A),A}let l=s([-1,-1,1,-1,-1,1,1,1]),c=s([0,0,1,0,0,1,1,1]),d=s([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function p(B,A,L){let{program:x,shaders:_}=xc(e,B,A),C={program:x,vao:e.createVertexArray(),u:{},names:L,shaders:_};return h.push(C),C}function o(B,A){e.bindVertexArray(B),e.bindBuffer(e.ARRAY_BUFFER,A),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(B,A,L,x,_,C){let O=p(B,A,[...is,...C]);o(O.vao,L);let y=e.createBuffer();a.push(y),e.bindBuffer(e.ARRAY_BUFFER,y);for(let[I,X,ee]of _)e.enableVertexAttribArray(I),e.vertexAttribPointer(I,X,e.FLOAT,!1,x*4,ee*4),e.vertexAttribDivisor(I,1);return e.bindVertexArray(null),{...O,instances:y}}let g=f(Oi,Ui,l,uo,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),D=f(Wi,Hi,d,oo,[[1,4,0],[2,1,4],[3,4,5]],[]),b=f(zi,Xi,l,ao,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),T=f(Yi,ji,c,io,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),k=e.createTexture();e.bindTexture(e.TEXTURE_2D,k),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let M=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,M),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function S(B,A=e.NEAREST){let L=e.createTexture();return e.bindTexture(e.TEXTURE_2D,L),e.texStorage2D(e.TEXTURE_2D,1,B,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,A),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),L}function w(){let B=[S(e.R32UI),S(e.R32UI)],A=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,A),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let L=!0,x=B.map(C=>{let O=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,O),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,C,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,A),L&&(L=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),O});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!L){for(let C of x)e.deleteFramebuffer(C);for(let C of B)e.deleteTexture(C);return e.deleteRenderbuffer(A),null}let _=p(Ni,Gi,[...is,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return o(_.vao,l),e.bindVertexArray(null),{pass:_,ids:B,fbos:x,depth:A,data:[]}}let F=null;if(u&&e.getExtension("EXT_color_buffer_float")){let B=S(e.RGBA16F,e.LINEAR),A=S(e.R16F,e.LINEAR),L=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,L),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,B,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,A,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let x=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),x){let _=f(Li,Bi,l,ur,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),C=u==="cells"?w():null,O=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];C&&O.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let y=p(ki,Ii(!!C),O);F={field:_,fbo:L,texture:B,opacity:A,composite:y,cells:C}}else e.deleteFramebuffer(L),e.deleteTexture(B),e.deleteTexture(A)}return{buffers:a,programs:h,unchecked:!0,membrane:F,line:g,arrow:D,node:b,label:T,atlas:k,images:M}}function ls(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let s of a.shaders)e.deleteShader(s)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let u=r?.cells;if(u){for(let a of u.fbos)e.deleteFramebuffer(a);for(let a of u.ids)e.deleteTexture(a);for(let a of u.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(u.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function fs(e,t,r,u,a){let s=Math.max(1,Math.round(t*u)),l=Math.max(1,Math.round(r*u)),c=Math.min(u,_c),d=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=s,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let p=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!p)return null;let o=p,f=o.getExtension("KHR_parallel_shader_compile"),g=ss(o,d,h,a),D=null,b=0,T=[],k=[],M=!1;function S(){!g||!D||(o.bindTexture(o.TEXTURE_2D,g.atlas),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,D),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.generateMipmap(o.TEXTURE_2D),w(o.TEXTURE_2D))}function w(y){o.texParameteri(y,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(y,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(y,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(y,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}let F=1;function B(){let y=g;if(!y||b===0||T.length===0)return;k.length!==T.length&&(o.deleteTexture(y.images),y.images=o.createTexture(),o.bindTexture(o.TEXTURE_2D_ARRAY,y.images),F=Math.floor(Math.log2(b))+1,o.texStorage3D(o.TEXTURE_2D_ARRAY,F,o.RGBA8,b,b,T.length),w(o.TEXTURE_2D_ARRAY),k=T.map(()=>null)),o.bindTexture(o.TEXTURE_2D_ARRAY,y.images),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let I=!1;T.forEach((X,ee)=>{!X||X===k[ee]||(o.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ee,b,b,1,o.RGBA,o.UNSIGNED_BYTE,X),k[ee]=X,I=!0)}),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),I&&o.generateMipmap(o.TEXTURE_2D_ARRAY)}function A(y){y.preventDefault(),g=null}function L(){if(!M)try{g=ss(o,d,h,a),k=[],S(),B(),O.onRestored?.()}catch(y){console.error("[Graph] Could not restore WebGL:",y)}}e.addEventListener("webglcontextlost",A),e.addEventListener("webglcontextrestored",L);function x(y,I){o.bindBuffer(o.ARRAY_BUFFER,y.instances),o.bufferData(o.ARRAY_BUFFER,I.view(),o.DYNAMIC_DRAW)}function _(y){o.useProgram(y.program),o.uniform2f(y.u.u_size??null,t,r)}function C(y,I,X){if(!y.every(Number.isFinite))return[0,0,I,X];let ee=I/t,ve=X/r,Le=Math.max(0,Math.floor(y[0]*ee)-1),Je=Math.min(I,Math.ceil(y[2]*ee)+1),St=Math.max(0,Math.floor(y[1]*ve)-1),Ot=Math.min(X,Math.ceil(y[3]*ve)+1);return Je<=Le||Ot<=St?null:[Le,X-Ot,Je-Le,Ot-St]}let O={get organicSupported(){return!!g?.membrane},maxTextureSize:Math.min(4096,o.getParameter(o.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,o.getParameter(o.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(y){D=y,S()},setImages(y,I){y!==b&&(k=[]),b=y,T=I.slice(),B()},ready(){if(M||!g||o.isContextLost()||!g.unchecked)return!0;if(!yc(o,f,g.programs))return!1;g.unchecked=!1;try{Ec(o,g.programs)}catch(y){throw ls(o,g),g=null,y}return!0},render(y){if(M||!g||o.isContextLost()||!O.ready())return;let I=g,X=1/u;o.viewport(0,0,s,l),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.enable(o.BLEND);let ee=y.membrane,ve=Math.max(ee?.blend??0,.001);function Le(Q,De,re){let et=Math.max(1,Math.ceil(re.count/Ct)),ie=Q.data[De];(!ie||ie.rows<et)&&(ie&&o.deleteTexture(ie.texture),ie={texture:o.createTexture(),rows:Math.max(et,2*(ie?.rows??0))},Q.data[De]=ie,o.bindTexture(o.TEXTURE_2D,ie.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA32F,Ct,ie.rows,0,o.RGBA,o.FLOAT,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST)),o.bindTexture(o.TEXTURE_2D,ie.texture);let _e=Math.floor(re.count/Ct),Pe=re.count-_e*Ct;if(_e>0&&o.texSubImage2D(o.TEXTURE_2D,0,0,0,Ct,_e,o.RGBA,o.FLOAT,re.data,0),Pe>0){let Xe=_e*Ct*ro;o.texSubImage2D(o.TEXTURE_2D,0,0,_e,Pe,1,o.RGBA,o.FLOAT,re.data,Xe)}return ie.texture}function Je(Q,De,re){let et=Le(Q,re,De.cells),ie=Q.pass;o.disable(o.BLEND),o.enable(o.DEPTH_TEST),o.depthFunc(o.LESS),_(ie),o.uniform1i(ie.u.u_cells??null,2),o.uniform1i(ie.u.u_first??null,3),o.uniform1f(ie.u.u_reach??null,lo),o.uniform1f(ie.u.u_depthScale??null,.5/(t+r)**2),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,et),o.bindVertexArray(ie.vao);for(let _e of[0,1])o.bindFramebuffer(o.FRAMEBUFFER,Q.fbos[_e]),o.clearBufferuiv(o.COLOR,0,Fc),o.clearBufferfv(o.DEPTH,0,bc),De.cells.count!==0&&(o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,Q.ids[_e===0?1:0]),o.uniform1f(ie.u.u_skipFirst??null,_e),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,De.cells.count));return o.disable(o.DEPTH_TEST),o.enable(o.BLEND),et}function St(Q,De,re){if(!ee)return;let et=7*ve+2,ie=Zi(De.field,et,ee.edgeWidth),_e=ie&&C(ie,s,l),Pe=ie&&C(ie,d,h);if(!_e||!Pe)return;o.enable(o.SCISSOR_TEST),o.viewport(0,0,d,h),o.scissor(Pe[0],Pe[1],Pe[2],Pe[3]),o.bindFramebuffer(o.FRAMEBUFFER,Q.fbo),o.clear(o.COLOR_BUFFER_BIT);let Xe=Q.field;x(Xe,De.field),_(Xe),o.uniform1f(Xe.u.u_pad??null,et),o.uniform1f(Xe.u.u_blend??null,ve),o.uniform1f(Xe.u.u_edge??null,ee.edgeWidth),o.blendFunc(o.ONE,o.ONE),o.bindVertexArray(Xe.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,De.field.count);let lt=Q.cells,Sn=lt?Je(lt,De,re):null;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,s,l),o.scissor(_e[0],_e[1],_e[2],_e[3]),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA);let be=Q.composite;o.useProgram(be.program),o.uniform2f(be.u.u_canvas??null,s,l),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,Q.texture),o.uniform1i(be.u.u_field??null,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,Q.opacity),o.uniform1i(be.u.u_opacity??null,1),o.uniform1f(be.u.u_blend??null,ve),o.uniform1f(be.u.u_dpr??null,u),o.uniform1f(be.u.u_glow??null,De.glow),lt&&Sn&&(o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,Sn),o.uniform1i(be.u.u_cells??null,2),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,lt.ids[0]),o.uniform1i(be.u.u_first??null,3),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,lt.ids[1]),o.uniform1i(be.u.u_second??null,4),o.uniform2f(be.u.u_size??null,t,r),o.uniform1f(be.u.u_wall??null,ee.edgeWidth),o.uniform4f(be.u.u_wallTint??null,...ee.wall),o.uniform1f(be.u.u_reach??null,lo)),o.bindVertexArray(be.vao),o.drawArrays(o.TRIANGLES,0,3),o.disable(o.SCISSOR_TEST)}function Ot(Q,De){if(Q.field.count>0&&I.membrane&&St(I.membrane,Q,De),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),Q.lines.count>0){let re=I.line;x(re,Q.lines),_(re),o.uniform1f(re.u.u_halfWidth??null,y.lineHalfWidth),o.uniform1f(re.u.u_aa??null,X),o.bindVertexArray(re.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,Q.lines.count)}if(Q.arrows.count>0){let re=I.arrow;x(re,Q.arrows),_(re),o.bindVertexArray(re.vao),o.drawArraysInstanced(o.TRIANGLES,0,6,Q.arrows.count)}if(Q.nodes.count>0){let re=I.node;x(re,Q.nodes),_(re),o.uniform1f(re.u.u_aa??null,X),o.activeTexture(o.TEXTURE0+as),o.bindTexture(o.TEXTURE_2D_ARRAY,I.images),o.uniform1i(re.u.u_images??null,as),o.bindVertexArray(re.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,Q.nodes.count)}}if(y.layers.forEach(Ot),y.labels.count>0&&D){let Q=I.label;x(Q,y.labels),_(Q),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,I.atlas),o.uniform1i(Q.u.u_atlas??null,0);let De=y.labelColor;o.uniform3f(Q.u.u_color??null,De[0],De[1],De[2]);let re=y.labelClip;o.uniform4f(Q.u.u_clip??null,re[0],re[1],re[2],Mi(re[2])),o.bindVertexArray(Q.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,y.labels.count)}o.bindVertexArray(null),o.disable(o.BLEND)},destroy(){M||(M=!0,e.removeEventListener("webglcontextlost",A),e.removeEventListener("webglcontextrestored",L),g&&!o.isContextLost()&&ls(o,g),g=null,o.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return O}var ds="static/graphExternalLinks",ms="static/graphConfig",hs="static/graphLinkImages";function ps(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,u=.1,a=.3,s=1.8,l=1,c=.5,d=.5,h=.12,p=.02,o=1e3/60,f=1.5,g=.1,D=.05,b=4,T=.05,k=.8,M=.3;function S(x,_){return typeof x=="number"&&isFinite(x)?x:_}function w(x){var _=Array.isArray(x)?x[0]:x,C=Array.isArray(x)?x[1]:x;return _>0&&C>0?[_/2,C/2]:null}function F(){var x=$a(),_=$u();return _&&x.startsWith(_.replace(/^\\//,""))&&(x=x.slice(_.replace(/^\\//,"").length),x.startsWith("/")&&(x=x.slice(1))),x}function B(x){var _=document.querySelector(\'script[src="\'+x+\'"]\');return _?Promise.resolve():new Promise(function(C,O){var y=document.createElement("script");y.src=x,y.crossOrigin="anonymous",y.onload=C,y.onerror=O,document.head.appendChild(y)})}function A(x,_){x.textContent=_,x.style.display="flex",x.style.alignItems="center",x.style.justifyContent="center",x.style.color="var(--gray)",x.style.fontSize="0.9rem"}B("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){L()}).catch(function(x){console.error("[Graph] Failed to load libraries:",x);for(var _=document.querySelectorAll(".graph-container"),C=0;C<_.length;C++)A(_[C],"Graph could not load. Check your network connection.")});function L(){var x=window.d3;if(!x){console.error("[Graph] Libraries not loaded");return}var _="graph-visited",C="graph-hide-tags",O=!1;try{O=localStorage.getItem(C)==="true"}catch{}function y(P){O=P;try{localStorage.setItem(C,P?"true":"false")}catch{}}function I(){go(),Rn()&&Jr()}var X=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',ee=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\';function ve(P,oe,q,Y,je){var de=document.createElement("button");return de.type="button",de.className=oe,de.innerHTML=q,de.setAttribute("data-tooltip",Y),de.setAttribute("aria-label",Y),de.addEventListener("click",je),P.appendChild(de),de}function Le(P,oe){var q=ve(P,"graph-tags-toggle",X,oe?"Show tags":"Hide tags",function(){y(!O),I()});q.setAttribute("aria-pressed",oe?"true":"false"),q.setAttribute("aria-label","Hide tags")}var Je=new Map;function St(P,oe){return Je.has(P)||Je.set(P,fetch(Xr(P+".json")).then(function(q){return q.ok?q.json():{}}).catch(function(q){return console.warn("[Graph] Could not load "+oe+":",q),{}})),Je.get(P)}function Ot(P){return/^https?:\\/\\//i.test(P)?P:Xr(P)}function Q(){return new Set(JSON.parse(localStorage.getItem(_)||"[]"))}function De(P){var oe=Q();oe.add(P),localStorage.setItem(_,JSON.stringify(Array.from(oe)))}function re(P,oe){if(!P)return oe;var q=document.createElement("div");q.style.color=P,q.style.position="absolute",q.style.visibility="hidden",document.body.appendChild(q);var Y=getComputedStyle(q).color;return q.remove(),Y||oe}function et(P){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(P).catch(function(){}),new Promise(function(oe){setTimeout(oe,1500)})])}async function ie(P,oe,q,Y){var je=!!Y;Y=Y||{};var de=At(oe);de===""&&(de="index");var eu=Q();qa(P);function ct(){return q!==void 0&&q!==Xe}if(ct())return function(){};var ge=JSON.parse(P.dataset.cfg||"{}");if(Y.baseConfig==="global"||Y.baseConfig==="local"){var gs=await St(ms,"the graph settings");if(ct())return function(){};var tu=gs[Y.baseConfig==="local"?"localGraph":"globalGraph"];tu&&typeof tu=="object"?ge=ps(tu,ge):console.warn("[Graph] No graph settings to start from; using the defaults.")}var ft=ge.display||{},Ds=ge.forces||{},_s=ge.drag,Tn=ge.hover!==!1,Do=ge.tapAction==="select",_o=S(ge.scale,1),Fs=S(ge.fontSize,.6),bs=!!ge.focusOnHover,Fo=ge.zoom===!0,lr=Fo&&(!je||Y.zoom===!0),bo=$(S(ge.maxZoomOut,25),1,100)/100,xo=$(S(ge.maxZoomIn,400),100,1e4)/100,yo=!je&&ge.homeButton===!0,xs=!je&&ge.focusCurrent===!0;function le(n,i=-1/0,m=1/0){return $(S(ft[n],Kr[n]),i,m)}function Eo(n){return typeof ft[n]=="boolean"?ft[n]:Kr[n]}function dt(n){return S(Ds[n],ci[n])}var Mn={organic:Eo("organic"),organicStyle:ft.organicStyle==="goo"||ft.organicStyle==="cells"?ft.organicStyle:Kr.organicStyle,cellSize:le("cellSize",0,60),organicBlend:le("organicBlend",.05,10),organicGlow:le("organicGlow",0,1),linkThickness:le("linkThickness",0),arrows:Eo("arrows"),textFadeThreshold:le("textFadeThreshold"),focusOnHover:bs},ys=getComputedStyle(document.documentElement),Ao=ys.getPropertyValue("--bodyFont").trim()||"sans-serif",nu=Fs*15,Es=et(nu+"px "+Ao),As=ge.showExternalLinks!==!1?St(ds,"external links"):Promise.resolve({}),Cs=ge.showLinkImages!==!1?St(hs,"link images"):Promise.resolve({}),ru;try{var Co=await fetchData;ru=new Map;for(var So in Co)ru.set(At(So),Co[So])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var uu=!je&&!!ge.showTags&&ge.tagToggle!==!1,wo=uu&&O,Ss=await As||{},ws=await Cs||{};if(ct())return function(){};for(var me=vi({data:ru,externalLinks:Ss,slug:de,depth:ge.depth,showTags:!!ge.showTags,hideTags:wo,removeTags:ge.removeTags||[],nodeSize:le("nodeSize",0),linkImages:ws,imageSize:le("imageSize",.5,5)}),Ve=new Map,cr=0;cr<me.nodes.length;cr++)Ve.set(me.nodes[cr].id,me.nodes[cr]);var Ne=null;if(Array.isArray(Y.initial)&&(Ne=new Set(Y.initial.filter(function(n){return Ve.has(n)}))),Y.positions)for(var Ro in Y.positions){var ou=Ve.get(Ro),Ln=Y.positions[Ro];ou&&Ln&&isFinite(Ln[0])&&isFinite(Ln[1])&&(ou.x=Ln[0],ou.y=Ln[1])}function mt(n){return Ne===null||Ne.has(n)}function Rs(){return Ne===null?me:{nodes:me.nodes.filter(function(n){return Ne.has(n.id)}),links:me.links.filter(function(n){return Ne.has(n.source.id)&&Ne.has(n.target.id)}),linkKeys:me.linkKeys}}var To=Math.max(0,dt("linkDistance")),Ut=er(Y.spacing),ht=To*Ut,fr={centreStrength:qu(dt("centreForce")),chargeStrength:fi(dt("repelForce")),linkStrength:qu(dt("linkForce")),linkDistance:ht,lengthScale:Ut};if(await Es,ct())return function(){};var pt={};function Mo(){var n=getComputedStyle(document.documentElement);function i(m,v){return Qa(re(n.getPropertyValue(m).trim(),v))}pt.secondary=i("--secondary","#c792ea"),pt.tertiary=i("--tertiary","#82aaff"),pt.gray=i("--gray","#6c6c6c"),pt.lightgray=i("--lightgray","#d4d4d4"),pt.dark=i("--dark","#1a1a1a"),pt.light=i("--light","#f5f5f5")}Mo();var Z=P.offsetWidth,J=P.offsetHeight||250,au=Math.min(window.devicePixelRatio||1,cs),ue=document.createElement("canvas");ue.style.display="block",ue.style.touchAction="none",P.appendChild(ue);var $e=null;try{$e=fs(ue,Z,J,au,Mn.organic?Mn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!$e)return ue.remove(),A(P,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Mn.organic=Mn.organic&&$e.organicSupported;var iu=null;if(yo||uu){var un=document.createElement("div");un.className="graph-controls",P.appendChild(un),yo&&(iu=ve(un,"graph-home",ee,"Go to the current page",Nu)),uu&&Le(un,wo)}var ae=ft.lens==="focus"||ft.lens==="scroll"?ft.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",su=Tn&&ae==="focus",lu=le("lensMagnification",1,16),Ge=lu,cu=le("lensReach",0),fu=le("lensPull",0,.9),Lo=cu>0?1-fu:1,Bo=le("lensTransition",0),Wt=le("lensSpread",0,200),ko=le("nodeSpacing",0,1e3),Io=le("lensEdgePan",0,1e3),Ts=le("hoverLinkSlack",0),Po=le("hoverShift",0,4),No=le("hoverEdgeBias",0,8),Ms=le("hoverFade",0),Go=le("hoverDelay",0),Ls=le("scrollSpeed",.1,10),Bs=Math.max(0,dt("hoverRestHold")),ks=Math.max(0,dt("hoverFocusHold")),dr=Math.max(0,dt("hoverSettleFade")),du=Math.max(0,dt("stopAfter"))*1e3,Oo=$(dt("stopEnergy"),0,100)/100,Uo=le("lensLinkPull",0,.9),Is=le("lensLinkPullRadius",0),Ps=Math.min(.9,Uo*s),Bn=le("lensInset",0,Math.min(Z,J)/3),on={hideScale:le("lensHideScale",0,1),labelRadius:le("lensLabelRadius",0)},Ns=1-le("lensSmoothing",0,.95),mu=rr(Ge,l),Gs=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Ht=!1,mr=0,Wo=li(me.nodes.map(function(n){return n.text}),nu,Ao,au,$e.maxTextureSize,fo(Ge*nn(2)),le("labelWidth",0)*nu);$e.setLabelAtlas(Wo.canvas);function hu(n){var i=pt[n.tint];n.stroke=i,n.fill=n.hollow||n.imageLayer!=null?pt.light:i}for(var hr=[],tt=new Map,pr=0;pr<me.nodes.length;pr++){var vt=me.nodes[pr],Ho=vt.tag||vt.external,pu={sim:vt,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:vt.external?so:Qi,tint:vt.id===de||vt.external?"secondary":eu.has(vt.id)||vt.tag?"tertiary":"gray",hollow:Ho,fill:null,stroke:null,strokeFactor:Ho?.25:0,label:Wo.rects[pr],active:!1,highlight:0,labelPin:0,reveal:1};hu(pu),hr.push(pu),tt.set(vt.id,pu)}for(var an=hr.filter(function(n){return!!n.sim.image}).slice(0,$e.maxImageLayers),vu=0,gu=0;gu<an.length;gu++)vu=Math.max(vu,an[gu].sim.radius);var zo=oi(vu*Ge*nn(2),au,an.length),Du=an.map(function(){return null}),vr=!1;an.forEach(function(n,i){ii(Ot(n.sim.image)).then(function(m){if(!(Yn||!m)){var v=ai(m,zo,{shape:n.shape===so?"diamond":"disc",ring:h});v&&(Du[i]=v,vr=!0,Zt())}})});function Os(){$e.setImages(zo,Du),an.forEach(function(n,i){Du[i]&&(n.imageLayer=i,n.strokeFactor=h,hu(n))})}for(var gr=0,_u=0;_u<me.nodes.length;_u++)gr=Math.max(gr,me.nodes[_u].radius);var Us=me.links.map(function(n){var i=me.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:tt.get(n.source.id),target:tt.get(n.target.id),drawLine:!(i&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),sn,Fe,Re,Ke;function Xo(){sn=Rs(),Fe=sn.nodes,Re=hr.filter(function(n){return mt(n.sim.id)}),Ke=Us.filter(function(n){return mt(n.source.sim.id)&&mt(n.target.sim.id)})}var ne,Yo,ln,Dr,_r;function jo(){ne=Qu(x,sn,fr),ne.stop(),Yo=ne.force("link"),ln=sn.links.map(function(){return ht}),Dr=ln.slice(),_r=!0,It=null,Xn=!0}Xo(),jo();var j={mode:ae,width:Z,height:J,margin:Bn,cx:Z/2,cy:J/2,magnification:ae==="focus"?1:Ge,mix:ae==="focus"?{magnification:Ge,amount:0}:null},kn=[Z/2,J/2],Rt=1,nt=null,cn=ae==="focus"?0:1,fn=cn,In=new Map,Tt=!0,Oe=!0,W={k:1,x:Z/2,y:J/2},dn=!0,Ee=null,he=[0,0],Ce=null,rt=null,Fr=!1,zt=1,Xt=1,Be=null,Yt=1,Se=null,ut=null;function mn(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=0;i<Fe.length;i++){var m=Fe[i];m.x<n.minX&&(n.minX=m.x),m.x>n.maxX&&(n.maxX=m.x),m.y<n.minY&&(n.minY=m.y),m.y>n.maxY&&(n.maxY=m.y)}return n}function Pn(){var n=mn();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Ws(n){return Math.min(gr*nn(n),Math.min(Z,J)/8)}function Vo(n,i){var m=2*(Bn+Math.min(i,Math.min(Z,J)/8)),v=Math.max(Z-m,1)/Math.max(n.maxX-n.minX,1),E=Math.max(J-m,1)/Math.max(n.maxY-n.minY,1);return $(Math.min(v,E,1)*_o,e,t)}function Hs(n){if(!(ko>0)||Fe.length<2)return 0;var i=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),m=Math.min(ko/Math.sqrt(i/Fe.length),1)*_o;return $(m,e,t)}function Fu(n,i){return Math.max(n/2-Bn-Ws(i),1)/i}function br(n,i,m,v,E,R){var N=Fu(v,E);return m-i<=2*N?R?$(n,m-N,i+N):(i+m)/2:$(n,i+N,m-N)}function $o(n,i,m){return rt?[br(rt[0],n.minX,n.maxX,Z,i,m),br(rt[1],n.minY,n.maxY,J,i,m)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function Nn(){return[(Z/2-W.x)/W.k,(J/2-W.y)/W.k]}var Ko=!!Y.stableFit;function zs(n){var i=Math.max(Z/2-Bn,1),m=Math.max(J/2-Bn,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-i),minY:Math.min(isFinite(n.minY)?n.minY:0,-m),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,i),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,m)}}function bu(n){var i=n||mn();if(Ko&&(i=zs(i)),!isFinite(i.minX))return Fr=!1,{k:zt,base:1,x:Z/2,y:J/2};var m=Vo(i,0);m=Vo(i,gr*nn(m));var v=m;m=Math.max(m,Hs(i));var E=xu(m);Fr=E>v*(1+1e-6);var R=ae==="scroll"&&Ee?Ee:$o(i,E);return{k:E,base:m,x:Z/2-E*R[0],y:J/2-E*R[1]}}function xu(n){return $(n*zt,e,t)}function Xs(n){if(zt===Xt)return Se||(Be=null),!1;var i=dn?1:jr(M,n),m=Math.exp(fe(Math.log(zt),Math.log(Xt),i));return Math.abs(m/Xt-1)<.001&&(m=Xt),zt=m,!0}function qo(n){var i=nr(j,Be.screen[0],Be.screen[1]);return[Be.world[0]+(Z/2-i[0])/n,Be.world[1]+(J/2-i[1])/n]}function Qo(n,i){if(Xt=$(n,bo,xo),Be=null,i){var m=gt(i[0],i[1]);isFinite(m[0])&&isFinite(m[1])&&(Be={screen:i,world:m})}Be&&(ut=null,Ce=null),se()}function Zo(n,i,m){return n<m?-we(0,1,(m-n)/m):n>i-m?we(0,1,(n-(i-m))/m):0}function Ys(n,i){if(Fr)return!0;if(!n||!(W.k>0)||!isFinite(i.minX))return!1;var m=Nn(),v=Fu(Z,W.k),E=Fu(J,W.k);return i.minX<m[0]-v||i.maxX>m[0]+v||i.minY<m[1]-E||i.maxY>m[1]+E}function js(n,i,m){if(!(Io>0)||!Ie||!Ht||We)return!1;var v=Math.min(Io,Math.min(Z,J)/3),E=Zo(Ie[0],Z,v),R=Zo(Ie[1],J,v);if(E===0&&R===0||!Ys(i,m))return!1;var N=k*Math.min(Z,J)*n/1e3/Math.max(W.k,1e-9),U=rt||Nn(),G=[br(U[0]+E*N,m.minX,m.maxX,Z,W.k,i),br(U[1]+R*N,m.minY,m.maxY,J,W.k,i)];rt=G;var V=Math.abs(G[0]-U[0])+Math.abs(G[1]-U[1])>1e-9;return V&&(ut=null),V}function Jo(){return!ut||!kt(ut)?!1:(rt=[ut.x,ut.y],!0)}function Vs(n){var i=dn?1:jr(Ns,n),m=dn?1:n/Bo,v=!1,E=.15;nt&&(nt.t=dn?1:rn(nt.t,1,n/nt.ms),$s(fe(nt.from,nt.to,we(0,1,nt.t))),nt.t>=1&&(nt=null,Ue&&Rr()),v=!0,Oe=!0);var R=Xs(n);if(R&&(v=!0,Oe=!0),dn){Jo();var N=bu();Gn(N.k,N.x,N.y),Yt=N.base,v=!0,Oe=!0}else if(ae==="scroll"){if(Ce&&!z){var U=Ee||Pn(),G=yu(Ce.at()),V=fe(U[0],G[0],i),te=fe(U[1],G[1],i);Ee=[V,te],Ce.reached||(Oe=!0),Math.hypot(G[0]-V,G[1]-te)*W.k*Ge<.5&&(Ee=Ce.release?null:G,Ce.hold?Ce.reached=!0:Ce=null)}var H=Ue||it()?Yt:fe(Yt,bu().base,E);Yt=H;var K=xu(H);Be&&(Ee=yu(qo(K)));var Ae=Ee||Pn();Gn(K,Z/2-K*Ae[0],J/2-K*Ae[1])&&(v=!0)}else{var xe=ce||it()&&!We,ye=mn(),Te=js(n,xe,ye);Te&&(Oe=!0);var Me=Jo(),xt=bu(ye),_n=xe?Yt:fe(Yt,xt.base,E);Yt=_n;var Qe=xu(_n);if(Be&&(rt=qo(Qe)),!xe||Te||R||Be||Me)if(rt){var Ze=$o(ye,Qe,xe),jn=Z/2-Qe*Ze[0],He=J/2-Qe*Ze[1],Vn=xe&&!Me||Te||Be;(Vn?Gn(Qe,jn,He):Gn(Qe,fe(W.x,jn,E),fe(W.y,He,E)))&&(v=!0)}else Gn(Qe,fe(W.x,xt.x,E),fe(W.y,xt.y,E))&&(v=!0)}if(ae==="focus"){var Jt=yi(j,kn[0],kn[1]),st=ce?1:i,$n=fe(j.cx,Jt[0],st),Kn=fe(j.cy,Jt[1],st),en=fe(j.magnification,Rt,i);(Math.abs(en-Rt)<.001||cn>=1)&&(en=Rt);var Fn=rn(cn,fn,m);(Math.abs($n-j.cx)>.01||Math.abs(Kn-j.cy)>.01||Fn!==cn||en!==j.magnification)&&(v=!0,Oe=!0),j.cx=$n,j.cy=Kn,cn=Fn,j.magnification=en,j.mix.amount=we(0,1,cn)}else if(!z&&(he[0]!==0||he[1]!==0)){ea(he[0]*n,he[1]*n);var qn=Math.pow(.94,n/16);he[0]*=qn,he[1]*=qn,Math.hypot(he[0],he[1])<.01&&(he=[0,0]),v=!0}var Pr=!Gs||Ht||z?1:0,Qn=rn(mr,Pr,m);return Qn!==mr&&(v=!0),mr=Qn,dn=!1,v}function $s(n){Ge=n,mu=rr(n,l),j.mix?j.mix.magnification=n:j.magnification=n}function Gn(n,i,m){var v=Math.abs(n-W.k)>W.k*1e-4||Math.abs(i-W.x)>.01||Math.abs(m-W.y)>.01;return W={k:n,x:i,y:m},v}function yu(n){var i=mn();return isFinite(i.minX)?[$(n[0],i.minX,i.maxX),$(n[1],i.minY,i.maxY)]:n}function ea(n,i){Ee||(Ee=Pn());var m=Ls/(W.k*Ge),v=[Ee[0]-n*m,Ee[1]-i*m];Ee=yu(v),Oe=!0,Ee[0]!==v[0]&&(he[0]=0),Ee[1]!==v[1]&&(he[1]=0)}function gt(n,i){var m=nr(j,n,i);return[(m[0]-W.x)/W.k,(m[1]-W.y)/W.k]}var ke=null,On=[],ot=!0,z=null,ce=null,xr=!1,Mt=!1,Dt=null,_t=new Set,Ue=null,Ie=null,at=null,yr=0,Eu=!1,Un=null,ta=0,hn=0,jt=null;$e.onRestored=se;function pn(){return ke!==null&&tt.get(ke)||null}function it(){return Mt&&!Lr?null:pn()}var Au=null,Er=new Set;function Cu(){var n=it();n!==Au&&(at=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,Rr(),Wn(),Vt(.2),se())}function na(){Mt&&(Mt=!1,ut=null,Cu())}function Vt(n){ne.alpha()<n&&(ne.alpha(n),wu())}var Su=performance.now(),Ar=[0,0],Cr=[1/0,1/0];function wu(){Su=performance.now(),Ar=[0,0],Cr=[1/0,1/0]}function ra(n,i){var m=Math.min(dr,du),v=du>0?tr(i-Su,du-m,m):1;return Math.min(v,tr(i-Cr[n],0,dr))}function Ks(n){if(Oo>0){for(var i=!!(it()||ce),m=i?_t:null,v=[0,0],E=0;E<Fe.length;E++){var R=Fe[E],N=(R.vx||0)*(R.vx||0)+(R.vy||0)*(R.vy||0);isFinite(N)&&(v[m&&m.has(R.id)?0:1]+=N)}for(var U=0;U<2;U++)v[U]>Ar[U]?Ar[U]=v[U]:Cr[U]===1/0&&v[U]<Oo*Ar[U]&&(Cr[U]=n)}}function Wn(){var n=it();n!==Au&&Er.clear(),Au=n;var i=ce||(n?n.sim:null);Dt&&Dt!==i&&(Dt.fx=null,Dt.fy=null),i&&i!==Dt&&(i.fx=i.x,i.fy=i.y),Dt=i,ne.isolate(n||ce?_t:new Set,!ce),ne.focusCentre(n||ce?at:null),ne.alphaTarget(ce?.3:n?.18:0),wu(),Xn=!0}function Ru(){Un=null,hn&&(clearTimeout(hn),hn=0);var n=jt;jt=null,n&&n!==Dt&&n!==ce&&n!==bt&&(n.fx=null,n.fy=null)}function Tu(n){if(n===null||_t.has(n)||Go<=0){var i=Un!==null;Ye(n),i&&(ue.style.cursor=$t(pn()));return}var m=performance.now();if(n!==Un){Ru(),Un=n,ta=m;var v=tt.get(n)||null;ue.style.cursor=$t(v),v&&v.sim.fx==null&&(jt=v.sim,jt.fx=jt.x,jt.fy=jt.y)}var E=ta+Go-m;if(E<=0){Ye(n);return}hn||(hn=setTimeout(function(){hn=0,se()},E))}function Ye(n){if(Ru(),n!==ke){ke=n,_t=mo(Re,Ke,n);var i=pn();at=i&&isFinite(i.sim.x)&&isFinite(i.sim.y)?[i.sim.x,i.sim.y]:null,ae==="scroll"&&n!==null&&!Ee&&(Ee=Pn()),Rr(),Wn(),Vt(.2),ae==="focus"&&(ue.style.cursor=$t(pn())),se(),typeof Y.onHover=="function"&&On.push(n)}}function qs(n,i){var m=Z/2,v=J/2,E=to(i[0]-n[0],(n[0]+i[0])/2-m,m,No),R=to(i[1]-n[1],(n[1]+i[1])/2-v,v,No);if(!(E===0&&R===0)){var N=gt(n[0],n[1]),U=gt(n[0]+E,n[1]+R),G=(N[0]-U[0])*Po,V=(N[1]-U[1])*Po;if(!(!isFinite(G)||!isFinite(V)||G===0&&V===0)){for(var te=0;te<Re.length;te++)if(Re[te].active){var H=Re[te].sim;H.x+=G,H.y+=V,H.fx!=null&&(H.fx+=G),H.fy!=null&&(H.fy+=V)}at&&(at=[at[0]+G,at[1]+V],ne.focusCentre(at)),Tt=!0,Oe=!0,se()}}}function ua(n){return!(typeof Y.canOpen=="function"&&!Y.canOpen(n))}function $t(n){return n&&ua(n.sim.id)?"pointer":""}function oa(n){ua(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Xr(n.id))}function vn(n){var i=ue.getBoundingClientRect();return[n.clientX-i.left,n.clientY-i.top]}function gn(n){return po(Re,n[0],n[1],pn())}function Mu(n){var i=rs(Re,Ke,n[0],n[1],pn(),Ts);return i?i.sim.id:null}function Qs(){return Mu([j.cx,j.cy])}function aa(n){return ke!==null&&!(n&&_t.has(n.sim.id))}function ia(n){if(ue.setPointerCapture)try{ue.setPointerCapture(n)}catch{}}function sa(n){if(z&&n.pointerId!==z.id){n.pointerType==="touch"&&Zs(n);return}if(!(z||n.pointerType==="mouse"&&n.button!==0)){Zt();var i=vn(n);Ie=i,n.pointerType!=="touch"&&(Ht=!0);var m=gn(i),v=ae==="focus"&&n.pointerType!=="touch"&&aa(m);na(),z={id:n.pointerId,start:i,last:i,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ae==="scroll"&&Math.hypot(he[0],he[1])>p,clearsOnly:v},he=[0,0],ia(n.pointerId),ae==="focus"?(kn=i,We||(fn=1,Rt=Lo),v?Ye(null):(m&&_s&&n.pointerType==="mouse"&&(ce=m.sim,Wn(),Vt(.3)),(Tn||ce)&&Ye(m?m.sim.id:null))):(Ce=null,Tn&&!Do&&(xr=!0),se())}}function la(n){if(fa(n)){Js(n);return}Zt();var i=vn(n),m=Ie;if(Ie=i,!z||n.pointerId!==z.id){if(n.pointerType==="touch")return;Ht||se(),Ht=!0;var v=!1;if(Mt&&ae==="focus"){var E=gn(i);if(!E||!_t.has(E.sim.id)){ue.style.cursor=$t(E);return}na(),v=!0,su||Ye(null)}if(!su){ue.style.cursor=$t(gn(i));return}var R=ke;Tu(Mu(i)),m&&!v&&ke!==null&&ke===R&&qs(m,i);return}var N=i[0]-z.last[0],U=i[1]-z.last[1],G=Math.max(n.timeStamp-z.lastTime,1);z.last=i,z.lastTime=n.timeStamp,Math.hypot(i[0]-z.start[0],i[1]-z.start[1])>6&&(z.moved=!0),ae==="focus"?kn=i:z.moved&&(ea(N,U),he=[.7*he[0]+.3*N/G,.7*he[1]+.3*U/G]),se()}function Sr(n){if(fa(n)){el(n);return}if(!(!z||n.pointerId!==z.id)){Zt();var i=vn(n),m=!z.moved&&!z.stopsFling&&!z.clearsOnly&&n.timeStamp-z.startTime<500;if(n.timeStamp-z.lastTime>80&&(he=[0,0]),ce&&(ce=null,Wn()),z=null,ae==="focus"&&n.pointerType!=="mouse"&&(fn=0,Rt=1),n.type==="pointerup"&&m){var v=gn(i);if(ae==="scroll"&&Do){if(v&&v.sim.id===ke)oa(v.sim);else if(aa(v))Ye(null);else if(v){Ye(v.sim.id);var E=v.sim;Ce={at:function(){return[E.x,E.y]},hold:!0}}else{Ye(null);var R=gt(i[0],i[1]);isFinite(R[0])&&isFinite(R[1])&&(Ce={at:function(){return R}})}Ce&&(he=[0,0])}else v&&oa(v.sim)}if(ae!=="scroll"&&(n.pointerType==="touch"||!Tn)&&Ye(null),!su&&n.pointerType!=="touch"){var N=$t(gn(i));N&&(ue.style.cursor=N)}se()}}function Zs(n){if(!(!lr||Se||ce)){var i=vn(n),m=ca(z.last,i),v=gt(m[0],m[1]);!isFinite(v[0])||!isFinite(v[1])||(Zt(),Se={id:n.pointerId,at:i,d0:Math.max(da(i),1),z0:zt,world:v},z.moved=!0,he=[0,0],Ce=null,ut=null,ia(n.pointerId),ma())}}function ca(n,i){return[(n[0]+i[0])/2,(n[1]+i[1])/2]}function fa(n){return!!Se&&(n.pointerId===z.id||n.pointerId===Se.id)}function da(n){return Math.hypot(n[0]-z.last[0],n[1]-z.last[1])}function Js(n){var i=vn(n);n.pointerId===Se.id?Se.at=i:(z.last=i,z.lastTime=n.timeStamp),ma()}function ma(){var n=da(Se.at);zt=Xt=$(Se.z0*n/Se.d0,bo,xo),Be={screen:ca(z.last,Se.at),world:Se.world},Oe=!0,se()}function el(n){n.pointerId===z.id&&(z.id=Se.id,z.start=z.last=Se.at,z.startTime=z.lastTime=n.timeStamp),Se=null,Be=null,he=[0,0],se()}function wr(n){n.preventDefault();var i=n.deltaMode===1?.05:n.deltaMode?1:.002,m=-n.deltaY*i*(n.ctrlKey?10:1);!isFinite(m)||m===0||Qo(Xt*Math.pow(2,m),vn(n))}function ha(n){z||n.pointerType==="touch"||(Ie=null,Ht=!1,se(),ae==="scroll"?ue.style.cursor="":Mt||Tu(null))}function pa(n){ae!=="focus"||n.pointerType==="touch"||z&&n.pointerId===z.id||(Dn=[n.clientX,n.clientY],va=!!un&&n.target instanceof Node&&un.contains(n.target),ga())}var va=!1;function ga(){if(Dn){var n=ue.getBoundingClientRect(),i=n.left,m=n.top,v=n.left+n.width,E=n.top+n.height;if(We&&We.box){var R=n.left+n.width/2,N=n.top+n.height/2;i=R-We.box[0],v=R+We.box[0],m=N-We.box[1],E=N+We.box[1]}var U=Qr(Dn[0],Dn[1],i,m,v,E),G,V;We?(G=1-We.pull*eo(U,cu),V=0):va?(G=1,V=0):(G=U>0?1-fu*eo(U,cu):Lo,V=U>0?0:1),!(V===0&&fn===0&&G===1&&Rt===1)&&(kn=[Dn[0]-n.left,Dn[1]-n.top],Rt=G,fn=V,se())}}function Da(){z||(Ht=!1,fn=0,Rt=1,se())}ue.addEventListener("pointerdown",sa),ue.addEventListener("pointermove",la),ue.addEventListener("pointerup",Sr),ue.addEventListener("pointercancel",Sr),ue.addEventListener("pointerleave",ha),lr&&ue.addEventListener("wheel",wr,{passive:!1}),window.addEventListener("pointermove",pa,{passive:!0}),document.documentElement.addEventListener("mouseleave",Da);var _a=co(),Lu={x:j.cx,y:j.cy,radius:on.labelRadius},Kt={nodes:Re,links:Ke,hoveredId:null,options:Mn,palette:pt,bounds:{width:Z,height:J,padding:4},labelClip:Lu,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ae==="scroll"&&Wt>0};function tl(){if(ae==="scroll"||Er.size===0||!it()||!(W.k>0)){ne.focusBounds(null);return}var n=wi(j,mu);ne.focusBounds([(n[0]-W.x)/W.k,(n[1]-W.y)/W.k,(n[2]-W.x)/W.k,(n[3]-W.y)/W.k],Er)}function Bu(n){var i=Z<=J?En(j,j.cx+n,j.cy):En(j,j.cx,j.cy+n);return{radius:Math.hypot(i.x-j.cx,i.y-j.cy),scale:i.scale}}function ku(n){var i=Z<=J?nr(j,j.cx+n,j.cy):nr(j,j.cx,j.cy+n);return Math.hypot(i[0]-j.cx,i[1]-j.cy)}function nl(n){if(ae!=="scroll"||!(Wt>0)||!n)return null;var i=[],m=0;if(_t.forEach(function(H){var K=tt.get(H);K&&H!==n.sim.id&&(i.push(K.sim),m=Math.max(m,K.sim.radius))}),i.length===0)return null;var v=nn(W.k),E=m*v,R=n.sim.radius*v*Ge,N=ku(R+.75*Wt),U=ku(R+.75*Wt+E*Bu(N).scale),G=rl(),V=on.hideScale>0?rr(Ge,on.hideScale):.9,te=_i(i.length,{inner:U,shown:.95*Math.max(mu,V)*G,hidden:on.hideScale>0?rr(Ge,Ju(on.hideScale))*ul():0,spacing:Wt/Ge+2*E,fits:function(H){var K=Bu(H);return 2*Math.PI*K.radius/(Wt+2*E*K.scale)},next:function(H){var K=Bu(H);return ku(K.radius+Wt+2*E*K.scale)}});return te.length===0?null:{hub:n.sim,slots:Fi(n.sim,i,te.map(function(H){return H.count})),radii:te.map(function(H){return H.radius}),world:te.map(function(H){return H.radius/W.k})}}function rl(){return Math.max(Math.min(Z,J)/2-yn(j),1)}function ul(){var n=yn(j);return Math.max(Math.hypot(Z/2-n,J/2-n),1)}function Rr(){Ue=nl(it()),Ue?ne.focusRing(Ue.hub,Ue.slots,Ue.world):ne.focusRing(null,null,[]),Tt=!0,Oe=!0}function ol(){if(Tt){Tt=!1;var n=Oe;Oe=!1;var i=it()?Ps:Uo*(j.mix?j.mix.amount:1),m=!!Ue&&W.k>0;if(!(i===0&&_r&&!m)){In.clear();var v=it();v?In.set(v.sim.id,1):i>0&&es(Re,j.cx,j.cy,Is,In);for(var E=0,R=0;R<sn.links.length;R++){var N=sn.links[R],U=null;m&&(N.source===Ue.hub?U=Ue.slots.get(N.target.id):N.target===Ue.hub&&(U=Ue.slots.get(N.source.id)));var G=U?Ue.world[U.ring]:gi(ht,i,In.get(N.source.id)||0,In.get(N.target.id)||0);Dr[R]=G,E=Math.max(E,Math.abs(G-ln[R]))}if(E>r*Math.max(ht,1)){var V=ln;ln=Dr,Dr=V,_r=i===0&&!m,Yo.distance(function(te,H){return ln[H]}),n&&Vt(u)}}}}var Fa=Math.max(0,S(Y.revealFade,600)),Tr=!1,Lt=[],Ft=new Set,qt=null,Mr=[],Bt=[],Hn=null,Iu=0,qe=null,zn=!1,We=null,Dn=null;function ba(n,i){return typeof n=="string"?n:typeof n=="function"?n(i):n&&typeof n=="object"?n[i]:null}function kt(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function xa(){for(var n=0,i=0,m=0,v=0;v<Fe.length;v++)kt(Fe[v])&&(n+=Fe[v].x,i+=Fe[v].y,m++);return m>0?[n/m,i/m]:null}function al(n,i,m,v,E){if(n.vx=0,n.vy=0,!kt(n)){if(v){var R=gt(Z/2,J/2);if(isFinite(R[0])&&isFinite(R[1])){var N=Math.random()*2*Math.PI,U=1/Math.max(W.k,1e-9);n.x=R[0]+Math.cos(N)*U,n.y=R[1]+Math.sin(N)*U;return}}var G=i!=null&&mt(i)?Ve.get(i):null;if(!kt(G)){G=null;for(var V=0;V<me.links.length&&!G;V++){var te=me.links[V],H=te.source===n?te.target:te.target===n?te.source:null;H&&mt(H.id)&&kt(H)&&(G=H)}}var K,Ae,xe,ye;if(G)Ae=G.x,xe=G.y,K=E&&Math.hypot(Ae-E[0],xe-E[1])>=1?Math.atan2(xe-E[1],Ae-E[0]):Math.random()*2*Math.PI,K+=(Math.random()-.5)*(Math.PI/1.5),ye=G.radius+n.radius+4;else{var Te=mn();Ae=E?E[0]:0,xe=E?E[1]:0,K=Math.random()*2*Math.PI,ye=isFinite(Te.minX)?Math.hypot(Te.maxX-Te.minX,Te.maxY-Te.minY)/2+Math.max(ht,30):Math.random()*10}if(n.x=Ae+Math.cos(K)*ye,n.y=xe+Math.sin(K)*ye,m&&G){var Me=Math.max(.6*ht,3*(G.radius+n.radius))/1.5;n.vx=Math.cos(K)*Me,n.vy=Math.sin(K)*Me}}}function ya(n){var i=ne.alpha();ne.stop(),Xo(),Kt.nodes=Re,Kt.links=Ea(),jo(),ne.alpha(Math.max(i,n)),_t=mo(Re,Ke,ke),Rr(),Wn(),se()}function il(){if(Lt.length!==0){var n=Lt;if(Lt=[],Ne===null){for(var i=0;i<n.length;i++)n[i].resolve();return}for(var m=xa(),v=0,E=0;E<n.length;E++){var R=n[E],N=R.ids,U={nodes:[],whenSeen:R.whenSeen,pending:R.whenSeen,resolve:R.resolve};if(Bt.push(U),R.whenSeen){Mr.push({request:R,wait:U});continue}for(var G=0;G<N.length;G++){var V=N[G],te=Ve.get(V);if(!(!te||Ne.has(V))){var H=!!R.pop;al(te,ba(R.from,V),H,!!R.centre,m),Ne.add(V),Br.add(V),Er.add(V);var K=tt.get(V);K.revealMs=Math.max(0,S(R.fade,Fa)),K.revealPop=H,K.highlight=0,K.reveal=K.revealMs>0?0:1,K.reveal<1&&(Tr=!0),U.nodes.push(K),v++}}}!qt&&Mr.length>0&&Aa(),v!==0&&ya(.3)}}function Ea(){return Ft.size===0?Ke:Ke.filter(function(n){return!Ft.has(n.source)&&!Ft.has(n.target)})}function Aa(){var n=Mr.shift(),i=new Map,m=[];function v(Zn){var yt={};for(var Ta in Zn)yt[Ta]=Zn[Ta];return delete yt.index,yt.vx=0,yt.vy=0,yt.fx=null,yt.fy=null,i.set(Zn.id,yt),m.push(yt),yt}for(var E=[],R=0;R<Fe.length;R++){var N=Fe[R];if(kt(N)){var U=v(N);U.fx=N.x,U.fy=N.y,E.push([N,N.x,N.y])}}for(var G=[],V=n.request,te=0;te<V.ids.length;te++){var H=V.ids[te];!Ve.has(H)||Ne.has(H)||i.has(H)||(v(Ve.get(H)),G.push(H))}for(var K=new Map,Ae=0;Ae<me.links.length;Ae++){var xe=me.links[Ae],ye=xe.source.id,Te=xe.target.id;!i.has(ye)||!i.has(Te)||(K.has(ye)||K.set(ye,[]),K.has(Te)||K.set(Te,[]),K.get(ye).push(Te),K.get(Te).push(ye))}for(var Me=xa(),xt=mn(),_n=new Set(E.map(function(Zn){return Zn[0].id})),Qe=0;Qe<G.length;Qe++){for(var Ze=i.get(G[Qe]),jn=ba(V.from,Ze.id),He=_n.has(jn)?i.get(jn):null,Vn=K.get(Ze.id)||[],Jt=0;Jt<Vn.length&&!He;Jt++)_n.has(Vn[Jt])&&(He=i.get(Vn[Jt]));var st;if(He){st=Me&&Math.hypot(He.x-Me[0],He.y-Me[1])>=1?Math.atan2(He.y-Me[1],He.x-Me[0]):Math.random()*2*Math.PI,st+=(Math.random()-.5)*(Math.PI/1.5);var $n=He.radius+Ze.radius+4;Ze.x=He.x+Math.cos(st)*$n,Ze.y=He.y+Math.sin(st)*$n}else{st=Math.random()*2*Math.PI;var Kn=isFinite(xt.minX)?Math.hypot(xt.maxX-xt.minX,xt.maxY-xt.minY)/2+Math.max(ht,30):Math.random()*10;Ze.x=(Me?Me[0]:0)+Math.cos(st)*Kn,Ze.y=(Me?Me[1]:0)+Math.sin(st)*Kn}_n.add(Ze.id)}for(var en=[],Fn=0;Fn<me.links.length;Fn++){var qn=me.links[Fn],Pr=i.get(qn.source.id),Qn=i.get(qn.target.id);Pr&&Qn&&en.push({source:Pr,target:Qn})}var Uu=Qu(x,{nodes:m,links:en,linkKeys:me.linkKeys},fr);Uu.stop(),Uu.alpha(1),qt={sim:Uu,copyById:i,fresh:G,shown:E,job:n}}function sl(){if(qt){var n=qt.sim,i=performance.now()+b;do n.tick();while(n.alpha()>=D&&performance.now()<i);n.alpha()<D&&ll()}}function ll(){var n=qt;qt=null;for(var i=0,m=0,v=0;v<n.shown.length;v++)i+=n.shown[v][0].x-n.shown[v][1],m+=n.shown[v][0].y-n.shown[v][2];n.shown.length>0&&(i/=n.shown.length,m/=n.shown.length);for(var E=n.job.request,R=n.job.wait,N=0,U=0;U<n.fresh.length;U++){var G=n.fresh[U];if(!Ne.has(G)){var V=Ve.get(G),te=n.copyById.get(G);V.x=te.x+i,V.y=te.y+m,V.vx=0,V.vy=0,Ne.add(G);var H=tt.get(G);H.revealMs=Math.max(0,S(E.fade,Fa)),H.revealPop=!!E.pop,H.highlight=0,H.reveal=0,Ft.add(H),R.nodes.push(H),N++}}R.pending=!1,N>0&&(ae==="scroll"?!Ee&&!Ce&&(Ee=Nn()):rt||(rt=Nn()),ya(T)),Mr.length>0&&Aa(),se()}function cl(){var n=!1;Ft.forEach(function(i){var m=i.screen,v=i.sim.radius*m.scale;m.x+v<0||m.y+v<0||m.x-v>Z||m.y-v>J||(Ft.delete(i),i.reveal=i.revealMs>0?0:1,i.reveal<1&&(Tr=!0),n=!0)}),n&&(Kt.links=Ea(),ot=!0)}function fl(){for(var n=[],i=0;i<Bt.length;i++){var m=Bt[i],v=!m.pending&&m.nodes.every(function(E){return E.reveal>=1||Ft.has(E)});v?m.resolve():n.push(m)}Bt=n}function dl(n){if(!Tr)return!1;for(var i=!1,m=0;m<Re.length;m++){var v=Re[m];v.reveal>=1||Ft.has(v)||(v.reveal=rn(v.reveal,1,n/v.revealMs),v.reveal<1&&(i=!0))}return Tr=i,!0}var bt=null;function Ca(){bt&&bt!==Dt&&bt!==ce&&(bt.fx=null,bt.fy=null),bt=null}function ml(n){zn=!1;var i=Hn!==null&&mt(Hn)?Ve.get(Hn):null;if(!i||!kt(i)||!Ie||z||!(Iu>0)||i===Dt||i===ce){Ca();return}bt!==i&&Ca(),bt=i;var m=Ie[0],v=Ie[1];qe&&(m=Z/2+qe[0]*Math.tanh((m-Z/2)/qe[0]),v=J/2+qe[1]*Math.tanh((v-J/2)/qe[1]));var E=gt(m,v),R=E[0]-i.x,N=E[1]-i.y,U=Math.hypot(R,N);if(isFinite(U)&&U>=.5){var G=U*jr(.04,n),V=Iu*n/1e3/Math.max(W.k,1e-9),te=Math.min(U,G,V);i.x+=R/U*te,i.y+=N/U*te,zn=!0}if(qe){var H=En(j,i.x*W.k+W.x,i.y*W.k+W.y),K=$(H.x,Z/2-qe[0],Z/2+qe[0]),Ae=$(H.y,J/2-qe[1],J/2+qe[1]);if(K!==H.x||Ae!==H.y){var xe=gt(K,Ae);isFinite(xe[0])&&isFinite(xe[1])&&(i.x=xe[0],i.y=xe[1],zn=!0)}}if(i.fx=i.x,i.fy=i.y,!!zn){Tt=!0,Oe=!0,se();for(var ye=0;ye<Ke.length;ye++)if(Ke[ye].source.sim===i||Ke[ye].target.sim===i){Vt(.05);break}}}function hl(){if(On.length!==0){var n=On;On=[];for(var i=0;i<n.length;i++)try{Y.onHover(n[i])}catch(m){console.error("[Graph] Director error:",m)}}}var Pu={nodes:function(){return me.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return me.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return Ve.has(n)&&mt(n)},reveal:function(n,i,m){var v={ids:[].concat(n||[]),from:i,fade:m&&m.fade,pop:!!(m&&m.pop),centre:!!(m&&m.centre),whenSeen:!!(m&&m.whenSeen),resolve:null},E=new Promise(function(R){v.resolve=R});return Lt.push(v),se(),E},follow:function(n,i,m){Hn=n??null,Iu=S(i,120),qe=w(m),se()},lensOutside:function(n){n?We={box:w(n.box),pull:$(S(n.pull,fu),0,.9)}:We=null,ga(),se()},magnify:function(n,i){var m=n==null?lu:$(S(n,lu),1,16),v=Math.max(0,S(i,Bo));nt={from:Ge,to:m,t:0,ms:v},se()},lensMode:function(){return ae},unfocus:function(){xr=!1,Mt=!1,ut=null,Ye(null),he=[0,0],ae==="scroll"&&(Ce={at:Pn,release:!0}),se()},focus:function(n){if(n==null){Pu.unfocus();return}var i=tt.get(n);if(!(!i||!mt(n))){if(xr=!1,Mt=!0,Ye(n),Cu(),he=[0,0],ae==="scroll"){var m=i.sim;Ce={at:function(){return[m.x,m.y]},hold:!0}}else ue.style.cursor=$t(Ie?gn(Ie):null);se()}},setStableFit:function(n){Ko=!!n,se()},pinLabel:function(n,i){var m=tt.get(n);m&&(m.labelPin=i===!1?0:typeof i=="number"?$(i,0,1):1,se())},positions:function(){for(var n={},i=0;i<Fe.length;i++)kt(Fe[i])&&(n[Fe[i].id]=[Fe[i].x,Fe[i].y]);return n},spacing:function(n){var i=er(n);i!==Ut&&(Ut=i,ht=To*Ut,fr.linkDistance=ht,fr.lengthScale=Ut,ne.lengthScale(Ut),_r=!1,Tt=!0,Vt(a),se())},hovered:function(){return ke},allowZoom:function(n){lr=Fo&&!!n,lr?ue.addEventListener("wheel",wr,{passive:!1}):(ue.removeEventListener("wheel",wr),Se=null)}};function Nu(){var n=Ve.get(de);!n||!mt(de)||(Qo(1),Pu.focus(de),ae==="focus"&&(ut=n))}xs&&Nu();var It=null,Xn=!1,Lr=!1,Br=new Set;function Sa(){return!Lr&&ne.alpha()<D&&(Lr=!0,Cu()),Lr}function pl(){if(Sa()){if(Br.size>0&&ne.alpha()<D&&(Br.clear(),Xn=!0),!Fr||!(W.k>0)){It&&(It=null,ne.freeze(null));return}var n=Nn();if(!(It&&!Xn&&Math.abs(n[0]-It.x)*W.k<g*Z&&Math.abs(n[1]-It.y)*W.k<g*J&&Math.abs(W.k/It.k-1)<g)){Xn=!1;for(var i=f*Z/2/W.k,m=f*J/2/W.k,v=new Set,E=0;E<Fe.length;E++){var R=Fe[E];R===ce||R.id===Hn||_t.has(R.id)||Br.has(R.id)||(Math.abs(R.x-n[0])>i||Math.abs(R.y-n[1])>m)&&v.add(R.id)}It={x:n[0],y:n[1],k:W.k},ne.freeze(v)}}}var Yn=!1,Gu=!1,Qt=performance.now(),kr=!0;function Zt(){!Gu||Yn||(Gu=!1,Qt=performance.now()-o,requestAnimationFrame(Ou))}function se(){ot=!0,Zt()}function wa(){Mo(),hr.forEach(hu),se()}document.addEventListener("themechange",wa);var Ir=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){kr=n[n.length-1].isIntersecting,kr&&Zt()}):null;Ir&&Ir.observe(ue);function vl(){try{return $e.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),Ra(),A(P,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function Ou(n){if(!Yn){var i=$((n||performance.now())-Qt,0,50);Qt=n||performance.now(),hl();var m=Vs(i);if(m&&(ot=!0,Tt=!0),il(),dl(i)&&(ot=!0),ml(i),pl(),ce&&z){var v=gt(z.last[0],z.last[1]),E=Math.hypot(v[0]-ce.x,v[1]-ce.y);E>d/Math.max(W.k,1e-9)&&(wu(),Vt(.3)),ce.fx=ce.x=v[0],ce.fy=ce.y=v[1],at=[v[0],v[1]],ne.focusCentre(at),ot=!0}var R=!1;tl();var N=ra(1,Qt);if(it()||ce){var U=Qt-Su,G=Math.min(tr(U,ks,dr),ra(0,Qt)),V=ce?G:Math.min(tr(U,Bs,dr),N);ne.settle(G,V);var te=c/Math.max(W.k,1e-9);R=G===0&&V===0&&!ne.focusOutOfBounds(te)&&!ne.focusOffRing(te)}else ne.settle(1,N),N===0&&(R=!0,ne.alpha(0));if(!R&&ne.alpha()>=ne.alphaMin()&&(ne.tick(),Ks(Qt),ot=!0,Tt=!0),sl(),Sa(),vr&&(vr=!1,Os(),ot=!0),(ot||Eu)&&kr&&vl()){ot=!1,Ji(Re,W,j,on),Ft.size>0&&cl(),Bt.length>0&&fl(),Mt||(ae==="scroll"?xr&&Ye(Qs()):(ke!==null||Un!==null||zn&&Tn)&&Ie&&!z&&Tu(Mu(Ie)));var H=i/Ms,K=ke!==null?1:0;yr=rn(yr,K,H),Eu=ts(Re,Ke,H)||yr!==K,Kt.hoveredId=ke,Kt.hoverAmount=we(0,1,yr),Lu.x=j.cx,Lu.y=j.cy,Kt.labelOpacity=we(0,1,mr),us(Kt,_a),$e.render(_a)}if(!Yn){ol();var Ae=kr&&(ot||Eu)||m||Lt.length>0||qt!==null||On.length>0||vr||!R&&ne.alpha()>=ne.alphaMin();Ae?requestAnimationFrame(Ou):Gu=!0}}}if(typeof Y.attach=="function")try{Y.attach(Pu)}catch(n){console.error("[Graph] Director error:",n)}function Ra(){Yn=!0,Ru(),ne.stop();for(var n=0;n<Bt.length;n++)Bt[n].resolve();for(var i=0;i<Lt.length;i++)Lt[i].resolve();Bt=[],Lt=[],ue.removeEventListener("pointerdown",sa),ue.removeEventListener("pointermove",la),ue.removeEventListener("pointerup",Sr),ue.removeEventListener("pointercancel",Sr),ue.removeEventListener("pointerleave",ha),ue.removeEventListener("wheel",wr),iu&&iu.removeEventListener("click",Nu),window.removeEventListener("pointermove",pa),document.documentElement.removeEventListener("mouseleave",Da),document.removeEventListener("themechange",wa),Ir&&Ir.disconnect(),$e.destroy()}return Ou(),Ra}var _e=[],Pe=[],Xe=0,lt=0;function Sn(){for(var P=0;P<_e.length;P++)_e[P]();_e=[]}function be(){lt++;for(var P=0;P<Pe.length;P++)Pe[P]();Pe=[]}var wt=[],wn=[],or=null,ar=null,ir=null;function vs(P,oe){for(var q=P.composedPath?P.composedPath():[P.target],Y=0;Y<q.length;Y++)if(q[Y].matches&&q[Y].matches(oe))return!0;return!1}function Zr(){be();for(var P=0;P<wt.length;P++){wt[P].classList.remove("active");var oe=wt[P].closest(".sidebar");oe&&(oe.style.zIndex="")}}function Rn(){for(var P=0;P<wt.length;P++)if(wt[P].classList.contains("active"))return!0;return!1}function Jr(){be();for(var P=lt,oe=F(),q=0;q<wt.length;q++){var Y=wt[q];Y.classList.add("active");var je=Y.closest(".sidebar");je&&(je.style.zIndex="1");var de=Y.querySelector(".global-graph-container");de&&(function(eu){ie(eu,oe,void 0).then(function(ct){P!==lt?ct():Pe.push(ct)}).catch(function(ct){console.error("[Graph] Global render error:",ct)})})(de)}}function vo(){Rn()?Zr():Jr()}function go(){Sn();var P=++Xe,oe=F();De(oe);for(var q=document.querySelectorAll(".graph-container"),Y=0;Y<q.length;Y++)(function(je){ie(je,oe,P).then(function(de){P===Xe&&_e.push(de)}).catch(function(de){console.error("[Graph] Local render error:",de)})})(q[Y])}function sr(P){var oe=P.detail?P.detail.url:F();if(De(At(oe)),go(),wt=Array.from(document.querySelectorAll(".global-graph-outer")),ir)for(var q=0;q<wn.length;q++)wn[q].removeEventListener("click",ir);wn=Array.from(document.querySelectorAll(".global-graph-icon")),ir=function(){vo()};for(var q=0;q<wn.length;q++)wn[q].addEventListener("click",ir);or&&document.removeEventListener("click",or),or=function(Y){Rn()&&!vs(Y,".global-graph-container, .global-graph-icon")&&Zr()},document.addEventListener("click",or),ar&&document.removeEventListener("keydown",ar),ar=function(Y){if(Y.key==="Escape"){Rn()&&Zr();return}Y.key==="g"&&(Y.ctrlKey||Y.metaKey)&&!Y.shiftKey&&(Y.preventDefault(),vo())},document.addEventListener("keydown",ar),Rn()&&Jr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){sr({detail:{url:F()}})}):sr({detail:{url:F()}}),document.addEventListener("prenav",function(){Sn(),be()}),document.addEventListener("nav",sr),document.addEventListener("render",sr),window.quartzGraph={version:1,recolours:!0,render:function(P,oe,q){return ie(P,oe,void 0,q||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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