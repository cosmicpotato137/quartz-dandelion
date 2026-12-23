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
var graph_default = ".graph-tags-toggle, .graph > .graph-outer > .global-graph-icon {\n  cursor: pointer;\n  background: none;\n  border: none;\n  color: var(--dark);\n  opacity: 0.5;\n  width: 24px;\n  height: 24px;\n  position: absolute;\n  padding: 0.2rem;\n  margin: 0.3rem;\n  top: 0;\n  right: 0;\n  border-radius: 4px;\n  transition: background-color 0.5s ease;\n}\n.graph-tags-toggle:hover, .graph > .graph-outer > .global-graph-icon:hover {\n  background-color: var(--lightgray);\n}\n\n.graph > h3 {\n  font-size: 1rem;\n  margin: 0;\n}\n.graph > .graph-outer {\n  border-radius: 5px;\n  border: 1px solid var(--lightgray);\n  box-sizing: border-box;\n  height: 250px;\n  margin: 0.5em 0;\n  position: relative;\n  overflow: hidden;\n}\n.graph > .graph-outer .graph-tags-toggle {\n  right: calc(24px + 0.3rem);\n}\n.graph > .global-graph-outer {\n  position: fixed;\n  z-index: 9999;\n  left: 0;\n  top: 0;\n  width: 100vw;\n  height: 100%;\n  backdrop-filter: blur(4px);\n  display: none;\n  overflow: hidden;\n}\n.graph > .global-graph-outer.active {\n  display: inline-block;\n}\n.graph > .global-graph-outer > .global-graph-container {\n  border: 1px solid var(--lightgray);\n  background-color: var(--light);\n  border-radius: 5px;\n  box-sizing: border-box;\n  position: fixed;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  width: min(80vw, 80vh);\n  height: min(80vw, 80vh);\n  max-width: 100vw;\n  max-height: 100vh;\n}\n@media all and (max-width: 800px) {\n  .graph > .global-graph-outer > .global-graph-container {\n    width: min(90vw, 80vh);\n    height: min(90vw, 80vh);\n  }\n}\n\n.graph-container {\n  width: 100%;\n  height: 100%;\n  position: relative;\n}\n\n.graph-tags-toggle > svg {\n  display: block;\n  width: 100%;\n  height: 100%;\n}\n.graph-tags-toggle .graph-tags-toggle-slash {\n  display: none;\n}\n.graph-tags-toggle[aria-pressed=true] .graph-tags-toggle-slash {\n  display: inline;\n}";

// src/components/scripts/graph.inline.ts
var graph_inline_default = 'var Fo=Object.defineProperty;var _o=(e,t,r)=>t in e?Fo(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var yt=(e,t,r)=>_o(e,typeof t!="symbol"?t+"":t,r);var ri=Object.hasOwnProperty;var yr,Y,Ar,vo,Ce,br,Cr,Sr,Jt,Ct,tt,Tr,tn,Qt,en,bo,Br={},Tt=[],Eo=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Rt=Array.isArray;function Ee(e,t){for(var r in t)e[r]=t[r];return e}function nn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Zt(e,t,r,u,i){var o={type:e,props:t,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Ar,__i:-1,__u:0};return i==null&&Y.vnode!=null&&Y.vnode(o),o}function Ve(e){return e.children}function St(e,t){this.props=e,this.context=t}function ze(e,t){if(t==null)return e.__?ze(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?ze(e):null}function xo(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,u=[],i=[],o=Ee({},t);o.__v=t.__v+1,Y.vnode&&Y.vnode(o),kr(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,u,r??ze(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,Ao(u,o,i),t.__e=t.__=null,o.__e!=r&&Rr(o)}}function Rr(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Rr(e)}function Er(e){(!e.__d&&(e.__d=!0)&&Ce.push(e)&&!Bt.__r++||br!=Y.debounceRendering)&&((br=Y.debounceRendering)||Cr)(Bt)}function Bt(){try{for(var e,t=1;Ce.length;)Ce.length>t&&Ce.sort(Sr),e=Ce.shift(),t=Ce.length,xo(e)}finally{Ce.length=Bt.__r=0}}function Lr(e,t,r,u,i,o,a,l,n,f,m){var g,s,d,h,b,y,R,v=u&&u.__k||Tt,T=t.length;for(n=go(r,t,v,n,T),g=0;g<T;g++)(d=r.__k[g])!=null&&(s=d.__i!=-1&&v[d.__i]||Br,d.__i=g,y=kr(e,d,s,i,o,a,l,n,f,m),h=d.__e,d.ref&&s.ref!=d.ref&&(s.ref&&rn(s.ref,null,d),m.push(d.ref,d.__c||h,d)),b==null&&h!=null&&(b=h),(R=!!(4&d.__u))||s.__k===d.__k?(n=wr(d,n,e,R),R&&s.__e&&(s.__e=null)):typeof d.type=="function"&&y!==void 0?n=y:h&&(n=h.nextSibling),d.__u&=-7);return r.__e=b,n}function go(e,t,r,u,i){var o,a,l,n,f,m=r.length,g=m,s=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=Zt(null,a,null,null,null):Rt(a)?a=e.__k[o]=Zt(Ve,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=Zt(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,n=o+s,a.__=e,a.__b=e.__b+1,l=null,(f=a.__i=yo(a,r,n,g))!=-1&&(g--,(l=r[f])&&(l.__u|=2)),l==null||l.__v==null?(f==-1&&(i>m?s--:i<m&&s++),typeof a.type!="function"&&(a.__u|=4)):f!=n&&(f==n-1?s--:f==n+1?s++:(f>n?s--:s++,a.__u|=4))):e.__k[o]=null;if(g)for(o=0;o<m;o++)(l=r[o])!=null&&(2&l.__u)==0&&(l.__e==u&&(u=ze(l)),Ir(l,l));return u}function wr(e,t,r,u){var i,o;if(typeof e.type=="function"){for(i=e.__k,o=0;i&&o<i.length;o++)i[o]&&(i[o].__=e,t=wr(i[o],t,r,u));return t}e.__e!=t&&(u&&(t&&e.type&&!t.parentNode&&(t=ze(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function yo(e,t,r,u){var i,o,a,l=e.key,n=e.type,f=t[r],m=f!=null&&(2&f.__u)==0;if(f===null&&l==null||m&&l==f.key&&n==f.type)return r;if(u>(m?1:0)){for(i=r-1,o=r+1;i>=0||o<t.length;)if((f=t[a=i>=0?i--:o++])!=null&&(2&f.__u)==0&&l==f.key&&n==f.type)return a}return-1}function xr(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Eo.test(t)?r:r+"px"}function At(e,t,r,u,i){var o,a;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(t in u)r&&t in r||xr(e.style,t,"");if(r)for(t in r)u&&r[t]==u[t]||xr(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace(Tr,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=r,r?u?r[tt]=u[tt]:(r[tt]=tn,e.addEventListener(t,o?en:Qt,o)):e.removeEventListener(t,o?en:Qt,o);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function gr(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Ct]==null)t[Ct]=tn++;else if(t[Ct]<r[tt])return;return r(Y.event?Y.event(t):t)}}}function kr(e,t,r,u,i,o,a,l,n,f){var m,g,s,d,h,b,y,R,v,T,F,D,x,_,S,N,w=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),o=[l=t.__e=r.__e]),(m=Y.__b)&&m(t);e:if(typeof w=="function"){g=a.length;try{if(v=t.props,T=w.prototype&&w.prototype.render,F=(m=w.contextType)&&u[m.__c],D=m?F?F.props.value:m.__:u,r.__c?R=(s=t.__c=r.__c).__=s.__E:(T?t.__c=s=new w(v,D):(t.__c=s=new St(v,D),s.constructor=w,s.render=So),F&&F.sub(s),s.state||(s.state={}),s.__n=u,d=s.__d=!0,s.__h=[],s._sb=[]),T&&s.__s==null&&(s.__s=s.state),T&&w.getDerivedStateFromProps!=null&&(s.__s==s.state&&(s.__s=Ee({},s.__s)),Ee(s.__s,w.getDerivedStateFromProps(v,s.__s))),h=s.props,b=s.state,s.__v=t,d)T&&w.getDerivedStateFromProps==null&&s.componentWillMount!=null&&s.componentWillMount(),T&&s.componentDidMount!=null&&s.__h.push(s.componentDidMount);else{if(T&&w.getDerivedStateFromProps==null&&v!==h&&s.componentWillReceiveProps!=null&&s.componentWillReceiveProps(v,D),t.__v==r.__v||!s.__e&&s.shouldComponentUpdate!=null&&s.shouldComponentUpdate(v,s.__s,D)===!1){t.__v!=r.__v&&(s.props=v,s.state=s.__s,s.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(A){A&&(A.__=t)}),Tt.push.apply(s.__h,s._sb),s._sb=[],s.__h.length&&a.push(s);break e}s.componentWillUpdate!=null&&s.componentWillUpdate(v,s.__s,D),T&&s.componentDidUpdate!=null&&s.__h.push(function(){s.componentDidUpdate(h,b,y)})}if(s.context=D,s.props=v,s.__P=e,s.__e=!1,x=Y.__r,_=0,T)s.state=s.__s,s.__d=!1,x&&x(t),m=s.render(s.props,s.state,s.context),Tt.push.apply(s.__h,s._sb),s._sb=[];else do s.__d=!1,x&&x(t),m=s.render(s.props,s.state,s.context),s.state=s.__s;while(s.__d&&++_<25);s.state=s.__s,s.getChildContext!=null&&(u=Ee(Ee({},u),s.getChildContext())),T&&!d&&s.getSnapshotBeforeUpdate!=null&&(y=s.getSnapshotBeforeUpdate(h,b)),S=m!=null&&m.type===Ve&&m.key==null?Pr(m.props.children):m,l=Lr(e,Rt(S)?S:[S],t,r,u,i,o,a,l,n,f),s.base=t.__e,t.__u&=-161,s.__h.length&&a.push(s),R&&(s.__E=s.__=null)}catch(A){if(a.length=g,t.__v=null,n||o!=null){if(A.then){for(t.__u|=n?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;o!=null&&(o[o.indexOf(l)]=null),t.__e=l}else if(o!=null)for(N=o.length;N--;)nn(o[N])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),A.then||Mr(t),Y.__e(A,t,r)}}else o==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):l=t.__e=Co(r.__e,t,r,u,i,o,a,n,f);return(m=Y.diffed)&&m(t),128&t.__u?void 0:l}function Mr(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Mr))}function Ao(e,t,r){for(var u=0;u<r.length;u++)rn(r[u],r[++u],r[++u]);Y.__c&&Y.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i)})}catch(o){Y.__e(o,i.__v)}})}function Pr(e){return typeof e!="object"||e==null||e.__b>0?e:Rt(e)?e.map(Pr):e.constructor!==void 0?null:Ee({},e)}function Co(e,t,r,u,i,o,a,l,n){var f,m,g,s,d,h,b,y=r.props||Br,R=t.props,v=t.type;if(v=="svg"?i="http://www.w3.org/2000/svg":v=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(f=0;f<o.length;f++)if((d=o[f])&&"setAttribute"in d==!!v&&(v?d.localName==v:d.nodeType==3)){e=d,o[f]=null;break}}if(e==null){if(v==null)return document.createTextNode(R);e=document.createElementNS(i,v,R.is&&R),l&&(Y.__m&&Y.__m(t,o),l=!1),o=null}if(v==null)y===R||l&&e.data==R||(e.data=R);else{if(o=v=="textarea"&&R.defaultValue!=null?null:o&&yr.call(e.childNodes),!l&&o!=null)for(y={},f=0;f<e.attributes.length;f++)y[(d=e.attributes[f]).name]=d.value;for(f in y)d=y[f],f=="dangerouslySetInnerHTML"?g=d:f=="children"||f in R||f=="value"&&"defaultValue"in R||f=="checked"&&"defaultChecked"in R||At(e,f,null,d,i);for(f in R)d=R[f],f=="children"?s=d:f=="dangerouslySetInnerHTML"?m=d:f=="value"?h=d:f=="checked"?b=d:l&&typeof d!="function"||y[f]===d||At(e,f,d,y[f],i);if(m)l||g&&(m.__html==g.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[];else if(g&&(e.innerHTML=""),Lr(t.type=="template"?e.content:e,Rt(s)?s:[s],t,r,u,v=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:r.__k&&ze(r,0),l,n),o!=null)for(f=o.length;f--;)nn(o[f]);l&&v!="textarea"||(f="value",v=="progress"&&h==null?e.removeAttribute("value"):h!=null&&(h!==e[f]||v=="progress"&&!h||v=="option"&&h!=y[f])&&At(e,f,h,y[f],i),f="checked",b!=null&&b!=e[f]&&At(e,f,b,y[f],i))}return e}function rn(e,t,r){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&t==null||(e.__u=e(t))}else e.current=t}catch(i){Y.__e(i,r)}}function Ir(e,t,r){var u,i;if(Y.unmount&&Y.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||rn(u,null,t)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(o){Y.__e(o,t)}u.base=u.__P=u.__n=null}if(u=e.__k)for(i=0;i<u.length;i++)u[i]&&Ir(u[i],t,r||typeof e.type!="function");r||nn(e.__e),e.__c=e.__=e.__e=void 0}function So(e,t,r){return this.constructor(e,r)}yr=Tt.slice,Y={__e:function(e,t,r,u){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,u||{}),a=i.__d),a)return i.__E=i}catch(l){e=l}throw e}},Ar=0,vo=function(e){return e!=null&&e.constructor===void 0},St.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Ee({},this.state),typeof e=="function"&&(e=e(Ee({},r),this.props)),e&&Ee(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Er(this))},St.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Er(this))},St.prototype.render=Ve,Ce=[],Cr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Sr=function(e,t){return e.__v.__b-t.__v.__b},Bt.__r=0,Jt=Math.random().toString(8),Ct="__d"+Jt,tt="__a"+Jt,Tr=/(PointerCapture)$|Capture$/i,tn=0,Qt=gr(!1),en=gr(!0),bo=0;function Se(e){let t=Lo(Ro(e,"index"),!0);return t.length===0?"/":t}function Nr(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function un(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function on(e,t){let r=t??un(),u=e.startsWith("/")?e:"/"+e;return r+u}function Bo(e,t){return e===t||e.endsWith("/"+t)}function Ro(e,t){return Bo(e,t)&&(e=e.slice(0,-t.length)),e}function Lo(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Gr(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Ur(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let i=u[1]??"";return i.length===3&&(i=i.replace(/./g,"$&$&")),[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}return t}function Lt(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Me(e,t,r,u,i){e[t]=r[0]+(u[0]-r[0])*i,e[t+1]=r[1]+(u[1]-r[1])*i,e[t+2]=r[2]+(u[2]-r[2])*i}function W(e,t,r){return Math.min(r,Math.max(t,e))}function ee(e,t,r){return e+(t-e)*r}function pe(e,t,r){let u=W((r-e)/(t-e),0,1);return u*u*(3-2*u)}function wo(e,t,r){let u=e.map((m,g)=>g).sort((m,g)=>(t[g]??0)-(t[m]??0)),i=new Array(e.length).fill(0),o=new Array(e.length).fill(0),a=0,l=0,n=0,f=0;for(let m of u){let g=e[m]??0,s=t[m]??0;a>0&&a+g>r&&(l+=n,a=0,n=0),i[m]=a,o[m]=l,a+=g,n=Math.max(n,s),f=Math.max(f,a)}return{x:i,y:o,width:f,height:l+n}}var wt=4;function Or(e,t,r,u,i,o=2){let a=document.createElement("canvas"),l=a.getContext("2d");if(!l)throw new Error("2D canvas unavailable for graph labels");let n=Math.min(4,Math.max(1,o)*Math.max(u,1));for(;;){let f=t*n;l.font=`${f}px ${r}`;let m=l.measureText("Mg"),g=m.fontBoundingBoxAscent||f*.8,s=m.fontBoundingBoxDescent||f*.25,d=Math.ceil(g+s),h=e.map(R=>Math.ceil(l.measureText(R).width)),b=wo(h.map(R=>R+2*wt),h.map(()=>d+2*wt),i);if((b.width>i||b.height>i)&&n>.25){n*=.75;continue}a.width=W(b.width,1,i),a.height=W(b.height,1,i),l.font=`${f}px ${r}`,l.fillStyle="#fff",l.textBaseline="alphabetic";let y=e.map((R,v)=>{let T=(b.x[v]??0)+wt,F=(b.y[v]??0)+wt,D=h[v]??0;return l.fillText(R,T,F+g),{u0:T/a.width,v0:F/a.height,u1:(T+D)/a.width,v1:(F+d)/a.height,w:D/n,h:d/n}});return{canvas:a,rects:y}}}var kt={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,hoverLinkSlack:14,hoverShift:1,hoverFade:250},Wr={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function an(e){return(Math.pow(.01,1-W(e,0,1))-.01)/(1-.01)}function Hr(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Xr(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function zr(e,t){return W(Math.log2(e)+1-t,0,1)}function $r(e){let{data:t,externalLinks:r,slug:u,depth:i,removeTags:o,nodeSize:a}=e,l=e.hideTags===!0,n=e.showTags&&!l,f=D=>l&&D!==u&&D.startsWith("tags/"),m=[],g=new Set,s=new Set,d=new Set([...t.keys()].filter(D=>!f(D)));function h(D,x){let _=D+`\n`+x;D===x||g.has(_)||(g.add(_),m.push({source:D,target:x}))}t.forEach((D,x)=>{if(d.has(x)){for(let _ of D.links??[]){let S=Se(_);d.has(S)&&h(x,S)}if(n)for(let _ of D.tags??[]){if(o.includes(_))continue;let S=Se("tags/"+_);s.add(S),h(x,S)}}});let b=new Map;for(let D in r){let x=Se(D);if(d.has(x))for(let _ of r[D]??[])!_||typeof _.url!="string"||(b.has(_.url)||b.set(_.url,_.text||_.url),h(x,_.url))}let y=new Map;for(let D of m)y.set(D.source,(y.get(D.source)??0)+1),y.set(D.target,(y.get(D.target)??0)+1);let R=new Set;if(i>=0){let D=[u],x=new Set([u]);for(let _=0;_<=i&&D.length>0;_++){let S=[];for(let N of D){R.add(N);for(let w of m)w.source===N&&!x.has(w.target)&&(x.add(w.target),S.push(w.target)),w.target===N&&!x.has(w.source)&&(x.add(w.source),S.push(w.source))}D=S}}else d.forEach(D=>R.add(D)),s.forEach(D=>R.add(D)),b.forEach((D,x)=>R.add(x));let v=[],T=new Map;R.forEach(D=>{let x=b.has(D),_=!x&&D.startsWith("tags/"),S=x?b.get(D)??D:_?"#"+D.substring(5):t.get(D)?.title||D,N={id:D,text:S,external:x,tag:_,radius:Xr(y.get(D)??0,a)};v.push(N),T.set(D,N)});let F=[];for(let D of m){let x=T.get(D.source),_=T.get(D.target);x&&_&&F.push({source:x,target:_})}return{nodes:v,links:F,linkKeys:g}}function Yr(e,t,r,u){return e*(1-t*Math.max(r,u))}function ko(e,t){if(t.size===0)return[e];let r=[],u=[];for(let i of e)(t.has(i.id)?r:u).push(i);return[r,u].filter(i=>i.length>0)}function Vr(e,t,r){let u=e.map(o=>t.size===0||t.has(o.source.id)===t.has(o.target.id)),i=new Map;return e.forEach((o,a)=>{u[a]&&(i.set(o.source.id,(i.get(o.source.id)??0)+1),i.set(o.target.id,(i.get(o.target.id)??0)+1))}),e.map((o,a)=>u[a]?r/Math.min(i.get(o.source.id)??1,i.get(o.target.id)??1):0)}function jr(e){let t=[],r=null,u=Math.random,i=[];function o(){i=(r??[t]).map(l=>{let n=e();return n.initialize?.(l,u),n})}let a=(l=>{for(let n of i)n(l)});return a.initialize=(l,n)=>{t=l,n&&(u=n),o()},a.setGroups=l=>{r=l,o()},a}function Mo(e){let t=[],r=new Set,u=null,i=(o=>{let a=e*o;for(let l of t){let n=u!==null&&r.has(l.id)?u:null;l.vx=(l.vx??0)+((n?n[0]:0)-(l.x??0))*a,l.vy=(l.vy??0)+((n?n[1]:0)-(l.y??0))*a}});return i.initialize=o=>{t=o},i.setFocus=(o,a)=>{r=o,u=o.size>0&&a&&Number.isFinite(a[0])&&Number.isFinite(a[1])?a:null},i}function ln(e,t,r){return e>t?r>0?1-pe(t,t+r,e):0:1}function Po(){let e=[],t=new Set,r=1,u=1,i=(o=>{if(!(r===1&&u===1))for(let a of e){let l=t.has(a.id)?r:u;a.vx=(a.vx??0)*l,a.vy=(a.vy??0)*l}});return i.initialize=o=>{e=o},i.setFactors=(o,a,l)=>{t=o,r=W(a,0,1),u=W(l,0,1)},i}function Io(e=.25){let t=[],r=new Set,u=null,i=[0,0],o=l=>{if(i[0]=0,i[1]=0,!u||l.fx!=null||!r.has(l.id))return i;let n=l.x??0,f=l.y??0;return i[0]=W(n,u[0],u[2])-n,i[1]=W(f,u[1],u[3])-f,i},a=(l=>{if(u)for(let n of t){let[f,m]=o(n);f!==0&&(n.vx=(n.vx??0)+f*e),m!==0&&(n.vy=(n.vy??0)+m*e)}});return a.initialize=l=>{t=l},a.setBounds=(l,n)=>{r=l,u=l.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},a.outside=(l=0)=>{if(!u)return!1;for(let n of t){let[f,m]=o(n);if(Math.abs(f)>l||Math.abs(m)>l)return!0}return!1},a}function qr(e,t,r){let u=Vr(t.links,new Set,r.linkStrength),i=e.forceLink(t.links).distance(r.linkDistance).strength((h,b)=>u[b]),o=jr(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),a=Mo(r.centreStrength),l=new Set,n=jr(()=>e.forceCollide(h=>Math.max(60,h.radius)).strength(.5)),f=Po(),m=Io(),g=null,s=new Set,d=e.forceSimulation(t.nodes).force("charge",o).force("centre",a).force("link",i).force("collide",n).force("settle",f).force("bounds",m);return d.isolate=(h,b=!0)=>{l=h,a.setFocus(l,null),f.setFactors(l,1,1),m.setBounds(l,g);let y=b?h:new Set;if(y.size===s.size&&[...y].every(v=>s.has(v)))return;s=y;let R=ko(t.nodes,s);o.setGroups(R),n.setGroups(R),u=Vr(t.links,s,r.linkStrength),i.strength((v,T)=>u[T])},d.focusCentre=h=>{a.setFocus(l,h)},d.settle=(h,b)=>{f.setFactors(l,h,b)},d.focusBounds=h=>{g=h,m.setBounds(l,g)},d.focusOutOfBounds=(h=0)=>m.outside(h),d}function fn(e){return Math.min(e.margin,e.width/2,e.height/2)}function Kr(e,t,r){let u=fn(e);return[W(t,u,e.width-u),W(r,u,e.height-u)]}function Jr(e,t,r){let u=fn(e),i=1/0;return t>1e-9?i=Math.min(i,(e.width-u-e.cx)/t):t<-1e-9&&(i=Math.min(i,(e.cx-u)/-t)),r>1e-9?i=Math.min(i,(e.height-u-e.cy)/r):r<-1e-9&&(i=Math.min(i,(e.cy-u)/-r)),Math.max(i,1e-6)}function Zr(e,t){return Math.max(e==="focus"?.05:1,t)}function Qr(e){return Zr(e.mode,e.magnification)}var sn={m:1,a:0};function eu(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(sn.m=Zr(e.mode,t.magnification),sn.a=Math.min(1,t.amount),sn)}function nt(e,t){return e*t/((e-1)*t+1)}function cn(e,t,r){if(e<1)return Math.pow(e,t-1);let u=(e-1)*t+1;return Math.sqrt(e/(u*u)*(r/t))}function tu(e,t,r,u={x:0,y:0,scale:1}){let i=Qr(e),o=eu(e),a=t-e.cx,l=r-e.cy,n=Math.hypot(a,l);if(n<1e-9){let h=b=>b<1?1/b:b;return u.x=e.cx,u.y=e.cy,u.scale=o?ee(h(i),h(o.m),o.a):h(i),u}let f=a/n,m=l/n,g=Jr(e,f,m),s=n/g,d;if(e.mode==="focus"){if(s=Math.min(s,1),d=nt(i,s),u.scale=cn(i,s,d),o){let h=nt(o.m,s);d=ee(d,h,o.a),u.scale=ee(u.scale,cn(o.m,s,h),o.a)}}else d=nt(i,s),u.scale=cn(i,s,d);return u.x=e.cx+f*d*g,u.y=e.cy+m*d*g,u}function nu(e,t,r){let u=Qr(e),i=t-e.cx,o=r-e.cy,a=Math.hypot(i,o);if(a<1e-9)return[e.cx,e.cy];let l=i/a,n=o/a,f=Jr(e,l,n),m,g=eu(e);if(g){let s=Math.min(a/f,1),d=0,h=1;for(let b=0;b<40;b++){let y=(d+h)/2;ee(nt(u,y),nt(g.m,y),g.a)<s?d=y:h=y}m=(d+h)/2}else if(e.mode==="focus"){let s=Math.min(a/f,1);m=s/(u-(u-1)*s)}else{let s=u>1?u/(u-1)*.999999999:1/0,d=Math.min(a/f,s);m=d/(u-(u-1)*d)}return[e.cx+l*m*f,e.cy+n*m*f]}function ru(e,t){return!(e>1+1e-9)||!(t>0)?1:W((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function uu(e,t){let r=fn(e),u=W(t,0,1);return[e.cx-u*Math.max(e.cx-r,0),e.cy-u*Math.max(e.cy-r,0),e.cx+u*Math.max(e.width-r-e.cx,0),e.cy+u*Math.max(e.height-r-e.cy,0)]}function ou(e,t){return t>0?pe(2/3*t,t,e):1}function Mt(e,t,r,u,i,o){let a=Math.max(r-e,0,e-i),l=Math.max(u-t,0,t-o);return Math.hypot(a,l)}function iu(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var No=.7;function au(e,t){return t>0?1-pe(No*t,t,e):1}function lu(e){return Math.min(16,.25*e)}var je=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var su=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${je}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,cu=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,fu=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function du(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${pu}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n  // A wall is a thin, darker film between two cells.\n  col *= 1.0 - 0.25 * film * fill;\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var xe=2048,pu=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${xe}, i / ${xe}), 0);\n}`,mu=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${je}\n${pu}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Du=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,hu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${je}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Fu=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,_u=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${je}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,vu=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,bu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec2 a_style;   // stroke width, alpha\n${je}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec2 v_style;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n}`,Eu=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec2 v_style;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  if (outer <= 0.0) discard;\n  vec3 col = v_fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,xu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${je}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,gu=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Te=class{constructor(t,r=64){yt(this,"stride",t);yt(this,"data");yt(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},pn=13,mn=4,Dn=8,hn=9,Fn=12,_n=9,Tu=0,Bu=1,he=.001,Go=.8,Uo=5,Oo=10,Wo=.15,vn=24,Ho=0,yu=1,Au=2,Xo=3;function dn(){return{glow:0,field:new Te(pn),cells:new Te(mn),lines:new Te(Dn),arrows:new Te(hn),nodes:new Te(Fn)}}function bn(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[dn(),dn(),dn()],labels:new Te(_n)}}function Pt(e){return Math.sqrt(Math.min(e,2))}var zo={hideScale:0,labelRadius:0};function Ru(e,t,r,u=zo){let i=Pt(t.k);for(let o of e){let a=o.screen;tu(r,(o.sim.x??0)*t.k+t.x,(o.sim.y??0)*t.k+t.y,a),a.visibility=ou(a.scale,u.hideScale),a.scale*=i,a.labelRange=au(Math.hypot(a.x-r.cx,a.y-r.cy),u.labelRadius)}}function En(e){return e<=1?e:Math.sqrt(e)}function Lu(e,t,r,u,i=new Map){if(i.clear(),!(u>0))return i;for(let o of e){if(o.screen.visibility<=he)continue;let a=Math.hypot(o.screen.x-t,o.screen.y-r)-Be(o);a>=u||i.set(o.sim.id,1-pe(0,u,a))}return i}function wu(e,t,r){let u=new Set;for(let i of t)i.active=r!==null&&(i.source.sim.id===r||i.target.sim.id===r),i.active&&(u.add(i.source.sim.id),u.add(i.target.sim.id));r!==null&&u.add(r);for(let i of e)i.active=u.has(i.sim.id);return u}function ku(e,t,r){let u=!1,i=o=>{let a=o.active?1:0,l=rt(o.highlight??0,a,r);o.highlight=l,l!==a&&(u=!0)};for(let o of e)i(o);for(let o of t)i(o);return u}function rt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function $e(e){return e.highlight===void 0?e.active?1:0:pe(0,1,e.highlight)}function Vo(e,t){let r=1-W(t,0,1);return e?[0,r,1]:[r<1-he?1:0,r,0]}function Be(e){return e.sim.radius*e.screen.scale}function xn(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Be(e)+4}function Mu(e,t,r,u=()=>!0){let i=null,o=1/0;for(let a of e){if(!u(a)||!xn(a,t,r))continue;let l=Math.hypot(t-a.screen.x,r-a.screen.y);l<o&&(i=a,o=l)}return i}function gn(e,t,r,u=null){return u&&xn(u,t,r)?u:Mu(e,t,r)}function jo(e,t,r,u,i,o){let a=i-r,l=o-u,n=a*a+l*l,f=n>0?W(((e-r)*a+(t-u)*l)/n,0,1):0;return Math.hypot(e-(r+f*a),t-(u+f*l))}function $o(e,t,r){let u=1/0;for(let i of e){if(!i.active)continue;let o=i.source.screen,a=i.target.screen;o.visibility<.5&&a.visibility<.5||(u=Math.min(u,jo(t,r,o.x,o.y,a.x,a.y)))}return u}function Pu(e,t,r,u,i,o){return!i||!(o>0)||xn(i,r,u)||!($o(t,r,u)<=o)?gn(e,r,u,i):Mu(e,r,u,a=>a.active&&a!==i)??i}function Iu(e,t=bn()){let{nodes:r,links:u,hoveredId:i,options:o,palette:a}=e,l=W(e.hoverAmount??(i!==null?1:0),0,1),n=F=>t.layers[F.active?Au:yu],f=(F,D)=>{let x=Vo(F.active,$e(F));for(let _=0;_<Xo;_++){let S=x[_];S>he&&D(t.layers[_],S)}};t.labelColor=a.dark;let m=e.labelClip;t.labelClip=m&&m.radius>0?[m.x,m.y,m.radius]:[0,0,0];for(let F of t.layers)F.field.reset(),F.cells.reset(),F.lines.reset(),F.arrows.reset(),F.nodes.reset();t.labels.reset();let g=Go*l,s=F=>o.focusOnHover?g*(1-$e(F)):0,d=Lt(a.lightgray,a.light,g),h=Lt(a.gray,a.light,g),b=(F,D,x)=>Me(F,D,d,a.gray,$e(x)),y=(F,D,x)=>Me(F,D,h,a.gray,$e(x)),R=()=>{if(t.lineHalfWidth=o.linkThickness/2,o.linkThickness>0)for(let F of u){if(!F.drawLine)continue;let D=Math.min(F.source.screen.visibility,F.target.screen.visibility);if(D<=he)continue;let x=n(F).lines,_=x.alloc(),S=x.data;S[_]=F.source.screen.x,S[_+1]=F.source.screen.y,S[_+2]=F.target.screen.x,S[_+3]=F.target.screen.y,b(S,_+4,F),S[_+7]=D}};if(o.organic){let F=o.organicStyle==="cells"?"cells":"goo";t.membrane={style:F,blend:Uo*o.organicBlend,edgeWidth:Math.max(o.linkThickness,.5)/2},t.layers[Ho].glow=0,t.layers[yu].glow=o.organicGlow,t.layers[Au].glow=0}else t.membrane=null;if(t.membrane){let F=t.membrane.style==="cells",D=F?Math.max(0,o.cellSize??Oo):0,x=Lt(a.lightgray,a.gray,.3);t.lineHalfWidth=0;for(let _ of r){let S=_.screen.visibility;if(S<=he)continue;let N=s(_),w=Be(_)+D;f(_,(A,L)=>{let E=A.field.alloc(),k=A.field.data;if(k[E]=0,k[E+1]=_.screen.x,k[E+2]=_.screen.y,k[E+3]=_.screen.x,k[E+4]=_.screen.y,k[E+5]=w,k[E+6]=w,k[E+10]=S,k[E+11]=S,k[E+12]=L,!F){Me(k,E+7,_.stroke,a.light,N);return}Me(k,E+7,d,x,$e(_));for(let P=0;P<3;P++){let de=_.stroke[P]+(a.light[P]-_.stroke[P])*N;k[E+7+P]=k[E+7+P]+(de-k[E+7+P])*Wo}let M=A.cells.alloc(),H=A.cells.data;H[M]=_.screen.x,H[M+1]=_.screen.y,H[M+2]=w*S,H[M+3]=0})}for(let _ of u){if(!_.drawLine)continue;let S=_.source,N=_.target;S.screen.visibility<=he&&N.screen.visibility<=he||f(_,({field:w},A)=>{let L=w.alloc(),E=w.data;E[L]=1,E[L+1]=S.screen.x,E[L+2]=S.screen.y,E[L+3]=N.screen.x,E[L+4]=N.screen.y,E[L+5]=Be(S)*.55,E[L+6]=Be(N)*.55,b(E,L+7,_),E[L+10]=S.screen.visibility,E[L+11]=N.screen.visibility,E[L+12]=A})}}else R();if(o.arrows){let F=2*Math.sqrt(o.linkThickness);for(let D of u){let x=D.source.screen,_=D.target.screen,S=Math.min(x.visibility,_.visibility);if(S<=he)continue;let N=_.x-x.x,w=_.y-x.y,A=Math.hypot(N,w),L=Be(D.target)+1;if(!(A>L+4*F))continue;let E=N/A,k=w/A,M=n(D).arrows,H=M.alloc(),P=M.data;P[H]=_.x-E*L,P[H+1]=_.y-k*L,P[H+2]=E,P[H+3]=k,P[H+4]=F,y(P,H+5,D),P[H+8]=S}}let v=i===null?void 0:r.find(F=>F.sim.id===i);for(let F of r)F!==v&&Cu(n(F).nodes,F,s(F),a.light);v&&Cu(n(v).nodes,v,s(v),a.light);let T=W(e.labelOpacity??1,0,1);if(T<=he)return t;for(let F of r)F!==v&&Su(t,F,o,l,T,e.bounds);return v&&Su(t,v,o,l,T,e.bounds),t}function Cu(e,t,r,u){let i=t.screen.visibility;if(i<=he)return;let o=Be(t),a=e.alloc(),l=e.data;l[a]=t.screen.x,l[a+1]=t.screen.y,l[a+2]=o,l[a+3]=t.shape,Me(l,a+4,t.fill,u,r),Me(l,a+7,t.stroke,u,r),l[a+10]=o*t.strokeFactor,l[a+11]=i}function Su(e,t,r,u,i,o){let a=$e(t),l=En(t.screen.scale),n=a<1&&u<1?zr(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-u):0,f=t.screen.labelRange*i*ee(n,1,a);if(f<=he)return;let m=a>0?ee(l,Math.max(l,1),a):l;Yo(e,t,m,f,o)}function Yo(e,t,r,u,i){let o=t.label;if(!o||o.w<=0)return;let a=o.w*r,l=o.h*r,n=Be(t),f=t.screen.x-a/2,m=t.screen.y+n+5*r;if(i){let y=i.padding;f=W(f,y,Math.max(y,i.width-y-a)),m+l>i.height-y&&(m=t.screen.y-n-5*r-l),m=Math.max(m,y)}let[g,s,d]=e.labelClip;if(d>0&&Mt(g,s,f,m,f+a,m+l)>=d)return;let h=e.labels.alloc(),b=e.labels.data;b[h]=f,b[h+1]=m,b[h+2]=a,b[h+3]=l,b[h+4]=o.u0,b[h+5]=o.v0,b[h+6]=o.u1,b[h+7]=o.v1,b[h+8]=u}var Ko=new Uint32Array(4),Jo=new Float32Array([1]),Nu=["u_size"];function Gu(e,t,r){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");for(let[i,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let a=e.createShader(i);if(!a)throw new Error("could not create a WebGL shader");if(e.shaderSource(a,o),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(a));e.attachShader(u,a),e.deleteShader(a)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(u));return u}function Uu(e,t,r){let u={};for(let i of r)u[i]=e.getUniformLocation(t,i);return u}function Ou(e,t,r,u){let i=[];function o(T){let F=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,F),e.bufferData(e.ARRAY_BUFFER,new Float32Array(T),e.STATIC_DRAW),i.push(F),F}let a=o([-1,-1,1,-1,-1,1,1,1]),l=o([0,0,1,0,0,1,1,1]),n=o([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function f(T,F,D,x,_,S){let N=Gu(e,T,F),w=e.createVertexArray();e.bindVertexArray(w),e.bindBuffer(e.ARRAY_BUFFER,D),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let A=e.createBuffer();i.push(A),e.bindBuffer(e.ARRAY_BUFFER,A);for(let[L,E,k]of _)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,E,e.FLOAT,!1,x*4,k*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:N,vao:w,instances:A,u:Uu(e,N,[...Nu,...S])}}let m=f(hu,Fu,a,Dn,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),g=f(_u,vu,n,hn,[[1,4,0],[2,1,4],[3,4,5]],[]),s=f(bu,Eu,a,Fn,[[1,4,0],[2,3,4],[3,3,7],[4,2,10]],["u_aa"]),d=f(xu,gu,l,_n,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),h=e.createTexture();e.bindTexture(e.TEXTURE_2D,h),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);function b(T){let F=e.createTexture();return e.bindTexture(e.TEXTURE_2D,F),e.texStorage2D(e.TEXTURE_2D,1,T,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),F}function y(T,F,D){let x=Gu(e,T,F);return{program:x,vao:e.createVertexArray(),u:Uu(e,x,D)}}function R(){let T=[b(e.R32UI),b(e.R32UI)],F=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,F),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let D=!0,x=T.map(S=>{let N=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,N),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,S,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,F),D&&(D=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),N});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!D){for(let S of x)e.deleteFramebuffer(S);for(let S of T)e.deleteTexture(S);return e.deleteRenderbuffer(F),null}let _=y(mu,Du,[...Nu,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return e.bindVertexArray(_.vao),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),{pass:_,ids:T,fbos:x,depth:F,data:[]}}let v=null;if(u&&e.getExtension("EXT_color_buffer_float")){let T=b(e.RGBA16F),F=b(e.R16F),D=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,T,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,F,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let x=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),x){let _=f(su,cu,a,pn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),S=u==="cells"?R():null,N=["u_field","u_opacity","u_blend","u_dpr","u_glow"];S&&N.push("u_cells","u_first","u_second","u_size","u_wall","u_reach");let w=y(fu,du(!!S),N);v={field:_,fbo:D,texture:T,opacity:F,composite:w,cells:S}}else e.deleteFramebuffer(D),e.deleteTexture(T),e.deleteTexture(F)}return{buffers:i,membrane:v,line:m,arrow:g,node:s,label:d,atlas:h}}function Zo(e,t){for(let o of t.buffers)e.deleteBuffer(o);let r=t.membrane,u=[t.line,t.arrow,t.node,t.label];r&&u.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let o of u)e.deleteProgram(o.program),e.deleteVertexArray(o.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let i=r?.cells;if(i){for(let o of i.fbos)e.deleteFramebuffer(o);for(let o of i.ids)e.deleteTexture(o);for(let o of i.data)o&&e.deleteTexture(o.texture);e.deleteRenderbuffer(i.depth)}e.deleteTexture(t.atlas)}function Wu(e,t,r,u,i="goo"){let o=Math.max(1,Math.round(t*u)),a=Math.max(1,Math.round(r*u));e.width=o,e.height=a,e.style.width=t+"px",e.style.height=r+"px";let l=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!l)return null;let n=l,f=Ou(n,o,a,i),m=null,g=!1;function s(){!f||!m||(n.bindTexture(n.TEXTURE_2D,f.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,m),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE))}function d(v){v.preventDefault(),f=null}function h(){if(!g)try{f=Ou(n,o,a,i),s(),R.onRestored?.()}catch(v){console.error("[Graph] Could not restore WebGL:",v)}}e.addEventListener("webglcontextlost",d),e.addEventListener("webglcontextrestored",h);function b(v,T){n.bindBuffer(n.ARRAY_BUFFER,v.instances),n.bufferData(n.ARRAY_BUFFER,T.view(),n.DYNAMIC_DRAW)}function y(v){n.useProgram(v.program),n.uniform2f(v.u.u_size??null,t,r)}let R={get organicSupported(){return!!f?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(v){m=v,s()},render(v){if(g||!f||n.isContextLost())return;let T=f,F=1/u;n.viewport(0,0,o,a),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let D=v.membrane,x=Math.max(D?.blend??0,.001);function _(A,L,E){let k=Math.max(1,Math.ceil(E.count/xe)),M=A.data[L];(!M||M.rows<k)&&(M&&n.deleteTexture(M.texture),M={texture:n.createTexture(),rows:Math.max(k,2*(M?.rows??0))},A.data[L]=M,n.bindTexture(n.TEXTURE_2D,M.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,xe,M.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,M.texture);let H=Math.floor(E.count/xe),P=E.count-H*xe;if(H>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,H,n.RGBA,n.FLOAT,E.data,0),P>0){let de=H*xe*mn;n.texSubImage2D(n.TEXTURE_2D,0,0,H,P,1,n.RGBA,n.FLOAT,E.data,de)}return M.texture}function S(A,L,E){let k=_(A,E,L.cells),M=A.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),y(M),n.uniform1i(M.u.u_cells??null,2),n.uniform1i(M.u.u_first??null,3),n.uniform1f(M.u.u_reach??null,vn),n.uniform1f(M.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,k),n.bindVertexArray(M.vao);for(let H of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,A.fbos[H]),n.clearBufferuiv(n.COLOR,0,Ko),n.clearBufferfv(n.DEPTH,0,Jo),L.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,A.ids[H===0?1:0]),n.uniform1f(M.u.u_skipFirst??null,H),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,L.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),k}function N(A,L,E){if(!D)return;n.bindFramebuffer(n.FRAMEBUFFER,A.fbo),n.clear(n.COLOR_BUFFER_BIT);let k=A.field;b(k,L.field),y(k),n.uniform1f(k.u.u_pad??null,7*x+2),n.uniform1f(k.u.u_blend??null,x),n.uniform1f(k.u.u_edge??null,D.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(k.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,L.field.count);let M=A.cells,H=M?S(M,L,E):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let P=A.composite;n.useProgram(P.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,A.texture),n.uniform1i(P.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,A.opacity),n.uniform1i(P.u.u_opacity??null,1),n.uniform1f(P.u.u_blend??null,x),n.uniform1f(P.u.u_dpr??null,u),n.uniform1f(P.u.u_glow??null,L.glow),M&&H&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,H),n.uniform1i(P.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,M.ids[0]),n.uniform1i(P.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,M.ids[1]),n.uniform1i(P.u.u_second??null,4),n.uniform2f(P.u.u_size??null,t,r),n.uniform1f(P.u.u_wall??null,D.edgeWidth),n.uniform1f(P.u.u_reach??null,vn)),n.bindVertexArray(P.vao),n.drawArrays(n.TRIANGLES,0,3)}function w(A,L){if(A.field.count>0&&T.membrane&&N(T.membrane,A,L),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),A.lines.count>0){let E=T.line;b(E,A.lines),y(E),n.uniform1f(E.u.u_halfWidth??null,v.lineHalfWidth),n.uniform1f(E.u.u_aa??null,F),n.bindVertexArray(E.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,A.lines.count)}if(A.arrows.count>0){let E=T.arrow;b(E,A.arrows),y(E),n.bindVertexArray(E.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,A.arrows.count)}if(A.nodes.count>0){let E=T.node;b(E,A.nodes),y(E),n.uniform1f(E.u.u_aa??null,F),n.bindVertexArray(E.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,A.nodes.count)}}if(v.layers.forEach(w),v.labels.count>0&&m){let A=T.label;b(A,v.labels),y(A),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,T.atlas),n.uniform1i(A.u.u_atlas??null,0);let L=v.labelColor;n.uniform3f(A.u.u_color??null,L[0],L[1],L[2]);let E=v.labelClip;n.uniform4f(A.u.u_clip??null,E[0],E[1],E[2],lu(E[2])),n.bindVertexArray(A.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,v.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){g||(g=!0,e.removeEventListener("webglcontextlost",d),e.removeEventListener("webglcontextrestored",h),f&&!n.isContextLost()&&Zo(n,f),f=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return R}(function(){var e=.0078125,t=8,r=.01,u=.1,i=1.8,o=1,a=.5,l=.5;function n(d,h){return typeof d=="number"&&isFinite(d)?d:h}function f(){var d=Nr(),h=un();return h&&d.startsWith(h.replace(/^\\//,""))&&(d=d.slice(h.replace(/^\\//,"").length),d.startsWith("/")&&(d=d.slice(1))),d}function m(d){var h=document.querySelector(\'script[src="\'+d+\'"]\');return h?Promise.resolve():new Promise(function(b,y){var R=document.createElement("script");R.src=d,R.crossOrigin="anonymous",R.onload=b,R.onerror=y,document.head.appendChild(R)})}function g(d,h){d.textContent=h,d.style.display="flex",d.style.alignItems="center",d.style.justifyContent="center",d.style.color="var(--gray)",d.style.fontSize="0.9rem"}m("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){s()}).catch(function(d){console.error("[Graph] Failed to load libraries:",d);for(var h=document.querySelectorAll(".graph-container"),b=0;b<h.length;b++)g(h[b],"Graph could not load. Check your network connection.")});function s(){var d=window.d3;if(!d){console.error("[Graph] Libraries not loaded");return}var h="graph-visited",b="graph-hide-tags",y=!1;try{y=localStorage.getItem(b)==="true"}catch{}function R(B){y=B;try{localStorage.setItem(b,B?"true":"false")}catch{}}function v(){An(),qe()&&Nt()}var T=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function F(B,V){var I=document.createElement("button");I.type="button",I.className="graph-tags-toggle",I.innerHTML=T,I.setAttribute("aria-pressed",V?"true":"false"),I.setAttribute("aria-label","Hide tags"),I.title=V?"Show tags":"Hide tags",I.addEventListener("click",function(){R(!y),v()}),B.appendChild(I)}var D=null;function x(){return D||(D=fetch(on("static/graphExternalLinks.json")).then(function(B){return B.ok?B.json():{}}).catch(function(B){return console.warn("[Graph] Could not load external links:",B),{}})),D}function _(){return new Set(JSON.parse(localStorage.getItem(h)||"[]"))}function S(B){var V=_();V.add(B),localStorage.setItem(h,JSON.stringify(Array.from(V)))}function N(B,V){if(!B)return V;var I=document.createElement("div");I.style.color=B,I.style.position="absolute",I.style.visibility="hidden",document.body.appendChild(I);var X=getComputedStyle(I).color;return I.remove(),X||V}function w(B){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(B).catch(function(){}),new Promise(function(V){setTimeout(V,1500)})])}async function A(B,V,I){var X=Se(V);X===""&&(X="index");var Pe=_();Gr(B);function Fe(){return I!==void 0&&I!==k}if(Fe())return function(){};var ue=JSON.parse(B.dataset.cfg||"{}"),ie=ue.display||{},Xu=ue.forces||{},zu=ue.drag,Re=ue.hover!==!1,Vu=n(ue.scale,1),ju=n(ue.fontSize,.6),$u=!!ue.focusOnHover;function Z(c,p=-1/0,C=1/0){return W(n(ie[c],kt[c]),p,C)}function Cn(c){return typeof ie[c]=="boolean"?ie[c]:kt[c]}function Le(c){return n(Xu[c],Wr[c])}var Ke={organic:Cn("organic"),organicStyle:ie.organicStyle==="goo"||ie.organicStyle==="cells"?ie.organicStyle:kt.organicStyle,cellSize:Z("cellSize",0,60),organicBlend:Z("organicBlend",.05,10),organicGlow:Z("organicGlow",0,1),linkThickness:Z("linkThickness",0),arrows:Cn("arrows"),textFadeThreshold:Z("textFadeThreshold"),focusOnHover:$u},Sn=getComputedStyle(document.documentElement),Tn=Sn.getPropertyValue("--bodyFont").trim()||"sans-serif",Bn=ju*15,Yu=w(Bn+"px "+Tn),qu=ue.showExternalLinks!==!1?x():Promise.resolve({}),Gt;try{var Rn=await fetchData;Gt=new Map;for(var Ln in Rn)Gt.set(Se(Ln),Rn[Ln])}catch(c){return console.error("[Graph] Error loading data:",c),function(){}}var wn=!!ue.showTags&&ue.tagToggle!==!1,kn=wn&&y,Ku=await qu||{};if(Fe())return function(){};var we=$r({data:Gt,externalLinks:Ku,slug:X,depth:ue.depth,showTags:!!ue.showTags,hideTags:kn,removeTags:ue.removeTags||[],nodeSize:Z("nodeSize",0)}),ke=we.nodes,lt=Math.max(0,Le("linkDistance")),q=qr(d,we,{centreStrength:an(Le("centreForce")),chargeStrength:Hr(Le("repelForce")),linkStrength:an(Le("linkForce")),linkDistance:lt}),Ju=q.force("link");q.stop();function Ie(c,p){return Ur(N(Sn.getPropertyValue(c).trim(),p))}var Zu=Ie("--secondary","#c792ea"),Qu=Ie("--tertiary","#82aaff"),Ut={gray:Ie("--gray","#6c6c6c"),lightgray:Ie("--lightgray","#d4d4d4"),dark:Ie("--dark","#1a1a1a"),light:Ie("--light","#f5f5f5")};if(await Yu,Fe())return q.stop(),function(){};var se=B.offsetWidth,ce=B.offsetHeight||250,Mn=window.devicePixelRatio||1,$=document.createElement("canvas");$.style.display="block",$.style.touchAction="none",B.appendChild($);var ge=null;try{ge=Wu($,se,ce,Mn,Ke.organic?Ke.organicStyle:null)}catch(c){console.error("[Graph] Could not set up WebGL2:",c)}if(!ge)return q.stop(),$.remove(),g(B,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Ke.organic=Ke.organic&&ge.organicSupported,wn&&F(B,kn);var K=ie.lens==="focus"||ie.lens==="scroll"?ie.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Ne=Z("lensMagnification",1,16),Pn=Z("lensReach",0),In=Z("lensPull",0,.9),Nn=Pn>0?1-In:1,eo=Z("lensTransition",0),to=Z("hoverLinkSlack",0),Gn=Z("hoverShift",0,4),Un=Z("hoverFade",0),no=Math.max(0,Le("hoverRestHold")),ro=Math.max(0,Le("hoverFocusHold")),On=Math.max(0,Le("hoverSettleFade")),Wn=Z("lensLinkPull",0,.9),uo=Z("lensLinkPullRadius",0),oo=Math.min(.9,Wn*i),Hn=Z("lensInset",0,Math.min(se,ce)/3),Xn={hideScale:Z("lensHideScale",0,1),labelRadius:Z("lensLabelRadius",0)},io=1-Z("lensSmoothing",0,.95),ao=ru(Ne,o),lo=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Ge=!1,st=0,zn=Or(ke.map(function(c){return c.text}),Bn,Tn,Mn,ge.maxTextureSize,En(Ne*Pt(2)));ge.setLabelAtlas(zn.canvas);for(var me=[],ct=new Map,ft=0;ft<ke.length;ft++){var ve=ke[ft],Vn=ve.id===X||ve.external?Zu:Pe.has(ve.id)||ve.tag?Qu:Ut.gray,jn=ve.tag||ve.external,$n={sim:ve,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:ve.external?Bu:Tu,fill:jn?Ut.light:Vn,stroke:Vn,strokeFactor:jn?.25:0,label:zn.rects[ft],active:!1,highlight:0};me.push($n),ct.set(ve.id,$n)}for(var Ot=0,Wt=0;Wt<ke.length;Wt++)Ot=Math.max(Ot,ke[Wt].radius);var dt=we.links.map(function(c){var p=we.linkKeys.has(c.target.id+`\n`+c.source.id);return{source:ct.get(c.source.id),target:ct.get(c.target.id),drawLine:!(p&&c.source.id.localeCompare(c.target.id)<0),active:!1,highlight:0}}),j={mode:K,width:se,height:ce,margin:Hn,cx:se/2,cy:ce/2,magnification:K==="focus"?1:Ne,mix:K==="focus"?{magnification:Ne,amount:0}:null},Je=[se/2,ce/2],ye=1,Ze=K==="focus"?0:1,Ue=Ze,Qe=new Map,et=we.links.map(function(){return lt}),Ht=et.slice(),Oe=!0,Yn=!0,z={k:1,x:se/2,y:ce/2},pt=!0,ae=null,te=[0,0],_e=null;function Xt(){for(var c={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},p=0;p<ke.length;p++){var C=ke[p];C.x<c.minX&&(c.minX=C.x),C.x>c.maxX&&(c.maxX=C.x),C.y<c.minY&&(c.minY=C.y),C.y>c.maxY&&(c.maxY=C.y)}return c}function mt(){var c=Xt();return isFinite(c.minX)?[(c.minX+c.maxX)/2,(c.minY+c.maxY)/2]:[0,0]}function qn(c,p){var C=2*(Hn+Math.min(p,Math.min(se,ce)/8)),U=Math.max(se-C,1)/Math.max(c.maxX-c.minX,1),O=Math.max(ce-C,1)/Math.max(c.maxY-c.minY,1);return W(Math.min(U,O,1)*Vu,e,t)}var We=null;function zt(){return We||(We=so()),We}function so(){var c=Xt();if(!isFinite(c.minX))return{k:1,x:se/2,y:ce/2};var p=qn(c,0);p=qn(c,Ot*Pt(p));var C=K==="scroll"&&ae?ae:[(c.minX+c.maxX)/2,(c.minY+c.maxY)/2];return{k:p,x:se/2-p*C[0],y:ce/2-p*C[1]}}function co(c){var p=pt?1:1-Math.pow(1-io,c/16.666666666666668),C=pt?1:c/eo,U=!1,O=.15;if(pt)z=zt(),U=!0;else if(K==="scroll"){if(_e&&!G){var Q=ae||mt(),J=Jn([_e.x,_e.y]),le=ee(Q[0],J[0],p),De=ee(Q[1],J[1],p);Math.hypot(J[0]-le,J[1]-De)*z.k*Ne<.5&&(le=J[0],De=J[1],_e.id!==void 0&&Re&&Ae(_e.id),_e=null),ae=[le,De]}var fe=ee(z.k,zt().k,O),dr=ae||mt();U=Kn(fe,se/2-fe*dr[0],ce/2-fe*dr[1])}else if(!(re||ne!==null)){var Kt=zt(),Do=ee(z.k,Kt.k,O);U=Kn(Do,ee(z.x,Kt.x,O),ee(z.y,Kt.y,O))}if(K==="focus"){var pr=Kr(j,Je[0],Je[1]),mr=re?1:p,Dr=ee(j.cx,pr[0],mr),hr=ee(j.cy,pr[1],mr),gt=ee(j.magnification,ye,p);Math.abs(gt-ye)<.001&&(gt=ye);var Fr=rt(Ze,Ue,C);(Math.abs(Dr-j.cx)>.01||Math.abs(hr-j.cy)>.01||Fr!==Ze||gt!==j.magnification)&&(U=!0),j.cx=Dr,j.cy=hr,Ze=Fr,j.magnification=gt,j.mix.amount=pe(0,1,Ze)}else if(!G&&(te[0]!==0||te[1]!==0)){Zn(te[0]*c,te[1]*c);var _r=Math.pow(.94,c/16);te[0]*=_r,te[1]*=_r,Math.hypot(te[0],te[1])<.01&&(te=[0,0]),U=!0}var ho=!lo||Ge||G?1:0,vr=rt(st,ho,C);return vr!==st&&(U=!0),st=vr,pt=!1,U}function Kn(c,p,C){var U=Math.abs(c-z.k)>z.k*1e-4||Math.abs(p-z.x)>.01||Math.abs(C-z.y)>.01;return z={k:c,x:p,y:C},U}function Jn(c){var p=Xt();return isFinite(p.minX)?[W(c[0],p.minX,p.maxX),W(c[1],p.minY,p.maxY)]:c}function Zn(c,p){ae||(ae=mt());var C=1/(z.k*Ne),U=[ae[0]-c*C,ae[1]-p*C];ae=Jn(U),ae[0]!==U[0]&&(te[0]=0),ae[1]!==U[1]&&(te[1]=0)}function Dt(c,p){var C=nu(j,c,p);return[(C[0]-z.x)/z.k,(C[1]-z.y)/z.k]}var ne=null,oe=!0,G=null,re=null,Qn=!1,He=null,er=new Set,Xe=null,be=null,ht=0,tr=!1,Vt=0;ge.onRestored=function(){oe=!0};function Ft(){return ne!==null&&ct.get(ne)||null}function _t(c){q.alpha()<c&&q.alpha(c)}function jt(){var c=Ft(),p=re||(c?c.sim:null);He&&He!==p&&(He.fx=null,He.fy=null),p&&p!==He&&(p.fx=p.x,p.fy=p.y),He=p,q.isolate(er,!re),q.focusCentre(be),q.alphaTarget(re?.3:c?.18:0),Vt=performance.now()}function Ae(c){if(c!==ne){ne=c,er=wu(me,dt,c);var p=Ft();be=p&&isFinite(p.sim.x)&&isFinite(p.sim.y)?[p.sim.x,p.sim.y]:null,K==="scroll"&&c!==null&&!ae&&(ae=mt()),jt(),_t(.2),Oe=!0,K==="focus"&&($.style.cursor=c!==null?"pointer":""),oe=!0}}function fo(c,p){var C=se/2,U=ce/2;if(!(Math.hypot(p[0]-C,p[1]-U)<=Math.hypot(c[0]-C,c[1]-U))){var O=Dt(c[0],c[1]),Q=Dt(p[0],p[1]),J=(O[0]-Q[0])*Gn,le=(O[1]-Q[1])*Gn;if(!(!isFinite(J)||!isFinite(le)||J===0&&le===0)){for(var De=0;De<me.length;De++)if(me[De].active){var fe=me[De].sim;fe.x+=J,fe.y+=le,fe.fx!=null&&(fe.fx+=J),fe.fy!=null&&(fe.fy+=le)}We=null,be&&(be=[be[0]+J,be[1]+le],q.focusCentre(be)),Oe=!0,oe=!0}}}function nr(c){c.external?window.open(c.id,"_blank","noopener,noreferrer"):window.location.href=on(c.id)}function $t(c){var p=$.getBoundingClientRect();return[c.clientX-p.left,c.clientY-p.top]}function vt(c){return gn(me,c[0],c[1],Ft())}function Yt(c){var p=Pu(me,dt,c[0],c[1],Ft(),to);return p?p.sim.id:null}function rr(){return Yt([j.cx,j.cy])}function ur(c){if(!(G||c.pointerType==="mouse"&&c.button!==0)){var p=$t(c);Xe=p,c.pointerType!=="touch"&&(Ge=!0);var C=vt(p);if(G={id:c.pointerId,start:p,last:p,lastTime:c.timeStamp,startTime:c.timeStamp,moved:!1,openable:K!=="scroll"?null:Re?ne:rr()},te=[0,0],$.setPointerCapture)try{$.setPointerCapture(c.pointerId)}catch{}K==="focus"?(Je=p,Ue=1,ye=Nn,C&&zu&&(re=C.sim,jt(),_t(.3)),Ae(C?C.sim.id:null)):(_e=null,Qn=!0,oe=!0)}}function or(c){var p=$t(c),C=Xe;if(Xe=p,!G||c.pointerId!==G.id){if(c.pointerType==="touch")return;if(Ge||(oe=!0),Ge=!0,!Re||K==="scroll"){$.style.cursor=vt(p)?"pointer":"";return}var U=ne;Ae(Yt(p)),C&&ne!==null&&ne===U&&fo(C,p);return}var O=p[0]-G.last[0],Q=p[1]-G.last[1],J=Math.max(c.timeStamp-G.lastTime,1);G.last=p,G.lastTime=c.timeStamp,Math.hypot(p[0]-G.start[0],p[1]-G.start[1])>6&&(G.moved=!0),K==="focus"?Je=p:G.moved&&(Zn(O,Q),te=[.7*te[0]+.3*O/J,.7*te[1]+.3*Q/J]),oe=!0}function bt(c){if(!(!G||c.pointerId!==G.id)){var p=$t(c),C=!G.moved&&c.timeStamp-G.startTime<500;c.timeStamp-G.lastTime>80&&(te=[0,0]);var U=G.openable;if(re=null,jt(),G=null,K==="focus"&&c.pointerType!=="mouse"&&(Ue=0,ye=1),c.type==="pointerup"&&C){var O=vt(p);if(K==="focus")O&&nr(O.sim);else if(O&&O.sim.id===U)nr(O.sim);else if(O)_e=O.sim;else{var Q=Dt(p[0],p[1]);isFinite(Q[0])&&isFinite(Q[1])&&(_e={x:Q[0],y:Q[1]})}_e&&(te=[0,0])}K==="scroll"?Re||Ae(null):(c.pointerType==="touch"||!Re)&&Ae(null),(!Re||K==="scroll")&&c.pointerType!=="touch"&&vt(p)&&($.style.cursor="pointer"),oe=!0}}function ir(c){G||c.pointerType==="touch"||(Xe=null,Ge=!1,oe=!0,K==="scroll"?$.style.cursor="":Ae(null))}function ar(c){if(!(K!=="focus"||c.pointerType==="touch")&&!(G&&c.pointerId===G.id)){var p=$.getBoundingClientRect(),C=Mt(c.clientX,c.clientY,p.left,p.top,p.left+p.width,p.top+p.height),U=C>0?1-In*iu(C,Pn):Nn,O=C>0?0:1;U===ye&&U===1&&O===Ue||(Je=[c.clientX-p.left,c.clientY-p.top],ye=U,Ue=O,oe=!0)}}function lr(){G||(Ge=!1,Ue=0,ye=1,oe=!0)}$.addEventListener("pointerdown",ur),$.addEventListener("pointermove",or),$.addEventListener("pointerup",bt),$.addEventListener("pointercancel",bt),$.addEventListener("pointerleave",ir),window.addEventListener("pointermove",ar,{passive:!0}),document.documentElement.addEventListener("mouseleave",lr);var sr=bn(),qt={x:j.cx,y:j.cy,radius:Xn.labelRadius},Et={nodes:me,links:dt,hoveredId:null,options:Ke,palette:Ut,bounds:{width:se,height:ce,padding:4},labelClip:qt,labelOpacity:0,hoverAmount:0};function po(){if(ne===null||!(z.k>0)){q.focusBounds(null);return}var c=uu(j,ao);q.focusBounds([(c[0]-z.x)/z.k,(c[1]-z.y)/z.k,(c[2]-z.x)/z.k,(c[3]-z.y)/z.k])}function mo(){if(Oe){Oe=!1;var c=ne!==null?oo:Wn*(j.mix?j.mix.amount:1);if(!(c===0&&Yn)){Qe.clear(),ne!==null?Qe.set(ne,1):c>0&&Lu(me,j.cx,j.cy,uo,Qe);for(var p=0,C=0;C<we.links.length;C++){var U=we.links[C],O=Yr(lt,c,Qe.get(U.source.id)||0,Qe.get(U.target.id)||0);Ht[C]=O,p=Math.max(p,Math.abs(O-et[C]))}if(p>r*Math.max(lt,1)){var Q=et;et=Ht,Ht=Q,Yn=c===0,Ju.distance(function(J,le){return et[le]}),_t(u)}}}}var cr=!1,xt=performance.now();function fr(c){if(!cr){var p=W((c||performance.now())-xt,0,50);if(xt=c||performance.now(),co(p)&&(oe=!0,Oe=!0),re&&G){var C=Dt(G.last[0],G.last[1]),U=Math.hypot(C[0]-re.x,C[1]-re.y);U>l/Math.max(z.k,1e-9)&&(Vt=xt,_t(.3)),re.fx=re.x=C[0],re.fy=re.y=C[1],We=null,be=[C[0],C[1]],q.focusCentre(be),oe=!0}var O=!1;if(po(),ne!==null||re){var Q=xt-Vt,J=ln(Q,ro,On),le=re?J:ln(Q,no,On);q.settle(J,le),O=J===0&&le===0&&!q.focusOutOfBounds(a/Math.max(z.k,1e-9))}else q.settle(1,1);if(!O&&q.alpha()>=q.alphaMin()&&(q.tick(),We=null,oe=!0,Oe=!0),oe||tr){oe=!1,Ru(me,z,j,Xn),K==="scroll"?Qn&&(Re||G)&&Ae(rr()):ne!==null&&Xe&&!G&&Ae(Yt(Xe));var De=Un>0?p/Un:1,fe=ne!==null?1:0;ht=rt(ht,fe,De),tr=ku(me,dt,De)||ht!==fe,Et.hoveredId=ne,Et.hoverAmount=pe(0,1,ht),qt.x=j.cx,qt.y=j.cy,Et.labelOpacity=pe(0,1,st),Iu(Et,sr),ge.render(sr)}mo(),requestAnimationFrame(fr)}}return fr(),function(){cr=!0,q.stop(),$.removeEventListener("pointerdown",ur),$.removeEventListener("pointermove",or),$.removeEventListener("pointerup",bt),$.removeEventListener("pointercancel",bt),$.removeEventListener("pointerleave",ir),window.removeEventListener("pointermove",ar),document.documentElement.removeEventListener("mouseleave",lr),ge.destroy()}}var L=[],E=[],k=0,M=0;function H(){for(var B=0;B<L.length;B++)L[B]();L=[]}function P(){M++;for(var B=0;B<E.length;B++)E[B]();E=[]}var de=[],Ye=[],ut=null,ot=null,it=null;function Hu(B,V){for(var I=B.composedPath?B.composedPath():[B.target],X=0;X<I.length;X++)if(I[X].matches&&I[X].matches(V))return!0;return!1}function It(){P();for(var B=0;B<de.length;B++){de[B].classList.remove("active");var V=de[B].closest(".sidebar");V&&(V.style.zIndex="")}}function qe(){for(var B=0;B<de.length;B++)if(de[B].classList.contains("active"))return!0;return!1}function Nt(){P();for(var B=M,V=f(),I=0;I<de.length;I++){var X=de[I];X.classList.add("active");var Pe=X.closest(".sidebar");Pe&&(Pe.style.zIndex="1");var Fe=X.querySelector(".global-graph-container");Fe&&(function(ue){A(ue,V,void 0).then(function(ie){B!==M?ie():E.push(ie)}).catch(function(ie){console.error("[Graph] Global render error:",ie)})})(Fe)}}function yn(){qe()?It():Nt()}function An(){H();var B=++k,V=f();S(V);for(var I=document.querySelectorAll(".graph-container"),X=0;X<I.length;X++)(function(Pe){A(Pe,V,B).then(function(Fe){B===k&&L.push(Fe)}).catch(function(Fe){console.error("[Graph] Local render error:",Fe)})})(I[X])}function at(B){var V=B.detail?B.detail.url:f();if(S(Se(V)),An(),de=Array.from(document.querySelectorAll(".global-graph-outer")),it)for(var I=0;I<Ye.length;I++)Ye[I].removeEventListener("click",it);Ye=Array.from(document.querySelectorAll(".global-graph-icon")),it=function(){yn()};for(var I=0;I<Ye.length;I++)Ye[I].addEventListener("click",it);ut&&document.removeEventListener("click",ut),ut=function(X){qe()&&!Hu(X,".global-graph-container, .global-graph-icon")&&It()},document.addEventListener("click",ut),ot&&document.removeEventListener("keydown",ot),ot=function(X){if(X.key==="Escape"){qe()&&It();return}X.key==="g"&&(X.ctrlKey||X.metaKey)&&!X.shiftKey&&(X.preventDefault(),yn())},document.addEventListener("keydown",ot),qe()&&Nt()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){at({detail:{url:f()}})}):at({detail:{url:f()}}),document.addEventListener("prenav",function(){H(),P()}),document.addEventListener("nav",at),document.addEventListener("render",at),document.addEventListener("themechange",v)}})();\n';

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