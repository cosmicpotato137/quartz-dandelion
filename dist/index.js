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
var graph_default = ".graph-tags-toggle, .graph > .graph-outer > .global-graph-icon {\n  cursor: pointer;\n  background: none;\n  border: none;\n  color: var(--dark);\n  opacity: 0.5;\n  width: 24px;\n  height: 24px;\n  position: absolute;\n  padding: 0.2rem;\n  margin: 0.3rem;\n  top: 0;\n  right: 0;\n  border-radius: 4px;\n  transition: background-color 0.5s ease;\n}\n.graph-tags-toggle:hover, .graph > .graph-outer > .global-graph-icon:hover {\n  background-color: var(--lightgray);\n}\n\n.page > #quartz-body .sidebar.right > .graph {\n  max-height: none;\n}\n\n.graph > h3 {\n  font-size: 1rem;\n  margin: 0;\n}\n.graph > .graph-outer {\n  border-radius: 5px;\n  border: 1px solid var(--lightgray);\n  box-sizing: border-box;\n  width: min(100%, 24rem);\n  aspect-ratio: 1;\n  margin: 0.5em 0;\n  position: relative;\n  overflow: hidden;\n}\n.graph > .graph-outer[style*=height]:not([style*=width]) {\n  width: 100%;\n}\n.graph > .graph-outer .graph-tags-toggle {\n  right: calc(24px + 0.3rem);\n}\n.graph > .global-graph-outer {\n  position: fixed;\n  z-index: 9999;\n  left: 0;\n  top: 0;\n  width: 100vw;\n  height: 100%;\n  backdrop-filter: blur(4px);\n  display: none;\n  overflow: hidden;\n}\n.graph > .global-graph-outer.active {\n  display: inline-block;\n}\n.graph > .global-graph-outer > .global-graph-container {\n  border: 1px solid var(--lightgray);\n  background-color: var(--light);\n  border-radius: 5px;\n  box-sizing: border-box;\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  width: min(80vw, 80vh);\n  height: min(80vw, 80vh);\n  max-width: 100vw;\n  max-height: 100vh;\n}\n@media all and (max-width: 800px) {\n  .graph > .global-graph-outer > .global-graph-container {\n    width: min(90vw, 80vh);\n    height: min(90vw, 80vh);\n  }\n}\n\n.graph-container {\n  width: 100%;\n  height: 100%;\n  position: relative;\n}\n\n.graph-tags-toggle > svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.graph-tags-toggle .graph-tags-toggle-slash {\n  display: none;\n}\n.graph-tags-toggle[aria-pressed=true] .graph-tags-toggle-slash {\n  display: inline;\n}";

// src/components/scripts/graph.inline.ts
var graph_inline_default = 'var ys=Object.defineProperty;var Es=(e,t,r)=>t in e?ys(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var ir=(e,t,r)=>Es(e,typeof t!="symbol"?t+"":t,r);var Pl=Object.hasOwnProperty;var Ko,he,qo,As,Et,Yo,Qo,Jo,ou,lr,Nn,Zo,lu,iu,su,Cs,ea={},fr=[],Ss=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,hr=Array.isArray;function dt(e,t){for(var r in t)e[r]=t[r];return e}function cu(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function au(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++qo,__i:-1,__u:0};return a==null&&he.vnode!=null&&he.vnode(i),i}function dn(e){return e.children}function cr(e,t){this.props=e,this.context=t}function fn(e,t){if(t==null)return e.__?fn(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?fn(e):null}function Rs(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=dt({},t);i.__v=t.__v+1,he.vnode&&he.vnode(i),ua(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??fn(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,Ms(o,i,a),t.__e=t.__=null,i.__e!=r&&ta(i)}}function ta(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),ta(e)}function jo(e){(!e.__d&&(e.__d=!0)&&Et.push(e)&&!dr.__r++||Yo!=he.debounceRendering)&&((Yo=he.debounceRendering)||Qo)(dr)}function dr(){try{for(var e,t=1;Et.length;)Et.length>t&&Et.sort(Jo),e=Et.shift(),t=Et.length,Rs(e)}finally{Et.length=dr.__r=0}}function na(e,t,r,o,a,i,s,c,d,h,m){var u,f,g,_,b,y,E,L=o&&o.__k||fr,A=t.length;for(d=ws(r,t,L,d,A),u=0;u<A;u++)(g=r.__k[u])!=null&&(f=g.__i!=-1&&L[g.__i]||ea,g.__i=u,y=ua(e,g,f,a,i,s,c,d,h,m),_=g.__e,g.ref&&f.ref!=g.ref&&(f.ref&&fu(f.ref,null,g),m.push(g.ref,g.__c||_,g)),b==null&&_!=null&&(b=_),(E=!!(4&g.__u))||f.__k===g.__k?(d=ra(g,d,e,E),E&&f.__e&&(f.__e=null)):typeof g.type=="function"&&y!==void 0?d=y:_&&(d=_.nextSibling),g.__u&=-7);return r.__e=b,d}function ws(e,t,r,o,a){var i,s,c,d,h,m=r.length,u=m,f=0;for(e.__k=new Array(a),i=0;i<a;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[i]=au(null,s,null,null,null):hr(s)?s=e.__k[i]=au(dn,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[i]=au(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[i]=s,d=i+f,s.__=e,s.__b=e.__b+1,c=null,(h=s.__i=Ts(s,r,d,u))!=-1&&(u--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(a>m?f--:a<m&&f++),typeof s.type!="function"&&(s.__u|=4)):h!=d&&(h==d-1?f--:h==d+1?f++:(h>d?f--:f++,s.__u|=4))):e.__k[i]=null;if(u)for(i=0;i<m;i++)(c=r[i])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=fn(c)),ia(c,c));return o}function ra(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=ra(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=fn(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Ts(e,t,r,o){var a,i,s,c=e.key,d=e.type,h=t[r],m=h!=null&&(2&h.__u)==0;if(h===null&&c==null||m&&c==h.key&&d==h.type)return r;if(o>(m?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((h=t[s=a>=0?a--:i++])!=null&&(2&h.__u)==0&&c==h.key&&d==h.type)return s}return-1}function Vo(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Ss.test(t)?r:r+"px"}function sr(e,t,r,o,a){var i,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Vo(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Vo(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Zo,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[Nn]=o[Nn]:(r[Nn]=lu,e.addEventListener(t,i?su:iu,i)):e.removeEventListener(t,i?su:iu,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function $o(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[lr]==null)t[lr]=lu++;else if(t[lr]<r[Nn])return;return r(he.event?he.event(t):t)}}}function ua(e,t,r,o,a,i,s,c,d,h){var m,u,f,g,_,b,y,E,L,A,x,w,N,F,v,R,T=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),i=[c=t.__e=r.__e]),(m=he.__b)&&m(t);e:if(typeof T=="function"){u=s.length;try{if(L=t.props,A=T.prototype&&T.prototype.render,x=(m=T.contextType)&&o[m.__c],w=m?x?x.props.value:m.__:o,r.__c?E=(f=t.__c=r.__c).__=f.__E:(A?t.__c=f=new T(L,w):(t.__c=f=new cr(L,w),f.constructor=T,f.render=Bs),x&&x.sub(f),f.state||(f.state={}),f.__n=o,g=f.__d=!0,f.__h=[],f._sb=[]),A&&f.__s==null&&(f.__s=f.state),A&&T.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=dt({},f.__s)),dt(f.__s,T.getDerivedStateFromProps(L,f.__s))),_=f.props,b=f.state,f.__v=t,g)A&&T.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),A&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(A&&T.getDerivedStateFromProps==null&&L!==_&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(L,w),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(L,f.__s,w)===!1){t.__v!=r.__v&&(f.props=L,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(P){P&&(P.__=t)}),fr.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&s.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(L,f.__s,w),A&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(_,b,y)})}if(f.context=w,f.props=L,f.__P=e,f.__e=!1,N=he.__r,F=0,A)f.state=f.__s,f.__d=!1,N&&N(t),m=f.render(f.props,f.state,f.context),fr.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,N&&N(t),m=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++F<25);f.state=f.__s,f.getChildContext!=null&&(o=dt(dt({},o),f.getChildContext())),A&&!g&&f.getSnapshotBeforeUpdate!=null&&(y=f.getSnapshotBeforeUpdate(_,b)),v=m!=null&&m.type===dn&&m.key==null?aa(m.props.children):m,c=na(e,hr(v)?v:[v],t,r,o,a,i,s,c,d,h),f.base=t.__e,t.__u&=-161,f.__h.length&&s.push(f),E&&(f.__E=f.__=null)}catch(P){if(s.length=u,t.__v=null,d||i!=null){if(P.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),t.__e=c}else if(i!=null)for(R=i.length;R--;)cu(i[R])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),P.then||oa(t),he.__e(P,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=Ls(r.__e,t,r,o,a,i,s,d,h);return(m=he.diffed)&&m(t),128&t.__u?void 0:c}function oa(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(oa))}function Ms(e,t,r){for(var o=0;o<r.length;o++)fu(r[o],r[++o],r[++o]);he.__c&&he.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){he.__e(i,a.__v)}})}function aa(e){return typeof e!="object"||e==null||e.__b>0?e:hr(e)?e.map(aa):e.constructor!==void 0?null:dt({},e)}function Ls(e,t,r,o,a,i,s,c,d){var h,m,u,f,g,_,b,y=r.props||ea,E=t.props,L=t.type;if(L=="svg"?a="http://www.w3.org/2000/svg":L=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(h=0;h<i.length;h++)if((g=i[h])&&"setAttribute"in g==!!L&&(L?g.localName==L:g.nodeType==3)){e=g,i[h]=null;break}}if(e==null){if(L==null)return document.createTextNode(E);e=document.createElementNS(a,L,E.is&&E),c&&(he.__m&&he.__m(t,i),c=!1),i=null}if(L==null)y===E||c&&e.data==E||(e.data=E);else{if(i=L=="textarea"&&E.defaultValue!=null?null:i&&Ko.call(e.childNodes),!c&&i!=null)for(y={},h=0;h<e.attributes.length;h++)y[(g=e.attributes[h]).name]=g.value;for(h in y)g=y[h],h=="dangerouslySetInnerHTML"?u=g:h=="children"||h in E||h=="value"&&"defaultValue"in E||h=="checked"&&"defaultChecked"in E||sr(e,h,null,g,a);for(h in E)g=E[h],h=="children"?f=g:h=="dangerouslySetInnerHTML"?m=g:h=="value"?_=g:h=="checked"?b=g:c&&typeof g!="function"||y[h]===g||sr(e,h,g,y[h],a);if(m)c||u&&(m.__html==u.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[];else if(u&&(e.innerHTML=""),na(t.type=="template"?e.content:e,hr(f)?f:[f],t,r,o,L=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,s,i?i[0]:r.__k&&fn(r,0),c,d),i!=null)for(h=i.length;h--;)cu(i[h]);c&&L!="textarea"||(h="value",L=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[h]||L=="progress"&&!_||L=="option"&&_!=y[h])&&sr(e,h,_,y[h],a),h="checked",b!=null&&b!=e[h]&&sr(e,h,b,y[h],a))}return e}function fu(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){he.__e(a,r)}}function ia(e,t,r){var o,a;if(he.unmount&&he.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||fu(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){he.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&ia(o[a],t,r||typeof e.type!="function");r||cu(e.__e),e.__c=e.__=e.__e=void 0}function Bs(e,t,r){return this.constructor(e,r)}Ko=fr.slice,he={__e:function(e,t,r,o){for(var a,i,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),s=a.__d),s)return a.__E=a}catch(c){e=c}throw e}},qo=0,As=function(e){return e!=null&&e.constructor===void 0},cr.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=dt({},this.state),typeof e=="function"&&(e=e(dt({},r),this.props)),e&&dt(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),jo(this))},cr.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),jo(this))},cr.prototype.render=dn,Et=[],Qo=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Jo=function(e,t){return e.__v.__b-t.__v.__b},dr.__r=0,ou=Math.random().toString(8),lr="__d"+ou,Nn="__a"+ou,Zo=/(PointerCapture)$|Capture$/i,lu=0,iu=$o(!1),su=$o(!0),Cs=0;function At(e){let t=Ns(Is(e,"index"),!0);return t.length===0?"/":t}function sa(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function du(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function mr(e,t){let r=t??du(),o=e.startsWith("/")?e:"/"+e;return r+o}function Ps(e,t){return e===t||e.endsWith("/"+t)}function Is(e,t){return Ps(e,t)&&(e=e.slice(0,-t.length)),e}function Ns(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function la(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function ca(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function pr(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Xt(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function hu(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function V(e,t,r){return Math.min(r,Math.max(t,e))}function me(e,t,r){return e+(t-e)*r}function Se(e,t,r){let o=V((r-e)/(t-e),0,1);return o*o*(3-2*o)}function mu(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Gs(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var ga=8;function Us(e,t,r,o=ga){let a=t,i=r,s=-1,c=-1;for(let d=0;d<r;d++){let h=d*t*4;for(let m=0;m<t;m++)e[h+m*4+3]<=o||(m<a&&(a=m),m>s&&(s=m),d<i&&(i=d),c=d)}return s<0?null:{x:a,y:i,width:s-a+1,height:c-i+1}}var Os=4096*4096;function Da(e,t,r=1){let o=V(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>Os;)a/=2;return a}function Ws(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function fa(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var Hs={disc:.9,diamond:1},Xs=.98;function zs(e,t,r,o,a=ga){let i=Us(e,t,r,a);if(!i)return null;let s=i.x+i.width/2,c=i.y+i.height/2,d=0,h=0;for(let m=i.y;m<i.y+i.height;m++){let u=m*t*4,f=Math.abs(m+.5-c)+.5;for(let g=i.x;g<i.x+i.width;g++){if(e[u+g*4+3]<=a)continue;h++;let _=Math.abs(g+.5-s)+.5,b=o==="diamond"?_+f:Math.hypot(_,f);b>d&&(d=b)}}return{bounds:i,cover:h/(i.width*i.height),reach:d}}function Ys(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*Hs[e.shape]}var vr=128;function _a(e,t,r){let o=Ws(e),a=o?o[0]/o[1]:1,i=a>=1?vr:Math.max(1,Math.round(vr*a)),s=a>=1?Math.max(1,Math.round(vr/a)):vr,c={x:0,y:0,width:i,height:s},d=fa(i,s,{willReadFrequently:!0}),h=fa(t,t);if(!d||!h)return null;try{d[1].drawImage(e,0,0,i,s)}catch{return null}let m=null;try{m=zs(d[1].getImageData(0,0,i,s).data,i,s,r.shape)}catch{}let u,f,g;if(m&&m.cover<Xs&&m.reach>0)u=t/2*Ys(r)/m.reach,f=m.bounds.x+m.bounds.width/2,g=m.bounds.y+m.bounds.height/2;else{let _=Gs(m?m.bounds:c);u=t/_.width,f=_.x+_.width/2,g=_.y+_.height/2}try{h[1].drawImage(e,t/2-f*u,t/2-g*u,i*u,s*u)}catch{return null}return h[0]}var js={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function da(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=js[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var ha=512;function ma(e){return String(Math.round(e*1e3)/1e3)}function Vs(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,i=e.slice(o,a),s=new Map;for(let f of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=da(s.get("width")),d=da(s.get("height"));if(c!==null&&d!==null)return e;let h=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),m=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;m!==null?c!==null?d=c/m:d!==null?c=d*m:(c=m>=1?ha:ha*m,d=c/m):(c=c??300,d=d??150);let u=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${ma(c)}" height="${ma(d)}"`);return e.slice(0,o)+u+e.slice(a)}function $s(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Ks(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if($s(e,r.type)){let o=Vs(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function pa(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var va=new Map;function Fa(e){let t=va.get(e);return t||(t=Ks(e).then(r=>pa(r,!1),()=>pa(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),va.set(e,t)),t}function qs(e,t,r){let o=e.map((m,u)=>u).sort((m,u)=>(t[u]??0)-(t[m]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),s=0,c=0,d=0,h=0;for(let m of o){let u=e[m]??0,f=t[m]??0;s>0&&s+u>r&&(c+=d,s=0,d=0),a[m]=s,i[m]=c,s+=u,d=Math.max(d,f),h=Math.max(h,s)}return{x:a,y:i,width:h,height:c+d}}var Qs=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Js(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function ba(e,t,r){let o=[],a=[],i=0;for(let s of e){let c=a.length>0&&s.spaced?r+s.width:s.width;a.length>0&&i+c>t?(o.push(a),a=[s],i=s.width):(a.push(s),i+=c)}return a.length>0&&o.push(a),o}function Zs(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let c=[];if(r(s)<=t)c.push(s);else for(let d of s.match(Qs)??[s])r(d)<=t?c.push(d):c.push(...Js(d));c.forEach((d,h)=>o.push({text:d,width:r(d),spaced:h===0}))}if(o.length===0)return[e];let a=r(" "),i=ba(o,t,a);if(i.length>1){let s=0,c=0;for(let m of o)s+=m.width,c=Math.max(c,m.width);let d=Math.max(c,s/i.length),h=t;for(let m=0;m<20&&h-d>.25;m++){let u=(d+h)/2,f=ba(o,u,a);f.length<=i.length?(i=f,h=u):d=u}}return i.map(s=>s.map((c,d)=>d>0&&c.spaced?" "+c.text:c.text).join(""))}var gr=4;function xa(e,t,r,o,a,i=2,s=0){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,i)*Math.max(o,1)),m=null;for(;;){let u=t*h;d.font=`${u}px ${r}`;let f=d.measureText("Mg"),g=f.fontBoundingBoxAscent||u*.8,_=f.fontBoundingBoxDescent||u*.25,b=Math.ceil(g+_),y=Math.min(b,Math.ceil(u*1.2)),E=F=>d.measureText(F).width;m??(m=e.map(F=>Zs(F,s*h,E)));let L=m.map(F=>F.map(v=>Math.ceil(E(v)))),A=L.map(F=>Math.max(0,...F)),x=m.map(F=>b+(F.length-1)*y),w=qs(A.map(F=>F+2*gr),x.map(F=>F+2*gr),a);if((w.width>a||w.height>a)&&h>.25){h*=.75;continue}c.width=V(w.width,1,a),c.height=V(w.height,1,a),d.font=`${u}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let N=m.map((F,v)=>{let R=(w.x[v]??0)+gr,T=(w.y[v]??0)+gr,P=A[v]??0,q=x[v]??0;return F.forEach((C,B)=>{let $=Math.round((P-(L[v]?.[B]??P))/2);d.fillText(C,R+$,T+B*y+g)}),{u0:R/c.width,v0:T/c.height,u1:(R+P)/c.width,v1:(T+q)/c.height,w:P/h,h:q/h}});return{canvas:c,rects:N}}}var Dr={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:20,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},ya={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function pu(e){return(Math.pow(.01,1-V(e,0,1))-.01)/(1-.01)}function Ea(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Aa(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Ca(e,t){return V(Math.log2(e)+1-t,0,1)}function wa(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:s}=e,c=e.hideTags===!0,d=e.showTags&&!c,h=v=>c&&v!==o&&v.startsWith("tags/"),m=[],u=new Set,f=new Set,g=new Set([...t.keys()].filter(v=>!h(v)));function _(v,R){let T=v+`\n`+R;v===R||u.has(T)||(u.add(T),m.push({source:v,target:R}))}t.forEach((v,R)=>{if(g.has(R)){for(let T of v.links??[]){let P=At(T);g.has(P)&&_(R,P)}if(d)for(let T of v.tags??[]){if(i.includes(T))continue;let P=At("tags/"+T);f.add(P),_(R,P)}}});let b=new Map;for(let v in r){let R=At(v);if(g.has(R))for(let T of r[v]??[])!T||typeof T.url!="string"||(b.has(T.url)||b.set(T.url,T.text||T.url),_(R,T.url))}let y=new Map;for(let v of m)y.set(v.source,(y.get(v.source)??0)+1),y.set(v.target,(y.get(v.target)??0)+1);let E=new Set;if(a>=0){let v=[o],R=new Set([o]);for(let T=0;T<=a&&v.length>0;T++){let P=[];for(let q of v){E.add(q);for(let C of m)C.source===q&&!R.has(C.target)&&(R.add(C.target),P.push(C.target)),C.target===q&&!R.has(C.source)&&(R.add(C.source),P.push(C.source))}v=P}}else g.forEach(v=>E.add(v)),f.forEach(v=>E.add(v)),b.forEach((v,R)=>E.add(R));let L=e.linkImages??{},A=e.imageSize??1,x=v=>{let R=Object.prototype.hasOwnProperty.call(L,v)?L[v]:void 0;return typeof R=="string"&&R!==""?R:void 0},w=[],N=new Map;E.forEach(v=>{let R=b.has(v),T=!R&&v.startsWith("tags/"),P=R?b.get(v)??v:T?"#"+v.substring(5):t.get(v)?.title||v,q=x(v),C=Aa(y.get(v)??0,s),B={id:v,text:P,external:R,tag:T,radius:q?C*A:C};q&&(B.image=q),w.push(B),N.set(v,B)});let F=[];for(let v of m){let R=N.get(v.source),T=N.get(v.target);R&&T&&F.push({source:R,target:T})}return{nodes:w,links:F,linkKeys:u}}function Ta(e,t,r,o){return e*(1-t*Math.max(r,o))}function el(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function Sa(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,s)=>{o[s]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,s)=>o[s]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function Ra(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(c=>{let d=e();return d.initialize?.(c,o),d})}let s=(c=>{for(let d of a)d(c)});return s.initialize=(c,d)=>{t=c,d&&(o=d),i()},s.setGroups=c=>{r=c,i()},s}function tl(e){let t=[],r=new Set,o=null,a=(i=>{let s=e*i;for(let c of t){let d=o!==null&&r.has(c.id)?o:null;c.vx=(c.vx??0)+((d?d[0]:0)-(c.x??0))*s,c.vy=(c.vy??0)+((d?d[1]:0)-(c.y??0))*s}});return a.initialize=i=>{t=i},a.setFocus=(i,s)=>{r=i,o=i.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},a}function vu(e,t,r){return e>t?r>0?1-Se(t,t+r,e):0:1}function nl(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let s of e){let c=t.has(s.id)?r:o;s.vx=(s.vx??0)*c,s.vy=(s.vy??0)*c}});return a.initialize=i=>{e=i},a.setFactors=(i,s,c)=>{t=i,r=V(s,0,1),o=V(c,0,1)},a}function Ma(e,t,r,o){let a=[],i=(s=>{if(t())for(let c of a){let[d,h]=r(c);d!==0&&(c.vx=(c.vx??0)+d*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return i.initialize=s=>{a=s},i.outside=(s=0)=>{if(!t())return!1;for(let c of a){let[d,h]=r(c);if(o(d,h,s))return!0}return!1},i}function rl(e=.25){let t=new Set,r=null,o=[0,0],i=Ma(e,()=>r!==null,s=>{if(o[0]=0,o[1]=0,!r||s.fx!=null||!t.has(s.id))return o;let c=s.x??0,d=s.y??0;return o[0]=V(c,r[0],r[2])-c,o[1]=V(d,r[1],r[3])-d,o},(s,c,d)=>Math.abs(s)>d||Math.abs(c)>d);return i.setBounds=(s,c)=>{t=s,r=s.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},i}function ul(){let e=new Set,t=(r=>{e.forEach(o=>{o.vx=0,o.vy=0})});return t.setStill=r=>{e=r},t}function ol(e,t,r){let a=r*r,i=[],s=null,c=Math.random,d=null,h=0,m=()=>(c()-.5)*1e-6;function u(_){let b=0;if(_.length){let y=0,E=0,L=0;for(let A=0;A<4;A++){let x=_[A],w=x?Math.abs(x.value):0;x&&w&&(b+=x.value,y+=w,E+=w*x.x,L+=w*x.y)}_.x=E/y,_.y=L/y}else{let y=_;_.x=_.data.x??0,_.y=_.data.y??0;do b+=t;while(y=y.next)}_.value=b}function f(_,b,y,E){if(!_.value||!d)return!0;let L=_.x-(d.x??0),A=_.y-(d.y??0),x=E-b,w=L*L+A*A;if(x*x/.81<w)return L===0&&(L=m(),w+=L*L),A===0&&(A=m(),w+=A*A),w<a&&(w=Math.sqrt(a*w)),d.vx=(d.vx??0)+L*_.value*h/w,d.vy=(d.vy??0)+A*_.value*h/w,!0;if(_.length)return!1;L===0&&(L=m(),w+=L*L),A===0&&(A=m(),w+=A*A),w<a&&(w=Math.sqrt(a*w));let N=_;do{let F=t*h/w;d.vx=(d.vx??0)+L*F,d.vy=(d.vy??0)+A*F}while(N=N.next);return!1}let g=(_=>{if(s){h=_;for(let b of i)d=b,s.visit(f);d=null}});return g.initialize=(_,b)=>{b&&(c=b)},g.setNodes=(_,b)=>{i=b.length>0?_:[],s=b.length>0?e.quadtree(b,y=>y.x??0,y=>y.y??0).visitAfter(u):null},g}function La(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),i=Math.max(t.shown,a),s=f=>Math.max(1,Math.floor(t.fits(f))||0);if(s(i)>=e){let f=a,g=i;if(s(f)>=e)return[{radius:f,count:e}];for(let _=0;_<30;_++){let b=(f+g)/2;s(b)>=e?g=b:f=b}return[{radius:g,count:e}]}let c=f=>{let g=t.next?t.next(f):NaN;return Math.max(f+o,Number.isFinite(g)?g:0)},d=[i];for(;;){let f=d[d.length-1];if(c(a)>f)break;let g=a,_=f;for(let b=0;b<30;b++){let y=(g+_)/2;c(y)<=f?g=y:_=y}d.push(g)}let h=[],m=e;for(let f=d.length-1;f>=0&&m>0;f--){let g=Math.min(m,s(d[f]));h.push({radius:d[f],count:g}),m-=g}let u=Math.max(i+o,t.hidden||0);for(;m>0;){let f=Math.min(m,Math.max(1,Math.floor(2*Math.PI*u/o)));h.push({radius:u,count:f}),m-=f,u+=o}return h}function Ba(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,s=e.y??0,c=t.map(_=>({id:_.id,theta:Math.atan2((_.y??0)-s,(_.x??0)-i)})).sort((_,b)=>_.theta-b.theta),d=r.filter(_=>_>0),h=d.reduce((_,b)=>_+b,0),m=[];d.forEach((_,b)=>{for(let y=0;y<_;y++)m.push({at:(y+(b+.5)/d.length)/_,ring:b})});for(let _=h;_<a;_++)m.push({at:(_-h+.5)/Math.max(a-h,1),ring:d.length-1});m.sort((_,b)=>_.at-b.at);let u=0,f=0;c.forEach((_,b)=>{let y=2*Math.PI*m[b].at;u+=Math.cos(_.theta-y),f+=Math.sin(_.theta-y)});let g=Math.hypot(u,f)>1e-9?Math.atan2(f,u):0;return c.forEach((_,b)=>{o.set(_.id,{angle:g+2*Math.PI*m[b].at,ring:Math.max(m[b].ring,0)})}),o}function al(e=.1){let t=null,r=null,o=[],a=[0,0],s=Ma(e,()=>t!==null&&r!==null,c=>{a[0]=0,a[1]=0;let d=t&&r&&c.fx==null?r.get(c.id):void 0;if(!d||!t)return a;let h=o[d.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*h-(c.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*h-(c.y??0),a},(c,d,h)=>Math.hypot(c,d)>h);return s.setRing=(c,d,h)=>{let m=c&&d&&d.size>0&&h.length>0&&h.every(u=>Number.isFinite(u)&&u>=0);t=m?c:null,r=m?d:null,o=m?h:[]},s}function gu(e,t,r){let o=Sa(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((A,x)=>o[x]),i=Ra(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),s=tl(r.centreStrength),c=new Set,d=Ra(()=>e.forceCollide(A=>Math.max(60,A.radius)).strength(.5)),h=ol(e,r.chargeStrength,30),m=nl(),u=al(),f=rl(),g=ul(),_=null,b=new Set,y=new Set,E=e.forceSimulation(t.nodes).force("charge",i).force("stillCharge",h).force("centre",s).force("link",a).force("collide",d).force("settle",m).force("ring",u).force("bounds",f).force("hold",g);function L(){let A=new Set;if(y.size>0)for(let F of t.nodes)y.has(F.id)&&!c.has(F.id)&&F.fx==null&&A.add(F);let x=A.size>0?t.nodes.filter(F=>!A.has(F)):t.nodes,w=el(x,b);i.setGroups(w),d.setGroups(w);let N=b.size>0?x.filter(F=>!b.has(F.id)):x;h.setNodes(N,[...A]),g.setStill(A),o=Sa(t.links,b,r.linkStrength),A.size>0&&t.links.forEach((F,v)=>{A.has(F.source)&&A.has(F.target)&&(o[v]=0)}),a.strength((F,v)=>o[v])}return E.isolate=(A,x=!0)=>{c=A,s.setFocus(c,null),m.setFactors(c,1,1),f.setBounds(c,_);let w=x?A:new Set;y.size===0&&w.size===b.size&&[...w].every(N=>b.has(N))||(b=w,L())},E.freeze=A=>{let x=A??new Set;x.size===0&&y.size===0||(y=x,L())},E.focusCentre=A=>{s.setFocus(c,A)},E.settle=(A,x)=>{m.setFactors(c,A,x)},E.focusBounds=A=>{_=A,f.setBounds(c,_)},E.focusOutOfBounds=(A=0)=>f.outside(A),E.focusRing=(A,x,w)=>{u.setRing(A,x,w)},E.focusOffRing=(A=0)=>u.outside(A),E}function hn(e){return Math.min(e.margin,e.width/2,e.height/2)}function Ia(e,t,r){let o=hn(e);return[V(t,o,e.width-o),V(r,o,e.height-o)]}function Na(e,t,r){let o=hn(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function Ga(e,t){return Math.max(e==="focus"?.05:1,t)}function Ua(e){return Ga(e.mode,e.magnification)}var Du={m:1,a:0};function Oa(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Du.m=Ga(e.mode,t.magnification),Du.a=Math.min(1,t.amount),Du)}function _r(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function ka(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function Pa(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function il(e,t){return e*t/((e-1)*t+1)}function sl(e,t,r){let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function mn(e,t,r,o={x:0,y:0,scale:1}){let a=Ua(e),i=Oa(e),s=t-e.cx,c=r-e.cy,d=Math.hypot(s,c);if(d<1e-9){let _=b=>b<1?1/b:b;return o.x=e.cx,o.y=e.cy,o.scale=i?me(_(a),_(i.m),i.a):_(a),o}let h=s/d,m=c/d,u=Na(e,h,m),f=d/u,g;if(e.mode==="focus"){if(g=_r(a,f),o.scale=Pa(a,f,g),i){let _=_r(i.m,f);g=me(g,_,i.a),o.scale=me(o.scale,Pa(i.m,f,_),i.a)}}else g=il(a,f),o.scale=sl(a,f,g);return o.x=e.cx+h*g*u,o.y=e.cy+m*g*u,o}function Fr(e,t,r){let o=Ua(e),a=t-e.cx,i=r-e.cy,s=Math.hypot(a,i);if(s<1e-9)return[e.cx,e.cy];let c=a/s,d=i/s,h=Na(e,c,d),m,u=Oa(e);if(u){let f=s/h,g=0,_=f>1?ka(Math.max(o,u.m),f):1;for(let b=0;b<50;b++){let y=(g+_)/2;me(_r(o,y),_r(u.m,y),u.a)<f?g=y:_=y}m=(g+_)/2}else if(e.mode==="focus")m=ka(o,s/h);else{let f=o>1?o/(o-1)*.999999999:1/0,g=Math.min(s/h,f);m=g/(o-(o-1)*g)}return[e.cx+c*m*h,e.cy+d*m*h]}function Gn(e,t){return!(e>1+1e-9)||!(t>0)?1:V((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Wa(e,t){let r=hn(e),o=V(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function _u(e){return 2/3*e}function Ha(e,t){return t>0?Se(_u(t),t,e):1}function br(e,t,r,o,a,i){let s=Math.max(r-e,0,e-a),c=Math.max(o-t,0,t-i);return Math.hypot(s,c)}function Fu(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var ll=.7;function Xa(e,t){return t>0?1-Se(ll*t,t,e):1}function za(e){return Math.min(16,.25*e)}function bu(e,t,r,o=1){if(!(r>0)||!(o>0))return e;let a=V(t/r,-1,1);return e*t>=0?o>1?e*(1+(o-1)*a*a):e:e*Math.max(0,1-o*a*a)}var pn=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Ya=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${pn}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,ja=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Va=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function $a(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Ka}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var ht=2048,Ka=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${ht}, i / ${ht}), 0);\n}`,qa=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${pn}\n${Ka}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Qa=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Ja=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${pn}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Za=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,ei=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${pn}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,ti=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,ni=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${pn}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,ri=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,ui=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${pn}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,oi=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Ct=class{constructor(t,r=64){ir(this,"stride",t);ir(this,"data");ir(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Un=13,yu=4,Eu=8,Au=9,Cu=14,Su=9,ci=0,Ru=1,Ue=.001,cl=.8,fl=5,dl=10,hl=.15,ml=[0,0,0,.25];function pl(e){return hu(e.light)>hu(e.dark)?[...e.light,1]:ml}var wu=24;function fi(e,t,r=0){if(e.count===0)return null;let o=e.data,a=1/0,i=1/0,s=-1/0,c=-1/0;for(let d=0;d<e.count*Un;d+=Un){let h=Math.max(o[d+5],o[d+6],r)+t;a=Math.min(a,Math.min(o[d+1],o[d+3])-h),s=Math.max(s,Math.max(o[d+1],o[d+3])+h),i=Math.min(i,Math.min(o[d+2],o[d+4])-h),c=Math.max(c,Math.max(o[d+2],o[d+4])+h)}return[a,i,s,c]}var vl=0,ai=1,ii=2,gl=3;function xu(){return{glow:0,field:new Ct(Un),cells:new Ct(yu),lines:new Ct(Eu),arrows:new Ct(Au),nodes:new Ct(Cu)}}function Tu(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[xu(),xu(),xu()],labels:new Ct(Su)}}function zt(e){return Math.sqrt(Math.min(e,2))}var Dl={hideScale:0,labelRadius:0};function _l(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function di(e,t,r,o=Dl){let a=zt(t.k);for(let i of e){let s=i.screen;mn(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,s),s.visibility=Ha(s.scale,o.hideScale),s.scale*=a,s.labelRange=Xa(Math.hypot(s.x-r.cx,s.y-r.cy),o.labelRadius);let c=i.reveal??1;c<1&&(s.visibility*=Se(0,1,c),i.revealPop&&(s.scale*=_l(c)))}}function Mu(e){return e<=1?e:Math.sqrt(e)}function hi(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=Ue)continue;let s=Math.hypot(i.screen.x-t,i.screen.y-r)-St(i);s>=o||a.set(i.sim.id,1-Se(0,o,s))}return a}function Lu(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function mi(e,t,r){let o=!1,a=i=>{let s=i.active?1:0,c=Yt(i.highlight??0,s,r);i.highlight=c,c!==s&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function Yt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function vn(e){return e.highlight===void 0?e.active?1:0:Se(0,1,e.highlight)}function Fl(e,t){let r=1-V(t,0,1);return e?[0,r,1]:[r<1-Ue?1:0,r,0]}function St(e){return e.sim.radius*e.screen.scale}function Bu(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<St(e)+4}function pi(e,t,r,o=()=>!0){let a=null,i=1/0;for(let s of e){if(!o(s)||!Bu(s,t,r))continue;let c=Math.hypot(t-s.screen.x,r-s.screen.y);c<i&&(a=s,i=c)}return a}function ku(e,t,r,o=null){return o&&Bu(o,t,r)?o:pi(e,t,r)}function bl(e,t,r,o,a,i){let s=a-r,c=i-o,d=s*s+c*c,h=d>0?V(((e-r)*s+(t-o)*c)/d,0,1):0;return Math.hypot(e-(r+h*s),t-(o+h*c))}function xl(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,s=a.target.screen;i.visibility<.5&&s.visibility<.5||(o=Math.min(o,bl(t,r,i.x,i.y,s.x,s.y)))}return o}function vi(e,t,r,o,a,i){return!a||!(i>0)||Bu(a,r,o)||!(xl(t,r,o)<=i)?ku(e,r,o,a):pi(e,r,o,s=>s.active&&s!==a)??a}function gi(e,t=Tu()){let{nodes:r,links:o,hoveredId:a,options:i,palette:s}=e,c=V(e.hoverAmount??(a!==null?1:0),0,1),d=x=>t.layers[x.active?ii:ai],h=(x,w)=>{let N=Fl(x.active,vn(x));for(let F=0;F<gl;F++){let v=N[F];v>Ue&&w(t.layers[F],v)}};t.labelColor=s.dark;let m=e.labelClip;t.labelClip=m&&m.radius>0?[m.x,m.y,m.radius]:[0,0,0];for(let x of t.layers)x.field.reset(),x.cells.reset(),x.lines.reset(),x.arrows.reset(),x.nodes.reset();t.labels.reset();let u=cl*c,f=x=>i.focusOnHover?u*(1-vn(x)):0,g=pr(s.lightgray,s.light,u),_=pr(s.gray,s.light,u),b=(x,w,N)=>Xt(x,w,g,s.gray,vn(N)),y=(x,w,N)=>Xt(x,w,_,s.gray,vn(N));if(i.organic){let x=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:x,blend:fl*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2,wall:pl(s)},t.lineHalfWidth=0,t.layers[vl].glow=0,t.layers[ai].glow=i.organicGlow,t.layers[ii].glow=0;let w=x==="cells",N=w?Math.max(0,i.cellSize??dl):0,F=pr(s.lightgray,s.gray,.3);for(let v of r){let R=v.screen.visibility;if(R<=Ue)continue;let T=f(v),P=St(v)+N;h(v,(q,C)=>{let B=q.field.alloc(),$=q.field.data;if($[B]=0,$[B+1]=v.screen.x,$[B+2]=v.screen.y,$[B+3]=v.screen.x,$[B+4]=v.screen.y,$[B+5]=P,$[B+6]=P,$[B+10]=R,$[B+11]=R,$[B+12]=C,!w){Xt($,B+7,v.stroke,s.light,T);return}Xt($,B+7,g,F,vn(v));for(let Re=0;Re<3;Re++){let rt=me(v.stroke[Re],s.light[Re],T);$[B+7+Re]=me($[B+7+Re],rt,hl)}let ne=q.cells.alloc(),pe=q.cells.data;pe[ne]=v.screen.x,pe[ne+1]=v.screen.y,pe[ne+2]=P*R,pe[ne+3]=0})}for(let v of o){if(!v.drawLine)continue;let R=v.source,T=v.target;R.screen.visibility<=Ue&&T.screen.visibility<=Ue||h(v,({field:P},q)=>{let C=P.alloc(),B=P.data;B[C]=1,B[C+1]=R.screen.x,B[C+2]=R.screen.y,B[C+3]=T.screen.x,B[C+4]=T.screen.y,B[C+5]=St(R)*.55,B[C+6]=St(T)*.55,b(B,C+7,v),B[C+10]=R.screen.visibility,B[C+11]=T.screen.visibility,B[C+12]=q})}}else if(t.membrane=null,t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let x of o){if(!x.drawLine)continue;let w=Math.min(x.source.screen.visibility,x.target.screen.visibility);if(w<=Ue)continue;let N=d(x).lines,F=N.alloc(),v=N.data;v[F]=x.source.screen.x,v[F+1]=x.source.screen.y,v[F+2]=x.target.screen.x,v[F+3]=x.target.screen.y,b(v,F+4,x),v[F+7]=w}if(i.arrows){let x=2*Math.sqrt(i.linkThickness);for(let w of o){let N=w.source.screen,F=w.target.screen,v=Math.min(N.visibility,F.visibility);if(v<=Ue)continue;let R=F.x-N.x,T=F.y-N.y,P=Math.hypot(R,T),q=St(w.target)+1;if(!(P>q+4*x))continue;let C=R/P,B=T/P,$=d(w).arrows,ne=$.alloc(),pe=$.data;pe[ne]=F.x-C*q,pe[ne+1]=F.y-B*q,pe[ne+2]=C,pe[ne+3]=B,pe[ne+4]=x,y(pe,ne+5,w),pe[ne+8]=v}}let E=a===null?void 0:r.find(x=>x.sim.id===a);for(let x of r)x!==E&&si(d(x).nodes,x,f(x),s.light);E&&si(d(E).nodes,E,f(E),s.light);let L=V(e.labelOpacity??1,0,1);if(L<=Ue&&!r.some(x=>(x.labelPin??0)>Ue))return t;let A=e.fadeHiddenLabels===!0;for(let x of r)x!==E&&li(t,x,i,c,L,e.bounds,A);return E&&li(t,E,i,c,L,e.bounds,A),t}function si(e,t,r,o){let a=t.screen.visibility;if(a<=Ue)return;let i=St(t),s=e.alloc(),c=e.data;c[s]=t.screen.x,c[s+1]=t.screen.y,c[s+2]=i,c[s+3]=t.shape,Xt(c,s+4,t.fill,o,r),Xt(c,s+7,t.stroke,o,r),c[s+10]=i*t.strokeFactor,c[s+11]=a,c[s+12]=r,c[s+13]=Di(t)?t.imageLayer:-1}function Di(e){return e.imageLayer!=null&&e.imageLayer>=0}function li(e,t,r,o,a,i,s=!1){if(Di(t))return;let c=vn(t),d=V(t.labelPin??0,0,1)*(1-o*(1-c)),h=Mu(t.screen.scale),m=c<1&&o<1?Ca(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,u=Math.max(t.screen.labelRange*a*me(m,s?t.screen.visibility:1,c),d*t.screen.visibility);if(u<=Ue)return;let f=Math.max(c,d),g=f>0?me(h,Math.max(h,1),f):h;yl(e,t,g,u,i,d>Ue)}function yl(e,t,r,o,a,i=!1){let s=t.label;if(!s||s.w<=0)return;let c=s.w*r,d=s.h*r,h=St(t),m=t.screen.x-c/2,u=t.screen.y+h+5*r;if(a){if(!i&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>a.width||t.screen.y-h>a.height))return;let E=a.padding;m=V(m,E,Math.max(E,a.width-E-c)),u+d>a.height-E&&(u=t.screen.y-h-5*r-d),u=Math.max(u,E)}let[f,g,_]=e.labelClip;if(!i&&_>0&&br(f,g,m,u,m+c,u+d)>=_)return;let b=e.labels.alloc(),y=e.labels.data;y[b]=m,y[b+1]=u,y[b+2]=c,y[b+3]=d,y[b+4]=s.u0,y[b+5]=s.v0,y[b+6]=s.u1,y[b+7]=s.v1,y[b+8]=i?-o:o}var yi=2,Al=1,Cl=new Uint32Array(4),Sl=new Float32Array([1]),_i=5,Fi=["u_size"];function Rl(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[i,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(i);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,s),e.compileShader(c),e.attachShader(o,c),a.push(c)}return e.linkProgram(o),{program:o,shaders:a}}function wl(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function Tl(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function bi(e,t,r,o){let a=[];function i(N){let F=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,F),e.bufferData(e.ARRAY_BUFFER,new Float32Array(N),e.STATIC_DRAW),a.push(F),F}let s=i([-1,-1,1,-1,-1,1,1,1]),c=i([0,0,1,0,0,1,1,1]),d=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function m(N,F,v){let{program:R,shaders:T}=Rl(e,N,F),P={program:R,vao:e.createVertexArray(),u:{},names:v,shaders:T};return h.push(P),P}function u(N,F){e.bindVertexArray(N),e.bindBuffer(e.ARRAY_BUFFER,F),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(N,F,v,R,T,P){let q=m(N,F,[...Fi,...P]);u(q.vao,v);let C=e.createBuffer();a.push(C),e.bindBuffer(e.ARRAY_BUFFER,C);for(let[B,$,ne]of T)e.enableVertexAttribArray(B),e.vertexAttribPointer(B,$,e.FLOAT,!1,R*4,ne*4),e.vertexAttribDivisor(B,1);return e.bindVertexArray(null),{...q,instances:C}}let g=f(Ja,Za,s,Eu,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),_=f(ei,ti,d,Au,[[1,4,0],[2,1,4],[3,4,5]],[]),b=f(ni,ri,s,Cu,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),y=f(ui,oi,c,Su,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),E=e.createTexture();e.bindTexture(e.TEXTURE_2D,E),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let L=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,L),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function A(N,F=e.NEAREST){let v=e.createTexture();return e.bindTexture(e.TEXTURE_2D,v),e.texStorage2D(e.TEXTURE_2D,1,N,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,F),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,F),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),v}function x(){let N=[A(e.R32UI),A(e.R32UI)],F=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,F),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let v=!0,R=N.map(P=>{let q=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,q),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,P,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,F),v&&(v=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),q});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!v){for(let P of R)e.deleteFramebuffer(P);for(let P of N)e.deleteTexture(P);return e.deleteRenderbuffer(F),null}let T=m(qa,Qa,[...Fi,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return u(T.vao,s),e.bindVertexArray(null),{pass:T,ids:N,fbos:R,depth:F,data:[]}}let w=null;if(o&&e.getExtension("EXT_color_buffer_float")){let N=A(e.RGBA16F,e.LINEAR),F=A(e.R16F,e.LINEAR),v=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,v),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,F,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let R=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),R){let T=f(Ya,ja,s,Un,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),P=o==="cells"?x():null,q=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];P&&q.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let C=m(Va,$a(!!P),q);w={field:T,fbo:v,texture:N,opacity:F,composite:C,cells:P}}else e.deleteFramebuffer(v),e.deleteTexture(N),e.deleteTexture(F)}return{buffers:a,programs:h,unchecked:!0,membrane:w,line:g,arrow:_,node:b,label:y,atlas:E,images:L}}function xi(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let i of a.shaders)e.deleteShader(i)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Ei(e,t,r,o,a){let i=Math.max(1,Math.round(t*o)),s=Math.max(1,Math.round(r*o)),c=Math.min(o,Al),d=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=i,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let m=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!m)return null;let u=m,f=u.getExtension("KHR_parallel_shader_compile"),g=bi(u,d,h,a),_=null,b=0,y=[],E=[],L=!1;function A(){!g||!_||(u.bindTexture(u.TEXTURE_2D,g.atlas),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,_),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.generateMipmap(u.TEXTURE_2D),x(u.TEXTURE_2D))}function x(C){u.texParameteri(C,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(C,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(C,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(C,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE)}let w=1;function N(){let C=g;if(!C||b===0||y.length===0)return;E.length!==y.length&&(u.deleteTexture(C.images),C.images=u.createTexture(),u.bindTexture(u.TEXTURE_2D_ARRAY,C.images),w=Math.floor(Math.log2(b))+1,u.texStorage3D(u.TEXTURE_2D_ARRAY,w,u.RGBA8,b,b,y.length),x(u.TEXTURE_2D_ARRAY),E=y.map(()=>null)),u.bindTexture(u.TEXTURE_2D_ARRAY,C.images),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let B=!1;y.forEach(($,ne)=>{!$||$===E[ne]||(u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,ne,b,b,1,u.RGBA,u.UNSIGNED_BYTE,$),E[ne]=$,B=!0)}),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),B&&u.generateMipmap(u.TEXTURE_2D_ARRAY)}function F(C){C.preventDefault(),g=null}function v(){if(!L)try{g=bi(u,d,h,a),E=[],A(),N(),q.onRestored?.()}catch(C){console.error("[Graph] Could not restore WebGL:",C)}}e.addEventListener("webglcontextlost",F),e.addEventListener("webglcontextrestored",v);function R(C,B){u.bindBuffer(u.ARRAY_BUFFER,C.instances),u.bufferData(u.ARRAY_BUFFER,B.view(),u.DYNAMIC_DRAW)}function T(C){u.useProgram(C.program),u.uniform2f(C.u.u_size??null,t,r)}function P(C,B,$){if(!C.every(Number.isFinite))return[0,0,B,$];let ne=B/t,pe=$/r,Re=Math.max(0,Math.floor(C[0]*ne)-1),rt=Math.min(B,Math.ceil(C[2]*ne)+1),jt=Math.max(0,Math.floor(C[1]*pe)-1),Rt=Math.min($,Math.ceil(C[3]*pe)+1);return rt<=Re||Rt<=jt?null:[Re,$-Rt,rt-Re,Rt-jt]}let q={get organicSupported(){return!!g?.membrane},maxTextureSize:Math.min(4096,u.getParameter(u.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,u.getParameter(u.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(C){_=C,A()},setImages(C,B){C!==b&&(E=[]),b=C,y=B.slice(),N()},ready(){if(L||!g||u.isContextLost()||!g.unchecked)return!0;if(!wl(u,f,g.programs))return!1;g.unchecked=!1;try{Tl(u,g.programs)}catch(C){throw xi(u,g),g=null,C}return!0},render(C){if(L||!g||u.isContextLost()||!q.ready())return;let B=g,$=1/o;u.viewport(0,0,i,s),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND);let ne=C.membrane,pe=Math.max(ne?.blend??0,.001);function Re(K,fe,Q){let Oe=Math.max(1,Math.ceil(Q.count/ht)),oe=K.data[fe];(!oe||oe.rows<Oe)&&(oe&&u.deleteTexture(oe.texture),oe={texture:u.createTexture(),rows:Math.max(Oe,2*(oe?.rows??0))},K.data[fe]=oe,u.bindTexture(u.TEXTURE_2D,oe.texture),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,ht,oe.rows,0,u.RGBA,u.FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST)),u.bindTexture(u.TEXTURE_2D,oe.texture);let _e=Math.floor(Q.count/ht),We=Q.count-_e*ht;if(_e>0&&u.texSubImage2D(u.TEXTURE_2D,0,0,0,ht,_e,u.RGBA,u.FLOAT,Q.data,0),We>0){let ye=_e*ht*yu;u.texSubImage2D(u.TEXTURE_2D,0,0,_e,We,1,u.RGBA,u.FLOAT,Q.data,ye)}return oe.texture}function rt(K,fe,Q){let Oe=Re(K,Q,fe.cells),oe=K.pass;u.disable(u.BLEND),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),T(oe),u.uniform1i(oe.u.u_cells??null,2),u.uniform1i(oe.u.u_first??null,3),u.uniform1f(oe.u.u_reach??null,wu),u.uniform1f(oe.u.u_depthScale??null,.5/(t+r)**2),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,Oe),u.bindVertexArray(oe.vao);for(let _e of[0,1])u.bindFramebuffer(u.FRAMEBUFFER,K.fbos[_e]),u.clearBufferuiv(u.COLOR,0,Cl),u.clearBufferfv(u.DEPTH,0,Sl),fe.cells.count!==0&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,K.ids[_e===0?1:0]),u.uniform1f(oe.u.u_skipFirst??null,_e),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,fe.cells.count));return u.disable(u.DEPTH_TEST),u.enable(u.BLEND),Oe}function jt(K,fe,Q){if(!ne)return;let Oe=7*pe+2,oe=fi(fe.field,Oe,ne.edgeWidth),_e=oe&&P(oe,i,s),We=oe&&P(oe,d,h);if(!_e||!We)return;u.enable(u.SCISSOR_TEST),u.viewport(0,0,d,h),u.scissor(We[0],We[1],We[2],We[3]),u.bindFramebuffer(u.FRAMEBUFFER,K.fbo),u.clear(u.COLOR_BUFFER_BIT);let ye=K.field;R(ye,fe.field),T(ye),u.uniform1f(ye.u.u_pad??null,Oe),u.uniform1f(ye.u.u_blend??null,pe),u.uniform1f(ye.u.u_edge??null,ne.edgeWidth),u.blendFunc(u.ONE,u.ONE),u.bindVertexArray(ye.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,fe.field.count);let Xe=K.cells,wt=Xe?rt(Xe,fe,Q):null;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,i,s),u.scissor(_e[0],_e[1],_e[2],_e[3]),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);let ge=K.composite;u.useProgram(ge.program),u.uniform2f(ge.u.u_canvas??null,i,s),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,K.texture),u.uniform1i(ge.u.u_field??null,0),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,K.opacity),u.uniform1i(ge.u.u_opacity??null,1),u.uniform1f(ge.u.u_blend??null,pe),u.uniform1f(ge.u.u_dpr??null,o),u.uniform1f(ge.u.u_glow??null,fe.glow),Xe&&wt&&(u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,wt),u.uniform1i(ge.u.u_cells??null,2),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,Xe.ids[0]),u.uniform1i(ge.u.u_first??null,3),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,Xe.ids[1]),u.uniform1i(ge.u.u_second??null,4),u.uniform2f(ge.u.u_size??null,t,r),u.uniform1f(ge.u.u_wall??null,ne.edgeWidth),u.uniform4f(ge.u.u_wallTint??null,...ne.wall),u.uniform1f(ge.u.u_reach??null,wu)),u.bindVertexArray(ge.vao),u.drawArrays(u.TRIANGLES,0,3),u.disable(u.SCISSOR_TEST)}function Rt(K,fe){if(K.field.count>0&&B.membrane&&jt(B.membrane,K,fe),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),K.lines.count>0){let Q=B.line;R(Q,K.lines),T(Q),u.uniform1f(Q.u.u_halfWidth??null,C.lineHalfWidth),u.uniform1f(Q.u.u_aa??null,$),u.bindVertexArray(Q.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,K.lines.count)}if(K.arrows.count>0){let Q=B.arrow;R(Q,K.arrows),T(Q),u.bindVertexArray(Q.vao),u.drawArraysInstanced(u.TRIANGLES,0,6,K.arrows.count)}if(K.nodes.count>0){let Q=B.node;R(Q,K.nodes),T(Q),u.uniform1f(Q.u.u_aa??null,$),u.activeTexture(u.TEXTURE0+_i),u.bindTexture(u.TEXTURE_2D_ARRAY,B.images),u.uniform1i(Q.u.u_images??null,_i),u.bindVertexArray(Q.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,K.nodes.count)}}if(C.layers.forEach(Rt),C.labels.count>0&&_){let K=B.label;R(K,C.labels),T(K),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,B.atlas),u.uniform1i(K.u.u_atlas??null,0);let fe=C.labelColor;u.uniform3f(K.u.u_color??null,fe[0],fe[1],fe[2]);let Q=C.labelClip;u.uniform4f(K.u.u_clip??null,Q[0],Q[1],Q[2],za(Q[2])),u.bindVertexArray(K.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,C.labels.count)}u.bindVertexArray(null),u.disable(u.BLEND)},destroy(){L||(L=!0,e.removeEventListener("webglcontextlost",F),e.removeEventListener("webglcontextrestored",v),g&&!u.isContextLost()&&xi(u,g),g=null,u.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return q}var Ai="static/graphExternalLinks",Ci="static/graphConfig",Si="static/graphLinkImages";function Ri(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,s=.5,c=.5,d=.12,h=.02,m=1e3/60,u=1.5,f=.1,g=.05,_=4,b=.05,y=.8;function E(F,v){return typeof F=="number"&&isFinite(F)?F:v}function L(F){var v=Array.isArray(F)?F[0]:F,R=Array.isArray(F)?F[1]:F;return v>0&&R>0?[v/2,R/2]:null}function A(){var F=sa(),v=du();return v&&F.startsWith(v.replace(/^\\//,""))&&(F=F.slice(v.replace(/^\\//,"").length),F.startsWith("/")&&(F=F.slice(1))),F}function x(F){var v=document.querySelector(\'script[src="\'+F+\'"]\');return v?Promise.resolve():new Promise(function(R,T){var P=document.createElement("script");P.src=F,P.crossOrigin="anonymous",P.onload=R,P.onerror=T,document.head.appendChild(P)})}function w(F,v){F.textContent=v,F.style.display="flex",F.style.alignItems="center",F.style.justifyContent="center",F.style.color="var(--gray)",F.style.fontSize="0.9rem"}x("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){N()}).catch(function(F){console.error("[Graph] Failed to load libraries:",F);for(var v=document.querySelectorAll(".graph-container"),R=0;R<v.length;R++)w(v[R],"Graph could not load. Check your network connection.")});function N(){var F=window.d3;if(!F){console.error("[Graph] Libraries not loaded");return}var v="graph-visited",R="graph-hide-tags",T=!1;try{T=localStorage.getItem(R)==="true"}catch{}function P(k){T=k;try{localStorage.setItem(R,k?"true":"false")}catch{}}function q(){Iu(),gn()&&yr()}var C=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function B(k,ue){var X=document.createElement("button");X.type="button",X.className="graph-tags-toggle",X.innerHTML=C,X.setAttribute("aria-pressed",ue?"true":"false"),X.setAttribute("aria-label","Hide tags"),X.title=ue?"Show tags":"Hide tags",X.addEventListener("click",function(){P(!T),q()}),k.appendChild(X)}var $=new Map;function ne(k,ue){return $.has(k)||$.set(k,fetch(mr(k+".json")).then(function(X){return X.ok?X.json():{}}).catch(function(X){return console.warn("[Graph] Could not load "+ue+":",X),{}})),$.get(k)}function pe(k){return/^https?:\\/\\//i.test(k)?k:mr(k)}function Re(){return new Set(JSON.parse(localStorage.getItem(v)||"[]"))}function rt(k){var ue=Re();ue.add(k),localStorage.setItem(v,JSON.stringify(Array.from(ue)))}function jt(k,ue){if(!k)return ue;var X=document.createElement("div");X.style.color=k,X.style.position="absolute",X.style.visibility="hidden",document.body.appendChild(X);var z=getComputedStyle(X).color;return X.remove(),z||ue}function Rt(k){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(k).catch(function(){}),new Promise(function(ue){setTimeout(ue,1500)})])}async function K(k,ue,X,z){var Vt=!!z;z=z||{};var ze=At(ue);ze===""&&(ze="index");var Er=Re();la(k);function ut(){return X!==void 0&&X!==Oe}if(ut())return function(){};var Ee=JSON.parse(k.dataset.cfg||"{}");if(z.baseConfig==="global"||z.baseConfig==="local"){var Ti=await ne(Ci,"the graph settings");if(ut())return function(){};var Ar=Ti[z.baseConfig==="local"?"localGraph":"globalGraph"];Ar&&typeof Ar=="object"?Ee=Ri(Ar,Ee):console.warn("[Graph] No graph settings to start from; using the defaults.")}var ot=Ee.display||{},Mi=Ee.forces||{},Li=Ee.drag,Dn=Ee.hover!==!1,Nu=Ee.tapAction==="select",Gu=E(Ee.scale,1),Bi=E(Ee.fontSize,.6),ki=!!Ee.focusOnHover;function se(n,l=-1/0,p=1/0){return V(E(ot[n],Dr[n]),l,p)}function Uu(n){return typeof ot[n]=="boolean"?ot[n]:Dr[n]}function Tt(n){return E(Mi[n],ya[n])}var _n={organic:Uu("organic"),organicStyle:ot.organicStyle==="goo"||ot.organicStyle==="cells"?ot.organicStyle:Dr.organicStyle,cellSize:se("cellSize",0,60),organicBlend:se("organicBlend",.05,10),organicGlow:se("organicGlow",0,1),linkThickness:se("linkThickness",0),arrows:Uu("arrows"),textFadeThreshold:se("textFadeThreshold"),focusOnHover:ki},Pi=getComputedStyle(document.documentElement),Ou=Pi.getPropertyValue("--bodyFont").trim()||"sans-serif",Cr=Bi*15,Ii=Rt(Cr+"px "+Ou),Ni=Ee.showExternalLinks!==!1?ne(Ai,"external links"):Promise.resolve({}),Gi=Ee.showLinkImages!==!1?ne(Si,"link images"):Promise.resolve({}),Sr;try{var Wu=await fetchData;Sr=new Map;for(var Hu in Wu)Sr.set(At(Hu),Wu[Hu])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var Xu=!Vt&&!!Ee.showTags&&Ee.tagToggle!==!1,zu=Xu&&T,Ui=await Ni||{},Oi=await Gi||{};if(ut())return function(){};for(var de=wa({data:Sr,externalLinks:Ui,slug:ze,depth:Ee.depth,showTags:!!Ee.showTags,hideTags:zu,removeTags:Ee.removeTags||[],nodeSize:se("nodeSize",0),linkImages:Oi,imageSize:se("imageSize",.5,5)}),qe=new Map,Hn=0;Hn<de.nodes.length;Hn++)qe.set(de.nodes[Hn].id,de.nodes[Hn]);var ke=null;if(Array.isArray(z.initial)&&(ke=new Set(z.initial.filter(function(n){return qe.has(n)}))),z.positions)for(var Yu in z.positions){var Rr=qe.get(Yu),Fn=z.positions[Yu];Rr&&Fn&&isFinite(Fn[0])&&isFinite(Fn[1])&&(Rr.x=Fn[0],Rr.y=Fn[1])}function mt(n){return ke===null||ke.has(n)}function Wi(){return ke===null?de:{nodes:de.nodes.filter(function(n){return ke.has(n.id)}),links:de.links.filter(function(n){return ke.has(n.source.id)&&ke.has(n.target.id)}),linkKeys:de.linkKeys}}var Mt=Math.max(0,Tt("linkDistance")),ju={centreStrength:pu(Tt("centreForce")),chargeStrength:Ea(Tt("repelForce")),linkStrength:pu(Tt("linkForce")),linkDistance:Mt};if(await Ii,ut())return function(){};var at={};function Vu(){var n=getComputedStyle(document.documentElement);function l(p,D){return ca(jt(n.getPropertyValue(p).trim(),D))}at.secondary=l("--secondary","#c792ea"),at.tertiary=l("--tertiary","#82aaff"),at.gray=l("--gray","#6c6c6c"),at.lightgray=l("--lightgray","#d4d4d4"),at.dark=l("--dark","#1a1a1a"),at.light=l("--light","#f5f5f5")}Vu();var J=k.offsetWidth,Z=k.offsetHeight||250,wr=Math.min(window.devicePixelRatio||1,yi),ae=document.createElement("canvas");ae.style.display="block",ae.style.touchAction="none",k.appendChild(ae);var Ye=null;try{Ye=Ei(ae,J,Z,wr,_n.organic?_n.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!Ye)return ae.remove(),w(k,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};_n.organic=_n.organic&&Ye.organicSupported,Xu&&B(k,zu);var ie=ot.lens==="focus"||ot.lens==="scroll"?ot.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Xn=Dn&&ie==="focus",Tr=se("lensMagnification",1,16),Pe=Tr,Mr=se("lensReach",0),Lr=se("lensPull",0,.9),$u=Mr>0?1-Lr:1,Ku=se("lensTransition",0),Lt=se("lensSpread",0,200),qu=se("nodeSpacing",0,1e3),Qu=se("lensEdgePan",0,1e3),Hi=se("hoverLinkSlack",0),Ju=se("hoverShift",0,4),Zu=se("hoverEdgeBias",0,8),Xi=se("hoverFade",0),eo=se("hoverDelay",0),zi=Math.max(0,Tt("hoverRestHold")),Yi=Math.max(0,Tt("hoverFocusHold")),to=Math.max(0,Tt("hoverSettleFade")),no=se("lensLinkPull",0,.9),ji=se("lensLinkPullRadius",0),Vi=Math.min(.9,no*a),bn=se("lensInset",0,Math.min(J,Z)/3),$t={hideScale:se("lensHideScale",0,1),labelRadius:se("lensLabelRadius",0)},$i=1-se("lensSmoothing",0,.95),Br=Gn(Pe,i),Ki=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Bt=!1,zn=0,ro=xa(de.nodes.map(function(n){return n.text}),Cr,Ou,wr,Ye.maxTextureSize,Mu(Pe*zt(2)),se("labelWidth",0)*Cr);Ye.setLabelAtlas(ro.canvas);function kr(n){var l=at[n.tint];n.stroke=l,n.fill=n.hollow||n.imageLayer!=null?at.light:l}for(var Yn=[],je=new Map,jn=0;jn<de.nodes.length;jn++){var it=de.nodes[jn],uo=it.tag||it.external,Pr={sim:it,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:it.external?Ru:ci,tint:it.id===ze||it.external?"secondary":Er.has(it.id)||it.tag?"tertiary":"gray",hollow:uo,fill:null,stroke:null,strokeFactor:uo?.25:0,label:ro.rects[jn],active:!1,highlight:0,labelPin:0,reveal:1};kr(Pr),Yn.push(Pr),je.set(it.id,Pr)}for(var Kt=Yn.filter(function(n){return!!n.sim.image}).slice(0,Ye.maxImageLayers),Ir=0,Nr=0;Nr<Kt.length;Nr++)Ir=Math.max(Ir,Kt[Nr].sim.radius);var oo=Da(Ir*Pe*zt(2),wr,Kt.length),Gr=Kt.map(function(){return null}),Vn=!1;Kt.forEach(function(n,l){Fa(pe(n.sim.image)).then(function(p){if(!(kn||!p)){var D=_a(p,oo,{shape:n.shape===Ru?"diamond":"disc",ring:d});D&&(Gr[l]=D,Vn=!0,on())}})});function qi(){Ye.setImages(oo,Gr),Kt.forEach(function(n,l){Gr[l]&&(n.imageLayer=l,n.strokeFactor=d,kr(n))})}for(var $n=0,Ur=0;Ur<de.nodes.length;Ur++)$n=Math.max($n,de.nodes[Ur].radius);var Qi=de.links.map(function(n){var l=de.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:je.get(n.source.id),target:je.get(n.target.id),drawLine:!(l&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),qt,Fe,we,Ie;function ao(){qt=Wi(),Fe=qt.nodes,we=Yn.filter(function(n){return mt(n.sim.id)}),Ie=Qi.filter(function(n){return mt(n.source.sim.id)&&mt(n.target.sim.id)})}var re,io,Qt,Kn,Or;function so(){re=gu(F,qt,ju),re.stop(),io=re.force("link"),Qt=qt.links.map(function(){return Mt}),Kn=Qt.slice(),Or=!0,xt=null,Bn=!0}ao(),so();var H={mode:ie,width:J,height:Z,margin:bn,cx:J/2,cy:Z/2,magnification:ie==="focus"?1:Pe,mix:ie==="focus"?{magnification:Pe,amount:0}:null},xn=[J/2,Z/2],pt=1,Qe=null,Jt=ie==="focus"?0:1,Zt=Jt,yn=new Map,kt=!0,I={k:1,x:J/2,y:Z/2},En=!0,Ae=null,ve=[0,0],He=null,vt=null,An=!1;function gt(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},l=0;l<Fe.length;l++){var p=Fe[l];p.x<n.minX&&(n.minX=p.x),p.x>n.maxX&&(n.maxX=p.x),p.y<n.minY&&(n.minY=p.y),p.y>n.maxY&&(n.maxY=p.y)}return n}function Cn(){var n=gt();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Ji(n){return Math.min($n*zt(n),Math.min(J,Z)/8)}function lo(n,l){var p=2*(bn+Math.min(l,Math.min(J,Z)/8)),D=Math.max(J-p,1)/Math.max(n.maxX-n.minX,1),S=Math.max(Z-p,1)/Math.max(n.maxY-n.minY,1);return V(Math.min(D,S,1)*Gu,e,t)}function Zi(n){if(!(qu>0)||Fe.length<2)return 0;var l=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),p=Math.min(qu/Math.sqrt(l/Fe.length),1)*Gu;return V(p,e,t)}function qn(n,l,p,D,S){var M=Math.max(D/2-bn-Ji(S),1)/S;return p-l<=2*M?(l+p)/2:V(n,l+M,p-M)}function Wr(n,l){return vt?[qn(vt[0],n.minX,n.maxX,J,l),qn(vt[1],n.minY,n.maxY,Z,l)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function Qn(){return[(J/2-I.x)/I.k,(Z/2-I.y)/I.k]}var co=!!z.stableFit;function es(n){var l=Math.max(J/2-bn,1),p=Math.max(Z/2-bn,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-l),minY:Math.min(isFinite(n.minY)?n.minY:0,-p),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,l),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,p)}}function Hr(){var n=gt();if(co&&(n=es(n)),!isFinite(n.minX))return An=!1,{k:1,x:J/2,y:Z/2};var l=lo(n,0);l=lo(n,$n*zt(l));var p=Zi(n);An=p>l,An&&(l=p);var D=ie==="scroll"&&Ae?Ae:Wr(n,l);return{k:l,x:J/2-l*D[0],y:Z/2-l*D[1]}}function fo(n,l,p){return n<p?-Se(0,1,(p-n)/p):n>l-p?Se(0,1,(n-(l-p))/p):0}function ts(n){if(!(Qu>0)||!An||!Ce||!Bt||Ne)return!1;var l=Math.min(Qu,Math.min(J,Z)/3),p=fo(Ce[0],J,l),D=fo(Ce[1],Z,l);if(p===0&&D===0)return!1;var S=y*Math.min(J,Z)*n/1e3/Math.max(I.k,1e-9),M=vt||Qn(),G=gt(),W=[qn(M[0]+p*S,G.minX,G.maxX,J,I.k),qn(M[1]+D*S,G.minY,G.maxY,Z,I.k)];return vt=W,Math.abs(W[0]-M[0])+Math.abs(W[1]-M[1])>1e-9}function ns(n){var l=En?1:mu($i,n),p=En?1:n/Ku,D=!1,S=.15;if(Qe&&(Qe.t=En?1:Yt(Qe.t,1,n/Qe.ms),rs(me(Qe.from,Qe.to,Se(0,1,Qe.t))),Qe.t>=1&&(Qe=null,Le&&tr()),D=!0),En)I=Hr(),D=!0;else if(ie==="scroll"){if(He&&!te){var M=Ae||Cn(),G=ho(He.at()),W=me(M[0],G[0],l),U=me(M[1],G[1],l);Ae=[W,U],Math.hypot(G[0]-W,G[1]-U)*I.k*Pe<.5&&(Ae=He.release?null:G,He.hold||(He=null))}var Y=Le?I.k:me(I.k,Hr().k,S),ee=Ae||Cn();D=Sn(Y,J/2-Y*ee[0],Z/2-Y*ee[1])}else{var O=ts(n);if(le||_t()&&!Ne){if(O){var j=Wr(gt(),I.k);D=Sn(I.k,J/2-I.k*j[0],Z/2-I.k*j[1])}}else{var be=Hr(),De=me(I.k,be.k,S);if(vt){var xe=Wr(gt(),De),Be=J/2-De*xe[0],Te=Z/2-De*xe[1];D=O?Sn(De,Be,Te):Sn(De,me(I.x,Be,S),me(I.y,Te,S))}else D=Sn(De,me(I.x,be.x,S),me(I.y,be.y,S))}}if(ie==="focus"){var yt=Ia(H,xn[0],xn[1]),an=le?1:l,sn=me(H.cx,yt[0],an),Ke=me(H.cy,yt[1],an),Ht=me(H.magnification,pt,l);(Math.abs(Ht-pt)<.001||Jt>=1)&&(Ht=pt);var Ge=Yt(Jt,Zt,p);(Math.abs(sn-H.cx)>.01||Math.abs(Ke-H.cy)>.01||Ge!==Jt||Ht!==H.magnification)&&(D=!0),H.cx=sn,H.cy=Ke,Jt=Ge,H.magnification=Ht,H.mix.amount=Se(0,1,Jt)}else if(!te&&(ve[0]!==0||ve[1]!==0)){mo(ve[0]*n,ve[1]*n);var ln=Math.pow(.94,n/16);ve[0]*=ln,ve[1]*=ln,Math.hypot(ve[0],ve[1])<.01&&(ve=[0,0]),D=!0}var cn=!Ki||Bt||te?1:0,nt=Yt(zn,cn,p);return nt!==zn&&(D=!0),zn=nt,En=!1,D}function rs(n){Pe=n,Br=Gn(n,i),H.mix?H.mix.magnification=n:H.magnification=n}function Sn(n,l,p){var D=Math.abs(n-I.k)>I.k*1e-4||Math.abs(l-I.x)>.01||Math.abs(p-I.y)>.01;return I={k:n,x:l,y:p},D}function ho(n){var l=gt();return isFinite(l.minX)?[V(n[0],l.minX,l.maxX),V(n[1],l.minY,l.maxY)]:n}function mo(n,l){Ae||(Ae=Cn());var p=1/(I.k*Pe),D=[Ae[0]-n*p,Ae[1]-l*p];Ae=ho(D),Ae[0]!==D[0]&&(ve[0]=0),Ae[1]!==D[1]&&(ve[1]=0)}function Pt(n,l){var p=Fr(H,n,l);return[(p[0]-I.x)/I.k,(p[1]-I.y)/I.k]}var Me=null,Rn=[],Je=!0,te=null,le=null,Jn=!1,Ze=!1,et=null,en=new Set,st=null,Dt=new Set,Le=null,Ce=null,tt=null,Zn=0,Xr=!1,zr=0,wn=null,po=0,tn=0,It=null;Ye.onRestored=ce;function nn(){return Me!==null&&je.get(Me)||null}function _t(){return Ze?et!==null&&je.get(et)||null:nn()}function us(){return Ze?en:Dt}function vo(n){for(var l=new Set([n]),p=0;p<Ie.length;p++){var D=Ie[p];D.source.sim.id===n?l.add(D.target.sim.id):D.target.sim.id===n&&l.add(D.source.sim.id)}return l}function Yr(){var n=_t();tt=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,tr(),Tn(),rn(.2),ce()}function jr(n){n!==et&&(et=n,en=n===null?new Set:vo(n),Yr())}function go(){Ze&&(Ze=!1,et=null,en=new Set,Yr())}function rn(n){re.alpha()<n&&re.alpha(n)}function Tn(){var n=_t(),l=le||(n?n.sim:null);st&&st!==l&&(st.fx=null,st.fy=null),l&&l!==st&&(l.fx=l.x,l.fy=l.y),st=l,re.isolate(n||le?us():new Set,!le),re.focusCentre(n||le?tt:null),re.alphaTarget(le?.3:n?.18:0),zr=performance.now(),Bn=!0}function Vr(){wn=null,tn&&(clearTimeout(tn),tn=0);var n=It;It=null,n&&n!==st&&n!==le&&n!==ct&&(n.fx=null,n.fy=null)}function $r(n){if(n===null||Dt.has(n)||eo<=0){var l=wn!==null;Ve(n),l&&(ae.style.cursor=Nt(nn()));return}var p=performance.now();if(n!==wn){Vr(),wn=n,po=p;var D=je.get(n)||null;ae.style.cursor=Nt(D),D&&D.sim.fx==null&&(It=D.sim,It.fx=It.x,It.fy=It.y)}var S=po+eo-p;if(S<=0){Ve(n);return}tn||(tn=setTimeout(function(){tn=0,ce()},S))}function Ve(n){if(Vr(),n!==Me){Me=n,Dt=Lu(we,Ie,n);var l=nn();tt=l&&isFinite(l.sim.x)&&isFinite(l.sim.y)?[l.sim.x,l.sim.y]:null,ie==="scroll"&&n!==null&&!Ae&&(Ae=Cn()),tr(),Tn(),rn(.2),ie==="focus"&&(ae.style.cursor=Nt(nn())),ce(),typeof z.onHover=="function"&&Rn.push(n)}}function os(n,l){var p=J/2,D=Z/2,S=bu(l[0]-n[0],(n[0]+l[0])/2-p,p,Zu),M=bu(l[1]-n[1],(n[1]+l[1])/2-D,D,Zu);if(!(S===0&&M===0)){var G=Pt(n[0],n[1]),W=Pt(n[0]+S,n[1]+M),U=(G[0]-W[0])*Ju,Y=(G[1]-W[1])*Ju;if(!(!isFinite(U)||!isFinite(Y)||U===0&&Y===0)){for(var ee=0;ee<we.length;ee++)if(we[ee].active){var O=we[ee].sim;O.x+=U,O.y+=Y,O.fx!=null&&(O.fx+=U),O.fy!=null&&(O.fy+=Y)}tt&&(tt=[tt[0]+U,tt[1]+Y],re.focusCentre(tt)),kt=!0,ce()}}}function Do(n){return!(typeof z.canOpen=="function"&&!z.canOpen(n))}function Nt(n){return n&&Do(n.sim.id)?"pointer":""}function _o(n){Do(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=mr(n.id))}function Kr(n){var l=ae.getBoundingClientRect();return[n.clientX-l.left,n.clientY-l.top]}function Gt(n){return ku(we,n[0],n[1],nn())}function qr(n){var l=vi(we,Ie,n[0],n[1],nn(),Hi);return l?l.sim.id:null}function as(){return qr([H.cx,H.cy])}function Fo(n){if(!(te||n.pointerType==="mouse"&&n.button!==0)){on();var l=Kr(n);Ce=l,n.pointerType!=="touch"&&(Bt=!0);var p=Gt(l),D=Ze&&ie==="focus"&&n.pointerType!=="touch"&&!p;if(D||go(),te={id:n.pointerId,start:l,last:l,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ie==="scroll"&&Math.hypot(ve[0],ve[1])>h},ve=[0,0],ae.setPointerCapture)try{ae.setPointerCapture(n.pointerId)}catch{}ie==="focus"?(xn=l,Ne||(Zt=1,pt=$u),p&&Li&&n.pointerType==="mouse"&&(le=p.sim,Tn(),rn(.3)),(Dn||le)&&!D&&Ve(p?p.sim.id:null)):(He=null,Dn&&!Nu&&(Jn=!0),ce())}}function bo(n){on();var l=Kr(n),p=Ce;if(Ce=l,!te||n.pointerId!==te.id){if(n.pointerType==="touch")return;Bt||ce(),Bt=!0;var D=!1;if(Ze&&ie==="focus"){var S=Gt(l);if(!S||!Dt.has(S.sim.id)){jr(S&&Xn?S.sim.id:null),ae.style.cursor=Nt(S);return}go(),D=!0,Xn||Ve(null)}if(!Xn){ae.style.cursor=Nt(Gt(l));return}var M=Me;$r(qr(l)),p&&!D&&Me!==null&&Me===M&&os(p,l);return}var G=l[0]-te.last[0],W=l[1]-te.last[1],U=Math.max(n.timeStamp-te.lastTime,1);te.last=l,te.lastTime=n.timeStamp,Math.hypot(l[0]-te.start[0],l[1]-te.start[1])>6&&(te.moved=!0),ie==="focus"?xn=l:te.moved&&(mo(G,W),ve=[.7*ve[0]+.3*G/U,.7*ve[1]+.3*W/U]),ce()}function er(n){if(!(!te||n.pointerId!==te.id)){on();var l=Kr(n),p=!te.moved&&!te.stopsFling&&n.timeStamp-te.startTime<500;if(n.timeStamp-te.lastTime>80&&(ve=[0,0]),le&&(le=null,Tn()),te=null,ie==="focus"&&n.pointerType!=="mouse"&&(Zt=0,pt=1),n.type==="pointerup"&&p){var D=Gt(l);if(ie==="scroll"&&Nu){if(D&&D.sim.id===Me)_o(D.sim);else if(Me!==null&&!(D&&Dt.has(D.sim.id)))Ve(null);else if(D){Ve(D.sim.id);var S=D.sim;He={at:function(){return[S.x,S.y]},hold:!0}}else{Ve(null);var M=Pt(l[0],l[1]);isFinite(M[0])&&isFinite(M[1])&&(He={at:function(){return M}})}He&&(ve=[0,0])}else D&&_o(D.sim)}if(ie!=="scroll"&&(n.pointerType==="touch"||!Dn)&&Ve(null),!Xn&&n.pointerType!=="touch"){var G=Nt(Gt(l));G&&(ae.style.cursor=G)}ce()}}function xo(n){te||n.pointerType==="touch"||(Ce=null,Bt=!1,ce(),ie==="scroll"?ae.style.cursor="":Ze?jr(null):$r(null))}function yo(n){ie!=="focus"||n.pointerType==="touch"||te&&n.pointerId===te.id||(un=[n.clientX,n.clientY],Eo())}function Eo(){if(un){var n=ae.getBoundingClientRect(),l=n.left,p=n.top,D=n.left+n.width,S=n.top+n.height;if(Ne&&Ne.box){var M=n.left+n.width/2,G=n.top+n.height/2;l=M-Ne.box[0],D=M+Ne.box[0],p=G-Ne.box[1],S=G+Ne.box[1]}var W=br(un[0],un[1],l,p,D,S),U,Y;Ne?(U=1-Ne.pull*Fu(W,Mr),Y=0):(U=W>0?1-Lr*Fu(W,Mr):$u,Y=W>0?0:1),!(Y===0&&Zt===0&&U===1&&pt===1)&&(xn=[un[0]-n.left,un[1]-n.top],pt=U,Zt=Y,ce())}}function Ao(){te||(Bt=!1,Zt=0,pt=1,ce())}ae.addEventListener("pointerdown",Fo),ae.addEventListener("pointermove",bo),ae.addEventListener("pointerup",er),ae.addEventListener("pointercancel",er),ae.addEventListener("pointerleave",xo),window.addEventListener("pointermove",yo,{passive:!0}),document.documentElement.addEventListener("mouseleave",Ao);var Co=Tu(),Qr={x:H.cx,y:H.cy,radius:$t.labelRadius},Ut={nodes:we,links:Ie,hoveredId:null,options:_n,palette:at,bounds:{width:J,height:Z,padding:4},labelClip:Qr,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ie==="scroll"&&Lt>0};function is(){if(!_t()||Le||!(I.k>0)){re.focusBounds(null);return}var n=Wa(H,Br);re.focusBounds([(n[0]-I.x)/I.k,(n[1]-I.y)/I.k,(n[2]-I.x)/I.k,(n[3]-I.y)/I.k])}function Jr(n){var l=J<=Z?mn(H,H.cx+n,H.cy):mn(H,H.cx,H.cy+n);return{radius:Math.hypot(l.x-H.cx,l.y-H.cy),scale:l.scale}}function Zr(n){var l=J<=Z?Fr(H,H.cx+n,H.cy):Fr(H,H.cx,H.cy+n);return Math.hypot(l[0]-H.cx,l[1]-H.cy)}function ss(n){if(ie!=="scroll"||!(Lt>0)||!n)return null;var l=[],p=0;if(Dt.forEach(function(O){var j=je.get(O);j&&O!==n.sim.id&&(l.push(j.sim),p=Math.max(p,j.sim.radius))}),l.length===0)return null;var D=zt(I.k),S=p*D,M=n.sim.radius*D*Pe,G=Zr(M+.75*Lt),W=Zr(M+.75*Lt+S*Jr(G).scale),U=ls(),Y=$t.hideScale>0?Gn(Pe,$t.hideScale):.9,ee=La(l.length,{inner:W,shown:.95*Math.max(Br,Y)*U,hidden:$t.hideScale>0?Gn(Pe,_u($t.hideScale))*cs():0,spacing:Lt/Pe+2*S,fits:function(O){var j=Jr(O);return 2*Math.PI*j.radius/(Lt+2*S*j.scale)},next:function(O){var j=Jr(O);return Zr(j.radius+Lt+2*S*j.scale)}});return ee.length===0?null:{hub:n.sim,slots:Ba(n.sim,l,ee.map(function(O){return O.count})),radii:ee.map(function(O){return O.radius}),world:ee.map(function(O){return O.radius/I.k})}}function ls(){return Math.max(Math.min(J,Z)/2-hn(H),1)}function cs(){var n=hn(H);return Math.max(Math.hypot(J/2-n,Z/2-n),1)}function tr(){Le=ss(_t()),Le?re.focusRing(Le.hub,Le.slots,Le.world):re.focusRing(null,null,[]),kt=!0}function fs(){if(kt){kt=!1;var n=_t()?Vi:no*(H.mix?H.mix.amount:1),l=!!Le&&I.k>0;if(!(n===0&&Or&&!l)){yn.clear();var p=_t();p?yn.set(p.sim.id,1):n>0&&hi(we,H.cx,H.cy,ji,yn);for(var D=0,S=0;S<qt.links.length;S++){var M=qt.links[S],G=null;l&&(M.source===Le.hub?G=Le.slots.get(M.target.id):M.target===Le.hub&&(G=Le.slots.get(M.source.id)));var W=G?Le.world[G.ring]:Ta(Mt,n,yn.get(M.source.id)||0,yn.get(M.target.id)||0);Kn[S]=W,D=Math.max(D,Math.abs(W-Qt[S]))}if(D>r*Math.max(Mt,1)){var U=Qt;Qt=Kn,Kn=U,Or=n===0&&!l,io.distance(function(Y,ee){return Qt[ee]}),rn(o)}}}}var So=Math.max(0,E(z.revealFade,600)),nr=!1,Ft=[],lt=new Set,Ot=null,rr=[],bt=[],Mn=null,eu=0,$e=null,Ln=!1,Ne=null,un=null;function Ro(n,l){return typeof n=="string"?n:typeof n=="function"?n(l):n&&typeof n=="object"?n[l]:null}function Wt(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function wo(){for(var n=0,l=0,p=0,D=0;D<Fe.length;D++)Wt(Fe[D])&&(n+=Fe[D].x,l+=Fe[D].y,p++);return p>0?[n/p,l/p]:null}function ds(n,l,p,D,S){if(n.vx=0,n.vy=0,!Wt(n)){if(D){var M=Pt(J/2,Z/2);if(isFinite(M[0])&&isFinite(M[1])){var G=Math.random()*2*Math.PI,W=1/Math.max(I.k,1e-9);n.x=M[0]+Math.cos(G)*W,n.y=M[1]+Math.sin(G)*W;return}}var U=l!=null&&mt(l)?qe.get(l):null;if(!Wt(U)){U=null;for(var Y=0;Y<de.links.length&&!U;Y++){var ee=de.links[Y],O=ee.source===n?ee.target:ee.target===n?ee.source:null;O&&mt(O.id)&&Wt(O)&&(U=O)}}var j,be,De,xe;if(U)be=U.x,De=U.y,j=S&&Math.hypot(be-S[0],De-S[1])>=1?Math.atan2(De-S[1],be-S[0]):Math.random()*2*Math.PI,j+=(Math.random()-.5)*(Math.PI/1.5),xe=U.radius+n.radius+4;else{var Be=gt();be=S?S[0]:0,De=S?S[1]:0,j=Math.random()*2*Math.PI,xe=isFinite(Be.minX)?Math.hypot(Be.maxX-Be.minX,Be.maxY-Be.minY)/2+Math.max(Mt,30):Math.random()*10}if(n.x=be+Math.cos(j)*xe,n.y=De+Math.sin(j)*xe,p&&U){var Te=Math.max(.6*Mt,3*(U.radius+n.radius))/1.5;n.vx=Math.cos(j)*Te,n.vy=Math.sin(j)*Te}}}function To(n){var l=re.alpha();re.stop(),ao(),Ut.nodes=we,Ut.links=Mo(),so(),re.alpha(Math.max(l,n)),Dt=Lu(we,Ie,Me),et!==null&&(en=vo(et)),tr(),Tn(),ce()}function hs(){if(Ft.length!==0){var n=Ft;if(Ft=[],ke===null){for(var l=0;l<n.length;l++)n[l].resolve();return}for(var p=wo(),D=0,S=0;S<n.length;S++){var M=n[S],G=M.ids,W={nodes:[],whenSeen:M.whenSeen,pending:M.whenSeen,resolve:M.resolve};if(bt.push(W),M.whenSeen){rr.push({request:M,wait:W});continue}for(var U=0;U<G.length;U++){var Y=G[U],ee=qe.get(Y);if(!(!ee||ke.has(Y))){var O=!!M.pop;ds(ee,Ro(M.from,Y),O,!!M.centre,p),ke.add(Y),ur.add(Y);var j=je.get(Y);j.revealMs=Math.max(0,E(M.fade,So)),j.revealPop=O,j.highlight=0,j.reveal=j.revealMs>0?0:1,j.reveal<1&&(nr=!0),W.nodes.push(j),D++}}}!Ot&&rr.length>0&&Lo(),D!==0&&To(.3)}}function Mo(){return lt.size===0?Ie:Ie.filter(function(n){return!lt.has(n.source)&&!lt.has(n.target)})}function Lo(){var n=rr.shift(),l=new Map,p=[];function D(In){var ft={};for(var zo in In)ft[zo]=In[zo];return delete ft.index,ft.vx=0,ft.vy=0,ft.fx=null,ft.fy=null,l.set(In.id,ft),p.push(ft),ft}for(var S=[],M=0;M<Fe.length;M++){var G=Fe[M];if(Wt(G)){var W=D(G);W.fx=G.x,W.fy=G.y,S.push([G,G.x,G.y])}}for(var U=[],Y=n.request,ee=0;ee<Y.ids.length;ee++){var O=Y.ids[ee];!qe.has(O)||ke.has(O)||l.has(O)||(D(qe.get(O)),U.push(O))}for(var j=new Map,be=0;be<de.links.length;be++){var De=de.links[be],xe=De.source.id,Be=De.target.id;!l.has(xe)||!l.has(Be)||(j.has(xe)||j.set(xe,[]),j.has(Be)||j.set(Be,[]),j.get(xe).push(Be),j.get(Be).push(xe))}for(var Te=wo(),yt=gt(),an=new Set(S.map(function(In){return In[0].id})),sn=0;sn<U.length;sn++){for(var Ke=l.get(U[sn]),Ht=Ro(Y.from,Ke.id),Ge=an.has(Ht)?l.get(Ht):null,ln=j.get(Ke.id)||[],cn=0;cn<ln.length&&!Ge;cn++)an.has(ln[cn])&&(Ge=l.get(ln[cn]));var nt;if(Ge){nt=Te&&Math.hypot(Ge.x-Te[0],Ge.y-Te[1])>=1?Math.atan2(Ge.y-Te[1],Ge.x-Te[0]):Math.random()*2*Math.PI,nt+=(Math.random()-.5)*(Math.PI/1.5);var Go=Ge.radius+Ke.radius+4;Ke.x=Ge.x+Math.cos(nt)*Go,Ke.y=Ge.y+Math.sin(nt)*Go}else{nt=Math.random()*2*Math.PI;var Uo=isFinite(yt.minX)?Math.hypot(yt.maxX-yt.minX,yt.maxY-yt.minY)/2+Math.max(Mt,30):Math.random()*10;Ke.x=(Te?Te[0]:0)+Math.cos(nt)*Uo,Ke.y=(Te?Te[1]:0)+Math.sin(nt)*Uo}an.add(Ke.id)}for(var Oo=[],ru=0;ru<de.links.length;ru++){var Wo=de.links[ru],Ho=l.get(Wo.source.id),Xo=l.get(Wo.target.id);Ho&&Xo&&Oo.push({source:Ho,target:Xo})}var uu=gu(F,{nodes:p,links:Oo,linkKeys:de.linkKeys},ju);uu.stop(),uu.alpha(1),Ot={sim:uu,copyById:l,fresh:U,shown:S,job:n}}function ms(){if(Ot){var n=Ot.sim,l=performance.now()+_;do n.tick();while(n.alpha()>=g&&performance.now()<l);n.alpha()<g&&ps()}}function ps(){var n=Ot;Ot=null;for(var l=0,p=0,D=0;D<n.shown.length;D++)l+=n.shown[D][0].x-n.shown[D][1],p+=n.shown[D][0].y-n.shown[D][2];n.shown.length>0&&(l/=n.shown.length,p/=n.shown.length);for(var S=n.job.request,M=n.job.wait,G=0,W=0;W<n.fresh.length;W++){var U=n.fresh[W];if(!ke.has(U)){var Y=qe.get(U),ee=n.copyById.get(U);Y.x=ee.x+l,Y.y=ee.y+p,Y.vx=0,Y.vy=0,ke.add(U);var O=je.get(U);O.revealMs=Math.max(0,E(S.fade,So)),O.revealPop=!!S.pop,O.highlight=0,O.reveal=0,lt.add(O),M.nodes.push(O),G++}}M.pending=!1,G>0&&(ie==="scroll"?!Ae&&!He&&(Ae=Qn()):vt||(vt=Qn()),To(b)),rr.length>0&&Lo(),ce()}function vs(){var n=!1;lt.forEach(function(l){var p=l.screen,D=l.sim.radius*p.scale;p.x+D<0||p.y+D<0||p.x-D>J||p.y-D>Z||(lt.delete(l),l.reveal=l.revealMs>0?0:1,l.reveal<1&&(nr=!0),n=!0)}),n&&(Ut.links=Mo(),Je=!0)}function gs(){for(var n=[],l=0;l<bt.length;l++){var p=bt[l],D=!p.pending&&p.nodes.every(function(S){return S.reveal>=1||lt.has(S)});D?p.resolve():n.push(p)}bt=n}function Ds(n){if(!nr)return!1;for(var l=!1,p=0;p<we.length;p++){var D=we[p];D.reveal>=1||lt.has(D)||(D.reveal=Yt(D.reveal,1,n/D.revealMs),D.reveal<1&&(l=!0))}return nr=l,!0}var ct=null;function Bo(){ct&&ct!==st&&ct!==le&&(ct.fx=null,ct.fy=null),ct=null}function _s(n){Ln=!1;var l=Mn!==null&&mt(Mn)?qe.get(Mn):null;if(!l||!Wt(l)||!Ce||te||!(eu>0)||l===st||l===le){Bo();return}ct!==l&&Bo(),ct=l;var p=Ce[0],D=Ce[1];$e&&(p=J/2+$e[0]*Math.tanh((p-J/2)/$e[0]),D=Z/2+$e[1]*Math.tanh((D-Z/2)/$e[1]));var S=Pt(p,D),M=S[0]-l.x,G=S[1]-l.y,W=Math.hypot(M,G);if(isFinite(W)&&W>=.5){var U=W*mu(.04,n),Y=eu*n/1e3/Math.max(I.k,1e-9),ee=Math.min(W,U,Y);l.x+=M/W*ee,l.y+=G/W*ee,Ln=!0}if($e){var O=mn(H,l.x*I.k+I.x,l.y*I.k+I.y),j=V(O.x,J/2-$e[0],J/2+$e[0]),be=V(O.y,Z/2-$e[1],Z/2+$e[1]);if(j!==O.x||be!==O.y){var De=Pt(j,be);isFinite(De[0])&&isFinite(De[1])&&(l.x=De[0],l.y=De[1],Ln=!0)}}if(l.fx=l.x,l.fy=l.y,!!Ln){kt=!0,ce();for(var xe=0;xe<Ie.length;xe++)if(Ie[xe].source.sim===l||Ie[xe].target.sim===l){rn(.05);break}}}function Fs(){if(Rn.length!==0){var n=Rn;Rn=[];for(var l=0;l<n.length;l++)try{z.onHover(n[l])}catch(p){console.error("[Graph] Director error:",p)}}}var ko={nodes:function(){return de.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return de.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return qe.has(n)&&mt(n)},reveal:function(n,l,p){var D={ids:[].concat(n||[]),from:l,fade:p&&p.fade,pop:!!(p&&p.pop),centre:!!(p&&p.centre),whenSeen:!!(p&&p.whenSeen),resolve:null},S=new Promise(function(M){D.resolve=M});return Ft.push(D),ce(),S},follow:function(n,l,p){Mn=n??null,eu=E(l,120),$e=L(p),ce()},lensOutside:function(n){n?Ne={box:L(n.box),pull:V(E(n.pull,Lr),0,.9)}:Ne=null,Eo(),ce()},magnify:function(n,l){var p=n==null?Tr:V(E(n,Tr),1,16),D=Math.max(0,E(l,Ku));Qe={from:Pe,to:p,t:0,ms:D},ce()},lensMode:function(){return ie},unfocus:function(){Jn=!1,Ze=!1,et=null,en=new Set,Ve(null),ve=[0,0],ie==="scroll"&&(He={at:Cn,release:!0}),ce()},focus:function(n){if(n==null){ko.unfocus();return}var l=je.get(n);if(!(!l||!mt(n))){if(Jn=!1,Ze=!0,et=null,en=new Set,Ve(n),Yr(),ve=[0,0],ie==="scroll"){var p=l.sim;He={at:function(){return[p.x,p.y]},hold:!0}}else ae.style.cursor=Nt(Ce?Gt(Ce):null);ce()}},setStableFit:function(n){co=!!n,ce()},pinLabel:function(n,l){var p=je.get(n);p&&(p.labelPin=l===!1?0:typeof l=="number"?V(l,0,1):1,ce())},positions:function(){for(var n={},l=0;l<Fe.length;l++)Wt(Fe[l])&&(n[Fe[l].id]=[Fe[l].x,Fe[l].y]);return n},hovered:function(){return Me}},xt=null,Bn=!1,Po=!1,ur=new Set;function bs(){if(!Po){if(re.alpha()>=g)return;Po=!0}if(ur.size>0&&re.alpha()<g&&(ur.clear(),Bn=!0),!An||!(I.k>0)){xt&&(xt=null,re.freeze(null));return}var n=Qn();if(!(xt&&!Bn&&Math.abs(n[0]-xt.x)*I.k<f*J&&Math.abs(n[1]-xt.y)*I.k<f*Z&&Math.abs(I.k/xt.k-1)<f)){Bn=!1;for(var l=u*J/2/I.k,p=u*Z/2/I.k,D=new Set,S=0;S<Fe.length;S++){var M=Fe[S];M===le||M.id===Mn||Dt.has(M.id)||ur.has(M.id)||(Math.abs(M.x-n[0])>l||Math.abs(M.y-n[1])>p)&&D.add(M.id)}xt={x:n[0],y:n[1],k:I.k},re.freeze(D)}}var kn=!1,tu=!1,Pn=performance.now(),or=!0;function on(){!tu||kn||(tu=!1,Pn=performance.now()-m,requestAnimationFrame(nu))}function ce(){Je=!0,on()}function Io(){Vu(),Yn.forEach(kr),ce()}document.addEventListener("themechange",Io);var ar=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){or=n[n.length-1].isIntersecting,or&&on()}):null;ar&&ar.observe(ae);function xs(){try{return Ye.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),No(),w(k,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function nu(n){if(!kn){var l=V((n||performance.now())-Pn,0,50);Pn=n||performance.now(),Fs();var p=ns(l);if(p&&(Je=!0,kt=!0),hs(),Ds(l)&&(Je=!0),_s(l),bs(),le&&te){var D=Pt(te.last[0],te.last[1]),S=Math.hypot(D[0]-le.x,D[1]-le.y);S>c/Math.max(I.k,1e-9)&&(zr=Pn,rn(.3)),le.fx=le.x=D[0],le.fy=le.y=D[1],tt=[D[0],D[1]],re.focusCentre(tt),Je=!0}var M=!1;if(is(),_t()||le){var G=Pn-zr,W=vu(G,Yi,to),U=le?W:vu(G,zi,to);re.settle(W,U);var Y=s/Math.max(I.k,1e-9);M=W===0&&U===0&&!re.focusOutOfBounds(Y)&&!re.focusOffRing(Y)}else re.settle(1,1);if(!M&&re.alpha()>=re.alphaMin()&&(re.tick(),Je=!0,kt=!0),ms(),Vn&&(Vn=!1,qi(),Je=!0),(Je||Xr)&&or&&xs()){if(Je=!1,di(we,I,H,$t),lt.size>0&&vs(),bt.length>0&&gs(),Ze){if(et!==null&&Ce&&!te&&ie==="focus"){var ee=Gt(Ce);jr(ee?ee.sim.id:null)}}else ie==="scroll"?Jn&&Ve(as()):(Me!==null||wn!==null||Ln&&Dn)&&Ce&&!te&&$r(qr(Ce));var O=l/Xi,j=Me!==null?1:0;Zn=Yt(Zn,j,O),Xr=mi(we,Ie,O)||Zn!==j,Ut.hoveredId=Me,Ut.hoverAmount=Se(0,1,Zn),Qr.x=H.cx,Qr.y=H.cy,Ut.labelOpacity=Se(0,1,zn),gi(Ut,Co),Ye.render(Co)}if(!kn){fs();var be=or&&(Je||Xr)||p||Ft.length>0||Ot!==null||Rn.length>0||Vn||!M&&re.alpha()>=re.alphaMin();be?requestAnimationFrame(nu):tu=!0}}}if(typeof z.attach=="function")try{z.attach(ko)}catch(n){console.error("[Graph] Director error:",n)}function No(){kn=!0,Vr(),re.stop();for(var n=0;n<bt.length;n++)bt[n].resolve();for(var l=0;l<Ft.length;l++)Ft[l].resolve();bt=[],Ft=[],ae.removeEventListener("pointerdown",Fo),ae.removeEventListener("pointermove",bo),ae.removeEventListener("pointerup",er),ae.removeEventListener("pointercancel",er),ae.removeEventListener("pointerleave",xo),window.removeEventListener("pointermove",yo),document.documentElement.removeEventListener("mouseleave",Ao),document.removeEventListener("themechange",Io),ar&&ar.disconnect(),Ye.destroy()}return nu(),No}var fe=[],Q=[],Oe=0,oe=0;function _e(){for(var k=0;k<fe.length;k++)fe[k]();fe=[]}function We(){oe++;for(var k=0;k<Q.length;k++)Q[k]();Q=[]}var ye=[],Xe=[],wt=null,ge=null,On=null;function wi(k,ue){for(var X=k.composedPath?k.composedPath():[k.target],z=0;z<X.length;z++)if(X[z].matches&&X[z].matches(ue))return!0;return!1}function xr(){We();for(var k=0;k<ye.length;k++){ye[k].classList.remove("active");var ue=ye[k].closest(".sidebar");ue&&(ue.style.zIndex="")}}function gn(){for(var k=0;k<ye.length;k++)if(ye[k].classList.contains("active"))return!0;return!1}function yr(){We();for(var k=oe,ue=A(),X=0;X<ye.length;X++){var z=ye[X];z.classList.add("active");var Vt=z.closest(".sidebar");Vt&&(Vt.style.zIndex="1");var ze=z.querySelector(".global-graph-container");ze&&(function(Er){K(Er,ue,void 0).then(function(ut){k!==oe?ut():Q.push(ut)}).catch(function(ut){console.error("[Graph] Global render error:",ut)})})(ze)}}function Pu(){gn()?xr():yr()}function Iu(){_e();var k=++Oe,ue=A();rt(ue);for(var X=document.querySelectorAll(".graph-container"),z=0;z<X.length;z++)(function(Vt){K(Vt,ue,k).then(function(ze){k===Oe&&fe.push(ze)}).catch(function(ze){console.error("[Graph] Local render error:",ze)})})(X[z])}function Wn(k){var ue=k.detail?k.detail.url:A();if(rt(At(ue)),Iu(),ye=Array.from(document.querySelectorAll(".global-graph-outer")),On)for(var X=0;X<Xe.length;X++)Xe[X].removeEventListener("click",On);Xe=Array.from(document.querySelectorAll(".global-graph-icon")),On=function(){Pu()};for(var X=0;X<Xe.length;X++)Xe[X].addEventListener("click",On);wt&&document.removeEventListener("click",wt),wt=function(z){gn()&&!wi(z,".global-graph-container, .global-graph-icon")&&xr()},document.addEventListener("click",wt),ge&&document.removeEventListener("keydown",ge),ge=function(z){if(z.key==="Escape"){gn()&&xr();return}z.key==="g"&&(z.ctrlKey||z.metaKey)&&!z.shiftKey&&(z.preventDefault(),Pu())},document.addEventListener("keydown",ge),gn()&&yr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){Wn({detail:{url:A()}})}):Wn({detail:{url:A()}}),document.addEventListener("prenav",function(){_e(),We()}),document.addEventListener("nav",Wn),document.addEventListener("render",Wn),window.quartzGraph={version:1,recolours:!0,render:function(k,ue,X){return K(k,ue,void 0,X||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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
  lensSpread: 20,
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
  hoverSettleFade: 1e3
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
  zoom: true,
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
  // The whole graph, focusing on a hovered neighbourhood, and taps select.
  globalGraph: { ...localGraphDefaults, depth: -1, focusOnHover: true, tapAction: "select" }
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
var Graph_default = ((userOpts) => {
  const Graph = ({ displayClass, cfg }) => {
    const { localGraph, globalGraph } = resolveGraphOptions(userOpts);
    return /* @__PURE__ */ u2("div", { class: classNames(displayClass, "graph"), children: [
      /* @__PURE__ */ u2("h3", { children: i18n(cfg.locale ?? "en-US").components.graph.title }),
      /* @__PURE__ */ u2("div", { class: "graph-outer", style: sizeStyle(localGraph), children: [
        /* @__PURE__ */ u2("div", { class: "graph-container", "data-cfg": JSON.stringify(localGraph) }),
        /* @__PURE__ */ u2("button", { class: "global-graph-icon", "aria-label": "Global Graph", children: /* @__PURE__ */ u2(
          "svg",
          {
            version: "1.1",
            xmlns: "http://www.w3.org/2000/svg",
            xmlnsXlink: "http://www.w3.org/1999/xlink",
            x: "0px",
            y: "0px",
            viewBox: "0 0 55 55",
            fill: "currentColor",
            xmlSpace: "preserve",
            children: /* @__PURE__ */ u2(
              "path",
              {
                d: "M49,0c-3.309,0-6,2.691-6,6c0,1.035,0.263,2.009,0.726,2.86l-9.829,9.829C32.542,17.634,30.846,17,29,17\n                s-3.542,0.634-4.898,1.688l-7.669-7.669C16.785,10.424,17,9.74,17,9c0-2.206-1.794-4-4-4S9,6.794,9,9s1.794,4,4,4\n                c0.74,0,1.424-0.215,2.019-0.567l7.669,7.669C21.634,21.458,21,23.154,21,25s0.634,3.542,1.688,4.897L10.024,42.562\n                C8.958,41.595,7.549,41,6,41c-3.309,0-6,2.691-6,6s2.691,6,6,6s6-2.691,6-6c0-1.035-0.263-2.009-0.726-2.86l12.829-12.829\n                c1.106,0.86,2.44,1.436,3.898,1.619v10.16c-2.833,0.478-5,2.942-5,5.91c0,3.309,2.691,6,6,6s6-2.691,6-6c0-2.967-2.167-5.431-5-5.91\n                v-10.16c1.458-0.183,2.792-0.759,3.898-1.619l7.669,7.669C41.215,39.576,41,40.26,41,41c0,2.206,1.794,4,4,4s4-1.794,4-4\n                s-1.794-4-4-4c-0.74,0-1.424,0.215-2.019,0.567l-7.669-7.669C36.366,28.542,37,26.846,37,25s-0.634-3.542-1.688-4.897l9.665-9.665\n                C46.042,11.405,47.451,12,49,12c3.309,0,6-2.691,6-6S52.309,0,49,0z M11,9c0-1.103,0.897-2,2-2s2,0.897,2,2s-0.897,2-2,2\n                S11,10.103,11,9z M6,51c-2.206,0-4-1.794-4-4s1.794-4,4-4s4,1.794,4,4S8.206,51,6,51z M33,49c0,2.206-1.794,4-4,4s-4-1.794-4-4\n                s1.794-4,4-4S33,46.794,33,49z M29,31c-3.309,0-6-2.691-6-6s2.691-6,6-6s6,2.691,6,6S32.309,31,29,31z M47,41c0,1.103-0.897,2-2,2\n                s-2-0.897-2-2s0.897-2,2-2S47,39.897,47,41z M49,10c-2.206,0-4-1.794-4-4s1.794-4,4-4s4,1.794,4,4S51.206,10,49,10z"
              }
            )
          }
        ) })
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