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
var graph_inline_default = 'var ga=Object.defineProperty;var ba=(e,t,n)=>t in e?ga(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Mn=(e,t,n)=>ba(e,typeof t!="symbol"?t+"":t,n);var Ss=Object.hasOwnProperty;var $u,ce,qu,xa,dt,zu,Ku,Qu,yr,kn,fn,Ju,Sr,Cr,Rr,Ea,Zu={},Pn=[],ya=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Gn=Array.isArray;function nt(e,t){for(var n in t)e[n]=t[n];return e}function Tr(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function Ar(e,t,n,o,i){var a={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++qu,__i:-1,__u:0};return i==null&&ce.vnode!=null&&ce.vnode(a),a}function Xt(e){return e.children}function In(e,t){this.props=e,this.context=t}function Ht(e,t){if(t==null)return e.__?Ht(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Ht(e):null}function Aa(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],i=[],a=nt({},t);a.__v=t.__v+1,ce.vnode&&ce.vnode(a),ro(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n??Ht(t),!!(32&t.__u),i),a.__v=t.__v,a.__.__k[a.__i]=a,Sa(o,a,i),t.__e=t.__=null,a.__e!=n&&eo(a)}}function eo(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),eo(e)}function Yu(e){(!e.__d&&(e.__d=!0)&&dt.push(e)&&!Nn.__r++||zu!=ce.debounceRendering)&&((zu=ce.debounceRendering)||Ku)(Nn)}function Nn(){try{for(var e,t=1;dt.length;)dt.length>t&&dt.sort(Qu),e=dt.shift(),t=dt.length,Aa(e)}finally{dt.length=Nn.__r=0}}function to(e,t,n,o,i,a,s,l,d,m,h){var u,c,p,_,F,E,g,A=o&&o.__k||Pn,P=t.length;for(d=Ca(n,t,A,d,P),u=0;u<P;u++)(p=n.__k[u])!=null&&(c=p.__i!=-1&&A[p.__i]||Zu,p.__i=u,E=ro(e,p,c,i,a,s,l,d,m,h),_=p.__e,p.ref&&c.ref!=p.ref&&(c.ref&&wr(c.ref,null,p),h.push(p.ref,p.__c||_,p)),F==null&&_!=null&&(F=_),(g=!!(4&p.__u))||c.__k===p.__k?(d=no(p,d,e,g),g&&c.__e&&(c.__e=null)):typeof p.type=="function"&&E!==void 0?d=E:_&&(d=_.nextSibling),p.__u&=-7);return n.__e=F,d}function Ca(e,t,n,o,i){var a,s,l,d,m,h=n.length,u=h,c=0;for(e.__k=new Array(i),a=0;a<i;a++)(s=t[a])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[a]=Ar(null,s,null,null,null):Gn(s)?s=e.__k[a]=Ar(Xt,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[a]=Ar(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[a]=s,d=a+c,s.__=e,s.__b=e.__b+1,l=null,(m=s.__i=Ra(s,n,d,u))!=-1&&(u--,(l=n[m])&&(l.__u|=2)),l==null||l.__v==null?(m==-1&&(i>h?c--:i<h&&c++),typeof s.type!="function"&&(s.__u|=4)):m!=d&&(m==d-1?c--:m==d+1?c++:(m>d?c--:c++,s.__u|=4))):e.__k[a]=null;if(u)for(a=0;a<h;a++)(l=n[a])!=null&&(2&l.__u)==0&&(l.__e==o&&(o=Ht(l)),io(l,l));return o}function no(e,t,n,o){var i,a;if(typeof e.type=="function"){for(i=e.__k,a=0;i&&a<i.length;a++)i[a]&&(i[a].__=e,t=no(i[a],t,n,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Ht(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Ra(e,t,n,o){var i,a,s,l=e.key,d=e.type,m=t[n],h=m!=null&&(2&m.__u)==0;if(m===null&&l==null||h&&l==m.key&&d==m.type)return n;if(o>(h?1:0)){for(i=n-1,a=n+1;i>=0||a<t.length;)if((m=t[s=i>=0?i--:a++])!=null&&(2&m.__u)==0&&l==m.key&&d==m.type)return s}return-1}function ju(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||ya.test(t)?n:n+"px"}function Bn(e,t,n,o,i){var a,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||ju(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||ju(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(Ju,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?o?n[fn]=o[fn]:(n[fn]=Sr,e.addEventListener(t,a?Rr:Cr,a)):e.removeEventListener(t,a?Rr:Cr,a);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Vu(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[kn]==null)t[kn]=Sr++;else if(t[kn]<n[fn])return;return n(ce.event?ce.event(t):t)}}}function ro(e,t,n,o,i,a,s,l,d,m){var h,u,c,p,_,F,E,g,A,P,C,B,k,S,v,R,y=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(d=!!(32&n.__u),a=[l=t.__e=n.__e]),(h=ce.__b)&&h(t);e:if(typeof y=="function"){u=s.length;try{if(A=t.props,P=y.prototype&&y.prototype.render,C=(h=y.contextType)&&o[h.__c],B=h?C?C.props.value:h.__:o,n.__c?g=(c=t.__c=n.__c).__=c.__E:(P?t.__c=c=new y(A,B):(t.__c=c=new In(A,B),c.constructor=y,c.render=wa),C&&C.sub(c),c.state||(c.state={}),c.__n=o,p=c.__d=!0,c.__h=[],c._sb=[]),P&&c.__s==null&&(c.__s=c.state),P&&y.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=nt({},c.__s)),nt(c.__s,y.getDerivedStateFromProps(A,c.__s))),_=c.props,F=c.state,c.__v=t,p)P&&y.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),P&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(P&&y.getDerivedStateFromProps==null&&A!==_&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(A,B),t.__v==n.__v||!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(A,c.__s,B)===!1){t.__v!=n.__v&&(c.props=A,c.state=c.__s,c.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(L){L&&(L.__=t)}),Pn.push.apply(c.__h,c._sb),c._sb=[],c.__h.length&&s.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(A,c.__s,B),P&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(_,F,E)})}if(c.context=B,c.props=A,c.__P=e,c.__e=!1,k=ce.__r,S=0,P)c.state=c.__s,c.__d=!1,k&&k(t),h=c.render(c.props,c.state,c.context),Pn.push.apply(c.__h,c._sb),c._sb=[];else do c.__d=!1,k&&k(t),h=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++S<25);c.state=c.__s,c.getChildContext!=null&&(o=nt(nt({},o),c.getChildContext())),P&&!p&&c.getSnapshotBeforeUpdate!=null&&(E=c.getSnapshotBeforeUpdate(_,F)),v=h!=null&&h.type===Xt&&h.key==null?oo(h.props.children):h,l=to(e,Gn(v)?v:[v],t,n,o,i,a,s,l,d,m),c.base=t.__e,t.__u&=-161,c.__h.length&&s.push(c),g&&(c.__E=c.__=null)}catch(L){if(s.length=u,t.__v=null,d||a!=null){if(L.then){for(t.__u|=d?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;a!=null&&(a[a.indexOf(l)]=null),t.__e=l}else if(a!=null)for(R=a.length;R--;)Tr(a[R])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),L.then||uo(t),ce.__e(L,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=Ta(n.__e,t,n,o,i,a,s,d,m);return(h=ce.diffed)&&h(t),128&t.__u?void 0:l}function uo(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(uo))}function Sa(e,t,n){for(var o=0;o<n.length;o++)wr(n[o],n[++o],n[++o]);ce.__c&&ce.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(a){a.call(i)})}catch(a){ce.__e(a,i.__v)}})}function oo(e){return typeof e!="object"||e==null||e.__b>0?e:Gn(e)?e.map(oo):e.constructor!==void 0?null:nt({},e)}function Ta(e,t,n,o,i,a,s,l,d){var m,h,u,c,p,_,F,E=n.props||Zu,g=t.props,A=t.type;if(A=="svg"?i="http://www.w3.org/2000/svg":A=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),a!=null){for(m=0;m<a.length;m++)if((p=a[m])&&"setAttribute"in p==!!A&&(A?p.localName==A:p.nodeType==3)){e=p,a[m]=null;break}}if(e==null){if(A==null)return document.createTextNode(g);e=document.createElementNS(i,A,g.is&&g),l&&(ce.__m&&ce.__m(t,a),l=!1),a=null}if(A==null)E===g||l&&e.data==g||(e.data=g);else{if(a=A=="textarea"&&g.defaultValue!=null?null:a&&$u.call(e.childNodes),!l&&a!=null)for(E={},m=0;m<e.attributes.length;m++)E[(p=e.attributes[m]).name]=p.value;for(m in E)p=E[m],m=="dangerouslySetInnerHTML"?u=p:m=="children"||m in g||m=="value"&&"defaultValue"in g||m=="checked"&&"defaultChecked"in g||Bn(e,m,null,p,i);for(m in g)p=g[m],m=="children"?c=p:m=="dangerouslySetInnerHTML"?h=p:m=="value"?_=p:m=="checked"?F=p:l&&typeof p!="function"||E[m]===p||Bn(e,m,p,E[m],i);if(h)l||u&&(h.__html==u.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(u&&(e.innerHTML=""),to(t.type=="template"?e.content:e,Gn(c)?c:[c],t,n,o,A=="foreignObject"?"http://www.w3.org/1999/xhtml":i,a,s,a?a[0]:n.__k&&Ht(n,0),l,d),a!=null)for(m=a.length;m--;)Tr(a[m]);l&&A!="textarea"||(m="value",A=="progress"&&_==null?e.removeAttribute("value"):_!=null&&(_!==e[m]||A=="progress"&&!_||A=="option"&&_!=E[m])&&Bn(e,m,_,E[m],i),m="checked",F!=null&&F!=e[m]&&Bn(e,m,F,E[m],i))}return e}function wr(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(i){ce.__e(i,n)}}function io(e,t,n){var o,i;if(ce.unmount&&ce.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||wr(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(a){ce.__e(a,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(i=0;i<o.length;i++)o[i]&&io(o[i],t,n||typeof e.type!="function");n||Tr(e.__e),e.__c=e.__=e.__e=void 0}function wa(e,t,n){return this.constructor(e,n)}$u=Pn.slice,ce={__e:function(e,t,n,o){for(var i,a,s;t=t.__;)if((i=t.__c)&&!i.__)try{if((a=i.constructor)&&a.getDerivedStateFromError!=null&&(i.setState(a.getDerivedStateFromError(e)),s=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,o||{}),s=i.__d),s)return i.__E=i}catch(l){e=l}throw e}},qu=0,xa=function(e){return e!=null&&e.constructor===void 0},In.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=nt({},this.state),typeof e=="function"&&(e=e(nt({},n),this.props)),e&&nt(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Yu(this))},In.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Yu(this))},In.prototype.render=Xt,dt=[],Ku=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Qu=function(e,t){return e.__v.__b-t.__v.__b},Nn.__r=0,yr=Math.random().toString(8),kn="__d"+yr,fn="__a"+yr,Ju=/(PointerCapture)$|Capture$/i,Sr=0,Cr=Vu(!1),Rr=Vu(!0),Ea=0;function mt(e){let t=ka(Ba(e,"index"),!0);return t.length===0?"/":t}function ao(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Lr(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Un(e,t){let n=t??Lr(),o=e.startsWith("/")?e:"/"+e;return n+o}function Ma(e,t){return e===t||e.endsWith("/"+t)}function Ba(e,t){return Ma(e,t)&&(e=e.slice(0,-t.length)),e}function ka(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function so(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function lo(e,t=[.5,.5,.5]){let n=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(n)return[Number(n[1])/255,Number(n[2])/255,Number(n[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let i=o[1]??"";return i.length===3&&(i=i.replace(/./g,"$&$&")),[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}return t}function On(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function Et(e,t,n,o,i){e[t]=n[0]+(o[0]-n[0])*i,e[t+1]=n[1]+(o[1]-n[1])*i,e[t+2]=n[2]+(o[2]-n[2])*i}function Mr(e){let t=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function X(e,t,n){return Math.min(n,Math.max(t,e))}function pe(e,t,n){return e+(t-e)*n}function Ae(e,t,n){let o=X((n-e)/(t-e),0,1);return o*o*(3-2*o)}function Br(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Ia(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Do=8;function Pa(e,t,n,o=Do){let i=t,a=n,s=-1,l=-1;for(let d=0;d<n;d++){let m=d*t*4;for(let h=0;h<t;h++)e[m+h*4+3]<=o||(h<i&&(i=h),h>s&&(s=h),d<a&&(a=d),l=d)}return s<0?null:{x:i,y:a,width:s-i+1,height:l-a+1}}var Na=4096*4096;function _o(e,t,n=1){let o=X(2*e*Math.max(t,1),32,256),i=Math.pow(2,Math.ceil(Math.log2(o)));for(;i>32&&n*i*i>Na;)i/=2;return i}function Ga(e){let t=e.naturalWidth||e.width,n=e.naturalHeight||e.height;return t>0&&n>0?[t,n]:null}function co(e,t,n){let o=document.createElement("canvas");o.width=e,o.height=t;let i=o.getContext("2d",n);return i?(i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",[o,i]):null}var Ua={disc:.9,diamond:1},Oa=.98;function Wa(e,t,n,o,i=Do){let a=Pa(e,t,n,i);if(!a)return null;let s=a.x+a.width/2,l=a.y+a.height/2,d=0,m=0;for(let h=a.y;h<a.y+a.height;h++){let u=h*t*4,c=Math.abs(h+.5-l)+.5;for(let p=a.x;p<a.x+a.width;p++){if(e[u+p*4+3]<=i)continue;m++;let _=Math.abs(p+.5-s)+.5,F=o==="diamond"?_+c:Math.hypot(_,c);F>d&&(d=F)}}return{bounds:a,cover:m/(a.width*a.height),reach:d}}function Ha(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*Ua[e.shape]}var Wn=128;function Fo(e,t,n){let o=Ga(e),i=o?o[0]/o[1]:1,a=i>=1?Wn:Math.max(1,Math.round(Wn*i)),s=i>=1?Math.max(1,Math.round(Wn/i)):Wn,l={x:0,y:0,width:a,height:s},d=co(a,s,{willReadFrequently:!0}),m=co(t,t);if(!d||!m)return null;try{d[1].drawImage(e,0,0,a,s)}catch{return null}let h=null;try{h=Wa(d[1].getImageData(0,0,a,s).data,a,s,n.shape)}catch{}let u,c,p;if(h&&h.cover<Oa&&h.reach>0)u=t/2*Ha(n)/h.reach,c=h.bounds.x+h.bounds.width/2,p=h.bounds.y+h.bounds.height/2;else{let _=Ia(h?h.bounds:l);u=t/_.width,c=_.x+_.width/2,p=_.y+_.height/2}try{m[1].drawImage(e,t/2-c*u,t/2-p*u,a*u,s*u)}catch{return null}return m[0]}var Xa={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function fo(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let n=Xa[t[2].toLowerCase()],o=n===void 0?Number.NaN:parseFloat(t[1])*n;return o>0&&Number.isFinite(o)?o:null}var mo=512;function ho(e){return String(Math.round(e*1e3)/1e3)}function za(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,c=>" ".repeat(c.length)),n=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!n)return null;let o=n.index,i=o+n[0].length,a=e.slice(o,i),s=new Map;for(let c of a.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(c[1].toLowerCase(),c[2]??c[3]??"");let l=fo(s.get("width")),d=fo(s.get("height"));if(l!==null&&d!==null)return e;let m=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),h=m.length===4&&m.every(Number.isFinite)&&m[2]>0&&m[3]>0?m[2]/m[3]:null;h!==null?l!==null?d=l/h:d!==null?l=d*h:(l=h>=1?mo:mo*h,d=l/h):(l=l??300,d=d??150);let u=a.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${ho(l)}" height="${ho(d)}"`);return e.slice(0,o)+u+e.slice(i)}function Ya(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function ja(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let n=await t.blob();if(Ya(e,n.type)){let o=za(await n.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(n)}function po(e,t){return new Promise(n=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>n(o),o.onerror=()=>n(null),o.src=e})}var vo=new Map;function go(e){let t=vo.get(e);return t||(t=ja(e).then(n=>po(n,!1),()=>po(e,!0)).then(n=>(n||console.warn("[Graph] Could not load the image for a node:",e),n)),vo.set(e,t)),t}function Va(e,t,n){let o=e.map((h,u)=>u).sort((h,u)=>(t[u]??0)-(t[h]??0)),i=new Array(e.length).fill(0),a=new Array(e.length).fill(0),s=0,l=0,d=0,m=0;for(let h of o){let u=e[h]??0,c=t[h]??0;s>0&&s+u>n&&(l+=d,s=0,d=0),i[h]=s,a[h]=l,s+=u,d=Math.max(d,c),m=Math.max(m,s)}return{x:i,y:a,width:m,height:l+d}}var $a=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function qa(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,n=>n.segment)}return Array.from(e)}function bo(e,t,n){let o=[],i=[],a=0;for(let s of e){let l=i.length>0&&s.spaced?n+s.width:s.width;i.length>0&&a+l>t?(o.push(i),i=[s],a=s.width):(i.push(s),a+=l)}return i.length>0&&o.push(i),o}function Ka(e,t,n){if(!(t>0)||n(e)<=t)return[e];let o=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let l=[];if(n(s)<=t)l.push(s);else for(let d of s.match($a)??[s])n(d)<=t?l.push(d):l.push(...qa(d));l.forEach((d,m)=>o.push({text:d,width:n(d),spaced:m===0}))}if(o.length===0)return[e];let i=n(" "),a=bo(o,t,i);if(a.length>1){let s=0,l=0;for(let h of o)s+=h.width,l=Math.max(l,h.width);let d=Math.max(l,s/a.length),m=t;for(let h=0;h<20&&m-d>.25;h++){let u=(d+m)/2,c=bo(o,u,i);c.length<=a.length?(a=c,m=u):d=u}}return a.map(s=>s.map((l,d)=>d>0&&l.spaced?" "+l.text:l.text).join(""))}var Hn=4;function xo(e,t,n,o,i,a=2,s=0){let l=document.createElement("canvas"),d=l.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let m=Math.min(4,Math.max(1,a)*Math.max(o,1)),h=null;for(;;){let u=t*m;d.font=`${u}px ${n}`;let c=d.measureText("Mg"),p=c.fontBoundingBoxAscent||u*.8,_=c.fontBoundingBoxDescent||u*.25,F=Math.ceil(p+_),E=Math.min(F,Math.ceil(u*1.2)),g=S=>d.measureText(S).width;h??(h=e.map(S=>Ka(S,s*m,g)));let A=h.map(S=>S.map(v=>Math.ceil(g(v)))),P=A.map(S=>Math.max(0,...S)),C=h.map(S=>F+(S.length-1)*E),B=Va(P.map(S=>S+2*Hn),C.map(S=>S+2*Hn),i);if((B.width>i||B.height>i)&&m>.25){m*=.75;continue}l.width=X(B.width,1,i),l.height=X(B.height,1,i),d.font=`${u}px ${n}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let k=h.map((S,v)=>{let R=(B.x[v]??0)+Hn,y=(B.y[v]??0)+Hn,L=P[v]??0,z=C[v]??0;return S.forEach((x,T)=>{let j=Math.round((L-(A[v]?.[T]??L))/2);d.fillText(x,R+j,y+T*E+p)}),{u0:R/l.width,v0:y/l.height,u1:(R+L)/l.width,v1:(y+z)/l.height,w:L/m,h:z/m}});return{canvas:l,rects:k}}}var Xn={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:20,hoverLinkSlack:14,hoverShift:1,hoverFade:250},Eo={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function kr(e){return(Math.pow(.01,1-X(e,0,1))-.01)/(1-.01)}function yo(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Ao(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Co(e,t){return X(Math.log2(e)+1-t,0,1)}function To(e){let{data:t,externalLinks:n,slug:o,depth:i,removeTags:a,nodeSize:s}=e,l=e.hideTags===!0,d=e.showTags&&!l,m=v=>l&&v!==o&&v.startsWith("tags/"),h=[],u=new Set,c=new Set,p=new Set([...t.keys()].filter(v=>!m(v)));function _(v,R){let y=v+`\n`+R;v===R||u.has(y)||(u.add(y),h.push({source:v,target:R}))}t.forEach((v,R)=>{if(p.has(R)){for(let y of v.links??[]){let L=mt(y);p.has(L)&&_(R,L)}if(d)for(let y of v.tags??[]){if(a.includes(y))continue;let L=mt("tags/"+y);c.add(L),_(R,L)}}});let F=new Map;for(let v in n){let R=mt(v);if(p.has(R))for(let y of n[v]??[])!y||typeof y.url!="string"||(F.has(y.url)||F.set(y.url,y.text||y.url),_(R,y.url))}let E=new Map;for(let v of h)E.set(v.source,(E.get(v.source)??0)+1),E.set(v.target,(E.get(v.target)??0)+1);let g=new Set;if(i>=0){let v=[o],R=new Set([o]);for(let y=0;y<=i&&v.length>0;y++){let L=[];for(let z of v){g.add(z);for(let x of h)x.source===z&&!R.has(x.target)&&(R.add(x.target),L.push(x.target)),x.target===z&&!R.has(x.source)&&(R.add(x.source),L.push(x.source))}v=L}}else p.forEach(v=>g.add(v)),c.forEach(v=>g.add(v)),F.forEach((v,R)=>g.add(R));let A=e.linkImages??{},P=e.imageSize??1,C=v=>{let R=Object.prototype.hasOwnProperty.call(A,v)?A[v]:void 0;return typeof R=="string"&&R!==""?R:void 0},B=[],k=new Map;g.forEach(v=>{let R=F.has(v),y=!R&&v.startsWith("tags/"),L=R?F.get(v)??v:y?"#"+v.substring(5):t.get(v)?.title||v,z=C(v),x=Ao(E.get(v)??0,s),T={id:v,text:L,external:R,tag:y,radius:z?x*P:x};z&&(T.image=z),B.push(T),k.set(v,T)});let S=[];for(let v of h){let R=k.get(v.source),y=k.get(v.target);R&&y&&S.push({source:R,target:y})}return{nodes:B,links:S,linkKeys:u}}function wo(e,t,n,o){return e*(1-t*Math.max(n,o))}function Qa(e,t){if(t.size===0)return[e];let n=[],o=[];for(let i of e)(t.has(i.id)?n:o).push(i);return[n,o].filter(i=>i.length>0)}function Ro(e,t,n){let o=e.map(a=>t.size===0||t.has(a.source.id)===t.has(a.target.id)),i=new Map;return e.forEach((a,s)=>{o[s]&&(i.set(a.source.id,(i.get(a.source.id)??0)+1),i.set(a.target.id,(i.get(a.target.id)??0)+1))}),e.map((a,s)=>o[s]?n/Math.min(i.get(a.source.id)??1,i.get(a.target.id)??1):0)}function So(e){let t=[],n=null,o=Math.random,i=[];function a(){i=(n??[t]).map(l=>{let d=e();return d.initialize?.(l,o),d})}let s=(l=>{for(let d of i)d(l)});return s.initialize=(l,d)=>{t=l,d&&(o=d),a()},s.setGroups=l=>{n=l,a()},s}function Ja(e){let t=[],n=new Set,o=null,i=(a=>{let s=e*a;for(let l of t){let d=o!==null&&n.has(l.id)?o:null;l.vx=(l.vx??0)+((d?d[0]:0)-(l.x??0))*s,l.vy=(l.vy??0)+((d?d[1]:0)-(l.y??0))*s}});return i.initialize=a=>{t=a},i.setFocus=(a,s)=>{n=a,o=a.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},i}function Ir(e,t,n){return e>t?n>0?1-Ae(t,t+n,e):0:1}function Za(){let e=[],t=new Set,n=1,o=1,i=(a=>{if(!(n===1&&o===1))for(let s of e){let l=t.has(s.id)?n:o;s.vx=(s.vx??0)*l,s.vy=(s.vy??0)*l}});return i.initialize=a=>{e=a},i.setFactors=(a,s,l)=>{t=a,n=X(s,0,1),o=X(l,0,1)},i}function Lo(e,t,n,o){let i=[],a=(s=>{if(t())for(let l of i){let[d,m]=n(l);d!==0&&(l.vx=(l.vx??0)+d*e),m!==0&&(l.vy=(l.vy??0)+m*e)}});return a.initialize=s=>{i=s},a.outside=(s=0)=>{if(!t())return!1;for(let l of i){let[d,m]=n(l);if(o(d,m,s))return!0}return!1},a}function es(e=.25){let t=new Set,n=null,o=[0,0],a=Lo(e,()=>n!==null,s=>{if(o[0]=0,o[1]=0,!n||s.fx!=null||!t.has(s.id))return o;let l=s.x??0,d=s.y??0;return o[0]=X(l,n[0],n[2])-l,o[1]=X(d,n[1],n[3])-d,o},(s,l,d)=>Math.abs(s)>d||Math.abs(l)>d);return a.setBounds=(s,l)=>{t=s,n=s.size>0&&l&&l.every(Number.isFinite)&&l[0]<=l[2]&&l[1]<=l[3]?l:null},a}function Mo(e,t){let{inner:n,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(n+t.shown+o))return[];let i=Math.max(n,0),a=Math.max(t.shown,i),s=c=>Math.max(1,Math.floor(t.fits(c))||0);if(s(a)>=e){let c=i,p=a;if(s(c)>=e)return[{radius:c,count:e}];for(let _=0;_<30;_++){let F=(c+p)/2;s(F)>=e?p=F:c=F}return[{radius:p,count:e}]}let l=c=>{let p=t.next?t.next(c):NaN;return Math.max(c+o,Number.isFinite(p)?p:0)},d=[a];for(;;){let c=d[d.length-1];if(l(i)>c)break;let p=i,_=c;for(let F=0;F<30;F++){let E=(p+_)/2;l(E)<=c?p=E:_=E}d.push(p)}let m=[],h=e;for(let c=d.length-1;c>=0&&h>0;c--){let p=Math.min(h,s(d[c]));m.push({radius:d[c],count:p}),h-=p}let u=Math.max(a+o,t.hidden||0);for(;h>0;){let c=Math.min(h,Math.max(1,Math.floor(2*Math.PI*u/o)));m.push({radius:u,count:c}),h-=c,u+=o}return m}function Bo(e,t,n){let o=new Map,i=t.length;if(i===0)return o;let a=e.x??0,s=e.y??0,l=t.map(_=>({id:_.id,theta:Math.atan2((_.y??0)-s,(_.x??0)-a)})).sort((_,F)=>_.theta-F.theta),d=n.filter(_=>_>0),m=d.reduce((_,F)=>_+F,0),h=[];d.forEach((_,F)=>{for(let E=0;E<_;E++)h.push({at:(E+(F+.5)/d.length)/_,ring:F})});for(let _=m;_<i;_++)h.push({at:(_-m+.5)/Math.max(i-m,1),ring:d.length-1});h.sort((_,F)=>_.at-F.at);let u=0,c=0;l.forEach((_,F)=>{let E=2*Math.PI*h[F].at;u+=Math.cos(_.theta-E),c+=Math.sin(_.theta-E)});let p=Math.hypot(u,c)>1e-9?Math.atan2(c,u):0;return l.forEach((_,F)=>{o.set(_.id,{angle:p+2*Math.PI*h[F].at,ring:Math.max(h[F].ring,0)})}),o}function ts(e=.1){let t=null,n=null,o=[],i=[0,0],s=Lo(e,()=>t!==null&&n!==null,l=>{i[0]=0,i[1]=0;let d=t&&n&&l.fx==null?n.get(l.id):void 0;if(!d||!t)return i;let m=o[d.ring]??o[0]??0;return i[0]=(t.x??0)+Math.cos(d.angle)*m-(l.x??0),i[1]=(t.y??0)+Math.sin(d.angle)*m-(l.y??0),i},(l,d,m)=>Math.hypot(l,d)>m);return s.setRing=(l,d,m)=>{let h=l&&d&&d.size>0&&m.length>0&&m.every(u=>Number.isFinite(u)&&u>=0);t=h?l:null,n=h?d:null,o=h?m:[]},s}function ko(e,t,n){let o=Ro(t.links,new Set,n.linkStrength),i=e.forceLink(t.links).distance(n.linkDistance).strength((F,E)=>o[E]),a=So(()=>e.forceManyBody().strength(n.chargeStrength).distanceMin(30)),s=Ja(n.centreStrength),l=new Set,d=So(()=>e.forceCollide(F=>Math.max(60,F.radius)).strength(.5)),m=Za(),h=ts(),u=es(),c=null,p=new Set,_=e.forceSimulation(t.nodes).force("charge",a).force("centre",s).force("link",i).force("collide",d).force("settle",m).force("ring",h).force("bounds",u);return _.isolate=(F,E=!0)=>{l=F,s.setFocus(l,null),m.setFactors(l,1,1),u.setBounds(l,c);let g=E?F:new Set;if(g.size===p.size&&[...g].every(P=>p.has(P)))return;p=g;let A=Qa(t.nodes,p);a.setGroups(A),d.setGroups(A),o=Ro(t.links,p,n.linkStrength),i.strength((P,C)=>o[C])},_.focusCentre=F=>{s.setFocus(l,F)},_.settle=(F,E)=>{m.setFactors(l,F,E)},_.focusBounds=F=>{c=F,u.setBounds(l,c)},_.focusOutOfBounds=(F=0)=>u.outside(F),_.focusRing=(F,E,g)=>{h.setRing(F,E,g)},_.focusOffRing=(F=0)=>h.outside(F),_}function zt(e){return Math.min(e.margin,e.width/2,e.height/2)}function Io(e,t,n){let o=zt(e);return[X(t,o,e.width-o),X(n,o,e.height-o)]}function Po(e,t,n){let o=zt(e),i=1/0;return t>1e-9?i=Math.min(i,(e.width-o-e.cx)/t):t<-1e-9&&(i=Math.min(i,(e.cx-o)/-t)),n>1e-9?i=Math.min(i,(e.height-o-e.cy)/n):n<-1e-9&&(i=Math.min(i,(e.cy-o)/-n)),Math.max(i,1e-6)}function No(e,t){return Math.max(e==="focus"?.05:1,t)}function Go(e){return No(e.mode,e.magnification)}var Pr={m:1,a:0};function Uo(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Pr.m=No(e.mode,t.magnification),Pr.a=Math.min(1,t.amount),Pr)}function dn(e,t){return e*t/((e-1)*t+1)}function Nr(e,t,n){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(n/t))}function Yt(e,t,n,o={x:0,y:0,scale:1}){let i=Go(e),a=Uo(e),s=t-e.cx,l=n-e.cy,d=Math.hypot(s,l);if(d<1e-9){let _=F=>F<1?1/F:F;return o.x=e.cx,o.y=e.cy,o.scale=a?pe(_(i),_(a.m),a.a):_(i),o}let m=s/d,h=l/d,u=Po(e,m,h),c=d/u,p;if(e.mode==="focus"){if(c=Math.min(c,1),p=dn(i,c),o.scale=Nr(i,c,p),a){let _=dn(a.m,c);p=pe(p,_,a.a),o.scale=pe(o.scale,Nr(a.m,c,_),a.a)}}else p=dn(i,c),o.scale=Nr(i,c,p);return o.x=e.cx+m*p*u,o.y=e.cy+h*p*u,o}function zn(e,t,n){let o=Go(e),i=t-e.cx,a=n-e.cy,s=Math.hypot(i,a);if(s<1e-9)return[e.cx,e.cy];let l=i/s,d=a/s,m=Po(e,l,d),h,u=Uo(e);if(u){let c=Math.min(s/m,1),p=0,_=1;for(let F=0;F<40;F++){let E=(p+_)/2;pe(dn(o,E),dn(u.m,E),u.a)<c?p=E:_=E}h=(p+_)/2}else if(e.mode==="focus"){let c=Math.min(s/m,1);h=c/(o-(o-1)*c)}else{let c=o>1?o/(o-1)*.999999999:1/0,p=Math.min(s/m,c);h=p/(o-(o-1)*p)}return[e.cx+l*h*m,e.cy+d*h*m]}function mn(e,t){return!(e>1+1e-9)||!(t>0)?1:X((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Oo(e,t){let n=zt(e),o=X(t,0,1);return[e.cx-o*Math.max(e.cx-n,0),e.cy-o*Math.max(e.cy-n,0),e.cx+o*Math.max(e.width-n-e.cx,0),e.cy+o*Math.max(e.height-n-e.cy,0)]}function Gr(e){return 2/3*e}function Wo(e,t){return t>0?Ae(Gr(t),t,e):1}function Yn(e,t,n,o,i,a){let s=Math.max(n-e,0,e-i),l=Math.max(o-t,0,t-a);return Math.hypot(s,l)}function Ur(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var ns=.7;function Ho(e,t){return t>0?1-Ae(ns*t,t,e):1}function Xo(e){return Math.min(16,.25*e)}function Or(e,t,n){if(e*t>=0||!(n>0))return e;let o=X(t/n,-1,1);return e*(1-o*o)}var jt=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var zo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${jt}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Yo=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,jo=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Vo(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${$o}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var rt=2048,$o=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${rt}, i / ${rt}), 0);\n}`,qo=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${jt}\n${$o}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Ko=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Qo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${jt}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Jo=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Zo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${jt}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,ei=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,ti=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${jt}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,ni=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,ri=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${jt}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,ui=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var ht=class{constructor(t,n=64){Mn(this,"stride",t);Mn(this,"data");Mn(this,"count",0);this.data=new Float32Array(t*n)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let n=new Float32Array(this.data.length*2);n.set(this.data),this.data=n}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},hn=13,Hr=4,Xr=8,zr=9,Yr=14,jr=9,li=0,Vr=1,Le=.001,rs=.8,us=5,os=10,is=.15,as=[0,0,0,.25];function ss(e){return Mr(e.light)>Mr(e.dark)?[...e.light,1]:as}var $r=24;function ci(e,t,n=0){if(e.count===0)return null;let o=e.data,i=1/0,a=1/0,s=-1/0,l=-1/0;for(let d=0;d<e.count*hn;d+=hn){let m=Math.max(o[d+5],o[d+6],n)+t;i=Math.min(i,Math.min(o[d+1],o[d+3])-m),s=Math.max(s,Math.max(o[d+1],o[d+3])+m),a=Math.min(a,Math.min(o[d+2],o[d+4])-m),l=Math.max(l,Math.max(o[d+2],o[d+4])+m)}return[i,a,s,l]}var ls=0,oi=1,ii=2,cs=3;function Wr(){return{glow:0,field:new ht(hn),cells:new ht(Hr),lines:new ht(Xr),arrows:new ht(zr),nodes:new ht(Yr)}}function qr(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Wr(),Wr(),Wr()],labels:new ht(jr)}}function $t(e){return Math.sqrt(Math.min(e,2))}var fs={hideScale:0,labelRadius:0};function ds(e){let n=e*e-1;return Math.max(0,1+(1.70158+1)*n*n*n+1.70158*n*n)}function fi(e,t,n,o=fs){let i=$t(t.k);for(let a of e){let s=a.screen;Yt(n,(a.sim.x??0)*t.k+t.x,(a.sim.y??0)*t.k+t.y,s),s.visibility=Wo(s.scale,o.hideScale),s.scale*=i,s.labelRange=Ho(Math.hypot(s.x-n.cx,s.y-n.cy),o.labelRadius);let l=a.reveal??1;l<1&&(s.visibility*=Ae(0,1,l),a.revealPop&&(s.scale*=ds(l)))}}function Kr(e){return e<=1?e:Math.sqrt(e)}function di(e,t,n,o,i=new Map){if(i.clear(),!(o>0))return i;for(let a of e){if(a.screen.visibility<=Le)continue;let s=Math.hypot(a.screen.x-t,a.screen.y-n)-pt(a);s>=o||i.set(a.sim.id,1-Ae(0,o,s))}return i}function Qr(e,t,n){let o=new Set;for(let i of t)i.active=n!==null&&(i.source.sim.id===n||i.target.sim.id===n),i.active&&(o.add(i.source.sim.id),o.add(i.target.sim.id));n!==null&&o.add(n);for(let i of e)i.active=o.has(i.sim.id);return o}function mi(e,t,n){let o=!1,i=a=>{let s=a.active?1:0,l=yt(a.highlight??0,s,n);a.highlight=l,l!==s&&(o=!0)};for(let a of e)i(a);for(let a of t)i(a);return o}function yt(e,t,n){return n<1?e<t?Math.min(t,e+n):Math.max(t,e-n):t}function Vt(e){return e.highlight===void 0?e.active?1:0:Ae(0,1,e.highlight)}function ms(e,t){let n=1-X(t,0,1);return e?[0,n,1]:[n<1-Le?1:0,n,0]}function pt(e){return e.sim.radius*e.screen.scale}function Jr(e,t,n){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,n-e.screen.y)<pt(e)+4}function hi(e,t,n,o=()=>!0){let i=null,a=1/0;for(let s of e){if(!o(s)||!Jr(s,t,n))continue;let l=Math.hypot(t-s.screen.x,n-s.screen.y);l<a&&(i=s,a=l)}return i}function Zr(e,t,n,o=null){return o&&Jr(o,t,n)?o:hi(e,t,n)}function hs(e,t,n,o,i,a){let s=i-n,l=a-o,d=s*s+l*l,m=d>0?X(((e-n)*s+(t-o)*l)/d,0,1):0;return Math.hypot(e-(n+m*s),t-(o+m*l))}function ps(e,t,n){let o=1/0;for(let i of e){if(!i.active)continue;let a=i.source.screen,s=i.target.screen;a.visibility<.5&&s.visibility<.5||(o=Math.min(o,hs(t,n,a.x,a.y,s.x,s.y)))}return o}function pi(e,t,n,o,i,a){return!i||!(a>0)||Jr(i,n,o)||!(ps(t,n,o)<=a)?Zr(e,n,o,i):hi(e,n,o,s=>s.active&&s!==i)??i}function vi(e,t=qr()){let{nodes:n,links:o,hoveredId:i,options:a,palette:s}=e,l=X(e.hoverAmount??(i!==null?1:0),0,1),d=C=>t.layers[C.active?ii:oi],m=(C,B)=>{let k=ms(C.active,Vt(C));for(let S=0;S<cs;S++){let v=k[S];v>Le&&B(t.layers[S],v)}};t.labelColor=s.dark;let h=e.labelClip;t.labelClip=h&&h.radius>0?[h.x,h.y,h.radius]:[0,0,0];for(let C of t.layers)C.field.reset(),C.cells.reset(),C.lines.reset(),C.arrows.reset(),C.nodes.reset();t.labels.reset();let u=rs*l,c=C=>a.focusOnHover?u*(1-Vt(C)):0,p=On(s.lightgray,s.light,u),_=On(s.gray,s.light,u),F=(C,B,k)=>Et(C,B,p,s.gray,Vt(k)),E=(C,B,k)=>Et(C,B,_,s.gray,Vt(k));if(a.organic){let C=a.organicStyle==="cells"?"cells":"goo";t.membrane={style:C,blend:us*a.organicBlend,edgeWidth:Math.max(a.linkThickness,.5)/2,wall:ss(s)},t.lineHalfWidth=0,t.layers[ls].glow=0,t.layers[oi].glow=a.organicGlow,t.layers[ii].glow=0;let B=C==="cells",k=B?Math.max(0,a.cellSize??os):0,S=On(s.lightgray,s.gray,.3);for(let v of n){let R=v.screen.visibility;if(R<=Le)continue;let y=c(v),L=pt(v)+k;m(v,(z,x)=>{let T=z.field.alloc(),j=z.field.data;if(j[T]=0,j[T+1]=v.screen.x,j[T+2]=v.screen.y,j[T+3]=v.screen.x,j[T+4]=v.screen.y,j[T+5]=L,j[T+6]=L,j[T+10]=R,j[T+11]=R,j[T+12]=x,!B){Et(j,T+7,v.stroke,s.light,y);return}Et(j,T+7,p,S,Vt(v));for(let Fe=0;Fe<3;Fe++){let Xe=pe(v.stroke[Fe],s.light[Fe],y);j[T+7+Fe]=pe(j[T+7+Fe],Xe,is)}let J=z.cells.alloc(),ae=z.cells.data;ae[J]=v.screen.x,ae[J+1]=v.screen.y,ae[J+2]=L*R,ae[J+3]=0})}for(let v of o){if(!v.drawLine)continue;let R=v.source,y=v.target;R.screen.visibility<=Le&&y.screen.visibility<=Le||m(v,({field:L},z)=>{let x=L.alloc(),T=L.data;T[x]=1,T[x+1]=R.screen.x,T[x+2]=R.screen.y,T[x+3]=y.screen.x,T[x+4]=y.screen.y,T[x+5]=pt(R)*.55,T[x+6]=pt(y)*.55,F(T,x+7,v),T[x+10]=R.screen.visibility,T[x+11]=y.screen.visibility,T[x+12]=z})}}else if(t.membrane=null,t.lineHalfWidth=a.linkThickness/2,a.linkThickness>0)for(let C of o){if(!C.drawLine)continue;let B=Math.min(C.source.screen.visibility,C.target.screen.visibility);if(B<=Le)continue;let k=d(C).lines,S=k.alloc(),v=k.data;v[S]=C.source.screen.x,v[S+1]=C.source.screen.y,v[S+2]=C.target.screen.x,v[S+3]=C.target.screen.y,F(v,S+4,C),v[S+7]=B}if(a.arrows){let C=2*Math.sqrt(a.linkThickness);for(let B of o){let k=B.source.screen,S=B.target.screen,v=Math.min(k.visibility,S.visibility);if(v<=Le)continue;let R=S.x-k.x,y=S.y-k.y,L=Math.hypot(R,y),z=pt(B.target)+1;if(!(L>z+4*C))continue;let x=R/L,T=y/L,j=d(B).arrows,J=j.alloc(),ae=j.data;ae[J]=S.x-x*z,ae[J+1]=S.y-T*z,ae[J+2]=x,ae[J+3]=T,ae[J+4]=C,E(ae,J+5,B),ae[J+8]=v}}let g=i===null?void 0:n.find(C=>C.sim.id===i);for(let C of n)C!==g&&ai(d(C).nodes,C,c(C),s.light);g&&ai(d(g).nodes,g,c(g),s.light);let A=X(e.labelOpacity??1,0,1);if(A<=Le&&!n.some(C=>(C.labelPin??0)>Le))return t;let P=e.fadeHiddenLabels===!0;for(let C of n)C!==g&&si(t,C,a,l,A,e.bounds,P);return g&&si(t,g,a,l,A,e.bounds,P),t}function ai(e,t,n,o){let i=t.screen.visibility;if(i<=Le)return;let a=pt(t),s=e.alloc(),l=e.data;l[s]=t.screen.x,l[s+1]=t.screen.y,l[s+2]=a,l[s+3]=t.shape,Et(l,s+4,t.fill,o,n),Et(l,s+7,t.stroke,o,n),l[s+10]=a*t.strokeFactor,l[s+11]=i,l[s+12]=n,l[s+13]=Di(t)?t.imageLayer:-1}function Di(e){return e.imageLayer!=null&&e.imageLayer>=0}function si(e,t,n,o,i,a,s=!1){if(Di(t))return;let l=Vt(t),d=X(t.labelPin??0,0,1)*(1-o*(1-l)),m=Kr(t.screen.scale),h=l<1&&o<1?Co(t.screen.scale,n.textFadeThreshold)*t.screen.visibility*(1-o):0,u=Math.max(t.screen.labelRange*i*pe(h,s?t.screen.visibility:1,l),d*t.screen.visibility);if(u<=Le)return;let c=Math.max(l,d),p=c>0?pe(m,Math.max(m,1),c):m;vs(e,t,p,u,a,d>Le)}function vs(e,t,n,o,i,a=!1){let s=t.label;if(!s||s.w<=0)return;let l=s.w*n,d=s.h*n,m=pt(t),h=t.screen.x-l/2,u=t.screen.y+m+5*n;if(i){let g=i.padding;h=X(h,g,Math.max(g,i.width-g-l)),u+d>i.height-g&&(u=t.screen.y-m-5*n-d),u=Math.max(u,g)}let[c,p,_]=e.labelClip;if(!a&&_>0&&Yn(c,p,h,u,h+l,u+d)>=_)return;let F=e.labels.alloc(),E=e.labels.data;E[F]=h,E[F+1]=u,E[F+2]=l,E[F+3]=d,E[F+4]=s.u0,E[F+5]=s.v0,E[F+6]=s.u1,E[F+7]=s.v1,E[F+8]=a?-o:o}var xi=2,_s=1,Fs=new Uint32Array(4),gs=new Float32Array([1]),_i=5,Fi=["u_size"];function bs(e,t,n){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let i=[];for(let[a,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let l=e.createShader(a);if(!l)throw new Error("could not create a WebGL shader");e.shaderSource(l,s),e.compileShader(l),e.attachShader(o,l),i.push(l)}return e.linkProgram(o),{program:o,shaders:i}}function xs(e,t,n){return t?n.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function Es(e,t){for(let n of t)if(!e.getProgramParameter(n.program,e.LINK_STATUS)&&!e.isContextLost()){let o=n.shaders.map(i=>e.getShaderInfoLog(i)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(n.program),...o].join(`\n`))}for(let n of t){for(let o of n.names)n.u[o]=e.getUniformLocation(n.program,o);for(let o of n.shaders)e.deleteShader(o);n.shaders=[]}}function gi(e,t,n,o){let i=[];function a(k){let S=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,S),e.bufferData(e.ARRAY_BUFFER,new Float32Array(k),e.STATIC_DRAW),i.push(S),S}let s=a([-1,-1,1,-1,-1,1,1,1]),l=a([0,0,1,0,0,1,1,1]),d=a([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),m=[];function h(k,S,v){let{program:R,shaders:y}=bs(e,k,S),L={program:R,vao:e.createVertexArray(),u:{},names:v,shaders:y};return m.push(L),L}function u(k,S){e.bindVertexArray(k),e.bindBuffer(e.ARRAY_BUFFER,S),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function c(k,S,v,R,y,L){let z=h(k,S,[...Fi,...L]);u(z.vao,v);let x=e.createBuffer();i.push(x),e.bindBuffer(e.ARRAY_BUFFER,x);for(let[T,j,J]of y)e.enableVertexAttribArray(T),e.vertexAttribPointer(T,j,e.FLOAT,!1,R*4,J*4),e.vertexAttribDivisor(T,1);return e.bindVertexArray(null),{...z,instances:x}}let p=c(Qo,Jo,s,Xr,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),_=c(Zo,ei,d,zr,[[1,4,0],[2,1,4],[3,4,5]],[]),F=c(ti,ni,s,Yr,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),E=c(ri,ui,l,jr,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),g=e.createTexture();e.bindTexture(e.TEXTURE_2D,g),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let A=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,A),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function P(k,S=e.NEAREST){let v=e.createTexture();return e.bindTexture(e.TEXTURE_2D,v),e.texStorage2D(e.TEXTURE_2D,1,k,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,S),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,S),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),v}function C(){let k=[P(e.R32UI),P(e.R32UI)],S=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,S),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,n);let v=!0,R=k.map(L=>{let z=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,z),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,L,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,S),v&&(v=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),z});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!v){for(let L of R)e.deleteFramebuffer(L);for(let L of k)e.deleteTexture(L);return e.deleteRenderbuffer(S),null}let y=h(qo,Ko,[...Fi,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return u(y.vao,s),e.bindVertexArray(null),{pass:y,ids:k,fbos:R,depth:S,data:[]}}let B=null;if(o&&e.getExtension("EXT_color_buffer_float")){let k=P(e.RGBA16F,e.LINEAR),S=P(e.R16F,e.LINEAR),v=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,v),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,k,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,S,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let R=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),R){let y=c(zo,Yo,s,hn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),L=o==="cells"?C():null,z=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];L&&z.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let x=h(jo,Vo(!!L),z);B={field:y,fbo:v,texture:k,opacity:S,composite:x,cells:L}}else e.deleteFramebuffer(v),e.deleteTexture(k),e.deleteTexture(S)}return{buffers:i,programs:m,unchecked:!0,membrane:B,line:p,arrow:_,node:F,label:E,atlas:g,images:A}}function bi(e,t){for(let i of t.buffers)e.deleteBuffer(i);let n=t.membrane;for(let i of t.programs){e.deleteProgram(i.program),e.deleteVertexArray(i.vao);for(let a of i.shaders)e.deleteShader(a)}n&&(e.deleteFramebuffer(n.fbo),e.deleteTexture(n.texture),e.deleteTexture(n.opacity));let o=n?.cells;if(o){for(let i of o.fbos)e.deleteFramebuffer(i);for(let i of o.ids)e.deleteTexture(i);for(let i of o.data)i&&e.deleteTexture(i.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Ei(e,t,n,o,i){let a=Math.max(1,Math.round(t*o)),s=Math.max(1,Math.round(n*o)),l=Math.min(o,_s),d=Math.max(1,Math.round(t*l)),m=Math.max(1,Math.round(n*l));e.width=a,e.height=s,e.style.width=t+"px",e.style.height=n+"px";let h=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!h)return null;let u=h,c=u.getExtension("KHR_parallel_shader_compile"),p=gi(u,d,m,i),_=null,F=0,E=[],g=[],A=!1;function P(){!p||!_||(u.bindTexture(u.TEXTURE_2D,p.atlas),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,_),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.generateMipmap(u.TEXTURE_2D),C(u.TEXTURE_2D))}function C(x){u.texParameteri(x,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(x,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(x,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(x,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE)}let B=1;function k(){let x=p;if(!x||F===0||E.length===0)return;g.length!==E.length&&(u.deleteTexture(x.images),x.images=u.createTexture(),u.bindTexture(u.TEXTURE_2D_ARRAY,x.images),B=Math.floor(Math.log2(F))+1,u.texStorage3D(u.TEXTURE_2D_ARRAY,B,u.RGBA8,F,F,E.length),C(u.TEXTURE_2D_ARRAY),g=E.map(()=>null)),u.bindTexture(u.TEXTURE_2D_ARRAY,x.images),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let T=!1;E.forEach((j,J)=>{!j||j===g[J]||(u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,J,F,F,1,u.RGBA,u.UNSIGNED_BYTE,j),g[J]=j,T=!0)}),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),T&&u.generateMipmap(u.TEXTURE_2D_ARRAY)}function S(x){x.preventDefault(),p=null}function v(){if(!A)try{p=gi(u,d,m,i),g=[],P(),k(),z.onRestored?.()}catch(x){console.error("[Graph] Could not restore WebGL:",x)}}e.addEventListener("webglcontextlost",S),e.addEventListener("webglcontextrestored",v);function R(x,T){u.bindBuffer(u.ARRAY_BUFFER,x.instances),u.bufferData(u.ARRAY_BUFFER,T.view(),u.DYNAMIC_DRAW)}function y(x){u.useProgram(x.program),u.uniform2f(x.u.u_size??null,t,n)}function L(x,T,j){if(!x.every(Number.isFinite))return[0,0,T,j];let J=T/t,ae=j/n,Fe=Math.max(0,Math.floor(x[0]*J)-1),Xe=Math.min(T,Math.ceil(x[2]*J)+1),ut=Math.max(0,Math.floor(x[1]*ae)-1),ot=Math.min(j,Math.ceil(x[3]*ae)+1);return Xe<=Fe||ot<=ut?null:[Fe,j-ot,Xe-Fe,ot-ut]}let z={get organicSupported(){return!!p?.membrane},maxTextureSize:Math.min(4096,u.getParameter(u.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,u.getParameter(u.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(x){_=x,P()},setImages(x,T){x!==F&&(g=[]),F=x,E=T.slice(),k()},ready(){if(A||!p||u.isContextLost()||!p.unchecked)return!0;if(!xs(u,c,p.programs))return!1;p.unchecked=!1;try{Es(u,p.programs)}catch(x){throw bi(u,p),p=null,x}return!0},render(x){if(A||!p||u.isContextLost()||!z.ready())return;let T=p,j=1/o;u.viewport(0,0,a,s),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND);let J=x.membrane,ae=Math.max(J?.blend??0,.001);function Fe(Y,te,V){let Ce=Math.max(1,Math.ceil(V.count/rt)),Z=Y.data[te];(!Z||Z.rows<Ce)&&(Z&&u.deleteTexture(Z.texture),Z={texture:u.createTexture(),rows:Math.max(Ce,2*(Z?.rows??0))},Y.data[te]=Z,u.bindTexture(u.TEXTURE_2D,Z.texture),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,rt,Z.rows,0,u.RGBA,u.FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST)),u.bindTexture(u.TEXTURE_2D,Z.texture);let ve=Math.floor(V.count/rt),ze=V.count-ve*rt;if(ve>0&&u.texSubImage2D(u.TEXTURE_2D,0,0,0,rt,ve,u.RGBA,u.FLOAT,V.data,0),ze>0){let Me=ve*rt*Hr;u.texSubImage2D(u.TEXTURE_2D,0,0,ve,ze,1,u.RGBA,u.FLOAT,V.data,Me)}return Z.texture}function Xe(Y,te,V){let Ce=Fe(Y,V,te.cells),Z=Y.pass;u.disable(u.BLEND),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),y(Z),u.uniform1i(Z.u.u_cells??null,2),u.uniform1i(Z.u.u_first??null,3),u.uniform1f(Z.u.u_reach??null,$r),u.uniform1f(Z.u.u_depthScale??null,.5/(t+n)**2),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,Ce),u.bindVertexArray(Z.vao);for(let ve of[0,1])u.bindFramebuffer(u.FRAMEBUFFER,Y.fbos[ve]),u.clearBufferuiv(u.COLOR,0,Fs),u.clearBufferfv(u.DEPTH,0,gs),te.cells.count!==0&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,Y.ids[ve===0?1:0]),u.uniform1f(Z.u.u_skipFirst??null,ve),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,te.cells.count));return u.disable(u.DEPTH_TEST),u.enable(u.BLEND),Ce}function ut(Y,te,V){if(!J)return;let Ce=7*ae+2,Z=ci(te.field,Ce,J.edgeWidth),ve=Z&&L(Z,a,s),ze=Z&&L(Z,d,m);if(!ve||!ze)return;u.enable(u.SCISSOR_TEST),u.viewport(0,0,d,m),u.scissor(ze[0],ze[1],ze[2],ze[3]),u.bindFramebuffer(u.FRAMEBUFFER,Y.fbo),u.clear(u.COLOR_BUFFER_BIT);let Me=Y.field;R(Me,te.field),y(Me),u.uniform1f(Me.u.u_pad??null,Ce),u.uniform1f(Me.u.u_blend??null,ae),u.uniform1f(Me.u.u_edge??null,J.edgeWidth),u.blendFunc(u.ONE,u.ONE),u.bindVertexArray(Me.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,te.field.count);let Ge=Y.cells,At=Ge?Xe(Ge,te,V):null;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,a,s),u.scissor(ve[0],ve[1],ve[2],ve[3]),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);let De=Y.composite;u.useProgram(De.program),u.uniform2f(De.u.u_canvas??null,a,s),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,Y.texture),u.uniform1i(De.u.u_field??null,0),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,Y.opacity),u.uniform1i(De.u.u_opacity??null,1),u.uniform1f(De.u.u_blend??null,ae),u.uniform1f(De.u.u_dpr??null,o),u.uniform1f(De.u.u_glow??null,te.glow),Ge&&At&&(u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,At),u.uniform1i(De.u.u_cells??null,2),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,Ge.ids[0]),u.uniform1i(De.u.u_first??null,3),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,Ge.ids[1]),u.uniform1i(De.u.u_second??null,4),u.uniform2f(De.u.u_size??null,t,n),u.uniform1f(De.u.u_wall??null,J.edgeWidth),u.uniform4f(De.u.u_wallTint??null,...J.wall),u.uniform1f(De.u.u_reach??null,$r)),u.bindVertexArray(De.vao),u.drawArrays(u.TRIANGLES,0,3),u.disable(u.SCISSOR_TEST)}function ot(Y,te){if(Y.field.count>0&&T.membrane&&ut(T.membrane,Y,te),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),Y.lines.count>0){let V=T.line;R(V,Y.lines),y(V),u.uniform1f(V.u.u_halfWidth??null,x.lineHalfWidth),u.uniform1f(V.u.u_aa??null,j),u.bindVertexArray(V.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Y.lines.count)}if(Y.arrows.count>0){let V=T.arrow;R(V,Y.arrows),y(V),u.bindVertexArray(V.vao),u.drawArraysInstanced(u.TRIANGLES,0,6,Y.arrows.count)}if(Y.nodes.count>0){let V=T.node;R(V,Y.nodes),y(V),u.uniform1f(V.u.u_aa??null,j),u.activeTexture(u.TEXTURE0+_i),u.bindTexture(u.TEXTURE_2D_ARRAY,T.images),u.uniform1i(V.u.u_images??null,_i),u.bindVertexArray(V.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,Y.nodes.count)}}if(x.layers.forEach(ot),x.labels.count>0&&_){let Y=T.label;R(Y,x.labels),y(Y),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,T.atlas),u.uniform1i(Y.u.u_atlas??null,0);let te=x.labelColor;u.uniform3f(Y.u.u_color??null,te[0],te[1],te[2]);let V=x.labelClip;u.uniform4f(Y.u.u_clip??null,V[0],V[1],V[2],Xo(V[2])),u.bindVertexArray(Y.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,x.labels.count)}u.bindVertexArray(null),u.disable(u.BLEND)},destroy(){A||(A=!0,e.removeEventListener("webglcontextlost",S),e.removeEventListener("webglcontextrestored",v),p&&!u.isContextLost()&&bi(u,p),p=null,u.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return z}var yi="static/graphExternalLinks",Ai="static/graphConfig",Ci="static/graphLinkImages";function Ri(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,n=.01,o=.1,i=1.8,a=1,s=.5,l=.5,d=.12,m=.02,h=1e3/60;function u(g,A){return typeof g=="number"&&isFinite(g)?g:A}function c(g){var A=Array.isArray(g)?g[0]:g,P=Array.isArray(g)?g[1]:g;return A>0&&P>0?[A/2,P/2]:null}function p(){var g=ao(),A=Lr();return A&&g.startsWith(A.replace(/^\\//,""))&&(g=g.slice(A.replace(/^\\//,"").length),g.startsWith("/")&&(g=g.slice(1))),g}function _(g){var A=document.querySelector(\'script[src="\'+g+\'"]\');return A?Promise.resolve():new Promise(function(P,C){var B=document.createElement("script");B.src=g,B.crossOrigin="anonymous",B.onload=P,B.onerror=C,document.head.appendChild(B)})}function F(g,A){g.textContent=A,g.style.display="flex",g.style.alignItems="center",g.style.justifyContent="center",g.style.color="var(--gray)",g.style.fontSize="0.9rem"}_("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){E()}).catch(function(g){console.error("[Graph] Failed to load libraries:",g);for(var A=document.querySelectorAll(".graph-container"),P=0;P<A.length;P++)F(A[P],"Graph could not load. Check your network connection.")});function E(){var g=window.d3;if(!g){console.error("[Graph] Libraries not loaded");return}var A="graph-visited",P="graph-hide-tags",C=!1;try{C=localStorage.getItem(P)==="true"}catch{}function B(w){C=w;try{localStorage.setItem(P,w?"true":"false")}catch{}}function k(){eu(),Ge()&&At()}var S=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function v(w,ee){var N=document.createElement("button");N.type="button",N.className="graph-tags-toggle",N.innerHTML=S,N.setAttribute("aria-pressed",ee?"true":"false"),N.setAttribute("aria-label","Hide tags"),N.title=ee?"Show tags":"Hide tags",N.addEventListener("click",function(){B(!C),k()}),w.appendChild(N)}var R=new Map;function y(w,ee){return R.has(w)||R.set(w,fetch(Un(w+".json")).then(function(N){return N.ok?N.json():{}}).catch(function(N){return console.warn("[Graph] Could not load "+ee+":",N),{}})),R.get(w)}function L(w){return/^https?:\\/\\//i.test(w)?w:Un(w)}function z(){return new Set(JSON.parse(localStorage.getItem(A)||"[]"))}function x(w){var ee=z();ee.add(w),localStorage.setItem(A,JSON.stringify(Array.from(ee)))}function T(w,ee){if(!w)return ee;var N=document.createElement("div");N.style.color=w,N.style.position="absolute",N.style.visibility="hidden",document.body.appendChild(N);var G=getComputedStyle(N).color;return N.remove(),G||ee}function j(w){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(w).catch(function(){}),new Promise(function(ee){setTimeout(ee,1500)})])}async function J(w,ee,N,G){var Ct=!!G;G=G||{};var Ue=mt(ee);Ue===""&&(Ue="index");var jn=z();so(w);function Ke(){return N!==void 0&&N!==Xe}if(Ke())return function(){};var ge=JSON.parse(w.dataset.cfg||"{}");if(G.baseConfig==="global"||G.baseConfig==="local"){var Si=await y(Ai,"the graph settings");if(Ke())return function(){};var Vn=Si[G.baseConfig==="local"?"localGraph":"globalGraph"];Vn&&typeof Vn=="object"?ge=Ri(Vn,ge):console.warn("[Graph] No graph settings to start from; using the defaults.")}var Qe=ge.display||{},Ti=ge.forces||{},wi=ge.drag,qt=ge.hover!==!1,tu=ge.tapAction==="select",Li=u(ge.scale,1),Mi=u(ge.fontSize,.6),Bi=!!ge.focusOnHover;function fe(r,f=-1/0,D=1/0){return X(u(Qe[r],Xn[r]),f,D)}function nu(r){return typeof Qe[r]=="boolean"?Qe[r]:Xn[r]}function vt(r){return u(Ti[r],Eo[r])}var Kt={organic:nu("organic"),organicStyle:Qe.organicStyle==="goo"||Qe.organicStyle==="cells"?Qe.organicStyle:Xn.organicStyle,cellSize:fe("cellSize",0,60),organicBlend:fe("organicBlend",.05,10),organicGlow:fe("organicGlow",0,1),linkThickness:fe("linkThickness",0),arrows:nu("arrows"),textFadeThreshold:fe("textFadeThreshold"),focusOnHover:Bi},ki=getComputedStyle(document.documentElement),ru=ki.getPropertyValue("--bodyFont").trim()||"sans-serif",$n=Mi*15,Ii=j($n+"px "+ru),Pi=ge.showExternalLinks!==!1?y(yi,"external links"):Promise.resolve({}),Ni=ge.showLinkImages!==!1?y(Ci,"link images"):Promise.resolve({}),qn;try{var uu=await fetchData;qn=new Map;for(var ou in uu)qn.set(mt(ou),uu[ou])}catch(r){return console.error("[Graph] Error loading data:",r),function(){}}var iu=!Ct&&!!ge.showTags&&ge.tagToggle!==!1,au=iu&&C,Gi=await Pi||{},Ui=await Ni||{};if(Ke())return function(){};for(var _e=To({data:qn,externalLinks:Gi,slug:Ue,depth:ge.depth,showTags:!!ge.showTags,hideTags:au,removeTags:ge.removeTags||[],nodeSize:fe("nodeSize",0),linkImages:Ui,imageSize:fe("imageSize",.5,5)}),Dt=new Map,vn=0;vn<_e.nodes.length;vn++)Dt.set(_e.nodes[vn].id,_e.nodes[vn]);var Ye=null;if(Array.isArray(G.initial)&&(Ye=new Set(G.initial.filter(function(r){return Dt.has(r)}))),G.positions)for(var su in G.positions){var Kn=Dt.get(su),Qt=G.positions[su];Kn&&Qt&&isFinite(Qt[0])&&isFinite(Qt[1])&&(Kn.x=Qt[0],Kn.y=Qt[1])}function it(r){return Ye===null||Ye.has(r)}function Oi(){return Ye===null?_e:{nodes:_e.nodes.filter(function(r){return Ye.has(r.id)}),links:_e.links.filter(function(r){return Ye.has(r.source.id)&&Ye.has(r.target.id)}),linkKeys:_e.linkKeys}}var Rt=Math.max(0,vt("linkDistance")),Wi={centreStrength:kr(vt("centreForce")),chargeStrength:yo(vt("repelForce")),linkStrength:kr(vt("linkForce")),linkDistance:Rt};if(await Ii,Ke())return function(){};var Je={};function lu(){var r=getComputedStyle(document.documentElement);function f(D,b){return lo(T(r.getPropertyValue(D).trim(),b))}Je.secondary=f("--secondary","#c792ea"),Je.tertiary=f("--tertiary","#82aaff"),Je.gray=f("--gray","#6c6c6c"),Je.lightgray=f("--lightgray","#d4d4d4"),Je.dark=f("--dark","#1a1a1a"),Je.light=f("--light","#f5f5f5")}lu();var se=w.offsetWidth,le=w.offsetHeight||250,Qn=Math.min(window.devicePixelRatio||1,xi),ue=document.createElement("canvas");ue.style.display="block",ue.style.touchAction="none",w.appendChild(ue);var Oe=null;try{Oe=Ei(ue,se,le,Qn,Kt.organic?Kt.organicStyle:null)}catch(r){console.error("[Graph] Could not set up WebGL2:",r)}if(!Oe)return ue.remove(),F(w,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Kt.organic=Kt.organic&&Oe.organicSupported,iu&&v(w,au);var ne=Qe.lens==="focus"||Qe.lens==="scroll"?Qe.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Dn=qt&&ne==="focus",Jn=fe("lensMagnification",1,16),Re=Jn,Zn=fe("lensReach",0),er=fe("lensPull",0,.9),cu=Zn>0?1-er:1,fu=fe("lensTransition",0),_t=fe("lensSpread",0,200),Hi=fe("hoverLinkSlack",0),du=fe("hoverShift",0,4),Xi=fe("hoverFade",0),zi=Math.max(0,vt("hoverRestHold")),Yi=Math.max(0,vt("hoverFocusHold")),mu=Math.max(0,vt("hoverSettleFade")),hu=fe("lensLinkPull",0,.9),ji=fe("lensLinkPullRadius",0),Vi=Math.min(.9,hu*i),_n=fe("lensInset",0,Math.min(se,le)/3),St={hideScale:fe("lensHideScale",0,1),labelRadius:fe("lensLabelRadius",0)},$i=1-fe("lensSmoothing",0,.95),tr=mn(Re,a),qi=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Tt=!1,Fn=0,pu=xo(_e.nodes.map(function(r){return r.text}),$n,ru,Qn,Oe.maxTextureSize,Kr(Re*$t(2)),fe("labelWidth",0)*$n);Oe.setLabelAtlas(pu.canvas);function nr(r){var f=Je[r.tint];r.stroke=f,r.fill=r.hollow||r.imageLayer!=null?Je.light:f}for(var gn=[],Ze=new Map,bn=0;bn<_e.nodes.length;bn++){var et=_e.nodes[bn],vu=et.tag||et.external,rr={sim:et,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:et.external?Vr:li,tint:et.id===Ue||et.external?"secondary":jn.has(et.id)||et.tag?"tertiary":"gray",hollow:vu,fill:null,stroke:null,strokeFactor:vu?.25:0,label:pu.rects[bn],active:!1,highlight:0,labelPin:0,reveal:1};nr(rr),gn.push(rr),Ze.set(et.id,rr)}for(var wt=gn.filter(function(r){return!!r.sim.image}).slice(0,Oe.maxImageLayers),ur=0,or=0;or<wt.length;or++)ur=Math.max(ur,wt[or].sim.radius);var Du=_o(ur*Re*$t(2),Qn,wt.length),ir=wt.map(function(){return null}),xn=!1;wt.forEach(function(r,f){go(L(r.sim.image)).then(function(D){if(!(ln||!D)){var b=Fo(D,Du,{shape:r.shape===Vr?"diamond":"disc",ring:d});b&&(ir[f]=b,xn=!0,Wt())}})});function Ki(){Oe.setImages(Du,ir),wt.forEach(function(r,f){ir[f]&&(r.imageLayer=f,r.strokeFactor=d,nr(r))})}for(var ar=0,sr=0;sr<_e.nodes.length;sr++)ar=Math.max(ar,_e.nodes[sr].radius);var Qi=_e.links.map(function(r){var f=_e.linkKeys.has(r.target.id+`\n`+r.source.id);return{source:Ze.get(r.source.id),target:Ze.get(r.target.id),drawLine:!(f&&r.source.id.localeCompare(r.target.id)<0),active:!1,highlight:0}}),Lt,Be,be,ke;function _u(){Lt=Oi(),Be=Lt.nodes,be=gn.filter(function(r){return it(r.sim.id)}),ke=Qi.filter(function(r){return it(r.source.sim.id)&&it(r.target.sim.id)})}var re,Fu,Mt,En,lr;function gu(){re=ko(g,Lt,Wi),re.stop(),Fu=re.force("link"),Mt=Lt.links.map(function(){return Rt}),En=Mt.slice(),lr=!0}_u(),gu();var I={mode:ne,width:se,height:le,margin:_n,cx:se/2,cy:le/2,magnification:ne==="focus"?1:Re,mix:ne==="focus"?{magnification:Re,amount:0}:null},Jt=[se/2,le/2],at=1,je=null,Bt=ne==="focus"?0:1,kt=Bt,Zt=new Map,Ft=!0,H={k:1,x:se/2,y:le/2},en=!0,xe=null,he=[0,0],We=null;function yn(){for(var r={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},f=0;f<Be.length;f++){var D=Be[f];D.x<r.minX&&(r.minX=D.x),D.x>r.maxX&&(r.maxX=D.x),D.y<r.minY&&(r.minY=D.y),D.y>r.maxY&&(r.maxY=D.y)}return r}function tn(){var r=yn();return isFinite(r.minX)?[(r.minX+r.maxX)/2,(r.minY+r.maxY)/2]:[0,0]}function bu(r,f){var D=2*(_n+Math.min(f,Math.min(se,le)/8)),b=Math.max(se-D,1)/Math.max(r.maxX-r.minX,1),M=Math.max(le-D,1)/Math.max(r.maxY-r.minY,1);return X(Math.min(b,M,1)*Li,e,t)}var xu=!!G.stableFit;function Ji(r){var f=Math.max(se/2-_n,1),D=Math.max(le/2-_n,1);return{minX:Math.min(isFinite(r.minX)?r.minX:0,-f),minY:Math.min(isFinite(r.minY)?r.minY:0,-D),maxX:Math.max(isFinite(r.maxX)?r.maxX:0,f),maxY:Math.max(isFinite(r.maxY)?r.maxY:0,D)}}function cr(){var r=yn();if(xu&&(r=Ji(r)),!isFinite(r.minX))return{k:1,x:se/2,y:le/2};var f=bu(r,0);f=bu(r,ar*$t(f));var D=ne==="scroll"&&xe?xe:[(r.minX+r.maxX)/2,(r.minY+r.maxY)/2];return{k:f,x:se/2-f*D[0],y:le/2-f*D[1]}}function Zi(r){var f=en?1:Br($i,r),D=en?1:r/fu,b=!1,M=.15;if(je&&(je.t=en?1:yt(je.t,1,r/je.ms),ea(pe(je.from,je.to,Ae(0,1,je.t))),je.t>=1&&(je=null,ye&&Sn()),b=!0),en)H=cr(),b=!0;else if(ne==="scroll"){if(We&&!K){var U=xe||tn(),O=yu(We.at()),q=pe(U[0],O[0],f),W=pe(U[1],O[1],f);xe=[q,W],Math.hypot(O[0]-q,O[1]-W)*H.k*Re<.5&&(xe=We.release?null:O,We.hold||(We=null))}var Q=ye?H.k:pe(H.k,cr().k,M),oe=xe||tn();b=Eu(Q,se/2-Q*oe[0],le/2-Q*oe[1])}else if(!(de||lt()&&!Pe)){var $=cr(),ie=pe(H.k,$.k,M);b=Eu(ie,pe(H.x,$.x,M),pe(H.y,$.y,M))}if(ne==="focus"){var Te=Io(I,Jt[0],Jt[1]),we=de?1:f,Ne=pe(I.cx,Te[0],we),ft=pe(I.cy,Te[1],we),xt=pe(I.magnification,at,f);(Math.abs(xt-at)<.001||Bt>=1)&&(xt=at);var Wu=yt(Bt,kt,D);(Math.abs(Ne-I.cx)>.01||Math.abs(ft-I.cy)>.01||Wu!==Bt||xt!==I.magnification)&&(b=!0),I.cx=Ne,I.cy=ft,Bt=Wu,I.magnification=xt,I.mix.amount=Ae(0,1,Bt)}else if(!K&&(he[0]!==0||he[1]!==0)){Au(he[0]*r,he[1]*r);var Hu=Math.pow(.94,r/16);he[0]*=Hu,he[1]*=Hu,Math.hypot(he[0],he[1])<.01&&(he=[0,0]),b=!0}var Fa=!qi||Tt||K?1:0,Xu=yt(Fn,Fa,D);return Xu!==Fn&&(b=!0),Fn=Xu,en=!1,b}function ea(r){Re=r,tr=mn(r,a),I.mix?I.mix.magnification=r:I.magnification=r}function Eu(r,f,D){var b=Math.abs(r-H.k)>H.k*1e-4||Math.abs(f-H.x)>.01||Math.abs(D-H.y)>.01;return H={k:r,x:f,y:D},b}function yu(r){var f=yn();return isFinite(f.minX)?[X(r[0],f.minX,f.maxX),X(r[1],f.minY,f.maxY)]:r}function Au(r,f){xe||(xe=tn());var D=1/(H.k*Re),b=[xe[0]-r*D,xe[1]-f*D];xe=yu(b),xe[0]!==b[0]&&(he[0]=0),xe[1]!==b[1]&&(he[1]=0)}function gt(r,f){var D=zn(I,r,f);return[(D[0]-H.x)/H.k,(D[1]-H.y)/H.k]}var Ee=null,nn=[],tt=!0,K=null,de=null,An=!1,Ve=!1,$e=null,It=new Set,st=null,Pt=new Set,ye=null,Se=null,qe=null,Cn=0,fr=!1,dr=0;Oe.onRestored=me;function rn(){return Ee!==null&&Ze.get(Ee)||null}function lt(){return Ve?$e!==null&&Ze.get($e)||null:rn()}function ta(){return Ve?It:Pt}function Cu(r){for(var f=new Set([r]),D=0;D<ke.length;D++){var b=ke[D];b.source.sim.id===r?f.add(b.target.sim.id):b.target.sim.id===r&&f.add(b.source.sim.id)}return f}function mr(){var r=lt();qe=r&&isFinite(r.sim.x)&&isFinite(r.sim.y)?[r.sim.x,r.sim.y]:null,Sn(),un(),Nt(.2),me()}function hr(r){r!==$e&&($e=r,It=r===null?new Set:Cu(r),mr())}function Ru(){Ve&&(Ve=!1,$e=null,It=new Set,mr())}function Nt(r){re.alpha()<r&&re.alpha(r)}function un(){var r=lt(),f=de||(r?r.sim:null);st&&st!==f&&(st.fx=null,st.fy=null),f&&f!==st&&(f.fx=f.x,f.fy=f.y),st=f,re.isolate(r||de?ta():new Set,!de),re.focusCentre(r||de?qe:null),re.alphaTarget(de?.3:r?.18:0),dr=performance.now()}function Ie(r){if(r!==Ee){Ee=r,Pt=Qr(be,ke,r);var f=rn();qe=f&&isFinite(f.sim.x)&&isFinite(f.sim.y)?[f.sim.x,f.sim.y]:null,ne==="scroll"&&r!==null&&!xe&&(xe=tn()),Sn(),un(),Nt(.2),ne==="focus"&&(ue.style.cursor=on(rn())),me(),typeof G.onHover=="function"&&nn.push(r)}}function na(r,f){var D=se/2,b=le/2,M=Or(f[0]-r[0],(r[0]+f[0])/2-D,D),U=Or(f[1]-r[1],(r[1]+f[1])/2-b,b);if(!(M===0&&U===0)){var O=gt(r[0],r[1]),q=gt(r[0]+M,r[1]+U),W=(O[0]-q[0])*du,Q=(O[1]-q[1])*du;if(!(!isFinite(W)||!isFinite(Q)||W===0&&Q===0)){for(var oe=0;oe<be.length;oe++)if(be[oe].active){var $=be[oe].sim;$.x+=W,$.y+=Q,$.fx!=null&&($.fx+=W),$.fy!=null&&($.fy+=Q)}qe&&(qe=[qe[0]+W,qe[1]+Q],re.focusCentre(qe)),Ft=!0,me()}}}function Su(r){return!(typeof G.canOpen=="function"&&!G.canOpen(r))}function on(r){return r&&Su(r.sim.id)?"pointer":""}function Tu(r){Su(r.id)&&(r.external?window.open(r.id,"_blank","noopener,noreferrer"):window.location.href=Un(r.id))}function pr(r){var f=ue.getBoundingClientRect();return[r.clientX-f.left,r.clientY-f.top]}function bt(r){return Zr(be,r[0],r[1],rn())}function vr(r){var f=pi(be,ke,r[0],r[1],rn(),Hi);return f?f.sim.id:null}function ra(){return vr([I.cx,I.cy])}function wu(r){if(!(K||r.pointerType==="mouse"&&r.button!==0)){Wt();var f=pr(r);Se=f,r.pointerType!=="touch"&&(Tt=!0);var D=bt(f),b=Ve&&ne==="focus"&&r.pointerType!=="touch"&&!D;if(b||Ru(),K={id:r.pointerId,start:f,last:f,lastTime:r.timeStamp,startTime:r.timeStamp,moved:!1,stopsFling:ne==="scroll"&&Math.hypot(he[0],he[1])>m},he=[0,0],ue.setPointerCapture)try{ue.setPointerCapture(r.pointerId)}catch{}ne==="focus"?(Jt=f,Pe||(kt=1,at=cu),D&&wi&&r.pointerType==="mouse"&&(de=D.sim,un(),Nt(.3)),(qt||de)&&!b&&Ie(D?D.sim.id:null)):(We=null,qt&&!tu&&(An=!0),me())}}function Lu(r){Wt();var f=pr(r),D=Se;if(Se=f,!K||r.pointerId!==K.id){if(r.pointerType==="touch")return;Tt||me(),Tt=!0;var b=!1;if(Ve&&ne==="focus"){var M=bt(f);if(!M||!Pt.has(M.sim.id)){hr(M&&Dn?M.sim.id:null),ue.style.cursor=on(M);return}Ru(),b=!0,Dn||Ie(null)}if(!Dn){ue.style.cursor=on(bt(f));return}var U=Ee;Ie(vr(f)),D&&!b&&Ee!==null&&Ee===U&&na(D,f);return}var O=f[0]-K.last[0],q=f[1]-K.last[1],W=Math.max(r.timeStamp-K.lastTime,1);K.last=f,K.lastTime=r.timeStamp,Math.hypot(f[0]-K.start[0],f[1]-K.start[1])>6&&(K.moved=!0),ne==="focus"?Jt=f:K.moved&&(Au(O,q),he=[.7*he[0]+.3*O/W,.7*he[1]+.3*q/W]),me()}function Rn(r){if(!(!K||r.pointerId!==K.id)){Wt();var f=pr(r),D=!K.moved&&!K.stopsFling&&r.timeStamp-K.startTime<500;if(r.timeStamp-K.lastTime>80&&(he=[0,0]),de&&(de=null,un()),K=null,ne==="focus"&&r.pointerType!=="mouse"&&(kt=0,at=1),r.type==="pointerup"&&D){var b=bt(f);if(ne==="scroll"&&tu){if(b&&b.sim.id===Ee)Tu(b.sim);else if(Ee!==null&&!(b&&Pt.has(b.sim.id)))Ie(null);else if(b){Ie(b.sim.id);var M=b.sim;We={at:function(){return[M.x,M.y]},hold:!0}}else{Ie(null);var U=gt(f[0],f[1]);isFinite(U[0])&&isFinite(U[1])&&(We={at:function(){return U}})}We&&(he=[0,0])}else b&&Tu(b.sim)}if(ne!=="scroll"&&(r.pointerType==="touch"||!qt)&&Ie(null),!Dn&&r.pointerType!=="touch"){var O=on(bt(f));O&&(ue.style.cursor=O)}me()}}function Mu(r){K||r.pointerType==="touch"||(Se=null,Tt=!1,me(),ne==="scroll"?ue.style.cursor="":Ve?hr(null):Ie(null))}function Bu(r){ne!=="focus"||r.pointerType==="touch"||K&&r.pointerId===K.id||(Ut=[r.clientX,r.clientY],ku())}function ku(){if(Ut){var r=ue.getBoundingClientRect(),f=r.left,D=r.top,b=r.left+r.width,M=r.top+r.height;if(Pe&&Pe.box){var U=r.left+r.width/2,O=r.top+r.height/2;f=U-Pe.box[0],b=U+Pe.box[0],D=O-Pe.box[1],M=O+Pe.box[1]}var q=Yn(Ut[0],Ut[1],f,D,b,M),W,Q;Pe?(W=1-Pe.pull*Ur(q,Zn),Q=0):(W=q>0?1-er*Ur(q,Zn):cu,Q=q>0?0:1),!(Q===0&&kt===0&&W===1&&at===1)&&(Jt=[Ut[0]-r.left,Ut[1]-r.top],at=W,kt=Q,me())}}function Iu(){K||(Tt=!1,kt=0,at=1,me())}ue.addEventListener("pointerdown",wu),ue.addEventListener("pointermove",Lu),ue.addEventListener("pointerup",Rn),ue.addEventListener("pointercancel",Rn),ue.addEventListener("pointerleave",Mu),window.addEventListener("pointermove",Bu,{passive:!0}),document.documentElement.addEventListener("mouseleave",Iu);var Pu=qr(),Dr={x:I.cx,y:I.cy,radius:St.labelRadius},Gt={nodes:be,links:ke,hoveredId:null,options:Kt,palette:Je,bounds:{width:se,height:le,padding:4},labelClip:Dr,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ne==="scroll"&&_t>0};function ua(){if(!lt()||ye||!(H.k>0)){re.focusBounds(null);return}var r=Oo(I,tr);re.focusBounds([(r[0]-H.x)/H.k,(r[1]-H.y)/H.k,(r[2]-H.x)/H.k,(r[3]-H.y)/H.k])}function _r(r){var f=se<=le?Yt(I,I.cx+r,I.cy):Yt(I,I.cx,I.cy+r);return{radius:Math.hypot(f.x-I.cx,f.y-I.cy),scale:f.scale}}function Fr(r){var f=se<=le?zn(I,I.cx+r,I.cy):zn(I,I.cx,I.cy+r);return Math.hypot(f[0]-I.cx,f[1]-I.cy)}function oa(r){if(ne!=="scroll"||!(_t>0)||!r)return null;var f=[],D=0;if(Pt.forEach(function($){var ie=Ze.get($);ie&&$!==r.sim.id&&(f.push(ie.sim),D=Math.max(D,ie.sim.radius))}),f.length===0)return null;var b=$t(H.k),M=D*b,U=r.sim.radius*b*Re,O=Fr(U+.75*_t),q=Fr(U+.75*_t+M*_r(O).scale),W=ia(),Q=St.hideScale>0?mn(Re,St.hideScale):.9,oe=Mo(f.length,{inner:q,shown:.95*Math.max(tr,Q)*W,hidden:St.hideScale>0?mn(Re,Gr(St.hideScale))*aa():0,spacing:_t/Re+2*M,fits:function($){var ie=_r($);return 2*Math.PI*ie.radius/(_t+2*M*ie.scale)},next:function($){var ie=_r($);return Fr(ie.radius+_t+2*M*ie.scale)}});return oe.length===0?null:{hub:r.sim,slots:Bo(r.sim,f,oe.map(function($){return $.count})),radii:oe.map(function($){return $.radius}),world:oe.map(function($){return $.radius/H.k})}}function ia(){return Math.max(Math.min(se,le)/2-zt(I),1)}function aa(){var r=zt(I);return Math.max(Math.hypot(se/2-r,le/2-r),1)}function Sn(){ye=oa(lt()),ye?re.focusRing(ye.hub,ye.slots,ye.world):re.focusRing(null,null,[]),Ft=!0}function sa(){if(Ft){Ft=!1;var r=lt()?Vi:hu*(I.mix?I.mix.amount:1),f=!!ye&&H.k>0;if(!(r===0&&lr&&!f)){Zt.clear();var D=lt();D?Zt.set(D.sim.id,1):r>0&&di(be,I.cx,I.cy,ji,Zt);for(var b=0,M=0;M<Lt.links.length;M++){var U=Lt.links[M],O=null;f&&(U.source===ye.hub?O=ye.slots.get(U.target.id):U.target===ye.hub&&(O=ye.slots.get(U.source.id)));var q=O?ye.world[O.ring]:wo(Rt,r,Zt.get(U.source.id)||0,Zt.get(U.target.id)||0);En[M]=q,b=Math.max(b,Math.abs(q-Mt[M]))}if(b>n*Math.max(Rt,1)){var W=Mt;Mt=En,En=W,lr=r===0&&!f,Fu.distance(function(Q,oe){return Mt[oe]}),Nt(o)}}}}var la=Math.max(0,u(G.revealFade,600)),gr=!1,an=[],Tn=null,br=0,He=null,sn=!1,Pe=null,Ut=null;function ca(r,f){return typeof r=="string"?r:typeof r=="function"?r(f):r&&typeof r=="object"?r[f]:null}function Ot(r){return!!r&&isFinite(r.x)&&isFinite(r.y)}function fa(){for(var r=0,f=0,D=0,b=0;b<Be.length;b++)Ot(Be[b])&&(r+=Be[b].x,f+=Be[b].y,D++);return D>0?[r/D,f/D]:null}function da(r,f,D,b,M){if(r.vx=0,r.vy=0,!Ot(r)){if(b){var U=gt(se/2,le/2);if(isFinite(U[0])&&isFinite(U[1])){var O=Math.random()*2*Math.PI,q=1/Math.max(H.k,1e-9);r.x=U[0]+Math.cos(O)*q,r.y=U[1]+Math.sin(O)*q;return}}var W=f!=null&&it(f)?Dt.get(f):null;if(!Ot(W)){W=null;for(var Q=0;Q<_e.links.length&&!W;Q++){var oe=_e.links[Q],$=oe.source===r?oe.target:oe.target===r?oe.source:null;$&&it($.id)&&Ot($)&&(W=$)}}var ie,Te,we,Ne;if(W)Te=W.x,we=W.y,ie=M&&Math.hypot(Te-M[0],we-M[1])>=1?Math.atan2(we-M[1],Te-M[0]):Math.random()*2*Math.PI,ie+=(Math.random()-.5)*(Math.PI/1.5),Ne=W.radius+r.radius+4;else{var ft=yn();Te=M?M[0]:0,we=M?M[1]:0,ie=Math.random()*2*Math.PI,Ne=isFinite(ft.minX)?Math.hypot(ft.maxX-ft.minX,ft.maxY-ft.minY)/2+Math.max(Rt,30):Math.random()*10}if(r.x=Te+Math.cos(ie)*Ne,r.y=we+Math.sin(ie)*Ne,D&&W){var xt=Math.max(.6*Rt,3*(W.radius+r.radius))/1.5;r.vx=Math.cos(ie)*xt,r.vy=Math.sin(ie)*xt}}}function ma(){var r=re.alpha();re.stop(),_u(),Gt.nodes=be,Gt.links=ke,gu(),re.alpha(Math.max(r,.3)),Pt=Qr(be,ke,Ee),$e!==null&&(It=Cu($e)),Sn(),un(),me()}function ha(){if(an.length!==0){var r=an;if(an=[],Ye!==null){for(var f=fa(),D=0,b=0;b<r.length;b++)for(var M=r[b].ids,U=0;U<M.length;U++){var O=M[U],q=Dt.get(O);if(!(!q||Ye.has(O))){var W=!!r[b].pop;da(q,ca(r[b].from,O),W,!!r[b].centre,f),Ye.add(O);var Q=Ze.get(O);Q.revealMs=Math.max(0,u(r[b].fade,la)),Q.revealPop=W,Q.reveal=Q.revealMs>0?0:1,Q.highlight=0,Q.reveal<1&&(gr=!0),D++}}D!==0&&ma()}}}function pa(r){if(!gr)return!1;for(var f=!1,D=0;D<be.length;D++){var b=be[D];b.reveal>=1||(b.reveal=yt(b.reveal,1,r/b.revealMs),b.reveal<1&&(f=!0))}return gr=f,!0}var ct=null;function Nu(){ct&&ct!==st&&ct!==de&&(ct.fx=null,ct.fy=null),ct=null}function va(r){sn=!1;var f=Tn!==null&&it(Tn)?Dt.get(Tn):null;if(!f||!Ot(f)||!Se||K||!(br>0)||f===st||f===de){Nu();return}ct!==f&&Nu(),ct=f;var D=Se[0],b=Se[1];He&&(D=se/2+He[0]*Math.tanh((D-se/2)/He[0]),b=le/2+He[1]*Math.tanh((b-le/2)/He[1]));var M=gt(D,b),U=M[0]-f.x,O=M[1]-f.y,q=Math.hypot(U,O);if(isFinite(q)&&q>=.5){var W=q*Br(.04,r),Q=br*r/1e3/Math.max(H.k,1e-9),oe=Math.min(q,W,Q);f.x+=U/q*oe,f.y+=O/q*oe,sn=!0}if(He){var $=Yt(I,f.x*H.k+H.x,f.y*H.k+H.y),ie=X($.x,se/2-He[0],se/2+He[0]),Te=X($.y,le/2-He[1],le/2+He[1]);if(ie!==$.x||Te!==$.y){var we=gt(ie,Te);isFinite(we[0])&&isFinite(we[1])&&(f.x=we[0],f.y=we[1],sn=!0)}}if(f.fx=f.x,f.fy=f.y,!!sn){Ft=!0,me();for(var Ne=0;Ne<ke.length;Ne++)if(ke[Ne].source.sim===f||ke[Ne].target.sim===f){Nt(.05);break}}}function Da(){if(nn.length!==0){var r=nn;nn=[];for(var f=0;f<r.length;f++)try{G.onHover(r[f])}catch(D){console.error("[Graph] Director error:",D)}}}var Gu={nodes:function(){return _e.nodes.map(function(r){return{id:r.id,text:r.text,tag:r.tag,external:r.external}})},links:function(){return _e.links.map(function(r){return[r.source.id,r.target.id]})},isRevealed:function(r){return Dt.has(r)&&it(r)},reveal:function(r,f,D){an.push({ids:[].concat(r||[]),from:f,fade:D&&D.fade,pop:!!(D&&D.pop),centre:!!(D&&D.centre)}),me()},follow:function(r,f,D){Tn=r??null,br=u(f,120),He=c(D),me()},lensOutside:function(r){r?Pe={box:c(r.box),pull:X(u(r.pull,er),0,.9)}:Pe=null,ku(),me()},magnify:function(r,f){var D=r==null?Jn:X(u(r,Jn),1,16),b=Math.max(0,u(f,fu));je={from:Re,to:D,t:0,ms:b},me()},lensMode:function(){return ne},unfocus:function(){An=!1,Ve=!1,$e=null,It=new Set,Ie(null),he=[0,0],ne==="scroll"&&(We={at:tn,release:!0}),me()},focus:function(r){if(r==null){Gu.unfocus();return}var f=Ze.get(r);if(!(!f||!it(r))){if(An=!1,Ve=!0,$e=null,It=new Set,Ie(r),mr(),he=[0,0],ne==="scroll"){var D=f.sim;We={at:function(){return[D.x,D.y]},hold:!0}}else ue.style.cursor=on(Se?bt(Se):null);me()}},setStableFit:function(r){xu=!!r,me()},pinLabel:function(r,f){var D=Ze.get(r);D&&(D.labelPin=f===!1?0:typeof f=="number"?X(f,0,1):1,me())},positions:function(){for(var r={},f=0;f<Be.length;f++)Ot(Be[f])&&(r[Be[f].id]=[Be[f].x,Be[f].y]);return r},hovered:function(){return Ee}},ln=!1,xr=!1,cn=performance.now(),wn=!0;function Wt(){!xr||ln||(xr=!1,cn=performance.now()-h,requestAnimationFrame(Er))}function me(){tt=!0,Wt()}function Uu(){lu(),gn.forEach(nr),me()}document.addEventListener("themechange",Uu);var Ln=typeof IntersectionObserver=="function"?new IntersectionObserver(function(r){wn=r[r.length-1].isIntersecting,wn&&Wt()}):null;Ln&&Ln.observe(ue);function _a(){try{return Oe.ready()}catch(r){return console.error("[Graph] Could not set up WebGL2:",r),Ou(),F(w,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function Er(r){if(!ln){var f=X((r||performance.now())-cn,0,50);cn=r||performance.now(),Da();var D=Zi(f);if(D&&(tt=!0,Ft=!0),ha(),pa(f)&&(tt=!0),va(f),de&&K){var b=gt(K.last[0],K.last[1]),M=Math.hypot(b[0]-de.x,b[1]-de.y);M>l/Math.max(H.k,1e-9)&&(dr=cn,Nt(.3)),de.fx=de.x=b[0],de.fy=de.y=b[1],qe=[b[0],b[1]],re.focusCentre(qe),tt=!0}var U=!1;if(ua(),lt()||de){var O=cn-dr,q=Ir(O,Yi,mu),W=de?q:Ir(O,zi,mu);re.settle(q,W);var Q=s/Math.max(H.k,1e-9);U=q===0&&W===0&&!re.focusOutOfBounds(Q)&&!re.focusOffRing(Q)}else re.settle(1,1);if(!U&&re.alpha()>=re.alphaMin()&&(re.tick(),tt=!0,Ft=!0),xn&&(xn=!1,Ki(),tt=!0),(tt||fr)&&wn&&_a()){if(tt=!1,fi(be,H,I,St),Ve){if($e!==null&&Se&&!K&&ne==="focus"){var oe=bt(Se);hr(oe?oe.sim.id:null)}}else ne==="scroll"?An&&Ie(ra()):(Ee!==null||sn&&qt)&&Se&&!K&&Ie(vr(Se));var $=f/Xi,ie=Ee!==null?1:0;Cn=yt(Cn,ie,$),fr=mi(be,ke,$)||Cn!==ie,Gt.hoveredId=Ee,Gt.hoverAmount=Ae(0,1,Cn),Dr.x=I.cx,Dr.y=I.cy,Gt.labelOpacity=Ae(0,1,Fn),vi(Gt,Pu),Oe.render(Pu)}if(!ln){sa();var Te=wn&&(tt||fr)||D||an.length>0||nn.length>0||xn||!U&&re.alpha()>=re.alphaMin();Te?requestAnimationFrame(Er):xr=!0}}}if(typeof G.attach=="function")try{G.attach(Gu)}catch(r){console.error("[Graph] Director error:",r)}function Ou(){ln=!0,re.stop(),ue.removeEventListener("pointerdown",wu),ue.removeEventListener("pointermove",Lu),ue.removeEventListener("pointerup",Rn),ue.removeEventListener("pointercancel",Rn),ue.removeEventListener("pointerleave",Mu),window.removeEventListener("pointermove",Bu),document.documentElement.removeEventListener("mouseleave",Iu),document.removeEventListener("themechange",Uu),Ln&&Ln.disconnect(),Oe.destroy()}return Er(),Ou}var ae=[],Fe=[],Xe=0,ut=0;function ot(){for(var w=0;w<ae.length;w++)ae[w]();ae=[]}function Y(){ut++;for(var w=0;w<Fe.length;w++)Fe[w]();Fe=[]}var te=[],V=[],Ce=null,Z=null,ve=null;function ze(w,ee){for(var N=w.composedPath?w.composedPath():[w.target],G=0;G<N.length;G++)if(N[G].matches&&N[G].matches(ee))return!0;return!1}function Me(){Y();for(var w=0;w<te.length;w++){te[w].classList.remove("active");var ee=te[w].closest(".sidebar");ee&&(ee.style.zIndex="")}}function Ge(){for(var w=0;w<te.length;w++)if(te[w].classList.contains("active"))return!0;return!1}function At(){Y();for(var w=ut,ee=p(),N=0;N<te.length;N++){var G=te[N];G.classList.add("active");var Ct=G.closest(".sidebar");Ct&&(Ct.style.zIndex="1");var Ue=G.querySelector(".global-graph-container");Ue&&(function(jn){J(jn,ee,void 0).then(function(Ke){w!==ut?Ke():Fe.push(Ke)}).catch(function(Ke){console.error("[Graph] Global render error:",Ke)})})(Ue)}}function De(){Ge()?Me():At()}function eu(){ot();var w=++Xe,ee=p();x(ee);for(var N=document.querySelectorAll(".graph-container"),G=0;G<N.length;G++)(function(Ct){J(Ct,ee,w).then(function(Ue){w===Xe&&ae.push(Ue)}).catch(function(Ue){console.error("[Graph] Local render error:",Ue)})})(N[G])}function pn(w){var ee=w.detail?w.detail.url:p();if(x(mt(ee)),eu(),te=Array.from(document.querySelectorAll(".global-graph-outer")),ve)for(var N=0;N<V.length;N++)V[N].removeEventListener("click",ve);V=Array.from(document.querySelectorAll(".global-graph-icon")),ve=function(){De()};for(var N=0;N<V.length;N++)V[N].addEventListener("click",ve);Ce&&document.removeEventListener("click",Ce),Ce=function(G){Ge()&&!ze(G,".global-graph-container, .global-graph-icon")&&Me()},document.addEventListener("click",Ce),Z&&document.removeEventListener("keydown",Z),Z=function(G){if(G.key==="Escape"){Ge()&&Me();return}G.key==="g"&&(G.ctrlKey||G.metaKey)&&!G.shiftKey&&(G.preventDefault(),De())},document.addEventListener("keydown",Z),Ge()&&At()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){pn({detail:{url:p()}})}):pn({detail:{url:p()}}),document.addEventListener("prenav",function(){ot(),Y()}),document.addEventListener("nav",pn),document.addEventListener("render",pn),window.quartzGraph={version:1,recolours:!0,render:function(w,ee,N){return J(w,ee,void 0,N||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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