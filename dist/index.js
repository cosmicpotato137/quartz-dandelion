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
var graph_inline_default = 'var fi=Object.defineProperty;var di=(e,t,r)=>t in e?fi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Rn=(e,t,r)=>di(e,typeof t!="symbol"?t+"":t,r);var vs=Object.hasOwnProperty;var Wu,fe,Hu,mi,lt,Nu,Xu,zu,_r,Tn,un,Yu,Er,br,xr,hi,ju={},wn=[],pi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Mn=Array.isArray;function et(e,t){for(var r in t)e[r]=t[r];return e}function yr(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function gr(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Hu,__i:-1,__u:0};return a==null&&fe.vnode!=null&&fe.vnode(i),i}function Nt(e){return e.children}function Ln(e,t){this.props=e,this.context=t}function Pt(e,t){if(t==null)return e.__?Pt(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Pt(e):null}function Fi(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=et({},t);i.__v=t.__v+1,fe.vnode&&fe.vnode(i),Ku(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??Pt(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,_i(o,i,a),t.__e=t.__=null,i.__e!=r&&Vu(i)}}function Vu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Vu(e)}function Gu(e){(!e.__d&&(e.__d=!0)&&lt.push(e)&&!Bn.__r++||Nu!=fe.debounceRendering)&&((Nu=fe.debounceRendering)||Xu)(Bn)}function Bn(){try{for(var e,t=1;lt.length;)lt.length>t&&lt.sort(zu),e=lt.shift(),t=lt.length,Fi(e)}finally{lt.length=Bn.__r=0}}function $u(e,t,r,o,a,i,s,l,n,m,d){var F,c,p,D,_,A,g,C=o&&o.__k||wn,I=t.length;for(n=Di(r,t,C,n,I),F=0;F<I;F++)(p=r.__k[F])!=null&&(c=p.__i!=-1&&C[p.__i]||ju,p.__i=F,A=Ku(e,p,c,a,i,s,l,n,m,d),D=p.__e,p.ref&&c.ref!=p.ref&&(c.ref&&Ar(c.ref,null,p),d.push(p.ref,p.__c||D,p)),_==null&&D!=null&&(_=D),(g=!!(4&p.__u))||c.__k===p.__k?(n=qu(p,n,e,g),g&&c.__e&&(c.__e=null)):typeof p.type=="function"&&A!==void 0?n=A:D&&(n=D.nextSibling),p.__u&=-7);return r.__e=_,n}function Di(e,t,r,o,a){var i,s,l,n,m,d=r.length,F=d,c=0;for(e.__k=new Array(a),i=0;i<a;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[i]=gr(null,s,null,null,null):Mn(s)?s=e.__k[i]=gr(Nt,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[i]=gr(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[i]=s,n=i+c,s.__=e,s.__b=e.__b+1,l=null,(m=s.__i=vi(s,r,n,F))!=-1&&(F--,(l=r[m])&&(l.__u|=2)),l==null||l.__v==null?(m==-1&&(a>d?c--:a<d&&c++),typeof s.type!="function"&&(s.__u|=4)):m!=n&&(m==n-1?c--:m==n+1?c++:(m>n?c--:c++,s.__u|=4))):e.__k[i]=null;if(F)for(i=0;i<d;i++)(l=r[i])!=null&&(2&l.__u)==0&&(l.__e==o&&(o=Pt(l)),Zu(l,l));return o}function qu(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=qu(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Pt(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function vi(e,t,r,o){var a,i,s,l=e.key,n=e.type,m=t[r],d=m!=null&&(2&m.__u)==0;if(m===null&&l==null||d&&l==m.key&&n==m.type)return r;if(o>(d?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((m=t[s=a>=0?a--:i++])!=null&&(2&m.__u)==0&&l==m.key&&n==m.type)return s}return-1}function Uu(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||pi.test(t)?r:r+"px"}function Sn(e,t,r,o,a){var i,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Uu(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Uu(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Yu,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[un]=o[un]:(r[un]=Er,e.addEventListener(t,i?xr:br,i)):e.removeEventListener(t,i?xr:br,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Ou(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Tn]==null)t[Tn]=Er++;else if(t[Tn]<r[un])return;return r(fe.event?fe.event(t):t)}}}function Ku(e,t,r,o,a,i,s,l,n,m){var d,F,c,p,D,_,A,g,C,I,R,L,Q,S,h,E,y=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),i=[l=t.__e=r.__e]),(d=fe.__b)&&d(t);e:if(typeof y=="function"){F=s.length;try{if(C=t.props,I=y.prototype&&y.prototype.render,R=(d=y.contextType)&&o[d.__c],L=d?R?R.props.value:d.__:o,r.__c?g=(c=t.__c=r.__c).__=c.__E:(I?t.__c=c=new y(C,L):(t.__c=c=new Ln(C,L),c.constructor=y,c.render=bi),R&&R.sub(c),c.state||(c.state={}),c.__n=o,p=c.__d=!0,c.__h=[],c._sb=[]),I&&c.__s==null&&(c.__s=c.state),I&&y.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=et({},c.__s)),et(c.__s,y.getDerivedStateFromProps(C,c.__s))),D=c.props,_=c.state,c.__v=t,p)I&&y.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),I&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(I&&y.getDerivedStateFromProps==null&&C!==D&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(C,L),t.__v==r.__v||!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(C,c.__s,L)===!1){t.__v!=r.__v&&(c.props=C,c.state=c.__s,c.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(w){w&&(w.__=t)}),wn.push.apply(c.__h,c._sb),c._sb=[],c.__h.length&&s.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(C,c.__s,L),I&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(D,_,A)})}if(c.context=L,c.props=C,c.__P=e,c.__e=!1,Q=fe.__r,S=0,I)c.state=c.__s,c.__d=!1,Q&&Q(t),d=c.render(c.props,c.state,c.context),wn.push.apply(c.__h,c._sb),c._sb=[];else do c.__d=!1,Q&&Q(t),d=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++S<25);c.state=c.__s,c.getChildContext!=null&&(o=et(et({},o),c.getChildContext())),I&&!p&&c.getSnapshotBeforeUpdate!=null&&(A=c.getSnapshotBeforeUpdate(D,_)),h=d!=null&&d.type===Nt&&d.key==null?Ju(d.props.children):d,l=$u(e,Mn(h)?h:[h],t,r,o,a,i,s,l,n,m),c.base=t.__e,t.__u&=-161,c.__h.length&&s.push(c),g&&(c.__E=c.__=null)}catch(w){if(s.length=F,t.__v=null,n||i!=null){if(w.then){for(t.__u|=n?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;i!=null&&(i[i.indexOf(l)]=null),t.__e=l}else if(i!=null)for(E=i.length;E--;)yr(i[E])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),w.then||Qu(t),fe.__e(w,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):l=t.__e=gi(r.__e,t,r,o,a,i,s,n,m);return(d=fe.diffed)&&d(t),128&t.__u?void 0:l}function Qu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Qu))}function _i(e,t,r){for(var o=0;o<r.length;o++)Ar(r[o],r[++o],r[++o]);fe.__c&&fe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){fe.__e(i,a.__v)}})}function Ju(e){return typeof e!="object"||e==null||e.__b>0?e:Mn(e)?e.map(Ju):e.constructor!==void 0?null:et({},e)}function gi(e,t,r,o,a,i,s,l,n){var m,d,F,c,p,D,_,A=r.props||ju,g=t.props,C=t.type;if(C=="svg"?a="http://www.w3.org/2000/svg":C=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(m=0;m<i.length;m++)if((p=i[m])&&"setAttribute"in p==!!C&&(C?p.localName==C:p.nodeType==3)){e=p,i[m]=null;break}}if(e==null){if(C==null)return document.createTextNode(g);e=document.createElementNS(a,C,g.is&&g),l&&(fe.__m&&fe.__m(t,i),l=!1),i=null}if(C==null)A===g||l&&e.data==g||(e.data=g);else{if(i=C=="textarea"&&g.defaultValue!=null?null:i&&Wu.call(e.childNodes),!l&&i!=null)for(A={},m=0;m<e.attributes.length;m++)A[(p=e.attributes[m]).name]=p.value;for(m in A)p=A[m],m=="dangerouslySetInnerHTML"?F=p:m=="children"||m in g||m=="value"&&"defaultValue"in g||m=="checked"&&"defaultChecked"in g||Sn(e,m,null,p,a);for(m in g)p=g[m],m=="children"?c=p:m=="dangerouslySetInnerHTML"?d=p:m=="value"?D=p:m=="checked"?_=p:l&&typeof p!="function"||A[m]===p||Sn(e,m,p,A[m],a);if(d)l||F&&(d.__html==F.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(F&&(e.innerHTML=""),$u(t.type=="template"?e.content:e,Mn(c)?c:[c],t,r,o,C=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,s,i?i[0]:r.__k&&Pt(r,0),l,n),i!=null)for(m=i.length;m--;)yr(i[m]);l&&C!="textarea"||(m="value",C=="progress"&&D==null?e.removeAttribute("value"):D!=null&&(D!==e[m]||C=="progress"&&!D||C=="option"&&D!=A[m])&&Sn(e,m,D,A[m],a),m="checked",_!=null&&_!=e[m]&&Sn(e,m,_,A[m],a))}return e}function Ar(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){fe.__e(a,r)}}function Zu(e,t,r){var o,a;if(fe.unmount&&fe.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Ar(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){fe.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Zu(o[a],t,r||typeof e.type!="function");r||yr(e.__e),e.__c=e.__=e.__e=void 0}function bi(e,t,r){return this.constructor(e,r)}Wu=wn.slice,fe={__e:function(e,t,r,o){for(var a,i,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),s=a.__d),s)return a.__E=a}catch(l){e=l}throw e}},Hu=0,mi=function(e){return e!=null&&e.constructor===void 0},Ln.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=et({},this.state),typeof e=="function"&&(e=e(et({},r),this.props)),e&&et(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Gu(this))},Ln.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Gu(this))},Ln.prototype.render=Nt,lt=[],Xu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,zu=function(e,t){return e.__v.__b-t.__v.__b},Bn.__r=0,_r=Math.random().toString(8),Tn="__d"+_r,un="__a"+_r,Yu=/(PointerCapture)$|Capture$/i,Er=0,br=Ou(!1),xr=Ou(!0),hi=0;function ct(e){let t=Ai(yi(e,"index"),!0);return t.length===0?"/":t}function eo(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Cr(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function kn(e,t){let r=t??Cr(),o=e.startsWith("/")?e:"/"+e;return r+o}function Ei(e,t){return e===t||e.endsWith("/"+t)}function yi(e,t){return Ei(e,t)&&(e=e.slice(0,-t.length)),e}function Ai(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function to(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function no(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function In(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function _t(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function Rr(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function z(e,t,r){return Math.min(r,Math.max(t,e))}function he(e,t,r){return e+(t-e)*r}function Re(e,t,r){let o=z((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Sr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Ci(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var lo=8;function Ri(e,t,r,o=lo){let a=t,i=r,s=-1,l=-1;for(let n=0;n<r;n++){let m=n*t*4;for(let d=0;d<t;d++)e[m+d*4+3]<=o||(d<a&&(a=d),d>s&&(s=d),n<i&&(i=n),l=n)}return s<0?null:{x:a,y:i,width:s-a+1,height:l-i+1}}var Si=4096*4096;function co(e,t,r=1){let o=z(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>Si;)a/=2;return a}function Ti(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function ro(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var Li={disc:.9,diamond:1},wi=.98;function Bi(e,t,r,o,a=lo){let i=Ri(e,t,r,a);if(!i)return null;let s=i.x+i.width/2,l=i.y+i.height/2,n=0,m=0;for(let d=i.y;d<i.y+i.height;d++){let F=d*t*4,c=Math.abs(d+.5-l)+.5;for(let p=i.x;p<i.x+i.width;p++){if(e[F+p*4+3]<=a)continue;m++;let D=Math.abs(p+.5-s)+.5,_=o==="diamond"?D+c:Math.hypot(D,c);_>n&&(n=_)}}return{bounds:i,cover:m/(i.width*i.height),reach:n}}function Mi(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*Li[e.shape]}var Pn=128;function fo(e,t,r){let o=Ti(e),a=o?o[0]/o[1]:1,i=a>=1?Pn:Math.max(1,Math.round(Pn*a)),s=a>=1?Math.max(1,Math.round(Pn/a)):Pn,l={x:0,y:0,width:i,height:s},n=ro(i,s,{willReadFrequently:!0}),m=ro(t,t);if(!n||!m)return null;try{n[1].drawImage(e,0,0,i,s)}catch{return null}let d=null;try{d=Bi(n[1].getImageData(0,0,i,s).data,i,s,r.shape)}catch{}let F,c,p;if(d&&d.cover<wi&&d.reach>0)F=t/2*Mi(r)/d.reach,c=d.bounds.x+d.bounds.width/2,p=d.bounds.y+d.bounds.height/2;else{let D=Ci(d?d.bounds:l);F=t/D.width,c=D.x+D.width/2,p=D.y+D.height/2}try{m[1].drawImage(e,t/2-c*F,t/2-p*F,i*F,s*F)}catch{return null}return m[0]}var ki={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function uo(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=ki[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var oo=512;function ao(e){return String(Math.round(e*1e3)/1e3)}function Ii(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,c=>" ".repeat(c.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,i=e.slice(o,a),s=new Map;for(let c of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(c[1].toLowerCase(),c[2]??c[3]??"");let l=uo(s.get("width")),n=uo(s.get("height"));if(l!==null&&n!==null)return e;let m=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),d=m.length===4&&m.every(Number.isFinite)&&m[2]>0&&m[3]>0?m[2]/m[3]:null;d!==null?l!==null?n=l/d:n!==null?l=n*d:(l=d>=1?oo:oo*d,n=l/d):(l=l??300,n=n??150);let F=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${ao(l)}" height="${ao(n)}"`);return e.slice(0,o)+F+e.slice(a)}function Pi(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Ni(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Pi(e,r.type)){let o=Ii(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function io(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var so=new Map;function mo(e){let t=so.get(e);return t||(t=Ni(e).then(r=>io(r,!1),()=>io(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),so.set(e,t)),t}function Gi(e,t,r){let o=e.map((d,F)=>F).sort((d,F)=>(t[F]??0)-(t[d]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),s=0,l=0,n=0,m=0;for(let d of o){let F=e[d]??0,c=t[d]??0;s>0&&s+F>r&&(l+=n,s=0,n=0),a[d]=s,i[d]=l,s+=F,n=Math.max(n,c),m=Math.max(m,s)}return{x:a,y:i,width:m,height:l+n}}var Ui=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Oi(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function ho(e,t,r){let o=[],a=[],i=0;for(let s of e){let l=a.length>0&&s.spaced?r+s.width:s.width;a.length>0&&i+l>t?(o.push(a),a=[s],i=s.width):(a.push(s),i+=l)}return a.length>0&&o.push(a),o}function Wi(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let l=[];if(r(s)<=t)l.push(s);else for(let n of s.match(Ui)??[s])r(n)<=t?l.push(n):l.push(...Oi(n));l.forEach((n,m)=>o.push({text:n,width:r(n),spaced:m===0}))}if(o.length===0)return[e];let a=r(" "),i=ho(o,t,a);if(i.length>1){let s=0,l=0;for(let d of o)s+=d.width,l=Math.max(l,d.width);let n=Math.max(l,s/i.length),m=t;for(let d=0;d<20&&m-n>.25;d++){let F=(n+m)/2,c=ho(o,F,a);c.length<=i.length?(i=c,m=F):n=F}}return i.map(s=>s.map((l,n)=>n>0&&l.spaced?" "+l.text:l.text).join(""))}var Nn=4;function po(e,t,r,o,a,i=2,s=0){let l=document.createElement("canvas"),n=l.getContext("2d");if(!n)throw new Error("2D canvas unavailable for graph labels");let m=Math.min(4,Math.max(1,i)*Math.max(o,1)),d=null;for(;;){let F=t*m;n.font=`${F}px ${r}`;let c=n.measureText("Mg"),p=c.fontBoundingBoxAscent||F*.8,D=c.fontBoundingBoxDescent||F*.25,_=Math.ceil(p+D),A=Math.min(_,Math.ceil(F*1.2)),g=S=>n.measureText(S).width;d??(d=e.map(S=>Wi(S,s*m,g)));let C=d.map(S=>S.map(h=>Math.ceil(g(h)))),I=C.map(S=>Math.max(0,...S)),R=d.map(S=>_+(S.length-1)*A),L=Gi(I.map(S=>S+2*Nn),R.map(S=>S+2*Nn),a);if((L.width>a||L.height>a)&&m>.25){m*=.75;continue}l.width=z(L.width,1,a),l.height=z(L.height,1,a),n.font=`${F}px ${r}`,n.fillStyle="#fff",n.textBaseline="alphabetic";let Q=d.map((S,h)=>{let E=(L.x[h]??0)+Nn,y=(L.y[h]??0)+Nn,w=I[h]??0,O=R[h]??0;return S.forEach((P,B)=>{let x=Math.round((w-(C[h]?.[B]??w))/2);n.fillText(P,E+x,y+B*A+p)}),{u0:E/l.width,v0:y/l.height,u1:(E+w)/l.width,v1:(y+O)/l.height,w:w/m,h:O/m}});return{canvas:l,rects:Q}}}var Gn={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:20,hoverLinkSlack:14,hoverShift:1,hoverFade:250},Fo={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Tr(e){return(Math.pow(.01,1-z(e,0,1))-.01)/(1-.01)}function Do(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function vo(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function _o(e,t){return z(Math.log2(e)+1-t,0,1)}function xo(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:s}=e,l=e.hideTags===!0,n=e.showTags&&!l,m=h=>l&&h!==o&&h.startsWith("tags/"),d=[],F=new Set,c=new Set,p=new Set([...t.keys()].filter(h=>!m(h)));function D(h,E){let y=h+`\n`+E;h===E||F.has(y)||(F.add(y),d.push({source:h,target:E}))}t.forEach((h,E)=>{if(p.has(E)){for(let y of h.links??[]){let w=ct(y);p.has(w)&&D(E,w)}if(n)for(let y of h.tags??[]){if(i.includes(y))continue;let w=ct("tags/"+y);c.add(w),D(E,w)}}});let _=new Map;for(let h in r){let E=ct(h);if(p.has(E))for(let y of r[h]??[])!y||typeof y.url!="string"||(_.has(y.url)||_.set(y.url,y.text||y.url),D(E,y.url))}let A=new Map;for(let h of d)A.set(h.source,(A.get(h.source)??0)+1),A.set(h.target,(A.get(h.target)??0)+1);let g=new Set;if(a>=0){let h=[o],E=new Set([o]);for(let y=0;y<=a&&h.length>0;y++){let w=[];for(let O of h){g.add(O);for(let P of d)P.source===O&&!E.has(P.target)&&(E.add(P.target),w.push(P.target)),P.target===O&&!E.has(P.source)&&(E.add(P.source),w.push(P.source))}h=w}}else p.forEach(h=>g.add(h)),c.forEach(h=>g.add(h)),_.forEach((h,E)=>g.add(E));let C=e.linkImages??{},I=e.imageSize??1,R=h=>{let E=Object.prototype.hasOwnProperty.call(C,h)?C[h]:void 0;return typeof E=="string"&&E!==""?E:void 0},L=[],Q=new Map;g.forEach(h=>{let E=_.has(h),y=!E&&h.startsWith("tags/"),w=E?_.get(h)??h:y?"#"+h.substring(5):t.get(h)?.title||h,O=R(h),P=vo(A.get(h)??0,s),B={id:h,text:w,external:E,tag:y,radius:O?P*I:P};O&&(B.image=O),L.push(B),Q.set(h,B)});let S=[];for(let h of d){let E=Q.get(h.source),y=Q.get(h.target);E&&y&&S.push({source:E,target:y})}return{nodes:L,links:S,linkKeys:F}}function Eo(e,t,r,o){return e*(1-t*Math.max(r,o))}function Hi(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function go(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,s)=>{o[s]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,s)=>o[s]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function bo(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(l=>{let n=e();return n.initialize?.(l,o),n})}let s=(l=>{for(let n of a)n(l)});return s.initialize=(l,n)=>{t=l,n&&(o=n),i()},s.setGroups=l=>{r=l,i()},s}function Xi(e){let t=[],r=new Set,o=null,a=(i=>{let s=e*i;for(let l of t){let n=o!==null&&r.has(l.id)?o:null;l.vx=(l.vx??0)+((n?n[0]:0)-(l.x??0))*s,l.vy=(l.vy??0)+((n?n[1]:0)-(l.y??0))*s}});return a.initialize=i=>{t=i},a.setFocus=(i,s)=>{r=i,o=i.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},a}function Lr(e,t,r){return e>t?r>0?1-Re(t,t+r,e):0:1}function zi(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let s of e){let l=t.has(s.id)?r:o;s.vx=(s.vx??0)*l,s.vy=(s.vy??0)*l}});return a.initialize=i=>{e=i},a.setFactors=(i,s,l)=>{t=i,r=z(s,0,1),o=z(l,0,1)},a}function yo(e,t,r,o){let a=[],i=(s=>{if(t())for(let l of a){let[n,m]=r(l);n!==0&&(l.vx=(l.vx??0)+n*e),m!==0&&(l.vy=(l.vy??0)+m*e)}});return i.initialize=s=>{a=s},i.outside=(s=0)=>{if(!t())return!1;for(let l of a){let[n,m]=r(l);if(o(n,m,s))return!0}return!1},i}function Yi(e=.25){let t=new Set,r=null,o=[0,0],i=yo(e,()=>r!==null,s=>{if(o[0]=0,o[1]=0,!r||s.fx!=null||!t.has(s.id))return o;let l=s.x??0,n=s.y??0;return o[0]=z(l,r[0],r[2])-l,o[1]=z(n,r[1],r[3])-n,o},(s,l,n)=>Math.abs(s)>n||Math.abs(l)>n);return i.setBounds=(s,l)=>{t=s,r=s.size>0&&l&&l.every(Number.isFinite)&&l[0]<=l[2]&&l[1]<=l[3]?l:null},i}function Ao(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),i=Math.max(t.shown,a),s=c=>Math.max(1,Math.floor(t.fits(c))||0);if(s(i)>=e){let c=a,p=i;if(s(c)>=e)return[{radius:c,count:e}];for(let D=0;D<30;D++){let _=(c+p)/2;s(_)>=e?p=_:c=_}return[{radius:p,count:e}]}let l=c=>{let p=t.next?t.next(c):NaN;return Math.max(c+o,Number.isFinite(p)?p:0)},n=[i];for(;;){let c=n[n.length-1];if(l(a)>c)break;let p=a,D=c;for(let _=0;_<30;_++){let A=(p+D)/2;l(A)<=c?p=A:D=A}n.push(p)}let m=[],d=e;for(let c=n.length-1;c>=0&&d>0;c--){let p=Math.min(d,s(n[c]));m.push({radius:n[c],count:p}),d-=p}let F=Math.max(i+o,t.hidden||0);for(;d>0;){let c=Math.min(d,Math.max(1,Math.floor(2*Math.PI*F/o)));m.push({radius:F,count:c}),d-=c,F+=o}return m}function Co(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,s=e.y??0,l=t.map(D=>({id:D.id,theta:Math.atan2((D.y??0)-s,(D.x??0)-i)})).sort((D,_)=>D.theta-_.theta),n=r.filter(D=>D>0),m=n.reduce((D,_)=>D+_,0),d=[];n.forEach((D,_)=>{for(let A=0;A<D;A++)d.push({at:(A+(_+.5)/n.length)/D,ring:_})});for(let D=m;D<a;D++)d.push({at:(D-m+.5)/Math.max(a-m,1),ring:n.length-1});d.sort((D,_)=>D.at-_.at);let F=0,c=0;l.forEach((D,_)=>{let A=2*Math.PI*d[_].at;F+=Math.cos(D.theta-A),c+=Math.sin(D.theta-A)});let p=Math.hypot(F,c)>1e-9?Math.atan2(c,F):0;return l.forEach((D,_)=>{o.set(D.id,{angle:p+2*Math.PI*d[_].at,ring:Math.max(d[_].ring,0)})}),o}function ji(e=.1){let t=null,r=null,o=[],a=[0,0],s=yo(e,()=>t!==null&&r!==null,l=>{a[0]=0,a[1]=0;let n=t&&r&&l.fx==null?r.get(l.id):void 0;if(!n||!t)return a;let m=o[n.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(n.angle)*m-(l.x??0),a[1]=(t.y??0)+Math.sin(n.angle)*m-(l.y??0),a},(l,n,m)=>Math.hypot(l,n)>m);return s.setRing=(l,n,m)=>{let d=l&&n&&n.size>0&&m.length>0&&m.every(F=>Number.isFinite(F)&&F>=0);t=d?l:null,r=d?n:null,o=d?m:[]},s}function Ro(e,t,r){let o=go(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((_,A)=>o[A]),i=bo(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),s=Xi(r.centreStrength),l=new Set,n=bo(()=>e.forceCollide(_=>Math.max(60,_.radius)).strength(.5)),m=zi(),d=ji(),F=Yi(),c=null,p=new Set,D=e.forceSimulation(t.nodes).force("charge",i).force("centre",s).force("link",a).force("collide",n).force("settle",m).force("ring",d).force("bounds",F);return D.isolate=(_,A=!0)=>{l=_,s.setFocus(l,null),m.setFactors(l,1,1),F.setBounds(l,c);let g=A?_:new Set;if(g.size===p.size&&[...g].every(I=>p.has(I)))return;p=g;let C=Hi(t.nodes,p);i.setGroups(C),n.setGroups(C),o=go(t.links,p,r.linkStrength),a.strength((I,R)=>o[R])},D.focusCentre=_=>{s.setFocus(l,_)},D.settle=(_,A)=>{m.setFactors(l,_,A)},D.focusBounds=_=>{c=_,F.setBounds(l,c)},D.focusOutOfBounds=(_=0)=>F.outside(_),D.focusRing=(_,A,g)=>{d.setRing(_,A,g)},D.focusOffRing=(_=0)=>d.outside(_),D}function Gt(e){return Math.min(e.margin,e.width/2,e.height/2)}function So(e,t,r){let o=Gt(e);return[z(t,o,e.width-o),z(r,o,e.height-o)]}function To(e,t,r){let o=Gt(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function Lo(e,t){return Math.max(e==="focus"?.05:1,t)}function wo(e){return Lo(e.mode,e.magnification)}var wr={m:1,a:0};function Bo(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(wr.m=Lo(e.mode,t.magnification),wr.a=Math.min(1,t.amount),wr)}function on(e,t){return e*t/((e-1)*t+1)}function Br(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Ut(e,t,r,o={x:0,y:0,scale:1}){let a=wo(e),i=Bo(e),s=t-e.cx,l=r-e.cy,n=Math.hypot(s,l);if(n<1e-9){let D=_=>_<1?1/_:_;return o.x=e.cx,o.y=e.cy,o.scale=i?he(D(a),D(i.m),i.a):D(a),o}let m=s/n,d=l/n,F=To(e,m,d),c=n/F,p;if(e.mode==="focus"){if(c=Math.min(c,1),p=on(a,c),o.scale=Br(a,c,p),i){let D=on(i.m,c);p=he(p,D,i.a),o.scale=he(o.scale,Br(i.m,c,D),i.a)}}else p=on(a,c),o.scale=Br(a,c,p);return o.x=e.cx+m*p*F,o.y=e.cy+d*p*F,o}function Un(e,t,r){let o=wo(e),a=t-e.cx,i=r-e.cy,s=Math.hypot(a,i);if(s<1e-9)return[e.cx,e.cy];let l=a/s,n=i/s,m=To(e,l,n),d,F=Bo(e);if(F){let c=Math.min(s/m,1),p=0,D=1;for(let _=0;_<40;_++){let A=(p+D)/2;he(on(o,A),on(F.m,A),F.a)<c?p=A:D=A}d=(p+D)/2}else if(e.mode==="focus"){let c=Math.min(s/m,1);d=c/(o-(o-1)*c)}else{let c=o>1?o/(o-1)*.999999999:1/0,p=Math.min(s/m,c);d=p/(o-(o-1)*p)}return[e.cx+l*d*m,e.cy+n*d*m]}function an(e,t){return!(e>1+1e-9)||!(t>0)?1:z((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Mo(e,t){let r=Gt(e),o=z(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function Mr(e){return 2/3*e}function ko(e,t){return t>0?Re(Mr(t),t,e):1}function On(e,t,r,o,a,i){let s=Math.max(r-e,0,e-a),l=Math.max(o-t,0,t-i);return Math.hypot(s,l)}function kr(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Vi=.7;function Io(e,t){return t>0?1-Re(Vi*t,t,e):1}function Po(e){return Math.min(16,.25*e)}function Ir(e,t,r){if(e*t>=0||!(r>0))return e;let o=z(t/r,-1,1);return e*(1-o*o)}var Ot=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var No=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Ot}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Go=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Uo=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Oo(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Wo}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var tt=2048,Wo=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${tt}, i / ${tt}), 0);\n}`,Ho=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Ot}\n${Wo}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Xo=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,zo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Ot}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Yo=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,jo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Ot}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Vo=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,$o=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${Ot}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,qo=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Ko=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Ot}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Qo=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var ft=class{constructor(t,r=64){Rn(this,"stride",t);Rn(this,"data");Rn(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},sn=13,Nr=4,Gr=8,Ur=9,Or=14,Wr=9,na=0,Hr=1,we=.001,$i=.8,qi=5,Ki=10,Qi=.15,Ji=[0,0,0,.25];function Zi(e){return Rr(e.light)>Rr(e.dark)?[...e.light,1]:Ji}var Xr=24;function ra(e,t,r=0){if(e.count===0)return null;let o=e.data,a=1/0,i=1/0,s=-1/0,l=-1/0;for(let n=0;n<e.count*sn;n+=sn){let m=Math.max(o[n+5],o[n+6],r)+t;a=Math.min(a,Math.min(o[n+1],o[n+3])-m),s=Math.max(s,Math.max(o[n+1],o[n+3])+m),i=Math.min(i,Math.min(o[n+2],o[n+4])-m),l=Math.max(l,Math.max(o[n+2],o[n+4])+m)}return[a,i,s,l]}var es=0,Jo=1,Zo=2,ts=3;function Pr(){return{glow:0,field:new ft(sn),cells:new ft(Nr),lines:new ft(Gr),arrows:new ft(Ur),nodes:new ft(Or)}}function zr(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Pr(),Pr(),Pr()],labels:new ft(Wr)}}function Ht(e){return Math.sqrt(Math.min(e,2))}var ns={hideScale:0,labelRadius:0};function rs(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function ua(e,t,r,o=ns){let a=Ht(t.k);for(let i of e){let s=i.screen;Ut(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,s),s.visibility=ko(s.scale,o.hideScale),s.scale*=a,s.labelRange=Io(Math.hypot(s.x-r.cx,s.y-r.cy),o.labelRadius);let l=i.reveal??1;l<1&&(s.visibility*=Re(0,1,l),i.revealPop&&(s.scale*=rs(l)))}}function Yr(e){return e<=1?e:Math.sqrt(e)}function oa(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=we)continue;let s=Math.hypot(i.screen.x-t,i.screen.y-r)-dt(i);s>=o||a.set(i.sim.id,1-Re(0,o,s))}return a}function jr(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function aa(e,t,r){let o=!1,a=i=>{let s=i.active?1:0,l=gt(i.highlight??0,s,r);i.highlight=l,l!==s&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function gt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Wt(e){return e.highlight===void 0?e.active?1:0:Re(0,1,e.highlight)}function us(e,t){let r=1-z(t,0,1);return e?[0,r,1]:[r<1-we?1:0,r,0]}function dt(e){return e.sim.radius*e.screen.scale}function Vr(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<dt(e)+4}function ia(e,t,r,o=()=>!0){let a=null,i=1/0;for(let s of e){if(!o(s)||!Vr(s,t,r))continue;let l=Math.hypot(t-s.screen.x,r-s.screen.y);l<i&&(a=s,i=l)}return a}function $r(e,t,r,o=null){return o&&Vr(o,t,r)?o:ia(e,t,r)}function os(e,t,r,o,a,i){let s=a-r,l=i-o,n=s*s+l*l,m=n>0?z(((e-r)*s+(t-o)*l)/n,0,1):0;return Math.hypot(e-(r+m*s),t-(o+m*l))}function as(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,s=a.target.screen;i.visibility<.5&&s.visibility<.5||(o=Math.min(o,os(t,r,i.x,i.y,s.x,s.y)))}return o}function sa(e,t,r,o,a,i){return!a||!(i>0)||Vr(a,r,o)||!(as(t,r,o)<=i)?$r(e,r,o,a):ia(e,r,o,s=>s.active&&s!==a)??a}function la(e,t=zr()){let{nodes:r,links:o,hoveredId:a,options:i,palette:s}=e,l=z(e.hoverAmount??(a!==null?1:0),0,1),n=R=>t.layers[R.active?Zo:Jo],m=(R,L)=>{let Q=us(R.active,Wt(R));for(let S=0;S<ts;S++){let h=Q[S];h>we&&L(t.layers[S],h)}};t.labelColor=s.dark;let d=e.labelClip;t.labelClip=d&&d.radius>0?[d.x,d.y,d.radius]:[0,0,0];for(let R of t.layers)R.field.reset(),R.cells.reset(),R.lines.reset(),R.arrows.reset(),R.nodes.reset();t.labels.reset();let F=$i*l,c=R=>i.focusOnHover?F*(1-Wt(R)):0,p=In(s.lightgray,s.light,F),D=In(s.gray,s.light,F),_=(R,L,Q)=>_t(R,L,p,s.gray,Wt(Q)),A=(R,L,Q)=>_t(R,L,D,s.gray,Wt(Q));if(i.organic){let R=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:R,blend:qi*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2,wall:Zi(s)},t.lineHalfWidth=0,t.layers[es].glow=0,t.layers[Jo].glow=i.organicGlow,t.layers[Zo].glow=0;let L=R==="cells",Q=L?Math.max(0,i.cellSize??Ki):0,S=In(s.lightgray,s.gray,.3);for(let h of r){let E=h.screen.visibility;if(E<=we)continue;let y=c(h),w=dt(h)+Q;m(h,(O,P)=>{let B=O.field.alloc(),x=O.field.data;if(x[B]=0,x[B+1]=h.screen.x,x[B+2]=h.screen.y,x[B+3]=h.screen.x,x[B+4]=h.screen.y,x[B+5]=w,x[B+6]=w,x[B+10]=E,x[B+11]=E,x[B+12]=P,!L){_t(x,B+7,h.stroke,s.light,y);return}_t(x,B+7,p,S,Wt(h));for(let ee=0;ee<3;ee++){let _e=he(h.stroke[ee],s.light[ee],y);x[B+7+ee]=he(x[B+7+ee],_e,Qi)}let N=O.cells.alloc(),j=O.cells.data;j[N]=h.screen.x,j[N+1]=h.screen.y,j[N+2]=w*E,j[N+3]=0})}for(let h of o){if(!h.drawLine)continue;let E=h.source,y=h.target;E.screen.visibility<=we&&y.screen.visibility<=we||m(h,({field:w},O)=>{let P=w.alloc(),B=w.data;B[P]=1,B[P+1]=E.screen.x,B[P+2]=E.screen.y,B[P+3]=y.screen.x,B[P+4]=y.screen.y,B[P+5]=dt(E)*.55,B[P+6]=dt(y)*.55,_(B,P+7,h),B[P+10]=E.screen.visibility,B[P+11]=y.screen.visibility,B[P+12]=O})}}else if(t.membrane=null,t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let R of o){if(!R.drawLine)continue;let L=Math.min(R.source.screen.visibility,R.target.screen.visibility);if(L<=we)continue;let Q=n(R).lines,S=Q.alloc(),h=Q.data;h[S]=R.source.screen.x,h[S+1]=R.source.screen.y,h[S+2]=R.target.screen.x,h[S+3]=R.target.screen.y,_(h,S+4,R),h[S+7]=L}if(i.arrows){let R=2*Math.sqrt(i.linkThickness);for(let L of o){let Q=L.source.screen,S=L.target.screen,h=Math.min(Q.visibility,S.visibility);if(h<=we)continue;let E=S.x-Q.x,y=S.y-Q.y,w=Math.hypot(E,y),O=dt(L.target)+1;if(!(w>O+4*R))continue;let P=E/w,B=y/w,x=n(L).arrows,N=x.alloc(),j=x.data;j[N]=S.x-P*O,j[N+1]=S.y-B*O,j[N+2]=P,j[N+3]=B,j[N+4]=R,A(j,N+5,L),j[N+8]=h}}let g=a===null?void 0:r.find(R=>R.sim.id===a);for(let R of r)R!==g&&ea(n(R).nodes,R,c(R),s.light);g&&ea(n(g).nodes,g,c(g),s.light);let C=z(e.labelOpacity??1,0,1);if(C<=we&&!r.some(R=>(R.labelPin??0)>we))return t;let I=e.fadeHiddenLabels===!0;for(let R of r)R!==g&&ta(t,R,i,l,C,e.bounds,I);return g&&ta(t,g,i,l,C,e.bounds,I),t}function ea(e,t,r,o){let a=t.screen.visibility;if(a<=we)return;let i=dt(t),s=e.alloc(),l=e.data;l[s]=t.screen.x,l[s+1]=t.screen.y,l[s+2]=i,l[s+3]=t.shape,_t(l,s+4,t.fill,o,r),_t(l,s+7,t.stroke,o,r),l[s+10]=i*t.strokeFactor,l[s+11]=a,l[s+12]=r,l[s+13]=ca(t)?t.imageLayer:-1}function ca(e){return e.imageLayer!=null&&e.imageLayer>=0}function ta(e,t,r,o,a,i,s=!1){if(ca(t))return;let l=Wt(t),n=z(t.labelPin??0,0,1)*(1-o*(1-l)),m=Yr(t.screen.scale),d=l<1&&o<1?_o(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,F=Math.max(t.screen.labelRange*a*he(d,s?t.screen.visibility:1,l),n*t.screen.visibility);if(F<=we)return;let c=Math.max(l,n),p=c>0?he(m,Math.max(m,1),c):m;is(e,t,p,F,i,n>we)}function is(e,t,r,o,a,i=!1){let s=t.label;if(!s||s.w<=0)return;let l=s.w*r,n=s.h*r,m=dt(t),d=t.screen.x-l/2,F=t.screen.y+m+5*r;if(a){let g=a.padding;d=z(d,g,Math.max(g,a.width-g-l)),F+n>a.height-g&&(F=t.screen.y-m-5*r-n),F=Math.max(F,g)}let[c,p,D]=e.labelClip;if(!i&&D>0&&On(c,p,d,F,d+l,F+n)>=D)return;let _=e.labels.alloc(),A=e.labels.data;A[_]=d,A[_+1]=F,A[_+2]=l,A[_+3]=n,A[_+4]=s.u0,A[_+5]=s.v0,A[_+6]=s.u1,A[_+7]=s.v1,A[_+8]=i?-o:o}var ls=new Uint32Array(4),cs=new Float32Array([1]),fa=5,da=["u_size"];function fs(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[i,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let l=e.createShader(i);if(!l)throw new Error("could not create a WebGL shader");e.shaderSource(l,s),e.compileShader(l),e.attachShader(o,l),a.push(l)}return e.linkProgram(o),{program:o,shaders:a}}function ds(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function ms(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function ma(e,t,r,o){let a=[];function i(S){let h=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,new Float32Array(S),e.STATIC_DRAW),a.push(h),h}let s=i([-1,-1,1,-1,-1,1,1,1]),l=i([0,0,1,0,0,1,1,1]),n=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),m=[];function d(S,h,E){let{program:y,shaders:w}=fs(e,S,h),O={program:y,vao:e.createVertexArray(),u:{},names:E,shaders:w};return m.push(O),O}function F(S,h){e.bindVertexArray(S),e.bindBuffer(e.ARRAY_BUFFER,h),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function c(S,h,E,y,w,O){let P=d(S,h,[...da,...O]);F(P.vao,E);let B=e.createBuffer();a.push(B),e.bindBuffer(e.ARRAY_BUFFER,B);for(let[x,N,j]of w)e.enableVertexAttribArray(x),e.vertexAttribPointer(x,N,e.FLOAT,!1,y*4,j*4),e.vertexAttribDivisor(x,1);return e.bindVertexArray(null),{...P,instances:B}}let p=c(zo,Yo,s,Gr,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),D=c(jo,Vo,n,Ur,[[1,4,0],[2,1,4],[3,4,5]],[]),_=c($o,qo,s,Or,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),A=c(Ko,Qo,l,Wr,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),g=e.createTexture();e.bindTexture(e.TEXTURE_2D,g),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let C=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,C),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function I(S){let h=e.createTexture();return e.bindTexture(e.TEXTURE_2D,h),e.texStorage2D(e.TEXTURE_2D,1,S,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),h}function R(){let S=[I(e.R32UI),I(e.R32UI)],h=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,h),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let E=!0,y=S.map(O=>{let P=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,P),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,O,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,h),E&&(E=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),P});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!E){for(let O of y)e.deleteFramebuffer(O);for(let O of S)e.deleteTexture(O);return e.deleteRenderbuffer(h),null}let w=d(Ho,Xo,[...da,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return F(w.vao,s),e.bindVertexArray(null),{pass:w,ids:S,fbos:y,depth:h,data:[]}}let L=null;if(o&&e.getExtension("EXT_color_buffer_float")){let S=I(e.RGBA16F),h=I(e.R16F),E=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,E),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,S,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,h,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let y=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),y){let w=c(No,Go,s,sn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),O=o==="cells"?R():null,P=["u_field","u_opacity","u_blend","u_dpr","u_glow"];O&&P.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let B=d(Uo,Oo(!!O),P);L={field:w,fbo:E,texture:S,opacity:h,composite:B,cells:O}}else e.deleteFramebuffer(E),e.deleteTexture(S),e.deleteTexture(h)}let Q=[e.createFramebuffer(),e.createFramebuffer()];return{buffers:a,programs:m,unchecked:!0,membrane:L,line:p,arrow:D,node:_,label:A,atlas:g,images:C,mipFbos:Q}}function ha(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let i of a.shaders)e.deleteShader(i)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images);for(let a of t.mipFbos)e.deleteFramebuffer(a)}function pa(e,t,r,o,a){let i=Math.max(1,Math.round(t*o)),s=Math.max(1,Math.round(r*o));e.width=i,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let l=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!l)return null;let n=l,m=n.getExtension("KHR_parallel_shader_compile"),d=ma(n,i,s,a),F=null,c=0,p=[],D=[],_=!1;function A(){!d||!F||(n.bindTexture(n.TEXTURE_2D,d.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,F),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),g(n.TEXTURE_2D))}function g(x){n.texParameteri(x,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(x,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(x,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(x,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}let C=1,I=!0;function R(x,N){let[j,ee]=x.mipFbos,_e=c;for(let We=1;We<C;We++){n.bindFramebuffer(n.READ_FRAMEBUFFER,j),n.framebufferTextureLayer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,x.images,We-1,N),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee),n.framebufferTextureLayer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,x.images,We,N);let nt=Math.max(1,_e>>1);n.blitFramebuffer(0,0,_e,_e,0,0,nt,nt,n.COLOR_BUFFER_BIT,n.LINEAR),_e=nt}n.bindFramebuffer(n.FRAMEBUFFER,null)}function L(x){if(C<2)return!1;let[N,j]=x.mipFbos;n.bindFramebuffer(n.READ_FRAMEBUFFER,N),n.framebufferTextureLayer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,x.images,0,0),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,j),n.framebufferTextureLayer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,x.images,1,0);let ee=n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;return n.bindFramebuffer(n.FRAMEBUFFER,null),ee}function Q(){let x=d;if(!x||c===0||p.length===0)return;D.length!==p.length&&(n.deleteTexture(x.images),x.images=n.createTexture(),n.bindTexture(n.TEXTURE_2D_ARRAY,x.images),C=Math.floor(Math.log2(c))+1,n.texStorage3D(n.TEXTURE_2D_ARRAY,C,n.RGBA8,c,c,p.length),g(n.TEXTURE_2D_ARRAY),D=p.map(()=>null),I=L(x)),n.bindTexture(n.TEXTURE_2D_ARRAY,x.images),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let N=[];if(p.forEach((j,ee)=>{!j||j===D[ee]||(n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,c,c,1,n.RGBA,n.UNSIGNED_BYTE,j),D[ee]=j,N.push(ee))}),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),N.length!==0){if(!I){n.generateMipmap(n.TEXTURE_2D_ARRAY);return}n.disable(n.SCISSOR_TEST);for(let j of N)R(x,j)}}function S(x){x.preventDefault(),d=null}function h(){if(!_)try{d=ma(n,i,s,a),D=[],A(),Q(),B.onRestored?.()}catch(x){console.error("[Graph] Could not restore WebGL:",x)}}e.addEventListener("webglcontextlost",S),e.addEventListener("webglcontextrestored",h);function E(x,N){n.bindBuffer(n.ARRAY_BUFFER,x.instances),n.bufferData(n.ARRAY_BUFFER,N.view(),n.DYNAMIC_DRAW)}function y(x){n.useProgram(x.program),n.uniform2f(x.u.u_size??null,t,r)}let w=i/t,O=s/r;function P(x){if(!x.every(Number.isFinite))return[0,0,i,s];let N=Math.max(0,Math.floor(x[0]*w)-1),j=Math.min(i,Math.ceil(x[2]*w)+1),ee=Math.max(0,Math.floor(x[1]*O)-1),_e=Math.min(s,Math.ceil(x[3]*O)+1);return j<=N||_e<=ee?null:[N,s-_e,j-N,_e-ee]}let B={get organicSupported(){return!!d?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(x){F=x,A()},setImages(x,N){x!==c&&(D=[]),c=x,p=N.slice(),Q()},ready(){if(_||!d||n.isContextLost()||!d.unchecked)return!0;if(!ds(n,m,d.programs))return!1;d.unchecked=!1;try{ms(n,d.programs)}catch(x){throw ha(n,d),d=null,x}return!0},render(x){if(_||!d||n.isContextLost()||!B.ready())return;let N=d,j=1/o;n.viewport(0,0,i,s),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let ee=x.membrane,_e=Math.max(ee?.blend??0,.001);function We(W,ae,$){let Se=Math.max(1,Math.ceil($.count/tt)),re=W.data[ae];(!re||re.rows<Se)&&(re&&n.deleteTexture(re.texture),re={texture:n.createTexture(),rows:Math.max(Se,2*(re?.rows??0))},W.data[ae]=re,n.bindTexture(n.TEXTURE_2D,re.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,tt,re.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,re.texture);let ve=Math.floor($.count/tt),Ee=$.count-ve*tt;if(ve>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,tt,ve,n.RGBA,n.FLOAT,$.data,0),Ee>0){let Ie=ve*tt*Nr;n.texSubImage2D(n.TEXTURE_2D,0,0,ve,Ee,1,n.RGBA,n.FLOAT,$.data,Ie)}return re.texture}function nt(W,ae,$){let Se=We(W,$,ae.cells),re=W.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),y(re),n.uniform1i(re.u.u_cells??null,2),n.uniform1i(re.u.u_first??null,3),n.uniform1f(re.u.u_reach??null,Xr),n.uniform1f(re.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Se),n.bindVertexArray(re.vao);for(let ve of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,W.fbos[ve]),n.clearBufferuiv(n.COLOR,0,ls),n.clearBufferfv(n.DEPTH,0,cs),ae.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,W.ids[ve===0?1:0]),n.uniform1f(re.u.u_skipFirst??null,ve),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,ae.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),Se}function Xt(W,ae,$){if(!ee)return;let Se=7*_e+2,re=ra(ae.field,Se,ee.edgeWidth),ve=re&&P(re);if(!ve)return;n.enable(n.SCISSOR_TEST),n.scissor(ve[0],ve[1],ve[2],ve[3]),n.bindFramebuffer(n.FRAMEBUFFER,W.fbo),n.clear(n.COLOR_BUFFER_BIT);let Ee=W.field;E(Ee,ae.field),y(Ee),n.uniform1f(Ee.u.u_pad??null,Se),n.uniform1f(Ee.u.u_blend??null,_e),n.uniform1f(Ee.u.u_edge??null,ee.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(Ee.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,ae.field.count);let Ie=W.cells,zt=Ie?nt(Ie,ae,$):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let be=W.composite;n.useProgram(be.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,W.texture),n.uniform1i(be.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,W.opacity),n.uniform1i(be.u.u_opacity??null,1),n.uniform1f(be.u.u_blend??null,_e),n.uniform1f(be.u.u_dpr??null,o),n.uniform1f(be.u.u_glow??null,ae.glow),Ie&&zt&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,zt),n.uniform1i(be.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Ie.ids[0]),n.uniform1i(be.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,Ie.ids[1]),n.uniform1i(be.u.u_second??null,4),n.uniform2f(be.u.u_size??null,t,r),n.uniform1f(be.u.u_wall??null,ee.edgeWidth),n.uniform4f(be.u.u_wallTint??null,...ee.wall),n.uniform1f(be.u.u_reach??null,Xr)),n.bindVertexArray(be.vao),n.drawArrays(n.TRIANGLES,0,3),n.disable(n.SCISSOR_TEST)}function He(W,ae){if(W.field.count>0&&N.membrane&&Xt(N.membrane,W,ae),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),W.lines.count>0){let $=N.line;E($,W.lines),y($),n.uniform1f($.u.u_halfWidth??null,x.lineHalfWidth),n.uniform1f($.u.u_aa??null,j),n.bindVertexArray($.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,W.lines.count)}if(W.arrows.count>0){let $=N.arrow;E($,W.arrows),y($),n.bindVertexArray($.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,W.arrows.count)}if(W.nodes.count>0){let $=N.node;E($,W.nodes),y($),n.uniform1f($.u.u_aa??null,j),n.activeTexture(n.TEXTURE0+fa),n.bindTexture(n.TEXTURE_2D_ARRAY,N.images),n.uniform1i($.u.u_images??null,fa),n.bindVertexArray($.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,W.nodes.count)}}if(x.layers.forEach(He),x.labels.count>0&&F){let W=N.label;E(W,x.labels),y(W),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,N.atlas),n.uniform1i(W.u.u_atlas??null,0);let ae=x.labelColor;n.uniform3f(W.u.u_color??null,ae[0],ae[1],ae[2]);let $=x.labelClip;n.uniform4f(W.u.u_clip??null,$[0],$[1],$[2],Po($[2])),n.bindVertexArray(W.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,x.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){_||(_=!0,e.removeEventListener("webglcontextlost",S),e.removeEventListener("webglcontextrestored",h),d&&!n.isContextLost()&&ha(n,d),d=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return B}var Fa="static/graphExternalLinks",Da="static/graphConfig",va="static/graphLinkImages";function _a(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,s=.5,l=.5,n=.12,m=.02,d=1e3/60;function F(g,C){return typeof g=="number"&&isFinite(g)?g:C}function c(g){var C=Array.isArray(g)?g[0]:g,I=Array.isArray(g)?g[1]:g;return C>0&&I>0?[C/2,I/2]:null}function p(){var g=eo(),C=Cr();return C&&g.startsWith(C.replace(/^\\//,""))&&(g=g.slice(C.replace(/^\\//,"").length),g.startsWith("/")&&(g=g.slice(1))),g}function D(g){var C=document.querySelector(\'script[src="\'+g+\'"]\');return C?Promise.resolve():new Promise(function(I,R){var L=document.createElement("script");L.src=g,L.crossOrigin="anonymous",L.onload=I,L.onerror=R,document.head.appendChild(L)})}function _(g,C){g.textContent=C,g.style.display="flex",g.style.alignItems="center",g.style.justifyContent="center",g.style.color="var(--gray)",g.style.fontSize="0.9rem"}D("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){A()}).catch(function(g){console.error("[Graph] Failed to load libraries:",g);for(var C=document.querySelectorAll(".graph-container"),I=0;I<C.length;I++)_(C[I],"Graph could not load. Check your network connection.")});function A(){var g=window.d3;if(!g){console.error("[Graph] Libraries not loaded");return}var C="graph-visited",I="graph-hide-tags",R=!1;try{R=localStorage.getItem(I)==="true"}catch{}function L(T){R=T;try{localStorage.setItem(I,T?"true":"false")}catch{}}function Q(){be(),Ee()&&Ie()}var S=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function h(T,te){var G=document.createElement("button");G.type="button",G.className="graph-tags-toggle",G.innerHTML=S,G.setAttribute("aria-pressed",te?"true":"false"),G.setAttribute("aria-label","Hide tags"),G.title=te?"Show tags":"Hide tags",G.addEventListener("click",function(){L(!R),Q()}),T.appendChild(G)}var E=new Map;function y(T,te){return E.has(T)||E.set(T,fetch(kn(T+".json")).then(function(G){return G.ok?G.json():{}}).catch(function(G){return console.warn("[Graph] Could not load "+te+":",G),{}})),E.get(T)}function w(T){return/^https?:\\/\\//i.test(T)?T:kn(T)}function O(){return new Set(JSON.parse(localStorage.getItem(C)||"[]"))}function P(T){var te=O();te.add(T),localStorage.setItem(C,JSON.stringify(Array.from(te)))}function B(T,te){if(!T)return te;var G=document.createElement("div");G.style.color=T,G.style.position="absolute",G.style.visibility="hidden",document.body.appendChild(G);var U=getComputedStyle(G).color;return G.remove(),U||te}function x(T){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(T).catch(function(){}),new Promise(function(te){setTimeout(te,1500)})])}async function N(T,te,G,U){var bt=!!U;U=U||{};var Pe=ct(te);Pe===""&&(Pe="index");var Wn=O();to(T);function Ve(){return G!==void 0&&G!==_e}if(Ve())return function(){};var xe=JSON.parse(T.dataset.cfg||"{}");if(U.baseConfig==="global"||U.baseConfig==="local"){var ga=await y(Da,"the graph settings");if(Ve())return function(){};var Hn=ga[U.baseConfig==="local"?"localGraph":"globalGraph"];Hn&&typeof Hn=="object"?xe=_a(Hn,xe):console.warn("[Graph] No graph settings to start from; using the defaults.")}var $e=xe.display||{},ba=xe.forces||{},xa=xe.drag,Yt=xe.hover!==!1,qr=xe.tapAction==="select",Ea=F(xe.scale,1),ya=F(xe.fontSize,.6),Aa=!!xe.focusOnHover;function de(u,f=-1/0,v=1/0){return z(F($e[u],Gn[u]),f,v)}function Kr(u){return typeof $e[u]=="boolean"?$e[u]:Gn[u]}function mt(u){return F(ba[u],Fo[u])}var jt={organic:Kr("organic"),organicStyle:$e.organicStyle==="goo"||$e.organicStyle==="cells"?$e.organicStyle:Gn.organicStyle,cellSize:de("cellSize",0,60),organicBlend:de("organicBlend",.05,10),organicGlow:de("organicGlow",0,1),linkThickness:de("linkThickness",0),arrows:Kr("arrows"),textFadeThreshold:de("textFadeThreshold"),focusOnHover:Aa},Ca=getComputedStyle(document.documentElement),Qr=Ca.getPropertyValue("--bodyFont").trim()||"sans-serif",Xn=ya*15,Ra=x(Xn+"px "+Qr),Sa=xe.showExternalLinks!==!1?y(Fa,"external links"):Promise.resolve({}),Ta=xe.showLinkImages!==!1?y(va,"link images"):Promise.resolve({}),zn;try{var Jr=await fetchData;zn=new Map;for(var Zr in Jr)zn.set(ct(Zr),Jr[Zr])}catch(u){return console.error("[Graph] Error loading data:",u),function(){}}var eu=!bt&&!!xe.showTags&&xe.tagToggle!==!1,tu=eu&&R,La=await Sa||{},wa=await Ta||{};if(Ve())return function(){};for(var ge=xo({data:zn,externalLinks:La,slug:Pe,depth:xe.depth,showTags:!!xe.showTags,hideTags:tu,removeTags:xe.removeTags||[],nodeSize:de("nodeSize",0),linkImages:wa,imageSize:de("imageSize",.5,5)}),ht=new Map,cn=0;cn<ge.nodes.length;cn++)ht.set(ge.nodes[cn].id,ge.nodes[cn]);var Xe=null;if(Array.isArray(U.initial)&&(Xe=new Set(U.initial.filter(function(u){return ht.has(u)}))),U.positions)for(var nu in U.positions){var Yn=ht.get(nu),Vt=U.positions[nu];Yn&&Vt&&isFinite(Vt[0])&&isFinite(Vt[1])&&(Yn.x=Vt[0],Yn.y=Vt[1])}function rt(u){return Xe===null||Xe.has(u)}function Ba(){return Xe===null?ge:{nodes:ge.nodes.filter(function(u){return Xe.has(u.id)}),links:ge.links.filter(function(u){return Xe.has(u.source.id)&&Xe.has(u.target.id)}),linkKeys:ge.linkKeys}}var xt=Math.max(0,mt("linkDistance")),Ma={centreStrength:Tr(mt("centreForce")),chargeStrength:Do(mt("repelForce")),linkStrength:Tr(mt("linkForce")),linkDistance:xt};if(await Ra,Ve())return function(){};var qe={};function ru(){var u=getComputedStyle(document.documentElement);function f(v,b){return no(B(u.getPropertyValue(v).trim(),b))}qe.secondary=f("--secondary","#c792ea"),qe.tertiary=f("--tertiary","#82aaff"),qe.gray=f("--gray","#6c6c6c"),qe.lightgray=f("--lightgray","#d4d4d4"),qe.dark=f("--dark","#1a1a1a"),qe.light=f("--light","#f5f5f5")}ru();var ie=T.offsetWidth,se=T.offsetHeight||250,jn=window.devicePixelRatio||1,ue=document.createElement("canvas");ue.style.display="block",ue.style.touchAction="none",T.appendChild(ue);var Ne=null;try{Ne=pa(ue,ie,se,jn,jt.organic?jt.organicStyle:null)}catch(u){console.error("[Graph] Could not set up WebGL2:",u)}if(!Ne)return ue.remove(),_(T,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};jt.organic=jt.organic&&Ne.organicSupported,eu&&h(T,tu);var le=$e.lens==="focus"||$e.lens==="scroll"?$e.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",uu=Yt&&le==="focus",Vn=de("lensMagnification",1,16),Te=Vn,$n=de("lensReach",0),qn=de("lensPull",0,.9),ou=$n>0?1-qn:1,au=de("lensTransition",0),pt=de("lensSpread",0,200),ka=de("hoverLinkSlack",0),iu=de("hoverShift",0,4),Ia=de("hoverFade",0),Pa=Math.max(0,mt("hoverRestHold")),Na=Math.max(0,mt("hoverFocusHold")),su=Math.max(0,mt("hoverSettleFade")),lu=de("lensLinkPull",0,.9),Ga=de("lensLinkPullRadius",0),Ua=Math.min(.9,lu*a),fn=de("lensInset",0,Math.min(ie,se)/3),Et={hideScale:de("lensHideScale",0,1),labelRadius:de("lensLabelRadius",0)},Oa=1-de("lensSmoothing",0,.95),Kn=an(Te,i),Wa=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),yt=!1,dn=0,cu=po(ge.nodes.map(function(u){return u.text}),Xn,Qr,jn,Ne.maxTextureSize,Yr(Te*Ht(2)),de("labelWidth",0)*Xn);Ne.setLabelAtlas(cu.canvas);function Qn(u){var f=qe[u.tint];u.stroke=f,u.fill=u.hollow||u.imageLayer!=null?qe.light:f}for(var mn=[],ut=new Map,hn=0;hn<ge.nodes.length;hn++){var Ke=ge.nodes[hn],fu=Ke.tag||Ke.external,Jn={sim:Ke,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:Ke.external?Hr:na,tint:Ke.id===Pe||Ke.external?"secondary":Wn.has(Ke.id)||Ke.tag?"tertiary":"gray",hollow:fu,fill:null,stroke:null,strokeFactor:fu?.25:0,label:cu.rects[hn],active:!1,highlight:0,labelPin:0,reveal:1};Qn(Jn),mn.push(Jn),ut.set(Ke.id,Jn)}for(var At=mn.filter(function(u){return!!u.sim.image}).slice(0,Ne.maxImageLayers),Zn=0,er=0;er<At.length;er++)Zn=Math.max(Zn,At[er].sim.radius);var du=co(Zn*Te*Ht(2),jn,At.length),tr=At.map(function(){return null}),pn=!1;At.forEach(function(u,f){mo(w(u.sim.image)).then(function(v){if(!(nn||!v)){var b=fo(v,du,{shape:u.shape===Hr?"diamond":"disc",ring:n});b&&(tr[f]=b,pn=!0,It())}})});function Ha(){Ne.setImages(du,tr),At.forEach(function(u,f){tr[f]&&(u.imageLayer=f,u.strokeFactor=n,Qn(u))})}for(var nr=0,rr=0;rr<ge.nodes.length;rr++)nr=Math.max(nr,ge.nodes[rr].radius);var Xa=ge.links.map(function(u){var f=ge.linkKeys.has(u.target.id+`\n`+u.source.id);return{source:ut.get(u.source.id),target:ut.get(u.target.id),drawLine:!(f&&u.source.id.localeCompare(u.target.id)<0),active:!1,highlight:0}}),Ct,Be,ye,ze;function mu(){Ct=Ba(),Be=Ct.nodes,ye=mn.filter(function(u){return rt(u.sim.id)}),ze=Xa.filter(function(u){return rt(u.source.sim.id)&&rt(u.target.sim.id)})}var ne,hu,Rt,Fn,ur;function pu(){ne=Ro(g,Ct,Ma),ne.stop(),hu=ne.force("link"),Rt=Ct.links.map(function(){return xt}),Fn=Rt.slice(),ur=!0}mu(),pu();var k={mode:le,width:ie,height:se,margin:fn,cx:ie/2,cy:se/2,magnification:le==="focus"?1:Te,mix:le==="focus"?{magnification:Te,amount:0}:null},$t=[ie/2,se/2],ot=1,Ye=null,St=le==="focus"?0:1,Tt=St,qt=new Map,Ft=!0,X={k:1,x:ie/2,y:se/2},Kt=!0,Ae=null,pe=[0,0],je=null;function Dn(){for(var u={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},f=0;f<Be.length;f++){var v=Be[f];v.x<u.minX&&(u.minX=v.x),v.x>u.maxX&&(u.maxX=v.x),v.y<u.minY&&(u.minY=v.y),v.y>u.maxY&&(u.maxY=v.y)}return u}function Qt(){var u=Dn();return isFinite(u.minX)?[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2]:[0,0]}function Fu(u,f){var v=2*(fn+Math.min(f,Math.min(ie,se)/8)),b=Math.max(ie-v,1)/Math.max(u.maxX-u.minX,1),M=Math.max(se-v,1)/Math.max(u.maxY-u.minY,1);return z(Math.min(b,M,1)*Ea,e,t)}var Du=!!U.stableFit;function za(u){var f=Math.max(ie/2-fn,1),v=Math.max(se/2-fn,1);return{minX:Math.min(isFinite(u.minX)?u.minX:0,-f),minY:Math.min(isFinite(u.minY)?u.minY:0,-v),maxX:Math.max(isFinite(u.maxX)?u.maxX:0,f),maxY:Math.max(isFinite(u.maxY)?u.maxY:0,v)}}function or(){var u=Dn();if(Du&&(u=za(u)),!isFinite(u.minX))return{k:1,x:ie/2,y:se/2};var f=Fu(u,0);f=Fu(u,nr*Ht(f));var v=le==="scroll"&&Ae?Ae:[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2];return{k:f,x:ie/2-f*v[0],y:se/2-f*v[1]}}function Ya(u){var f=Kt?1:Sr(Oa,u),v=Kt?1:u/au,b=!1,M=.15;if(Ye&&(Ye.t=Kt?1:gt(Ye.t,1,u/Ye.ms),ja(he(Ye.from,Ye.to,Re(0,1,Ye.t))),Ye.t>=1&&(Ye=null,Ce&&hr()),b=!0),Kt)X=or(),b=!0;else if(le==="scroll"){if(je&&!J){var H=Ae||Qt(),Y=_u(je.at()),Z=he(H[0],Y[0],f),q=he(H[1],Y[1],f);Ae=[Z,q],Math.hypot(Y[0]-Z,Y[1]-q)*X.k*Te<.5&&(Ae=je.release?null:Y,je.hold||(je=null))}var K=Ce?X.k:he(X.k,or().k,M),ce=Ae||Qt();b=vu(K,ie/2-K*ce[0],se/2-K*ce[1])}else if(!(De||Fe!==null&&!Me)){var V=or(),oe=he(X.k,V.k,M);b=vu(oe,he(X.x,V.x,M),he(X.y,V.y,M))}if(le==="focus"){var Oe=So(k,$t[0],$t[1]),Le=De?1:f,ke=he(k.cx,Oe[0],Le),st=he(k.cy,Oe[1],Le),vt=he(k.magnification,ot,f);(Math.abs(vt-ot)<.001||St>=1)&&(vt=ot);var ku=gt(St,Tt,v);(Math.abs(ke-k.cx)>.01||Math.abs(st-k.cy)>.01||ku!==St||vt!==k.magnification)&&(b=!0),k.cx=ke,k.cy=st,St=ku,k.magnification=vt,k.mix.amount=Re(0,1,St)}else if(!J&&(pe[0]!==0||pe[1]!==0)){gu(pe[0]*u,pe[1]*u);var Iu=Math.pow(.94,u/16);pe[0]*=Iu,pe[1]*=Iu,Math.hypot(pe[0],pe[1])<.01&&(pe=[0,0]),b=!0}var ci=!Wa||yt||J?1:0,Pu=gt(dn,ci,v);return Pu!==dn&&(b=!0),dn=Pu,Kt=!1,b}function ja(u){Te=u,Kn=an(u,i),k.mix?k.mix.magnification=u:k.magnification=u}function vu(u,f,v){var b=Math.abs(u-X.k)>X.k*1e-4||Math.abs(f-X.x)>.01||Math.abs(v-X.y)>.01;return X={k:u,x:f,y:v},b}function _u(u){var f=Dn();return isFinite(f.minX)?[z(u[0],f.minX,f.maxX),z(u[1],f.minY,f.maxY)]:u}function gu(u,f){Ae||(Ae=Qt());var v=1/(X.k*Te),b=[Ae[0]-u*v,Ae[1]-f*v];Ae=_u(b),Ae[0]!==b[0]&&(pe[0]=0),Ae[1]!==b[1]&&(pe[1]=0)}function Dt(u,f){var v=Un(k,u,f);return[(v[0]-X.x)/X.k,(v[1]-X.y)/X.k]}var Fe=null,Jt=[],Qe=!0,J=null,De=null,vn=!1,Lt=!1,at=null,_n=new Set,Ce=null,Je=null,Ze=null,gn=0,ar=!1,ir=0;Ne.onRestored=me;function wt(){return Fe!==null&&ut.get(Fe)||null}function Zt(u){ne.alpha()<u&&ne.alpha(u)}function bn(){var u=wt(),f=De||(u?u.sim:null);at&&at!==f&&(at.fx=null,at.fy=null),f&&f!==at&&(f.fx=f.x,f.fy=f.y),at=f,ne.isolate(_n,!De),ne.focusCentre(Ze),ne.alphaTarget(De?.3:u?.18:0),ir=performance.now()}function Ge(u){if(u!==Fe){Fe=u,_n=jr(ye,ze,u);var f=wt();Ze=f&&isFinite(f.sim.x)&&isFinite(f.sim.y)?[f.sim.x,f.sim.y]:null,le==="scroll"&&u!==null&&!Ae&&(Ae=Qt()),hr(),bn(),Zt(.2),le==="focus"&&(ue.style.cursor=sr(wt())),me(),typeof U.onHover=="function"&&Jt.push(u)}}function Va(u,f){var v=ie/2,b=se/2,M=Ir(f[0]-u[0],(u[0]+f[0])/2-v,v),H=Ir(f[1]-u[1],(u[1]+f[1])/2-b,b);if(!(M===0&&H===0)){var Y=Dt(u[0],u[1]),Z=Dt(u[0]+M,u[1]+H),q=(Y[0]-Z[0])*iu,K=(Y[1]-Z[1])*iu;if(!(!isFinite(q)||!isFinite(K)||q===0&&K===0)){for(var ce=0;ce<ye.length;ce++)if(ye[ce].active){var V=ye[ce].sim;V.x+=q,V.y+=K,V.fx!=null&&(V.fx+=q),V.fy!=null&&(V.fy+=K)}Ze&&(Ze=[Ze[0]+q,Ze[1]+K],ne.focusCentre(Ze)),Ft=!0,me()}}}function bu(u){return!(typeof U.canOpen=="function"&&!U.canOpen(u))}function sr(u){return u&&bu(u.sim.id)?"pointer":""}function xu(u){bu(u.id)&&(u.external?window.open(u.id,"_blank","noopener,noreferrer"):window.location.href=kn(u.id))}function lr(u){var f=ue.getBoundingClientRect();return[u.clientX-f.left,u.clientY-f.top]}function xn(u){return $r(ye,u[0],u[1],wt())}function cr(u){var f=sa(ye,ze,u[0],u[1],wt(),ka);return f?f.sim.id:null}function $a(){return cr([k.cx,k.cy])}function Eu(u){if(!(J||u.pointerType==="mouse"&&u.button!==0)){It(),Lt=!1;var f=lr(u);Je=f,u.pointerType!=="touch"&&(yt=!0);var v=xn(f);if(J={id:u.pointerId,start:f,last:f,lastTime:u.timeStamp,startTime:u.timeStamp,moved:!1,stopsFling:le==="scroll"&&Math.hypot(pe[0],pe[1])>m},pe=[0,0],ue.setPointerCapture)try{ue.setPointerCapture(u.pointerId)}catch{}le==="focus"?($t=f,Me||(Tt=1,ot=ou),v&&xa&&u.pointerType==="mouse"&&(De=v.sim,bn(),Zt(.3)),(Yt||De)&&Ge(v?v.sim.id:null)):(je=null,Yt&&!qr&&(vn=!0),me())}}function yu(u){It();var f=lr(u),v=Je;if(Je=f,!J||u.pointerId!==J.id){if(u.pointerType==="touch")return;if(yt||me(),yt=!0,!uu){ue.style.cursor=sr(xn(f));return}Lt=!1;var b=Fe;Ge(cr(f)),v&&Fe!==null&&Fe===b&&Va(v,f);return}var M=f[0]-J.last[0],H=f[1]-J.last[1],Y=Math.max(u.timeStamp-J.lastTime,1);J.last=f,J.lastTime=u.timeStamp,Math.hypot(f[0]-J.start[0],f[1]-J.start[1])>6&&(J.moved=!0),le==="focus"?$t=f:J.moved&&(gu(M,H),pe=[.7*pe[0]+.3*M/Y,.7*pe[1]+.3*H/Y]),me()}function En(u){if(!(!J||u.pointerId!==J.id)){It();var f=lr(u),v=!J.moved&&!J.stopsFling&&u.timeStamp-J.startTime<500;if(u.timeStamp-J.lastTime>80&&(pe=[0,0]),De&&(De=null,bn()),J=null,le==="focus"&&u.pointerType!=="mouse"&&(Tt=0,ot=1),u.type==="pointerup"&&v){var b=xn(f);if(le==="scroll"&&qr){if(b&&b.sim.id===Fe)xu(b.sim);else if(Fe!==null)Ge(null);else if(b){Ge(b.sim.id);var M=b.sim;je={at:function(){return[M.x,M.y]},hold:!0}}else{Ge(null);var H=Dt(f[0],f[1]);isFinite(H[0])&&isFinite(H[1])&&(je={at:function(){return H}})}je&&(pe=[0,0])}else b&&xu(b.sim)}if(le!=="scroll"&&(u.pointerType==="touch"||!Yt)&&Ge(null),!uu&&u.pointerType!=="touch"){var Y=sr(xn(f));Y&&(ue.style.cursor=Y)}me()}}function Au(u){J||u.pointerType==="touch"||(Je=null,yt=!1,me(),le==="scroll"?ue.style.cursor="":(Lt=!1,Ge(null)))}function Cu(u){le!=="focus"||u.pointerType==="touch"||J&&u.pointerId===J.id||(Mt=[u.clientX,u.clientY],Ru())}function Ru(){if(Mt){var u=ue.getBoundingClientRect(),f=u.left,v=u.top,b=u.left+u.width,M=u.top+u.height;if(Me&&Me.box){var H=u.left+u.width/2,Y=u.top+u.height/2;f=H-Me.box[0],b=H+Me.box[0],v=Y-Me.box[1],M=Y+Me.box[1]}var Z=On(Mt[0],Mt[1],f,v,b,M),q,K;Me?(q=1-Me.pull*kr(Z,$n),K=0):(q=Z>0?1-qn*kr(Z,$n):ou,K=Z>0?0:1),!(K===0&&Tt===0&&q===1&&ot===1)&&($t=[Mt[0]-u.left,Mt[1]-u.top],ot=q,Tt=K,me())}}function Su(){J||(yt=!1,Tt=0,ot=1,me())}ue.addEventListener("pointerdown",Eu),ue.addEventListener("pointermove",yu),ue.addEventListener("pointerup",En),ue.addEventListener("pointercancel",En),ue.addEventListener("pointerleave",Au),window.addEventListener("pointermove",Cu,{passive:!0}),document.documentElement.addEventListener("mouseleave",Su);var Tu=zr(),fr={x:k.cx,y:k.cy,radius:Et.labelRadius},Bt={nodes:ye,links:ze,hoveredId:null,options:jt,palette:qe,bounds:{width:ie,height:se,padding:4},labelClip:fr,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:le==="scroll"&&pt>0};function qa(){if(Fe===null||Ce||!(X.k>0)){ne.focusBounds(null);return}var u=Mo(k,Kn);ne.focusBounds([(u[0]-X.x)/X.k,(u[1]-X.y)/X.k,(u[2]-X.x)/X.k,(u[3]-X.y)/X.k])}function dr(u){var f=ie<=se?Ut(k,k.cx+u,k.cy):Ut(k,k.cx,k.cy+u);return{radius:Math.hypot(f.x-k.cx,f.y-k.cy),scale:f.scale}}function mr(u){var f=ie<=se?Un(k,k.cx+u,k.cy):Un(k,k.cx,k.cy+u);return Math.hypot(f[0]-k.cx,f[1]-k.cy)}function Ka(u){if(le!=="scroll"||!(pt>0)||!u)return null;var f=[],v=0;if(_n.forEach(function(V){var oe=ut.get(V);oe&&V!==u.sim.id&&(f.push(oe.sim),v=Math.max(v,oe.sim.radius))}),f.length===0)return null;var b=Ht(X.k),M=v*b,H=u.sim.radius*b*Te,Y=mr(H+.75*pt),Z=mr(H+.75*pt+M*dr(Y).scale),q=Qa(),K=Et.hideScale>0?an(Te,Et.hideScale):.9,ce=Ao(f.length,{inner:Z,shown:.95*Math.max(Kn,K)*q,hidden:Et.hideScale>0?an(Te,Mr(Et.hideScale))*Ja():0,spacing:pt/Te+2*M,fits:function(V){var oe=dr(V);return 2*Math.PI*oe.radius/(pt+2*M*oe.scale)},next:function(V){var oe=dr(V);return mr(oe.radius+pt+2*M*oe.scale)}});return ce.length===0?null:{hub:u.sim,slots:Co(u.sim,f,ce.map(function(V){return V.count})),radii:ce.map(function(V){return V.radius}),world:ce.map(function(V){return V.radius/X.k})}}function Qa(){return Math.max(Math.min(ie,se)/2-Gt(k),1)}function Ja(){var u=Gt(k);return Math.max(Math.hypot(ie/2-u,se/2-u),1)}function hr(){Ce=Ka(wt()),Ce?ne.focusRing(Ce.hub,Ce.slots,Ce.world):ne.focusRing(null,null,[]),Ft=!0}function Za(){if(Ft){Ft=!1;var u=Fe!==null?Ua:lu*(k.mix?k.mix.amount:1),f=!!Ce&&X.k>0;if(!(u===0&&ur&&!f)){qt.clear(),Fe!==null?qt.set(Fe,1):u>0&&oa(ye,k.cx,k.cy,Ga,qt);for(var v=0,b=0;b<Ct.links.length;b++){var M=Ct.links[b],H=null;f&&(M.source===Ce.hub?H=Ce.slots.get(M.target.id):M.target===Ce.hub&&(H=Ce.slots.get(M.source.id)));var Y=H?Ce.world[H.ring]:Eo(xt,u,qt.get(M.source.id)||0,qt.get(M.target.id)||0);Fn[b]=Y,v=Math.max(v,Math.abs(Y-Rt[b]))}if(v>r*Math.max(xt,1)){var Z=Rt;Rt=Fn,Fn=Z,ur=u===0&&!f,hu.distance(function(q,K){return Rt[K]}),Zt(o)}}}}var ei=Math.max(0,F(U.revealFade,600)),pr=!1,en=[],yn=null,Fr=0,Ue=null,tn=!1,Me=null,Mt=null;function ti(u,f){return typeof u=="string"?u:typeof u=="function"?u(f):u&&typeof u=="object"?u[f]:null}function kt(u){return!!u&&isFinite(u.x)&&isFinite(u.y)}function ni(){for(var u=0,f=0,v=0,b=0;b<Be.length;b++)kt(Be[b])&&(u+=Be[b].x,f+=Be[b].y,v++);return v>0?[u/v,f/v]:null}function ri(u,f,v,b,M){if(u.vx=0,u.vy=0,!kt(u)){if(b){var H=Dt(ie/2,se/2);if(isFinite(H[0])&&isFinite(H[1])){var Y=Math.random()*2*Math.PI,Z=1/Math.max(X.k,1e-9);u.x=H[0]+Math.cos(Y)*Z,u.y=H[1]+Math.sin(Y)*Z;return}}var q=f!=null&&rt(f)?ht.get(f):null;if(!kt(q)){q=null;for(var K=0;K<ge.links.length&&!q;K++){var ce=ge.links[K],V=ce.source===u?ce.target:ce.target===u?ce.source:null;V&&rt(V.id)&&kt(V)&&(q=V)}}var oe,Oe,Le,ke;if(q)Oe=q.x,Le=q.y,oe=M&&Math.hypot(Oe-M[0],Le-M[1])>=1?Math.atan2(Le-M[1],Oe-M[0]):Math.random()*2*Math.PI,oe+=(Math.random()-.5)*(Math.PI/1.5),ke=q.radius+u.radius+4;else{var st=Dn();Oe=M?M[0]:0,Le=M?M[1]:0,oe=Math.random()*2*Math.PI,ke=isFinite(st.minX)?Math.hypot(st.maxX-st.minX,st.maxY-st.minY)/2+Math.max(xt,30):Math.random()*10}if(u.x=Oe+Math.cos(oe)*ke,u.y=Le+Math.sin(oe)*ke,v&&q){var vt=Math.max(.6*xt,3*(q.radius+u.radius))/1.5;u.vx=Math.cos(oe)*vt,u.vy=Math.sin(oe)*vt}}}function ui(){var u=ne.alpha();ne.stop(),mu(),Bt.nodes=ye,Bt.links=ze,pu(),ne.alpha(Math.max(u,.3)),_n=jr(ye,ze,Fe),hr(),bn(),me()}function oi(){if(en.length!==0){var u=en;if(en=[],Xe!==null){for(var f=ni(),v=0,b=0;b<u.length;b++)for(var M=u[b].ids,H=0;H<M.length;H++){var Y=M[H],Z=ht.get(Y);if(!(!Z||Xe.has(Y))){var q=!!u[b].pop;ri(Z,ti(u[b].from,Y),q,!!u[b].centre,f),Xe.add(Y);var K=ut.get(Y);K.revealMs=Math.max(0,F(u[b].fade,ei)),K.revealPop=q,K.reveal=K.revealMs>0?0:1,K.highlight=0,K.reveal<1&&(pr=!0),v++}}v!==0&&ui()}}}function ai(u){if(!pr)return!1;for(var f=!1,v=0;v<ye.length;v++){var b=ye[v];b.reveal>=1||(b.reveal=gt(b.reveal,1,u/b.revealMs),b.reveal<1&&(f=!0))}return pr=f,!0}var it=null;function Lu(){it&&it!==at&&it!==De&&(it.fx=null,it.fy=null),it=null}function ii(u){tn=!1;var f=yn!==null&&rt(yn)?ht.get(yn):null;if(!f||!kt(f)||!Je||J||!(Fr>0)||f===at||f===De){Lu();return}it!==f&&Lu(),it=f;var v=Je[0],b=Je[1];Ue&&(v=ie/2+Ue[0]*Math.tanh((v-ie/2)/Ue[0]),b=se/2+Ue[1]*Math.tanh((b-se/2)/Ue[1]));var M=Dt(v,b),H=M[0]-f.x,Y=M[1]-f.y,Z=Math.hypot(H,Y);if(isFinite(Z)&&Z>=.5){var q=Z*Sr(.04,u),K=Fr*u/1e3/Math.max(X.k,1e-9),ce=Math.min(Z,q,K);f.x+=H/Z*ce,f.y+=Y/Z*ce,tn=!0}if(Ue){var V=Ut(k,f.x*X.k+X.x,f.y*X.k+X.y),oe=z(V.x,ie/2-Ue[0],ie/2+Ue[0]),Oe=z(V.y,se/2-Ue[1],se/2+Ue[1]);if(oe!==V.x||Oe!==V.y){var Le=Dt(oe,Oe);isFinite(Le[0])&&isFinite(Le[1])&&(f.x=Le[0],f.y=Le[1],tn=!0)}}if(f.fx=f.x,f.fy=f.y,!!tn){Ft=!0,me();for(var ke=0;ke<ze.length;ke++)if(ze[ke].source.sim===f||ze[ke].target.sim===f){Zt(.05);break}}}function si(){if(Jt.length!==0){var u=Jt;Jt=[];for(var f=0;f<u.length;f++)try{U.onHover(u[f])}catch(v){console.error("[Graph] Director error:",v)}}}var wu={nodes:function(){return ge.nodes.map(function(u){return{id:u.id,text:u.text,tag:u.tag,external:u.external}})},links:function(){return ge.links.map(function(u){return[u.source.id,u.target.id]})},isRevealed:function(u){return ht.has(u)&&rt(u)},reveal:function(u,f,v){en.push({ids:[].concat(u||[]),from:f,fade:v&&v.fade,pop:!!(v&&v.pop),centre:!!(v&&v.centre)}),me()},follow:function(u,f,v){yn=u??null,Fr=F(f,120),Ue=c(v),me()},lensOutside:function(u){u?Me={box:c(u.box),pull:z(F(u.pull,qn),0,.9)}:Me=null,Ru(),me()},magnify:function(u,f){var v=u==null?Vn:z(F(u,Vn),1,16),b=Math.max(0,F(f,au));Ye={from:Te,to:v,t:0,ms:b},me()},lensMode:function(){return le},unfocus:function(){vn=!1,Lt=!1,Ge(null),pe=[0,0],le==="scroll"&&(je={at:Qt,release:!0}),me()},focus:function(u){if(u==null){wu.unfocus();return}!ut.has(u)||!rt(u)||(vn=!1,Lt=!0,Ge(u),me())},setStableFit:function(u){Du=!!u,me()},pinLabel:function(u,f){var v=ut.get(u);v&&(v.labelPin=f===!1?0:typeof f=="number"?z(f,0,1):1,me())},positions:function(){for(var u={},f=0;f<Be.length;f++)kt(Be[f])&&(u[Be[f].id]=[Be[f].x,Be[f].y]);return u},hovered:function(){return Fe}},nn=!1,Dr=!1,rn=performance.now(),An=!0;function It(){!Dr||nn||(Dr=!1,rn=performance.now()-d,requestAnimationFrame(vr))}function me(){Qe=!0,It()}function Bu(){ru(),mn.forEach(Qn),me()}document.addEventListener("themechange",Bu);var Cn=typeof IntersectionObserver=="function"?new IntersectionObserver(function(u){An=u[u.length-1].isIntersecting,An&&It()}):null;Cn&&Cn.observe(ue);function li(){try{return Ne.ready()}catch(u){return console.error("[Graph] Could not set up WebGL2:",u),Mu(),_(T,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function vr(u){if(!nn){var f=z((u||performance.now())-rn,0,50);rn=u||performance.now(),si();var v=Ya(f);if(v&&(Qe=!0,Ft=!0),oi(),ai(f)&&(Qe=!0),ii(f),De&&J){var b=Dt(J.last[0],J.last[1]),M=Math.hypot(b[0]-De.x,b[1]-De.y);M>l/Math.max(X.k,1e-9)&&(ir=rn,Zt(.3)),De.fx=De.x=b[0],De.fy=De.y=b[1],Ze=[b[0],b[1]],ne.focusCentre(Ze),Qe=!0}var H=!1;if(qa(),Fe!==null||De){var Y=rn-ir,Z=Lr(Y,Na,su),q=De?Z:Lr(Y,Pa,su);ne.settle(Z,q);var K=s/Math.max(X.k,1e-9);H=Z===0&&q===0&&!ne.focusOutOfBounds(K)&&!ne.focusOffRing(K)}else ne.settle(1,1);if(!H&&ne.alpha()>=ne.alphaMin()&&(ne.tick(),Qe=!0,Ft=!0),pn&&(pn=!1,Ha(),Qe=!0),(Qe||ar)&&An&&li()){Qe=!1,ua(ye,X,k,Et),Lt||(le==="scroll"?vn&&Ge($a()):(Fe!==null||tn&&Yt)&&Je&&!J&&Ge(cr(Je)));var ce=f/Ia,V=Fe!==null?1:0;gn=gt(gn,V,ce),ar=aa(ye,ze,ce)||gn!==V,Bt.hoveredId=Fe,Bt.hoverAmount=Re(0,1,gn),fr.x=k.cx,fr.y=k.cy,Bt.labelOpacity=Re(0,1,dn),la(Bt,Tu),Ne.render(Tu)}if(!nn){Za();var oe=An&&(Qe||ar)||v||en.length>0||Jt.length>0||pn||!H&&ne.alpha()>=ne.alphaMin();oe?requestAnimationFrame(vr):Dr=!0}}}if(typeof U.attach=="function")try{U.attach(wu)}catch(u){console.error("[Graph] Director error:",u)}function Mu(){nn=!0,ne.stop(),ue.removeEventListener("pointerdown",Eu),ue.removeEventListener("pointermove",yu),ue.removeEventListener("pointerup",En),ue.removeEventListener("pointercancel",En),ue.removeEventListener("pointerleave",Au),window.removeEventListener("pointermove",Cu),document.documentElement.removeEventListener("mouseleave",Su),document.removeEventListener("themechange",Bu),Cn&&Cn.disconnect(),Ne.destroy()}return vr(),Mu}var j=[],ee=[],_e=0,We=0;function nt(){for(var T=0;T<j.length;T++)j[T]();j=[]}function Xt(){We++;for(var T=0;T<ee.length;T++)ee[T]();ee=[]}var He=[],W=[],ae=null,$=null,Se=null;function re(T,te){for(var G=T.composedPath?T.composedPath():[T.target],U=0;U<G.length;U++)if(G[U].matches&&G[U].matches(te))return!0;return!1}function ve(){Xt();for(var T=0;T<He.length;T++){He[T].classList.remove("active");var te=He[T].closest(".sidebar");te&&(te.style.zIndex="")}}function Ee(){for(var T=0;T<He.length;T++)if(He[T].classList.contains("active"))return!0;return!1}function Ie(){Xt();for(var T=We,te=p(),G=0;G<He.length;G++){var U=He[G];U.classList.add("active");var bt=U.closest(".sidebar");bt&&(bt.style.zIndex="1");var Pe=U.querySelector(".global-graph-container");Pe&&(function(Wn){N(Wn,te,void 0).then(function(Ve){T!==We?Ve():ee.push(Ve)}).catch(function(Ve){console.error("[Graph] Global render error:",Ve)})})(Pe)}}function zt(){Ee()?ve():Ie()}function be(){nt();var T=++_e,te=p();P(te);for(var G=document.querySelectorAll(".graph-container"),U=0;U<G.length;U++)(function(bt){N(bt,te,T).then(function(Pe){T===_e&&j.push(Pe)}).catch(function(Pe){console.error("[Graph] Local render error:",Pe)})})(G[U])}function ln(T){var te=T.detail?T.detail.url:p();if(P(ct(te)),be(),He=Array.from(document.querySelectorAll(".global-graph-outer")),Se)for(var G=0;G<W.length;G++)W[G].removeEventListener("click",Se);W=Array.from(document.querySelectorAll(".global-graph-icon")),Se=function(){zt()};for(var G=0;G<W.length;G++)W[G].addEventListener("click",Se);ae&&document.removeEventListener("click",ae),ae=function(U){Ee()&&!re(U,".global-graph-container, .global-graph-icon")&&ve()},document.addEventListener("click",ae),$&&document.removeEventListener("keydown",$),$=function(U){if(U.key==="Escape"){Ee()&&ve();return}U.key==="g"&&(U.ctrlKey||U.metaKey)&&!U.shiftKey&&(U.preventDefault(),zt())},document.addEventListener("keydown",$),Ee()&&Ie()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){ln({detail:{url:p()}})}):ln({detail:{url:p()}}),document.addEventListener("prenav",function(){nt(),Xt()}),document.addEventListener("nav",ln),document.addEventListener("render",ln),window.quartzGraph={version:1,recolours:!0,render:function(T,te,G){return N(T,te,void 0,G||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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