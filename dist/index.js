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
var graph_inline_default = 'var us=Object.defineProperty;var os=(e,t,r)=>t in e?us(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Tr=(e,t,r)=>os(e,typeof t!="symbol"?t+"":t,r);var vc=Object.hasOwnProperty;var Ea,pe,Aa,as,kt,Fa,Ca,Sa,Mu,Lr,Qn,wa,Iu,Bu,ku,is,Ra={},kr=[],ls=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Pr=Array.isArray;function yt(e,t){for(var r in t)e[r]=t[r];return e}function Pu(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Lu(e,t,r,o,a){var l={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Aa,__i:-1,__u:0};return a==null&&pe.vnode!=null&&pe.vnode(l),l}function xn(e){return e.children}function Br(e,t){this.props=e,this.context=t}function bn(e,t){if(t==null)return e.__?bn(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?bn(e):null}function ss(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],l=yt({},t);l.__v=t.__v+1,pe.vnode&&pe.vnode(l),Ba(e.__P,l,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??bn(t),!!(32&t.__u),a),l.__v=t.__v,l.__.__k[l.__i]=l,ds(o,l,a),t.__e=t.__=null,l.__e!=r&&Ta(l)}}function Ta(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Ta(e)}function ba(e){(!e.__d&&(e.__d=!0)&&kt.push(e)&&!Ir.__r++||Fa!=pe.debounceRendering)&&((Fa=pe.debounceRendering)||Ca)(Ir)}function Ir(){try{for(var e,t=1;kt.length;)kt.length>t&&kt.sort(Sa),e=kt.shift(),t=kt.length,ss(e)}finally{kt.length=Ir.__r=0}}function Ma(e,t,r,o,a,l,s,c,d,h,v){var u,f,D,_,F,A,L,S=o&&o.__k||kr,T=t.length;for(d=cs(r,t,S,d,T),u=0;u<T;u++)(D=r.__k[u])!=null&&(f=D.__i!=-1&&S[D.__i]||Ra,D.__i=u,A=Ba(e,D,f,a,l,s,c,d,h,v),_=D.__e,D.ref&&f.ref!=D.ref&&(f.ref&&Nu(f.ref,null,D),v.push(D.ref,D.__c||_,D)),F==null&&_!=null&&(F=_),(L=!!(4&D.__u))||f.__k===D.__k?(d=La(D,d,e,L),L&&f.__e&&(f.__e=null)):typeof D.type=="function"&&A!==void 0?d=A:_&&(d=_.nextSibling),D.__u&=-7);return r.__e=F,d}function cs(e,t,r,o,a){var l,s,c,d,h,v=r.length,u=v,f=0;for(e.__k=new Array(a),l=0;l<a;l++)(s=t[l])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[l]=Lu(null,s,null,null,null):Pr(s)?s=e.__k[l]=Lu(xn,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[l]=Lu(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[l]=s,d=l+f,s.__=e,s.__b=e.__b+1,c=null,(h=s.__i=fs(s,r,d,u))!=-1&&(u--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(a>v?f--:a<v&&f++),typeof s.type!="function"&&(s.__u|=4)):h!=d&&(h==d-1?f--:h==d+1?f++:(h>d?f--:f++,s.__u|=4))):e.__k[l]=null;if(u)for(l=0;l<v;l++)(c=r[l])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=bn(c)),Pa(c,c));return o}function La(e,t,r,o){var a,l;if(typeof e.type=="function"){for(a=e.__k,l=0;a&&l<a.length;l++)a[l]&&(a[l].__=e,t=La(a[l],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=bn(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function fs(e,t,r,o){var a,l,s,c=e.key,d=e.type,h=t[r],v=h!=null&&(2&h.__u)==0;if(h===null&&c==null||v&&c==h.key&&d==h.type)return r;if(o>(v?1:0)){for(a=r-1,l=r+1;a>=0||l<t.length;)if((h=t[s=a>=0?a--:l++])!=null&&(2&h.__u)==0&&c==h.key&&d==h.type)return s}return-1}function xa(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||ls.test(t)?r:r+"px"}function Mr(e,t,r,o,a){var l,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||xa(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||xa(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")l=t!=(t=t.replace(wa,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+l]=r,r?o?r[Qn]=o[Qn]:(r[Qn]=Iu,e.addEventListener(t,l?ku:Bu,l)):e.removeEventListener(t,l?ku:Bu,l);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function ya(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Lr]==null)t[Lr]=Iu++;else if(t[Lr]<r[Qn])return;return r(pe.event?pe.event(t):t)}}}function Ba(e,t,r,o,a,l,s,c,d,h){var v,u,f,D,_,F,A,L,S,T,x,M,P,y,p,E,R=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),l=[c=t.__e=r.__e]),(v=pe.__b)&&v(t);e:if(typeof R=="function"){u=s.length;try{if(S=t.props,T=R.prototype&&R.prototype.render,x=(v=R.contextType)&&o[v.__c],M=v?x?x.props.value:v.__:o,r.__c?L=(f=t.__c=r.__c).__=f.__E:(T?t.__c=f=new R(S,M):(t.__c=f=new Br(S,M),f.constructor=R,f.render=hs),x&&x.sub(f),f.state||(f.state={}),f.__n=o,D=f.__d=!0,f.__h=[],f._sb=[]),T&&f.__s==null&&(f.__s=f.state),T&&R.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=yt({},f.__s)),yt(f.__s,R.getDerivedStateFromProps(S,f.__s))),_=f.props,F=f.state,f.__v=t,D)T&&R.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),T&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(T&&R.getDerivedStateFromProps==null&&S!==_&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(S,M),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(S,f.__s,M)===!1){t.__v!=r.__v&&(f.props=S,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(I){I&&(I.__=t)}),kr.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&s.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(S,f.__s,M),T&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(_,F,A)})}if(f.context=M,f.props=S,f.__P=e,f.__e=!1,P=pe.__r,y=0,T)f.state=f.__s,f.__d=!1,P&&P(t),v=f.render(f.props,f.state,f.context),kr.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,P&&P(t),v=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++y<25);f.state=f.__s,f.getChildContext!=null&&(o=yt(yt({},o),f.getChildContext())),T&&!D&&f.getSnapshotBeforeUpdate!=null&&(A=f.getSnapshotBeforeUpdate(_,F)),p=v!=null&&v.type===xn&&v.key==null?Ia(v.props.children):v,c=Ma(e,Pr(p)?p:[p],t,r,o,a,l,s,c,d,h),f.base=t.__e,t.__u&=-161,f.__h.length&&s.push(f),L&&(f.__E=f.__=null)}catch(I){if(s.length=u,t.__v=null,d||l!=null){if(I.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;l!=null&&(l[l.indexOf(c)]=null),t.__e=c}else if(l!=null)for(E=l.length;E--;)Pu(l[E])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),I.then||ka(t),pe.__e(I,t,r)}}else l==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=ms(r.__e,t,r,o,a,l,s,d,h);return(v=pe.diffed)&&v(t),128&t.__u?void 0:c}function ka(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(ka))}function ds(e,t,r){for(var o=0;o<r.length;o++)Nu(r[o],r[++o],r[++o]);pe.__c&&pe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(l){l.call(a)})}catch(l){pe.__e(l,a.__v)}})}function Ia(e){return typeof e!="object"||e==null||e.__b>0?e:Pr(e)?e.map(Ia):e.constructor!==void 0?null:yt({},e)}function ms(e,t,r,o,a,l,s,c,d){var h,v,u,f,D,_,F,A=r.props||Ra,L=t.props,S=t.type;if(S=="svg"?a="http://www.w3.org/2000/svg":S=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),l!=null){for(h=0;h<l.length;h++)if((D=l[h])&&"setAttribute"in D==!!S&&(S?D.localName==S:D.nodeType==3)){e=D,l[h]=null;break}}if(e==null){if(S==null)return document.createTextNode(L);e=document.createElementNS(a,S,L.is&&L),c&&(pe.__m&&pe.__m(t,l),c=!1),l=null}if(S==null)A===L||c&&e.data==L||(e.data=L);else{if(l=S=="textarea"&&L.defaultValue!=null?null:l&&Ea.call(e.childNodes),!c&&l!=null)for(A={},h=0;h<e.attributes.length;h++)A[(D=e.attributes[h]).name]=D.value;for(h in A)D=A[h],h=="dangerouslySetInnerHTML"?u=D:h=="children"||h in L||h=="value"&&"defaultValue"in L||h=="checked"&&"defaultChecked"in L||Mr(e,h,null,D,a);for(h in L)D=L[h],h=="children"?f=D:h=="dangerouslySetInnerHTML"?v=D:h=="value"?_=D:h=="checked"?F=D:c&&typeof D!="function"||A[h]===D||Mr(e,h,D,A[h],a);if(v)c||u&&(v.__html==u.__html||v.__html==e.innerHTML)||(e.innerHTML=v.__html),t.__k=[];else if(u&&(e.innerHTML=""),Ma(t.type=="template"?e.content:e,Pr(f)?f:[f],t,r,o,S=="foreignObject"?"http://www.w3.org/1999/xhtml":a,l,s,l?l[0]:r.__k&&bn(r,0),c,d),l!=null)for(h=l.length;h--;)Pu(l[h]);c&&S!="textarea"||(h="value",S=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[h]||S=="progress"&&!_||S=="option"&&_!=A[h])&&Mr(e,h,_,A[h],a),h="checked",F!=null&&F!=e[h]&&Mr(e,h,F,A[h],a))}return e}function Nu(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){pe.__e(a,r)}}function Pa(e,t,r){var o,a;if(pe.unmount&&pe.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Nu(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(l){pe.__e(l,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Pa(o[a],t,r||typeof e.type!="function");r||Pu(e.__e),e.__c=e.__=e.__e=void 0}function hs(e,t,r){return this.constructor(e,r)}Ea=kr.slice,pe={__e:function(e,t,r,o){for(var a,l,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((l=a.constructor)&&l.getDerivedStateFromError!=null&&(a.setState(l.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),s=a.__d),s)return a.__E=a}catch(c){e=c}throw e}},Aa=0,as=function(e){return e!=null&&e.constructor===void 0},Br.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=yt({},this.state),typeof e=="function"&&(e=e(yt({},r),this.props)),e&&yt(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),ba(this))},Br.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),ba(this))},Br.prototype.render=xn,kt=[],Ca=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Sa=function(e,t){return e.__v.__b-t.__v.__b},Ir.__r=0,Mu=Math.random().toString(8),Lr="__d"+Mu,Qn="__a"+Mu,wa=/(PointerCapture)$|Capture$/i,Iu=0,Bu=ya(!1),ku=ya(!0),is=0;function It(e){let t=Ds(gs(e,"index"),!0);return t.length===0?"/":t}function Na(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Gu(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Nr(e,t){let r=t??Gu(),o=e.startsWith("/")?e:"/"+e;return r+o}function vs(e,t){return e===t||e.endsWith("/"+t)}function gs(e,t){return vs(e,t)&&(e=e.slice(0,-t.length)),e}function Ds(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Ga(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Oa(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Gr(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function en(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function Ou(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function X(e,t,r){return Math.min(r,Math.max(t,e))}function de(e,t,r){return e+(t-e)*r}function Se(e,t,r){let o=X((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Or(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function _s(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var ja=8;function Fs(e,t,r,o=ja){let a=t,l=r,s=-1,c=-1;for(let d=0;d<r;d++){let h=d*t*4;for(let v=0;v<t;v++)e[h+v*4+3]<=o||(v<a&&(a=v),v>s&&(s=v),d<l&&(l=d),c=d)}return s<0?null:{x:a,y:l,width:s-a+1,height:c-l+1}}var bs=4096*4096;function Va(e,t,r=1){let o=X(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>bs;)a/=2;return a}function xs(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Ua(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var ys={disc:.9,diamond:1},Es=.98;function As(e,t,r,o,a=ja){let l=Fs(e,t,r,a);if(!l)return null;let s=l.x+l.width/2,c=l.y+l.height/2,d=0,h=0;for(let v=l.y;v<l.y+l.height;v++){let u=v*t*4,f=Math.abs(v+.5-c)+.5;for(let D=l.x;D<l.x+l.width;D++){if(e[u+D*4+3]<=a)continue;h++;let _=Math.abs(D+.5-s)+.5,F=o==="diamond"?_+f:Math.hypot(_,f);F>d&&(d=F)}}return{bounds:l,cover:h/(l.width*l.height),reach:d}}function Cs(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*ys[e.shape]}var Ur=128;function $a(e,t,r){let o=xs(e),a=o?o[0]/o[1]:1,l=a>=1?Ur:Math.max(1,Math.round(Ur*a)),s=a>=1?Math.max(1,Math.round(Ur/a)):Ur,c={x:0,y:0,width:l,height:s},d=Ua(l,s,{willReadFrequently:!0}),h=Ua(t,t);if(!d||!h)return null;try{d[1].drawImage(e,0,0,l,s)}catch{return null}let v=null;try{v=As(d[1].getImageData(0,0,l,s).data,l,s,r.shape)}catch{}let u,f,D;if(v&&v.cover<Es&&v.reach>0)u=t/2*Cs(r)/v.reach,f=v.bounds.x+v.bounds.width/2,D=v.bounds.y+v.bounds.height/2;else{let _=_s(v?v.bounds:c);u=t/_.width,f=_.x+_.width/2,D=_.y+_.height/2}try{h[1].drawImage(e,t/2-f*u,t/2-D*u,l*u,s*u)}catch{return null}return h[0]}var Ss={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Wa(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=Ss[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var Ha=512;function za(e){return String(Math.round(e*1e3)/1e3)}function ws(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,l=e.slice(o,a),s=new Map;for(let f of l.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=Wa(s.get("width")),d=Wa(s.get("height"));if(c!==null&&d!==null)return e;let h=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),v=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;v!==null?c!==null?d=c/v:d!==null?c=d*v:(c=v>=1?Ha:Ha*v,d=c/v):(c=c??300,d=d??150);let u=l.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${za(c)}" height="${za(d)}"`);return e.slice(0,o)+u+e.slice(a)}function Rs(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Ts(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Rs(e,r.type)){let o=ws(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function Xa(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var Ya=new Map;function Ka(e){let t=Ya.get(e);return t||(t=Ts(e).then(r=>Xa(r,!1),()=>Xa(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),Ya.set(e,t)),t}function Ms(e,t,r){let o=e.map((v,u)=>u).sort((v,u)=>(t[u]??0)-(t[v]??0)),a=new Array(e.length).fill(0),l=new Array(e.length).fill(0),s=0,c=0,d=0,h=0;for(let v of o){let u=e[v]??0,f=t[v]??0;s>0&&s+u>r&&(c+=d,s=0,d=0),a[v]=s,l[v]=c,s+=u,d=Math.max(d,f),h=Math.max(h,s)}return{x:a,y:l,width:h,height:c+d}}var Ls=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Bs(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function qa(e,t,r){let o=[],a=[],l=0;for(let s of e){let c=a.length>0&&s.spaced?r+s.width:s.width;a.length>0&&l+c>t?(o.push(a),a=[s],l=s.width):(a.push(s),l+=c)}return a.length>0&&o.push(a),o}function ks(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let c=[];if(r(s)<=t)c.push(s);else for(let d of s.match(Ls)??[s])r(d)<=t?c.push(d):c.push(...Bs(d));c.forEach((d,h)=>o.push({text:d,width:r(d),spaced:h===0}))}if(o.length===0)return[e];let a=r(" "),l=qa(o,t,a);if(l.length>1){let s=0,c=0;for(let v of o)s+=v.width,c=Math.max(c,v.width);let d=Math.max(c,s/l.length),h=t;for(let v=0;v<20&&h-d>.25;v++){let u=(d+h)/2,f=qa(o,u,a);f.length<=l.length?(l=f,h=u):d=u}}return l.map(s=>s.map((c,d)=>d>0&&c.spaced?" "+c.text:c.text).join(""))}var Wr=4;function Qa(e,t,r,o,a,l=2,s=0){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,l)*Math.max(o,1)),v=null;for(;;){let u=t*h;d.font=`${u}px ${r}`;let f=d.measureText("Mg"),D=f.fontBoundingBoxAscent||u*.8,_=f.fontBoundingBoxDescent||u*.25,F=Math.ceil(D+_),A=Math.min(F,Math.ceil(u*1.2)),L=y=>d.measureText(y).width;v??(v=e.map(y=>ks(y,s*h,L)));let S=v.map(y=>y.map(p=>Math.ceil(L(p)))),T=S.map(y=>Math.max(0,...y)),x=v.map(y=>F+(y.length-1)*A),M=Ms(T.map(y=>y+2*Wr),x.map(y=>y+2*Wr),a);if((M.width>a||M.height>a)&&h>.25){h*=.75;continue}c.width=X(M.width,1,a),c.height=X(M.height,1,a),d.font=`${u}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let P=v.map((y,p)=>{let E=(M.x[p]??0)+Wr,R=(M.y[p]??0)+Wr,I=T[p]??0,$=x[p]??0;return y.forEach((w,k)=>{let q=Math.round((I-(S[p]?.[k]??I))/2);d.fillText(w,E+q,R+k*A+D)}),{u0:E/c.width,v0:R/c.height,u1:(E+I)/c.width,v1:(R+$)/c.height,w:I/h,h:$/h}});return{canvas:c,rects:P}}}var Hr={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:0,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},Za={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3,stopAfter:10,stopEnergy:.001};function Uu(e){return(Math.pow(.01,1-X(e,0,1))-.01)/(1-.01)}function Ja(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function ei(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function ti(e,t){return X(Math.log2(e)+1-t,0,1)}function ui(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:l,nodeSize:s}=e,c=e.hideTags===!0,d=e.showTags&&!c,h=p=>c&&p!==o&&p.startsWith("tags/"),v=[],u=new Set,f=new Set,D=new Set([...t.keys()].filter(p=>!h(p)));function _(p,E){let R=p+`\n`+E;p===E||u.has(R)||(u.add(R),v.push({source:p,target:E}))}t.forEach((p,E)=>{if(D.has(E)){for(let R of p.links??[]){let I=It(R);D.has(I)&&_(E,I)}if(d)for(let R of p.tags??[]){if(l.includes(R))continue;let I=It("tags/"+R);f.add(I),_(E,I)}}});let F=new Map;for(let p in r){let E=It(p);if(D.has(E))for(let R of r[p]??[])!R||typeof R.url!="string"||(F.has(R.url)||F.set(R.url,R.text||R.url),_(E,R.url))}let A=new Map;for(let p of v)A.set(p.source,(A.get(p.source)??0)+1),A.set(p.target,(A.get(p.target)??0)+1);let L=new Set;if(a>=0){let p=[o],E=new Set([o]);for(let R=0;R<=a&&p.length>0;R++){let I=[];for(let $ of p){L.add($);for(let w of v)w.source===$&&!E.has(w.target)&&(E.add(w.target),I.push(w.target)),w.target===$&&!E.has(w.source)&&(E.add(w.source),I.push(w.source))}p=I}}else D.forEach(p=>L.add(p)),f.forEach(p=>L.add(p)),F.forEach((p,E)=>L.add(E));let S=e.linkImages??{},T=e.imageSize??1,x=p=>{let E=Object.prototype.hasOwnProperty.call(S,p)?S[p]:void 0;return typeof E=="string"&&E!==""?E:void 0},M=[],P=new Map;L.forEach(p=>{let E=F.has(p),R=!E&&p.startsWith("tags/"),I=E?F.get(p)??p:R?"#"+p.substring(5):t.get(p)?.title||p,$=x(p),w=ei(A.get(p)??0,s),k={id:p,text:I,external:E,tag:R,radius:$?w*T:w};$&&(k.image=$),M.push(k),P.set(p,k)});let y=[];for(let p of v){let E=P.get(p.source),R=P.get(p.target);E&&R&&y.push({source:E,target:R})}return{nodes:M,links:y,linkKeys:u}}function oi(e,t,r,o){return e*(1-t*Math.max(r,o))}function Is(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function ni(e,t,r){let o=e.map(l=>t.size===0||t.has(l.source.id)===t.has(l.target.id)),a=new Map;return e.forEach((l,s)=>{o[s]&&(a.set(l.source.id,(a.get(l.source.id)??0)+1),a.set(l.target.id,(a.get(l.target.id)??0)+1))}),e.map((l,s)=>o[s]?r/Math.min(a.get(l.source.id)??1,a.get(l.target.id)??1):0)}function ri(e){let t=[],r=null,o=Math.random,a=[];function l(){a=(r??[t]).map(c=>{let d=e();return d.initialize?.(c,o),d})}let s=(c=>{for(let d of a)d(c)});return s.initialize=(c,d)=>{t=c,d&&(o=d),l()},s.setGroups=c=>{r=c,l()},s}function Ps(e){let t=[],r=new Set,o=null,a=(l=>{let s=e*l;for(let c of t){let d=o!==null&&r.has(c.id)?o:null;c.vx=(c.vx??0)+((d?d[0]:0)-(c.x??0))*s,c.vy=(c.vy??0)+((d?d[1]:0)-(c.y??0))*s}});return a.initialize=l=>{t=l},a.setFocus=(l,s)=>{r=l,o=l.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},a}function Wu(e,t,r){return e>t?r>0?1-Se(t,t+r,e):0:1}function Ns(){let e=[],t=new Set,r=1,o=1,a=(l=>{if(!(r===1&&o===1))for(let s of e){let c=t.has(s.id)?r:o;s.vx=(s.vx??0)*c,s.vy=(s.vy??0)*c}});return a.initialize=l=>{e=l},a.setFactors=(l,s,c)=>{t=l,r=X(s,0,1),o=X(c,0,1)},a}function ai(e,t,r,o){let a=[],l=(s=>{if(t())for(let c of a){let[d,h]=r(c);d!==0&&(c.vx=(c.vx??0)+d*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return l.initialize=s=>{a=s},l.outside=(s=0)=>{if(!t())return!1;for(let c of a){let[d,h]=r(c);if(o(d,h,s))return!0}return!1},l}function Gs(e=.25){let t=new Set,r=null,o=[0,0],l=ai(e,()=>r!==null,s=>{if(o[0]=0,o[1]=0,!r||s.fx!=null||!t.has(s.id))return o;let c=s.x??0,d=s.y??0;return o[0]=X(c,r[0],r[2])-c,o[1]=X(d,r[1],r[3])-d,o},(s,c,d)=>Math.abs(s)>d||Math.abs(c)>d);return l.setBounds=(s,c)=>{t=s,r=s.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},l}function Os(){let e=new Set,t=(r=>{e.forEach(o=>{o.vx=0,o.vy=0})});return t.setStill=r=>{e=r},t}function Us(e,t,r){let a=r*r,l=[],s=null,c=Math.random,d=null,h=0,v=()=>(c()-.5)*1e-6;function u(_){let F=0;if(_.length){let A=0,L=0,S=0;for(let T=0;T<4;T++){let x=_[T],M=x?Math.abs(x.value):0;x&&M&&(F+=x.value,A+=M,L+=M*x.x,S+=M*x.y)}_.x=L/A,_.y=S/A}else{let A=_;_.x=_.data.x??0,_.y=_.data.y??0;do F+=t;while(A=A.next)}_.value=F}function f(_,F,A,L){if(!_.value||!d)return!0;let S=_.x-(d.x??0),T=_.y-(d.y??0),x=L-F,M=S*S+T*T;if(x*x/.81<M)return S===0&&(S=v(),M+=S*S),T===0&&(T=v(),M+=T*T),M<a&&(M=Math.sqrt(a*M)),d.vx=(d.vx??0)+S*_.value*h/M,d.vy=(d.vy??0)+T*_.value*h/M,!0;if(_.length)return!1;S===0&&(S=v(),M+=S*S),T===0&&(T=v(),M+=T*T),M<a&&(M=Math.sqrt(a*M));let P=_;do{let y=t*h/M;d.vx=(d.vx??0)+S*y,d.vy=(d.vy??0)+T*y}while(P=P.next);return!1}let D=(_=>{if(s){h=_;for(let F of l)d=F,s.visit(f);d=null}});return D.initialize=(_,F)=>{F&&(c=F)},D.setNodes=(_,F)=>{l=F.length>0?_:[],s=F.length>0?e.quadtree(F,A=>A.x??0,A=>A.y??0).visitAfter(u):null},D}function ii(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),l=Math.max(t.shown,a),s=f=>Math.max(1,Math.floor(t.fits(f))||0);if(s(l)>=e){let f=a,D=l;if(s(f)>=e)return[{radius:f,count:e}];for(let _=0;_<30;_++){let F=(f+D)/2;s(F)>=e?D=F:f=F}return[{radius:D,count:e}]}let c=f=>{let D=t.next?t.next(f):NaN;return Math.max(f+o,Number.isFinite(D)?D:0)},d=[l];for(;;){let f=d[d.length-1];if(c(a)>f)break;let D=a,_=f;for(let F=0;F<30;F++){let A=(D+_)/2;c(A)<=f?D=A:_=A}d.push(D)}let h=[],v=e;for(let f=d.length-1;f>=0&&v>0;f--){let D=Math.min(v,s(d[f]));h.push({radius:d[f],count:D}),v-=D}let u=Math.max(l+o,t.hidden||0);for(;v>0;){let f=Math.min(v,Math.max(1,Math.floor(2*Math.PI*u/o)));h.push({radius:u,count:f}),v-=f,u+=o}return h}function li(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let l=e.x??0,s=e.y??0,c=t.map(_=>({id:_.id,theta:Math.atan2((_.y??0)-s,(_.x??0)-l)})).sort((_,F)=>_.theta-F.theta),d=r.filter(_=>_>0),h=d.reduce((_,F)=>_+F,0),v=[];d.forEach((_,F)=>{for(let A=0;A<_;A++)v.push({at:(A+(F+.5)/d.length)/_,ring:F})});for(let _=h;_<a;_++)v.push({at:(_-h+.5)/Math.max(a-h,1),ring:d.length-1});v.sort((_,F)=>_.at-F.at);let u=0,f=0;c.forEach((_,F)=>{let A=2*Math.PI*v[F].at;u+=Math.cos(_.theta-A),f+=Math.sin(_.theta-A)});let D=Math.hypot(u,f)>1e-9?Math.atan2(f,u):0;return c.forEach((_,F)=>{o.set(_.id,{angle:D+2*Math.PI*v[F].at,ring:Math.max(v[F].ring,0)})}),o}function Ws(e=.1){let t=null,r=null,o=[],a=[0,0],s=ai(e,()=>t!==null&&r!==null,c=>{a[0]=0,a[1]=0;let d=t&&r&&c.fx==null?r.get(c.id):void 0;if(!d||!t)return a;let h=o[d.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*h-(c.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*h-(c.y??0),a},(c,d,h)=>Math.hypot(c,d)>h);return s.setRing=(c,d,h)=>{let v=c&&d&&d.size>0&&h.length>0&&h.every(u=>Number.isFinite(u)&&u>=0);t=v?c:null,r=v?d:null,o=v?h:[]},s}function Hu(e,t,r){let o=ni(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((T,x)=>o[x]),l=ri(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),s=Ps(r.centreStrength),c=new Set,d=ri(()=>e.forceCollide(T=>Math.max(60,T.radius)).strength(.5)),h=Us(e,r.chargeStrength,30),v=Ns(),u=Ws(),f=Gs(),D=Os(),_=null,F=new Set,A=new Set,L=e.forceSimulation(t.nodes).force("charge",l).force("stillCharge",h).force("centre",s).force("link",a).force("collide",d).force("settle",v).force("ring",u).force("bounds",f).force("hold",D);function S(){let T=new Set;if(A.size>0)for(let y of t.nodes)A.has(y.id)&&!c.has(y.id)&&y.fx==null&&T.add(y);let x=T.size>0?t.nodes.filter(y=>!T.has(y)):t.nodes,M=Is(x,F);l.setGroups(M),d.setGroups(M);let P=F.size>0?x.filter(y=>!F.has(y.id)):x;h.setNodes(P,[...T]),D.setStill(T),o=ni(t.links,F,r.linkStrength),T.size>0&&t.links.forEach((y,p)=>{T.has(y.source)&&T.has(y.target)&&(o[p]=0)}),a.strength((y,p)=>o[p])}return L.isolate=(T,x=!0)=>{c=T,s.setFocus(c,null),v.setFactors(c,1,1),f.setBounds(c,_);let M=x?T:new Set;A.size===0&&M.size===F.size&&[...M].every(P=>F.has(P))||(F=M,S())},L.freeze=T=>{let x=T??new Set;x.size===0&&A.size===0||(A=x,S())},L.focusCentre=T=>{s.setFocus(c,T)},L.settle=(T,x)=>{v.setFactors(c,T,x)},L.focusBounds=T=>{_=T,f.setBounds(c,_)},L.focusOutOfBounds=(T=0)=>f.outside(T),L.focusRing=(T,x,M)=>{u.setRing(T,x,M)},L.focusOffRing=(T=0)=>u.outside(T),L}function yn(e){return Math.min(e.margin,e.width/2,e.height/2)}function fi(e,t,r){let o=yn(e);return[X(t,o,e.width-o),X(r,o,e.height-o)]}function di(e,t,r){let o=yn(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function mi(e,t){return Math.max(e==="focus"?.05:1,t)}function hi(e){return mi(e.mode,e.magnification)}var zu={m:1,a:0};function pi(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(zu.m=mi(e.mode,t.magnification),zu.a=Math.min(1,t.amount),zu)}function zr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function si(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function ci(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Hs(e,t){return e*t/((e-1)*t+1)}function zs(e,t,r){let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function En(e,t,r,o={x:0,y:0,scale:1}){let a=hi(e),l=pi(e),s=t-e.cx,c=r-e.cy,d=Math.hypot(s,c);if(d<1e-9){let _=F=>F<1?1/F:F;return o.x=e.cx,o.y=e.cy,o.scale=l?de(_(a),_(l.m),l.a):_(a),o}let h=s/d,v=c/d,u=di(e,h,v),f=d/u,D;if(e.mode==="focus"){if(D=zr(a,f),o.scale=ci(a,f,D),l){let _=zr(l.m,f);D=de(D,_,l.a),o.scale=de(o.scale,ci(l.m,f,_),l.a)}}else D=Hs(a,f),o.scale=zs(a,f,D);return o.x=e.cx+h*D*u,o.y=e.cy+v*D*u,o}function Zn(e,t,r){let o=hi(e),a=t-e.cx,l=r-e.cy,s=Math.hypot(a,l);if(s<1e-9)return[e.cx,e.cy];let c=a/s,d=l/s,h=di(e,c,d),v,u=pi(e);if(u){let f=s/h,D=0,_=f>1?si(Math.max(o,u.m),f):1;for(let F=0;F<50;F++){let A=(D+_)/2;de(zr(o,A),zr(u.m,A),u.a)<f?D=A:_=A}v=(D+_)/2}else if(e.mode==="focus")v=si(o,s/h);else{let f=o>1?o/(o-1)*.999999999:1/0,D=Math.min(s/h,f);v=D/(o-(o-1)*D)}return[e.cx+c*v*h,e.cy+d*v*h]}function Jn(e,t){return!(e>1+1e-9)||!(t>0)?1:X((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function vi(e,t){let r=yn(e),o=X(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function Xu(e){return 2/3*e}function gi(e,t){return t>0?Se(Xu(t),t,e):1}function Xr(e,t,r,o,a,l){let s=Math.max(r-e,0,e-a),c=Math.max(o-t,0,t-l);return Math.hypot(s,c)}function Yu(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Xs=.7;function Di(e,t){return t>0?1-Se(Xs*t,t,e):1}function _i(e){return Math.min(16,.25*e)}function ju(e,t,r,o=1){if(!(r>0)||!(o>0))return e;let a=X(t/r,-1,1);return e*t>=0?o>1?e*(1+(o-1)*a*a):e:e*Math.max(0,1-o*a*a)}var An=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Fi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${An}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,bi=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,xi=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function yi(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Ei}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Et=2048,Ei=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Et}, i / ${Et}), 0);\n}`,Ai=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${An}\n${Ei}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Ci=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Si=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${An}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,wi=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Ri=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${An}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Ti=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Mi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${An}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Li=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Bi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${An}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,ki=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Pt=class{constructor(t,r=64){Tr(this,"stride",t);Tr(this,"data");Tr(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},er=13,$u=4,Ku=8,qu=9,Qu=14,Zu=9,Oi=0,Ju=1,Ye=.001,Ys=.8,js=5,Vs=10,$s=.15,Ks=[0,0,0,.25];function qs(e){return Ou(e.light)>Ou(e.dark)?[...e.light,1]:Ks}var eo=24;function Ui(e,t,r=0){if(e.count===0)return null;let o=e.data,a=1/0,l=1/0,s=-1/0,c=-1/0;for(let d=0;d<e.count*er;d+=er){let h=Math.max(o[d+5],o[d+6],r)+t;a=Math.min(a,Math.min(o[d+1],o[d+3])-h),s=Math.max(s,Math.max(o[d+1],o[d+3])+h),l=Math.min(l,Math.min(o[d+2],o[d+4])-h),c=Math.max(c,Math.max(o[d+2],o[d+4])+h)}return[a,l,s,c]}var Qs=0,Ii=1,Pi=2,Zs=3;function Vu(){return{glow:0,field:new Pt(er),cells:new Pt($u),lines:new Pt(Ku),arrows:new Pt(qu),nodes:new Pt(Qu)}}function to(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Vu(),Vu(),Vu()],labels:new Pt(Zu)}}function tn(e){return Math.sqrt(Math.min(e,2))}var Js={hideScale:0,labelRadius:0};function ec(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function Wi(e,t,r,o=Js){let a=tn(t.k);for(let l of e){let s=l.screen;En(r,(l.sim.x??0)*t.k+t.x,(l.sim.y??0)*t.k+t.y,s),s.visibility=gi(s.scale,o.hideScale),s.scale*=a,s.labelRange=Di(Math.hypot(s.x-r.cx,s.y-r.cy),o.labelRadius);let c=l.reveal??1;c<1&&(s.visibility*=Se(0,1,c),l.revealPop&&(s.scale*=ec(c)))}}function no(e){return e<=1?e:Math.sqrt(e)}function Hi(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let l of e){if(l.screen.visibility<=Ye)continue;let s=Math.hypot(l.screen.x-t,l.screen.y-r)-Nt(l);s>=o||a.set(l.sim.id,1-Se(0,o,s))}return a}function ro(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function zi(e,t,r){let o=!1,a=l=>{let s=l.active?1:0,c=nn(l.highlight??0,s,r);l.highlight=c,c!==s&&(o=!0)};for(let l of e)a(l);for(let l of t)a(l);return o}function nn(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Cn(e){return e.highlight===void 0?e.active?1:0:Se(0,1,e.highlight)}function tc(e,t){let r=1-X(t,0,1);return e?[0,r,1]:[r<1-Ye?1:0,r,0]}function Nt(e){return e.sim.radius*e.screen.scale}function uo(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Nt(e)+4}function Xi(e,t,r,o=()=>!0){let a=null,l=1/0;for(let s of e){if(!o(s)||!uo(s,t,r))continue;let c=Math.hypot(t-s.screen.x,r-s.screen.y);c<l&&(a=s,l=c)}return a}function oo(e,t,r,o=null){return o&&uo(o,t,r)?o:Xi(e,t,r)}function nc(e,t,r,o,a,l){let s=a-r,c=l-o,d=s*s+c*c,h=d>0?X(((e-r)*s+(t-o)*c)/d,0,1):0;return Math.hypot(e-(r+h*s),t-(o+h*c))}function rc(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let l=a.source.screen,s=a.target.screen;l.visibility<.5&&s.visibility<.5||(o=Math.min(o,nc(t,r,l.x,l.y,s.x,s.y)))}return o}function Yi(e,t,r,o,a,l){return!a||!(l>0)||uo(a,r,o)||!(rc(t,r,o)<=l)?oo(e,r,o,a):Xi(e,r,o,s=>s.active&&s!==a)??a}function ji(e,t=to()){let{nodes:r,links:o,hoveredId:a,options:l,palette:s}=e,c=X(e.hoverAmount??(a!==null?1:0),0,1),d=x=>t.layers[x.active?Pi:Ii],h=(x,M)=>{let P=tc(x.active,Cn(x));for(let y=0;y<Zs;y++){let p=P[y];p>Ye&&M(t.layers[y],p)}};t.labelColor=s.dark;let v=e.labelClip;t.labelClip=v&&v.radius>0?[v.x,v.y,v.radius]:[0,0,0];for(let x of t.layers)x.field.reset(),x.cells.reset(),x.lines.reset(),x.arrows.reset(),x.nodes.reset();t.labels.reset();let u=Ys*c,f=x=>l.focusOnHover?u*(1-Cn(x)):0,D=Gr(s.lightgray,s.light,u),_=Gr(s.gray,s.light,u),F=(x,M,P)=>en(x,M,D,s.gray,Cn(P)),A=(x,M,P)=>en(x,M,_,s.gray,Cn(P));if(l.organic){let x=l.organicStyle==="cells"?"cells":"goo";t.membrane={style:x,blend:js*l.organicBlend,edgeWidth:Math.max(l.linkThickness,.5)/2,wall:qs(s)},t.lineHalfWidth=0,t.layers[Qs].glow=0,t.layers[Ii].glow=l.organicGlow,t.layers[Pi].glow=0;let M=x==="cells",P=M?Math.max(0,l.cellSize??Vs):0,y=Gr(s.lightgray,s.gray,.3);for(let p of r){let E=p.screen.visibility;if(E<=Ye)continue;let R=f(p),I=Nt(p)+P;h(p,($,w)=>{let k=$.field.alloc(),q=$.field.data;if(q[k]=0,q[k+1]=p.screen.x,q[k+2]=p.screen.y,q[k+3]=p.screen.x,q[k+4]=p.screen.y,q[k+5]=I,q[k+6]=I,q[k+10]=E,q[k+11]=E,q[k+12]=w,!M){en(q,k+7,p.stroke,s.light,R);return}en(q,k+7,D,y,Cn(p));for(let ke=0;ke<3;ke++){let tt=de(p.stroke[ke],s.light[ke],R);q[k+7+ke]=de(q[k+7+ke],tt,$s)}let oe=$.cells.alloc(),De=$.cells.data;De[oe]=p.screen.x,De[oe+1]=p.screen.y,De[oe+2]=I*E,De[oe+3]=0})}for(let p of o){if(!p.drawLine)continue;let E=p.source,R=p.target;E.screen.visibility<=Ye&&R.screen.visibility<=Ye||h(p,({field:I},$)=>{let w=I.alloc(),k=I.data;k[w]=1,k[w+1]=E.screen.x,k[w+2]=E.screen.y,k[w+3]=R.screen.x,k[w+4]=R.screen.y,k[w+5]=Nt(E)*.55,k[w+6]=Nt(R)*.55,F(k,w+7,p),k[w+10]=E.screen.visibility,k[w+11]=R.screen.visibility,k[w+12]=$})}}else if(t.membrane=null,t.lineHalfWidth=l.linkThickness/2,l.linkThickness>0)for(let x of o){if(!x.drawLine)continue;let M=Math.min(x.source.screen.visibility,x.target.screen.visibility);if(M<=Ye)continue;let P=d(x).lines,y=P.alloc(),p=P.data;p[y]=x.source.screen.x,p[y+1]=x.source.screen.y,p[y+2]=x.target.screen.x,p[y+3]=x.target.screen.y,F(p,y+4,x),p[y+7]=M}if(l.arrows){let x=2*Math.sqrt(l.linkThickness);for(let M of o){let P=M.source.screen,y=M.target.screen,p=Math.min(P.visibility,y.visibility);if(p<=Ye)continue;let E=y.x-P.x,R=y.y-P.y,I=Math.hypot(E,R),$=Nt(M.target)+1;if(!(I>$+4*x))continue;let w=E/I,k=R/I,q=d(M).arrows,oe=q.alloc(),De=q.data;De[oe]=y.x-w*$,De[oe+1]=y.y-k*$,De[oe+2]=w,De[oe+3]=k,De[oe+4]=x,A(De,oe+5,M),De[oe+8]=p}}let L=a===null?void 0:r.find(x=>x.sim.id===a);for(let x of r)x!==L&&Ni(d(x).nodes,x,f(x),s.light);L&&Ni(d(L).nodes,L,f(L),s.light);let S=X(e.labelOpacity??1,0,1);if(S<=Ye&&!r.some(x=>(x.labelPin??0)>Ye))return t;let T=e.fadeHiddenLabels===!0;for(let x of r)x!==L&&Gi(t,x,l,c,S,e.bounds,T);return L&&Gi(t,L,l,c,S,e.bounds,T),t}function Ni(e,t,r,o){let a=t.screen.visibility;if(a<=Ye)return;let l=Nt(t),s=e.alloc(),c=e.data;c[s]=t.screen.x,c[s+1]=t.screen.y,c[s+2]=l,c[s+3]=t.shape,en(c,s+4,t.fill,o,r),en(c,s+7,t.stroke,o,r),c[s+10]=l*t.strokeFactor,c[s+11]=a,c[s+12]=r,c[s+13]=Vi(t)?t.imageLayer:-1}function Vi(e){return e.imageLayer!=null&&e.imageLayer>=0}function Gi(e,t,r,o,a,l,s=!1){if(Vi(t))return;let c=Cn(t),d=X(t.labelPin??0,0,1)*(1-o*(1-c)),h=no(t.screen.scale),v=c<1&&o<1?ti(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,u=Math.max(t.screen.labelRange*a*de(v,s?t.screen.visibility:1,c),d*t.screen.visibility);if(u<=Ye)return;let f=Math.max(c,d),D=f>0?de(h,Math.max(h,1),f):h;uc(e,t,D,u,l,d>Ye)}function uc(e,t,r,o,a,l=!1){let s=t.label;if(!s||s.w<=0)return;let c=s.w*r,d=s.h*r,h=Nt(t),v=t.screen.x-c/2,u=t.screen.y+h+5*r;if(a){if(!l&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>a.width||t.screen.y-h>a.height))return;let L=a.padding;v=X(v,L,Math.max(L,a.width-L-c)),u+d>a.height-L&&(u=t.screen.y-h-5*r-d),u=Math.max(u,L)}let[f,D,_]=e.labelClip;if(!l&&_>0&&Xr(f,D,v,u,v+c,u+d)>=_)return;let F=e.labels.alloc(),A=e.labels.data;A[F]=v,A[F+1]=u,A[F+2]=c,A[F+3]=d,A[F+4]=s.u0,A[F+5]=s.v0,A[F+6]=s.u1,A[F+7]=s.v1,A[F+8]=l?-o:o}var Zi=2,ac=1,ic=new Uint32Array(4),lc=new Float32Array([1]),$i=5,Ki=["u_size"];function sc(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[l,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(l);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,s),e.compileShader(c),e.attachShader(o,c),a.push(c)}return e.linkProgram(o),{program:o,shaders:a}}function cc(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function fc(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function qi(e,t,r,o){let a=[];function l(P){let y=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,y),e.bufferData(e.ARRAY_BUFFER,new Float32Array(P),e.STATIC_DRAW),a.push(y),y}let s=l([-1,-1,1,-1,-1,1,1,1]),c=l([0,0,1,0,0,1,1,1]),d=l([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function v(P,y,p){let{program:E,shaders:R}=sc(e,P,y),I={program:E,vao:e.createVertexArray(),u:{},names:p,shaders:R};return h.push(I),I}function u(P,y){e.bindVertexArray(P),e.bindBuffer(e.ARRAY_BUFFER,y),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(P,y,p,E,R,I){let $=v(P,y,[...Ki,...I]);u($.vao,p);let w=e.createBuffer();a.push(w),e.bindBuffer(e.ARRAY_BUFFER,w);for(let[k,q,oe]of R)e.enableVertexAttribArray(k),e.vertexAttribPointer(k,q,e.FLOAT,!1,E*4,oe*4),e.vertexAttribDivisor(k,1);return e.bindVertexArray(null),{...$,instances:w}}let D=f(Si,wi,s,Ku,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),_=f(Ri,Ti,d,qu,[[1,4,0],[2,1,4],[3,4,5]],[]),F=f(Mi,Li,s,Qu,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),A=f(Bi,ki,c,Zu,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),L=e.createTexture();e.bindTexture(e.TEXTURE_2D,L),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let S=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,S),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function T(P,y=e.NEAREST){let p=e.createTexture();return e.bindTexture(e.TEXTURE_2D,p),e.texStorage2D(e.TEXTURE_2D,1,P,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,y),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),p}function x(){let P=[T(e.R32UI),T(e.R32UI)],y=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,y),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let p=!0,E=P.map(I=>{let $=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,$),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,I,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,y),p&&(p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),$});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!p){for(let I of E)e.deleteFramebuffer(I);for(let I of P)e.deleteTexture(I);return e.deleteRenderbuffer(y),null}let R=v(Ai,Ci,[...Ki,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return u(R.vao,s),e.bindVertexArray(null),{pass:R,ids:P,fbos:E,depth:y,data:[]}}let M=null;if(o&&e.getExtension("EXT_color_buffer_float")){let P=T(e.RGBA16F,e.LINEAR),y=T(e.R16F,e.LINEAR),p=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,p),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,P,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,y,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let E=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),E){let R=f(Fi,bi,s,er,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),I=o==="cells"?x():null,$=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];I&&$.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let w=v(xi,yi(!!I),$);M={field:R,fbo:p,texture:P,opacity:y,composite:w,cells:I}}else e.deleteFramebuffer(p),e.deleteTexture(P),e.deleteTexture(y)}return{buffers:a,programs:h,unchecked:!0,membrane:M,line:D,arrow:_,node:F,label:A,atlas:L,images:S}}function Qi(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let l of a.shaders)e.deleteShader(l)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Ji(e,t,r,o,a){let l=Math.max(1,Math.round(t*o)),s=Math.max(1,Math.round(r*o)),c=Math.min(o,ac),d=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=l,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let v=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!v)return null;let u=v,f=u.getExtension("KHR_parallel_shader_compile"),D=qi(u,d,h,a),_=null,F=0,A=[],L=[],S=!1;function T(){!D||!_||(u.bindTexture(u.TEXTURE_2D,D.atlas),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,_),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.generateMipmap(u.TEXTURE_2D),x(u.TEXTURE_2D))}function x(w){u.texParameteri(w,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(w,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(w,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(w,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE)}let M=1;function P(){let w=D;if(!w||F===0||A.length===0)return;L.length!==A.length&&(u.deleteTexture(w.images),w.images=u.createTexture(),u.bindTexture(u.TEXTURE_2D_ARRAY,w.images),M=Math.floor(Math.log2(F))+1,u.texStorage3D(u.TEXTURE_2D_ARRAY,M,u.RGBA8,F,F,A.length),x(u.TEXTURE_2D_ARRAY),L=A.map(()=>null)),u.bindTexture(u.TEXTURE_2D_ARRAY,w.images),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let k=!1;A.forEach((q,oe)=>{!q||q===L[oe]||(u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,oe,F,F,1,u.RGBA,u.UNSIGNED_BYTE,q),L[oe]=q,k=!0)}),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),k&&u.generateMipmap(u.TEXTURE_2D_ARRAY)}function y(w){w.preventDefault(),D=null}function p(){if(!S)try{D=qi(u,d,h,a),L=[],T(),P(),$.onRestored?.()}catch(w){console.error("[Graph] Could not restore WebGL:",w)}}e.addEventListener("webglcontextlost",y),e.addEventListener("webglcontextrestored",p);function E(w,k){u.bindBuffer(u.ARRAY_BUFFER,w.instances),u.bufferData(u.ARRAY_BUFFER,k.view(),u.DYNAMIC_DRAW)}function R(w){u.useProgram(w.program),u.uniform2f(w.u.u_size??null,t,r)}function I(w,k,q){if(!w.every(Number.isFinite))return[0,0,k,q];let oe=k/t,De=q/r,ke=Math.max(0,Math.floor(w[0]*oe)-1),tt=Math.min(k,Math.ceil(w[2]*oe)+1),At=Math.max(0,Math.floor(w[1]*De)-1),Gt=Math.min(q,Math.ceil(w[3]*De)+1);return tt<=ke||Gt<=At?null:[ke,q-Gt,tt-ke,Gt-At]}let $={get organicSupported(){return!!D?.membrane},maxTextureSize:Math.min(4096,u.getParameter(u.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,u.getParameter(u.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(w){_=w,T()},setImages(w,k){w!==F&&(L=[]),F=w,A=k.slice(),P()},ready(){if(S||!D||u.isContextLost()||!D.unchecked)return!0;if(!cc(u,f,D.programs))return!1;D.unchecked=!1;try{fc(u,D.programs)}catch(w){throw Qi(u,D),D=null,w}return!0},render(w){if(S||!D||u.isContextLost()||!$.ready())return;let k=D,q=1/o;u.viewport(0,0,l,s),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND);let oe=w.membrane,De=Math.max(oe?.blend??0,.001);function ke(Q,_e,ne){let nt=Math.max(1,Math.ceil(ne.count/Et)),le=Q.data[_e];(!le||le.rows<nt)&&(le&&u.deleteTexture(le.texture),le={texture:u.createTexture(),rows:Math.max(nt,2*(le?.rows??0))},Q.data[_e]=le,u.bindTexture(u.TEXTURE_2D,le.texture),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,Et,le.rows,0,u.RGBA,u.FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST)),u.bindTexture(u.TEXTURE_2D,le.texture);let Fe=Math.floor(ne.count/Et),Ge=ne.count-Fe*Et;if(Fe>0&&u.texSubImage2D(u.TEXTURE_2D,0,0,0,Et,Fe,u.RGBA,u.FLOAT,ne.data,0),Ge>0){let je=Fe*Et*$u;u.texSubImage2D(u.TEXTURE_2D,0,0,Fe,Ge,1,u.RGBA,u.FLOAT,ne.data,je)}return le.texture}function tt(Q,_e,ne){let nt=ke(Q,ne,_e.cells),le=Q.pass;u.disable(u.BLEND),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),R(le),u.uniform1i(le.u.u_cells??null,2),u.uniform1i(le.u.u_first??null,3),u.uniform1f(le.u.u_reach??null,eo),u.uniform1f(le.u.u_depthScale??null,.5/(t+r)**2),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,nt),u.bindVertexArray(le.vao);for(let Fe of[0,1])u.bindFramebuffer(u.FRAMEBUFFER,Q.fbos[Fe]),u.clearBufferuiv(u.COLOR,0,ic),u.clearBufferfv(u.DEPTH,0,lc),_e.cells.count!==0&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,Q.ids[Fe===0?1:0]),u.uniform1f(le.u.u_skipFirst??null,Fe),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,_e.cells.count));return u.disable(u.DEPTH_TEST),u.enable(u.BLEND),nt}function At(Q,_e,ne){if(!oe)return;let nt=7*De+2,le=Ui(_e.field,nt,oe.edgeWidth),Fe=le&&I(le,l,s),Ge=le&&I(le,d,h);if(!Fe||!Ge)return;u.enable(u.SCISSOR_TEST),u.viewport(0,0,d,h),u.scissor(Ge[0],Ge[1],Ge[2],Ge[3]),u.bindFramebuffer(u.FRAMEBUFFER,Q.fbo),u.clear(u.COLOR_BUFFER_BIT);let je=Q.field;E(je,_e.field),R(je),u.uniform1f(je.u.u_pad??null,nt),u.uniform1f(je.u.u_blend??null,De),u.uniform1f(je.u.u_edge??null,oe.edgeWidth),u.blendFunc(u.ONE,u.ONE),u.bindVertexArray(je.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,_e.field.count);let ct=Q.cells,Sn=ct?tt(ct,_e,ne):null;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,l,s),u.scissor(Fe[0],Fe[1],Fe[2],Fe[3]),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);let xe=Q.composite;u.useProgram(xe.program),u.uniform2f(xe.u.u_canvas??null,l,s),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,Q.texture),u.uniform1i(xe.u.u_field??null,0),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,Q.opacity),u.uniform1i(xe.u.u_opacity??null,1),u.uniform1f(xe.u.u_blend??null,De),u.uniform1f(xe.u.u_dpr??null,o),u.uniform1f(xe.u.u_glow??null,_e.glow),ct&&Sn&&(u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,Sn),u.uniform1i(xe.u.u_cells??null,2),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,ct.ids[0]),u.uniform1i(xe.u.u_first??null,3),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,ct.ids[1]),u.uniform1i(xe.u.u_second??null,4),u.uniform2f(xe.u.u_size??null,t,r),u.uniform1f(xe.u.u_wall??null,oe.edgeWidth),u.uniform4f(xe.u.u_wallTint??null,...oe.wall),u.uniform1f(xe.u.u_reach??null,eo)),u.bindVertexArray(xe.vao),u.drawArrays(u.TRIANGLES,0,3),u.disable(u.SCISSOR_TEST)}function Gt(Q,_e){if(Q.field.count>0&&k.membrane&&At(k.membrane,Q,_e),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),Q.lines.count>0){let ne=k.line;E(ne,Q.lines),R(ne),u.uniform1f(ne.u.u_halfWidth??null,w.lineHalfWidth),u.uniform1f(ne.u.u_aa??null,q),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Q.lines.count)}if(Q.arrows.count>0){let ne=k.arrow;E(ne,Q.arrows),R(ne),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLES,0,6,Q.arrows.count)}if(Q.nodes.count>0){let ne=k.node;E(ne,Q.nodes),R(ne),u.uniform1f(ne.u.u_aa??null,q),u.activeTexture(u.TEXTURE0+$i),u.bindTexture(u.TEXTURE_2D_ARRAY,k.images),u.uniform1i(ne.u.u_images??null,$i),u.bindVertexArray(ne.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Q.nodes.count)}}if(w.layers.forEach(Gt),w.labels.count>0&&_){let Q=k.label;E(Q,w.labels),R(Q),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,k.atlas),u.uniform1i(Q.u.u_atlas??null,0);let _e=w.labelColor;u.uniform3f(Q.u.u_color??null,_e[0],_e[1],_e[2]);let ne=w.labelClip;u.uniform4f(Q.u.u_clip??null,ne[0],ne[1],ne[2],_i(ne[2])),u.bindVertexArray(Q.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,w.labels.count)}u.bindVertexArray(null),u.disable(u.BLEND)},destroy(){S||(S=!0,e.removeEventListener("webglcontextlost",y),e.removeEventListener("webglcontextrestored",p),D&&!u.isContextLost()&&Qi(u,D),D=null,u.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return $}var el="static/graphExternalLinks",tl="static/graphConfig",nl="static/graphLinkImages";function rl(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,l=1,s=.5,c=.5,d=.12,h=.02,v=1e3/60,u=1.5,f=.1,D=.05,_=4,F=.05,A=.8,L=.3;function S(p,E){return typeof p=="number"&&isFinite(p)?p:E}function T(p){var E=Array.isArray(p)?p[0]:p,R=Array.isArray(p)?p[1]:p;return E>0&&R>0?[E/2,R/2]:null}function x(){var p=Na(),E=Gu();return E&&p.startsWith(E.replace(/^\\//,""))&&(p=p.slice(E.replace(/^\\//,"").length),p.startsWith("/")&&(p=p.slice(1))),p}function M(p){var E=document.querySelector(\'script[src="\'+p+\'"]\');return E?Promise.resolve():new Promise(function(R,I){var $=document.createElement("script");$.src=p,$.crossOrigin="anonymous",$.onload=R,$.onerror=I,document.head.appendChild($)})}function P(p,E){p.textContent=E,p.style.display="flex",p.style.alignItems="center",p.style.justifyContent="center",p.style.color="var(--gray)",p.style.fontSize="0.9rem"}M("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){y()}).catch(function(p){console.error("[Graph] Failed to load libraries:",p);for(var E=document.querySelectorAll(".graph-container"),R=0;R<E.length;R++)P(E[R],"Graph could not load. Check your network connection.")});function y(){var p=window.d3;if(!p){console.error("[Graph] Libraries not loaded");return}var E="graph-visited",R="graph-hide-tags",I=!1;try{I=localStorage.getItem(R)==="true"}catch{}function $(B){I=B;try{localStorage.setItem(R,B?"true":"false")}catch{}}function w(){io(),Rn()&&jr()}var k=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',q=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\';function oe(B,te,V,z,Ve){var ve=document.createElement("button");return ve.type="button",ve.className=te,ve.innerHTML=V,ve.setAttribute("data-tooltip",z),ve.addEventListener("click",Ve),B.appendChild(ve),ve}function De(B,te){var V=oe(B,"graph-tags-toggle",k,te?"Show tags":"Hide tags",function(){$(!I),w()});V.setAttribute("aria-pressed",te?"true":"false"),V.setAttribute("aria-label","Hide tags")}function ke(B,te){var V="Go to the current page";oe(B,"graph-home",q,V,te).setAttribute("aria-label",V)}var tt=new Map;function At(B,te){return tt.has(B)||tt.set(B,fetch(Nr(B+".json")).then(function(V){return V.ok?V.json():{}}).catch(function(V){return console.warn("[Graph] Could not load "+te+":",V),{}})),tt.get(B)}function Gt(B){return/^https?:\\/\\//i.test(B)?B:Nr(B)}function Q(){return new Set(JSON.parse(localStorage.getItem(E)||"[]"))}function _e(B){var te=Q();te.add(B),localStorage.setItem(E,JSON.stringify(Array.from(te)))}function ne(B,te){if(!B)return te;var V=document.createElement("div");V.style.color=B,V.style.position="absolute",V.style.visibility="hidden",document.body.appendChild(V);var z=getComputedStyle(V).color;return V.remove(),z||te}function nt(B){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(B).catch(function(){}),new Promise(function(te){setTimeout(te,1500)})])}async function le(B,te,V,z){var Ve=!!z;z=z||{};var ve=It(te);ve===""&&(ve="index");var Vr=Q();Ga(B);function ft(){return V!==void 0&&V!==je}if(ft())return function(){};var ge=JSON.parse(B.dataset.cfg||"{}");if(z.baseConfig==="global"||z.baseConfig==="local"){var ol=await At(tl,"the graph settings");if(ft())return function(){};var $r=ol[z.baseConfig==="local"?"localGraph":"globalGraph"];$r&&typeof $r=="object"?ge=rl($r,ge):console.warn("[Graph] No graph settings to start from; using the defaults.")}var dt=ge.display||{},al=ge.forces||{},il=ge.drag,Tn=ge.hover!==!1,lo=ge.tapAction==="select",so=S(ge.scale,1),ll=S(ge.fontSize,.6),sl=!!ge.focusOnHover,Kr=ge.zoom===!0,or=Kr&&(!Ve||z.zoom===!0),co=X(S(ge.maxZoomOut,25),1,100)/100,fo=X(S(ge.maxZoomIn,400),100,1e4)/100,mo=!Ve&&ge.homeButton===!0,cl=!Ve&&ge.focusCurrent===!0;function ce(n,i=-1/0,m=1/0){return X(S(dt[n],Hr[n]),i,m)}function ho(n){return typeof dt[n]=="boolean"?dt[n]:Hr[n]}function mt(n){return S(al[n],Za[n])}var Mn={organic:ho("organic"),organicStyle:dt.organicStyle==="goo"||dt.organicStyle==="cells"?dt.organicStyle:Hr.organicStyle,cellSize:ce("cellSize",0,60),organicBlend:ce("organicBlend",.05,10),organicGlow:ce("organicGlow",0,1),linkThickness:ce("linkThickness",0),arrows:ho("arrows"),textFadeThreshold:ce("textFadeThreshold"),focusOnHover:sl},fl=getComputedStyle(document.documentElement),po=fl.getPropertyValue("--bodyFont").trim()||"sans-serif",qr=ll*15,dl=nt(qr+"px "+po),ml=ge.showExternalLinks!==!1?At(el,"external links"):Promise.resolve({}),hl=ge.showLinkImages!==!1?At(nl,"link images"):Promise.resolve({}),Qr;try{var vo=await fetchData;Qr=new Map;for(var go in vo)Qr.set(It(go),vo[go])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var Zr=!Ve&&!!ge.showTags&&ge.tagToggle!==!1,Do=Zr&&I,pl=await ml||{},vl=await hl||{};if(ft())return function(){};for(var me=ui({data:Qr,externalLinks:pl,slug:ve,depth:ge.depth,showTags:!!ge.showTags,hideTags:Do,removeTags:ge.removeTags||[],nodeSize:ce("nodeSize",0),linkImages:vl,imageSize:ce("imageSize",.5,5)}),$e=new Map,ar=0;ar<me.nodes.length;ar++)$e.set(me.nodes[ar].id,me.nodes[ar]);var Oe=null;if(Array.isArray(z.initial)&&(Oe=new Set(z.initial.filter(function(n){return $e.has(n)}))),z.positions)for(var _o in z.positions){var Jr=$e.get(_o),Ln=z.positions[_o];Jr&&Ln&&isFinite(Ln[0])&&isFinite(Ln[1])&&(Jr.x=Ln[0],Jr.y=Ln[1])}function ht(n){return Oe===null||Oe.has(n)}function gl(){return Oe===null?me:{nodes:me.nodes.filter(function(n){return Oe.has(n.id)}),links:me.links.filter(function(n){return Oe.has(n.source.id)&&Oe.has(n.target.id)}),linkKeys:me.linkKeys}}var Ot=Math.max(0,mt("linkDistance")),Fo={centreStrength:Uu(mt("centreForce")),chargeStrength:Ja(mt("repelForce")),linkStrength:Uu(mt("linkForce")),linkDistance:Ot};if(await dl,ft())return function(){};var pt={};function bo(){var n=getComputedStyle(document.documentElement);function i(m,g){return Oa(ne(n.getPropertyValue(m).trim(),g))}pt.secondary=i("--secondary","#c792ea"),pt.tertiary=i("--tertiary","#82aaff"),pt.gray=i("--gray","#6c6c6c"),pt.lightgray=i("--lightgray","#d4d4d4"),pt.dark=i("--dark","#1a1a1a"),pt.light=i("--light","#f5f5f5")}bo();var Z=B.offsetWidth,J=B.offsetHeight||250,eu=Math.min(window.devicePixelRatio||1,Zi),re=document.createElement("canvas");re.style.display="block",re.style.touchAction="none",B.appendChild(re);var Ke=null;try{Ke=Ji(re,Z,J,eu,Mn.organic?Mn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!Ke)return re.remove(),P(B,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};if(Mn.organic=Mn.organic&&Ke.organicSupported,mo||Zr){var ir=document.createElement("div");ir.className="graph-controls",B.appendChild(ir),mo&&ke(ir,ma),Zr&&De(ir,Do)}var ie=dt.lens==="focus"||dt.lens==="scroll"?dt.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",lr=Tn&&ie==="focus",tu=ce("lensMagnification",1,16),Ue=tu,nu=ce("lensReach",0),ru=ce("lensPull",0,.9),xo=nu>0?1-ru:1,yo=ce("lensTransition",0),Ut=ce("lensSpread",0,200),Eo=ce("nodeSpacing",0,1e3),Ao=ce("lensEdgePan",0,1e3),Dl=ce("hoverLinkSlack",0),Co=ce("hoverShift",0,4),So=ce("hoverEdgeBias",0,8),_l=ce("hoverFade",0),wo=ce("hoverDelay",0),Fl=ce("scrollSpeed",.1,10),bl=Math.max(0,mt("hoverRestHold")),xl=Math.max(0,mt("hoverFocusHold")),Bn=Math.max(0,mt("hoverSettleFade")),kn=Math.max(0,mt("stopAfter"))*1e3,Ro=X(mt("stopEnergy"),0,100)/100,To=ce("lensLinkPull",0,.9),yl=ce("lensLinkPullRadius",0),El=Math.min(.9,To*a),In=ce("lensInset",0,Math.min(Z,J)/3),rn={hideScale:ce("lensHideScale",0,1),labelRadius:ce("lensLabelRadius",0)},Al=1-ce("lensSmoothing",0,.95),uu=Jn(Ue,l),Cl=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Wt=!1,sr=0,Mo=Qa(me.nodes.map(function(n){return n.text}),qr,po,eu,Ke.maxTextureSize,no(Ue*tn(2)),ce("labelWidth",0)*qr);Ke.setLabelAtlas(Mo.canvas);function ou(n){var i=pt[n.tint];n.stroke=i,n.fill=n.hollow||n.imageLayer!=null?pt.light:i}for(var cr=[],qe=new Map,fr=0;fr<me.nodes.length;fr++){var vt=me.nodes[fr],Lo=vt.tag||vt.external,au={sim:vt,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:vt.external?Ju:Oi,tint:vt.id===ve||vt.external?"secondary":Vr.has(vt.id)||vt.tag?"tertiary":"gray",hollow:Lo,fill:null,stroke:null,strokeFactor:Lo?.25:0,label:Mo.rects[fr],active:!1,highlight:0,labelPin:0,reveal:1};ou(au),cr.push(au),qe.set(vt.id,au)}for(var un=cr.filter(function(n){return!!n.sim.image}).slice(0,Ke.maxImageLayers),iu=0,lu=0;lu<un.length;lu++)iu=Math.max(iu,un[lu].sim.radius);var Bo=Va(iu*Ue*tn(2),eu,un.length),su=un.map(function(){return null}),dr=!1;un.forEach(function(n,i){Ka(Gt(n.sim.image)).then(function(m){if(!(Yn||!m)){var g=$a(m,Bo,{shape:n.shape===Ju?"diamond":"disc",ring:d});g&&(su[i]=g,dr=!0,Qt())}})});function Sl(){Ke.setImages(Bo,su),un.forEach(function(n,i){su[i]&&(n.imageLayer=i,n.strokeFactor=d,ou(n))})}for(var mr=0,cu=0;cu<me.nodes.length;cu++)mr=Math.max(mr,me.nodes[cu].radius);var wl=me.links.map(function(n){var i=me.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:qe.get(n.source.id),target:qe.get(n.target.id),drawLine:!(i&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),on,be,Re,We;function ko(){on=gl(),be=on.nodes,Re=cr.filter(function(n){return ht(n.sim.id)}),We=wl.filter(function(n){return ht(n.source.sim.id)&&ht(n.target.sim.id)})}var ue,Io,an,hr,fu;function Po(){ue=Hu(p,on,Fo),ue.stop(),Io=ue.force("link"),an=on.links.map(function(){return Ot}),hr=an.slice(),fu=!0,Lt=null,Xn=!0}ko(),Po();var H={mode:ie,width:Z,height:J,margin:In,cx:Z/2,cy:J/2,magnification:ie==="focus"?1:Ue,mix:ie==="focus"?{magnification:Ue,amount:0}:null},Pn=[Z/2,J/2],St=1,rt=null,ln=ie==="focus"?0:1,sn=ln,Nn=new Map,Ht=!0,U={k:1,x:Z/2,y:J/2},cn=!0,Ee=null,he=[0,0],Ie=null,Qe=null,pr=!1,zt=1,wt=1,Te=null,Xt=1,ae=null,Me=null;function Yt(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=0;i<be.length;i++){var m=be[i];m.x<n.minX&&(n.minX=m.x),m.x>n.maxX&&(n.maxX=m.x),m.y<n.minY&&(n.minY=m.y),m.y>n.maxY&&(n.maxY=m.y)}return n}function Gn(){var n=Yt();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Rl(n){return Math.min(mr*tn(n),Math.min(Z,J)/8)}function No(n,i){var m=2*(In+Math.min(i,Math.min(Z,J)/8)),g=Math.max(Z-m,1)/Math.max(n.maxX-n.minX,1),b=Math.max(J-m,1)/Math.max(n.maxY-n.minY,1);return X(Math.min(g,b,1)*so,e,t)}function Tl(n){if(!(Eo>0)||be.length<2)return 0;var i=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),m=Math.min(Eo/Math.sqrt(i/be.length),1)*so;return X(m,e,t)}function vr(n,i,m,g,b){var C=Math.max(g/2-In-Rl(b),1)/b;return m-i<=2*C?(i+m)/2:X(n,i+C,m-C)}function Go(n,i){return Qe?[vr(Qe[0],n.minX,n.maxX,Z,i),vr(Qe[1],n.minY,n.maxY,J,i)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function gr(){return[(Z/2-U.x)/U.k,(J/2-U.y)/U.k]}var Oo=!!z.stableFit;function Ml(n){var i=Math.max(Z/2-In,1),m=Math.max(J/2-In,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-i),minY:Math.min(isFinite(n.minY)?n.minY:0,-m),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,i),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,m)}}function du(){var n=Yt();if(Oo&&(n=Ml(n)),!isFinite(n.minX))return pr=!1,{k:zt,base:1,x:Z/2,y:J/2};var i=No(n,0);i=No(n,mr*tn(i));var m=i;i=Math.max(i,Tl(n));var g=mu(i);pr=g>m*(1+1e-6);var b=ie==="scroll"&&Ee?Ee:Go(n,g);return{k:g,base:i,x:Z/2-g*b[0],y:J/2-g*b[1]}}function mu(n){return X(n*zt,e,t)}function Ll(n){if(zt===wt)return ae||(Te=null),!1;var i=cn?1:Or(L,n),m=Math.exp(de(Math.log(zt),Math.log(wt),i));return Math.abs(m/wt-1)<.001&&(m=wt),zt=m,!0}function Uo(n){var i=Zn(H,Te.screen[0],Te.screen[1]);return[Te.world[0]+(Z/2-i[0])/n,Te.world[1]+(J/2-i[1])/n]}function Bl(n,i){if(wt=X(n,co,fo),Te=null,i){var m=gt(i[0],i[1]);isFinite(m[0])&&isFinite(m[1])&&(Te={screen:i,world:m})}Te&&(Me=null,Ie=null),se()}function Wo(n,i,m){return n<m?-Se(0,1,(m-n)/m):n>i-m?Se(0,1,(n-(i-m))/m):0}function kl(n){if(!(Ao>0)||!pr||!we||!Wt||He)return!1;var i=Math.min(Ao,Math.min(Z,J)/3),m=Wo(we[0],Z,i),g=Wo(we[1],J,i);if(m===0&&g===0)return!1;var b=A*Math.min(Z,J)*n/1e3/Math.max(U.k,1e-9),C=Qe||gr(),O=Yt(),G=[vr(C[0]+m*b,O.minX,O.maxX,Z,U.k),vr(C[1]+g*b,O.minY,O.maxY,J,U.k)];Qe=G;var N=Math.abs(G[0]-C[0])+Math.abs(G[1]-C[1])>1e-9;return N&&(Me=null),N}function Il(n){var i=cn?1:Or(Al,n),m=cn?1:n/yo,g=!1,b=.15;rt&&(rt.t=cn?1:nn(rt.t,1,n/rt.ms),Pl(de(rt.from,rt.to,Se(0,1,rt.t))),rt.t>=1&&(rt=null,Ne&&yr()),g=!0);var C=Ll(n);if(C&&(g=!0),cn){ie==="focus"&&Me&&Ft(Me)&&(Qe=[Me.x,Me.y]);var O=du();U={k:O.k,x:O.x,y:O.y},Xt=O.base,g=!0}else if(ie==="scroll"){if(Ie&&!Y){var G=Ee||Gn(),N=hu(Ie.at()),K=de(G[0],N[0],i),ee=de(G[1],N[1],i);Ee=[K,ee],Math.hypot(N[0]-K,N[1]-ee)*U.k*Ue<.5&&(Ee=Ie.release?null:N,Ie.hold||(Ie=null))}var W=Ne||lt()?Xt:de(Xt,du().base,b);Xt=W;var j=mu(W);Te&&(Ee=hu(Uo(j)));var Ae=Ee||Gn();Dr(j,Z/2-j*Ae[0],J/2-j*Ae[1])&&(g=!0)}else{var Ce=kl(n);Me&&Ft(Me)&&(Qe=[Me.x,Me.y]);var ye=fe||lt()&&!He,Le=du(),Be=ye?Xt:de(Xt,Le.base,b);Xt=Be;var ze=mu(Be);if(Te&&(Qe=Uo(ze)),!(ye&&!Ce&&!C&&!Te))if(Qe){var Dn=Go(Yt(),ze),_n=Z/2-ze*Dn[0],et=J/2-ze*Dn[1],Rr=ye||Ce||Te;(Rr?Dr(ze,_n,et):Dr(ze,de(U.x,_n,b),de(U.y,et,b)))&&(g=!0)}else Dr(ze,de(U.x,Le.x,b),de(U.y,Le.y,b))&&(g=!0)}if(ie==="focus"){var Xe=fi(H,Pn[0],Pn[1]),Fn=fe?1:i,Zt=de(H.cx,Xe[0],Fn),st=de(H.cy,Xe[1],Fn),Jt=de(H.magnification,St,i);(Math.abs(Jt-St)<.001||ln>=1)&&(Jt=St);var jn=nn(ln,sn,m);(Math.abs(Zt-H.cx)>.01||Math.abs(st-H.cy)>.01||jn!==ln||Jt!==H.magnification)&&(g=!0),H.cx=Zt,H.cy=st,ln=jn,H.magnification=Jt,H.mix.amount=Se(0,1,ln)}else if(!Y&&(he[0]!==0||he[1]!==0)){Ho(he[0]*n,he[1]*n);var Vn=Math.pow(.94,n/16);he[0]*=Vn,he[1]*=Vn,Math.hypot(he[0],he[1])<.01&&(he=[0,0]),g=!0}var $n=!Cl||Wt||Y?1:0,Kn=nn(sr,$n,m);return Kn!==sr&&(g=!0),sr=Kn,cn=!1,g}function Pl(n){Ue=n,uu=Jn(n,l),H.mix?H.mix.magnification=n:H.magnification=n}function Dr(n,i,m){var g=Math.abs(n-U.k)>U.k*1e-4||Math.abs(i-U.x)>.01||Math.abs(m-U.y)>.01;return U={k:n,x:i,y:m},g}function hu(n){var i=Yt();return isFinite(i.minX)?[X(n[0],i.minX,i.maxX),X(n[1],i.minY,i.maxY)]:n}function Ho(n,i){Ee||(Ee=Gn());var m=Fl/(U.k*Ue),g=[Ee[0]-n*m,Ee[1]-i*m];Ee=hu(g),Ee[0]!==g[0]&&(he[0]=0),Ee[1]!==g[1]&&(he[1]=0)}function gt(n,i){var m=Zn(H,n,i);return[(m[0]-U.x)/U.k,(m[1]-U.y)/U.k]}var Pe=null,On=[],ut=!0,Y=null,fe=null,_r=!1,ot=!1,at=null,fn=new Set,Dt=null,Rt=new Set,Ne=null,we=null,it=null,Fr=0,pu=!1,vu=0,Un=null,zo=0,dn=0,jt=null;Ke.onRestored=se;function mn(){return Pe!==null&&qe.get(Pe)||null}function lt(){return ot?at!==null&&qe.get(at)||null:mn()}function Xo(){return ot?fn:Rt}function Yo(n){for(var i=new Set([n]),m=0;m<We.length;m++){var g=We[m];g.source.sim.id===n?i.add(g.target.sim.id):g.target.sim.id===n&&i.add(g.source.sim.id)}return i}function gu(){var n=lt();it=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,yr(),Wn(),hn(.2),se()}function Du(n){n!==at&&(at=n,fn=n===null?new Set:Yo(n),gu())}function jo(){ot&&(ot=!1,Me=null,at=null,fn=new Set,gu())}function hn(n){ue.alpha()<n&&(ue.alpha(n),_u())}var Vo=performance.now(),br=[0,0],pn=[1/0,1/0];function _u(){Vo=performance.now(),br=[0,0],pn=[1/0,1/0]}function $o(n,i){var m=1;if(kn>0){var g=Math.min(Bn,kn),b=i-Vo;m=g>0?1-Se(kn-g,kn,b):b>=kn?0:1}return pn[n]!==1/0&&(m=Math.min(m,Bn>0?1-Se(pn[n],pn[n]+Bn,i):0)),m}function Nl(n){if(Ro>0){for(var i=!!(lt()||fe),m=i?Xo():null,g=[0,0],b=0;b<be.length;b++){var C=be[b],O=(C.vx||0)*(C.vx||0)+(C.vy||0)*(C.vy||0);isFinite(O)&&(g[m&&m.has(C.id)?0:1]+=O)}for(var G=0;G<2;G++)g[G]>br[G]?br[G]=g[G]:pn[G]===1/0&&g[G]<Ro*br[G]&&(pn[G]=n)}}function Wn(){var n=lt(),i=fe||(n?n.sim:null);Dt&&Dt!==i&&(Dt.fx=null,Dt.fy=null),i&&i!==Dt&&(i.fx=i.x,i.fy=i.y),Dt=i,ue.isolate(n||fe?Xo():new Set,!fe),ue.focusCentre(n||fe?it:null),ue.alphaTarget(fe?.3:n?.18:0),vu=performance.now(),_u(),Xn=!0}function Fu(){Un=null,dn&&(clearTimeout(dn),dn=0);var n=jt;jt=null,n&&n!==Dt&&n!==fe&&n!==bt&&(n.fx=null,n.fy=null)}function bu(n){if(n===null||Rt.has(n)||wo<=0){var i=Un!==null;Ze(n),i&&(re.style.cursor=Vt(mn()));return}var m=performance.now();if(n!==Un){Fu(),Un=n,zo=m;var g=qe.get(n)||null;re.style.cursor=Vt(g),g&&g.sim.fx==null&&(jt=g.sim,jt.fx=jt.x,jt.fy=jt.y)}var b=zo+wo-m;if(b<=0){Ze(n);return}dn||(dn=setTimeout(function(){dn=0,se()},b))}function Ze(n){if(Fu(),n!==Pe){Pe=n,Rt=ro(Re,We,n);var i=mn();it=i&&isFinite(i.sim.x)&&isFinite(i.sim.y)?[i.sim.x,i.sim.y]:null,ie==="scroll"&&n!==null&&!Ee&&(Ee=Gn()),yr(),Wn(),hn(.2),ie==="focus"&&(re.style.cursor=Vt(mn())),se(),typeof z.onHover=="function"&&On.push(n)}}function Gl(n,i){var m=Z/2,g=J/2,b=ju(i[0]-n[0],(n[0]+i[0])/2-m,m,So),C=ju(i[1]-n[1],(n[1]+i[1])/2-g,g,So);if(!(b===0&&C===0)){var O=gt(n[0],n[1]),G=gt(n[0]+b,n[1]+C),N=(O[0]-G[0])*Co,K=(O[1]-G[1])*Co;if(!(!isFinite(N)||!isFinite(K)||N===0&&K===0)){for(var ee=0;ee<Re.length;ee++)if(Re[ee].active){var W=Re[ee].sim;W.x+=N,W.y+=K,W.fx!=null&&(W.fx+=N),W.fy!=null&&(W.fy+=K)}it&&(it=[it[0]+N,it[1]+K],ue.focusCentre(it)),Ht=!0,se()}}}function Ko(n){return!(typeof z.canOpen=="function"&&!z.canOpen(n))}function Vt(n){return n&&Ko(n.sim.id)?"pointer":""}function qo(n){Ko(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Nr(n.id))}function vn(n){var i=re.getBoundingClientRect();return[n.clientX-i.left,n.clientY-i.top]}function $t(n){return oo(Re,n[0],n[1],mn())}function xu(n){var i=Yi(Re,We,n[0],n[1],mn(),Dl);return i?i.sim.id:null}function Ol(){return xu([H.cx,H.cy])}function Qo(n){if(Y&&n.pointerId!==Y.id){n.pointerType==="touch"&&Ul(n);return}if(!(Y||n.pointerType==="mouse"&&n.button!==0)){Qt(),Me=null;var i=vn(n);we=i,n.pointerType!=="touch"&&(Wt=!0);var m=$t(i),g=ot&&ie==="focus"&&n.pointerType!=="touch"&&!m;if(g||jo(),Y={id:n.pointerId,start:i,last:i,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ie==="scroll"&&Math.hypot(he[0],he[1])>h},he=[0,0],re.setPointerCapture)try{re.setPointerCapture(n.pointerId)}catch{}ie==="focus"?(Pn=i,He||(sn=1,St=xo),m&&il&&n.pointerType==="mouse"&&(fe=m.sim,Wn(),hn(.3)),(Tn||fe)&&!g&&Ze(m?m.sim.id:null)):(Ie=null,Tn&&!lo&&(_r=!0),se())}}function Zo(n){if(ae&&(n.pointerId===ae.a||n.pointerId===ae.b)){Jo(n);return}Qt();var i=vn(n),m=we;if(we=i,!Y||n.pointerId!==Y.id){if(n.pointerType==="touch")return;Wt||se(),Wt=!0;var g=!1;if(ot&&ie==="focus"){var b=$t(i);if(!b||!Rt.has(b.sim.id)){Du(b&&lr?b.sim.id:null),re.style.cursor=Vt(b);return}jo(),g=!0,lr||Ze(null)}if(!lr){re.style.cursor=Vt($t(i));return}var C=Pe;bu(xu(i)),m&&!g&&Pe!==null&&Pe===C&&Gl(m,i);return}var O=i[0]-Y.last[0],G=i[1]-Y.last[1],N=Math.max(n.timeStamp-Y.lastTime,1);Y.last=i,Y.lastTime=n.timeStamp,Math.hypot(i[0]-Y.start[0],i[1]-Y.start[1])>6&&(Y.moved=!0),ie==="focus"?Pn=i:Y.moved&&(Ho(O,G),he=[.7*he[0]+.3*O/N,.7*he[1]+.3*G/N]),se()}function xr(n){if(ae&&(n.pointerId===ae.a||n.pointerId===ae.b)){Wl(n);return}if(!(!Y||n.pointerId!==Y.id)){Qt();var i=vn(n),m=!Y.moved&&!Y.stopsFling&&n.timeStamp-Y.startTime<500;if(n.timeStamp-Y.lastTime>80&&(he=[0,0]),fe&&(fe=null,Wn()),Y=null,ie==="focus"&&n.pointerType!=="mouse"&&(sn=0,St=1),n.type==="pointerup"&&m){var g=$t(i);if(ie==="scroll"&&lo){if(g&&g.sim.id===Pe)qo(g.sim);else if(Pe!==null&&!(g&&Rt.has(g.sim.id)))Ze(null);else if(g){Ze(g.sim.id);var b=g.sim;Ie={at:function(){return[b.x,b.y]},hold:!0}}else{Ze(null);var C=gt(i[0],i[1]);isFinite(C[0])&&isFinite(C[1])&&(Ie={at:function(){return C}})}Ie&&(he=[0,0])}else g&&qo(g.sim)}if(ie!=="scroll"&&(n.pointerType==="touch"||!Tn)&&Ze(null),!lr&&n.pointerType!=="touch"){var O=Vt($t(i));O&&(re.style.cursor=O)}se()}}function Ul(n){if(!(!or||ae||fe)){var i=Y.last,m=vn(n),g=[(i[0]+m[0])/2,(i[1]+m[1])/2],b=gt(g[0],g[1]);if(!(!isFinite(b[0])||!isFinite(b[1]))){if(Qt(),ae={a:Y.id,b:n.pointerId,pa:i,pb:m,d0:Math.max(Math.hypot(m[0]-i[0],m[1]-i[1]),1),z0:zt,world:b},Y.moved=!0,he=[0,0],Ie=null,Me=null,re.setPointerCapture)try{re.setPointerCapture(n.pointerId)}catch{}Jo(null)}}}function Jo(n){if(n){var i=vn(n);n.pointerId===ae.a?ae.pa=i:ae.pb=i,Y&&n.pointerId===Y.id&&(Y.last=i,Y.lastTime=n.timeStamp)}var m=Math.hypot(ae.pb[0]-ae.pa[0],ae.pb[1]-ae.pa[1]);zt=wt=X(ae.z0*m/ae.d0,co,fo),Te={screen:[(ae.pa[0]+ae.pb[0])/2,(ae.pa[1]+ae.pb[1])/2],world:ae.world},se()}function Wl(n){var i=n.pointerId===ae.a?ae.b:ae.a,m=n.pointerId===ae.a?ae.pb:ae.pa;ae=null,Te=null,he=[0,0],Y&&n.pointerId===Y.id&&(Y={id:i,start:m,last:m,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!0,stopsFling:!1}),se()}function ea(n){if(or){n.preventDefault();var i=n.deltaMode===1?.05:n.deltaMode?1:.002,m=-n.deltaY*i*(n.ctrlKey?10:1);!isFinite(m)||m===0||Bl(wt*Math.pow(2,m),vn(n))}}function ta(n){Y||n.pointerType==="touch"||(we=null,Wt=!1,se(),ie==="scroll"?re.style.cursor="":ot?Du(null):bu(null))}function na(n){ie!=="focus"||n.pointerType==="touch"||Y&&n.pointerId===Y.id||(gn=[n.clientX,n.clientY],ra())}function ra(){if(gn){var n=re.getBoundingClientRect(),i=n.left,m=n.top,g=n.left+n.width,b=n.top+n.height;if(He&&He.box){var C=n.left+n.width/2,O=n.top+n.height/2;i=C-He.box[0],g=C+He.box[0],m=O-He.box[1],b=O+He.box[1]}var G=Xr(gn[0],gn[1],i,m,g,b),N,K;He?(N=1-He.pull*Yu(G,nu),K=0):(N=G>0?1-ru*Yu(G,nu):xo,K=G>0?0:1),!(K===0&&sn===0&&N===1&&St===1)&&(Pn=[gn[0]-n.left,gn[1]-n.top],St=N,sn=K,se())}}function ua(){Y||(Wt=!1,sn=0,St=1,se())}re.addEventListener("pointerdown",Qo),re.addEventListener("pointermove",Zo),re.addEventListener("pointerup",xr),re.addEventListener("pointercancel",xr),re.addEventListener("pointerleave",ta),Kr&&re.addEventListener("wheel",ea,{passive:!1}),window.addEventListener("pointermove",na,{passive:!0}),document.documentElement.addEventListener("mouseleave",ua);var oa=to(),yu={x:H.cx,y:H.cy,radius:rn.labelRadius},Kt={nodes:Re,links:We,hoveredId:null,options:Mn,palette:pt,bounds:{width:Z,height:J,padding:4},labelClip:yu,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ie==="scroll"&&Ut>0};function Hl(){if(!lt()||Ne||!(U.k>0)){ue.focusBounds(null);return}var n=vi(H,uu);ue.focusBounds([(n[0]-U.x)/U.k,(n[1]-U.y)/U.k,(n[2]-U.x)/U.k,(n[3]-U.y)/U.k])}function Eu(n){var i=Z<=J?En(H,H.cx+n,H.cy):En(H,H.cx,H.cy+n);return{radius:Math.hypot(i.x-H.cx,i.y-H.cy),scale:i.scale}}function Au(n){var i=Z<=J?Zn(H,H.cx+n,H.cy):Zn(H,H.cx,H.cy+n);return Math.hypot(i[0]-H.cx,i[1]-H.cy)}function zl(n){if(ie!=="scroll"||!(Ut>0)||!n)return null;var i=[],m=0;if(Rt.forEach(function(W){var j=qe.get(W);j&&W!==n.sim.id&&(i.push(j.sim),m=Math.max(m,j.sim.radius))}),i.length===0)return null;var g=tn(U.k),b=m*g,C=n.sim.radius*g*Ue,O=Au(C+.75*Ut),G=Au(C+.75*Ut+b*Eu(O).scale),N=Xl(),K=rn.hideScale>0?Jn(Ue,rn.hideScale):.9,ee=ii(i.length,{inner:G,shown:.95*Math.max(uu,K)*N,hidden:rn.hideScale>0?Jn(Ue,Xu(rn.hideScale))*Yl():0,spacing:Ut/Ue+2*b,fits:function(W){var j=Eu(W);return 2*Math.PI*j.radius/(Ut+2*b*j.scale)},next:function(W){var j=Eu(W);return Au(j.radius+Ut+2*b*j.scale)}});return ee.length===0?null:{hub:n.sim,slots:li(n.sim,i,ee.map(function(W){return W.count})),radii:ee.map(function(W){return W.radius}),world:ee.map(function(W){return W.radius/U.k})}}function Xl(){return Math.max(Math.min(Z,J)/2-yn(H),1)}function Yl(){var n=yn(H);return Math.max(Math.hypot(Z/2-n,J/2-n),1)}function yr(){Ne=zl(lt()),Ne?ue.focusRing(Ne.hub,Ne.slots,Ne.world):ue.focusRing(null,null,[]),Ht=!0}function jl(){if(Ht){Ht=!1;var n=lt()?El:To*(H.mix?H.mix.amount:1),i=!!Ne&&U.k>0;if(!(n===0&&fu&&!i)){Nn.clear();var m=lt();m?Nn.set(m.sim.id,1):n>0&&Hi(Re,H.cx,H.cy,yl,Nn);for(var g=0,b=0;b<on.links.length;b++){var C=on.links[b],O=null;i&&(C.source===Ne.hub?O=Ne.slots.get(C.target.id):C.target===Ne.hub&&(O=Ne.slots.get(C.source.id)));var G=O?Ne.world[O.ring]:oi(Ot,n,Nn.get(C.source.id)||0,Nn.get(C.target.id)||0);hr[b]=G,g=Math.max(g,Math.abs(G-an[b]))}if(g>r*Math.max(Ot,1)){var N=an;an=hr,hr=N,fu=n===0&&!i,Io.distance(function(K,ee){return an[ee]}),hn(o)}}}}var aa=Math.max(0,S(z.revealFade,600)),Er=!1,Tt=[],_t=new Set,qt=null,Ar=[],Mt=[],Hn=null,Cu=0,Je=null,zn=!1,He=null,gn=null;function ia(n,i){return typeof n=="string"?n:typeof n=="function"?n(i):n&&typeof n=="object"?n[i]:null}function Ft(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function la(){for(var n=0,i=0,m=0,g=0;g<be.length;g++)Ft(be[g])&&(n+=be[g].x,i+=be[g].y,m++);return m>0?[n/m,i/m]:null}function Vl(n,i,m,g,b){if(n.vx=0,n.vy=0,!Ft(n)){if(g){var C=gt(Z/2,J/2);if(isFinite(C[0])&&isFinite(C[1])){var O=Math.random()*2*Math.PI,G=1/Math.max(U.k,1e-9);n.x=C[0]+Math.cos(O)*G,n.y=C[1]+Math.sin(O)*G;return}}var N=i!=null&&ht(i)?$e.get(i):null;if(!Ft(N)){N=null;for(var K=0;K<me.links.length&&!N;K++){var ee=me.links[K],W=ee.source===n?ee.target:ee.target===n?ee.source:null;W&&ht(W.id)&&Ft(W)&&(N=W)}}var j,Ae,Ce,ye;if(N)Ae=N.x,Ce=N.y,j=b&&Math.hypot(Ae-b[0],Ce-b[1])>=1?Math.atan2(Ce-b[1],Ae-b[0]):Math.random()*2*Math.PI,j+=(Math.random()-.5)*(Math.PI/1.5),ye=N.radius+n.radius+4;else{var Le=Yt();Ae=b?b[0]:0,Ce=b?b[1]:0,j=Math.random()*2*Math.PI,ye=isFinite(Le.minX)?Math.hypot(Le.maxX-Le.minX,Le.maxY-Le.minY)/2+Math.max(Ot,30):Math.random()*10}if(n.x=Ae+Math.cos(j)*ye,n.y=Ce+Math.sin(j)*ye,m&&N){var Be=Math.max(.6*Ot,3*(N.radius+n.radius))/1.5;n.vx=Math.cos(j)*Be,n.vy=Math.sin(j)*Be}}}function sa(n){var i=ue.alpha();ue.stop(),ko(),Kt.nodes=Re,Kt.links=ca(),Po(),ue.alpha(Math.max(i,n)),Rt=ro(Re,We,Pe),at!==null&&(fn=Yo(at)),yr(),Wn(),se()}function $l(){if(Tt.length!==0){var n=Tt;if(Tt=[],Oe===null){for(var i=0;i<n.length;i++)n[i].resolve();return}for(var m=la(),g=0,b=0;b<n.length;b++){var C=n[b],O=C.ids,G={nodes:[],whenSeen:C.whenSeen,pending:C.whenSeen,resolve:C.resolve};if(Mt.push(G),C.whenSeen){Ar.push({request:C,wait:G});continue}for(var N=0;N<O.length;N++){var K=O[N],ee=$e.get(K);if(!(!ee||Oe.has(K))){var W=!!C.pop;Vl(ee,ia(C.from,K),W,!!C.centre,m),Oe.add(K),Cr.add(K);var j=qe.get(K);j.revealMs=Math.max(0,S(C.fade,aa)),j.revealPop=W,j.highlight=0,j.reveal=j.revealMs>0?0:1,j.reveal<1&&(Er=!0),G.nodes.push(j),g++}}}!qt&&Ar.length>0&&fa(),g!==0&&sa(.3)}}function ca(){return _t.size===0?We:We.filter(function(n){return!_t.has(n.source)&&!_t.has(n.target)})}function fa(){var n=Ar.shift(),i=new Map,m=[];function g(qn){var xt={};for(var _a in qn)xt[_a]=qn[_a];return delete xt.index,xt.vx=0,xt.vy=0,xt.fx=null,xt.fy=null,i.set(qn.id,xt),m.push(xt),xt}for(var b=[],C=0;C<be.length;C++){var O=be[C];if(Ft(O)){var G=g(O);G.fx=O.x,G.fy=O.y,b.push([O,O.x,O.y])}}for(var N=[],K=n.request,ee=0;ee<K.ids.length;ee++){var W=K.ids[ee];!$e.has(W)||Oe.has(W)||i.has(W)||(g($e.get(W)),N.push(W))}for(var j=new Map,Ae=0;Ae<me.links.length;Ae++){var Ce=me.links[Ae],ye=Ce.source.id,Le=Ce.target.id;!i.has(ye)||!i.has(Le)||(j.has(ye)||j.set(ye,[]),j.has(Le)||j.set(Le,[]),j.get(ye).push(Le),j.get(Le).push(ye))}for(var Be=la(),ze=Yt(),Dn=new Set(b.map(function(qn){return qn[0].id})),_n=0;_n<N.length;_n++){for(var et=i.get(N[_n]),Rr=ia(K.from,et.id),Xe=Dn.has(Rr)?i.get(Rr):null,Fn=j.get(et.id)||[],Zt=0;Zt<Fn.length&&!Xe;Zt++)Dn.has(Fn[Zt])&&(Xe=i.get(Fn[Zt]));var st;if(Xe){st=Be&&Math.hypot(Xe.x-Be[0],Xe.y-Be[1])>=1?Math.atan2(Xe.y-Be[1],Xe.x-Be[0]):Math.random()*2*Math.PI,st+=(Math.random()-.5)*(Math.PI/1.5);var Jt=Xe.radius+et.radius+4;et.x=Xe.x+Math.cos(st)*Jt,et.y=Xe.y+Math.sin(st)*Jt}else{st=Math.random()*2*Math.PI;var jn=isFinite(ze.minX)?Math.hypot(ze.maxX-ze.minX,ze.maxY-ze.minY)/2+Math.max(Ot,30):Math.random()*10;et.x=(Be?Be[0]:0)+Math.cos(st)*jn,et.y=(Be?Be[1]:0)+Math.sin(st)*jn}Dn.add(et.id)}for(var Vn=[],$n=0;$n<me.links.length;$n++){var Kn=me.links[$n],ga=i.get(Kn.source.id),Da=i.get(Kn.target.id);ga&&Da&&Vn.push({source:ga,target:Da})}var Tu=Hu(p,{nodes:m,links:Vn,linkKeys:me.linkKeys},Fo);Tu.stop(),Tu.alpha(1),qt={sim:Tu,copyById:i,fresh:N,shown:b,job:n}}function Kl(){if(qt){var n=qt.sim,i=performance.now()+_;do n.tick();while(n.alpha()>=D&&performance.now()<i);n.alpha()<D&&ql()}}function ql(){var n=qt;qt=null;for(var i=0,m=0,g=0;g<n.shown.length;g++)i+=n.shown[g][0].x-n.shown[g][1],m+=n.shown[g][0].y-n.shown[g][2];n.shown.length>0&&(i/=n.shown.length,m/=n.shown.length);for(var b=n.job.request,C=n.job.wait,O=0,G=0;G<n.fresh.length;G++){var N=n.fresh[G];if(!Oe.has(N)){var K=$e.get(N),ee=n.copyById.get(N);K.x=ee.x+i,K.y=ee.y+m,K.vx=0,K.vy=0,Oe.add(N);var W=qe.get(N);W.revealMs=Math.max(0,S(b.fade,aa)),W.revealPop=!!b.pop,W.highlight=0,W.reveal=0,_t.add(W),C.nodes.push(W),O++}}C.pending=!1,O>0&&(ie==="scroll"?!Ee&&!Ie&&(Ee=gr()):Qe||(Qe=gr()),sa(F)),Ar.length>0&&fa(),se()}function Ql(){var n=!1;_t.forEach(function(i){var m=i.screen,g=i.sim.radius*m.scale;m.x+g<0||m.y+g<0||m.x-g>Z||m.y-g>J||(_t.delete(i),i.reveal=i.revealMs>0?0:1,i.reveal<1&&(Er=!0),n=!0)}),n&&(Kt.links=ca(),ut=!0)}function Zl(){for(var n=[],i=0;i<Mt.length;i++){var m=Mt[i],g=!m.pending&&m.nodes.every(function(b){return b.reveal>=1||_t.has(b)});g?m.resolve():n.push(m)}Mt=n}function Jl(n){if(!Er)return!1;for(var i=!1,m=0;m<Re.length;m++){var g=Re[m];g.reveal>=1||_t.has(g)||(g.reveal=nn(g.reveal,1,n/g.revealMs),g.reveal<1&&(i=!0))}return Er=i,!0}var bt=null;function da(){bt&&bt!==Dt&&bt!==fe&&(bt.fx=null,bt.fy=null),bt=null}function es(n){zn=!1;var i=Hn!==null&&ht(Hn)?$e.get(Hn):null;if(!i||!Ft(i)||!we||Y||!(Cu>0)||i===Dt||i===fe){da();return}bt!==i&&da(),bt=i;var m=we[0],g=we[1];Je&&(m=Z/2+Je[0]*Math.tanh((m-Z/2)/Je[0]),g=J/2+Je[1]*Math.tanh((g-J/2)/Je[1]));var b=gt(m,g),C=b[0]-i.x,O=b[1]-i.y,G=Math.hypot(C,O);if(isFinite(G)&&G>=.5){var N=G*Or(.04,n),K=Cu*n/1e3/Math.max(U.k,1e-9),ee=Math.min(G,N,K);i.x+=C/G*ee,i.y+=O/G*ee,zn=!0}if(Je){var W=En(H,i.x*U.k+U.x,i.y*U.k+U.y),j=X(W.x,Z/2-Je[0],Z/2+Je[0]),Ae=X(W.y,J/2-Je[1],J/2+Je[1]);if(j!==W.x||Ae!==W.y){var Ce=gt(j,Ae);isFinite(Ce[0])&&isFinite(Ce[1])&&(i.x=Ce[0],i.y=Ce[1],zn=!0)}}if(i.fx=i.x,i.fy=i.y,!!zn){Ht=!0,se();for(var ye=0;ye<We.length;ye++)if(We[ye].source.sim===i||We[ye].target.sim===i){hn(.05);break}}}function ts(){if(On.length!==0){var n=On;On=[];for(var i=0;i<n.length;i++)try{z.onHover(n[i])}catch(m){console.error("[Graph] Director error:",m)}}}var Su={nodes:function(){return me.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return me.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return $e.has(n)&&ht(n)},reveal:function(n,i,m){var g={ids:[].concat(n||[]),from:i,fade:m&&m.fade,pop:!!(m&&m.pop),centre:!!(m&&m.centre),whenSeen:!!(m&&m.whenSeen),resolve:null},b=new Promise(function(C){g.resolve=C});return Tt.push(g),se(),b},follow:function(n,i,m){Hn=n??null,Cu=S(i,120),Je=T(m),se()},lensOutside:function(n){n?He={box:T(n.box),pull:X(S(n.pull,ru),0,.9)}:He=null,ra(),se()},magnify:function(n,i){var m=n==null?tu:X(S(n,tu),1,16),g=Math.max(0,S(i,yo));rt={from:Ue,to:m,t:0,ms:g},se()},lensMode:function(){return ie},unfocus:function(){_r=!1,ot=!1,Me=null,at=null,fn=new Set,Ze(null),he=[0,0],ie==="scroll"&&(Ie={at:Gn,release:!0}),se()},focus:function(n){if(n==null){Su.unfocus();return}var i=qe.get(n);if(!(!i||!ht(n))){if(_r=!1,ot=!0,at=null,fn=new Set,Ze(n),gu(),he=[0,0],ie==="scroll"){var m=i.sim;Ie={at:function(){return[m.x,m.y]},hold:!0}}else re.style.cursor=Vt(we?$t(we):null);se()}},setStableFit:function(n){Oo=!!n,se()},pinLabel:function(n,i){var m=qe.get(n);m&&(m.labelPin=i===!1?0:typeof i=="number"?X(i,0,1):1,se())},positions:function(){for(var n={},i=0;i<be.length;i++)Ft(be[i])&&(n[be[i].id]=[be[i].x,be[i].y]);return n},hovered:function(){return Pe},allowZoom:function(n){or=Kr&&!!n,or||(ae=null)}};function ma(){var n=$e.get(ve);!n||!ht(ve)||(wt=1,Te=null,Su.focus(ve),ie==="focus"&&(Me=n),se())}cl&&ma();var Lt=null,Xn=!1,ha=!1,Cr=new Set;function ns(){if(!ha){if(ue.alpha()>=D)return;ha=!0}if(Cr.size>0&&ue.alpha()<D&&(Cr.clear(),Xn=!0),!pr||!(U.k>0)){Lt&&(Lt=null,ue.freeze(null));return}var n=gr();if(!(Lt&&!Xn&&Math.abs(n[0]-Lt.x)*U.k<f*Z&&Math.abs(n[1]-Lt.y)*U.k<f*J&&Math.abs(U.k/Lt.k-1)<f)){Xn=!1;for(var i=u*Z/2/U.k,m=u*J/2/U.k,g=new Set,b=0;b<be.length;b++){var C=be[b];C===fe||C.id===Hn||Rt.has(C.id)||Cr.has(C.id)||(Math.abs(C.x-n[0])>i||Math.abs(C.y-n[1])>m)&&g.add(C.id)}Lt={x:n[0],y:n[1],k:U.k},ue.freeze(g)}}var Yn=!1,wu=!1,Bt=performance.now(),Sr=!0;function Qt(){!wu||Yn||(wu=!1,Bt=performance.now()-v,requestAnimationFrame(Ru))}function se(){ut=!0,Qt()}function pa(){bo(),cr.forEach(ou),se()}document.addEventListener("themechange",pa);var wr=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){Sr=n[n.length-1].isIntersecting,Sr&&Qt()}):null;wr&&wr.observe(re);function rs(){try{return Ke.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),va(),P(B,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function Ru(n){if(!Yn){var i=X((n||performance.now())-Bt,0,50);Bt=n||performance.now(),ts();var m=Il(i);if(m&&(ut=!0,Ht=!0),$l(),Jl(i)&&(ut=!0),es(i),ns(),fe&&Y){var g=gt(Y.last[0],Y.last[1]),b=Math.hypot(g[0]-fe.x,g[1]-fe.y);b>c/Math.max(U.k,1e-9)&&(vu=Bt,_u(),hn(.3)),fe.fx=fe.x=g[0],fe.fy=fe.y=g[1],it=[g[0],g[1]],ue.focusCentre(it),ut=!0}var C=!1;Hl();var O=$o(1,Bt);if(lt()||fe){var G=Bt-vu,N=Math.min(Wu(G,xl,Bn),$o(0,Bt)),K=fe?N:Math.min(Wu(G,bl,Bn),O);ue.settle(N,K);var ee=s/Math.max(U.k,1e-9);C=N===0&&K===0&&!ue.focusOutOfBounds(ee)&&!ue.focusOffRing(ee)}else ue.settle(1,O),O===0&&(C=!0,ue.alpha(0));if(!C&&ue.alpha()>=ue.alphaMin()&&(ue.tick(),Nl(Bt),ut=!0,Ht=!0),Kl(),dr&&(dr=!1,Sl(),ut=!0),(ut||pu)&&Sr&&rs()){if(ut=!1,Wi(Re,U,H,rn),_t.size>0&&Ql(),Mt.length>0&&Zl(),ot){if(at!==null&&we&&!Y&&ie==="focus"){var W=$t(we);Du(W?W.sim.id:null)}}else ie==="scroll"?_r&&Ze(Ol()):(Pe!==null||Un!==null||zn&&Tn)&&we&&!Y&&bu(xu(we));var j=i/_l,Ae=Pe!==null?1:0;Fr=nn(Fr,Ae,j),pu=zi(Re,We,j)||Fr!==Ae,Kt.hoveredId=Pe,Kt.hoverAmount=Se(0,1,Fr),yu.x=H.cx,yu.y=H.cy,Kt.labelOpacity=Se(0,1,sr),ji(Kt,oa),Ke.render(oa)}if(!Yn){jl();var Ce=Sr&&(ut||pu)||m||Tt.length>0||qt!==null||On.length>0||dr||!C&&ue.alpha()>=ue.alphaMin();Ce?requestAnimationFrame(Ru):wu=!0}}}if(typeof z.attach=="function")try{z.attach(Su)}catch(n){console.error("[Graph] Director error:",n)}function va(){Yn=!0,Fu(),ue.stop();for(var n=0;n<Mt.length;n++)Mt[n].resolve();for(var i=0;i<Tt.length;i++)Tt[i].resolve();Mt=[],Tt=[],re.removeEventListener("pointerdown",Qo),re.removeEventListener("pointermove",Zo),re.removeEventListener("pointerup",xr),re.removeEventListener("pointercancel",xr),re.removeEventListener("pointerleave",ta),re.removeEventListener("wheel",ea),window.removeEventListener("pointermove",na),document.documentElement.removeEventListener("mouseleave",ua),document.removeEventListener("themechange",pa),wr&&wr.disconnect(),Ke.destroy()}return Ru(),va}var Fe=[],Ge=[],je=0,ct=0;function Sn(){for(var B=0;B<Fe.length;B++)Fe[B]();Fe=[]}function xe(){ct++;for(var B=0;B<Ge.length;B++)Ge[B]();Ge=[]}var Ct=[],wn=[],tr=null,nr=null,rr=null;function ul(B,te){for(var V=B.composedPath?B.composedPath():[B.target],z=0;z<V.length;z++)if(V[z].matches&&V[z].matches(te))return!0;return!1}function Yr(){xe();for(var B=0;B<Ct.length;B++){Ct[B].classList.remove("active");var te=Ct[B].closest(".sidebar");te&&(te.style.zIndex="")}}function Rn(){for(var B=0;B<Ct.length;B++)if(Ct[B].classList.contains("active"))return!0;return!1}function jr(){xe();for(var B=ct,te=x(),V=0;V<Ct.length;V++){var z=Ct[V];z.classList.add("active");var Ve=z.closest(".sidebar");Ve&&(Ve.style.zIndex="1");var ve=z.querySelector(".global-graph-container");ve&&(function(Vr){le(Vr,te,void 0).then(function(ft){B!==ct?ft():Ge.push(ft)}).catch(function(ft){console.error("[Graph] Global render error:",ft)})})(ve)}}function ao(){Rn()?Yr():jr()}function io(){Sn();var B=++je,te=x();_e(te);for(var V=document.querySelectorAll(".graph-container"),z=0;z<V.length;z++)(function(Ve){le(Ve,te,B).then(function(ve){B===je&&Fe.push(ve)}).catch(function(ve){console.error("[Graph] Local render error:",ve)})})(V[z])}function ur(B){var te=B.detail?B.detail.url:x();if(_e(It(te)),io(),Ct=Array.from(document.querySelectorAll(".global-graph-outer")),rr)for(var V=0;V<wn.length;V++)wn[V].removeEventListener("click",rr);wn=Array.from(document.querySelectorAll(".global-graph-icon")),rr=function(){ao()};for(var V=0;V<wn.length;V++)wn[V].addEventListener("click",rr);tr&&document.removeEventListener("click",tr),tr=function(z){Rn()&&!ul(z,".global-graph-container, .global-graph-icon")&&Yr()},document.addEventListener("click",tr),nr&&document.removeEventListener("keydown",nr),nr=function(z){if(z.key==="Escape"){Rn()&&Yr();return}z.key==="g"&&(z.ctrlKey||z.metaKey)&&!z.shiftKey&&(z.preventDefault(),ao())},document.addEventListener("keydown",nr),Rn()&&jr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){ur({detail:{url:x()}})}):ur({detail:{url:x()}}),document.addEventListener("prenav",function(){Sn(),xe()}),document.addEventListener("nav",ur),document.addEventListener("render",ur),window.quartzGraph={version:1,recolours:!0,render:function(B,te,V){return le(B,te,void 0,V||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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