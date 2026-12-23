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
var graph_default = ".graph-tags-toggle, .graph > .graph-outer > .global-graph-icon {\n  cursor: pointer;\n  background: none;\n  border: none;\n  color: var(--dark);\n  opacity: 0.5;\n  width: 24px;\n  height: 24px;\n  position: absolute;\n  padding: 0.2rem;\n  margin: 0.3rem;\n  top: 0;\n  right: 0;\n  border-radius: 4px;\n  transition: background-color 0.5s ease;\n}\n.graph-tags-toggle:hover, .graph > .graph-outer > .global-graph-icon:hover {\n  background-color: var(--lightgray);\n}\n\n.graph > h3 {\n  font-size: 1rem;\n  margin: 0;\n}\n.graph > .graph-outer {\n  border-radius: 5px;\n  border: 1px solid var(--lightgray);\n  box-sizing: border-box;\n  height: 250px;\n  margin: 0.5em 0;\n  position: relative;\n  overflow: hidden;\n}\n.graph > .graph-outer .graph-tags-toggle {\n  right: calc(24px + 0.3rem);\n}\n.graph > .global-graph-outer {\n  position: fixed;\n  z-index: 9999;\n  left: 0;\n  top: 0;\n  width: 100vw;\n  height: 100%;\n  backdrop-filter: blur(4px);\n  display: none;\n  overflow: hidden;\n}\n.graph > .global-graph-outer.active {\n  display: inline-block;\n}\n.graph > .global-graph-outer > .global-graph-container {\n  border: 1px solid var(--lightgray);\n  background-color: var(--light);\n  border-radius: 5px;\n  box-sizing: border-box;\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  width: min(80vw, 80vh);\n  height: min(80vw, 80vh);\n  max-width: 100vw;\n  max-height: 100vh;\n}\n@media all and (max-width: 800px) {\n  .graph > .global-graph-outer > .global-graph-container {\n    width: min(90vw, 80vh);\n    height: min(90vw, 80vh);\n  }\n}\n\n.graph-container {\n  width: 100%;\n  height: 100%;\n  position: relative;\n}\n\n.graph-tags-toggle > svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.graph-tags-toggle .graph-tags-toggle-slash {\n  display: none;\n}\n.graph-tags-toggle[aria-pressed=true] .graph-tags-toggle-slash {\n  display: inline;\n}\n\n.graph-lens-spot {\n  position: absolute;\n  border-radius: 50%;\n  pointer-events: none;\n  background: radial-gradient(closest-side, var(--graph-lens-spot, var(--tertiary)), transparent);\n  opacity: 0.25;\n  transform: translate(-50%, -50%);\n  transition: opacity 0.3s ease, transform 0.3s ease;\n  animation: graph-lens-spot-breathe 2.4s ease-in-out infinite;\n}\n.graph-lens-spot.touched {\n  animation: none;\n}\n.graph-lens-spot.active {\n  opacity: 0.4;\n  transform: translate(-50%, -50%) scale(1.15);\n}\n@media (prefers-reduced-motion: reduce) {\n  .graph-lens-spot {\n    animation: none;\n    transition: none;\n  }\n}\n\n@keyframes graph-lens-spot-breathe {\n  0%, 100% {\n    opacity: 0.15;\n    transform: translate(-50%, -50%) scale(0.85);\n  }\n  50% {\n    opacity: 0.35;\n    transform: translate(-50%, -50%) scale(1.1);\n  }\n}";

// src/components/scripts/graph.inline.ts
var graph_inline_default = 'var To=Object.defineProperty;var Bo=(e,t,r)=>t in e?To(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Lt=(e,t,r)=>Bo(e,typeof t!="symbol"?t+"":t,r);var Di=Object.hasOwnProperty;var Ir,J,Nr,Lo,Be,wr,Gr,Ur,cn,kt,it,Or,mn,dn,pn,wo,Wr={},Pt=[],ko=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Nt=Array.isArray;function ge(e,t){for(var r in t)e[r]=t[r];return e}function hn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function fn(e,t,r,o,i){var u={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Nr,__i:-1,__u:0};return i==null&&J.vnode!=null&&J.vnode(u),u}function $e(e){return e.children}function Mt(e,t){this.props=e,this.context=t}function je(e,t){if(t==null)return e.__?je(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?je(e):null}function Mo(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],i=[],u=ge({},t);u.__v=t.__v+1,J.vnode&&J.vnode(u),Vr(e.__P,u,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??je(t),!!(32&t.__u),i),u.__v=t.__v,u.__.__k[u.__i]=u,No(o,u,i),t.__e=t.__=null,u.__e!=r&&Hr(u)}}function Hr(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Hr(e)}function kr(e){(!e.__d&&(e.__d=!0)&&Be.push(e)&&!It.__r++||wr!=J.debounceRendering)&&((wr=J.debounceRendering)||Gr)(It)}function It(){try{for(var e,t=1;Be.length;)Be.length>t&&Be.sort(Ur),e=Be.shift(),t=Be.length,Mo(e)}finally{Be.length=It.__r=0}}function Xr(e,t,r,o,i,u,a,c,n,f,p){var b,s,d,D,_,g,B,E=o&&o.__k||Pt,R=t.length;for(n=Po(r,t,E,n,R),b=0;b<R;b++)(d=r.__k[b])!=null&&(s=d.__i!=-1&&E[d.__i]||Wr,d.__i=b,g=Vr(e,d,s,i,u,a,c,n,f,p),D=d.__e,d.ref&&s.ref!=d.ref&&(s.ref&&Dn(s.ref,null,d),p.push(d.ref,d.__c||D,d)),_==null&&D!=null&&(_=D),(B=!!(4&d.__u))||s.__k===d.__k?(n=zr(d,n,e,B),B&&s.__e&&(s.__e=null)):typeof d.type=="function"&&g!==void 0?n=g:D&&(n=D.nextSibling),d.__u&=-7);return r.__e=_,n}function Po(e,t,r,o,i){var u,a,c,n,f,p=r.length,b=p,s=0;for(e.__k=new Array(i),u=0;u<i;u++)(a=t[u])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[u]=fn(null,a,null,null,null):Nt(a)?a=e.__k[u]=fn($e,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[u]=fn(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[u]=a,n=u+s,a.__=e,a.__b=e.__b+1,c=null,(f=a.__i=Io(a,r,n,b))!=-1&&(b--,(c=r[f])&&(c.__u|=2)),c==null||c.__v==null?(f==-1&&(i>p?s--:i<p&&s++),typeof a.type!="function"&&(a.__u|=4)):f!=n&&(f==n-1?s--:f==n+1?s++:(f>n?s--:s++,a.__u|=4))):e.__k[u]=null;if(b)for(u=0;u<p;u++)(c=r[u])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=je(c)),Yr(c,c));return o}function zr(e,t,r,o){var i,u;if(typeof e.type=="function"){for(i=e.__k,u=0;i&&u<i.length;u++)i[u]&&(i[u].__=e,t=zr(i[u],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=je(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Io(e,t,r,o){var i,u,a,c=e.key,n=e.type,f=t[r],p=f!=null&&(2&f.__u)==0;if(f===null&&c==null||p&&c==f.key&&n==f.type)return r;if(o>(p?1:0)){for(i=r-1,u=r+1;i>=0||u<t.length;)if((f=t[a=i>=0?i--:u++])!=null&&(2&f.__u)==0&&c==f.key&&n==f.type)return a}return-1}function Mr(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||ko.test(t)?r:r+"px"}function wt(e,t,r,o,i){var u,a;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Mr(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Mr(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")u=t!=(t=t.replace(Or,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+u]=r,r?o?r[it]=o[it]:(r[it]=mn,e.addEventListener(t,u?pn:dn,u)):e.removeEventListener(t,u?pn:dn,u);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Pr(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[kt]==null)t[kt]=mn++;else if(t[kt]<r[it])return;return r(J.event?J.event(t):t)}}}function Vr(e,t,r,o,i,u,a,c,n,f){var p,b,s,d,D,_,g,B,E,R,F,h,y,v,S,U,k=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),u=[c=t.__e=r.__e]),(p=J.__b)&&p(t);e:if(typeof k=="function"){b=a.length;try{if(E=t.props,R=k.prototype&&k.prototype.render,F=(p=k.contextType)&&o[p.__c],h=p?F?F.props.value:p.__:o,r.__c?B=(s=t.__c=r.__c).__=s.__E:(R?t.__c=s=new k(E,h):(t.__c=s=new Mt(E,h),s.constructor=k,s.render=Uo),F&&F.sub(s),s.state||(s.state={}),s.__n=o,d=s.__d=!0,s.__h=[],s._sb=[]),R&&s.__s==null&&(s.__s=s.state),R&&k.getDerivedStateFromProps!=null&&(s.__s==s.state&&(s.__s=ge({},s.__s)),ge(s.__s,k.getDerivedStateFromProps(E,s.__s))),D=s.props,_=s.state,s.__v=t,d)R&&k.getDerivedStateFromProps==null&&s.componentWillMount!=null&&s.componentWillMount(),R&&s.componentDidMount!=null&&s.__h.push(s.componentDidMount);else{if(R&&k.getDerivedStateFromProps==null&&E!==D&&s.componentWillReceiveProps!=null&&s.componentWillReceiveProps(E,h),t.__v==r.__v||!s.__e&&s.shouldComponentUpdate!=null&&s.shouldComponentUpdate(E,s.__s,h)===!1){t.__v!=r.__v&&(s.props=E,s.state=s.__s,s.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(C){C&&(C.__=t)}),Pt.push.apply(s.__h,s._sb),s._sb=[],s.__h.length&&a.push(s);break e}s.componentWillUpdate!=null&&s.componentWillUpdate(E,s.__s,h),R&&s.componentDidUpdate!=null&&s.__h.push(function(){s.componentDidUpdate(D,_,g)})}if(s.context=h,s.props=E,s.__P=e,s.__e=!1,y=J.__r,v=0,R)s.state=s.__s,s.__d=!1,y&&y(t),p=s.render(s.props,s.state,s.context),Pt.push.apply(s.__h,s._sb),s._sb=[];else do s.__d=!1,y&&y(t),p=s.render(s.props,s.state,s.context),s.state=s.__s;while(s.__d&&++v<25);s.state=s.__s,s.getChildContext!=null&&(o=ge(ge({},o),s.getChildContext())),R&&!d&&s.getSnapshotBeforeUpdate!=null&&(g=s.getSnapshotBeforeUpdate(D,_)),S=p!=null&&p.type===$e&&p.key==null?$r(p.props.children):p,c=Xr(e,Nt(S)?S:[S],t,r,o,i,u,a,c,n,f),s.base=t.__e,t.__u&=-161,s.__h.length&&a.push(s),B&&(s.__E=s.__=null)}catch(C){if(a.length=b,t.__v=null,n||u!=null){if(C.then){for(t.__u|=n?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;u!=null&&(u[u.indexOf(c)]=null),t.__e=c}else if(u!=null)for(U=u.length;U--;)hn(u[U])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),C.then||jr(t),J.__e(C,t,r)}}else u==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=Go(r.__e,t,r,o,i,u,a,n,f);return(p=J.diffed)&&p(t),128&t.__u?void 0:c}function jr(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(jr))}function No(e,t,r){for(var o=0;o<r.length;o++)Dn(r[o],r[++o],r[++o]);J.__c&&J.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(u){u.call(i)})}catch(u){J.__e(u,i.__v)}})}function $r(e){return typeof e!="object"||e==null||e.__b>0?e:Nt(e)?e.map($r):e.constructor!==void 0?null:ge({},e)}function Go(e,t,r,o,i,u,a,c,n){var f,p,b,s,d,D,_,g=r.props||Wr,B=t.props,E=t.type;if(E=="svg"?i="http://www.w3.org/2000/svg":E=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),u!=null){for(f=0;f<u.length;f++)if((d=u[f])&&"setAttribute"in d==!!E&&(E?d.localName==E:d.nodeType==3)){e=d,u[f]=null;break}}if(e==null){if(E==null)return document.createTextNode(B);e=document.createElementNS(i,E,B.is&&B),c&&(J.__m&&J.__m(t,u),c=!1),u=null}if(E==null)g===B||c&&e.data==B||(e.data=B);else{if(u=E=="textarea"&&B.defaultValue!=null?null:u&&Ir.call(e.childNodes),!c&&u!=null)for(g={},f=0;f<e.attributes.length;f++)g[(d=e.attributes[f]).name]=d.value;for(f in g)d=g[f],f=="dangerouslySetInnerHTML"?b=d:f=="children"||f in B||f=="value"&&"defaultValue"in B||f=="checked"&&"defaultChecked"in B||wt(e,f,null,d,i);for(f in B)d=B[f],f=="children"?s=d:f=="dangerouslySetInnerHTML"?p=d:f=="value"?D=d:f=="checked"?_=d:c&&typeof d!="function"||g[f]===d||wt(e,f,d,g[f],i);if(p)c||b&&(p.__html==b.__html||p.__html==e.innerHTML)||(e.innerHTML=p.__html),t.__k=[];else if(b&&(e.innerHTML=""),Xr(t.type=="template"?e.content:e,Nt(s)?s:[s],t,r,o,E=="foreignObject"?"http://www.w3.org/1999/xhtml":i,u,a,u?u[0]:r.__k&&je(r,0),c,n),u!=null)for(f=u.length;f--;)hn(u[f]);c&&E!="textarea"||(f="value",E=="progress"&&D==null?e.removeAttribute("value"):D!=null&&(D!==e[f]||E=="progress"&&!D||E=="option"&&D!=g[f])&&wt(e,f,D,g[f],i),f="checked",_!=null&&_!=e[f]&&wt(e,f,_,g[f],i))}return e}function Dn(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(i){J.__e(i,r)}}function Yr(e,t,r){var o,i;if(J.unmount&&J.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Dn(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(u){J.__e(u,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(i=0;i<o.length;i++)o[i]&&Yr(o[i],t,r||typeof e.type!="function");r||hn(e.__e),e.__c=e.__=e.__e=void 0}function Uo(e,t,r){return this.constructor(e,r)}Ir=Pt.slice,J={__e:function(e,t,r,o){for(var i,u,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((u=i.constructor)&&u.getDerivedStateFromError!=null&&(i.setState(u.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,o||{}),a=i.__d),a)return i.__E=i}catch(c){e=c}throw e}},Nr=0,Lo=function(e){return e!=null&&e.constructor===void 0},Mt.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ge({},this.state),typeof e=="function"&&(e=e(ge({},r),this.props)),e&&ge(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),kr(this))},Mt.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),kr(this))},Mt.prototype.render=$e,Be=[],Gr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Ur=function(e,t){return e.__v.__b-t.__v.__b},It.__r=0,cn=Math.random().toString(8),kt="__d"+cn,it="__a"+cn,Or=/(PointerCapture)$|Capture$/i,mn=0,dn=Pr(!1),pn=Pr(!0),wo=0;function Le(e){let t=Xo(Ho(e,"index"),!0);return t.length===0?"/":t}function qr(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Fn(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function _n(e,t){let r=t??Fn(),o=e.startsWith("/")?e:"/"+e;return r+o}function Wo(e,t){return e===t||e.endsWith("/"+t)}function Ho(e,t){return Wo(e,t)&&(e=e.slice(0,-t.length)),e}function Xo(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Kr(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Jr(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let i=o[1]??"";return i.length===3&&(i=i.replace(/./g,"$&$&")),[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}return t}function Gt(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Ne(e,t,r,o,i){e[t]=r[0]+(o[0]-r[0])*i,e[t+1]=r[1]+(o[1]-r[1])*i,e[t+2]=r[2]+(o[2]-r[2])*i}function X(e,t,r){return Math.min(r,Math.max(t,e))}function ne(e,t,r){return e+(t-e)*r}function De(e,t,r){let o=X((r-e)/(t-e),0,1);return o*o*(3-2*o)}function zo(e,t,r){let o=e.map((p,b)=>b).sort((p,b)=>(t[b]??0)-(t[p]??0)),i=new Array(e.length).fill(0),u=new Array(e.length).fill(0),a=0,c=0,n=0,f=0;for(let p of o){let b=e[p]??0,s=t[p]??0;a>0&&a+b>r&&(c+=n,a=0,n=0),i[p]=a,u[p]=c,a+=b,n=Math.max(n,s),f=Math.max(f,a)}return{x:i,y:u,width:f,height:c+n}}var Ut=4;function Zr(e,t,r,o,i,u=2){let a=document.createElement("canvas"),c=a.getContext("2d");if(!c)throw new Error("2D canvas unavailable for graph labels");let n=Math.min(4,Math.max(1,u)*Math.max(o,1));for(;;){let f=t*n;c.font=`${f}px ${r}`;let p=c.measureText("Mg"),b=p.fontBoundingBoxAscent||f*.8,s=p.fontBoundingBoxDescent||f*.25,d=Math.ceil(b+s),D=e.map(B=>Math.ceil(c.measureText(B).width)),_=zo(D.map(B=>B+2*Ut),D.map(()=>d+2*Ut),i);if((_.width>i||_.height>i)&&n>.25){n*=.75;continue}a.width=X(_.width,1,i),a.height=X(_.height,1,i),c.font=`${f}px ${r}`,c.fillStyle="#fff",c.textBaseline="alphabetic";let g=e.map((B,E)=>{let R=(_.x[E]??0)+Ut,F=(_.y[E]??0)+Ut,h=D[E]??0;return c.fillText(B,R,F+b),{u0:R/a.width,v0:F/a.height,u1:(R+h)/a.width,v1:(F+d)/a.height,w:h/n,h:d/n}});return{canvas:a,rects:g}}}var Ot={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:44,lensSpot:32,hoverLinkSlack:14,hoverShift:1,hoverFade:250},Qr={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function vn(e){return(Math.pow(.01,1-X(e,0,1))-.01)/(1-.01)}function eu(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function tu(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function nu(e,t){return X(Math.log2(e)+1-t,0,1)}function ou(e){let{data:t,externalLinks:r,slug:o,depth:i,removeTags:u,nodeSize:a}=e,c=e.hideTags===!0,n=e.showTags&&!c,f=h=>c&&h!==o&&h.startsWith("tags/"),p=[],b=new Set,s=new Set,d=new Set([...t.keys()].filter(h=>!f(h)));function D(h,y){let v=h+`\n`+y;h===y||b.has(v)||(b.add(v),p.push({source:h,target:y}))}t.forEach((h,y)=>{if(d.has(y)){for(let v of h.links??[]){let S=Le(v);d.has(S)&&D(y,S)}if(n)for(let v of h.tags??[]){if(u.includes(v))continue;let S=Le("tags/"+v);s.add(S),D(y,S)}}});let _=new Map;for(let h in r){let y=Le(h);if(d.has(y))for(let v of r[h]??[])!v||typeof v.url!="string"||(_.has(v.url)||_.set(v.url,v.text||v.url),D(y,v.url))}let g=new Map;for(let h of p)g.set(h.source,(g.get(h.source)??0)+1),g.set(h.target,(g.get(h.target)??0)+1);let B=new Set;if(i>=0){let h=[o],y=new Set([o]);for(let v=0;v<=i&&h.length>0;v++){let S=[];for(let U of h){B.add(U);for(let k of p)k.source===U&&!y.has(k.target)&&(y.add(k.target),S.push(k.target)),k.target===U&&!y.has(k.source)&&(y.add(k.source),S.push(k.source))}h=S}}else d.forEach(h=>B.add(h)),s.forEach(h=>B.add(h)),_.forEach((h,y)=>B.add(y));let E=[],R=new Map;B.forEach(h=>{let y=_.has(h),v=!y&&h.startsWith("tags/"),S=y?_.get(h)??h:v?"#"+h.substring(5):t.get(h)?.title||h,U={id:h,text:S,external:y,tag:v,radius:tu(g.get(h)??0,a)};E.push(U),R.set(h,U)});let F=[];for(let h of p){let y=R.get(h.source),v=R.get(h.target);y&&v&&F.push({source:y,target:v})}return{nodes:E,links:F,linkKeys:b}}function iu(e,t,r,o){return e*(1-t*Math.max(r,o))}function Vo(e,t){if(t.size===0)return[e];let r=[],o=[];for(let i of e)(t.has(i.id)?r:o).push(i);return[r,o].filter(i=>i.length>0)}function ru(e,t,r){let o=e.map(u=>t.size===0||t.has(u.source.id)===t.has(u.target.id)),i=new Map;return e.forEach((u,a)=>{o[a]&&(i.set(u.source.id,(i.get(u.source.id)??0)+1),i.set(u.target.id,(i.get(u.target.id)??0)+1))}),e.map((u,a)=>o[a]?r/Math.min(i.get(u.source.id)??1,i.get(u.target.id)??1):0)}function uu(e){let t=[],r=null,o=Math.random,i=[];function u(){i=(r??[t]).map(c=>{let n=e();return n.initialize?.(c,o),n})}let a=(c=>{for(let n of i)n(c)});return a.initialize=(c,n)=>{t=c,n&&(o=n),u()},a.setGroups=c=>{r=c,u()},a}function jo(e){let t=[],r=new Set,o=null,i=(u=>{let a=e*u;for(let c of t){let n=o!==null&&r.has(c.id)?o:null;c.vx=(c.vx??0)+((n?n[0]:0)-(c.x??0))*a,c.vy=(c.vy??0)+((n?n[1]:0)-(c.y??0))*a}});return i.initialize=u=>{t=u},i.setFocus=(u,a)=>{r=u,o=u.size>0&&a&&Number.isFinite(a[0])&&Number.isFinite(a[1])?a:null},i}function bn(e,t,r){return e>t?r>0?1-De(t,t+r,e):0:1}function $o(){let e=[],t=new Set,r=1,o=1,i=(u=>{if(!(r===1&&o===1))for(let a of e){let c=t.has(a.id)?r:o;a.vx=(a.vx??0)*c,a.vy=(a.vy??0)*c}});return i.initialize=u=>{e=u},i.setFactors=(u,a,c)=>{t=u,r=X(a,0,1),o=X(c,0,1)},i}function Yo(e=.25){let t=[],r=new Set,o=null,i=[0,0],u=c=>{if(i[0]=0,i[1]=0,!o||c.fx!=null||!r.has(c.id))return i;let n=c.x??0,f=c.y??0;return i[0]=X(n,o[0],o[2])-n,i[1]=X(f,o[1],o[3])-f,i},a=(c=>{if(o)for(let n of t){let[f,p]=u(n);f!==0&&(n.vx=(n.vx??0)+f*e),p!==0&&(n.vy=(n.vy??0)+p*e)}});return a.initialize=c=>{t=c},a.setBounds=(c,n)=>{r=c,o=c.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},a.outside=(c=0)=>{if(!o)return!1;for(let n of t){let[f,p]=u(n);if(Math.abs(f)>c||Math.abs(p)>c)return!0}return!1},a}function au(e,t,r,o){if(!(t>0)||!(e>=1)||!Number.isFinite(r+o))return[];let i=Math.max(r,0),u=Math.max(o,i);if(!(u>0))return[];let a=e*t/(2*Math.PI);if(a<=u||e<4)return[X(a,i,u)];let c=2*Math.PI/(e+e%2),n=u,f=2*u*Math.sin(Math.PI/e);for(let p=0;p<32;p++){let b=i+(u-i)*p/32,s=2*b*Math.sin(c),d=Math.hypot(u-b*Math.cos(c),b*Math.sin(c)),D=Math.min(s,d);D>f&&(f=D,n=b)}return n<u?[u,n]:[u]}function lu(e,t,r){let o=new Map,i=t.length;if(i===0)return o;let u=e.x??0,a=e.y??0,c=t.map(s=>({id:s.id,theta:Math.atan2((s.y??0)-a,(s.x??0)-u)})).sort((s,d)=>s.theta-d.theta),n=2*Math.PI/(r>1?i+i%2:i),f=0,p=0;c.forEach((s,d)=>{f+=Math.cos(s.theta-d*n),p+=Math.sin(s.theta-d*n)});let b=Math.hypot(f,p)>1e-9?Math.atan2(p,f):0;return c.forEach((s,d)=>{o.set(s.id,{angle:b+d*n,ring:r>1?d%2:0})}),o}function qo(e=.1){let t=[],r=null,o=null,i=[],u=[0,0],a=n=>{u[0]=0,u[1]=0;let f=r&&o&&n.fx==null?o.get(n.id):void 0;if(!f||!r)return u;let p=i[f.ring]??i[0]??0;return u[0]=(r.x??0)+Math.cos(f.angle)*p-(n.x??0),u[1]=(r.y??0)+Math.sin(f.angle)*p-(n.y??0),u},c=(n=>{if(!(!r||!o))for(let f of t){let[p,b]=a(f);p!==0&&(f.vx=(f.vx??0)+p*e),b!==0&&(f.vy=(f.vy??0)+b*e)}});return c.initialize=n=>{t=n},c.setRing=(n,f,p)=>{let b=n&&f&&f.size>0&&p.length>0&&p.every(s=>Number.isFinite(s)&&s>=0);r=b?n:null,o=b?f:null,i=b?p:[]},c.outside=(n=0)=>{if(!r||!o)return!1;for(let f of t){let[p,b]=a(f);if(Math.hypot(p,b)>n)return!0}return!1},c}function su(e,t,r){let o=ru(t.links,new Set,r.linkStrength),i=e.forceLink(t.links).distance(r.linkDistance).strength((_,g)=>o[g]),u=uu(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),a=jo(r.centreStrength),c=new Set,n=uu(()=>e.forceCollide(_=>Math.max(60,_.radius)).strength(.5)),f=$o(),p=qo(),b=Yo(),s=null,d=new Set,D=e.forceSimulation(t.nodes).force("charge",u).force("centre",a).force("link",i).force("collide",n).force("settle",f).force("ring",p).force("bounds",b);return D.isolate=(_,g=!0)=>{c=_,a.setFocus(c,null),f.setFactors(c,1,1),b.setBounds(c,s);let B=g?_:new Set;if(B.size===d.size&&[...B].every(R=>d.has(R)))return;d=B;let E=Vo(t.nodes,d);u.setGroups(E),n.setGroups(E),o=ru(t.links,d,r.linkStrength),i.strength((R,F)=>o[F])},D.focusCentre=_=>{a.setFocus(c,_)},D.settle=(_,g)=>{f.setFactors(c,_,g)},D.focusBounds=_=>{s=_,b.setBounds(c,s)},D.focusOutOfBounds=(_=0)=>b.outside(_),D.focusRing=(_,g,B)=>{p.setRing(_,g,B)},D.focusOffRing=(_=0)=>p.outside(_),D}function gn(e){return Math.min(e.margin,e.width/2,e.height/2)}function cu(e,t,r){let o=gn(e);return[X(t,o,e.width-o),X(r,o,e.height-o)]}function fu(e,t,r){let o=gn(e),i=1/0;return t>1e-9?i=Math.min(i,(e.width-o-e.cx)/t):t<-1e-9&&(i=Math.min(i,(e.cx-o)/-t)),r>1e-9?i=Math.min(i,(e.height-o-e.cy)/r):r<-1e-9&&(i=Math.min(i,(e.cy-o)/-r)),Math.max(i,1e-6)}function du(e,t){return Math.max(e==="focus"?.05:1,t)}function pu(e){return du(e.mode,e.magnification)}var En={m:1,a:0};function mu(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(En.m=du(e.mode,t.magnification),En.a=Math.min(1,t.amount),En)}function at(e,t){return e*t/((e-1)*t+1)}function xn(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function lt(e,t,r,o={x:0,y:0,scale:1}){let i=pu(e),u=mu(e),a=t-e.cx,c=r-e.cy,n=Math.hypot(a,c);if(n<1e-9){let D=_=>_<1?1/_:_;return o.x=e.cx,o.y=e.cy,o.scale=u?ne(D(i),D(u.m),u.a):D(i),o}let f=a/n,p=c/n,b=fu(e,f,p),s=n/b,d;if(e.mode==="focus"){if(s=Math.min(s,1),d=at(i,s),o.scale=xn(i,s,d),u){let D=at(u.m,s);d=ne(d,D,u.a),o.scale=ne(o.scale,xn(u.m,s,D),u.a)}}else d=at(i,s),o.scale=xn(i,s,d);return o.x=e.cx+f*d*b,o.y=e.cy+p*d*b,o}function Wt(e,t,r){let o=pu(e),i=t-e.cx,u=r-e.cy,a=Math.hypot(i,u);if(a<1e-9)return[e.cx,e.cy];let c=i/a,n=u/a,f=fu(e,c,n),p,b=mu(e);if(b){let s=Math.min(a/f,1),d=0,D=1;for(let _=0;_<40;_++){let g=(d+D)/2;ne(at(o,g),at(b.m,g),b.a)<s?d=g:D=g}p=(d+D)/2}else if(e.mode==="focus"){let s=Math.min(a/f,1);p=s/(o-(o-1)*s)}else{let s=o>1?o/(o-1)*.999999999:1/0,d=Math.min(a/f,s);p=d/(o-(o-1)*d)}return[e.cx+c*p*f,e.cy+n*p*f]}function yn(e,t){return!(e>1+1e-9)||!(t>0)?1:X((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function hu(e,t){let r=gn(e),o=X(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function Du(e,t){return t>0?De(2/3*t,t,e):1}function Ht(e,t,r,o,i,u){let a=Math.max(r-e,0,e-i),c=Math.max(o-t,0,t-u);return Math.hypot(a,c)}function Fu(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Ko=.7;function _u(e,t){return t>0?1-De(Ko*t,t,e):1}function vu(e){return Math.min(16,.25*e)}var Ye=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var bu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Ye}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Eu=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,xu=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function gu(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${yu}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n  // A wall is a thin, darker film between two cells.\n  col *= 1.0 - 0.25 * film * fill;\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var ye=2048,yu=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${ye}, i / ${ye}), 0);\n}`,Au=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Ye}\n${yu}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Cu=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Su=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Ye}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Ru=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Tu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Ye}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Bu=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Lu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${Ye}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,wu=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,ku=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Ye}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Mu=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var we=class{constructor(t,r=64){Lt(this,"stride",t);Lt(this,"data");Lt(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Cn=13,Sn=4,Rn=8,Tn=9,Bn=12,Ln=9,Uu=0,Ou=1,_e=.001,Jo=.8,Zo=5,Qo=10,ei=.15,wn=24,ti=0,Pu=1,Iu=2,ni=3;function An(){return{glow:0,field:new we(Cn),cells:new we(Sn),lines:new we(Rn),arrows:new we(Tn),nodes:new we(Bn)}}function kn(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[An(),An(),An()],labels:new we(Ln)}}function st(e){return Math.sqrt(Math.min(e,2))}var ri={hideScale:0,labelRadius:0};function Wu(e,t,r,o=ri){let i=st(t.k);for(let u of e){let a=u.screen;lt(r,(u.sim.x??0)*t.k+t.x,(u.sim.y??0)*t.k+t.y,a),a.visibility=Du(a.scale,o.hideScale),a.scale*=i,a.labelRange=_u(Math.hypot(a.x-r.cx,a.y-r.cy),o.labelRadius)}}function Mn(e){return e<=1?e:Math.sqrt(e)}function Hu(e,t,r,o,i=new Map){if(i.clear(),!(o>0))return i;for(let u of e){if(u.screen.visibility<=_e)continue;let a=Math.hypot(u.screen.x-t,u.screen.y-r)-ke(u);a>=o||i.set(u.sim.id,1-De(0,o,a))}return i}function Xu(e,t,r){let o=new Set;for(let i of t)i.active=r!==null&&(i.source.sim.id===r||i.target.sim.id===r),i.active&&(o.add(i.source.sim.id),o.add(i.target.sim.id));r!==null&&o.add(r);for(let i of e)i.active=o.has(i.sim.id);return o}function zu(e,t,r){let o=!1,i=u=>{let a=u.active?1:0,c=ct(u.highlight??0,a,r);u.highlight=c,c!==a&&(o=!0)};for(let u of e)i(u);for(let u of t)i(u);return o}function ct(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function qe(e){return e.highlight===void 0?e.active?1:0:De(0,1,e.highlight)}function ui(e,t){let r=1-X(t,0,1);return e?[0,r,1]:[r<1-_e?1:0,r,0]}function ke(e){return e.sim.radius*e.screen.scale}function Pn(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<ke(e)+4}function Vu(e,t,r,o=()=>!0){let i=null,u=1/0;for(let a of e){if(!o(a)||!Pn(a,t,r))continue;let c=Math.hypot(t-a.screen.x,r-a.screen.y);c<u&&(i=a,u=c)}return i}function In(e,t,r,o=null){return o&&Pn(o,t,r)?o:Vu(e,t,r)}function oi(e,t,r,o,i,u){let a=i-r,c=u-o,n=a*a+c*c,f=n>0?X(((e-r)*a+(t-o)*c)/n,0,1):0;return Math.hypot(e-(r+f*a),t-(o+f*c))}function ii(e,t,r){let o=1/0;for(let i of e){if(!i.active)continue;let u=i.source.screen,a=i.target.screen;u.visibility<.5&&a.visibility<.5||(o=Math.min(o,oi(t,r,u.x,u.y,a.x,a.y)))}return o}function ju(e,t,r,o,i,u){return!i||!(u>0)||Pn(i,r,o)||!(ii(t,r,o)<=u)?In(e,r,o,i):Vu(e,r,o,a=>a.active&&a!==i)??i}function $u(e,t=kn()){let{nodes:r,links:o,hoveredId:i,options:u,palette:a}=e,c=X(e.hoverAmount??(i!==null?1:0),0,1),n=F=>t.layers[F.active?Iu:Pu],f=(F,h)=>{let y=ui(F.active,qe(F));for(let v=0;v<ni;v++){let S=y[v];S>_e&&h(t.layers[v],S)}};t.labelColor=a.dark;let p=e.labelClip;t.labelClip=p&&p.radius>0?[p.x,p.y,p.radius]:[0,0,0];for(let F of t.layers)F.field.reset(),F.cells.reset(),F.lines.reset(),F.arrows.reset(),F.nodes.reset();t.labels.reset();let b=Jo*c,s=F=>u.focusOnHover?b*(1-qe(F)):0,d=Gt(a.lightgray,a.light,b),D=Gt(a.gray,a.light,b),_=(F,h,y)=>Ne(F,h,d,a.gray,qe(y)),g=(F,h,y)=>Ne(F,h,D,a.gray,qe(y)),B=()=>{if(t.lineHalfWidth=u.linkThickness/2,u.linkThickness>0)for(let F of o){if(!F.drawLine)continue;let h=Math.min(F.source.screen.visibility,F.target.screen.visibility);if(h<=_e)continue;let y=n(F).lines,v=y.alloc(),S=y.data;S[v]=F.source.screen.x,S[v+1]=F.source.screen.y,S[v+2]=F.target.screen.x,S[v+3]=F.target.screen.y,_(S,v+4,F),S[v+7]=h}};if(u.organic){let F=u.organicStyle==="cells"?"cells":"goo";t.membrane={style:F,blend:Zo*u.organicBlend,edgeWidth:Math.max(u.linkThickness,.5)/2},t.layers[ti].glow=0,t.layers[Pu].glow=u.organicGlow,t.layers[Iu].glow=0}else t.membrane=null;if(t.membrane){let F=t.membrane.style==="cells",h=F?Math.max(0,u.cellSize??Qo):0,y=Gt(a.lightgray,a.gray,.3);t.lineHalfWidth=0;for(let v of r){let S=v.screen.visibility;if(S<=_e)continue;let U=s(v),k=ke(v)+h;f(v,(C,L)=>{let x=C.field.alloc(),M=C.field.data;if(M[x]=0,M[x+1]=v.screen.x,M[x+2]=v.screen.y,M[x+3]=v.screen.x,M[x+4]=v.screen.y,M[x+5]=k,M[x+6]=k,M[x+10]=S,M[x+11]=S,M[x+12]=L,!F){Ne(M,x+7,v.stroke,a.light,U);return}Ne(M,x+7,d,y,qe(v));for(let I=0;I<3;I++){let me=v.stroke[I]+(a.light[I]-v.stroke[I])*U;M[x+7+I]=M[x+7+I]+(me-M[x+7+I])*ei}let P=C.cells.alloc(),z=C.cells.data;z[P]=v.screen.x,z[P+1]=v.screen.y,z[P+2]=k*S,z[P+3]=0})}for(let v of o){if(!v.drawLine)continue;let S=v.source,U=v.target;S.screen.visibility<=_e&&U.screen.visibility<=_e||f(v,({field:k},C)=>{let L=k.alloc(),x=k.data;x[L]=1,x[L+1]=S.screen.x,x[L+2]=S.screen.y,x[L+3]=U.screen.x,x[L+4]=U.screen.y,x[L+5]=ke(S)*.55,x[L+6]=ke(U)*.55,_(x,L+7,v),x[L+10]=S.screen.visibility,x[L+11]=U.screen.visibility,x[L+12]=C})}}else B();if(u.arrows){let F=2*Math.sqrt(u.linkThickness);for(let h of o){let y=h.source.screen,v=h.target.screen,S=Math.min(y.visibility,v.visibility);if(S<=_e)continue;let U=v.x-y.x,k=v.y-y.y,C=Math.hypot(U,k),L=ke(h.target)+1;if(!(C>L+4*F))continue;let x=U/C,M=k/C,P=n(h).arrows,z=P.alloc(),I=P.data;I[z]=v.x-x*L,I[z+1]=v.y-M*L,I[z+2]=x,I[z+3]=M,I[z+4]=F,g(I,z+5,h),I[z+8]=S}}let E=i===null?void 0:r.find(F=>F.sim.id===i);for(let F of r)F!==E&&Nu(n(F).nodes,F,s(F),a.light);E&&Nu(n(E).nodes,E,s(E),a.light);let R=X(e.labelOpacity??1,0,1);if(R<=_e)return t;for(let F of r)F!==E&&Gu(t,F,u,c,R,e.bounds);return E&&Gu(t,E,u,c,R,e.bounds),t}function Nu(e,t,r,o){let i=t.screen.visibility;if(i<=_e)return;let u=ke(t),a=e.alloc(),c=e.data;c[a]=t.screen.x,c[a+1]=t.screen.y,c[a+2]=u,c[a+3]=t.shape,Ne(c,a+4,t.fill,o,r),Ne(c,a+7,t.stroke,o,r),c[a+10]=u*t.strokeFactor,c[a+11]=i}function Gu(e,t,r,o,i,u){let a=qe(t),c=Mn(t.screen.scale),n=a<1&&o<1?nu(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,f=t.screen.labelRange*i*ne(n,1,a);if(f<=_e)return;let p=a>0?ne(c,Math.max(c,1),a):c;ai(e,t,p,f,u)}function ai(e,t,r,o,i){let u=t.label;if(!u||u.w<=0)return;let a=u.w*r,c=u.h*r,n=ke(t),f=t.screen.x-a/2,p=t.screen.y+n+5*r;if(i){let g=i.padding;f=X(f,g,Math.max(g,i.width-g-a)),p+c>i.height-g&&(p=t.screen.y-n-5*r-c),p=Math.max(p,g)}let[b,s,d]=e.labelClip;if(d>0&&Ht(b,s,f,p,f+a,p+c)>=d)return;let D=e.labels.alloc(),_=e.labels.data;_[D]=f,_[D+1]=p,_[D+2]=a,_[D+3]=c,_[D+4]=u.u0,_[D+5]=u.v0,_[D+6]=u.u1,_[D+7]=u.v1,_[D+8]=o}var si=new Uint32Array(4),ci=new Float32Array([1]),Yu=["u_size"];function qu(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");for(let[i,u]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let a=e.createShader(i);if(!a)throw new Error("could not create a WebGL shader");if(e.shaderSource(a,u),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(a));e.attachShader(o,a),e.deleteShader(a)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(o));return o}function Ku(e,t,r){let o={};for(let i of r)o[i]=e.getUniformLocation(t,i);return o}function Ju(e,t,r,o){let i=[];function u(R){let F=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,F),e.bufferData(e.ARRAY_BUFFER,new Float32Array(R),e.STATIC_DRAW),i.push(F),F}let a=u([-1,-1,1,-1,-1,1,1,1]),c=u([0,0,1,0,0,1,1,1]),n=u([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function f(R,F,h,y,v,S){let U=qu(e,R,F),k=e.createVertexArray();e.bindVertexArray(k),e.bindBuffer(e.ARRAY_BUFFER,h),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let C=e.createBuffer();i.push(C),e.bindBuffer(e.ARRAY_BUFFER,C);for(let[L,x,M]of v)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,x,e.FLOAT,!1,y*4,M*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:U,vao:k,instances:C,u:Ku(e,U,[...Yu,...S])}}let p=f(Su,Ru,a,Rn,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),b=f(Tu,Bu,n,Tn,[[1,4,0],[2,1,4],[3,4,5]],[]),s=f(Lu,wu,a,Bn,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),d=f(ku,Mu,c,Ln,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),D=e.createTexture();e.bindTexture(e.TEXTURE_2D,D),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);function _(R){let F=e.createTexture();return e.bindTexture(e.TEXTURE_2D,F),e.texStorage2D(e.TEXTURE_2D,1,R,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),F}function g(R,F,h){let y=qu(e,R,F);return{program:y,vao:e.createVertexArray(),u:Ku(e,y,h)}}function B(){let R=[_(e.R32UI),_(e.R32UI)],F=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,F),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let h=!0,y=R.map(S=>{let U=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,U),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,S,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,F),h&&(h=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),U});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!h){for(let S of y)e.deleteFramebuffer(S);for(let S of R)e.deleteTexture(S);return e.deleteRenderbuffer(F),null}let v=g(Au,Cu,[...Yu,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return e.bindVertexArray(v.vao),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),{pass:v,ids:R,fbos:y,depth:F,data:[]}}let E=null;if(o&&e.getExtension("EXT_color_buffer_float")){let R=_(e.RGBA16F),F=_(e.R16F),h=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,h),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,R,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,F,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let y=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),y){let v=f(bu,Eu,a,Cn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),S=o==="cells"?B():null,U=["u_field","u_opacity","u_blend","u_dpr","u_glow"];S&&U.push("u_cells","u_first","u_second","u_size","u_wall","u_reach");let k=g(xu,gu(!!S),U);E={field:v,fbo:h,texture:R,opacity:F,composite:k,cells:S}}else e.deleteFramebuffer(h),e.deleteTexture(R),e.deleteTexture(F)}return{buffers:i,membrane:E,line:p,arrow:b,node:s,label:d,atlas:D}}function fi(e,t){for(let u of t.buffers)e.deleteBuffer(u);let r=t.membrane,o=[t.line,t.arrow,t.node,t.label];r&&o.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let u of o)e.deleteProgram(u.program),e.deleteVertexArray(u.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let i=r?.cells;if(i){for(let u of i.fbos)e.deleteFramebuffer(u);for(let u of i.ids)e.deleteTexture(u);for(let u of i.data)u&&e.deleteTexture(u.texture);e.deleteRenderbuffer(i.depth)}e.deleteTexture(t.atlas)}function Zu(e,t,r,o,i="goo"){let u=Math.max(1,Math.round(t*o)),a=Math.max(1,Math.round(r*o));e.width=u,e.height=a,e.style.width=t+"px",e.style.height=r+"px";let c=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!c)return null;let n=c,f=Ju(n,u,a,i),p=null,b=!1;function s(){!f||!p||(n.bindTexture(n.TEXTURE_2D,f.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,p),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE))}function d(E){E.preventDefault(),f=null}function D(){if(!b)try{f=Ju(n,u,a,i),s(),B.onRestored?.()}catch(E){console.error("[Graph] Could not restore WebGL:",E)}}e.addEventListener("webglcontextlost",d),e.addEventListener("webglcontextrestored",D);function _(E,R){n.bindBuffer(n.ARRAY_BUFFER,E.instances),n.bufferData(n.ARRAY_BUFFER,R.view(),n.DYNAMIC_DRAW)}function g(E){n.useProgram(E.program),n.uniform2f(E.u.u_size??null,t,r)}let B={get organicSupported(){return!!f?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(E){p=E,s()},render(E){if(b||!f||n.isContextLost())return;let R=f,F=1/o;n.viewport(0,0,u,a),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let h=E.membrane,y=Math.max(h?.blend??0,.001);function v(C,L,x){let M=Math.max(1,Math.ceil(x.count/ye)),P=C.data[L];(!P||P.rows<M)&&(P&&n.deleteTexture(P.texture),P={texture:n.createTexture(),rows:Math.max(M,2*(P?.rows??0))},C.data[L]=P,n.bindTexture(n.TEXTURE_2D,P.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,ye,P.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,P.texture);let z=Math.floor(x.count/ye),I=x.count-z*ye;if(z>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,z,n.RGBA,n.FLOAT,x.data,0),I>0){let me=z*ye*Sn;n.texSubImage2D(n.TEXTURE_2D,0,0,z,I,1,n.RGBA,n.FLOAT,x.data,me)}return P.texture}function S(C,L,x){let M=v(C,x,L.cells),P=C.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),g(P),n.uniform1i(P.u.u_cells??null,2),n.uniform1i(P.u.u_first??null,3),n.uniform1f(P.u.u_reach??null,wn),n.uniform1f(P.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,M),n.bindVertexArray(P.vao);for(let z of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,C.fbos[z]),n.clearBufferuiv(n.COLOR,0,si),n.clearBufferfv(n.DEPTH,0,ci),L.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,C.ids[z===0?1:0]),n.uniform1f(P.u.u_skipFirst??null,z),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,L.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),M}function U(C,L,x){if(!h)return;n.bindFramebuffer(n.FRAMEBUFFER,C.fbo),n.clear(n.COLOR_BUFFER_BIT);let M=C.field;_(M,L.field),g(M),n.uniform1f(M.u.u_pad??null,7*y+2),n.uniform1f(M.u.u_blend??null,y),n.uniform1f(M.u.u_edge??null,h.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(M.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,L.field.count);let P=C.cells,z=P?S(P,L,x):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let I=C.composite;n.useProgram(I.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,C.texture),n.uniform1i(I.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,C.opacity),n.uniform1i(I.u.u_opacity??null,1),n.uniform1f(I.u.u_blend??null,y),n.uniform1f(I.u.u_dpr??null,o),n.uniform1f(I.u.u_glow??null,L.glow),P&&z&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,z),n.uniform1i(I.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,P.ids[0]),n.uniform1i(I.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,P.ids[1]),n.uniform1i(I.u.u_second??null,4),n.uniform2f(I.u.u_size??null,t,r),n.uniform1f(I.u.u_wall??null,h.edgeWidth),n.uniform1f(I.u.u_reach??null,wn)),n.bindVertexArray(I.vao),n.drawArrays(n.TRIANGLES,0,3)}function k(C,L){if(C.field.count>0&&R.membrane&&U(R.membrane,C,L),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),C.lines.count>0){let x=R.line;_(x,C.lines),g(x),n.uniform1f(x.u.u_halfWidth??null,E.lineHalfWidth),n.uniform1f(x.u.u_aa??null,F),n.bindVertexArray(x.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,C.lines.count)}if(C.arrows.count>0){let x=R.arrow;_(x,C.arrows),g(x),n.bindVertexArray(x.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,C.arrows.count)}if(C.nodes.count>0){let x=R.node;_(x,C.nodes),g(x),n.uniform1f(x.u.u_aa??null,F),n.bindVertexArray(x.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,C.nodes.count)}}if(E.layers.forEach(k),E.labels.count>0&&p){let C=R.label;_(C,E.labels),g(C),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,R.atlas),n.uniform1i(C.u.u_atlas??null,0);let L=E.labelColor;n.uniform3f(C.u.u_color??null,L[0],L[1],L[2]);let x=E.labelClip;n.uniform4f(C.u.u_clip??null,x[0],x[1],x[2],vu(x[2])),n.bindVertexArray(C.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,E.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){b||(b=!0,e.removeEventListener("webglcontextlost",d),e.removeEventListener("webglcontextrestored",D),f&&!n.isContextLost()&&fi(n,f),f=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return B}(function(){var e=.0078125,t=8,r=.01,o=.1,i=1.8,u=1,a=.5,c=.5;function n(d,D){return typeof d=="number"&&isFinite(d)?d:D}function f(){var d=qr(),D=Fn();return D&&d.startsWith(D.replace(/^\\//,""))&&(d=d.slice(D.replace(/^\\//,"").length),d.startsWith("/")&&(d=d.slice(1))),d}function p(d){var D=document.querySelector(\'script[src="\'+d+\'"]\');return D?Promise.resolve():new Promise(function(_,g){var B=document.createElement("script");B.src=d,B.crossOrigin="anonymous",B.onload=_,B.onerror=g,document.head.appendChild(B)})}function b(d,D){d.textContent=D,d.style.display="flex",d.style.alignItems="center",d.style.justifyContent="center",d.style.color="var(--gray)",d.style.fontSize="0.9rem"}p("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){s()}).catch(function(d){console.error("[Graph] Failed to load libraries:",d);for(var D=document.querySelectorAll(".graph-container"),_=0;_<D.length;_++)b(D[_],"Graph could not load. Check your network connection.")});function s(){var d=window.d3;if(!d){console.error("[Graph] Libraries not loaded");return}var D="graph-visited",_="graph-hide-tags",g=!1;try{g=localStorage.getItem(_)==="true"}catch{}function B(T){g=T;try{localStorage.setItem(_,T?"true":"false")}catch{}}function E(){Gn(),Je()&&zt()}var R=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function F(T,Y){var N=document.createElement("button");N.type="button",N.className="graph-tags-toggle",N.innerHTML=R,N.setAttribute("aria-pressed",Y?"true":"false"),N.setAttribute("aria-label","Hide tags"),N.title=Y?"Show tags":"Hide tags",N.addEventListener("click",function(){B(!g),E()}),T.appendChild(N)}var h=null;function y(){return h||(h=fetch(_n("static/graphExternalLinks.json")).then(function(T){return T.ok?T.json():{}}).catch(function(T){return console.warn("[Graph] Could not load external links:",T),{}})),h}function v(){return new Set(JSON.parse(localStorage.getItem(D)||"[]"))}function S(T){var Y=v();Y.add(T),localStorage.setItem(D,JSON.stringify(Array.from(Y)))}function U(T,Y){if(!T)return Y;var N=document.createElement("div");N.style.color=T,N.style.position="absolute",N.style.visibility="hidden",document.body.appendChild(N);var V=getComputedStyle(N).color;return N.remove(),V||Y}function k(T){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(T).catch(function(){}),new Promise(function(Y){setTimeout(Y,1500)})])}async function C(T,Y,N){var V=Le(Y);V===""&&(V="index");var Ge=v();Kr(T);function ve(){return N!==void 0&&N!==M}if(ve())return function(){};var le=JSON.parse(T.dataset.cfg||"{}"),de=le.display||{},eo=le.forces||{},Un=le.drag,Ae=le.hover!==!1,to=n(le.scale,1),no=n(le.fontSize,.6),ro=!!le.focusOnHover;function Q(l,m=-1/0,A=1/0){return X(n(de[l],Ot[l]),m,A)}function On(l){return typeof de[l]=="boolean"?de[l]:Ot[l]}function Me(l){return n(eo[l],Qr[l])}var Ze={organic:On("organic"),organicStyle:de.organicStyle==="goo"||de.organicStyle==="cells"?de.organicStyle:Ot.organicStyle,cellSize:Q("cellSize",0,60),organicBlend:Q("organicBlend",.05,10),organicGlow:Q("organicGlow",0,1),linkThickness:Q("linkThickness",0),arrows:On("arrows"),textFadeThreshold:Q("textFadeThreshold"),focusOnHover:ro},Wn=getComputedStyle(document.documentElement),Hn=Wn.getPropertyValue("--bodyFont").trim()||"sans-serif",Xn=no*15,uo=k(Xn+"px "+Hn),oo=le.showExternalLinks!==!1?y():Promise.resolve({}),Vt;try{var zn=await fetchData;Vt=new Map;for(var Vn in zn)Vt.set(Le(Vn),zn[Vn])}catch(l){return console.error("[Graph] Error loading data:",l),function(){}}var jn=!!le.showTags&&le.tagToggle!==!1,$n=jn&&g,io=await oo||{};if(ve())return function(){};var Pe=ou({data:Vt,externalLinks:io,slug:V,depth:le.depth,showTags:!!le.showTags,hideTags:$n,removeTags:le.removeTags||[],nodeSize:Q("nodeSize",0)}),Ie=Pe.nodes,ht=Math.max(0,Me("linkDistance")),K=su(d,Pe,{centreStrength:vn(Me("centreForce")),chargeStrength:eu(Me("repelForce")),linkStrength:vn(Me("linkForce")),linkDistance:ht}),ao=K.force("link");K.stop();function Ue(l,m){return Jr(U(Wn.getPropertyValue(l).trim(),m))}var lo=Ue("--secondary","#c792ea"),so=Ue("--tertiary","#82aaff"),jt={gray:Ue("--gray","#6c6c6c"),lightgray:Ue("--lightgray","#d4d4d4"),dark:Ue("--dark","#1a1a1a"),light:Ue("--light","#f5f5f5")};if(await uo,ve())return K.stop(),function(){};var ee=T.offsetWidth,te=T.offsetHeight||250,Yn=window.devicePixelRatio||1,j=document.createElement("canvas");j.style.display="block",j.style.touchAction="none",T.appendChild(j);var Ce=null;try{Ce=Zu(j,ee,te,Yn,Ze.organic?Ze.organicStyle:null)}catch(l){console.error("[Graph] Could not set up WebGL2:",l)}if(!Ce)return K.stop(),j.remove(),b(T,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Ze.organic=Ze.organic&&Ce.organicSupported,jn&&F(T,$n);var Z=de.lens==="focus"||de.lens==="scroll"?de.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Se=Q("lensMagnification",1,16),qn=Q("lensReach",0),Kn=Q("lensPull",0,.9),Jn=qn>0?1-Kn:1,co=Q("lensTransition",0),Dt=Q("lensSpread",0,200),$t=Q("lensSpot",0,200),he=null;Z==="scroll"&&$t>0&&(he=document.createElement("div"),he.className="graph-lens-spot",he.setAttribute("aria-hidden","true"),he.style.width=2*$t+"px",he.style.height=2*$t+"px",he.style.left=j.offsetLeft+ee/2+"px",he.style.top=j.offsetTop+te/2+"px",j.style.position="relative",T.insertBefore(he,j));var fo=Q("hoverLinkSlack",0),Zn=Q("hoverShift",0,4),Qn=Q("hoverFade",0),po=Math.max(0,Me("hoverRestHold")),mo=Math.max(0,Me("hoverFocusHold")),er=Math.max(0,Me("hoverSettleFade")),tr=Q("lensLinkPull",0,.9),ho=Q("lensLinkPullRadius",0),Do=Math.min(.9,tr*i),Yt=Q("lensInset",0,Math.min(ee,te)/3),Ft={hideScale:Q("lensHideScale",0,1),labelRadius:Q("lensLabelRadius",0)},Fo=1-Q("lensSmoothing",0,.95),qt=yn(Se,u),_o=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Oe=!1,_t=0,nr=Zr(Ie.map(function(l){return l.text}),Xn,Hn,Yn,Ce.maxTextureSize,Mn(Se*st(2)));Ce.setLabelAtlas(nr.canvas);for(var Fe=[],Qe=new Map,vt=0;vt<Ie.length;vt++){var Ee=Ie[vt],rr=Ee.id===V||Ee.external?lo:Ge.has(Ee.id)||Ee.tag?so:jt.gray,ur=Ee.tag||Ee.external,or={sim:Ee,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:Ee.external?Ou:Uu,fill:ur?jt.light:rr,stroke:rr,strokeFactor:ur?.25:0,label:nr.rects[vt],active:!1,highlight:0};Fe.push(or),Qe.set(Ee.id,or)}for(var Kt=0,Jt=0;Jt<Ie.length;Jt++)Kt=Math.max(Kt,Ie[Jt].radius);var bt=Pe.links.map(function(l){var m=Pe.linkKeys.has(l.target.id+`\n`+l.source.id);return{source:Qe.get(l.source.id),target:Qe.get(l.target.id),drawLine:!(m&&l.source.id.localeCompare(l.target.id)<0),active:!1,highlight:0}}),w={mode:Z,width:ee,height:te,margin:Yt,cx:ee/2,cy:te/2,magnification:Z==="focus"?1:Se,mix:Z==="focus"?{magnification:Se,amount:0}:null},et=[ee/2,te/2],Re=1,tt=Z==="focus"?0:1,We=tt,nt=new Map,rt=Pe.links.map(function(){return ht}),Zt=rt.slice(),He=!0,ir=!0,W={k:1,x:ee/2,y:te/2},Et=!0,pe=null,re=[0,0],be=null,Qt=!1;function en(){for(var l={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},m=0;m<Ie.length;m++){var A=Ie[m];A.x<l.minX&&(l.minX=A.x),A.x>l.maxX&&(l.maxX=A.x),A.y<l.minY&&(l.minY=A.y),A.y>l.maxY&&(l.maxY=A.y)}return l}function xt(){var l=en();return isFinite(l.minX)?[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2]:[0,0]}function ar(l,m){var A=2*(Yt+Math.min(m,Math.min(ee,te)/8)),G=Math.max(ee-A,1)/Math.max(l.maxX-l.minX,1),O=Math.max(te-A,1)/Math.max(l.maxY-l.minY,1);return X(Math.min(G,O,1)*to,e,t)}var Xe=null;function tn(){return Xe||(Xe=vo()),Xe}function vo(){var l=en();if(!isFinite(l.minX))return{k:1,x:ee/2,y:te/2};var m=ar(l,0);m=ar(l,Kt*st(m));var A=Z==="scroll"&&pe?pe:[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2];return{k:m,x:ee/2-m*A[0],y:te/2-m*A[1]}}function bo(l){var m=Et?1:1-Math.pow(1-Fo,l/16.666666666666668),A=Et?1:l/co,G=!1,O=.15;if(Et)W=tn(),G=!0;else if(Z==="scroll"){if(be&&!H){var $=pe||xt(),q=sr([be.x,be.y]),oe=ne($[0],q[0],m),ce=ne($[1],q[1],m);Math.hypot(q[0]-oe,q[1]-ce)*W.k*Se<.5&&(oe=q[0],ce=q[1],be.id===void 0?be=null:Qt||(Qt=!0,Ae&&Te(be.id))),pe=[oe,ce]}var fe=ne(W.k,tn().k,O),ot=pe||xt();G=lr(fe,ee/2-fe*ot[0],te/2-fe*ot[1])}else if(!(ie||ue!==null)){var sn=tn(),So=ne(W.k,sn.k,O);G=lr(So,ne(W.x,sn.x,O),ne(W.y,sn.y,O))}if(Z==="focus"){var Ar=cu(w,et[0],et[1]),Cr=ie?1:m,Sr=ne(w.cx,Ar[0],Cr),Rr=ne(w.cy,Ar[1],Cr),Bt=ne(w.magnification,Re,m);Math.abs(Bt-Re)<.001&&(Bt=Re);var Tr=ct(tt,We,A);(Math.abs(Sr-w.cx)>.01||Math.abs(Rr-w.cy)>.01||Tr!==tt||Bt!==w.magnification)&&(G=!0),w.cx=Sr,w.cy=Rr,tt=Tr,w.magnification=Bt,w.mix.amount=De(0,1,tt)}else if(!H&&(re[0]!==0||re[1]!==0)){cr(re[0]*l,re[1]*l);var Br=Math.pow(.94,l/16);re[0]*=Br,re[1]*=Br,Math.hypot(re[0],re[1])<.01&&(re=[0,0]),G=!0}var Ro=!_o||Oe||H?1:0,Lr=ct(_t,Ro,A);return Lr!==_t&&(G=!0),_t=Lr,Et=!1,G}function lr(l,m,A){var G=Math.abs(l-W.k)>W.k*1e-4||Math.abs(m-W.x)>.01||Math.abs(A-W.y)>.01;return W={k:l,x:m,y:A},G}function sr(l){var m=en();return isFinite(m.minX)?[X(l[0],m.minX,m.maxX),X(l[1],m.minY,m.maxY)]:l}function cr(l,m){pe||(pe=xt());var A=1/(W.k*Se),G=[pe[0]-l*A,pe[1]-m*A];pe=sr(G),pe[0]!==G[0]&&(re[0]=0),pe[1]!==G[1]&&(re[1]=0)}function gt(l,m){var A=Wt(w,l,m);return[(A[0]-W.x)/W.k,(A[1]-W.y)/W.k]}var ue=null,se=!0,H=null,ie=null,fr=!1,ze=null,nn=new Set,ae=null,Ve=null,xe=null,yt=0,dr=!1,rn=0;Ce.onRestored=function(){se=!0};function ut(){return ue!==null&&Qe.get(ue)||null}function At(l){K.alpha()<l&&K.alpha(l)}function un(){var l=ut(),m=ie||(l?l.sim:null);ze&&ze!==m&&(ze.fx=null,ze.fy=null),m&&m!==ze&&(m.fx=m.x,m.fy=m.y),ze=m,K.isolate(nn,!ie),K.focusCentre(xe),K.alphaTarget(ie?.3:l?.18:0),rn=performance.now()}function Te(l){if(l!==ue){ue=l,nn=Xu(Fe,bt,l);var m=ut();xe=m&&isFinite(m.sim.x)&&isFinite(m.sim.y)?[m.sim.x,m.sim.y]:null,Z==="scroll"&&l!==null&&!pe&&(pe=xt()),ae=Ao(ut()),xr(),un(),At(.2),He=!0,Z==="focus"&&(j.style.cursor=l!==null?"pointer":""),se=!0}}function Eo(l,m){var A=ee/2,G=te/2;if(!(Math.hypot(m[0]-A,m[1]-G)<=Math.hypot(l[0]-A,l[1]-G))){var O=gt(l[0],l[1]),$=gt(m[0],m[1]),q=(O[0]-$[0])*Zn,oe=(O[1]-$[1])*Zn;if(!(!isFinite(q)||!isFinite(oe)||q===0&&oe===0)){for(var ce=0;ce<Fe.length;ce++)if(Fe[ce].active){var fe=Fe[ce].sim;fe.x+=q,fe.y+=oe,fe.fx!=null&&(fe.fx+=q),fe.fy!=null&&(fe.fy+=oe)}Xe=null,xe&&(xe=[xe[0]+q,xe[1]+oe],K.focusCentre(xe)),He=!0,se=!0}}}function pr(l){l.external?window.open(l.id,"_blank","noopener,noreferrer"):window.location.href=_n(l.id)}function on(l){var m=j.getBoundingClientRect();return[l.clientX-m.left,l.clientY-m.top]}function Ct(l){return In(Fe,l[0],l[1],ut())}function an(l){var m=ju(Fe,bt,l[0],l[1],ut(),fo);return m?m.sim.id:null}function mr(){return an([w.cx,w.cy])}function hr(l){if(!(H||l.pointerType==="mouse"&&l.button!==0)){var m=on(l);Ve=m,l.pointerType!=="touch"&&(Oe=!0);var A=Ct(m);if(H={id:l.pointerId,start:m,last:m,lastTime:l.timeStamp,startTime:l.timeStamp,moved:!1,openable:Z!=="scroll"?null:Ae?ue:mr()},re=[0,0],j.setPointerCapture)try{j.setPointerCapture(l.pointerId)}catch{}Z==="focus"?(et=m,We=1,Re=Jn,A&&Un&&l.pointerType!=="touch"&&(ie=A.sim,un(),At(.3)),Te(A?A.sim.id:null)):(be=null,fr=!0,he&&he.classList.add("active","touched"),se=!0)}}function Dr(l){var m=on(l),A=Ve;if(Ve=m,!H||l.pointerId!==H.id){if(l.pointerType==="touch")return;if(Oe||(se=!0),Oe=!0,!Ae||Z==="scroll"){j.style.cursor=Ct(m)?"pointer":"";return}var G=ue;Te(an(m)),A&&ue!==null&&ue===G&&Eo(A,m);return}var O=m[0]-H.last[0],$=m[1]-H.last[1],q=Math.max(l.timeStamp-H.lastTime,1);H.last=m,H.lastTime=l.timeStamp,Math.hypot(m[0]-H.start[0],m[1]-H.start[1])>6&&(H.moved=!0),Z==="focus"?et=m:H.moved&&Un&&(cr(O,$),re=[.7*re[0]+.3*O/q,.7*re[1]+.3*$/q]),se=!0}function St(l){if(!(!H||l.pointerId!==H.id)){var m=on(l),A=!H.moved&&l.timeStamp-H.startTime<500;l.timeStamp-H.lastTime>80&&(re=[0,0]);var G=H.openable;if(he&&he.classList.remove("active"),ie=null,un(),H=null,Z==="focus"&&l.pointerType!=="mouse"&&(We=0,Re=1),l.type==="pointerup"&&A){var O=Ct(m);if(Z==="focus")O&&pr(O.sim);else if(O&&O.sim.id===G)pr(O.sim);else if(O)be=O.sim,Qt=!1;else{var $=gt(m[0],m[1]);isFinite($[0])&&isFinite($[1])&&(be={x:$[0],y:$[1]})}be&&(re=[0,0])}Z==="scroll"?Ae||Te(null):(l.pointerType==="touch"||!Ae)&&Te(null),(!Ae||Z==="scroll")&&l.pointerType!=="touch"&&Ct(m)&&(j.style.cursor="pointer"),se=!0}}function Fr(l){H||l.pointerType==="touch"||(Ve=null,Oe=!1,se=!0,Z==="scroll"?j.style.cursor="":Te(null))}function _r(l){if(!(Z!=="focus"||l.pointerType==="touch")&&!(H&&l.pointerId===H.id)){var m=j.getBoundingClientRect(),A=Ht(l.clientX,l.clientY,m.left,m.top,m.left+m.width,m.top+m.height),G=A>0?1-Kn*Fu(A,qn):Jn,O=A>0?0:1;G===Re&&G===1&&O===We||(et=[l.clientX-m.left,l.clientY-m.top],Re=G,We=O,se=!0)}}function vr(){H||(Oe=!1,We=0,Re=1,se=!0)}j.addEventListener("pointerdown",hr),j.addEventListener("pointermove",Dr),j.addEventListener("pointerup",St),j.addEventListener("pointercancel",St),j.addEventListener("pointerleave",Fr),window.addEventListener("pointermove",_r,{passive:!0}),document.documentElement.addEventListener("mouseleave",vr);var br=kn(),ln={x:w.cx,y:w.cy,radius:Ft.labelRadius},Rt={nodes:Fe,links:bt,hoveredId:null,options:Ze,palette:jt,bounds:{width:ee,height:te,padding:4},labelClip:ln,labelOpacity:0,hoverAmount:0};function xo(){if(ue===null||!(W.k>0)){K.focusBounds(null);return}var l=hu(w,ae?Math.max(qt,ae.keep):qt);K.focusBounds([(l[0]-W.x)/W.k,(l[1]-W.y)/W.k,(l[2]-W.x)/W.k,(l[3]-W.y)/W.k])}function go(l){var m=ee<=te?lt(w,w.cx+l,w.cy):lt(w,w.cx,w.cy+l);return Math.hypot(m.x-w.cx,m.y-w.cy)}function yo(l){var m=ee<=te?Wt(w,w.cx+l,w.cy):Wt(w,w.cx,w.cy+l);return Math.hypot(m[0]-w.cx,m[1]-w.cy)}function Ao(l){if(Z!=="scroll"||!Ae||!(Dt>0)||!l)return null;var m=[];nn.forEach(function(oe){var ce=Qe.get(oe);ce&&oe!==l.sim.id&&m.push(ce.sim)});var A=l.sim.radius*Se*st(W.k)+.75*Dt,G=Ft.hideScale>0?yn(Se,Ft.hideScale):.9,O=Math.max(go(.95*Math.max(qt,G)*Er()),A+Dt),$=au(m.length,Dt,A,O);if($.length===0)return null;var q=$.map(yo);return{hub:l.sim,slots:lu(l.sim,m,$.length),radii:q,world:$.map(function(){return 0}),keep:Math.min(1,1.05*q[0]/Er())}}function Er(){return Math.max(Math.min(ee,te)/2-Math.min(Yt,ee/2,te/2),1)}function xr(){if(!ae||!(W.k>0)){K.focusRing(null,null,[]);return}for(var l=0;l<ae.radii.length;l++)ae.world[l]=ae.radii[l]/W.k;K.focusRing(ae.hub,ae.slots,ae.world)}function Co(){if(He){He=!1;var l=ue!==null?Do:tr*(w.mix?w.mix.amount:1),m=!!ae&&W.k>0;if(!(l===0&&ir&&!m)){nt.clear(),ue!==null?nt.set(ue,1):l>0&&Hu(Fe,w.cx,w.cy,ho,nt);for(var A=0,G=0;G<Pe.links.length;G++){var O=Pe.links[G],$=null;m&&(O.source===ae.hub?$=ae.slots.get(O.target.id):O.target===ae.hub&&($=ae.slots.get(O.source.id)));var q=$?ae.world[$.ring]:iu(ht,l,nt.get(O.source.id)||0,nt.get(O.target.id)||0);Zt[G]=q,A=Math.max(A,Math.abs(q-rt[G]))}if(A>r*Math.max(ht,1)){var oe=rt;rt=Zt,Zt=oe,ir=l===0&&!m,ao.distance(function(ce,fe){return rt[fe]}),At(o)}}}}var gr=!1,Tt=performance.now();function yr(l){if(!gr){var m=X((l||performance.now())-Tt,0,50);if(Tt=l||performance.now(),bo(m)&&(se=!0,He=!0),ie&&H){var A=gt(H.last[0],H.last[1]),G=Math.hypot(A[0]-ie.x,A[1]-ie.y);G>c/Math.max(W.k,1e-9)&&(rn=Tt,At(.3)),ie.fx=ie.x=A[0],ie.fy=ie.y=A[1],Xe=null,xe=[A[0],A[1]],K.focusCentre(xe),se=!0}var O=!1;if(xo(),xr(),ue!==null||ie){var $=Tt-rn,q=bn($,mo,er),oe=ie?q:bn($,po,er);K.settle(q,oe);var ce=a/Math.max(W.k,1e-9);O=q===0&&oe===0&&!K.focusOutOfBounds(ce)&&!K.focusOffRing(ce)}else K.settle(1,1);if(!O&&K.alpha()>=K.alphaMin()&&(K.tick(),Xe=null,se=!0,He=!0),se||dr){se=!1,Wu(Fe,W,w,Ft),Z==="scroll"?fr&&(Ae||H)&&Te(mr()):ue!==null&&Ve&&!H&&Te(an(Ve));var fe=Qn>0?m/Qn:1,ot=ue!==null?1:0;yt=ct(yt,ot,fe),dr=zu(Fe,bt,fe)||yt!==ot,Rt.hoveredId=ue,Rt.hoverAmount=De(0,1,yt),ln.x=w.cx,ln.y=w.cy,Rt.labelOpacity=De(0,1,_t),$u(Rt,br),Ce.render(br)}Co(),requestAnimationFrame(yr)}}return yr(),function(){gr=!0,K.stop(),j.removeEventListener("pointerdown",hr),j.removeEventListener("pointermove",Dr),j.removeEventListener("pointerup",St),j.removeEventListener("pointercancel",St),j.removeEventListener("pointerleave",Fr),window.removeEventListener("pointermove",_r),document.documentElement.removeEventListener("mouseleave",vr),Ce.destroy()}}var L=[],x=[],M=0,P=0;function z(){for(var T=0;T<L.length;T++)L[T]();L=[]}function I(){P++;for(var T=0;T<x.length;T++)x[T]();x=[]}var me=[],Ke=[],ft=null,dt=null,pt=null;function Qu(T,Y){for(var N=T.composedPath?T.composedPath():[T.target],V=0;V<N.length;V++)if(N[V].matches&&N[V].matches(Y))return!0;return!1}function Xt(){I();for(var T=0;T<me.length;T++){me[T].classList.remove("active");var Y=me[T].closest(".sidebar");Y&&(Y.style.zIndex="")}}function Je(){for(var T=0;T<me.length;T++)if(me[T].classList.contains("active"))return!0;return!1}function zt(){I();for(var T=P,Y=f(),N=0;N<me.length;N++){var V=me[N];V.classList.add("active");var Ge=V.closest(".sidebar");Ge&&(Ge.style.zIndex="1");var ve=V.querySelector(".global-graph-container");ve&&(function(le){C(le,Y,void 0).then(function(de){T!==P?de():x.push(de)}).catch(function(de){console.error("[Graph] Global render error:",de)})})(ve)}}function Nn(){Je()?Xt():zt()}function Gn(){z();var T=++M,Y=f();S(Y);for(var N=document.querySelectorAll(".graph-container"),V=0;V<N.length;V++)(function(Ge){C(Ge,Y,T).then(function(ve){T===M&&L.push(ve)}).catch(function(ve){console.error("[Graph] Local render error:",ve)})})(N[V])}function mt(T){var Y=T.detail?T.detail.url:f();if(S(Le(Y)),Gn(),me=Array.from(document.querySelectorAll(".global-graph-outer")),pt)for(var N=0;N<Ke.length;N++)Ke[N].removeEventListener("click",pt);Ke=Array.from(document.querySelectorAll(".global-graph-icon")),pt=function(){Nn()};for(var N=0;N<Ke.length;N++)Ke[N].addEventListener("click",pt);ft&&document.removeEventListener("click",ft),ft=function(V){Je()&&!Qu(V,".global-graph-container, .global-graph-icon")&&Xt()},document.addEventListener("click",ft),dt&&document.removeEventListener("keydown",dt),dt=function(V){if(V.key==="Escape"){Je()&&Xt();return}V.key==="g"&&(V.ctrlKey||V.metaKey)&&!V.shiftKey&&(V.preventDefault(),Nn())},document.addEventListener("keydown",dt),Je()&&zt()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){mt({detail:{url:f()}})}):mt({detail:{url:f()}}),document.addEventListener("prenav",function(){z(),I()}),document.addEventListener("nav",mt),document.addEventListener("render",mt),document.addEventListener("themechange",E)}})();\n';

// src/components/scripts/obsidian.ts
var defaultDisplayOptions = {
  arrows: false,
  textFadeThreshold: 0,
  nodeSize: 1,
  linkThickness: 1,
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
  lensSpread: 44,
  lensSpot: 32,
  hoverLinkSlack: 14,
  hoverShift: 1,
  hoverFade: 250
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
var defaultOptions = {
  localGraph: {
    drag: true,
    zoom: true,
    depth: 1,
    scale: 1,
    fontSize: 0.6,
    showTags: true,
    tagToggle: true,
    showExternalLinks: true,
    removeTags: [],
    hover: true,
    focusOnHover: false,
    display: defaultDisplayOptions,
    forces: defaultForceOptions
  },
  globalGraph: {
    drag: true,
    zoom: true,
    depth: -1,
    scale: 1,
    fontSize: 0.6,
    showTags: true,
    tagToggle: true,
    showExternalLinks: true,
    removeTags: [],
    hover: true,
    focusOnHover: true,
    display: defaultDisplayOptions,
    forces: defaultForceOptions
  }
};
function mergeGraphConfig(defaults, overrides) {
  return {
    ...defaults,
    ...overrides,
    display: { ...defaults.display, ...overrides?.display },
    forces: { ...defaults.forces, ...overrides?.forces }
  };
}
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
var Graph_default = ((userOpts) => {
  const Graph = ({ displayClass, cfg }) => {
    const localGraph = mergeGraphConfig(defaultOptions.localGraph, userOpts?.localGraph);
    const globalGraph = mergeGraphConfig(defaultOptions.globalGraph, userOpts?.globalGraph);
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
function stripSlashes(s2, onlyStripPrefix) {
  if (s2.startsWith("/")) {
    s2 = s2.substring(1);
  }
  if (s2.endsWith("/")) {
    s2 = s2.slice(0, -1);
  }
  return s2;
}

// src/emitter.ts
var externalLinksSlug = "static/graphExternalLinks";
var httpUrl = /^https?:\/\//i;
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
function collectExternalLinks(tree) {
  const links = /* @__PURE__ */ new Map();
  visitElements(tree.children, (el) => {
    if (el.tagName !== "a") return;
    const href = el.properties?.href;
    if (typeof href !== "string" || !httpUrl.test(href)) return;
    const url = href.split("#")[0] ?? href;
    if (links.has(url)) return;
    const text = textContent(el).replace(/\s+/g, " ").trim();
    links.set(url, text && text !== href && text !== url ? text : fallbackLabel(url));
  });
  return Array.from(links, ([url, text]) => ({ url, text }));
}
function buildExternalLinksIndex(content) {
  const index = {};
  for (const [tree, file] of content) {
    const data = file.data ?? {};
    if (data.unlisted === true || !data.slug) continue;
    const links = collectExternalLinks(tree);
    if (links.length > 0) {
      index[data.slug] = links;
    }
  }
  return index;
}
var GraphExternalLinks = (opts) => {
  const enabled = opts?.localGraph?.showExternalLinks !== false || opts?.globalGraph?.showExternalLinks !== false;
  const emitAll = async (ctx, content) => {
    if (!enabled) return [];
    const fp = joinSegments(ctx.argv.output, externalLinksSlug + ".json");
    await fs.mkdir(path.dirname(fp), { recursive: true });
    await fs.writeFile(fp, JSON.stringify(buildExternalLinksIndex(content)));
    return [fp];
  };
  return {
    name: "GraphExternalLinks",
    emit: (ctx, content) => emitAll(ctx, content),
    partialEmit: (ctx, content) => emitAll(ctx, content)
  };
};

export { Graph_default as Graph, GraphExternalLinks };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map