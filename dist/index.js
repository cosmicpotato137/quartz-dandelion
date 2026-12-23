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
var graph_inline_default = 'var jo=Object.defineProperty;var Vo=(e,t,r)=>t in e?jo(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Gt=(e,t,r)=>Vo(e,typeof t!="symbol"?t+"":t,r);var Ii=Object.hasOwnProperty;var jr,Z,Vr,$o,Me,Wr,$r,Yr,bn,Ot,dt,qr,yn,En,xn,Yo,Kr={},zt=[],qo=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Ht=Array.isArray;function Se(e,t){for(var r in t)e[r]=t[r];return e}function An(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function gn(e,t,r,u,i){var o={type:e,props:t,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Vr,__i:-1,__u:0};return i==null&&Z.vnode!=null&&Z.vnode(o),o}function Ke(e){return e.children}function Wt(e,t){this.props=e,this.context=t}function qe(e,t){if(t==null)return e.__?qe(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?qe(e):null}function Ko(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,u=[],i=[],o=Se({},t);o.__v=t.__v+1,Z.vnode&&Z.vnode(o),eu(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,u,r??qe(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,Qo(u,o,i),t.__e=t.__=null,o.__e!=r&&Jr(o)}}function Jr(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Jr(e)}function zr(e){(!e.__d&&(e.__d=!0)&&Me.push(e)&&!Xt.__r++||Wr!=Z.debounceRendering)&&((Wr=Z.debounceRendering)||$r)(Xt)}function Xt(){try{for(var e,t=1;Me.length;)Me.length>t&&Me.sort(Yr),e=Me.shift(),t=Me.length,Ko(e)}finally{Me.length=Xt.__r=0}}function Zr(e,t,r,u,i,o,a,s,n,f,d){var F,c,p,h,_,x,R,y=u&&u.__k||zt,I=t.length;for(n=Jo(r,t,y,n,I),F=0;F<I;F++)(p=r.__k[F])!=null&&(c=p.__i!=-1&&y[p.__i]||Kr,p.__i=F,x=eu(e,p,c,i,o,a,s,n,f,d),h=p.__e,p.ref&&c.ref!=p.ref&&(c.ref&&Cn(c.ref,null,p),d.push(p.ref,p.__c||h,p)),_==null&&h!=null&&(_=h),(R=!!(4&p.__u))||c.__k===p.__k?(n=Qr(p,n,e,R),R&&c.__e&&(c.__e=null)):typeof p.type=="function"&&x!==void 0?n=x:h&&(n=h.nextSibling),p.__u&=-7);return r.__e=_,n}function Jo(e,t,r,u,i){var o,a,s,n,f,d=r.length,F=d,c=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=gn(null,a,null,null,null):Ht(a)?a=e.__k[o]=gn(Ke,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=gn(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,n=o+c,a.__=e,a.__b=e.__b+1,s=null,(f=a.__i=Zo(a,r,n,F))!=-1&&(F--,(s=r[f])&&(s.__u|=2)),s==null||s.__v==null?(f==-1&&(i>d?c--:i<d&&c++),typeof a.type!="function"&&(a.__u|=4)):f!=n&&(f==n-1?c--:f==n+1?c++:(f>n?c--:c++,a.__u|=4))):e.__k[o]=null;if(F)for(o=0;o<d;o++)(s=r[o])!=null&&(2&s.__u)==0&&(s.__e==u&&(u=qe(s)),ru(s,s));return u}function Qr(e,t,r,u){var i,o;if(typeof e.type=="function"){for(i=e.__k,o=0;i&&o<i.length;o++)i[o]&&(i[o].__=e,t=Qr(i[o],t,r,u));return t}e.__e!=t&&(u&&(t&&e.type&&!t.parentNode&&(t=qe(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Zo(e,t,r,u){var i,o,a,s=e.key,n=e.type,f=t[r],d=f!=null&&(2&f.__u)==0;if(f===null&&s==null||d&&s==f.key&&n==f.type)return r;if(u>(d?1:0)){for(i=r-1,o=r+1;i>=0||o<t.length;)if((f=t[a=i>=0?i--:o++])!=null&&(2&f.__u)==0&&s==f.key&&n==f.type)return a}return-1}function Xr(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||qo.test(t)?r:r+"px"}function Ut(e,t,r,u,i){var o,a;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(t in u)r&&t in r||Xr(e.style,t,"");if(r)for(t in r)u&&r[t]==u[t]||Xr(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(qr,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=r,r?u?r[dt]=u[dt]:(r[dt]=yn,e.addEventListener(t,o?xn:En,o)):e.removeEventListener(t,o?xn:En,o);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Hr(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Ot]==null)t[Ot]=yn++;else if(t[Ot]<r[dt])return;return r(Z.event?Z.event(t):t)}}}function eu(e,t,r,u,i,o,a,s,n,f){var d,F,c,p,h,_,x,R,y,I,v,b,L,S,D,A,T=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),o=[s=t.__e=r.__e]),(d=Z.__b)&&d(t);e:if(typeof T=="function"){F=a.length;try{if(y=t.props,I=T.prototype&&T.prototype.render,v=(d=T.contextType)&&u[d.__c],b=d?v?v.props.value:d.__:u,r.__c?R=(c=t.__c=r.__c).__=c.__E:(I?t.__c=c=new T(y,b):(t.__c=c=new Wt(y,b),c.constructor=T,c.render=ti),v&&v.sub(c),c.state||(c.state={}),c.__n=u,p=c.__d=!0,c.__h=[],c._sb=[]),I&&c.__s==null&&(c.__s=c.state),I&&T.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=Se({},c.__s)),Se(c.__s,T.getDerivedStateFromProps(y,c.__s))),h=c.props,_=c.state,c.__v=t,p)I&&T.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),I&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(I&&T.getDerivedStateFromProps==null&&y!==h&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(y,b),t.__v==r.__v||!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(y,c.__s,b)===!1){t.__v!=r.__v&&(c.props=y,c.state=c.__s,c.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(P){P&&(P.__=t)}),zt.push.apply(c.__h,c._sb),c._sb=[],c.__h.length&&a.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(y,c.__s,b),I&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(h,_,x)})}if(c.context=b,c.props=y,c.__P=e,c.__e=!1,L=Z.__r,S=0,I)c.state=c.__s,c.__d=!1,L&&L(t),d=c.render(c.props,c.state,c.context),zt.push.apply(c.__h,c._sb),c._sb=[];else do c.__d=!1,L&&L(t),d=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++S<25);c.state=c.__s,c.getChildContext!=null&&(u=Se(Se({},u),c.getChildContext())),I&&!p&&c.getSnapshotBeforeUpdate!=null&&(x=c.getSnapshotBeforeUpdate(h,_)),D=d!=null&&d.type===Ke&&d.key==null?nu(d.props.children):d,s=Zr(e,Ht(D)?D:[D],t,r,u,i,o,a,s,n,f),c.base=t.__e,t.__u&=-161,c.__h.length&&a.push(c),R&&(c.__E=c.__=null)}catch(P){if(a.length=F,t.__v=null,n||o!=null){if(P.then){for(t.__u|=n?160:128;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;o!=null&&(o[o.indexOf(s)]=null),t.__e=s}else if(o!=null)for(A=o.length;A--;)An(o[A])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),P.then||tu(t),Z.__e(P,t,r)}}else o==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):s=t.__e=ei(r.__e,t,r,u,i,o,a,n,f);return(d=Z.diffed)&&d(t),128&t.__u?void 0:s}function tu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(tu))}function Qo(e,t,r){for(var u=0;u<r.length;u++)Cn(r[u],r[++u],r[++u]);Z.__c&&Z.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i)})}catch(o){Z.__e(o,i.__v)}})}function nu(e){return typeof e!="object"||e==null||e.__b>0?e:Ht(e)?e.map(nu):e.constructor!==void 0?null:Se({},e)}function ei(e,t,r,u,i,o,a,s,n){var f,d,F,c,p,h,_,x=r.props||Kr,R=t.props,y=t.type;if(y=="svg"?i="http://www.w3.org/2000/svg":y=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(f=0;f<o.length;f++)if((p=o[f])&&"setAttribute"in p==!!y&&(y?p.localName==y:p.nodeType==3)){e=p,o[f]=null;break}}if(e==null){if(y==null)return document.createTextNode(R);e=document.createElementNS(i,y,R.is&&R),s&&(Z.__m&&Z.__m(t,o),s=!1),o=null}if(y==null)x===R||s&&e.data==R||(e.data=R);else{if(o=y=="textarea"&&R.defaultValue!=null?null:o&&jr.call(e.childNodes),!s&&o!=null)for(x={},f=0;f<e.attributes.length;f++)x[(p=e.attributes[f]).name]=p.value;for(f in x)p=x[f],f=="dangerouslySetInnerHTML"?F=p:f=="children"||f in R||f=="value"&&"defaultValue"in R||f=="checked"&&"defaultChecked"in R||Ut(e,f,null,p,i);for(f in R)p=R[f],f=="children"?c=p:f=="dangerouslySetInnerHTML"?d=p:f=="value"?h=p:f=="checked"?_=p:s&&typeof p!="function"||x[f]===p||Ut(e,f,p,x[f],i);if(d)s||F&&(d.__html==F.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(F&&(e.innerHTML=""),Zr(t.type=="template"?e.content:e,Ht(c)?c:[c],t,r,u,y=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:r.__k&&qe(r,0),s,n),o!=null)for(f=o.length;f--;)An(o[f]);s&&y!="textarea"||(f="value",y=="progress"&&h==null?e.removeAttribute("value"):h!=null&&(h!==e[f]||y=="progress"&&!h||y=="option"&&h!=x[f])&&Ut(e,f,h,x[f],i),f="checked",_!=null&&_!=e[f]&&Ut(e,f,_,x[f],i))}return e}function Cn(e,t,r){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&t==null||(e.__u=e(t))}else e.current=t}catch(i){Z.__e(i,r)}}function ru(e,t,r){var u,i;if(Z.unmount&&Z.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||Cn(u,null,t)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(o){Z.__e(o,t)}u.base=u.__P=u.__n=null}if(u=e.__k)for(i=0;i<u.length;i++)u[i]&&ru(u[i],t,r||typeof e.type!="function");r||An(e.__e),e.__c=e.__=e.__e=void 0}function ti(e,t,r){return this.constructor(e,r)}jr=zt.slice,Z={__e:function(e,t,r,u){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,u||{}),a=i.__d),a)return i.__E=i}catch(s){e=s}throw e}},Vr=0,$o=function(e){return e!=null&&e.constructor===void 0},Wt.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Se({},this.state),typeof e=="function"&&(e=e(Se({},r),this.props)),e&&Se(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),zr(this))},Wt.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),zr(this))},Wt.prototype.render=Ke,Me=[],$r=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Yr=function(e,t){return e.__v.__b-t.__v.__b},Xt.__r=0,bn=Math.random().toString(8),Ot="__d"+bn,dt="__a"+bn,qr=/(PointerCapture)$|Capture$/i,yn=0,En=Hr(!1),xn=Hr(!0),Yo=0;function ke(e){let t=oi(ui(e,"index"),!0);return t.length===0?"/":t}function uu(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Sn(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function mt(e,t){let r=t??Sn(),u=e.startsWith("/")?e:"/"+e;return r+u}function ri(e,t){return e===t||e.endsWith("/"+t)}function ui(e,t){return ri(e,t)&&(e=e.slice(0,-t.length)),e}function oi(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function ou(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function iu(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let i=u[1]??"";return i.length===3&&(i=i.replace(/./g,"$&$&")),[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}return t}function jt(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Oe(e,t,r,u,i){e[t]=r[0]+(u[0]-r[0])*i,e[t+1]=r[1]+(u[1]-r[1])*i,e[t+2]=r[2]+(u[2]-r[2])*i}function H(e,t,r){return Math.min(r,Math.max(t,e))}function oe(e,t,r){return e+(t-e)*r}function ve(e,t,r){let u=H((r-e)/(t-e),0,1);return u*u*(3-2*u)}function ii(e,t){let r=Math.min(e,t);return{x:(e-r)/2,y:(t-r)/2,width:r,height:r}}function ai(e,t,r,u){if(e<=0)return null;let i=Math.ceil(Math.sqrt(e)),o=Math.ceil(e/i),a=Math.floor(r/Math.max(i,o)),s=Math.max(2*u+1,Math.min(Math.round(t)+2*u,a));return{columns:i,rows:o,cell:s}}function lu(e,t){return Math.round(H(2*e*Math.max(t,1),32,256))}function li(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}var Vt=2;function su(e,t,r){let u=ai(e.length,t,r,Vt);if(!u)return null;let i=document.createElement("canvas");i.width=u.columns*u.cell,i.height=u.rows*u.cell;let o=i.getContext("2d");if(!o)return null;o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high";let a=u.cell-2*Vt,s=e.map((n,f)=>{if(!n)return null;let d=f%u.columns*u.cell+Vt,F=Math.floor(f/u.columns)*u.cell+Vt,c=li(n);try{if(c){let p=ii(c[0],c[1]);o.drawImage(n,p.x,p.y,p.width,p.height,d,F,a,a)}else o.drawImage(n,d,F,a,a)}catch{return null}return{u0:d/i.width,v0:F/i.height,u1:(d+a)/i.width,v1:(F+a)/i.height}});return{canvas:i,rects:s}}var au=new Map;function cu(e){let t=au.get(e);return t||(t=new Promise(r=>{let u=new Image;u.crossOrigin="anonymous",u.decoding="async",u.onload=()=>r(u),u.onerror=()=>{console.warn("[Graph] Could not load the image for a node:",e),r(null)},u.src=e}),au.set(e,t)),t}function si(e,t,r){let u=e.map((d,F)=>F).sort((d,F)=>(t[F]??0)-(t[d]??0)),i=new Array(e.length).fill(0),o=new Array(e.length).fill(0),a=0,s=0,n=0,f=0;for(let d of u){let F=e[d]??0,c=t[d]??0;a>0&&a+F>r&&(s+=n,a=0,n=0),i[d]=a,o[d]=s,a+=F,n=Math.max(n,c),f=Math.max(f,a)}return{x:i,y:o,width:f,height:s+n}}var $t=4;function fu(e,t,r,u,i,o=2){let a=document.createElement("canvas"),s=a.getContext("2d");if(!s)throw new Error("2D canvas unavailable for graph labels");let n=Math.min(4,Math.max(1,o)*Math.max(u,1));for(;;){let f=t*n;s.font=`${f}px ${r}`;let d=s.measureText("Mg"),F=d.fontBoundingBoxAscent||f*.8,c=d.fontBoundingBoxDescent||f*.25,p=Math.ceil(F+c),h=e.map(R=>Math.ceil(s.measureText(R).width)),_=si(h.map(R=>R+2*$t),h.map(()=>p+2*$t),i);if((_.width>i||_.height>i)&&n>.25){n*=.75;continue}a.width=H(_.width,1,i),a.height=H(_.height,1,i),s.font=`${f}px ${r}`,s.fillStyle="#fff",s.textBaseline="alphabetic";let x=e.map((R,y)=>{let I=(_.x[y]??0)+$t,v=(_.y[y]??0)+$t,b=h[y]??0;return s.fillText(R,I,v+F),{u0:I/a.width,v0:v/a.height,u1:(I+b)/a.width,v1:(v+p)/a.height,w:b/n,h:p/n}});return{canvas:a,rects:x}}}var Yt={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:44,lensSpot:32,hoverLinkSlack:14,hoverShift:1,hoverFade:250},du={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Tn(e){return(Math.pow(.01,1-H(e,0,1))-.01)/(1-.01)}function mu(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function pu(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function hu(e,t){return H(Math.log2(e)+1-t,0,1)}function Fu(e){let{data:t,externalLinks:r,slug:u,depth:i,removeTags:o,nodeSize:a}=e,s=e.hideTags===!0,n=e.showTags&&!s,f=D=>s&&D!==u&&D.startsWith("tags/"),d=[],F=new Set,c=new Set,p=new Set([...t.keys()].filter(D=>!f(D)));function h(D,A){let T=D+`\n`+A;D===A||F.has(T)||(F.add(T),d.push({source:D,target:A}))}t.forEach((D,A)=>{if(p.has(A)){for(let T of D.links??[]){let P=ke(T);p.has(P)&&h(A,P)}if(n)for(let T of D.tags??[]){if(o.includes(T))continue;let P=ke("tags/"+T);c.add(P),h(A,P)}}});let _=new Map;for(let D in r){let A=ke(D);if(p.has(A))for(let T of r[D]??[])!T||typeof T.url!="string"||(_.has(T.url)||_.set(T.url,T.text||T.url),h(A,T.url))}let x=new Map;for(let D of d)x.set(D.source,(x.get(D.source)??0)+1),x.set(D.target,(x.get(D.target)??0)+1);let R=new Set;if(i>=0){let D=[u],A=new Set([u]);for(let T=0;T<=i&&D.length>0;T++){let P=[];for(let U of D){R.add(U);for(let B of d)B.source===U&&!A.has(B.target)&&(A.add(B.target),P.push(B.target)),B.target===U&&!A.has(B.source)&&(A.add(B.source),P.push(B.source))}D=P}}else p.forEach(D=>R.add(D)),c.forEach(D=>R.add(D)),_.forEach((D,A)=>R.add(A));let y=e.linkImages??{},I=e.imageSize??1,v=D=>{let A=Object.prototype.hasOwnProperty.call(y,D)?y[D]:void 0;return typeof A=="string"&&A!==""?A:void 0},b=[],L=new Map;R.forEach(D=>{let A=_.has(D),T=!A&&D.startsWith("tags/"),P=A?_.get(D)??D:T?"#"+D.substring(5):t.get(D)?.title||D,U=v(D),B=pu(x.get(D)??0,a),C={id:D,text:P,external:A,tag:T,radius:U?B*I:B};U&&(C.image=U),b.push(C),L.set(D,C)});let S=[];for(let D of d){let A=L.get(D.source),T=L.get(D.target);A&&T&&S.push({source:A,target:T})}return{nodes:b,links:S,linkKeys:F}}function vu(e,t,r,u){return e*(1-t*Math.max(r,u))}function ci(e,t){if(t.size===0)return[e];let r=[],u=[];for(let i of e)(t.has(i.id)?r:u).push(i);return[r,u].filter(i=>i.length>0)}function Du(e,t,r){let u=e.map(o=>t.size===0||t.has(o.source.id)===t.has(o.target.id)),i=new Map;return e.forEach((o,a)=>{u[a]&&(i.set(o.source.id,(i.get(o.source.id)??0)+1),i.set(o.target.id,(i.get(o.target.id)??0)+1))}),e.map((o,a)=>u[a]?r/Math.min(i.get(o.source.id)??1,i.get(o.target.id)??1):0)}function _u(e){let t=[],r=null,u=Math.random,i=[];function o(){i=(r??[t]).map(s=>{let n=e();return n.initialize?.(s,u),n})}let a=(s=>{for(let n of i)n(s)});return a.initialize=(s,n)=>{t=s,n&&(u=n),o()},a.setGroups=s=>{r=s,o()},a}function fi(e){let t=[],r=new Set,u=null,i=(o=>{let a=e*o;for(let s of t){let n=u!==null&&r.has(s.id)?u:null;s.vx=(s.vx??0)+((n?n[0]:0)-(s.x??0))*a,s.vy=(s.vy??0)+((n?n[1]:0)-(s.y??0))*a}});return i.initialize=o=>{t=o},i.setFocus=(o,a)=>{r=o,u=o.size>0&&a&&Number.isFinite(a[0])&&Number.isFinite(a[1])?a:null},i}function Rn(e,t,r){return e>t?r>0?1-ve(t,t+r,e):0:1}function di(){let e=[],t=new Set,r=1,u=1,i=(o=>{if(!(r===1&&u===1))for(let a of e){let s=t.has(a.id)?r:u;a.vx=(a.vx??0)*s,a.vy=(a.vy??0)*s}});return i.initialize=o=>{e=o},i.setFactors=(o,a,s)=>{t=o,r=H(a,0,1),u=H(s,0,1)},i}function mi(e=.25){let t=[],r=new Set,u=null,i=[0,0],o=s=>{if(i[0]=0,i[1]=0,!u||s.fx!=null||!r.has(s.id))return i;let n=s.x??0,f=s.y??0;return i[0]=H(n,u[0],u[2])-n,i[1]=H(f,u[1],u[3])-f,i},a=(s=>{if(u)for(let n of t){let[f,d]=o(n);f!==0&&(n.vx=(n.vx??0)+f*e),d!==0&&(n.vy=(n.vy??0)+d*e)}});return a.initialize=s=>{t=s},a.setBounds=(s,n)=>{r=s,u=s.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},a.outside=(s=0)=>{if(!u)return!1;for(let n of t){let[f,d]=o(n);if(Math.abs(f)>s||Math.abs(d)>s)return!0}return!1},a}function bu(e,t,r,u){if(!(t>0)||!(e>=1)||!Number.isFinite(r+u))return[];let i=Math.max(r,0),o=Math.max(u,i);if(!(o>0))return[];let a=e*t/(2*Math.PI);if(a<=o||e<4)return[H(a,i,o)];let s=2*Math.PI/(e+e%2),n=o,f=2*o*Math.sin(Math.PI/e);for(let d=0;d<32;d++){let F=i+(o-i)*d/32,c=2*F*Math.sin(s),p=Math.hypot(o-F*Math.cos(s),F*Math.sin(s)),h=Math.min(c,p);h>f&&(f=h,n=F)}return n<o?[o,n]:[o]}function gu(e,t,r){let u=new Map,i=t.length;if(i===0)return u;let o=e.x??0,a=e.y??0,s=t.map(c=>({id:c.id,theta:Math.atan2((c.y??0)-a,(c.x??0)-o)})).sort((c,p)=>c.theta-p.theta),n=2*Math.PI/(r>1?i+i%2:i),f=0,d=0;s.forEach((c,p)=>{f+=Math.cos(c.theta-p*n),d+=Math.sin(c.theta-p*n)});let F=Math.hypot(f,d)>1e-9?Math.atan2(d,f):0;return s.forEach((c,p)=>{u.set(c.id,{angle:F+p*n,ring:r>1?p%2:0})}),u}function pi(e=.1){let t=[],r=null,u=null,i=[],o=[0,0],a=n=>{o[0]=0,o[1]=0;let f=r&&u&&n.fx==null?u.get(n.id):void 0;if(!f||!r)return o;let d=i[f.ring]??i[0]??0;return o[0]=(r.x??0)+Math.cos(f.angle)*d-(n.x??0),o[1]=(r.y??0)+Math.sin(f.angle)*d-(n.y??0),o},s=(n=>{if(!(!r||!u))for(let f of t){let[d,F]=a(f);d!==0&&(f.vx=(f.vx??0)+d*e),F!==0&&(f.vy=(f.vy??0)+F*e)}});return s.initialize=n=>{t=n},s.setRing=(n,f,d)=>{let F=n&&f&&f.size>0&&d.length>0&&d.every(c=>Number.isFinite(c)&&c>=0);r=F?n:null,u=F?f:null,i=F?d:[]},s.outside=(n=0)=>{if(!r||!u)return!1;for(let f of t){let[d,F]=a(f);if(Math.hypot(d,F)>n)return!0}return!1},s}function Eu(e,t,r){let u=Du(t.links,new Set,r.linkStrength),i=e.forceLink(t.links).distance(r.linkDistance).strength((_,x)=>u[x]),o=_u(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),a=fi(r.centreStrength),s=new Set,n=_u(()=>e.forceCollide(_=>Math.max(60,_.radius)).strength(.5)),f=di(),d=pi(),F=mi(),c=null,p=new Set,h=e.forceSimulation(t.nodes).force("charge",o).force("centre",a).force("link",i).force("collide",n).force("settle",f).force("ring",d).force("bounds",F);return h.isolate=(_,x=!0)=>{s=_,a.setFocus(s,null),f.setFactors(s,1,1),F.setBounds(s,c);let R=x?_:new Set;if(R.size===p.size&&[...R].every(I=>p.has(I)))return;p=R;let y=ci(t.nodes,p);o.setGroups(y),n.setGroups(y),u=Du(t.links,p,r.linkStrength),i.strength((I,v)=>u[v])},h.focusCentre=_=>{a.setFocus(s,_)},h.settle=(_,x)=>{f.setFactors(s,_,x)},h.focusBounds=_=>{c=_,F.setBounds(s,c)},h.focusOutOfBounds=(_=0)=>F.outside(_),h.focusRing=(_,x,R)=>{d.setRing(_,x,R)},h.focusOffRing=(_=0)=>d.outside(_),h}function wn(e){return Math.min(e.margin,e.width/2,e.height/2)}function xu(e,t,r){let u=wn(e);return[H(t,u,e.width-u),H(r,u,e.height-u)]}function yu(e,t,r){let u=wn(e),i=1/0;return t>1e-9?i=Math.min(i,(e.width-u-e.cx)/t):t<-1e-9&&(i=Math.min(i,(e.cx-u)/-t)),r>1e-9?i=Math.min(i,(e.height-u-e.cy)/r):r<-1e-9&&(i=Math.min(i,(e.cy-u)/-r)),Math.max(i,1e-6)}function Au(e,t){return Math.max(e==="focus"?.05:1,t)}function Cu(e){return Au(e.mode,e.magnification)}var Ln={m:1,a:0};function Su(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Ln.m=Au(e.mode,t.magnification),Ln.a=Math.min(1,t.amount),Ln)}function pt(e,t){return e*t/((e-1)*t+1)}function Bn(e,t,r){if(e<1)return Math.pow(e,t-1);let u=(e-1)*t+1;return Math.sqrt(e/(u*u)*(r/t))}function ht(e,t,r,u={x:0,y:0,scale:1}){let i=Cu(e),o=Su(e),a=t-e.cx,s=r-e.cy,n=Math.hypot(a,s);if(n<1e-9){let h=_=>_<1?1/_:_;return u.x=e.cx,u.y=e.cy,u.scale=o?oe(h(i),h(o.m),o.a):h(i),u}let f=a/n,d=s/n,F=yu(e,f,d),c=n/F,p;if(e.mode==="focus"){if(c=Math.min(c,1),p=pt(i,c),u.scale=Bn(i,c,p),o){let h=pt(o.m,c);p=oe(p,h,o.a),u.scale=oe(u.scale,Bn(o.m,c,h),o.a)}}else p=pt(i,c),u.scale=Bn(i,c,p);return u.x=e.cx+f*p*F,u.y=e.cy+d*p*F,u}function qt(e,t,r){let u=Cu(e),i=t-e.cx,o=r-e.cy,a=Math.hypot(i,o);if(a<1e-9)return[e.cx,e.cy];let s=i/a,n=o/a,f=yu(e,s,n),d,F=Su(e);if(F){let c=Math.min(a/f,1),p=0,h=1;for(let _=0;_<40;_++){let x=(p+h)/2;oe(pt(u,x),pt(F.m,x),F.a)<c?p=x:h=x}d=(p+h)/2}else if(e.mode==="focus"){let c=Math.min(a/f,1);d=c/(u-(u-1)*c)}else{let c=u>1?u/(u-1)*.999999999:1/0,p=Math.min(a/f,c);d=p/(u-(u-1)*p)}return[e.cx+s*d*f,e.cy+n*d*f]}function Mn(e,t){return!(e>1+1e-9)||!(t>0)?1:H((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Tu(e,t){let r=wn(e),u=H(t,0,1);return[e.cx-u*Math.max(e.cx-r,0),e.cy-u*Math.max(e.cy-r,0),e.cx+u*Math.max(e.width-r-e.cx,0),e.cy+u*Math.max(e.height-r-e.cy,0)]}function Ru(e,t){return t>0?ve(2/3*t,t,e):1}function Kt(e,t,r,u,i,o){let a=Math.max(r-e,0,e-i),s=Math.max(u-t,0,t-o);return Math.hypot(a,s)}function Lu(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var hi=.7;function Bu(e,t){return t>0?1-ve(hi*t,t,e):1}function wu(e){return Math.min(16,.25*e)}var Je=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Mu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Je}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,ku=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Iu=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Pu(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Nu}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n  // A wall is a thin, darker film between two cells.\n  col *= 1.0 - 0.25 * film * fill;\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Te=2048,Nu=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Te}, i / ${Te}), 0);\n}`,Gu=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Je}\n${Nu}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Uu=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Ou=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Je}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Wu=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,zu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Je}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Xu=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Hu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in vec4 a_image;   // image atlas rect u0, v0, u1, v1; all 0 without one\n${Je}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out vec4 v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,ju=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in vec4 v_image;\nuniform float u_aa;\nuniform sampler2D u_images;  // image atlas, premultiplied\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad.\n  vec2 uv = mix(v_image.xy, v_image.zw, clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0));\n  vec4 img = texture(u_images, uv);\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image.z > v_image.x) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Vu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Je}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,$u=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Ie=class{constructor(t,r=64){Gt(this,"stride",t);Gt(this,"data");Gt(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},In=13,Pn=4,Nn=8,Gn=9,Un=17,On=9,Wn=0,Zu=1,be=.001,Di=.8,_i=5,Fi=10,vi=.15,zn=24,bi=0,Yu=1,qu=2,gi=3;function kn(){return{glow:0,field:new Ie(In),cells:new Ie(Pn),lines:new Ie(Nn),arrows:new Ie(Gn),nodes:new Ie(Un)}}function Xn(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[kn(),kn(),kn()],labels:new Ie(On)}}function Qe(e){return Math.sqrt(Math.min(e,2))}var Ei={hideScale:0,labelRadius:0};function Qu(e,t,r,u=Ei){let i=Qe(t.k);for(let o of e){let a=o.screen;ht(r,(o.sim.x??0)*t.k+t.x,(o.sim.y??0)*t.k+t.y,a),a.visibility=Ru(a.scale,u.hideScale),a.scale*=i,a.labelRange=Bu(Math.hypot(a.x-r.cx,a.y-r.cy),u.labelRadius)}}function Hn(e){return e<=1?e:Math.sqrt(e)}function eo(e,t,r,u,i=new Map){if(i.clear(),!(u>0))return i;for(let o of e){if(o.screen.visibility<=be)continue;let a=Math.hypot(o.screen.x-t,o.screen.y-r)-Pe(o);a>=u||i.set(o.sim.id,1-ve(0,u,a))}return i}function to(e,t,r){let u=new Set;for(let i of t)i.active=r!==null&&(i.source.sim.id===r||i.target.sim.id===r),i.active&&(u.add(i.source.sim.id),u.add(i.target.sim.id));r!==null&&u.add(r);for(let i of e)i.active=u.has(i.sim.id);return u}function no(e,t,r){let u=!1,i=o=>{let a=o.active?1:0,s=Dt(o.highlight??0,a,r);o.highlight=s,s!==a&&(u=!0)};for(let o of e)i(o);for(let o of t)i(o);return u}function Dt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Ze(e){return e.highlight===void 0?e.active?1:0:ve(0,1,e.highlight)}function xi(e,t){let r=1-H(t,0,1);return e?[0,r,1]:[r<1-be?1:0,r,0]}function Pe(e){return e.sim.radius*e.screen.scale}function jn(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Pe(e)+4}function ro(e,t,r,u=()=>!0){let i=null,o=1/0;for(let a of e){if(!u(a)||!jn(a,t,r))continue;let s=Math.hypot(t-a.screen.x,r-a.screen.y);s<o&&(i=a,o=s)}return i}function Vn(e,t,r,u=null){return u&&jn(u,t,r)?u:ro(e,t,r)}function yi(e,t,r,u,i,o){let a=i-r,s=o-u,n=a*a+s*s,f=n>0?H(((e-r)*a+(t-u)*s)/n,0,1):0;return Math.hypot(e-(r+f*a),t-(u+f*s))}function Ai(e,t,r){let u=1/0;for(let i of e){if(!i.active)continue;let o=i.source.screen,a=i.target.screen;o.visibility<.5&&a.visibility<.5||(u=Math.min(u,yi(t,r,o.x,o.y,a.x,a.y)))}return u}function uo(e,t,r,u,i,o){return!i||!(o>0)||jn(i,r,u)||!(Ai(t,r,u)<=o)?Vn(e,r,u,i):ro(e,r,u,a=>a.active&&a!==i)??i}function oo(e,t=Xn()){let{nodes:r,links:u,hoveredId:i,options:o,palette:a}=e,s=H(e.hoverAmount??(i!==null?1:0),0,1),n=v=>t.layers[v.active?qu:Yu],f=(v,b)=>{let L=xi(v.active,Ze(v));for(let S=0;S<gi;S++){let D=L[S];D>be&&b(t.layers[S],D)}};t.labelColor=a.dark;let d=e.labelClip;t.labelClip=d&&d.radius>0?[d.x,d.y,d.radius]:[0,0,0];for(let v of t.layers)v.field.reset(),v.cells.reset(),v.lines.reset(),v.arrows.reset(),v.nodes.reset();t.labels.reset();let F=Di*s,c=v=>o.focusOnHover?F*(1-Ze(v)):0,p=jt(a.lightgray,a.light,F),h=jt(a.gray,a.light,F),_=(v,b,L)=>Oe(v,b,p,a.gray,Ze(L)),x=(v,b,L)=>Oe(v,b,h,a.gray,Ze(L)),R=()=>{if(t.lineHalfWidth=o.linkThickness/2,o.linkThickness>0)for(let v of u){if(!v.drawLine)continue;let b=Math.min(v.source.screen.visibility,v.target.screen.visibility);if(b<=be)continue;let L=n(v).lines,S=L.alloc(),D=L.data;D[S]=v.source.screen.x,D[S+1]=v.source.screen.y,D[S+2]=v.target.screen.x,D[S+3]=v.target.screen.y,_(D,S+4,v),D[S+7]=b}};if(o.organic){let v=o.organicStyle==="cells"?"cells":"goo";t.membrane={style:v,blend:_i*o.organicBlend,edgeWidth:Math.max(o.linkThickness,.5)/2},t.layers[bi].glow=0,t.layers[Yu].glow=o.organicGlow,t.layers[qu].glow=0}else t.membrane=null;if(t.membrane){let v=t.membrane.style==="cells",b=v?Math.max(0,o.cellSize??Fi):0,L=jt(a.lightgray,a.gray,.3);t.lineHalfWidth=0;for(let S of r){let D=S.screen.visibility;if(D<=be)continue;let A=c(S),T=Pe(S)+b;f(S,(P,U)=>{let B=P.field.alloc(),C=P.field.data;if(C[B]=0,C[B+1]=S.screen.x,C[B+2]=S.screen.y,C[B+3]=S.screen.x,C[B+4]=S.screen.y,C[B+5]=T,C[B+6]=T,C[B+10]=D,C[B+11]=D,C[B+12]=U,!v){Oe(C,B+7,S.stroke,a.light,A);return}Oe(C,B+7,p,L,Ze(S));for(let O=0;O<3;O++){let j=S.stroke[O]+(a.light[O]-S.stroke[O])*A;C[B+7+O]=C[B+7+O]+(j-C[B+7+O])*vi}let V=P.cells.alloc(),w=P.cells.data;w[V]=S.screen.x,w[V+1]=S.screen.y,w[V+2]=T*D,w[V+3]=0})}for(let S of u){if(!S.drawLine)continue;let D=S.source,A=S.target;D.screen.visibility<=be&&A.screen.visibility<=be||f(S,({field:T},P)=>{let U=T.alloc(),B=T.data;B[U]=1,B[U+1]=D.screen.x,B[U+2]=D.screen.y,B[U+3]=A.screen.x,B[U+4]=A.screen.y,B[U+5]=Pe(D)*.55,B[U+6]=Pe(A)*.55,_(B,U+7,S),B[U+10]=D.screen.visibility,B[U+11]=A.screen.visibility,B[U+12]=P})}}else R();if(o.arrows){let v=2*Math.sqrt(o.linkThickness);for(let b of u){let L=b.source.screen,S=b.target.screen,D=Math.min(L.visibility,S.visibility);if(D<=be)continue;let A=S.x-L.x,T=S.y-L.y,P=Math.hypot(A,T),U=Pe(b.target)+1;if(!(P>U+4*v))continue;let B=A/P,C=T/P,V=n(b).arrows,w=V.alloc(),O=V.data;O[w]=S.x-B*U,O[w+1]=S.y-C*U,O[w+2]=B,O[w+3]=C,O[w+4]=v,x(O,w+5,b),O[w+8]=D}}let y=i===null?void 0:r.find(v=>v.sim.id===i);for(let v of r)v!==y&&Ku(n(v).nodes,v,c(v),a.light);y&&Ku(n(y).nodes,y,c(y),a.light);let I=H(e.labelOpacity??1,0,1);if(I<=be)return t;for(let v of r)v!==y&&Ju(t,v,o,s,I,e.bounds);return y&&Ju(t,y,o,s,I,e.bounds),t}function Ku(e,t,r,u){let i=t.screen.visibility;if(i<=be)return;let o=Pe(t),a=e.alloc(),s=e.data;s[a]=t.screen.x,s[a+1]=t.screen.y,s[a+2]=o,s[a+3]=t.shape,Oe(s,a+4,t.fill,u,r),Oe(s,a+7,t.stroke,u,r),s[a+10]=o*t.strokeFactor,s[a+11]=i,s[a+12]=r;let n=t.image;s[a+13]=n?n.u0:0,s[a+14]=n?n.v0:0,s[a+15]=n?n.u1:0,s[a+16]=n?n.v1:0}function Ju(e,t,r,u,i,o){if(t.image)return;let a=Ze(t),s=Hn(t.screen.scale),n=a<1&&u<1?hu(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-u):0,f=t.screen.labelRange*i*oe(n,1,a);if(f<=be)return;let d=a>0?oe(s,Math.max(s,1),a):s;Ci(e,t,d,f,o)}function Ci(e,t,r,u,i){let o=t.label;if(!o||o.w<=0)return;let a=o.w*r,s=o.h*r,n=Pe(t),f=t.screen.x-a/2,d=t.screen.y+n+5*r;if(i){let x=i.padding;f=H(f,x,Math.max(x,i.width-x-a)),d+s>i.height-x&&(d=t.screen.y-n-5*r-s),d=Math.max(d,x)}let[F,c,p]=e.labelClip;if(p>0&&Kt(F,c,f,d,f+a,d+s)>=p)return;let h=e.labels.alloc(),_=e.labels.data;_[h]=f,_[h+1]=d,_[h+2]=a,_[h+3]=s,_[h+4]=o.u0,_[h+5]=o.v0,_[h+6]=o.u1,_[h+7]=o.v1,_[h+8]=u}var Ti=new Uint32Array(4),Ri=new Float32Array([1]),io=5,ao=["u_size"];function lo(e,t,r){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");for(let[i,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let a=e.createShader(i);if(!a)throw new Error("could not create a WebGL shader");if(e.shaderSource(a,o),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(a));e.attachShader(u,a),e.deleteShader(a)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(u));return u}function so(e,t,r){let u={};for(let i of r)u[i]=e.getUniformLocation(t,i);return u}function co(e,t,r,u){let i=[];function o(v){let b=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,b),e.bufferData(e.ARRAY_BUFFER,new Float32Array(v),e.STATIC_DRAW),i.push(b),b}let a=o([-1,-1,1,-1,-1,1,1,1]),s=o([0,0,1,0,0,1,1,1]),n=o([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function f(v,b,L,S,D,A){let T=lo(e,v,b),P=e.createVertexArray();e.bindVertexArray(P),e.bindBuffer(e.ARRAY_BUFFER,L),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let U=e.createBuffer();i.push(U),e.bindBuffer(e.ARRAY_BUFFER,U);for(let[B,C,V]of D)e.enableVertexAttribArray(B),e.vertexAttribPointer(B,C,e.FLOAT,!1,S*4,V*4),e.vertexAttribDivisor(B,1);return e.bindVertexArray(null),{program:T,vao:P,instances:U,u:so(e,T,[...ao,...A])}}let d=f(Ou,Wu,a,Nn,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),F=f(zu,Xu,n,Gn,[[1,4,0],[2,1,4],[3,4,5]],[]),c=f(Hu,ju,a,Un,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,4,13]],["u_aa","u_images"]),p=f(Vu,$u,s,On,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),h=e.createTexture();e.bindTexture(e.TEXTURE_2D,h),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let _=e.createTexture();e.bindTexture(e.TEXTURE_2D,_),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);function x(v){let b=e.createTexture();return e.bindTexture(e.TEXTURE_2D,b),e.texStorage2D(e.TEXTURE_2D,1,v,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),b}function R(v,b,L){let S=lo(e,v,b);return{program:S,vao:e.createVertexArray(),u:so(e,S,L)}}function y(){let v=[x(e.R32UI),x(e.R32UI)],b=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,b),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let L=!0,S=v.map(A=>{let T=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,T),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,A,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,b),L&&(L=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),T});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!L){for(let A of S)e.deleteFramebuffer(A);for(let A of v)e.deleteTexture(A);return e.deleteRenderbuffer(b),null}let D=R(Gu,Uu,[...ao,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return e.bindVertexArray(D.vao),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),{pass:D,ids:v,fbos:S,depth:b,data:[]}}let I=null;if(u&&e.getExtension("EXT_color_buffer_float")){let v=x(e.RGBA16F),b=x(e.R16F),L=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,L),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,v,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,b,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let S=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),S){let D=f(Mu,ku,a,In,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),A=u==="cells"?y():null,T=["u_field","u_opacity","u_blend","u_dpr","u_glow"];A&&T.push("u_cells","u_first","u_second","u_size","u_wall","u_reach");let P=R(Iu,Pu(!!A),T);I={field:D,fbo:L,texture:v,opacity:b,composite:P,cells:A}}else e.deleteFramebuffer(L),e.deleteTexture(v),e.deleteTexture(b)}return{buffers:i,membrane:I,line:d,arrow:F,node:c,label:p,atlas:h,images:_}}function Li(e,t){for(let o of t.buffers)e.deleteBuffer(o);let r=t.membrane,u=[t.line,t.arrow,t.node,t.label];r&&u.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let o of u)e.deleteProgram(o.program),e.deleteVertexArray(o.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let i=r?.cells;if(i){for(let o of i.fbos)e.deleteFramebuffer(o);for(let o of i.ids)e.deleteTexture(o);for(let o of i.data)o&&e.deleteTexture(o.texture);e.deleteRenderbuffer(i.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function fo(e,t,r,u,i="goo"){let o=Math.max(1,Math.round(t*u)),a=Math.max(1,Math.round(r*u));e.width=o,e.height=a,e.style.width=t+"px",e.style.height=r+"px";let s=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!s)return null;let n=s,f=co(n,o,a,i),d=null,F=null,c=!1;function p(){!f||!d||_(f.atlas,d)}function h(){!f||!F||_(f.images,F)}function _(b,L){n.bindTexture(n.TEXTURE_2D,b),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,L),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}function x(b){b.preventDefault(),f=null}function R(){if(!c)try{f=co(n,o,a,i),p(),h(),v.onRestored?.()}catch(b){console.error("[Graph] Could not restore WebGL:",b)}}e.addEventListener("webglcontextlost",x),e.addEventListener("webglcontextrestored",R);function y(b,L){n.bindBuffer(n.ARRAY_BUFFER,b.instances),n.bufferData(n.ARRAY_BUFFER,L.view(),n.DYNAMIC_DRAW)}function I(b){n.useProgram(b.program),n.uniform2f(b.u.u_size??null,t,r)}let v={get organicSupported(){return!!f?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(b){d=b,p()},setImageAtlas(b){F=b,h()},render(b){if(c||!f||n.isContextLost())return;let L=f,S=1/u;n.viewport(0,0,o,a),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let D=b.membrane,A=Math.max(D?.blend??0,.001);function T(C,V,w){let O=Math.max(1,Math.ceil(w.count/Te)),j=C.data[V];(!j||j.rows<O)&&(j&&n.deleteTexture(j.texture),j={texture:n.createTexture(),rows:Math.max(O,2*(j?.rows??0))},C.data[V]=j,n.bindTexture(n.TEXTURE_2D,j.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Te,j.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,j.texture);let le=Math.floor(w.count/Te),ne=w.count-le*Te;if(le>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,le,n.RGBA,n.FLOAT,w.data,0),ne>0){let et=le*Te*Pn;n.texSubImage2D(n.TEXTURE_2D,0,0,le,ne,1,n.RGBA,n.FLOAT,w.data,et)}return j.texture}function P(C,V,w){let O=T(C,w,V.cells),j=C.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),I(j),n.uniform1i(j.u.u_cells??null,2),n.uniform1i(j.u.u_first??null,3),n.uniform1f(j.u.u_reach??null,zn),n.uniform1f(j.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,O),n.bindVertexArray(j.vao);for(let le of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,C.fbos[le]),n.clearBufferuiv(n.COLOR,0,Ti),n.clearBufferfv(n.DEPTH,0,Ri),V.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,C.ids[le===0?1:0]),n.uniform1f(j.u.u_skipFirst??null,le),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,V.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),O}function U(C,V,w){if(!D)return;n.bindFramebuffer(n.FRAMEBUFFER,C.fbo),n.clear(n.COLOR_BUFFER_BIT);let O=C.field;y(O,V.field),I(O),n.uniform1f(O.u.u_pad??null,7*A+2),n.uniform1f(O.u.u_blend??null,A),n.uniform1f(O.u.u_edge??null,D.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(O.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,V.field.count);let j=C.cells,le=j?P(j,V,w):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let ne=C.composite;n.useProgram(ne.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,C.texture),n.uniform1i(ne.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,C.opacity),n.uniform1i(ne.u.u_opacity??null,1),n.uniform1f(ne.u.u_blend??null,A),n.uniform1f(ne.u.u_dpr??null,u),n.uniform1f(ne.u.u_glow??null,V.glow),j&&le&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,le),n.uniform1i(ne.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,j.ids[0]),n.uniform1i(ne.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,j.ids[1]),n.uniform1i(ne.u.u_second??null,4),n.uniform2f(ne.u.u_size??null,t,r),n.uniform1f(ne.u.u_wall??null,D.edgeWidth),n.uniform1f(ne.u.u_reach??null,zn)),n.bindVertexArray(ne.vao),n.drawArrays(n.TRIANGLES,0,3)}function B(C,V){if(C.field.count>0&&L.membrane&&U(L.membrane,C,V),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),C.lines.count>0){let w=L.line;y(w,C.lines),I(w),n.uniform1f(w.u.u_halfWidth??null,b.lineHalfWidth),n.uniform1f(w.u.u_aa??null,S),n.bindVertexArray(w.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,C.lines.count)}if(C.arrows.count>0){let w=L.arrow;y(w,C.arrows),I(w),n.bindVertexArray(w.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,C.arrows.count)}if(C.nodes.count>0){let w=L.node;y(w,C.nodes),I(w),n.uniform1f(w.u.u_aa??null,S),n.activeTexture(n.TEXTURE0+io),n.bindTexture(n.TEXTURE_2D,L.images),n.uniform1i(w.u.u_images??null,io),n.bindVertexArray(w.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,C.nodes.count)}}if(b.layers.forEach(B),b.labels.count>0&&d){let C=L.label;y(C,b.labels),I(C),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,L.atlas),n.uniform1i(C.u.u_atlas??null,0);let V=b.labelColor;n.uniform3f(C.u.u_color??null,V[0],V[1],V[2]);let w=b.labelClip;n.uniform4f(C.u.u_clip??null,w[0],w[1],w[2],wu(w[2])),n.bindVertexArray(C.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,b.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){c||(c=!0,e.removeEventListener("webglcontextlost",x),e.removeEventListener("webglcontextrestored",R),f&&!n.isContextLost()&&Li(n,f),f=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return v}(function(){var e=.0078125,t=8,r=.01,u=.1,i=1.8,o=1,a=.5,s=.5,n=.12;function f(h,_){return typeof h=="number"&&isFinite(h)?h:_}function d(){var h=uu(),_=Sn();return _&&h.startsWith(_.replace(/^\\//,""))&&(h=h.slice(_.replace(/^\\//,"").length),h.startsWith("/")&&(h=h.slice(1))),h}function F(h){var _=document.querySelector(\'script[src="\'+h+\'"]\');return _?Promise.resolve():new Promise(function(x,R){var y=document.createElement("script");y.src=h,y.crossOrigin="anonymous",y.onload=x,y.onerror=R,document.head.appendChild(y)})}function c(h,_){h.textContent=_,h.style.display="flex",h.style.alignItems="center",h.style.justifyContent="center",h.style.color="var(--gray)",h.style.fontSize="0.9rem"}F("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){p()}).catch(function(h){console.error("[Graph] Failed to load libraries:",h);for(var _=document.querySelectorAll(".graph-container"),x=0;x<_.length;x++)c(_[x],"Graph could not load. Check your network connection.")});function p(){var h=window.d3;if(!h){console.error("[Graph] Libraries not loaded");return}var _="graph-visited",x="graph-hide-tags",R=!1;try{R=localStorage.getItem(x)==="true"}catch{}function y(E){R=E;try{localStorage.setItem(x,E?"true":"false")}catch{}}function I(){Yn(),nt()&&Zt()}var v=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function b(E,K){var G=document.createElement("button");G.type="button",G.className="graph-tags-toggle",G.innerHTML=v,G.setAttribute("aria-pressed",K?"true":"false"),G.setAttribute("aria-label","Hide tags"),G.title=K?"Show tags":"Hide tags",G.addEventListener("click",function(){y(!R),I()}),E.appendChild(G)}var L=null;function S(){return L||(L=fetch(mt("static/graphExternalLinks.json")).then(function(E){return E.ok?E.json():{}}).catch(function(E){return console.warn("[Graph] Could not load external links:",E),{}})),L}var D=null;function A(){return D||(D=fetch(mt("static/graphLinkImages.json")).then(function(E){return E.ok?E.json():{}}).catch(function(E){return console.warn("[Graph] Could not load link images:",E),{}})),D}function T(E){return/^https?:\\/\\//i.test(E)?E:mt(E)}function P(){return new Set(JSON.parse(localStorage.getItem(_)||"[]"))}function U(E){var K=P();K.add(E),localStorage.setItem(_,JSON.stringify(Array.from(K)))}function B(E,K){if(!E)return K;var G=document.createElement("div");G.style.color=E,G.style.position="absolute",G.style.visibility="hidden",document.body.appendChild(G);var Y=getComputedStyle(G).color;return G.remove(),Y||K}function C(E){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(E).catch(function(){}),new Promise(function(K){setTimeout(K,1500)})])}async function V(E,K,G){var Y=ke(K);Y===""&&(Y="index");var We=P();ou(E);function ge(){return G!==void 0&&G!==j}if(ge())return function(){};var se=JSON.parse(E.dataset.cfg||"{}"),he=se.display||{},po=se.forces||{},qn=se.drag,Le=se.hover!==!1,ho=f(se.scale,1),Do=f(se.fontSize,.6),_o=!!se.focusOnHover;function Q(l,m=-1/0,g=1/0){return H(f(he[l],Yt[l]),m,g)}function Kn(l){return typeof he[l]=="boolean"?he[l]:Yt[l]}function Ne(l){return f(po[l],du[l])}var rt={organic:Kn("organic"),organicStyle:he.organicStyle==="goo"||he.organicStyle==="cells"?he.organicStyle:Yt.organicStyle,cellSize:Q("cellSize",0,60),organicBlend:Q("organicBlend",.05,10),organicGlow:Q("organicGlow",0,1),linkThickness:Q("linkThickness",0),arrows:Kn("arrows"),textFadeThreshold:Q("textFadeThreshold"),focusOnHover:_o},Jn=getComputedStyle(document.documentElement),Zn=Jn.getPropertyValue("--bodyFont").trim()||"sans-serif",Qn=Do*15,Fo=C(Qn+"px "+Zn),vo=se.showExternalLinks!==!1?S():Promise.resolve({}),bo=se.showLinkImages!==!1?A():Promise.resolve({}),Qt;try{var er=await fetchData;Qt=new Map;for(var tr in er)Qt.set(ke(tr),er[tr])}catch(l){return console.error("[Graph] Error loading data:",l),function(){}}var nr=!!se.showTags&&se.tagToggle!==!1,rr=nr&&R,go=await vo||{},Eo=await bo||{};if(ge())return function(){};var Ge=Fu({data:Qt,externalLinks:go,slug:Y,depth:se.depth,showTags:!!se.showTags,hideTags:rr,removeTags:se.removeTags||[],nodeSize:Q("nodeSize",0),linkImages:Eo,imageSize:Q("imageSize",.5,5)}),Ue=Ge.nodes,gt=Math.max(0,Ne("linkDistance")),J=Eu(h,Ge,{centreStrength:Tn(Ne("centreForce")),chargeStrength:mu(Ne("repelForce")),linkStrength:Tn(Ne("linkForce")),linkDistance:gt}),xo=J.force("link");J.stop();function ze(l,m){return iu(B(Jn.getPropertyValue(l).trim(),m))}var yo=ze("--secondary","#c792ea"),Ao=ze("--tertiary","#82aaff"),Et={gray:ze("--gray","#6c6c6c"),lightgray:ze("--lightgray","#d4d4d4"),dark:ze("--dark","#1a1a1a"),light:ze("--light","#f5f5f5")};if(await Fo,ge())return J.stop(),function(){};var re=E.offsetWidth,ue=E.offsetHeight||250,en=window.devicePixelRatio||1,q=document.createElement("canvas");q.style.display="block",q.style.touchAction="none",E.appendChild(q);var Ee=null;try{Ee=fo(q,re,ue,en,rt.organic?rt.organicStyle:null)}catch(l){console.error("[Graph] Could not set up WebGL2:",l)}if(!Ee)return J.stop(),q.remove(),c(E,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};rt.organic=rt.organic&&Ee.organicSupported,nr&&b(E,rr);var ee=he.lens==="focus"||he.lens==="scroll"?he.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",ye=Q("lensMagnification",1,16),ur=Q("lensReach",0),or=Q("lensPull",0,.9),ir=ur>0?1-or:1,Co=Q("lensTransition",0),xt=Q("lensSpread",0,200),tn=Q("lensSpot",0,200),_e=null;ee==="scroll"&&tn>0&&(_e=document.createElement("div"),_e.className="graph-lens-spot",_e.setAttribute("aria-hidden","true"),_e.style.width=2*tn+"px",_e.style.height=2*tn+"px",_e.style.left=q.offsetLeft+re/2+"px",_e.style.top=q.offsetTop+ue/2+"px",q.style.position="relative",E.insertBefore(_e,q));var So=Q("hoverLinkSlack",0),ar=Q("hoverShift",0,4),lr=Q("hoverFade",0),To=Math.max(0,Ne("hoverRestHold")),Ro=Math.max(0,Ne("hoverFocusHold")),sr=Math.max(0,Ne("hoverSettleFade")),cr=Q("lensLinkPull",0,.9),Lo=Q("lensLinkPullRadius",0),Bo=Math.min(.9,cr*i),nn=Q("lensInset",0,Math.min(re,ue)/3),yt={hideScale:Q("lensHideScale",0,1),labelRadius:Q("lensLabelRadius",0)},wo=1-Q("lensSmoothing",0,.95),rn=Mn(ye,o),Mo=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Xe=!1,At=0,fr=fu(Ue.map(function(l){return l.text}),Qn,Zn,en,Ee.maxTextureSize,Hn(ye*Qe(2)));Ee.setLabelAtlas(fr.canvas);for(var Fe=[],ut=new Map,Ct=0;Ct<Ue.length;Ct++){var Ae=Ue[Ct],dr=Ae.id===Y||Ae.external?yo:We.has(Ae.id)||Ae.tag?Ao:Et.gray,mr=Ae.tag||Ae.external,pr={sim:Ae,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:Ae.external?Zu:Wn,fill:mr?Et.light:dr,stroke:dr,strokeFactor:mr?.25:0,label:fr.rects[Ct],active:!1,highlight:0};Fe.push(pr),ut.set(Ae.id,pr)}var ot=Fe.filter(function(l){return!!l.sim.image}),hr=ot.map(function(){return null}),un=!1;ot.forEach(function(l,m){cu(T(l.sim.image)).then(function(g){Fn||!g||(hr[m]=g,un=!0)})});function ko(){for(var l=0,m=0;m<ot.length;m++)l=Math.max(l,ot[m].sim.radius);var g=[],k=[];hr.forEach(function(W,$){W&&(g.push(W),k.push(ot[$]))});var N=su(g,lu(l*ye*Qe(2),en),Ee.maxTextureSize);N&&(Ee.setImageAtlas(N.canvas),k.forEach(function(W,$){var te=N.rects[$];te&&(W.image=te,W.shape=Wn,W.fill=Et.light,W.strokeFactor=n)}))}for(var on=0,an=0;an<Ue.length;an++)on=Math.max(on,Ue[an].radius);var St=Ge.links.map(function(l){var m=Ge.linkKeys.has(l.target.id+`\n`+l.source.id);return{source:ut.get(l.source.id),target:ut.get(l.target.id),drawLine:!(m&&l.source.id.localeCompare(l.target.id)<0),active:!1,highlight:0}}),M={mode:ee,width:re,height:ue,margin:nn,cx:re/2,cy:ue/2,magnification:ee==="focus"?1:ye,mix:ee==="focus"?{magnification:ye,amount:0}:null},it=[re/2,ue/2],Be=1,at=ee==="focus"?0:1,He=at,lt=new Map,st=Ge.links.map(function(){return gt}),ln=st.slice(),je=!0,Dr=!0,z={k:1,x:re/2,y:ue/2},Tt=!0,De=null,ie=[0,0],xe=null,sn=!1;function cn(){for(var l={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},m=0;m<Ue.length;m++){var g=Ue[m];g.x<l.minX&&(l.minX=g.x),g.x>l.maxX&&(l.maxX=g.x),g.y<l.minY&&(l.minY=g.y),g.y>l.maxY&&(l.maxY=g.y)}return l}function Rt(){var l=cn();return isFinite(l.minX)?[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2]:[0,0]}function _r(l,m){var g=2*(nn+Math.min(m,Math.min(re,ue)/8)),k=Math.max(re-g,1)/Math.max(l.maxX-l.minX,1),N=Math.max(ue-g,1)/Math.max(l.maxY-l.minY,1);return H(Math.min(k,N,1)*ho,e,t)}var Ve=null;function fn(){return Ve||(Ve=Io()),Ve}function Io(){var l=cn();if(!isFinite(l.minX))return{k:1,x:re/2,y:ue/2};var m=_r(l,0);m=_r(l,on*Qe(m));var g=ee==="scroll"&&De?De:[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2];return{k:m,x:re/2-m*g[0],y:ue/2-m*g[1]}}function Po(l){var m=Tt?1:1-Math.pow(1-wo,l/16.666666666666668),g=Tt?1:l/Co,k=!1,N=.15;if(Tt)z=fn(),k=!0;else if(ee==="scroll"){if(xe&&!X){var W=De||Rt(),$=vr([xe.x,xe.y]),te=oe(W[0],$[0],m),me=oe(W[1],$[1],m);Math.hypot($[0]-te,$[1]-me)*z.k*ye<.5&&(te=$[0],me=$[1],xe.id===void 0?xe=null:sn||(sn=!0,Le&&we(xe.id))),De=[te,me]}var pe=oe(z.k,fn().k,N),ft=De||Rt();k=Fr(pe,re/2-pe*ft[0],ue/2-pe*ft[1])}else if(!(fe||ae!==null)){var vn=fn(),Xo=oe(z.k,vn.k,N);k=Fr(Xo,oe(z.x,vn.x,N),oe(z.y,vn.y,N))}if(ee==="focus"){var kr=xu(M,it[0],it[1]),Ir=fe?1:m,Pr=oe(M.cx,kr[0],Ir),Nr=oe(M.cy,kr[1],Ir),Nt=oe(M.magnification,Be,m);Math.abs(Nt-Be)<.001&&(Nt=Be);var Gr=Dt(at,He,g);(Math.abs(Pr-M.cx)>.01||Math.abs(Nr-M.cy)>.01||Gr!==at||Nt!==M.magnification)&&(k=!0),M.cx=Pr,M.cy=Nr,at=Gr,M.magnification=Nt,M.mix.amount=ve(0,1,at)}else if(!X&&(ie[0]!==0||ie[1]!==0)){br(ie[0]*l,ie[1]*l);var Ur=Math.pow(.94,l/16);ie[0]*=Ur,ie[1]*=Ur,Math.hypot(ie[0],ie[1])<.01&&(ie=[0,0]),k=!0}var Ho=!Mo||Xe||X?1:0,Or=Dt(At,Ho,g);return Or!==At&&(k=!0),At=Or,Tt=!1,k}function Fr(l,m,g){var k=Math.abs(l-z.k)>z.k*1e-4||Math.abs(m-z.x)>.01||Math.abs(g-z.y)>.01;return z={k:l,x:m,y:g},k}function vr(l){var m=cn();return isFinite(m.minX)?[H(l[0],m.minX,m.maxX),H(l[1],m.minY,m.maxY)]:l}function br(l,m){De||(De=Rt());var g=1/(z.k*ye),k=[De[0]-l*g,De[1]-m*g];De=vr(k),De[0]!==k[0]&&(ie[0]=0),De[1]!==k[1]&&(ie[1]=0)}function Lt(l,m){var g=qt(M,l,m);return[(g[0]-z.x)/z.k,(g[1]-z.y)/z.k]}var ae=null,ce=!0,X=null,fe=null,gr=!1,$e=null,dn=new Set,de=null,Ye=null,Ce=null,Bt=0,Er=!1,mn=0;Ee.onRestored=function(){ce=!0};function ct(){return ae!==null&&ut.get(ae)||null}function wt(l){J.alpha()<l&&J.alpha(l)}function pn(){var l=ct(),m=fe||(l?l.sim:null);$e&&$e!==m&&($e.fx=null,$e.fy=null),m&&m!==$e&&(m.fx=m.x,m.fy=m.y),$e=m,J.isolate(dn,!fe),J.focusCentre(Ce),J.alphaTarget(fe?.3:l?.18:0),mn=performance.now()}function we(l){if(l!==ae){ae=l,dn=to(Fe,St,l);var m=ct();Ce=m&&isFinite(m.sim.x)&&isFinite(m.sim.y)?[m.sim.x,m.sim.y]:null,ee==="scroll"&&l!==null&&!De&&(De=Rt()),de=Wo(ct()),wr(),pn(),wt(.2),je=!0,ee==="focus"&&(q.style.cursor=l!==null?"pointer":""),ce=!0}}function No(l,m){var g=re/2,k=ue/2;if(!(Math.hypot(m[0]-g,m[1]-k)<=Math.hypot(l[0]-g,l[1]-k))){var N=Lt(l[0],l[1]),W=Lt(m[0],m[1]),$=(N[0]-W[0])*ar,te=(N[1]-W[1])*ar;if(!(!isFinite($)||!isFinite(te)||$===0&&te===0)){for(var me=0;me<Fe.length;me++)if(Fe[me].active){var pe=Fe[me].sim;pe.x+=$,pe.y+=te,pe.fx!=null&&(pe.fx+=$),pe.fy!=null&&(pe.fy+=te)}Ve=null,Ce&&(Ce=[Ce[0]+$,Ce[1]+te],J.focusCentre(Ce)),je=!0,ce=!0}}}function xr(l){l.external?window.open(l.id,"_blank","noopener,noreferrer"):window.location.href=mt(l.id)}function hn(l){var m=q.getBoundingClientRect();return[l.clientX-m.left,l.clientY-m.top]}function Mt(l){return Vn(Fe,l[0],l[1],ct())}function Dn(l){var m=uo(Fe,St,l[0],l[1],ct(),So);return m?m.sim.id:null}function yr(){return Dn([M.cx,M.cy])}function Ar(l){if(!(X||l.pointerType==="mouse"&&l.button!==0)){var m=hn(l);Ye=m,l.pointerType!=="touch"&&(Xe=!0);var g=Mt(m);if(X={id:l.pointerId,start:m,last:m,lastTime:l.timeStamp,startTime:l.timeStamp,moved:!1,openable:ee!=="scroll"?null:Le?ae:yr()},ie=[0,0],q.setPointerCapture)try{q.setPointerCapture(l.pointerId)}catch{}ee==="focus"?(it=m,He=1,Be=ir,g&&qn&&l.pointerType!=="touch"&&(fe=g.sim,pn(),wt(.3)),we(g?g.sim.id:null)):(xe=null,gr=!0,_e&&_e.classList.add("active","touched"),ce=!0)}}function Cr(l){var m=hn(l),g=Ye;if(Ye=m,!X||l.pointerId!==X.id){if(l.pointerType==="touch")return;if(Xe||(ce=!0),Xe=!0,!Le||ee==="scroll"){q.style.cursor=Mt(m)?"pointer":"";return}var k=ae;we(Dn(m)),g&&ae!==null&&ae===k&&No(g,m);return}var N=m[0]-X.last[0],W=m[1]-X.last[1],$=Math.max(l.timeStamp-X.lastTime,1);X.last=m,X.lastTime=l.timeStamp,Math.hypot(m[0]-X.start[0],m[1]-X.start[1])>6&&(X.moved=!0),ee==="focus"?it=m:X.moved&&qn&&(br(N,W),ie=[.7*ie[0]+.3*N/$,.7*ie[1]+.3*W/$]),ce=!0}function kt(l){if(!(!X||l.pointerId!==X.id)){var m=hn(l),g=!X.moved&&l.timeStamp-X.startTime<500;l.timeStamp-X.lastTime>80&&(ie=[0,0]);var k=X.openable;if(_e&&_e.classList.remove("active"),fe=null,pn(),X=null,ee==="focus"&&l.pointerType!=="mouse"&&(He=0,Be=1),l.type==="pointerup"&&g){var N=Mt(m);if(ee==="focus")N&&xr(N.sim);else if(N&&N.sim.id===k)xr(N.sim);else if(N)xe=N.sim,sn=!1;else{var W=Lt(m[0],m[1]);isFinite(W[0])&&isFinite(W[1])&&(xe={x:W[0],y:W[1]})}xe&&(ie=[0,0])}ee==="scroll"?Le||we(null):(l.pointerType==="touch"||!Le)&&we(null),(!Le||ee==="scroll")&&l.pointerType!=="touch"&&Mt(m)&&(q.style.cursor="pointer"),ce=!0}}function Sr(l){X||l.pointerType==="touch"||(Ye=null,Xe=!1,ce=!0,ee==="scroll"?q.style.cursor="":we(null))}function Tr(l){if(!(ee!=="focus"||l.pointerType==="touch")&&!(X&&l.pointerId===X.id)){var m=q.getBoundingClientRect(),g=Kt(l.clientX,l.clientY,m.left,m.top,m.left+m.width,m.top+m.height),k=g>0?1-or*Lu(g,ur):ir,N=g>0?0:1;k===Be&&k===1&&N===He||(it=[l.clientX-m.left,l.clientY-m.top],Be=k,He=N,ce=!0)}}function Rr(){X||(Xe=!1,He=0,Be=1,ce=!0)}q.addEventListener("pointerdown",Ar),q.addEventListener("pointermove",Cr),q.addEventListener("pointerup",kt),q.addEventListener("pointercancel",kt),q.addEventListener("pointerleave",Sr),window.addEventListener("pointermove",Tr,{passive:!0}),document.documentElement.addEventListener("mouseleave",Rr);var Lr=Xn(),_n={x:M.cx,y:M.cy,radius:yt.labelRadius},It={nodes:Fe,links:St,hoveredId:null,options:rt,palette:Et,bounds:{width:re,height:ue,padding:4},labelClip:_n,labelOpacity:0,hoverAmount:0};function Go(){if(ae===null||!(z.k>0)){J.focusBounds(null);return}var l=Tu(M,de?Math.max(rn,de.keep):rn);J.focusBounds([(l[0]-z.x)/z.k,(l[1]-z.y)/z.k,(l[2]-z.x)/z.k,(l[3]-z.y)/z.k])}function Uo(l){var m=re<=ue?ht(M,M.cx+l,M.cy):ht(M,M.cx,M.cy+l);return Math.hypot(m.x-M.cx,m.y-M.cy)}function Oo(l){var m=re<=ue?qt(M,M.cx+l,M.cy):qt(M,M.cx,M.cy+l);return Math.hypot(m[0]-M.cx,m[1]-M.cy)}function Wo(l){if(ee!=="scroll"||!Le||!(xt>0)||!l)return null;var m=[];dn.forEach(function(te){var me=ut.get(te);me&&te!==l.sim.id&&m.push(me.sim)});var g=l.sim.radius*ye*Qe(z.k)+.75*xt,k=yt.hideScale>0?Mn(ye,yt.hideScale):.9,N=Math.max(Uo(.95*Math.max(rn,k)*Br()),g+xt),W=bu(m.length,xt,g,N);if(W.length===0)return null;var $=W.map(Oo);return{hub:l.sim,slots:gu(l.sim,m,W.length),radii:$,world:W.map(function(){return 0}),keep:Math.min(1,1.05*$[0]/Br())}}function Br(){return Math.max(Math.min(re,ue)/2-Math.min(nn,re/2,ue/2),1)}function wr(){if(!de||!(z.k>0)){J.focusRing(null,null,[]);return}for(var l=0;l<de.radii.length;l++)de.world[l]=de.radii[l]/z.k;J.focusRing(de.hub,de.slots,de.world)}function zo(){if(je){je=!1;var l=ae!==null?Bo:cr*(M.mix?M.mix.amount:1),m=!!de&&z.k>0;if(!(l===0&&Dr&&!m)){lt.clear(),ae!==null?lt.set(ae,1):l>0&&eo(Fe,M.cx,M.cy,Lo,lt);for(var g=0,k=0;k<Ge.links.length;k++){var N=Ge.links[k],W=null;m&&(N.source===de.hub?W=de.slots.get(N.target.id):N.target===de.hub&&(W=de.slots.get(N.source.id)));var $=W?de.world[W.ring]:vu(gt,l,lt.get(N.source.id)||0,lt.get(N.target.id)||0);ln[k]=$,g=Math.max(g,Math.abs($-st[k]))}if(g>r*Math.max(gt,1)){var te=st;st=ln,ln=te,Dr=l===0&&!m,xo.distance(function(me,pe){return st[pe]}),wt(u)}}}}var Fn=!1,Pt=performance.now();function Mr(l){if(!Fn){var m=H((l||performance.now())-Pt,0,50);if(Pt=l||performance.now(),Po(m)&&(ce=!0,je=!0),fe&&X){var g=Lt(X.last[0],X.last[1]),k=Math.hypot(g[0]-fe.x,g[1]-fe.y);k>s/Math.max(z.k,1e-9)&&(mn=Pt,wt(.3)),fe.fx=fe.x=g[0],fe.fy=fe.y=g[1],Ve=null,Ce=[g[0],g[1]],J.focusCentre(Ce),ce=!0}var N=!1;if(Go(),wr(),ae!==null||fe){var W=Pt-mn,$=Rn(W,Ro,sr),te=fe?$:Rn(W,To,sr);J.settle($,te);var me=a/Math.max(z.k,1e-9);N=$===0&&te===0&&!J.focusOutOfBounds(me)&&!J.focusOffRing(me)}else J.settle(1,1);if(!N&&J.alpha()>=J.alphaMin()&&(J.tick(),Ve=null,ce=!0,je=!0),un&&(un=!1,ko(),ce=!0),ce||Er){ce=!1,Qu(Fe,z,M,yt),ee==="scroll"?gr&&(Le||X)&&we(yr()):ae!==null&&Ye&&!X&&we(Dn(Ye));var pe=lr>0?m/lr:1,ft=ae!==null?1:0;Bt=Dt(Bt,ft,pe),Er=no(Fe,St,pe)||Bt!==ft,It.hoveredId=ae,It.hoverAmount=ve(0,1,Bt),_n.x=M.cx,_n.y=M.cy,It.labelOpacity=ve(0,1,At),oo(It,Lr),Ee.render(Lr)}zo(),requestAnimationFrame(Mr)}}return Mr(),function(){Fn=!0,J.stop(),q.removeEventListener("pointerdown",Ar),q.removeEventListener("pointermove",Cr),q.removeEventListener("pointerup",kt),q.removeEventListener("pointercancel",kt),q.removeEventListener("pointerleave",Sr),window.removeEventListener("pointermove",Tr),document.documentElement.removeEventListener("mouseleave",Rr),Ee.destroy()}}var w=[],O=[],j=0,le=0;function ne(){for(var E=0;E<w.length;E++)w[E]();w=[]}function et(){le++;for(var E=0;E<O.length;E++)O[E]();O=[]}var Re=[],tt=[],_t=null,Ft=null,vt=null;function mo(E,K){for(var G=E.composedPath?E.composedPath():[E.target],Y=0;Y<G.length;Y++)if(G[Y].matches&&G[Y].matches(K))return!0;return!1}function Jt(){et();for(var E=0;E<Re.length;E++){Re[E].classList.remove("active");var K=Re[E].closest(".sidebar");K&&(K.style.zIndex="")}}function nt(){for(var E=0;E<Re.length;E++)if(Re[E].classList.contains("active"))return!0;return!1}function Zt(){et();for(var E=le,K=d(),G=0;G<Re.length;G++){var Y=Re[G];Y.classList.add("active");var We=Y.closest(".sidebar");We&&(We.style.zIndex="1");var ge=Y.querySelector(".global-graph-container");ge&&(function(se){V(se,K,void 0).then(function(he){E!==le?he():O.push(he)}).catch(function(he){console.error("[Graph] Global render error:",he)})})(ge)}}function $n(){nt()?Jt():Zt()}function Yn(){ne();var E=++j,K=d();U(K);for(var G=document.querySelectorAll(".graph-container"),Y=0;Y<G.length;Y++)(function(We){V(We,K,E).then(function(ge){E===j&&w.push(ge)}).catch(function(ge){console.error("[Graph] Local render error:",ge)})})(G[Y])}function bt(E){var K=E.detail?E.detail.url:d();if(U(ke(K)),Yn(),Re=Array.from(document.querySelectorAll(".global-graph-outer")),vt)for(var G=0;G<tt.length;G++)tt[G].removeEventListener("click",vt);tt=Array.from(document.querySelectorAll(".global-graph-icon")),vt=function(){$n()};for(var G=0;G<tt.length;G++)tt[G].addEventListener("click",vt);_t&&document.removeEventListener("click",_t),_t=function(Y){nt()&&!mo(Y,".global-graph-container, .global-graph-icon")&&Jt()},document.addEventListener("click",_t),Ft&&document.removeEventListener("keydown",Ft),Ft=function(Y){if(Y.key==="Escape"){nt()&&Jt();return}Y.key==="g"&&(Y.ctrlKey||Y.metaKey)&&!Y.shiftKey&&(Y.preventDefault(),$n())},document.addEventListener("keydown",Ft),nt()&&Zt()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){bt({detail:{url:d()}})}):bt({detail:{url:d()}}),document.addEventListener("prenav",function(){ne(),et()}),document.addEventListener("nav",bt),document.addEventListener("render",bt),document.addEventListener("themechange",I)}})();\n';

// src/components/scripts/obsidian.ts
var defaultDisplayOptions = {
  arrows: false,
  textFadeThreshold: 0,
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
    showLinkImages: true,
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
    showLinkImages: true,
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
var externalLinksSlug = "static/graphExternalLinks";
var linkImagesSlug = "static/graphLinkImages";
var httpUrl = /^https?:\/\//i;
var otherScheme = /^([a-z][a-z\d+\-.]*:|\/\/)/i;
function pageUrl(slug2) {
  return "https://quartz.invalid/" + simplifySlug(slug2).replace(/^\/+/, "");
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
  return typeof alt === "string" ? alt.replace(/\s+/g, " ").trim() : "";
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
  if (httpUrl.test(href)) return href.split("#")[0] ?? href;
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
  for (const [tree, file] of content) {
    const data = file.data ?? {};
    if (data.unlisted === true || !data.slug) continue;
    for (const [target, src] of collectLinkImages(tree, data.slug)) {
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
    const url = href.split("#")[0] ?? href;
    if (links.has(url)) return;
    const text = textContent(el).replace(/\s+/g, " ").trim() || imageAlt(el);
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
  const graphs = [opts?.localGraph, opts?.globalGraph];
  const externalEnabled = graphs.some((g2) => g2?.showExternalLinks !== false);
  const imagesEnabled = graphs.some((g2) => g2?.showLinkImages !== false);
  async function write(ctx, slug2, data) {
    const fp = joinSegments(ctx.argv.output, slug2 + ".json");
    await fs.mkdir(path.dirname(fp), { recursive: true });
    await fs.writeFile(fp, JSON.stringify(data));
    return fp;
  }
  const emitAll = async (ctx, content) => {
    const written = [];
    if (externalEnabled) {
      written.push(await write(ctx, externalLinksSlug, buildExternalLinksIndex(content)));
    }
    if (imagesEnabled) {
      written.push(await write(ctx, linkImagesSlug, buildLinkImagesIndex(content)));
    }
    return written;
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