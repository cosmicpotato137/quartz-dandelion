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
var graph_inline_default = 'var Tl=Object.defineProperty;var Rl=(e,t,r)=>t in e?Tl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var hr=(e,t,r)=>Rl(e,typeof t!="symbol"?t+"":t,r);var Xs=Object.hasOwnProperty;var ia,fe,la,Bl,At,ra,sa,ca,mo,vr,Pn,fa,go,po,vo,Ll,da={},Dr=[],Ml=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Fr=Array.isArray;function dt(e,t){for(var r in t)e[r]=t[r];return e}function Do(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function ho(e,t,r,u,a){var i={type:e,props:t,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++la,__i:-1,__u:0};return a==null&&fe.vnode!=null&&fe.vnode(i),i}function sn(e){return e.children}function gr(e,t){this.props=e,this.context=t}function ln(e,t){if(t==null)return e.__?ln(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?ln(e):null}function kl(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,u=[],a=[],i=dt({},t);i.__v=t.__v+1,fe.vnode&&fe.vnode(i),va(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,u,r??ln(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,Gl(u,i,a),t.__e=t.__=null,i.__e!=r&&ma(i)}}function ma(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),ma(e)}function oa(e){(!e.__d&&(e.__d=!0)&&At.push(e)&&!_r.__r++||ra!=fe.debounceRendering)&&((ra=fe.debounceRendering)||sa)(_r)}function _r(){try{for(var e,t=1;At.length;)At.length>t&&At.sort(ca),e=At.shift(),t=At.length,kl(e)}finally{At.length=_r.__r=0}}function ha(e,t,r,u,a,i,s,c,m,h,p){var o,d,v,x,w,y,M,A=u&&u.__k||Dr,F=t.length;for(m=Il(r,t,A,m,F),o=0;o<F;o++)(v=r.__k[o])!=null&&(d=v.__i!=-1&&A[v.__i]||da,v.__i=o,y=va(e,v,d,a,i,s,c,m,h,p),x=v.__e,v.ref&&d.ref!=v.ref&&(d.ref&&_o(d.ref,null,v),p.push(v.ref,v.__c||x,v)),w==null&&x!=null&&(w=x),(M=!!(4&v.__u))||d.__k===v.__k?(m=pa(v,m,e,M),M&&d.__e&&(d.__e=null)):typeof v.type=="function"&&y!==void 0?m=y:x&&(m=x.nextSibling),v.__u&=-7);return r.__e=w,m}function Il(e,t,r,u,a){var i,s,c,m,h,p=r.length,o=p,d=0;for(e.__k=new Array(a),i=0;i<a;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[i]=ho(null,s,null,null,null):Fr(s)?s=e.__k[i]=ho(sn,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[i]=ho(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[i]=s,m=i+d,s.__=e,s.__b=e.__b+1,c=null,(h=s.__i=Pl(s,r,m,o))!=-1&&(o--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(a>p?d--:a<p&&d++),typeof s.type!="function"&&(s.__u|=4)):h!=m&&(h==m-1?d--:h==m+1?d++:(h>m?d--:d++,s.__u|=4))):e.__k[i]=null;if(o)for(i=0;i<p;i++)(c=r[i])!=null&&(2&c.__u)==0&&(c.__e==u&&(u=ln(c)),_a(c,c));return u}function pa(e,t,r,u){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=pa(a[i],t,r,u));return t}e.__e!=t&&(u&&(t&&e.type&&!t.parentNode&&(t=ln(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Pl(e,t,r,u){var a,i,s,c=e.key,m=e.type,h=t[r],p=h!=null&&(2&h.__u)==0;if(h===null&&c==null||p&&c==h.key&&m==h.type)return r;if(u>(p?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((h=t[s=a>=0?a--:i++])!=null&&(2&h.__u)==0&&c==h.key&&m==h.type)return s}return-1}function ua(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Ml.test(t)?r:r+"px"}function pr(e,t,r,u,a){var i,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(t in u)r&&t in r||ua(e.style,t,"");if(r)for(t in r)u&&r[t]==u[t]||ua(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(fa,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?u?r[Pn]=u[Pn]:(r[Pn]=go,e.addEventListener(t,i?vo:po,i)):e.removeEventListener(t,i?vo:po,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function aa(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[vr]==null)t[vr]=go++;else if(t[vr]<r[Pn])return;return r(fe.event?fe.event(t):t)}}}function va(e,t,r,u,a,i,s,c,m,h){var p,o,d,v,x,w,y,M,A,F,R,T,b,D,B,_,C=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(m=!!(32&r.__u),i=[c=t.__e=r.__e]),(p=fe.__b)&&p(t);e:if(typeof C=="function"){o=s.length;try{if(A=t.props,F=C.prototype&&C.prototype.render,R=(p=C.contextType)&&u[p.__c],T=p?R?R.props.value:p.__:u,r.__c?M=(d=t.__c=r.__c).__=d.__E:(F?t.__c=d=new C(A,T):(t.__c=d=new gr(A,T),d.constructor=C,d.render=Ol),R&&R.sub(d),d.state||(d.state={}),d.__n=u,v=d.__d=!0,d.__h=[],d._sb=[]),F&&d.__s==null&&(d.__s=d.state),F&&C.getDerivedStateFromProps!=null&&(d.__s==d.state&&(d.__s=dt({},d.__s)),dt(d.__s,C.getDerivedStateFromProps(A,d.__s))),x=d.props,w=d.state,d.__v=t,v)F&&C.getDerivedStateFromProps==null&&d.componentWillMount!=null&&d.componentWillMount(),F&&d.componentDidMount!=null&&d.__h.push(d.componentDidMount);else{if(F&&C.getDerivedStateFromProps==null&&A!==x&&d.componentWillReceiveProps!=null&&d.componentWillReceiveProps(A,T),t.__v==r.__v||!d.__e&&d.shouldComponentUpdate!=null&&d.shouldComponentUpdate(A,d.__s,T)===!1){t.__v!=r.__v&&(d.props=A,d.state=d.__s,d.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(L){L&&(L.__=t)}),Dr.push.apply(d.__h,d._sb),d._sb=[],d.__h.length&&s.push(d);break e}d.componentWillUpdate!=null&&d.componentWillUpdate(A,d.__s,T),F&&d.componentDidUpdate!=null&&d.__h.push(function(){d.componentDidUpdate(x,w,y)})}if(d.context=T,d.props=A,d.__P=e,d.__e=!1,b=fe.__r,D=0,F)d.state=d.__s,d.__d=!1,b&&b(t),p=d.render(d.props,d.state,d.context),Dr.push.apply(d.__h,d._sb),d._sb=[];else do d.__d=!1,b&&b(t),p=d.render(d.props,d.state,d.context),d.state=d.__s;while(d.__d&&++D<25);d.state=d.__s,d.getChildContext!=null&&(u=dt(dt({},u),d.getChildContext())),F&&!v&&d.getSnapshotBeforeUpdate!=null&&(y=d.getSnapshotBeforeUpdate(x,w)),B=p!=null&&p.type===sn&&p.key==null?Da(p.props.children):p,c=ha(e,Fr(B)?B:[B],t,r,u,a,i,s,c,m,h),d.base=t.__e,t.__u&=-161,d.__h.length&&s.push(d),M&&(d.__E=d.__=null)}catch(L){if(s.length=o,t.__v=null,m||i!=null){if(L.then){for(t.__u|=m?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),t.__e=c}else if(i!=null)for(_=i.length;_--;)Do(i[_])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),L.then||ga(t),fe.__e(L,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=Nl(r.__e,t,r,u,a,i,s,m,h);return(p=fe.diffed)&&p(t),128&t.__u?void 0:c}function ga(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(ga))}function Gl(e,t,r){for(var u=0;u<r.length;u++)_o(r[u],r[++u],r[++u]);fe.__c&&fe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){fe.__e(i,a.__v)}})}function Da(e){return typeof e!="object"||e==null||e.__b>0?e:Fr(e)?e.map(Da):e.constructor!==void 0?null:dt({},e)}function Nl(e,t,r,u,a,i,s,c,m){var h,p,o,d,v,x,w,y=r.props||da,M=t.props,A=t.type;if(A=="svg"?a="http://www.w3.org/2000/svg":A=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(h=0;h<i.length;h++)if((v=i[h])&&"setAttribute"in v==!!A&&(A?v.localName==A:v.nodeType==3)){e=v,i[h]=null;break}}if(e==null){if(A==null)return document.createTextNode(M);e=document.createElementNS(a,A,M.is&&M),c&&(fe.__m&&fe.__m(t,i),c=!1),i=null}if(A==null)y===M||c&&e.data==M||(e.data=M);else{if(i=A=="textarea"&&M.defaultValue!=null?null:i&&ia.call(e.childNodes),!c&&i!=null)for(y={},h=0;h<e.attributes.length;h++)y[(v=e.attributes[h]).name]=v.value;for(h in y)v=y[h],h=="dangerouslySetInnerHTML"?o=v:h=="children"||h in M||h=="value"&&"defaultValue"in M||h=="checked"&&"defaultChecked"in M||pr(e,h,null,v,a);for(h in M)v=M[h],h=="children"?d=v:h=="dangerouslySetInnerHTML"?p=v:h=="value"?x=v:h=="checked"?w=v:c&&typeof v!="function"||y[h]===v||pr(e,h,v,y[h],a);if(p)c||o&&(p.__html==o.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(o&&(e.innerHTML=""),ha(t.type=="template"?e.content:e,Fr(d)?d:[d],t,r,u,A=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,s,i?i[0]:r.__k&&ln(r,0),c,m),i!=null)for(h=i.length;h--;)Do(i[h]);c&&A!="textarea"||(h="value",A=="progress"&&x==null?e.removeAttribute("value"):x!=null&&(x!==e[h]||A=="progress"&&!x||A=="option"&&x!=y[h])&&pr(e,h,x,y[h],a),h="checked",w!=null&&w!=e[h]&&pr(e,h,w,y[h],a))}return e}function _o(e,t,r){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&t==null||(e.__u=e(t))}else e.current=t}catch(a){fe.__e(a,r)}}function _a(e,t,r){var u,a;if(fe.unmount&&fe.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||_o(u,null,t)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(i){fe.__e(i,t)}u.base=u.__P=u.__n=null}if(u=e.__k)for(a=0;a<u.length;a++)u[a]&&_a(u[a],t,r||typeof e.type!="function");r||Do(e.__e),e.__c=e.__=e.__e=void 0}function Ol(e,t,r){return this.constructor(e,r)}ia=Dr.slice,fe={__e:function(e,t,r,u){for(var a,i,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,u||{}),s=a.__d),s)return a.__E=a}catch(c){e=c}throw e}},la=0,Bl=function(e){return e!=null&&e.constructor===void 0},gr.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=dt({},this.state),typeof e=="function"&&(e=e(dt({},r),this.props)),e&&dt(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),oa(this))},gr.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),oa(this))},gr.prototype.render=sn,At=[],sa=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ca=function(e,t){return e.__v.__b-t.__v.__b},_r.__r=0,mo=Math.random().toString(8),vr="__d"+mo,Pn="__a"+mo,fa=/(PointerCapture)$|Capture$/i,go=0,po=aa(!1),vo=aa(!0),Ll=0;function Ke(e){let t=Xl(zl(e,"index"),!0);return t.length===0?"/":t}function Fa(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Fo(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function br(e,t){let r=t??Fo(),u=e.startsWith("/")?e:"/"+e;return r+u}function Wl(e,t){return e===t||e.endsWith("/"+t)}function zl(e,t){return Wl(e,t)&&(e=e.slice(0,-t.length)),e}function Xl(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function ba(e){let t=e.split("/"),r=[];for(let u=0;u<t.length;u++)r.push(t.slice(0,u+1).join("/"));return r}function xa(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function ya(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let a=u[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function xr(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Xt(e,t,r,u,a){e[t]=r[0]+(u[0]-r[0])*a,e[t+1]=r[1]+(u[1]-r[1])*a,e[t+2]=r[2]+(u[2]-r[2])*a}function bo(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function X(e,t,r){return Math.min(r,Math.max(t,e))}function ie(e,t,r){return e+(t-e)*r}function Me(e,t,r){let u=X((r-e)/(t-e),0,1);return u*u*(3-2*u)}function yr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Hl(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Ra=8;function Yl(e,t,r,u=Ra){let a=t,i=r,s=-1,c=-1;for(let m=0;m<r;m++){let h=m*t*4;for(let p=0;p<t;p++)e[h+p*4+3]<=u||(p<a&&(a=p),p>s&&(s=p),m<i&&(i=m),c=m)}return s<0?null:{x:a,y:i,width:s-a+1,height:c-i+1}}var jl=4096*4096;function Ba(e,t,r=1){let u=X(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(u)));for(;a>32&&r*a*a>jl;)a/=2;return a}function Vl(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Ea(e,t,r){let u=document.createElement("canvas");u.width=e,u.height=t;let a=u.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[u,a]):null}var $l={disc:.9,diamond:1},Kl=.98;function ql(e,t,r,u,a=Ra){let i=Yl(e,t,r,a);if(!i)return null;let s=i.x+i.width/2,c=i.y+i.height/2,m=0,h=0;for(let p=i.y;p<i.y+i.height;p++){let o=p*t*4,d=Math.abs(p+.5-c)+.5;for(let v=i.x;v<i.x+i.width;v++){if(e[o+v*4+3]<=a)continue;h++;let x=Math.abs(v+.5-s)+.5,w=u==="diamond"?x+d:Math.hypot(x,d);w>m&&(m=w)}}return{bounds:i,cover:h/(i.width*i.height),reach:m}}function Ql(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*$l[e.shape]}var Er=128;function La(e,t,r){let u=Vl(e),a=u?u[0]/u[1]:1,i=a>=1?Er:Math.max(1,Math.round(Er*a)),s=a>=1?Math.max(1,Math.round(Er/a)):Er,c={x:0,y:0,width:i,height:s},m=Ea(i,s,{willReadFrequently:!0}),h=Ea(t,t);if(!m||!h)return null;try{m[1].drawImage(e,0,0,i,s)}catch{return null}let p=null;try{p=ql(m[1].getImageData(0,0,i,s).data,i,s,r.shape)}catch{}let o,d,v;if(p&&p.cover<Kl&&p.reach>0)o=t/2*Ql(r)/p.reach,d=p.bounds.x+p.bounds.width/2,v=p.bounds.y+p.bounds.height/2;else{let x=Hl(p?p.bounds:c);o=t/x.width,d=x.x+x.width/2,v=x.y+x.height/2}try{h[1].drawImage(e,t/2-d*o,t/2-v*o,i*o,s*o)}catch{return null}return h[0]}var Zl={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Aa(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=Zl[t[2].toLowerCase()],u=r===void 0?Number.NaN:parseFloat(t[1])*r;return u>0&&Number.isFinite(u)?u:null}var Ca=512;function Sa(e){return String(Math.round(e*1e3)/1e3)}function Jl(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,d=>" ".repeat(d.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let u=r.index,a=u+r[0].length,i=e.slice(u,a),s=new Map;for(let d of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(d[1].toLowerCase(),d[2]??d[3]??"");let c=Aa(s.get("width")),m=Aa(s.get("height"));if(c!==null&&m!==null)return e;let h=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),p=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;p!==null?c!==null?m=c/p:m!==null?c=m*p:(c=p>=1?Ca:Ca*p,m=c/p):(c=c??300,m=m??150);let o=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Sa(c)}" height="${Sa(m)}"`);return e.slice(0,u)+o+e.slice(a)}function es(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function ts(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(es(e,r.type)){let u=Jl(await r.text());if(u!==null)return URL.createObjectURL(new Blob([u],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function wa(e,t){return new Promise(r=>{let u=new Image;t&&(u.crossOrigin="anonymous"),u.decoding="async",u.onload=()=>r(u),u.onerror=()=>r(null),u.src=e})}var Ta=new Map;function Ma(e){let t=Ta.get(e);return t||(t=ts(e).then(r=>wa(r,!1),()=>wa(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),Ta.set(e,t)),t}function ns(e,t,r){let u=e.map((p,o)=>o).sort((p,o)=>(t[o]??0)-(t[p]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),s=0,c=0,m=0,h=0;for(let p of u){let o=e[p]??0,d=t[p]??0;s>0&&s+o>r&&(c+=m,s=0,m=0),a[p]=s,i[p]=c,s+=o,m=Math.max(m,d),h=Math.max(h,s)}return{x:a,y:i,width:h,height:c+m}}var rs=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function os(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function ka(e,t,r){let u=[],a=[],i=0;for(let s of e){let c=a.length>0&&s.spaced?r+s.width:s.width;a.length>0&&i+c>t?(u.push(a),a=[s],i=s.width):(a.push(s),i+=c)}return a.length>0&&u.push(a),u}function us(e,t,r){if(!(t>0)||r(e)<=t)return[e];let u=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let c=[];if(r(s)<=t)c.push(s);else for(let m of s.match(rs)??[s])r(m)<=t?c.push(m):c.push(...os(m));c.forEach((m,h)=>u.push({text:m,width:r(m),spaced:h===0}))}if(u.length===0)return[e];let a=r(" "),i=ka(u,t,a);if(i.length>1){let s=0,c=0;for(let p of u)s+=p.width,c=Math.max(c,p.width);let m=Math.max(c,s/i.length),h=t;for(let p=0;p<20&&h-m>.25;p++){let o=(m+h)/2,d=ka(u,o,a);d.length<=i.length?(i=d,h=o):m=o}}return i.map(s=>s.map((c,m)=>m>0&&c.spaced?" "+c.text:c.text).join(""))}var Ar=4;function Ia(e,t,r,u,a,i=2,s=0){let c=document.createElement("canvas"),m=c.getContext("2d");if(!m)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,i)*Math.max(u,1)),p=null;for(;;){let o=t*h;m.font=`${o}px ${r}`;let d=m.measureText("Mg"),v=d.fontBoundingBoxAscent||o*.8,x=d.fontBoundingBoxDescent||o*.25,w=Math.ceil(v+x),y=Math.min(w,Math.ceil(o*1.2)),M=D=>m.measureText(D).width;p??(p=e.map(D=>us(D,s*h,M)));let A=p.map(D=>D.map(B=>Math.ceil(M(B)))),F=A.map(D=>Math.max(0,...D)),R=p.map(D=>w+(D.length-1)*y),T=ns(F.map(D=>D+2*Ar),R.map(D=>D+2*Ar),a);if((T.width>a||T.height>a)&&h>.25){h*=.75;continue}c.width=X(T.width,1,a),c.height=X(T.height,1,a),m.font=`${o}px ${r}`,m.fillStyle="#fff",m.textBaseline="alphabetic";let b=p.map((D,B)=>{let _=(T.x[B]??0)+Ar,C=(T.y[B]??0)+Ar,L=F[B]??0,W=R[B]??0;return D.forEach((E,P)=>{let j=Math.round((L-(A[B]?.[P]??L))/2);m.fillText(E,_+j,C+P*y+v)}),{u0:_/c.width,v0:C/c.height,u1:(_+L)/c.width,v1:(C+W)/c.height,w:L/h,h:W/h}});return{canvas:c,rects:b}}}var Gn={arrows:!1,textFadeThreshold:1,labelWidth:10,labelBackground:.6,nodeSize:1,linkThickness:3,imageSize:1,graphStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lensMode:"auto",lensMagnification:3,lensReach:500,lensPull:.4,lensInset:25,lensHideScale:.9,lensSmoothing:70,lensTransition:500,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverFade:250},xo={centreForce:.52,repelForce:10,linkForce:.5,linkDistance:30,simulationStopTime:1e3,stopAfter:5,stopEnergy:.001},lc={...Gn,linkThickness:5,lensMagnification:4,lensPull:.85,nodeSpacing:60,lensHideScale:.95,lensSmoothing:65,hoverFade:1e3},sc={...xo,repelForce:12,linkForce:.65,linkDistance:250},Pa={textFadeThreshold:[-3,3],labelWidth:[0,40],labelBackground:[0,1],nodeSize:[.1,5],linkThickness:[.1,10],imageSize:[.5,5],cellSize:[0,60],organicBlend:[.2,4],organicGlow:[0,1],lensMagnification:[1,16],lensReach:[0,1e3],lensPull:[0,.9],lensInset:[0,100],lensHideScale:[0,1],lensSmoothing:[0,95],lensTransition:[0,2e3],scrollSpeed:[.1,10],nodeSpacing:[0,200],lensEdgePan:[0,200],hoverFade:[0,2e3]},Ga={centreForce:[0,1],repelForce:[0,20],linkForce:[0,1],linkDistance:[30,500],simulationStopTime:[0,1e4],stopAfter:[0,60],stopEnergy:[0,100]};function yo(e){return(Math.pow(.01,1-X(e,0,1))-.01)/(1-.01)}function Na(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Oa(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Ua(e,t){return X(Math.log2(e)+1-t,0,1)}function Xa(e){let{data:t,externalLinks:r,slug:u,depth:a,nodeSize:i}=e,s=e.hideTags===!0,c=e.showTags&&!s,m=_=>s&&_!==u&&_.startsWith("tags/"),h=[],p=new Set,o=new Set,d=new Set([...t.keys()].filter(_=>!m(_)));function v(_,C){let L=_+`\n`+C;_===C||p.has(L)||(p.add(L),h.push({source:_,target:C}))}let x=u==="tags/"||u==="tags",w=!x&&u.startsWith("tags/");t.forEach((_,C)=>{if(d.has(C)){for(let L of _.links??[]){let W=Ke(L);d.has(W)&&v(C,W)}for(let L of _.tags??[]){let W=Ke("tags/"+L);c&&(o.add(W),v(C,W)),x?v(u,W):w&&ba(L).some(E=>Ke("tags/"+E)===u)&&v(C,u)}}});let y=new Map;for(let _ in r){let C=Ke(_);if(d.has(C))for(let L of r[_]??[])!L||typeof L.url!="string"||(y.has(L.url)||y.set(L.url,L.text||L.url),v(C,L.url))}let M=new Map;for(let _ of h)M.set(_.source,(M.get(_.source)??0)+1),M.set(_.target,(M.get(_.target)??0)+1);let A=new Set;if(a>=0){let _=[u],C=new Set([u]);for(let L=0;L<=a&&_.length>0;L++){let W=[];for(let E of _){A.add(E);for(let P of h)P.source===E&&!C.has(P.target)&&(C.add(P.target),W.push(P.target)),P.target===E&&!C.has(P.source)&&(C.add(P.source),W.push(P.source))}_=W}}else if(d.forEach(_=>A.add(_)),o.forEach(_=>A.add(_)),y.forEach((_,C)=>A.add(C)),x||w){A.add(u);for(let _ of h)_.source===u&&A.add(_.target),_.target===u&&A.add(_.source)}let F=e.linkImages??{},R=e.imageSize??1,T=_=>{let C=Object.prototype.hasOwnProperty.call(F,_)?F[_]:void 0;return typeof C=="string"&&C!==""?C:void 0},b=[],D=new Map;A.forEach(_=>{let C=y.has(_),L=!C&&_.startsWith("tags/"),W=C?y.get(_)??_:_==="tags/"?t.get(_)?.title||"Tags":L?"#"+_.substring(5):t.get(_)?.title||_,E=T(_),P=Oa(M.get(_)??0,i),j={id:_,text:W,external:C,tag:L,radius:E?P*R:P};E&&(j.image=E),b.push(j),D.set(_,j)});let B=[];for(let _ of h){let C=D.get(_.source),L=D.get(_.target);C&&L&&B.push({source:C,target:L})}return{nodes:b,links:B,linkKeys:p}}function as(e,t){if(t.size===0)return[e];let r=[],u=[];for(let a of e)(t.has(a.id)?r:u).push(a);return[r,u].filter(a=>a.length>0)}function Wa(e,t,r){let u=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,s)=>{u[s]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,s)=>u[s]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function za(e){let t=[],r=null,u=Math.random,a=[];function i(){a=(r??[t]).map(c=>{let m=e();return m.initialize?.(c,u),m})}let s=(c=>{for(let m of a)m(c)});return s.initialize=(c,m)=>{t=c,m&&(u=m),i()},s.setGroups=c=>{r=c,i()},s}function is(e){let t=[],r=new Set,u=null,a=(i=>{let s=e*i;for(let c of t){let m=u!==null&&r.has(c.id)?u:null;c.vx=(c.vx??0)+((m?m[0]:0)-(c.x??0))*s,c.vy=(c.vy??0)+((m?m[1]:0)-(c.y??0))*s}});return a.initialize=i=>{t=i},a.setFocus=(i,s)=>{r=i,u=i.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},a}function Eo(e,t,r){return e>t?r>0?1-Me(t,t+r,e):0:1}function ls(){let e=[],t=new Set,r=1,u=1,a=(i=>{if(!(r===1&&u===1))for(let s of e){let c=t.has(s.id)?r:u;s.vx=(s.vx??0)*c,s.vy=(s.vy??0)*c}});return a.initialize=i=>{e=i},a.setFactors=(i,s,c)=>{t=i,r=X(s,0,1),u=X(c,0,1)},a}function ss(e,t,r,u){let a=[],i=(s=>{if(t())for(let c of a){let[m,h]=r(c);m!==0&&(c.vx=(c.vx??0)+m*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return i.initialize=s=>{a=s},i.outside=(s=0)=>{if(!t())return!1;for(let c of a){let[m,h]=r(c);if(u(m,h,s))return!0}return!1},i}function cs(e=.25){let t=new Set,r=null,u=[0,0],i=ss(e,()=>r!==null,s=>{if(u[0]=0,u[1]=0,!r||s.fx!=null||!t.has(s.id))return u;let c=s.x??0,m=s.y??0;return u[0]=X(c,r[0],r[2])-c,u[1]=X(m,r[1],r[3])-m,u},(s,c,m)=>Math.abs(s)>m||Math.abs(c)>m);return i.setBounds=(s,c)=>{t=s,r=s.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},i}function Nn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:1}function fs(){let e=new Set,t=(r=>{e.forEach(u=>{u.vx=0,u.vy=0})});return t.setStill=r=>{e=r},t}function ds(e,t,r){let a=r*r,i=[],s=null,c=Math.random,m=null,h=0,p=()=>(c()-.5)*1e-6;function o(x){let w=0;if(x.length){let y=0,M=0,A=0;for(let F=0;F<4;F++){let R=x[F],T=R?Math.abs(R.value):0;R&&T&&(w+=R.value,y+=T,M+=T*R.x,A+=T*R.y)}x.x=M/y,x.y=A/y}else{let y=x;x.x=x.data.x??0,x.y=x.data.y??0;do w+=t;while(y=y.next)}x.value=w}function d(x,w,y,M){if(!x.value||!m)return!0;let A=x.x-(m.x??0),F=x.y-(m.y??0),R=M-w,T=A*A+F*F;if(R*R/.81<T)return A===0&&(A=p(),T+=A*A),F===0&&(F=p(),T+=F*F),T<a&&(T=Math.sqrt(a*T)),m.vx=(m.vx??0)+A*x.value*h/T,m.vy=(m.vy??0)+F*x.value*h/T,!0;if(x.length)return!1;A===0&&(A=p(),T+=A*A),F===0&&(F=p(),T+=F*F),T<a&&(T=Math.sqrt(a*T));let b=x;do{let D=t*h/T;m.vx=(m.vx??0)+A*D,m.vy=(m.vy??0)+F*D}while(b=b.next);return!1}let v=(x=>{if(s){h=x;for(let w of i)m=w,s.visit(d);m=null}});return v.initialize=(x,w)=>{w&&(c=w)},v.setStrength=(x,w)=>{t=x,a=w*w},v.setNodes=(x,w)=>{i=w.length>0?x:[],s=w.length>0?e.quadtree(w,y=>y.x??0,y=>y.y??0).visitAfter(o):null},v}function Ao(e,t,r){let u=Wa(t.links,new Set,r.linkStrength),a=Nn(r.lengthScale),i=()=>r.chargeStrength*a*a,s=e.forceLink(t.links).distance(r.linkDistance).strength((R,T)=>u[T]),c=za(()=>e.forceManyBody().strength(i()).distanceMin(30*a)),m=is(r.centreStrength),h=new Set,p=za(()=>e.forceCollide(R=>Math.max(60*a,R.radius)).strength(.5)),o=ds(e,i(),30*a),d=ls(),v=cs(),x=new Set,w=fs(),y=new Set,M=new Set,A=e.forceSimulation(t.nodes).force("charge",c).force("stillCharge",o).force("centre",m).force("link",s).force("collide",p).force("settle",d).force("bounds",v).force("hold",w);function F(){let R=new Set;if(M.size>0)for(let B of t.nodes)M.has(B.id)&&!h.has(B.id)&&B.fx==null&&R.add(B);let T=R.size>0?t.nodes.filter(B=>!R.has(B)):t.nodes,b=as(T,y);c.setGroups(b),p.setGroups(b);let D=y.size>0?T.filter(B=>!y.has(B.id)):T;o.setNodes(D,[...R]),w.setStill(R),u=Wa(t.links,y,r.linkStrength),R.size>0&&t.links.forEach((B,_)=>{R.has(B.source)&&R.has(B.target)&&(u[_]=0)}),s.strength((B,_)=>u[_])}return A.isolate=(R,T=!0)=>{h=R,m.setFocus(h,null),d.setFactors(h,1,1);let b=T?R:new Set;M.size===0&&b.size===y.size&&[...b].every(D=>y.has(D))||(y=b,F())},A.freeze=R=>{let T=R??new Set;T.size===0&&M.size===0||(M=T,F())},A.focusCentre=R=>{m.setFocus(h,R)},A.settle=(R,T)=>{d.setFactors(h,R,T)},A.focusBounds=(R,T=x)=>{v.setBounds(T,R)},A.focusOutOfBounds=(R=0)=>v.outside(R),A.lengthScale=R=>{let T=Nn(R);T!==a&&(a=T,o.setStrength(i(),30*a),F())},A}function So(e){return Math.min(e.margin,e.width/2,e.height/2)}function ja(e,t,r){let u=So(e);return[X(t,u,e.width-u),X(r,u,e.height-u)]}function Va(e,t,r){let u=So(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-u-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-u)/-t)),r>1e-9?a=Math.min(a,(e.height-u-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-u)/-r)),Math.max(a,1e-6)}function $a(e,t){return Math.max(e==="focus"?.05:1,t)}function Ka(e){return $a(e.mode,e.magnification)}var Co={m:1,a:0};function qa(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Co.m=$a(e.mode,t.magnification),Co.a=Math.min(1,t.amount),Co)}function Cr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function Ha(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function Ya(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let u=(e-1)*t+1;return Math.sqrt(e/(u*u)*(r/t))}function ms(e,t){return e*t/((e-1)*t+1)}function hs(e,t,r){let u=(e-1)*t+1;return Math.sqrt(e/(u*u)*(r/t))}function Sr(e,t,r,u={x:0,y:0,scale:1}){let a=Ka(e),i=qa(e),s=t-e.cx,c=r-e.cy,m=Math.hypot(s,c);if(m<1e-9){let x=w=>w<1?1/w:w;return u.x=e.cx,u.y=e.cy,u.scale=i?ie(x(a),x(i.m),i.a):x(a),u}let h=s/m,p=c/m,o=Va(e,h,p),d=m/o,v;if(e.mode==="focus"){if(v=Cr(a,d),u.scale=Ya(a,d,v),i){let x=Cr(i.m,d);v=ie(v,x,i.a),u.scale=ie(u.scale,Ya(i.m,d,x),i.a)}}else v=ms(a,d),u.scale=hs(a,d,v);return u.x=e.cx+h*v*o,u.y=e.cy+p*v*o,u}function wo(e,t,r){let u=Ka(e),a=t-e.cx,i=r-e.cy,s=Math.hypot(a,i);if(s<1e-9)return[e.cx,e.cy];let c=a/s,m=i/s,h=Va(e,c,m),p,o=qa(e);if(o){let d=s/h,v=0,x=d>1?Ha(Math.max(u,o.m),d):1;for(let w=0;w<50;w++){let y=(v+x)/2;ie(Cr(u,y),Cr(o.m,y),o.a)<d?v=y:x=y}p=(v+x)/2}else if(e.mode==="focus")p=Ha(u,s/h);else{let d=u>1?u/(u-1)*.999999999:1/0,v=Math.min(s/h,d);p=v/(u-(u-1)*v)}return[e.cx+c*p*h,e.cy+m*p*h]}function To(e,t){return!(e>1+1e-9)||!(t>0)?1:X((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Qa(e,t){let r=So(e),u=X(t,0,1);return[e.cx-u*Math.max(e.cx-r,0),e.cy-u*Math.max(e.cy-r,0),e.cx+u*Math.max(e.width-r-e.cx,0),e.cy+u*Math.max(e.height-r-e.cy,0)]}function ps(e){return 2/3*e}function Za(e,t){return t>0?Me(ps(t),t,e):1}function Ja(e,t,r,u,a,i){let s=Math.max(r-e,0,e-a),c=Math.max(u-t,0,t-i);return Math.hypot(s,c)}function Ro(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var cn=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var ei=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${cn}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,ti=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,ni=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function ri(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${oi}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var mt=2048,oi=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${mt}, i / ${mt}), 0);\n}`,ui=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${cn}\n${oi}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,ai=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,ii=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${cn}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,li=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,si=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${cn}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,ci=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,fi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${cn}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,di=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,mi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\nlayout(location = 4) in float a_scale;\nuniform vec3 u_bgPad;  // background padding across, up and down, corner radius (CSS px at scale 1)\nuniform vec4 u_bg;     // background colour, opacity\n${cn}\nout vec2 v_uv;\nout vec2 v_local;\nflat out vec4 v_uvRect;\nflat out vec4 v_box;\nflat out float v_scale;\nflat out float v_alpha;\nvoid main() {\n  // Without a background the quad is just the text\'s; with one it reaches past it by the padding.\n  vec2 pad = u_bg.a > 0.0 ? u_bgPad.xy * a_scale : vec2(0.0);\n  v_local = -pad + a_corner * (a_rect.zw + 2.0 * pad);\n  gl_Position = toClip(a_rect.xy + v_local);\n  v_uv = mix(a_uv.xy, a_uv.zw, v_local / max(a_rect.zw, vec2(1e-3)));\n  v_uvRect = a_uv;\n  v_box = vec4(a_rect.zw, pad);\n  v_scale = a_scale;\n  v_alpha = a_alpha;\n}`,hi=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_local;\nflat in vec4 v_uvRect;\nflat in vec4 v_box;   // text width, height, padding across, up and down (CSS pixels)\nflat in float v_scale;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_bg;\nuniform vec3 u_bgPad;\nout vec4 outColor;\nvoid main() {\n  // Sampled before any branch, so mipmapping sees every pixel of the quad; nothing is taken from\n  // outside the label\'s own text, where the atlas holds other labels.\n  float t = texture(u_atlas, clamp(v_uv, v_uvRect.xy, v_uvRect.zw)).a;\n  vec2 size = v_box.xy;\n  vec2 inside = step(vec2(0.0), v_local) * step(v_local, size);\n  t *= inside.x * inside.y;\n  float b = 0.0;\n  if (u_bg.a > 0.0) {\n    // A rounded box round the text, its edge smoothed over a pixel.\n    vec2 box = size * 0.5 + v_box.zw;\n    float r = min(u_bgPad.z * v_scale, min(box.x, box.y));\n    vec2 q = abs(v_local - size * 0.5) - box + r;\n    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n    b = u_bg.a * clamp(0.5 - d / max(fwidth(d), 1e-3), 0.0, 1.0);\n  }\n  // The text over its background, premultiplied.\n  vec4 col = vec4(u_color * t + u_bg.rgb * b * (1.0 - t), t + b * (1.0 - t)) * v_alpha;\n  if (col.a <= 0.0) discard;\n  outColor = col;\n}`;var Ct=class{constructor(t,r=64){hr(this,"stride",t);hr(this,"data");hr(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},On=13,Lo=4,Mo=8,ko=9,Io=14,Po=10,wr=[3,1,3],_i=0,Go=1,We=.001,vs=.3,gs=.8,Ds=5,_s=10,Fs=.15,bs=[0,0,0,.25];function xs(e){return bo(e.light)>bo(e.dark)?[...e.light,1]:bs}var No=24;function Fi(e,t,r=0){if(e.count===0)return null;let u=e.data,a=1/0,i=1/0,s=-1/0,c=-1/0;for(let m=0;m<e.count*On;m+=On){let h=Math.max(u[m+5],u[m+6],r)+t;a=Math.min(a,Math.min(u[m+1],u[m+3])-h),s=Math.max(s,Math.max(u[m+1],u[m+3])+h),i=Math.min(i,Math.min(u[m+2],u[m+4])-h),c=Math.max(c,Math.max(u[m+2],u[m+4])+h)}return[a,i,s,c]}var ys=0,pi=1,vi=2,Es=3;function Bo(){return{glow:0,field:new Ct(On),cells:new Ct(Lo),lines:new Ct(Mo),arrows:new Ct(ko),nodes:new Ct(Io)}}function Oo(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelBackground:[0,0,0,0],layers:[Bo(),Bo(),Bo()],labels:new Ct(Po)}}function fn(e){return Math.sqrt(Math.min(e,2))}var As={hideScale:0};function Cs(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function bi(e,t,r,u=As){let a=fn(t.k);for(let i of e){let s=i.screen;Sr(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,s),s.visibility=Za(s.scale,u.hideScale),s.scale*=a;let c=i.reveal??1;c<1&&(s.visibility*=Me(0,1,c),i.revealPop&&(s.scale*=Cs(c)))}}function Uo(e){return e<=1?e:Math.sqrt(e)}function Wo(e,t,r){let u=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(u.add(a.source.sim.id),u.add(a.target.sim.id));r!==null&&u.add(r);for(let a of e)a.active=u.has(a.sim.id);return u}function xi(e,t,r){let u=!1,a=i=>{let s=i.active?1:0,c=jt(i.highlight??0,s,r);i.highlight=c,c!==s&&(u=!0)};for(let i of e)a(i);for(let i of t)a(i);return u}function jt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Ht(e){return e.highlight===void 0?e.active?1:0:Me(0,1,e.highlight)}function Ss(e,t){let r=1-X(t,0,1);return e?[0,r,1]:[r<1-We?1:0,r,0]}function Yt(e){return e.sim.radius*e.screen.scale}function yi(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Yt(e)+4}function ws(e,t,r){let u=null,a=1/0;for(let i of e){if(!yi(i,t,r))continue;let s=Math.hypot(t-i.screen.x,r-i.screen.y);s<a&&(u=i,a=s)}return u}function Ts(e,t,r){let u=e.labelBox;return!u||u.alpha<vs?!1:t>=u.left&&t<=u.right&&r>=u.top&&r<=u.bottom}function Rs(e,t,r){let u=null;for(let a of e)Ts(a,t,r)&&(!u||a.labelBox.order>u.labelBox.order)&&(u=a);return u}function Ei(e,t,r,u=null){return u&&yi(u,t,r)?u:Rs(e,t,r)??ws(e,t,r)}function Ai(e,t=Oo()){let{nodes:r,links:u,hoveredId:a,options:i,palette:s}=e,c=X(e.hoverAmount??(a!==null?1:0),0,1),m=F=>t.layers[F.active?vi:pi],h=(F,R)=>{let T=Ss(F.active,Ht(F));for(let b=0;b<Es;b++){let D=T[b];D>We&&R(t.layers[b],D)}};t.labelColor=s.dark,t.labelBackground=[...s.light,X(i.labelBackground??0,0,1)];for(let F of t.layers)F.field.reset(),F.cells.reset(),F.lines.reset(),F.arrows.reset(),F.nodes.reset();t.labels.reset();let p=gs*c,o=F=>p*(1-Ht(F)),d=xr(s.lightgray,s.light,p),v=xr(s.gray,s.light,p),x=(F,R,T)=>Xt(F,R,d,s.gray,Ht(T)),w=(F,R,T)=>Xt(F,R,v,s.gray,Ht(T));if(i.organic){let F=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:F,blend:Ds*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2,wall:xs(s)},t.lineHalfWidth=0,t.layers[ys].glow=0,t.layers[pi].glow=i.organicGlow,t.layers[vi].glow=0;let R=F==="cells",T=R?Math.max(0,i.cellSize??_s):0,b=xr(s.lightgray,s.gray,.3);for(let D of r){let B=D.screen.visibility;if(B<=We)continue;let _=o(D),C=Yt(D)+T;h(D,(L,W)=>{let E=L.field.alloc(),P=L.field.data;if(P[E]=0,P[E+1]=D.screen.x,P[E+2]=D.screen.y,P[E+3]=D.screen.x,P[E+4]=D.screen.y,P[E+5]=C,P[E+6]=C,P[E+10]=B,P[E+11]=B,P[E+12]=W,!R){Xt(P,E+7,D.stroke,s.light,_);return}Xt(P,E+7,d,b,Ht(D));for(let Ee=0;Ee<3;Ee++){let ze=ie(D.stroke[Ee],s.light[Ee],_);P[E+7+Ee]=ie(P[E+7+Ee],ze,Fs)}let j=L.cells.alloc(),te=L.cells.data;te[j]=D.screen.x,te[j+1]=D.screen.y,te[j+2]=C*B,te[j+3]=0})}for(let D of u){if(!D.drawLine)continue;let B=D.source,_=D.target;B.screen.visibility<=We&&_.screen.visibility<=We||h(D,({field:C},L)=>{let W=C.alloc(),E=C.data;E[W]=1,E[W+1]=B.screen.x,E[W+2]=B.screen.y,E[W+3]=_.screen.x,E[W+4]=_.screen.y,E[W+5]=Yt(B)*.55,E[W+6]=Yt(_)*.55,x(E,W+7,D),E[W+10]=B.screen.visibility,E[W+11]=_.screen.visibility,E[W+12]=L})}}else if(t.membrane=null,t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let F of u){if(!F.drawLine)continue;let R=Math.min(F.source.screen.visibility,F.target.screen.visibility);if(R<=We)continue;let T=m(F).lines,b=T.alloc(),D=T.data;D[b]=F.source.screen.x,D[b+1]=F.source.screen.y,D[b+2]=F.target.screen.x,D[b+3]=F.target.screen.y,x(D,b+4,F),D[b+7]=R}if(i.arrows){let F=2*Math.sqrt(i.linkThickness);for(let R of u){let T=R.source.screen,b=R.target.screen,D=Math.min(T.visibility,b.visibility);if(D<=We)continue;let B=b.x-T.x,_=b.y-T.y,C=Math.hypot(B,_),L=Yt(R.target)+1;if(!(C>L+4*F))continue;let W=B/C,E=_/C,P=m(R).arrows,j=P.alloc(),te=P.data;te[j]=b.x-W*L,te[j+1]=b.y-E*L,te[j+2]=W,te[j+3]=E,te[j+4]=F,w(te,j+5,R),te[j+8]=D}}let y=a===null?void 0:r.find(F=>F.sim.id===a);for(let F of r)F!==y&&gi(m(F).nodes,F,o(F),s.light);y&&gi(m(y).nodes,y,o(y),s.light);for(let F of r)F.labelBox&&(F.labelBox.alpha=0);let M=X(e.labelOpacity??1,0,1);if(M<=We&&!r.some(F=>(F.labelPin??0)>We))return t;let A=e.plainLabels===!0;for(let F of r)F!==y&&Di(t,F,i,c,M,e.bounds,A);return y&&Di(t,y,i,c,M,e.bounds,A),t}function gi(e,t,r,u){let a=t.screen.visibility;if(a<=We)return;let i=Yt(t),s=e.alloc(),c=e.data;c[s]=t.screen.x,c[s+1]=t.screen.y,c[s+2]=i,c[s+3]=t.shape,Xt(c,s+4,t.fill,u,r),Xt(c,s+7,t.stroke,u,r),c[s+10]=i*t.strokeFactor,c[s+11]=a,c[s+12]=r,c[s+13]=Ci(t)?t.imageLayer:-1}function Ci(e){return e.imageLayer!=null&&e.imageLayer>=0}function Di(e,t,r,u,a,i,s=!1){if(Ci(t))return;let c=s?0:Ht(t),m=u*(1-Ht(t)),h=X(t.labelPin??0,0,1)*(1-m),p=Uo(t.screen.scale),o=s?1-m:1-u,d=c<1&&o>0?Ua(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*o:0,v=Math.max(a*ie(d,1,c),h*t.screen.visibility);if(v<=We)return;let x=Math.max(c,h),w=x>0?ie(p,Math.max(p,1),x):p;Bs(e,t,w,v,i,h>We)}function Bs(e,t,r,u,a,i=!1){let s=t.label;if(!s||s.w<=0)return;let c=s.w*r,m=s.h*r,h=Yt(t),p=t.screen.x-c/2,o=t.screen.y+h+5*r;if(a){if(!i&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>a.width||t.screen.y-h>a.height))return;let M=a.padding;p=X(p,M,Math.max(M,a.width-M-c)),o+m>a.height-M&&(o=t.screen.y-h-5*r-m),o=Math.max(o,M)}let d=t.labelBox??(t.labelBox={left:0,top:0,right:0,bottom:0,alpha:0,order:0}),v=wr[0]*r,x=wr[1]*r;d.left=p-v,d.top=o-x,d.right=p+c+v,d.bottom=o+m+x,d.alpha=u,d.order=e.labels.count;let w=e.labels.alloc(),y=e.labels.data;y[w]=p,y[w+1]=o,y[w+2]=c,y[w+3]=m,y[w+4]=s.u0,y[w+5]=s.v0,y[w+6]=s.u1,y[w+7]=s.v1,y[w+8]=u,y[w+9]=r}var Bi=2,Ms=1,ks=new Uint32Array(4),Is=new Float32Array([1]),Si=5,wi=["u_size"];function Ps(e,t,r){let u=e.createProgram();if(!u)throw new Error("Could not create a WebGL program");let a=[];for(let[i,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(i);if(!c)throw new Error("Could not create a WebGL shader");e.shaderSource(c,s),e.compileShader(c),e.attachShader(u,c),a.push(c)}return e.linkProgram(u),{program:u,shaders:a}}function Gs(e,t,r){return t?r.every(u=>e.getProgramParameter(u.program,t.COMPLETION_STATUS_KHR)):!0}function Ns(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let u=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("Shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...u].join(`\n`))}for(let r of t){for(let u of r.names)r.u[u]=e.getUniformLocation(r.program,u);for(let u of r.shaders)e.deleteShader(u);r.shaders=[]}}function Ti(e,t,r,u){let a=[];function i(b){let D=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,D),e.bufferData(e.ARRAY_BUFFER,new Float32Array(b),e.STATIC_DRAW),a.push(D),D}let s=i([-1,-1,1,-1,-1,1,1,1]),c=i([0,0,1,0,0,1,1,1]),m=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function p(b,D,B){let{program:_,shaders:C}=Ps(e,b,D),L={program:_,vao:e.createVertexArray(),u:{},names:B,shaders:C};return h.push(L),L}function o(b,D){e.bindVertexArray(b),e.bindBuffer(e.ARRAY_BUFFER,D),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function d(b,D,B,_,C,L){let W=p(b,D,[...wi,...L]);o(W.vao,B);let E=e.createBuffer();a.push(E),e.bindBuffer(e.ARRAY_BUFFER,E);for(let[P,j,te]of C)e.enableVertexAttribArray(P),e.vertexAttribPointer(P,j,e.FLOAT,!1,_*4,te*4),e.vertexAttribDivisor(P,1);return e.bindVertexArray(null),{...W,instances:E}}let v=d(ii,li,s,Mo,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),x=d(si,ci,m,ko,[[1,4,0],[2,1,4],[3,4,5]],[]),w=d(fi,di,s,Io,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),y=d(mi,hi,c,Po,[[1,4,0],[2,4,4],[3,1,8],[4,1,9]],["u_atlas","u_color","u_bg","u_bgPad"]),M=e.createTexture();e.bindTexture(e.TEXTURE_2D,M),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let A=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,A),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function F(b,D=e.NEAREST){let B=e.createTexture();return e.bindTexture(e.TEXTURE_2D,B),e.texStorage2D(e.TEXTURE_2D,1,b,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),B}function R(){let b=[F(e.R32UI),F(e.R32UI)],D=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,D),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let B=!0,_=b.map(L=>{let W=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,W),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,L,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,D),B&&(B=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),W});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!B){for(let L of _)e.deleteFramebuffer(L);for(let L of b)e.deleteTexture(L);return e.deleteRenderbuffer(D),null}let C=p(ui,ai,[...wi,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return o(C.vao,s),e.bindVertexArray(null),{pass:C,ids:b,fbos:_,depth:D,data:[]}}let T=null;if(u&&e.getExtension("EXT_color_buffer_float")){let b=F(e.RGBA16F,e.LINEAR),D=F(e.R16F,e.LINEAR),B=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,B),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,b,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,D,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let _=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),_){let C=d(ei,ti,s,On,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),L=u==="cells"?R():null,W=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];L&&W.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let E=p(ni,ri(!!L),W);T={field:C,fbo:B,texture:b,opacity:D,composite:E,cells:L}}else e.deleteFramebuffer(B),e.deleteTexture(b),e.deleteTexture(D)}return{buffers:a,programs:h,unchecked:!0,membrane:T,line:v,arrow:x,node:w,label:y,atlas:M,images:A}}function Ri(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let i of a.shaders)e.deleteShader(i)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let u=r?.cells;if(u){for(let a of u.fbos)e.deleteFramebuffer(a);for(let a of u.ids)e.deleteTexture(a);for(let a of u.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(u.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Li(e,t,r,u,a){let i=Math.max(1,Math.round(t*u)),s=Math.max(1,Math.round(r*u)),c=Math.min(u,Ms),m=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=i,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let p=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!p)return null;let o=p,d=o.getExtension("KHR_parallel_shader_compile"),v=Ti(o,m,h,a),x=null,w=0,y=[],M=[],A=!1;function F(){!v||!x||(o.bindTexture(o.TEXTURE_2D,v.atlas),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,x),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.generateMipmap(o.TEXTURE_2D),R(o.TEXTURE_2D))}function R(E){o.texParameteri(E,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(E,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(E,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(E,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}let T=1;function b(){let E=v;if(!E||w===0||y.length===0)return;M.length!==y.length&&(o.deleteTexture(E.images),E.images=o.createTexture(),o.bindTexture(o.TEXTURE_2D_ARRAY,E.images),T=Math.floor(Math.log2(w))+1,o.texStorage3D(o.TEXTURE_2D_ARRAY,T,o.RGBA8,w,w,y.length),R(o.TEXTURE_2D_ARRAY),M=y.map(()=>null)),o.bindTexture(o.TEXTURE_2D_ARRAY,E.images),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let P=!1;y.forEach((j,te)=>{!j||j===M[te]||(o.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,te,w,w,1,o.RGBA,o.UNSIGNED_BYTE,j),M[te]=j,P=!0)}),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),P&&o.generateMipmap(o.TEXTURE_2D_ARRAY)}function D(E){E.preventDefault(),v=null}function B(){if(!A)try{v=Ti(o,m,h,a),M=[],F(),b(),W.onRestored?.()}catch(E){console.error("[Graph] Could not restore WebGL:",E)}}e.addEventListener("webglcontextlost",D),e.addEventListener("webglcontextrestored",B);function _(E,P){o.bindBuffer(o.ARRAY_BUFFER,E.instances),o.bufferData(o.ARRAY_BUFFER,P.view(),o.DYNAMIC_DRAW)}function C(E){o.useProgram(E.program),o.uniform2f(E.u.u_size??null,t,r)}function L(E,P,j){if(!E.every(Number.isFinite))return[0,0,P,j];let te=P/t,Ee=j/r,ze=Math.max(0,Math.floor(E[0]*te)-1),Vt=Math.min(P,Math.ceil(E[2]*te)+1),St=Math.max(0,Math.floor(E[1]*Ee)-1),ht=Math.min(j,Math.ceil(E[3]*Ee)+1);return Vt<=ze||ht<=St?null:[ze,j-ht,Vt-ze,ht-St]}let W={get organicSupported(){return!!v?.membrane},maxTextureSize:Math.min(4096,o.getParameter(o.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,o.getParameter(o.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(E){x=E,F()},setImages(E,P){E!==w&&(M=[]),w=E,y=P.slice(),b()},ready(){if(A||!v||o.isContextLost()||!v.unchecked)return!0;if(!Gs(o,d,v.programs))return!1;v.unchecked=!1;try{Ns(o,v.programs)}catch(E){throw Ri(o,v),v=null,E}return!0},render(E){if(A||!v||o.isContextLost()||!W.ready())return;let P=v,j=1/u;o.viewport(0,0,i,s),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.enable(o.BLEND);let te=E.membrane,Ee=Math.max(te?.blend??0,.001);function ze(V,ge,q){let Se=Math.max(1,Math.ceil(q.count/mt)),Q=V.data[ge];(!Q||Q.rows<Se)&&(Q&&o.deleteTexture(Q.texture),Q={texture:o.createTexture(),rows:Math.max(Se,2*(Q?.rows??0))},V.data[ge]=Q,o.bindTexture(o.TEXTURE_2D,Q.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA32F,mt,Q.rows,0,o.RGBA,o.FLOAT,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST)),o.bindTexture(o.TEXTURE_2D,Q.texture);let pe=Math.floor(q.count/mt),Ue=q.count-pe*mt;if(pe>0&&o.texSubImage2D(o.TEXTURE_2D,0,0,0,mt,pe,o.RGBA,o.FLOAT,q.data,0),Ue>0){let Xe=pe*mt*Lo;o.texSubImage2D(o.TEXTURE_2D,0,0,pe,Ue,1,o.RGBA,o.FLOAT,q.data,Xe)}return Q.texture}function Vt(V,ge,q){let Se=ze(V,q,ge.cells),Q=V.pass;o.disable(o.BLEND),o.enable(o.DEPTH_TEST),o.depthFunc(o.LESS),C(Q),o.uniform1i(Q.u.u_cells??null,2),o.uniform1i(Q.u.u_first??null,3),o.uniform1f(Q.u.u_reach??null,No),o.uniform1f(Q.u.u_depthScale??null,.5/(t+r)**2),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,Se),o.bindVertexArray(Q.vao);for(let pe of[0,1])o.bindFramebuffer(o.FRAMEBUFFER,V.fbos[pe]),o.clearBufferuiv(o.COLOR,0,ks),o.clearBufferfv(o.DEPTH,0,Is),ge.cells.count!==0&&(o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,V.ids[pe===0?1:0]),o.uniform1f(Q.u.u_skipFirst??null,pe),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,ge.cells.count));return o.disable(o.DEPTH_TEST),o.enable(o.BLEND),Se}function St(V,ge,q){if(!te)return;let Se=7*Ee+2,Q=Fi(ge.field,Se,te.edgeWidth),pe=Q&&L(Q,i,s),Ue=Q&&L(Q,m,h);if(!pe||!Ue)return;o.enable(o.SCISSOR_TEST),o.viewport(0,0,m,h),o.scissor(Ue[0],Ue[1],Ue[2],Ue[3]),o.bindFramebuffer(o.FRAMEBUFFER,V.fbo),o.clear(o.COLOR_BUFFER_BIT);let Xe=V.field;_(Xe,ge.field),C(Xe),o.uniform1f(Xe.u.u_pad??null,Se),o.uniform1f(Xe.u.u_blend??null,Ee),o.uniform1f(Xe.u.u_edge??null,te.edgeWidth),o.blendFunc(o.ONE,o.ONE),o.bindVertexArray(Xe.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,ge.field.count);let rt=V.cells,He=rt?Vt(rt,ge,q):null;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,i,s),o.scissor(pe[0],pe[1],pe[2],pe[3]),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA);let ve=V.composite;o.useProgram(ve.program),o.uniform2f(ve.u.u_canvas??null,i,s),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,V.texture),o.uniform1i(ve.u.u_field??null,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,V.opacity),o.uniform1i(ve.u.u_opacity??null,1),o.uniform1f(ve.u.u_blend??null,Ee),o.uniform1f(ve.u.u_dpr??null,u),o.uniform1f(ve.u.u_glow??null,ge.glow),rt&&He&&(o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,He),o.uniform1i(ve.u.u_cells??null,2),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,rt.ids[0]),o.uniform1i(ve.u.u_first??null,3),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,rt.ids[1]),o.uniform1i(ve.u.u_second??null,4),o.uniform2f(ve.u.u_size??null,t,r),o.uniform1f(ve.u.u_wall??null,te.edgeWidth),o.uniform4f(ve.u.u_wallTint??null,...te.wall),o.uniform1f(ve.u.u_reach??null,No)),o.bindVertexArray(ve.vao),o.drawArrays(o.TRIANGLES,0,3),o.disable(o.SCISSOR_TEST)}function ht(V,ge){if(V.field.count>0&&P.membrane&&St(P.membrane,V,ge),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),V.lines.count>0){let q=P.line;_(q,V.lines),C(q),o.uniform1f(q.u.u_halfWidth??null,E.lineHalfWidth),o.uniform1f(q.u.u_aa??null,j),o.bindVertexArray(q.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,V.lines.count)}if(V.arrows.count>0){let q=P.arrow;_(q,V.arrows),C(q),o.bindVertexArray(q.vao),o.drawArraysInstanced(o.TRIANGLES,0,6,V.arrows.count)}if(V.nodes.count>0){let q=P.node;_(q,V.nodes),C(q),o.uniform1f(q.u.u_aa??null,j),o.activeTexture(o.TEXTURE0+Si),o.bindTexture(o.TEXTURE_2D_ARRAY,P.images),o.uniform1i(q.u.u_images??null,Si),o.bindVertexArray(q.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,V.nodes.count)}}if(E.layers.forEach(ht),E.labels.count>0&&x){let V=P.label;_(V,E.labels),C(V),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,P.atlas),o.uniform1i(V.u.u_atlas??null,0);let ge=E.labelColor;o.uniform3f(V.u.u_color??null,ge[0],ge[1],ge[2]);let q=E.labelBackground;o.uniform4f(V.u.u_bg??null,q[0],q[1],q[2],q[3]);let[Se,Q,pe]=wr;o.uniform3f(V.u.u_bgPad??null,Se,Q,pe),o.bindVertexArray(V.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,E.labels.count)}o.bindVertexArray(null),o.disable(o.BLEND)},destroy(){A||(A=!0,e.removeEventListener("webglcontextlost",D),e.removeEventListener("webglcontextrestored",B),v&&!o.isContextLost()&&Ri(o,v),v=null,o.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return W}var Mi="static/graphExternalLinks",ki="static/graphConfig",Ii="static/graphLinkImages";function Pi(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.3,u=1,a=.5,i=.5,s=.12,c=.02,m=1e3/60,h=1.5,p=.1,o=.05,d=4,v=.05,x=.8,w=.3;function y(b,D){return typeof b=="number"&&isFinite(b)?b:D}function M(b){var D=Array.isArray(b)?b[0]:b,B=Array.isArray(b)?b[1]:b;return D>0&&B>0?[D/2,B/2]:null}function A(){var b=Fa(),D=Fo();return D&&b.startsWith(D.replace(/^\\//,""))&&(b=b.slice(D.replace(/^\\//,"").length),b.startsWith("/")&&(b=b.slice(1))),b}function F(b){var D=document.querySelector(\'script[src="\'+b+\'"]\');return D?Promise.resolve():new Promise(function(B,_){var C=document.createElement("script");C.src=b,C.crossOrigin="anonymous",C.onload=B,C.onerror=_,document.head.appendChild(C)})}function R(b,D){b.textContent=D,b.style.display="flex",b.style.alignItems="center",b.style.justifyContent="center",b.style.color="var(--gray)",b.style.fontSize="0.9rem"}F("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){T()}).catch(function(b){console.error("[Graph] Failed to load libraries:",b);for(var D=document.querySelectorAll(".graph-container"),B=0;B<D.length;B++)R(D[B],"Graph could not load. Check your network connection.")});function T(){var b=window.d3;if(!b){console.error("[Graph] Libraries not loaded");return}var D="graph-visited",B="graph-hide-tags",_=!1;try{_=localStorage.getItem(B)==="true"}catch{}function C(k){_=k;try{localStorage.setItem(B,k?"true":"false")}catch{}}function L(){Xo(),dn()&&Rr()}var W=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',E=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\',P=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>\';function j(k,Z,Y,U,ke){var de=document.createElement("button");return de.type="button",de.className=Z,de.innerHTML=Y,de.setAttribute("data-tooltip",U),de.setAttribute("aria-label",U),de.addEventListener("click",ke),k.appendChild(de),de}function te(k,Z){var Y=j(k,"graph-tags-toggle",W,Z?"Show tags":"Hide tags",function(){C(!_),L()});Y.setAttribute("aria-pressed",Z?"true":"false"),Y.setAttribute("aria-label","Hide tags")}var Ee=new Map;function ze(k,Z){return Ee.has(k)||Ee.set(k,fetch(br(k+".json")).then(function(Y){return Y.ok?Y.json():{}}).catch(function(Y){return console.warn("[Graph] Could not load "+Z+":",Y),{}})),Ee.get(k)}function Vt(k){return/^https?:\\/\\//i.test(k)?k:br(k)}function St(){return new Set(JSON.parse(localStorage.getItem(D)||"[]"))}function ht(k){var Z=St();Z.add(k),localStorage.setItem(D,JSON.stringify(Array.from(Z)))}function V(k,Z){if(!k)return Z;var Y=document.createElement("div");Y.style.color=k,Y.style.position="absolute",Y.style.visibility="hidden",document.body.appendChild(Y);var U=getComputedStyle(Y).color;return Y.remove(),U||Z}function ge(k){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(k).catch(function(){}),new Promise(function(Z){setTimeout(Z,1500)})])}async function q(k,Z,Y,U){var ke=!!U;U=U||{};var de=Ke(Z);de===""&&(de="index");var Br=St();xa(k);function ot(){return Y!==void 0&&Y!==pe}if(ot())return function(){};var me=JSON.parse(k.dataset.cfg||"{}");if(U.baseConfig==="global"||U.baseConfig==="local"){var Ni=await ze(ki,"the graph settings");if(ot())return function(){};var Lr=Ni[U.baseConfig==="local"?"localGraph":"globalGraph"];Lr&&typeof Lr=="object"?me=Pi(Lr,me):console.warn("[Graph] No graph settings to start from; using the defaults.")}var ut=me.display||{},Oi=me.forces||{},Ui=me.drag,mn=ke||me.focusNodes===!0,Ho=X(y(me.scale,1),.1,3),Wi=X(y(me.fontSize,1),.2,2),Yo=me.zoom===!0,Hn=Yo&&(!ke||U.zoom===!0),jo=X(y(me.maxZoomOut,25),1,100)/100,Vo=X(y(me.maxZoomIn,400),100,1600)/100,$o=!ke&&me.homeButton===!0,Ko=!ke&&me.locateButton===!0,zi=!ke&&me.focusCurrentOnOpen===!0,hn=typeof me.homePage=="string"?me.homePage.trim():"";hn=Ke(hn.replace(/^\\/+/,"").replace(/\\.md$/i,"")),hn===""&&(hn="index");function qo(n,l){return l?X(n,l[0],l[1]):n}function De(n){return qo(y(ut[n],Gn[n]),Pa[n])}function Xi(n){return typeof ut[n]=="boolean"?ut[n]:Gn[n]}function wt(n){return qo(y(Oi[n],xo[n]),Ga[n])}var Qo=ut.graphStyle==="cells"||ut.graphStyle==="goo"||ut.graphStyle==="none"?ut.graphStyle:Gn.graphStyle,pn={organic:Qo!=="none",organicStyle:Qo==="goo"?"goo":"cells",cellSize:De("cellSize"),organicBlend:De("organicBlend"),organicGlow:De("organicGlow"),linkThickness:De("linkThickness"),arrows:Xi("arrows"),textFadeThreshold:De("textFadeThreshold"),labelBackground:De("labelBackground")},Hi=getComputedStyle(document.documentElement),Zo=Hi.getPropertyValue("--bodyFont").trim()||"sans-serif",Mr=Wi*15,Yi=ge(Mr+"px "+Zo),ji=me.showExternalLinks!==!1?ze(Mi,"external links"):Promise.resolve({}),Vi=me.showLinkImages!==!1?ze(Ii,"link images"):Promise.resolve({}),kr;try{var Jo=await fetchData;kr=new Map;for(var eu in Jo)kr.set(Ke(eu),Jo[eu])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var Ir=!ke&&!!me.showTags&&me.tagToggle!==!1,tu=Ir&&_,$i=await ji||{},Ki=await Vi||{};if(ot())return function(){};for(var le=Xa({data:kr,externalLinks:$i,slug:de,depth:me.depth,showTags:!!me.showTags,hideTags:tu,nodeSize:De("nodeSize"),linkImages:Ki,imageSize:De("imageSize")}),Ie=new Map,Yn=0;Yn<le.nodes.length;Yn++)Ie.set(le.nodes[Yn].id,le.nodes[Yn]);var Pe=null;if(Array.isArray(U.initial)&&(Pe=new Set(U.initial.filter(function(n){return Ie.has(n)}))),U.positions)for(var nu in U.positions){var Pr=Ie.get(nu),vn=U.positions[nu];Pr&&vn&&isFinite(vn[0])&&isFinite(vn[1])&&(Pr.x=vn[0],Pr.y=vn[1])}function at(n){return Pe===null||Pe.has(n)}function qi(){return Pe===null?le:{nodes:le.nodes.filter(function(n){return Pe.has(n.id)}),links:le.links.filter(function(n){return Pe.has(n.source.id)&&Pe.has(n.target.id)}),linkKeys:le.linkKeys}}var ru=Math.max(0,wt("linkDistance")),Tt=Nn(U.spacing),Rt=ru*Tt,jn={centreStrength:yo(wt("centreForce")),chargeStrength:Na(wt("repelForce")),linkStrength:yo(wt("linkForce")),linkDistance:Rt,lengthScale:Tt};if(await Yi,ot())return function(){};var it={};function ou(){var n=getComputedStyle(document.documentElement);function l(f,g){return ya(V(n.getPropertyValue(f).trim(),g))}it.secondary=l("--secondary","#c792ea"),it.tertiary=l("--tertiary","#82aaff"),it.gray=l("--gray","#6c6c6c"),it.lightgray=l("--lightgray","#d4d4d4"),it.dark=l("--dark","#1a1a1a"),it.light=l("--light","#f5f5f5")}ou();var J=k.offsetWidth,ee=k.offsetHeight||250,Gr=Math.min(window.devicePixelRatio||1,Bi),ne=document.createElement("canvas");ne.style.display="block",ne.style.touchAction="none",k.appendChild(ne);var Ye=null;try{Ye=Li(ne,J,ee,Gr,pn.organic?pn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!Ye)return ne.remove(),R(k,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};pn.organic=pn.organic&&Ye.organicSupported;var Nr=null,Or=null;if($o||Ko||Ir){var Bt=document.createElement("div");Bt.className="graph-controls",k.appendChild(Bt),$o&&(Nr=j(Bt,"graph-home",E,"Go to the home page",Qu)),Ko&&(Or=j(Bt,"graph-locate",P,"Go to the current page",Zu)),Ir&&te(Bt,tu)}var se=ut.lensMode==="follow"?"focus":ut.lensMode==="fixed"||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Ur=De("lensMagnification"),lt=Ur,Wr=De("lensReach"),zr=De("lensPull"),uu=Wr>0?1-zr:1,au=De("lensTransition"),iu=De("nodeSpacing"),lu=De("lensEdgePan"),Qi=De("hoverFade"),Zi=De("scrollSpeed"),su=wt("simulationStopTime"),Xr=wt("stopAfter")*1e3,cu=wt("stopEnergy")/100,gn=Math.min(De("lensInset"),Math.min(J,ee)/3),Ji={hideScale:De("lensHideScale")},el=1-De("lensSmoothing")/100,fu=To(lt,u),tl=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Lt=!1,Vn=0,du=Ia(le.nodes.map(function(n){return n.text}),Mr,Zo,Gr,Ye.maxTextureSize,Uo(lt*fn(2)),De("labelWidth")*Mr);Ye.setLabelAtlas(du.canvas);function Hr(n){var l=it[n.tint];n.stroke=l,n.fill=n.hollow||n.imageLayer!=null?it.light:l}for(var $n=[],pt=new Map,Kn=0;Kn<le.nodes.length;Kn++){var vt=le.nodes[Kn],mu=vt.tag||vt.external,Yr={sim:vt,screen:{x:0,y:0,scale:1,visibility:0},shape:vt.external?Go:_i,tint:vt.id===de||vt.external?"secondary":Br.has(vt.id)?"tertiary":"gray",hollow:mu,fill:null,stroke:null,strokeFactor:mu?.25:0,label:du.rects[Kn],active:!1,highlight:0,labelPin:0,reveal:1};Hr(Yr),$n.push(Yr),pt.set(vt.id,Yr)}for(var $t=$n.filter(function(n){return!!n.sim.image}).slice(0,Ye.maxImageLayers),jr=0,Vr=0;Vr<$t.length;Vr++)jr=Math.max(jr,$t[Vr].sim.radius);var hu=Ba(jr*lt*fn(2),Gr,$t.length),$r=$t.map(function(){return null}),qn=!1;$t.forEach(function(n,l){Ma(Vt(n.sim.image)).then(function(f){if(!(wn||!f)){var g=La(f,hu,{shape:n.shape===Go?"diamond":"disc",ring:s});g&&($r[l]=g,qn=!0,Ut())}})});function nl(){Ye.setImages(hu,$r),$t.forEach(function(n,l){$r[l]&&(n.imageLayer=l,n.strokeFactor=s,Hr(n))})}for(var Qn=0,Kr=0;Kr<le.nodes.length;Kr++)Qn=Math.max(Qn,le.nodes[Kr].radius);var rl=le.links.map(function(n){var l=le.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:pt.get(n.source.id),target:pt.get(n.target.id),drawLine:!(l&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),qr,_e,qe,Qe;function pu(){qr=qi(),_e=qr.nodes,qe=$n.filter(function(n){return at(n.sim.id)}),Qe=rl.filter(function(n){return at(n.source.sim.id)&&at(n.target.sim.id)})}var re,vu;function gu(){re=Ao(b,qr,jn),re.stop(),vu=re.force("link"),Et=null,Sn=!0}pu(),gu();var Fe={mode:se,width:J,height:ee,margin:gn,cx:J/2,cy:ee/2,magnification:se==="focus"?1:lt,mix:se==="focus"?{magnification:lt,amount:0}:null},Dn=[J/2,ee/2],gt=1,Ze=null,Kt=se==="focus"?0:1,qt=Kt,N={k:1,x:J/2,y:ee/2},Qt=!0,ye=null,ce=[0,0],Re=null,Je=null,Zn=!1,Mt=1,kt=1,Be=null,It=1,Ce=null,et=null;function Zt(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},l=0;l<_e.length;l++){var f=_e[l];f.x<n.minX&&(n.minX=f.x),f.x>n.maxX&&(n.maxX=f.x),f.y<n.minY&&(n.minY=f.y),f.y>n.maxY&&(n.maxY=f.y)}return n}function _n(){var n=Zt();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function ol(n){return Math.min(Qn*fn(n),Math.min(J,ee)/8)}function Du(n,l){var f=2*(gn+Math.min(l,Math.min(J,ee)/8)),g=Math.max(J-f,1)/Math.max(n.maxX-n.minX,1),S=Math.max(ee-f,1)/Math.max(n.maxY-n.minY,1);return X(Math.min(g,S,1)*Ho,e,t)}function ul(n){if(!(iu>0)||_e.length<2)return 0;var l=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),f=Math.min(iu/Math.sqrt(l/_e.length),1)*Ho;return X(f,e,t)}function Qr(n,l){return Math.max(n/2-gn-ol(l),1)/l}function Jn(n,l,f,g,S,I){var z=Qr(g,S);return f-l<=2*z?I?X(n,f-z,l+z):(l+f)/2:X(n,l+z,f-z)}function _u(n,l,f){return Je?[Jn(Je[0],n.minX,n.maxX,J,l,f),Jn(Je[1],n.minY,n.maxY,ee,l,f)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function Fn(){return[(J/2-N.x)/N.k,(ee/2-N.y)/N.k]}var Fu=!!U.stableFit;function al(n){var l=Math.max(J/2-gn,1),f=Math.max(ee/2-gn,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-l),minY:Math.min(isFinite(n.minY)?n.minY:0,-f),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,l),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,f)}}function Zr(n){var l=n||Zt();if(Fu&&(l=al(l)),!isFinite(l.minX))return Zn=!1,{k:Mt,base:1,x:J/2,y:ee/2};var f=Du(l,0);f=Du(l,Qn*fn(f));var g=f;f=Math.max(f,ul(l));var S=Jr(f);Zn=S>g*(1+1e-6);var I=se==="scroll"&&ye?ye:_u(l,S);return{k:S,base:f,x:J/2-S*I[0],y:ee/2-S*I[1]}}function Jr(n){return X(n*Mt,e,t)}function il(n){if(Mt===kt)return Ce||(Be=null),!1;var l=Qt?1:yr(w,n),f=Math.exp(ie(Math.log(Mt),Math.log(kt),l));return Math.abs(f/kt-1)<.001&&(f=kt),Mt=f,!0}function bu(n){var l=wo(Fe,Be.screen[0],Be.screen[1]);return[Be.world[0]+(J/2-l[0])/n,Be.world[1]+(ee/2-l[1])/n]}function xu(n,l){if(kt=X(n,jo,Vo),Be=null,l){var f=Pt(l[0],l[1]);isFinite(f[0])&&isFinite(f[1])&&(Be={screen:l,world:f})}Be&&(et=null,Re=null),ue()}function yu(n,l,f){return n<f?-Me(0,1,(f-n)/f):n>l-f?Me(0,1,(n-(l-f))/f):0}function ll(n,l){if(Zn)return!0;if(!n||!(N.k>0)||!isFinite(l.minX))return!1;var f=Fn(),g=Qr(J,N.k),S=Qr(ee,N.k);return l.minX<f[0]-g||l.maxX>f[0]+g||l.minY<f[1]-S||l.maxY>f[1]+S}function sl(n,l,f){if(!(lu>0)||!Ge||!Lt||Ne)return!1;var g=Math.min(lu,Math.min(J,ee)/3),S=yu(Ge[0],J,g),I=yu(Ge[1],ee,g);if(S===0&&I===0||!ll(l,f))return!1;var z=x*Math.min(J,ee)*n/1e3/Math.max(N.k,1e-9),H=Je||Fn(),G=[Jn(H[0]+S*z,f.minX,f.maxX,J,N.k,l),Jn(H[1]+I*z,f.minY,f.maxY,ee,N.k,l)];Je=G;var $=Math.abs(G[0]-H[0])+Math.abs(G[1]-H[1])>1e-9;return $&&(et=null),$}function Eu(){return!et||!xt(et)?!1:(Je=[et.x,et.y],!0)}function cl(n){var l=Qt?1:yr(el,n),f=Qt?1:n/au,g=!1,S=.15;Ze&&(Ze.t=Qt?1:jt(Ze.t,1,n/Ze.ms),fl(ie(Ze.from,Ze.to,Me(0,1,Ze.t))),Ze.t>=1&&(Ze=null),g=!0);var I=il(n);if(I&&(g=!0),Qt){Eu();var z=Zr();bn(z.k,z.x,z.y),It=z.base,g=!0}else if(se==="scroll"){if(Re&&!O){var H=ye||_n(),G=eo(Re.at()),$=ie(H[0],G[0],l),he=ie(H[1],G[1],l);ye=[$,he],Math.hypot(G[0]-$,G[1]-he)*N.k*lt<.5&&(ye=Re.release?null:G,Re.hold||(Re=null))}var oe=Gt()?It:ie(It,Zr().base,S);It=oe;var K=Jr(oe);Be&&(ye=eo(bu(K)));var we=ye||_n();bn(K,J/2-K*we[0],ee/2-K*we[1])&&(g=!0)}else{var Ae=ae||Gt()&&!Ne,be=Zt(),xe=sl(n,Ae,be),Te=Eu(),ct=Zr(be),un=Ae?It:ie(It,ct.base,S);It=un;var Ve=Jr(un);if(Be&&(Je=bu(Ve)),!Ae||xe||I||Be||Te)if(Je){var $e=_u(be,Ve,Ae),Tn=J/2-Ve*$e[0],Oe=ee/2-Ve*$e[1],Rn=Ae&&!Te||xe||Be;(Rn?bn(Ve,Tn,Oe):bn(Ve,ie(N.x,Tn,S),ie(N.y,Oe,S)))&&(g=!0)}else bn(Ve,ie(N.x,ct.x,S),ie(N.y,ct.y,S))&&(g=!0)}if(se==="focus"){var Wt=ja(Fe,Dn[0],Dn[1]),nt=ae?1:l,Bn=ie(Fe.cx,Wt[0],nt),Ln=ie(Fe.cy,Wt[1],nt),zt=ie(Fe.magnification,gt,l);(Math.abs(zt-gt)<.001||Kt>=1)&&(zt=gt);var an=jt(Kt,qt,f);(Math.abs(Bn-Fe.cx)>.01||Math.abs(Ln-Fe.cy)>.01||an!==Kt||zt!==Fe.magnification)&&(g=!0),Fe.cx=Bn,Fe.cy=Ln,Kt=an,Fe.magnification=zt,Fe.mix.amount=Me(0,1,Kt)}else if(!O&&(ce[0]!==0||ce[1]!==0)){Au(ce[0]*n,ce[1]*n);var Mn=Math.pow(.94,n/16);ce[0]*=Mn,ce[1]*=Mn,Math.hypot(ce[0],ce[1])<.01&&(ce=[0,0]),g=!0}var mr=!tl||Lt||O?1:0,kn=jt(Vn,mr,f);return kn!==Vn&&(g=!0),Vn=kn,Qt=!1,g}function fl(n){lt=n,fu=To(n,u),Fe.mix?Fe.mix.magnification=n:Fe.magnification=n}function bn(n,l,f){var g=Math.abs(n-N.k)>N.k*1e-4||Math.abs(l-N.x)>.01||Math.abs(f-N.y)>.01;return N={k:n,x:l,y:f},g}function eo(n){var l=Zt();return isFinite(l.minX)?[X(n[0],l.minX,l.maxX),X(n[1],l.minY,l.maxY)]:n}function Au(n,l){ye||(ye=_n());var f=Zi/(N.k*lt),g=[ye[0]-n*f,ye[1]-l*f];ye=eo(g),ye[0]!==g[0]&&(ce[0]=0),ye[1]!==g[1]&&(ce[1]=0)}function Pt(n,l){var f=wo(Fe,n,l);return[(f[0]-N.x)/N.k,(f[1]-N.y)/N.k]}var Le=null,xn=[],tt=!0,O=null,ae=null,yn=!1,Dt=null,Jt=new Set,Ge=null,En=null,er=0,to=!1;Ye.onRestored=ue;function no(){return Le!==null&&pt.get(Le)||null}function Gt(){return yn&&!sr?null:no()}var ro=null,tr=new Set;function oo(){var n=Gt();n!==ro&&(En=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,An(),en(.2),ue())}function dl(){yn&&(yn=!1,et=null,oo())}function en(n){re.alpha()<n&&(re.alpha(n),uo())}var Cu=performance.now(),nr=[0,0],rr=[1/0,1/0];function uo(){Cu=performance.now(),nr=[0,0],rr=[1/0,1/0]}function Su(n,l){var f=Math.min(su,Xr),g=Xr>0?Eo(l-Cu,Xr-f,f):1;return Math.min(g,Eo(l-rr[n],0,su))}function ml(n){if(cu>0){for(var l=!!(Gt()||ae),f=l?Jt:null,g=[0,0],S=0;S<_e.length;S++){var I=_e[S],z=(I.vx||0)*(I.vx||0)+(I.vy||0)*(I.vy||0);isFinite(z)&&(g[f&&f.has(I.id)?0:1]+=z)}for(var H=0;H<2;H++)g[H]>nr[H]?nr[H]=g[H]:rr[H]===1/0&&g[H]<cu*nr[H]&&(rr[H]=n)}}function An(){var n=Gt();n!==ro&&tr.clear(),ro=n;var l=ae||(n?n.sim:null);Dt&&Dt!==l&&(Dt.fx=null,Dt.fy=null),l&&l!==Dt&&(l.fx=l.x,l.fy=l.y),Dt=l,re.isolate(n||ae?Jt:new Set,!ae),re.focusCentre(n||ae?En:null),re.alphaTarget(ae?.3:n?.18:0),uo(),Sn=!0}function _t(n){if(n!==Le){Le=n,Jt=Wo(qe,Qe,n);var l=no();En=l&&isFinite(l.sim.x)&&isFinite(l.sim.y)?[l.sim.x,l.sim.y]:null,se==="scroll"&&n!==null&&!ye&&(ye=_n()),An(),en(.2),se==="focus"&&(ne.style.cursor=or(Ge&&nn(Ge))),ue(),typeof U.onHover=="function"&&xn.push(n)}}function wu(n){return!(typeof U.canOpen=="function"&&!U.canOpen(n))}function or(n){if(!n)return"";var l=mn&&n.sim.id!==Le;return l||wu(n.sim.id)?"pointer":""}function Tu(n){wu(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=br(n.id))}function tn(n){var l=ne.getBoundingClientRect();return[n.clientX-l.left,n.clientY-l.top]}function nn(n){return Ei(qe,n[0],n[1],no())}function Ru(n){return Le!==null&&!(n&&Jt.has(n.sim.id))}function Bu(n){if(ne.setPointerCapture)try{ne.setPointerCapture(n)}catch{}}function Lu(n){if(O&&n.pointerId!==O.id){n.pointerType==="touch"&&hl(n);return}if(!(O||n.pointerType==="mouse"&&n.button!==0)){Ut();var l=tn(n);Ge=l,n.pointerType!=="touch"&&(Lt=!0);var f=nn(l),g=se==="focus"&&(mn?Ru(f):!f&&Le!==null);dl(),O={id:n.pointerId,start:l,last:l,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:se==="scroll"&&Math.hypot(ce[0],ce[1])>c,clearsOnly:g},ce=[0,0],Bu(n.pointerId),se==="focus"?(Dn=l,Ne||(qt=1,gt=uu),g?_t(null):(f&&Ui&&n.pointerType==="mouse"&&(ae=f.sim,An(),en(.3)),mn?(f&&f.sim.id!==Le&&(O.selects=!0),_t(f?f.sim.id:null)):_t(null))):(Re=null,ue())}}function Mu(n){if(Iu(n)){pl(n);return}Ut();var l=tn(n);if(Ge=l,!O||n.pointerId!==O.id){if(n.pointerType==="touch")return;Lt||ue(),Lt=!0,ne.style.cursor=or(nn(l));return}var f=l[0]-O.last[0],g=l[1]-O.last[1],S=Math.max(n.timeStamp-O.lastTime,1);O.last=l,O.lastTime=n.timeStamp,Math.hypot(l[0]-O.start[0],l[1]-O.start[1])>6&&(O.moved=!0),se==="focus"?Dn=l:O.moved&&(Au(f,g),ce=[.7*ce[0]+.3*f/S,.7*ce[1]+.3*g/S]),ue()}function ur(n){if(Iu(n)){vl(n);return}if(!(!O||n.pointerId!==O.id)){Ut();var l=tn(n),f=!O.moved&&!O.stopsFling&&!O.clearsOnly&&n.timeStamp-O.startTime<500,g=!!O.selects;if(n.timeStamp-O.lastTime>80&&(ce=[0,0]),ae&&(ae=null,An()),O=null,se==="focus"&&n.pointerType!=="mouse"&&(qt=0,gt=1),n.type==="pointerup"&&f){var S=nn(l);if(se==="scroll"){if(S&&(!mn||S.sim.id===Le))Tu(S.sim);else if(Ru(S))_t(null);else if(S){_t(S.sim.id);var I=S.sim;Re={at:function(){return[I.x,I.y]},hold:!0}}else{_t(null);var z=Pt(l[0],l[1]);isFinite(z[0])&&isFinite(z[1])&&(Re={at:function(){return z}})}Re&&(ce=[0,0])}else S&&(!mn||!g&&S.sim.id===Le)&&Tu(S.sim)}n.pointerType!=="touch"&&(ne.style.cursor=or(nn(l))),ue()}}function hl(n){if(!(!Hn||Ce||ae)){var l=tn(n),f=ku(O.last,l),g=Pt(f[0],f[1]);!isFinite(g[0])||!isFinite(g[1])||(Ut(),Ce={id:n.pointerId,at:l,d0:Math.max(Pu(l),1),z0:Mt,world:g},O.moved=!0,ce=[0,0],Re=null,et=null,Bu(n.pointerId),Gu())}}function ku(n,l){return[(n[0]+l[0])/2,(n[1]+l[1])/2]}function Iu(n){return!!Ce&&(n.pointerId===O.id||n.pointerId===Ce.id)}function Pu(n){return Math.hypot(n[0]-O.last[0],n[1]-O.last[1])}function pl(n){var l=tn(n);n.pointerId===Ce.id?Ce.at=l:(O.last=l,O.lastTime=n.timeStamp),Gu()}function Gu(){var n=Pu(Ce.at);Mt=kt=X(Ce.z0*n/Ce.d0,jo,Vo),Be={screen:ku(O.last,Ce.at),world:Ce.world},ue()}function vl(n){n.pointerId===O.id&&(O.id=Ce.id,O.start=O.last=Ce.at,O.startTime=O.lastTime=n.timeStamp),Ce=null,Be=null,ce=[0,0],ue()}function ar(n){n.preventDefault();var l=n.deltaMode===1?.05:n.deltaMode?1:.002,f=-n.deltaY*l*(n.ctrlKey?10:1);!isFinite(f)||f===0||xu(kt*Math.pow(2,f),tn(n))}function Nu(n){O||n.pointerType==="touch"||(Ge=null,Lt=!1,ue(),ne.style.cursor="")}function Ou(n){se!=="focus"||n.pointerType==="touch"||O&&n.pointerId===O.id||(rn=[n.clientX,n.clientY],Uu=!!Bt&&n.target instanceof Node&&Bt.contains(n.target),Wu())}var Uu=!1;function Wu(){if(rn){var n=ne.getBoundingClientRect(),l=n.left,f=n.top,g=n.left+n.width,S=n.top+n.height;if(Ne&&Ne.box){var I=n.left+n.width/2,z=n.top+n.height/2;l=I-Ne.box[0],g=I+Ne.box[0],f=z-Ne.box[1],S=z+Ne.box[1]}var H=Ja(rn[0],rn[1],l,f,g,S),G,$;Ne?(G=1-Ne.pull*Ro(H,Wr),$=0):Uu?(G=1,$=0):(G=H>0?1-zr*Ro(H,Wr):uu,$=H>0?0:1),!($===0&&qt===0&&G===1&&gt===1)&&(Dn=[rn[0]-n.left,rn[1]-n.top],gt=G,qt=$,ue())}}function zu(){O||(Lt=!1,qt=0,gt=1,ue())}ne.addEventListener("pointerdown",Lu),ne.addEventListener("pointermove",Mu),ne.addEventListener("pointerup",ur),ne.addEventListener("pointercancel",ur),ne.addEventListener("pointerleave",Nu),Hn&&ne.addEventListener("wheel",ar,{passive:!1}),window.addEventListener("pointermove",Ou,{passive:!0}),document.documentElement.addEventListener("mouseleave",zu);var Xu=Oo(),Nt={nodes:qe,links:Qe,hoveredId:null,options:pn,palette:it,bounds:{width:J,height:ee,padding:4},labelOpacity:0,hoverAmount:0,plainLabels:se==="scroll"};function gl(){if(se==="scroll"||tr.size===0||!Gt()||!(N.k>0)){re.focusBounds(null);return}var n=Qa(Fe,fu);re.focusBounds([(n[0]-N.x)/N.k,(n[1]-N.y)/N.k,(n[2]-N.x)/N.k,(n[3]-N.y)/N.k],tr)}var Hu=Math.max(0,y(U.revealFade,600)),ir=!1,Ft=[],st=new Set,Ot=null,lr=[],bt=[],Cn=null,ao=0,je=null,Ne=null,rn=null;function Yu(n,l){return typeof n=="string"?n:typeof n=="function"?n(l):n&&typeof n=="object"?n[l]:null}function xt(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function ju(){for(var n=0,l=0,f=0,g=0;g<_e.length;g++)xt(_e[g])&&(n+=_e[g].x,l+=_e[g].y,f++);return f>0?[n/f,l/f]:null}function Dl(n,l,f,g,S){if(n.vx=0,n.vy=0,!xt(n)){if(g){var I=Pt(J/2,ee/2);if(isFinite(I[0])&&isFinite(I[1])){var z=Math.random()*2*Math.PI,H=1/Math.max(N.k,1e-9);n.x=I[0]+Math.cos(z)*H,n.y=I[1]+Math.sin(z)*H;return}}var G=l!=null&&at(l)?Ie.get(l):null;if(!xt(G)){G=null;for(var $=0;$<le.links.length&&!G;$++){var he=le.links[$],oe=he.source===n?he.target:he.target===n?he.source:null;oe&&at(oe.id)&&xt(oe)&&(G=oe)}}var K,we,Ae,be;if(G)we=G.x,Ae=G.y,K=S&&Math.hypot(we-S[0],Ae-S[1])>=1?Math.atan2(Ae-S[1],we-S[0]):Math.random()*2*Math.PI,K+=(Math.random()-.5)*(Math.PI/1.5),be=G.radius+n.radius+4;else{var xe=Zt();we=S?S[0]:0,Ae=S?S[1]:0,K=Math.random()*2*Math.PI,be=isFinite(xe.minX)?Math.hypot(xe.maxX-xe.minX,xe.maxY-xe.minY)/2+Math.max(Rt,30):Math.random()*10}if(n.x=we+Math.cos(K)*be,n.y=Ae+Math.sin(K)*be,f&&G){var Te=Math.max(.6*Rt,3*(G.radius+n.radius))/1.5;n.vx=Math.cos(K)*Te,n.vy=Math.sin(K)*Te}}}function Vu(n){var l=re.alpha();re.stop(),pu(),Nt.nodes=qe,Nt.links=$u(),gu(),re.alpha(Math.max(l,n)),Jt=Wo(qe,Qe,Le),An(),ue()}function _l(){if(Ft.length!==0){var n=Ft;if(Ft=[],Pe===null){for(var l=0;l<n.length;l++)n[l].resolve();return}for(var f=ju(),g=0,S=0;S<n.length;S++){var I=n[S],z=I.ids,H={nodes:[],whenSeen:I.whenSeen,pending:I.whenSeen,resolve:I.resolve};if(bt.push(H),I.whenSeen){lr.push({request:I,wait:H});continue}for(var G=0;G<z.length;G++){var $=z[G],he=Ie.get($);if(!(!he||Pe.has($))){var oe=!!I.pop;Dl(he,Yu(I.from,$),oe,!!I.centre,f),Pe.add($),cr.add($),tr.add($);var K=pt.get($);K.revealMs=Math.max(0,y(I.fade,Hu)),K.revealPop=oe,K.highlight=0,K.reveal=K.revealMs>0?0:1,K.reveal<1&&(ir=!0),H.nodes.push(K),g++}}}!Ot&&lr.length>0&&Ku(),g!==0&&Vu(.3)}}function $u(){return st.size===0?Qe:Qe.filter(function(n){return!st.has(n.source)&&!st.has(n.target)})}function Ku(){var n=lr.shift(),l=new Map,f=[];function g(In){var ft={};for(var na in In)ft[na]=In[na];return delete ft.index,ft.vx=0,ft.vy=0,ft.fx=null,ft.fy=null,l.set(In.id,ft),f.push(ft),ft}for(var S=[],I=0;I<_e.length;I++){var z=_e[I];if(xt(z)){var H=g(z);H.fx=z.x,H.fy=z.y,S.push([z,z.x,z.y])}}for(var G=[],$=n.request,he=0;he<$.ids.length;he++){var oe=$.ids[he];!Ie.has(oe)||Pe.has(oe)||l.has(oe)||(g(Ie.get(oe)),G.push(oe))}for(var K=new Map,we=0;we<le.links.length;we++){var Ae=le.links[we],be=Ae.source.id,xe=Ae.target.id;!l.has(be)||!l.has(xe)||(K.has(be)||K.set(be,[]),K.has(xe)||K.set(xe,[]),K.get(be).push(xe),K.get(xe).push(be))}for(var Te=ju(),ct=Zt(),un=new Set(S.map(function(In){return In[0].id})),Ve=0;Ve<G.length;Ve++){for(var $e=l.get(G[Ve]),Tn=Yu($.from,$e.id),Oe=un.has(Tn)?l.get(Tn):null,Rn=K.get($e.id)||[],Wt=0;Wt<Rn.length&&!Oe;Wt++)un.has(Rn[Wt])&&(Oe=l.get(Rn[Wt]));var nt;if(Oe){nt=Te&&Math.hypot(Oe.x-Te[0],Oe.y-Te[1])>=1?Math.atan2(Oe.y-Te[1],Oe.x-Te[0]):Math.random()*2*Math.PI,nt+=(Math.random()-.5)*(Math.PI/1.5);var Bn=Oe.radius+$e.radius+4;$e.x=Oe.x+Math.cos(nt)*Bn,$e.y=Oe.y+Math.sin(nt)*Bn}else{nt=Math.random()*2*Math.PI;var Ln=isFinite(ct.minX)?Math.hypot(ct.maxX-ct.minX,ct.maxY-ct.minY)/2+Math.max(Rt,30):Math.random()*10;$e.x=(Te?Te[0]:0)+Math.cos(nt)*Ln,$e.y=(Te?Te[1]:0)+Math.sin(nt)*Ln}un.add($e.id)}for(var zt=[],an=0;an<le.links.length;an++){var Mn=le.links[an],mr=l.get(Mn.source.id),kn=l.get(Mn.target.id);mr&&kn&&zt.push({source:mr,target:kn})}var fo=Ao(b,{nodes:f,links:zt,linkKeys:le.linkKeys},jn);fo.stop(),fo.alpha(1),Ot={sim:fo,copyById:l,fresh:G,shown:S,job:n}}function Fl(){if(Ot){var n=Ot.sim,l=performance.now()+d;do n.tick();while(n.alpha()>=o&&performance.now()<l);n.alpha()<o&&bl()}}function bl(){var n=Ot;Ot=null;for(var l=0,f=0,g=0;g<n.shown.length;g++)l+=n.shown[g][0].x-n.shown[g][1],f+=n.shown[g][0].y-n.shown[g][2];n.shown.length>0&&(l/=n.shown.length,f/=n.shown.length);for(var S=n.job.request,I=n.job.wait,z=0,H=0;H<n.fresh.length;H++){var G=n.fresh[H];if(!Pe.has(G)){var $=Ie.get(G),he=n.copyById.get(G);$.x=he.x+l,$.y=he.y+f,$.vx=0,$.vy=0,Pe.add(G);var oe=pt.get(G);oe.revealMs=Math.max(0,y(S.fade,Hu)),oe.revealPop=!!S.pop,oe.highlight=0,oe.reveal=0,st.add(oe),I.nodes.push(oe),z++}}I.pending=!1,z>0&&(se==="scroll"?!ye&&!Re&&(ye=Fn()):Je||(Je=Fn()),Vu(v)),lr.length>0&&Ku(),ue()}function xl(){var n=!1;st.forEach(function(l){var f=l.screen,g=l.sim.radius*f.scale;f.x+g<0||f.y+g<0||f.x-g>J||f.y-g>ee||(st.delete(l),l.reveal=l.revealMs>0?0:1,l.reveal<1&&(ir=!0),n=!0)}),n&&(Nt.links=$u(),tt=!0)}function yl(){for(var n=[],l=0;l<bt.length;l++){var f=bt[l],g=!f.pending&&f.nodes.every(function(S){return S.reveal>=1||st.has(S)});g?f.resolve():n.push(f)}bt=n}function El(n){if(!ir)return!1;for(var l=!1,f=0;f<qe.length;f++){var g=qe[f];g.reveal>=1||st.has(g)||(g.reveal=jt(g.reveal,1,n/g.revealMs),g.reveal<1&&(l=!0))}return ir=l,!0}var yt=null;function qu(){yt&&yt!==Dt&&yt!==ae&&(yt.fx=null,yt.fy=null),yt=null}function Al(n){var l=!1,f=Cn!==null&&at(Cn)?Ie.get(Cn):null;if(!f||!xt(f)||!Ge||O||!(ao>0)||f===Dt||f===ae){qu();return}yt!==f&&qu(),yt=f;var g=Ge[0],S=Ge[1];je&&(g=J/2+je[0]*Math.tanh((g-J/2)/je[0]),S=ee/2+je[1]*Math.tanh((S-ee/2)/je[1]));var I=Pt(g,S),z=I[0]-f.x,H=I[1]-f.y,G=Math.hypot(z,H);if(isFinite(G)&&G>=.5){var $=G*yr(.04,n),he=ao*n/1e3/Math.max(N.k,1e-9),oe=Math.min(G,$,he);f.x+=z/G*oe,f.y+=H/G*oe,l=!0}if(je){var K=Sr(Fe,f.x*N.k+N.x,f.y*N.k+N.y),we=X(K.x,J/2-je[0],J/2+je[0]),Ae=X(K.y,ee/2-je[1],ee/2+je[1]);if(we!==K.x||Ae!==K.y){var be=Pt(we,Ae);isFinite(be[0])&&isFinite(be[1])&&(f.x=be[0],f.y=be[1],l=!0)}}if(f.fx=f.x,f.fy=f.y,!!l){ue();for(var xe=0;xe<Qe.length;xe++)if(Qe[xe].source.sim===f||Qe[xe].target.sim===f){en(.05);break}}}function Cl(){if(xn.length!==0){var n=xn;xn=[];for(var l=0;l<n.length;l++)try{U.onHover(n[l])}catch(f){console.error("[Graph] Director error:",f)}}}var io={nodes:function(){return le.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return le.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return Ie.has(n)&&at(n)},reveal:function(n,l,f){var g={ids:[].concat(n||[]),from:l,fade:f&&f.fade,pop:!!(f&&f.pop),centre:!!(f&&f.centre),whenSeen:!!(f&&f.whenSeen),resolve:null},S=new Promise(function(I){g.resolve=I});return Ft.push(g),ue(),S},follow:function(n,l,f){Cn=n??null,ao=y(l,120),je=M(f),ue()},lensOutside:function(n){n?Ne={box:M(n.box),pull:X(y(n.pull,zr),0,.9)}:Ne=null,Wu(),ue()},magnify:function(n,l){var f=n==null?Ur:X(y(n,Ur),1,16),g=Math.max(0,y(l,au));Ze={from:lt,to:f,t:0,ms:g},ue()},lensMode:function(){return se},unfocus:function(){yn=!1,et=null,_t(null),ce=[0,0],se==="scroll"&&(Re={at:_n,release:!0}),ue()},focus:function(n){if(n==null){io.unfocus();return}var l=pt.get(n);if(!(!l||!at(n))){if(yn=!0,_t(n),oo(),ce=[0,0],se==="scroll"){var f=l.sim;Re={at:function(){return[f.x,f.y]},hold:!0}}else ne.style.cursor=or(Ge?nn(Ge):null);ue()}},setStableFit:function(n){Fu=!!n,ue()},pinLabel:function(n,l){var f=pt.get(n);f&&(f.labelPin=l===!1?0:typeof l=="number"?X(l,0,1):1,ue())},positions:function(){for(var n={},l=0;l<_e.length;l++)xt(_e[l])&&(n[_e[l].id]=[_e[l].x,_e[l].y]);return n},spacing:function(n){var l=Nn(n);l!==Tt&&(Tt=l,Rt=ru*Tt,jn.linkDistance=Rt,jn.lengthScale=Tt,re.lengthScale(Tt),vu.distance(Rt),en(r),ue())},hovered:function(){return Le},allowZoom:function(n){Hn=Yo&&!!n,Hn?ne.addEventListener("wheel",ar,{passive:!1}):(ne.removeEventListener("wheel",ar),Ce=null)}};function lo(n,l){!Ie.has(n)&&Ie.has(n+"/")&&(n=n+"/");var f=Ie.get(n);!f||!at(n)||(l&&xu(1),io.focus(n),se==="focus"&&(et=f))}function Qu(){lo(hn,!0)}function Zu(){lo(de,!1)}zi&&lo(de,!0);var Et=null,Sn=!1,sr=!1,cr=new Set;function Ju(){return!sr&&re.alpha()<o&&(sr=!0,oo()),sr}function Sl(){if(Ju()){if(cr.size>0&&re.alpha()<o&&(cr.clear(),Sn=!0),!Zn||!(N.k>0)){Et&&(Et=null,re.freeze(null));return}var n=Fn();if(!(Et&&!Sn&&Math.abs(n[0]-Et.x)*N.k<p*J&&Math.abs(n[1]-Et.y)*N.k<p*ee&&Math.abs(N.k/Et.k-1)<p)){Sn=!1;for(var l=h*J/2/N.k,f=h*ee/2/N.k,g=new Set,S=0;S<_e.length;S++){var I=_e[S];I===ae||I.id===Cn||Jt.has(I.id)||cr.has(I.id)||(Math.abs(I.x-n[0])>l||Math.abs(I.y-n[1])>f)&&g.add(I.id)}Et={x:n[0],y:n[1],k:N.k},re.freeze(g)}}}var wn=!1,so=!1,on=performance.now(),fr=!0;function Ut(){!so||wn||(so=!1,on=performance.now()-m,requestAnimationFrame(co))}function ue(){tt=!0,Ut()}function ea(){ou(),$n.forEach(Hr),ue()}document.addEventListener("themechange",ea);var dr=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){fr=n[n.length-1].isIntersecting,fr&&Ut()}):null;dr&&dr.observe(ne);function wl(){try{return Ye.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),ta(),R(k,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function co(n){if(!wn){var l=X((n||performance.now())-on,0,50);on=n||performance.now(),Cl();var f=cl(l);if(f&&(tt=!0),_l(),El(l)&&(tt=!0),Al(l),Sl(),ae&&O){var g=Pt(O.last[0],O.last[1]),S=Math.hypot(g[0]-ae.x,g[1]-ae.y);S>i/Math.max(N.k,1e-9)&&(uo(),en(.3)),ae.fx=ae.x=g[0],ae.fy=ae.y=g[1],En=[g[0],g[1]],re.focusCentre(En),tt=!0}var I=!1;gl();var z=Su(1,on);if(Gt()||ae){var H=Su(0,on),G=ae?H:z;re.settle(H,G);var $=a/Math.max(N.k,1e-9);I=H===0&&G===0&&!re.focusOutOfBounds($)}else re.settle(1,z),z===0&&(I=!0,re.alpha(0));if(!I&&re.alpha()>=re.alphaMin()&&(re.tick(),ml(on),tt=!0),Fl(),Ju(),qn&&(qn=!1,nl(),tt=!0),(tt||to)&&fr&&wl()){tt=!1,bi(qe,N,Fe,Ji),st.size>0&&xl(),bt.length>0&&yl();var he=l/Qi,oe=Le!==null?1:0;er=jt(er,oe,he),to=xi(qe,Qe,he)||er!==oe,Nt.hoveredId=Le,Nt.hoverAmount=Me(0,1,er),Nt.labelOpacity=Me(0,1,Vn),Ai(Nt,Xu),Ye.render(Xu)}if(!wn){var K=fr&&(tt||to)||f||Ft.length>0||Ot!==null||xn.length>0||qn||!I&&re.alpha()>=re.alphaMin();K?requestAnimationFrame(co):so=!0}}}if(typeof U.attach=="function")try{U.attach(io)}catch(n){console.error("[Graph] Director error:",n)}function ta(){wn=!0,re.stop();for(var n=0;n<bt.length;n++)bt[n].resolve();for(var l=0;l<Ft.length;l++)Ft[l].resolve();bt=[],Ft=[],ne.removeEventListener("pointerdown",Lu),ne.removeEventListener("pointermove",Mu),ne.removeEventListener("pointerup",ur),ne.removeEventListener("pointercancel",ur),ne.removeEventListener("pointerleave",Nu),ne.removeEventListener("wheel",ar),Nr&&Nr.removeEventListener("click",Qu),Or&&Or.removeEventListener("click",Zu),window.removeEventListener("pointermove",Ou),document.documentElement.removeEventListener("mouseleave",zu),document.removeEventListener("themechange",ea),dr&&dr.disconnect(),Ye.destroy()}return co(),ta}var Se=[],Q=[],pe=0,Ue=0;function Xe(){for(var k=0;k<Se.length;k++)Se[k]();Se=[]}function rt(){Ue++;for(var k=0;k<Q.length;k++)Q[k]();Q=[]}var He=[],ve=[],Un=null,Wn=null,zn=null;function Gi(k,Z){for(var Y=k.composedPath?k.composedPath():[k.target],U=0;U<Y.length;U++)if(Y[U].matches&&Y[U].matches(Z))return!0;return!1}function Tr(){rt();for(var k=0;k<He.length;k++){He[k].classList.remove("active");var Z=He[k].closest(".sidebar");Z&&(Z.style.zIndex="")}}function dn(){for(var k=0;k<He.length;k++)if(He[k].classList.contains("active"))return!0;return!1}function Rr(){rt();for(var k=Ue,Z=A(),Y=0;Y<He.length;Y++){var U=He[Y];U.classList.add("active");var ke=U.closest(".sidebar");ke&&(ke.style.zIndex="1");var de=U.querySelector(".global-graph-container");de&&(function(Br){q(Br,Z,void 0).then(function(ot){k!==Ue?ot():Q.push(ot)}).catch(function(ot){console.error("[Graph] Global render error:",ot)})})(de)}}function zo(){dn()?Tr():Rr()}function Xo(){Xe();var k=++pe,Z=A();ht(Ke(Z));for(var Y=document.querySelectorAll(".graph-container"),U=0;U<Y.length;U++)(function(ke){q(ke,Z,k).then(function(de){k===pe&&Se.push(de)}).catch(function(de){console.error("[Graph] Local render error:",de)})})(Y[U])}function Xn(k){var Z=k.detail?k.detail.url:A();if(ht(Ke(Z)),Xo(),He=Array.from(document.querySelectorAll(".global-graph-outer")),zn)for(var Y=0;Y<ve.length;Y++)ve[Y].removeEventListener("click",zn);ve=Array.from(document.querySelectorAll(".global-graph-icon")),zn=function(){zo()};for(var Y=0;Y<ve.length;Y++)ve[Y].addEventListener("click",zn);Un&&document.removeEventListener("click",Un),Un=function(U){dn()&&!Gi(U,".global-graph-container, .global-graph-icon")&&Tr()},document.addEventListener("click",Un),Wn&&document.removeEventListener("keydown",Wn),Wn=function(U){if(U.key==="Escape"){dn()&&Tr();return}U.key==="g"&&(U.ctrlKey||U.metaKey)&&!U.shiftKey&&(U.preventDefault(),zo())},document.addEventListener("keydown",Wn),dn()&&Rr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){Xn({detail:{url:A()}})}):Xn({detail:{url:A()}}),document.addEventListener("prenav",function(){Xe(),rt()}),document.addEventListener("nav",Xn),document.addEventListener("render",Xn),window.quartzGraph={version:1,recolours:!0,render:function(k,Z,Y){return q(k,Z,void 0,Y||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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