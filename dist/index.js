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
var graph_inline_default = 'var da=Object.defineProperty;var ma=(e,t,n)=>t in e?da(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Rn=(e,t,n)=>ma(e,typeof t!="symbol"?t+"":t,n);var gs=Object.hasOwnProperty;var Wu,ce,Hu,ha,ct,Nu,Xu,zu,Fr,Tn,an,Yu,Er,br,xr,pa,ju={},wn=[],va=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Bn=Array.isArray;function Ze(e,t){for(var n in t)e[n]=t[n];return e}function yr(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function gr(e,t,n,o,i){var a={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Hu,__i:-1,__u:0};return i==null&&ce.vnode!=null&&ce.vnode(a),a}function Ot(e){return e.children}function Ln(e,t){this.props=e,this.context=t}function Ut(e,t){if(t==null)return e.__?Ut(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?Ut(e):null}function Da(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],i=[],a=Ze({},t);a.__v=t.__v+1,ce.vnode&&ce.vnode(a),Ku(e.__P,a,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n??Ut(t),!!(32&t.__u),i),a.__v=t.__v,a.__.__k[a.__i]=a,ga(o,a,i),t.__e=t.__=null,a.__e!=n&&Vu(a)}}function Vu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Vu(e)}function Gu(e){(!e.__d&&(e.__d=!0)&&ct.push(e)&&!Mn.__r++||Nu!=ce.debounceRendering)&&((Nu=ce.debounceRendering)||Xu)(Mn)}function Mn(){try{for(var e,t=1;ct.length;)ct.length>t&&ct.sort(zu),e=ct.shift(),t=ct.length,Da(e)}finally{ct.length=Mn.__r=0}}function $u(e,t,n,o,i,a,s,l,d,m,h){var r,c,p,D,F,E,g,A=o&&o.__k||wn,P=t.length;for(d=_a(n,t,A,d,P),r=0;r<P;r++)(p=n.__k[r])!=null&&(c=p.__i!=-1&&A[p.__i]||ju,p.__i=r,E=Ku(e,p,c,i,a,s,l,d,m,h),D=p.__e,p.ref&&c.ref!=p.ref&&(c.ref&&Ar(c.ref,null,p),h.push(p.ref,p.__c||D,p)),F==null&&D!=null&&(F=D),(g=!!(4&p.__u))||c.__k===p.__k?(d=qu(p,d,e,g),g&&c.__e&&(c.__e=null)):typeof p.type=="function"&&E!==void 0?d=E:D&&(d=D.nextSibling),p.__u&=-7);return n.__e=F,d}function _a(e,t,n,o,i){var a,s,l,d,m,h=n.length,r=h,c=0;for(e.__k=new Array(i),a=0;a<i;a++)(s=t[a])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[a]=gr(null,s,null,null,null):Bn(s)?s=e.__k[a]=gr(Ot,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[a]=gr(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[a]=s,d=a+c,s.__=e,s.__b=e.__b+1,l=null,(m=s.__i=Fa(s,n,d,r))!=-1&&(r--,(l=n[m])&&(l.__u|=2)),l==null||l.__v==null?(m==-1&&(i>h?c--:i<h&&c++),typeof s.type!="function"&&(s.__u|=4)):m!=d&&(m==d-1?c--:m==d+1?c++:(m>d?c--:c++,s.__u|=4))):e.__k[a]=null;if(r)for(a=0;a<h;a++)(l=n[a])!=null&&(2&l.__u)==0&&(l.__e==o&&(o=Ut(l)),Zu(l,l));return o}function qu(e,t,n,o){var i,a;if(typeof e.type=="function"){for(i=e.__k,a=0;i&&a<i.length;a++)i[a]&&(i[a].__=e,t=qu(i[a],t,n,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Ut(e)),n.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Fa(e,t,n,o){var i,a,s,l=e.key,d=e.type,m=t[n],h=m!=null&&(2&m.__u)==0;if(m===null&&l==null||h&&l==m.key&&d==m.type)return n;if(o>(h?1:0)){for(i=n-1,a=n+1;i>=0||a<t.length;)if((m=t[s=i>=0?i--:a++])!=null&&(2&m.__u)==0&&l==m.key&&d==m.type)return s}return-1}function Uu(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||va.test(t)?n:n+"px"}function Sn(e,t,n,o,i){var a,s;e:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||Uu(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||Uu(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")a=t!=(t=t.replace(Yu,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+a]=n,n?o?n[an]=o[an]:(n[an]=Er,e.addEventListener(t,a?xr:br,a)):e.removeEventListener(t,a?xr:br,a);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function Ou(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[Tn]==null)t[Tn]=Er++;else if(t[Tn]<n[an])return;return n(ce.event?ce.event(t):t)}}}function Ku(e,t,n,o,i,a,s,l,d,m){var h,r,c,p,D,F,E,g,A,P,C,B,k,S,v,R,y=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(d=!!(32&n.__u),a=[l=t.__e=n.__e]),(h=ce.__b)&&h(t);e:if(typeof y=="function"){r=s.length;try{if(A=t.props,P=y.prototype&&y.prototype.render,C=(h=y.contextType)&&o[h.__c],B=h?C?C.props.value:h.__:o,n.__c?g=(c=t.__c=n.__c).__=c.__E:(P?t.__c=c=new y(A,B):(t.__c=c=new Ln(A,B),c.constructor=y,c.render=xa),C&&C.sub(c),c.state||(c.state={}),c.__n=o,p=c.__d=!0,c.__h=[],c._sb=[]),P&&c.__s==null&&(c.__s=c.state),P&&y.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=Ze({},c.__s)),Ze(c.__s,y.getDerivedStateFromProps(A,c.__s))),D=c.props,F=c.state,c.__v=t,p)P&&y.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),P&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(P&&y.getDerivedStateFromProps==null&&A!==D&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(A,B),t.__v==n.__v||!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(A,c.__s,B)===!1){t.__v!=n.__v&&(c.props=A,c.state=c.__s,c.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(w){w&&(w.__=t)}),wn.push.apply(c.__h,c._sb),c._sb=[],c.__h.length&&s.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(A,c.__s,B),P&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(D,F,E)})}if(c.context=B,c.props=A,c.__P=e,c.__e=!1,k=ce.__r,S=0,P)c.state=c.__s,c.__d=!1,k&&k(t),h=c.render(c.props,c.state,c.context),wn.push.apply(c.__h,c._sb),c._sb=[];else do c.__d=!1,k&&k(t),h=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++S<25);c.state=c.__s,c.getChildContext!=null&&(o=Ze(Ze({},o),c.getChildContext())),P&&!p&&c.getSnapshotBeforeUpdate!=null&&(E=c.getSnapshotBeforeUpdate(D,F)),v=h!=null&&h.type===Ot&&h.key==null?Ju(h.props.children):h,l=$u(e,Bn(v)?v:[v],t,n,o,i,a,s,l,d,m),c.base=t.__e,t.__u&=-161,c.__h.length&&s.push(c),g&&(c.__E=c.__=null)}catch(w){if(s.length=r,t.__v=null,d||a!=null){if(w.then){for(t.__u|=d?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;a!=null&&(a[a.indexOf(l)]=null),t.__e=l}else if(a!=null)for(R=a.length;R--;)yr(a[R])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),w.then||Qu(t),ce.__e(w,t,n)}}else a==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):l=t.__e=ba(n.__e,t,n,o,i,a,s,d,m);return(h=ce.diffed)&&h(t),128&t.__u?void 0:l}function Qu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Qu))}function ga(e,t,n){for(var o=0;o<n.length;o++)Ar(n[o],n[++o],n[++o]);ce.__c&&ce.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(a){a.call(i)})}catch(a){ce.__e(a,i.__v)}})}function Ju(e){return typeof e!="object"||e==null||e.__b>0?e:Bn(e)?e.map(Ju):e.constructor!==void 0?null:Ze({},e)}function ba(e,t,n,o,i,a,s,l,d){var m,h,r,c,p,D,F,E=n.props||ju,g=t.props,A=t.type;if(A=="svg"?i="http://www.w3.org/2000/svg":A=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),a!=null){for(m=0;m<a.length;m++)if((p=a[m])&&"setAttribute"in p==!!A&&(A?p.localName==A:p.nodeType==3)){e=p,a[m]=null;break}}if(e==null){if(A==null)return document.createTextNode(g);e=document.createElementNS(i,A,g.is&&g),l&&(ce.__m&&ce.__m(t,a),l=!1),a=null}if(A==null)E===g||l&&e.data==g||(e.data=g);else{if(a=A=="textarea"&&g.defaultValue!=null?null:a&&Wu.call(e.childNodes),!l&&a!=null)for(E={},m=0;m<e.attributes.length;m++)E[(p=e.attributes[m]).name]=p.value;for(m in E)p=E[m],m=="dangerouslySetInnerHTML"?r=p:m=="children"||m in g||m=="value"&&"defaultValue"in g||m=="checked"&&"defaultChecked"in g||Sn(e,m,null,p,i);for(m in g)p=g[m],m=="children"?c=p:m=="dangerouslySetInnerHTML"?h=p:m=="value"?D=p:m=="checked"?F=p:l&&typeof p!="function"||E[m]===p||Sn(e,m,p,E[m],i);if(h)l||r&&(h.__html==r.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(r&&(e.innerHTML=""),$u(t.type=="template"?e.content:e,Bn(c)?c:[c],t,n,o,A=="foreignObject"?"http://www.w3.org/1999/xhtml":i,a,s,a?a[0]:n.__k&&Ut(n,0),l,d),a!=null)for(m=a.length;m--;)yr(a[m]);l&&A!="textarea"||(m="value",A=="progress"&&D==null?e.removeAttribute("value"):D!=null&&(D!==e[m]||A=="progress"&&!D||A=="option"&&D!=E[m])&&Sn(e,m,D,E[m],i),m="checked",F!=null&&F!=e[m]&&Sn(e,m,F,E[m],i))}return e}function Ar(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(i){ce.__e(i,n)}}function Zu(e,t,n){var o,i;if(ce.unmount&&ce.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Ar(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(a){ce.__e(a,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(i=0;i<o.length;i++)o[i]&&Zu(o[i],t,n||typeof e.type!="function");n||yr(e.__e),e.__c=e.__=e.__e=void 0}function xa(e,t,n){return this.constructor(e,n)}Wu=wn.slice,ce={__e:function(e,t,n,o){for(var i,a,s;t=t.__;)if((i=t.__c)&&!i.__)try{if((a=i.constructor)&&a.getDerivedStateFromError!=null&&(i.setState(a.getDerivedStateFromError(e)),s=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,o||{}),s=i.__d),s)return i.__E=i}catch(l){e=l}throw e}},Hu=0,ha=function(e){return e!=null&&e.constructor===void 0},Ln.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Ze({},this.state),typeof e=="function"&&(e=e(Ze({},n),this.props)),e&&Ze(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Gu(this))},Ln.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Gu(this))},Ln.prototype.render=Ot,ct=[],Xu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,zu=function(e,t){return e.__v.__b-t.__v.__b},Mn.__r=0,Fr=Math.random().toString(8),Tn="__d"+Fr,an="__a"+Fr,Yu=/(PointerCapture)$|Capture$/i,Er=0,br=Ou(!1),xr=Ou(!0),pa=0;function ft(e){let t=Ca(Aa(e,"index"),!0);return t.length===0?"/":t}function eo(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Cr(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function kn(e,t){let n=t??Cr(),o=e.startsWith("/")?e:"/"+e;return n+o}function ya(e,t){return e===t||e.endsWith("/"+t)}function Aa(e,t){return ya(e,t)&&(e=e.slice(0,-t.length)),e}function Ca(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function to(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function no(e,t=[.5,.5,.5]){let n=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(n)return[Number(n[1])/255,Number(n[2])/255,Number(n[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let i=o[1]??"";return i.length===3&&(i=i.replace(/./g,"$&$&")),[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}return t}function In(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}function gt(e,t,n,o,i){e[t]=n[0]+(o[0]-n[0])*i,e[t+1]=n[1]+(o[1]-n[1])*i,e[t+2]=n[2]+(o[2]-n[2])*i}function Rr(e){let t=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function H(e,t,n){return Math.min(n,Math.max(t,e))}function he(e,t,n){return e+(t-e)*n}function Ae(e,t,n){let o=H((n-e)/(t-e),0,1);return o*o*(3-2*o)}function Sr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Ra(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var lo=8;function Sa(e,t,n,o=lo){let i=t,a=n,s=-1,l=-1;for(let d=0;d<n;d++){let m=d*t*4;for(let h=0;h<t;h++)e[m+h*4+3]<=o||(h<i&&(i=h),h>s&&(s=h),d<a&&(a=d),l=d)}return s<0?null:{x:i,y:a,width:s-i+1,height:l-a+1}}var Ta=4096*4096;function co(e,t,n=1){let o=H(2*e*Math.max(t,1),32,256),i=Math.pow(2,Math.ceil(Math.log2(o)));for(;i>32&&n*i*i>Ta;)i/=2;return i}function La(e){let t=e.naturalWidth||e.width,n=e.naturalHeight||e.height;return t>0&&n>0?[t,n]:null}function ro(e,t,n){let o=document.createElement("canvas");o.width=e,o.height=t;let i=o.getContext("2d",n);return i?(i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high",[o,i]):null}var wa={disc:.9,diamond:1},Ma=.98;function Ba(e,t,n,o,i=lo){let a=Sa(e,t,n,i);if(!a)return null;let s=a.x+a.width/2,l=a.y+a.height/2,d=0,m=0;for(let h=a.y;h<a.y+a.height;h++){let r=h*t*4,c=Math.abs(h+.5-l)+.5;for(let p=a.x;p<a.x+a.width;p++){if(e[r+p*4+3]<=i)continue;m++;let D=Math.abs(p+.5-s)+.5,F=o==="diamond"?D+c:Math.hypot(D,c);F>d&&(d=F)}}return{bounds:a,cover:m/(a.width*a.height),reach:d}}function ka(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*wa[e.shape]}var Pn=128;function fo(e,t,n){let o=La(e),i=o?o[0]/o[1]:1,a=i>=1?Pn:Math.max(1,Math.round(Pn*i)),s=i>=1?Math.max(1,Math.round(Pn/i)):Pn,l={x:0,y:0,width:a,height:s},d=ro(a,s,{willReadFrequently:!0}),m=ro(t,t);if(!d||!m)return null;try{d[1].drawImage(e,0,0,a,s)}catch{return null}let h=null;try{h=Ba(d[1].getImageData(0,0,a,s).data,a,s,n.shape)}catch{}let r,c,p;if(h&&h.cover<Ma&&h.reach>0)r=t/2*ka(n)/h.reach,c=h.bounds.x+h.bounds.width/2,p=h.bounds.y+h.bounds.height/2;else{let D=Ra(h?h.bounds:l);r=t/D.width,c=D.x+D.width/2,p=D.y+D.height/2}try{m[1].drawImage(e,t/2-c*r,t/2-p*r,a*r,s*r)}catch{return null}return m[0]}var Ia={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function uo(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let n=Ia[t[2].toLowerCase()],o=n===void 0?Number.NaN:parseFloat(t[1])*n;return o>0&&Number.isFinite(o)?o:null}var oo=512;function io(e){return String(Math.round(e*1e3)/1e3)}function Pa(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,c=>" ".repeat(c.length)),n=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!n)return null;let o=n.index,i=o+n[0].length,a=e.slice(o,i),s=new Map;for(let c of a.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(c[1].toLowerCase(),c[2]??c[3]??"");let l=uo(s.get("width")),d=uo(s.get("height"));if(l!==null&&d!==null)return e;let m=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),h=m.length===4&&m.every(Number.isFinite)&&m[2]>0&&m[3]>0?m[2]/m[3]:null;h!==null?l!==null?d=l/h:d!==null?l=d*h:(l=h>=1?oo:oo*h,d=l/h):(l=l??300,d=d??150);let r=a.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${io(l)}" height="${io(d)}"`);return e.slice(0,o)+r+e.slice(i)}function Na(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Ga(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let n=await t.blob();if(Na(e,n.type)){let o=Pa(await n.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(n)}function ao(e,t){return new Promise(n=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>n(o),o.onerror=()=>n(null),o.src=e})}var so=new Map;function mo(e){let t=so.get(e);return t||(t=Ga(e).then(n=>ao(n,!1),()=>ao(e,!0)).then(n=>(n||console.warn("[Graph] Could not load the image for a node:",e),n)),so.set(e,t)),t}function Ua(e,t,n){let o=e.map((h,r)=>r).sort((h,r)=>(t[r]??0)-(t[h]??0)),i=new Array(e.length).fill(0),a=new Array(e.length).fill(0),s=0,l=0,d=0,m=0;for(let h of o){let r=e[h]??0,c=t[h]??0;s>0&&s+r>n&&(l+=d,s=0,d=0),i[h]=s,a[h]=l,s+=r,d=Math.max(d,c),m=Math.max(m,s)}return{x:i,y:a,width:m,height:l+d}}var Oa=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Wa(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,n=>n.segment)}return Array.from(e)}function ho(e,t,n){let o=[],i=[],a=0;for(let s of e){let l=i.length>0&&s.spaced?n+s.width:s.width;i.length>0&&a+l>t?(o.push(i),i=[s],a=s.width):(i.push(s),a+=l)}return i.length>0&&o.push(i),o}function Ha(e,t,n){if(!(t>0)||n(e)<=t)return[e];let o=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let l=[];if(n(s)<=t)l.push(s);else for(let d of s.match(Oa)??[s])n(d)<=t?l.push(d):l.push(...Wa(d));l.forEach((d,m)=>o.push({text:d,width:n(d),spaced:m===0}))}if(o.length===0)return[e];let i=n(" "),a=ho(o,t,i);if(a.length>1){let s=0,l=0;for(let h of o)s+=h.width,l=Math.max(l,h.width);let d=Math.max(l,s/a.length),m=t;for(let h=0;h<20&&m-d>.25;h++){let r=(d+m)/2,c=ho(o,r,i);c.length<=a.length?(a=c,m=r):d=r}}return a.map(s=>s.map((l,d)=>d>0&&l.spaced?" "+l.text:l.text).join(""))}var Nn=4;function po(e,t,n,o,i,a=2,s=0){let l=document.createElement("canvas"),d=l.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let m=Math.min(4,Math.max(1,a)*Math.max(o,1)),h=null;for(;;){let r=t*m;d.font=`${r}px ${n}`;let c=d.measureText("Mg"),p=c.fontBoundingBoxAscent||r*.8,D=c.fontBoundingBoxDescent||r*.25,F=Math.ceil(p+D),E=Math.min(F,Math.ceil(r*1.2)),g=S=>d.measureText(S).width;h??(h=e.map(S=>Ha(S,s*m,g)));let A=h.map(S=>S.map(v=>Math.ceil(g(v)))),P=A.map(S=>Math.max(0,...S)),C=h.map(S=>F+(S.length-1)*E),B=Ua(P.map(S=>S+2*Nn),C.map(S=>S+2*Nn),i);if((B.width>i||B.height>i)&&m>.25){m*=.75;continue}l.width=H(B.width,1,i),l.height=H(B.height,1,i),d.font=`${r}px ${n}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let k=h.map((S,v)=>{let R=(B.x[v]??0)+Nn,y=(B.y[v]??0)+Nn,w=P[v]??0,X=C[v]??0;return S.forEach((x,T)=>{let j=Math.round((w-(A[v]?.[T]??w))/2);d.fillText(x,R+j,y+T*E+p)}),{u0:R/l.width,v0:y/l.height,u1:(R+w)/l.width,v1:(y+X)/l.height,w:w/m,h:X/m}});return{canvas:l,rects:k}}}var Gn={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:20,hoverLinkSlack:14,hoverShift:1,hoverFade:250},vo={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Tr(e){return(Math.pow(.01,1-H(e,0,1))-.01)/(1-.01)}function Do(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function _o(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Fo(e,t){return H(Math.log2(e)+1-t,0,1)}function xo(e){let{data:t,externalLinks:n,slug:o,depth:i,removeTags:a,nodeSize:s}=e,l=e.hideTags===!0,d=e.showTags&&!l,m=v=>l&&v!==o&&v.startsWith("tags/"),h=[],r=new Set,c=new Set,p=new Set([...t.keys()].filter(v=>!m(v)));function D(v,R){let y=v+`\n`+R;v===R||r.has(y)||(r.add(y),h.push({source:v,target:R}))}t.forEach((v,R)=>{if(p.has(R)){for(let y of v.links??[]){let w=ft(y);p.has(w)&&D(R,w)}if(d)for(let y of v.tags??[]){if(a.includes(y))continue;let w=ft("tags/"+y);c.add(w),D(R,w)}}});let F=new Map;for(let v in n){let R=ft(v);if(p.has(R))for(let y of n[v]??[])!y||typeof y.url!="string"||(F.has(y.url)||F.set(y.url,y.text||y.url),D(R,y.url))}let E=new Map;for(let v of h)E.set(v.source,(E.get(v.source)??0)+1),E.set(v.target,(E.get(v.target)??0)+1);let g=new Set;if(i>=0){let v=[o],R=new Set([o]);for(let y=0;y<=i&&v.length>0;y++){let w=[];for(let X of v){g.add(X);for(let x of h)x.source===X&&!R.has(x.target)&&(R.add(x.target),w.push(x.target)),x.target===X&&!R.has(x.source)&&(R.add(x.source),w.push(x.source))}v=w}}else p.forEach(v=>g.add(v)),c.forEach(v=>g.add(v)),F.forEach((v,R)=>g.add(R));let A=e.linkImages??{},P=e.imageSize??1,C=v=>{let R=Object.prototype.hasOwnProperty.call(A,v)?A[v]:void 0;return typeof R=="string"&&R!==""?R:void 0},B=[],k=new Map;g.forEach(v=>{let R=F.has(v),y=!R&&v.startsWith("tags/"),w=R?F.get(v)??v:y?"#"+v.substring(5):t.get(v)?.title||v,X=C(v),x=_o(E.get(v)??0,s),T={id:v,text:w,external:R,tag:y,radius:X?x*P:x};X&&(T.image=X),B.push(T),k.set(v,T)});let S=[];for(let v of h){let R=k.get(v.source),y=k.get(v.target);R&&y&&S.push({source:R,target:y})}return{nodes:B,links:S,linkKeys:r}}function Eo(e,t,n,o){return e*(1-t*Math.max(n,o))}function Xa(e,t){if(t.size===0)return[e];let n=[],o=[];for(let i of e)(t.has(i.id)?n:o).push(i);return[n,o].filter(i=>i.length>0)}function go(e,t,n){let o=e.map(a=>t.size===0||t.has(a.source.id)===t.has(a.target.id)),i=new Map;return e.forEach((a,s)=>{o[s]&&(i.set(a.source.id,(i.get(a.source.id)??0)+1),i.set(a.target.id,(i.get(a.target.id)??0)+1))}),e.map((a,s)=>o[s]?n/Math.min(i.get(a.source.id)??1,i.get(a.target.id)??1):0)}function bo(e){let t=[],n=null,o=Math.random,i=[];function a(){i=(n??[t]).map(l=>{let d=e();return d.initialize?.(l,o),d})}let s=(l=>{for(let d of i)d(l)});return s.initialize=(l,d)=>{t=l,d&&(o=d),a()},s.setGroups=l=>{n=l,a()},s}function za(e){let t=[],n=new Set,o=null,i=(a=>{let s=e*a;for(let l of t){let d=o!==null&&n.has(l.id)?o:null;l.vx=(l.vx??0)+((d?d[0]:0)-(l.x??0))*s,l.vy=(l.vy??0)+((d?d[1]:0)-(l.y??0))*s}});return i.initialize=a=>{t=a},i.setFocus=(a,s)=>{n=a,o=a.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},i}function Lr(e,t,n){return e>t?n>0?1-Ae(t,t+n,e):0:1}function Ya(){let e=[],t=new Set,n=1,o=1,i=(a=>{if(!(n===1&&o===1))for(let s of e){let l=t.has(s.id)?n:o;s.vx=(s.vx??0)*l,s.vy=(s.vy??0)*l}});return i.initialize=a=>{e=a},i.setFactors=(a,s,l)=>{t=a,n=H(s,0,1),o=H(l,0,1)},i}function yo(e,t,n,o){let i=[],a=(s=>{if(t())for(let l of i){let[d,m]=n(l);d!==0&&(l.vx=(l.vx??0)+d*e),m!==0&&(l.vy=(l.vy??0)+m*e)}});return a.initialize=s=>{i=s},a.outside=(s=0)=>{if(!t())return!1;for(let l of i){let[d,m]=n(l);if(o(d,m,s))return!0}return!1},a}function ja(e=.25){let t=new Set,n=null,o=[0,0],a=yo(e,()=>n!==null,s=>{if(o[0]=0,o[1]=0,!n||s.fx!=null||!t.has(s.id))return o;let l=s.x??0,d=s.y??0;return o[0]=H(l,n[0],n[2])-l,o[1]=H(d,n[1],n[3])-d,o},(s,l,d)=>Math.abs(s)>d||Math.abs(l)>d);return a.setBounds=(s,l)=>{t=s,n=s.size>0&&l&&l.every(Number.isFinite)&&l[0]<=l[2]&&l[1]<=l[3]?l:null},a}function Ao(e,t){let{inner:n,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(n+t.shown+o))return[];let i=Math.max(n,0),a=Math.max(t.shown,i),s=c=>Math.max(1,Math.floor(t.fits(c))||0);if(s(a)>=e){let c=i,p=a;if(s(c)>=e)return[{radius:c,count:e}];for(let D=0;D<30;D++){let F=(c+p)/2;s(F)>=e?p=F:c=F}return[{radius:p,count:e}]}let l=c=>{let p=t.next?t.next(c):NaN;return Math.max(c+o,Number.isFinite(p)?p:0)},d=[a];for(;;){let c=d[d.length-1];if(l(i)>c)break;let p=i,D=c;for(let F=0;F<30;F++){let E=(p+D)/2;l(E)<=c?p=E:D=E}d.push(p)}let m=[],h=e;for(let c=d.length-1;c>=0&&h>0;c--){let p=Math.min(h,s(d[c]));m.push({radius:d[c],count:p}),h-=p}let r=Math.max(a+o,t.hidden||0);for(;h>0;){let c=Math.min(h,Math.max(1,Math.floor(2*Math.PI*r/o)));m.push({radius:r,count:c}),h-=c,r+=o}return m}function Co(e,t,n){let o=new Map,i=t.length;if(i===0)return o;let a=e.x??0,s=e.y??0,l=t.map(D=>({id:D.id,theta:Math.atan2((D.y??0)-s,(D.x??0)-a)})).sort((D,F)=>D.theta-F.theta),d=n.filter(D=>D>0),m=d.reduce((D,F)=>D+F,0),h=[];d.forEach((D,F)=>{for(let E=0;E<D;E++)h.push({at:(E+(F+.5)/d.length)/D,ring:F})});for(let D=m;D<i;D++)h.push({at:(D-m+.5)/Math.max(i-m,1),ring:d.length-1});h.sort((D,F)=>D.at-F.at);let r=0,c=0;l.forEach((D,F)=>{let E=2*Math.PI*h[F].at;r+=Math.cos(D.theta-E),c+=Math.sin(D.theta-E)});let p=Math.hypot(r,c)>1e-9?Math.atan2(c,r):0;return l.forEach((D,F)=>{o.set(D.id,{angle:p+2*Math.PI*h[F].at,ring:Math.max(h[F].ring,0)})}),o}function Va(e=.1){let t=null,n=null,o=[],i=[0,0],s=yo(e,()=>t!==null&&n!==null,l=>{i[0]=0,i[1]=0;let d=t&&n&&l.fx==null?n.get(l.id):void 0;if(!d||!t)return i;let m=o[d.ring]??o[0]??0;return i[0]=(t.x??0)+Math.cos(d.angle)*m-(l.x??0),i[1]=(t.y??0)+Math.sin(d.angle)*m-(l.y??0),i},(l,d,m)=>Math.hypot(l,d)>m);return s.setRing=(l,d,m)=>{let h=l&&d&&d.size>0&&m.length>0&&m.every(r=>Number.isFinite(r)&&r>=0);t=h?l:null,n=h?d:null,o=h?m:[]},s}function Ro(e,t,n){let o=go(t.links,new Set,n.linkStrength),i=e.forceLink(t.links).distance(n.linkDistance).strength((F,E)=>o[E]),a=bo(()=>e.forceManyBody().strength(n.chargeStrength).distanceMin(30)),s=za(n.centreStrength),l=new Set,d=bo(()=>e.forceCollide(F=>Math.max(60,F.radius)).strength(.5)),m=Ya(),h=Va(),r=ja(),c=null,p=new Set,D=e.forceSimulation(t.nodes).force("charge",a).force("centre",s).force("link",i).force("collide",d).force("settle",m).force("ring",h).force("bounds",r);return D.isolate=(F,E=!0)=>{l=F,s.setFocus(l,null),m.setFactors(l,1,1),r.setBounds(l,c);let g=E?F:new Set;if(g.size===p.size&&[...g].every(P=>p.has(P)))return;p=g;let A=Xa(t.nodes,p);a.setGroups(A),d.setGroups(A),o=go(t.links,p,n.linkStrength),i.strength((P,C)=>o[C])},D.focusCentre=F=>{s.setFocus(l,F)},D.settle=(F,E)=>{m.setFactors(l,F,E)},D.focusBounds=F=>{c=F,r.setBounds(l,c)},D.focusOutOfBounds=(F=0)=>r.outside(F),D.focusRing=(F,E,g)=>{h.setRing(F,E,g)},D.focusOffRing=(F=0)=>h.outside(F),D}function Wt(e){return Math.min(e.margin,e.width/2,e.height/2)}function So(e,t,n){let o=Wt(e);return[H(t,o,e.width-o),H(n,o,e.height-o)]}function To(e,t,n){let o=Wt(e),i=1/0;return t>1e-9?i=Math.min(i,(e.width-o-e.cx)/t):t<-1e-9&&(i=Math.min(i,(e.cx-o)/-t)),n>1e-9?i=Math.min(i,(e.height-o-e.cy)/n):n<-1e-9&&(i=Math.min(i,(e.cy-o)/-n)),Math.max(i,1e-6)}function Lo(e,t){return Math.max(e==="focus"?.05:1,t)}function wo(e){return Lo(e.mode,e.magnification)}var wr={m:1,a:0};function Mo(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(wr.m=Lo(e.mode,t.magnification),wr.a=Math.min(1,t.amount),wr)}function sn(e,t){return e*t/((e-1)*t+1)}function Mr(e,t,n){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(n/t))}function Ht(e,t,n,o={x:0,y:0,scale:1}){let i=wo(e),a=Mo(e),s=t-e.cx,l=n-e.cy,d=Math.hypot(s,l);if(d<1e-9){let D=F=>F<1?1/F:F;return o.x=e.cx,o.y=e.cy,o.scale=a?he(D(i),D(a.m),a.a):D(i),o}let m=s/d,h=l/d,r=To(e,m,h),c=d/r,p;if(e.mode==="focus"){if(c=Math.min(c,1),p=sn(i,c),o.scale=Mr(i,c,p),a){let D=sn(a.m,c);p=he(p,D,a.a),o.scale=he(o.scale,Mr(a.m,c,D),a.a)}}else p=sn(i,c),o.scale=Mr(i,c,p);return o.x=e.cx+m*p*r,o.y=e.cy+h*p*r,o}function Un(e,t,n){let o=wo(e),i=t-e.cx,a=n-e.cy,s=Math.hypot(i,a);if(s<1e-9)return[e.cx,e.cy];let l=i/s,d=a/s,m=To(e,l,d),h,r=Mo(e);if(r){let c=Math.min(s/m,1),p=0,D=1;for(let F=0;F<40;F++){let E=(p+D)/2;he(sn(o,E),sn(r.m,E),r.a)<c?p=E:D=E}h=(p+D)/2}else if(e.mode==="focus"){let c=Math.min(s/m,1);h=c/(o-(o-1)*c)}else{let c=o>1?o/(o-1)*.999999999:1/0,p=Math.min(s/m,c);h=p/(o-(o-1)*p)}return[e.cx+l*h*m,e.cy+d*h*m]}function ln(e,t){return!(e>1+1e-9)||!(t>0)?1:H((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Bo(e,t){let n=Wt(e),o=H(t,0,1);return[e.cx-o*Math.max(e.cx-n,0),e.cy-o*Math.max(e.cy-n,0),e.cx+o*Math.max(e.width-n-e.cx,0),e.cy+o*Math.max(e.height-n-e.cy,0)]}function Br(e){return 2/3*e}function ko(e,t){return t>0?Ae(Br(t),t,e):1}function On(e,t,n,o,i,a){let s=Math.max(n-e,0,e-i),l=Math.max(o-t,0,t-a);return Math.hypot(s,l)}function kr(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var $a=.7;function Io(e,t){return t>0?1-Ae($a*t,t,e):1}function Po(e){return Math.min(16,.25*e)}function Ir(e,t,n){if(e*t>=0||!(n>0))return e;let o=H(t/n,-1,1);return e*(1-o*o)}var Xt=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var No=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Xt}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Go=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Uo=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Oo(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Wo}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var et=2048,Wo=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${et}, i / ${et}), 0);\n}`,Ho=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Xt}\n${Wo}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Xo=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,zo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Xt}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Yo=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,jo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Xt}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Vo=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,$o=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${Xt}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,qo=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Ko=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Xt}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Qo=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var dt=class{constructor(t,n=64){Rn(this,"stride",t);Rn(this,"data");Rn(this,"count",0);this.data=new Float32Array(t*n)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let n=new Float32Array(this.data.length*2);n.set(this.data),this.data=n}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},cn=13,Nr=4,Gr=8,Ur=9,Or=14,Wr=9,ni=0,Hr=1,Te=.001,qa=.8,Ka=5,Qa=10,Ja=.15,Za=[0,0,0,.25];function es(e){return Rr(e.light)>Rr(e.dark)?[...e.light,1]:Za}var Xr=24;function ri(e,t,n=0){if(e.count===0)return null;let o=e.data,i=1/0,a=1/0,s=-1/0,l=-1/0;for(let d=0;d<e.count*cn;d+=cn){let m=Math.max(o[d+5],o[d+6],n)+t;i=Math.min(i,Math.min(o[d+1],o[d+3])-m),s=Math.max(s,Math.max(o[d+1],o[d+3])+m),a=Math.min(a,Math.min(o[d+2],o[d+4])-m),l=Math.max(l,Math.max(o[d+2],o[d+4])+m)}return[i,a,s,l]}var ts=0,Jo=1,Zo=2,ns=3;function Pr(){return{glow:0,field:new dt(cn),cells:new dt(Nr),lines:new dt(Gr),arrows:new dt(Ur),nodes:new dt(Or)}}function zr(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Pr(),Pr(),Pr()],labels:new dt(Wr)}}function Yt(e){return Math.sqrt(Math.min(e,2))}var rs={hideScale:0,labelRadius:0};function us(e){let n=e*e-1;return Math.max(0,1+(1.70158+1)*n*n*n+1.70158*n*n)}function ui(e,t,n,o=rs){let i=Yt(t.k);for(let a of e){let s=a.screen;Ht(n,(a.sim.x??0)*t.k+t.x,(a.sim.y??0)*t.k+t.y,s),s.visibility=ko(s.scale,o.hideScale),s.scale*=i,s.labelRange=Io(Math.hypot(s.x-n.cx,s.y-n.cy),o.labelRadius);let l=a.reveal??1;l<1&&(s.visibility*=Ae(0,1,l),a.revealPop&&(s.scale*=us(l)))}}function Yr(e){return e<=1?e:Math.sqrt(e)}function oi(e,t,n,o,i=new Map){if(i.clear(),!(o>0))return i;for(let a of e){if(a.screen.visibility<=Te)continue;let s=Math.hypot(a.screen.x-t,a.screen.y-n)-mt(a);s>=o||i.set(a.sim.id,1-Ae(0,o,s))}return i}function jr(e,t,n){let o=new Set;for(let i of t)i.active=n!==null&&(i.source.sim.id===n||i.target.sim.id===n),i.active&&(o.add(i.source.sim.id),o.add(i.target.sim.id));n!==null&&o.add(n);for(let i of e)i.active=o.has(i.sim.id);return o}function ii(e,t,n){let o=!1,i=a=>{let s=a.active?1:0,l=bt(a.highlight??0,s,n);a.highlight=l,l!==s&&(o=!0)};for(let a of e)i(a);for(let a of t)i(a);return o}function bt(e,t,n){return n<1?e<t?Math.min(t,e+n):Math.max(t,e-n):t}function zt(e){return e.highlight===void 0?e.active?1:0:Ae(0,1,e.highlight)}function os(e,t){let n=1-H(t,0,1);return e?[0,n,1]:[n<1-Te?1:0,n,0]}function mt(e){return e.sim.radius*e.screen.scale}function Vr(e,t,n){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,n-e.screen.y)<mt(e)+4}function ai(e,t,n,o=()=>!0){let i=null,a=1/0;for(let s of e){if(!o(s)||!Vr(s,t,n))continue;let l=Math.hypot(t-s.screen.x,n-s.screen.y);l<a&&(i=s,a=l)}return i}function $r(e,t,n,o=null){return o&&Vr(o,t,n)?o:ai(e,t,n)}function is(e,t,n,o,i,a){let s=i-n,l=a-o,d=s*s+l*l,m=d>0?H(((e-n)*s+(t-o)*l)/d,0,1):0;return Math.hypot(e-(n+m*s),t-(o+m*l))}function as(e,t,n){let o=1/0;for(let i of e){if(!i.active)continue;let a=i.source.screen,s=i.target.screen;a.visibility<.5&&s.visibility<.5||(o=Math.min(o,is(t,n,a.x,a.y,s.x,s.y)))}return o}function si(e,t,n,o,i,a){return!i||!(a>0)||Vr(i,n,o)||!(as(t,n,o)<=a)?$r(e,n,o,i):ai(e,n,o,s=>s.active&&s!==i)??i}function li(e,t=zr()){let{nodes:n,links:o,hoveredId:i,options:a,palette:s}=e,l=H(e.hoverAmount??(i!==null?1:0),0,1),d=C=>t.layers[C.active?Zo:Jo],m=(C,B)=>{let k=os(C.active,zt(C));for(let S=0;S<ns;S++){let v=k[S];v>Te&&B(t.layers[S],v)}};t.labelColor=s.dark;let h=e.labelClip;t.labelClip=h&&h.radius>0?[h.x,h.y,h.radius]:[0,0,0];for(let C of t.layers)C.field.reset(),C.cells.reset(),C.lines.reset(),C.arrows.reset(),C.nodes.reset();t.labels.reset();let r=qa*l,c=C=>a.focusOnHover?r*(1-zt(C)):0,p=In(s.lightgray,s.light,r),D=In(s.gray,s.light,r),F=(C,B,k)=>gt(C,B,p,s.gray,zt(k)),E=(C,B,k)=>gt(C,B,D,s.gray,zt(k));if(a.organic){let C=a.organicStyle==="cells"?"cells":"goo";t.membrane={style:C,blend:Ka*a.organicBlend,edgeWidth:Math.max(a.linkThickness,.5)/2,wall:es(s)},t.lineHalfWidth=0,t.layers[ts].glow=0,t.layers[Jo].glow=a.organicGlow,t.layers[Zo].glow=0;let B=C==="cells",k=B?Math.max(0,a.cellSize??Qa):0,S=In(s.lightgray,s.gray,.3);for(let v of n){let R=v.screen.visibility;if(R<=Te)continue;let y=c(v),w=mt(v)+k;m(v,(X,x)=>{let T=X.field.alloc(),j=X.field.data;if(j[T]=0,j[T+1]=v.screen.x,j[T+2]=v.screen.y,j[T+3]=v.screen.x,j[T+4]=v.screen.y,j[T+5]=w,j[T+6]=w,j[T+10]=R,j[T+11]=R,j[T+12]=x,!B){gt(j,T+7,v.stroke,s.light,y);return}gt(j,T+7,p,S,zt(v));for(let ge=0;ge<3;ge++){let He=he(v.stroke[ge],s.light[ge],y);j[T+7+ge]=he(j[T+7+ge],He,Ja)}let Q=X.cells.alloc(),oe=X.cells.data;oe[Q]=v.screen.x,oe[Q+1]=v.screen.y,oe[Q+2]=w*R,oe[Q+3]=0})}for(let v of o){if(!v.drawLine)continue;let R=v.source,y=v.target;R.screen.visibility<=Te&&y.screen.visibility<=Te||m(v,({field:w},X)=>{let x=w.alloc(),T=w.data;T[x]=1,T[x+1]=R.screen.x,T[x+2]=R.screen.y,T[x+3]=y.screen.x,T[x+4]=y.screen.y,T[x+5]=mt(R)*.55,T[x+6]=mt(y)*.55,F(T,x+7,v),T[x+10]=R.screen.visibility,T[x+11]=y.screen.visibility,T[x+12]=X})}}else if(t.membrane=null,t.lineHalfWidth=a.linkThickness/2,a.linkThickness>0)for(let C of o){if(!C.drawLine)continue;let B=Math.min(C.source.screen.visibility,C.target.screen.visibility);if(B<=Te)continue;let k=d(C).lines,S=k.alloc(),v=k.data;v[S]=C.source.screen.x,v[S+1]=C.source.screen.y,v[S+2]=C.target.screen.x,v[S+3]=C.target.screen.y,F(v,S+4,C),v[S+7]=B}if(a.arrows){let C=2*Math.sqrt(a.linkThickness);for(let B of o){let k=B.source.screen,S=B.target.screen,v=Math.min(k.visibility,S.visibility);if(v<=Te)continue;let R=S.x-k.x,y=S.y-k.y,w=Math.hypot(R,y),X=mt(B.target)+1;if(!(w>X+4*C))continue;let x=R/w,T=y/w,j=d(B).arrows,Q=j.alloc(),oe=j.data;oe[Q]=S.x-x*X,oe[Q+1]=S.y-T*X,oe[Q+2]=x,oe[Q+3]=T,oe[Q+4]=C,E(oe,Q+5,B),oe[Q+8]=v}}let g=i===null?void 0:n.find(C=>C.sim.id===i);for(let C of n)C!==g&&ei(d(C).nodes,C,c(C),s.light);g&&ei(d(g).nodes,g,c(g),s.light);let A=H(e.labelOpacity??1,0,1);if(A<=Te&&!n.some(C=>(C.labelPin??0)>Te))return t;let P=e.fadeHiddenLabels===!0;for(let C of n)C!==g&&ti(t,C,a,l,A,e.bounds,P);return g&&ti(t,g,a,l,A,e.bounds,P),t}function ei(e,t,n,o){let i=t.screen.visibility;if(i<=Te)return;let a=mt(t),s=e.alloc(),l=e.data;l[s]=t.screen.x,l[s+1]=t.screen.y,l[s+2]=a,l[s+3]=t.shape,gt(l,s+4,t.fill,o,n),gt(l,s+7,t.stroke,o,n),l[s+10]=a*t.strokeFactor,l[s+11]=i,l[s+12]=n,l[s+13]=ci(t)?t.imageLayer:-1}function ci(e){return e.imageLayer!=null&&e.imageLayer>=0}function ti(e,t,n,o,i,a,s=!1){if(ci(t))return;let l=zt(t),d=H(t.labelPin??0,0,1)*(1-o*(1-l)),m=Yr(t.screen.scale),h=l<1&&o<1?Fo(t.screen.scale,n.textFadeThreshold)*t.screen.visibility*(1-o):0,r=Math.max(t.screen.labelRange*i*he(h,s?t.screen.visibility:1,l),d*t.screen.visibility);if(r<=Te)return;let c=Math.max(l,d),p=c>0?he(m,Math.max(m,1),c):m;ss(e,t,p,r,a,d>Te)}function ss(e,t,n,o,i,a=!1){let s=t.label;if(!s||s.w<=0)return;let l=s.w*n,d=s.h*n,m=mt(t),h=t.screen.x-l/2,r=t.screen.y+m+5*n;if(i){let g=i.padding;h=H(h,g,Math.max(g,i.width-g-l)),r+d>i.height-g&&(r=t.screen.y-m-5*n-d),r=Math.max(r,g)}let[c,p,D]=e.labelClip;if(!a&&D>0&&On(c,p,h,r,h+l,r+d)>=D)return;let F=e.labels.alloc(),E=e.labels.data;E[F]=h,E[F+1]=r,E[F+2]=l,E[F+3]=d,E[F+4]=s.u0,E[F+5]=s.v0,E[F+6]=s.u1,E[F+7]=s.v1,E[F+8]=a?-o:o}var pi=2,cs=1,fs=new Uint32Array(4),ds=new Float32Array([1]),fi=5,di=["u_size"];function ms(e,t,n){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let i=[];for(let[a,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,n]]){let l=e.createShader(a);if(!l)throw new Error("could not create a WebGL shader");e.shaderSource(l,s),e.compileShader(l),e.attachShader(o,l),i.push(l)}return e.linkProgram(o),{program:o,shaders:i}}function hs(e,t,n){return t?n.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function ps(e,t){for(let n of t)if(!e.getProgramParameter(n.program,e.LINK_STATUS)&&!e.isContextLost()){let o=n.shaders.map(i=>e.getShaderInfoLog(i)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(n.program),...o].join(`\n`))}for(let n of t){for(let o of n.names)n.u[o]=e.getUniformLocation(n.program,o);for(let o of n.shaders)e.deleteShader(o);n.shaders=[]}}function mi(e,t,n,o){let i=[];function a(k){let S=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,S),e.bufferData(e.ARRAY_BUFFER,new Float32Array(k),e.STATIC_DRAW),i.push(S),S}let s=a([-1,-1,1,-1,-1,1,1,1]),l=a([0,0,1,0,0,1,1,1]),d=a([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),m=[];function h(k,S,v){let{program:R,shaders:y}=ms(e,k,S),w={program:R,vao:e.createVertexArray(),u:{},names:v,shaders:y};return m.push(w),w}function r(k,S){e.bindVertexArray(k),e.bindBuffer(e.ARRAY_BUFFER,S),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function c(k,S,v,R,y,w){let X=h(k,S,[...di,...w]);r(X.vao,v);let x=e.createBuffer();i.push(x),e.bindBuffer(e.ARRAY_BUFFER,x);for(let[T,j,Q]of y)e.enableVertexAttribArray(T),e.vertexAttribPointer(T,j,e.FLOAT,!1,R*4,Q*4),e.vertexAttribDivisor(T,1);return e.bindVertexArray(null),{...X,instances:x}}let p=c(zo,Yo,s,Gr,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),D=c(jo,Vo,d,Ur,[[1,4,0],[2,1,4],[3,4,5]],[]),F=c($o,qo,s,Or,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),E=c(Ko,Qo,l,Wr,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),g=e.createTexture();e.bindTexture(e.TEXTURE_2D,g),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let A=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,A),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function P(k,S=e.NEAREST){let v=e.createTexture();return e.bindTexture(e.TEXTURE_2D,v),e.texStorage2D(e.TEXTURE_2D,1,k,t,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,S),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,S),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),v}function C(){let k=[P(e.R32UI),P(e.R32UI)],S=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,S),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,n);let v=!0,R=k.map(w=>{let X=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,X),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,w,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,S),v&&(v=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),X});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!v){for(let w of R)e.deleteFramebuffer(w);for(let w of k)e.deleteTexture(w);return e.deleteRenderbuffer(S),null}let y=h(Ho,Xo,[...di,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return r(y.vao,s),e.bindVertexArray(null),{pass:y,ids:k,fbos:R,depth:S,data:[]}}let B=null;if(o&&e.getExtension("EXT_color_buffer_float")){let k=P(e.RGBA16F,e.LINEAR),S=P(e.R16F,e.LINEAR),v=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,v),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,k,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,S,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let R=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),R){let y=c(No,Go,s,cn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),w=o==="cells"?C():null,X=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];w&&X.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let x=h(Uo,Oo(!!w),X);B={field:y,fbo:v,texture:k,opacity:S,composite:x,cells:w}}else e.deleteFramebuffer(v),e.deleteTexture(k),e.deleteTexture(S)}return{buffers:i,programs:m,unchecked:!0,membrane:B,line:p,arrow:D,node:F,label:E,atlas:g,images:A}}function hi(e,t){for(let i of t.buffers)e.deleteBuffer(i);let n=t.membrane;for(let i of t.programs){e.deleteProgram(i.program),e.deleteVertexArray(i.vao);for(let a of i.shaders)e.deleteShader(a)}n&&(e.deleteFramebuffer(n.fbo),e.deleteTexture(n.texture),e.deleteTexture(n.opacity));let o=n?.cells;if(o){for(let i of o.fbos)e.deleteFramebuffer(i);for(let i of o.ids)e.deleteTexture(i);for(let i of o.data)i&&e.deleteTexture(i.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function vi(e,t,n,o,i){let a=Math.max(1,Math.round(t*o)),s=Math.max(1,Math.round(n*o)),l=Math.min(o,cs),d=Math.max(1,Math.round(t*l)),m=Math.max(1,Math.round(n*l));e.width=a,e.height=s,e.style.width=t+"px",e.style.height=n+"px";let h=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!h)return null;let r=h,c=r.getExtension("KHR_parallel_shader_compile"),p=mi(r,d,m,i),D=null,F=0,E=[],g=[],A=!1;function P(){!p||!D||(r.bindTexture(r.TEXTURE_2D,p.atlas),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,D),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.generateMipmap(r.TEXTURE_2D),C(r.TEXTURE_2D))}function C(x){r.texParameteri(x,r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR),r.texParameteri(x,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(x,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(x,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}let B=1;function k(){let x=p;if(!x||F===0||E.length===0)return;g.length!==E.length&&(r.deleteTexture(x.images),x.images=r.createTexture(),r.bindTexture(r.TEXTURE_2D_ARRAY,x.images),B=Math.floor(Math.log2(F))+1,r.texStorage3D(r.TEXTURE_2D_ARRAY,B,r.RGBA8,F,F,E.length),C(r.TEXTURE_2D_ARRAY),g=E.map(()=>null)),r.bindTexture(r.TEXTURE_2D_ARRAY,x.images),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let T=!1;E.forEach((j,Q)=>{!j||j===g[Q]||(r.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,Q,F,F,1,r.RGBA,r.UNSIGNED_BYTE,j),g[Q]=j,T=!0)}),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),T&&r.generateMipmap(r.TEXTURE_2D_ARRAY)}function S(x){x.preventDefault(),p=null}function v(){if(!A)try{p=mi(r,d,m,i),g=[],P(),k(),X.onRestored?.()}catch(x){console.error("[Graph] Could not restore WebGL:",x)}}e.addEventListener("webglcontextlost",S),e.addEventListener("webglcontextrestored",v);function R(x,T){r.bindBuffer(r.ARRAY_BUFFER,x.instances),r.bufferData(r.ARRAY_BUFFER,T.view(),r.DYNAMIC_DRAW)}function y(x){r.useProgram(x.program),r.uniform2f(x.u.u_size??null,t,n)}function w(x,T,j){if(!x.every(Number.isFinite))return[0,0,T,j];let Q=T/t,oe=j/n,ge=Math.max(0,Math.floor(x[0]*Q)-1),He=Math.min(T,Math.ceil(x[2]*Q)+1),tt=Math.max(0,Math.floor(x[1]*oe)-1),nt=Math.min(j,Math.ceil(x[3]*oe)+1);return He<=ge||nt<=tt?null:[ge,j-nt,He-ge,nt-tt]}let X={get organicSupported(){return!!p?.membrane},maxTextureSize:Math.min(4096,r.getParameter(r.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,r.getParameter(r.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(x){D=x,P()},setImages(x,T){x!==F&&(g=[]),F=x,E=T.slice(),k()},ready(){if(A||!p||r.isContextLost()||!p.unchecked)return!0;if(!hs(r,c,p.programs))return!1;p.unchecked=!1;try{ps(r,p.programs)}catch(x){throw hi(r,p),p=null,x}return!0},render(x){if(A||!p||r.isContextLost()||!X.ready())return;let T=p,j=1/o;r.viewport(0,0,a,s),r.bindFramebuffer(r.FRAMEBUFFER,null),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT),r.enable(r.BLEND);let Q=x.membrane,oe=Math.max(Q?.blend??0,.001);function ge(z,te,V){let Ce=Math.max(1,Math.ceil(V.count/et)),Z=z.data[te];(!Z||Z.rows<Ce)&&(Z&&r.deleteTexture(Z.texture),Z={texture:r.createTexture(),rows:Math.max(Ce,2*(Z?.rows??0))},z.data[te]=Z,r.bindTexture(r.TEXTURE_2D,Z.texture),r.texImage2D(r.TEXTURE_2D,0,r.RGBA32F,et,Z.rows,0,r.RGBA,r.FLOAT,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST)),r.bindTexture(r.TEXTURE_2D,Z.texture);let pe=Math.floor(V.count/et),Xe=V.count-pe*et;if(pe>0&&r.texSubImage2D(r.TEXTURE_2D,0,0,0,et,pe,r.RGBA,r.FLOAT,V.data,0),Xe>0){let Le=pe*et*Nr;r.texSubImage2D(r.TEXTURE_2D,0,0,pe,Xe,1,r.RGBA,r.FLOAT,V.data,Le)}return Z.texture}function He(z,te,V){let Ce=ge(z,V,te.cells),Z=z.pass;r.disable(r.BLEND),r.enable(r.DEPTH_TEST),r.depthFunc(r.LESS),y(Z),r.uniform1i(Z.u.u_cells??null,2),r.uniform1i(Z.u.u_first??null,3),r.uniform1f(Z.u.u_reach??null,Xr),r.uniform1f(Z.u.u_depthScale??null,.5/(t+n)**2),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,Ce),r.bindVertexArray(Z.vao);for(let pe of[0,1])r.bindFramebuffer(r.FRAMEBUFFER,z.fbos[pe]),r.clearBufferuiv(r.COLOR,0,fs),r.clearBufferfv(r.DEPTH,0,ds),te.cells.count!==0&&(r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,z.ids[pe===0?1:0]),r.uniform1f(Z.u.u_skipFirst??null,pe),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,te.cells.count));return r.disable(r.DEPTH_TEST),r.enable(r.BLEND),Ce}function tt(z,te,V){if(!Q)return;let Ce=7*oe+2,Z=ri(te.field,Ce,Q.edgeWidth),pe=Z&&w(Z,a,s),Xe=Z&&w(Z,d,m);if(!pe||!Xe)return;r.enable(r.SCISSOR_TEST),r.viewport(0,0,d,m),r.scissor(Xe[0],Xe[1],Xe[2],Xe[3]),r.bindFramebuffer(r.FRAMEBUFFER,z.fbo),r.clear(r.COLOR_BUFFER_BIT);let Le=z.field;R(Le,te.field),y(Le),r.uniform1f(Le.u.u_pad??null,Ce),r.uniform1f(Le.u.u_blend??null,oe),r.uniform1f(Le.u.u_edge??null,Q.edgeWidth),r.blendFunc(r.ONE,r.ONE),r.bindVertexArray(Le.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,te.field.count);let Ie=z.cells,xt=Ie?He(Ie,te,V):null;r.bindFramebuffer(r.FRAMEBUFFER,null),r.viewport(0,0,a,s),r.scissor(pe[0],pe[1],pe[2],pe[3]),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA);let _e=z.composite;r.useProgram(_e.program),r.uniform2f(_e.u.u_canvas??null,a,s),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,z.texture),r.uniform1i(_e.u.u_field??null,0),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,z.opacity),r.uniform1i(_e.u.u_opacity??null,1),r.uniform1f(_e.u.u_blend??null,oe),r.uniform1f(_e.u.u_dpr??null,o),r.uniform1f(_e.u.u_glow??null,te.glow),Ie&&xt&&(r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,xt),r.uniform1i(_e.u.u_cells??null,2),r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,Ie.ids[0]),r.uniform1i(_e.u.u_first??null,3),r.activeTexture(r.TEXTURE4),r.bindTexture(r.TEXTURE_2D,Ie.ids[1]),r.uniform1i(_e.u.u_second??null,4),r.uniform2f(_e.u.u_size??null,t,n),r.uniform1f(_e.u.u_wall??null,Q.edgeWidth),r.uniform4f(_e.u.u_wallTint??null,...Q.wall),r.uniform1f(_e.u.u_reach??null,Xr)),r.bindVertexArray(_e.vao),r.drawArrays(r.TRIANGLES,0,3),r.disable(r.SCISSOR_TEST)}function nt(z,te){if(z.field.count>0&&T.membrane&&tt(T.membrane,z,te),r.blendFunc(r.ONE,r.ONE_MINUS_SRC_ALPHA),z.lines.count>0){let V=T.line;R(V,z.lines),y(V),r.uniform1f(V.u.u_halfWidth??null,x.lineHalfWidth),r.uniform1f(V.u.u_aa??null,j),r.bindVertexArray(V.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,z.lines.count)}if(z.arrows.count>0){let V=T.arrow;R(V,z.arrows),y(V),r.bindVertexArray(V.vao),r.drawArraysInstanced(r.TRIANGLES,0,6,z.arrows.count)}if(z.nodes.count>0){let V=T.node;R(V,z.nodes),y(V),r.uniform1f(V.u.u_aa??null,j),r.activeTexture(r.TEXTURE0+fi),r.bindTexture(r.TEXTURE_2D_ARRAY,T.images),r.uniform1i(V.u.u_images??null,fi),r.bindVertexArray(V.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,z.nodes.count)}}if(x.layers.forEach(nt),x.labels.count>0&&D){let z=T.label;R(z,x.labels),y(z),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,T.atlas),r.uniform1i(z.u.u_atlas??null,0);let te=x.labelColor;r.uniform3f(z.u.u_color??null,te[0],te[1],te[2]);let V=x.labelClip;r.uniform4f(z.u.u_clip??null,V[0],V[1],V[2],Po(V[2])),r.bindVertexArray(z.vao),r.drawArraysInstanced(r.TRIANGLE_STRIP,0,4,x.labels.count)}r.bindVertexArray(null),r.disable(r.BLEND)},destroy(){A||(A=!0,e.removeEventListener("webglcontextlost",S),e.removeEventListener("webglcontextrestored",v),p&&!r.isContextLost()&&hi(r,p),p=null,r.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return X}var Di="static/graphExternalLinks",_i="static/graphConfig",Fi="static/graphLinkImages";function gi(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,n=.01,o=.1,i=1.8,a=1,s=.5,l=.5,d=.12,m=.02,h=1e3/60;function r(g,A){return typeof g=="number"&&isFinite(g)?g:A}function c(g){var A=Array.isArray(g)?g[0]:g,P=Array.isArray(g)?g[1]:g;return A>0&&P>0?[A/2,P/2]:null}function p(){var g=eo(),A=Cr();return A&&g.startsWith(A.replace(/^\\//,""))&&(g=g.slice(A.replace(/^\\//,"").length),g.startsWith("/")&&(g=g.slice(1))),g}function D(g){var A=document.querySelector(\'script[src="\'+g+\'"]\');return A?Promise.resolve():new Promise(function(P,C){var B=document.createElement("script");B.src=g,B.crossOrigin="anonymous",B.onload=P,B.onerror=C,document.head.appendChild(B)})}function F(g,A){g.textContent=A,g.style.display="flex",g.style.alignItems="center",g.style.justifyContent="center",g.style.color="var(--gray)",g.style.fontSize="0.9rem"}D("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){E()}).catch(function(g){console.error("[Graph] Failed to load libraries:",g);for(var A=document.querySelectorAll(".graph-container"),P=0;P<A.length;P++)F(A[P],"Graph could not load. Check your network connection.")});function E(){var g=window.d3;if(!g){console.error("[Graph] Libraries not loaded");return}var A="graph-visited",P="graph-hide-tags",C=!1;try{C=localStorage.getItem(P)==="true"}catch{}function B(L){C=L;try{localStorage.setItem(P,L?"true":"false")}catch{}}function k(){qr(),Ie()&&xt()}var S=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function v(L,ee){var N=document.createElement("button");N.type="button",N.className="graph-tags-toggle",N.innerHTML=S,N.setAttribute("aria-pressed",ee?"true":"false"),N.setAttribute("aria-label","Hide tags"),N.title=ee?"Show tags":"Hide tags",N.addEventListener("click",function(){B(!C),k()}),L.appendChild(N)}var R=new Map;function y(L,ee){return R.has(L)||R.set(L,fetch(kn(L+".json")).then(function(N){return N.ok?N.json():{}}).catch(function(N){return console.warn("[Graph] Could not load "+ee+":",N),{}})),R.get(L)}function w(L){return/^https?:\\/\\//i.test(L)?L:kn(L)}function X(){return new Set(JSON.parse(localStorage.getItem(A)||"[]"))}function x(L){var ee=X();ee.add(L),localStorage.setItem(A,JSON.stringify(Array.from(ee)))}function T(L,ee){if(!L)return ee;var N=document.createElement("div");N.style.color=L,N.style.position="absolute",N.style.visibility="hidden",document.body.appendChild(N);var G=getComputedStyle(N).color;return N.remove(),G||ee}function j(L){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(L).catch(function(){}),new Promise(function(ee){setTimeout(ee,1500)})])}async function Q(L,ee,N,G){var Et=!!G;G=G||{};var Pe=ft(ee);Pe===""&&(Pe="index");var Wn=X();to(L);function Ve(){return N!==void 0&&N!==He}if(Ve())return function(){};var be=JSON.parse(L.dataset.cfg||"{}");if(G.baseConfig==="global"||G.baseConfig==="local"){var bi=await y(_i,"the graph settings");if(Ve())return function(){};var Hn=bi[G.baseConfig==="local"?"localGraph":"globalGraph"];Hn&&typeof Hn=="object"?be=gi(Hn,be):console.warn("[Graph] No graph settings to start from; using the defaults.")}var $e=be.display||{},xi=be.forces||{},Ei=be.drag,jt=be.hover!==!1,Kr=be.tapAction==="select",yi=r(be.scale,1),Ai=r(be.fontSize,.6),Ci=!!be.focusOnHover;function fe(u,f=-1/0,_=1/0){return H(r($e[u],Gn[u]),f,_)}function Qr(u){return typeof $e[u]=="boolean"?$e[u]:Gn[u]}function ht(u){return r(xi[u],vo[u])}var Vt={organic:Qr("organic"),organicStyle:$e.organicStyle==="goo"||$e.organicStyle==="cells"?$e.organicStyle:Gn.organicStyle,cellSize:fe("cellSize",0,60),organicBlend:fe("organicBlend",.05,10),organicGlow:fe("organicGlow",0,1),linkThickness:fe("linkThickness",0),arrows:Qr("arrows"),textFadeThreshold:fe("textFadeThreshold"),focusOnHover:Ci},Ri=getComputedStyle(document.documentElement),Jr=Ri.getPropertyValue("--bodyFont").trim()||"sans-serif",Xn=Ai*15,Si=j(Xn+"px "+Jr),Ti=be.showExternalLinks!==!1?y(Di,"external links"):Promise.resolve({}),Li=be.showLinkImages!==!1?y(Fi,"link images"):Promise.resolve({}),zn;try{var Zr=await fetchData;zn=new Map;for(var eu in Zr)zn.set(ft(eu),Zr[eu])}catch(u){return console.error("[Graph] Error loading data:",u),function(){}}var tu=!Et&&!!be.showTags&&be.tagToggle!==!1,nu=tu&&C,wi=await Ti||{},Mi=await Li||{};if(Ve())return function(){};for(var Fe=xo({data:zn,externalLinks:wi,slug:Pe,depth:be.depth,showTags:!!be.showTags,hideTags:nu,removeTags:be.removeTags||[],nodeSize:fe("nodeSize",0),linkImages:Mi,imageSize:fe("imageSize",.5,5)}),pt=new Map,dn=0;dn<Fe.nodes.length;dn++)pt.set(Fe.nodes[dn].id,Fe.nodes[dn]);var ze=null;if(Array.isArray(G.initial)&&(ze=new Set(G.initial.filter(function(u){return pt.has(u)}))),G.positions)for(var ru in G.positions){var Yn=pt.get(ru),$t=G.positions[ru];Yn&&$t&&isFinite($t[0])&&isFinite($t[1])&&(Yn.x=$t[0],Yn.y=$t[1])}function rt(u){return ze===null||ze.has(u)}function Bi(){return ze===null?Fe:{nodes:Fe.nodes.filter(function(u){return ze.has(u.id)}),links:Fe.links.filter(function(u){return ze.has(u.source.id)&&ze.has(u.target.id)}),linkKeys:Fe.linkKeys}}var yt=Math.max(0,ht("linkDistance")),ki={centreStrength:Tr(ht("centreForce")),chargeStrength:Do(ht("repelForce")),linkStrength:Tr(ht("linkForce")),linkDistance:yt};if(await Si,Ve())return function(){};var qe={};function uu(){var u=getComputedStyle(document.documentElement);function f(_,b){return no(T(u.getPropertyValue(_).trim(),b))}qe.secondary=f("--secondary","#c792ea"),qe.tertiary=f("--tertiary","#82aaff"),qe.gray=f("--gray","#6c6c6c"),qe.lightgray=f("--lightgray","#d4d4d4"),qe.dark=f("--dark","#1a1a1a"),qe.light=f("--light","#f5f5f5")}uu();var ae=L.offsetWidth,se=L.offsetHeight||250,jn=Math.min(window.devicePixelRatio||1,pi),re=document.createElement("canvas");re.style.display="block",re.style.touchAction="none",L.appendChild(re);var Ne=null;try{Ne=vi(re,ae,se,jn,Vt.organic?Vt.organicStyle:null)}catch(u){console.error("[Graph] Could not set up WebGL2:",u)}if(!Ne)return re.remove(),F(L,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Vt.organic=Vt.organic&&Ne.organicSupported,tu&&v(L,nu);var ue=$e.lens==="focus"||$e.lens==="scroll"?$e.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Vn=jt&&ue==="focus",$n=fe("lensMagnification",1,16),Re=$n,qn=fe("lensReach",0),Kn=fe("lensPull",0,.9),ou=qn>0?1-Kn:1,iu=fe("lensTransition",0),vt=fe("lensSpread",0,200),Ii=fe("hoverLinkSlack",0),au=fe("hoverShift",0,4),Pi=fe("hoverFade",0),Ni=Math.max(0,ht("hoverRestHold")),Gi=Math.max(0,ht("hoverFocusHold")),su=Math.max(0,ht("hoverSettleFade")),lu=fe("lensLinkPull",0,.9),Ui=fe("lensLinkPullRadius",0),Oi=Math.min(.9,lu*i),mn=fe("lensInset",0,Math.min(ae,se)/3),At={hideScale:fe("lensHideScale",0,1),labelRadius:fe("lensLabelRadius",0)},Wi=1-fe("lensSmoothing",0,.95),Qn=ln(Re,a),Hi=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Ct=!1,hn=0,cu=po(Fe.nodes.map(function(u){return u.text}),Xn,Jr,jn,Ne.maxTextureSize,Yr(Re*Yt(2)),fe("labelWidth",0)*Xn);Ne.setLabelAtlas(cu.canvas);function Jn(u){var f=qe[u.tint];u.stroke=f,u.fill=u.hollow||u.imageLayer!=null?qe.light:f}for(var pn=[],ut=new Map,vn=0;vn<Fe.nodes.length;vn++){var Ke=Fe.nodes[vn],fu=Ke.tag||Ke.external,Zn={sim:Ke,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:Ke.external?Hr:ni,tint:Ke.id===Pe||Ke.external?"secondary":Wn.has(Ke.id)||Ke.tag?"tertiary":"gray",hollow:fu,fill:null,stroke:null,strokeFactor:fu?.25:0,label:cu.rects[vn],active:!1,highlight:0,labelPin:0,reveal:1};Jn(Zn),pn.push(Zn),ut.set(Ke.id,Zn)}for(var Rt=pn.filter(function(u){return!!u.sim.image}).slice(0,Ne.maxImageLayers),er=0,tr=0;tr<Rt.length;tr++)er=Math.max(er,Rt[tr].sim.radius);var du=co(er*Re*Yt(2),jn,Rt.length),nr=Rt.map(function(){return null}),Dn=!1;Rt.forEach(function(u,f){mo(w(u.sim.image)).then(function(_){if(!(un||!_)){var b=fo(_,du,{shape:u.shape===Hr?"diamond":"disc",ring:d});b&&(nr[f]=b,Dn=!0,Gt())}})});function Xi(){Ne.setImages(du,nr),Rt.forEach(function(u,f){nr[f]&&(u.imageLayer=f,u.strokeFactor=d,Jn(u))})}for(var rr=0,ur=0;ur<Fe.nodes.length;ur++)rr=Math.max(rr,Fe.nodes[ur].radius);var zi=Fe.links.map(function(u){var f=Fe.linkKeys.has(u.target.id+`\n`+u.source.id);return{source:ut.get(u.source.id),target:ut.get(u.target.id),drawLine:!(f&&u.source.id.localeCompare(u.target.id)<0),active:!1,highlight:0}}),St,we,xe,Ye;function mu(){St=Bi(),we=St.nodes,xe=pn.filter(function(u){return rt(u.sim.id)}),Ye=zi.filter(function(u){return rt(u.source.sim.id)&&rt(u.target.sim.id)})}var ne,hu,Tt,_n,or;function pu(){ne=Ro(g,St,ki),ne.stop(),hu=ne.force("link"),Tt=St.links.map(function(){return yt}),_n=Tt.slice(),or=!0}mu(),pu();var I={mode:ue,width:ae,height:se,margin:mn,cx:ae/2,cy:se/2,magnification:ue==="focus"?1:Re,mix:ue==="focus"?{magnification:Re,amount:0}:null},qt=[ae/2,se/2],ot=1,je=null,Lt=ue==="focus"?0:1,wt=Lt,Kt=new Map,Dt=!0,U={k:1,x:ae/2,y:se/2},Qt=!0,Ee=null,de=[0,0],Ge=null;function Fn(){for(var u={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},f=0;f<we.length;f++){var _=we[f];_.x<u.minX&&(u.minX=_.x),_.x>u.maxX&&(u.maxX=_.x),_.y<u.minY&&(u.minY=_.y),_.y>u.maxY&&(u.maxY=_.y)}return u}function Jt(){var u=Fn();return isFinite(u.minX)?[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2]:[0,0]}function vu(u,f){var _=2*(mn+Math.min(f,Math.min(ae,se)/8)),b=Math.max(ae-_,1)/Math.max(u.maxX-u.minX,1),M=Math.max(se-_,1)/Math.max(u.maxY-u.minY,1);return H(Math.min(b,M,1)*yi,e,t)}var Du=!!G.stableFit;function Yi(u){var f=Math.max(ae/2-mn,1),_=Math.max(se/2-mn,1);return{minX:Math.min(isFinite(u.minX)?u.minX:0,-f),minY:Math.min(isFinite(u.minY)?u.minY:0,-_),maxX:Math.max(isFinite(u.maxX)?u.maxX:0,f),maxY:Math.max(isFinite(u.maxY)?u.maxY:0,_)}}function ir(){var u=Fn();if(Du&&(u=Yi(u)),!isFinite(u.minX))return{k:1,x:ae/2,y:se/2};var f=vu(u,0);f=vu(u,rr*Yt(f));var _=ue==="scroll"&&Ee?Ee:[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2];return{k:f,x:ae/2-f*_[0],y:se/2-f*_[1]}}function ji(u){var f=Qt?1:Sr(Wi,u),_=Qt?1:u/iu,b=!1,M=.15;if(je&&(je.t=Qt?1:bt(je.t,1,u/je.ms),Vi(he(je.from,je.to,Ae(0,1,je.t))),je.t>=1&&(je=null,ye&&hr()),b=!0),Qt)U=ir(),b=!0;else if(ue==="scroll"){if(Ge&&!J){var O=Ee||Jt(),Y=Fu(Ge.at()),q=he(O[0],Y[0],f),W=he(O[1],Y[1],f);Ee=[q,W],Math.hypot(Y[0]-q,Y[1]-W)*U.k*Re<.5&&(Ee=Ge.release?null:Y,Ge.hold||(Ge=null))}var K=ye?U.k:he(U.k,ir().k,M),le=Ee||Jt();b=_u(K,ae/2-K*le[0],se/2-K*le[1])}else if(!(De||ve!==null&&!Be)){var $=ir(),ie=he(U.k,$.k,M);b=_u(ie,he(U.x,$.x,M),he(U.y,$.y,M))}if(ue==="focus"){var We=So(I,qt[0],qt[1]),Se=De?1:f,ke=he(I.cx,We[0],Se),lt=he(I.cy,We[1],Se),Ft=he(I.magnification,ot,f);(Math.abs(Ft-ot)<.001||Lt>=1)&&(Ft=ot);var ku=bt(Lt,wt,_);(Math.abs(ke-I.cx)>.01||Math.abs(lt-I.cy)>.01||ku!==Lt||Ft!==I.magnification)&&(b=!0),I.cx=ke,I.cy=lt,Lt=ku,I.magnification=Ft,I.mix.amount=Ae(0,1,Lt)}else if(!J&&(de[0]!==0||de[1]!==0)){gu(de[0]*u,de[1]*u);var Iu=Math.pow(.94,u/16);de[0]*=Iu,de[1]*=Iu,Math.hypot(de[0],de[1])<.01&&(de=[0,0]),b=!0}var fa=!Hi||Ct||J?1:0,Pu=bt(hn,fa,_);return Pu!==hn&&(b=!0),hn=Pu,Qt=!1,b}function Vi(u){Re=u,Qn=ln(u,a),I.mix?I.mix.magnification=u:I.magnification=u}function _u(u,f,_){var b=Math.abs(u-U.k)>U.k*1e-4||Math.abs(f-U.x)>.01||Math.abs(_-U.y)>.01;return U={k:u,x:f,y:_},b}function Fu(u){var f=Fn();return isFinite(f.minX)?[H(u[0],f.minX,f.maxX),H(u[1],f.minY,f.maxY)]:u}function gu(u,f){Ee||(Ee=Jt());var _=1/(U.k*Re),b=[Ee[0]-u*_,Ee[1]-f*_];Ee=Fu(b),Ee[0]!==b[0]&&(de[0]=0),Ee[1]!==b[1]&&(de[1]=0)}function _t(u,f){var _=Un(I,u,f);return[(_[0]-U.x)/U.k,(_[1]-U.y)/U.k]}var ve=null,Zt=[],Qe=!0,J=null,De=null,gn=!1,it=!1,at=null,Mt=new Set,ye=null,Ue=null,Je=null,bn=0,ar=!1,sr=0;Ne.onRestored=me;function Bt(){return ve!==null&&ut.get(ve)||null}function en(u){ne.alpha()<u&&ne.alpha(u)}function xn(){var u=Bt(),f=De||(u?u.sim:null);at&&at!==f&&(at.fx=null,at.fy=null),f&&f!==at&&(f.fx=f.x,f.fy=f.y),at=f,ne.isolate(Mt,!De),ne.focusCentre(Je),ne.alphaTarget(De?.3:u?.18:0),sr=performance.now()}function Me(u){if(u!==ve){ve=u,Mt=jr(xe,Ye,u);var f=Bt();Je=f&&isFinite(f.sim.x)&&isFinite(f.sim.y)?[f.sim.x,f.sim.y]:null,ue==="scroll"&&u!==null&&!Ee&&(Ee=Jt()),hr(),xn(),en(.2),ue==="focus"&&(re.style.cursor=tn(Bt())),me(),typeof G.onHover=="function"&&Zt.push(u)}}function $i(u,f){var _=ae/2,b=se/2,M=Ir(f[0]-u[0],(u[0]+f[0])/2-_,_),O=Ir(f[1]-u[1],(u[1]+f[1])/2-b,b);if(!(M===0&&O===0)){var Y=_t(u[0],u[1]),q=_t(u[0]+M,u[1]+O),W=(Y[0]-q[0])*au,K=(Y[1]-q[1])*au;if(!(!isFinite(W)||!isFinite(K)||W===0&&K===0)){for(var le=0;le<xe.length;le++)if(xe[le].active){var $=xe[le].sim;$.x+=W,$.y+=K,$.fx!=null&&($.fx+=W),$.fy!=null&&($.fy+=K)}Je&&(Je=[Je[0]+W,Je[1]+K],ne.focusCentre(Je)),Dt=!0,me()}}}function bu(u){return!(typeof G.canOpen=="function"&&!G.canOpen(u))}function tn(u){return u&&bu(u.sim.id)?"pointer":""}function xu(u){bu(u.id)&&(u.external?window.open(u.id,"_blank","noopener,noreferrer"):window.location.href=kn(u.id))}function lr(u){var f=re.getBoundingClientRect();return[u.clientX-f.left,u.clientY-f.top]}function kt(u){return $r(xe,u[0],u[1],Bt())}function cr(u){var f=si(xe,Ye,u[0],u[1],Bt(),Ii);return f?f.sim.id:null}function qi(){return cr([I.cx,I.cy])}function Eu(u){if(!(J||u.pointerType==="mouse"&&u.button!==0)){Gt();var f=lr(u);Ue=f,u.pointerType!=="touch"&&(Ct=!0);var _=kt(f),b=it&&ue==="focus"&&u.pointerType!=="touch"&&!_;if(b||(it=!1),J={id:u.pointerId,start:f,last:f,lastTime:u.timeStamp,startTime:u.timeStamp,moved:!1,stopsFling:ue==="scroll"&&Math.hypot(de[0],de[1])>m},de=[0,0],re.setPointerCapture)try{re.setPointerCapture(u.pointerId)}catch{}ue==="focus"?(qt=f,Be||(wt=1,ot=ou),_&&Ei&&u.pointerType==="mouse"&&(De=_.sim,xn(),en(.3)),(jt||De)&&!b&&Me(_?_.sim.id:null)):(Ge=null,jt&&!Kr&&(gn=!0),me())}}function yu(u){Gt();var f=lr(u),_=Ue;if(Ue=f,!J||u.pointerId!==J.id){if(u.pointerType==="touch")return;Ct||me(),Ct=!0;var b=!1;if(it&&ue==="focus"){var M=kt(f);if(!M||!Mt.has(M.sim.id)){re.style.cursor=tn(M);return}it=!1,b=!0,Vn||Me(null)}if(!Vn){re.style.cursor=tn(kt(f));return}var O=ve;Me(cr(f)),_&&!b&&ve!==null&&ve===O&&$i(_,f);return}var Y=f[0]-J.last[0],q=f[1]-J.last[1],W=Math.max(u.timeStamp-J.lastTime,1);J.last=f,J.lastTime=u.timeStamp,Math.hypot(f[0]-J.start[0],f[1]-J.start[1])>6&&(J.moved=!0),ue==="focus"?qt=f:J.moved&&(gu(Y,q),de=[.7*de[0]+.3*Y/W,.7*de[1]+.3*q/W]),me()}function En(u){if(!(!J||u.pointerId!==J.id)){Gt();var f=lr(u),_=!J.moved&&!J.stopsFling&&u.timeStamp-J.startTime<500;if(u.timeStamp-J.lastTime>80&&(de=[0,0]),De&&(De=null,xn()),J=null,ue==="focus"&&u.pointerType!=="mouse"&&(wt=0,ot=1),u.type==="pointerup"&&_){var b=kt(f);if(ue==="scroll"&&Kr){if(b&&b.sim.id===ve)xu(b.sim);else if(ve!==null&&!(b&&Mt.has(b.sim.id)))Me(null);else if(b){Me(b.sim.id);var M=b.sim;Ge={at:function(){return[M.x,M.y]},hold:!0}}else{Me(null);var O=_t(f[0],f[1]);isFinite(O[0])&&isFinite(O[1])&&(Ge={at:function(){return O}})}Ge&&(de=[0,0])}else b&&xu(b.sim)}if(ue!=="scroll"&&(u.pointerType==="touch"||!jt)&&Me(null),!Vn&&u.pointerType!=="touch"){var Y=tn(kt(f));Y&&(re.style.cursor=Y)}me()}}function Au(u){J||u.pointerType==="touch"||(Ue=null,Ct=!1,me(),ue==="scroll"?re.style.cursor="":it||Me(null))}function Cu(u){ue!=="focus"||u.pointerType==="touch"||J&&u.pointerId===J.id||(Pt=[u.clientX,u.clientY],Ru())}function Ru(){if(Pt){var u=re.getBoundingClientRect(),f=u.left,_=u.top,b=u.left+u.width,M=u.top+u.height;if(Be&&Be.box){var O=u.left+u.width/2,Y=u.top+u.height/2;f=O-Be.box[0],b=O+Be.box[0],_=Y-Be.box[1],M=Y+Be.box[1]}var q=On(Pt[0],Pt[1],f,_,b,M),W,K;Be?(W=1-Be.pull*kr(q,qn),K=0):(W=q>0?1-Kn*kr(q,qn):ou,K=q>0?0:1),!(K===0&&wt===0&&W===1&&ot===1)&&(qt=[Pt[0]-u.left,Pt[1]-u.top],ot=W,wt=K,me())}}function Su(){J||(Ct=!1,wt=0,ot=1,me())}re.addEventListener("pointerdown",Eu),re.addEventListener("pointermove",yu),re.addEventListener("pointerup",En),re.addEventListener("pointercancel",En),re.addEventListener("pointerleave",Au),window.addEventListener("pointermove",Cu,{passive:!0}),document.documentElement.addEventListener("mouseleave",Su);var Tu=zr(),fr={x:I.cx,y:I.cy,radius:At.labelRadius},It={nodes:xe,links:Ye,hoveredId:null,options:Vt,palette:qe,bounds:{width:ae,height:se,padding:4},labelClip:fr,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ue==="scroll"&&vt>0};function Ki(){if(ve===null||ye||!(U.k>0)){ne.focusBounds(null);return}var u=Bo(I,Qn);ne.focusBounds([(u[0]-U.x)/U.k,(u[1]-U.y)/U.k,(u[2]-U.x)/U.k,(u[3]-U.y)/U.k])}function dr(u){var f=ae<=se?Ht(I,I.cx+u,I.cy):Ht(I,I.cx,I.cy+u);return{radius:Math.hypot(f.x-I.cx,f.y-I.cy),scale:f.scale}}function mr(u){var f=ae<=se?Un(I,I.cx+u,I.cy):Un(I,I.cx,I.cy+u);return Math.hypot(f[0]-I.cx,f[1]-I.cy)}function Qi(u){if(ue!=="scroll"||!(vt>0)||!u)return null;var f=[],_=0;if(Mt.forEach(function($){var ie=ut.get($);ie&&$!==u.sim.id&&(f.push(ie.sim),_=Math.max(_,ie.sim.radius))}),f.length===0)return null;var b=Yt(U.k),M=_*b,O=u.sim.radius*b*Re,Y=mr(O+.75*vt),q=mr(O+.75*vt+M*dr(Y).scale),W=Ji(),K=At.hideScale>0?ln(Re,At.hideScale):.9,le=Ao(f.length,{inner:q,shown:.95*Math.max(Qn,K)*W,hidden:At.hideScale>0?ln(Re,Br(At.hideScale))*Zi():0,spacing:vt/Re+2*M,fits:function($){var ie=dr($);return 2*Math.PI*ie.radius/(vt+2*M*ie.scale)},next:function($){var ie=dr($);return mr(ie.radius+vt+2*M*ie.scale)}});return le.length===0?null:{hub:u.sim,slots:Co(u.sim,f,le.map(function($){return $.count})),radii:le.map(function($){return $.radius}),world:le.map(function($){return $.radius/U.k})}}function Ji(){return Math.max(Math.min(ae,se)/2-Wt(I),1)}function Zi(){var u=Wt(I);return Math.max(Math.hypot(ae/2-u,se/2-u),1)}function hr(){ye=Qi(Bt()),ye?ne.focusRing(ye.hub,ye.slots,ye.world):ne.focusRing(null,null,[]),Dt=!0}function ea(){if(Dt){Dt=!1;var u=ve!==null?Oi:lu*(I.mix?I.mix.amount:1),f=!!ye&&U.k>0;if(!(u===0&&or&&!f)){Kt.clear(),ve!==null?Kt.set(ve,1):u>0&&oi(xe,I.cx,I.cy,Ui,Kt);for(var _=0,b=0;b<St.links.length;b++){var M=St.links[b],O=null;f&&(M.source===ye.hub?O=ye.slots.get(M.target.id):M.target===ye.hub&&(O=ye.slots.get(M.source.id)));var Y=O?ye.world[O.ring]:Eo(yt,u,Kt.get(M.source.id)||0,Kt.get(M.target.id)||0);_n[b]=Y,_=Math.max(_,Math.abs(Y-Tt[b]))}if(_>n*Math.max(yt,1)){var q=Tt;Tt=_n,_n=q,or=u===0&&!f,hu.distance(function(W,K){return Tt[K]}),en(o)}}}}var ta=Math.max(0,r(G.revealFade,600)),pr=!1,nn=[],yn=null,vr=0,Oe=null,rn=!1,Be=null,Pt=null;function na(u,f){return typeof u=="string"?u:typeof u=="function"?u(f):u&&typeof u=="object"?u[f]:null}function Nt(u){return!!u&&isFinite(u.x)&&isFinite(u.y)}function ra(){for(var u=0,f=0,_=0,b=0;b<we.length;b++)Nt(we[b])&&(u+=we[b].x,f+=we[b].y,_++);return _>0?[u/_,f/_]:null}function ua(u,f,_,b,M){if(u.vx=0,u.vy=0,!Nt(u)){if(b){var O=_t(ae/2,se/2);if(isFinite(O[0])&&isFinite(O[1])){var Y=Math.random()*2*Math.PI,q=1/Math.max(U.k,1e-9);u.x=O[0]+Math.cos(Y)*q,u.y=O[1]+Math.sin(Y)*q;return}}var W=f!=null&&rt(f)?pt.get(f):null;if(!Nt(W)){W=null;for(var K=0;K<Fe.links.length&&!W;K++){var le=Fe.links[K],$=le.source===u?le.target:le.target===u?le.source:null;$&&rt($.id)&&Nt($)&&(W=$)}}var ie,We,Se,ke;if(W)We=W.x,Se=W.y,ie=M&&Math.hypot(We-M[0],Se-M[1])>=1?Math.atan2(Se-M[1],We-M[0]):Math.random()*2*Math.PI,ie+=(Math.random()-.5)*(Math.PI/1.5),ke=W.radius+u.radius+4;else{var lt=Fn();We=M?M[0]:0,Se=M?M[1]:0,ie=Math.random()*2*Math.PI,ke=isFinite(lt.minX)?Math.hypot(lt.maxX-lt.minX,lt.maxY-lt.minY)/2+Math.max(yt,30):Math.random()*10}if(u.x=We+Math.cos(ie)*ke,u.y=Se+Math.sin(ie)*ke,_&&W){var Ft=Math.max(.6*yt,3*(W.radius+u.radius))/1.5;u.vx=Math.cos(ie)*Ft,u.vy=Math.sin(ie)*Ft}}}function oa(){var u=ne.alpha();ne.stop(),mu(),It.nodes=xe,It.links=Ye,pu(),ne.alpha(Math.max(u,.3)),Mt=jr(xe,Ye,ve),hr(),xn(),me()}function ia(){if(nn.length!==0){var u=nn;if(nn=[],ze!==null){for(var f=ra(),_=0,b=0;b<u.length;b++)for(var M=u[b].ids,O=0;O<M.length;O++){var Y=M[O],q=pt.get(Y);if(!(!q||ze.has(Y))){var W=!!u[b].pop;ua(q,na(u[b].from,Y),W,!!u[b].centre,f),ze.add(Y);var K=ut.get(Y);K.revealMs=Math.max(0,r(u[b].fade,ta)),K.revealPop=W,K.reveal=K.revealMs>0?0:1,K.highlight=0,K.reveal<1&&(pr=!0),_++}}_!==0&&oa()}}}function aa(u){if(!pr)return!1;for(var f=!1,_=0;_<xe.length;_++){var b=xe[_];b.reveal>=1||(b.reveal=bt(b.reveal,1,u/b.revealMs),b.reveal<1&&(f=!0))}return pr=f,!0}var st=null;function Lu(){st&&st!==at&&st!==De&&(st.fx=null,st.fy=null),st=null}function sa(u){rn=!1;var f=yn!==null&&rt(yn)?pt.get(yn):null;if(!f||!Nt(f)||!Ue||J||!(vr>0)||f===at||f===De){Lu();return}st!==f&&Lu(),st=f;var _=Ue[0],b=Ue[1];Oe&&(_=ae/2+Oe[0]*Math.tanh((_-ae/2)/Oe[0]),b=se/2+Oe[1]*Math.tanh((b-se/2)/Oe[1]));var M=_t(_,b),O=M[0]-f.x,Y=M[1]-f.y,q=Math.hypot(O,Y);if(isFinite(q)&&q>=.5){var W=q*Sr(.04,u),K=vr*u/1e3/Math.max(U.k,1e-9),le=Math.min(q,W,K);f.x+=O/q*le,f.y+=Y/q*le,rn=!0}if(Oe){var $=Ht(I,f.x*U.k+U.x,f.y*U.k+U.y),ie=H($.x,ae/2-Oe[0],ae/2+Oe[0]),We=H($.y,se/2-Oe[1],se/2+Oe[1]);if(ie!==$.x||We!==$.y){var Se=_t(ie,We);isFinite(Se[0])&&isFinite(Se[1])&&(f.x=Se[0],f.y=Se[1],rn=!0)}}if(f.fx=f.x,f.fy=f.y,!!rn){Dt=!0,me();for(var ke=0;ke<Ye.length;ke++)if(Ye[ke].source.sim===f||Ye[ke].target.sim===f){en(.05);break}}}function la(){if(Zt.length!==0){var u=Zt;Zt=[];for(var f=0;f<u.length;f++)try{G.onHover(u[f])}catch(_){console.error("[Graph] Director error:",_)}}}var wu={nodes:function(){return Fe.nodes.map(function(u){return{id:u.id,text:u.text,tag:u.tag,external:u.external}})},links:function(){return Fe.links.map(function(u){return[u.source.id,u.target.id]})},isRevealed:function(u){return pt.has(u)&&rt(u)},reveal:function(u,f,_){nn.push({ids:[].concat(u||[]),from:f,fade:_&&_.fade,pop:!!(_&&_.pop),centre:!!(_&&_.centre)}),me()},follow:function(u,f,_){yn=u??null,vr=r(f,120),Oe=c(_),me()},lensOutside:function(u){u?Be={box:c(u.box),pull:H(r(u.pull,Kn),0,.9)}:Be=null,Ru(),me()},magnify:function(u,f){var _=u==null?$n:H(r(u,$n),1,16),b=Math.max(0,r(f,iu));je={from:Re,to:_,t:0,ms:b},me()},lensMode:function(){return ue},unfocus:function(){gn=!1,it=!1,Me(null),de=[0,0],ue==="scroll"&&(Ge={at:Jt,release:!0}),me()},focus:function(u){if(u==null){wu.unfocus();return}var f=ut.get(u);if(!(!f||!rt(u))){if(gn=!1,it=!0,Me(u),de=[0,0],ue==="scroll"){var _=f.sim;Ge={at:function(){return[_.x,_.y]},hold:!0}}else re.style.cursor=tn(Ue?kt(Ue):null);me()}},setStableFit:function(u){Du=!!u,me()},pinLabel:function(u,f){var _=ut.get(u);_&&(_.labelPin=f===!1?0:typeof f=="number"?H(f,0,1):1,me())},positions:function(){for(var u={},f=0;f<we.length;f++)Nt(we[f])&&(u[we[f].id]=[we[f].x,we[f].y]);return u},hovered:function(){return ve}},un=!1,Dr=!1,on=performance.now(),An=!0;function Gt(){!Dr||un||(Dr=!1,on=performance.now()-h,requestAnimationFrame(_r))}function me(){Qe=!0,Gt()}function Mu(){uu(),pn.forEach(Jn),me()}document.addEventListener("themechange",Mu);var Cn=typeof IntersectionObserver=="function"?new IntersectionObserver(function(u){An=u[u.length-1].isIntersecting,An&&Gt()}):null;Cn&&Cn.observe(re);function ca(){try{return Ne.ready()}catch(u){return console.error("[Graph] Could not set up WebGL2:",u),Bu(),F(L,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function _r(u){if(!un){var f=H((u||performance.now())-on,0,50);on=u||performance.now(),la();var _=ji(f);if(_&&(Qe=!0,Dt=!0),ia(),aa(f)&&(Qe=!0),sa(f),De&&J){var b=_t(J.last[0],J.last[1]),M=Math.hypot(b[0]-De.x,b[1]-De.y);M>l/Math.max(U.k,1e-9)&&(sr=on,en(.3)),De.fx=De.x=b[0],De.fy=De.y=b[1],Je=[b[0],b[1]],ne.focusCentre(Je),Qe=!0}var O=!1;if(Ki(),ve!==null||De){var Y=on-sr,q=Lr(Y,Gi,su),W=De?q:Lr(Y,Ni,su);ne.settle(q,W);var K=s/Math.max(U.k,1e-9);O=q===0&&W===0&&!ne.focusOutOfBounds(K)&&!ne.focusOffRing(K)}else ne.settle(1,1);if(!O&&ne.alpha()>=ne.alphaMin()&&(ne.tick(),Qe=!0,Dt=!0),Dn&&(Dn=!1,Xi(),Qe=!0),(Qe||ar)&&An&&ca()){Qe=!1,ui(xe,U,I,At),it||(ue==="scroll"?gn&&Me(qi()):(ve!==null||rn&&jt)&&Ue&&!J&&Me(cr(Ue)));var le=f/Pi,$=ve!==null?1:0;bn=bt(bn,$,le),ar=ii(xe,Ye,le)||bn!==$,It.hoveredId=ve,It.hoverAmount=Ae(0,1,bn),fr.x=I.cx,fr.y=I.cy,It.labelOpacity=Ae(0,1,hn),li(It,Tu),Ne.render(Tu)}if(!un){ea();var ie=An&&(Qe||ar)||_||nn.length>0||Zt.length>0||Dn||!O&&ne.alpha()>=ne.alphaMin();ie?requestAnimationFrame(_r):Dr=!0}}}if(typeof G.attach=="function")try{G.attach(wu)}catch(u){console.error("[Graph] Director error:",u)}function Bu(){un=!0,ne.stop(),re.removeEventListener("pointerdown",Eu),re.removeEventListener("pointermove",yu),re.removeEventListener("pointerup",En),re.removeEventListener("pointercancel",En),re.removeEventListener("pointerleave",Au),window.removeEventListener("pointermove",Cu),document.documentElement.removeEventListener("mouseleave",Su),document.removeEventListener("themechange",Mu),Cn&&Cn.disconnect(),Ne.destroy()}return _r(),Bu}var oe=[],ge=[],He=0,tt=0;function nt(){for(var L=0;L<oe.length;L++)oe[L]();oe=[]}function z(){tt++;for(var L=0;L<ge.length;L++)ge[L]();ge=[]}var te=[],V=[],Ce=null,Z=null,pe=null;function Xe(L,ee){for(var N=L.composedPath?L.composedPath():[L.target],G=0;G<N.length;G++)if(N[G].matches&&N[G].matches(ee))return!0;return!1}function Le(){z();for(var L=0;L<te.length;L++){te[L].classList.remove("active");var ee=te[L].closest(".sidebar");ee&&(ee.style.zIndex="")}}function Ie(){for(var L=0;L<te.length;L++)if(te[L].classList.contains("active"))return!0;return!1}function xt(){z();for(var L=tt,ee=p(),N=0;N<te.length;N++){var G=te[N];G.classList.add("active");var Et=G.closest(".sidebar");Et&&(Et.style.zIndex="1");var Pe=G.querySelector(".global-graph-container");Pe&&(function(Wn){Q(Wn,ee,void 0).then(function(Ve){L!==tt?Ve():ge.push(Ve)}).catch(function(Ve){console.error("[Graph] Global render error:",Ve)})})(Pe)}}function _e(){Ie()?Le():xt()}function qr(){nt();var L=++He,ee=p();x(ee);for(var N=document.querySelectorAll(".graph-container"),G=0;G<N.length;G++)(function(Et){Q(Et,ee,L).then(function(Pe){L===He&&oe.push(Pe)}).catch(function(Pe){console.error("[Graph] Local render error:",Pe)})})(N[G])}function fn(L){var ee=L.detail?L.detail.url:p();if(x(ft(ee)),qr(),te=Array.from(document.querySelectorAll(".global-graph-outer")),pe)for(var N=0;N<V.length;N++)V[N].removeEventListener("click",pe);V=Array.from(document.querySelectorAll(".global-graph-icon")),pe=function(){_e()};for(var N=0;N<V.length;N++)V[N].addEventListener("click",pe);Ce&&document.removeEventListener("click",Ce),Ce=function(G){Ie()&&!Xe(G,".global-graph-container, .global-graph-icon")&&Le()},document.addEventListener("click",Ce),Z&&document.removeEventListener("keydown",Z),Z=function(G){if(G.key==="Escape"){Ie()&&Le();return}G.key==="g"&&(G.ctrlKey||G.metaKey)&&!G.shiftKey&&(G.preventDefault(),_e())},document.addEventListener("keydown",Z),Ie()&&xt()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){fn({detail:{url:p()}})}):fn({detail:{url:p()}}),document.addEventListener("prenav",function(){nt(),z()}),document.addEventListener("nav",fn),document.addEventListener("render",fn),window.quartzGraph={version:1,recolours:!0,render:function(L,ee,N){return Q(L,ee,void 0,N||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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