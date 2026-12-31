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
var graph_default = ".graph-controls > button, .graph > .graph-outer > .global-graph-icon {\n  cursor: pointer;\n  background: none;\n  border: none;\n  color: var(--dark);\n  width: 24px;\n  height: 24px;\n  padding: 0.2rem;\n  margin: 0.3rem;\n  border-radius: 4px;\n  transition: background-color 0.5s ease;\n}\n.graph-controls > button > svg, .graph > .graph-outer > .global-graph-icon > svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n  opacity: 0.5;\n}\n.graph-controls > button:hover, .graph > .graph-outer > .global-graph-icon:hover {\n  background-color: color-mix(in srgb, var(--lightgray) 50%, transparent);\n}\n.graph-controls > button:disabled, .graph > .graph-outer > .global-graph-icon:disabled {\n  cursor: default;\n  opacity: 0.4;\n}\n.graph-controls > button:disabled:hover, .graph > .graph-outer > .global-graph-icon:disabled:hover {\n  background-color: transparent;\n}\n.graph-controls > button[data-tooltip]::after, .graph > .graph-outer > [data-tooltip].global-graph-icon::after {\n  content: attr(data-tooltip);\n  position: absolute;\n  top: calc(100% + 4px);\n  right: 0;\n  z-index: 1;\n  padding: 0.15rem 0.45rem;\n  border-radius: 4px;\n  background-color: var(--dark);\n  color: var(--light);\n  font-family: var(--bodyFont);\n  font-size: 0.75rem;\n  line-height: 1.4;\n  white-space: nowrap;\n  pointer-events: none;\n  opacity: 0;\n  transition: opacity 0.15s ease;\n}\n@media (hover: hover) {\n  .graph-controls > button[data-tooltip]:hover::after, .graph > .graph-outer > [data-tooltip].global-graph-icon:hover::after {\n    opacity: 1;\n    transition-delay: 0.4s;\n  }\n}\n.graph-controls > button[data-tooltip]:focus-visible::after, .graph > .graph-outer > [data-tooltip].global-graph-icon:focus-visible::after {\n  opacity: 1;\n}\n\n.page > #quartz-body .sidebar.right > .graph {\n  max-height: none;\n}\n\n.graph > h3 {\n  font-size: 1rem;\n  margin: 0;\n}\n.graph > .graph-outer {\n  border-radius: 5px;\n  border: 1px solid var(--lightgray);\n  box-sizing: border-box;\n  width: min(100%, 24rem);\n  aspect-ratio: 1;\n  margin: 0.5em 0;\n  position: relative;\n  overflow: hidden;\n}\n.graph > .graph-outer[style*=height]:not([style*=width]) {\n  width: 100%;\n}\n.graph > .graph-outer > .global-graph-icon {\n  position: absolute;\n  top: 0;\n  right: 0;\n}\n.graph > .graph-outer .graph-controls {\n  right: calc(24px + 0.3rem);\n}\n.graph > .global-graph-outer {\n  position: fixed;\n  z-index: 9999;\n  left: 0;\n  top: 0;\n  width: 100vw;\n  height: 100%;\n  backdrop-filter: blur(4px);\n  display: none;\n  overflow: hidden;\n}\n.graph > .global-graph-outer.active {\n  display: inline-block;\n}\n.graph > .global-graph-outer > .global-graph-container {\n  border: 1px solid var(--lightgray);\n  background-color: var(--light);\n  border-radius: 5px;\n  box-sizing: border-box;\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  width: min(80vw, 80vh);\n  height: min(80vw, 80vh);\n  max-width: 100vw;\n  max-height: 100vh;\n}\n@media all and (max-width: 800px) {\n  .graph > .global-graph-outer > .global-graph-container {\n    width: min(90vw, 80vh);\n    height: min(90vw, 80vh);\n  }\n}\n\n.graph-container {\n  width: 100%;\n  height: 100%;\n  position: relative;\n}\n\n.graph-controls {\n  position: absolute;\n  top: 0;\n  right: 0;\n  display: flex;\n}\n.graph-controls > button {\n  position: relative;\n}\n\n.graph-tags-toggle .graph-tags-toggle-slash {\n  display: none;\n}\n.graph-tags-toggle[aria-pressed=true] .graph-tags-toggle-slash {\n  display: inline;\n}";

// src/components/scripts/graph.inline.ts
var graph_inline_default = 'var Yl=Object.defineProperty;var jl=(e,t,r)=>t in e?Yl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var br=(e,t,r)=>jl(e,typeof t!="symbol"?t+"":t,r);var ac=Object.hasOwnProperty;var bu,de,xu,Vl,St,gu,yu,Eu,xo,yr,Wn,Au,Co,Eo,Ao,$l,Cu={},Ar=[],Kl=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Sr=Array.isArray;function ht(e,t){for(var r in t)e[r]=t[r];return e}function So(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function yo(e,t,r,a,u){var l={type:e,props:t,key:r,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:u??++xu,__i:-1,__u:0};return u==null&&de.vnode!=null&&de.vnode(l),l}function cn(e){return e.children}function Er(e,t){this.props=e,this.context=t}function sn(e,t){if(t==null)return e.__?sn(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?sn(e):null}function ql(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,a=[],u=[],l=ht({},t);l.__v=t.__v+1,de.vnode&&de.vnode(l),Ru(e.__P,l,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,a,r??sn(t),!!(32&t.__u),u),l.__v=t.__v,l.__.__k[l.__i]=l,Jl(a,l,u),t.__e=t.__=null,l.__e!=r&&Su(l)}}function Su(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Su(e)}function Du(e){(!e.__d&&(e.__d=!0)&&St.push(e)&&!Cr.__r++||gu!=de.debounceRendering)&&((gu=de.debounceRendering)||yu)(Cr)}function Cr(){try{for(var e,t=1;St.length;)St.length>t&&St.sort(Eu),e=St.shift(),t=St.length,ql(e)}finally{St.length=Cr.__r=0}}function wu(e,t,r,a,u,l,s,f,m,h,p){var o,d,D,b,T,y,R,E=a&&a.__k||Ar,F=t.length;for(m=Ql(r,t,E,m,F),o=0;o<F;o++)(D=r.__k[o])!=null&&(d=D.__i!=-1&&E[D.__i]||Cu,D.__i=o,y=Ru(e,D,d,u,l,s,f,m,h,p),b=D.__e,D.ref&&d.ref!=D.ref&&(d.ref&&wo(d.ref,null,D),p.push(D.ref,D.__c||b,D)),T==null&&b!=null&&(T=b),(R=!!(4&D.__u))||d.__k===D.__k?(m=Tu(D,m,e,R),R&&d.__e&&(d.__e=null)):typeof D.type=="function"&&y!==void 0?m=y:b&&(m=b.nextSibling),D.__u&=-7);return r.__e=T,m}function Ql(e,t,r,a,u){var l,s,f,m,h,p=r.length,o=p,d=0;for(e.__k=new Array(u),l=0;l<u;l++)(s=t[l])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[l]=yo(null,s,null,null,null):Sr(s)?s=e.__k[l]=yo(cn,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[l]=yo(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[l]=s,m=l+d,s.__=e,s.__b=e.__b+1,f=null,(h=s.__i=Zl(s,r,m,o))!=-1&&(o--,(f=r[h])&&(f.__u|=2)),f==null||f.__v==null?(h==-1&&(u>p?d--:u<p&&d++),typeof s.type!="function"&&(s.__u|=4)):h!=m&&(h==m-1?d--:h==m+1?d++:(h>m?d--:d++,s.__u|=4))):e.__k[l]=null;if(o)for(l=0;l<p;l++)(f=r[l])!=null&&(2&f.__u)==0&&(f.__e==a&&(a=sn(f)),Mu(f,f));return a}function Tu(e,t,r,a){var u,l;if(typeof e.type=="function"){for(u=e.__k,l=0;u&&l<u.length;l++)u[l]&&(u[l].__=e,t=Tu(u[l],t,r,a));return t}e.__e!=t&&(a&&(t&&e.type&&!t.parentNode&&(t=sn(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Zl(e,t,r,a){var u,l,s,f=e.key,m=e.type,h=t[r],p=h!=null&&(2&h.__u)==0;if(h===null&&f==null||p&&f==h.key&&m==h.type)return r;if(a>(p?1:0)){for(u=r-1,l=r+1;u>=0||l<t.length;)if((h=t[s=u>=0?u--:l++])!=null&&(2&h.__u)==0&&f==h.key&&m==h.type)return s}return-1}function _u(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Kl.test(t)?r:r+"px"}function xr(e,t,r,a,u){var l,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof a=="string"&&(e.style.cssText=a=""),a)for(t in a)r&&t in r||_u(e.style,t,"");if(r)for(t in r)a&&r[t]==a[t]||_u(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")l=t!=(t=t.replace(Au,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+l]=r,r?a?r[Wn]=a[Wn]:(r[Wn]=Co,e.addEventListener(t,l?Ao:Eo,l)):e.removeEventListener(t,l?Ao:Eo,l);else{if(u=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Fu(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[yr]==null)t[yr]=Co++;else if(t[yr]<r[Wn])return;return r(de.event?de.event(t):t)}}}function Ru(e,t,r,a,u,l,s,f,m,h){var p,o,d,D,b,T,y,R,E,F,L,A,k,v,S,_,w=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(m=!!(32&r.__u),l=[f=t.__e=r.__e]),(p=de.__b)&&p(t);e:if(typeof w=="function"){o=s.length;try{if(E=t.props,F=w.prototype&&w.prototype.render,L=(p=w.contextType)&&a[p.__c],A=p?L?L.props.value:p.__:a,r.__c?R=(d=t.__c=r.__c).__=d.__E:(F?t.__c=d=new w(E,A):(t.__c=d=new Er(E,A),d.constructor=w,d.render=ts),L&&L.sub(d),d.state||(d.state={}),d.__n=a,D=d.__d=!0,d.__h=[],d._sb=[]),F&&d.__s==null&&(d.__s=d.state),F&&w.getDerivedStateFromProps!=null&&(d.__s==d.state&&(d.__s=ht({},d.__s)),ht(d.__s,w.getDerivedStateFromProps(E,d.__s))),b=d.props,T=d.state,d.__v=t,D)F&&w.getDerivedStateFromProps==null&&d.componentWillMount!=null&&d.componentWillMount(),F&&d.componentDidMount!=null&&d.__h.push(d.componentDidMount);else{if(F&&w.getDerivedStateFromProps==null&&E!==b&&d.componentWillReceiveProps!=null&&d.componentWillReceiveProps(E,A),t.__v==r.__v||!d.__e&&d.shouldComponentUpdate!=null&&d.shouldComponentUpdate(E,d.__s,A)===!1){t.__v!=r.__v&&(d.props=E,d.state=d.__s,d.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(B){B&&(B.__=t)}),Ar.push.apply(d.__h,d._sb),d._sb=[],d.__h.length&&s.push(d);break e}d.componentWillUpdate!=null&&d.componentWillUpdate(E,d.__s,A),F&&d.componentDidUpdate!=null&&d.__h.push(function(){d.componentDidUpdate(b,T,y)})}if(d.context=A,d.props=E,d.__P=e,d.__e=!1,k=de.__r,v=0,F)d.state=d.__s,d.__d=!1,k&&k(t),p=d.render(d.props,d.state,d.context),Ar.push.apply(d.__h,d._sb),d._sb=[];else do d.__d=!1,k&&k(t),p=d.render(d.props,d.state,d.context),d.state=d.__s;while(d.__d&&++v<25);d.state=d.__s,d.getChildContext!=null&&(a=ht(ht({},a),d.getChildContext())),F&&!D&&d.getSnapshotBeforeUpdate!=null&&(y=d.getSnapshotBeforeUpdate(b,T)),S=p!=null&&p.type===cn&&p.key==null?Lu(p.props.children):p,f=wu(e,Sr(S)?S:[S],t,r,a,u,l,s,f,m,h),d.base=t.__e,t.__u&=-161,d.__h.length&&s.push(d),R&&(d.__E=d.__=null)}catch(B){if(s.length=o,t.__v=null,m||l!=null){if(B.then){for(t.__u|=m?160:128;f&&f.nodeType==8&&f.nextSibling;)f=f.nextSibling;l!=null&&(l[l.indexOf(f)]=null),t.__e=f}else if(l!=null)for(_=l.length;_--;)So(l[_])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),B.then||Bu(t),de.__e(B,t,r)}}else l==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):f=t.__e=es(r.__e,t,r,a,u,l,s,m,h);return(p=de.diffed)&&p(t),128&t.__u?void 0:f}function Bu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Bu))}function Jl(e,t,r){for(var a=0;a<r.length;a++)wo(r[a],r[++a],r[++a]);de.__c&&de.__c(t,e),e.some(function(u){try{e=u.__h,u.__h=[],e.some(function(l){l.call(u)})}catch(l){de.__e(l,u.__v)}})}function Lu(e){return typeof e!="object"||e==null||e.__b>0?e:Sr(e)?e.map(Lu):e.constructor!==void 0?null:ht({},e)}function es(e,t,r,a,u,l,s,f,m){var h,p,o,d,D,b,T,y=r.props||Cu,R=t.props,E=t.type;if(E=="svg"?u="http://www.w3.org/2000/svg":E=="math"?u="http://www.w3.org/1998/Math/MathML":u||(u="http://www.w3.org/1999/xhtml"),l!=null){for(h=0;h<l.length;h++)if((D=l[h])&&"setAttribute"in D==!!E&&(E?D.localName==E:D.nodeType==3)){e=D,l[h]=null;break}}if(e==null){if(E==null)return document.createTextNode(R);e=document.createElementNS(u,E,R.is&&R),f&&(de.__m&&de.__m(t,l),f=!1),l=null}if(E==null)y===R||f&&e.data==R||(e.data=R);else{if(l=E=="textarea"&&R.defaultValue!=null?null:l&&bu.call(e.childNodes),!f&&l!=null)for(y={},h=0;h<e.attributes.length;h++)y[(D=e.attributes[h]).name]=D.value;for(h in y)D=y[h],h=="dangerouslySetInnerHTML"?o=D:h=="children"||h in R||h=="value"&&"defaultValue"in R||h=="checked"&&"defaultChecked"in R||xr(e,h,null,D,u);for(h in R)D=R[h],h=="children"?d=D:h=="dangerouslySetInnerHTML"?p=D:h=="value"?b=D:h=="checked"?T=D:f&&typeof D!="function"||y[h]===D||xr(e,h,D,y[h],u);if(p)f||o&&(p.__html==o.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(o&&(e.innerHTML=""),wu(t.type=="template"?e.content:e,Sr(d)?d:[d],t,r,a,E=="foreignObject"?"http://www.w3.org/1999/xhtml":u,l,s,l?l[0]:r.__k&&sn(r,0),f,m),l!=null)for(h=l.length;h--;)So(l[h]);f&&E!="textarea"||(h="value",E=="progress"&&b==null?e.removeAttribute("value"):b!=null&&(b!==e[h]||E=="progress"&&!b||E=="option"&&b!=y[h])&&xr(e,h,b,y[h],u),h="checked",T!=null&&T!=e[h]&&xr(e,h,T,y[h],u))}return e}function wo(e,t,r){try{if(typeof e=="function"){var a=typeof e.__u=="function";a&&e.__u(),a&&t==null||(e.__u=e(t))}else e.current=t}catch(u){de.__e(u,r)}}function Mu(e,t,r){var a,u;if(de.unmount&&de.unmount(e),(a=e.ref)&&(a.current&&a.current!=e.__e||wo(a,null,t)),(a=e.__c)!=null){if(a.componentWillUnmount)try{a.componentWillUnmount()}catch(l){de.__e(l,t)}a.base=a.__P=a.__n=null}if(a=e.__k)for(u=0;u<a.length;u++)a[u]&&Mu(a[u],t,r||typeof e.type!="function");r||So(e.__e),e.__c=e.__=e.__e=void 0}function ts(e,t,r){return this.constructor(e,r)}bu=Ar.slice,de={__e:function(e,t,r,a){for(var u,l,s;t=t.__;)if((u=t.__c)&&!u.__)try{if((l=u.constructor)&&l.getDerivedStateFromError!=null&&(u.setState(l.getDerivedStateFromError(e)),s=u.__d),u.componentDidCatch!=null&&(u.componentDidCatch(e,a||{}),s=u.__d),s)return u.__E=u}catch(f){e=f}throw e}},xu=0,Vl=function(e){return e!=null&&e.constructor===void 0},Er.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ht({},this.state),typeof e=="function"&&(e=e(ht({},r),this.props)),e&&ht(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Du(this))},Er.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Du(this))},Er.prototype.render=cn,St=[],yu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Eu=function(e,t){return e.__v.__b-t.__v.__b},Cr.__r=0,xo=Math.random().toString(8),yr="__d"+xo,Wn="__a"+xo,Au=/(PointerCapture)$|Capture$/i,Co=0,Eo=Fu(!1),Ao=Fu(!0),$l=0;function qe(e){let t=as(os(e,"index"),!0);return t.length===0?"/":t}function ku(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function To(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function wr(e,t){let r=t??To(),a=e.startsWith("/")?e:"/"+e;return r+a}function rs(e,t){return e===t||e.endsWith("/"+t)}function os(e,t){return rs(e,t)&&(e=e.slice(0,-t.length)),e}function as(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Iu(e){let t=e.split("/"),r=[];for(let a=0;a<t.length;a++)r.push(t.slice(0,a+1).join("/"));return r}function Pu(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Gu(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let a=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(a){let u=a[1]??"";return u.length===3&&(u=u.replace(/./g,"$&$&")),[parseInt(u.slice(0,2),16)/255,parseInt(u.slice(2,4),16)/255,parseInt(u.slice(4,6),16)/255]}return t}function Tr(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Xt(e,t,r,a,u){e[t]=r[0]+(a[0]-r[0])*u,e[t+1]=r[1]+(a[1]-r[1])*u,e[t+2]=r[2]+(a[2]-r[2])*u}function Ro(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function X(e,t,r){return Math.min(r,Math.max(t,e))}function ie(e,t,r){return e+(t-e)*r}function Ie(e,t,r){let a=X((r-e)/(t-e),0,1);return a*a*(3-2*a)}function Rr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function us(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Hu=8;function is(e,t,r,a=Hu){let u=t,l=r,s=-1,f=-1;for(let m=0;m<r;m++){let h=m*t*4;for(let p=0;p<t;p++)e[h+p*4+3]<=a||(p<u&&(u=p),p>s&&(s=p),m<l&&(l=m),f=m)}return s<0?null:{x:u,y:l,width:s-u+1,height:f-l+1}}var ls=4096*4096;function Yu(e,t,r=1){let a=X(2*e*Math.max(t,1),32,256),u=Math.pow(2,Math.ceil(Math.log2(a)));for(;u>32&&r*u*u>ls;)u/=2;return u}function ss(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Nu(e,t,r){let a=document.createElement("canvas");a.width=e,a.height=t;let u=a.getContext("2d",r);return u?(u.imageSmoothingEnabled=!0,u.imageSmoothingQuality="high",[a,u]):null}var cs={disc:.9,diamond:1},fs=.98;function ds(e,t,r,a,u=Hu){let l=is(e,t,r,u);if(!l)return null;let s=l.x+l.width/2,f=l.y+l.height/2,m=0,h=0;for(let p=l.y;p<l.y+l.height;p++){let o=p*t*4,d=Math.abs(p+.5-f)+.5;for(let D=l.x;D<l.x+l.width;D++){if(e[o+D*4+3]<=u)continue;h++;let b=Math.abs(D+.5-s)+.5,T=a==="diamond"?b+d:Math.hypot(b,d);T>m&&(m=T)}}return{bounds:l,cover:h/(l.width*l.height),reach:m}}function ms(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*cs[e.shape]}var Br=128;function ju(e,t,r){let a=ss(e),u=a?a[0]/a[1]:1,l=u>=1?Br:Math.max(1,Math.round(Br*u)),s=u>=1?Math.max(1,Math.round(Br/u)):Br,f={x:0,y:0,width:l,height:s},m=Nu(l,s,{willReadFrequently:!0}),h=Nu(t,t);if(!m||!h)return null;try{m[1].drawImage(e,0,0,l,s)}catch{return null}let p=null;try{p=ds(m[1].getImageData(0,0,l,s).data,l,s,r.shape)}catch{}let o,d,D;if(p&&p.cover<fs&&p.reach>0)o=t/2*ms(r)/p.reach,d=p.bounds.x+p.bounds.width/2,D=p.bounds.y+p.bounds.height/2;else{let b=us(p?p.bounds:f);o=t/b.width,d=b.x+b.width/2,D=b.y+b.height/2}try{h[1].drawImage(e,t/2-d*o,t/2-D*o,l*o,s*o)}catch{return null}return h[0]}var hs={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Ou(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=hs[t[2].toLowerCase()],a=r===void 0?Number.NaN:parseFloat(t[1])*r;return a>0&&Number.isFinite(a)?a:null}var Uu=512;function Wu(e){return String(Math.round(e*1e3)/1e3)}function ps(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,d=>" ".repeat(d.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let a=r.index,u=a+r[0].length,l=e.slice(a,u),s=new Map;for(let d of l.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(d[1].toLowerCase(),d[2]??d[3]??"");let f=Ou(s.get("width")),m=Ou(s.get("height"));if(f!==null&&m!==null)return e;let h=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),p=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;p!==null?f!==null?m=f/p:m!==null?f=m*p:(f=p>=1?Uu:Uu*p,m=f/p):(f=f??300,m=m??150);let o=l.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Wu(f)}" height="${Wu(m)}"`);return e.slice(0,a)+o+e.slice(u)}function vs(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function gs(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(vs(e,r.type)){let a=ps(await r.text());if(a!==null)return URL.createObjectURL(new Blob([a],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function zu(e,t){return new Promise(r=>{let a=new Image;t&&(a.crossOrigin="anonymous"),a.decoding="async",a.onload=()=>r(a),a.onerror=()=>r(null),a.src=e})}var Xu=new Map;function Vu(e){let t=Xu.get(e);return t||(t=gs(e).then(r=>zu(r,!1),()=>zu(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),Xu.set(e,t)),t}function Ds(e,t,r){let a=e.map((p,o)=>o).sort((p,o)=>(t[o]??0)-(t[p]??0)),u=new Array(e.length).fill(0),l=new Array(e.length).fill(0),s=0,f=0,m=0,h=0;for(let p of a){let o=e[p]??0,d=t[p]??0;s>0&&s+o>r&&(f+=m,s=0,m=0),u[p]=s,l[p]=f,s+=o,m=Math.max(m,d),h=Math.max(h,s)}return{x:u,y:l,width:h,height:f+m}}var _s=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Fs(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function $u(e,t,r){let a=[],u=[],l=0;for(let s of e){let f=u.length>0&&s.spaced?r+s.width:s.width;u.length>0&&l+f>t?(a.push(u),u=[s],l=s.width):(u.push(s),l+=f)}return u.length>0&&a.push(u),a}function bs(e,t,r){if(!(t>0)||r(e)<=t)return[e];let a=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let f=[];if(r(s)<=t)f.push(s);else for(let m of s.match(_s)??[s])r(m)<=t?f.push(m):f.push(...Fs(m));f.forEach((m,h)=>a.push({text:m,width:r(m),spaced:h===0}))}if(a.length===0)return[e];let u=r(" "),l=$u(a,t,u);if(l.length>1){let s=0,f=0;for(let p of a)s+=p.width,f=Math.max(f,p.width);let m=Math.max(f,s/l.length),h=t;for(let p=0;p<20&&h-m>.25;p++){let o=(m+h)/2,d=$u(a,o,u);d.length<=l.length?(l=d,h=o):m=o}}return l.map(s=>s.map((f,m)=>m>0&&f.spaced?" "+f.text:f.text).join(""))}var Lr=4;function Ku(e,t,r,a,u,l=2,s=0){let f=document.createElement("canvas"),m=f.getContext("2d");if(!m)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,l)*Math.max(a,1)),p=null;for(;;){let o=t*h;m.font=`${o}px ${r}`;let d=m.measureText("Mg"),D=d.fontBoundingBoxAscent||o*.8,b=d.fontBoundingBoxDescent||o*.25,T=Math.ceil(D+b),y=Math.min(T,Math.ceil(o*1.2)),R=v=>m.measureText(v).width;p??(p=e.map(v=>bs(v,s*h,R)));let E=p.map(v=>v.map(S=>Math.ceil(R(S)))),F=E.map(v=>Math.max(0,...v)),L=p.map(v=>T+(v.length-1)*y),A=Ds(F.map(v=>v+2*Lr),L.map(v=>v+2*Lr),u);if((A.width>u||A.height>u)&&h>.25){h*=.75;continue}f.width=X(A.width,1,u),f.height=X(A.height,1,u),m.font=`${o}px ${r}`,m.fillStyle="#fff",m.textBaseline="alphabetic";let k=p.map((v,S)=>{let _=(A.x[S]??0)+Lr,w=(A.y[S]??0)+Lr,B=F[S]??0,W=L[S]??0;return v.forEach((x,P)=>{let $=Math.round((B-(E[S]?.[P]??B))/2);m.fillText(x,_+$,w+P*y+D)}),{u0:_/f.width,v0:w/f.height,u1:(_+B)/f.width,v1:(w+W)/f.height,w:B/h,h:W/h}});return{canvas:f,rects:k}}}var zn={arrows:!1,textFadeThreshold:1,labelWidth:10,labelBackground:.6,nodeSize:1,linkThickness:3,imageSize:1,graphStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lensMode:"auto",lensMagnification:3,lensReach:500,lensPull:.4,lensInset:25,lensHideScale:.9,lensSmoothing:70,lensTransition:500,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverFade:250},Bo={centreForce:.52,repelForce:10,linkForce:.5,linkDistance:30,simulationStopTime:1e3,stopAfter:5,stopEnergy:.001},Ec={...zn,linkThickness:5,lensMagnification:4,lensPull:.85,nodeSpacing:60,lensHideScale:.95,lensSmoothing:65,hoverFade:1e3},Ac={...Bo,repelForce:12,linkForce:.65,linkDistance:250},qu={textFadeThreshold:[-3,3],labelWidth:[0,40],labelBackground:[0,1],nodeSize:[.1,5],linkThickness:[.1,10],imageSize:[.5,5],cellSize:[0,60],organicBlend:[.2,4],organicGlow:[0,1],lensMagnification:[1,16],lensReach:[0,1e3],lensPull:[0,.9],lensInset:[0,100],lensHideScale:[0,1],lensSmoothing:[0,95],lensTransition:[0,2e3],scrollSpeed:[.1,10],nodeSpacing:[0,200],lensEdgePan:[0,200],hoverFade:[0,2e3]},Qu={centreForce:[0,1],repelForce:[0,20],linkForce:[0,1],linkDistance:[30,500],simulationStopTime:[0,1e4],stopAfter:[0,60],stopEnergy:[0,100]};function Lo(e){return(Math.pow(.01,1-X(e,0,1))-.01)/(1-.01)}function Zu(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Ju(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function ei(e,t){return X(Math.log2(e)+1-t,0,1)}function ri(e){let{data:t,externalLinks:r,slug:a,depth:u,nodeSize:l}=e,s=e.hideTags===!0,f=e.showTags&&!s,m=_=>s&&_!==a&&_.startsWith("tags/"),h=[],p=new Set,o=new Set,d=new Set([...t.keys()].filter(_=>!m(_)));function D(_,w){let B=_+`\n`+w;_===w||p.has(B)||(p.add(B),h.push({source:_,target:w}))}let b=a==="tags/"||a==="tags",T=!b&&a.startsWith("tags/");t.forEach((_,w)=>{if(d.has(w)){for(let B of _.links??[]){let W=qe(B);d.has(W)&&D(w,W)}for(let B of _.tags??[]){let W=qe("tags/"+B);f&&(o.add(W),D(w,W)),b?D(a,W):T&&Iu(B).some(x=>qe("tags/"+x)===a)&&D(w,a)}}});let y=new Map;for(let _ in r){let w=qe(_);if(d.has(w))for(let B of r[_]??[])!B||typeof B.url!="string"||(y.has(B.url)||y.set(B.url,B.text||B.url),D(w,B.url))}let R=new Map;for(let _ of h)R.set(_.source,(R.get(_.source)??0)+1),R.set(_.target,(R.get(_.target)??0)+1);let E=new Set;if(u>=0){let _=[a],w=new Set([a]);for(let B=0;B<=u&&_.length>0;B++){let W=[];for(let x of _){E.add(x);for(let P of h)P.source===x&&!w.has(P.target)&&(w.add(P.target),W.push(P.target)),P.target===x&&!w.has(P.source)&&(w.add(P.source),W.push(P.source))}_=W}}else if(d.forEach(_=>E.add(_)),o.forEach(_=>E.add(_)),y.forEach((_,w)=>E.add(w)),b||T){E.add(a);for(let _ of h)_.source===a&&E.add(_.target),_.target===a&&E.add(_.source)}let F=e.linkImages??{},L=e.imageSize??1,A=_=>{let w=Object.prototype.hasOwnProperty.call(F,_)?F[_]:void 0;return typeof w=="string"&&w!==""?w:void 0},k=[],v=new Map;E.forEach(_=>{let w=y.has(_),B=!w&&_.startsWith("tags/"),W=w?y.get(_)??_:_==="tags/"?t.get(_)?.title||"Tags":B?"#"+_.substring(5):t.get(_)?.title||_,x=A(_),P=Ju(R.get(_)??0,l),$={id:_,text:W,external:w,tag:B,radius:x?P*L:P};x&&($.image=x),k.push($),v.set(_,$)});let S=[];for(let _ of h){let w=v.get(_.source),B=v.get(_.target);w&&B&&S.push({source:w,target:B})}return{nodes:k,links:S,linkKeys:p}}function xs(e,t){if(t.size===0)return[e];let r=[],a=[];for(let u of e)(t.has(u.id)?r:a).push(u);return[r,a].filter(u=>u.length>0)}function ti(e,t,r){let a=e.map(l=>t.size===0||t.has(l.source.id)===t.has(l.target.id)),u=new Map;return e.forEach((l,s)=>{a[s]&&(u.set(l.source.id,(u.get(l.source.id)??0)+1),u.set(l.target.id,(u.get(l.target.id)??0)+1))}),e.map((l,s)=>a[s]?r/Math.min(u.get(l.source.id)??1,u.get(l.target.id)??1):0)}function ni(e){let t=[],r=null,a=Math.random,u=[];function l(){u=(r??[t]).map(f=>{let m=e();return m.initialize?.(f,a),m})}let s=(f=>{for(let m of u)m(f)});return s.initialize=(f,m)=>{t=f,m&&(a=m),l()},s.setGroups=f=>{r=f,l()},s}function ys(e){let t=[],r=new Set,a=null,u=(l=>{let s=e*l;for(let f of t){let m=a!==null&&r.has(f.id)?a:null;f.vx=(f.vx??0)+((m?m[0]:0)-(f.x??0))*s,f.vy=(f.vy??0)+((m?m[1]:0)-(f.y??0))*s}});return u.initialize=l=>{t=l},u.setFocus=(l,s)=>{r=l,a=l.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},u}function Mo(e,t,r){return e>t?r>0?1-Ie(t,t+r,e):0:1}function Es(){let e=[],t=new Set,r=1,a=1,u=(l=>{if(!(r===1&&a===1))for(let s of e){let f=t.has(s.id)?r:a;s.vx=(s.vx??0)*f,s.vy=(s.vy??0)*f}});return u.initialize=l=>{e=l},u.setFactors=(l,s,f)=>{t=l,r=X(s,0,1),a=X(f,0,1)},u}function As(e,t,r,a){let u=[],l=(s=>{if(t())for(let f of u){let[m,h]=r(f);m!==0&&(f.vx=(f.vx??0)+m*e),h!==0&&(f.vy=(f.vy??0)+h*e)}});return l.initialize=s=>{u=s},l.outside=(s=0)=>{if(!t())return!1;for(let f of u){let[m,h]=r(f);if(a(m,h,s))return!0}return!1},l}function Cs(e=.25){let t=new Set,r=null,a=[0,0],l=As(e,()=>r!==null,s=>{if(a[0]=0,a[1]=0,!r||s.fx!=null||!t.has(s.id))return a;let f=s.x??0,m=s.y??0;return a[0]=X(f,r[0],r[2])-f,a[1]=X(m,r[1],r[3])-m,a},(s,f,m)=>Math.abs(s)>m||Math.abs(f)>m);return l.setBounds=(s,f)=>{t=s,r=s.size>0&&f&&f.every(Number.isFinite)&&f[0]<=f[2]&&f[1]<=f[3]?f:null},l}function Xn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0?e:1}function Ss(){let e=new Set,t=(r=>{e.forEach(a=>{a.vx=0,a.vy=0})});return t.setStill=r=>{e=r},t}function ws(e,t,r){let u=r*r,l=[],s=null,f=Math.random,m=null,h=0,p=()=>(f()-.5)*1e-6;function o(b){let T=0;if(b.length){let y=0,R=0,E=0;for(let F=0;F<4;F++){let L=b[F],A=L?Math.abs(L.value):0;L&&A&&(T+=L.value,y+=A,R+=A*L.x,E+=A*L.y)}b.x=R/y,b.y=E/y}else{let y=b;b.x=b.data.x??0,b.y=b.data.y??0;do T+=t;while(y=y.next)}b.value=T}function d(b,T,y,R){if(!b.value||!m)return!0;let E=b.x-(m.x??0),F=b.y-(m.y??0),L=R-T,A=E*E+F*F;if(L*L/.81<A)return E===0&&(E=p(),A+=E*E),F===0&&(F=p(),A+=F*F),A<u&&(A=Math.sqrt(u*A)),m.vx=(m.vx??0)+E*b.value*h/A,m.vy=(m.vy??0)+F*b.value*h/A,!0;if(b.length)return!1;E===0&&(E=p(),A+=E*E),F===0&&(F=p(),A+=F*F),A<u&&(A=Math.sqrt(u*A));let k=b;do{let v=t*h/A;m.vx=(m.vx??0)+E*v,m.vy=(m.vy??0)+F*v}while(k=k.next);return!1}let D=(b=>{if(s){h=b;for(let T of l)m=T,s.visit(d);m=null}});return D.initialize=(b,T)=>{T&&(f=T)},D.setStrength=(b,T)=>{t=b,u=T*T},D.setNodes=(b,T)=>{l=T.length>0?b:[],s=T.length>0?e.quadtree(T,y=>y.x??0,y=>y.y??0).visitAfter(o):null},D}function ko(e,t,r){let a=ti(t.links,new Set,r.linkStrength),u=Xn(r.lengthScale),l=()=>r.chargeStrength*u*u,s=e.forceLink(t.links).distance(r.linkDistance).strength((L,A)=>a[A]),f=ni(()=>e.forceManyBody().strength(l()).distanceMin(30*u)),m=ys(r.centreStrength),h=new Set,p=ni(()=>e.forceCollide(L=>Math.max(60*u,L.radius)).strength(.5)),o=ws(e,l(),30*u),d=Es(),D=Cs(),b=new Set,T=Ss(),y=new Set,R=new Set,E=e.forceSimulation(t.nodes).force("charge",f).force("stillCharge",o).force("centre",m).force("link",s).force("collide",p).force("settle",d).force("bounds",D).force("hold",T);function F(){let L=new Set;if(R.size>0)for(let S of t.nodes)R.has(S.id)&&!h.has(S.id)&&S.fx==null&&L.add(S);let A=L.size>0?t.nodes.filter(S=>!L.has(S)):t.nodes,k=xs(A,y);f.setGroups(k),p.setGroups(k);let v=y.size>0?A.filter(S=>!y.has(S.id)):A;o.setNodes(v,[...L]),T.setStill(L),a=ti(t.links,y,r.linkStrength),L.size>0&&t.links.forEach((S,_)=>{L.has(S.source)&&L.has(S.target)&&(a[_]=0)}),s.strength((S,_)=>a[_])}return E.isolate=(L,A=!0)=>{h=L,m.setFocus(h,null),d.setFactors(h,1,1);let k=A?L:new Set;R.size===0&&k.size===y.size&&[...k].every(v=>y.has(v))||(y=k,F())},E.freeze=L=>{let A=L??new Set;A.size===0&&R.size===0||(R=A,F())},E.focusCentre=L=>{m.setFocus(h,L)},E.settle=(L,A)=>{d.setFactors(h,L,A)},E.focusBounds=(L,A=b)=>{D.setBounds(A,L)},E.focusOutOfBounds=(L=0)=>D.outside(L),E.lengthScale=L=>{let A=Xn(L);A!==u&&(u=A,o.setStrength(l(),30*u),F())},E}function Po(e){return Math.min(e.margin,e.width/2,e.height/2)}function ui(e,t,r){let a=Po(e);return[X(t,a,e.width-a),X(r,a,e.height-a)]}function ii(e,t,r){let a=Po(e),u=1/0;return t>1e-9?u=Math.min(u,(e.width-a-e.cx)/t):t<-1e-9&&(u=Math.min(u,(e.cx-a)/-t)),r>1e-9?u=Math.min(u,(e.height-a-e.cy)/r):r<-1e-9&&(u=Math.min(u,(e.cy-a)/-r)),Math.max(u,1e-6)}function li(e,t){return Math.max(e==="focus"?.05:1,t)}function si(e){return li(e.mode,e.magnification)}var Io={m:1,a:0};function ci(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Io.m=li(e.mode,t.magnification),Io.a=Math.min(1,t.amount),Io)}function Mr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function oi(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function ai(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let a=(e-1)*t+1;return Math.sqrt(e/(a*a)*(r/t))}function Ts(e,t){return e*t/((e-1)*t+1)}function Rs(e,t,r){let a=(e-1)*t+1;return Math.sqrt(e/(a*a)*(r/t))}function kr(e,t,r,a={x:0,y:0,scale:1}){let u=si(e),l=ci(e),s=t-e.cx,f=r-e.cy,m=Math.hypot(s,f);if(m<1e-9){let b=T=>T<1?1/T:T;return a.x=e.cx,a.y=e.cy,a.scale=l?ie(b(u),b(l.m),l.a):b(u),a}let h=s/m,p=f/m,o=ii(e,h,p),d=m/o,D;if(e.mode==="focus"){if(D=Mr(u,d),a.scale=ai(u,d,D),l){let b=Mr(l.m,d);D=ie(D,b,l.a),a.scale=ie(a.scale,ai(l.m,d,b),l.a)}}else D=Ts(u,d),a.scale=Rs(u,d,D);return a.x=e.cx+h*D*o,a.y=e.cy+p*D*o,a}function Go(e,t,r){let a=si(e),u=t-e.cx,l=r-e.cy,s=Math.hypot(u,l);if(s<1e-9)return[e.cx,e.cy];let f=u/s,m=l/s,h=ii(e,f,m),p,o=ci(e);if(o){let d=s/h,D=0,b=d>1?oi(Math.max(a,o.m),d):1;for(let T=0;T<50;T++){let y=(D+b)/2;ie(Mr(a,y),Mr(o.m,y),o.a)<d?D=y:b=y}p=(D+b)/2}else if(e.mode==="focus")p=oi(a,s/h);else{let d=a>1?a/(a-1)*.999999999:1/0,D=Math.min(s/h,d);p=D/(a-(a-1)*D)}return[e.cx+f*p*h,e.cy+m*p*h]}function No(e,t){return!(e>1+1e-9)||!(t>0)?1:X((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function fi(e,t){let r=Po(e),a=X(t,0,1);return[e.cx-a*Math.max(e.cx-r,0),e.cy-a*Math.max(e.cy-r,0),e.cx+a*Math.max(e.width-r-e.cx,0),e.cy+a*Math.max(e.height-r-e.cy,0)]}function Bs(e){return 2/3*e}function di(e,t){return t>0?Ie(Bs(t),t,e):1}function mi(e,t,r,a,u,l){let s=Math.max(r-e,0,e-u),f=Math.max(a-t,0,t-l);return Math.hypot(s,f)}function Oo(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var fn=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var hi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${fn}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,pi=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,vi=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function gi(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Di}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var pt=2048,Di=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${pt}, i / ${pt}), 0);\n}`,_i=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${fn}\n${Di}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Fi=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,bi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${fn}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,xi=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,yi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${fn}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Ei=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Ai=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${fn}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Ci=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Si=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\nlayout(location = 4) in float a_scale;\nuniform vec3 u_bgPad;  // background padding across, up and down, corner radius (CSS px at scale 1)\nuniform vec4 u_bg;     // background colour, opacity\n${fn}\nout vec2 v_uv;\nout vec2 v_local;\nflat out vec4 v_uvRect;\nflat out vec4 v_box;\nflat out float v_scale;\nflat out float v_alpha;\nvoid main() {\n  // Without a background the quad is just the text\'s; with one it reaches past it by the padding.\n  vec2 pad = u_bg.a > 0.0 ? u_bgPad.xy * a_scale : vec2(0.0);\n  v_local = -pad + a_corner * (a_rect.zw + 2.0 * pad);\n  gl_Position = toClip(a_rect.xy + v_local);\n  v_uv = mix(a_uv.xy, a_uv.zw, v_local / max(a_rect.zw, vec2(1e-3)));\n  v_uvRect = a_uv;\n  v_box = vec4(a_rect.zw, pad);\n  v_scale = a_scale;\n  v_alpha = a_alpha;\n}`,wi=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_local;\nflat in vec4 v_uvRect;\nflat in vec4 v_box;   // text width, height, padding across, up and down (CSS pixels)\nflat in float v_scale;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_bg;\nuniform vec3 u_bgPad;\nout vec4 outColor;\nvoid main() {\n  // Sampled before any branch, so mipmapping sees every pixel of the quad; nothing is taken from\n  // outside the label\'s own text, where the atlas holds other labels.\n  float t = texture(u_atlas, clamp(v_uv, v_uvRect.xy, v_uvRect.zw)).a;\n  vec2 size = v_box.xy;\n  vec2 inside = step(vec2(0.0), v_local) * step(v_local, size);\n  t *= inside.x * inside.y;\n  float b = 0.0;\n  if (u_bg.a > 0.0) {\n    // A rounded box round the text, its edge smoothed over a pixel.\n    vec2 box = size * 0.5 + v_box.zw;\n    float r = min(u_bgPad.z * v_scale, min(box.x, box.y));\n    vec2 q = abs(v_local - size * 0.5) - box + r;\n    float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;\n    b = u_bg.a * clamp(0.5 - d / max(fwidth(d), 1e-3), 0.0, 1.0);\n  }\n  // The text over its background, premultiplied.\n  vec4 col = vec4(u_color * t + u_bg.rgb * b * (1.0 - t), t + b * (1.0 - t)) * v_alpha;\n  if (col.a <= 0.0) discard;\n  outColor = col;\n}`;var wt=class{constructor(t,r=64){br(this,"stride",t);br(this,"data");br(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Hn=13,Wo=4,zo=8,Xo=9,Ho=14,Yo=10,Ir=[3,1,3],Mi=0,jo=1,Ye=.001,Ls=.3,Ms=.8,ks=5,Is=10,Ps=.15,Gs=[0,0,0,.25];function Ns(e){return Ro(e.light)>Ro(e.dark)?[...e.light,1]:Gs}var Vo=24;function ki(e,t,r=0){if(e.count===0)return null;let a=e.data,u=1/0,l=1/0,s=-1/0,f=-1/0;for(let m=0;m<e.count*Hn;m+=Hn){let h=Math.max(a[m+5],a[m+6],r)+t;u=Math.min(u,Math.min(a[m+1],a[m+3])-h),s=Math.max(s,Math.max(a[m+1],a[m+3])+h),l=Math.min(l,Math.min(a[m+2],a[m+4])-h),f=Math.max(f,Math.max(a[m+2],a[m+4])+h)}return[u,l,s,f]}var Os=0,Ti=1,Ri=2,Us=3;function Uo(){return{glow:0,field:new wt(Hn),cells:new wt(Wo),lines:new wt(zo),arrows:new wt(Xo),nodes:new wt(Ho)}}function $o(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelBackground:[0,0,0,0],layers:[Uo(),Uo(),Uo()],labels:new wt(Yo)}}function dn(e){return Math.sqrt(Math.min(e,2))}var Ws={hideScale:0};function zs(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function Ii(e,t,r,a=Ws){let u=dn(t.k);for(let l of e){let s=l.screen;kr(r,(l.sim.x??0)*t.k+t.x,(l.sim.y??0)*t.k+t.y,s),s.visibility=di(s.scale,a.hideScale),s.scale*=u;let f=l.reveal??1;f<1&&(s.visibility*=Ie(0,1,f),l.revealPop&&(s.scale*=zs(f)))}}function Ko(e){return e<=1?e:Math.sqrt(e)}function qo(e,t,r){let a=new Set;for(let u of t)u.active=r!==null&&(u.source.sim.id===r||u.target.sim.id===r),u.active&&(a.add(u.source.sim.id),a.add(u.target.sim.id));r!==null&&a.add(r);for(let u of e)u.active=a.has(u.sim.id);return a}function Pi(e,t,r){let a=!1,u=l=>{let s=l.active?1:0,f=jt(l.highlight??0,s,r);l.highlight=f,f!==s&&(a=!0)};for(let l of e)u(l);for(let l of t)u(l);return a}function jt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Ht(e){return e.highlight===void 0?e.active?1:0:Ie(0,1,e.highlight)}function Xs(e,t){let r=1-X(t,0,1);return e?[0,r,1]:[r<1-Ye?1:0,r,0]}function Yt(e){return e.sim.radius*e.screen.scale}function Gi(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Yt(e)+4}function Hs(e,t,r){let a=null,u=1/0;for(let l of e){if(!Gi(l,t,r))continue;let s=Math.hypot(t-l.screen.x,r-l.screen.y);s<u&&(a=l,u=s)}return a}function Ys(e,t,r){let a=e.labelBox;return!a||a.alpha<Ls?!1:t>=a.left&&t<=a.right&&r>=a.top&&r<=a.bottom}function js(e,t,r){let a=null;for(let u of e)Ys(u,t,r)&&(!a||u.labelBox.order>a.labelBox.order)&&(a=u);return a}function Ni(e,t,r,a=null){return a&&Gi(a,t,r)?a:js(e,t,r)??Hs(e,t,r)}function Oi(e,t=$o()){let{nodes:r,links:a,hoveredId:u,options:l,palette:s}=e,f=X(e.hoverAmount??(u!==null?1:0),0,1),m=F=>t.layers[F.active?Ri:Ti],h=(F,L)=>{let A=Xs(F.active,Ht(F));for(let k=0;k<Us;k++){let v=A[k];v>Ye&&L(t.layers[k],v)}};t.labelColor=s.dark,t.labelBackground=[...s.light,X(l.labelBackground??0,0,1)];for(let F of t.layers)F.field.reset(),F.cells.reset(),F.lines.reset(),F.arrows.reset(),F.nodes.reset();t.labels.reset();let p=Ms*f,o=F=>p*(1-Ht(F)),d=Tr(s.lightgray,s.light,p),D=Tr(s.gray,s.light,p),b=(F,L,A)=>Xt(F,L,d,s.gray,Ht(A)),T=(F,L,A)=>Xt(F,L,D,s.gray,Ht(A));if(l.organic){let F=l.organicStyle==="cells"?"cells":"goo";t.membrane={style:F,blend:ks*l.organicBlend,edgeWidth:Math.max(l.linkThickness,.5)/2,wall:Ns(s)},t.lineHalfWidth=0,t.layers[Os].glow=0,t.layers[Ti].glow=l.organicGlow,t.layers[Ri].glow=0;let L=F==="cells",A=L?Math.max(0,l.cellSize??Is):0,k=Tr(s.lightgray,s.gray,.3);for(let v of r){let S=v.screen.visibility;if(S<=Ye)continue;let _=o(v),w=Yt(v)+A;h(v,(B,W)=>{let x=B.field.alloc(),P=B.field.data;if(P[x]=0,P[x+1]=v.screen.x,P[x+2]=v.screen.y,P[x+3]=v.screen.x,P[x+4]=v.screen.y,P[x+5]=w,P[x+6]=w,P[x+10]=S,P[x+11]=S,P[x+12]=W,!L){Xt(P,x+7,v.stroke,s.light,_);return}Xt(P,x+7,d,k,Ht(v));for(let we=0;we<3;we++){let Pe=ie(v.stroke[we],s.light[we],_);P[x+7+we]=ie(P[x+7+we],Pe,Ps)}let $=B.cells.alloc(),ee=B.cells.data;ee[$]=v.screen.x,ee[$+1]=v.screen.y,ee[$+2]=w*S,ee[$+3]=0})}for(let v of a){if(!v.drawLine)continue;let S=v.source,_=v.target;S.screen.visibility<=Ye&&_.screen.visibility<=Ye||h(v,({field:w},B)=>{let W=w.alloc(),x=w.data;x[W]=1,x[W+1]=S.screen.x,x[W+2]=S.screen.y,x[W+3]=_.screen.x,x[W+4]=_.screen.y,x[W+5]=Yt(S)*.55,x[W+6]=Yt(_)*.55,b(x,W+7,v),x[W+10]=S.screen.visibility,x[W+11]=_.screen.visibility,x[W+12]=B})}}else if(t.membrane=null,t.lineHalfWidth=l.linkThickness/2,l.linkThickness>0)for(let F of a){if(!F.drawLine)continue;let L=Math.min(F.source.screen.visibility,F.target.screen.visibility);if(L<=Ye)continue;let A=m(F).lines,k=A.alloc(),v=A.data;v[k]=F.source.screen.x,v[k+1]=F.source.screen.y,v[k+2]=F.target.screen.x,v[k+3]=F.target.screen.y,b(v,k+4,F),v[k+7]=L}if(l.arrows){let F=2*Math.sqrt(l.linkThickness);for(let L of a){let A=L.source.screen,k=L.target.screen,v=Math.min(A.visibility,k.visibility);if(v<=Ye)continue;let S=k.x-A.x,_=k.y-A.y,w=Math.hypot(S,_),B=Yt(L.target)+1;if(!(w>B+4*F))continue;let W=S/w,x=_/w,P=m(L).arrows,$=P.alloc(),ee=P.data;ee[$]=k.x-W*B,ee[$+1]=k.y-x*B,ee[$+2]=W,ee[$+3]=x,ee[$+4]=F,T(ee,$+5,L),ee[$+8]=v}}let y=u===null?void 0:r.find(F=>F.sim.id===u);for(let F of r)F!==y&&Bi(m(F).nodes,F,o(F),s.light);y&&Bi(m(y).nodes,y,o(y),s.light);for(let F of r)F.labelBox&&(F.labelBox.alpha=0);let R=X(e.labelOpacity??1,0,1);if(R<=Ye&&!r.some(F=>(F.labelPin??0)>Ye))return t;let E=e.plainLabels===!0;for(let F of r)F!==y&&Li(t,F,l,f,R,e.bounds,E);return y&&Li(t,y,l,f,R,e.bounds,E),t}function Bi(e,t,r,a){let u=t.screen.visibility;if(u<=Ye)return;let l=Yt(t),s=e.alloc(),f=e.data;f[s]=t.screen.x,f[s+1]=t.screen.y,f[s+2]=l,f[s+3]=t.shape,Xt(f,s+4,t.fill,a,r),Xt(f,s+7,t.stroke,a,r),f[s+10]=l*t.strokeFactor,f[s+11]=u,f[s+12]=r,f[s+13]=Ui(t)?t.imageLayer:-1}function Ui(e){return e.imageLayer!=null&&e.imageLayer>=0}function Li(e,t,r,a,u,l,s=!1){if(Ui(t))return;let f=s?0:Ht(t),m=a*(1-Ht(t)),h=X(t.labelPin??0,0,1)*(1-m),p=Ko(t.screen.scale),o=s?1-m:1-a,d=f<1&&o>0?ei(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*o:0,D=Math.max(u*ie(d,1,f),h*t.screen.visibility);if(D<=Ye)return;let b=Math.max(f,h),T=b>0?ie(p,Math.max(p,1),b):p;Vs(e,t,T,D,l,h>Ye)}function Vs(e,t,r,a,u,l=!1){let s=t.label;if(!s||s.w<=0)return;let f=s.w*r,m=s.h*r,h=Yt(t),p=t.screen.x-f/2,o=t.screen.y+h+5*r;if(u){if(!l&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>u.width||t.screen.y-h>u.height))return;let R=u.padding;p=X(p,R,Math.max(R,u.width-R-f)),o+m>u.height-R&&(o=t.screen.y-h-5*r-m),o=Math.max(o,R)}let d=t.labelBox??(t.labelBox={left:0,top:0,right:0,bottom:0,alpha:0,order:0}),D=Ir[0]*r,b=Ir[1]*r;d.left=p-D,d.top=o-b,d.right=p+f+D,d.bottom=o+m+b,d.alpha=a,d.order=e.labels.count;let T=e.labels.alloc(),y=e.labels.data;y[T]=p,y[T+1]=o,y[T+2]=f,y[T+3]=m,y[T+4]=s.u0,y[T+5]=s.v0,y[T+6]=s.u1,y[T+7]=s.v1,y[T+8]=a,y[T+9]=r}var Yi=2,Ks=1,qs=new Uint32Array(4),Qs=new Float32Array([1]),Wi=5,zi=["u_size"];function Zs(e,t,r){let a=e.createProgram();if(!a)throw new Error("Could not create a WebGL program");let u=[];for(let[l,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let f=e.createShader(l);if(!f)throw new Error("Could not create a WebGL shader");e.shaderSource(f,s),e.compileShader(f),e.attachShader(a,f),u.push(f)}return e.linkProgram(a),{program:a,shaders:u}}function Js(e,t,r){return t?r.every(a=>e.getProgramParameter(a.program,t.COMPLETION_STATUS_KHR)):!0}function ec(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let a=r.shaders.map(u=>e.getShaderInfoLog(u)).filter(Boolean);throw new Error("Shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...a].join(`\n`))}for(let r of t){for(let a of r.names)r.u[a]=e.getUniformLocation(r.program,a);for(let a of r.shaders)e.deleteShader(a);r.shaders=[]}}function Xi(e,t,r,a){let u=[];function l(k){let v=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,v),e.bufferData(e.ARRAY_BUFFER,new Float32Array(k),e.STATIC_DRAW),u.push(v),v}let s=l([-1,-1,1,-1,-1,1,1,1]),f=l([0,0,1,0,0,1,1,1]),m=l([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function p(k,v,S){let{program:_,shaders:w}=Zs(e,k,v),B={program:_,vao:e.createVertexArray(),u:{},names:S,shaders:w};return h.push(B),B}function o(k,v){e.bindVertexArray(k),e.bindBuffer(e.ARRAY_BUFFER,v),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function d(k,v,S,_,w,B){let W=p(k,v,[...zi,...B]);o(W.vao,S);let x=e.createBuffer();u.push(x),e.bindBuffer(e.ARRAY_BUFFER,x);for(let[P,$,ee]of w)e.enableVertexAttribArray(P),e.vertexAttribPointer(P,$,e.FLOAT,!1,_*4,ee*4),e.vertexAttribDivisor(P,1);return e.bindVertexArray(null),{...W,instances:x}}let D=d(bi,xi,s,zo,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),b=d(yi,Ei,m,Xo,[[1,4,0],[2,1,4],[3,4,5]],[]),T=d(Ai,Ci,s,Ho,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),y=d(Si,wi,f,Yo,[[1,4,0],[2,4,4],[3,1,8],[4,1,9]],["u_atlas","u_color","u_bg","u_bgPad"]),R=e.createTexture();e.bindTexture(e.TEXTURE_2D,R),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let E=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,E),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function F(k,v=e.NEAREST){let S=e.createTexture();return e.bindTexture(e.TEXTURE_2D,S),e.texStorage2D(e.TEXTURE_2D,1,k,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,v),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,v),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),S}function L(){let k=[F(e.R32UI),F(e.R32UI)],v=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,v),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let S=!0,_=k.map(B=>{let W=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,W),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,B,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,v),S&&(S=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),W});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!S){for(let B of _)e.deleteFramebuffer(B);for(let B of k)e.deleteTexture(B);return e.deleteRenderbuffer(v),null}let w=p(_i,Fi,[...zi,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return o(w.vao,s),e.bindVertexArray(null),{pass:w,ids:k,fbos:_,depth:v,data:[]}}let A=null;if(a&&e.getExtension("EXT_color_buffer_float")){let k=F(e.RGBA16F,e.LINEAR),v=F(e.R16F,e.LINEAR),S=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,S),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,k,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,v,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let _=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),_){let w=d(hi,pi,s,Hn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),B=a==="cells"?L():null,W=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];B&&W.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let x=p(vi,gi(!!B),W);A={field:w,fbo:S,texture:k,opacity:v,composite:x,cells:B}}else e.deleteFramebuffer(S),e.deleteTexture(k),e.deleteTexture(v)}return{buffers:u,programs:h,unchecked:!0,membrane:A,line:D,arrow:b,node:T,label:y,atlas:R,images:E}}function Hi(e,t){for(let u of t.buffers)e.deleteBuffer(u);let r=t.membrane;for(let u of t.programs){e.deleteProgram(u.program),e.deleteVertexArray(u.vao);for(let l of u.shaders)e.deleteShader(l)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let a=r?.cells;if(a){for(let u of a.fbos)e.deleteFramebuffer(u);for(let u of a.ids)e.deleteTexture(u);for(let u of a.data)u&&e.deleteTexture(u.texture);e.deleteRenderbuffer(a.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function ji(e,t,r,a,u){let l=Math.max(1,Math.round(t*a)),s=Math.max(1,Math.round(r*a)),f=Math.min(a,Ks),m=Math.max(1,Math.round(t*f)),h=Math.max(1,Math.round(r*f));e.width=l,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let p=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!p)return null;let o=p,d=o.getExtension("KHR_parallel_shader_compile"),D=Xi(o,m,h,u),b=null,T=0,y=[],R=[],E=!1;function F(){!D||!b||(o.bindTexture(o.TEXTURE_2D,D.atlas),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,b),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.generateMipmap(o.TEXTURE_2D),L(o.TEXTURE_2D))}function L(x){o.texParameteri(x,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(x,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(x,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(x,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}let A=1;function k(){let x=D;if(!x||T===0||y.length===0)return;R.length!==y.length&&(o.deleteTexture(x.images),x.images=o.createTexture(),o.bindTexture(o.TEXTURE_2D_ARRAY,x.images),A=Math.floor(Math.log2(T))+1,o.texStorage3D(o.TEXTURE_2D_ARRAY,A,o.RGBA8,T,T,y.length),L(o.TEXTURE_2D_ARRAY),R=y.map(()=>null)),o.bindTexture(o.TEXTURE_2D_ARRAY,x.images),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let P=!1;y.forEach(($,ee)=>{!$||$===R[ee]||(o.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ee,T,T,1,o.RGBA,o.UNSIGNED_BYTE,$),R[ee]=$,P=!0)}),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),P&&o.generateMipmap(o.TEXTURE_2D_ARRAY)}function v(x){x.preventDefault(),D=null}function S(){if(!E)try{D=Xi(o,m,h,u),R=[],F(),k(),W.onRestored?.()}catch(x){console.error("[Graph] Could not restore WebGL:",x)}}e.addEventListener("webglcontextlost",v),e.addEventListener("webglcontextrestored",S);function _(x,P){o.bindBuffer(o.ARRAY_BUFFER,x.instances),o.bufferData(o.ARRAY_BUFFER,P.view(),o.DYNAMIC_DRAW)}function w(x){o.useProgram(x.program),o.uniform2f(x.u.u_size??null,t,r)}function B(x,P,$){if(!x.every(Number.isFinite))return[0,0,P,$];let ee=P/t,we=$/r,Pe=Math.max(0,Math.floor(x[0]*ee)-1),Vt=Math.min(P,Math.ceil(x[2]*ee)+1),$t=Math.max(0,Math.floor(x[1]*we)-1),at=Math.min($,Math.ceil(x[3]*we)+1);return Vt<=Pe||at<=$t?null:[Pe,$-at,Vt-Pe,at-$t]}let W={get organicSupported(){return!!D?.membrane},maxTextureSize:Math.min(4096,o.getParameter(o.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,o.getParameter(o.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(x){b=x,F()},setImages(x,P){x!==T&&(R=[]),T=x,y=P.slice(),k()},ready(){if(E||!D||o.isContextLost()||!D.unchecked)return!0;if(!Js(o,d,D.programs))return!1;D.unchecked=!1;try{ec(o,D.programs)}catch(x){throw Hi(o,D),D=null,x}return!0},render(x){if(E||!D||o.isContextLost()||!W.ready())return;let P=D,$=1/a;o.viewport(0,0,l,s),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.enable(o.BLEND);let ee=x.membrane,we=Math.max(ee?.blend??0,.001);function Pe(j,pe,q){let Ge=Math.max(1,Math.ceil(q.count/pt)),oe=j.data[pe];(!oe||oe.rows<Ge)&&(oe&&o.deleteTexture(oe.texture),oe={texture:o.createTexture(),rows:Math.max(Ge,2*(oe?.rows??0))},j.data[pe]=oe,o.bindTexture(o.TEXTURE_2D,oe.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA32F,pt,oe.rows,0,o.RGBA,o.FLOAT,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST)),o.bindTexture(o.TEXTURE_2D,oe.texture);let De=Math.floor(q.count/pt),Xe=q.count-De*pt;if(De>0&&o.texSubImage2D(o.TEXTURE_2D,0,0,0,pt,De,o.RGBA,o.FLOAT,q.data,0),Xe>0){let Ne=De*pt*Wo;o.texSubImage2D(o.TEXTURE_2D,0,0,De,Xe,1,o.RGBA,o.FLOAT,q.data,Ne)}return oe.texture}function Vt(j,pe,q){let Ge=Pe(j,q,pe.cells),oe=j.pass;o.disable(o.BLEND),o.enable(o.DEPTH_TEST),o.depthFunc(o.LESS),w(oe),o.uniform1i(oe.u.u_cells??null,2),o.uniform1i(oe.u.u_first??null,3),o.uniform1f(oe.u.u_reach??null,Vo),o.uniform1f(oe.u.u_depthScale??null,.5/(t+r)**2),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,Ge),o.bindVertexArray(oe.vao);for(let De of[0,1])o.bindFramebuffer(o.FRAMEBUFFER,j.fbos[De]),o.clearBufferuiv(o.COLOR,0,qs),o.clearBufferfv(o.DEPTH,0,Qs),pe.cells.count!==0&&(o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,j.ids[De===0?1:0]),o.uniform1f(oe.u.u_skipFirst??null,De),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,pe.cells.count));return o.disable(o.DEPTH_TEST),o.enable(o.BLEND),Ge}function $t(j,pe,q){if(!ee)return;let Ge=7*we+2,oe=ki(pe.field,Ge,ee.edgeWidth),De=oe&&B(oe,l,s),Xe=oe&&B(oe,m,h);if(!De||!Xe)return;o.enable(o.SCISSOR_TEST),o.viewport(0,0,m,h),o.scissor(Xe[0],Xe[1],Xe[2],Xe[3]),o.bindFramebuffer(o.FRAMEBUFFER,j.fbo),o.clear(o.COLOR_BUFFER_BIT);let Ne=j.field;_(Ne,pe.field),w(Ne),o.uniform1f(Ne.u.u_pad??null,Ge),o.uniform1f(Ne.u.u_blend??null,we),o.uniform1f(Ne.u.u_edge??null,ee.edgeWidth),o.blendFunc(o.ONE,o.ONE),o.bindVertexArray(Ne.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,pe.field.count);let Qe=j.cells,Kt=Qe?Vt(Qe,pe,q):null;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,l,s),o.scissor(De[0],De[1],De[2],De[3]),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA);let _e=j.composite;o.useProgram(_e.program),o.uniform2f(_e.u.u_canvas??null,l,s),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,j.texture),o.uniform1i(_e.u.u_field??null,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,j.opacity),o.uniform1i(_e.u.u_opacity??null,1),o.uniform1f(_e.u.u_blend??null,we),o.uniform1f(_e.u.u_dpr??null,a),o.uniform1f(_e.u.u_glow??null,pe.glow),Qe&&Kt&&(o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,Kt),o.uniform1i(_e.u.u_cells??null,2),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,Qe.ids[0]),o.uniform1i(_e.u.u_first??null,3),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,Qe.ids[1]),o.uniform1i(_e.u.u_second??null,4),o.uniform2f(_e.u.u_size??null,t,r),o.uniform1f(_e.u.u_wall??null,ee.edgeWidth),o.uniform4f(_e.u.u_wallTint??null,...ee.wall),o.uniform1f(_e.u.u_reach??null,Vo)),o.bindVertexArray(_e.vao),o.drawArrays(o.TRIANGLES,0,3),o.disable(o.SCISSOR_TEST)}function at(j,pe){if(j.field.count>0&&P.membrane&&$t(P.membrane,j,pe),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),j.lines.count>0){let q=P.line;_(q,j.lines),w(q),o.uniform1f(q.u.u_halfWidth??null,x.lineHalfWidth),o.uniform1f(q.u.u_aa??null,$),o.bindVertexArray(q.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,j.lines.count)}if(j.arrows.count>0){let q=P.arrow;_(q,j.arrows),w(q),o.bindVertexArray(q.vao),o.drawArraysInstanced(o.TRIANGLES,0,6,j.arrows.count)}if(j.nodes.count>0){let q=P.node;_(q,j.nodes),w(q),o.uniform1f(q.u.u_aa??null,$),o.activeTexture(o.TEXTURE0+Wi),o.bindTexture(o.TEXTURE_2D_ARRAY,P.images),o.uniform1i(q.u.u_images??null,Wi),o.bindVertexArray(q.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,j.nodes.count)}}if(x.layers.forEach(at),x.labels.count>0&&b){let j=P.label;_(j,x.labels),w(j),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,P.atlas),o.uniform1i(j.u.u_atlas??null,0);let pe=x.labelColor;o.uniform3f(j.u.u_color??null,pe[0],pe[1],pe[2]);let q=x.labelBackground;o.uniform4f(j.u.u_bg??null,q[0],q[1],q[2],q[3]);let[Ge,oe,De]=Ir;o.uniform3f(j.u.u_bgPad??null,Ge,oe,De),o.bindVertexArray(j.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,x.labels.count)}o.bindVertexArray(null),o.disable(o.BLEND)},destroy(){E||(E=!0,e.removeEventListener("webglcontextlost",v),e.removeEventListener("webglcontextrestored",S),D&&!o.isContextLost()&&Hi(o,D),D=null,o.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return W}var Vi="static/graphExternalLinks",$i="static/graphConfig",Ki="static/graphLinkImages";function qi(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.3,a=1,u=.5,l=.5,s=.12,f=.02,m=1e3/60,h=1.5,p=.1,o=.05,d=4,D=.05,b=.8,T=.3,y=100;function R(v,S){return typeof v=="number"&&isFinite(v)?v:S}function E(v){var S=Array.isArray(v)?v[0]:v,_=Array.isArray(v)?v[1]:v;return S>0&&_>0?[S/2,_/2]:null}function F(){var v=ku(),S=To();return S&&v.startsWith(S.replace(/^\\//,""))&&(v=v.slice(S.replace(/^\\//,"").length),v.startsWith("/")&&(v=v.slice(1))),v}function L(v){var S=document.querySelector(\'script[src="\'+v+\'"]\');return S?Promise.resolve():new Promise(function(_,w){var B=document.createElement("script");B.src=v,B.crossOrigin="anonymous",B.onload=_,B.onerror=w,document.head.appendChild(B)})}function A(v,S){v.textContent=S,v.style.display="flex",v.style.alignItems="center",v.style.justifyContent="center",v.style.color="var(--gray)",v.style.fontSize="0.9rem"}L("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){k()}).catch(function(v){console.error("[Graph] Failed to load libraries:",v);for(var S=document.querySelectorAll(".graph-container"),_=0;_<S.length;_++)A(S[_],"Graph could not load. Check your network connection.")});function k(){var v=window.d3;if(!v){console.error("[Graph] Libraries not loaded");return}var S="graph-visited",_="graph-hide-tags",w=!1;try{w=localStorage.getItem(_)==="true"}catch{}function B(M){w=M;try{localStorage.setItem(_,M?"true":"false")}catch{}}function W(){Jo(),hn()&&Nr()}var x=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',P=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\',$=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>\',ee=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>\',we=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>\';function Pe(M,Q,Y,U,Te){var me=document.createElement("button");return me.type="button",me.className=Q,me.innerHTML=Y,me.setAttribute("data-tooltip",U),me.setAttribute("aria-label",U),me.addEventListener("click",Te),M.appendChild(me),me}function Vt(M,Q){var Y=Pe(M,"graph-tags-toggle",x,Q?"Show tags":"Hide tags",function(){B(!w),W()});Y.setAttribute("aria-pressed",Q?"true":"false"),Y.setAttribute("aria-label","Hide tags")}var $t={local:{ids:[],at:-1},global:{ids:[],at:-1}},at=new Map;function j(M,Q){return at.has(M)||at.set(M,fetch(wr(M+".json")).then(function(Y){return Y.ok?Y.json():{}}).catch(function(Y){return console.warn("[Graph] Could not load "+Q+":",Y),{}})),at.get(M)}function pe(M){return/^https?:\\/\\//i.test(M)?M:wr(M)}function q(){return new Set(JSON.parse(localStorage.getItem(S)||"[]"))}function Ge(M){var Q=q();Q.add(M),localStorage.setItem(S,JSON.stringify(Array.from(Q)))}function oe(M,Q){if(!M)return Q;var Y=document.createElement("div");Y.style.color=M,Y.style.position="absolute",Y.style.visibility="hidden",document.body.appendChild(Y);var U=getComputedStyle(Y).color;return Y.remove(),U||Q}function De(M){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(M).catch(function(){}),new Promise(function(Q){setTimeout(Q,1500)})])}async function Xe(M,Q,Y,U){var Te=!!U;U=U||{};var me=qe(Q);me===""&&(me="index");var Or=q();Pu(M);function ut(){return Y!==void 0&&Y!==Kt}if(ut())return function(){};var le=JSON.parse(M.dataset.cfg||"{}");if(U.baseConfig==="global"||U.baseConfig==="local"){var Zi=await j($i,"the graph settings");if(ut())return function(){};var Ur=Zi[U.baseConfig==="local"?"localGraph":"globalGraph"];Ur&&typeof Ur=="object"?le=qi(Ur,le):console.warn("[Graph] No graph settings to start from; using the defaults.")}var it=le.display||{},Ji=le.forces||{},el=le.drag,pn=Te||le.focusNodes===!0,ea=X(R(le.scale,1),.1,3),tl=X(R(le.fontSize,1),.2,2),ta=le.zoom===!0,Kn=ta&&(!Te||U.zoom===!0),na=X(R(le.maxZoomOut,25),1,100)/100,ra=X(R(le.maxZoomIn,400),100,1600)/100,oa=!Te&&le.homeButton===!0,aa=!Te&&le.locateButton===!0,nl=!Te&&le.focusCurrentOnOpen===!0,ua=!Te&&le.historyButtons===!0,ye=Te?null:$t[M.classList.contains("global-graph-container")?"global":"local"],vn=typeof le.homePage=="string"?le.homePage.trim():"";vn=qe(vn.replace(/^\\/+/,"").replace(/\\.md$/i,"")),vn===""&&(vn="index");function ia(n,i){return i?X(n,i[0],i[1]):n}function ve(n){return ia(R(it[n],zn[n]),qu[n])}function rl(n){return typeof it[n]=="boolean"?it[n]:zn[n]}function Tt(n){return ia(R(Ji[n],Bo[n]),Qu[n])}var la=it.graphStyle==="cells"||it.graphStyle==="goo"||it.graphStyle==="none"?it.graphStyle:zn.graphStyle,gn={organic:la!=="none",organicStyle:la==="goo"?"goo":"cells",cellSize:ve("cellSize"),organicBlend:ve("organicBlend"),organicGlow:ve("organicGlow"),linkThickness:ve("linkThickness"),arrows:rl("arrows"),textFadeThreshold:ve("textFadeThreshold"),labelBackground:ve("labelBackground")},ol=getComputedStyle(document.documentElement),sa=ol.getPropertyValue("--bodyFont").trim()||"sans-serif",Wr=tl*15,al=De(Wr+"px "+sa),ul=le.showExternalLinks!==!1?j(Vi,"external links"):Promise.resolve({}),il=le.showLinkImages!==!1?j(Ki,"link images"):Promise.resolve({}),zr;try{var ca=await fetchData;zr=new Map;for(var fa in ca)zr.set(qe(fa),ca[fa])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var Xr=!Te&&!!le.showTags&&le.tagToggle!==!1,da=Xr&&w,ll=await ul||{},sl=await il||{};if(ut())return function(){};for(var se=ri({data:zr,externalLinks:ll,slug:me,depth:le.depth,showTags:!!le.showTags,hideTags:da,nodeSize:ve("nodeSize"),linkImages:sl,imageSize:ve("imageSize")}),Le=new Map,qn=0;qn<se.nodes.length;qn++)Le.set(se.nodes[qn].id,se.nodes[qn]);var Oe=null;if(Array.isArray(U.initial)&&(Oe=new Set(U.initial.filter(function(n){return Le.has(n)}))),U.positions)for(var ma in U.positions){var Hr=Le.get(ma),Dn=U.positions[ma];Hr&&Dn&&isFinite(Dn[0])&&isFinite(Dn[1])&&(Hr.x=Dn[0],Hr.y=Dn[1])}function Ze(n){return Oe===null||Oe.has(n)}function cl(){return Oe===null?se:{nodes:se.nodes.filter(function(n){return Oe.has(n.id)}),links:se.links.filter(function(n){return Oe.has(n.source.id)&&Oe.has(n.target.id)}),linkKeys:se.linkKeys}}var ha=Math.max(0,Tt("linkDistance")),Rt=Xn(U.spacing),Bt=ha*Rt,Qn={centreStrength:Lo(Tt("centreForce")),chargeStrength:Zu(Tt("repelForce")),linkStrength:Lo(Tt("linkForce")),linkDistance:Bt,lengthScale:Rt};if(await al,ut())return function(){};var lt={};function pa(){var n=getComputedStyle(document.documentElement);function i(c,g){return Gu(oe(n.getPropertyValue(c).trim(),g))}lt.secondary=i("--secondary","#c792ea"),lt.tertiary=i("--tertiary","#82aaff"),lt.gray=i("--gray","#6c6c6c"),lt.lightgray=i("--lightgray","#d4d4d4"),lt.dark=i("--dark","#1a1a1a"),lt.light=i("--light","#f5f5f5")}pa();var Z=M.offsetWidth,J=M.offsetHeight||250,Yr=Math.min(window.devicePixelRatio||1,Yi),te=document.createElement("canvas");te.style.display="block",te.style.touchAction="none",M.appendChild(te);var je=null;try{je=ji(te,Z,J,Yr,gn.organic?gn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!je)return te.remove(),A(M,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};gn.organic=gn.organic&&je.organicSupported;var jr=null,Vr=null,_n=null,Fn=null;if(ua||oa||aa||Xr){var st=document.createElement("div");st.className="graph-controls",M.appendChild(st),ua&&(_n=Pe(st,"graph-back",$,"Previous highlighted page",fu),Fn=Pe(st,"graph-forward",ee,"Next highlighted page",du)),oa&&(jr=Pe(st,"graph-home",P,"Go to the home page",lu)),aa&&(Vr=Pe(st,"graph-locate",we,"Go to the current page",su)),Xr&&Vt(st,da)}var ce=it.lensMode==="follow"?"focus":it.lensMode==="fixed"||window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",$r=ve("lensMagnification"),ct=$r,Kr=ve("lensReach"),qr=ve("lensPull"),va=Kr>0?1-qr:1,ga=ve("lensTransition"),Da=ve("nodeSpacing"),_a=ve("lensEdgePan"),fl=ve("hoverFade"),dl=ve("scrollSpeed"),Fa=Tt("simulationStopTime"),Qr=Tt("stopAfter")*1e3,ba=Tt("stopEnergy")/100,bn=Math.min(ve("lensInset"),Math.min(Z,J)/3),ml={hideScale:ve("lensHideScale")},hl=1-ve("lensSmoothing")/100,xa=No(ct,a),pl=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Lt=!1,Zn=0,ya=Ku(se.nodes.map(function(n){return n.text}),Wr,sa,Yr,je.maxTextureSize,Ko(ct*dn(2)),ve("labelWidth")*Wr);je.setLabelAtlas(ya.canvas);function Zr(n){var i=lt[n.tint];n.stroke=i,n.fill=n.hollow||n.imageLayer!=null?lt.light:i}for(var Jn=[],gt=new Map,er=0;er<se.nodes.length;er++){var Dt=se.nodes[er],Ea=Dt.tag||Dt.external,Jr={sim:Dt,screen:{x:0,y:0,scale:1,visibility:0},shape:Dt.external?jo:Mi,tint:Dt.id===me||Dt.external?"secondary":Or.has(Dt.id)?"tertiary":"gray",hollow:Ea,fill:null,stroke:null,strokeFactor:Ea?.25:0,label:ya.rects[er],active:!1,highlight:0,labelPin:0,reveal:1};Zr(Jr),Jn.push(Jr),gt.set(Dt.id,Jr)}for(var qt=Jn.filter(function(n){return!!n.sim.image}).slice(0,je.maxImageLayers),eo=0,to=0;to<qt.length;to++)eo=Math.max(eo,qt[to].sim.radius);var Aa=Yu(eo*ct*dn(2),Yr,qt.length),no=qt.map(function(){return null}),tr=!1;qt.forEach(function(n,i){Vu(pe(n.sim.image)).then(function(c){if(!(Mn||!c)){var g=ju(c,Aa,{shape:n.shape===jo?"diamond":"disc",ring:s});g&&(no[i]=g,tr=!0,Ut())}})});function vl(){je.setImages(Aa,no),qt.forEach(function(n,i){no[i]&&(n.imageLayer=i,n.strokeFactor=s,Zr(n))})}for(var nr=0,ro=0;ro<se.nodes.length;ro++)nr=Math.max(nr,se.nodes[ro].radius);var gl=se.links.map(function(n){var i=se.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:gt.get(n.source.id),target:gt.get(n.target.id),drawLine:!(i&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),oo,ge,Je,He;function Ca(){oo=cl(),ge=oo.nodes,Je=Jn.filter(function(n){return Ze(n.sim.id)}),He=gl.filter(function(n){return Ze(n.source.sim.id)&&Ze(n.target.sim.id)})}var ne,Sa;function wa(){ne=ko(v,oo,Qn),ne.stop(),Sa=ne.force("link"),Ct=null,Ln=!0}Ca(),wa();var Fe={mode:ce,width:Z,height:J,margin:bn,cx:Z/2,cy:J/2,magnification:ce==="focus"?1:ct,mix:ce==="focus"?{magnification:ct,amount:0}:null},xn=[Z/2,J/2],_t=1,et=null,Qt=ce==="focus"?0:1,Zt=Qt,N={k:1,x:Z/2,y:J/2},Jt=!0,Ee=null,fe=[0,0],Me=null,tt=null,rr=!1,Mt=1,kt=1,ke=null,It=1,Ce=null,nt=null;function en(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=0;i<ge.length;i++){var c=ge[i];c.x<n.minX&&(n.minX=c.x),c.x>n.maxX&&(n.maxX=c.x),c.y<n.minY&&(n.minY=c.y),c.y>n.maxY&&(n.maxY=c.y)}return n}function yn(){var n=en();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Dl(n){return Math.min(nr*dn(n),Math.min(Z,J)/8)}function Ta(n,i){var c=2*(bn+Math.min(i,Math.min(Z,J)/8)),g=Math.max(Z-c,1)/Math.max(n.maxX-n.minX,1),C=Math.max(J-c,1)/Math.max(n.maxY-n.minY,1);return X(Math.min(g,C,1)*ea,e,t)}function _l(n){if(!(Da>0)||ge.length<2)return 0;var i=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),c=Math.min(Da/Math.sqrt(i/ge.length),1)*ea;return X(c,e,t)}function ao(n,i){return Math.max(n/2-bn-Dl(i),1)/i}function or(n,i,c,g,C,I){var z=ao(g,C);return c-i<=2*z?I?X(n,c-z,i+z):(i+c)/2:X(n,i+z,c-z)}function Ra(n,i,c){return tt?[or(tt[0],n.minX,n.maxX,Z,i,c),or(tt[1],n.minY,n.maxY,J,i,c)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function En(){return[(Z/2-N.x)/N.k,(J/2-N.y)/N.k]}var Ba=!!U.stableFit;function Fl(n){var i=Math.max(Z/2-bn,1),c=Math.max(J/2-bn,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-i),minY:Math.min(isFinite(n.minY)?n.minY:0,-c),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,i),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,c)}}function uo(n){var i=n||en();if(Ba&&(i=Fl(i)),!isFinite(i.minX))return rr=!1,{k:Mt,base:1,x:Z/2,y:J/2};var c=Ta(i,0);c=Ta(i,nr*dn(c));var g=c;c=Math.max(c,_l(i));var C=io(c);rr=C>g*(1+1e-6);var I=ce==="scroll"&&Ee?Ee:Ra(i,C);return{k:C,base:c,x:Z/2-C*I[0],y:J/2-C*I[1]}}function io(n){return X(n*Mt,e,t)}function bl(n){if(Mt===kt)return Ce||(ke=null),!1;var i=Jt?1:Rr(T,n),c=Math.exp(ie(Math.log(Mt),Math.log(kt),i));return Math.abs(c/kt-1)<.001&&(c=kt),Mt=c,!0}function La(n){var i=Go(Fe,ke.screen[0],ke.screen[1]);return[ke.world[0]+(Z/2-i[0])/n,ke.world[1]+(J/2-i[1])/n]}function Ma(n,i){if(kt=X(n,na,ra),ke=null,i){var c=Pt(i[0],i[1]);isFinite(c[0])&&isFinite(c[1])&&(ke={screen:i,world:c})}ke&&(nt=null,Me=null),ae()}function ka(n,i,c){return n<c?-Ie(0,1,(c-n)/c):n>i-c?Ie(0,1,(n-(i-c))/c):0}function xl(n,i){if(rr)return!0;if(!n||!(N.k>0)||!isFinite(i.minX))return!1;var c=En(),g=ao(Z,N.k),C=ao(J,N.k);return i.minX<c[0]-g||i.maxX>c[0]+g||i.minY<c[1]-C||i.maxY>c[1]+C}function yl(n,i,c){if(!(_a>0)||!Ue||!Lt||We)return!1;var g=Math.min(_a,Math.min(Z,J)/3),C=ka(Ue[0],Z,g),I=ka(Ue[1],J,g);if(C===0&&I===0||!xl(i,c))return!1;var z=b*Math.min(Z,J)*n/1e3/Math.max(N.k,1e-9),H=tt||En(),G=[or(H[0]+C*z,c.minX,c.maxX,Z,N.k,i),or(H[1]+I*z,c.minY,c.maxY,J,N.k,i)];tt=G;var V=Math.abs(G[0]-H[0])+Math.abs(G[1]-H[1])>1e-9;return V&&(nt=null),V}function Ia(){return!nt||!Et(nt)?!1:(tt=[nt.x,nt.y],!0)}function El(n){var i=Jt?1:Rr(hl,n),c=Jt?1:n/ga,g=!1,C=.15;et&&(et.t=Jt?1:jt(et.t,1,n/et.ms),Al(ie(et.from,et.to,Ie(0,1,et.t))),et.t>=1&&(et=null),g=!0);var I=bl(n);if(I&&(g=!0),Jt){Ia();var z=uo();An(z.k,z.x,z.y),It=z.base,g=!0}else if(ce==="scroll"){if(Me&&!O){var H=Ee||yn(),G=lo(Me.at()),V=ie(H[0],G[0],i),he=ie(H[1],G[1],i);Ee=[V,he],Math.hypot(G[0]-V,G[1]-he)*N.k*ct<.5&&(Ee=Me.release?null:G,Me.hold||(Me=null))}var re=Gt()?It:ie(It,uo().base,C);It=re;var K=io(re);ke&&(Ee=lo(La(K)));var Re=Ee||yn();An(K,Z/2-K*Re[0],J/2-K*Re[1])&&(g=!0)}else{var Ae=ue||Gt()&&!We,be=en(),xe=yl(n,Ae,be),Be=Ia(),dt=uo(be),un=Ae?It:ie(It,dt.base,C);It=un;var $e=io(un);if(ke&&(tt=La($e)),!Ae||xe||I||ke||Be)if(tt){var Ke=Ra(be,$e,Ae),kn=Z/2-$e*Ke[0],ze=J/2-$e*Ke[1],In=Ae&&!Be||xe||ke;(In?An($e,kn,ze):An($e,ie(N.x,kn,C),ie(N.y,ze,C)))&&(g=!0)}else An($e,ie(N.x,dt.x,C),ie(N.y,dt.y,C))&&(g=!0)}if(ce==="focus"){var Wt=ui(Fe,xn[0],xn[1]),ot=ue?1:i,Pn=ie(Fe.cx,Wt[0],ot),Gn=ie(Fe.cy,Wt[1],ot),zt=ie(Fe.magnification,_t,i);(Math.abs(zt-_t)<.001||Qt>=1)&&(zt=_t);var ln=jt(Qt,Zt,c);(Math.abs(Pn-Fe.cx)>.01||Math.abs(Gn-Fe.cy)>.01||ln!==Qt||zt!==Fe.magnification)&&(g=!0),Fe.cx=Pn,Fe.cy=Gn,Qt=ln,Fe.magnification=zt,Fe.mix.amount=Ie(0,1,Qt)}else if(!O&&(fe[0]!==0||fe[1]!==0)){Pa(fe[0]*n,fe[1]*n);var Nn=Math.pow(.94,n/16);fe[0]*=Nn,fe[1]*=Nn,Math.hypot(fe[0],fe[1])<.01&&(fe=[0,0]),g=!0}var Fr=!pl||Lt||O?1:0,On=jt(Zn,Fr,c);return On!==Zn&&(g=!0),Zn=On,Jt=!1,g}function Al(n){ct=n,xa=No(n,a),Fe.mix?Fe.mix.magnification=n:Fe.magnification=n}function An(n,i,c){var g=Math.abs(n-N.k)>N.k*1e-4||Math.abs(i-N.x)>.01||Math.abs(c-N.y)>.01;return N={k:n,x:i,y:c},g}function lo(n){var i=en();return isFinite(i.minX)?[X(n[0],i.minX,i.maxX),X(n[1],i.minY,i.maxY)]:n}function Pa(n,i){Ee||(Ee=yn());var c=dl/(N.k*ct),g=[Ee[0]-n*c,Ee[1]-i*c];Ee=lo(g),Ee[0]!==g[0]&&(fe[0]=0),Ee[1]!==g[1]&&(fe[1]=0)}function Pt(n,i){var c=Go(Fe,n,i);return[(c[0]-N.x)/N.k,(c[1]-N.y)/N.k]}var Se=null,Cn=[],rt=!0,O=null,ue=null,Sn=!1,Ft=null,wn=new Set,ar=new Set,Ue=null,Tn=null,ur=0,so=!1;je.onRestored=ae;function co(){return Se!==null&&gt.get(Se)||null}function Gt(){return Sn&&!vr?null:co()}var fo=null,ir=new Set;function mo(){var n=Gt();n!==fo&&(Tn=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,Rn(),tn(.2),ae())}function Cl(){Sn&&(Sn=!1,nt=null,mo())}function tn(n){ne.alpha()<n&&(ne.alpha(n),ho())}var Ga=[performance.now(),performance.now()],lr=[0,0],sr=[1/0,1/0];function ho(n){for(var i=performance.now(),c=0;c<(n?1:2);c++)Ga[c]=i,lr[c]=0,sr[c]=1/0}function Na(n,i){var c=Math.min(Fa,Qr),g=Qr>0?Mo(i-Ga[n],Qr-c,c):1;return Math.min(g,Mo(i-sr[n],0,Fa))}function Sl(n){if(ba>0){for(var i=!!(Gt()||ue),c=i?ar:null,g=[0,0],C=0;C<ge.length;C++){var I=ge[C],z=(I.vx||0)*(I.vx||0)+(I.vy||0)*(I.vy||0);isFinite(z)&&(g[c&&c.has(I.id)?0:1]+=z)}for(var H=0;H<2;H++)g[H]>lr[H]?lr[H]=g[H]:sr[H]===1/0&&g[H]<ba*lr[H]&&(sr[H]=n)}}function Rn(){var n=Gt();n!==fo&&ir.clear(),fo=n;var i=ue||(n?n.sim:null);Ft&&Ft!==i&&(Ft.fx=null,Ft.fy=null),i&&i!==Ft&&(i.fx=i.x,i.fy=i.y),Ft=i,ar=ue?n&&n.sim===ue?wn:wl(ue.id):n?wn:new Set,ne.isolate(ar),ne.focusCentre(n||ue?Tn:null),ne.alphaTarget(ue?.3:n?.18:0),ho(),Ln=!0}function wl(n){for(var i=new Set([n]),c=0;c<He.length;c++){var g=He[c];g.source.sim.id===n?i.add(g.target.sim.id):g.target.sim.id===n&&i.add(g.source.sim.id)}return i}function bt(n){if(n!==Se){Se=n,wn=qo(Je,He,n);var i=co();Tn=i&&isFinite(i.sim.x)&&isFinite(i.sim.y)?[i.sim.x,i.sim.y]:null,ce==="scroll"&&n!==null&&!Ee&&(Ee=yn()),Rn(),tn(.2),ce==="focus"&&(te.style.cursor=cr(Ue&&rn(Ue))),ae(),typeof U.onHover=="function"&&Cn.push(n),n!==null&&zl(n),Do()}}function Oa(n){return!(typeof U.canOpen=="function"&&!U.canOpen(n))}function cr(n){if(!n)return"";var i=pn&&n.sim.id!==Se;return i||Oa(n.sim.id)?"pointer":""}function Ua(n){Oa(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=wr(n.id))}function nn(n){var i=te.getBoundingClientRect();return[n.clientX-i.left,n.clientY-i.top]}function rn(n){return Ni(Je,n[0],n[1],co())}function Wa(n){return Se!==null&&!(n&&wn.has(n.sim.id))}function za(n){if(te.setPointerCapture)try{te.setPointerCapture(n)}catch{}}function Xa(n){if(O&&n.pointerId!==O.id){n.pointerType==="touch"&&Tl(n);return}if(!(O||n.pointerType==="mouse"&&n.button!==0)){Ut();var i=nn(n);Ue=i,n.pointerType!=="touch"&&(Lt=!0);var c=rn(i),g=ce==="focus"&&(pn?Wa(c):!c&&Se!==null);Cl(),O={id:n.pointerId,start:i,last:i,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ce==="scroll"&&Math.hypot(fe[0],fe[1])>f,clearsOnly:g},fe=[0,0],za(n.pointerId),ce==="focus"?(xn=i,We||(Zt=1,_t=va),g?bt(null):(c&&el&&n.pointerType==="mouse"&&(ue=c.sim,Rn(),tn(.3)),pn?(c&&c.sim.id!==Se&&(O.selects=!0),bt(c?c.sim.id:null)):bt(null))):(Me=null,ae())}}function Ha(n){if(ja(n)){Rl(n);return}Ut();var i=nn(n);if(Ue=i,!O||n.pointerId!==O.id){if(n.pointerType==="touch")return;Lt||ae(),Lt=!0,te.style.cursor=cr(rn(i));return}var c=i[0]-O.last[0],g=i[1]-O.last[1],C=Math.max(n.timeStamp-O.lastTime,1);O.last=i,O.lastTime=n.timeStamp,Math.hypot(i[0]-O.start[0],i[1]-O.start[1])>6&&(O.moved=!0),ce==="focus"?xn=i:O.moved&&(Pa(c,g),fe=[.7*fe[0]+.3*c/C,.7*fe[1]+.3*g/C]),ae()}function fr(n){if(ja(n)){Bl(n);return}if(!(!O||n.pointerId!==O.id)){Ut();var i=nn(n),c=!O.moved&&!O.stopsFling&&!O.clearsOnly&&n.timeStamp-O.startTime<500,g=!!O.selects;if(n.timeStamp-O.lastTime>80&&(fe=[0,0]),ue&&(ue=null,Rn()),O=null,ce==="focus"&&n.pointerType!=="mouse"&&(Zt=0,_t=1),n.type==="pointerup"&&c){var C=rn(i);if(ce==="scroll"){if(C&&(!pn||C.sim.id===Se))Ua(C.sim);else if(Wa(C))bt(null);else if(C){bt(C.sim.id);var I=C.sim;Me={at:function(){return[I.x,I.y]},hold:!0}}else{bt(null);var z=Pt(i[0],i[1]);isFinite(z[0])&&isFinite(z[1])&&(Me={at:function(){return z}})}Me&&(fe=[0,0])}else C&&(!pn||!g&&C.sim.id===Se)&&Ua(C.sim)}n.pointerType!=="touch"&&(te.style.cursor=cr(rn(i))),ae()}}function Tl(n){if(!(!Kn||Ce||ue)){var i=nn(n),c=Ya(O.last,i),g=Pt(c[0],c[1]);!isFinite(g[0])||!isFinite(g[1])||(Ut(),Ce={id:n.pointerId,at:i,d0:Math.max(Va(i),1),z0:Mt,world:g},O.moved=!0,fe=[0,0],Me=null,nt=null,za(n.pointerId),$a())}}function Ya(n,i){return[(n[0]+i[0])/2,(n[1]+i[1])/2]}function ja(n){return!!Ce&&(n.pointerId===O.id||n.pointerId===Ce.id)}function Va(n){return Math.hypot(n[0]-O.last[0],n[1]-O.last[1])}function Rl(n){var i=nn(n);n.pointerId===Ce.id?Ce.at=i:(O.last=i,O.lastTime=n.timeStamp),$a()}function $a(){var n=Va(Ce.at);Mt=kt=X(Ce.z0*n/Ce.d0,na,ra),ke={screen:Ya(O.last,Ce.at),world:Ce.world},ae()}function Bl(n){n.pointerId===O.id&&(O.id=Ce.id,O.start=O.last=Ce.at,O.startTime=O.lastTime=n.timeStamp),Ce=null,ke=null,fe=[0,0],ae()}function dr(n){n.preventDefault();var i=n.deltaMode===1?.05:n.deltaMode?1:.002,c=-n.deltaY*i*(n.ctrlKey?10:1);!isFinite(c)||c===0||Ma(kt*Math.pow(2,c),nn(n))}function Ka(n){O||n.pointerType==="touch"||(Ue=null,Lt=!1,ae(),te.style.cursor="")}function qa(n){ce!=="focus"||n.pointerType==="touch"||O&&n.pointerId===O.id||(on=[n.clientX,n.clientY],Qa=!!st&&n.target instanceof Node&&st.contains(n.target),Za())}var Qa=!1;function Za(){if(on){var n=te.getBoundingClientRect(),i=n.left,c=n.top,g=n.left+n.width,C=n.top+n.height;if(We&&We.box){var I=n.left+n.width/2,z=n.top+n.height/2;i=I-We.box[0],g=I+We.box[0],c=z-We.box[1],C=z+We.box[1]}var H=mi(on[0],on[1],i,c,g,C),G,V;We?(G=1-We.pull*Oo(H,Kr),V=0):Qa?(G=1,V=0):(G=H>0?1-qr*Oo(H,Kr):va,V=H>0?0:1),!(V===0&&Zt===0&&G===1&&_t===1)&&(xn=[on[0]-n.left,on[1]-n.top],_t=G,Zt=V,ae())}}function Ja(){O||(Lt=!1,Zt=0,_t=1,ae())}te.addEventListener("pointerdown",Xa),te.addEventListener("pointermove",Ha),te.addEventListener("pointerup",fr),te.addEventListener("pointercancel",fr),te.addEventListener("pointerleave",Ka),Kn&&te.addEventListener("wheel",dr,{passive:!1}),window.addEventListener("pointermove",qa,{passive:!0}),document.documentElement.addEventListener("mouseleave",Ja);var eu=$o(),Nt={nodes:Je,links:He,hoveredId:null,options:gn,palette:lt,bounds:{width:Z,height:J,padding:4},labelOpacity:0,hoverAmount:0,plainLabels:ce==="scroll"};function Ll(){if(ce==="scroll"||ir.size===0||!Gt()||!(N.k>0)){ne.focusBounds(null);return}var n=fi(Fe,xa);ne.focusBounds([(n[0]-N.x)/N.k,(n[1]-N.y)/N.k,(n[2]-N.x)/N.k,(n[3]-N.y)/N.k],ir)}var tu=Math.max(0,R(U.revealFade,600)),mr=!1,xt=[],ft=new Set,Ot=null,hr=[],yt=[],Bn=null,po=0,Ve=null,We=null,on=null;function nu(n,i){return typeof n=="string"?n:typeof n=="function"?n(i):n&&typeof n=="object"?n[i]:null}function Et(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function ru(){for(var n=0,i=0,c=0,g=0;g<ge.length;g++)Et(ge[g])&&(n+=ge[g].x,i+=ge[g].y,c++);return c>0?[n/c,i/c]:null}function Ml(n,i,c,g,C){if(n.vx=0,n.vy=0,!Et(n)){if(g){var I=Pt(Z/2,J/2);if(isFinite(I[0])&&isFinite(I[1])){var z=Math.random()*2*Math.PI,H=1/Math.max(N.k,1e-9);n.x=I[0]+Math.cos(z)*H,n.y=I[1]+Math.sin(z)*H;return}}var G=i!=null&&Ze(i)?Le.get(i):null;if(!Et(G)){G=null;for(var V=0;V<se.links.length&&!G;V++){var he=se.links[V],re=he.source===n?he.target:he.target===n?he.source:null;re&&Ze(re.id)&&Et(re)&&(G=re)}}var K,Re,Ae,be;if(G)Re=G.x,Ae=G.y,K=C&&Math.hypot(Re-C[0],Ae-C[1])>=1?Math.atan2(Ae-C[1],Re-C[0]):Math.random()*2*Math.PI,K+=(Math.random()-.5)*(Math.PI/1.5),be=G.radius+n.radius+4;else{var xe=en();Re=C?C[0]:0,Ae=C?C[1]:0,K=Math.random()*2*Math.PI,be=isFinite(xe.minX)?Math.hypot(xe.maxX-xe.minX,xe.maxY-xe.minY)/2+Math.max(Bt,30):Math.random()*10}if(n.x=Re+Math.cos(K)*be,n.y=Ae+Math.sin(K)*be,c&&G){var Be=Math.max(.6*Bt,3*(G.radius+n.radius))/1.5;n.vx=Math.cos(K)*Be,n.vy=Math.sin(K)*Be}}}function ou(n){var i=ne.alpha();ne.stop(),Ca(),Nt.nodes=Je,Nt.links=au(),wa(),ne.alpha(Math.max(i,n)),wn=qo(Je,He,Se),Rn(),ae()}function kl(){if(xt.length!==0){var n=xt;if(xt=[],Oe===null){for(var i=0;i<n.length;i++)n[i].resolve();return}for(var c=ru(),g=0,C=0;C<n.length;C++){var I=n[C],z=I.ids,H={nodes:[],whenSeen:I.whenSeen,pending:I.whenSeen,resolve:I.resolve};if(yt.push(H),I.whenSeen){hr.push({request:I,wait:H});continue}for(var G=0;G<z.length;G++){var V=z[G],he=Le.get(V);if(!(!he||Oe.has(V))){var re=!!I.pop;Ml(he,nu(I.from,V),re,!!I.centre,c),Oe.add(V),gr.add(V),ir.add(V);var K=gt.get(V);K.revealMs=Math.max(0,R(I.fade,tu)),K.revealPop=re,K.highlight=0,K.reveal=K.revealMs>0?0:1,K.reveal<1&&(mr=!0),H.nodes.push(K),g++}}}!Ot&&hr.length>0&&uu(),g!==0&&ou(.3)}}function au(){return ft.size===0?He:He.filter(function(n){return!ft.has(n.source)&&!ft.has(n.target)})}function uu(){var n=hr.shift(),i=new Map,c=[];function g(Un){var mt={};for(var vu in Un)mt[vu]=Un[vu];return delete mt.index,mt.vx=0,mt.vy=0,mt.fx=null,mt.fy=null,i.set(Un.id,mt),c.push(mt),mt}for(var C=[],I=0;I<ge.length;I++){var z=ge[I];if(Et(z)){var H=g(z);H.fx=z.x,H.fy=z.y,C.push([z,z.x,z.y])}}for(var G=[],V=n.request,he=0;he<V.ids.length;he++){var re=V.ids[he];!Le.has(re)||Oe.has(re)||i.has(re)||(g(Le.get(re)),G.push(re))}for(var K=new Map,Re=0;Re<se.links.length;Re++){var Ae=se.links[Re],be=Ae.source.id,xe=Ae.target.id;!i.has(be)||!i.has(xe)||(K.has(be)||K.set(be,[]),K.has(xe)||K.set(xe,[]),K.get(be).push(xe),K.get(xe).push(be))}for(var Be=ru(),dt=en(),un=new Set(C.map(function(Un){return Un[0].id})),$e=0;$e<G.length;$e++){for(var Ke=i.get(G[$e]),kn=nu(V.from,Ke.id),ze=un.has(kn)?i.get(kn):null,In=K.get(Ke.id)||[],Wt=0;Wt<In.length&&!ze;Wt++)un.has(In[Wt])&&(ze=i.get(In[Wt]));var ot;if(ze){ot=Be&&Math.hypot(ze.x-Be[0],ze.y-Be[1])>=1?Math.atan2(ze.y-Be[1],ze.x-Be[0]):Math.random()*2*Math.PI,ot+=(Math.random()-.5)*(Math.PI/1.5);var Pn=ze.radius+Ke.radius+4;Ke.x=ze.x+Math.cos(ot)*Pn,Ke.y=ze.y+Math.sin(ot)*Pn}else{ot=Math.random()*2*Math.PI;var Gn=isFinite(dt.minX)?Math.hypot(dt.maxX-dt.minX,dt.maxY-dt.minY)/2+Math.max(Bt,30):Math.random()*10;Ke.x=(Be?Be[0]:0)+Math.cos(ot)*Gn,Ke.y=(Be?Be[1]:0)+Math.sin(ot)*Gn}un.add(Ke.id)}for(var zt=[],ln=0;ln<se.links.length;ln++){var Nn=se.links[ln],Fr=i.get(Nn.source.id),On=i.get(Nn.target.id);Fr&&On&&zt.push({source:Fr,target:On})}var bo=ko(v,{nodes:c,links:zt,linkKeys:se.linkKeys},Qn);bo.stop(),bo.alpha(1),Ot={sim:bo,copyById:i,fresh:G,shown:C,job:n}}function Il(){if(Ot){var n=Ot.sim,i=performance.now()+d;do n.tick();while(n.alpha()>=o&&performance.now()<i);n.alpha()<o&&Pl()}}function Pl(){var n=Ot;Ot=null;for(var i=0,c=0,g=0;g<n.shown.length;g++)i+=n.shown[g][0].x-n.shown[g][1],c+=n.shown[g][0].y-n.shown[g][2];n.shown.length>0&&(i/=n.shown.length,c/=n.shown.length);for(var C=n.job.request,I=n.job.wait,z=0,H=0;H<n.fresh.length;H++){var G=n.fresh[H];if(!Oe.has(G)){var V=Le.get(G),he=n.copyById.get(G);V.x=he.x+i,V.y=he.y+c,V.vx=0,V.vy=0,Oe.add(G);var re=gt.get(G);re.revealMs=Math.max(0,R(C.fade,tu)),re.revealPop=!!C.pop,re.highlight=0,re.reveal=0,ft.add(re),I.nodes.push(re),z++}}I.pending=!1,z>0&&(ce==="scroll"?!Ee&&!Me&&(Ee=En()):tt||(tt=En()),ou(D)),hr.length>0&&uu(),ae()}function Gl(){var n=!1;ft.forEach(function(i){var c=i.screen,g=i.sim.radius*c.scale;c.x+g<0||c.y+g<0||c.x-g>Z||c.y-g>J||(ft.delete(i),i.reveal=i.revealMs>0?0:1,i.reveal<1&&(mr=!0),n=!0)}),n&&(Nt.links=au(),rt=!0)}function Nl(){for(var n=[],i=0;i<yt.length;i++){var c=yt[i],g=!c.pending&&c.nodes.every(function(C){return C.reveal>=1||ft.has(C)});g?c.resolve():n.push(c)}yt=n}function Ol(n){if(!mr)return!1;for(var i=!1,c=0;c<Je.length;c++){var g=Je[c];g.reveal>=1||ft.has(g)||(g.reveal=jt(g.reveal,1,n/g.revealMs),g.reveal<1&&(i=!0))}return mr=i,!0}var At=null;function iu(){At&&At!==Ft&&At!==ue&&(At.fx=null,At.fy=null),At=null}function Ul(n){var i=!1,c=Bn!==null&&Ze(Bn)?Le.get(Bn):null;if(!c||!Et(c)||!Ue||O||!(po>0)||c===Ft||c===ue){iu();return}At!==c&&iu(),At=c;var g=Ue[0],C=Ue[1];Ve&&(g=Z/2+Ve[0]*Math.tanh((g-Z/2)/Ve[0]),C=J/2+Ve[1]*Math.tanh((C-J/2)/Ve[1]));var I=Pt(g,C),z=I[0]-c.x,H=I[1]-c.y,G=Math.hypot(z,H);if(isFinite(G)&&G>=.5){var V=G*Rr(.04,n),he=po*n/1e3/Math.max(N.k,1e-9),re=Math.min(G,V,he);c.x+=z/G*re,c.y+=H/G*re,i=!0}if(Ve){var K=kr(Fe,c.x*N.k+N.x,c.y*N.k+N.y),Re=X(K.x,Z/2-Ve[0],Z/2+Ve[0]),Ae=X(K.y,J/2-Ve[1],J/2+Ve[1]);if(Re!==K.x||Ae!==K.y){var be=Pt(Re,Ae);isFinite(be[0])&&isFinite(be[1])&&(c.x=be[0],c.y=be[1],i=!0)}}if(c.fx=c.x,c.fy=c.y,!!i){ae();for(var xe=0;xe<He.length;xe++)if(He[xe].source.sim===c||He[xe].target.sim===c){tn(.05);break}}}function Wl(){if(Cn.length!==0){var n=Cn;Cn=[];for(var i=0;i<n.length;i++)try{U.onHover(n[i])}catch(c){console.error("[Graph] Director error:",c)}}}var vo={nodes:function(){return se.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return se.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return Le.has(n)&&Ze(n)},reveal:function(n,i,c){var g={ids:[].concat(n||[]),from:i,fade:c&&c.fade,pop:!!(c&&c.pop),centre:!!(c&&c.centre),whenSeen:!!(c&&c.whenSeen),resolve:null},C=new Promise(function(I){g.resolve=I});return xt.push(g),ae(),C},follow:function(n,i,c){Bn=n??null,po=R(i,120),Ve=E(c),ae()},lensOutside:function(n){n?We={box:E(n.box),pull:X(R(n.pull,qr),0,.9)}:We=null,Za(),ae()},magnify:function(n,i){var c=n==null?$r:X(R(n,$r),1,16),g=Math.max(0,R(i,ga));et={from:ct,to:c,t:0,ms:g},ae()},lensMode:function(){return ce},unfocus:function(){Sn=!1,nt=null,bt(null),fe=[0,0],ce==="scroll"&&(Me={at:yn,release:!0}),ae()},focus:function(n){if(n==null){vo.unfocus();return}var i=gt.get(n);if(!(!i||!Ze(n))){if(Sn=!0,bt(n),mo(),fe=[0,0],ce==="scroll"){var c=i.sim;Me={at:function(){return[c.x,c.y]},hold:!0}}else te.style.cursor=cr(Ue?rn(Ue):null);ae()}},setStableFit:function(n){Ba=!!n,ae()},pinLabel:function(n,i){var c=gt.get(n);c&&(c.labelPin=i===!1?0:typeof i=="number"?X(i,0,1):1,ae())},positions:function(){for(var n={},i=0;i<ge.length;i++)Et(ge[i])&&(n[ge[i].id]=[ge[i].x,ge[i].y]);return n},spacing:function(n){var i=Xn(n);i!==Rt&&(Rt=i,Bt=ha*Rt,Qn.linkDistance=Bt,Qn.lengthScale=Rt,ne.lengthScale(Rt),Sa.distance(Bt),tn(r),ae())},hovered:function(){return Se},allowZoom:function(n){Kn=ta&&!!n,Kn?te.addEventListener("wheel",dr,{passive:!1}):(te.removeEventListener("wheel",dr),Ce=null)}};function pr(n,i){!Le.has(n)&&Le.has(n+"/")&&(n=n+"/");var c=Le.get(n);!c||!Ze(n)||(i&&Ma(1),vo.focus(n),ce==="focus"&&(nt=c))}function lu(){pr(vn,!0)}function su(){pr(me,!1)}function zl(n){!ye||ye.ids[ye.at]===n||(ye.ids.splice(ye.at+1),ye.ids.push(n),ye.ids.length>y&&ye.ids.splice(0,ye.ids.length-y),ye.at=ye.ids.length-1)}function go(n){if(!ye)return-1;for(var i=Se===null&&n<0?ye.at+1:ye.at,c=i+n;c>=0&&c<ye.ids.length;c+=n){var g=ye.ids[c];if(g!==Se&&Le.has(g)&&Ze(g))return c}return-1}function cu(n){var i=go(n);i<0||(ye.at=i,pr(ye.ids[i],!1),Do())}function fu(){cu(-1)}function du(){cu(1)}function Do(){_n&&(_n.disabled=go(-1)<0),Fn&&(Fn.disabled=go(1)<0)}nl&&pr(me,!0),Do();var Ct=null,Ln=!1,vr=!1,gr=new Set;function mu(){return!vr&&ne.alpha()<o&&(vr=!0,mo()),vr}function Xl(){if(mu()){if(gr.size>0&&ne.alpha()<o&&(gr.clear(),Ln=!0),!rr||!(N.k>0)){Ct&&(Ct=null,ne.freeze(null));return}var n=En();if(!(Ct&&!Ln&&Math.abs(n[0]-Ct.x)*N.k<p*Z&&Math.abs(n[1]-Ct.y)*N.k<p*J&&Math.abs(N.k/Ct.k-1)<p)){Ln=!1;for(var i=h*Z/2/N.k,c=h*J/2/N.k,g=new Set,C=0;C<ge.length;C++){var I=ge[C];I===ue||I.id===Bn||ar.has(I.id)||gr.has(I.id)||(Math.abs(I.x-n[0])>i||Math.abs(I.y-n[1])>c)&&g.add(I.id)}Ct={x:n[0],y:n[1],k:N.k},ne.freeze(g)}}}var Mn=!1,_o=!1,an=performance.now(),Dr=!0;function Ut(){!_o||Mn||(_o=!1,an=performance.now()-m,requestAnimationFrame(Fo))}function ae(){rt=!0,Ut()}function hu(){pa(),Jn.forEach(Zr),ae()}document.addEventListener("themechange",hu);var _r=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){Dr=n[n.length-1].isIntersecting,Dr&&Ut()}):null;_r&&_r.observe(te);function Hl(){try{return je.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),pu(),A(M,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function Fo(n){if(!Mn){var i=X((n||performance.now())-an,0,50);an=n||performance.now(),Wl();var c=El(i);if(c&&(rt=!0),kl(),Ol(i)&&(rt=!0),Ul(i),Xl(),ue&&O){var g=Pt(O.last[0],O.last[1]),C=Math.hypot(g[0]-ue.x,g[1]-ue.y);C>l/Math.max(N.k,1e-9)&&(ho(!0),tn(.3)),ue.fx=ue.x=g[0],ue.fy=ue.y=g[1],Tn=[g[0],g[1]],ne.focusCentre(Tn),rt=!0}var I=!1;Ll();var z=Na(1,an);if(Gt()||ue){var H=Na(0,an),G=z;ne.settle(H,G);var V=u/Math.max(N.k,1e-9);I=H===0&&G===0&&!ne.focusOutOfBounds(V)}else ne.settle(1,z),z===0&&(I=!0,ne.alpha(0));if(!I&&ne.alpha()>=ne.alphaMin()&&(ne.tick(),Sl(an),rt=!0),Il(),mu(),tr&&(tr=!1,vl(),rt=!0),(rt||so)&&Dr&&Hl()){rt=!1,Ii(Je,N,Fe,ml),ft.size>0&&Gl(),yt.length>0&&Nl();var he=i/fl,re=Se!==null?1:0;ur=jt(ur,re,he),so=Pi(Je,He,he)||ur!==re,Nt.hoveredId=Se,Nt.hoverAmount=Ie(0,1,ur),Nt.labelOpacity=Ie(0,1,Zn),Oi(Nt,eu),je.render(eu)}if(!Mn){var K=Dr&&(rt||so)||c||xt.length>0||Ot!==null||Cn.length>0||tr||!I&&ne.alpha()>=ne.alphaMin();K?requestAnimationFrame(Fo):_o=!0}}}if(typeof U.attach=="function")try{U.attach(vo)}catch(n){console.error("[Graph] Director error:",n)}function pu(){Mn=!0,ne.stop();for(var n=0;n<yt.length;n++)yt[n].resolve();for(var i=0;i<xt.length;i++)xt[i].resolve();yt=[],xt=[],te.removeEventListener("pointerdown",Xa),te.removeEventListener("pointermove",Ha),te.removeEventListener("pointerup",fr),te.removeEventListener("pointercancel",fr),te.removeEventListener("pointerleave",Ka),te.removeEventListener("wheel",dr),jr&&jr.removeEventListener("click",lu),Vr&&Vr.removeEventListener("click",su),_n&&_n.removeEventListener("click",fu),Fn&&Fn.removeEventListener("click",du),window.removeEventListener("pointermove",qa),document.documentElement.removeEventListener("mouseleave",Ja),document.removeEventListener("themechange",hu),_r&&_r.disconnect(),je.destroy()}return Fo(),pu}var Ne=[],Qe=[],Kt=0,_e=0;function Qo(){for(var M=0;M<Ne.length;M++)Ne[M]();Ne=[]}function Pr(){_e++;for(var M=0;M<Qe.length;M++)Qe[M]();Qe=[]}var vt=[],mn=[],Yn=null,jn=null,Vn=null;function Qi(M,Q){for(var Y=M.composedPath?M.composedPath():[M.target],U=0;U<Y.length;U++)if(Y[U].matches&&Y[U].matches(Q))return!0;return!1}function Gr(){Pr();for(var M=0;M<vt.length;M++){vt[M].classList.remove("active");var Q=vt[M].closest(".sidebar");Q&&(Q.style.zIndex="")}}function hn(){for(var M=0;M<vt.length;M++)if(vt[M].classList.contains("active"))return!0;return!1}function Nr(){Pr();for(var M=_e,Q=F(),Y=0;Y<vt.length;Y++){var U=vt[Y];U.classList.add("active");var Te=U.closest(".sidebar");Te&&(Te.style.zIndex="1");var me=U.querySelector(".global-graph-container");me&&(function(Or){Xe(Or,Q,void 0).then(function(ut){M!==_e?ut():Qe.push(ut)}).catch(function(ut){console.error("[Graph] Global render error:",ut)})})(me)}}function Zo(){hn()?Gr():Nr()}function Jo(){Qo();var M=++Kt,Q=F();Ge(qe(Q));for(var Y=document.querySelectorAll(".graph-container"),U=0;U<Y.length;U++)(function(Te){Xe(Te,Q,M).then(function(me){M===Kt&&Ne.push(me)}).catch(function(me){console.error("[Graph] Local render error:",me)})})(Y[U])}function $n(M){var Q=M.detail?M.detail.url:F();if(Ge(qe(Q)),Jo(),vt=Array.from(document.querySelectorAll(".global-graph-outer")),Vn)for(var Y=0;Y<mn.length;Y++)mn[Y].removeEventListener("click",Vn);mn=Array.from(document.querySelectorAll(".global-graph-icon")),Vn=function(){Zo()};for(var Y=0;Y<mn.length;Y++)mn[Y].addEventListener("click",Vn);Yn&&document.removeEventListener("click",Yn),Yn=function(U){hn()&&!Qi(U,".global-graph-container, .global-graph-icon")&&Gr()},document.addEventListener("click",Yn),jn&&document.removeEventListener("keydown",jn),jn=function(U){if(U.key==="Escape"){hn()&&Gr();return}U.key==="g"&&(U.ctrlKey||U.metaKey)&&!U.shiftKey&&(U.preventDefault(),Zo())},document.addEventListener("keydown",jn),hn()&&Nr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){$n({detail:{url:F()}})}):$n({detail:{url:F()}}),document.addEventListener("prenav",function(){Qo(),Pr()}),document.addEventListener("nav",$n),document.addEventListener("render",$n),window.quartzGraph={version:1,recolours:!0,render:function(M,Q,Y){return Xe(M,Q,void 0,Y||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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
  historyButtons: false,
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
  // current page, highlighted, with buttons that go to the home page and back to it, and back and
  // forward through the nodes highlighted.
  globalGraph: {
    ...localGraphDefaults,
    drag: true,
    depth: -1,
    focusNodes: true,
    zoom: true,
    homeButton: true,
    locateButton: true,
    historyButtons: true,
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