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
var graph_inline_default = 'var fi=Object.defineProperty;var di=(e,t,r)=>t in e?fi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Sn=(e,t,r)=>di(e,typeof t!="symbol"?t+"":t,r);var Ds=Object.hasOwnProperty;var Wu,fe,Hu,mi,ct,Nu,Xu,zu,gr,Ln,sn,Yu,yr,xr,Er,hi,ju={},Mn=[],pi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,kn=Array.isArray;function tt(e,t){for(var r in t)e[r]=t[r];return e}function Ar(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function br(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Hu,__i:-1,__u:0};return a==null&&fe.vnode!=null&&fe.vnode(i),i}function Ut(e){return e.children}function wn(e,t){this.props=e,this.context=t}function Gt(e,t){if(t==null)return e.__?Gt(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Gt(e):null}function Fi(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=tt({},t);i.__v=t.__v+1,fe.vnode&&fe.vnode(i),Ku(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??Gt(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,_i(o,i,a),t.__e=t.__=null,i.__e!=r&&Vu(i)}}function Vu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Vu(e)}function Gu(e){(!e.__d&&(e.__d=!0)&&ct.push(e)&&!Bn.__r++||Nu!=fe.debounceRendering)&&((Nu=fe.debounceRendering)||Xu)(Bn)}function Bn(){try{for(var e,t=1;ct.length;)ct.length>t&&ct.sort(zu),e=ct.shift(),t=ct.length,Fi(e)}finally{ct.length=Bn.__r=0}}function $u(e,t,r,o,a,i,s,l,n,m,d){var F,c,p,v,_,A,b,C=o&&o.__k||Mn,I=t.length;for(n=vi(r,t,C,n,I),F=0;F<I;F++)(p=r.__k[F])!=null&&(c=p.__i!=-1&&C[p.__i]||ju,p.__i=F,A=Ku(e,p,c,a,i,s,l,n,m,d),v=p.__e,p.ref&&c.ref!=p.ref&&(c.ref&&Cr(c.ref,null,p),d.push(p.ref,p.__c||v,p)),_==null&&v!=null&&(_=v),(b=!!(4&p.__u))||c.__k===p.__k?(n=qu(p,n,e,b),b&&c.__e&&(c.__e=null)):typeof p.type=="function"&&A!==void 0?n=A:v&&(n=v.nextSibling),p.__u&=-7);return r.__e=_,n}function vi(e,t,r,o,a){var i,s,l,n,m,d=r.length,F=d,c=0;for(e.__k=new Array(a),i=0;i<a;i++)(s=t[i])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[i]=br(null,s,null,null,null):kn(s)?s=e.__k[i]=br(Ut,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[i]=br(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[i]=s,n=i+c,s.__=e,s.__b=e.__b+1,l=null,(m=s.__i=Di(s,r,n,F))!=-1&&(F--,(l=r[m])&&(l.__u|=2)),l==null||l.__v==null?(m==-1&&(a>d?c--:a<d&&c++),typeof s.type!="function"&&(s.__u|=4)):m!=n&&(m==n-1?c--:m==n+1?c++:(m>n?c--:c++,s.__u|=4))):e.__k[i]=null;if(F)for(i=0;i<d;i++)(l=r[i])!=null&&(2&l.__u)==0&&(l.__e==o&&(o=Gt(l)),Zu(l,l));return o}function qu(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=qu(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Gt(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Di(e,t,r,o){var a,i,s,l=e.key,n=e.type,m=t[r],d=m!=null&&(2&m.__u)==0;if(m===null&&l==null||d&&l==m.key&&n==m.type)return r;if(o>(d?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((m=t[s=a>=0?a--:i++])!=null&&(2&m.__u)==0&&l==m.key&&n==m.type)return s}return-1}function Uu(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||pi.test(t)?r:r+"px"}function Tn(e,t,r,o,a){var i,s;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Uu(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Uu(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Yu,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[sn]=o[sn]:(r[sn]=yr,e.addEventListener(t,i?Er:xr,i)):e.removeEventListener(t,i?Er:xr,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Ou(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Ln]==null)t[Ln]=yr++;else if(t[Ln]<r[sn])return;return r(fe.event?fe.event(t):t)}}}function Ku(e,t,r,o,a,i,s,l,n,m){var d,F,c,p,v,_,A,b,C,I,R,w,J,S,h,E,y=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),i=[l=t.__e=r.__e]),(d=fe.__b)&&d(t);e:if(typeof y=="function"){F=s.length;try{if(C=t.props,I=y.prototype&&y.prototype.render,R=(d=y.contextType)&&o[d.__c],w=d?R?R.props.value:d.__:o,r.__c?b=(c=t.__c=r.__c).__=c.__E:(I?t.__c=c=new y(C,w):(t.__c=c=new wn(C,w),c.constructor=y,c.render=bi),R&&R.sub(c),c.state||(c.state={}),c.__n=o,p=c.__d=!0,c.__h=[],c._sb=[]),I&&c.__s==null&&(c.__s=c.state),I&&y.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=tt({},c.__s)),tt(c.__s,y.getDerivedStateFromProps(C,c.__s))),v=c.props,_=c.state,c.__v=t,p)I&&y.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),I&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(I&&y.getDerivedStateFromProps==null&&C!==v&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(C,w),t.__v==r.__v||!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(C,c.__s,w)===!1){t.__v!=r.__v&&(c.props=C,c.state=c.__s,c.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(M){M&&(M.__=t)}),Mn.push.apply(c.__h,c._sb),c._sb=[],c.__h.length&&s.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(C,c.__s,w),I&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(v,_,A)})}if(c.context=w,c.props=C,c.__P=e,c.__e=!1,J=fe.__r,S=0,I)c.state=c.__s,c.__d=!1,J&&J(t),d=c.render(c.props,c.state,c.context),Mn.push.apply(c.__h,c._sb),c._sb=[];else do c.__d=!1,J&&J(t),d=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++S<25);c.state=c.__s,c.getChildContext!=null&&(o=tt(tt({},o),c.getChildContext())),I&&!p&&c.getSnapshotBeforeUpdate!=null&&(A=c.getSnapshotBeforeUpdate(v,_)),h=d!=null&&d.type===Ut&&d.key==null?Ju(d.props.children):d,l=$u(e,kn(h)?h:[h],t,r,o,a,i,s,l,n,m),c.base=t.__e,t.__u&=-161,c.__h.length&&s.push(c),b&&(c.__E=c.__=null)}catch(M){if(s.length=F,t.__v=null,n||i!=null){if(M.then){for(t.__u|=n?160:128;l&&l.nodeType==8&&l.nextSibling;)l=l.nextSibling;i!=null&&(i[i.indexOf(l)]=null),t.__e=l}else if(i!=null)for(E=i.length;E--;)Ar(i[E])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),M.then||Qu(t),fe.__e(M,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):l=t.__e=gi(r.__e,t,r,o,a,i,s,n,m);return(d=fe.diffed)&&d(t),128&t.__u?void 0:l}function Qu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Qu))}function _i(e,t,r){for(var o=0;o<r.length;o++)Cr(r[o],r[++o],r[++o]);fe.__c&&fe.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){fe.__e(i,a.__v)}})}function Ju(e){return typeof e!="object"||e==null||e.__b>0?e:kn(e)?e.map(Ju):e.constructor!==void 0?null:tt({},e)}function gi(e,t,r,o,a,i,s,l,n){var m,d,F,c,p,v,_,A=r.props||ju,b=t.props,C=t.type;if(C=="svg"?a="http://www.w3.org/2000/svg":C=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(m=0;m<i.length;m++)if((p=i[m])&&"setAttribute"in p==!!C&&(C?p.localName==C:p.nodeType==3)){e=p,i[m]=null;break}}if(e==null){if(C==null)return document.createTextNode(b);e=document.createElementNS(a,C,b.is&&b),l&&(fe.__m&&fe.__m(t,i),l=!1),i=null}if(C==null)A===b||l&&e.data==b||(e.data=b);else{if(i=C=="textarea"&&b.defaultValue!=null?null:i&&Wu.call(e.childNodes),!l&&i!=null)for(A={},m=0;m<e.attributes.length;m++)A[(p=e.attributes[m]).name]=p.value;for(m in A)p=A[m],m=="dangerouslySetInnerHTML"?F=p:m=="children"||m in b||m=="value"&&"defaultValue"in b||m=="checked"&&"defaultChecked"in b||Tn(e,m,null,p,a);for(m in b)p=b[m],m=="children"?c=p:m=="dangerouslySetInnerHTML"?d=p:m=="value"?v=p:m=="checked"?_=p:l&&typeof p!="function"||A[m]===p||Tn(e,m,p,A[m],a);if(d)l||F&&(d.__html==F.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(F&&(e.innerHTML=""),$u(t.type=="template"?e.content:e,kn(c)?c:[c],t,r,o,C=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,s,i?i[0]:r.__k&&Gt(r,0),l,n),i!=null)for(m=i.length;m--;)Ar(i[m]);l&&C!="textarea"||(m="value",C=="progress"&&v==null?e.removeAttribute("value"):v!=null&&(v!==e[m]||C=="progress"&&!v||C=="option"&&v!=A[m])&&Tn(e,m,v,A[m],a),m="checked",_!=null&&_!=e[m]&&Tn(e,m,_,A[m],a))}return e}function Cr(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){fe.__e(a,r)}}function Zu(e,t,r){var o,a;if(fe.unmount&&fe.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Cr(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){fe.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Zu(o[a],t,r||typeof e.type!="function");r||Ar(e.__e),e.__c=e.__=e.__e=void 0}function bi(e,t,r){return this.constructor(e,r)}Wu=Mn.slice,fe={__e:function(e,t,r,o){for(var a,i,s;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),s=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),s=a.__d),s)return a.__E=a}catch(l){e=l}throw e}},Hu=0,mi=function(e){return e!=null&&e.constructor===void 0},wn.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=tt({},this.state),typeof e=="function"&&(e=e(tt({},r),this.props)),e&&tt(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Gu(this))},wn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Gu(this))},wn.prototype.render=Ut,ct=[],Xu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,zu=function(e,t){return e.__v.__b-t.__v.__b},Bn.__r=0,gr=Math.random().toString(8),Ln="__d"+gr,sn="__a"+gr,Yu=/(PointerCapture)$|Capture$/i,yr=0,xr=Ou(!1),Er=Ou(!0),hi=0;function ft(e){let t=Ai(yi(e,"index"),!0);return t.length===0?"/":t}function eo(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Rr(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function In(e,t){let r=t??Rr(),o=e.startsWith("/")?e:"/"+e;return r+o}function Ei(e,t){return e===t||e.endsWith("/"+t)}function yi(e,t){return Ei(e,t)&&(e=e.slice(0,-t.length)),e}function Ai(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function to(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function no(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Pn(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function bt(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function Sr(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function j(e,t,r){return Math.min(r,Math.max(t,e))}function pe(e,t,r){return e+(t-e)*r}function Re(e,t,r){let o=j((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Tr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function Ci(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var lo=8;function Ri(e,t,r,o=lo){let a=t,i=r,s=-1,l=-1;for(let n=0;n<r;n++){let m=n*t*4;for(let d=0;d<t;d++)e[m+d*4+3]<=o||(d<a&&(a=d),d>s&&(s=d),n<i&&(i=n),l=n)}return s<0?null:{x:a,y:i,width:s-a+1,height:l-i+1}}var Si=4096*4096;function co(e,t,r=1){let o=j(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>Si;)a/=2;return a}function Ti(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function ro(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var Li={disc:.9,diamond:1},wi=.98;function Mi(e,t,r,o,a=lo){let i=Ri(e,t,r,a);if(!i)return null;let s=i.x+i.width/2,l=i.y+i.height/2,n=0,m=0;for(let d=i.y;d<i.y+i.height;d++){let F=d*t*4,c=Math.abs(d+.5-l)+.5;for(let p=i.x;p<i.x+i.width;p++){if(e[F+p*4+3]<=a)continue;m++;let v=Math.abs(p+.5-s)+.5,_=o==="diamond"?v+c:Math.hypot(v,c);_>n&&(n=_)}}return{bounds:i,cover:m/(i.width*i.height),reach:n}}function Bi(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*Li[e.shape]}var Nn=128;function fo(e,t,r){let o=Ti(e),a=o?o[0]/o[1]:1,i=a>=1?Nn:Math.max(1,Math.round(Nn*a)),s=a>=1?Math.max(1,Math.round(Nn/a)):Nn,l={x:0,y:0,width:i,height:s},n=ro(i,s,{willReadFrequently:!0}),m=ro(t,t);if(!n||!m)return null;try{n[1].drawImage(e,0,0,i,s)}catch{return null}let d=null;try{d=Mi(n[1].getImageData(0,0,i,s).data,i,s,r.shape)}catch{}let F,c,p;if(d&&d.cover<wi&&d.reach>0)F=t/2*Bi(r)/d.reach,c=d.bounds.x+d.bounds.width/2,p=d.bounds.y+d.bounds.height/2;else{let v=Ci(d?d.bounds:l);F=t/v.width,c=v.x+v.width/2,p=v.y+v.height/2}try{m[1].drawImage(e,t/2-c*F,t/2-p*F,i*F,s*F)}catch{return null}return m[0]}var ki={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function uo(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=ki[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var oo=512;function ao(e){return String(Math.round(e*1e3)/1e3)}function Ii(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,c=>" ".repeat(c.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,i=e.slice(o,a),s=new Map;for(let c of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))s.set(c[1].toLowerCase(),c[2]??c[3]??"");let l=uo(s.get("width")),n=uo(s.get("height"));if(l!==null&&n!==null)return e;let m=(s.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),d=m.length===4&&m.every(Number.isFinite)&&m[2]>0&&m[3]>0?m[2]/m[3]:null;d!==null?l!==null?n=l/d:n!==null?l=n*d:(l=d>=1?oo:oo*d,n=l/d):(l=l??300,n=n??150);let F=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${ao(l)}" height="${ao(n)}"`);return e.slice(0,o)+F+e.slice(a)}function Pi(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Ni(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Pi(e,r.type)){let o=Ii(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function io(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var so=new Map;function mo(e){let t=so.get(e);return t||(t=Ni(e).then(r=>io(r,!1),()=>io(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),so.set(e,t)),t}function Gi(e,t,r){let o=e.map((d,F)=>F).sort((d,F)=>(t[F]??0)-(t[d]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),s=0,l=0,n=0,m=0;for(let d of o){let F=e[d]??0,c=t[d]??0;s>0&&s+F>r&&(l+=n,s=0,n=0),a[d]=s,i[d]=l,s+=F,n=Math.max(n,c),m=Math.max(m,s)}return{x:a,y:i,width:m,height:l+n}}var Ui=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Oi(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function ho(e,t,r){let o=[],a=[],i=0;for(let s of e){let l=a.length>0&&s.spaced?r+s.width:s.width;a.length>0&&i+l>t?(o.push(a),a=[s],i=s.width):(a.push(s),i+=l)}return a.length>0&&o.push(a),o}function Wi(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let s of e.split(/\\s+/)){if(s==="")continue;let l=[];if(r(s)<=t)l.push(s);else for(let n of s.match(Ui)??[s])r(n)<=t?l.push(n):l.push(...Oi(n));l.forEach((n,m)=>o.push({text:n,width:r(n),spaced:m===0}))}if(o.length===0)return[e];let a=r(" "),i=ho(o,t,a);if(i.length>1){let s=0,l=0;for(let d of o)s+=d.width,l=Math.max(l,d.width);let n=Math.max(l,s/i.length),m=t;for(let d=0;d<20&&m-n>.25;d++){let F=(n+m)/2,c=ho(o,F,a);c.length<=i.length?(i=c,m=F):n=F}}return i.map(s=>s.map((l,n)=>n>0&&l.spaced?" "+l.text:l.text).join(""))}var Gn=4;function po(e,t,r,o,a,i=2,s=0){let l=document.createElement("canvas"),n=l.getContext("2d");if(!n)throw new Error("2D canvas unavailable for graph labels");let m=Math.min(4,Math.max(1,i)*Math.max(o,1)),d=null;for(;;){let F=t*m;n.font=`${F}px ${r}`;let c=n.measureText("Mg"),p=c.fontBoundingBoxAscent||F*.8,v=c.fontBoundingBoxDescent||F*.25,_=Math.ceil(p+v),A=Math.min(_,Math.ceil(F*1.2)),b=S=>n.measureText(S).width;d??(d=e.map(S=>Wi(S,s*m,b)));let C=d.map(S=>S.map(h=>Math.ceil(b(h)))),I=C.map(S=>Math.max(0,...S)),R=d.map(S=>_+(S.length-1)*A),w=Gi(I.map(S=>S+2*Gn),R.map(S=>S+2*Gn),a);if((w.width>a||w.height>a)&&m>.25){m*=.75;continue}l.width=j(w.width,1,a),l.height=j(w.height,1,a),n.font=`${F}px ${r}`,n.fillStyle="#fff",n.textBaseline="alphabetic";let J=d.map((S,h)=>{let E=(w.x[h]??0)+Gn,y=(w.y[h]??0)+Gn,M=I[h]??0,W=R[h]??0;return S.forEach((P,B)=>{let x=Math.round((M-(C[h]?.[B]??M))/2);n.fillText(P,E+x,y+B*A+p)}),{u0:E/l.width,v0:y/l.height,u1:(E+M)/l.width,v1:(y+W)/l.height,w:M/m,h:W/m}});return{canvas:l,rects:J}}}var Un={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:20,hoverLinkSlack:14,hoverShift:1,hoverFade:250},Fo={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Lr(e){return(Math.pow(.01,1-j(e,0,1))-.01)/(1-.01)}function vo(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function Do(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function _o(e,t){return j(Math.log2(e)+1-t,0,1)}function xo(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:s}=e,l=e.hideTags===!0,n=e.showTags&&!l,m=h=>l&&h!==o&&h.startsWith("tags/"),d=[],F=new Set,c=new Set,p=new Set([...t.keys()].filter(h=>!m(h)));function v(h,E){let y=h+`\n`+E;h===E||F.has(y)||(F.add(y),d.push({source:h,target:E}))}t.forEach((h,E)=>{if(p.has(E)){for(let y of h.links??[]){let M=ft(y);p.has(M)&&v(E,M)}if(n)for(let y of h.tags??[]){if(i.includes(y))continue;let M=ft("tags/"+y);c.add(M),v(E,M)}}});let _=new Map;for(let h in r){let E=ft(h);if(p.has(E))for(let y of r[h]??[])!y||typeof y.url!="string"||(_.has(y.url)||_.set(y.url,y.text||y.url),v(E,y.url))}let A=new Map;for(let h of d)A.set(h.source,(A.get(h.source)??0)+1),A.set(h.target,(A.get(h.target)??0)+1);let b=new Set;if(a>=0){let h=[o],E=new Set([o]);for(let y=0;y<=a&&h.length>0;y++){let M=[];for(let W of h){b.add(W);for(let P of d)P.source===W&&!E.has(P.target)&&(E.add(P.target),M.push(P.target)),P.target===W&&!E.has(P.source)&&(E.add(P.source),M.push(P.source))}h=M}}else p.forEach(h=>b.add(h)),c.forEach(h=>b.add(h)),_.forEach((h,E)=>b.add(E));let C=e.linkImages??{},I=e.imageSize??1,R=h=>{let E=Object.prototype.hasOwnProperty.call(C,h)?C[h]:void 0;return typeof E=="string"&&E!==""?E:void 0},w=[],J=new Map;b.forEach(h=>{let E=_.has(h),y=!E&&h.startsWith("tags/"),M=E?_.get(h)??h:y?"#"+h.substring(5):t.get(h)?.title||h,W=R(h),P=Do(A.get(h)??0,s),B={id:h,text:M,external:E,tag:y,radius:W?P*I:P};W&&(B.image=W),w.push(B),J.set(h,B)});let S=[];for(let h of d){let E=J.get(h.source),y=J.get(h.target);E&&y&&S.push({source:E,target:y})}return{nodes:w,links:S,linkKeys:F}}function Eo(e,t,r,o){return e*(1-t*Math.max(r,o))}function Hi(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function go(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,s)=>{o[s]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,s)=>o[s]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function bo(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(l=>{let n=e();return n.initialize?.(l,o),n})}let s=(l=>{for(let n of a)n(l)});return s.initialize=(l,n)=>{t=l,n&&(o=n),i()},s.setGroups=l=>{r=l,i()},s}function Xi(e){let t=[],r=new Set,o=null,a=(i=>{let s=e*i;for(let l of t){let n=o!==null&&r.has(l.id)?o:null;l.vx=(l.vx??0)+((n?n[0]:0)-(l.x??0))*s,l.vy=(l.vy??0)+((n?n[1]:0)-(l.y??0))*s}});return a.initialize=i=>{t=i},a.setFocus=(i,s)=>{r=i,o=i.size>0&&s&&Number.isFinite(s[0])&&Number.isFinite(s[1])?s:null},a}function wr(e,t,r){return e>t?r>0?1-Re(t,t+r,e):0:1}function zi(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let s of e){let l=t.has(s.id)?r:o;s.vx=(s.vx??0)*l,s.vy=(s.vy??0)*l}});return a.initialize=i=>{e=i},a.setFactors=(i,s,l)=>{t=i,r=j(s,0,1),o=j(l,0,1)},a}function yo(e,t,r,o){let a=[],i=(s=>{if(t())for(let l of a){let[n,m]=r(l);n!==0&&(l.vx=(l.vx??0)+n*e),m!==0&&(l.vy=(l.vy??0)+m*e)}});return i.initialize=s=>{a=s},i.outside=(s=0)=>{if(!t())return!1;for(let l of a){let[n,m]=r(l);if(o(n,m,s))return!0}return!1},i}function Yi(e=.25){let t=new Set,r=null,o=[0,0],i=yo(e,()=>r!==null,s=>{if(o[0]=0,o[1]=0,!r||s.fx!=null||!t.has(s.id))return o;let l=s.x??0,n=s.y??0;return o[0]=j(l,r[0],r[2])-l,o[1]=j(n,r[1],r[3])-n,o},(s,l,n)=>Math.abs(s)>n||Math.abs(l)>n);return i.setBounds=(s,l)=>{t=s,r=s.size>0&&l&&l.every(Number.isFinite)&&l[0]<=l[2]&&l[1]<=l[3]?l:null},i}function Ao(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),i=Math.max(t.shown,a),s=c=>Math.max(1,Math.floor(t.fits(c))||0);if(s(i)>=e){let c=a,p=i;if(s(c)>=e)return[{radius:c,count:e}];for(let v=0;v<30;v++){let _=(c+p)/2;s(_)>=e?p=_:c=_}return[{radius:p,count:e}]}let l=c=>{let p=t.next?t.next(c):NaN;return Math.max(c+o,Number.isFinite(p)?p:0)},n=[i];for(;;){let c=n[n.length-1];if(l(a)>c)break;let p=a,v=c;for(let _=0;_<30;_++){let A=(p+v)/2;l(A)<=c?p=A:v=A}n.push(p)}let m=[],d=e;for(let c=n.length-1;c>=0&&d>0;c--){let p=Math.min(d,s(n[c]));m.push({radius:n[c],count:p}),d-=p}let F=Math.max(i+o,t.hidden||0);for(;d>0;){let c=Math.min(d,Math.max(1,Math.floor(2*Math.PI*F/o)));m.push({radius:F,count:c}),d-=c,F+=o}return m}function Co(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,s=e.y??0,l=t.map(v=>({id:v.id,theta:Math.atan2((v.y??0)-s,(v.x??0)-i)})).sort((v,_)=>v.theta-_.theta),n=r.filter(v=>v>0),m=n.reduce((v,_)=>v+_,0),d=[];n.forEach((v,_)=>{for(let A=0;A<v;A++)d.push({at:(A+(_+.5)/n.length)/v,ring:_})});for(let v=m;v<a;v++)d.push({at:(v-m+.5)/Math.max(a-m,1),ring:n.length-1});d.sort((v,_)=>v.at-_.at);let F=0,c=0;l.forEach((v,_)=>{let A=2*Math.PI*d[_].at;F+=Math.cos(v.theta-A),c+=Math.sin(v.theta-A)});let p=Math.hypot(F,c)>1e-9?Math.atan2(c,F):0;return l.forEach((v,_)=>{o.set(v.id,{angle:p+2*Math.PI*d[_].at,ring:Math.max(d[_].ring,0)})}),o}function ji(e=.1){let t=null,r=null,o=[],a=[0,0],s=yo(e,()=>t!==null&&r!==null,l=>{a[0]=0,a[1]=0;let n=t&&r&&l.fx==null?r.get(l.id):void 0;if(!n||!t)return a;let m=o[n.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(n.angle)*m-(l.x??0),a[1]=(t.y??0)+Math.sin(n.angle)*m-(l.y??0),a},(l,n,m)=>Math.hypot(l,n)>m);return s.setRing=(l,n,m)=>{let d=l&&n&&n.size>0&&m.length>0&&m.every(F=>Number.isFinite(F)&&F>=0);t=d?l:null,r=d?n:null,o=d?m:[]},s}function Ro(e,t,r){let o=go(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((_,A)=>o[A]),i=bo(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),s=Xi(r.centreStrength),l=new Set,n=bo(()=>e.forceCollide(_=>Math.max(60,_.radius)).strength(.5)),m=zi(),d=ji(),F=Yi(),c=null,p=new Set,v=e.forceSimulation(t.nodes).force("charge",i).force("centre",s).force("link",a).force("collide",n).force("settle",m).force("ring",d).force("bounds",F);return v.isolate=(_,A=!0)=>{l=_,s.setFocus(l,null),m.setFactors(l,1,1),F.setBounds(l,c);let b=A?_:new Set;if(b.size===p.size&&[...b].every(I=>p.has(I)))return;p=b;let C=Hi(t.nodes,p);i.setGroups(C),n.setGroups(C),o=go(t.links,p,r.linkStrength),a.strength((I,R)=>o[R])},v.focusCentre=_=>{s.setFocus(l,_)},v.settle=(_,A)=>{m.setFactors(l,_,A)},v.focusBounds=_=>{c=_,F.setBounds(l,c)},v.focusOutOfBounds=(_=0)=>F.outside(_),v.focusRing=(_,A,b)=>{d.setRing(_,A,b)},v.focusOffRing=(_=0)=>d.outside(_),v}function Ot(e){return Math.min(e.margin,e.width/2,e.height/2)}function So(e,t,r){let o=Ot(e);return[j(t,o,e.width-o),j(r,o,e.height-o)]}function To(e,t,r){let o=Ot(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function Lo(e,t){return Math.max(e==="focus"?.05:1,t)}function wo(e){return Lo(e.mode,e.magnification)}var Mr={m:1,a:0};function Mo(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Mr.m=Lo(e.mode,t.magnification),Mr.a=Math.min(1,t.amount),Mr)}function ln(e,t){return e*t/((e-1)*t+1)}function Br(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Wt(e,t,r,o={x:0,y:0,scale:1}){let a=wo(e),i=Mo(e),s=t-e.cx,l=r-e.cy,n=Math.hypot(s,l);if(n<1e-9){let v=_=>_<1?1/_:_;return o.x=e.cx,o.y=e.cy,o.scale=i?pe(v(a),v(i.m),i.a):v(a),o}let m=s/n,d=l/n,F=To(e,m,d),c=n/F,p;if(e.mode==="focus"){if(c=Math.min(c,1),p=ln(a,c),o.scale=Br(a,c,p),i){let v=ln(i.m,c);p=pe(p,v,i.a),o.scale=pe(o.scale,Br(i.m,c,v),i.a)}}else p=ln(a,c),o.scale=Br(a,c,p);return o.x=e.cx+m*p*F,o.y=e.cy+d*p*F,o}function On(e,t,r){let o=wo(e),a=t-e.cx,i=r-e.cy,s=Math.hypot(a,i);if(s<1e-9)return[e.cx,e.cy];let l=a/s,n=i/s,m=To(e,l,n),d,F=Mo(e);if(F){let c=Math.min(s/m,1),p=0,v=1;for(let _=0;_<40;_++){let A=(p+v)/2;pe(ln(o,A),ln(F.m,A),F.a)<c?p=A:v=A}d=(p+v)/2}else if(e.mode==="focus"){let c=Math.min(s/m,1);d=c/(o-(o-1)*c)}else{let c=o>1?o/(o-1)*.999999999:1/0,p=Math.min(s/m,c);d=p/(o-(o-1)*p)}return[e.cx+l*d*m,e.cy+n*d*m]}function cn(e,t){return!(e>1+1e-9)||!(t>0)?1:j((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Bo(e,t){let r=Ot(e),o=j(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function kr(e){return 2/3*e}function ko(e,t){return t>0?Re(kr(t),t,e):1}function Wn(e,t,r,o,a,i){let s=Math.max(r-e,0,e-a),l=Math.max(o-t,0,t-i);return Math.hypot(s,l)}function Ir(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Vi=.7;function Io(e,t){return t>0?1-Re(Vi*t,t,e):1}function Po(e){return Math.min(16,.25*e)}function Pr(e,t,r){if(e*t>=0||!(r>0))return e;let o=j(t/r,-1,1);return e*(1-o*o)}var Ht=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var No=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Ht}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Go=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Uo=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Oo(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Wo}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var nt=2048,Wo=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${nt}, i / ${nt}), 0);\n}`,Ho=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Ht}\n${Wo}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Xo=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,zo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Ht}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Yo=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,jo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Ht}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Vo=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,$o=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${Ht}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,qo=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Ko=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Ht}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Qo=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var dt=class{constructor(t,r=64){Sn(this,"stride",t);Sn(this,"data");Sn(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},fn=13,Gr=4,Ur=8,Or=9,Wr=14,Hr=9,na=0,Xr=1,we=.001,$i=.8,qi=5,Ki=10,Qi=.15,Ji=[0,0,0,.25];function Zi(e){return Sr(e.light)>Sr(e.dark)?[...e.light,1]:Ji}var zr=24;function ra(e,t,r=0){if(e.count===0)return null;let o=e.data,a=1/0,i=1/0,s=-1/0,l=-1/0;for(let n=0;n<e.count*fn;n+=fn){let m=Math.max(o[n+5],o[n+6],r)+t;a=Math.min(a,Math.min(o[n+1],o[n+3])-m),s=Math.max(s,Math.max(o[n+1],o[n+3])+m),i=Math.min(i,Math.min(o[n+2],o[n+4])-m),l=Math.max(l,Math.max(o[n+2],o[n+4])+m)}return[a,i,s,l]}var es=0,Jo=1,Zo=2,ts=3;function Nr(){return{glow:0,field:new dt(fn),cells:new dt(Gr),lines:new dt(Ur),arrows:new dt(Or),nodes:new dt(Wr)}}function Yr(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Nr(),Nr(),Nr()],labels:new dt(Hr)}}function zt(e){return Math.sqrt(Math.min(e,2))}var ns={hideScale:0,labelRadius:0};function rs(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function ua(e,t,r,o=ns){let a=zt(t.k);for(let i of e){let s=i.screen;Wt(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,s),s.visibility=ko(s.scale,o.hideScale),s.scale*=a,s.labelRange=Io(Math.hypot(s.x-r.cx,s.y-r.cy),o.labelRadius);let l=i.reveal??1;l<1&&(s.visibility*=Re(0,1,l),i.revealPop&&(s.scale*=rs(l)))}}function jr(e){return e<=1?e:Math.sqrt(e)}function oa(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=we)continue;let s=Math.hypot(i.screen.x-t,i.screen.y-r)-mt(i);s>=o||a.set(i.sim.id,1-Re(0,o,s))}return a}function Vr(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function aa(e,t,r){let o=!1,a=i=>{let s=i.active?1:0,l=xt(i.highlight??0,s,r);i.highlight=l,l!==s&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function xt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Xt(e){return e.highlight===void 0?e.active?1:0:Re(0,1,e.highlight)}function us(e,t){let r=1-j(t,0,1);return e?[0,r,1]:[r<1-we?1:0,r,0]}function mt(e){return e.sim.radius*e.screen.scale}function $r(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<mt(e)+4}function ia(e,t,r,o=()=>!0){let a=null,i=1/0;for(let s of e){if(!o(s)||!$r(s,t,r))continue;let l=Math.hypot(t-s.screen.x,r-s.screen.y);l<i&&(a=s,i=l)}return a}function qr(e,t,r,o=null){return o&&$r(o,t,r)?o:ia(e,t,r)}function os(e,t,r,o,a,i){let s=a-r,l=i-o,n=s*s+l*l,m=n>0?j(((e-r)*s+(t-o)*l)/n,0,1):0;return Math.hypot(e-(r+m*s),t-(o+m*l))}function as(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,s=a.target.screen;i.visibility<.5&&s.visibility<.5||(o=Math.min(o,os(t,r,i.x,i.y,s.x,s.y)))}return o}function sa(e,t,r,o,a,i){return!a||!(i>0)||$r(a,r,o)||!(as(t,r,o)<=i)?qr(e,r,o,a):ia(e,r,o,s=>s.active&&s!==a)??a}function la(e,t=Yr()){let{nodes:r,links:o,hoveredId:a,options:i,palette:s}=e,l=j(e.hoverAmount??(a!==null?1:0),0,1),n=R=>t.layers[R.active?Zo:Jo],m=(R,w)=>{let J=us(R.active,Xt(R));for(let S=0;S<ts;S++){let h=J[S];h>we&&w(t.layers[S],h)}};t.labelColor=s.dark;let d=e.labelClip;t.labelClip=d&&d.radius>0?[d.x,d.y,d.radius]:[0,0,0];for(let R of t.layers)R.field.reset(),R.cells.reset(),R.lines.reset(),R.arrows.reset(),R.nodes.reset();t.labels.reset();let F=$i*l,c=R=>i.focusOnHover?F*(1-Xt(R)):0,p=Pn(s.lightgray,s.light,F),v=Pn(s.gray,s.light,F),_=(R,w,J)=>bt(R,w,p,s.gray,Xt(J)),A=(R,w,J)=>bt(R,w,v,s.gray,Xt(J));if(i.organic){let R=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:R,blend:qi*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2,wall:Zi(s)},t.lineHalfWidth=0,t.layers[es].glow=0,t.layers[Jo].glow=i.organicGlow,t.layers[Zo].glow=0;let w=R==="cells",J=w?Math.max(0,i.cellSize??Ki):0,S=Pn(s.lightgray,s.gray,.3);for(let h of r){let E=h.screen.visibility;if(E<=we)continue;let y=c(h),M=mt(h)+J;m(h,(W,P)=>{let B=W.field.alloc(),x=W.field.data;if(x[B]=0,x[B+1]=h.screen.x,x[B+2]=h.screen.y,x[B+3]=h.screen.x,x[B+4]=h.screen.y,x[B+5]=M,x[B+6]=M,x[B+10]=E,x[B+11]=E,x[B+12]=P,!w){bt(x,B+7,h.stroke,s.light,y);return}bt(x,B+7,p,S,Xt(h));for(let ee=0;ee<3;ee++){let _e=pe(h.stroke[ee],s.light[ee],y);x[B+7+ee]=pe(x[B+7+ee],_e,Qi)}let N=W.cells.alloc(),$=W.cells.data;$[N]=h.screen.x,$[N+1]=h.screen.y,$[N+2]=M*E,$[N+3]=0})}for(let h of o){if(!h.drawLine)continue;let E=h.source,y=h.target;E.screen.visibility<=we&&y.screen.visibility<=we||m(h,({field:M},W)=>{let P=M.alloc(),B=M.data;B[P]=1,B[P+1]=E.screen.x,B[P+2]=E.screen.y,B[P+3]=y.screen.x,B[P+4]=y.screen.y,B[P+5]=mt(E)*.55,B[P+6]=mt(y)*.55,_(B,P+7,h),B[P+10]=E.screen.visibility,B[P+11]=y.screen.visibility,B[P+12]=W})}}else if(t.membrane=null,t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let R of o){if(!R.drawLine)continue;let w=Math.min(R.source.screen.visibility,R.target.screen.visibility);if(w<=we)continue;let J=n(R).lines,S=J.alloc(),h=J.data;h[S]=R.source.screen.x,h[S+1]=R.source.screen.y,h[S+2]=R.target.screen.x,h[S+3]=R.target.screen.y,_(h,S+4,R),h[S+7]=w}if(i.arrows){let R=2*Math.sqrt(i.linkThickness);for(let w of o){let J=w.source.screen,S=w.target.screen,h=Math.min(J.visibility,S.visibility);if(h<=we)continue;let E=S.x-J.x,y=S.y-J.y,M=Math.hypot(E,y),W=mt(w.target)+1;if(!(M>W+4*R))continue;let P=E/M,B=y/M,x=n(w).arrows,N=x.alloc(),$=x.data;$[N]=S.x-P*W,$[N+1]=S.y-B*W,$[N+2]=P,$[N+3]=B,$[N+4]=R,A($,N+5,w),$[N+8]=h}}let b=a===null?void 0:r.find(R=>R.sim.id===a);for(let R of r)R!==b&&ea(n(R).nodes,R,c(R),s.light);b&&ea(n(b).nodes,b,c(b),s.light);let C=j(e.labelOpacity??1,0,1);if(C<=we&&!r.some(R=>(R.labelPin??0)>we))return t;let I=e.fadeHiddenLabels===!0;for(let R of r)R!==b&&ta(t,R,i,l,C,e.bounds,I);return b&&ta(t,b,i,l,C,e.bounds,I),t}function ea(e,t,r,o){let a=t.screen.visibility;if(a<=we)return;let i=mt(t),s=e.alloc(),l=e.data;l[s]=t.screen.x,l[s+1]=t.screen.y,l[s+2]=i,l[s+3]=t.shape,bt(l,s+4,t.fill,o,r),bt(l,s+7,t.stroke,o,r),l[s+10]=i*t.strokeFactor,l[s+11]=a,l[s+12]=r,l[s+13]=ca(t)?t.imageLayer:-1}function ca(e){return e.imageLayer!=null&&e.imageLayer>=0}function ta(e,t,r,o,a,i,s=!1){if(ca(t))return;let l=Xt(t),n=j(t.labelPin??0,0,1)*(1-o*(1-l)),m=jr(t.screen.scale),d=l<1&&o<1?_o(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,F=Math.max(t.screen.labelRange*a*pe(d,s?t.screen.visibility:1,l),n*t.screen.visibility);if(F<=we)return;let c=Math.max(l,n),p=c>0?pe(m,Math.max(m,1),c):m;is(e,t,p,F,i,n>we)}function is(e,t,r,o,a,i=!1){let s=t.label;if(!s||s.w<=0)return;let l=s.w*r,n=s.h*r,m=mt(t),d=t.screen.x-l/2,F=t.screen.y+m+5*r;if(a){let b=a.padding;d=j(d,b,Math.max(b,a.width-b-l)),F+n>a.height-b&&(F=t.screen.y-m-5*r-n),F=Math.max(F,b)}let[c,p,v]=e.labelClip;if(!i&&v>0&&Wn(c,p,d,F,d+l,F+n)>=v)return;let _=e.labels.alloc(),A=e.labels.data;A[_]=d,A[_+1]=F,A[_+2]=l,A[_+3]=n,A[_+4]=s.u0,A[_+5]=s.v0,A[_+6]=s.u1,A[_+7]=s.v1,A[_+8]=i?-o:o}var ls=new Uint32Array(4),cs=new Float32Array([1]),fa=5,da=["u_size"];function fs(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[i,s]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let l=e.createShader(i);if(!l)throw new Error("could not create a WebGL shader");e.shaderSource(l,s),e.compileShader(l),e.attachShader(o,l),a.push(l)}return e.linkProgram(o),{program:o,shaders:a}}function ds(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function ms(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function ma(e,t,r,o){let a=[];function i(S){let h=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,new Float32Array(S),e.STATIC_DRAW),a.push(h),h}let s=i([-1,-1,1,-1,-1,1,1,1]),l=i([0,0,1,0,0,1,1,1]),n=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),m=[];function d(S,h,E){let{program:y,shaders:M}=fs(e,S,h),W={program:y,vao:e.createVertexArray(),u:{},names:E,shaders:M};return m.push(W),W}function F(S,h){e.bindVertexArray(S),e.bindBuffer(e.ARRAY_BUFFER,h),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function c(S,h,E,y,M,W){let P=d(S,h,[...da,...W]);F(P.vao,E);let B=e.createBuffer();a.push(B),e.bindBuffer(e.ARRAY_BUFFER,B);for(let[x,N,$]of M)e.enableVertexAttribArray(x),e.vertexAttribPointer(x,N,e.FLOAT,!1,y*4,$*4),e.vertexAttribDivisor(x,1);return e.bindVertexArray(null),{...P,instances:B}}let p=c(zo,Yo,s,Ur,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),v=c(jo,Vo,n,Or,[[1,4,0],[2,1,4],[3,4,5]],[]),_=c($o,qo,s,Wr,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),A=c(Ko,Qo,l,Hr,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),b=e.createTexture();e.bindTexture(e.TEXTURE_2D,b),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let C=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,C),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function I(S){let h=e.createTexture();return e.bindTexture(e.TEXTURE_2D,h),e.texStorage2D(e.TEXTURE_2D,1,S,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),h}function R(){let S=[I(e.R32UI),I(e.R32UI)],h=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,h),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let E=!0,y=S.map(W=>{let P=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,P),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,W,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,h),E&&(E=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),P});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!E){for(let W of y)e.deleteFramebuffer(W);for(let W of S)e.deleteTexture(W);return e.deleteRenderbuffer(h),null}let M=d(Ho,Xo,[...da,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return F(M.vao,s),e.bindVertexArray(null),{pass:M,ids:S,fbos:y,depth:h,data:[]}}let w=null;if(o&&e.getExtension("EXT_color_buffer_float")){let S=I(e.RGBA16F),h=I(e.R16F),E=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,E),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,S,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,h,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let y=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),y){let M=c(No,Go,s,fn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),W=o==="cells"?R():null,P=["u_field","u_opacity","u_blend","u_dpr","u_glow"];W&&P.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let B=d(Uo,Oo(!!W),P);w={field:M,fbo:E,texture:S,opacity:h,composite:B,cells:W}}else e.deleteFramebuffer(E),e.deleteTexture(S),e.deleteTexture(h)}let J=[e.createFramebuffer(),e.createFramebuffer()];return{buffers:a,programs:m,unchecked:!0,membrane:w,line:p,arrow:v,node:_,label:A,atlas:b,images:C,mipFbos:J}}function ha(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let i of a.shaders)e.deleteShader(i)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images);for(let a of t.mipFbos)e.deleteFramebuffer(a)}function pa(e,t,r,o,a){let i=Math.max(1,Math.round(t*o)),s=Math.max(1,Math.round(r*o));e.width=i,e.height=s,e.style.width=t+"px",e.style.height=r+"px";let l=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!l)return null;let n=l,m=n.getExtension("KHR_parallel_shader_compile"),d=ma(n,i,s,a),F=null,c=0,p=[],v=[],_=!1;function A(){!d||!F||(n.bindTexture(n.TEXTURE_2D,d.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,F),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),b(n.TEXTURE_2D))}function b(x){n.texParameteri(x,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(x,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(x,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(x,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}let C=1,I=!0;function R(x,N){let[$,ee]=x.mipFbos,_e=c;for(let Xe=1;Xe<C;Xe++){n.bindFramebuffer(n.READ_FRAMEBUFFER,$),n.framebufferTextureLayer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,x.images,Xe-1,N),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,ee),n.framebufferTextureLayer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,x.images,Xe,N);let rt=Math.max(1,_e>>1);n.blitFramebuffer(0,0,_e,_e,0,0,rt,rt,n.COLOR_BUFFER_BIT,n.LINEAR),_e=rt}n.bindFramebuffer(n.FRAMEBUFFER,null)}function w(x){if(C<2)return!1;let[N,$]=x.mipFbos;n.bindFramebuffer(n.READ_FRAMEBUFFER,N),n.framebufferTextureLayer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,x.images,0,0),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,$),n.framebufferTextureLayer(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,x.images,1,0);let ee=n.checkFramebufferStatus(n.READ_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE&&n.checkFramebufferStatus(n.DRAW_FRAMEBUFFER)===n.FRAMEBUFFER_COMPLETE;return n.bindFramebuffer(n.FRAMEBUFFER,null),ee}function J(){let x=d;if(!x||c===0||p.length===0)return;v.length!==p.length&&(n.deleteTexture(x.images),x.images=n.createTexture(),n.bindTexture(n.TEXTURE_2D_ARRAY,x.images),C=Math.floor(Math.log2(c))+1,n.texStorage3D(n.TEXTURE_2D_ARRAY,C,n.RGBA8,c,c,p.length),b(n.TEXTURE_2D_ARRAY),v=p.map(()=>null),I=w(x)),n.bindTexture(n.TEXTURE_2D_ARRAY,x.images),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let N=[];if(p.forEach(($,ee)=>{!$||$===v[ee]||(n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,c,c,1,n.RGBA,n.UNSIGNED_BYTE,$),v[ee]=$,N.push(ee))}),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),N.length!==0){if(!I){n.generateMipmap(n.TEXTURE_2D_ARRAY);return}n.disable(n.SCISSOR_TEST);for(let $ of N)R(x,$)}}function S(x){x.preventDefault(),d=null}function h(){if(!_)try{d=ma(n,i,s,a),v=[],A(),J(),B.onRestored?.()}catch(x){console.error("[Graph] Could not restore WebGL:",x)}}e.addEventListener("webglcontextlost",S),e.addEventListener("webglcontextrestored",h);function E(x,N){n.bindBuffer(n.ARRAY_BUFFER,x.instances),n.bufferData(n.ARRAY_BUFFER,N.view(),n.DYNAMIC_DRAW)}function y(x){n.useProgram(x.program),n.uniform2f(x.u.u_size??null,t,r)}let M=i/t,W=s/r;function P(x){if(!x.every(Number.isFinite))return[0,0,i,s];let N=Math.max(0,Math.floor(x[0]*M)-1),$=Math.min(i,Math.ceil(x[2]*M)+1),ee=Math.max(0,Math.floor(x[1]*W)-1),_e=Math.min(s,Math.ceil(x[3]*W)+1);return $<=N||_e<=ee?null:[N,s-_e,$-N,_e-ee]}let B={get organicSupported(){return!!d?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(x){F=x,A()},setImages(x,N){x!==c&&(v=[]),c=x,p=N.slice(),J()},ready(){if(_||!d||n.isContextLost()||!d.unchecked)return!0;if(!ds(n,m,d.programs))return!1;d.unchecked=!1;try{ms(n,d.programs)}catch(x){throw ha(n,d),d=null,x}return!0},render(x){if(_||!d||n.isContextLost()||!B.ready())return;let N=d,$=1/o;n.viewport(0,0,i,s),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let ee=x.membrane,_e=Math.max(ee?.blend??0,.001);function Xe(X,ie,K){let Se=Math.max(1,Math.ceil(K.count/nt)),oe=X.data[ie];(!oe||oe.rows<Se)&&(oe&&n.deleteTexture(oe.texture),oe={texture:n.createTexture(),rows:Math.max(Se,2*(oe?.rows??0))},X.data[ie]=oe,n.bindTexture(n.TEXTURE_2D,oe.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,nt,oe.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,oe.texture);let De=Math.floor(K.count/nt),Ee=K.count-De*nt;if(De>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,nt,De,n.RGBA,n.FLOAT,K.data,0),Ee>0){let Pe=De*nt*Gr;n.texSubImage2D(n.TEXTURE_2D,0,0,De,Ee,1,n.RGBA,n.FLOAT,K.data,Pe)}return oe.texture}function rt(X,ie,K){let Se=Xe(X,K,ie.cells),oe=X.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),y(oe),n.uniform1i(oe.u.u_cells??null,2),n.uniform1i(oe.u.u_first??null,3),n.uniform1f(oe.u.u_reach??null,zr),n.uniform1f(oe.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Se),n.bindVertexArray(oe.vao);for(let De of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,X.fbos[De]),n.clearBufferuiv(n.COLOR,0,ls),n.clearBufferfv(n.DEPTH,0,cs),ie.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,X.ids[De===0?1:0]),n.uniform1f(oe.u.u_skipFirst??null,De),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,ie.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),Se}function Yt(X,ie,K){if(!ee)return;let Se=7*_e+2,oe=ra(ie.field,Se,ee.edgeWidth),De=oe&&P(oe);if(!De)return;n.enable(n.SCISSOR_TEST),n.scissor(De[0],De[1],De[2],De[3]),n.bindFramebuffer(n.FRAMEBUFFER,X.fbo),n.clear(n.COLOR_BUFFER_BIT);let Ee=X.field;E(Ee,ie.field),y(Ee),n.uniform1f(Ee.u.u_pad??null,Se),n.uniform1f(Ee.u.u_blend??null,_e),n.uniform1f(Ee.u.u_edge??null,ee.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(Ee.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,ie.field.count);let Pe=X.cells,jt=Pe?rt(Pe,ie,K):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let be=X.composite;n.useProgram(be.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,X.texture),n.uniform1i(be.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,X.opacity),n.uniform1i(be.u.u_opacity??null,1),n.uniform1f(be.u.u_blend??null,_e),n.uniform1f(be.u.u_dpr??null,o),n.uniform1f(be.u.u_glow??null,ie.glow),Pe&&jt&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,jt),n.uniform1i(be.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Pe.ids[0]),n.uniform1i(be.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,Pe.ids[1]),n.uniform1i(be.u.u_second??null,4),n.uniform2f(be.u.u_size??null,t,r),n.uniform1f(be.u.u_wall??null,ee.edgeWidth),n.uniform4f(be.u.u_wallTint??null,...ee.wall),n.uniform1f(be.u.u_reach??null,zr)),n.bindVertexArray(be.vao),n.drawArrays(n.TRIANGLES,0,3),n.disable(n.SCISSOR_TEST)}function ze(X,ie){if(X.field.count>0&&N.membrane&&Yt(N.membrane,X,ie),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),X.lines.count>0){let K=N.line;E(K,X.lines),y(K),n.uniform1f(K.u.u_halfWidth??null,x.lineHalfWidth),n.uniform1f(K.u.u_aa??null,$),n.bindVertexArray(K.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,X.lines.count)}if(X.arrows.count>0){let K=N.arrow;E(K,X.arrows),y(K),n.bindVertexArray(K.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,X.arrows.count)}if(X.nodes.count>0){let K=N.node;E(K,X.nodes),y(K),n.uniform1f(K.u.u_aa??null,$),n.activeTexture(n.TEXTURE0+fa),n.bindTexture(n.TEXTURE_2D_ARRAY,N.images),n.uniform1i(K.u.u_images??null,fa),n.bindVertexArray(K.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,X.nodes.count)}}if(x.layers.forEach(ze),x.labels.count>0&&F){let X=N.label;E(X,x.labels),y(X),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,N.atlas),n.uniform1i(X.u.u_atlas??null,0);let ie=x.labelColor;n.uniform3f(X.u.u_color??null,ie[0],ie[1],ie[2]);let K=x.labelClip;n.uniform4f(X.u.u_clip??null,K[0],K[1],K[2],Po(K[2])),n.bindVertexArray(X.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,x.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){_||(_=!0,e.removeEventListener("webglcontextlost",S),e.removeEventListener("webglcontextrestored",h),d&&!n.isContextLost()&&ha(n,d),d=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return B}var Fa="static/graphExternalLinks",va="static/graphConfig",Da="static/graphLinkImages";function _a(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,s=.5,l=.5,n=.12,m=.02,d=1e3/60;function F(b,C){return typeof b=="number"&&isFinite(b)?b:C}function c(b){var C=Array.isArray(b)?b[0]:b,I=Array.isArray(b)?b[1]:b;return C>0&&I>0?[C/2,I/2]:null}function p(){var b=eo(),C=Rr();return C&&b.startsWith(C.replace(/^\\//,""))&&(b=b.slice(C.replace(/^\\//,"").length),b.startsWith("/")&&(b=b.slice(1))),b}function v(b){var C=document.querySelector(\'script[src="\'+b+\'"]\');return C?Promise.resolve():new Promise(function(I,R){var w=document.createElement("script");w.src=b,w.crossOrigin="anonymous",w.onload=I,w.onerror=R,document.head.appendChild(w)})}function _(b,C){b.textContent=C,b.style.display="flex",b.style.alignItems="center",b.style.justifyContent="center",b.style.color="var(--gray)",b.style.fontSize="0.9rem"}v("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){A()}).catch(function(b){console.error("[Graph] Failed to load libraries:",b);for(var C=document.querySelectorAll(".graph-container"),I=0;I<C.length;I++)_(C[I],"Graph could not load. Check your network connection.")});function A(){var b=window.d3;if(!b){console.error("[Graph] Libraries not loaded");return}var C="graph-visited",I="graph-hide-tags",R=!1;try{R=localStorage.getItem(I)==="true"}catch{}function w(T){R=T;try{localStorage.setItem(I,T?"true":"false")}catch{}}function J(){be(),Ee()&&Pe()}var S=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function h(T,te){var G=document.createElement("button");G.type="button",G.className="graph-tags-toggle",G.innerHTML=S,G.setAttribute("aria-pressed",te?"true":"false"),G.setAttribute("aria-label","Hide tags"),G.title=te?"Show tags":"Hide tags",G.addEventListener("click",function(){w(!R),J()}),T.appendChild(G)}var E=new Map;function y(T,te){return E.has(T)||E.set(T,fetch(In(T+".json")).then(function(G){return G.ok?G.json():{}}).catch(function(G){return console.warn("[Graph] Could not load "+te+":",G),{}})),E.get(T)}function M(T){return/^https?:\\/\\//i.test(T)?T:In(T)}function W(){return new Set(JSON.parse(localStorage.getItem(C)||"[]"))}function P(T){var te=W();te.add(T),localStorage.setItem(C,JSON.stringify(Array.from(te)))}function B(T,te){if(!T)return te;var G=document.createElement("div");G.style.color=T,G.style.position="absolute",G.style.visibility="hidden",document.body.appendChild(G);var U=getComputedStyle(G).color;return G.remove(),U||te}function x(T){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(T).catch(function(){}),new Promise(function(te){setTimeout(te,1500)})])}async function N(T,te,G,U){var Et=!!U;U=U||{};var Ne=ft(te);Ne===""&&(Ne="index");var Hn=W();to(T);function qe(){return G!==void 0&&G!==_e}if(qe())return function(){};var xe=JSON.parse(T.dataset.cfg||"{}");if(U.baseConfig==="global"||U.baseConfig==="local"){var ga=await y(va,"the graph settings");if(qe())return function(){};var Xn=ga[U.baseConfig==="local"?"localGraph":"globalGraph"];Xn&&typeof Xn=="object"?xe=_a(Xn,xe):console.warn("[Graph] No graph settings to start from; using the defaults.")}var Ke=xe.display||{},ba=xe.forces||{},xa=xe.drag,Vt=xe.hover!==!1,Kr=xe.tapAction==="select",Ea=F(xe.scale,1),ya=F(xe.fontSize,.6),Aa=!!xe.focusOnHover;function de(u,f=-1/0,D=1/0){return j(F(Ke[u],Un[u]),f,D)}function Qr(u){return typeof Ke[u]=="boolean"?Ke[u]:Un[u]}function ht(u){return F(ba[u],Fo[u])}var $t={organic:Qr("organic"),organicStyle:Ke.organicStyle==="goo"||Ke.organicStyle==="cells"?Ke.organicStyle:Un.organicStyle,cellSize:de("cellSize",0,60),organicBlend:de("organicBlend",.05,10),organicGlow:de("organicGlow",0,1),linkThickness:de("linkThickness",0),arrows:Qr("arrows"),textFadeThreshold:de("textFadeThreshold"),focusOnHover:Aa},Ca=getComputedStyle(document.documentElement),Jr=Ca.getPropertyValue("--bodyFont").trim()||"sans-serif",zn=ya*15,Ra=x(zn+"px "+Jr),Sa=xe.showExternalLinks!==!1?y(Fa,"external links"):Promise.resolve({}),Ta=xe.showLinkImages!==!1?y(Da,"link images"):Promise.resolve({}),Yn;try{var Zr=await fetchData;Yn=new Map;for(var eu in Zr)Yn.set(ft(eu),Zr[eu])}catch(u){return console.error("[Graph] Error loading data:",u),function(){}}var tu=!Et&&!!xe.showTags&&xe.tagToggle!==!1,nu=tu&&R,La=await Sa||{},wa=await Ta||{};if(qe())return function(){};for(var ge=xo({data:Yn,externalLinks:La,slug:Ne,depth:xe.depth,showTags:!!xe.showTags,hideTags:nu,removeTags:xe.removeTags||[],nodeSize:de("nodeSize",0),linkImages:wa,imageSize:de("imageSize",.5,5)}),pt=new Map,mn=0;mn<ge.nodes.length;mn++)pt.set(ge.nodes[mn].id,ge.nodes[mn]);var Ye=null;if(Array.isArray(U.initial)&&(Ye=new Set(U.initial.filter(function(u){return pt.has(u)}))),U.positions)for(var ru in U.positions){var jn=pt.get(ru),qt=U.positions[ru];jn&&qt&&isFinite(qt[0])&&isFinite(qt[1])&&(jn.x=qt[0],jn.y=qt[1])}function ut(u){return Ye===null||Ye.has(u)}function Ma(){return Ye===null?ge:{nodes:ge.nodes.filter(function(u){return Ye.has(u.id)}),links:ge.links.filter(function(u){return Ye.has(u.source.id)&&Ye.has(u.target.id)}),linkKeys:ge.linkKeys}}var yt=Math.max(0,ht("linkDistance")),Ba={centreStrength:Lr(ht("centreForce")),chargeStrength:vo(ht("repelForce")),linkStrength:Lr(ht("linkForce")),linkDistance:yt};if(await Ra,qe())return function(){};var Qe={};function uu(){var u=getComputedStyle(document.documentElement);function f(D,g){return no(B(u.getPropertyValue(D).trim(),g))}Qe.secondary=f("--secondary","#c792ea"),Qe.tertiary=f("--tertiary","#82aaff"),Qe.gray=f("--gray","#6c6c6c"),Qe.lightgray=f("--lightgray","#d4d4d4"),Qe.dark=f("--dark","#1a1a1a"),Qe.light=f("--light","#f5f5f5")}uu();var se=T.offsetWidth,le=T.offsetHeight||250,Vn=window.devicePixelRatio||1,ue=document.createElement("canvas");ue.style.display="block",ue.style.touchAction="none",T.appendChild(ue);var Ge=null;try{Ge=pa(ue,se,le,Vn,$t.organic?$t.organicStyle:null)}catch(u){console.error("[Graph] Could not set up WebGL2:",u)}if(!Ge)return ue.remove(),_(T,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};$t.organic=$t.organic&&Ge.organicSupported,tu&&h(T,nu);var ne=Ke.lens==="focus"||Ke.lens==="scroll"?Ke.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",$n=Vt&&ne==="focus",qn=de("lensMagnification",1,16),Te=qn,Kn=de("lensReach",0),Qn=de("lensPull",0,.9),ou=Kn>0?1-Qn:1,au=de("lensTransition",0),Ft=de("lensSpread",0,200),ka=de("hoverLinkSlack",0),iu=de("hoverShift",0,4),Ia=de("hoverFade",0),Pa=Math.max(0,ht("hoverRestHold")),Na=Math.max(0,ht("hoverFocusHold")),su=Math.max(0,ht("hoverSettleFade")),lu=de("lensLinkPull",0,.9),Ga=de("lensLinkPullRadius",0),Ua=Math.min(.9,lu*a),hn=de("lensInset",0,Math.min(se,le)/3),At={hideScale:de("lensHideScale",0,1),labelRadius:de("lensLabelRadius",0)},Oa=1-de("lensSmoothing",0,.95),Jn=cn(Te,i),Wa=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),Ct=!1,pn=0,cu=po(ge.nodes.map(function(u){return u.text}),zn,Jr,Vn,Ge.maxTextureSize,jr(Te*zt(2)),de("labelWidth",0)*zn);Ge.setLabelAtlas(cu.canvas);function Zn(u){var f=Qe[u.tint];u.stroke=f,u.fill=u.hollow||u.imageLayer!=null?Qe.light:f}for(var Fn=[],ot=new Map,vn=0;vn<ge.nodes.length;vn++){var Je=ge.nodes[vn],fu=Je.tag||Je.external,er={sim:Je,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:Je.external?Xr:na,tint:Je.id===Ne||Je.external?"secondary":Hn.has(Je.id)||Je.tag?"tertiary":"gray",hollow:fu,fill:null,stroke:null,strokeFactor:fu?.25:0,label:cu.rects[vn],active:!1,highlight:0,labelPin:0,reveal:1};Zn(er),Fn.push(er),ot.set(Je.id,er)}for(var Rt=Fn.filter(function(u){return!!u.sim.image}).slice(0,Ge.maxImageLayers),tr=0,nr=0;nr<Rt.length;nr++)tr=Math.max(tr,Rt[nr].sim.radius);var du=co(tr*Te*zt(2),Vn,Rt.length),rr=Rt.map(function(){return null}),Dn=!1;Rt.forEach(function(u,f){mo(M(u.sim.image)).then(function(D){if(!(on||!D)){var g=fo(D,du,{shape:u.shape===Xr?"diamond":"disc",ring:n});g&&(rr[f]=g,Dn=!0,Nt())}})});function Ha(){Ge.setImages(du,rr),Rt.forEach(function(u,f){rr[f]&&(u.imageLayer=f,u.strokeFactor=n,Zn(u))})}for(var ur=0,or=0;or<ge.nodes.length;or++)ur=Math.max(ur,ge.nodes[or].radius);var Xa=ge.links.map(function(u){var f=ge.linkKeys.has(u.target.id+`\n`+u.source.id);return{source:ot.get(u.source.id),target:ot.get(u.target.id),drawLine:!(f&&u.source.id.localeCompare(u.target.id)<0),active:!1,highlight:0}}),St,Me,ye,je;function mu(){St=Ma(),Me=St.nodes,ye=Fn.filter(function(u){return ut(u.sim.id)}),je=Xa.filter(function(u){return ut(u.source.sim.id)&&ut(u.target.sim.id)})}var re,hu,Tt,_n,ar;function pu(){re=Ro(b,St,Ba),re.stop(),hu=re.force("link"),Tt=St.links.map(function(){return yt}),_n=Tt.slice(),ar=!0}mu(),pu();var k={mode:ne,width:se,height:le,margin:hn,cx:se/2,cy:le/2,magnification:ne==="focus"?1:Te,mix:ne==="focus"?{magnification:Te,amount:0}:null},Kt=[se/2,le/2],at=1,Ve=null,Lt=ne==="focus"?0:1,wt=Lt,Qt=new Map,vt=!0,z={k:1,x:se/2,y:le/2},Jt=!0,Ae=null,me=[0,0],Ue=null;function gn(){for(var u={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},f=0;f<Me.length;f++){var D=Me[f];D.x<u.minX&&(u.minX=D.x),D.x>u.maxX&&(u.maxX=D.x),D.y<u.minY&&(u.minY=D.y),D.y>u.maxY&&(u.maxY=D.y)}return u}function Zt(){var u=gn();return isFinite(u.minX)?[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2]:[0,0]}function Fu(u,f){var D=2*(hn+Math.min(f,Math.min(se,le)/8)),g=Math.max(se-D,1)/Math.max(u.maxX-u.minX,1),L=Math.max(le-D,1)/Math.max(u.maxY-u.minY,1);return j(Math.min(g,L,1)*Ea,e,t)}var vu=!!U.stableFit;function za(u){var f=Math.max(se/2-hn,1),D=Math.max(le/2-hn,1);return{minX:Math.min(isFinite(u.minX)?u.minX:0,-f),minY:Math.min(isFinite(u.minY)?u.minY:0,-D),maxX:Math.max(isFinite(u.maxX)?u.maxX:0,f),maxY:Math.max(isFinite(u.maxY)?u.maxY:0,D)}}function ir(){var u=gn();if(vu&&(u=za(u)),!isFinite(u.minX))return{k:1,x:se/2,y:le/2};var f=$e&&ne==="focus"?_t():null;if(f&&isFinite(f.sim.x)&&isFinite(f.sim.y)){var D=f.sim.x,g=f.sim.y,L=Math.max(D-u.minX,u.maxX-D),H=Math.max(g-u.minY,u.maxY-g);u={minX:D-L,minY:g-H,maxX:D+L,maxY:g+H}}var O=Fu(u,0);O=Fu(u,ur*zt(O));var V=ne==="scroll"&&Ae?Ae:[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2];return{k:O,x:se/2-O*V[0],y:le/2-O*V[1]}}function Ya(u){var f=Jt?1:Tr(Oa,u),D=Jt?1:u/au,g=!1,L=.15;if(Ve&&(Ve.t=Jt?1:xt(Ve.t,1,u/Ve.ms),ja(pe(Ve.from,Ve.to,Re(0,1,Ve.t))),Ve.t>=1&&(Ve=null,Ce&&pr()),g=!0),Jt)z=ir(),g=!0;else if(ne==="scroll"){if(Ue&&!Z){var H=Ae||Zt(),O=_u(Ue.at()),V=pe(H[0],O[0],f),Y=pe(H[1],O[1],f);Ae=[V,Y],Math.hypot(O[0]-V,O[1]-Y)*z.k*Te<.5&&(Ae=Ue.release?null:O,Ue.hold||(Ue=null))}var Q=Ce?z.k:pe(z.k,ir().k,L),ce=Ae||Zt();g=Du(Q,se/2-Q*ce[0],le/2-Q*ce[1])}else if(!(!$e&&(ve||Fe!==null&&!ke))){var q=ir(),ae=pe(z.k,q.k,L);g=Du(ae,pe(z.x,q.x,L),pe(z.y,q.y,L))}if(ne==="focus"){var He=So(k,Kt[0],Kt[1]),Le=ve?1:f,Ie=pe(k.cx,He[0],Le),lt=pe(k.cy,He[1],Le),gt=pe(k.magnification,at,f);(Math.abs(gt-at)<.001||Lt>=1)&&(gt=at);var ku=xt(Lt,wt,D);(Math.abs(Ie-k.cx)>.01||Math.abs(lt-k.cy)>.01||ku!==Lt||gt!==k.magnification)&&(g=!0),k.cx=Ie,k.cy=lt,Lt=ku,k.magnification=gt,k.mix.amount=Re(0,1,Lt)}else if(!Z&&(me[0]!==0||me[1]!==0)){gu(me[0]*u,me[1]*u);var Iu=Math.pow(.94,u/16);me[0]*=Iu,me[1]*=Iu,Math.hypot(me[0],me[1])<.01&&(me=[0,0]),g=!0}var ci=!Wa||Ct||Z?1:0,Pu=xt(pn,ci,D);return Pu!==pn&&(g=!0),pn=Pu,Jt=!1,g}function ja(u){Te=u,Jn=cn(u,i),k.mix?k.mix.magnification=u:k.magnification=u}function Du(u,f,D){var g=Math.abs(u-z.k)>z.k*1e-4||Math.abs(f-z.x)>.01||Math.abs(D-z.y)>.01;return z={k:u,x:f,y:D},g}function _u(u){var f=gn();return isFinite(f.minX)?[j(u[0],f.minX,f.maxX),j(u[1],f.minY,f.maxY)]:u}function gu(u,f){Ae||(Ae=Zt());var D=1/(z.k*Te),g=[Ae[0]-u*D,Ae[1]-f*D];Ae=_u(g),Ae[0]!==g[0]&&(me[0]=0),Ae[1]!==g[1]&&(me[1]=0)}function Dt(u,f){var D=On(k,u,f);return[(D[0]-z.x)/z.k,(D[1]-z.y)/z.k]}var Fe=null,en=[],Ze=!0,Z=null,ve=null,bn=!1,$e=!1,it=null,Mt=new Set,Ce=null,Oe=null,et=null,xn=0,sr=!1,lr=0;Ge.onRestored=he;function _t(){return Fe!==null&&ot.get(Fe)||null}function tn(u){re.alpha()<u&&re.alpha(u)}function En(){var u=_t(),f=ve||(u?u.sim:null);it&&it!==f&&(it.fx=null,it.fy=null),f&&f!==it&&(f.fx=f.x,f.fy=f.y),it=f,re.isolate(Mt,!ve),re.focusCentre(et),re.alphaTarget(ve?.3:u?.18:0),lr=performance.now()}function Be(u){if(u!==Fe){Fe=u,Mt=Vr(ye,je,u);var f=_t();et=f&&isFinite(f.sim.x)&&isFinite(f.sim.y)?[f.sim.x,f.sim.y]:null,ne==="scroll"&&u!==null&&!Ae&&(Ae=Zt()),pr(),En(),tn(.2),ne==="focus"&&(ue.style.cursor=nn(_t())),he(),typeof U.onHover=="function"&&en.push(u)}}function Va(u,f){var D=se/2,g=le/2,L=Pr(f[0]-u[0],(u[0]+f[0])/2-D,D),H=Pr(f[1]-u[1],(u[1]+f[1])/2-g,g);if(!(L===0&&H===0)){var O=Dt(u[0],u[1]),V=Dt(u[0]+L,u[1]+H),Y=(O[0]-V[0])*iu,Q=(O[1]-V[1])*iu;if(!(!isFinite(Y)||!isFinite(Q)||Y===0&&Q===0)){for(var ce=0;ce<ye.length;ce++)if(ye[ce].active){var q=ye[ce].sim;q.x+=Y,q.y+=Q,q.fx!=null&&(q.fx+=Y),q.fy!=null&&(q.fy+=Q)}et&&(et=[et[0]+Y,et[1]+Q],re.focusCentre(et)),vt=!0,he()}}}function bu(u){return!(typeof U.canOpen=="function"&&!U.canOpen(u))}function nn(u){return u&&bu(u.sim.id)?"pointer":""}function xu(u){bu(u.id)&&(u.external?window.open(u.id,"_blank","noopener,noreferrer"):window.location.href=In(u.id))}function cr(u){var f=ue.getBoundingClientRect();return[u.clientX-f.left,u.clientY-f.top]}function Bt(u){return qr(ye,u[0],u[1],_t())}function fr(u){var f=sa(ye,je,u[0],u[1],_t(),ka);return f?f.sim.id:null}function $a(){return fr([k.cx,k.cy])}function Eu(u){if(!(Z||u.pointerType==="mouse"&&u.button!==0)){Nt();var f=cr(u);Oe=f,u.pointerType!=="touch"&&(Ct=!0);var D=Bt(f),g=$e&&ne==="focus"&&u.pointerType!=="touch"&&!D;if(g||($e=!1),Z={id:u.pointerId,start:f,last:f,lastTime:u.timeStamp,startTime:u.timeStamp,moved:!1,stopsFling:ne==="scroll"&&Math.hypot(me[0],me[1])>m},me=[0,0],ue.setPointerCapture)try{ue.setPointerCapture(u.pointerId)}catch{}ne==="focus"?(Kt=f,ke||(wt=1,at=ou),D&&xa&&u.pointerType==="mouse"&&(ve=D.sim,En(),tn(.3)),(Vt||ve)&&!g&&Be(D?D.sim.id:null)):(Ue=null,Vt&&!Kr&&(bn=!0),he())}}function yu(u){Nt();var f=cr(u),D=Oe;if(Oe=f,!Z||u.pointerId!==Z.id){if(u.pointerType==="touch")return;Ct||he(),Ct=!0;var g=!1;if($e&&ne==="focus"){var L=Bt(f);if(!L||!Mt.has(L.sim.id)){ue.style.cursor=nn(L);return}$e=!1,g=!0,$n||Be(null)}if(!$n){ue.style.cursor=nn(Bt(f));return}var H=Fe;Be(fr(f)),D&&!g&&Fe!==null&&Fe===H&&Va(D,f);return}var O=f[0]-Z.last[0],V=f[1]-Z.last[1],Y=Math.max(u.timeStamp-Z.lastTime,1);Z.last=f,Z.lastTime=u.timeStamp,Math.hypot(f[0]-Z.start[0],f[1]-Z.start[1])>6&&(Z.moved=!0),ne==="focus"?Kt=f:Z.moved&&(gu(O,V),me=[.7*me[0]+.3*O/Y,.7*me[1]+.3*V/Y]),he()}function yn(u){if(!(!Z||u.pointerId!==Z.id)){Nt();var f=cr(u),D=!Z.moved&&!Z.stopsFling&&u.timeStamp-Z.startTime<500;if(u.timeStamp-Z.lastTime>80&&(me=[0,0]),ve&&(ve=null,En()),Z=null,ne==="focus"&&u.pointerType!=="mouse"&&(wt=0,at=1),u.type==="pointerup"&&D){var g=Bt(f);if(ne==="scroll"&&Kr){if(g&&g.sim.id===Fe)xu(g.sim);else if(Fe!==null&&!(g&&Mt.has(g.sim.id)))Be(null);else if(g){Be(g.sim.id);var L=g.sim;Ue={at:function(){return[L.x,L.y]},hold:!0}}else{Be(null);var H=Dt(f[0],f[1]);isFinite(H[0])&&isFinite(H[1])&&(Ue={at:function(){return H}})}Ue&&(me=[0,0])}else g&&xu(g.sim)}if(ne!=="scroll"&&(u.pointerType==="touch"||!Vt)&&Be(null),!$n&&u.pointerType!=="touch"){var O=nn(Bt(f));O&&(ue.style.cursor=O)}he()}}function Au(u){Z||u.pointerType==="touch"||(Oe=null,Ct=!1,he(),ne==="scroll"?ue.style.cursor="":$e||Be(null))}function Cu(u){ne!=="focus"||u.pointerType==="touch"||Z&&u.pointerId===Z.id||(It=[u.clientX,u.clientY],Ru())}function Ru(){if(It){var u=ue.getBoundingClientRect(),f=u.left,D=u.top,g=u.left+u.width,L=u.top+u.height;if(ke&&ke.box){var H=u.left+u.width/2,O=u.top+u.height/2;f=H-ke.box[0],g=H+ke.box[0],D=O-ke.box[1],L=O+ke.box[1]}var V=Wn(It[0],It[1],f,D,g,L),Y,Q;ke?(Y=1-ke.pull*Ir(V,Kn),Q=0):(Y=V>0?1-Qn*Ir(V,Kn):ou,Q=V>0?0:1),!(Q===0&&wt===0&&Y===1&&at===1)&&(Kt=[It[0]-u.left,It[1]-u.top],at=Y,wt=Q,he())}}function Su(){Z||(Ct=!1,wt=0,at=1,he())}ue.addEventListener("pointerdown",Eu),ue.addEventListener("pointermove",yu),ue.addEventListener("pointerup",yn),ue.addEventListener("pointercancel",yn),ue.addEventListener("pointerleave",Au),window.addEventListener("pointermove",Cu,{passive:!0}),document.documentElement.addEventListener("mouseleave",Su);var Tu=Yr(),dr={x:k.cx,y:k.cy,radius:At.labelRadius},kt={nodes:ye,links:je,hoveredId:null,options:$t,palette:Qe,bounds:{width:se,height:le,padding:4},labelClip:dr,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ne==="scroll"&&Ft>0};function qa(){if(Fe===null||Ce||!(z.k>0)){re.focusBounds(null);return}var u=Bo(k,Jn);re.focusBounds([(u[0]-z.x)/z.k,(u[1]-z.y)/z.k,(u[2]-z.x)/z.k,(u[3]-z.y)/z.k])}function mr(u){var f=se<=le?Wt(k,k.cx+u,k.cy):Wt(k,k.cx,k.cy+u);return{radius:Math.hypot(f.x-k.cx,f.y-k.cy),scale:f.scale}}function hr(u){var f=se<=le?On(k,k.cx+u,k.cy):On(k,k.cx,k.cy+u);return Math.hypot(f[0]-k.cx,f[1]-k.cy)}function Ka(u){if(ne!=="scroll"||!(Ft>0)||!u)return null;var f=[],D=0;if(Mt.forEach(function(q){var ae=ot.get(q);ae&&q!==u.sim.id&&(f.push(ae.sim),D=Math.max(D,ae.sim.radius))}),f.length===0)return null;var g=zt(z.k),L=D*g,H=u.sim.radius*g*Te,O=hr(H+.75*Ft),V=hr(H+.75*Ft+L*mr(O).scale),Y=Qa(),Q=At.hideScale>0?cn(Te,At.hideScale):.9,ce=Ao(f.length,{inner:V,shown:.95*Math.max(Jn,Q)*Y,hidden:At.hideScale>0?cn(Te,kr(At.hideScale))*Ja():0,spacing:Ft/Te+2*L,fits:function(q){var ae=mr(q);return 2*Math.PI*ae.radius/(Ft+2*L*ae.scale)},next:function(q){var ae=mr(q);return hr(ae.radius+Ft+2*L*ae.scale)}});return ce.length===0?null:{hub:u.sim,slots:Co(u.sim,f,ce.map(function(q){return q.count})),radii:ce.map(function(q){return q.radius}),world:ce.map(function(q){return q.radius/z.k})}}function Qa(){return Math.max(Math.min(se,le)/2-Ot(k),1)}function Ja(){var u=Ot(k);return Math.max(Math.hypot(se/2-u,le/2-u),1)}function pr(){Ce=Ka(_t()),Ce?re.focusRing(Ce.hub,Ce.slots,Ce.world):re.focusRing(null,null,[]),vt=!0}function Za(){if(vt){vt=!1;var u=Fe!==null?Ua:lu*(k.mix?k.mix.amount:1),f=!!Ce&&z.k>0;if(!(u===0&&ar&&!f)){Qt.clear(),Fe!==null?Qt.set(Fe,1):u>0&&oa(ye,k.cx,k.cy,Ga,Qt);for(var D=0,g=0;g<St.links.length;g++){var L=St.links[g],H=null;f&&(L.source===Ce.hub?H=Ce.slots.get(L.target.id):L.target===Ce.hub&&(H=Ce.slots.get(L.source.id)));var O=H?Ce.world[H.ring]:Eo(yt,u,Qt.get(L.source.id)||0,Qt.get(L.target.id)||0);_n[g]=O,D=Math.max(D,Math.abs(O-Tt[g]))}if(D>r*Math.max(yt,1)){var V=Tt;Tt=_n,_n=V,ar=u===0&&!f,hu.distance(function(Y,Q){return Tt[Q]}),tn(o)}}}}var ei=Math.max(0,F(U.revealFade,600)),Fr=!1,rn=[],An=null,vr=0,We=null,un=!1,ke=null,It=null;function ti(u,f){return typeof u=="string"?u:typeof u=="function"?u(f):u&&typeof u=="object"?u[f]:null}function Pt(u){return!!u&&isFinite(u.x)&&isFinite(u.y)}function ni(){for(var u=0,f=0,D=0,g=0;g<Me.length;g++)Pt(Me[g])&&(u+=Me[g].x,f+=Me[g].y,D++);return D>0?[u/D,f/D]:null}function ri(u,f,D,g,L){if(u.vx=0,u.vy=0,!Pt(u)){if(g){var H=Dt(se/2,le/2);if(isFinite(H[0])&&isFinite(H[1])){var O=Math.random()*2*Math.PI,V=1/Math.max(z.k,1e-9);u.x=H[0]+Math.cos(O)*V,u.y=H[1]+Math.sin(O)*V;return}}var Y=f!=null&&ut(f)?pt.get(f):null;if(!Pt(Y)){Y=null;for(var Q=0;Q<ge.links.length&&!Y;Q++){var ce=ge.links[Q],q=ce.source===u?ce.target:ce.target===u?ce.source:null;q&&ut(q.id)&&Pt(q)&&(Y=q)}}var ae,He,Le,Ie;if(Y)He=Y.x,Le=Y.y,ae=L&&Math.hypot(He-L[0],Le-L[1])>=1?Math.atan2(Le-L[1],He-L[0]):Math.random()*2*Math.PI,ae+=(Math.random()-.5)*(Math.PI/1.5),Ie=Y.radius+u.radius+4;else{var lt=gn();He=L?L[0]:0,Le=L?L[1]:0,ae=Math.random()*2*Math.PI,Ie=isFinite(lt.minX)?Math.hypot(lt.maxX-lt.minX,lt.maxY-lt.minY)/2+Math.max(yt,30):Math.random()*10}if(u.x=He+Math.cos(ae)*Ie,u.y=Le+Math.sin(ae)*Ie,D&&Y){var gt=Math.max(.6*yt,3*(Y.radius+u.radius))/1.5;u.vx=Math.cos(ae)*gt,u.vy=Math.sin(ae)*gt}}}function ui(){var u=re.alpha();re.stop(),mu(),kt.nodes=ye,kt.links=je,pu(),re.alpha(Math.max(u,.3)),Mt=Vr(ye,je,Fe),pr(),En(),he()}function oi(){if(rn.length!==0){var u=rn;if(rn=[],Ye!==null){for(var f=ni(),D=0,g=0;g<u.length;g++)for(var L=u[g].ids,H=0;H<L.length;H++){var O=L[H],V=pt.get(O);if(!(!V||Ye.has(O))){var Y=!!u[g].pop;ri(V,ti(u[g].from,O),Y,!!u[g].centre,f),Ye.add(O);var Q=ot.get(O);Q.revealMs=Math.max(0,F(u[g].fade,ei)),Q.revealPop=Y,Q.reveal=Q.revealMs>0?0:1,Q.highlight=0,Q.reveal<1&&(Fr=!0),D++}}D!==0&&ui()}}}function ai(u){if(!Fr)return!1;for(var f=!1,D=0;D<ye.length;D++){var g=ye[D];g.reveal>=1||(g.reveal=xt(g.reveal,1,u/g.revealMs),g.reveal<1&&(f=!0))}return Fr=f,!0}var st=null;function Lu(){st&&st!==it&&st!==ve&&(st.fx=null,st.fy=null),st=null}function ii(u){un=!1;var f=An!==null&&ut(An)?pt.get(An):null;if(!f||!Pt(f)||!Oe||Z||!(vr>0)||f===it||f===ve){Lu();return}st!==f&&Lu(),st=f;var D=Oe[0],g=Oe[1];We&&(D=se/2+We[0]*Math.tanh((D-se/2)/We[0]),g=le/2+We[1]*Math.tanh((g-le/2)/We[1]));var L=Dt(D,g),H=L[0]-f.x,O=L[1]-f.y,V=Math.hypot(H,O);if(isFinite(V)&&V>=.5){var Y=V*Tr(.04,u),Q=vr*u/1e3/Math.max(z.k,1e-9),ce=Math.min(V,Y,Q);f.x+=H/V*ce,f.y+=O/V*ce,un=!0}if(We){var q=Wt(k,f.x*z.k+z.x,f.y*z.k+z.y),ae=j(q.x,se/2-We[0],se/2+We[0]),He=j(q.y,le/2-We[1],le/2+We[1]);if(ae!==q.x||He!==q.y){var Le=Dt(ae,He);isFinite(Le[0])&&isFinite(Le[1])&&(f.x=Le[0],f.y=Le[1],un=!0)}}if(f.fx=f.x,f.fy=f.y,!!un){vt=!0,he();for(var Ie=0;Ie<je.length;Ie++)if(je[Ie].source.sim===f||je[Ie].target.sim===f){tn(.05);break}}}function si(){if(en.length!==0){var u=en;en=[];for(var f=0;f<u.length;f++)try{U.onHover(u[f])}catch(D){console.error("[Graph] Director error:",D)}}}var wu={nodes:function(){return ge.nodes.map(function(u){return{id:u.id,text:u.text,tag:u.tag,external:u.external}})},links:function(){return ge.links.map(function(u){return[u.source.id,u.target.id]})},isRevealed:function(u){return pt.has(u)&&ut(u)},reveal:function(u,f,D){rn.push({ids:[].concat(u||[]),from:f,fade:D&&D.fade,pop:!!(D&&D.pop),centre:!!(D&&D.centre)}),he()},follow:function(u,f,D){An=u??null,vr=F(f,120),We=c(D),he()},lensOutside:function(u){u?ke={box:c(u.box),pull:j(F(u.pull,Qn),0,.9)}:ke=null,Ru(),he()},magnify:function(u,f){var D=u==null?qn:j(F(u,qn),1,16),g=Math.max(0,F(f,au));Ve={from:Te,to:D,t:0,ms:g},he()},lensMode:function(){return ne},unfocus:function(){bn=!1,$e=!1,Be(null),me=[0,0],ne==="scroll"&&(Ue={at:Zt,release:!0}),he()},focus:function(u){if(u==null){wu.unfocus();return}var f=ot.get(u);if(!(!f||!ut(u))){if(bn=!1,$e=!0,Be(u),me=[0,0],ne==="scroll"){var D=f.sim;Ue={at:function(){return[D.x,D.y]},hold:!0}}else ue.style.cursor=nn(Oe?Bt(Oe):null);he()}},setStableFit:function(u){vu=!!u,he()},pinLabel:function(u,f){var D=ot.get(u);D&&(D.labelPin=f===!1?0:typeof f=="number"?j(f,0,1):1,he())},positions:function(){for(var u={},f=0;f<Me.length;f++)Pt(Me[f])&&(u[Me[f].id]=[Me[f].x,Me[f].y]);return u},hovered:function(){return Fe}},on=!1,Dr=!1,an=performance.now(),Cn=!0;function Nt(){!Dr||on||(Dr=!1,an=performance.now()-d,requestAnimationFrame(_r))}function he(){Ze=!0,Nt()}function Mu(){uu(),Fn.forEach(Zn),he()}document.addEventListener("themechange",Mu);var Rn=typeof IntersectionObserver=="function"?new IntersectionObserver(function(u){Cn=u[u.length-1].isIntersecting,Cn&&Nt()}):null;Rn&&Rn.observe(ue);function li(){try{return Ge.ready()}catch(u){return console.error("[Graph] Could not set up WebGL2:",u),Bu(),_(T,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function _r(u){if(!on){var f=j((u||performance.now())-an,0,50);an=u||performance.now(),si();var D=Ya(f);if(D&&(Ze=!0,vt=!0),oi(),ai(f)&&(Ze=!0),ii(f),ve&&Z){var g=Dt(Z.last[0],Z.last[1]),L=Math.hypot(g[0]-ve.x,g[1]-ve.y);L>l/Math.max(z.k,1e-9)&&(lr=an,tn(.3)),ve.fx=ve.x=g[0],ve.fy=ve.y=g[1],et=[g[0],g[1]],re.focusCentre(et),Ze=!0}var H=!1;if(qa(),Fe!==null||ve){var O=an-lr,V=wr(O,Na,su),Y=ve?V:wr(O,Pa,su);re.settle(V,Y);var Q=s/Math.max(z.k,1e-9);H=V===0&&Y===0&&!re.focusOutOfBounds(Q)&&!re.focusOffRing(Q)}else re.settle(1,1);if(!H&&re.alpha()>=re.alphaMin()&&(re.tick(),Ze=!0,vt=!0),Dn&&(Dn=!1,Ha(),Ze=!0),(Ze||sr)&&Cn&&li()){Ze=!1,ua(ye,z,k,At),$e||(ne==="scroll"?bn&&Be($a()):(Fe!==null||un&&Vt)&&Oe&&!Z&&Be(fr(Oe)));var ce=f/Ia,q=Fe!==null?1:0;xn=xt(xn,q,ce),sr=aa(ye,je,ce)||xn!==q,kt.hoveredId=Fe,kt.hoverAmount=Re(0,1,xn),dr.x=k.cx,dr.y=k.cy,kt.labelOpacity=Re(0,1,pn),la(kt,Tu),Ge.render(Tu)}if(!on){Za();var ae=Cn&&(Ze||sr)||D||rn.length>0||en.length>0||Dn||!H&&re.alpha()>=re.alphaMin();ae?requestAnimationFrame(_r):Dr=!0}}}if(typeof U.attach=="function")try{U.attach(wu)}catch(u){console.error("[Graph] Director error:",u)}function Bu(){on=!0,re.stop(),ue.removeEventListener("pointerdown",Eu),ue.removeEventListener("pointermove",yu),ue.removeEventListener("pointerup",yn),ue.removeEventListener("pointercancel",yn),ue.removeEventListener("pointerleave",Au),window.removeEventListener("pointermove",Cu),document.documentElement.removeEventListener("mouseleave",Su),document.removeEventListener("themechange",Mu),Rn&&Rn.disconnect(),Ge.destroy()}return _r(),Bu}var $=[],ee=[],_e=0,Xe=0;function rt(){for(var T=0;T<$.length;T++)$[T]();$=[]}function Yt(){Xe++;for(var T=0;T<ee.length;T++)ee[T]();ee=[]}var ze=[],X=[],ie=null,K=null,Se=null;function oe(T,te){for(var G=T.composedPath?T.composedPath():[T.target],U=0;U<G.length;U++)if(G[U].matches&&G[U].matches(te))return!0;return!1}function De(){Yt();for(var T=0;T<ze.length;T++){ze[T].classList.remove("active");var te=ze[T].closest(".sidebar");te&&(te.style.zIndex="")}}function Ee(){for(var T=0;T<ze.length;T++)if(ze[T].classList.contains("active"))return!0;return!1}function Pe(){Yt();for(var T=Xe,te=p(),G=0;G<ze.length;G++){var U=ze[G];U.classList.add("active");var Et=U.closest(".sidebar");Et&&(Et.style.zIndex="1");var Ne=U.querySelector(".global-graph-container");Ne&&(function(Hn){N(Hn,te,void 0).then(function(qe){T!==Xe?qe():ee.push(qe)}).catch(function(qe){console.error("[Graph] Global render error:",qe)})})(Ne)}}function jt(){Ee()?De():Pe()}function be(){rt();var T=++_e,te=p();P(te);for(var G=document.querySelectorAll(".graph-container"),U=0;U<G.length;U++)(function(Et){N(Et,te,T).then(function(Ne){T===_e&&$.push(Ne)}).catch(function(Ne){console.error("[Graph] Local render error:",Ne)})})(G[U])}function dn(T){var te=T.detail?T.detail.url:p();if(P(ft(te)),be(),ze=Array.from(document.querySelectorAll(".global-graph-outer")),Se)for(var G=0;G<X.length;G++)X[G].removeEventListener("click",Se);X=Array.from(document.querySelectorAll(".global-graph-icon")),Se=function(){jt()};for(var G=0;G<X.length;G++)X[G].addEventListener("click",Se);ie&&document.removeEventListener("click",ie),ie=function(U){Ee()&&!oe(U,".global-graph-container, .global-graph-icon")&&De()},document.addEventListener("click",ie),K&&document.removeEventListener("keydown",K),K=function(U){if(U.key==="Escape"){Ee()&&De();return}U.key==="g"&&(U.ctrlKey||U.metaKey)&&!U.shiftKey&&(U.preventDefault(),jt())},document.addEventListener("keydown",K),Ee()&&Pe()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){dn({detail:{url:p()}})}):dn({detail:{url:p()}}),document.addEventListener("prenav",function(){rt(),Yt()}),document.addEventListener("nav",dn),document.addEventListener("render",dn),window.quartzGraph={version:1,recolours:!0,render:function(T,te,G){return N(T,te,void 0,G||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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