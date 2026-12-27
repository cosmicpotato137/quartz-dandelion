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
var graph_inline_default = 'var rl=Object.defineProperty;var ol=(e,t,r)=>t in e?rl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Rr=(e,t,r)=>ol(e,typeof t!="symbol"?t+"":t,r);var pc=Object.hasOwnProperty;var ya,pe,Ea,ul,kt,_a,Aa,Ca,Lo,Mr,qn,Sa,Po,ko,Io,al,wa={},Br=[],il=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Ir=Array.isArray;function yt(e,t){for(var r in t)e[r]=t[r];return e}function No(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Bo(e,t,r,u,a){var s={type:e,props:t,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Ea,__i:-1,__u:0};return a==null&&pe.vnode!=null&&pe.vnode(s),s}function bn(e){return e.children}function Lr(e,t){this.props=e,this.context=t}function Fn(e,t){if(t==null)return e.__?Fn(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Fn(e):null}function sl(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,u=[],a=[],s=yt({},t);s.__v=t.__v+1,pe.vnode&&pe.vnode(s),La(e.__P,s,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,u,r??Fn(t),!!(32&t.__u),a),s.__v=t.__v,s.__.__k[s.__i]=s,fl(u,s,a),t.__e=t.__=null,s.__e!=r&&Ra(s)}}function Ra(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Ra(e)}function Fa(e){(!e.__d&&(e.__d=!0)&&kt.push(e)&&!kr.__r++||_a!=pe.debounceRendering)&&((_a=pe.debounceRendering)||Aa)(kr)}function kr(){try{for(var e,t=1;kt.length;)kt.length>t&&kt.sort(Ca),e=kt.shift(),t=kt.length,sl(e)}finally{kt.length=kr.__r=0}}function Ta(e,t,r,u,a,s,l,c,d,h,p){var o,f,D,_,b,y,k,F=u&&u.__k||Br,L=t.length;for(d=ll(r,t,F,d,L),o=0;o<L;o++)(D=r.__k[o])!=null&&(f=D.__i!=-1&&F[D.__i]||wa,D.__i=o,y=La(e,D,f,a,s,l,c,d,h,p),_=D.__e,D.ref&&f.ref!=D.ref&&(f.ref&&Go(f.ref,null,D),p.push(D.ref,D.__c||_,D)),b==null&&_!=null&&(b=_),(k=!!(4&D.__u))||f.__k===D.__k?(d=Ma(D,d,e,k),k&&f.__e&&(f.__e=null)):typeof D.type=="function"&&y!==void 0?d=y:_&&(d=_.nextSibling),D.__u&=-7);return r.__e=b,d}function ll(e,t,r,u,a){var s,l,c,d,h,p=r.length,o=p,f=0;for(e.__k=new Array(a),s=0;s<a;s++)(l=t[s])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[s]=Bo(null,l,null,null,null):Ir(l)?l=e.__k[s]=Bo(bn,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[s]=Bo(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[s]=l,d=s+f,l.__=e,l.__b=e.__b+1,c=null,(h=l.__i=cl(l,r,d,o))!=-1&&(o--,(c=r[h])&&(c.__u|=2)),c==null||c.__v==null?(h==-1&&(a>p?f--:a<p&&f++),typeof l.type!="function"&&(l.__u|=4)):h!=d&&(h==d-1?f--:h==d+1?f++:(h>d?f--:f++,l.__u|=4))):e.__k[s]=null;if(o)for(s=0;s<p;s++)(c=r[s])!=null&&(2&c.__u)==0&&(c.__e==u&&(u=Fn(c)),Ia(c,c));return u}function Ma(e,t,r,u){var a,s;if(typeof e.type=="function"){for(a=e.__k,s=0;a&&s<a.length;s++)a[s]&&(a[s].__=e,t=Ma(a[s],t,r,u));return t}e.__e!=t&&(u&&(t&&e.type&&!t.parentNode&&(t=Fn(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function cl(e,t,r,u){var a,s,l,c=e.key,d=e.type,h=t[r],p=h!=null&&(2&h.__u)==0;if(h===null&&c==null||p&&c==h.key&&d==h.type)return r;if(u>(p?1:0)){for(a=r-1,s=r+1;a>=0||s<t.length;)if((h=t[l=a>=0?a--:s++])!=null&&(2&h.__u)==0&&c==h.key&&d==h.type)return l}return-1}function ba(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||il.test(t)?r:r+"px"}function Tr(e,t,r,u,a){var s,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(t in u)r&&t in r||ba(e.style,t,"");if(r)for(t in r)u&&r[t]==u[t]||ba(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")s=t!=(t=t.replace(Sa,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+s]=r,r?u?r[qn]=u[qn]:(r[qn]=Po,e.addEventListener(t,s?Io:ko,s)):e.removeEventListener(t,s?Io:ko,s);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function xa(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Mr]==null)t[Mr]=Po++;else if(t[Mr]<r[qn])return;return r(pe.event?pe.event(t):t)}}}function La(e,t,r,u,a,s,l,c,d,h){var p,o,f,D,_,b,y,k,F,L,E,T,M,R,v,A,w=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),s=[c=t.__e=r.__e]),(p=pe.__b)&&p(t);e:if(typeof w=="function"){o=l.length;try{if(F=t.props,L=w.prototype&&w.prototype.render,E=(p=w.contextType)&&u[p.__c],T=p?E?E.props.value:p.__:u,r.__c?k=(f=t.__c=r.__c).__=f.__E:(L?t.__c=f=new w(F,T):(t.__c=f=new Lr(F,T),f.constructor=w,f.render=ml),E&&E.sub(f),f.state||(f.state={}),f.__n=u,D=f.__d=!0,f.__h=[],f._sb=[]),L&&f.__s==null&&(f.__s=f.state),L&&w.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=yt({},f.__s)),yt(f.__s,w.getDerivedStateFromProps(F,f.__s))),_=f.props,b=f.state,f.__v=t,D)L&&w.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),L&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(L&&w.getDerivedStateFromProps==null&&F!==_&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(F,T),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(F,f.__s,T)===!1){t.__v!=r.__v&&(f.props=F,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(N){N&&(N.__=t)}),Br.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&l.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(F,f.__s,T),L&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(_,b,y)})}if(f.context=T,f.props=F,f.__P=e,f.__e=!1,M=pe.__r,R=0,L)f.state=f.__s,f.__d=!1,M&&M(t),p=f.render(f.props,f.state,f.context),Br.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,M&&M(t),p=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++R<25);f.state=f.__s,f.getChildContext!=null&&(u=yt(yt({},u),f.getChildContext())),L&&!D&&f.getSnapshotBeforeUpdate!=null&&(y=f.getSnapshotBeforeUpdate(_,b)),v=p!=null&&p.type===bn&&p.key==null?ka(p.props.children):p,c=Ta(e,Ir(v)?v:[v],t,r,u,a,s,l,c,d,h),f.base=t.__e,t.__u&=-161,f.__h.length&&l.push(f),k&&(f.__E=f.__=null)}catch(N){if(l.length=o,t.__v=null,d||s!=null){if(N.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;s!=null&&(s[s.indexOf(c)]=null),t.__e=c}else if(s!=null)for(A=s.length;A--;)No(s[A])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),N.then||Ba(t),pe.__e(N,t,r)}}else s==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=dl(r.__e,t,r,u,a,s,l,d,h);return(p=pe.diffed)&&p(t),128&t.__u?void 0:c}function Ba(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Ba))}function fl(e,t,r){for(var u=0;u<r.length;u++)Go(r[u],r[++u],r[++u]);pe.__c&&pe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(s){s.call(a)})}catch(s){pe.__e(s,a.__v)}})}function ka(e){return typeof e!="object"||e==null||e.__b>0?e:Ir(e)?e.map(ka):e.constructor!==void 0?null:yt({},e)}function dl(e,t,r,u,a,s,l,c,d){var h,p,o,f,D,_,b,y=r.props||wa,k=t.props,F=t.type;if(F=="svg"?a="http://www.w3.org/2000/svg":F=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),s!=null){for(h=0;h<s.length;h++)if((D=s[h])&&"setAttribute"in D==!!F&&(F?D.localName==F:D.nodeType==3)){e=D,s[h]=null;break}}if(e==null){if(F==null)return document.createTextNode(k);e=document.createElementNS(a,F,k.is&&k),c&&(pe.__m&&pe.__m(t,s),c=!1),s=null}if(F==null)y===k||c&&e.data==k||(e.data=k);else{if(s=F=="textarea"&&k.defaultValue!=null?null:s&&ya.call(e.childNodes),!c&&s!=null)for(y={},h=0;h<e.attributes.length;h++)y[(D=e.attributes[h]).name]=D.value;for(h in y)D=y[h],h=="dangerouslySetInnerHTML"?o=D:h=="children"||h in k||h=="value"&&"defaultValue"in k||h=="checked"&&"defaultChecked"in k||Tr(e,h,null,D,a);for(h in k)D=k[h],h=="children"?f=D:h=="dangerouslySetInnerHTML"?p=D:h=="value"?_=D:h=="checked"?b=D:c&&typeof D!="function"||y[h]===D||Tr(e,h,D,y[h],a);if(p)c||o&&(p.__html==o.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(o&&(e.innerHTML=""),Ta(t.type=="template"?e.content:e,Ir(f)?f:[f],t,r,u,F=="foreignObject"?"http://www.w3.org/1999/xhtml":a,s,l,s?s[0]:r.__k&&Fn(r,0),c,d),s!=null)for(h=s.length;h--;)No(s[h]);c&&F!="textarea"||(h="value",F=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[h]||F=="progress"&&!_||F=="option"&&_!=y[h])&&Tr(e,h,_,y[h],a),h="checked",b!=null&&b!=e[h]&&Tr(e,h,b,y[h],a))}return e}function Go(e,t,r){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&t==null||(e.__u=e(t))}else e.current=t}catch(a){pe.__e(a,r)}}function Ia(e,t,r){var u,a;if(pe.unmount&&pe.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||Go(u,null,t)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(s){pe.__e(s,t)}u.base=u.__P=u.__n=null}if(u=e.__k)for(a=0;a<u.length;a++)u[a]&&Ia(u[a],t,r||typeof e.type!="function");r||No(e.__e),e.__c=e.__=e.__e=void 0}function ml(e,t,r){return this.constructor(e,r)}ya=Br.slice,pe={__e:function(e,t,r,u){for(var a,s,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((s=a.constructor)&&s.getDerivedStateFromError!=null&&(a.setState(s.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,u||{}),l=a.__d),l)return a.__E=a}catch(c){e=c}throw e}},Ea=0,ul=function(e){return e!=null&&e.constructor===void 0},Lr.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=yt({},this.state),typeof e=="function"&&(e=e(yt({},r),this.props)),e&&yt(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Fa(this))},Lr.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Fa(this))},Lr.prototype.render=bn,kt=[],Aa=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ca=function(e,t){return e.__v.__b-t.__v.__b},kr.__r=0,Lo=Math.random().toString(8),Mr="__d"+Lo,qn="__a"+Lo,Sa=/(PointerCapture)$|Capture$/i,Po=0,ko=xa(!1),Io=xa(!0),al=0;function It(e){let t=gl(vl(e,"index"),!0);return t.length===0?"/":t}function Pa(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Oo(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Pr(e,t){let r=t??Oo(),u=e.startsWith("/")?e:"/"+e;return r+u}function pl(e,t){return e===t||e.endsWith("/"+t)}function vl(e,t){return pl(e,t)&&(e=e.slice(0,-t.length)),e}function gl(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Na(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Ga(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let a=u[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Nr(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Jt(e,t,r,u,a){e[t]=r[0]+(u[0]-r[0])*a,e[t+1]=r[1]+(u[1]-r[1])*a,e[t+2]=r[2]+(u[2]-r[2])*a}function Uo(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function z(e,t,r){return Math.min(r,Math.max(t,e))}function de(e,t,r){return e+(t-e)*r}function Ce(e,t,r){let u=z((r-e)/(t-e),0,1);return u*u*(3-2*u)}function Gr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Dl(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Ya=8;function _l(e,t,r,u=Ya){let a=t,s=r,l=-1,c=-1;for(let d=0;d<r;d++){let h=d*t*4;for(let p=0;p<t;p++)e[h+p*4+3]<=u||(p<a&&(a=p),p>l&&(l=p),d<s&&(s=d),c=d)}return l<0?null:{x:a,y:s,width:l-a+1,height:c-s+1}}var Fl=4096*4096;function ja(e,t,r=1){let u=z(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(u)));for(;a>32&&r*a*a>Fl;)a/=2;return a}function bl(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Oa(e,t,r){let u=document.createElement("canvas");u.width=e,u.height=t;let a=u.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[u,a]):null}var xl={disc:.9,diamond:1},yl=.98;function El(e,t,r,u,a=Ya){let s=_l(e,t,r,a);if(!s)return null;let l=s.x+s.width/2,c=s.y+s.height/2,d=0,h=0;for(let p=s.y;p<s.y+s.height;p++){let o=p*t*4,f=Math.abs(p+.5-c)+.5;for(let D=s.x;D<s.x+s.width;D++){if(e[o+D*4+3]<=a)continue;h++;let _=Math.abs(D+.5-l)+.5,b=u==="diamond"?_+f:Math.hypot(_,f);b>d&&(d=b)}}return{bounds:s,cover:h/(s.width*s.height),reach:d}}function Al(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*xl[e.shape]}var Or=128;function Va(e,t,r){let u=bl(e),a=u?u[0]/u[1]:1,s=a>=1?Or:Math.max(1,Math.round(Or*a)),l=a>=1?Math.max(1,Math.round(Or/a)):Or,c={x:0,y:0,width:s,height:l},d=Oa(s,l,{willReadFrequently:!0}),h=Oa(t,t);if(!d||!h)return null;try{d[1].drawImage(e,0,0,s,l)}catch{return null}let p=null;try{p=El(d[1].getImageData(0,0,s,l).data,s,l,r.shape)}catch{}let o,f,D;if(p&&p.cover<yl&&p.reach>0)o=t/2*Al(r)/p.reach,f=p.bounds.x+p.bounds.width/2,D=p.bounds.y+p.bounds.height/2;else{let _=Dl(p?p.bounds:c);o=t/_.width,f=_.x+_.width/2,D=_.y+_.height/2}try{h[1].drawImage(e,t/2-f*o,t/2-D*o,s*o,l*o)}catch{return null}return h[0]}var Cl={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Ua(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=Cl[t[2].toLowerCase()],u=r===void 0?Number.NaN:parseFloat(t[1])*r;return u>0&&Number.isFinite(u)?u:null}var Wa=512;function Ha(e){return String(Math.round(e*1e3)/1e3)}function Sl(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let u=r.index,a=u+r[0].length,s=e.slice(u,a),l=new Map;for(let f of s.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))l.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=Ua(l.get("width")),d=Ua(l.get("height"));if(c!==null&&d!==null)return e;let h=(l.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),p=h.length===4&&h.every(Number.isFinite)&&h[2]>0&&h[3]>0?h[2]/h[3]:null;p!==null?c!==null?d=c/p:d!==null?c=d*p:(c=p>=1?Wa:Wa*p,d=c/p):(c=c??300,d=d??150);let o=s.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Ha(c)}" height="${Ha(d)}"`);return e.slice(0,u)+o+e.slice(a)}function wl(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Rl(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(wl(e,r.type)){let u=Sl(await r.text());if(u!==null)return URL.createObjectURL(new Blob([u],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function za(e,t){return new Promise(r=>{let u=new Image;t&&(u.crossOrigin="anonymous"),u.decoding="async",u.onload=()=>r(u),u.onerror=()=>r(null),u.src=e})}var Xa=new Map;function $a(e){let t=Xa.get(e);return t||(t=Rl(e).then(r=>za(r,!1),()=>za(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),Xa.set(e,t)),t}function Tl(e,t,r){let u=e.map((p,o)=>o).sort((p,o)=>(t[o]??0)-(t[p]??0)),a=new Array(e.length).fill(0),s=new Array(e.length).fill(0),l=0,c=0,d=0,h=0;for(let p of u){let o=e[p]??0,f=t[p]??0;l>0&&l+o>r&&(c+=d,l=0,d=0),a[p]=l,s[p]=c,l+=o,d=Math.max(d,f),h=Math.max(h,l)}return{x:a,y:s,width:h,height:c+d}}var Ml=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Ll(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function Ka(e,t,r){let u=[],a=[],s=0;for(let l of e){let c=a.length>0&&l.spaced?r+l.width:l.width;a.length>0&&s+c>t?(u.push(a),a=[l],s=l.width):(a.push(l),s+=c)}return a.length>0&&u.push(a),u}function Bl(e,t,r){if(!(t>0)||r(e)<=t)return[e];let u=[];for(let l of e.split(/\\s+/)){if(l==="")continue;let c=[];if(r(l)<=t)c.push(l);else for(let d of l.match(Ml)??[l])r(d)<=t?c.push(d):c.push(...Ll(d));c.forEach((d,h)=>u.push({text:d,width:r(d),spaced:h===0}))}if(u.length===0)return[e];let a=r(" "),s=Ka(u,t,a);if(s.length>1){let l=0,c=0;for(let p of u)l+=p.width,c=Math.max(c,p.width);let d=Math.max(c,l/s.length),h=t;for(let p=0;p<20&&h-d>.25;p++){let o=(d+h)/2,f=Ka(u,o,a);f.length<=s.length?(s=f,h=o):d=o}}return s.map(l=>l.map((c,d)=>d>0&&c.spaced?" "+c.text:c.text).join(""))}var Ur=4;function qa(e,t,r,u,a,s=2,l=0){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let h=Math.min(4,Math.max(1,s)*Math.max(u,1)),p=null;for(;;){let o=t*h;d.font=`${o}px ${r}`;let f=d.measureText("Mg"),D=f.fontBoundingBoxAscent||o*.8,_=f.fontBoundingBoxDescent||o*.25,b=Math.ceil(D+_),y=Math.min(b,Math.ceil(o*1.2)),k=R=>d.measureText(R).width;p??(p=e.map(R=>Bl(R,l*h,k)));let F=p.map(R=>R.map(v=>Math.ceil(k(v)))),L=F.map(R=>Math.max(0,...R)),E=p.map(R=>b+(R.length-1)*y),T=Tl(L.map(R=>R+2*Ur),E.map(R=>R+2*Ur),a);if((T.width>a||T.height>a)&&h>.25){h*=.75;continue}c.width=z(T.width,1,a),c.height=z(T.height,1,a),d.font=`${o}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let M=p.map((R,v)=>{let A=(T.x[v]??0)+Ur,w=(T.y[v]??0)+Ur,N=L[v]??0,K=E[v]??0;return R.forEach((C,I)=>{let q=Math.round((N-(F[v]?.[I]??N))/2);d.fillText(C,A+q,w+I*y+D)}),{u0:A/c.width,v0:w/c.height,u1:(A+N)/c.width,v1:(w+K)/c.height,w:N/h,h:K/h}});return{canvas:c,rects:M}}}var Wr={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:0,scrollSpeed:2,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},Qa={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3,stopAfter:10,stopEnergy:.001};function Wo(e){return(Math.pow(.01,1-z(e,0,1))-.01)/(1-.01)}function Za(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Ja(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function ei(e,t){return z(Math.log2(e)+1-t,0,1)}function ri(e){let{data:t,externalLinks:r,slug:u,depth:a,removeTags:s,nodeSize:l}=e,c=e.hideTags===!0,d=e.showTags&&!c,h=v=>c&&v!==u&&v.startsWith("tags/"),p=[],o=new Set,f=new Set,D=new Set([...t.keys()].filter(v=>!h(v)));function _(v,A){let w=v+`\n`+A;v===A||o.has(w)||(o.add(w),p.push({source:v,target:A}))}t.forEach((v,A)=>{if(D.has(A)){for(let w of v.links??[]){let N=It(w);D.has(N)&&_(A,N)}if(d)for(let w of v.tags??[]){if(s.includes(w))continue;let N=It("tags/"+w);f.add(N),_(A,N)}}});let b=new Map;for(let v in r){let A=It(v);if(D.has(A))for(let w of r[v]??[])!w||typeof w.url!="string"||(b.has(w.url)||b.set(w.url,w.text||w.url),_(A,w.url))}let y=new Map;for(let v of p)y.set(v.source,(y.get(v.source)??0)+1),y.set(v.target,(y.get(v.target)??0)+1);let k=new Set;if(a>=0){let v=[u],A=new Set([u]);for(let w=0;w<=a&&v.length>0;w++){let N=[];for(let K of v){k.add(K);for(let C of p)C.source===K&&!A.has(C.target)&&(A.add(C.target),N.push(C.target)),C.target===K&&!A.has(C.source)&&(A.add(C.source),N.push(C.source))}v=N}}else D.forEach(v=>k.add(v)),f.forEach(v=>k.add(v)),b.forEach((v,A)=>k.add(A));let F=e.linkImages??{},L=e.imageSize??1,E=v=>{let A=Object.prototype.hasOwnProperty.call(F,v)?F[v]:void 0;return typeof A=="string"&&A!==""?A:void 0},T=[],M=new Map;k.forEach(v=>{let A=b.has(v),w=!A&&v.startsWith("tags/"),N=A?b.get(v)??v:w?"#"+v.substring(5):t.get(v)?.title||v,K=E(v),C=Ja(y.get(v)??0,l),I={id:v,text:N,external:A,tag:w,radius:K?C*L:C};K&&(I.image=K),T.push(I),M.set(v,I)});let R=[];for(let v of p){let A=M.get(v.source),w=M.get(v.target);A&&w&&R.push({source:A,target:w})}return{nodes:T,links:R,linkKeys:o}}function oi(e,t,r,u){return e*(1-t*Math.max(r,u))}function kl(e,t){if(t.size===0)return[e];let r=[],u=[];for(let a of e)(t.has(a.id)?r:u).push(a);return[r,u].filter(a=>a.length>0)}function ti(e,t,r){let u=e.map(s=>t.size===0||t.has(s.source.id)===t.has(s.target.id)),a=new Map;return e.forEach((s,l)=>{u[l]&&(a.set(s.source.id,(a.get(s.source.id)??0)+1),a.set(s.target.id,(a.get(s.target.id)??0)+1))}),e.map((s,l)=>u[l]?r/Math.min(a.get(s.source.id)??1,a.get(s.target.id)??1):0)}function ni(e){let t=[],r=null,u=Math.random,a=[];function s(){a=(r??[t]).map(c=>{let d=e();return d.initialize?.(c,u),d})}let l=(c=>{for(let d of a)d(c)});return l.initialize=(c,d)=>{t=c,d&&(u=d),s()},l.setGroups=c=>{r=c,s()},l}function Il(e){let t=[],r=new Set,u=null,a=(s=>{let l=e*s;for(let c of t){let d=u!==null&&r.has(c.id)?u:null;c.vx=(c.vx??0)+((d?d[0]:0)-(c.x??0))*l,c.vy=(c.vy??0)+((d?d[1]:0)-(c.y??0))*l}});return a.initialize=s=>{t=s},a.setFocus=(s,l)=>{r=s,u=s.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function Ho(e,t,r){return e>t?r>0?1-Ce(t,t+r,e):0:1}function Pl(){let e=[],t=new Set,r=1,u=1,a=(s=>{if(!(r===1&&u===1))for(let l of e){let c=t.has(l.id)?r:u;l.vx=(l.vx??0)*c,l.vy=(l.vy??0)*c}});return a.initialize=s=>{e=s},a.setFactors=(s,l,c)=>{t=s,r=z(l,0,1),u=z(c,0,1)},a}function ui(e,t,r,u){let a=[],s=(l=>{if(t())for(let c of a){let[d,h]=r(c);d!==0&&(c.vx=(c.vx??0)+d*e),h!==0&&(c.vy=(c.vy??0)+h*e)}});return s.initialize=l=>{a=l},s.outside=(l=0)=>{if(!t())return!1;for(let c of a){let[d,h]=r(c);if(u(d,h,l))return!0}return!1},s}function Nl(e=.25){let t=new Set,r=null,u=[0,0],s=ui(e,()=>r!==null,l=>{if(u[0]=0,u[1]=0,!r||l.fx!=null||!t.has(l.id))return u;let c=l.x??0,d=l.y??0;return u[0]=z(c,r[0],r[2])-c,u[1]=z(d,r[1],r[3])-d,u},(l,c,d)=>Math.abs(l)>d||Math.abs(c)>d);return s.setBounds=(l,c)=>{t=l,r=l.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},s}function Gl(){let e=new Set,t=(r=>{e.forEach(u=>{u.vx=0,u.vy=0})});return t.setStill=r=>{e=r},t}function Ol(e,t,r){let a=r*r,s=[],l=null,c=Math.random,d=null,h=0,p=()=>(c()-.5)*1e-6;function o(_){let b=0;if(_.length){let y=0,k=0,F=0;for(let L=0;L<4;L++){let E=_[L],T=E?Math.abs(E.value):0;E&&T&&(b+=E.value,y+=T,k+=T*E.x,F+=T*E.y)}_.x=k/y,_.y=F/y}else{let y=_;_.x=_.data.x??0,_.y=_.data.y??0;do b+=t;while(y=y.next)}_.value=b}function f(_,b,y,k){if(!_.value||!d)return!0;let F=_.x-(d.x??0),L=_.y-(d.y??0),E=k-b,T=F*F+L*L;if(E*E/.81<T)return F===0&&(F=p(),T+=F*F),L===0&&(L=p(),T+=L*L),T<a&&(T=Math.sqrt(a*T)),d.vx=(d.vx??0)+F*_.value*h/T,d.vy=(d.vy??0)+L*_.value*h/T,!0;if(_.length)return!1;F===0&&(F=p(),T+=F*F),L===0&&(L=p(),T+=L*L),T<a&&(T=Math.sqrt(a*T));let M=_;do{let R=t*h/T;d.vx=(d.vx??0)+F*R,d.vy=(d.vy??0)+L*R}while(M=M.next);return!1}let D=(_=>{if(l){h=_;for(let b of s)d=b,l.visit(f);d=null}});return D.initialize=(_,b)=>{b&&(c=b)},D.setNodes=(_,b)=>{s=b.length>0?_:[],l=b.length>0?e.quadtree(b,y=>y.x??0,y=>y.y??0).visitAfter(o):null},D}function ai(e,t){let{inner:r,spacing:u}=t;if(!(e>=1)||!(u>0)||!Number.isFinite(r+t.shown+u))return[];let a=Math.max(r,0),s=Math.max(t.shown,a),l=f=>Math.max(1,Math.floor(t.fits(f))||0);if(l(s)>=e){let f=a,D=s;if(l(f)>=e)return[{radius:f,count:e}];for(let _=0;_<30;_++){let b=(f+D)/2;l(b)>=e?D=b:f=b}return[{radius:D,count:e}]}let c=f=>{let D=t.next?t.next(f):NaN;return Math.max(f+u,Number.isFinite(D)?D:0)},d=[s];for(;;){let f=d[d.length-1];if(c(a)>f)break;let D=a,_=f;for(let b=0;b<30;b++){let y=(D+_)/2;c(y)<=f?D=y:_=y}d.push(D)}let h=[],p=e;for(let f=d.length-1;f>=0&&p>0;f--){let D=Math.min(p,l(d[f]));h.push({radius:d[f],count:D}),p-=D}let o=Math.max(s+u,t.hidden||0);for(;p>0;){let f=Math.min(p,Math.max(1,Math.floor(2*Math.PI*o/u)));h.push({radius:o,count:f}),p-=f,o+=u}return h}function ii(e,t,r){let u=new Map,a=t.length;if(a===0)return u;let s=e.x??0,l=e.y??0,c=t.map(_=>({id:_.id,theta:Math.atan2((_.y??0)-l,(_.x??0)-s)})).sort((_,b)=>_.theta-b.theta),d=r.filter(_=>_>0),h=d.reduce((_,b)=>_+b,0),p=[];d.forEach((_,b)=>{for(let y=0;y<_;y++)p.push({at:(y+(b+.5)/d.length)/_,ring:b})});for(let _=h;_<a;_++)p.push({at:(_-h+.5)/Math.max(a-h,1),ring:d.length-1});p.sort((_,b)=>_.at-b.at);let o=0,f=0;c.forEach((_,b)=>{let y=2*Math.PI*p[b].at;o+=Math.cos(_.theta-y),f+=Math.sin(_.theta-y)});let D=Math.hypot(o,f)>1e-9?Math.atan2(f,o):0;return c.forEach((_,b)=>{u.set(_.id,{angle:D+2*Math.PI*p[b].at,ring:Math.max(p[b].ring,0)})}),u}function Ul(e=.1){let t=null,r=null,u=[],a=[0,0],l=ui(e,()=>t!==null&&r!==null,c=>{a[0]=0,a[1]=0;let d=t&&r&&c.fx==null?r.get(c.id):void 0;if(!d||!t)return a;let h=u[d.ring]??u[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*h-(c.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*h-(c.y??0),a},(c,d,h)=>Math.hypot(c,d)>h);return l.setRing=(c,d,h)=>{let p=c&&d&&d.size>0&&h.length>0&&h.every(o=>Number.isFinite(o)&&o>=0);t=p?c:null,r=p?d:null,u=p?h:[]},l}function zo(e,t,r){let u=ti(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((F,L)=>u[L]),s=ni(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=Il(r.centreStrength),c=new Set,d=ni(()=>e.forceCollide(F=>Math.max(60,F.radius)).strength(.5)),h=Ol(e,r.chargeStrength,30),p=Pl(),o=Ul(),f=Nl(),D=Gl(),_=new Set,b=new Set,y=e.forceSimulation(t.nodes).force("charge",s).force("stillCharge",h).force("centre",l).force("link",a).force("collide",d).force("settle",p).force("ring",o).force("bounds",f).force("hold",D);function k(){let F=new Set;if(b.size>0)for(let M of t.nodes)b.has(M.id)&&!c.has(M.id)&&M.fx==null&&F.add(M);let L=F.size>0?t.nodes.filter(M=>!F.has(M)):t.nodes,E=kl(L,_);s.setGroups(E),d.setGroups(E);let T=_.size>0?L.filter(M=>!_.has(M.id)):L;h.setNodes(T,[...F]),D.setStill(F),u=ti(t.links,_,r.linkStrength),F.size>0&&t.links.forEach((M,R)=>{F.has(M.source)&&F.has(M.target)&&(u[R]=0)}),a.strength((M,R)=>u[R])}return y.isolate=(F,L=!0)=>{c=F,l.setFocus(c,null),p.setFactors(c,1,1);let E=L?F:new Set;b.size===0&&E.size===_.size&&[...E].every(T=>_.has(T))||(_=E,k())},y.freeze=F=>{let L=F??new Set;L.size===0&&b.size===0||(b=L,k())},y.focusCentre=F=>{l.setFocus(c,F)},y.settle=(F,L)=>{p.setFactors(c,F,L)},y.focusBounds=(F,L=new Set)=>{f.setBounds(L,F)},y.focusOutOfBounds=(F=0)=>f.outside(F),y.focusRing=(F,L,E)=>{o.setRing(F,L,E)},y.focusOffRing=(F=0)=>o.outside(F),y}function xn(e){return Math.min(e.margin,e.width/2,e.height/2)}function ci(e,t,r){let u=xn(e);return[z(t,u,e.width-u),z(r,u,e.height-u)]}function fi(e,t,r){let u=xn(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-u-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-u)/-t)),r>1e-9?a=Math.min(a,(e.height-u-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-u)/-r)),Math.max(a,1e-6)}function di(e,t){return Math.max(e==="focus"?.05:1,t)}function mi(e){return di(e.mode,e.magnification)}var Xo={m:1,a:0};function hi(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Xo.m=di(e.mode,t.magnification),Xo.a=Math.min(1,t.amount),Xo)}function Hr(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function si(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function li(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let u=(e-1)*t+1;return Math.sqrt(e/(u*u)*(r/t))}function Wl(e,t){return e*t/((e-1)*t+1)}function Hl(e,t,r){let u=(e-1)*t+1;return Math.sqrt(e/(u*u)*(r/t))}function yn(e,t,r,u={x:0,y:0,scale:1}){let a=mi(e),s=hi(e),l=t-e.cx,c=r-e.cy,d=Math.hypot(l,c);if(d<1e-9){let _=b=>b<1?1/b:b;return u.x=e.cx,u.y=e.cy,u.scale=s?de(_(a),_(s.m),s.a):_(a),u}let h=l/d,p=c/d,o=fi(e,h,p),f=d/o,D;if(e.mode==="focus"){if(D=Hr(a,f),u.scale=li(a,f,D),s){let _=Hr(s.m,f);D=de(D,_,s.a),u.scale=de(u.scale,li(s.m,f,_),s.a)}}else D=Wl(a,f),u.scale=Hl(a,f,D);return u.x=e.cx+h*D*o,u.y=e.cy+p*D*o,u}function Qn(e,t,r){let u=mi(e),a=t-e.cx,s=r-e.cy,l=Math.hypot(a,s);if(l<1e-9)return[e.cx,e.cy];let c=a/l,d=s/l,h=fi(e,c,d),p,o=hi(e);if(o){let f=l/h,D=0,_=f>1?si(Math.max(u,o.m),f):1;for(let b=0;b<50;b++){let y=(D+_)/2;de(Hr(u,y),Hr(o.m,y),o.a)<f?D=y:_=y}p=(D+_)/2}else if(e.mode==="focus")p=si(u,l/h);else{let f=u>1?u/(u-1)*.999999999:1/0,D=Math.min(l/h,f);p=D/(u-(u-1)*D)}return[e.cx+c*p*h,e.cy+d*p*h]}function Zn(e,t){return!(e>1+1e-9)||!(t>0)?1:z((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function pi(e,t){let r=xn(e),u=z(t,0,1);return[e.cx-u*Math.max(e.cx-r,0),e.cy-u*Math.max(e.cy-r,0),e.cx+u*Math.max(e.width-r-e.cx,0),e.cy+u*Math.max(e.height-r-e.cy,0)]}function Yo(e){return 2/3*e}function vi(e,t){return t>0?Ce(Yo(t),t,e):1}function zr(e,t,r,u,a,s){let l=Math.max(r-e,0,e-a),c=Math.max(u-t,0,t-s);return Math.hypot(l,c)}function jo(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var zl=.7;function gi(e,t){return t>0?1-Ce(zl*t,t,e):1}function Di(e){return Math.min(16,.25*e)}function Vo(e,t,r,u=1){if(!(r>0)||!(u>0))return e;let a=z(t/r,-1,1);return e*t>=0?u>1?e*(1+(u-1)*a*a):e:e*Math.max(0,1-u*a*a)}var En=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var _i=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${En}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Fi=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,bi=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function xi(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${yi}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Et=2048,yi=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Et}, i / ${Et}), 0);\n}`,Ei=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${En}\n${yi}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Ai=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Ci=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${En}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Si=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,wi=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${En}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Ri=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Ti=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${En}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Mi=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Li=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${En}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Bi=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Pt=class{constructor(t,r=64){Rr(this,"stride",t);Rr(this,"data");Rr(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Jn=13,Ko=4,qo=8,Qo=9,Zo=14,Jo=9,Gi=0,eu=1,Xe=.001,Xl=.8,Yl=5,jl=10,Vl=.15,$l=[0,0,0,.25];function Kl(e){return Uo(e.light)>Uo(e.dark)?[...e.light,1]:$l}var tu=24;function Oi(e,t,r=0){if(e.count===0)return null;let u=e.data,a=1/0,s=1/0,l=-1/0,c=-1/0;for(let d=0;d<e.count*Jn;d+=Jn){let h=Math.max(u[d+5],u[d+6],r)+t;a=Math.min(a,Math.min(u[d+1],u[d+3])-h),l=Math.max(l,Math.max(u[d+1],u[d+3])+h),s=Math.min(s,Math.min(u[d+2],u[d+4])-h),c=Math.max(c,Math.max(u[d+2],u[d+4])+h)}return[a,s,l,c]}var ql=0,ki=1,Ii=2,Ql=3;function $o(){return{glow:0,field:new Pt(Jn),cells:new Pt(Ko),lines:new Pt(qo),arrows:new Pt(Qo),nodes:new Pt(Zo)}}function nu(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[$o(),$o(),$o()],labels:new Pt(Jo)}}function en(e){return Math.sqrt(Math.min(e,2))}var Zl={hideScale:0,labelRadius:0};function Jl(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function Ui(e,t,r,u=Zl){let a=en(t.k);for(let s of e){let l=s.screen;yn(r,(s.sim.x??0)*t.k+t.x,(s.sim.y??0)*t.k+t.y,l),l.visibility=vi(l.scale,u.hideScale),l.scale*=a,l.labelRange=gi(Math.hypot(l.x-r.cx,l.y-r.cy),u.labelRadius);let c=s.reveal??1;c<1&&(l.visibility*=Ce(0,1,c),s.revealPop&&(l.scale*=Jl(c)))}}function ru(e){return e<=1?e:Math.sqrt(e)}function Wi(e,t,r,u,a=new Map){if(a.clear(),!(u>0))return a;for(let s of e){if(s.screen.visibility<=Xe)continue;let l=Math.hypot(s.screen.x-t,s.screen.y-r)-Nt(s);l>=u||a.set(s.sim.id,1-Ce(0,u,l))}return a}function ou(e,t,r){let u=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(u.add(a.source.sim.id),u.add(a.target.sim.id));r!==null&&u.add(r);for(let a of e)a.active=u.has(a.sim.id);return u}function Hi(e,t,r){let u=!1,a=s=>{let l=s.active?1:0,c=tn(s.highlight??0,l,r);s.highlight=c,c!==l&&(u=!0)};for(let s of e)a(s);for(let s of t)a(s);return u}function tn(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function An(e){return e.highlight===void 0?e.active?1:0:Ce(0,1,e.highlight)}function ec(e,t){let r=1-z(t,0,1);return e?[0,r,1]:[r<1-Xe?1:0,r,0]}function Nt(e){return e.sim.radius*e.screen.scale}function uu(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Nt(e)+4}function zi(e,t,r,u=()=>!0){let a=null,s=1/0;for(let l of e){if(!u(l)||!uu(l,t,r))continue;let c=Math.hypot(t-l.screen.x,r-l.screen.y);c<s&&(a=l,s=c)}return a}function au(e,t,r,u=null){return u&&uu(u,t,r)?u:zi(e,t,r)}function tc(e,t,r,u,a,s){let l=a-r,c=s-u,d=l*l+c*c,h=d>0?z(((e-r)*l+(t-u)*c)/d,0,1):0;return Math.hypot(e-(r+h*l),t-(u+h*c))}function nc(e,t,r){let u=1/0;for(let a of e){if(!a.active)continue;let s=a.source.screen,l=a.target.screen;s.visibility<.5&&l.visibility<.5||(u=Math.min(u,tc(t,r,s.x,s.y,l.x,l.y)))}return u}function Xi(e,t,r,u,a,s){return!a||!(s>0)||uu(a,r,u)||!(nc(t,r,u)<=s)?au(e,r,u,a):zi(e,r,u,l=>l.active&&l!==a)??a}function Yi(e,t=nu()){let{nodes:r,links:u,hoveredId:a,options:s,palette:l}=e,c=z(e.hoverAmount??(a!==null?1:0),0,1),d=E=>t.layers[E.active?Ii:ki],h=(E,T)=>{let M=ec(E.active,An(E));for(let R=0;R<Ql;R++){let v=M[R];v>Xe&&T(t.layers[R],v)}};t.labelColor=l.dark;let p=e.labelClip;t.labelClip=p&&p.radius>0?[p.x,p.y,p.radius]:[0,0,0];for(let E of t.layers)E.field.reset(),E.cells.reset(),E.lines.reset(),E.arrows.reset(),E.nodes.reset();t.labels.reset();let o=Xl*c,f=E=>s.focusOnHover?o*(1-An(E)):0,D=Nr(l.lightgray,l.light,o),_=Nr(l.gray,l.light,o),b=(E,T,M)=>Jt(E,T,D,l.gray,An(M)),y=(E,T,M)=>Jt(E,T,_,l.gray,An(M));if(s.organic){let E=s.organicStyle==="cells"?"cells":"goo";t.membrane={style:E,blend:Yl*s.organicBlend,edgeWidth:Math.max(s.linkThickness,.5)/2,wall:Kl(l)},t.lineHalfWidth=0,t.layers[ql].glow=0,t.layers[ki].glow=s.organicGlow,t.layers[Ii].glow=0;let T=E==="cells",M=T?Math.max(0,s.cellSize??jl):0,R=Nr(l.lightgray,l.gray,.3);for(let v of r){let A=v.screen.visibility;if(A<=Xe)continue;let w=f(v),N=Nt(v)+M;h(v,(K,C)=>{let I=K.field.alloc(),q=K.field.data;if(q[I]=0,q[I+1]=v.screen.x,q[I+2]=v.screen.y,q[I+3]=v.screen.x,q[I+4]=v.screen.y,q[I+5]=N,q[I+6]=N,q[I+10]=A,q[I+11]=A,q[I+12]=C,!T){Jt(q,I+7,v.stroke,l.light,w);return}Jt(q,I+7,D,R,An(v));for(let Be=0;Be<3;Be++){let et=de(v.stroke[Be],l.light[Be],w);q[I+7+Be]=de(q[I+7+Be],et,Vl)}let ue=K.cells.alloc(),De=K.cells.data;De[ue]=v.screen.x,De[ue+1]=v.screen.y,De[ue+2]=N*A,De[ue+3]=0})}for(let v of u){if(!v.drawLine)continue;let A=v.source,w=v.target;A.screen.visibility<=Xe&&w.screen.visibility<=Xe||h(v,({field:N},K)=>{let C=N.alloc(),I=N.data;I[C]=1,I[C+1]=A.screen.x,I[C+2]=A.screen.y,I[C+3]=w.screen.x,I[C+4]=w.screen.y,I[C+5]=Nt(A)*.55,I[C+6]=Nt(w)*.55,b(I,C+7,v),I[C+10]=A.screen.visibility,I[C+11]=w.screen.visibility,I[C+12]=K})}}else if(t.membrane=null,t.lineHalfWidth=s.linkThickness/2,s.linkThickness>0)for(let E of u){if(!E.drawLine)continue;let T=Math.min(E.source.screen.visibility,E.target.screen.visibility);if(T<=Xe)continue;let M=d(E).lines,R=M.alloc(),v=M.data;v[R]=E.source.screen.x,v[R+1]=E.source.screen.y,v[R+2]=E.target.screen.x,v[R+3]=E.target.screen.y,b(v,R+4,E),v[R+7]=T}if(s.arrows){let E=2*Math.sqrt(s.linkThickness);for(let T of u){let M=T.source.screen,R=T.target.screen,v=Math.min(M.visibility,R.visibility);if(v<=Xe)continue;let A=R.x-M.x,w=R.y-M.y,N=Math.hypot(A,w),K=Nt(T.target)+1;if(!(N>K+4*E))continue;let C=A/N,I=w/N,q=d(T).arrows,ue=q.alloc(),De=q.data;De[ue]=R.x-C*K,De[ue+1]=R.y-I*K,De[ue+2]=C,De[ue+3]=I,De[ue+4]=E,y(De,ue+5,T),De[ue+8]=v}}let k=a===null?void 0:r.find(E=>E.sim.id===a);for(let E of r)E!==k&&Pi(d(E).nodes,E,f(E),l.light);k&&Pi(d(k).nodes,k,f(k),l.light);let F=z(e.labelOpacity??1,0,1);if(F<=Xe&&!r.some(E=>(E.labelPin??0)>Xe))return t;let L=e.fadeHiddenLabels===!0;for(let E of r)E!==k&&Ni(t,E,s,c,F,e.bounds,L);return k&&Ni(t,k,s,c,F,e.bounds,L),t}function Pi(e,t,r,u){let a=t.screen.visibility;if(a<=Xe)return;let s=Nt(t),l=e.alloc(),c=e.data;c[l]=t.screen.x,c[l+1]=t.screen.y,c[l+2]=s,c[l+3]=t.shape,Jt(c,l+4,t.fill,u,r),Jt(c,l+7,t.stroke,u,r),c[l+10]=s*t.strokeFactor,c[l+11]=a,c[l+12]=r,c[l+13]=ji(t)?t.imageLayer:-1}function ji(e){return e.imageLayer!=null&&e.imageLayer>=0}function Ni(e,t,r,u,a,s,l=!1){if(ji(t))return;let c=An(t),d=z(t.labelPin??0,0,1)*(1-u*(1-c)),h=ru(t.screen.scale),p=c<1&&u<1?ei(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-u):0,o=Math.max(t.screen.labelRange*a*de(p,l?t.screen.visibility:1,c),d*t.screen.visibility);if(o<=Xe)return;let f=Math.max(c,d),D=f>0?de(h,Math.max(h,1),f):h;rc(e,t,D,o,s,d>Xe)}function rc(e,t,r,u,a,s=!1){let l=t.label;if(!l||l.w<=0)return;let c=l.w*r,d=l.h*r,h=Nt(t),p=t.screen.x-c/2,o=t.screen.y+h+5*r;if(a){if(!s&&(t.screen.x+h<0||t.screen.y+h<0||t.screen.x-h>a.width||t.screen.y-h>a.height))return;let k=a.padding;p=z(p,k,Math.max(k,a.width-k-c)),o+d>a.height-k&&(o=t.screen.y-h-5*r-d),o=Math.max(o,k)}let[f,D,_]=e.labelClip;if(!s&&_>0&&zr(f,D,p,o,p+c,o+d)>=_)return;let b=e.labels.alloc(),y=e.labels.data;y[b]=p,y[b+1]=o,y[b+2]=c,y[b+3]=d,y[b+4]=l.u0,y[b+5]=l.v0,y[b+6]=l.u1,y[b+7]=l.v1,y[b+8]=s?-u:u}var Qi=2,uc=1,ac=new Uint32Array(4),ic=new Float32Array([1]),Vi=5,$i=["u_size"];function sc(e,t,r){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");let a=[];for(let[s,l]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(s);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,l),e.compileShader(c),e.attachShader(u,c),a.push(c)}return e.linkProgram(u),{program:u,shaders:a}}function lc(e,t,r){return t?r.every(u=>e.getProgramParameter(u.program,t.COMPLETION_STATUS_KHR)):!0}function cc(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let u=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...u].join(`\n`))}for(let r of t){for(let u of r.names)r.u[u]=e.getUniformLocation(r.program,u);for(let u of r.shaders)e.deleteShader(u);r.shaders=[]}}function Ki(e,t,r,u){let a=[];function s(M){let R=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,R),e.bufferData(e.ARRAY_BUFFER,new Float32Array(M),e.STATIC_DRAW),a.push(R),R}let l=s([-1,-1,1,-1,-1,1,1,1]),c=s([0,0,1,0,0,1,1,1]),d=s([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),h=[];function p(M,R,v){let{program:A,shaders:w}=sc(e,M,R),N={program:A,vao:e.createVertexArray(),u:{},names:v,shaders:w};return h.push(N),N}function o(M,R){e.bindVertexArray(M),e.bindBuffer(e.ARRAY_BUFFER,R),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(M,R,v,A,w,N){let K=p(M,R,[...$i,...N]);o(K.vao,v);let C=e.createBuffer();a.push(C),e.bindBuffer(e.ARRAY_BUFFER,C);for(let[I,q,ue]of w)e.enableVertexAttribArray(I),e.vertexAttribPointer(I,q,e.FLOAT,!1,A*4,ue*4),e.vertexAttribDivisor(I,1);return e.bindVertexArray(null),{...K,instances:C}}let D=f(Ci,Si,l,qo,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),_=f(wi,Ri,d,Qo,[[1,4,0],[2,1,4],[3,4,5]],[]),b=f(Ti,Mi,l,Zo,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),y=f(Li,Bi,c,Jo,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),k=e.createTexture();e.bindTexture(e.TEXTURE_2D,k),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let F=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,F),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function L(M,R=e.NEAREST){let v=e.createTexture();return e.bindTexture(e.TEXTURE_2D,v),e.texStorage2D(e.TEXTURE_2D,1,M,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,R),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,R),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),v}function E(){let M=[L(e.R32UI),L(e.R32UI)],R=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,R),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let v=!0,A=M.map(N=>{let K=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,K),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,R),v&&(v=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),K});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!v){for(let N of A)e.deleteFramebuffer(N);for(let N of M)e.deleteTexture(N);return e.deleteRenderbuffer(R),null}let w=p(Ei,Ai,[...$i,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return o(w.vao,l),e.bindVertexArray(null),{pass:w,ids:M,fbos:A,depth:R,data:[]}}let T=null;if(u&&e.getExtension("EXT_color_buffer_float")){let M=L(e.RGBA16F,e.LINEAR),R=L(e.R16F,e.LINEAR),v=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,v),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,M,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,R,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let A=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),A){let w=f(_i,Fi,l,Jn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),N=u==="cells"?E():null,K=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];N&&K.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let C=p(bi,xi(!!N),K);T={field:w,fbo:v,texture:M,opacity:R,composite:C,cells:N}}else e.deleteFramebuffer(v),e.deleteTexture(M),e.deleteTexture(R)}return{buffers:a,programs:h,unchecked:!0,membrane:T,line:D,arrow:_,node:b,label:y,atlas:k,images:F}}function qi(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let s of a.shaders)e.deleteShader(s)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let u=r?.cells;if(u){for(let a of u.fbos)e.deleteFramebuffer(a);for(let a of u.ids)e.deleteTexture(a);for(let a of u.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(u.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Zi(e,t,r,u,a){let s=Math.max(1,Math.round(t*u)),l=Math.max(1,Math.round(r*u)),c=Math.min(u,uc),d=Math.max(1,Math.round(t*c)),h=Math.max(1,Math.round(r*c));e.width=s,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let p=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!p)return null;let o=p,f=o.getExtension("KHR_parallel_shader_compile"),D=Ki(o,d,h,a),_=null,b=0,y=[],k=[],F=!1;function L(){!D||!_||(o.bindTexture(o.TEXTURE_2D,D.atlas),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,_),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.generateMipmap(o.TEXTURE_2D),E(o.TEXTURE_2D))}function E(C){o.texParameteri(C,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(C,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(C,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(C,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}let T=1;function M(){let C=D;if(!C||b===0||y.length===0)return;k.length!==y.length&&(o.deleteTexture(C.images),C.images=o.createTexture(),o.bindTexture(o.TEXTURE_2D_ARRAY,C.images),T=Math.floor(Math.log2(b))+1,o.texStorage3D(o.TEXTURE_2D_ARRAY,T,o.RGBA8,b,b,y.length),E(o.TEXTURE_2D_ARRAY),k=y.map(()=>null)),o.bindTexture(o.TEXTURE_2D_ARRAY,C.images),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let I=!1;y.forEach((q,ue)=>{!q||q===k[ue]||(o.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ue,b,b,1,o.RGBA,o.UNSIGNED_BYTE,q),k[ue]=q,I=!0)}),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),I&&o.generateMipmap(o.TEXTURE_2D_ARRAY)}function R(C){C.preventDefault(),D=null}function v(){if(!F)try{D=Ki(o,d,h,a),k=[],L(),M(),K.onRestored?.()}catch(C){console.error("[Graph] Could not restore WebGL:",C)}}e.addEventListener("webglcontextlost",R),e.addEventListener("webglcontextrestored",v);function A(C,I){o.bindBuffer(o.ARRAY_BUFFER,C.instances),o.bufferData(o.ARRAY_BUFFER,I.view(),o.DYNAMIC_DRAW)}function w(C){o.useProgram(C.program),o.uniform2f(C.u.u_size??null,t,r)}function N(C,I,q){if(!C.every(Number.isFinite))return[0,0,I,q];let ue=I/t,De=q/r,Be=Math.max(0,Math.floor(C[0]*ue)-1),et=Math.min(I,Math.ceil(C[2]*ue)+1),At=Math.max(0,Math.floor(C[1]*De)-1),Gt=Math.min(q,Math.ceil(C[3]*De)+1);return et<=Be||Gt<=At?null:[Be,q-Gt,et-Be,Gt-At]}let K={get organicSupported(){return!!D?.membrane},maxTextureSize:Math.min(4096,o.getParameter(o.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,o.getParameter(o.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(C){_=C,L()},setImages(C,I){C!==b&&(k=[]),b=C,y=I.slice(),M()},ready(){if(F||!D||o.isContextLost()||!D.unchecked)return!0;if(!lc(o,f,D.programs))return!1;D.unchecked=!1;try{cc(o,D.programs)}catch(C){throw qi(o,D),D=null,C}return!0},render(C){if(F||!D||o.isContextLost()||!K.ready())return;let I=D,q=1/u;o.viewport(0,0,s,l),o.bindFramebuffer(o.FRAMEBUFFER,null),o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.enable(o.BLEND);let ue=C.membrane,De=Math.max(ue?.blend??0,.001);function Be(Q,_e,ne){let tt=Math.max(1,Math.ceil(ne.count/Et)),se=Q.data[_e];(!se||se.rows<tt)&&(se&&o.deleteTexture(se.texture),se={texture:o.createTexture(),rows:Math.max(tt,2*(se?.rows??0))},Q.data[_e]=se,o.bindTexture(o.TEXTURE_2D,se.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA32F,Et,se.rows,0,o.RGBA,o.FLOAT,null),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.NEAREST)),o.bindTexture(o.TEXTURE_2D,se.texture);let Fe=Math.floor(ne.count/Et),Ne=ne.count-Fe*Et;if(Fe>0&&o.texSubImage2D(o.TEXTURE_2D,0,0,0,Et,Fe,o.RGBA,o.FLOAT,ne.data,0),Ne>0){let Ye=Fe*Et*Ko;o.texSubImage2D(o.TEXTURE_2D,0,0,Fe,Ne,1,o.RGBA,o.FLOAT,ne.data,Ye)}return se.texture}function et(Q,_e,ne){let tt=Be(Q,ne,_e.cells),se=Q.pass;o.disable(o.BLEND),o.enable(o.DEPTH_TEST),o.depthFunc(o.LESS),w(se),o.uniform1i(se.u.u_cells??null,2),o.uniform1i(se.u.u_first??null,3),o.uniform1f(se.u.u_reach??null,tu),o.uniform1f(se.u.u_depthScale??null,.5/(t+r)**2),o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,tt),o.bindVertexArray(se.vao);for(let Fe of[0,1])o.bindFramebuffer(o.FRAMEBUFFER,Q.fbos[Fe]),o.clearBufferuiv(o.COLOR,0,ac),o.clearBufferfv(o.DEPTH,0,ic),_e.cells.count!==0&&(o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,Q.ids[Fe===0?1:0]),o.uniform1f(se.u.u_skipFirst??null,Fe),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,_e.cells.count));return o.disable(o.DEPTH_TEST),o.enable(o.BLEND),tt}function At(Q,_e,ne){if(!ue)return;let tt=7*De+2,se=Oi(_e.field,tt,ue.edgeWidth),Fe=se&&N(se,s,l),Ne=se&&N(se,d,h);if(!Fe||!Ne)return;o.enable(o.SCISSOR_TEST),o.viewport(0,0,d,h),o.scissor(Ne[0],Ne[1],Ne[2],Ne[3]),o.bindFramebuffer(o.FRAMEBUFFER,Q.fbo),o.clear(o.COLOR_BUFFER_BIT);let Ye=Q.field;A(Ye,_e.field),w(Ye),o.uniform1f(Ye.u.u_pad??null,tt),o.uniform1f(Ye.u.u_blend??null,De),o.uniform1f(Ye.u.u_edge??null,ue.edgeWidth),o.blendFunc(o.ONE,o.ONE),o.bindVertexArray(Ye.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,_e.field.count);let st=Q.cells,Cn=st?et(st,_e,ne):null;o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,s,l),o.scissor(Fe[0],Fe[1],Fe[2],Fe[3]),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA);let xe=Q.composite;o.useProgram(xe.program),o.uniform2f(xe.u.u_canvas??null,s,l),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,Q.texture),o.uniform1i(xe.u.u_field??null,0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,Q.opacity),o.uniform1i(xe.u.u_opacity??null,1),o.uniform1f(xe.u.u_blend??null,De),o.uniform1f(xe.u.u_dpr??null,u),o.uniform1f(xe.u.u_glow??null,_e.glow),st&&Cn&&(o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,Cn),o.uniform1i(xe.u.u_cells??null,2),o.activeTexture(o.TEXTURE3),o.bindTexture(o.TEXTURE_2D,st.ids[0]),o.uniform1i(xe.u.u_first??null,3),o.activeTexture(o.TEXTURE4),o.bindTexture(o.TEXTURE_2D,st.ids[1]),o.uniform1i(xe.u.u_second??null,4),o.uniform2f(xe.u.u_size??null,t,r),o.uniform1f(xe.u.u_wall??null,ue.edgeWidth),o.uniform4f(xe.u.u_wallTint??null,...ue.wall),o.uniform1f(xe.u.u_reach??null,tu)),o.bindVertexArray(xe.vao),o.drawArrays(o.TRIANGLES,0,3),o.disable(o.SCISSOR_TEST)}function Gt(Q,_e){if(Q.field.count>0&&I.membrane&&At(I.membrane,Q,_e),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),Q.lines.count>0){let ne=I.line;A(ne,Q.lines),w(ne),o.uniform1f(ne.u.u_halfWidth??null,C.lineHalfWidth),o.uniform1f(ne.u.u_aa??null,q),o.bindVertexArray(ne.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,Q.lines.count)}if(Q.arrows.count>0){let ne=I.arrow;A(ne,Q.arrows),w(ne),o.bindVertexArray(ne.vao),o.drawArraysInstanced(o.TRIANGLES,0,6,Q.arrows.count)}if(Q.nodes.count>0){let ne=I.node;A(ne,Q.nodes),w(ne),o.uniform1f(ne.u.u_aa??null,q),o.activeTexture(o.TEXTURE0+Vi),o.bindTexture(o.TEXTURE_2D_ARRAY,I.images),o.uniform1i(ne.u.u_images??null,Vi),o.bindVertexArray(ne.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,Q.nodes.count)}}if(C.layers.forEach(Gt),C.labels.count>0&&_){let Q=I.label;A(Q,C.labels),w(Q),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,I.atlas),o.uniform1i(Q.u.u_atlas??null,0);let _e=C.labelColor;o.uniform3f(Q.u.u_color??null,_e[0],_e[1],_e[2]);let ne=C.labelClip;o.uniform4f(Q.u.u_clip??null,ne[0],ne[1],ne[2],Di(ne[2])),o.bindVertexArray(Q.vao),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,4,C.labels.count)}o.bindVertexArray(null),o.disable(o.BLEND)},destroy(){F||(F=!0,e.removeEventListener("webglcontextlost",R),e.removeEventListener("webglcontextrestored",v),D&&!o.isContextLost()&&qi(o,D),D=null,o.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return K}var Ji="static/graphExternalLinks",es="static/graphConfig",ts="static/graphLinkImages";function ns(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,u=.1,a=1.8,s=1,l=.5,c=.5,d=.12,h=.02,p=1e3/60,o=1.5,f=.1,D=.05,_=4,b=.05,y=.8,k=.3;function F(v,A){return typeof v=="number"&&isFinite(v)?v:A}function L(v){var A=Array.isArray(v)?v[0]:v,w=Array.isArray(v)?v[1]:v;return A>0&&w>0?[A/2,w/2]:null}function E(){var v=Pa(),A=Oo();return A&&v.startsWith(A.replace(/^\\//,""))&&(v=v.slice(A.replace(/^\\//,"").length),v.startsWith("/")&&(v=v.slice(1))),v}function T(v){var A=document.querySelector(\'script[src="\'+v+\'"]\');return A?Promise.resolve():new Promise(function(w,N){var K=document.createElement("script");K.src=v,K.crossOrigin="anonymous",K.onload=w,K.onerror=N,document.head.appendChild(K)})}function M(v,A){v.textContent=A,v.style.display="flex",v.style.alignItems="center",v.style.justifyContent="center",v.style.color="var(--gray)",v.style.fontSize="0.9rem"}T("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){R()}).catch(function(v){console.error("[Graph] Failed to load libraries:",v);for(var A=document.querySelectorAll(".graph-container"),w=0;w<A.length;w++)M(A[w],"Graph could not load. Check your network connection.")});function R(){var v=window.d3;if(!v){console.error("[Graph] Libraries not loaded");return}var A="graph-visited",w="graph-hide-tags",N=!1;try{N=localStorage.getItem(w)==="true"}catch{}function K(B){N=B;try{localStorage.setItem(w,B?"true":"false")}catch{}}function C(){su(),wn()&&Yr()}var I=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\',q=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\';function ue(B,te,$,X,je){var ve=document.createElement("button");return ve.type="button",ve.className=te,ve.innerHTML=$,ve.setAttribute("data-tooltip",X),ve.addEventListener("click",je),B.appendChild(ve),ve}function De(B,te){var $=ue(B,"graph-tags-toggle",I,te?"Show tags":"Hide tags",function(){K(!N),C()});$.setAttribute("aria-pressed",te?"true":"false"),$.setAttribute("aria-label","Hide tags")}function Be(B,te){var $="Go to the current page";ue(B,"graph-home",q,$,te).setAttribute("aria-label",$)}var et=new Map;function At(B,te){return et.has(B)||et.set(B,fetch(Pr(B+".json")).then(function($){return $.ok?$.json():{}}).catch(function($){return console.warn("[Graph] Could not load "+te+":",$),{}})),et.get(B)}function Gt(B){return/^https?:\\/\\//i.test(B)?B:Pr(B)}function Q(){return new Set(JSON.parse(localStorage.getItem(A)||"[]"))}function _e(B){var te=Q();te.add(B),localStorage.setItem(A,JSON.stringify(Array.from(te)))}function ne(B,te){if(!B)return te;var $=document.createElement("div");$.style.color=B,$.style.position="absolute",$.style.visibility="hidden",document.body.appendChild($);var X=getComputedStyle($).color;return $.remove(),X||te}function tt(B){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(B).catch(function(){}),new Promise(function(te){setTimeout(te,1500)})])}async function se(B,te,$,X){var je=!!X;X=X||{};var ve=It(te);ve===""&&(ve="index");var jr=Q();Na(B);function lt(){return $!==void 0&&$!==Ye}if(lt())return function(){};var ge=JSON.parse(B.dataset.cfg||"{}");if(X.baseConfig==="global"||X.baseConfig==="local"){var os=await At(es,"the graph settings");if(lt())return function(){};var Vr=os[X.baseConfig==="local"?"localGraph":"globalGraph"];Vr&&typeof Vr=="object"?ge=ns(Vr,ge):console.warn("[Graph] No graph settings to start from; using the defaults.")}var ct=ge.display||{},us=ge.forces||{},as=ge.drag,Rn=ge.hover!==!1,lu=ge.tapAction==="select",cu=F(ge.scale,1),is=F(ge.fontSize,.6),ss=!!ge.focusOnHover,$r=ge.zoom===!0,or=$r&&(!je||X.zoom===!0),fu=z(F(ge.maxZoomOut,25),1,100)/100,du=z(F(ge.maxZoomIn,400),100,1e4)/100,mu=!je&&ge.homeButton===!0,ls=!je&&ge.focusCurrent===!0;function ce(n,i=-1/0,m=1/0){return z(F(ct[n],Wr[n]),i,m)}function hu(n){return typeof ct[n]=="boolean"?ct[n]:Wr[n]}function ft(n){return F(us[n],Qa[n])}var Tn={organic:hu("organic"),organicStyle:ct.organicStyle==="goo"||ct.organicStyle==="cells"?ct.organicStyle:Wr.organicStyle,cellSize:ce("cellSize",0,60),organicBlend:ce("organicBlend",.05,10),organicGlow:ce("organicGlow",0,1),linkThickness:ce("linkThickness",0),arrows:hu("arrows"),textFadeThreshold:ce("textFadeThreshold"),focusOnHover:ss},cs=getComputedStyle(document.documentElement),pu=cs.getPropertyValue("--bodyFont").trim()||"sans-serif",Kr=is*15,fs=tt(Kr+"px "+pu),ds=ge.showExternalLinks!==!1?At(Ji,"external links"):Promise.resolve({}),ms=ge.showLinkImages!==!1?At(ts,"link images"):Promise.resolve({}),qr;try{var vu=await fetchData;qr=new Map;for(var gu in vu)qr.set(It(gu),vu[gu])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var Qr=!je&&!!ge.showTags&&ge.tagToggle!==!1,Du=Qr&&N,hs=await ds||{},ps=await ms||{};if(lt())return function(){};for(var me=ri({data:qr,externalLinks:hs,slug:ve,depth:ge.depth,showTags:!!ge.showTags,hideTags:Du,removeTags:ge.removeTags||[],nodeSize:ce("nodeSize",0),linkImages:ps,imageSize:ce("imageSize",.5,5)}),Ve=new Map,ur=0;ur<me.nodes.length;ur++)Ve.set(me.nodes[ur].id,me.nodes[ur]);var Ge=null;if(Array.isArray(X.initial)&&(Ge=new Set(X.initial.filter(function(n){return Ve.has(n)}))),X.positions)for(var _u in X.positions){var Zr=Ve.get(_u),Mn=X.positions[_u];Zr&&Mn&&isFinite(Mn[0])&&isFinite(Mn[1])&&(Zr.x=Mn[0],Zr.y=Mn[1])}function dt(n){return Ge===null||Ge.has(n)}function vs(){return Ge===null?me:{nodes:me.nodes.filter(function(n){return Ge.has(n.id)}),links:me.links.filter(function(n){return Ge.has(n.source.id)&&Ge.has(n.target.id)}),linkKeys:me.linkKeys}}var Ot=Math.max(0,ft("linkDistance")),Fu={centreStrength:Wo(ft("centreForce")),chargeStrength:Za(ft("repelForce")),linkStrength:Wo(ft("linkForce")),linkDistance:Ot};if(await fs,lt())return function(){};var mt={};function bu(){var n=getComputedStyle(document.documentElement);function i(m,g){return Ga(ne(n.getPropertyValue(m).trim(),g))}mt.secondary=i("--secondary","#c792ea"),mt.tertiary=i("--tertiary","#82aaff"),mt.gray=i("--gray","#6c6c6c"),mt.lightgray=i("--lightgray","#d4d4d4"),mt.dark=i("--dark","#1a1a1a"),mt.light=i("--light","#f5f5f5")}bu();var Z=B.offsetWidth,J=B.offsetHeight||250,Jr=Math.min(window.devicePixelRatio||1,Qi),re=document.createElement("canvas");re.style.display="block",re.style.touchAction="none",B.appendChild(re);var $e=null;try{$e=Zi(re,Z,J,Jr,Tn.organic?Tn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!$e)return re.remove(),M(B,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};if(Tn.organic=Tn.organic&&$e.organicSupported,mu||Qr){var ar=document.createElement("div");ar.className="graph-controls",B.appendChild(ar),mu&&Be(ar,da),Qr&&De(ar,Du)}var ie=ct.lens==="focus"||ct.lens==="scroll"?ct.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",eo=Rn&&ie==="focus",to=ce("lensMagnification",1,16),Oe=to,no=ce("lensReach",0),ro=ce("lensPull",0,.9),xu=no>0?1-ro:1,yu=ce("lensTransition",0),Ut=ce("lensSpread",0,200),Eu=ce("nodeSpacing",0,1e3),Au=ce("lensEdgePan",0,1e3),gs=ce("hoverLinkSlack",0),Cu=ce("hoverShift",0,4),Su=ce("hoverEdgeBias",0,8),Ds=ce("hoverFade",0),wu=ce("hoverDelay",0),_s=ce("scrollSpeed",.1,10),Fs=Math.max(0,ft("hoverRestHold")),bs=Math.max(0,ft("hoverFocusHold")),Ln=Math.max(0,ft("hoverSettleFade")),Bn=Math.max(0,ft("stopAfter"))*1e3,Ru=z(ft("stopEnergy"),0,100)/100,Tu=ce("lensLinkPull",0,.9),xs=ce("lensLinkPullRadius",0),ys=Math.min(.9,Tu*a),Wt=ce("lensInset",0,Math.min(Z,J)/3),nn={hideScale:ce("lensHideScale",0,1),labelRadius:ce("lensLabelRadius",0)},Es=1-ce("lensSmoothing",0,.95),oo=Zn(Oe,s),As=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Ht=!1,ir=0,Mu=qa(me.nodes.map(function(n){return n.text}),Kr,pu,Jr,$e.maxTextureSize,ru(Oe*en(2)),ce("labelWidth",0)*Kr);$e.setLabelAtlas(Mu.canvas);function uo(n){var i=mt[n.tint];n.stroke=i,n.fill=n.hollow||n.imageLayer!=null?mt.light:i}for(var sr=[],nt=new Map,lr=0;lr<me.nodes.length;lr++){var ht=me.nodes[lr],Lu=ht.tag||ht.external,ao={sim:ht,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:ht.external?eu:Gi,tint:ht.id===ve||ht.external?"secondary":jr.has(ht.id)||ht.tag?"tertiary":"gray",hollow:Lu,fill:null,stroke:null,strokeFactor:Lu?.25:0,label:Mu.rects[lr],active:!1,highlight:0,labelPin:0,reveal:1};uo(ao),sr.push(ao),nt.set(ht.id,ao)}for(var rn=sr.filter(function(n){return!!n.sim.image}).slice(0,$e.maxImageLayers),io=0,so=0;so<rn.length;so++)io=Math.max(io,rn[so].sim.radius);var Bu=ja(io*Oe*en(2),Jr,rn.length),lo=rn.map(function(){return null}),cr=!1;rn.forEach(function(n,i){$a(Gt(n.sim.image)).then(function(m){if(!(Xn||!m)){var g=Va(m,Bu,{shape:n.shape===eu?"diamond":"disc",ring:d});g&&(lo[i]=g,cr=!0,qt())}})});function Cs(){$e.setImages(Bu,lo),rn.forEach(function(n,i){lo[i]&&(n.imageLayer=i,n.strokeFactor=d,uo(n))})}for(var fr=0,co=0;co<me.nodes.length;co++)fr=Math.max(fr,me.nodes[co].radius);var Ss=me.links.map(function(n){var i=me.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:nt.get(n.source.id),target:nt.get(n.target.id),drawLine:!(i&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),on,be,we,Ke;function ku(){on=vs(),be=on.nodes,we=sr.filter(function(n){return dt(n.sim.id)}),Ke=Ss.filter(function(n){return dt(n.source.sim.id)&&dt(n.target.sim.id)})}var oe,Iu,un,dr,fo;function Pu(){oe=zo(v,on,Fu),oe.stop(),Iu=oe.force("link"),un=on.links.map(function(){return Ot}),dr=un.slice(),fo=!0,Lt=null,zn=!0}ku(),Pu();var H={mode:ie,width:Z,height:J,margin:Wt,cx:Z/2,cy:J/2,magnification:ie==="focus"?1:Oe,mix:ie==="focus"?{magnification:Oe,amount:0}:null},kn=[Z/2,J/2],St=1,rt=null,an=ie==="focus"?0:1,sn=an,In=new Map,zt=!0,U={k:1,x:Z/2,y:J/2},ln=!0,Ee=null,he=[0,0],ke=null,qe=null,mr=!1,Xt=1,wt=1,Re=null,Yt=1,ae=null,Te=null;function Rt(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},i=0;i<be.length;i++){var m=be[i];m.x<n.minX&&(n.minX=m.x),m.x>n.maxX&&(n.maxX=m.x),m.y<n.minY&&(n.minY=m.y),m.y>n.maxY&&(n.maxY=m.y)}return n}function Pn(){var n=Rt();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Nu(n){return Math.min(fr*en(n),Math.min(Z,J)/8)}function Gu(n,i){var m=2*(Wt+Math.min(i,Math.min(Z,J)/8)),g=Math.max(Z-m,1)/Math.max(n.maxX-n.minX,1),x=Math.max(J-m,1)/Math.max(n.maxY-n.minY,1);return z(Math.min(g,x,1)*cu,e,t)}function ws(n){if(!(Eu>0)||be.length<2)return 0;var i=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),m=Math.min(Eu/Math.sqrt(i/be.length),1)*cu;return z(m,e,t)}function hr(n,i,m,g,x,S){var P=Math.max(g/2-Wt-Nu(x),1)/x;return m-i<=2*P?S?z(n,m-P,i+P):(i+m)/2:z(n,i+P,m-P)}function Ou(n,i,m){return qe?[hr(qe[0],n.minX,n.maxX,Z,i,m),hr(qe[1],n.minY,n.maxY,J,i,m)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function Nn(){return[(Z/2-U.x)/U.k,(J/2-U.y)/U.k]}var Uu=!!X.stableFit;function Rs(n){var i=Math.max(Z/2-Wt,1),m=Math.max(J/2-Wt,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-i),minY:Math.min(isFinite(n.minY)?n.minY:0,-m),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,i),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,m)}}function mo(){var n=Rt();if(Uu&&(n=Rs(n)),!isFinite(n.minX))return mr=!1,{k:Xt,base:1,x:Z/2,y:J/2};var i=Gu(n,0);i=Gu(n,fr*en(i));var m=i;i=Math.max(i,ws(n));var g=ho(i);mr=g>m*(1+1e-6);var x=ie==="scroll"&&Ee?Ee:Ou(n,g);return{k:g,base:i,x:Z/2-g*x[0],y:J/2-g*x[1]}}function ho(n){return z(n*Xt,e,t)}function Ts(n){if(Xt===wt)return ae||(Re=null),!1;var i=ln?1:Gr(k,n),m=Math.exp(de(Math.log(Xt),Math.log(wt),i));return Math.abs(m/wt-1)<.001&&(m=wt),Xt=m,!0}function Wu(n){var i=Qn(H,Re.screen[0],Re.screen[1]);return[Re.world[0]+(Z/2-i[0])/n,Re.world[1]+(J/2-i[1])/n]}function Ms(n,i){if(wt=z(n,fu,du),Re=null,i){var m=pt(i[0],i[1]);isFinite(m[0])&&isFinite(m[1])&&(Re={screen:i,world:m})}Re&&(Te=null,ke=null),le()}function Hu(n,i,m){return n<m?-Ce(0,1,(m-n)/m):n>i-m?Ce(0,1,(n-(i-m))/m):0}function Ls(n){if(mr)return!0;if(!n||!(U.k>0))return!1;var i=Rt();if(!isFinite(i.minX))return!1;var m=Nn(),g=Nu(U.k),x=Math.max(Z/2-Wt-g,1)/U.k,S=Math.max(J/2-Wt-g,1)/U.k;return i.minX<m[0]-x||i.maxX>m[0]+x||i.minY<m[1]-S||i.maxY>m[1]+S}function Bs(n,i){if(!(Au>0)||!Pe||!Ht||We)return!1;var m=Math.min(Au,Math.min(Z,J)/3),g=Hu(Pe[0],Z,m),x=Hu(Pe[1],J,m);if(g===0&&x===0||!Ls(i))return!1;var S=y*Math.min(Z,J)*n/1e3/Math.max(U.k,1e-9),P=qe||Nn(),O=Rt(),G=[hr(P[0]+g*S,O.minX,O.maxX,Z,U.k,i),hr(P[1]+x*S,O.minY,O.maxY,J,U.k,i)];qe=G;var Y=Math.abs(G[0]-P[0])+Math.abs(G[1]-P[1])>1e-9;return Y&&(Te=null),Y}function ks(n){var i=ln?1:Gr(Es,n),m=ln?1:n/yu,g=!1,x=.15;rt&&(rt.t=ln?1:tn(rt.t,1,n/rt.ms),Is(de(rt.from,rt.to,Ce(0,1,rt.t))),rt.t>=1&&(rt=null,Ue&&br()),g=!0);var S=Ts(n);if(S&&(g=!0),ln){ie==="focus"&&Te&&Ft(Te)&&(qe=[Te.x,Te.y]);var P=mo();U={k:P.k,x:P.x,y:P.y},Yt=P.base,g=!0}else if(ie==="scroll"){if(ke&&!j){var O=Ee||Pn(),G=po(ke.at()),Y=de(O[0],G[0],i),ee=de(O[1],G[1],i);Ee=[Y,ee],Math.hypot(G[0]-Y,G[1]-ee)*U.k*Oe<.5&&(Ee=ke.release?null:G,ke.hold||(ke=null))}var W=Ue||at()?Yt:de(Yt,mo().base,x);Yt=W;var V=ho(W);Re&&(Ee=po(Wu(V)));var Se=Ee||Pn();pr(V,Z/2-V*Se[0],J/2-V*Se[1])&&(g=!0)}else{var ye=fe||at()&&!We,Ae=Bs(n,ye);Te&&Ft(Te)&&(qe=[Te.x,Te.y]);var Me=mo(),Le=ye?Yt:de(Yt,Me.base,x);Yt=Le;var He=ho(Le);if(Re&&(qe=Wu(He)),!(ye&&!Ae&&!S&&!Re))if(qe){var gn=Ou(Rt(),He,ye),Dn=Z/2-He*gn[0],Je=J/2-He*gn[1],wr=ye||Ae||Re;(wr?pr(He,Dn,Je):pr(He,de(U.x,Dn,x),de(U.y,Je,x)))&&(g=!0)}else pr(He,de(U.x,Me.x,x),de(U.y,Me.y,x))&&(g=!0)}if(ie==="focus"){var ze=ci(H,kn[0],kn[1]),_n=fe?1:i,Qt=de(H.cx,ze[0],_n),it=de(H.cy,ze[1],_n),Zt=de(H.magnification,St,i);(Math.abs(Zt-St)<.001||an>=1)&&(Zt=St);var Yn=tn(an,sn,m);(Math.abs(Qt-H.cx)>.01||Math.abs(it-H.cy)>.01||Yn!==an||Zt!==H.magnification)&&(g=!0),H.cx=Qt,H.cy=it,an=Yn,H.magnification=Zt,H.mix.amount=Ce(0,1,an)}else if(!j&&(he[0]!==0||he[1]!==0)){zu(he[0]*n,he[1]*n);var jn=Math.pow(.94,n/16);he[0]*=jn,he[1]*=jn,Math.hypot(he[0],he[1])<.01&&(he=[0,0]),g=!0}var Vn=!As||Ht||j?1:0,$n=tn(ir,Vn,m);return $n!==ir&&(g=!0),ir=$n,ln=!1,g}function Is(n){Oe=n,oo=Zn(n,s),H.mix?H.mix.magnification=n:H.magnification=n}function pr(n,i,m){var g=Math.abs(n-U.k)>U.k*1e-4||Math.abs(i-U.x)>.01||Math.abs(m-U.y)>.01;return U={k:n,x:i,y:m},g}function po(n){var i=Rt();return isFinite(i.minX)?[z(n[0],i.minX,i.maxX),z(n[1],i.minY,i.maxY)]:n}function zu(n,i){Ee||(Ee=Pn());var m=_s/(U.k*Oe),g=[Ee[0]-n*m,Ee[1]-i*m];Ee=po(g),Ee[0]!==g[0]&&(he[0]=0),Ee[1]!==g[1]&&(he[1]=0)}function pt(n,i){var m=Qn(H,n,i);return[(m[0]-U.x)/U.k,(m[1]-U.y)/U.k]}var Ie=null,Gn=[],ot=!0,j=null,fe=null,vr=!1,vt=!1,gt=null,Dt=new Set,Ue=null,Pe=null,ut=null,gr=0,vo=!1,go=0,On=null,Xu=0,cn=0,jt=null;$e.onRestored=le;function fn(){return Ie!==null&&nt.get(Ie)||null}function at(){return vt&&!Er?null:fn()}var Do=null,Dr=new Set;function _o(){var n=at();n!==Do&&(ut=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,br(),Un(),dn(.2),le())}function Yu(){vt&&(vt=!1,Te=null,_o())}function dn(n){oe.alpha()<n&&(oe.alpha(n),Fo())}var ju=performance.now(),_r=[0,0],mn=[1/0,1/0];function Fo(){ju=performance.now(),_r=[0,0],mn=[1/0,1/0]}function Vu(n,i){var m=1;if(Bn>0){var g=Math.min(Ln,Bn),x=i-ju;m=g>0?1-Ce(Bn-g,Bn,x):x>=Bn?0:1}return mn[n]!==1/0&&(m=Math.min(m,Ln>0?1-Ce(mn[n],mn[n]+Ln,i):0)),m}function Ps(n){if(Ru>0){for(var i=!!(at()||fe),m=i?Dt:null,g=[0,0],x=0;x<be.length;x++){var S=be[x],P=(S.vx||0)*(S.vx||0)+(S.vy||0)*(S.vy||0);isFinite(P)&&(g[m&&m.has(S.id)?0:1]+=P)}for(var O=0;O<2;O++)g[O]>_r[O]?_r[O]=g[O]:mn[O]===1/0&&g[O]<Ru*_r[O]&&(mn[O]=n)}}function Un(){var n=at();n!==Do&&Dr.clear(),Do=n;var i=fe||(n?n.sim:null);gt&&gt!==i&&(gt.fx=null,gt.fy=null),i&&i!==gt&&(i.fx=i.x,i.fy=i.y),gt=i,oe.isolate(n||fe?Dt:new Set,!fe),oe.focusCentre(n||fe?ut:null),oe.alphaTarget(fe?.3:n?.18:0),go=performance.now(),Fo(),zn=!0}function bo(){On=null,cn&&(clearTimeout(cn),cn=0);var n=jt;jt=null,n&&n!==gt&&n!==fe&&n!==bt&&(n.fx=null,n.fy=null)}function xo(n){if(n===null||Dt.has(n)||wu<=0){var i=On!==null;Qe(n),i&&(re.style.cursor=Vt(fn()));return}var m=performance.now();if(n!==On){bo(),On=n,Xu=m;var g=nt.get(n)||null;re.style.cursor=Vt(g),g&&g.sim.fx==null&&(jt=g.sim,jt.fx=jt.x,jt.fy=jt.y)}var x=Xu+wu-m;if(x<=0){Qe(n);return}cn||(cn=setTimeout(function(){cn=0,le()},x))}function Qe(n){if(bo(),n!==Ie){Ie=n,Dt=ou(we,Ke,n);var i=fn();ut=i&&isFinite(i.sim.x)&&isFinite(i.sim.y)?[i.sim.x,i.sim.y]:null,ie==="scroll"&&n!==null&&!Ee&&(Ee=Pn()),br(),Un(),dn(.2),ie==="focus"&&(re.style.cursor=Vt(fn())),le(),typeof X.onHover=="function"&&Gn.push(n)}}function Ns(n,i){var m=Z/2,g=J/2,x=Vo(i[0]-n[0],(n[0]+i[0])/2-m,m,Su),S=Vo(i[1]-n[1],(n[1]+i[1])/2-g,g,Su);if(!(x===0&&S===0)){var P=pt(n[0],n[1]),O=pt(n[0]+x,n[1]+S),G=(P[0]-O[0])*Cu,Y=(P[1]-O[1])*Cu;if(!(!isFinite(G)||!isFinite(Y)||G===0&&Y===0)){for(var ee=0;ee<we.length;ee++)if(we[ee].active){var W=we[ee].sim;W.x+=G,W.y+=Y,W.fx!=null&&(W.fx+=G),W.fy!=null&&(W.fy+=Y)}ut&&(ut=[ut[0]+G,ut[1]+Y],oe.focusCentre(ut)),zt=!0,le()}}}function $u(n){return!(typeof X.canOpen=="function"&&!X.canOpen(n))}function Vt(n){return n&&$u(n.sim.id)?"pointer":""}function Ku(n){$u(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=Pr(n.id))}function hn(n){var i=re.getBoundingClientRect();return[n.clientX-i.left,n.clientY-i.top]}function pn(n){return au(we,n[0],n[1],fn())}function yo(n){var i=Xi(we,Ke,n[0],n[1],fn(),gs);return i?i.sim.id:null}function Gs(){return yo([H.cx,H.cy])}function qu(n){if(j&&n.pointerId!==j.id){n.pointerType==="touch"&&Os(n);return}if(!(j||n.pointerType==="mouse"&&n.button!==0)){qt(),Te=null;var i=hn(n);Pe=i,n.pointerType!=="touch"&&(Ht=!0);var m=pn(i),g=vt&&ie==="focus"&&n.pointerType!=="touch"&&!m;if(g||Yu(),j={id:n.pointerId,start:i,last:i,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ie==="scroll"&&Math.hypot(he[0],he[1])>h},he=[0,0],re.setPointerCapture)try{re.setPointerCapture(n.pointerId)}catch{}ie==="focus"?(kn=i,We||(sn=1,St=xu),m&&as&&n.pointerType==="mouse"&&(fe=m.sim,Un(),dn(.3)),(Rn||fe)&&!g&&Qe(m?m.sim.id:null)):(ke=null,Rn&&!lu&&(vr=!0),le())}}function Qu(n){if(ae&&(n.pointerId===ae.a||n.pointerId===ae.b)){Zu(n);return}qt();var i=hn(n),m=Pe;if(Pe=i,!j||n.pointerId!==j.id){if(n.pointerType==="touch")return;Ht||le(),Ht=!0;var g=!1;if(vt&&ie==="focus"){var x=pn(i);if(!x||!Dt.has(x.sim.id)){re.style.cursor=Vt(x);return}Yu(),g=!0,eo||Qe(null)}if(!eo){re.style.cursor=Vt(pn(i));return}var S=Ie;xo(yo(i)),m&&!g&&Ie!==null&&Ie===S&&Ns(m,i);return}var P=i[0]-j.last[0],O=i[1]-j.last[1],G=Math.max(n.timeStamp-j.lastTime,1);j.last=i,j.lastTime=n.timeStamp,Math.hypot(i[0]-j.start[0],i[1]-j.start[1])>6&&(j.moved=!0),ie==="focus"?kn=i:j.moved&&(zu(P,O),he=[.7*he[0]+.3*P/G,.7*he[1]+.3*O/G]),le()}function Fr(n){if(ae&&(n.pointerId===ae.a||n.pointerId===ae.b)){Us(n);return}if(!(!j||n.pointerId!==j.id)){qt();var i=hn(n),m=!j.moved&&!j.stopsFling&&n.timeStamp-j.startTime<500;if(n.timeStamp-j.lastTime>80&&(he=[0,0]),fe&&(fe=null,Un()),j=null,ie==="focus"&&n.pointerType!=="mouse"&&(sn=0,St=1),n.type==="pointerup"&&m){var g=pn(i);if(ie==="scroll"&&lu){if(g&&g.sim.id===Ie)Ku(g.sim);else if(Ie!==null&&!(g&&Dt.has(g.sim.id)))Qe(null);else if(g){Qe(g.sim.id);var x=g.sim;ke={at:function(){return[x.x,x.y]},hold:!0}}else{Qe(null);var S=pt(i[0],i[1]);isFinite(S[0])&&isFinite(S[1])&&(ke={at:function(){return S}})}ke&&(he=[0,0])}else g&&Ku(g.sim)}if(ie!=="scroll"&&(n.pointerType==="touch"||!Rn)&&Qe(null),!eo&&n.pointerType!=="touch"){var P=Vt(pn(i));P&&(re.style.cursor=P)}le()}}function Os(n){if(!(!or||ae||fe)){var i=j.last,m=hn(n),g=[(i[0]+m[0])/2,(i[1]+m[1])/2],x=pt(g[0],g[1]);if(!(!isFinite(x[0])||!isFinite(x[1]))){if(qt(),ae={a:j.id,b:n.pointerId,pa:i,pb:m,d0:Math.max(Math.hypot(m[0]-i[0],m[1]-i[1]),1),z0:Xt,world:x},j.moved=!0,he=[0,0],ke=null,Te=null,re.setPointerCapture)try{re.setPointerCapture(n.pointerId)}catch{}Zu(null)}}}function Zu(n){if(n){var i=hn(n);n.pointerId===ae.a?ae.pa=i:ae.pb=i,j&&n.pointerId===j.id&&(j.last=i,j.lastTime=n.timeStamp)}var m=Math.hypot(ae.pb[0]-ae.pa[0],ae.pb[1]-ae.pa[1]);Xt=wt=z(ae.z0*m/ae.d0,fu,du),Re={screen:[(ae.pa[0]+ae.pb[0])/2,(ae.pa[1]+ae.pb[1])/2],world:ae.world},le()}function Us(n){var i=n.pointerId===ae.a?ae.b:ae.a,m=n.pointerId===ae.a?ae.pb:ae.pa;ae=null,Re=null,he=[0,0],j&&n.pointerId===j.id&&(j={id:i,start:m,last:m,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!0,stopsFling:!1}),le()}function Ju(n){if(or){n.preventDefault();var i=n.deltaMode===1?.05:n.deltaMode?1:.002,m=-n.deltaY*i*(n.ctrlKey?10:1);!isFinite(m)||m===0||Ms(wt*Math.pow(2,m),hn(n))}}function ea(n){j||n.pointerType==="touch"||(Pe=null,Ht=!1,le(),ie==="scroll"?re.style.cursor="":vt||xo(null))}function ta(n){ie!=="focus"||n.pointerType==="touch"||j&&n.pointerId===j.id||(vn=[n.clientX,n.clientY],na())}function na(){if(vn){var n=re.getBoundingClientRect(),i=n.left,m=n.top,g=n.left+n.width,x=n.top+n.height;if(We&&We.box){var S=n.left+n.width/2,P=n.top+n.height/2;i=S-We.box[0],g=S+We.box[0],m=P-We.box[1],x=P+We.box[1]}var O=zr(vn[0],vn[1],i,m,g,x),G,Y;We?(G=1-We.pull*jo(O,no),Y=0):(G=O>0?1-ro*jo(O,no):xu,Y=O>0?0:1),!(Y===0&&sn===0&&G===1&&St===1)&&(kn=[vn[0]-n.left,vn[1]-n.top],St=G,sn=Y,le())}}function ra(){j||(Ht=!1,sn=0,St=1,le())}re.addEventListener("pointerdown",qu),re.addEventListener("pointermove",Qu),re.addEventListener("pointerup",Fr),re.addEventListener("pointercancel",Fr),re.addEventListener("pointerleave",ea),$r&&re.addEventListener("wheel",Ju,{passive:!1}),window.addEventListener("pointermove",ta,{passive:!0}),document.documentElement.addEventListener("mouseleave",ra);var oa=nu(),Eo={x:H.cx,y:H.cy,radius:nn.labelRadius},$t={nodes:we,links:Ke,hoveredId:null,options:Tn,palette:mt,bounds:{width:Z,height:J,padding:4},labelClip:Eo,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ie==="scroll"&&Ut>0};function Ws(){if(Dr.size===0||!at()||!(U.k>0)){oe.focusBounds(null);return}var n=pi(H,oo);oe.focusBounds([(n[0]-U.x)/U.k,(n[1]-U.y)/U.k,(n[2]-U.x)/U.k,(n[3]-U.y)/U.k],Dr)}function Ao(n){var i=Z<=J?yn(H,H.cx+n,H.cy):yn(H,H.cx,H.cy+n);return{radius:Math.hypot(i.x-H.cx,i.y-H.cy),scale:i.scale}}function Co(n){var i=Z<=J?Qn(H,H.cx+n,H.cy):Qn(H,H.cx,H.cy+n);return Math.hypot(i[0]-H.cx,i[1]-H.cy)}function Hs(n){if(ie!=="scroll"||!(Ut>0)||!n)return null;var i=[],m=0;if(Dt.forEach(function(W){var V=nt.get(W);V&&W!==n.sim.id&&(i.push(V.sim),m=Math.max(m,V.sim.radius))}),i.length===0)return null;var g=en(U.k),x=m*g,S=n.sim.radius*g*Oe,P=Co(S+.75*Ut),O=Co(S+.75*Ut+x*Ao(P).scale),G=zs(),Y=nn.hideScale>0?Zn(Oe,nn.hideScale):.9,ee=ai(i.length,{inner:O,shown:.95*Math.max(oo,Y)*G,hidden:nn.hideScale>0?Zn(Oe,Yo(nn.hideScale))*Xs():0,spacing:Ut/Oe+2*x,fits:function(W){var V=Ao(W);return 2*Math.PI*V.radius/(Ut+2*x*V.scale)},next:function(W){var V=Ao(W);return Co(V.radius+Ut+2*x*V.scale)}});return ee.length===0?null:{hub:n.sim,slots:ii(n.sim,i,ee.map(function(W){return W.count})),radii:ee.map(function(W){return W.radius}),world:ee.map(function(W){return W.radius/U.k})}}function zs(){return Math.max(Math.min(Z,J)/2-xn(H),1)}function Xs(){var n=xn(H);return Math.max(Math.hypot(Z/2-n,J/2-n),1)}function br(){Ue=Hs(at()),Ue?oe.focusRing(Ue.hub,Ue.slots,Ue.world):oe.focusRing(null,null,[]),zt=!0}function Ys(){if(zt){zt=!1;var n=at()?ys:Tu*(H.mix?H.mix.amount:1),i=!!Ue&&U.k>0;if(!(n===0&&fo&&!i)){In.clear();var m=at();m?In.set(m.sim.id,1):n>0&&Wi(we,H.cx,H.cy,xs,In);for(var g=0,x=0;x<on.links.length;x++){var S=on.links[x],P=null;i&&(S.source===Ue.hub?P=Ue.slots.get(S.target.id):S.target===Ue.hub&&(P=Ue.slots.get(S.source.id)));var O=P?Ue.world[P.ring]:oi(Ot,n,In.get(S.source.id)||0,In.get(S.target.id)||0);dr[x]=O,g=Math.max(g,Math.abs(O-un[x]))}if(g>r*Math.max(Ot,1)){var G=un;un=dr,dr=G,fo=n===0&&!i,Iu.distance(function(Y,ee){return un[ee]}),dn(u)}}}}var ua=Math.max(0,F(X.revealFade,600)),xr=!1,Tt=[],_t=new Set,Kt=null,yr=[],Mt=[],Wn=null,So=0,Ze=null,Hn=!1,We=null,vn=null;function aa(n,i){return typeof n=="string"?n:typeof n=="function"?n(i):n&&typeof n=="object"?n[i]:null}function Ft(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function ia(){for(var n=0,i=0,m=0,g=0;g<be.length;g++)Ft(be[g])&&(n+=be[g].x,i+=be[g].y,m++);return m>0?[n/m,i/m]:null}function js(n,i,m,g,x){if(n.vx=0,n.vy=0,!Ft(n)){if(g){var S=pt(Z/2,J/2);if(isFinite(S[0])&&isFinite(S[1])){var P=Math.random()*2*Math.PI,O=1/Math.max(U.k,1e-9);n.x=S[0]+Math.cos(P)*O,n.y=S[1]+Math.sin(P)*O;return}}var G=i!=null&&dt(i)?Ve.get(i):null;if(!Ft(G)){G=null;for(var Y=0;Y<me.links.length&&!G;Y++){var ee=me.links[Y],W=ee.source===n?ee.target:ee.target===n?ee.source:null;W&&dt(W.id)&&Ft(W)&&(G=W)}}var V,Se,ye,Ae;if(G)Se=G.x,ye=G.y,V=x&&Math.hypot(Se-x[0],ye-x[1])>=1?Math.atan2(ye-x[1],Se-x[0]):Math.random()*2*Math.PI,V+=(Math.random()-.5)*(Math.PI/1.5),Ae=G.radius+n.radius+4;else{var Me=Rt();Se=x?x[0]:0,ye=x?x[1]:0,V=Math.random()*2*Math.PI,Ae=isFinite(Me.minX)?Math.hypot(Me.maxX-Me.minX,Me.maxY-Me.minY)/2+Math.max(Ot,30):Math.random()*10}if(n.x=Se+Math.cos(V)*Ae,n.y=ye+Math.sin(V)*Ae,m&&G){var Le=Math.max(.6*Ot,3*(G.radius+n.radius))/1.5;n.vx=Math.cos(V)*Le,n.vy=Math.sin(V)*Le}}}function sa(n){var i=oe.alpha();oe.stop(),ku(),$t.nodes=we,$t.links=la(),Pu(),oe.alpha(Math.max(i,n)),Dt=ou(we,Ke,Ie),br(),Un(),le()}function Vs(){if(Tt.length!==0){var n=Tt;if(Tt=[],Ge===null){for(var i=0;i<n.length;i++)n[i].resolve();return}for(var m=ia(),g=0,x=0;x<n.length;x++){var S=n[x],P=S.ids,O={nodes:[],whenSeen:S.whenSeen,pending:S.whenSeen,resolve:S.resolve};if(Mt.push(O),S.whenSeen){yr.push({request:S,wait:O});continue}for(var G=0;G<P.length;G++){var Y=P[G],ee=Ve.get(Y);if(!(!ee||Ge.has(Y))){var W=!!S.pop;js(ee,aa(S.from,Y),W,!!S.centre,m),Ge.add(Y),Ar.add(Y),Dr.add(Y);var V=nt.get(Y);V.revealMs=Math.max(0,F(S.fade,ua)),V.revealPop=W,V.highlight=0,V.reveal=V.revealMs>0?0:1,V.reveal<1&&(xr=!0),O.nodes.push(V),g++}}}!Kt&&yr.length>0&&ca(),g!==0&&sa(.3)}}function la(){return _t.size===0?Ke:Ke.filter(function(n){return!_t.has(n.source)&&!_t.has(n.target)})}function ca(){var n=yr.shift(),i=new Map,m=[];function g(Kn){var xt={};for(var Da in Kn)xt[Da]=Kn[Da];return delete xt.index,xt.vx=0,xt.vy=0,xt.fx=null,xt.fy=null,i.set(Kn.id,xt),m.push(xt),xt}for(var x=[],S=0;S<be.length;S++){var P=be[S];if(Ft(P)){var O=g(P);O.fx=P.x,O.fy=P.y,x.push([P,P.x,P.y])}}for(var G=[],Y=n.request,ee=0;ee<Y.ids.length;ee++){var W=Y.ids[ee];!Ve.has(W)||Ge.has(W)||i.has(W)||(g(Ve.get(W)),G.push(W))}for(var V=new Map,Se=0;Se<me.links.length;Se++){var ye=me.links[Se],Ae=ye.source.id,Me=ye.target.id;!i.has(Ae)||!i.has(Me)||(V.has(Ae)||V.set(Ae,[]),V.has(Me)||V.set(Me,[]),V.get(Ae).push(Me),V.get(Me).push(Ae))}for(var Le=ia(),He=Rt(),gn=new Set(x.map(function(Kn){return Kn[0].id})),Dn=0;Dn<G.length;Dn++){for(var Je=i.get(G[Dn]),wr=aa(Y.from,Je.id),ze=gn.has(wr)?i.get(wr):null,_n=V.get(Je.id)||[],Qt=0;Qt<_n.length&&!ze;Qt++)gn.has(_n[Qt])&&(ze=i.get(_n[Qt]));var it;if(ze){it=Le&&Math.hypot(ze.x-Le[0],ze.y-Le[1])>=1?Math.atan2(ze.y-Le[1],ze.x-Le[0]):Math.random()*2*Math.PI,it+=(Math.random()-.5)*(Math.PI/1.5);var Zt=ze.radius+Je.radius+4;Je.x=ze.x+Math.cos(it)*Zt,Je.y=ze.y+Math.sin(it)*Zt}else{it=Math.random()*2*Math.PI;var Yn=isFinite(He.minX)?Math.hypot(He.maxX-He.minX,He.maxY-He.minY)/2+Math.max(Ot,30):Math.random()*10;Je.x=(Le?Le[0]:0)+Math.cos(it)*Yn,Je.y=(Le?Le[1]:0)+Math.sin(it)*Yn}gn.add(Je.id)}for(var jn=[],Vn=0;Vn<me.links.length;Vn++){var $n=me.links[Vn],va=i.get($n.source.id),ga=i.get($n.target.id);va&&ga&&jn.push({source:va,target:ga})}var Mo=zo(v,{nodes:m,links:jn,linkKeys:me.linkKeys},Fu);Mo.stop(),Mo.alpha(1),Kt={sim:Mo,copyById:i,fresh:G,shown:x,job:n}}function $s(){if(Kt){var n=Kt.sim,i=performance.now()+_;do n.tick();while(n.alpha()>=D&&performance.now()<i);n.alpha()<D&&Ks()}}function Ks(){var n=Kt;Kt=null;for(var i=0,m=0,g=0;g<n.shown.length;g++)i+=n.shown[g][0].x-n.shown[g][1],m+=n.shown[g][0].y-n.shown[g][2];n.shown.length>0&&(i/=n.shown.length,m/=n.shown.length);for(var x=n.job.request,S=n.job.wait,P=0,O=0;O<n.fresh.length;O++){var G=n.fresh[O];if(!Ge.has(G)){var Y=Ve.get(G),ee=n.copyById.get(G);Y.x=ee.x+i,Y.y=ee.y+m,Y.vx=0,Y.vy=0,Ge.add(G);var W=nt.get(G);W.revealMs=Math.max(0,F(x.fade,ua)),W.revealPop=!!x.pop,W.highlight=0,W.reveal=0,_t.add(W),S.nodes.push(W),P++}}S.pending=!1,P>0&&(ie==="scroll"?!Ee&&!ke&&(Ee=Nn()):qe||(qe=Nn()),sa(b)),yr.length>0&&ca(),le()}function qs(){var n=!1;_t.forEach(function(i){var m=i.screen,g=i.sim.radius*m.scale;m.x+g<0||m.y+g<0||m.x-g>Z||m.y-g>J||(_t.delete(i),i.reveal=i.revealMs>0?0:1,i.reveal<1&&(xr=!0),n=!0)}),n&&($t.links=la(),ot=!0)}function Qs(){for(var n=[],i=0;i<Mt.length;i++){var m=Mt[i],g=!m.pending&&m.nodes.every(function(x){return x.reveal>=1||_t.has(x)});g?m.resolve():n.push(m)}Mt=n}function Zs(n){if(!xr)return!1;for(var i=!1,m=0;m<we.length;m++){var g=we[m];g.reveal>=1||_t.has(g)||(g.reveal=tn(g.reveal,1,n/g.revealMs),g.reveal<1&&(i=!0))}return xr=i,!0}var bt=null;function fa(){bt&&bt!==gt&&bt!==fe&&(bt.fx=null,bt.fy=null),bt=null}function Js(n){Hn=!1;var i=Wn!==null&&dt(Wn)?Ve.get(Wn):null;if(!i||!Ft(i)||!Pe||j||!(So>0)||i===gt||i===fe){fa();return}bt!==i&&fa(),bt=i;var m=Pe[0],g=Pe[1];Ze&&(m=Z/2+Ze[0]*Math.tanh((m-Z/2)/Ze[0]),g=J/2+Ze[1]*Math.tanh((g-J/2)/Ze[1]));var x=pt(m,g),S=x[0]-i.x,P=x[1]-i.y,O=Math.hypot(S,P);if(isFinite(O)&&O>=.5){var G=O*Gr(.04,n),Y=So*n/1e3/Math.max(U.k,1e-9),ee=Math.min(O,G,Y);i.x+=S/O*ee,i.y+=P/O*ee,Hn=!0}if(Ze){var W=yn(H,i.x*U.k+U.x,i.y*U.k+U.y),V=z(W.x,Z/2-Ze[0],Z/2+Ze[0]),Se=z(W.y,J/2-Ze[1],J/2+Ze[1]);if(V!==W.x||Se!==W.y){var ye=pt(V,Se);isFinite(ye[0])&&isFinite(ye[1])&&(i.x=ye[0],i.y=ye[1],Hn=!0)}}if(i.fx=i.x,i.fy=i.y,!!Hn){zt=!0,le();for(var Ae=0;Ae<Ke.length;Ae++)if(Ke[Ae].source.sim===i||Ke[Ae].target.sim===i){dn(.05);break}}}function el(){if(Gn.length!==0){var n=Gn;Gn=[];for(var i=0;i<n.length;i++)try{X.onHover(n[i])}catch(m){console.error("[Graph] Director error:",m)}}}var wo={nodes:function(){return me.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return me.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return Ve.has(n)&&dt(n)},reveal:function(n,i,m){var g={ids:[].concat(n||[]),from:i,fade:m&&m.fade,pop:!!(m&&m.pop),centre:!!(m&&m.centre),whenSeen:!!(m&&m.whenSeen),resolve:null},x=new Promise(function(S){g.resolve=S});return Tt.push(g),le(),x},follow:function(n,i,m){Wn=n??null,So=F(i,120),Ze=L(m),le()},lensOutside:function(n){n?We={box:L(n.box),pull:z(F(n.pull,ro),0,.9)}:We=null,na(),le()},magnify:function(n,i){var m=n==null?to:z(F(n,to),1,16),g=Math.max(0,F(i,yu));rt={from:Oe,to:m,t:0,ms:g},le()},lensMode:function(){return ie},unfocus:function(){vr=!1,vt=!1,Te=null,Qe(null),he=[0,0],ie==="scroll"&&(ke={at:Pn,release:!0}),le()},focus:function(n){if(n==null){wo.unfocus();return}var i=nt.get(n);if(!(!i||!dt(n))){if(vr=!1,vt=!0,Qe(n),_o(),he=[0,0],ie==="scroll"){var m=i.sim;ke={at:function(){return[m.x,m.y]},hold:!0}}else re.style.cursor=Vt(Pe?pn(Pe):null);le()}},setStableFit:function(n){Uu=!!n,le()},pinLabel:function(n,i){var m=nt.get(n);m&&(m.labelPin=i===!1?0:typeof i=="number"?z(i,0,1):1,le())},positions:function(){for(var n={},i=0;i<be.length;i++)Ft(be[i])&&(n[be[i].id]=[be[i].x,be[i].y]);return n},hovered:function(){return Ie},allowZoom:function(n){or=$r&&!!n,or||(ae=null)}};function da(){var n=Ve.get(ve);!n||!dt(ve)||(wt=1,Re=null,wo.focus(ve),ie==="focus"&&(Te=n),le())}ls&&da();var Lt=null,zn=!1,Er=!1,Ar=new Set;function ma(){return!Er&&oe.alpha()<D&&(Er=!0),Er}function tl(){if(ma()){if(Ar.size>0&&oe.alpha()<D&&(Ar.clear(),zn=!0),!mr||!(U.k>0)){Lt&&(Lt=null,oe.freeze(null));return}var n=Nn();if(!(Lt&&!zn&&Math.abs(n[0]-Lt.x)*U.k<f*Z&&Math.abs(n[1]-Lt.y)*U.k<f*J&&Math.abs(U.k/Lt.k-1)<f)){zn=!1;for(var i=o*Z/2/U.k,m=o*J/2/U.k,g=new Set,x=0;x<be.length;x++){var S=be[x];S===fe||S.id===Wn||Dt.has(S.id)||Ar.has(S.id)||(Math.abs(S.x-n[0])>i||Math.abs(S.y-n[1])>m)&&g.add(S.id)}Lt={x:n[0],y:n[1],k:U.k},oe.freeze(g)}}}var Xn=!1,Ro=!1,Bt=performance.now(),Cr=!0;function qt(){!Ro||Xn||(Ro=!1,Bt=performance.now()-p,requestAnimationFrame(To))}function le(){ot=!0,qt()}function ha(){bu(),sr.forEach(uo),le()}document.addEventListener("themechange",ha);var Sr=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){Cr=n[n.length-1].isIntersecting,Cr&&qt()}):null;Sr&&Sr.observe(re);function nl(){try{return $e.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),pa(),M(B,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function To(n){if(!Xn){var i=z((n||performance.now())-Bt,0,50);Bt=n||performance.now(),el();var m=ks(i);if(m&&(ot=!0,zt=!0),Vs(),Zs(i)&&(ot=!0),Js(i),tl(),fe&&j){var g=pt(j.last[0],j.last[1]),x=Math.hypot(g[0]-fe.x,g[1]-fe.y);x>c/Math.max(U.k,1e-9)&&(go=Bt,Fo(),dn(.3)),fe.fx=fe.x=g[0],fe.fy=fe.y=g[1],ut=[g[0],g[1]],oe.focusCentre(ut),ot=!0}var S=!1;Ws();var P=Vu(1,Bt);if(at()||fe){var O=Bt-go,G=Math.min(Ho(O,bs,Ln),Vu(0,Bt)),Y=fe?G:Math.min(Ho(O,Fs,Ln),P);oe.settle(G,Y);var ee=l/Math.max(U.k,1e-9);S=G===0&&Y===0&&!oe.focusOutOfBounds(ee)&&!oe.focusOffRing(ee)}else oe.settle(1,P),P===0&&(S=!0,oe.alpha(0));if(!S&&oe.alpha()>=oe.alphaMin()&&(oe.tick(),Ps(Bt),ot=!0,zt=!0),$s(),ma(),_o(),cr&&(cr=!1,Cs(),ot=!0),(ot||vo)&&Cr&&nl()){ot=!1,Ui(we,U,H,nn),_t.size>0&&qs(),Mt.length>0&&Qs(),vt||(ie==="scroll"?vr&&Qe(Gs()):(Ie!==null||On!==null||Hn&&Rn)&&Pe&&!j&&xo(yo(Pe)));var W=i/Ds,V=Ie!==null?1:0;gr=tn(gr,V,W),vo=Hi(we,Ke,W)||gr!==V,$t.hoveredId=Ie,$t.hoverAmount=Ce(0,1,gr),Eo.x=H.cx,Eo.y=H.cy,$t.labelOpacity=Ce(0,1,ir),Yi($t,oa),$e.render(oa)}if(!Xn){Ys();var Se=Cr&&(ot||vo)||m||Tt.length>0||Kt!==null||Gn.length>0||cr||!S&&oe.alpha()>=oe.alphaMin();Se?requestAnimationFrame(To):Ro=!0}}}if(typeof X.attach=="function")try{X.attach(wo)}catch(n){console.error("[Graph] Director error:",n)}function pa(){Xn=!0,bo(),oe.stop();for(var n=0;n<Mt.length;n++)Mt[n].resolve();for(var i=0;i<Tt.length;i++)Tt[i].resolve();Mt=[],Tt=[],re.removeEventListener("pointerdown",qu),re.removeEventListener("pointermove",Qu),re.removeEventListener("pointerup",Fr),re.removeEventListener("pointercancel",Fr),re.removeEventListener("pointerleave",ea),re.removeEventListener("wheel",Ju),window.removeEventListener("pointermove",ta),document.documentElement.removeEventListener("mouseleave",ra),document.removeEventListener("themechange",ha),Sr&&Sr.disconnect(),$e.destroy()}return To(),pa}var Fe=[],Ne=[],Ye=0,st=0;function Cn(){for(var B=0;B<Fe.length;B++)Fe[B]();Fe=[]}function xe(){st++;for(var B=0;B<Ne.length;B++)Ne[B]();Ne=[]}var Ct=[],Sn=[],er=null,tr=null,nr=null;function rs(B,te){for(var $=B.composedPath?B.composedPath():[B.target],X=0;X<$.length;X++)if($[X].matches&&$[X].matches(te))return!0;return!1}function Xr(){xe();for(var B=0;B<Ct.length;B++){Ct[B].classList.remove("active");var te=Ct[B].closest(".sidebar");te&&(te.style.zIndex="")}}function wn(){for(var B=0;B<Ct.length;B++)if(Ct[B].classList.contains("active"))return!0;return!1}function Yr(){xe();for(var B=st,te=E(),$=0;$<Ct.length;$++){var X=Ct[$];X.classList.add("active");var je=X.closest(".sidebar");je&&(je.style.zIndex="1");var ve=X.querySelector(".global-graph-container");ve&&(function(jr){se(jr,te,void 0).then(function(lt){B!==st?lt():Ne.push(lt)}).catch(function(lt){console.error("[Graph] Global render error:",lt)})})(ve)}}function iu(){wn()?Xr():Yr()}function su(){Cn();var B=++Ye,te=E();_e(te);for(var $=document.querySelectorAll(".graph-container"),X=0;X<$.length;X++)(function(je){se(je,te,B).then(function(ve){B===Ye&&Fe.push(ve)}).catch(function(ve){console.error("[Graph] Local render error:",ve)})})($[X])}function rr(B){var te=B.detail?B.detail.url:E();if(_e(It(te)),su(),Ct=Array.from(document.querySelectorAll(".global-graph-outer")),nr)for(var $=0;$<Sn.length;$++)Sn[$].removeEventListener("click",nr);Sn=Array.from(document.querySelectorAll(".global-graph-icon")),nr=function(){iu()};for(var $=0;$<Sn.length;$++)Sn[$].addEventListener("click",nr);er&&document.removeEventListener("click",er),er=function(X){wn()&&!rs(X,".global-graph-container, .global-graph-icon")&&Xr()},document.addEventListener("click",er),tr&&document.removeEventListener("keydown",tr),tr=function(X){if(X.key==="Escape"){wn()&&Xr();return}X.key==="g"&&(X.ctrlKey||X.metaKey)&&!X.shiftKey&&(X.preventDefault(),iu())},document.addEventListener("keydown",tr),wn()&&Yr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){rr({detail:{url:E()}})}):rr({detail:{url:E()}}),document.addEventListener("prenav",function(){Cn(),xe()}),document.addEventListener("nav",rr),document.addEventListener("render",rr),window.quartzGraph={version:1,recolours:!0,render:function(B,te,$){return se(B,te,void 0,$||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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