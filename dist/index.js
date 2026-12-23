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
var graph_inline_default = 'var Ci=Object.defineProperty;var Ri=(e,t,r)=>t in e?Ci(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var rn=(e,t,r)=>Ri(e,typeof t!="symbol"?t+"":t,r);var Fa=Object.hasOwnProperty;var mu,te,pu,Si,Ye,su,hu,Du,Xn,on,Ct,_u,jn,zn,Yn,Ti,Fu={},ln=[],Li=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,cn=Array.isArray;function Pe(e,t){for(var r in t)e[r]=t[r];return e}function Vn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Hn(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++pu,__i:-1,__u:0};return a==null&&te.vnode!=null&&te.vnode(i),i}function ft(e){return e.children}function an(e,t){this.props=e,this.context=t}function ct(e,t){if(t==null)return e.__?ct(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?ct(e):null}function Bi(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=Pe({},t);i.__v=t.__v+1,te.vnode&&te.vnode(i),xu(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??ct(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,ki(o,i,a),t.__e=t.__=null,i.__e!=r&&vu(i)}}function vu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),vu(e)}function cu(e){(!e.__d&&(e.__d=!0)&&Ye.push(e)&&!sn.__r++||su!=te.debounceRendering)&&((su=te.debounceRendering)||hu)(sn)}function sn(){try{for(var e,t=1;Ye.length;)Ye.length>t&&Ye.sort(Du),e=Ye.shift(),t=Ye.length,Bi(e)}finally{Ye.length=sn.__r=0}}function bu(e,t,r,o,a,i,l,f,n,d,m){var F,c,h,g,D,x,T,R=o&&o.__k||ln,k=t.length;for(n=wi(r,t,R,n,k),F=0;F<k;F++)(h=r.__k[F])!=null&&(c=h.__i!=-1&&R[h.__i]||Fu,h.__i=F,x=xu(e,h,c,a,i,l,f,n,d,m),g=h.__e,h.ref&&c.ref!=h.ref&&(c.ref&&$n(c.ref,null,h),m.push(h.ref,h.__c||g,h)),D==null&&g!=null&&(D=g),(T=!!(4&h.__u))||c.__k===h.__k?(n=gu(h,n,e,T),T&&c.__e&&(c.__e=null)):typeof h.type=="function"&&x!==void 0?n=x:g&&(n=g.nextSibling),h.__u&=-7);return r.__e=D,n}function wi(e,t,r,o,a){var i,l,f,n,d,m=r.length,F=m,c=0;for(e.__k=new Array(a),i=0;i<a;i++)(l=t[i])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[i]=Hn(null,l,null,null,null):cn(l)?l=e.__k[i]=Hn(ft,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[i]=Hn(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[i]=l,n=i+c,l.__=e,l.__b=e.__b+1,f=null,(d=l.__i=Mi(l,r,n,F))!=-1&&(F--,(f=r[d])&&(f.__u|=2)),f==null||f.__v==null?(d==-1&&(a>m?c--:a<m&&c++),typeof l.type!="function"&&(l.__u|=4)):d!=n&&(d==n-1?c--:d==n+1?c++:(d>n?c--:c++,l.__u|=4))):e.__k[i]=null;if(F)for(i=0;i<m;i++)(f=r[i])!=null&&(2&f.__u)==0&&(f.__e==o&&(o=ct(f)),Au(f,f));return o}function gu(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=gu(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=ct(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Mi(e,t,r,o){var a,i,l,f=e.key,n=e.type,d=t[r],m=d!=null&&(2&d.__u)==0;if(d===null&&f==null||m&&f==d.key&&n==d.type)return r;if(o>(m?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((d=t[l=a>=0?a--:i++])!=null&&(2&d.__u)==0&&f==d.key&&n==d.type)return l}return-1}function fu(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Li.test(t)?r:r+"px"}function un(e,t,r,o,a){var i,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||fu(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||fu(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(_u,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[Ct]=o[Ct]:(r[Ct]=jn,e.addEventListener(t,i?Yn:zn,i)):e.removeEventListener(t,i?Yn:zn,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function du(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[on]==null)t[on]=jn++;else if(t[on]<r[Ct])return;return r(te.event?te.event(t):t)}}}function xu(e,t,r,o,a,i,l,f,n,d){var m,F,c,h,g,D,x,T,R,k,b,S,I,v,p,E,A=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),i=[f=t.__e=r.__e]),(m=te.__b)&&m(t);e:if(typeof A=="function"){F=l.length;try{if(R=t.props,k=A.prototype&&A.prototype.render,b=(m=A.contextType)&&o[m.__c],S=m?b?b.props.value:m.__:o,r.__c?T=(c=t.__c=r.__c).__=c.__E:(k?t.__c=c=new A(R,S):(t.__c=c=new an(R,S),c.constructor=A,c.render=Pi),b&&b.sub(c),c.state||(c.state={}),c.__n=o,h=c.__d=!0,c.__h=[],c._sb=[]),k&&c.__s==null&&(c.__s=c.state),k&&A.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=Pe({},c.__s)),Pe(c.__s,A.getDerivedStateFromProps(R,c.__s))),g=c.props,D=c.state,c.__v=t,h)k&&A.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),k&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(k&&A.getDerivedStateFromProps==null&&R!==g&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(R,S),t.__v==r.__v||!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(R,c.__s,S)===!1){t.__v!=r.__v&&(c.props=R,c.state=c.__s,c.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(P){P&&(P.__=t)}),ln.push.apply(c.__h,c._sb),c._sb=[],c.__h.length&&l.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(R,c.__s,S),k&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(g,D,x)})}if(c.context=S,c.props=R,c.__P=e,c.__e=!1,I=te.__r,v=0,k)c.state=c.__s,c.__d=!1,I&&I(t),m=c.render(c.props,c.state,c.context),ln.push.apply(c.__h,c._sb),c._sb=[];else do c.__d=!1,I&&I(t),m=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++v<25);c.state=c.__s,c.getChildContext!=null&&(o=Pe(Pe({},o),c.getChildContext())),k&&!h&&c.getSnapshotBeforeUpdate!=null&&(x=c.getSnapshotBeforeUpdate(g,D)),p=m!=null&&m.type===ft&&m.key==null?yu(m.props.children):m,f=bu(e,cn(p)?p:[p],t,r,o,a,i,l,f,n,d),c.base=t.__e,t.__u&=-161,c.__h.length&&l.push(c),T&&(c.__E=c.__=null)}catch(P){if(l.length=F,t.__v=null,n||i!=null){if(P.then){for(t.__u|=n?160:128;f&&f.nodeType==8&&f.nextSibling;)f=f.nextSibling;i!=null&&(i[i.indexOf(f)]=null),t.__e=f}else if(i!=null)for(E=i.length;E--;)Vn(i[E])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),P.then||Eu(t),te.__e(P,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):f=t.__e=Ii(r.__e,t,r,o,a,i,l,n,d);return(m=te.diffed)&&m(t),128&t.__u?void 0:f}function Eu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Eu))}function ki(e,t,r){for(var o=0;o<r.length;o++)$n(r[o],r[++o],r[++o]);te.__c&&te.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){te.__e(i,a.__v)}})}function yu(e){return typeof e!="object"||e==null||e.__b>0?e:cn(e)?e.map(yu):e.constructor!==void 0?null:Pe({},e)}function Ii(e,t,r,o,a,i,l,f,n){var d,m,F,c,h,g,D,x=r.props||Fu,T=t.props,R=t.type;if(R=="svg"?a="http://www.w3.org/2000/svg":R=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((h=i[d])&&"setAttribute"in h==!!R&&(R?h.localName==R:h.nodeType==3)){e=h,i[d]=null;break}}if(e==null){if(R==null)return document.createTextNode(T);e=document.createElementNS(a,R,T.is&&T),f&&(te.__m&&te.__m(t,i),f=!1),i=null}if(R==null)x===T||f&&e.data==T||(e.data=T);else{if(i=R=="textarea"&&T.defaultValue!=null?null:i&&mu.call(e.childNodes),!f&&i!=null)for(x={},d=0;d<e.attributes.length;d++)x[(h=e.attributes[d]).name]=h.value;for(d in x)h=x[d],d=="dangerouslySetInnerHTML"?F=h:d=="children"||d in T||d=="value"&&"defaultValue"in T||d=="checked"&&"defaultChecked"in T||un(e,d,null,h,a);for(d in T)h=T[d],d=="children"?c=h:d=="dangerouslySetInnerHTML"?m=h:d=="value"?g=h:d=="checked"?D=h:f&&typeof h!="function"||x[d]===h||un(e,d,h,x[d],a);if(m)f||F&&(m.__html==F.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[];else if(F&&(e.innerHTML=""),bu(t.type=="template"?e.content:e,cn(c)?c:[c],t,r,o,R=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,l,i?i[0]:r.__k&&ct(r,0),f,n),i!=null)for(d=i.length;d--;)Vn(i[d]);f&&R!="textarea"||(d="value",R=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[d]||R=="progress"&&!g||R=="option"&&g!=x[d])&&un(e,d,g,x[d],a),d="checked",D!=null&&D!=e[d]&&un(e,d,D,x[d],a))}return e}function $n(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){te.__e(a,r)}}function Au(e,t,r){var o,a;if(te.unmount&&te.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||$n(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){te.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Au(o[a],t,r||typeof e.type!="function");r||Vn(e.__e),e.__c=e.__=e.__e=void 0}function Pi(e,t,r){return this.constructor(e,r)}mu=ln.slice,te={__e:function(e,t,r,o){for(var a,i,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(f){e=f}throw e}},pu=0,Si=function(e){return e!=null&&e.constructor===void 0},an.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Pe({},this.state),typeof e=="function"&&(e=e(Pe({},r),this.props)),e&&Pe(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),cu(this))},an.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),cu(this))},an.prototype.render=ft,Ye=[],hu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Du=function(e,t){return e.__v.__b-t.__v.__b},sn.__r=0,Xn=Math.random().toString(8),on="__d"+Xn,Ct="__a"+Xn,_u=/(PointerCapture)$|Capture$/i,jn=0,zn=du(!1),Yn=du(!0),Ti=0;function je(e){let t=Oi(Ui(e,"index"),!0);return t.length===0?"/":t}function Cu(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function qn(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Rt(e,t){let r=t??qn(),o=e.startsWith("/")?e:"/"+e;return r+o}function Gi(e,t){return e===t||e.endsWith("/"+t)}function Ui(e,t){return Gi(e,t)&&(e=e.slice(0,-t.length)),e}function Oi(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Ru(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Su(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function fn(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function nt(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function X(e,t,r){return Math.min(r,Math.max(t,e))}function _e(e,t,r){return e+(t-e)*r}function ge(e,t,r){let o=X((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Wi(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Xi=8;function Hi(e,t,r,o=Xi){let a=t,i=r,l=-1,f=-1;for(let n=0;n<r;n++){let d=n*t*4;for(let m=0;m<t;m++)e[d+m*4+3]<=o||(m<a&&(a=m),m>l&&(l=m),n<i&&(i=n),f=n)}return l<0?null:{x:a,y:i,width:l-a+1,height:f-i+1}}var zi=4096*4096;function Bu(e,t,r=1){let o=X(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>zi;)a/=2;return a}function Yi(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Tu(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var dn=128;function wu(e,t){let r=Yi(e),o=r?r[0]/r[1]:1,a=o>=1?dn:Math.max(1,Math.round(dn*o)),i=o>=1?Math.max(1,Math.round(dn/o)):dn,l={x:0,y:0,width:a,height:i},f=l,n=Tu(a,i,{willReadFrequently:!0}),d=Tu(t,t);if(!n||!d)return null;try{n[1].drawImage(e,0,0,a,i)}catch{return null}try{f=Hi(n[1].getImageData(0,0,a,i).data,a,i)}catch{}let m=Wi(f??l),F=t/m.width;try{d[1].drawImage(e,-m.x*F,-m.y*F,a*F,i*F)}catch{return null}return d[0]}var Lu=new Map;function Mu(e){let t=Lu.get(e);return t||(t=new Promise(r=>{let o=new Image;o.crossOrigin="anonymous",o.decoding="async",o.onload=()=>r(o),o.onerror=()=>{console.warn("[Graph] Could not load the image for a node:",e),r(null)},o.src=e}),Lu.set(e,t)),t}function ji(e,t,r){let o=e.map((m,F)=>F).sort((m,F)=>(t[F]??0)-(t[m]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),l=0,f=0,n=0,d=0;for(let m of o){let F=e[m]??0,c=t[m]??0;l>0&&l+F>r&&(f+=n,l=0,n=0),a[m]=l,i[m]=f,l+=F,n=Math.max(n,c),d=Math.max(d,l)}return{x:a,y:i,width:d,height:f+n}}var mn=4;function ku(e,t,r,o,a,i=2){let l=document.createElement("canvas"),f=l.getContext("2d");if(!f)throw new Error("2D canvas unavailable for graph labels");let n=Math.min(4,Math.max(1,i)*Math.max(o,1));for(;;){let d=t*n;f.font=`${d}px ${r}`;let m=f.measureText("Mg"),F=m.fontBoundingBoxAscent||d*.8,c=m.fontBoundingBoxDescent||d*.25,h=Math.ceil(F+c),g=e.map(T=>Math.ceil(f.measureText(T).width)),D=ji(g.map(T=>T+2*mn),g.map(()=>h+2*mn),a);if((D.width>a||D.height>a)&&n>.25){n*=.75;continue}l.width=X(D.width,1,a),l.height=X(D.height,1,a),f.font=`${d}px ${r}`,f.fillStyle="#fff",f.textBaseline="alphabetic";let x=e.map((T,R)=>{let k=(D.x[R]??0)+mn,b=(D.y[R]??0)+mn,S=g[R]??0;return f.fillText(T,k,b+F),{u0:k/l.width,v0:b/l.height,u1:(k+S)/l.width,v1:(b+h)/l.height,w:S/n,h:h/n}});return{canvas:l,rects:x}}}var pn={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:44,hoverLinkSlack:14,hoverShift:1,hoverFade:250},Iu={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Kn(e){return(Math.pow(.01,1-X(e,0,1))-.01)/(1-.01)}function Pu(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Nu(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Gu(e,t){return X(Math.log2(e)+1-t,0,1)}function Wu(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:l}=e,f=e.hideTags===!0,n=e.showTags&&!f,d=p=>f&&p!==o&&p.startsWith("tags/"),m=[],F=new Set,c=new Set,h=new Set([...t.keys()].filter(p=>!d(p)));function g(p,E){let A=p+`\n`+E;p===E||F.has(A)||(F.add(A),m.push({source:p,target:E}))}t.forEach((p,E)=>{if(h.has(E)){for(let A of p.links??[]){let P=je(A);h.has(P)&&g(E,P)}if(n)for(let A of p.tags??[]){if(i.includes(A))continue;let P=je("tags/"+A);c.add(P),g(E,P)}}});let D=new Map;for(let p in r){let E=je(p);if(h.has(E))for(let A of r[p]??[])!A||typeof A.url!="string"||(D.has(A.url)||D.set(A.url,A.text||A.url),g(E,A.url))}let x=new Map;for(let p of m)x.set(p.source,(x.get(p.source)??0)+1),x.set(p.target,(x.get(p.target)??0)+1);let T=new Set;if(a>=0){let p=[o],E=new Set([o]);for(let A=0;A<=a&&p.length>0;A++){let P=[];for(let H of p){T.add(H);for(let L of m)L.source===H&&!E.has(L.target)&&(E.add(L.target),P.push(L.target)),L.target===H&&!E.has(L.source)&&(E.add(L.source),P.push(L.source))}p=P}}else h.forEach(p=>T.add(p)),c.forEach(p=>T.add(p)),D.forEach((p,E)=>T.add(E));let R=e.linkImages??{},k=e.imageSize??1,b=p=>{let E=Object.prototype.hasOwnProperty.call(R,p)?R[p]:void 0;return typeof E=="string"&&E!==""?E:void 0},S=[],I=new Map;T.forEach(p=>{let E=D.has(p),A=!E&&p.startsWith("tags/"),P=E?D.get(p)??p:A?"#"+p.substring(5):t.get(p)?.title||p,H=b(p),L=Nu(x.get(p)??0,l),q={id:p,text:P,external:E,tag:A,radius:H?L*k:L};H&&(q.image=H),S.push(q),I.set(p,q)});let v=[];for(let p of m){let E=I.get(p.source),A=I.get(p.target);E&&A&&v.push({source:E,target:A})}return{nodes:S,links:v,linkKeys:F}}function Xu(e,t,r,o){return e*(1-t*Math.max(r,o))}function Vi(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function Uu(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,l)=>{o[l]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,l)=>o[l]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function Ou(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(f=>{let n=e();return n.initialize?.(f,o),n})}let l=(f=>{for(let n of a)n(f)});return l.initialize=(f,n)=>{t=f,n&&(o=n),i()},l.setGroups=f=>{r=f,i()},l}function $i(e){let t=[],r=new Set,o=null,a=(i=>{let l=e*i;for(let f of t){let n=o!==null&&r.has(f.id)?o:null;f.vx=(f.vx??0)+((n?n[0]:0)-(f.x??0))*l,f.vy=(f.vy??0)+((n?n[1]:0)-(f.y??0))*l}});return a.initialize=i=>{t=i},a.setFocus=(i,l)=>{r=i,o=i.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function Jn(e,t,r){return e>t?r>0?1-ge(t,t+r,e):0:1}function qi(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let l of e){let f=t.has(l.id)?r:o;l.vx=(l.vx??0)*f,l.vy=(l.vy??0)*f}});return a.initialize=i=>{e=i},a.setFactors=(i,l,f)=>{t=i,r=X(l,0,1),o=X(f,0,1)},a}function Ki(e=.25){let t=[],r=new Set,o=null,a=[0,0],i=f=>{if(a[0]=0,a[1]=0,!o||f.fx!=null||!r.has(f.id))return a;let n=f.x??0,d=f.y??0;return a[0]=X(n,o[0],o[2])-n,a[1]=X(d,o[1],o[3])-d,a},l=(f=>{if(o)for(let n of t){let[d,m]=i(n);d!==0&&(n.vx=(n.vx??0)+d*e),m!==0&&(n.vy=(n.vy??0)+m*e)}});return l.initialize=f=>{t=f},l.setBounds=(f,n)=>{r=f,o=f.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},l.outside=(f=0)=>{if(!o)return!1;for(let n of t){let[d,m]=i(n);if(Math.abs(d)>f||Math.abs(m)>f)return!0}return!1},l}function Hu(e,t,r,o){if(!(t>0)||!(e>=1)||!Number.isFinite(r+o))return[];let a=Math.max(r,0),i=Math.max(o,a);if(!(i>0))return[];let l=e*t/(2*Math.PI);if(l<=i||e<4)return[X(l,a,i)];let f=2*Math.PI/(e+e%2),n=i,d=2*i*Math.sin(Math.PI/e);for(let m=0;m<32;m++){let F=a+(i-a)*m/32,c=2*F*Math.sin(f),h=Math.hypot(i-F*Math.cos(f),F*Math.sin(f)),g=Math.min(c,h);g>d&&(d=g,n=F)}return n<i?[i,n]:[i]}function zu(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,l=e.y??0,f=t.map(c=>({id:c.id,theta:Math.atan2((c.y??0)-l,(c.x??0)-i)})).sort((c,h)=>c.theta-h.theta),n=2*Math.PI/(r>1?a+a%2:a),d=0,m=0;f.forEach((c,h)=>{d+=Math.cos(c.theta-h*n),m+=Math.sin(c.theta-h*n)});let F=Math.hypot(d,m)>1e-9?Math.atan2(m,d):0;return f.forEach((c,h)=>{o.set(c.id,{angle:F+h*n,ring:r>1?h%2:0})}),o}function Ji(e=.1){let t=[],r=null,o=null,a=[],i=[0,0],l=n=>{i[0]=0,i[1]=0;let d=r&&o&&n.fx==null?o.get(n.id):void 0;if(!d||!r)return i;let m=a[d.ring]??a[0]??0;return i[0]=(r.x??0)+Math.cos(d.angle)*m-(n.x??0),i[1]=(r.y??0)+Math.sin(d.angle)*m-(n.y??0),i},f=(n=>{if(!(!r||!o))for(let d of t){let[m,F]=l(d);m!==0&&(d.vx=(d.vx??0)+m*e),F!==0&&(d.vy=(d.vy??0)+F*e)}});return f.initialize=n=>{t=n},f.setRing=(n,d,m)=>{let F=n&&d&&d.size>0&&m.length>0&&m.every(c=>Number.isFinite(c)&&c>=0);r=F?n:null,o=F?d:null,a=F?m:[]},f.outside=(n=0)=>{if(!r||!o)return!1;for(let d of t){let[m,F]=l(d);if(Math.hypot(m,F)>n)return!0}return!1},f}function Qn(e,t,r){let o=Uu(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((D,x)=>o[x]),i=Ou(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=$i(r.centreStrength),f=new Set,n=Ou(()=>e.forceCollide(D=>Math.max(60,D.radius)).strength(.5)),d=qi(),m=Ji(),F=Ki(),c=null,h=new Set,g=e.forceSimulation(t.nodes).force("charge",i).force("centre",l).force("link",a).force("collide",n).force("settle",d).force("ring",m).force("bounds",F);return g.isolate=(D,x=!0)=>{f=D,l.setFocus(f,null),d.setFactors(f,1,1),F.setBounds(f,c);let T=x?D:new Set;if(T.size===h.size&&[...T].every(k=>h.has(k)))return;h=T;let R=Vi(t.nodes,h);i.setGroups(R),n.setGroups(R),o=Uu(t.links,h,r.linkStrength),a.strength((k,b)=>o[b])},g.focusCentre=D=>{l.setFocus(f,D)},g.settle=(D,x)=>{d.setFactors(f,D,x)},g.focusBounds=D=>{c=D,F.setBounds(f,c)},g.focusOutOfBounds=(D=0)=>F.outside(D),g.focusRing=(D,x,T)=>{m.setRing(D,x,T)},g.focusOffRing=(D=0)=>m.outside(D),g}function tr(e){return Math.min(e.margin,e.width/2,e.height/2)}function Yu(e,t,r){let o=tr(e);return[X(t,o,e.width-o),X(r,o,e.height-o)]}function ju(e,t,r){let o=tr(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function Vu(e,t){return Math.max(e==="focus"?.05:1,t)}function $u(e){return Vu(e.mode,e.magnification)}var Zn={m:1,a:0};function qu(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Zn.m=Vu(e.mode,t.magnification),Zn.a=Math.min(1,t.amount),Zn)}function St(e,t){return e*t/((e-1)*t+1)}function er(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Tt(e,t,r,o={x:0,y:0,scale:1}){let a=$u(e),i=qu(e),l=t-e.cx,f=r-e.cy,n=Math.hypot(l,f);if(n<1e-9){let g=D=>D<1?1/D:D;return o.x=e.cx,o.y=e.cy,o.scale=i?_e(g(a),g(i.m),i.a):g(a),o}let d=l/n,m=f/n,F=ju(e,d,m),c=n/F,h;if(e.mode==="focus"){if(c=Math.min(c,1),h=St(a,c),o.scale=er(a,c,h),i){let g=St(i.m,c);h=_e(h,g,i.a),o.scale=_e(o.scale,er(i.m,c,g),i.a)}}else h=St(a,c),o.scale=er(a,c,h);return o.x=e.cx+d*h*F,o.y=e.cy+m*h*F,o}function hn(e,t,r){let o=$u(e),a=t-e.cx,i=r-e.cy,l=Math.hypot(a,i);if(l<1e-9)return[e.cx,e.cy];let f=a/l,n=i/l,d=ju(e,f,n),m,F=qu(e);if(F){let c=Math.min(l/d,1),h=0,g=1;for(let D=0;D<40;D++){let x=(h+g)/2;_e(St(o,x),St(F.m,x),F.a)<c?h=x:g=x}m=(h+g)/2}else if(e.mode==="focus"){let c=Math.min(l/d,1);m=c/(o-(o-1)*c)}else{let c=o>1?o/(o-1)*.999999999:1/0,h=Math.min(l/d,c);m=h/(o-(o-1)*h)}return[e.cx+f*m*d,e.cy+n*m*d]}function nr(e,t){return!(e>1+1e-9)||!(t>0)?1:X((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Ku(e,t){let r=tr(e),o=X(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function Ju(e,t){return t>0?ge(2/3*t,t,e):1}function Dn(e,t,r,o,a,i){let l=Math.max(r-e,0,e-a),f=Math.max(o-t,0,t-i);return Math.hypot(l,f)}function Qu(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Qi=.7;function Zu(e,t){return t>0?1-ge(Qi*t,t,e):1}function eo(e){return Math.min(16,.25*e)}function rr(e,t,r){if(e*t>=0||!(r>0))return e;let o=X(t/r,-1,1);return e*(1-o*o)}var dt=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var to=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${dt}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,no=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,ro=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function uo(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${oo}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n  // A wall is a thin, darker film between two cells.\n  col *= 1.0 - 0.25 * film * fill;\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Ne=2048,oo=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Ne}, i / ${Ne}), 0);\n}`,io=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${dt}\n${oo}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,ao=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,lo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${dt}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,so=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,co=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${dt}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,fo=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,mo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${dt}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,po=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,ho=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${dt}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Do=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Ve=class{constructor(t,r=64){rn(this,"stride",t);rn(this,"data");rn(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},or=13,ir=4,ar=8,lr=9,sr=14,cr=9,go=0,xo=1,ye=.001,Zi=.8,ea=5,ta=10,na=.15,fr=24,ra=0,_o=1,Fo=2,ua=3;function ur(){return{glow:0,field:new Ve(or),cells:new Ve(ir),lines:new Ve(ar),arrows:new Ve(lr),nodes:new Ve(sr)}}function dr(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[ur(),ur(),ur()],labels:new Ve(cr)}}function pt(e){return Math.sqrt(Math.min(e,2))}var oa={hideScale:0,labelRadius:0};function Eo(e,t,r,o=oa){let a=pt(t.k);for(let i of e){let l=i.screen;Tt(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,l),l.visibility=Ju(l.scale,o.hideScale),l.scale*=a,l.labelRange=Zu(Math.hypot(l.x-r.cx,l.y-r.cy),o.labelRadius)}}function mr(e){return e<=1?e:Math.sqrt(e)}function yo(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=ye)continue;let l=Math.hypot(i.screen.x-t,i.screen.y-r)-$e(i);l>=o||a.set(i.sim.id,1-ge(0,o,l))}return a}function pr(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function Ao(e,t,r){let o=!1,a=i=>{let l=i.active?1:0,f=Lt(i.highlight??0,l,r);i.highlight=f,f!==l&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function Lt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function mt(e){return e.highlight===void 0?e.active?1:0:ge(0,1,e.highlight)}function ia(e,t){let r=1-X(t,0,1);return e?[0,r,1]:[r<1-ye?1:0,r,0]}function $e(e){return e.sim.radius*e.screen.scale}function hr(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<$e(e)+4}function Co(e,t,r,o=()=>!0){let a=null,i=1/0;for(let l of e){if(!o(l)||!hr(l,t,r))continue;let f=Math.hypot(t-l.screen.x,r-l.screen.y);f<i&&(a=l,i=f)}return a}function Dr(e,t,r,o=null){return o&&hr(o,t,r)?o:Co(e,t,r)}function aa(e,t,r,o,a,i){let l=a-r,f=i-o,n=l*l+f*f,d=n>0?X(((e-r)*l+(t-o)*f)/n,0,1):0;return Math.hypot(e-(r+d*l),t-(o+d*f))}function la(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,l=a.target.screen;i.visibility<.5&&l.visibility<.5||(o=Math.min(o,aa(t,r,i.x,i.y,l.x,l.y)))}return o}function Ro(e,t,r,o,a,i){return!a||!(i>0)||hr(a,r,o)||!(la(t,r,o)<=i)?Dr(e,r,o,a):Co(e,r,o,l=>l.active&&l!==a)??a}function So(e,t=dr()){let{nodes:r,links:o,hoveredId:a,options:i,palette:l}=e,f=X(e.hoverAmount??(a!==null?1:0),0,1),n=b=>t.layers[b.active?Fo:_o],d=(b,S)=>{let I=ia(b.active,mt(b));for(let v=0;v<ua;v++){let p=I[v];p>ye&&S(t.layers[v],p)}};t.labelColor=l.dark;let m=e.labelClip;t.labelClip=m&&m.radius>0?[m.x,m.y,m.radius]:[0,0,0];for(let b of t.layers)b.field.reset(),b.cells.reset(),b.lines.reset(),b.arrows.reset(),b.nodes.reset();t.labels.reset();let F=Zi*f,c=b=>i.focusOnHover?F*(1-mt(b)):0,h=fn(l.lightgray,l.light,F),g=fn(l.gray,l.light,F),D=(b,S,I)=>nt(b,S,h,l.gray,mt(I)),x=(b,S,I)=>nt(b,S,g,l.gray,mt(I)),T=()=>{if(t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let b of o){if(!b.drawLine)continue;let S=Math.min(b.source.screen.visibility,b.target.screen.visibility);if(S<=ye)continue;let I=n(b).lines,v=I.alloc(),p=I.data;p[v]=b.source.screen.x,p[v+1]=b.source.screen.y,p[v+2]=b.target.screen.x,p[v+3]=b.target.screen.y,D(p,v+4,b),p[v+7]=S}};if(i.organic){let b=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:b,blend:ea*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2},t.layers[ra].glow=0,t.layers[_o].glow=i.organicGlow,t.layers[Fo].glow=0}else t.membrane=null;if(t.membrane){let b=t.membrane.style==="cells",S=b?Math.max(0,i.cellSize??ta):0,I=fn(l.lightgray,l.gray,.3);t.lineHalfWidth=0;for(let v of r){let p=v.screen.visibility;if(p<=ye)continue;let E=c(v),A=$e(v)+S;d(v,(P,H)=>{let L=P.field.alloc(),q=P.field.data;if(q[L]=0,q[L+1]=v.screen.x,q[L+2]=v.screen.y,q[L+3]=v.screen.x,q[L+4]=v.screen.y,q[L+5]=A,q[L+6]=A,q[L+10]=p,q[L+11]=p,q[L+12]=H,!b){nt(q,L+7,v.stroke,l.light,E);return}nt(q,L+7,h,I,mt(v));for(let U=0;U<3;U++){let W=v.stroke[U]+(l.light[U]-v.stroke[U])*E;q[L+7+U]=q[L+7+U]+(W-q[L+7+U])*na}let be=P.cells.alloc(),B=P.cells.data;B[be]=v.screen.x,B[be+1]=v.screen.y,B[be+2]=A*p,B[be+3]=0})}for(let v of o){if(!v.drawLine)continue;let p=v.source,E=v.target;p.screen.visibility<=ye&&E.screen.visibility<=ye||d(v,({field:A},P)=>{let H=A.alloc(),L=A.data;L[H]=1,L[H+1]=p.screen.x,L[H+2]=p.screen.y,L[H+3]=E.screen.x,L[H+4]=E.screen.y,L[H+5]=$e(p)*.55,L[H+6]=$e(E)*.55,D(L,H+7,v),L[H+10]=p.screen.visibility,L[H+11]=E.screen.visibility,L[H+12]=P})}}else T();if(i.arrows){let b=2*Math.sqrt(i.linkThickness);for(let S of o){let I=S.source.screen,v=S.target.screen,p=Math.min(I.visibility,v.visibility);if(p<=ye)continue;let E=v.x-I.x,A=v.y-I.y,P=Math.hypot(E,A),H=$e(S.target)+1;if(!(P>H+4*b))continue;let L=E/P,q=A/P,be=n(S).arrows,B=be.alloc(),U=be.data;U[B]=v.x-L*H,U[B+1]=v.y-q*H,U[B+2]=L,U[B+3]=q,U[B+4]=b,x(U,B+5,S),U[B+8]=p}}let R=a===null?void 0:r.find(b=>b.sim.id===a);for(let b of r)b!==R&&vo(n(b).nodes,b,c(b),l.light);R&&vo(n(R).nodes,R,c(R),l.light);let k=X(e.labelOpacity??1,0,1);if(k<=ye&&!r.some(b=>(b.labelPin??0)>ye))return t;for(let b of r)b!==R&&bo(t,b,i,f,k,e.bounds);return R&&bo(t,R,i,f,k,e.bounds),t}function vo(e,t,r,o){let a=t.screen.visibility;if(a<=ye)return;let i=$e(t),l=e.alloc(),f=e.data;f[l]=t.screen.x,f[l+1]=t.screen.y,f[l+2]=i,f[l+3]=t.shape,nt(f,l+4,t.fill,o,r),nt(f,l+7,t.stroke,o,r),f[l+10]=i*t.strokeFactor,f[l+11]=a,f[l+12]=r,f[l+13]=To(t)?t.imageLayer:-1}function To(e){return e.imageLayer!=null&&e.imageLayer>=0}function bo(e,t,r,o,a,i){if(To(t))return;let l=mt(t),f=X(t.labelPin??0,0,1),n=mr(t.screen.scale),d=l<1&&o<1?Gu(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,m=Math.max(t.screen.labelRange*a*_e(d,1,l),f*t.screen.visibility);if(m<=ye)return;let F=Math.max(l,f),c=F>0?_e(n,Math.max(n,1),F):n;sa(e,t,c,m,i)}function sa(e,t,r,o,a){let i=t.label;if(!i||i.w<=0)return;let l=i.w*r,f=i.h*r,n=$e(t),d=t.screen.x-l/2,m=t.screen.y+n+5*r;if(a){let x=a.padding;d=X(d,x,Math.max(x,a.width-x-l)),m+f>a.height-x&&(m=t.screen.y-n-5*r-f),m=Math.max(m,x)}let[F,c,h]=e.labelClip;if(h>0&&Dn(F,c,d,m,d+l,m+f)>=h)return;let g=e.labels.alloc(),D=e.labels.data;D[g]=d,D[g+1]=m,D[g+2]=l,D[g+3]=f,D[g+4]=i.u0,D[g+5]=i.v0,D[g+6]=i.u1,D[g+7]=i.v1,D[g+8]=o}var fa=new Uint32Array(4),da=new Float32Array([1]),Lo=5,Bo=["u_size"];function wo(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");for(let[a,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let l=e.createShader(a);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,i),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(o,l),e.deleteShader(l)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(o));return o}function Mo(e,t,r){let o={};for(let a of r)o[a]=e.getUniformLocation(t,a);return o}function ko(e,t,r,o){let a=[];function i(b){let S=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,S),e.bufferData(e.ARRAY_BUFFER,new Float32Array(b),e.STATIC_DRAW),a.push(S),S}let l=i([-1,-1,1,-1,-1,1,1,1]),f=i([0,0,1,0,0,1,1,1]),n=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function d(b,S,I,v,p,E){let A=wo(e,b,S),P=e.createVertexArray();e.bindVertexArray(P),e.bindBuffer(e.ARRAY_BUFFER,I),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let H=e.createBuffer();a.push(H),e.bindBuffer(e.ARRAY_BUFFER,H);for(let[L,q,be]of p)e.enableVertexAttribArray(L),e.vertexAttribPointer(L,q,e.FLOAT,!1,v*4,be*4),e.vertexAttribDivisor(L,1);return e.bindVertexArray(null),{program:A,vao:P,instances:H,u:Mo(e,A,[...Bo,...E])}}let m=d(lo,so,l,ar,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),F=d(co,fo,n,lr,[[1,4,0],[2,1,4],[3,4,5]],[]),c=d(mo,po,l,sr,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),h=d(ho,Do,f,cr,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),g=e.createTexture();e.bindTexture(e.TEXTURE_2D,g),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let D=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,D),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function x(b){let S=e.createTexture();return e.bindTexture(e.TEXTURE_2D,S),e.texStorage2D(e.TEXTURE_2D,1,b,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),S}function T(b,S,I){let v=wo(e,b,S);return{program:v,vao:e.createVertexArray(),u:Mo(e,v,I)}}function R(){let b=[x(e.R32UI),x(e.R32UI)],S=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,S),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let I=!0,v=b.map(E=>{let A=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,A),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,E,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,S),I&&(I=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),A});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!I){for(let E of v)e.deleteFramebuffer(E);for(let E of b)e.deleteTexture(E);return e.deleteRenderbuffer(S),null}let p=T(io,ao,[...Bo,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return e.bindVertexArray(p.vao),e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),{pass:p,ids:b,fbos:v,depth:S,data:[]}}let k=null;if(o&&e.getExtension("EXT_color_buffer_float")){let b=x(e.RGBA16F),S=x(e.R16F),I=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,I),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,b,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,S,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let v=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),v){let p=d(to,no,l,or,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),E=o==="cells"?R():null,A=["u_field","u_opacity","u_blend","u_dpr","u_glow"];E&&A.push("u_cells","u_first","u_second","u_size","u_wall","u_reach");let P=T(ro,uo(!!E),A);k={field:p,fbo:I,texture:b,opacity:S,composite:P,cells:E}}else e.deleteFramebuffer(I),e.deleteTexture(b),e.deleteTexture(S)}return{buffers:a,membrane:k,line:m,arrow:F,node:c,label:h,atlas:g,images:D}}function ma(e,t){for(let i of t.buffers)e.deleteBuffer(i);let r=t.membrane,o=[t.line,t.arrow,t.node,t.label];r&&o.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let i of o)e.deleteProgram(i.program),e.deleteVertexArray(i.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let a=r?.cells;if(a){for(let i of a.fbos)e.deleteFramebuffer(i);for(let i of a.ids)e.deleteTexture(i);for(let i of a.data)i&&e.deleteTexture(i.texture);e.deleteRenderbuffer(a.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Io(e,t,r,o,a="goo"){let i=Math.max(1,Math.round(t*o)),l=Math.max(1,Math.round(r*o));e.width=i,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let f=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!f)return null;let n=f,d=ko(n,i,l,a),m=null,F=0,c=[],h=[],g=!1;function D(){!d||!m||(n.bindTexture(n.TEXTURE_2D,d.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,m),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),x(n.TEXTURE_2D))}function x(v){n.texParameteri(v,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(v,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(v,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(v,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}function T(){if(!d||F===0||c.length===0)return;n.bindTexture(n.TEXTURE_2D_ARRAY,d.images);let v=h.length!==c.length;v&&(n.texImage3D(n.TEXTURE_2D_ARRAY,0,n.RGBA,F,F,c.length,0,n.RGBA,n.UNSIGNED_BYTE,null),h=c.map(()=>null)),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),c.forEach((p,E)=>{!p||p===h[E]||(n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,E,F,F,1,n.RGBA,n.UNSIGNED_BYTE,p),h[E]=p,v=!0)}),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),v&&(n.generateMipmap(n.TEXTURE_2D_ARRAY),x(n.TEXTURE_2D_ARRAY))}function R(v){v.preventDefault(),d=null}function k(){if(!g)try{d=ko(n,i,l,a),h=[],D(),T(),I.onRestored?.()}catch(v){console.error("[Graph] Could not restore WebGL:",v)}}e.addEventListener("webglcontextlost",R),e.addEventListener("webglcontextrestored",k);function b(v,p){n.bindBuffer(n.ARRAY_BUFFER,v.instances),n.bufferData(n.ARRAY_BUFFER,p.view(),n.DYNAMIC_DRAW)}function S(v){n.useProgram(v.program),n.uniform2f(v.u.u_size??null,t,r)}let I={get organicSupported(){return!!d?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(v){m=v,D()},setImages(v,p){v!==F&&(h=[]),F=v,c=p.slice(),T()},render(v){if(g||!d||n.isContextLost())return;let p=d,E=1/o;n.viewport(0,0,i,l),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let A=v.membrane,P=Math.max(A?.blend??0,.001);function H(B,U,W){let De=Math.max(1,Math.ceil(W.count/Ne)),V=B.data[U];(!V||V.rows<De)&&(V&&n.deleteTexture(V.texture),V={texture:n.createTexture(),rows:Math.max(De,2*(V?.rows??0))},B.data[U]=V,n.bindTexture(n.TEXTURE_2D,V.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Ne,V.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,V.texture);let Fe=Math.floor(W.count/Ne),ue=W.count-Fe*Ne;if(Fe>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,Fe,n.RGBA,n.FLOAT,W.data,0),ue>0){let Ae=Fe*Ne*ir;n.texSubImage2D(n.TEXTURE_2D,0,0,Fe,ue,1,n.RGBA,n.FLOAT,W.data,Ae)}return V.texture}function L(B,U,W){let De=H(B,W,U.cells),V=B.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),S(V),n.uniform1i(V.u.u_cells??null,2),n.uniform1i(V.u.u_first??null,3),n.uniform1f(V.u.u_reach??null,fr),n.uniform1f(V.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,De),n.bindVertexArray(V.vao);for(let Fe of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,B.fbos[Fe]),n.clearBufferuiv(n.COLOR,0,fa),n.clearBufferfv(n.DEPTH,0,da),U.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,B.ids[Fe===0?1:0]),n.uniform1f(V.u.u_skipFirst??null,Fe),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,U.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),De}function q(B,U,W){if(!A)return;n.bindFramebuffer(n.FRAMEBUFFER,B.fbo),n.clear(n.COLOR_BUFFER_BIT);let De=B.field;b(De,U.field),S(De),n.uniform1f(De.u.u_pad??null,7*P+2),n.uniform1f(De.u.u_blend??null,P),n.uniform1f(De.u.u_edge??null,A.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(De.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,U.field.count);let V=B.cells,Fe=V?L(V,U,W):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let ue=B.composite;n.useProgram(ue.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,B.texture),n.uniform1i(ue.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,B.opacity),n.uniform1i(ue.u.u_opacity??null,1),n.uniform1f(ue.u.u_blend??null,P),n.uniform1f(ue.u.u_dpr??null,o),n.uniform1f(ue.u.u_glow??null,U.glow),V&&Fe&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Fe),n.uniform1i(ue.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,V.ids[0]),n.uniform1i(ue.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,V.ids[1]),n.uniform1i(ue.u.u_second??null,4),n.uniform2f(ue.u.u_size??null,t,r),n.uniform1f(ue.u.u_wall??null,A.edgeWidth),n.uniform1f(ue.u.u_reach??null,fr)),n.bindVertexArray(ue.vao),n.drawArrays(n.TRIANGLES,0,3)}function be(B,U){if(B.field.count>0&&p.membrane&&q(p.membrane,B,U),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),B.lines.count>0){let W=p.line;b(W,B.lines),S(W),n.uniform1f(W.u.u_halfWidth??null,v.lineHalfWidth),n.uniform1f(W.u.u_aa??null,E),n.bindVertexArray(W.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,B.lines.count)}if(B.arrows.count>0){let W=p.arrow;b(W,B.arrows),S(W),n.bindVertexArray(W.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,B.arrows.count)}if(B.nodes.count>0){let W=p.node;b(W,B.nodes),S(W),n.uniform1f(W.u.u_aa??null,E),n.activeTexture(n.TEXTURE0+Lo),n.bindTexture(n.TEXTURE_2D_ARRAY,p.images),n.uniform1i(W.u.u_images??null,Lo),n.bindVertexArray(W.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,B.nodes.count)}}if(v.layers.forEach(be),v.labels.count>0&&m){let B=p.label;b(B,v.labels),S(B),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,p.atlas),n.uniform1i(B.u.u_atlas??null,0);let U=v.labelColor;n.uniform3f(B.u.u_color??null,U[0],U[1],U[2]);let W=v.labelClip;n.uniform4f(B.u.u_clip??null,W[0],W[1],W[2],eo(W[2])),n.bindVertexArray(B.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,v.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){g||(g=!0,e.removeEventListener("webglcontextlost",R),e.removeEventListener("webglcontextrestored",k),d&&!n.isContextLost()&&ma(n,d),d=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return I}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,l=.5,f=.5,n=.12,d=.02;function m(D,x){return typeof D=="number"&&isFinite(D)?D:x}function F(){var D=Cu(),x=qn();return x&&D.startsWith(x.replace(/^\\//,""))&&(D=D.slice(x.replace(/^\\//,"").length),D.startsWith("/")&&(D=D.slice(1))),D}function c(D){var x=document.querySelector(\'script[src="\'+D+\'"]\');return x?Promise.resolve():new Promise(function(T,R){var k=document.createElement("script");k.src=D,k.crossOrigin="anonymous",k.onload=T,k.onerror=R,document.head.appendChild(k)})}function h(D,x){D.textContent=x,D.style.display="flex",D.style.alignItems="center",D.style.justifyContent="center",D.style.color="var(--gray)",D.style.fontSize="0.9rem"}c("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){g()}).catch(function(D){console.error("[Graph] Failed to load libraries:",D);for(var x=document.querySelectorAll(".graph-container"),T=0;T<x.length;T++)h(x[T],"Graph could not load. Check your network connection.")});function g(){var D=window.d3;if(!D){console.error("[Graph] Libraries not loaded");return}var x="graph-visited",T="graph-hide-tags",R=!1;try{R=localStorage.getItem(T)==="true"}catch{}function k(y){R=y;try{localStorage.setItem(T,y?"true":"false")}catch{}}function b(){Fr(),Dt()&&Fn()}var S=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function I(y,K){var O=document.createElement("button");O.type="button",O.className="graph-tags-toggle",O.innerHTML=S,O.setAttribute("aria-pressed",K?"true":"false"),O.setAttribute("aria-label","Hide tags"),O.title=K?"Show tags":"Hide tags",O.addEventListener("click",function(){k(!R),b()}),y.appendChild(O)}var v=null;function p(){return v||(v=fetch(Rt("static/graphExternalLinks.json")).then(function(y){return y.ok?y.json():{}}).catch(function(y){return console.warn("[Graph] Could not load external links:",y),{}})),v}var E=null;function A(){return E||(E=fetch(Rt("static/graphLinkImages.json")).then(function(y){return y.ok?y.json():{}}).catch(function(y){return console.warn("[Graph] Could not load link images:",y),{}})),E}function P(y){return/^https?:\\/\\//i.test(y)?y:Rt(y)}function H(){return new Set(JSON.parse(localStorage.getItem(x)||"[]"))}function L(y){var K=H();K.add(y),localStorage.setItem(x,JSON.stringify(Array.from(K)))}function q(y,K){if(!y)return K;var O=document.createElement("div");O.style.color=y,O.style.position="absolute",O.style.visibility="hidden",document.body.appendChild(O);var w=getComputedStyle(O).color;return O.remove(),w||K}function be(y){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(y).catch(function(){}),new Promise(function(K){setTimeout(K,1500)})])}async function B(y,K,O,w){w=w||null;var Le=je(K);Le===""&&(Le="index");var Ge=H();Ru(y);function _t(){return O!==void 0&&O!==De}if(_t())return function(){};var ie=JSON.parse(y.dataset.cfg||"{}"),Be=ie.display||{},No=ie.forces||{},Go=ie.drag,qe=ie.hover!==!1,Uo=m(ie.scale,1),Oo=m(ie.fontSize,.6),Wo=!!ie.focusOnHover;function re(u,s=-1/0,_=1/0){return X(m(Be[u],pn[u]),s,_)}function vr(u){return typeof Be[u]=="boolean"?Be[u]:pn[u]}function Ke(u){return m(No[u],Iu[u])}var Ft={organic:vr("organic"),organicStyle:Be.organicStyle==="goo"||Be.organicStyle==="cells"?Be.organicStyle:pn.organicStyle,cellSize:re("cellSize",0,60),organicBlend:re("organicBlend",.05,10),organicGlow:re("organicGlow",0,1),linkThickness:re("linkThickness",0),arrows:vr("arrows"),textFadeThreshold:re("textFadeThreshold"),focusOnHover:Wo},br=getComputedStyle(document.documentElement),gr=br.getPropertyValue("--bodyFont").trim()||"sans-serif",xr=Oo*15,Xo=be(xr+"px "+gr),Ho=ie.showExternalLinks!==!1?p():Promise.resolve({}),zo=ie.showLinkImages!==!1?A():Promise.resolve({}),vn;try{var Er=await fetchData;vn=new Map;for(var yr in Er)vn.set(je(yr),Er[yr])}catch(u){return console.error("[Graph] Error loading data:",u),function(){}}var Ar=!w&&!!ie.showTags&&ie.tagToggle!==!1,Cr=Ar&&R,Yo=await Ho||{},jo=await zo||{};if(_t())return function(){};for(var le=Wu({data:vn,externalLinks:Yo,slug:Le,depth:ie.depth,showTags:!!ie.showTags,hideTags:Cr,removeTags:ie.removeTags||[],nodeSize:re("nodeSize",0),linkImages:jo,imageSize:re("imageSize",.5,5)}),Je=new Map,It=0;It<le.nodes.length;It++)Je.set(le.nodes[It].id,le.nodes[It]);var Ce=null;if(w&&Array.isArray(w.initial)&&(Ce=new Set(w.initial.filter(function(u){return Je.has(u)}))),w&&w.positions)for(var Rr in w.positions){var bn=Je.get(Rr),vt=w.positions[Rr];bn&&vt&&isFinite(vt[0])&&isFinite(vt[1])&&(bn.x=vt[0],bn.y=vt[1])}function Re(u){return Ce===null||Ce.has(u)}function Sr(){return Ce===null?le:{nodes:le.nodes.filter(function(u){return Ce.has(u.id)}),links:le.links.filter(function(u){return Ce.has(u.source.id)&&Ce.has(u.target.id)}),linkKeys:le.linkKeys}}var we=Sr(),xe=we.nodes,rt=Math.max(0,Ke("linkDistance")),Tr={centreStrength:Kn(Ke("centreForce")),chargeStrength:Pu(Ke("repelForce")),linkStrength:Kn(Ke("linkForce")),linkDistance:rt},$=Qn(D,we,Tr),Lr=$.force("link");$.stop();function ut(u,s){return Su(q(br.getPropertyValue(u).trim(),s))}var Vo=ut("--secondary","#c792ea"),$o=ut("--tertiary","#82aaff"),Pt={gray:ut("--gray","#6c6c6c"),lightgray:ut("--lightgray","#d4d4d4"),dark:ut("--dark","#1a1a1a"),light:ut("--light","#f5f5f5")};if(await Xo,_t())return $.stop(),function(){};var se=y.offsetWidth,ce=y.offsetHeight||250,gn=window.devicePixelRatio||1,Z=document.createElement("canvas");Z.style.display="block",Z.style.touchAction="none",y.appendChild(Z);var Se=null;try{Se=Io(Z,se,ce,gn,Ft.organic?Ft.organicStyle:null)}catch(u){console.error("[Graph] Could not set up WebGL2:",u)}if(!Se)return $.stop(),Z.remove(),h(y,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Ft.organic=Ft.organic&&Se.organicSupported,Ar&&I(y,Cr);var oe=Be.lens==="focus"||Be.lens==="scroll"?Be.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Ue=re("lensMagnification",1,16),Br=re("lensReach",0),wr=re("lensPull",0,.9),Mr=Br>0?1-wr:1,qo=re("lensTransition",0),Nt=re("lensSpread",0,200),Ko=re("hoverLinkSlack",0),kr=re("hoverShift",0,4),Ir=re("hoverFade",0),Jo=Math.max(0,Ke("hoverRestHold")),Qo=Math.max(0,Ke("hoverFocusHold")),Pr=Math.max(0,Ke("hoverSettleFade")),Nr=re("lensLinkPull",0,.9),Zo=re("lensLinkPullRadius",0),ei=Math.min(.9,Nr*a),bt=re("lensInset",0,Math.min(se,ce)/3),Gt={hideScale:re("lensHideScale",0,1),labelRadius:re("lensLabelRadius",0)},ti=1-re("lensSmoothing",0,.95),xn=nr(Ue,i),ni=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),ot=!1,Ut=0,Gr=ku(le.nodes.map(function(u){return u.text}),xr,gr,gn,Se.maxTextureSize,mr(Ue*pt(2)));Se.setLabelAtlas(Gr.canvas);for(var Ot=[],Qe=new Map,Wt=0;Wt<le.nodes.length;Wt++){var Me=le.nodes[Wt],Ur=Me.id===Le||Me.external?Vo:Ge.has(Me.id)||Me.tag?$o:Pt.gray,Or=Me.tag||Me.external,Wr={sim:Me,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:Me.external?xo:go,fill:Or?Pt.light:Ur,stroke:Ur,strokeFactor:Or?.25:0,label:Gr.rects[Wt],active:!1,highlight:0,labelPin:0,reveal:1};Ot.push(Wr),Qe.set(Me.id,Wr)}for(var fe=Ot.filter(function(u){return Re(u.sim.id)}),it=Ot.filter(function(u){return!!u.sim.image}).slice(0,Se.maxImageLayers),En=0,yn=0;yn<it.length;yn++)En=Math.max(En,it[yn].sim.radius);var Xr=Bu(En*Ue*pt(2),gn,it.length),An=it.map(function(){return null}),Cn=!1;it.forEach(function(u,s){Mu(P(u.sim.image)).then(function(_){if(!(Wn||!_)){var C=wu(_,Xr);C&&(An[s]=C,Cn=!0)}})});function ri(){Se.setImages(Xr,An),it.forEach(function(u,s){An[s]&&(u.imageLayer=s,u.fill=Pt.light,u.strokeFactor=n)})}for(var Rn=0,Sn=0;Sn<le.nodes.length;Sn++)Rn=Math.max(Rn,le.nodes[Sn].radius);var Hr=le.links.map(function(u){var s=le.linkKeys.has(u.target.id+`\n`+u.source.id);return{source:Qe.get(u.source.id),target:Qe.get(u.target.id),drawLine:!(s&&u.source.id.localeCompare(u.target.id)<0),active:!1,highlight:0}}),Te=Hr.filter(function(u){return Re(u.source.sim.id)&&Re(u.target.sim.id)}),N={mode:oe,width:se,height:ce,margin:bt,cx:se/2,cy:ce/2,magnification:oe==="focus"?1:Ue,mix:oe==="focus"?{magnification:Ue,amount:0}:null},gt=[se/2,ce/2],Oe=1,xt=oe==="focus"?0:1,at=xt,Et=new Map,Ze=we.links.map(function(){return rt}),Xt=Ze.slice(),We=!0,Tn=!0,Y={k:1,x:se/2,y:ce/2},Ht=!0,Ee=null,de=[0,0];function zt(){for(var u={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},s=0;s<xe.length;s++){var _=xe[s];_.x<u.minX&&(u.minX=_.x),_.x>u.maxX&&(u.maxX=_.x),_.y<u.minY&&(u.minY=_.y),_.y>u.maxY&&(u.maxY=_.y)}return u}function Ln(){var u=zt();return isFinite(u.minX)?[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2]:[0,0]}function zr(u,s){var _=2*(bt+Math.min(s,Math.min(se,ce)/8)),C=Math.max(se-_,1)/Math.max(u.maxX-u.minX,1),M=Math.max(ce-_,1)/Math.max(u.maxY-u.minY,1);return X(Math.min(C,M,1)*Uo,e,t)}var Xe=null;function Bn(){return Xe||(Xe=ii()),Xe}var ui=!!(w&&w.stableFit);function oi(u){var s=Math.max(se/2-bt,1),_=Math.max(ce/2-bt,1);return{minX:Math.min(isFinite(u.minX)?u.minX:0,-s),minY:Math.min(isFinite(u.minY)?u.minY:0,-_),maxX:Math.max(isFinite(u.maxX)?u.maxX:0,s),maxY:Math.max(isFinite(u.maxY)?u.maxY:0,_)}}function ii(){var u=zt();if(ui&&(u=oi(u)),!isFinite(u.minX))return{k:1,x:se/2,y:ce/2};var s=zr(u,0);s=zr(u,Rn*pt(s));var _=oe==="scroll"&&Ee?Ee:[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2];return{k:s,x:se/2-s*_[0],y:ce/2-s*_[1]}}function ai(u){var s=Ht?1:1-Math.pow(1-ti,u/16.666666666666668),_=Ht?1:u/qo,C=!1,M=.15;if(Ht)Y=Bn(),C=!0;else if(oe==="scroll"){var G=_e(Y.k,Bn().k,M),z=Ee||Ln();C=Yr(G,se/2-G*z[0],ce/2-G*z[1])}else if(!(ae||me!==null)){var J=Bn(),ee=_e(Y.k,J.k,M);C=Yr(ee,_e(Y.x,J.x,M),_e(Y.y,J.y,M))}if(oe==="focus"){var Q=Yu(N,gt[0],gt[1]),ve=ae?1:s,pe=_e(N.cx,Q[0],ve),At=_e(N.cy,Q[1],ve),nn=_e(N.magnification,Oe,s);Math.abs(nn-Oe)<.001&&(nn=Oe);var iu=Lt(xt,at,_);(Math.abs(pe-N.cx)>.01||Math.abs(At-N.cy)>.01||iu!==xt||nn!==N.magnification)&&(C=!0),N.cx=pe,N.cy=At,xt=iu,N.magnification=nn,N.mix.amount=ge(0,1,xt)}else if(!j&&(de[0]!==0||de[1]!==0)){jr(de[0]*u,de[1]*u);var au=Math.pow(.94,u/16);de[0]*=au,de[1]*=au,Math.hypot(de[0],de[1])<.01&&(de=[0,0]),C=!0}var Ai=!ni||ot||j?1:0,lu=Lt(Ut,Ai,_);return lu!==Ut&&(C=!0),Ut=lu,Ht=!1,C}function Yr(u,s,_){var C=Math.abs(u-Y.k)>Y.k*1e-4||Math.abs(s-Y.x)>.01||Math.abs(_-Y.y)>.01;return Y={k:u,x:s,y:_},C}function li(u){var s=zt();return isFinite(s.minX)?[X(u[0],s.minX,s.maxX),X(u[1],s.minY,s.maxY)]:u}function jr(u,s){Ee||(Ee=Ln());var _=1/(Y.k*Ue),C=[Ee[0]-u*_,Ee[1]-s*_];Ee=li(C),Ee[0]!==C[0]&&(de[0]=0),Ee[1]!==C[1]&&(de[1]=0)}function Yt(u,s){var _=hn(N,u,s);return[(_[0]-Y.x)/Y.k,(_[1]-Y.y)/Y.k]}var me=null,jt=[],ne=!0,j=null,ae=null,Vr=!1,He=null,Vt=new Set,he=null,ke=null,Ie=null,$t=0,$r=!1,wn=0;Se.onRestored=function(){ne=!0};function et(){return me!==null&&Qe.get(me)||null}function yt(u){$.alpha()<u&&$.alpha(u)}function qt(){var u=et(),s=ae||(u?u.sim:null);He&&He!==s&&(He.fx=null,He.fy=null),s&&s!==He&&(s.fx=s.x,s.fy=s.y),He=s,$.isolate(Vt,!ae),$.focusCentre(Ie),$.alphaTarget(ae?.3:u?.18:0),wn=performance.now()}function tt(u){if(u!==me){me=u,Vt=pr(fe,Te,u);var s=et();Ie=s&&isFinite(s.sim.x)&&isFinite(s.sim.y)?[s.sim.x,s.sim.y]:null,oe==="scroll"&&u!==null&&!Ee&&(Ee=Ln()),he=nu(et()),Nn(),qt(),yt(.2),We=!0,oe==="focus"&&(Z.style.cursor=Mn(et())),ne=!0,w&&typeof w.onHover=="function"&&jt.push(u)}}function si(u,s){var _=se/2,C=ce/2,M=rr(s[0]-u[0],(u[0]+s[0])/2-_,_),G=rr(s[1]-u[1],(u[1]+s[1])/2-C,C);if(!(M===0&&G===0)){var z=Yt(u[0],u[1]),J=Yt(u[0]+M,u[1]+G),ee=(z[0]-J[0])*kr,Q=(z[1]-J[1])*kr;if(!(!isFinite(ee)||!isFinite(Q)||ee===0&&Q===0)){for(var ve=0;ve<fe.length;ve++)if(fe[ve].active){var pe=fe[ve].sim;pe.x+=ee,pe.y+=Q,pe.fx!=null&&(pe.fx+=ee),pe.fy!=null&&(pe.fy+=Q)}Xe=null,Ie&&(Ie=[Ie[0]+ee,Ie[1]+Q],$.focusCentre(Ie)),We=!0,ne=!0}}}function qr(u){return!(w&&typeof w.canOpen=="function"&&!w.canOpen(u))}function Mn(u){return u&&qr(u.sim.id)?"pointer":""}function ci(u){qr(u.id)&&(u.external?window.open(u.id,"_blank","noopener,noreferrer"):window.location.href=Rt(u.id))}function kn(u){var s=Z.getBoundingClientRect();return[u.clientX-s.left,u.clientY-s.top]}function Kt(u){return Dr(fe,u[0],u[1],et())}function In(u){var s=Ro(fe,Te,u[0],u[1],et(),Ko);return s?s.sim.id:null}function fi(){return In([N.cx,N.cy])}function Kr(u){if(!(j||u.pointerType==="mouse"&&u.button!==0)){var s=kn(u);ke=s,u.pointerType!=="touch"&&(ot=!0);var _=Kt(s);if(j={id:u.pointerId,start:s,last:s,lastTime:u.timeStamp,startTime:u.timeStamp,moved:!1,stopsFling:oe==="scroll"&&Math.hypot(de[0],de[1])>d},de=[0,0],Z.setPointerCapture)try{Z.setPointerCapture(u.pointerId)}catch{}oe==="focus"?(gt=s,at=1,Oe=Mr,_&&Go&&u.pointerType==="mouse"&&(ae=_.sim,qt(),yt(.3)),tt(_?_.sim.id:null)):(Vr=!0,ne=!0)}}function Jr(u){var s=kn(u),_=ke;if(ke=s,!j||u.pointerId!==j.id){if(u.pointerType==="touch")return;if(ot||(ne=!0),ot=!0,!qe||oe==="scroll"){Z.style.cursor=Mn(Kt(s));return}var C=me;tt(In(s)),_&&me!==null&&me===C&&si(_,s);return}var M=s[0]-j.last[0],G=s[1]-j.last[1],z=Math.max(u.timeStamp-j.lastTime,1);j.last=s,j.lastTime=u.timeStamp,Math.hypot(s[0]-j.start[0],s[1]-j.start[1])>6&&(j.moved=!0),oe==="focus"?gt=s:j.moved&&(jr(M,G),de=[.7*de[0]+.3*M/z,.7*de[1]+.3*G/z]),ne=!0}function Jt(u){if(!(!j||u.pointerId!==j.id)){var s=kn(u),_=!j.moved&&!j.stopsFling&&u.timeStamp-j.startTime<500;if(u.timeStamp-j.lastTime>80&&(de=[0,0]),ae&&(ae=null,qt()),j=null,oe==="focus"&&u.pointerType!=="mouse"&&(at=0,Oe=1),u.type==="pointerup"&&_){var C=Kt(s);C&&ci(C.sim)}if(oe==="scroll"?qe||tt(null):(u.pointerType==="touch"||!qe)&&tt(null),(!qe||oe==="scroll")&&u.pointerType!=="touch"){var M=Mn(Kt(s));M&&(Z.style.cursor=M)}ne=!0}}function Qr(u){j||u.pointerType==="touch"||(ke=null,ot=!1,ne=!0,oe==="scroll"?Z.style.cursor="":tt(null))}function Zr(u){if(!(oe!=="focus"||u.pointerType==="touch")&&!(j&&u.pointerId===j.id)){var s=Z.getBoundingClientRect(),_=Dn(u.clientX,u.clientY,s.left,s.top,s.left+s.width,s.top+s.height),C=_>0?1-wr*Qu(_,Br):Mr,M=_>0?0:1;C===Oe&&C===1&&M===at||(gt=[u.clientX-s.left,u.clientY-s.top],Oe=C,at=M,ne=!0)}}function eu(){j||(ot=!1,at=0,Oe=1,ne=!0)}Z.addEventListener("pointerdown",Kr),Z.addEventListener("pointermove",Jr),Z.addEventListener("pointerup",Jt),Z.addEventListener("pointercancel",Jt),Z.addEventListener("pointerleave",Qr),window.addEventListener("pointermove",Zr,{passive:!0}),document.documentElement.addEventListener("mouseleave",eu);var tu=dr(),Pn={x:N.cx,y:N.cy,radius:Gt.labelRadius},lt={nodes:fe,links:Te,hoveredId:null,options:Ft,palette:Pt,bounds:{width:se,height:ce,padding:4},labelClip:Pn,labelOpacity:0,hoverAmount:0};function di(){if(me===null||!(Y.k>0)){$.focusBounds(null);return}var u=Ku(N,he?Math.max(xn,he.keep):xn);$.focusBounds([(u[0]-Y.x)/Y.k,(u[1]-Y.y)/Y.k,(u[2]-Y.x)/Y.k,(u[3]-Y.y)/Y.k])}function mi(u){var s=se<=ce?Tt(N,N.cx+u,N.cy):Tt(N,N.cx,N.cy+u);return Math.hypot(s.x-N.cx,s.y-N.cy)}function pi(u){var s=se<=ce?hn(N,N.cx+u,N.cy):hn(N,N.cx,N.cy+u);return Math.hypot(s[0]-N.cx,s[1]-N.cy)}function nu(u){if(oe!=="scroll"||!qe||!(Nt>0)||!u)return null;var s=[];Vt.forEach(function(J){var ee=Qe.get(J);ee&&J!==u.sim.id&&s.push(ee.sim)});var _=u.sim.radius*Ue*pt(Y.k)+.75*Nt,C=Gt.hideScale>0?nr(Ue,Gt.hideScale):.9,M=Math.max(mi(.95*Math.max(xn,C)*ru()),_+Nt),G=Hu(s.length,Nt,_,M);if(G.length===0)return null;var z=G.map(pi);return{hub:u.sim,slots:zu(u.sim,s,G.length),radii:z,world:G.map(function(){return 0}),keep:Math.min(1,1.05*z[0]/ru())}}function ru(){return Math.max(Math.min(se,ce)/2-Math.min(bt,se/2,ce/2),1)}function Nn(){if(!he||!(Y.k>0)){$.focusRing(null,null,[]);return}for(var u=0;u<he.radii.length;u++)he.world[u]=he.radii[u]/Y.k;$.focusRing(he.hub,he.slots,he.world)}function hi(){if(We){We=!1;var u=me!==null?ei:Nr*(N.mix?N.mix.amount:1),s=!!he&&Y.k>0;if(!(u===0&&Tn&&!s)){Et.clear(),me!==null?Et.set(me,1):u>0&&yo(fe,N.cx,N.cy,Zo,Et);for(var _=0,C=0;C<we.links.length;C++){var M=we.links[C],G=null;s&&(M.source===he.hub?G=he.slots.get(M.target.id):M.target===he.hub&&(G=he.slots.get(M.source.id)));var z=G?he.world[G.ring]:Xu(rt,u,Et.get(M.source.id)||0,Et.get(M.target.id)||0);Xt[C]=z,_=Math.max(_,Math.abs(z-Ze[C]))}if(_>r*Math.max(rt,1)){var J=Ze;Ze=Xt,Xt=J,Tn=u===0&&!s,Lr.distance(function(ee,Q){return Ze[Q]}),yt(o)}}}}var Qt=w?Math.max(0,m(w.revealFade,600)):0,Gn=!1,Zt=[],en=null,Un=0,On=!1;function Di(u,s){return typeof u=="string"?u:typeof u=="function"?u(s):u&&typeof u=="object"?u[s]:null}function st(u){return!!u&&isFinite(u.x)&&isFinite(u.y)}function _i(){for(var u=0,s=0,_=0,C=0;C<xe.length;C++)st(xe[C])&&(u+=xe[C].x,s+=xe[C].y,_++);return _>0?[u/_,s/_]:null}function Fi(u,s){if(u.vx=0,u.vy=0,!st(u)){var _=s!=null&&Re(s)?Je.get(s):null;if(!st(_)){_=null;for(var C=0;C<le.links.length&&!_;C++){var M=le.links[C],G=M.source===u?M.target:M.target===u?M.source:null;G&&Re(G.id)&&st(G)&&(_=G)}}var z=_i(),J,ee,Q,ve;if(_)ee=_.x,Q=_.y,J=z?Math.atan2(Q-z[1],ee-z[0]):Math.random()*2*Math.PI,(!z||Math.hypot(ee-z[0],Q-z[1])<1)&&(J=Math.random()*2*Math.PI),J+=(Math.random()-.5)*(Math.PI/1.5),ve=_.radius+u.radius+4;else{var pe=zt();ee=z?z[0]:0,Q=z?z[1]:0,J=Math.random()*2*Math.PI,ve=isFinite(pe.minX)?Math.hypot(pe.maxX-pe.minX,pe.maxY-pe.minY)/2+Math.max(rt,30):Math.random()*10}u.x=ee+Math.cos(J)*ve,u.y=Q+Math.sin(J)*ve}}function vi(){var u=$.alpha();$.stop(),we=Sr(),xe=we.nodes,fe=Ot.filter(function(s){return Re(s.sim.id)}),Te=Hr.filter(function(s){return Re(s.source.sim.id)&&Re(s.target.sim.id)}),lt.nodes=fe,lt.links=Te,$=Qn(D,we,Tr),$.stop(),$.alpha(Math.max(u,.3)),Lr=$.force("link"),Ze=we.links.map(function(){return rt}),Xt=Ze.slice(),Tn=!0,Vt=pr(fe,Te,me),he=nu(et()),Nn(),qt(),Xe=null,We=!0,ne=!0}function bi(){if(Zt.length!==0){var u=Zt;if(Zt=[],Ce!==null){for(var s=0,_=0;_<u.length;_++)for(var C=u[_].ids,M=0;M<C.length;M++){var G=C[M],z=Je.get(G);if(!(!z||Ce.has(G))){Fi(z,Di(u[_].from,G)),Ce.add(G);var J=Qe.get(G);J.reveal=Qt>0?0:1,J.highlight=0,s++}}s!==0&&(Qt>0&&(Gn=!0),vi())}}}function gi(u){if(!Gn)return!1;for(var s=Qt>0?u/Qt:1,_=!1,C=0;C<fe.length;C++){var M=fe[C];M.reveal>=1||(M.reveal=Math.min(1,M.reveal+s),M.reveal<1&&(_=!0))}return Gn=_,!0}var ze=null;function uu(){ze&&ze!==He&&ze!==ae&&(ze.fx=null,ze.fy=null),ze=null}function xi(u){On=!1;var s=en!==null&&Re(en)?Je.get(en):null;if(!s||!st(s)||!ke||j||!(Un>0)||s===He||s===ae){uu();return}ze!==s&&uu(),ze=s;var _=Yt(ke[0],ke[1]),C=_[0]-s.x,M=_[1]-s.y,G=Math.hypot(C,M);if(s.fx=s.x,s.fy=s.y,!(!isFinite(G)||G<.5)){var z=G*(1-Math.pow(.96,u/(1e3/60))),J=Un*u/1e3/Math.max(Y.k,1e-9),ee=Math.min(G,z,J);s.x+=C/G*ee,s.y+=M/G*ee,s.fx=s.x,s.fy=s.y,On=!0,Xe=null,We=!0,ne=!0;for(var Q=0;Q<Te.length;Q++)if(Te[Q].source.sim===s||Te[Q].target.sim===s){yt(.05);break}}}function Ei(){if(jt.length!==0){var u=jt;jt=[];for(var s=0;s<u.length;s++)try{w.onHover(u[s])}catch(_){console.error("[Graph] Director error:",_)}}}var yi={nodes:function(){return le.nodes.map(function(u){return{id:u.id,text:u.text,tag:u.tag,external:u.external}})},links:function(){return le.links.map(function(u){return[u.source.id,u.target.id]})},isRevealed:function(u){return Je.has(u)&&Re(u)},reveal:function(u,s){Zt.push({ids:[].concat(u||[]),from:s}),ne=!0},follow:function(u,s){en=u??null,Un=m(s,120),ne=!0},pinLabel:function(u,s){var _=Qe.get(u);_&&(_.labelPin=s===!1?0:typeof s=="number"?X(s,0,1):1,ne=!0)},positions:function(){for(var u={},s=0;s<xe.length;s++)st(xe[s])&&(u[xe[s].id]=[xe[s].x,xe[s].y]);return u},hovered:function(){return me}},Wn=!1,tn=performance.now();function ou(u){if(!Wn){var s=X((u||performance.now())-tn,0,50);if(tn=u||performance.now(),w&&(Ei(),bi(),gi(s)&&(ne=!0),xi(s)),ai(s)&&(ne=!0,We=!0),ae&&j){var _=Yt(j.last[0],j.last[1]),C=Math.hypot(_[0]-ae.x,_[1]-ae.y);C>f/Math.max(Y.k,1e-9)&&(wn=tn,yt(.3)),ae.fx=ae.x=_[0],ae.fy=ae.y=_[1],Xe=null,Ie=[_[0],_[1]],$.focusCentre(Ie),ne=!0}var M=!1;if(di(),Nn(),me!==null||ae){var G=tn-wn,z=Jn(G,Qo,Pr),J=ae?z:Jn(G,Jo,Pr);$.settle(z,J);var ee=l/Math.max(Y.k,1e-9);M=z===0&&J===0&&!$.focusOutOfBounds(ee)&&!$.focusOffRing(ee)}else $.settle(1,1);if(!M&&$.alpha()>=$.alphaMin()&&($.tick(),Xe=null,ne=!0,We=!0),Cn&&(Cn=!1,ri(),ne=!0),ne||$r){ne=!1,Eo(fe,Y,N,Gt);for(var Q=0;Q<fe.length;Q++){var ve=fe[Q].reveal;ve<1&&(fe[Q].screen.visibility*=ge(0,1,ve))}oe==="scroll"?Vr&&(qe||j)&&tt(fi()):(me!==null||On&&qe)&&ke&&!j&&tt(In(ke));var pe=Ir>0?s/Ir:1,At=me!==null?1:0;$t=Lt($t,At,pe),$r=Ao(fe,Te,pe)||$t!==At,lt.hoveredId=me,lt.hoverAmount=ge(0,1,$t),Pn.x=N.cx,Pn.y=N.cy,lt.labelOpacity=ge(0,1,Ut),So(lt,tu),Se.render(tu)}hi(),requestAnimationFrame(ou)}}if(w&&typeof w.attach=="function")try{w.attach(yi)}catch(u){console.error("[Graph] Director error:",u)}return ou(),function(){Wn=!0,$.stop(),Z.removeEventListener("pointerdown",Kr),Z.removeEventListener("pointermove",Jr),Z.removeEventListener("pointerup",Jt),Z.removeEventListener("pointercancel",Jt),Z.removeEventListener("pointerleave",Qr),window.removeEventListener("pointermove",Zr),document.documentElement.removeEventListener("mouseleave",eu),Se.destroy()}}var U=[],W=[],De=0,V=0;function Fe(){for(var y=0;y<U.length;y++)U[y]();U=[]}function ue(){V++;for(var y=0;y<W.length;y++)W[y]();W=[]}var Ae=[],ht=[],Bt=null,wt=null,Mt=null;function Po(y,K){for(var O=y.composedPath?y.composedPath():[y.target],w=0;w<O.length;w++)if(O[w].matches&&O[w].matches(K))return!0;return!1}function _n(){ue();for(var y=0;y<Ae.length;y++){Ae[y].classList.remove("active");var K=Ae[y].closest(".sidebar");K&&(K.style.zIndex="")}}function Dt(){for(var y=0;y<Ae.length;y++)if(Ae[y].classList.contains("active"))return!0;return!1}function Fn(){ue();for(var y=V,K=F(),O=0;O<Ae.length;O++){var w=Ae[O];w.classList.add("active");var Le=w.closest(".sidebar");Le&&(Le.style.zIndex="1");var Ge=w.querySelector(".global-graph-container");Ge&&(function(_t){B(_t,K,void 0).then(function(ie){y!==V?ie():W.push(ie)}).catch(function(ie){console.error("[Graph] Global render error:",ie)})})(Ge)}}function _r(){Dt()?_n():Fn()}function Fr(){Fe();var y=++De,K=F();L(K);for(var O=document.querySelectorAll(".graph-container"),w=0;w<O.length;w++)(function(Le){B(Le,K,y).then(function(Ge){y===De&&U.push(Ge)}).catch(function(Ge){console.error("[Graph] Local render error:",Ge)})})(O[w])}function kt(y){var K=y.detail?y.detail.url:F();if(L(je(K)),Fr(),Ae=Array.from(document.querySelectorAll(".global-graph-outer")),Mt)for(var O=0;O<ht.length;O++)ht[O].removeEventListener("click",Mt);ht=Array.from(document.querySelectorAll(".global-graph-icon")),Mt=function(){_r()};for(var O=0;O<ht.length;O++)ht[O].addEventListener("click",Mt);Bt&&document.removeEventListener("click",Bt),Bt=function(w){Dt()&&!Po(w,".global-graph-container, .global-graph-icon")&&_n()},document.addEventListener("click",Bt),wt&&document.removeEventListener("keydown",wt),wt=function(w){if(w.key==="Escape"){Dt()&&_n();return}w.key==="g"&&(w.ctrlKey||w.metaKey)&&!w.shiftKey&&(w.preventDefault(),_r())},document.addEventListener("keydown",wt),Dt()&&Fn()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){kt({detail:{url:F()}})}):kt({detail:{url:F()}}),document.addEventListener("prenav",function(){Fe(),ue()}),document.addEventListener("nav",kt),document.addEventListener("render",kt),document.addEventListener("themechange",b),window.quartzGraph={version:1,render:function(y,K,O){return B(y,K,void 0,O||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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