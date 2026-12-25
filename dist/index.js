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
var graph_inline_default = 'var fa=Object.defineProperty;var da=(e,t,r)=>t in e?fa(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var An=(e,t,r)=>da(e,typeof t!="symbol"?t+"":t,r);var _s=Object.hasOwnProperty;var Wu,se,Hu,ma,it,Nu,Xu,zu,_r,Rn,un,Yu,xr,gr,br,ha,ju={},Tn=[],pa=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,wn=Array.isArray;function Je(e,t){for(var r in t)e[r]=t[r];return e}function Er(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Fr(e,t,r,o,i){var a={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Hu,__i:-1,__u:0};return i==null&&se.vnode!=null&&se.vnode(a),a}function Nt(e){return e.children}function Sn(e,t){this.props=e,this.context=t}function Pt(e,t){if(t==null)return e.__?Pt(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Pt(e):null}function va(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],i=[],a=Je({},t);a.__v=t.__v+1,se.vnode&&se.vnode(a),Ku(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??Pt(t),!!(32&t.__u),i),a.__v=t.__v,a.__.__k[a.__i]=a,Fa(o,a,i),t.__e=t.__=null,a.__e!=r&&Vu(a)}}function Vu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Vu(e)}function Gu(e){(!e.__d&&(e.__d=!0)&&it.push(e)&&!Ln.__r++||Nu!=se.debounceRendering)&&((Nu=se.debounceRendering)||Xu)(Ln)}function Ln(){try{for(var e,t=1;it.length;)it.length>t&&it.sort(zu),e=it.shift(),t=it.length,va(e)}finally{it.length=Ln.__r=0}}function $u(e,t,r,o,i,a,s,l,n,m,d){var v,c,h,D,F,y,b,C=o&&o.__k||Tn,N=t.length;for(n=Da(r,t,C,n,N),v=0;v<N;v++)(h=r.__k[v])!=null&&(c=h.__i!=-1&&C[h.__i]||ju,h.__i=v,y=Ku(e,h,c,i,a,s,l,n,m,d),D=h.__e,h.ref&&c.ref!=h.ref&&(c.ref&&yr(c.ref,null,h),d.push(h.ref,h.__c||D,h)),F==null&&D!=null&&(F=D),(b=!!(4&h.__u))||c.__k===h.__k?(n=qu(h,n,e,b),b&&c.__e&&(c.__e=null)):typeof h.type=="function"&&y!==void 0?n=y:D&&(n=D.nextSibling),h.__u&=-7);return r.__e=F,n}function Da(e,t,r,o,i){var a,s,l,n,m,d=r.length,v=d,c=0;for(e.__k=new Array(i),a=0;a<i;a++)(s=t[a])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[a]=Fr(null,s,null,null,null):wn(s)?s=e.__k[a]=Fr(Nt,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[a]=Fr(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[a]=s,n=a+c,s.__=e,s.__b=e.__b+1,l=null,(m=s.__i=_a(s,r,n,v))!=-1&&(v--,(l=r[m])&&(l.__u|=2)),l==null||l.__v==null?(m==-1&&(i>d?c--:i<d&&c++),typeof s.type!="function"&&(s.__u|=4)):m!=n&&(m==n-1?c--:m==n+1?c++:(m>n?c--:c++,s.__u|=4))):e.__k[a]=null;if(v)for(a=0;a<d;a++)(l=r[a])!=null&&(2&l.__u)==0&&(l.__e==o&&(o=Pt(l)),Zu(l,l));return o}function qu(e,t,r,o){var i,a;if(typeof e.type=="function"){for(i=e.__k,a=0;i&&a<i.length;a++)i[a]&&(i[a].__=e,t=qu(i[a],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Pt(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function _a(e,t,r,o){var i,a,s,l=e.key,n=e.type,m=t[r],d=m!=null&&(2&m.__u)==0;if(m===null&&l==null||d&&l==m.key&&n==m.type)return r;if(o>(d?1:0)){for(i=r-1,a=r+1;i>=0||a<t.length;)if((m=t[s=i>=0?i--:a++])!=null&&(2&m.__u)==0&&l==m.key&&n==m.type)return s}return-1}function Uu(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||pa.test(t)?r:r+"px"}function Cn(e,t,r,o,i){var a,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Uu(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Uu(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(Yu,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=r,r?o?r[un]=o[un]:(r[un]=xr,e.addEventListener(t,a?br:gr,a)):e.removeEventListener(t,a?br:gr,a);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Ou(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Rn]==null)t[Rn]=xr++;else if(t[Rn]<r[un])return;return r(se.event?se.event(t):t)}}}function Ku(e,t,r,o,i,a,s,l,n,m){var d,v,c,h,D,F,y,b,C,N,A,I,k,E,p,R,S=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),a=[l=t.__e=r.__e]),(d=se.__b)&&d(t);e:if(typeof S=="function"){v=s.length;try{if(C=t.props,N=S.prototype&&S.prototype.render,A=(d=S.contextType)&&o[d.__c],I=d?A?A.props.value:d.__:o,r.__c?b=(c=t.__c=r.__c).__=c.__E:(N?t.__c=c=new S(C,I):(t.__c=c=new Sn(C,I),c.constructor=S,c.render=ba),A&&A.sub(c),c.state||(c.state={}),c.__n=o,h=c.__d=!0,c.__h=[],c._sb=[]),N&&c.__s==null&&(c.__s=c.state),N&&S.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=Je({},c.__s)),Je(c.__s,S.getDerivedStateFromProps(C,c.__s))),D=c.props,F=c.state,c.__v=t,h)N&&S.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),N&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(N&&S.getDerivedStateFromProps==null&&C!==D&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(C,I),t.__v==r.__v||!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(C,c.__s,I)===!1){t.__v!=r.__v&&(c.props=C,c.state=c.__s,c.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(w){w&&(w.__=t)}),Tn.push.apply(c.__h,c._sb),c._sb=[],c.__h.length&&s.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(C,c.__s,I),N&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(D,F,y)})}if(c.context=I,c.props=C,c.__P=e,c.__e=!1,k=se.__r,E=0,N)c.state=c.__s,c.__d=!1,k&&k(t),d=c.render(c.props,c.state,c.context),Tn.push.apply(c.__h,c._sb),c._sb=[];else do c.__d=!1,k&&k(t),d=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++E<25);c.state=c.__s,c.getChildContext!=null&&(o=Je(Je({},o),c.getChildContext())),N&&!h&&c.getSnapshotBeforeUpdate!=null&&(y=c.getSnapshotBeforeUpdate(D,F)),p=d!=null&&d.type===Nt&&d.key==null?Ju(d.props.children):d,l=$u(e,wn(p)?p:[p],t,r,o,i,a,s,l,n,m),c.base=t.__e,t.__u&=-161,c.__h.length&&s.push(c),b&&(c.__E=c.__=null)}catch(w){if(s.length=v,t.__v=null,n||a!=null){if(w.then){for(t.__u|=n?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;a!=null&&(a[a.indexOf(l)]=null),t.__e=l}else if(a!=null)for(R=a.length;R--;)Er(a[R])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),w.then||Qu(t),se.__e(w,t,r)}}else a==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):l=t.__e=ga(r.__e,t,r,o,i,a,s,n,m);return(d=se.diffed)&&d(t),128&t.__u?void 0:l}function Qu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Qu))}function Fa(e,t,r){for(var o=0;o<r.length;o++)yr(r[o],r[++o],r[++o]);se.__c&&se.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(a){a.call(i)})}catch(a){se.__e(a,i.__v)}})}function Ju(e){return typeof e!="object"||e==null||e.__b>0?e:wn(e)?e.map(Ju):e.constructor!==void 0?null:Je({},e)}function ga(e,t,r,o,i,a,s,l,n){var m,d,v,c,h,D,F,y=r.props||ju,b=t.props,C=t.type;if(C=="svg"?i="http://www.w3.org/2000/svg":C=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),a!=null){for(m=0;m<a.length;m++)if((h=a[m])&&"setAttribute"in h==!!C&&(C?h.localName==C:h.nodeType==3)){e=h,a[m]=null;break}}if(e==null){if(C==null)return document.createTextNode(b);e=document.createElementNS(i,C,b.is&&b),l&&(se.__m&&se.__m(t,a),l=!1),a=null}if(C==null)y===b||l&&e.data==b||(e.data=b);else{if(a=C=="textarea"&&b.defaultValue!=null?null:a&&Wu.call(e.childNodes),!l&&a!=null)for(y={},m=0;m<e.attributes.length;m++)y[(h=e.attributes[m]).name]=h.value;for(m in y)h=y[m],m=="dangerouslySetInnerHTML"?v=h:m=="children"||m in b||m=="value"&&"defaultValue"in b||m=="checked"&&"defaultChecked"in b||Cn(e,m,null,h,i);for(m in b)h=b[m],m=="children"?c=h:m=="dangerouslySetInnerHTML"?d=h:m=="value"?D=h:m=="checked"?F=h:l&&typeof h!="function"||y[m]===h||Cn(e,m,h,y[m],i);if(d)l||v&&(d.__html==v.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(v&&(e.innerHTML=""),$u(t.type=="template"?e.content:e,wn(c)?c:[c],t,r,o,C=="foreignObject"?"http://www.w3.org/1999/xhtml":i,a,s,a?a[0]:r.__k&&Pt(r,0),l,n),a!=null)for(m=a.length;m--;)Er(a[m]);l&&C!="textarea"||(m="value",C=="progress"&&D==null?e.removeAttribute("value"):D!=null&&(D!==e[m]||C=="progress"&&!D||C=="option"&&D!=y[m])&&Cn(e,m,D,y[m],i),m="checked",F!=null&&F!=e[m]&&Cn(e,m,F,y[m],i))}return e}function yr(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(i){se.__e(i,r)}}function Zu(e,t,r){var o,i;if(se.unmount&&se.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||yr(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(a){se.__e(a,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(i=0;i<o.length;i++)o[i]&&Zu(o[i],t,r||typeof e.type!="function");r||Er(e.__e),e.__c=e.__=e.__e=void 0}function ba(e,t,r){return this.constructor(e,r)}Wu=Tn.slice,se={__e:function(e,t,r,o){for(var i,a,s;t=t.__;)if((i=t.__c)&&!i.__)try{if((a=i.constructor)&&a.getDerivedStateFromError!=null&&(i.setState(a.getDerivedStateFromError(e)),s=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,o||{}),s=i.__d),s)return i.__E=i}catch(l){e=l}throw e}},Hu=0,ma=function(e){return e!=null&&e.constructor===void 0},Sn.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Je({},this.state),typeof e=="function"&&(e=e(Je({},r),this.props)),e&&Je(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Gu(this))},Sn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Gu(this))},Sn.prototype.render=Nt,it=[],Xu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,zu=function(e,t){return e.__v.__b-t.__v.__b},Ln.__r=0,_r=Math.random().toString(8),Rn="__d"+_r,un="__a"+_r,Yu=/(PointerCapture)$|Capture$/i,xr=0,gr=Ou(!1),br=Ou(!0),ha=0;function at(e){let t=Aa(ya(e,"index"),!0);return t.length===0?"/":t}function eo(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Ar(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Bn(e,t){let r=t??Ar(),o=e.startsWith("/")?e:"/"+e;return r+o}function Ea(e,t){return e===t||e.endsWith("/"+t)}function ya(e,t){return Ea(e,t)&&(e=e.slice(0,-t.length)),e}function Aa(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function to(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function no(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let i=o[1]??"";return i.length===3&&(i=i.replace(/./g,"$&$&")),[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}return t}function Mn(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function _t(e,t,r,o,i){e[t]=r[0]+(o[0]-r[0])*i,e[t+1]=r[1]+(o[1]-r[1])*i,e[t+2]=r[2]+(o[2]-r[2])*i}function Cr(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function Y(e,t,r){return Math.min(r,Math.max(t,e))}function me(e,t,r){return e+(t-e)*r}function Ce(e,t,r){let o=Y((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Rr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Ca(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var lo=8;function Ra(e,t,r,o=lo){let i=t,a=r,s=-1,l=-1;for(let n=0;n<r;n++){let m=n*t*4;for(let d=0;d<t;d++)e[m+d*4+3]<=o||(d<i&&(i=d),d>s&&(s=d),n<a&&(a=n),l=n)}return s<0?null:{x:i,y:a,width:s-i+1,height:l-a+1}}var Sa=4096*4096;function co(e,t,r=1){let o=Y(2*e*Math.max(t,1),32,256),i=Math.pow(2,Math.ceil(Math.log2(o)));for(;i>32&&r*i*i>Sa;)i/=2;return i}function Ta(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function ro(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let i=o.getContext("2d",r);return i?(i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",[o,i]):null}var La={disc:.9,diamond:1},wa=.98;function Ba(e,t,r,o,i=lo){let a=Ra(e,t,r,i);if(!a)return null;let s=a.x+a.width/2,l=a.y+a.height/2,n=0,m=0;for(let d=a.y;d<a.y+a.height;d++){let v=d*t*4,c=Math.abs(d+.5-l)+.5;for(let h=a.x;h<a.x+a.width;h++){if(e[v+h*4+3]<=i)continue;m++;let D=Math.abs(h+.5-s)+.5,F=o==="diamond"?D+c:Math.hypot(D,c);F>n&&(n=F)}}return{bounds:a,cover:m/(a.width*a.height),reach:n}}function Ma(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*La[e.shape]}var kn=128;function fo(e,t,r){let o=Ta(e),i=o?o[0]/o[1]:1,a=i>=1?kn:Math.max(1,Math.round(kn*i)),s=i>=1?Math.max(1,Math.round(kn/i)):kn,l={x:0,y:0,width:a,height:s},n=ro(a,s,{willReadFrequently:!0}),m=ro(t,t);if(!n||!m)return null;try{n[1].drawImage(e,0,0,a,s)}catch{return null}let d=null;try{d=Ba(n[1].getImageData(0,0,a,s).data,a,s,r.shape)}catch{}let v,c,h;if(d&&d.cover<wa&&d.reach>0)v=t/2*Ma(r)/d.reach,c=d.bounds.x+d.bounds.width/2,h=d.bounds.y+d.bounds.height/2;else{let D=Ca(d?d.bounds:l);v=t/D.width,c=D.x+D.width/2,h=D.y+D.height/2}try{m[1].drawImage(e,t/2-c*v,t/2-h*v,a*v,s*v)}catch{return null}return m[0]}var ka={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function uo(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=ka[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var oo=512;function io(e){return String(Math.round(e*1e3)/1e3)}function Ia(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,c=>" ".repeat(c.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,i=o+r[0].length,a=e.slice(o,i),s=new Map;for(let c of a.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(c[1].toLowerCase(),c[2]??c[3]??"");let l=uo(s.get("width")),n=uo(s.get("height"));if(l!==null&&n!==null)return e;let m=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),d=m.length===4&&m.every(Number.isFinite)&&m[2]>0&&m[3]>0?m[2]/m[3]:null;d!==null?l!==null?n=l/d:n!==null?l=n*d:(l=d>=1?oo:oo*d,n=l/d):(l=l??300,n=n??150);let v=a.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${io(l)}" height="${io(n)}"`);return e.slice(0,o)+v+e.slice(i)}function Pa(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Na(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Pa(e,r.type)){let o=Ia(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function ao(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var so=new Map;function mo(e){let t=so.get(e);return t||(t=Na(e).then(r=>ao(r,!1),()=>ao(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),so.set(e,t)),t}function Ga(e,t,r){let o=e.map((d,v)=>v).sort((d,v)=>(t[v]??0)-(t[d]??0)),i=new Array(e.length).fill(0),a=new Array(e.length).fill(0),s=0,l=0,n=0,m=0;for(let d of o){let v=e[d]??0,c=t[d]??0;s>0&&s+v>r&&(l+=n,s=0,n=0),i[d]=s,a[d]=l,s+=v,n=Math.max(n,c),m=Math.max(m,s)}return{x:i,y:a,width:m,height:l+n}}var Ua=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Oa(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function ho(e,t,r){let o=[],i=[],a=0;for(let s of e){let l=i.length>0&&s.spaced?r+s.width:s.width;i.length>0&&a+l>t?(o.push(i),i=[s],a=s.width):(i.push(s),a+=l)}return i.length>0&&o.push(i),o}function Wa(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let l=[];if(r(s)<=t)l.push(s);else for(let n of s.match(Ua)??[s])r(n)<=t?l.push(n):l.push(...Oa(n));l.forEach((n,m)=>o.push({text:n,width:r(n),spaced:m===0}))}if(o.length===0)return[e];let i=r(" "),a=ho(o,t,i);if(a.length>1){let s=0,l=0;for(let d of o)s+=d.width,l=Math.max(l,d.width);let n=Math.max(l,s/a.length),m=t;for(let d=0;d<20&&m-n>.25;d++){let v=(n+m)/2,c=ho(o,v,i);c.length<=a.length?(a=c,m=v):n=v}}return a.map(s=>s.map((l,n)=>n>0&&l.spaced?" "+l.text:l.text).join(""))}var In=4;function po(e,t,r,o,i,a=2,s=0){let l=document.createElement("canvas"),n=l.getContext("2d");if(!n)throw new Error("2D canvas unavailable for graph labels");let m=Math.min(4,Math.max(1,a)*Math.max(o,1)),d=null;for(;;){let v=t*m;n.font=`${v}px ${r}`;let c=n.measureText("Mg"),h=c.fontBoundingBoxAscent||v*.8,D=c.fontBoundingBoxDescent||v*.25,F=Math.ceil(h+D),y=Math.min(F,Math.ceil(v*1.2)),b=E=>n.measureText(E).width;d??(d=e.map(E=>Wa(E,s*m,b)));let C=d.map(E=>E.map(p=>Math.ceil(b(p)))),N=C.map(E=>Math.max(0,...E)),A=d.map(E=>F+(E.length-1)*y),I=Ga(N.map(E=>E+2*In),A.map(E=>E+2*In),i);if((I.width>i||I.height>i)&&m>.25){m*=.75;continue}l.width=Y(I.width,1,i),l.height=Y(I.height,1,i),n.font=`${v}px ${r}`,n.fillStyle="#fff",n.textBaseline="alphabetic";let k=d.map((E,p)=>{let R=(I.x[p]??0)+In,S=(I.y[p]??0)+In,w=N[p]??0,x=A[p]??0;return E.forEach((L,B)=>{let j=Math.round((w-(C[p]?.[B]??w))/2);n.fillText(L,R+j,S+B*y+h)}),{u0:R/l.width,v0:S/l.height,u1:(R+w)/l.width,v1:(S+x)/l.height,w:w/m,h:x/m}});return{canvas:l,rects:k}}}var Pn={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:20,hoverLinkSlack:14,hoverShift:1,hoverFade:250},vo={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Sr(e){return(Math.pow(.01,1-Y(e,0,1))-.01)/(1-.01)}function Do(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function _o(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Fo(e,t){return Y(Math.log2(e)+1-t,0,1)}function xo(e){let{data:t,externalLinks:r,slug:o,depth:i,removeTags:a,nodeSize:s}=e,l=e.hideTags===!0,n=e.showTags&&!l,m=p=>l&&p!==o&&p.startsWith("tags/"),d=[],v=new Set,c=new Set,h=new Set([...t.keys()].filter(p=>!m(p)));function D(p,R){let S=p+`\n`+R;p===R||v.has(S)||(v.add(S),d.push({source:p,target:R}))}t.forEach((p,R)=>{if(h.has(R)){for(let S of p.links??[]){let w=at(S);h.has(w)&&D(R,w)}if(n)for(let S of p.tags??[]){if(a.includes(S))continue;let w=at("tags/"+S);c.add(w),D(R,w)}}});let F=new Map;for(let p in r){let R=at(p);if(h.has(R))for(let S of r[p]??[])!S||typeof S.url!="string"||(F.has(S.url)||F.set(S.url,S.text||S.url),D(R,S.url))}let y=new Map;for(let p of d)y.set(p.source,(y.get(p.source)??0)+1),y.set(p.target,(y.get(p.target)??0)+1);let b=new Set;if(i>=0){let p=[o],R=new Set([o]);for(let S=0;S<=i&&p.length>0;S++){let w=[];for(let x of p){b.add(x);for(let L of d)L.source===x&&!R.has(L.target)&&(R.add(L.target),w.push(L.target)),L.target===x&&!R.has(L.source)&&(R.add(L.source),w.push(L.source))}p=w}}else h.forEach(p=>b.add(p)),c.forEach(p=>b.add(p)),F.forEach((p,R)=>b.add(R));let C=e.linkImages??{},N=e.imageSize??1,A=p=>{let R=Object.prototype.hasOwnProperty.call(C,p)?C[p]:void 0;return typeof R=="string"&&R!==""?R:void 0},I=[],k=new Map;b.forEach(p=>{let R=F.has(p),S=!R&&p.startsWith("tags/"),w=R?F.get(p)??p:S?"#"+p.substring(5):t.get(p)?.title||p,x=A(p),L=_o(y.get(p)??0,s),B={id:p,text:w,external:R,tag:S,radius:x?L*N:L};x&&(B.image=x),I.push(B),k.set(p,B)});let E=[];for(let p of d){let R=k.get(p.source),S=k.get(p.target);R&&S&&E.push({source:R,target:S})}return{nodes:I,links:E,linkKeys:v}}function Eo(e,t,r,o){return e*(1-t*Math.max(r,o))}function Ha(e,t){if(t.size===0)return[e];let r=[],o=[];for(let i of e)(t.has(i.id)?r:o).push(i);return[r,o].filter(i=>i.length>0)}function go(e,t,r){let o=e.map(a=>t.size===0||t.has(a.source.id)===t.has(a.target.id)),i=new Map;return e.forEach((a,s)=>{o[s]&&(i.set(a.source.id,(i.get(a.source.id)??0)+1),i.set(a.target.id,(i.get(a.target.id)??0)+1))}),e.map((a,s)=>o[s]?r/Math.min(i.get(a.source.id)??1,i.get(a.target.id)??1):0)}function bo(e){let t=[],r=null,o=Math.random,i=[];function a(){i=(r??[t]).map(l=>{let n=e();return n.initialize?.(l,o),n})}let s=(l=>{for(let n of i)n(l)});return s.initialize=(l,n)=>{t=l,n&&(o=n),a()},s.setGroups=l=>{r=l,a()},s}function Xa(e){let t=[],r=new Set,o=null,i=(a=>{let s=e*a;for(let l of t){let n=o!==null&&r.has(l.id)?o:null;l.vx=(l.vx??0)+((n?n[0]:0)-(l.x??0))*s,l.vy=(l.vy??0)+((n?n[1]:0)-(l.y??0))*s}});return i.initialize=a=>{t=a},i.setFocus=(a,s)=>{r=a,o=a.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},i}function Tr(e,t,r){return e>t?r>0?1-Ce(t,t+r,e):0:1}function za(){let e=[],t=new Set,r=1,o=1,i=(a=>{if(!(r===1&&o===1))for(let s of e){let l=t.has(s.id)?r:o;s.vx=(s.vx??0)*l,s.vy=(s.vy??0)*l}});return i.initialize=a=>{e=a},i.setFactors=(a,s,l)=>{t=a,r=Y(s,0,1),o=Y(l,0,1)},i}function yo(e,t,r,o){let i=[],a=(s=>{if(t())for(let l of i){let[n,m]=r(l);n!==0&&(l.vx=(l.vx??0)+n*e),m!==0&&(l.vy=(l.vy??0)+m*e)}});return a.initialize=s=>{i=s},a.outside=(s=0)=>{if(!t())return!1;for(let l of i){let[n,m]=r(l);if(o(n,m,s))return!0}return!1},a}function Ya(e=.25){let t=new Set,r=null,o=[0,0],a=yo(e,()=>r!==null,s=>{if(o[0]=0,o[1]=0,!r||s.fx!=null||!t.has(s.id))return o;let l=s.x??0,n=s.y??0;return o[0]=Y(l,r[0],r[2])-l,o[1]=Y(n,r[1],r[3])-n,o},(s,l,n)=>Math.abs(s)>n||Math.abs(l)>n);return a.setBounds=(s,l)=>{t=s,r=s.size>0&&l&&l.every(Number.isFinite)&&l[0]<=l[2]&&l[1]<=l[3]?l:null},a}function Ao(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let i=Math.max(r,0),a=Math.max(t.shown,i),s=c=>Math.max(1,Math.floor(t.fits(c))||0);if(s(a)>=e){let c=i,h=a;if(s(c)>=e)return[{radius:c,count:e}];for(let D=0;D<30;D++){let F=(c+h)/2;s(F)>=e?h=F:c=F}return[{radius:h,count:e}]}let l=c=>{let h=t.next?t.next(c):NaN;return Math.max(c+o,Number.isFinite(h)?h:0)},n=[a];for(;;){let c=n[n.length-1];if(l(i)>c)break;let h=i,D=c;for(let F=0;F<30;F++){let y=(h+D)/2;l(y)<=c?h=y:D=y}n.push(h)}let m=[],d=e;for(let c=n.length-1;c>=0&&d>0;c--){let h=Math.min(d,s(n[c]));m.push({radius:n[c],count:h}),d-=h}let v=Math.max(a+o,t.hidden||0);for(;d>0;){let c=Math.min(d,Math.max(1,Math.floor(2*Math.PI*v/o)));m.push({radius:v,count:c}),d-=c,v+=o}return m}function Co(e,t,r){let o=new Map,i=t.length;if(i===0)return o;let a=e.x??0,s=e.y??0,l=t.map(D=>({id:D.id,theta:Math.atan2((D.y??0)-s,(D.x??0)-a)})).sort((D,F)=>D.theta-F.theta),n=r.filter(D=>D>0),m=n.reduce((D,F)=>D+F,0),d=[];n.forEach((D,F)=>{for(let y=0;y<D;y++)d.push({at:(y+(F+.5)/n.length)/D,ring:F})});for(let D=m;D<i;D++)d.push({at:(D-m+.5)/Math.max(i-m,1),ring:n.length-1});d.sort((D,F)=>D.at-F.at);let v=0,c=0;l.forEach((D,F)=>{let y=2*Math.PI*d[F].at;v+=Math.cos(D.theta-y),c+=Math.sin(D.theta-y)});let h=Math.hypot(v,c)>1e-9?Math.atan2(c,v):0;return l.forEach((D,F)=>{o.set(D.id,{angle:h+2*Math.PI*d[F].at,ring:Math.max(d[F].ring,0)})}),o}function ja(e=.1){let t=null,r=null,o=[],i=[0,0],s=yo(e,()=>t!==null&&r!==null,l=>{i[0]=0,i[1]=0;let n=t&&r&&l.fx==null?r.get(l.id):void 0;if(!n||!t)return i;let m=o[n.ring]??o[0]??0;return i[0]=(t.x??0)+Math.cos(n.angle)*m-(l.x??0),i[1]=(t.y??0)+Math.sin(n.angle)*m-(l.y??0),i},(l,n,m)=>Math.hypot(l,n)>m);return s.setRing=(l,n,m)=>{let d=l&&n&&n.size>0&&m.length>0&&m.every(v=>Number.isFinite(v)&&v>=0);t=d?l:null,r=d?n:null,o=d?m:[]},s}function Ro(e,t,r){let o=go(t.links,new Set,r.linkStrength),i=e.forceLink(t.links).distance(r.linkDistance).strength((F,y)=>o[y]),a=bo(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),s=Xa(r.centreStrength),l=new Set,n=bo(()=>e.forceCollide(F=>Math.max(60,F.radius)).strength(.5)),m=za(),d=ja(),v=Ya(),c=null,h=new Set,D=e.forceSimulation(t.nodes).force("charge",a).force("centre",s).force("link",i).force("collide",n).force("settle",m).force("ring",d).force("bounds",v);return D.isolate=(F,y=!0)=>{l=F,s.setFocus(l,null),m.setFactors(l,1,1),v.setBounds(l,c);let b=y?F:new Set;if(b.size===h.size&&[...b].every(N=>h.has(N)))return;h=b;let C=Ha(t.nodes,h);a.setGroups(C),n.setGroups(C),o=go(t.links,h,r.linkStrength),i.strength((N,A)=>o[A])},D.focusCentre=F=>{s.setFocus(l,F)},D.settle=(F,y)=>{m.setFactors(l,F,y)},D.focusBounds=F=>{c=F,v.setBounds(l,c)},D.focusOutOfBounds=(F=0)=>v.outside(F),D.focusRing=(F,y,b)=>{d.setRing(F,y,b)},D.focusOffRing=(F=0)=>d.outside(F),D}function Gt(e){return Math.min(e.margin,e.width/2,e.height/2)}function So(e,t,r){let o=Gt(e);return[Y(t,o,e.width-o),Y(r,o,e.height-o)]}function To(e,t,r){let o=Gt(e),i=1/0;return t>1e-9?i=Math.min(i,(e.width-o-e.cx)/t):t<-1e-9&&(i=Math.min(i,(e.cx-o)/-t)),r>1e-9?i=Math.min(i,(e.height-o-e.cy)/r):r<-1e-9&&(i=Math.min(i,(e.cy-o)/-r)),Math.max(i,1e-6)}function Lo(e,t){return Math.max(e==="focus"?.05:1,t)}function wo(e){return Lo(e.mode,e.magnification)}var Lr={m:1,a:0};function Bo(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Lr.m=Lo(e.mode,t.magnification),Lr.a=Math.min(1,t.amount),Lr)}function on(e,t){return e*t/((e-1)*t+1)}function wr(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Ut(e,t,r,o={x:0,y:0,scale:1}){let i=wo(e),a=Bo(e),s=t-e.cx,l=r-e.cy,n=Math.hypot(s,l);if(n<1e-9){let D=F=>F<1?1/F:F;return o.x=e.cx,o.y=e.cy,o.scale=a?me(D(i),D(a.m),a.a):D(i),o}let m=s/n,d=l/n,v=To(e,m,d),c=n/v,h;if(e.mode==="focus"){if(c=Math.min(c,1),h=on(i,c),o.scale=wr(i,c,h),a){let D=on(a.m,c);h=me(h,D,a.a),o.scale=me(o.scale,wr(a.m,c,D),a.a)}}else h=on(i,c),o.scale=wr(i,c,h);return o.x=e.cx+m*h*v,o.y=e.cy+d*h*v,o}function Nn(e,t,r){let o=wo(e),i=t-e.cx,a=r-e.cy,s=Math.hypot(i,a);if(s<1e-9)return[e.cx,e.cy];let l=i/s,n=a/s,m=To(e,l,n),d,v=Bo(e);if(v){let c=Math.min(s/m,1),h=0,D=1;for(let F=0;F<40;F++){let y=(h+D)/2;me(on(o,y),on(v.m,y),v.a)<c?h=y:D=y}d=(h+D)/2}else if(e.mode==="focus"){let c=Math.min(s/m,1);d=c/(o-(o-1)*c)}else{let c=o>1?o/(o-1)*.999999999:1/0,h=Math.min(s/m,c);d=h/(o-(o-1)*h)}return[e.cx+l*d*m,e.cy+n*d*m]}function an(e,t){return!(e>1+1e-9)||!(t>0)?1:Y((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Mo(e,t){let r=Gt(e),o=Y(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function Br(e){return 2/3*e}function ko(e,t){return t>0?Ce(Br(t),t,e):1}function Gn(e,t,r,o,i,a){let s=Math.max(r-e,0,e-i),l=Math.max(o-t,0,t-a);return Math.hypot(s,l)}function Mr(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Va=.7;function Io(e,t){return t>0?1-Ce(Va*t,t,e):1}function Po(e){return Math.min(16,.25*e)}function kr(e,t,r){if(e*t>=0||!(r>0))return e;let o=Y(t/r,-1,1);return e*(1-o*o)}var Ot=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var No=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Ot}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Go=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Uo=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Oo(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Wo}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Ze=2048,Wo=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Ze}, i / ${Ze}), 0);\n}`,Ho=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Ot}\n${Wo}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Xo=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,zo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Ot}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Yo=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,jo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Ot}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Vo=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,$o=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${Ot}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,qo=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Ko=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Ot}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Qo=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var st=class{constructor(t,r=64){An(this,"stride",t);An(this,"data");An(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},sn=13,Pr=4,Nr=8,Gr=9,Ur=14,Or=9,ni=0,Wr=1,Le=.001,$a=.8,qa=5,Ka=10,Qa=.15,Ja=[0,0,0,.25];function Za(e){return Cr(e.light)>Cr(e.dark)?[...e.light,1]:Ja}var Hr=24;function ri(e,t,r=0){if(e.count===0)return null;let o=e.data,i=1/0,a=1/0,s=-1/0,l=-1/0;for(let n=0;n<e.count*sn;n+=sn){let m=Math.max(o[n+5],o[n+6],r)+t;i=Math.min(i,Math.min(o[n+1],o[n+3])-m),s=Math.max(s,Math.max(o[n+1],o[n+3])+m),a=Math.min(a,Math.min(o[n+2],o[n+4])-m),l=Math.max(l,Math.max(o[n+2],o[n+4])+m)}return[i,a,s,l]}var es=0,Jo=1,Zo=2,ts=3;function Ir(){return{glow:0,field:new st(sn),cells:new st(Pr),lines:new st(Nr),arrows:new st(Gr),nodes:new st(Ur)}}function Xr(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Ir(),Ir(),Ir()],labels:new st(Or)}}function Ht(e){return Math.sqrt(Math.min(e,2))}var ns={hideScale:0,labelRadius:0};function rs(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function ui(e,t,r,o=ns){let i=Ht(t.k);for(let a of e){let s=a.screen;Ut(r,(a.sim.x??0)*t.k+t.x,(a.sim.y??0)*t.k+t.y,s),s.visibility=ko(s.scale,o.hideScale),s.scale*=i,s.labelRange=Io(Math.hypot(s.x-r.cx,s.y-r.cy),o.labelRadius);let l=a.reveal??1;l<1&&(s.visibility*=Ce(0,1,l),a.revealPop&&(s.scale*=rs(l)))}}function zr(e){return e<=1?e:Math.sqrt(e)}function oi(e,t,r,o,i=new Map){if(i.clear(),!(o>0))return i;for(let a of e){if(a.screen.visibility<=Le)continue;let s=Math.hypot(a.screen.x-t,a.screen.y-r)-lt(a);s>=o||i.set(a.sim.id,1-Ce(0,o,s))}return i}function Yr(e,t,r){let o=new Set;for(let i of t)i.active=r!==null&&(i.source.sim.id===r||i.target.sim.id===r),i.active&&(o.add(i.source.sim.id),o.add(i.target.sim.id));r!==null&&o.add(r);for(let i of e)i.active=o.has(i.sim.id);return o}function ii(e,t,r){let o=!1,i=a=>{let s=a.active?1:0,l=Ft(a.highlight??0,s,r);a.highlight=l,l!==s&&(o=!0)};for(let a of e)i(a);for(let a of t)i(a);return o}function Ft(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Wt(e){return e.highlight===void 0?e.active?1:0:Ce(0,1,e.highlight)}function us(e,t){let r=1-Y(t,0,1);return e?[0,r,1]:[r<1-Le?1:0,r,0]}function lt(e){return e.sim.radius*e.screen.scale}function jr(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<lt(e)+4}function ai(e,t,r,o=()=>!0){let i=null,a=1/0;for(let s of e){if(!o(s)||!jr(s,t,r))continue;let l=Math.hypot(t-s.screen.x,r-s.screen.y);l<a&&(i=s,a=l)}return i}function Vr(e,t,r,o=null){return o&&jr(o,t,r)?o:ai(e,t,r)}function os(e,t,r,o,i,a){let s=i-r,l=a-o,n=s*s+l*l,m=n>0?Y(((e-r)*s+(t-o)*l)/n,0,1):0;return Math.hypot(e-(r+m*s),t-(o+m*l))}function is(e,t,r){let o=1/0;for(let i of e){if(!i.active)continue;let a=i.source.screen,s=i.target.screen;a.visibility<.5&&s.visibility<.5||(o=Math.min(o,os(t,r,a.x,a.y,s.x,s.y)))}return o}function si(e,t,r,o,i,a){return!i||!(a>0)||jr(i,r,o)||!(is(t,r,o)<=a)?Vr(e,r,o,i):ai(e,r,o,s=>s.active&&s!==i)??i}function li(e,t=Xr()){let{nodes:r,links:o,hoveredId:i,options:a,palette:s}=e,l=Y(e.hoverAmount??(i!==null?1:0),0,1),n=A=>t.layers[A.active?Zo:Jo],m=(A,I)=>{let k=us(A.active,Wt(A));for(let E=0;E<ts;E++){let p=k[E];p>Le&&I(t.layers[E],p)}};t.labelColor=s.dark;let d=e.labelClip;t.labelClip=d&&d.radius>0?[d.x,d.y,d.radius]:[0,0,0];for(let A of t.layers)A.field.reset(),A.cells.reset(),A.lines.reset(),A.arrows.reset(),A.nodes.reset();t.labels.reset();let v=$a*l,c=A=>a.focusOnHover?v*(1-Wt(A)):0,h=Mn(s.lightgray,s.light,v),D=Mn(s.gray,s.light,v),F=(A,I,k)=>_t(A,I,h,s.gray,Wt(k)),y=(A,I,k)=>_t(A,I,D,s.gray,Wt(k));if(a.organic){let A=a.organicStyle==="cells"?"cells":"goo";t.membrane={style:A,blend:qa*a.organicBlend,edgeWidth:Math.max(a.linkThickness,.5)/2,wall:Za(s)},t.lineHalfWidth=0,t.layers[es].glow=0,t.layers[Jo].glow=a.organicGlow,t.layers[Zo].glow=0;let I=A==="cells",k=I?Math.max(0,a.cellSize??Ka):0,E=Mn(s.lightgray,s.gray,.3);for(let p of r){let R=p.screen.visibility;if(R<=Le)continue;let S=c(p),w=lt(p)+k;m(p,(x,L)=>{let B=x.field.alloc(),j=x.field.data;if(j[B]=0,j[B+1]=p.screen.x,j[B+2]=p.screen.y,j[B+3]=p.screen.x,j[B+4]=p.screen.y,j[B+5]=w,j[B+6]=w,j[B+10]=R,j[B+11]=R,j[B+12]=L,!I){_t(j,B+7,p.stroke,s.light,S);return}_t(j,B+7,h,E,Wt(p));for(let Re=0;Re<3;Re++){let ct=me(p.stroke[Re],s.light[Re],S);j[B+7+Re]=me(j[B+7+Re],ct,Qa)}let ne=x.cells.alloc(),_e=x.cells.data;_e[ne]=p.screen.x,_e[ne+1]=p.screen.y,_e[ne+2]=w*R,_e[ne+3]=0})}for(let p of o){if(!p.drawLine)continue;let R=p.source,S=p.target;R.screen.visibility<=Le&&S.screen.visibility<=Le||m(p,({field:w},x)=>{let L=w.alloc(),B=w.data;B[L]=1,B[L+1]=R.screen.x,B[L+2]=R.screen.y,B[L+3]=S.screen.x,B[L+4]=S.screen.y,B[L+5]=lt(R)*.55,B[L+6]=lt(S)*.55,F(B,L+7,p),B[L+10]=R.screen.visibility,B[L+11]=S.screen.visibility,B[L+12]=x})}}else if(t.membrane=null,t.lineHalfWidth=a.linkThickness/2,a.linkThickness>0)for(let A of o){if(!A.drawLine)continue;let I=Math.min(A.source.screen.visibility,A.target.screen.visibility);if(I<=Le)continue;let k=n(A).lines,E=k.alloc(),p=k.data;p[E]=A.source.screen.x,p[E+1]=A.source.screen.y,p[E+2]=A.target.screen.x,p[E+3]=A.target.screen.y,F(p,E+4,A),p[E+7]=I}if(a.arrows){let A=2*Math.sqrt(a.linkThickness);for(let I of o){let k=I.source.screen,E=I.target.screen,p=Math.min(k.visibility,E.visibility);if(p<=Le)continue;let R=E.x-k.x,S=E.y-k.y,w=Math.hypot(R,S),x=lt(I.target)+1;if(!(w>x+4*A))continue;let L=R/w,B=S/w,j=n(I).arrows,ne=j.alloc(),_e=j.data;_e[ne]=E.x-L*x,_e[ne+1]=E.y-B*x,_e[ne+2]=L,_e[ne+3]=B,_e[ne+4]=A,y(_e,ne+5,I),_e[ne+8]=p}}let b=i===null?void 0:r.find(A=>A.sim.id===i);for(let A of r)A!==b&&ei(n(A).nodes,A,c(A),s.light);b&&ei(n(b).nodes,b,c(b),s.light);let C=Y(e.labelOpacity??1,0,1);if(C<=Le&&!r.some(A=>(A.labelPin??0)>Le))return t;let N=e.fadeHiddenLabels===!0;for(let A of r)A!==b&&ti(t,A,a,l,C,e.bounds,N);return b&&ti(t,b,a,l,C,e.bounds,N),t}function ei(e,t,r,o){let i=t.screen.visibility;if(i<=Le)return;let a=lt(t),s=e.alloc(),l=e.data;l[s]=t.screen.x,l[s+1]=t.screen.y,l[s+2]=a,l[s+3]=t.shape,_t(l,s+4,t.fill,o,r),_t(l,s+7,t.stroke,o,r),l[s+10]=a*t.strokeFactor,l[s+11]=i,l[s+12]=r,l[s+13]=ci(t)?t.imageLayer:-1}function ci(e){return e.imageLayer!=null&&e.imageLayer>=0}function ti(e,t,r,o,i,a,s=!1){if(ci(t))return;let l=Wt(t),n=Y(t.labelPin??0,0,1)*(1-o*(1-l)),m=zr(t.screen.scale),d=l<1&&o<1?Fo(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,v=Math.max(t.screen.labelRange*i*me(d,s?t.screen.visibility:1,l),n*t.screen.visibility);if(v<=Le)return;let c=Math.max(l,n),h=c>0?me(m,Math.max(m,1),c):m;as(e,t,h,v,a,n>Le)}function as(e,t,r,o,i,a=!1){let s=t.label;if(!s||s.w<=0)return;let l=s.w*r,n=s.h*r,m=lt(t),d=t.screen.x-l/2,v=t.screen.y+m+5*r;if(i){let b=i.padding;d=Y(d,b,Math.max(b,i.width-b-l)),v+n>i.height-b&&(v=t.screen.y-m-5*r-n),v=Math.max(v,b)}let[c,h,D]=e.labelClip;if(!a&&D>0&&Gn(c,h,d,v,d+l,v+n)>=D)return;let F=e.labels.alloc(),y=e.labels.data;y[F]=d,y[F+1]=v,y[F+2]=l,y[F+3]=n,y[F+4]=s.u0,y[F+5]=s.v0,y[F+6]=s.u1,y[F+7]=s.v1,y[F+8]=a?-o:o}var ls=new Uint32Array(4),cs=new Float32Array([1]),fi=5,di=["u_size"];function fs(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let i=[];for(let[a,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let l=e.createShader(a);if(!l)throw new Error("could not create a WebGL shader");e.shaderSource(l,s),e.compileShader(l),e.attachShader(o,l),i.push(l)}return e.linkProgram(o),{program:o,shaders:i}}function ds(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function ms(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(i=>e.getShaderInfoLog(i)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function mi(e,t,r,o){let i=[];function a(k){let E=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,E),e.bufferData(e.ARRAY_BUFFER,new Float32Array(k),e.STATIC_DRAW),i.push(E),E}let s=a([-1,-1,1,-1,-1,1,1,1]),l=a([0,0,1,0,0,1,1,1]),n=a([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),m=[];function d(k,E,p){let{program:R,shaders:S}=fs(e,k,E),w={program:R,vao:e.createVertexArray(),u:{},names:p,shaders:S};return m.push(w),w}function v(k,E){e.bindVertexArray(k),e.bindBuffer(e.ARRAY_BUFFER,E),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function c(k,E,p,R,S,w){let x=d(k,E,[...di,...w]);v(x.vao,p);let L=e.createBuffer();i.push(L),e.bindBuffer(e.ARRAY_BUFFER,L);for(let[B,j,ne]of S)e.enableVertexAttribArray(B),e.vertexAttribPointer(B,j,e.FLOAT,!1,R*4,ne*4),e.vertexAttribDivisor(B,1);return e.bindVertexArray(null),{...x,instances:L}}let h=c(zo,Yo,s,Nr,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),D=c(jo,Vo,n,Gr,[[1,4,0],[2,1,4],[3,4,5]],[]),F=c($o,qo,s,Ur,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),y=c(Ko,Qo,l,Or,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),b=e.createTexture();e.bindTexture(e.TEXTURE_2D,b),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let C=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,C),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function N(k){let E=e.createTexture();return e.bindTexture(e.TEXTURE_2D,E),e.texStorage2D(e.TEXTURE_2D,1,k,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),E}function A(){let k=[N(e.R32UI),N(e.R32UI)],E=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,E),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let p=!0,R=k.map(w=>{let x=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,x),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,w,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,E),p&&(p=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),x});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!p){for(let w of R)e.deleteFramebuffer(w);for(let w of k)e.deleteTexture(w);return e.deleteRenderbuffer(E),null}let S=d(Ho,Xo,[...di,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return v(S.vao,s),e.bindVertexArray(null),{pass:S,ids:k,fbos:R,depth:E,data:[]}}let I=null;if(o&&e.getExtension("EXT_color_buffer_float")){let k=N(e.RGBA16F),E=N(e.R16F),p=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,p),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,k,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,E,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let R=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),R){let S=c(No,Go,s,sn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),w=o==="cells"?A():null,x=["u_field","u_opacity","u_blend","u_dpr","u_glow"];w&&x.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let L=d(Uo,Oo(!!w),x);I={field:S,fbo:p,texture:k,opacity:E,composite:L,cells:w}}else e.deleteFramebuffer(p),e.deleteTexture(k),e.deleteTexture(E)}return{buffers:i,programs:m,unchecked:!0,membrane:I,line:h,arrow:D,node:F,label:y,atlas:b,images:C}}function hi(e,t){for(let i of t.buffers)e.deleteBuffer(i);let r=t.membrane;for(let i of t.programs){e.deleteProgram(i.program),e.deleteVertexArray(i.vao);for(let a of i.shaders)e.deleteShader(a)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let i of o.fbos)e.deleteFramebuffer(i);for(let i of o.ids)e.deleteTexture(i);for(let i of o.data)i&&e.deleteTexture(i.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function pi(e,t,r,o,i){let a=Math.max(1,Math.round(t*o)),s=Math.max(1,Math.round(r*o));e.width=a,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let l=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!l)return null;let n=l,m=n.getExtension("KHR_parallel_shader_compile"),d=mi(n,a,s,i),v=null,c=0,h=[],D=[],F=!1;function y(){!d||!v||(n.bindTexture(n.TEXTURE_2D,d.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,v),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),b(n.TEXTURE_2D))}function b(x){n.texParameteri(x,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(x,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(x,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(x,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}let C=1;function N(){let x=d;if(!x||c===0||h.length===0)return;D.length!==h.length&&(n.deleteTexture(x.images),x.images=n.createTexture(),n.bindTexture(n.TEXTURE_2D_ARRAY,x.images),C=Math.floor(Math.log2(c))+1,n.texStorage3D(n.TEXTURE_2D_ARRAY,C,n.RGBA8,c,c,h.length),b(n.TEXTURE_2D_ARRAY),D=h.map(()=>null)),n.bindTexture(n.TEXTURE_2D_ARRAY,x.images),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let L=!1;h.forEach((B,j)=>{!B||B===D[j]||(n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,c,c,1,n.RGBA,n.UNSIGNED_BYTE,B),D[j]=B,L=!0)}),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),L&&n.generateMipmap(n.TEXTURE_2D_ARRAY)}function A(x){x.preventDefault(),d=null}function I(){if(!F)try{d=mi(n,a,s,i),D=[],y(),N(),w.onRestored?.()}catch(x){console.error("[Graph] Could not restore WebGL:",x)}}e.addEventListener("webglcontextlost",A),e.addEventListener("webglcontextrestored",I);function k(x,L){n.bindBuffer(n.ARRAY_BUFFER,x.instances),n.bufferData(n.ARRAY_BUFFER,L.view(),n.DYNAMIC_DRAW)}function E(x){n.useProgram(x.program),n.uniform2f(x.u.u_size??null,t,r)}let p=a/t,R=s/r;function S(x){if(!x.every(Number.isFinite))return[0,0,a,s];let L=Math.max(0,Math.floor(x[0]*p)-1),B=Math.min(a,Math.ceil(x[2]*p)+1),j=Math.max(0,Math.floor(x[1]*R)-1),ne=Math.min(s,Math.ceil(x[3]*R)+1);return B<=L||ne<=j?null:[L,s-ne,B-L,ne-j]}let w={get organicSupported(){return!!d?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(x){v=x,y()},setImages(x,L){x!==c&&(D=[]),c=x,h=L.slice(),N()},ready(){if(F||!d||n.isContextLost()||!d.unchecked)return!0;if(!ds(n,m,d.programs))return!1;d.unchecked=!1;try{ms(n,d.programs)}catch(x){throw hi(n,d),d=null,x}return!0},render(x){if(F||!d||n.isContextLost()||!w.ready())return;let L=d,B=1/o;n.viewport(0,0,a,s),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let j=x.membrane,ne=Math.max(j?.blend??0,.001);function _e($,le,H){let Ee=Math.max(1,Math.ceil(H.count/Ze)),Z=$.data[le];(!Z||Z.rows<Ee)&&(Z&&n.deleteTexture(Z.texture),Z={texture:n.createTexture(),rows:Math.max(Ee,2*(Z?.rows??0))},$.data[le]=Z,n.bindTexture(n.TEXTURE_2D,Z.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Ze,Z.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,Z.texture);let he=Math.floor(H.count/Ze),ye=H.count-he*Ze;if(he>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,Ze,he,n.RGBA,n.FLOAT,H.data,0),ye>0){let Ye=he*Ze*Pr;n.texSubImage2D(n.TEXTURE_2D,0,0,he,ye,1,n.RGBA,n.FLOAT,H.data,Ye)}return Z.texture}function Re($,le,H){let Ee=_e($,H,le.cells),Z=$.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),E(Z),n.uniform1i(Z.u.u_cells??null,2),n.uniform1i(Z.u.u_first??null,3),n.uniform1f(Z.u.u_reach??null,Hr),n.uniform1f(Z.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Ee),n.bindVertexArray(Z.vao);for(let he of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,$.fbos[he]),n.clearBufferuiv(n.COLOR,0,ls),n.clearBufferfv(n.DEPTH,0,cs),le.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,$.ids[he===0?1:0]),n.uniform1f(Z.u.u_skipFirst??null,he),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,le.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),Ee}function ct($,le,H){if(!j)return;let Ee=7*ne+2,Z=ri(le.field,Ee,j.edgeWidth),he=Z&&S(Z);if(!he)return;n.enable(n.SCISSOR_TEST),n.scissor(he[0],he[1],he[2],he[3]),n.bindFramebuffer(n.FRAMEBUFFER,$.fbo),n.clear(n.COLOR_BUFFER_BIT);let ye=$.field;k(ye,le.field),E(ye),n.uniform1f(ye.u.u_pad??null,Ee),n.uniform1f(ye.u.u_blend??null,ne),n.uniform1f(ye.u.u_edge??null,j.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(ye.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,le.field.count);let Ye=$.cells,gt=Ye?Re(Ye,le,H):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let pe=$.composite;n.useProgram(pe.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,$.texture),n.uniform1i(pe.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,$.opacity),n.uniform1i(pe.u.u_opacity??null,1),n.uniform1f(pe.u.u_blend??null,ne),n.uniform1f(pe.u.u_dpr??null,o),n.uniform1f(pe.u.u_glow??null,le.glow),Ye&&gt&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,gt),n.uniform1i(pe.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Ye.ids[0]),n.uniform1i(pe.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,Ye.ids[1]),n.uniform1i(pe.u.u_second??null,4),n.uniform2f(pe.u.u_size??null,t,r),n.uniform1f(pe.u.u_wall??null,j.edgeWidth),n.uniform4f(pe.u.u_wallTint??null,...j.wall),n.uniform1f(pe.u.u_reach??null,Hr)),n.bindVertexArray(pe.vao),n.drawArrays(n.TRIANGLES,0,3),n.disable(n.SCISSOR_TEST)}function Xt($,le){if($.field.count>0&&L.membrane&&ct(L.membrane,$,le),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),$.lines.count>0){let H=L.line;k(H,$.lines),E(H),n.uniform1f(H.u.u_halfWidth??null,x.lineHalfWidth),n.uniform1f(H.u.u_aa??null,B),n.bindVertexArray(H.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,$.lines.count)}if($.arrows.count>0){let H=L.arrow;k(H,$.arrows),E(H),n.bindVertexArray(H.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,$.arrows.count)}if($.nodes.count>0){let H=L.node;k(H,$.nodes),E(H),n.uniform1f(H.u.u_aa??null,B),n.activeTexture(n.TEXTURE0+fi),n.bindTexture(n.TEXTURE_2D_ARRAY,L.images),n.uniform1i(H.u.u_images??null,fi),n.bindVertexArray(H.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,$.nodes.count)}}if(x.layers.forEach(Xt),x.labels.count>0&&v){let $=L.label;k($,x.labels),E($),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,L.atlas),n.uniform1i($.u.u_atlas??null,0);let le=x.labelColor;n.uniform3f($.u.u_color??null,le[0],le[1],le[2]);let H=x.labelClip;n.uniform4f($.u.u_clip??null,H[0],H[1],H[2],Po(H[2])),n.bindVertexArray($.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,x.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){F||(F=!0,e.removeEventListener("webglcontextlost",A),e.removeEventListener("webglcontextrestored",I),d&&!n.isContextLost()&&hi(n,d),d=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return w}var vi="static/graphExternalLinks",Di="static/graphConfig",_i="static/graphLinkImages";function Fi(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,i=1.8,a=1,s=.5,l=.5,n=.12,m=.02,d=1e3/60;function v(b,C){return typeof b=="number"&&isFinite(b)?b:C}function c(b){var C=Array.isArray(b)?b[0]:b,N=Array.isArray(b)?b[1]:b;return C>0&&N>0?[C/2,N/2]:null}function h(){var b=eo(),C=Ar();return C&&b.startsWith(C.replace(/^\\//,""))&&(b=b.slice(C.replace(/^\\//,"").length),b.startsWith("/")&&(b=b.slice(1))),b}function D(b){var C=document.querySelector(\'script[src="\'+b+\'"]\');return C?Promise.resolve():new Promise(function(N,A){var I=document.createElement("script");I.src=b,I.crossOrigin="anonymous",I.onload=N,I.onerror=A,document.head.appendChild(I)})}function F(b,C){b.textContent=C,b.style.display="flex",b.style.alignItems="center",b.style.justifyContent="center",b.style.color="var(--gray)",b.style.fontSize="0.9rem"}D("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){y()}).catch(function(b){console.error("[Graph] Failed to load libraries:",b);for(var C=document.querySelectorAll(".graph-container"),N=0;N<C.length;N++)F(C[N],"Graph could not load. Check your network connection.")});function y(){var b=window.d3;if(!b){console.error("[Graph] Libraries not loaded");return}var C="graph-visited",N="graph-hide-tags",A=!1;try{A=localStorage.getItem(N)==="true"}catch{}function I(T){A=T;try{localStorage.setItem(N,T?"true":"false")}catch{}}function k(){qr(),pe()&&Un()}var E=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function p(T,J){var G=document.createElement("button");G.type="button",G.className="graph-tags-toggle",G.innerHTML=E,G.setAttribute("aria-pressed",J?"true":"false"),G.setAttribute("aria-label","Hide tags"),G.title=J?"Show tags":"Hide tags",G.addEventListener("click",function(){I(!A),k()}),T.appendChild(G)}var R=new Map;function S(T,J){return R.has(T)||R.set(T,fetch(Bn(T+".json")).then(function(G){return G.ok?G.json():{}}).catch(function(G){return console.warn("[Graph] Could not load "+J+":",G),{}})),R.get(T)}function w(T){return/^https?:\\/\\//i.test(T)?T:Bn(T)}function x(){return new Set(JSON.parse(localStorage.getItem(C)||"[]"))}function L(T){var J=x();J.add(T),localStorage.setItem(C,JSON.stringify(Array.from(J)))}function B(T,J){if(!T)return J;var G=document.createElement("div");G.style.color=T,G.style.position="absolute",G.style.visibility="hidden",document.body.appendChild(G);var U=getComputedStyle(G).color;return G.remove(),U||J}function j(T){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(T).catch(function(){}),new Promise(function(J){setTimeout(J,1500)})])}async function ne(T,J,G,U){var bt=!!U;U=U||{};var Ie=at(J);Ie===""&&(Ie="index");var On=x();to(T);function je(){return G!==void 0&&G!==ct}if(je())return function(){};var ge=JSON.parse(T.dataset.cfg||"{}");if(U.baseConfig==="global"||U.baseConfig==="local"){var gi=await S(Di,"the graph settings");if(je())return function(){};var Wn=gi[U.baseConfig==="local"?"localGraph":"globalGraph"];Wn&&typeof Wn=="object"?ge=Fi(Wn,ge):console.warn("[Graph] No graph settings to start from; using the defaults.")}var Ve=ge.display||{},bi=ge.forces||{},xi=ge.drag,zt=ge.hover!==!1,Kr=ge.tapAction==="select",Ei=v(ge.scale,1),yi=v(ge.fontSize,.6),Ai=!!ge.focusOnHover;function ce(u,f=-1/0,_=1/0){return Y(v(Ve[u],Pn[u]),f,_)}function Qr(u){return typeof Ve[u]=="boolean"?Ve[u]:Pn[u]}function ft(u){return v(bi[u],vo[u])}var Yt={organic:Qr("organic"),organicStyle:Ve.organicStyle==="goo"||Ve.organicStyle==="cells"?Ve.organicStyle:Pn.organicStyle,cellSize:ce("cellSize",0,60),organicBlend:ce("organicBlend",.05,10),organicGlow:ce("organicGlow",0,1),linkThickness:ce("linkThickness",0),arrows:Qr("arrows"),textFadeThreshold:ce("textFadeThreshold"),focusOnHover:Ai},Ci=getComputedStyle(document.documentElement),Jr=Ci.getPropertyValue("--bodyFont").trim()||"sans-serif",Hn=yi*15,Ri=j(Hn+"px "+Jr),Si=ge.showExternalLinks!==!1?S(vi,"external links"):Promise.resolve({}),Ti=ge.showLinkImages!==!1?S(_i,"link images"):Promise.resolve({}),Xn;try{var Zr=await fetchData;Xn=new Map;for(var eu in Zr)Xn.set(at(eu),Zr[eu])}catch(u){return console.error("[Graph] Error loading data:",u),function(){}}var tu=!bt&&!!ge.showTags&&ge.tagToggle!==!1,nu=tu&&A,Li=await Si||{},wi=await Ti||{};if(je())return function(){};for(var Fe=xo({data:Xn,externalLinks:Li,slug:Ie,depth:ge.depth,showTags:!!ge.showTags,hideTags:nu,removeTags:ge.removeTags||[],nodeSize:ce("nodeSize",0),linkImages:wi,imageSize:ce("imageSize",.5,5)}),dt=new Map,cn=0;cn<Fe.nodes.length;cn++)dt.set(Fe.nodes[cn].id,Fe.nodes[cn]);var We=null;if(Array.isArray(U.initial)&&(We=new Set(U.initial.filter(function(u){return dt.has(u)}))),U.positions)for(var ru in U.positions){var zn=dt.get(ru),jt=U.positions[ru];zn&&jt&&isFinite(jt[0])&&isFinite(jt[1])&&(zn.x=jt[0],zn.y=jt[1])}function et(u){return We===null||We.has(u)}function Bi(){return We===null?Fe:{nodes:Fe.nodes.filter(function(u){return We.has(u.id)}),links:Fe.links.filter(function(u){return We.has(u.source.id)&&We.has(u.target.id)}),linkKeys:Fe.linkKeys}}var xt=Math.max(0,ft("linkDistance")),Mi={centreStrength:Sr(ft("centreForce")),chargeStrength:Do(ft("repelForce")),linkStrength:Sr(ft("linkForce")),linkDistance:xt};if(await Ri,je())return function(){};var $e={};function uu(){var u=getComputedStyle(document.documentElement);function f(_,g){return no(B(u.getPropertyValue(_).trim(),g))}$e.secondary=f("--secondary","#c792ea"),$e.tertiary=f("--tertiary","#82aaff"),$e.gray=f("--gray","#6c6c6c"),$e.lightgray=f("--lightgray","#d4d4d4"),$e.dark=f("--dark","#1a1a1a"),$e.light=f("--light","#f5f5f5")}uu();var oe=T.offsetWidth,ie=T.offsetHeight||250,Yn=window.devicePixelRatio||1,re=document.createElement("canvas");re.style.display="block",re.style.touchAction="none",T.appendChild(re);var Pe=null;try{Pe=pi(re,oe,ie,Yn,Yt.organic?Yt.organicStyle:null)}catch(u){console.error("[Graph] Could not set up WebGL2:",u)}if(!Pe)return re.remove(),F(T,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Yt.organic=Yt.organic&&Pe.organicSupported,tu&&p(T,nu);var ee=Ve.lens==="focus"||Ve.lens==="scroll"?Ve.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",jn=zt&&ee==="focus",Vn=ce("lensMagnification",1,16),Se=Vn,$n=ce("lensReach",0),qn=ce("lensPull",0,.9),ou=$n>0?1-qn:1,iu=ce("lensTransition",0),mt=ce("lensSpread",0,200),ki=ce("hoverLinkSlack",0),au=ce("hoverShift",0,4),Ii=ce("hoverFade",0),Pi=Math.max(0,ft("hoverRestHold")),Ni=Math.max(0,ft("hoverFocusHold")),su=Math.max(0,ft("hoverSettleFade")),lu=ce("lensLinkPull",0,.9),Gi=ce("lensLinkPullRadius",0),Ui=Math.min(.9,lu*i),fn=ce("lensInset",0,Math.min(oe,ie)/3),Et={hideScale:ce("lensHideScale",0,1),labelRadius:ce("lensLabelRadius",0)},Oi=1-ce("lensSmoothing",0,.95),Kn=an(Se,a),Wi=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),yt=!1,dn=0,cu=po(Fe.nodes.map(function(u){return u.text}),Hn,Jr,Yn,Pe.maxTextureSize,zr(Se*Ht(2)),ce("labelWidth",0)*Hn);Pe.setLabelAtlas(cu.canvas);function Qn(u){var f=$e[u.tint];u.stroke=f,u.fill=u.hollow||u.imageLayer!=null?$e.light:f}for(var mn=[],tt=new Map,hn=0;hn<Fe.nodes.length;hn++){var qe=Fe.nodes[hn],fu=qe.tag||qe.external,Jn={sim:qe,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:qe.external?Wr:ni,tint:qe.id===Ie||qe.external?"secondary":On.has(qe.id)||qe.tag?"tertiary":"gray",hollow:fu,fill:null,stroke:null,strokeFactor:fu?.25:0,label:cu.rects[hn],active:!1,highlight:0,labelPin:0,reveal:1};Qn(Jn),mn.push(Jn),tt.set(qe.id,Jn)}for(var At=mn.filter(function(u){return!!u.sim.image}).slice(0,Pe.maxImageLayers),Zn=0,er=0;er<At.length;er++)Zn=Math.max(Zn,At[er].sim.radius);var du=co(Zn*Se*Ht(2),Yn,At.length),tr=At.map(function(){return null}),pn=!1;At.forEach(function(u,f){mo(w(u.sim.image)).then(function(_){if(!(nn||!_)){var g=fo(_,du,{shape:u.shape===Wr?"diamond":"disc",ring:n});g&&(tr[f]=g,pn=!0,It())}})});function Hi(){Pe.setImages(du,tr),At.forEach(function(u,f){tr[f]&&(u.imageLayer=f,u.strokeFactor=n,Qn(u))})}for(var nr=0,rr=0;rr<Fe.nodes.length;rr++)nr=Math.max(nr,Fe.nodes[rr].radius);var Xi=Fe.links.map(function(u){var f=Fe.linkKeys.has(u.target.id+`\n`+u.source.id);return{source:tt.get(u.source.id),target:tt.get(u.target.id),drawLine:!(f&&u.source.id.localeCompare(u.target.id)<0),active:!1,highlight:0}}),Ct,we,be,He;function mu(){Ct=Bi(),we=Ct.nodes,be=mn.filter(function(u){return et(u.sim.id)}),He=Xi.filter(function(u){return et(u.source.sim.id)&&et(u.target.sim.id)})}var te,hu,Rt,vn,ur;function pu(){te=Ro(b,Ct,Mi),te.stop(),hu=te.force("link"),Rt=Ct.links.map(function(){return xt}),vn=Rt.slice(),ur=!0}mu(),pu();var P={mode:ee,width:oe,height:ie,margin:fn,cx:oe/2,cy:ie/2,magnification:ee==="focus"?1:Se,mix:ee==="focus"?{magnification:Se,amount:0}:null},Vt=[oe/2,ie/2],nt=1,Xe=null,St=ee==="focus"?0:1,Tt=St,$t=new Map,ht=!0,X={k:1,x:oe/2,y:ie/2},qt=!0,xe=null,fe=[0,0],Ne=null;function Dn(){for(var u={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},f=0;f<we.length;f++){var _=we[f];_.x<u.minX&&(u.minX=_.x),_.x>u.maxX&&(u.maxX=_.x),_.y<u.minY&&(u.minY=_.y),_.y>u.maxY&&(u.maxY=_.y)}return u}function Kt(){var u=Dn();return isFinite(u.minX)?[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2]:[0,0]}function vu(u,f){var _=2*(fn+Math.min(f,Math.min(oe,ie)/8)),g=Math.max(oe-_,1)/Math.max(u.maxX-u.minX,1),M=Math.max(ie-_,1)/Math.max(u.maxY-u.minY,1);return Y(Math.min(g,M,1)*Ei,e,t)}var Du=!!U.stableFit;function zi(u){var f=Math.max(oe/2-fn,1),_=Math.max(ie/2-fn,1);return{minX:Math.min(isFinite(u.minX)?u.minX:0,-f),minY:Math.min(isFinite(u.minY)?u.minY:0,-_),maxX:Math.max(isFinite(u.maxX)?u.maxX:0,f),maxY:Math.max(isFinite(u.maxY)?u.maxY:0,_)}}function or(){var u=Dn();if(Du&&(u=zi(u)),!isFinite(u.minX))return{k:1,x:oe/2,y:ie/2};var f=ze&&ee==="focus"?vt():null;if(f&&isFinite(f.sim.x)&&isFinite(f.sim.y)){var _=f.sim.x,g=f.sim.y,M=Math.max(_-u.minX,u.maxX-_),W=Math.max(g-u.minY,u.maxY-g);u={minX:_-M,minY:g-W,maxX:_+M,maxY:g+W}}var O=vu(u,0);O=vu(u,nr*Ht(O));var V=ee==="scroll"&&xe?xe:[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2];return{k:O,x:oe/2-O*V[0],y:ie/2-O*V[1]}}function Yi(u){var f=qt?1:Rr(Oi,u),_=qt?1:u/iu,g=!1,M=.15;if(Xe&&(Xe.t=qt?1:Ft(Xe.t,1,u/Xe.ms),ji(me(Xe.from,Xe.to,Ce(0,1,Xe.t))),Xe.t>=1&&(Xe=null,Ae&&mr()),g=!0),qt)X=or(),g=!0;else if(ee==="scroll"){if(Ne&&!Q){var W=xe||Kt(),O=Fu(Ne.at()),V=me(W[0],O[0],f),z=me(W[1],O[1],f);xe=[V,z],Math.hypot(O[0]-V,O[1]-z)*X.k*Se<.5&&(xe=Ne.release?null:O,Ne.hold||(Ne=null))}var K=Ae?X.k:me(X.k,or().k,M),ae=xe||Kt();g=_u(K,oe/2-K*ae[0],ie/2-K*ae[1])}else if(!(!ze&&(De||ve!==null&&!Me))){var q=or(),ue=me(X.k,q.k,M);g=_u(ue,me(X.x,q.x,M),me(X.y,q.y,M))}if(ee==="focus"){var Oe=So(P,Vt[0],Vt[1]),Te=De?1:f,ke=me(P.cx,Oe[0],Te),ot=me(P.cy,Oe[1],Te),Dt=me(P.magnification,nt,f);(Math.abs(Dt-nt)<.001||St>=1)&&(Dt=nt);var ku=Ft(St,Tt,_);(Math.abs(ke-P.cx)>.01||Math.abs(ot-P.cy)>.01||ku!==St||Dt!==P.magnification)&&(g=!0),P.cx=ke,P.cy=ot,St=ku,P.magnification=Dt,P.mix.amount=Ce(0,1,St)}else if(!Q&&(fe[0]!==0||fe[1]!==0)){gu(fe[0]*u,fe[1]*u);var Iu=Math.pow(.94,u/16);fe[0]*=Iu,fe[1]*=Iu,Math.hypot(fe[0],fe[1])<.01&&(fe=[0,0]),g=!0}var ca=!Wi||yt||Q?1:0,Pu=Ft(dn,ca,_);return Pu!==dn&&(g=!0),dn=Pu,qt=!1,g}function ji(u){Se=u,Kn=an(u,a),P.mix?P.mix.magnification=u:P.magnification=u}function _u(u,f,_){var g=Math.abs(u-X.k)>X.k*1e-4||Math.abs(f-X.x)>.01||Math.abs(_-X.y)>.01;return X={k:u,x:f,y:_},g}function Fu(u){var f=Dn();return isFinite(f.minX)?[Y(u[0],f.minX,f.maxX),Y(u[1],f.minY,f.maxY)]:u}function gu(u,f){xe||(xe=Kt());var _=1/(X.k*Se),g=[xe[0]-u*_,xe[1]-f*_];xe=Fu(g),xe[0]!==g[0]&&(fe[0]=0),xe[1]!==g[1]&&(fe[1]=0)}function pt(u,f){var _=Nn(P,u,f);return[(_[0]-X.x)/X.k,(_[1]-X.y)/X.k]}var ve=null,Qt=[],Ke=!0,Q=null,De=null,_n=!1,ze=!1,rt=null,Lt=new Set,Ae=null,Ge=null,Qe=null,Fn=0,ir=!1,ar=0;Pe.onRestored=de;function vt(){return ve!==null&&tt.get(ve)||null}function Jt(u){te.alpha()<u&&te.alpha(u)}function gn(){var u=vt(),f=De||(u?u.sim:null);rt&&rt!==f&&(rt.fx=null,rt.fy=null),f&&f!==rt&&(f.fx=f.x,f.fy=f.y),rt=f,te.isolate(Lt,!De),te.focusCentre(Qe),te.alphaTarget(De?.3:u?.18:0),ar=performance.now()}function Be(u){if(u!==ve){ve=u,Lt=Yr(be,He,u);var f=vt();Qe=f&&isFinite(f.sim.x)&&isFinite(f.sim.y)?[f.sim.x,f.sim.y]:null,ee==="scroll"&&u!==null&&!xe&&(xe=Kt()),mr(),gn(),Jt(.2),ee==="focus"&&(re.style.cursor=Zt(vt())),de(),typeof U.onHover=="function"&&Qt.push(u)}}function Vi(u,f){var _=oe/2,g=ie/2,M=kr(f[0]-u[0],(u[0]+f[0])/2-_,_),W=kr(f[1]-u[1],(u[1]+f[1])/2-g,g);if(!(M===0&&W===0)){var O=pt(u[0],u[1]),V=pt(u[0]+M,u[1]+W),z=(O[0]-V[0])*au,K=(O[1]-V[1])*au;if(!(!isFinite(z)||!isFinite(K)||z===0&&K===0)){for(var ae=0;ae<be.length;ae++)if(be[ae].active){var q=be[ae].sim;q.x+=z,q.y+=K,q.fx!=null&&(q.fx+=z),q.fy!=null&&(q.fy+=K)}Qe&&(Qe=[Qe[0]+z,Qe[1]+K],te.focusCentre(Qe)),ht=!0,de()}}}function bu(u){return!(typeof U.canOpen=="function"&&!U.canOpen(u))}function Zt(u){return u&&bu(u.sim.id)?"pointer":""}function xu(u){bu(u.id)&&(u.external?window.open(u.id,"_blank","noopener,noreferrer"):window.location.href=Bn(u.id))}function sr(u){var f=re.getBoundingClientRect();return[u.clientX-f.left,u.clientY-f.top]}function wt(u){return Vr(be,u[0],u[1],vt())}function lr(u){var f=si(be,He,u[0],u[1],vt(),ki);return f?f.sim.id:null}function $i(){return lr([P.cx,P.cy])}function Eu(u){if(!(Q||u.pointerType==="mouse"&&u.button!==0)){It();var f=sr(u);Ge=f,u.pointerType!=="touch"&&(yt=!0);var _=wt(f),g=ze&&ee==="focus"&&u.pointerType!=="touch"&&!_;if(g||(ze=!1),Q={id:u.pointerId,start:f,last:f,lastTime:u.timeStamp,startTime:u.timeStamp,moved:!1,stopsFling:ee==="scroll"&&Math.hypot(fe[0],fe[1])>m},fe=[0,0],re.setPointerCapture)try{re.setPointerCapture(u.pointerId)}catch{}ee==="focus"?(Vt=f,Me||(Tt=1,nt=ou),_&&xi&&u.pointerType==="mouse"&&(De=_.sim,gn(),Jt(.3)),(zt||De)&&!g&&Be(_?_.sim.id:null)):(Ne=null,zt&&!Kr&&(_n=!0),de())}}function yu(u){It();var f=sr(u),_=Ge;if(Ge=f,!Q||u.pointerId!==Q.id){if(u.pointerType==="touch")return;yt||de(),yt=!0;var g=!1;if(ze&&ee==="focus"){var M=wt(f);if(!M||!Lt.has(M.sim.id)){re.style.cursor=Zt(M);return}ze=!1,g=!0,jn||Be(null)}if(!jn){re.style.cursor=Zt(wt(f));return}var W=ve;Be(lr(f)),_&&!g&&ve!==null&&ve===W&&Vi(_,f);return}var O=f[0]-Q.last[0],V=f[1]-Q.last[1],z=Math.max(u.timeStamp-Q.lastTime,1);Q.last=f,Q.lastTime=u.timeStamp,Math.hypot(f[0]-Q.start[0],f[1]-Q.start[1])>6&&(Q.moved=!0),ee==="focus"?Vt=f:Q.moved&&(gu(O,V),fe=[.7*fe[0]+.3*O/z,.7*fe[1]+.3*V/z]),de()}function bn(u){if(!(!Q||u.pointerId!==Q.id)){It();var f=sr(u),_=!Q.moved&&!Q.stopsFling&&u.timeStamp-Q.startTime<500;if(u.timeStamp-Q.lastTime>80&&(fe=[0,0]),De&&(De=null,gn()),Q=null,ee==="focus"&&u.pointerType!=="mouse"&&(Tt=0,nt=1),u.type==="pointerup"&&_){var g=wt(f);if(ee==="scroll"&&Kr){if(g&&g.sim.id===ve)xu(g.sim);else if(ve!==null&&!(g&&Lt.has(g.sim.id)))Be(null);else if(g){Be(g.sim.id);var M=g.sim;Ne={at:function(){return[M.x,M.y]},hold:!0}}else{Be(null);var W=pt(f[0],f[1]);isFinite(W[0])&&isFinite(W[1])&&(Ne={at:function(){return W}})}Ne&&(fe=[0,0])}else g&&xu(g.sim)}if(ee!=="scroll"&&(u.pointerType==="touch"||!zt)&&Be(null),!jn&&u.pointerType!=="touch"){var O=Zt(wt(f));O&&(re.style.cursor=O)}de()}}function Au(u){Q||u.pointerType==="touch"||(Ge=null,yt=!1,de(),ee==="scroll"?re.style.cursor="":ze||Be(null))}function Cu(u){ee!=="focus"||u.pointerType==="touch"||Q&&u.pointerId===Q.id||(Mt=[u.clientX,u.clientY],Ru())}function Ru(){if(Mt){var u=re.getBoundingClientRect(),f=u.left,_=u.top,g=u.left+u.width,M=u.top+u.height;if(Me&&Me.box){var W=u.left+u.width/2,O=u.top+u.height/2;f=W-Me.box[0],g=W+Me.box[0],_=O-Me.box[1],M=O+Me.box[1]}var V=Gn(Mt[0],Mt[1],f,_,g,M),z,K;Me?(z=1-Me.pull*Mr(V,$n),K=0):(z=V>0?1-qn*Mr(V,$n):ou,K=V>0?0:1),!(K===0&&Tt===0&&z===1&&nt===1)&&(Vt=[Mt[0]-u.left,Mt[1]-u.top],nt=z,Tt=K,de())}}function Su(){Q||(yt=!1,Tt=0,nt=1,de())}re.addEventListener("pointerdown",Eu),re.addEventListener("pointermove",yu),re.addEventListener("pointerup",bn),re.addEventListener("pointercancel",bn),re.addEventListener("pointerleave",Au),window.addEventListener("pointermove",Cu,{passive:!0}),document.documentElement.addEventListener("mouseleave",Su);var Tu=Xr(),cr={x:P.cx,y:P.cy,radius:Et.labelRadius},Bt={nodes:be,links:He,hoveredId:null,options:Yt,palette:$e,bounds:{width:oe,height:ie,padding:4},labelClip:cr,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ee==="scroll"&&mt>0};function qi(){if(ve===null||Ae||!(X.k>0)){te.focusBounds(null);return}var u=Mo(P,Kn);te.focusBounds([(u[0]-X.x)/X.k,(u[1]-X.y)/X.k,(u[2]-X.x)/X.k,(u[3]-X.y)/X.k])}function fr(u){var f=oe<=ie?Ut(P,P.cx+u,P.cy):Ut(P,P.cx,P.cy+u);return{radius:Math.hypot(f.x-P.cx,f.y-P.cy),scale:f.scale}}function dr(u){var f=oe<=ie?Nn(P,P.cx+u,P.cy):Nn(P,P.cx,P.cy+u);return Math.hypot(f[0]-P.cx,f[1]-P.cy)}function Ki(u){if(ee!=="scroll"||!(mt>0)||!u)return null;var f=[],_=0;if(Lt.forEach(function(q){var ue=tt.get(q);ue&&q!==u.sim.id&&(f.push(ue.sim),_=Math.max(_,ue.sim.radius))}),f.length===0)return null;var g=Ht(X.k),M=_*g,W=u.sim.radius*g*Se,O=dr(W+.75*mt),V=dr(W+.75*mt+M*fr(O).scale),z=Qi(),K=Et.hideScale>0?an(Se,Et.hideScale):.9,ae=Ao(f.length,{inner:V,shown:.95*Math.max(Kn,K)*z,hidden:Et.hideScale>0?an(Se,Br(Et.hideScale))*Ji():0,spacing:mt/Se+2*M,fits:function(q){var ue=fr(q);return 2*Math.PI*ue.radius/(mt+2*M*ue.scale)},next:function(q){var ue=fr(q);return dr(ue.radius+mt+2*M*ue.scale)}});return ae.length===0?null:{hub:u.sim,slots:Co(u.sim,f,ae.map(function(q){return q.count})),radii:ae.map(function(q){return q.radius}),world:ae.map(function(q){return q.radius/X.k})}}function Qi(){return Math.max(Math.min(oe,ie)/2-Gt(P),1)}function Ji(){var u=Gt(P);return Math.max(Math.hypot(oe/2-u,ie/2-u),1)}function mr(){Ae=Ki(vt()),Ae?te.focusRing(Ae.hub,Ae.slots,Ae.world):te.focusRing(null,null,[]),ht=!0}function Zi(){if(ht){ht=!1;var u=ve!==null?Ui:lu*(P.mix?P.mix.amount:1),f=!!Ae&&X.k>0;if(!(u===0&&ur&&!f)){$t.clear(),ve!==null?$t.set(ve,1):u>0&&oi(be,P.cx,P.cy,Gi,$t);for(var _=0,g=0;g<Ct.links.length;g++){var M=Ct.links[g],W=null;f&&(M.source===Ae.hub?W=Ae.slots.get(M.target.id):M.target===Ae.hub&&(W=Ae.slots.get(M.source.id)));var O=W?Ae.world[W.ring]:Eo(xt,u,$t.get(M.source.id)||0,$t.get(M.target.id)||0);vn[g]=O,_=Math.max(_,Math.abs(O-Rt[g]))}if(_>r*Math.max(xt,1)){var V=Rt;Rt=vn,vn=V,ur=u===0&&!f,hu.distance(function(z,K){return Rt[K]}),Jt(o)}}}}var ea=Math.max(0,v(U.revealFade,600)),hr=!1,en=[],xn=null,pr=0,Ue=null,tn=!1,Me=null,Mt=null;function ta(u,f){return typeof u=="string"?u:typeof u=="function"?u(f):u&&typeof u=="object"?u[f]:null}function kt(u){return!!u&&isFinite(u.x)&&isFinite(u.y)}function na(){for(var u=0,f=0,_=0,g=0;g<we.length;g++)kt(we[g])&&(u+=we[g].x,f+=we[g].y,_++);return _>0?[u/_,f/_]:null}function ra(u,f,_,g,M){if(u.vx=0,u.vy=0,!kt(u)){if(g){var W=pt(oe/2,ie/2);if(isFinite(W[0])&&isFinite(W[1])){var O=Math.random()*2*Math.PI,V=1/Math.max(X.k,1e-9);u.x=W[0]+Math.cos(O)*V,u.y=W[1]+Math.sin(O)*V;return}}var z=f!=null&&et(f)?dt.get(f):null;if(!kt(z)){z=null;for(var K=0;K<Fe.links.length&&!z;K++){var ae=Fe.links[K],q=ae.source===u?ae.target:ae.target===u?ae.source:null;q&&et(q.id)&&kt(q)&&(z=q)}}var ue,Oe,Te,ke;if(z)Oe=z.x,Te=z.y,ue=M&&Math.hypot(Oe-M[0],Te-M[1])>=1?Math.atan2(Te-M[1],Oe-M[0]):Math.random()*2*Math.PI,ue+=(Math.random()-.5)*(Math.PI/1.5),ke=z.radius+u.radius+4;else{var ot=Dn();Oe=M?M[0]:0,Te=M?M[1]:0,ue=Math.random()*2*Math.PI,ke=isFinite(ot.minX)?Math.hypot(ot.maxX-ot.minX,ot.maxY-ot.minY)/2+Math.max(xt,30):Math.random()*10}if(u.x=Oe+Math.cos(ue)*ke,u.y=Te+Math.sin(ue)*ke,_&&z){var Dt=Math.max(.6*xt,3*(z.radius+u.radius))/1.5;u.vx=Math.cos(ue)*Dt,u.vy=Math.sin(ue)*Dt}}}function ua(){var u=te.alpha();te.stop(),mu(),Bt.nodes=be,Bt.links=He,pu(),te.alpha(Math.max(u,.3)),Lt=Yr(be,He,ve),mr(),gn(),de()}function oa(){if(en.length!==0){var u=en;if(en=[],We!==null){for(var f=na(),_=0,g=0;g<u.length;g++)for(var M=u[g].ids,W=0;W<M.length;W++){var O=M[W],V=dt.get(O);if(!(!V||We.has(O))){var z=!!u[g].pop;ra(V,ta(u[g].from,O),z,!!u[g].centre,f),We.add(O);var K=tt.get(O);K.revealMs=Math.max(0,v(u[g].fade,ea)),K.revealPop=z,K.reveal=K.revealMs>0?0:1,K.highlight=0,K.reveal<1&&(hr=!0),_++}}_!==0&&ua()}}}function ia(u){if(!hr)return!1;for(var f=!1,_=0;_<be.length;_++){var g=be[_];g.reveal>=1||(g.reveal=Ft(g.reveal,1,u/g.revealMs),g.reveal<1&&(f=!0))}return hr=f,!0}var ut=null;function Lu(){ut&&ut!==rt&&ut!==De&&(ut.fx=null,ut.fy=null),ut=null}function aa(u){tn=!1;var f=xn!==null&&et(xn)?dt.get(xn):null;if(!f||!kt(f)||!Ge||Q||!(pr>0)||f===rt||f===De){Lu();return}ut!==f&&Lu(),ut=f;var _=Ge[0],g=Ge[1];Ue&&(_=oe/2+Ue[0]*Math.tanh((_-oe/2)/Ue[0]),g=ie/2+Ue[1]*Math.tanh((g-ie/2)/Ue[1]));var M=pt(_,g),W=M[0]-f.x,O=M[1]-f.y,V=Math.hypot(W,O);if(isFinite(V)&&V>=.5){var z=V*Rr(.04,u),K=pr*u/1e3/Math.max(X.k,1e-9),ae=Math.min(V,z,K);f.x+=W/V*ae,f.y+=O/V*ae,tn=!0}if(Ue){var q=Ut(P,f.x*X.k+X.x,f.y*X.k+X.y),ue=Y(q.x,oe/2-Ue[0],oe/2+Ue[0]),Oe=Y(q.y,ie/2-Ue[1],ie/2+Ue[1]);if(ue!==q.x||Oe!==q.y){var Te=pt(ue,Oe);isFinite(Te[0])&&isFinite(Te[1])&&(f.x=Te[0],f.y=Te[1],tn=!0)}}if(f.fx=f.x,f.fy=f.y,!!tn){ht=!0,de();for(var ke=0;ke<He.length;ke++)if(He[ke].source.sim===f||He[ke].target.sim===f){Jt(.05);break}}}function sa(){if(Qt.length!==0){var u=Qt;Qt=[];for(var f=0;f<u.length;f++)try{U.onHover(u[f])}catch(_){console.error("[Graph] Director error:",_)}}}var wu={nodes:function(){return Fe.nodes.map(function(u){return{id:u.id,text:u.text,tag:u.tag,external:u.external}})},links:function(){return Fe.links.map(function(u){return[u.source.id,u.target.id]})},isRevealed:function(u){return dt.has(u)&&et(u)},reveal:function(u,f,_){en.push({ids:[].concat(u||[]),from:f,fade:_&&_.fade,pop:!!(_&&_.pop),centre:!!(_&&_.centre)}),de()},follow:function(u,f,_){xn=u??null,pr=v(f,120),Ue=c(_),de()},lensOutside:function(u){u?Me={box:c(u.box),pull:Y(v(u.pull,qn),0,.9)}:Me=null,Ru(),de()},magnify:function(u,f){var _=u==null?Vn:Y(v(u,Vn),1,16),g=Math.max(0,v(f,iu));Xe={from:Se,to:_,t:0,ms:g},de()},lensMode:function(){return ee},unfocus:function(){_n=!1,ze=!1,Be(null),fe=[0,0],ee==="scroll"&&(Ne={at:Kt,release:!0}),de()},focus:function(u){if(u==null){wu.unfocus();return}var f=tt.get(u);if(!(!f||!et(u))){if(_n=!1,ze=!0,Be(u),fe=[0,0],ee==="scroll"){var _=f.sim;Ne={at:function(){return[_.x,_.y]},hold:!0}}else re.style.cursor=Zt(Ge?wt(Ge):null);de()}},setStableFit:function(u){Du=!!u,de()},pinLabel:function(u,f){var _=tt.get(u);_&&(_.labelPin=f===!1?0:typeof f=="number"?Y(f,0,1):1,de())},positions:function(){for(var u={},f=0;f<we.length;f++)kt(we[f])&&(u[we[f].id]=[we[f].x,we[f].y]);return u},hovered:function(){return ve}},nn=!1,vr=!1,rn=performance.now(),En=!0;function It(){!vr||nn||(vr=!1,rn=performance.now()-d,requestAnimationFrame(Dr))}function de(){Ke=!0,It()}function Bu(){uu(),mn.forEach(Qn),de()}document.addEventListener("themechange",Bu);var yn=typeof IntersectionObserver=="function"?new IntersectionObserver(function(u){En=u[u.length-1].isIntersecting,En&&It()}):null;yn&&yn.observe(re);function la(){try{return Pe.ready()}catch(u){return console.error("[Graph] Could not set up WebGL2:",u),Mu(),F(T,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function Dr(u){if(!nn){var f=Y((u||performance.now())-rn,0,50);rn=u||performance.now(),sa();var _=Yi(f);if(_&&(Ke=!0,ht=!0),oa(),ia(f)&&(Ke=!0),aa(f),De&&Q){var g=pt(Q.last[0],Q.last[1]),M=Math.hypot(g[0]-De.x,g[1]-De.y);M>l/Math.max(X.k,1e-9)&&(ar=rn,Jt(.3)),De.fx=De.x=g[0],De.fy=De.y=g[1],Qe=[g[0],g[1]],te.focusCentre(Qe),Ke=!0}var W=!1;if(qi(),ve!==null||De){var O=rn-ar,V=Tr(O,Ni,su),z=De?V:Tr(O,Pi,su);te.settle(V,z);var K=s/Math.max(X.k,1e-9);W=V===0&&z===0&&!te.focusOutOfBounds(K)&&!te.focusOffRing(K)}else te.settle(1,1);if(!W&&te.alpha()>=te.alphaMin()&&(te.tick(),Ke=!0,ht=!0),pn&&(pn=!1,Hi(),Ke=!0),(Ke||ir)&&En&&la()){Ke=!1,ui(be,X,P,Et),ze||(ee==="scroll"?_n&&Be($i()):(ve!==null||tn&&zt)&&Ge&&!Q&&Be(lr(Ge)));var ae=f/Ii,q=ve!==null?1:0;Fn=Ft(Fn,q,ae),ir=ii(be,He,ae)||Fn!==q,Bt.hoveredId=ve,Bt.hoverAmount=Ce(0,1,Fn),cr.x=P.cx,cr.y=P.cy,Bt.labelOpacity=Ce(0,1,dn),li(Bt,Tu),Pe.render(Tu)}if(!nn){Zi();var ue=En&&(Ke||ir)||_||en.length>0||Qt.length>0||pn||!W&&te.alpha()>=te.alphaMin();ue?requestAnimationFrame(Dr):vr=!0}}}if(typeof U.attach=="function")try{U.attach(wu)}catch(u){console.error("[Graph] Director error:",u)}function Mu(){nn=!0,te.stop(),re.removeEventListener("pointerdown",Eu),re.removeEventListener("pointermove",yu),re.removeEventListener("pointerup",bn),re.removeEventListener("pointercancel",bn),re.removeEventListener("pointerleave",Au),window.removeEventListener("pointermove",Cu),document.documentElement.removeEventListener("mouseleave",Su),document.removeEventListener("themechange",Bu),yn&&yn.disconnect(),Pe.destroy()}return Dr(),Mu}var _e=[],Re=[],ct=0,Xt=0;function $(){for(var T=0;T<_e.length;T++)_e[T]();_e=[]}function le(){Xt++;for(var T=0;T<Re.length;T++)Re[T]();Re=[]}var H=[],Ee=[],Z=null,he=null,ye=null;function Ye(T,J){for(var G=T.composedPath?T.composedPath():[T.target],U=0;U<G.length;U++)if(G[U].matches&&G[U].matches(J))return!0;return!1}function gt(){le();for(var T=0;T<H.length;T++){H[T].classList.remove("active");var J=H[T].closest(".sidebar");J&&(J.style.zIndex="")}}function pe(){for(var T=0;T<H.length;T++)if(H[T].classList.contains("active"))return!0;return!1}function Un(){le();for(var T=Xt,J=h(),G=0;G<H.length;G++){var U=H[G];U.classList.add("active");var bt=U.closest(".sidebar");bt&&(bt.style.zIndex="1");var Ie=U.querySelector(".global-graph-container");Ie&&(function(On){ne(On,J,void 0).then(function(je){T!==Xt?je():Re.push(je)}).catch(function(je){console.error("[Graph] Global render error:",je)})})(Ie)}}function $r(){pe()?gt():Un()}function qr(){$();var T=++ct,J=h();L(J);for(var G=document.querySelectorAll(".graph-container"),U=0;U<G.length;U++)(function(bt){ne(bt,J,T).then(function(Ie){T===ct&&_e.push(Ie)}).catch(function(Ie){console.error("[Graph] Local render error:",Ie)})})(G[U])}function ln(T){var J=T.detail?T.detail.url:h();if(L(at(J)),qr(),H=Array.from(document.querySelectorAll(".global-graph-outer")),ye)for(var G=0;G<Ee.length;G++)Ee[G].removeEventListener("click",ye);Ee=Array.from(document.querySelectorAll(".global-graph-icon")),ye=function(){$r()};for(var G=0;G<Ee.length;G++)Ee[G].addEventListener("click",ye);Z&&document.removeEventListener("click",Z),Z=function(U){pe()&&!Ye(U,".global-graph-container, .global-graph-icon")&&gt()},document.addEventListener("click",Z),he&&document.removeEventListener("keydown",he),he=function(U){if(U.key==="Escape"){pe()&&gt();return}U.key==="g"&&(U.ctrlKey||U.metaKey)&&!U.shiftKey&&(U.preventDefault(),$r())},document.addEventListener("keydown",he),pe()&&Un()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){ln({detail:{url:h()}})}):ln({detail:{url:h()}}),document.addEventListener("prenav",function(){$(),le()}),document.addEventListener("nav",ln),document.addEventListener("render",ln),window.quartzGraph={version:1,recolours:!0,render:function(T,J,G){return ne(T,J,void 0,G||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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