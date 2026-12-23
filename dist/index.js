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
var graph_inline_default = 'var Na=Object.defineProperty;var Ua=(e,t,r)=>t in e?Na(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var sn=(e,t,r)=>Ua(e,typeof t!="symbol"?t+"":t,r);var Li=Object.hasOwnProperty;var Au,ue,Cu,Oa,$e,bu,Ru,Su,$n,fn,wt,Tu,Qn,Kn,Jn,Wa,Lu={},mn=[],Xa=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,hn=Array.isArray;function Oe(e,t){for(var r in t)e[r]=t[r];return e}function Zn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function qn(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Cu,__i:-1,__u:0};return a==null&&ue.vnode!=null&&ue.vnode(i),i}function ht(e){return e.children}function dn(e,t){this.props=e,this.context=t}function pt(e,t){if(t==null)return e.__?pt(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?pt(e):null}function Ha(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=Oe({},t);i.__v=t.__v+1,ue.vnode&&ue.vnode(i),ku(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??pt(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,ja(o,i,a),t.__e=t.__=null,i.__e!=r&&Bu(i)}}function Bu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Bu(e)}function xu(e){(!e.__d&&(e.__d=!0)&&$e.push(e)&&!pn.__r++||bu!=ue.debounceRendering)&&((bu=ue.debounceRendering)||Ru)(pn)}function pn(){try{for(var e,t=1;$e.length;)$e.length>t&&$e.sort(Su),e=$e.shift(),t=$e.length,Ha(e)}finally{$e.length=pn.__r=0}}function wu(e,t,r,o,a,i,l,f,n,d,m){var _,c,D,A,v,x,C,S=o&&o.__k||mn,I=t.length;for(n=za(r,t,S,n,I),_=0;_<I;_++)(D=r.__k[_])!=null&&(c=D.__i!=-1&&S[D.__i]||Lu,D.__i=_,x=ku(e,D,c,a,i,l,f,n,d,m),A=D.__e,D.ref&&c.ref!=D.ref&&(c.ref&&er(c.ref,null,D),m.push(D.ref,D.__c||A,D)),v==null&&A!=null&&(v=A),(C=!!(4&D.__u))||c.__k===D.__k?(n=Mu(D,n,e,C),C&&c.__e&&(c.__e=null)):typeof D.type=="function"&&x!==void 0?n=x:A&&(n=A.nextSibling),D.__u&=-7);return r.__e=v,n}function za(e,t,r,o,a){var i,l,f,n,d,m=r.length,_=m,c=0;for(e.__k=new Array(a),i=0;i<a;i++)(l=t[i])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[i]=qn(null,l,null,null,null):hn(l)?l=e.__k[i]=qn(ht,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[i]=qn(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[i]=l,n=i+c,l.__=e,l.__b=e.__b+1,f=null,(d=l.__i=Ya(l,r,n,_))!=-1&&(_--,(f=r[d])&&(f.__u|=2)),f==null||f.__v==null?(d==-1&&(a>m?c--:a<m&&c++),typeof l.type!="function"&&(l.__u|=4)):d!=n&&(d==n-1?c--:d==n+1?c++:(d>n?c--:c++,l.__u|=4))):e.__k[i]=null;if(_)for(i=0;i<m;i++)(f=r[i])!=null&&(2&f.__u)==0&&(f.__e==o&&(o=pt(f)),Gu(f,f));return o}function Mu(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=Mu(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=pt(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Ya(e,t,r,o){var a,i,l,f=e.key,n=e.type,d=t[r],m=d!=null&&(2&d.__u)==0;if(d===null&&f==null||m&&f==d.key&&n==d.type)return r;if(o>(m?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((d=t[l=a>=0?a--:i++])!=null&&(2&d.__u)==0&&f==d.key&&n==d.type)return l}return-1}function Eu(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Xa.test(t)?r:r+"px"}function cn(e,t,r,o,a){var i,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Eu(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Eu(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Tu,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[wt]=o[wt]:(r[wt]=Qn,e.addEventListener(t,i?Jn:Kn,i)):e.removeEventListener(t,i?Jn:Kn,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function yu(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[fn]==null)t[fn]=Qn++;else if(t[fn]<r[wt])return;return r(ue.event?ue.event(t):t)}}}function ku(e,t,r,o,a,i,l,f,n,d){var m,_,c,D,A,v,x,C,S,I,g,T,P,F,h,y,R=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),i=[f=t.__e=r.__e]),(m=ue.__b)&&m(t);e:if(typeof R=="function"){_=l.length;try{if(S=t.props,I=R.prototype&&R.prototype.render,g=(m=R.contextType)&&o[m.__c],T=m?g?g.props.value:m.__:o,r.__c?C=(c=t.__c=r.__c).__=c.__E:(I?t.__c=c=new R(S,T):(t.__c=c=new dn(S,T),c.constructor=R,c.render=$a),g&&g.sub(c),c.state||(c.state={}),c.__n=o,D=c.__d=!0,c.__h=[],c._sb=[]),I&&c.__s==null&&(c.__s=c.state),I&&R.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=Oe({},c.__s)),Oe(c.__s,R.getDerivedStateFromProps(S,c.__s))),A=c.props,v=c.state,c.__v=t,D)I&&R.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),I&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(I&&R.getDerivedStateFromProps==null&&S!==A&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(S,T),t.__v==r.__v||!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(S,c.__s,T)===!1){t.__v!=r.__v&&(c.props=S,c.state=c.__s,c.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(k){k&&(k.__=t)}),mn.push.apply(c.__h,c._sb),c._sb=[],c.__h.length&&l.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(S,c.__s,T),I&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(A,v,x)})}if(c.context=T,c.props=S,c.__P=e,c.__e=!1,P=ue.__r,F=0,I)c.state=c.__s,c.__d=!1,P&&P(t),m=c.render(c.props,c.state,c.context),mn.push.apply(c.__h,c._sb),c._sb=[];else do c.__d=!1,P&&P(t),m=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++F<25);c.state=c.__s,c.getChildContext!=null&&(o=Oe(Oe({},o),c.getChildContext())),I&&!D&&c.getSnapshotBeforeUpdate!=null&&(x=c.getSnapshotBeforeUpdate(A,v)),h=m!=null&&m.type===ht&&m.key==null?Pu(m.props.children):m,f=wu(e,hn(h)?h:[h],t,r,o,a,i,l,f,n,d),c.base=t.__e,t.__u&=-161,c.__h.length&&l.push(c),C&&(c.__E=c.__=null)}catch(k){if(l.length=_,t.__v=null,n||i!=null){if(k.then){for(t.__u|=n?160:128;f&&f.nodeType==8&&f.nextSibling;)f=f.nextSibling;i!=null&&(i[i.indexOf(f)]=null),t.__e=f}else if(i!=null)for(y=i.length;y--;)Zn(i[y])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),k.then||Iu(t),ue.__e(k,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):f=t.__e=Va(r.__e,t,r,o,a,i,l,n,d);return(m=ue.diffed)&&m(t),128&t.__u?void 0:f}function Iu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Iu))}function ja(e,t,r){for(var o=0;o<r.length;o++)er(r[o],r[++o],r[++o]);ue.__c&&ue.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){ue.__e(i,a.__v)}})}function Pu(e){return typeof e!="object"||e==null||e.__b>0?e:hn(e)?e.map(Pu):e.constructor!==void 0?null:Oe({},e)}function Va(e,t,r,o,a,i,l,f,n){var d,m,_,c,D,A,v,x=r.props||Lu,C=t.props,S=t.type;if(S=="svg"?a="http://www.w3.org/2000/svg":S=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((D=i[d])&&"setAttribute"in D==!!S&&(S?D.localName==S:D.nodeType==3)){e=D,i[d]=null;break}}if(e==null){if(S==null)return document.createTextNode(C);e=document.createElementNS(a,S,C.is&&C),f&&(ue.__m&&ue.__m(t,i),f=!1),i=null}if(S==null)x===C||f&&e.data==C||(e.data=C);else{if(i=S=="textarea"&&C.defaultValue!=null?null:i&&Au.call(e.childNodes),!f&&i!=null)for(x={},d=0;d<e.attributes.length;d++)x[(D=e.attributes[d]).name]=D.value;for(d in x)D=x[d],d=="dangerouslySetInnerHTML"?_=D:d=="children"||d in C||d=="value"&&"defaultValue"in C||d=="checked"&&"defaultChecked"in C||cn(e,d,null,D,a);for(d in C)D=C[d],d=="children"?c=D:d=="dangerouslySetInnerHTML"?m=D:d=="value"?A=D:d=="checked"?v=D:f&&typeof D!="function"||x[d]===D||cn(e,d,D,x[d],a);if(m)f||_&&(m.__html==_.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[];else if(_&&(e.innerHTML=""),wu(t.type=="template"?e.content:e,hn(c)?c:[c],t,r,o,S=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,l,i?i[0]:r.__k&&pt(r,0),f,n),i!=null)for(d=i.length;d--;)Zn(i[d]);f&&S!="textarea"||(d="value",S=="progress"&&A==null?e.removeAttribute("value"):A!=null&&(A!==e[d]||S=="progress"&&!A||S=="option"&&A!=x[d])&&cn(e,d,A,x[d],a),d="checked",v!=null&&v!=e[d]&&cn(e,d,v,x[d],a))}return e}function er(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){ue.__e(a,r)}}function Gu(e,t,r){var o,a;if(ue.unmount&&ue.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||er(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){ue.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Gu(o[a],t,r||typeof e.type!="function");r||Zn(e.__e),e.__c=e.__=e.__e=void 0}function $a(e,t,r){return this.constructor(e,r)}Au=mn.slice,ue={__e:function(e,t,r,o){for(var a,i,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(f){e=f}throw e}},Cu=0,Oa=function(e){return e!=null&&e.constructor===void 0},dn.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Oe({},this.state),typeof e=="function"&&(e=e(Oe({},r),this.props)),e&&Oe(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),xu(this))},dn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),xu(this))},dn.prototype.render=ht,$e=[],Ru=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Su=function(e,t){return e.__v.__b-t.__v.__b},pn.__r=0,$n=Math.random().toString(8),fn="__d"+$n,wt="__a"+$n,Tu=/(PointerCapture)$|Capture$/i,Qn=0,Kn=yu(!1),Jn=yu(!0),Wa=0;function qe(e){let t=Qa(Ja(e,"index"),!0);return t.length===0?"/":t}function Nu(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function tr(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function Dt(e,t){let r=t??tr(),o=e.startsWith("/")?e:"/"+e;return r+o}function Ka(e,t){return e===t||e.endsWith("/"+t)}function Ja(e,t){return Ka(e,t)&&(e=e.slice(0,-t.length)),e}function Qa(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Uu(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Ou(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Dn(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function ot(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function H(e,t,r){return Math.min(r,Math.max(t,e))}function De(e,t,r){return e+(t-e)*r}function xe(e,t,r){let o=H((r-e)/(t-e),0,1);return o*o*(3-2*o)}function Za(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var ei=8;function ti(e,t,r,o=ei){let a=t,i=r,l=-1,f=-1;for(let n=0;n<r;n++){let d=n*t*4;for(let m=0;m<t;m++)e[d+m*4+3]<=o||(m<a&&(a=m),m>l&&(l=m),n<i&&(i=n),f=n)}return l<0?null:{x:a,y:i,width:l-a+1,height:f-i+1}}var ni=4096*4096;function Hu(e,t,r=1){let o=H(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>ni;)a/=2;return a}function ri(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Wu(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var vn=128;function zu(e,t){let r=ri(e),o=r?r[0]/r[1]:1,a=o>=1?vn:Math.max(1,Math.round(vn*o)),i=o>=1?Math.max(1,Math.round(vn/o)):vn,l={x:0,y:0,width:a,height:i},f=l,n=Wu(a,i,{willReadFrequently:!0}),d=Wu(t,t);if(!n||!d)return null;try{n[1].drawImage(e,0,0,a,i)}catch{return null}try{f=ti(n[1].getImageData(0,0,a,i).data,a,i)}catch{}let m=Za(f??l),_=t/m.width;try{d[1].drawImage(e,-m.x*_,-m.y*_,a*_,i*_)}catch{return null}return d[0]}var Xu=new Map;function Yu(e){let t=Xu.get(e);return t||(t=new Promise(r=>{let o=new Image;o.crossOrigin="anonymous",o.decoding="async",o.onload=()=>r(o),o.onerror=()=>{console.warn("[Graph] Could not load the image for a node:",e),r(null)},o.src=e}),Xu.set(e,t)),t}function ui(e,t,r){let o=e.map((m,_)=>_).sort((m,_)=>(t[_]??0)-(t[m]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),l=0,f=0,n=0,d=0;for(let m of o){let _=e[m]??0,c=t[m]??0;l>0&&l+_>r&&(f+=n,l=0,n=0),a[m]=l,i[m]=f,l+=_,n=Math.max(n,c),d=Math.max(d,l)}return{x:a,y:i,width:d,height:f+n}}var _n=4;function ju(e,t,r,o,a,i=2){let l=document.createElement("canvas"),f=l.getContext("2d");if(!f)throw new Error("2D canvas unavailable for graph labels");let n=Math.min(4,Math.max(1,i)*Math.max(o,1));for(;;){let d=t*n;f.font=`${d}px ${r}`;let m=f.measureText("Mg"),_=m.fontBoundingBoxAscent||d*.8,c=m.fontBoundingBoxDescent||d*.25,D=Math.ceil(_+c),A=e.map(C=>Math.ceil(f.measureText(C).width)),v=ui(A.map(C=>C+2*_n),A.map(()=>D+2*_n),a);if((v.width>a||v.height>a)&&n>.25){n*=.75;continue}l.width=H(v.width,1,a),l.height=H(v.height,1,a),f.font=`${d}px ${r}`,f.fillStyle="#fff",f.textBaseline="alphabetic";let x=e.map((C,S)=>{let I=(v.x[S]??0)+_n,g=(v.y[S]??0)+_n,T=A[S]??0;return f.fillText(C,I,g+_),{u0:I/l.width,v0:g/l.height,u1:(I+T)/l.width,v1:(g+D)/l.height,w:T/n,h:D/n}});return{canvas:l,rects:x}}}var Fn={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:44,hoverLinkSlack:14,hoverShift:1,hoverFade:250},Vu={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function nr(e){return(Math.pow(.01,1-H(e,0,1))-.01)/(1-.01)}function $u(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function qu(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function Ku(e,t){return H(Math.log2(e)+1-t,0,1)}function Zu(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:l}=e,f=e.hideTags===!0,n=e.showTags&&!f,d=h=>f&&h!==o&&h.startsWith("tags/"),m=[],_=new Set,c=new Set,D=new Set([...t.keys()].filter(h=>!d(h)));function A(h,y){let R=h+`\n`+y;h===y||_.has(R)||(_.add(R),m.push({source:h,target:y}))}t.forEach((h,y)=>{if(D.has(y)){for(let R of h.links??[]){let k=qe(R);D.has(k)&&A(y,k)}if(n)for(let R of h.tags??[]){if(i.includes(R))continue;let k=qe("tags/"+R);c.add(k),A(y,k)}}});let v=new Map;for(let h in r){let y=qe(h);if(D.has(y))for(let R of r[h]??[])!R||typeof R.url!="string"||(v.has(R.url)||v.set(R.url,R.text||R.url),A(y,R.url))}let x=new Map;for(let h of m)x.set(h.source,(x.get(h.source)??0)+1),x.set(h.target,(x.get(h.target)??0)+1);let C=new Set;if(a>=0){let h=[o],y=new Set([o]);for(let R=0;R<=a&&h.length>0;R++){let k=[];for(let Y of h){C.add(Y);for(let B of m)B.source===Y&&!y.has(B.target)&&(y.add(B.target),k.push(B.target)),B.target===Y&&!y.has(B.source)&&(y.add(B.source),k.push(B.source))}h=k}}else D.forEach(h=>C.add(h)),c.forEach(h=>C.add(h)),v.forEach((h,y)=>C.add(y));let S=e.linkImages??{},I=e.imageSize??1,g=h=>{let y=Object.prototype.hasOwnProperty.call(S,h)?S[h]:void 0;return typeof y=="string"&&y!==""?y:void 0},T=[],P=new Map;C.forEach(h=>{let y=v.has(h),R=!y&&h.startsWith("tags/"),k=y?v.get(h)??h:R?"#"+h.substring(5):t.get(h)?.title||h,Y=g(h),B=qu(x.get(h)??0,l),K={id:h,text:k,external:y,tag:R,radius:Y?B*I:B};Y&&(K.image=Y),T.push(K),P.set(h,K)});let F=[];for(let h of m){let y=P.get(h.source),R=P.get(h.target);y&&R&&F.push({source:y,target:R})}return{nodes:T,links:F,linkKeys:_}}function eo(e,t,r,o){return e*(1-t*Math.max(r,o))}function oi(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function Ju(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,l)=>{o[l]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,l)=>o[l]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function Qu(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(f=>{let n=e();return n.initialize?.(f,o),n})}let l=(f=>{for(let n of a)n(f)});return l.initialize=(f,n)=>{t=f,n&&(o=n),i()},l.setGroups=f=>{r=f,i()},l}function ai(e){let t=[],r=new Set,o=null,a=(i=>{let l=e*i;for(let f of t){let n=o!==null&&r.has(f.id)?o:null;f.vx=(f.vx??0)+((n?n[0]:0)-(f.x??0))*l,f.vy=(f.vy??0)+((n?n[1]:0)-(f.y??0))*l}});return a.initialize=i=>{t=i},a.setFocus=(i,l)=>{r=i,o=i.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function rr(e,t,r){return e>t?r>0?1-xe(t,t+r,e):0:1}function ii(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let l of e){let f=t.has(l.id)?r:o;l.vx=(l.vx??0)*f,l.vy=(l.vy??0)*f}});return a.initialize=i=>{e=i},a.setFactors=(i,l,f)=>{t=i,r=H(l,0,1),o=H(f,0,1)},a}function li(e=.25){let t=[],r=new Set,o=null,a=[0,0],i=f=>{if(a[0]=0,a[1]=0,!o||f.fx!=null||!r.has(f.id))return a;let n=f.x??0,d=f.y??0;return a[0]=H(n,o[0],o[2])-n,a[1]=H(d,o[1],o[3])-d,a},l=(f=>{if(o)for(let n of t){let[d,m]=i(n);d!==0&&(n.vx=(n.vx??0)+d*e),m!==0&&(n.vy=(n.vy??0)+m*e)}});return l.initialize=f=>{t=f},l.setBounds=(f,n)=>{r=f,o=f.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},l.outside=(f=0)=>{if(!o)return!1;for(let n of t){let[d,m]=i(n);if(Math.abs(d)>f||Math.abs(m)>f)return!0}return!1},l}function to(e,t,r,o){if(!(t>0)||!(e>=1)||!Number.isFinite(r+o))return[];let a=Math.max(r,0),i=Math.max(o,a);if(!(i>0))return[];let l=e*t/(2*Math.PI);if(l<=i||e<4)return[H(l,a,i)];let f=2*Math.PI/(e+e%2),n=i,d=2*i*Math.sin(Math.PI/e);for(let m=0;m<32;m++){let _=a+(i-a)*m/32,c=2*_*Math.sin(f),D=Math.hypot(i-_*Math.cos(f),_*Math.sin(f)),A=Math.min(c,D);A>d&&(d=A,n=_)}return n<i?[i,n]:[i]}function no(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,l=e.y??0,f=t.map(c=>({id:c.id,theta:Math.atan2((c.y??0)-l,(c.x??0)-i)})).sort((c,D)=>c.theta-D.theta),n=2*Math.PI/(r>1?a+a%2:a),d=0,m=0;f.forEach((c,D)=>{d+=Math.cos(c.theta-D*n),m+=Math.sin(c.theta-D*n)});let _=Math.hypot(d,m)>1e-9?Math.atan2(m,d):0;return f.forEach((c,D)=>{o.set(c.id,{angle:_+D*n,ring:r>1?D%2:0})}),o}function si(e=.1){let t=[],r=null,o=null,a=[],i=[0,0],l=n=>{i[0]=0,i[1]=0;let d=r&&o&&n.fx==null?o.get(n.id):void 0;if(!d||!r)return i;let m=a[d.ring]??a[0]??0;return i[0]=(r.x??0)+Math.cos(d.angle)*m-(n.x??0),i[1]=(r.y??0)+Math.sin(d.angle)*m-(n.y??0),i},f=(n=>{if(!(!r||!o))for(let d of t){let[m,_]=l(d);m!==0&&(d.vx=(d.vx??0)+m*e),_!==0&&(d.vy=(d.vy??0)+_*e)}});return f.initialize=n=>{t=n},f.setRing=(n,d,m)=>{let _=n&&d&&d.size>0&&m.length>0&&m.every(c=>Number.isFinite(c)&&c>=0);r=_?n:null,o=_?d:null,a=_?m:[]},f.outside=(n=0)=>{if(!r||!o)return!1;for(let d of t){let[m,_]=l(d);if(Math.hypot(m,_)>n)return!0}return!1},f}function ur(e,t,r){let o=Ju(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((v,x)=>o[x]),i=Qu(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=ai(r.centreStrength),f=new Set,n=Qu(()=>e.forceCollide(v=>Math.max(60,v.radius)).strength(.5)),d=ii(),m=si(),_=li(),c=null,D=new Set,A=e.forceSimulation(t.nodes).force("charge",i).force("centre",l).force("link",a).force("collide",n).force("settle",d).force("ring",m).force("bounds",_);return A.isolate=(v,x=!0)=>{f=v,l.setFocus(f,null),d.setFactors(f,1,1),_.setBounds(f,c);let C=x?v:new Set;if(C.size===D.size&&[...C].every(I=>D.has(I)))return;D=C;let S=oi(t.nodes,D);i.setGroups(S),n.setGroups(S),o=Ju(t.links,D,r.linkStrength),a.strength((I,g)=>o[g])},A.focusCentre=v=>{l.setFocus(f,v)},A.settle=(v,x)=>{d.setFactors(f,v,x)},A.focusBounds=v=>{c=v,_.setBounds(f,c)},A.focusOutOfBounds=(v=0)=>_.outside(v),A.focusRing=(v,x,C)=>{m.setRing(v,x,C)},A.focusOffRing=(v=0)=>m.outside(v),A}function ir(e){return Math.min(e.margin,e.width/2,e.height/2)}function ro(e,t,r){let o=ir(e);return[H(t,o,e.width-o),H(r,o,e.height-o)]}function uo(e,t,r){let o=ir(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function oo(e,t){return Math.max(e==="focus"?.05:1,t)}function ao(e){return oo(e.mode,e.magnification)}var or={m:1,a:0};function io(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(or.m=oo(e.mode,t.magnification),or.a=Math.min(1,t.amount),or)}function Mt(e,t){return e*t/((e-1)*t+1)}function ar(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function kt(e,t,r,o={x:0,y:0,scale:1}){let a=ao(e),i=io(e),l=t-e.cx,f=r-e.cy,n=Math.hypot(l,f);if(n<1e-9){let A=v=>v<1?1/v:v;return o.x=e.cx,o.y=e.cy,o.scale=i?De(A(a),A(i.m),i.a):A(a),o}let d=l/n,m=f/n,_=uo(e,d,m),c=n/_,D;if(e.mode==="focus"){if(c=Math.min(c,1),D=Mt(a,c),o.scale=ar(a,c,D),i){let A=Mt(i.m,c);D=De(D,A,i.a),o.scale=De(o.scale,ar(i.m,c,A),i.a)}}else D=Mt(a,c),o.scale=ar(a,c,D);return o.x=e.cx+d*D*_,o.y=e.cy+m*D*_,o}function gn(e,t,r){let o=ao(e),a=t-e.cx,i=r-e.cy,l=Math.hypot(a,i);if(l<1e-9)return[e.cx,e.cy];let f=a/l,n=i/l,d=uo(e,f,n),m,_=io(e);if(_){let c=Math.min(l/d,1),D=0,A=1;for(let v=0;v<40;v++){let x=(D+A)/2;De(Mt(o,x),Mt(_.m,x),_.a)<c?D=x:A=x}m=(D+A)/2}else if(e.mode==="focus"){let c=Math.min(l/d,1);m=c/(o-(o-1)*c)}else{let c=o>1?o/(o-1)*.999999999:1/0,D=Math.min(l/d,c);m=D/(o-(o-1)*D)}return[e.cx+f*m*d,e.cy+n*m*d]}function lr(e,t){return!(e>1+1e-9)||!(t>0)?1:H((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function lo(e,t){let r=ir(e),o=H(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function so(e,t){return t>0?xe(2/3*t,t,e):1}function bn(e,t,r,o,a,i){let l=Math.max(r-e,0,e-a),f=Math.max(o-t,0,t-i);return Math.hypot(l,f)}function co(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var ci=.7;function fo(e,t){return t>0?1-xe(ci*t,t,e):1}function mo(e){return Math.min(16,.25*e)}function sr(e,t,r){if(e*t>=0||!(r>0))return e;let o=H(t/r,-1,1);return e*(1-o*o)}var vt=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var po=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${vt}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,ho=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Do=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function vo(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${_o}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n  // A wall is a thin, darker film between two cells.\n  col *= 1.0 - 0.25 * film * fill;\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var We=2048,_o=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${We}, i / ${We}), 0);\n}`,Fo=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${vt}\n${_o}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,go=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,bo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${vt}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,xo=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Eo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${vt}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,yo=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Ao=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${vt}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Co=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Ro=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${vt}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,So=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var Ke=class{constructor(t,r=64){sn(this,"stride",t);sn(this,"data");sn(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},fr=13,dr=4,mr=8,pr=9,hr=14,Dr=9,Mo=0,ko=1,Ee=.001,fi=.8,di=5,mi=10,pi=.15,vr=24,hi=0,To=1,Lo=2,Di=3;function cr(){return{glow:0,field:new Ke(fr),cells:new Ke(dr),lines:new Ke(mr),arrows:new Ke(pr),nodes:new Ke(hr)}}function _r(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[cr(),cr(),cr()],labels:new Ke(Dr)}}function Ft(e){return Math.sqrt(Math.min(e,2))}var vi={hideScale:0,labelRadius:0};function Io(e,t,r,o=vi){let a=Ft(t.k);for(let i of e){let l=i.screen;kt(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,l),l.visibility=so(l.scale,o.hideScale),l.scale*=a,l.labelRange=fo(Math.hypot(l.x-r.cx,l.y-r.cy),o.labelRadius)}}function Fr(e){return e<=1?e:Math.sqrt(e)}function Po(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=Ee)continue;let l=Math.hypot(i.screen.x-t,i.screen.y-r)-Je(i);l>=o||a.set(i.sim.id,1-xe(0,o,l))}return a}function gr(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function Go(e,t,r){let o=!1,a=i=>{let l=i.active?1:0,f=It(i.highlight??0,l,r);i.highlight=f,f!==l&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function It(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function _t(e){return e.highlight===void 0?e.active?1:0:xe(0,1,e.highlight)}function _i(e,t){let r=1-H(t,0,1);return e?[0,r,1]:[r<1-Ee?1:0,r,0]}function Je(e){return e.sim.radius*e.screen.scale}function br(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Je(e)+4}function No(e,t,r,o=()=>!0){let a=null,i=1/0;for(let l of e){if(!o(l)||!br(l,t,r))continue;let f=Math.hypot(t-l.screen.x,r-l.screen.y);f<i&&(a=l,i=f)}return a}function xr(e,t,r,o=null){return o&&br(o,t,r)?o:No(e,t,r)}function Fi(e,t,r,o,a,i){let l=a-r,f=i-o,n=l*l+f*f,d=n>0?H(((e-r)*l+(t-o)*f)/n,0,1):0;return Math.hypot(e-(r+d*l),t-(o+d*f))}function gi(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,l=a.target.screen;i.visibility<.5&&l.visibility<.5||(o=Math.min(o,Fi(t,r,i.x,i.y,l.x,l.y)))}return o}function Uo(e,t,r,o,a,i){return!a||!(i>0)||br(a,r,o)||!(gi(t,r,o)<=i)?xr(e,r,o,a):No(e,r,o,l=>l.active&&l!==a)??a}function Oo(e,t=_r()){let{nodes:r,links:o,hoveredId:a,options:i,palette:l}=e,f=H(e.hoverAmount??(a!==null?1:0),0,1),n=g=>t.layers[g.active?Lo:To],d=(g,T)=>{let P=_i(g.active,_t(g));for(let F=0;F<Di;F++){let h=P[F];h>Ee&&T(t.layers[F],h)}};t.labelColor=l.dark;let m=e.labelClip;t.labelClip=m&&m.radius>0?[m.x,m.y,m.radius]:[0,0,0];for(let g of t.layers)g.field.reset(),g.cells.reset(),g.lines.reset(),g.arrows.reset(),g.nodes.reset();t.labels.reset();let _=fi*f,c=g=>i.focusOnHover?_*(1-_t(g)):0,D=Dn(l.lightgray,l.light,_),A=Dn(l.gray,l.light,_),v=(g,T,P)=>ot(g,T,D,l.gray,_t(P)),x=(g,T,P)=>ot(g,T,A,l.gray,_t(P)),C=()=>{if(t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let g of o){if(!g.drawLine)continue;let T=Math.min(g.source.screen.visibility,g.target.screen.visibility);if(T<=Ee)continue;let P=n(g).lines,F=P.alloc(),h=P.data;h[F]=g.source.screen.x,h[F+1]=g.source.screen.y,h[F+2]=g.target.screen.x,h[F+3]=g.target.screen.y,v(h,F+4,g),h[F+7]=T}};if(i.organic){let g=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:g,blend:di*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2},t.layers[hi].glow=0,t.layers[To].glow=i.organicGlow,t.layers[Lo].glow=0}else t.membrane=null;if(t.membrane){let g=t.membrane.style==="cells",T=g?Math.max(0,i.cellSize??mi):0,P=Dn(l.lightgray,l.gray,.3);t.lineHalfWidth=0;for(let F of r){let h=F.screen.visibility;if(h<=Ee)continue;let y=c(F),R=Je(F)+T;d(F,(k,Y)=>{let B=k.field.alloc(),K=k.field.data;if(K[B]=0,K[B+1]=F.screen.x,K[B+2]=F.screen.y,K[B+3]=F.screen.x,K[B+4]=F.screen.y,K[B+5]=R,K[B+6]=R,K[B+10]=h,K[B+11]=h,K[B+12]=Y,!g){ot(K,B+7,F.stroke,l.light,y);return}ot(K,B+7,D,P,_t(F));for(let O=0;O<3;O++){let W=F.stroke[O]+(l.light[O]-F.stroke[O])*y;K[B+7+O]=K[B+7+O]+(W-K[B+7+O])*pi}let ge=k.cells.alloc(),w=k.cells.data;w[ge]=F.screen.x,w[ge+1]=F.screen.y,w[ge+2]=R*h,w[ge+3]=0})}for(let F of o){if(!F.drawLine)continue;let h=F.source,y=F.target;h.screen.visibility<=Ee&&y.screen.visibility<=Ee||d(F,({field:R},k)=>{let Y=R.alloc(),B=R.data;B[Y]=1,B[Y+1]=h.screen.x,B[Y+2]=h.screen.y,B[Y+3]=y.screen.x,B[Y+4]=y.screen.y,B[Y+5]=Je(h)*.55,B[Y+6]=Je(y)*.55,v(B,Y+7,F),B[Y+10]=h.screen.visibility,B[Y+11]=y.screen.visibility,B[Y+12]=k})}}else C();if(i.arrows){let g=2*Math.sqrt(i.linkThickness);for(let T of o){let P=T.source.screen,F=T.target.screen,h=Math.min(P.visibility,F.visibility);if(h<=Ee)continue;let y=F.x-P.x,R=F.y-P.y,k=Math.hypot(y,R),Y=Je(T.target)+1;if(!(k>Y+4*g))continue;let B=y/k,K=R/k,ge=n(T).arrows,w=ge.alloc(),O=ge.data;O[w]=F.x-B*Y,O[w+1]=F.y-K*Y,O[w+2]=B,O[w+3]=K,O[w+4]=g,x(O,w+5,T),O[w+8]=h}}let S=a===null?void 0:r.find(g=>g.sim.id===a);for(let g of r)g!==S&&Bo(n(g).nodes,g,c(g),l.light);S&&Bo(n(S).nodes,S,c(S),l.light);let I=H(e.labelOpacity??1,0,1);if(I<=Ee&&!r.some(g=>(g.labelPin??0)>Ee))return t;for(let g of r)g!==S&&wo(t,g,i,f,I,e.bounds);return S&&wo(t,S,i,f,I,e.bounds),t}function Bo(e,t,r,o){let a=t.screen.visibility;if(a<=Ee)return;let i=Je(t),l=e.alloc(),f=e.data;f[l]=t.screen.x,f[l+1]=t.screen.y,f[l+2]=i,f[l+3]=t.shape,ot(f,l+4,t.fill,o,r),ot(f,l+7,t.stroke,o,r),f[l+10]=i*t.strokeFactor,f[l+11]=a,f[l+12]=r,f[l+13]=Wo(t)?t.imageLayer:-1}function Wo(e){return e.imageLayer!=null&&e.imageLayer>=0}function wo(e,t,r,o,a,i){if(Wo(t))return;let l=_t(t),f=H(t.labelPin??0,0,1),n=Fr(t.screen.scale),d=l<1&&o<1?Ku(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,m=Math.max(t.screen.labelRange*a*De(d,1,l),f*t.screen.visibility);if(m<=Ee)return;let _=Math.max(l,f),c=_>0?De(n,Math.max(n,1),_):n;bi(e,t,c,m,i,f>Ee)}function bi(e,t,r,o,a,i=!1){let l=t.label;if(!l||l.w<=0)return;let f=l.w*r,n=l.h*r,d=Je(t),m=t.screen.x-f/2,_=t.screen.y+d+5*r;if(a){let C=a.padding;m=H(m,C,Math.max(C,a.width-C-f)),_+n>a.height-C&&(_=t.screen.y-d-5*r-n),_=Math.max(_,C)}let[c,D,A]=e.labelClip;if(!i&&A>0&&bn(c,D,m,_,m+f,_+n)>=A)return;let v=e.labels.alloc(),x=e.labels.data;x[v]=m,x[v+1]=_,x[v+2]=f,x[v+3]=n,x[v+4]=l.u0,x[v+5]=l.v0,x[v+6]=l.u1,x[v+7]=l.v1,x[v+8]=i?-o:o}var Ei=new Uint32Array(4),yi=new Float32Array([1]),Xo=5,Ho=["u_size"];function zo(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");for(let[a,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let l=e.createShader(a);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,i),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(o,l),e.deleteShader(l)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(o));return o}function Yo(e,t,r){let o={};for(let a of r)o[a]=e.getUniformLocation(t,a);return o}function jo(e,t,r,o){let a=[];function i(g){let T=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,T),e.bufferData(e.ARRAY_BUFFER,new Float32Array(g),e.STATIC_DRAW),a.push(T),T}let l=i([-1,-1,1,-1,-1,1,1,1]),f=i([0,0,1,0,0,1,1,1]),n=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function d(g,T,P,F,h,y){let R=zo(e,g,T),k=e.createVertexArray();e.bindVertexArray(k),e.bindBuffer(e.ARRAY_BUFFER,P),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let Y=e.createBuffer();a.push(Y),e.bindBuffer(e.ARRAY_BUFFER,Y);for(let[B,K,ge]of h)e.enableVertexAttribArray(B),e.vertexAttribPointer(B,K,e.FLOAT,!1,F*4,ge*4),e.vertexAttribDivisor(B,1);return e.bindVertexArray(null),{program:R,vao:k,instances:Y,u:Yo(e,R,[...Ho,...y])}}let m=d(bo,xo,l,mr,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),_=d(Eo,yo,n,pr,[[1,4,0],[2,1,4],[3,4,5]],[]),c=d(Ao,Co,l,hr,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),D=d(Ro,So,f,Dr,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),A=e.createTexture();e.bindTexture(e.TEXTURE_2D,A),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let v=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,v),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function x(g){let T=e.createTexture();return e.bindTexture(e.TEXTURE_2D,T),e.texStorage2D(e.TEXTURE_2D,1,g,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),T}function C(g,T,P){let F=zo(e,g,T);return{program:F,vao:e.createVertexArray(),u:Yo(e,F,P)}}function S(){let g=[x(e.R32UI),x(e.R32UI)],T=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,T),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let P=!0,F=g.map(y=>{let R=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,R),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,y,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,T),P&&(P=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),R});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!P){for(let y of F)e.deleteFramebuffer(y);for(let y of g)e.deleteTexture(y);return e.deleteRenderbuffer(T),null}let h=C(Fo,go,[...Ho,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return e.bindVertexArray(h.vao),e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),{pass:h,ids:g,fbos:F,depth:T,data:[]}}let I=null;if(o&&e.getExtension("EXT_color_buffer_float")){let g=x(e.RGBA16F),T=x(e.R16F),P=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,P),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,g,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,T,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let F=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),F){let h=d(po,ho,l,fr,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),y=o==="cells"?S():null,R=["u_field","u_opacity","u_blend","u_dpr","u_glow"];y&&R.push("u_cells","u_first","u_second","u_size","u_wall","u_reach");let k=C(Do,vo(!!y),R);I={field:h,fbo:P,texture:g,opacity:T,composite:k,cells:y}}else e.deleteFramebuffer(P),e.deleteTexture(g),e.deleteTexture(T)}return{buffers:a,membrane:I,line:m,arrow:_,node:c,label:D,atlas:A,images:v}}function Ai(e,t){for(let i of t.buffers)e.deleteBuffer(i);let r=t.membrane,o=[t.line,t.arrow,t.node,t.label];r&&o.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let i of o)e.deleteProgram(i.program),e.deleteVertexArray(i.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let a=r?.cells;if(a){for(let i of a.fbos)e.deleteFramebuffer(i);for(let i of a.ids)e.deleteTexture(i);for(let i of a.data)i&&e.deleteTexture(i.texture);e.deleteRenderbuffer(a.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function Vo(e,t,r,o,a="goo"){let i=Math.max(1,Math.round(t*o)),l=Math.max(1,Math.round(r*o));e.width=i,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let f=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!f)return null;let n=f,d=jo(n,i,l,a),m=null,_=0,c=[],D=[],A=!1;function v(){!d||!m||(n.bindTexture(n.TEXTURE_2D,d.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,m),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),x(n.TEXTURE_2D))}function x(F){n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(F,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(F,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}function C(){if(!d||_===0||c.length===0)return;n.bindTexture(n.TEXTURE_2D_ARRAY,d.images);let F=D.length!==c.length;F&&(n.texImage3D(n.TEXTURE_2D_ARRAY,0,n.RGBA,_,_,c.length,0,n.RGBA,n.UNSIGNED_BYTE,null),D=c.map(()=>null)),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),c.forEach((h,y)=>{!h||h===D[y]||(n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,y,_,_,1,n.RGBA,n.UNSIGNED_BYTE,h),D[y]=h,F=!0)}),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),F&&(n.generateMipmap(n.TEXTURE_2D_ARRAY),x(n.TEXTURE_2D_ARRAY))}function S(F){F.preventDefault(),d=null}function I(){if(!A)try{d=jo(n,i,l,a),D=[],v(),C(),P.onRestored?.()}catch(F){console.error("[Graph] Could not restore WebGL:",F)}}e.addEventListener("webglcontextlost",S),e.addEventListener("webglcontextrestored",I);function g(F,h){n.bindBuffer(n.ARRAY_BUFFER,F.instances),n.bufferData(n.ARRAY_BUFFER,h.view(),n.DYNAMIC_DRAW)}function T(F){n.useProgram(F.program),n.uniform2f(F.u.u_size??null,t,r)}let P={get organicSupported(){return!!d?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(F){m=F,v()},setImages(F,h){F!==_&&(D=[]),_=F,c=h.slice(),C()},render(F){if(A||!d||n.isContextLost())return;let h=d,y=1/o;n.viewport(0,0,i,l),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let R=F.membrane,k=Math.max(R?.blend??0,.001);function Y(w,O,W){let ve=Math.max(1,Math.ceil(W.count/We)),q=w.data[O];(!q||q.rows<ve)&&(q&&n.deleteTexture(q.texture),q={texture:n.createTexture(),rows:Math.max(ve,2*(q?.rows??0))},w.data[O]=q,n.bindTexture(n.TEXTURE_2D,q.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,We,q.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,q.texture);let Fe=Math.floor(W.count/We),ie=W.count-Fe*We;if(Fe>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,We,Fe,n.RGBA,n.FLOAT,W.data,0),ie>0){let Pt=Fe*We*dr;n.texSubImage2D(n.TEXTURE_2D,0,0,Fe,ie,1,n.RGBA,n.FLOAT,W.data,Pt)}return q.texture}function B(w,O,W){let ve=Y(w,W,O.cells),q=w.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),T(q),n.uniform1i(q.u.u_cells??null,2),n.uniform1i(q.u.u_first??null,3),n.uniform1f(q.u.u_reach??null,vr),n.uniform1f(q.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,ve),n.bindVertexArray(q.vao);for(let Fe of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,w.fbos[Fe]),n.clearBufferuiv(n.COLOR,0,Ei),n.clearBufferfv(n.DEPTH,0,yi),O.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,w.ids[Fe===0?1:0]),n.uniform1f(q.u.u_skipFirst??null,Fe),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,O.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),ve}function K(w,O,W){if(!R)return;n.bindFramebuffer(n.FRAMEBUFFER,w.fbo),n.clear(n.COLOR_BUFFER_BIT);let ve=w.field;g(ve,O.field),T(ve),n.uniform1f(ve.u.u_pad??null,7*k+2),n.uniform1f(ve.u.u_blend??null,k),n.uniform1f(ve.u.u_edge??null,R.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(ve.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,O.field.count);let q=w.cells,Fe=q?B(q,O,W):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let ie=w.composite;n.useProgram(ie.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,w.texture),n.uniform1i(ie.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,w.opacity),n.uniform1i(ie.u.u_opacity??null,1),n.uniform1f(ie.u.u_blend??null,k),n.uniform1f(ie.u.u_dpr??null,o),n.uniform1f(ie.u.u_glow??null,O.glow),q&&Fe&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Fe),n.uniform1i(ie.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,q.ids[0]),n.uniform1i(ie.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,q.ids[1]),n.uniform1i(ie.u.u_second??null,4),n.uniform2f(ie.u.u_size??null,t,r),n.uniform1f(ie.u.u_wall??null,R.edgeWidth),n.uniform1f(ie.u.u_reach??null,vr)),n.bindVertexArray(ie.vao),n.drawArrays(n.TRIANGLES,0,3)}function ge(w,O){if(w.field.count>0&&h.membrane&&K(h.membrane,w,O),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),w.lines.count>0){let W=h.line;g(W,w.lines),T(W),n.uniform1f(W.u.u_halfWidth??null,F.lineHalfWidth),n.uniform1f(W.u.u_aa??null,y),n.bindVertexArray(W.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,w.lines.count)}if(w.arrows.count>0){let W=h.arrow;g(W,w.arrows),T(W),n.bindVertexArray(W.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,w.arrows.count)}if(w.nodes.count>0){let W=h.node;g(W,w.nodes),T(W),n.uniform1f(W.u.u_aa??null,y),n.activeTexture(n.TEXTURE0+Xo),n.bindTexture(n.TEXTURE_2D_ARRAY,h.images),n.uniform1i(W.u.u_images??null,Xo),n.bindVertexArray(W.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,w.nodes.count)}}if(F.layers.forEach(ge),F.labels.count>0&&m){let w=h.label;g(w,F.labels),T(w),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,h.atlas),n.uniform1i(w.u.u_atlas??null,0);let O=F.labelColor;n.uniform3f(w.u.u_color??null,O[0],O[1],O[2]);let W=F.labelClip;n.uniform4f(w.u.u_clip??null,W[0],W[1],W[2],mo(W[2])),n.bindVertexArray(w.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,F.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){A||(A=!0,e.removeEventListener("webglcontextlost",S),e.removeEventListener("webglcontextrestored",I),d&&!n.isContextLost()&&Ai(n,d),d=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return P}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,l=.5,f=.5,n=.12,d=.02;function m(v,x){return typeof v=="number"&&isFinite(v)?v:x}function _(){var v=Nu(),x=tr();return x&&v.startsWith(x.replace(/^\\//,""))&&(v=v.slice(x.replace(/^\\//,"").length),v.startsWith("/")&&(v=v.slice(1))),v}function c(v){var x=document.querySelector(\'script[src="\'+v+\'"]\');return x?Promise.resolve():new Promise(function(C,S){var I=document.createElement("script");I.src=v,I.crossOrigin="anonymous",I.onload=C,I.onerror=S,document.head.appendChild(I)})}function D(v,x){v.textContent=x,v.style.display="flex",v.style.alignItems="center",v.style.justifyContent="center",v.style.color="var(--gray)",v.style.fontSize="0.9rem"}c("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){A()}).catch(function(v){console.error("[Graph] Failed to load libraries:",v);for(var x=document.querySelectorAll(".graph-container"),C=0;C<x.length;C++)D(x[C],"Graph could not load. Check your network connection.")});function A(){var v=window.d3;if(!v){console.error("[Graph] Libraries not loaded");return}var x="graph-visited",C="graph-hide-tags",S=!1;try{S=localStorage.getItem(C)==="true"}catch{}function I(E){S=E;try{localStorage.setItem(C,E?"true":"false")}catch{}}function g(){yr(),bt()&&yn()}var T=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function P(E,Q){var N=document.createElement("button");N.type="button",N.className="graph-tags-toggle",N.innerHTML=T,N.setAttribute("aria-pressed",Q?"true":"false"),N.setAttribute("aria-label","Hide tags"),N.title=Q?"Show tags":"Hide tags",N.addEventListener("click",function(){I(!S),g()}),E.appendChild(N)}var F=null;function h(){return F||(F=fetch(Dt("static/graphExternalLinks.json")).then(function(E){return E.ok?E.json():{}}).catch(function(E){return console.warn("[Graph] Could not load external links:",E),{}})),F}var y=null;function R(){return y||(y=fetch(Dt("static/graphLinkImages.json")).then(function(E){return E.ok?E.json():{}}).catch(function(E){return console.warn("[Graph] Could not load link images:",E),{}})),y}var k=null;function Y(){return k||(k=fetch(Dt("static/graphConfig.json")).then(function(E){return E.ok?E.json():{}}).catch(function(E){return console.warn("[Graph] Could not load the graph settings:",E),{}})),k}function B(E){return/^https?:\\/\\//i.test(E)?E:Dt(E)}function K(){return new Set(JSON.parse(localStorage.getItem(x)||"[]"))}function ge(E){var Q=K();Q.add(E),localStorage.setItem(x,JSON.stringify(Array.from(Q)))}function w(E,Q){if(!E)return Q;var N=document.createElement("div");N.style.color=E,N.style.position="absolute",N.style.visibility="hidden",document.body.appendChild(N);var L=getComputedStyle(N).color;return N.remove(),L||Q}function O(E){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(E).catch(function(){}),new Promise(function(Q){setTimeout(Q,1500)})])}async function W(E,Q,N,L){L=L||null;var Le=qe(Q);Le===""&&(Le="index");var He=K();Uu(E);function at(){return N!==void 0&&N!==Fe}if(at())return function(){};var ee=JSON.parse(E.dataset.cfg||"{}");if(L&&(L.baseConfig==="global"||L.baseConfig==="local")){var qo=await Y();if(at())return function(){};var xt=qo[L.baseConfig==="local"?"localGraph":"globalGraph"];xt&&typeof xt=="object"?ee=Object.assign({},xt,ee,{display:Object.assign({},xt.display,ee.display),forces:Object.assign({},xt.forces,ee.forces)}):console.warn("[Graph] No graph settings to start from; using the defaults.")}var Be=ee.display||{},Ko=ee.forces||{},Jo=ee.drag,Qe=ee.hover!==!1,An=ee.tapAction==="select",Qo=m(ee.scale,1),Zo=m(ee.fontSize,.6),ea=!!ee.focusOnHover;function oe(u,s=-1/0,p=1/0){return H(m(Be[u],Fn[u]),s,p)}function Ar(u){return typeof Be[u]=="boolean"?Be[u]:Fn[u]}function Ze(u){return m(Ko[u],Vu[u])}var Et={organic:Ar("organic"),organicStyle:Be.organicStyle==="goo"||Be.organicStyle==="cells"?Be.organicStyle:Fn.organicStyle,cellSize:oe("cellSize",0,60),organicBlend:oe("organicBlend",.05,10),organicGlow:oe("organicGlow",0,1),linkThickness:oe("linkThickness",0),arrows:Ar("arrows"),textFadeThreshold:oe("textFadeThreshold"),focusOnHover:ea},Cr=getComputedStyle(document.documentElement),Rr=Cr.getPropertyValue("--bodyFont").trim()||"sans-serif",Sr=Zo*15,ta=O(Sr+"px "+Rr),na=ee.showExternalLinks!==!1?h():Promise.resolve({}),ra=ee.showLinkImages!==!1?R():Promise.resolve({}),Cn;try{var Tr=await fetchData;Cn=new Map;for(var Lr in Tr)Cn.set(qe(Lr),Tr[Lr])}catch(u){return console.error("[Graph] Error loading data:",u),function(){}}var Br=!L&&!!ee.showTags&&ee.tagToggle!==!1,wr=Br&&S,ua=await na||{},oa=await ra||{};if(at())return function(){};for(var he=Zu({data:Cn,externalLinks:ua,slug:Le,depth:ee.depth,showTags:!!ee.showTags,hideTags:wr,removeTags:ee.removeTags||[],nodeSize:oe("nodeSize",0),linkImages:oa,imageSize:oe("imageSize",.5,5)}),et=new Map,Wt=0;Wt<he.nodes.length;Wt++)et.set(he.nodes[Wt].id,he.nodes[Wt]);var Ae=null;if(L&&Array.isArray(L.initial)&&(Ae=new Set(L.initial.filter(function(u){return et.has(u)}))),L&&L.positions)for(var Mr in L.positions){var Rn=et.get(Mr),yt=L.positions[Mr];Rn&&yt&&isFinite(yt[0])&&isFinite(yt[1])&&(Rn.x=yt[0],Rn.y=yt[1])}function Ce(u){return Ae===null||Ae.has(u)}function kr(){return Ae===null?he:{nodes:he.nodes.filter(function(u){return Ae.has(u.id)}),links:he.links.filter(function(u){return Ae.has(u.source.id)&&Ae.has(u.target.id)}),linkKeys:he.linkKeys}}var we=kr(),ye=we.nodes,tt=Math.max(0,Ze("linkDistance")),Ir={centreStrength:nr(Ze("centreForce")),chargeStrength:$u(Ze("repelForce")),linkStrength:nr(Ze("linkForce")),linkDistance:tt},J=ur(v,we,Ir),Pr=J.force("link");J.stop();function it(u,s){return Ou(w(Cr.getPropertyValue(u).trim(),s))}var aa=it("--secondary","#c792ea"),ia=it("--tertiary","#82aaff"),Xt={gray:it("--gray","#6c6c6c"),lightgray:it("--lightgray","#d4d4d4"),dark:it("--dark","#1a1a1a"),light:it("--light","#f5f5f5")};if(await ta,at())return J.stop(),function(){};var le=E.offsetWidth,se=E.offsetHeight||250,Sn=window.devicePixelRatio||1,te=document.createElement("canvas");te.style.display="block",te.style.touchAction="none",E.appendChild(te);var Re=null;try{Re=Vo(te,le,se,Sn,Et.organic?Et.organicStyle:null)}catch(u){console.error("[Graph] Could not set up WebGL2:",u)}if(!Re)return J.stop(),te.remove(),D(E,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Et.organic=Et.organic&&Re.organicSupported,Br&&P(E,wr);var ae=Be.lens==="focus"||Be.lens==="scroll"?Be.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Me=oe("lensMagnification",1,16),Gr=oe("lensReach",0),Nr=oe("lensPull",0,.9),Ur=Gr>0?1-Nr:1,la=oe("lensTransition",0),Ht=oe("lensSpread",0,200),sa=oe("hoverLinkSlack",0),Or=oe("hoverShift",0,4),Wr=oe("hoverFade",0),ca=Math.max(0,Ze("hoverRestHold")),fa=Math.max(0,Ze("hoverFocusHold")),Xr=Math.max(0,Ze("hoverSettleFade")),Hr=oe("lensLinkPull",0,.9),da=oe("lensLinkPullRadius",0),ma=Math.min(.9,Hr*a),At=oe("lensInset",0,Math.min(le,se)/3),zt={hideScale:oe("lensHideScale",0,1),labelRadius:oe("lensLabelRadius",0)},pa=1-oe("lensSmoothing",0,.95),Tn=lr(Me,i),ha=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),lt=!1,Yt=0,zr=ju(he.nodes.map(function(u){return u.text}),Sr,Rr,Sn,Re.maxTextureSize,Fr(Me*Ft(2)));Re.setLabelAtlas(zr.canvas);for(var jt=[],nt=new Map,Vt=0;Vt<he.nodes.length;Vt++){var ke=he.nodes[Vt],Yr=ke.id===Le||ke.external?aa:He.has(ke.id)||ke.tag?ia:Xt.gray,jr=ke.tag||ke.external,Vr={sim:ke,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:ke.external?ko:Mo,fill:jr?Xt.light:Yr,stroke:Yr,strokeFactor:jr?.25:0,label:zr.rects[Vt],active:!1,highlight:0,labelPin:0,reveal:1};jt.push(Vr),nt.set(ke.id,Vr)}for(var ce=jt.filter(function(u){return Ce(u.sim.id)}),st=jt.filter(function(u){return!!u.sim.image}).slice(0,Re.maxImageLayers),Ln=0,Bn=0;Bn<st.length;Bn++)Ln=Math.max(Ln,st[Bn].sim.radius);var $r=Hu(Ln*Me*Ft(2),Sn,st.length),wn=st.map(function(){return null}),Mn=!1;st.forEach(function(u,s){Yu(B(u.sim.image)).then(function(p){if(!(Vn||!p)){var b=zu(p,$r);b&&(wn[s]=b,Mn=!0)}})});function Da(){Re.setImages($r,wn),st.forEach(function(u,s){wn[s]&&(u.imageLayer=s,u.fill=Xt.light,u.strokeFactor=n)})}for(var kn=0,In=0;In<he.nodes.length;In++)kn=Math.max(kn,he.nodes[In].radius);var qr=he.links.map(function(u){var s=he.linkKeys.has(u.target.id+`\n`+u.source.id);return{source:nt.get(u.source.id),target:nt.get(u.target.id),drawLine:!(s&&u.source.id.localeCompare(u.target.id)<0),active:!1,highlight:0}}),Se=qr.filter(function(u){return Ce(u.source.sim.id)&&Ce(u.target.sim.id)}),G={mode:ae,width:le,height:se,margin:At,cx:le/2,cy:se/2,magnification:ae==="focus"?1:Me,mix:ae==="focus"?{magnification:Me,amount:0}:null},Ct=[le/2,se/2],ze=1,Rt=ae==="focus"?0:1,ct=Rt,St=new Map,rt=we.links.map(function(){return tt}),$t=rt.slice(),Ye=!0,Pn=!0,j={k:1,x:le/2,y:se/2},qt=!0,be=null,de=[0,0],Ie=null;function Kt(){for(var u={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},s=0;s<ye.length;s++){var p=ye[s];p.x<u.minX&&(u.minX=p.x),p.x>u.maxX&&(u.maxX=p.x),p.y<u.minY&&(u.minY=p.y),p.y>u.maxY&&(u.maxY=p.y)}return u}function Jt(){var u=Kt();return isFinite(u.minX)?[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2]:[0,0]}function Kr(u,s){var p=2*(At+Math.min(s,Math.min(le,se)/8)),b=Math.max(le-p,1)/Math.max(u.maxX-u.minX,1),M=Math.max(se-p,1)/Math.max(u.maxY-u.minY,1);return H(Math.min(b,M,1)*Qo,e,t)}var Pe=null;function Gn(){return Pe||(Pe=_a()),Pe}var Jr=!!(L&&L.stableFit);function va(u){var s=Math.max(le/2-At,1),p=Math.max(se/2-At,1);return{minX:Math.min(isFinite(u.minX)?u.minX:0,-s),minY:Math.min(isFinite(u.minY)?u.minY:0,-p),maxX:Math.max(isFinite(u.maxX)?u.maxX:0,s),maxY:Math.max(isFinite(u.maxY)?u.maxY:0,p)}}function _a(){var u=Kt();if(Jr&&(u=va(u)),!isFinite(u.minX))return{k:1,x:le/2,y:se/2};var s=Kr(u,0);s=Kr(u,kn*Ft(s));var p=ae==="scroll"&&be?be:[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2];return{k:s,x:le/2-s*p[0],y:se/2-s*p[1]}}function Fa(u){var s=qt?1:1-Math.pow(1-pa,u/16.666666666666668),p=qt?1:u/la,b=!1,M=.15;if(qt)j=Gn(),b=!0;else if(ae==="scroll"){if(Ie&&!V){var U=be||Jt(),$=Zr([Ie.x,Ie.y]),X=De(U[0],$[0],s),z=De(U[1],$[1],s);Math.hypot($[0]-X,$[1]-z)*j.k*Me<.5&&(X=$[0],z=$[1],Ie.id===void 0&&(Ie=null)),be=[X,z]}var Z=De(j.k,Gn().k,M),fe=be||Jt();b=Qr(Z,le/2-Z*fe[0],se/2-Z*fe[1])}else if(!(pe||me!==null)){var re=Gn(),Te=De(j.k,re.k,M);b=Qr(Te,De(j.x,re.x,M),De(j.y,re.y,M))}if(ae==="focus"){var Bt=ro(G,Ct[0],Ct[1]),hu=pe?1:s,Du=De(G.cx,Bt[0],hu),vu=De(G.cy,Bt[1],hu),ln=De(G.magnification,ze,s);Math.abs(ln-ze)<.001&&(ln=ze);var _u=It(Rt,ct,p);(Math.abs(Du-G.cx)>.01||Math.abs(vu-G.cy)>.01||_u!==Rt||ln!==G.magnification)&&(b=!0),G.cx=Du,G.cy=vu,Rt=_u,G.magnification=ln,G.mix.amount=xe(0,1,Rt)}else if(!V&&(de[0]!==0||de[1]!==0)){eu(de[0]*u,de[1]*u);var Fu=Math.pow(.94,u/16);de[0]*=Fu,de[1]*=Fu,Math.hypot(de[0],de[1])<.01&&(de=[0,0]),b=!0}var Ga=!ha||lt||V?1:0,gu=It(Yt,Ga,p);return gu!==Yt&&(b=!0),Yt=gu,qt=!1,b}function Qr(u,s,p){var b=Math.abs(u-j.k)>j.k*1e-4||Math.abs(s-j.x)>.01||Math.abs(p-j.y)>.01;return j={k:u,x:s,y:p},b}function Zr(u){var s=Kt();return isFinite(s.minX)?[H(u[0],s.minX,s.maxX),H(u[1],s.minY,s.maxY)]:u}function eu(u,s){be||(be=Jt());var p=1/(j.k*Me),b=[be[0]-u*p,be[1]-s*p];be=Zr(b),be[0]!==b[0]&&(de[0]=0),be[1]!==b[1]&&(de[1]=0)}function Tt(u,s){var p=gn(G,u,s);return[(p[0]-j.x)/j.k,(p[1]-j.y)/j.k]}var me=null,Qt=[],ne=!0,V=null,pe=null,tu=!1,je=null,Zt=new Set,_e=null,Ge=null,Ne=null,en=0,nu=!1,Nn=0;Re.onRestored=function(){ne=!0};function ut(){return me!==null&&nt.get(me)||null}function Lt(u){J.alpha()<u&&J.alpha(u)}function tn(){var u=ut(),s=pe||(u?u.sim:null);je&&je!==s&&(je.fx=null,je.fy=null),s&&s!==je&&(s.fx=s.x,s.fy=s.y),je=s,J.isolate(Zt,!pe),J.focusCentre(Ne),J.alphaTarget(pe?.3:u?.18:0),Nn=performance.now()}function Ue(u){if(u!==me){me=u,Zt=gr(ce,Se,u);var s=ut();Ne=s&&isFinite(s.sim.x)&&isFinite(s.sim.y)?[s.sim.x,s.sim.y]:null,ae==="scroll"&&u!==null&&!be&&(be=Jt()),_e=fu(ut()),Hn(),tn(),Lt(.2),Ye=!0,ae==="focus"&&(te.style.cursor=Un(ut())),ne=!0,L&&typeof L.onHover=="function"&&Qt.push(u)}}function ga(u,s){var p=le/2,b=se/2,M=sr(s[0]-u[0],(u[0]+s[0])/2-p,p),U=sr(s[1]-u[1],(u[1]+s[1])/2-b,b);if(!(M===0&&U===0)){var $=Tt(u[0],u[1]),X=Tt(u[0]+M,u[1]+U),z=($[0]-X[0])*Or,Z=($[1]-X[1])*Or;if(!(!isFinite(z)||!isFinite(Z)||z===0&&Z===0)){for(var fe=0;fe<ce.length;fe++)if(ce[fe].active){var re=ce[fe].sim;re.x+=z,re.y+=Z,re.fx!=null&&(re.fx+=z),re.fy!=null&&(re.fy+=Z)}Pe=null,Ne&&(Ne=[Ne[0]+z,Ne[1]+Z],J.focusCentre(Ne)),Ye=!0,ne=!0}}}function ru(u){return!(L&&typeof L.canOpen=="function"&&!L.canOpen(u))}function Un(u){return u&&ru(u.sim.id)?"pointer":""}function uu(u){ru(u.id)&&(u.external?window.open(u.id,"_blank","noopener,noreferrer"):window.location.href=Dt(u.id))}function On(u){var s=te.getBoundingClientRect();return[u.clientX-s.left,u.clientY-s.top]}function nn(u){return xr(ce,u[0],u[1],ut())}function Wn(u){var s=Uo(ce,Se,u[0],u[1],ut(),sa);return s?s.sim.id:null}function ba(){return Wn([G.cx,G.cy])}function ou(u){if(!(V||u.pointerType==="mouse"&&u.button!==0)){var s=On(u);Ge=s,u.pointerType!=="touch"&&(lt=!0);var p=nn(s);if(V={id:u.pointerId,start:s,last:s,lastTime:u.timeStamp,startTime:u.timeStamp,moved:!1,stopsFling:ae==="scroll"&&Math.hypot(de[0],de[1])>d},de=[0,0],te.setPointerCapture)try{te.setPointerCapture(u.pointerId)}catch{}ae==="focus"?(Ct=s,ct=1,ze=Ur,p&&Jo&&u.pointerType==="mouse"&&(pe=p.sim,tn(),Lt(.3)),Ue(p?p.sim.id:null)):(Ie=null,An||(tu=!0),ne=!0)}}function au(u){var s=On(u),p=Ge;if(Ge=s,!V||u.pointerId!==V.id){if(u.pointerType==="touch")return;if(lt||(ne=!0),lt=!0,!Qe||ae==="scroll"){te.style.cursor=Un(nn(s));return}var b=me;Ue(Wn(s)),p&&me!==null&&me===b&&ga(p,s);return}var M=s[0]-V.last[0],U=s[1]-V.last[1],$=Math.max(u.timeStamp-V.lastTime,1);V.last=s,V.lastTime=u.timeStamp,Math.hypot(s[0]-V.start[0],s[1]-V.start[1])>6&&(V.moved=!0),ae==="focus"?Ct=s:V.moved&&(eu(M,U),de=[.7*de[0]+.3*M/$,.7*de[1]+.3*U/$]),ne=!0}function rn(u){if(!(!V||u.pointerId!==V.id)){var s=On(u),p=!V.moved&&!V.stopsFling&&u.timeStamp-V.startTime<500;if(u.timeStamp-V.lastTime>80&&(de=[0,0]),pe&&(pe=null,tn()),V=null,ae==="focus"&&u.pointerType!=="mouse"&&(ct=0,ze=1),u.type==="pointerup"&&p){var b=nn(s);if(ae==="scroll"&&An){if(b&&b.sim.id===me)uu(b.sim);else if(b)Ue(b.sim.id),Ie=b.sim;else{Ue(null);var M=Tt(s[0],s[1]);isFinite(M[0])&&isFinite(M[1])&&(Ie={x:M[0],y:M[1]})}Ie&&(de=[0,0])}else b&&uu(b.sim)}if(ae==="scroll"?!Qe&&!An&&Ue(null):(u.pointerType==="touch"||!Qe)&&Ue(null),(!Qe||ae==="scroll")&&u.pointerType!=="touch"){var U=Un(nn(s));U&&(te.style.cursor=U)}ne=!0}}function iu(u){V||u.pointerType==="touch"||(Ge=null,lt=!1,ne=!0,ae==="scroll"?te.style.cursor="":Ue(null))}function lu(u){if(!(ae!=="focus"||u.pointerType==="touch")&&!(V&&u.pointerId===V.id)){var s=te.getBoundingClientRect(),p=bn(u.clientX,u.clientY,s.left,s.top,s.left+s.width,s.top+s.height),b=p>0?1-Nr*co(p,Gr):Ur,M=p>0?0:1;b===ze&&b===1&&M===ct||(Ct=[u.clientX-s.left,u.clientY-s.top],ze=b,ct=M,ne=!0)}}function su(){V||(lt=!1,ct=0,ze=1,ne=!0)}te.addEventListener("pointerdown",ou),te.addEventListener("pointermove",au),te.addEventListener("pointerup",rn),te.addEventListener("pointercancel",rn),te.addEventListener("pointerleave",iu),window.addEventListener("pointermove",lu,{passive:!0}),document.documentElement.addEventListener("mouseleave",su);var cu=_r(),Xn={x:G.cx,y:G.cy,radius:zt.labelRadius},ft={nodes:ce,links:Se,hoveredId:null,options:Et,palette:Xt,bounds:{width:le,height:se,padding:4},labelClip:Xn,labelOpacity:0,hoverAmount:0};function xa(){if(me===null||!(j.k>0)){J.focusBounds(null);return}var u=lo(G,_e?Math.max(Tn,_e.keep):Tn);J.focusBounds([(u[0]-j.x)/j.k,(u[1]-j.y)/j.k,(u[2]-j.x)/j.k,(u[3]-j.y)/j.k])}function Ea(u){var s=le<=se?kt(G,G.cx+u,G.cy):kt(G,G.cx,G.cy+u);return Math.hypot(s.x-G.cx,s.y-G.cy)}function ya(u){var s=le<=se?gn(G,G.cx+u,G.cy):gn(G,G.cx,G.cy+u);return Math.hypot(s[0]-G.cx,s[1]-G.cy)}function fu(u){if(ae!=="scroll"||!Qe||!(Ht>0)||!u)return null;var s=[];Zt.forEach(function(X){var z=nt.get(X);z&&X!==u.sim.id&&s.push(z.sim)});var p=u.sim.radius*Me*Ft(j.k)+.75*Ht,b=zt.hideScale>0?lr(Me,zt.hideScale):.9,M=Math.max(Ea(.95*Math.max(Tn,b)*du()),p+Ht),U=to(s.length,Ht,p,M);if(U.length===0)return null;var $=U.map(ya);return{hub:u.sim,slots:no(u.sim,s,U.length),radii:$,world:U.map(function(){return 0}),keep:Math.min(1,1.05*$[0]/du())}}function du(){return Math.max(Math.min(le,se)/2-Math.min(At,le/2,se/2),1)}function Hn(){if(!_e||!(j.k>0)){J.focusRing(null,null,[]);return}for(var u=0;u<_e.radii.length;u++)_e.world[u]=_e.radii[u]/j.k;J.focusRing(_e.hub,_e.slots,_e.world)}function Aa(){if(Ye){Ye=!1;var u=me!==null?ma:Hr*(G.mix?G.mix.amount:1),s=!!_e&&j.k>0;if(!(u===0&&Pn&&!s)){St.clear(),me!==null?St.set(me,1):u>0&&Po(ce,G.cx,G.cy,da,St);for(var p=0,b=0;b<we.links.length;b++){var M=we.links[b],U=null;s&&(M.source===_e.hub?U=_e.slots.get(M.target.id):M.target===_e.hub&&(U=_e.slots.get(M.source.id)));var $=U?_e.world[U.ring]:eo(tt,u,St.get(M.source.id)||0,St.get(M.target.id)||0);$t[b]=$,p=Math.max(p,Math.abs($-rt[b]))}if(p>r*Math.max(tt,1)){var X=rt;rt=$t,$t=X,Pn=u===0&&!s,Pr.distance(function(z,Z){return rt[Z]}),Lt(o)}}}}var Ca=L?Math.max(0,m(L.revealFade,600)):0,zn=!1,un=[],on=null,Yn=0,dt=null,jn=!1;function Ra(u,s){return typeof u=="string"?u:typeof u=="function"?u(s):u&&typeof u=="object"?u[s]:null}function mt(u){return!!u&&isFinite(u.x)&&isFinite(u.y)}function Sa(){for(var u=0,s=0,p=0,b=0;b<ye.length;b++)mt(ye[b])&&(u+=ye[b].x,s+=ye[b].y,p++);return p>0?[u/p,s/p]:null}function Ta(u,s,p){if(u.vx=0,u.vy=0,!mt(u)){var b=s!=null&&Ce(s)?et.get(s):null;if(!mt(b)){b=null;for(var M=0;M<he.links.length&&!b;M++){var U=he.links[M],$=U.source===u?U.target:U.target===u?U.source:null;$&&Ce($.id)&&mt($)&&(b=$)}}var X=Sa(),z,Z,fe,re;if(b)Z=b.x,fe=b.y,z=X?Math.atan2(fe-X[1],Z-X[0]):Math.random()*2*Math.PI,(!X||Math.hypot(Z-X[0],fe-X[1])<1)&&(z=Math.random()*2*Math.PI),z+=(Math.random()-.5)*(Math.PI/1.5),re=b.radius+u.radius+4;else{var Te=Kt();Z=X?X[0]:0,fe=X?X[1]:0,z=Math.random()*2*Math.PI,re=isFinite(Te.minX)?Math.hypot(Te.maxX-Te.minX,Te.maxY-Te.minY)/2+Math.max(tt,30):Math.random()*10}if(u.x=Z+Math.cos(z)*re,u.y=fe+Math.sin(z)*re,p&&b){var Bt=Math.max(.6*tt,3*(b.radius+u.radius))/1.5;u.vx=Math.cos(z)*Bt,u.vy=Math.sin(z)*Bt}}}function La(){var u=J.alpha();J.stop(),we=kr(),ye=we.nodes,ce=jt.filter(function(s){return Ce(s.sim.id)}),Se=qr.filter(function(s){return Ce(s.source.sim.id)&&Ce(s.target.sim.id)}),ft.nodes=ce,ft.links=Se,J=ur(v,we,Ir),J.stop(),J.alpha(Math.max(u,.3)),Pr=J.force("link"),rt=we.links.map(function(){return tt}),$t=rt.slice(),Pn=!0,Zt=gr(ce,Se,me),_e=fu(ut()),Hn(),tn(),Pe=null,Ye=!0,ne=!0}function Ba(){if(un.length!==0){var u=un;if(un=[],Ae!==null){for(var s=0,p=0;p<u.length;p++)for(var b=u[p].ids,M=0;M<b.length;M++){var U=b[M],$=et.get(U);if(!(!$||Ae.has(U))){var X=!!u[p].pop;Ta($,Ra(u[p].from,U),X),Ae.add(U);var z=nt.get(U);z.revealMs=Math.max(0,m(u[p].fade,Ca)),z.revealPop=X,z.reveal=z.revealMs>0?0:1,z.highlight=0,z.reveal<1&&(zn=!0),s++}}s!==0&&La()}}}function wa(u){var s=1.70158,p=u-1;return Math.max(0,1+(s+1)*p*p*p+s*p*p)}function Ma(u){if(!zn)return!1;for(var s=!1,p=0;p<ce.length;p++){var b=ce[p];b.reveal>=1||(b.reveal=b.revealMs>0?Math.min(1,b.reveal+u/b.revealMs):1,b.reveal<1&&(s=!0))}return zn=s,!0}var Ve=null;function mu(){Ve&&Ve!==je&&Ve!==pe&&(Ve.fx=null,Ve.fy=null),Ve=null}function ka(u){jn=!1;var s=on!==null&&Ce(on)?et.get(on):null;if(!s||!mt(s)||!Ge||V||!(Yn>0)||s===je||s===pe){mu();return}Ve!==s&&mu(),Ve=s;var p=Ge[0],b=Ge[1];dt&&(p=le/2+dt[0]*Math.tanh((p-le/2)/dt[0]),b=se/2+dt[1]*Math.tanh((b-se/2)/dt[1]));var M=Tt(p,b),U=M[0]-s.x,$=M[1]-s.y,X=Math.hypot(U,$);if(s.fx=s.x,s.fy=s.y,!(!isFinite(X)||X<.5)){var z=X*(1-Math.pow(.96,u/(1e3/60))),Z=Yn*u/1e3/Math.max(j.k,1e-9),fe=Math.min(X,z,Z);s.x+=U/X*fe,s.y+=$/X*fe,s.fx=s.x,s.fy=s.y,jn=!0,Pe=null,Ye=!0,ne=!0;for(var re=0;re<Se.length;re++)if(Se[re].source.sim===s||Se[re].target.sim===s){Lt(.05);break}}}function Ia(){if(Qt.length!==0){var u=Qt;Qt=[];for(var s=0;s<u.length;s++)try{L.onHover(u[s])}catch(p){console.error("[Graph] Director error:",p)}}}var Pa={nodes:function(){return he.nodes.map(function(u){return{id:u.id,text:u.text,tag:u.tag,external:u.external}})},links:function(){return he.links.map(function(u){return[u.source.id,u.target.id]})},isRevealed:function(u){return et.has(u)&&Ce(u)},reveal:function(u,s,p){un.push({ids:[].concat(u||[]),from:s,fade:p&&p.fade,pop:!!(p&&p.pop)}),ne=!0},follow:function(u,s,p){on=u??null,Yn=m(s,120);var b=Array.isArray(p)?p[0]:p,M=Array.isArray(p)?p[1]:p;dt=b>0&&M>0?[b/2,M/2]:null,ne=!0},setStableFit:function(u){Jr=!!u,Pe=null,ne=!0},pinLabel:function(u,s){var p=nt.get(u);p&&(p.labelPin=s===!1?0:typeof s=="number"?H(s,0,1):1,ne=!0)},positions:function(){for(var u={},s=0;s<ye.length;s++)mt(ye[s])&&(u[ye[s].id]=[ye[s].x,ye[s].y]);return u},hovered:function(){return me}},Vn=!1,an=performance.now();function pu(u){if(!Vn){var s=H((u||performance.now())-an,0,50);if(an=u||performance.now(),L&&(Ia(),Ba(),Ma(s)&&(ne=!0),ka(s)),Fa(s)&&(ne=!0,Ye=!0),pe&&V){var p=Tt(V.last[0],V.last[1]),b=Math.hypot(p[0]-pe.x,p[1]-pe.y);b>f/Math.max(j.k,1e-9)&&(Nn=an,Lt(.3)),pe.fx=pe.x=p[0],pe.fy=pe.y=p[1],Pe=null,Ne=[p[0],p[1]],J.focusCentre(Ne),ne=!0}var M=!1;if(xa(),Hn(),me!==null||pe){var U=an-Nn,$=rr(U,fa,Xr),X=pe?$:rr(U,ca,Xr);J.settle($,X);var z=l/Math.max(j.k,1e-9);M=$===0&&X===0&&!J.focusOutOfBounds(z)&&!J.focusOffRing(z)}else J.settle(1,1);if(!M&&J.alpha()>=J.alphaMin()&&(J.tick(),Pe=null,ne=!0,Ye=!0),Mn&&(Mn=!1,Da(),ne=!0),ne||nu){ne=!1,Io(ce,j,G,zt);for(var Z=0;Z<ce.length;Z++){var fe=ce[Z].reveal;fe>=1||(ce[Z].screen.visibility*=xe(0,1,fe),ce[Z].revealPop&&(ce[Z].screen.scale*=wa(fe)))}ae==="scroll"?tu&&(Qe||V)&&Ue(ba()):(me!==null||jn&&Qe)&&Ge&&!V&&Ue(Wn(Ge));var re=Wr>0?s/Wr:1,Te=me!==null?1:0;en=It(en,Te,re),nu=Go(ce,Se,re)||en!==Te,ft.hoveredId=me,ft.hoverAmount=xe(0,1,en),Xn.x=G.cx,Xn.y=G.cy,ft.labelOpacity=xe(0,1,Yt),Oo(ft,cu),Re.render(cu)}Aa(),requestAnimationFrame(pu)}}if(L&&typeof L.attach=="function")try{L.attach(Pa)}catch(u){console.error("[Graph] Director error:",u)}return pu(),function(){Vn=!0,J.stop(),te.removeEventListener("pointerdown",ou),te.removeEventListener("pointermove",au),te.removeEventListener("pointerup",rn),te.removeEventListener("pointercancel",rn),te.removeEventListener("pointerleave",iu),window.removeEventListener("pointermove",lu),document.documentElement.removeEventListener("mouseleave",su),Re.destroy()}}var ve=[],q=[],Fe=0,ie=0;function Pt(){for(var E=0;E<ve.length;E++)ve[E]();ve=[]}function xn(){ie++;for(var E=0;E<q.length;E++)q[E]();q=[]}var Xe=[],gt=[],Gt=null,Nt=null,Ut=null;function $o(E,Q){for(var N=E.composedPath?E.composedPath():[E.target],L=0;L<N.length;L++)if(N[L].matches&&N[L].matches(Q))return!0;return!1}function En(){xn();for(var E=0;E<Xe.length;E++){Xe[E].classList.remove("active");var Q=Xe[E].closest(".sidebar");Q&&(Q.style.zIndex="")}}function bt(){for(var E=0;E<Xe.length;E++)if(Xe[E].classList.contains("active"))return!0;return!1}function yn(){xn();for(var E=ie,Q=_(),N=0;N<Xe.length;N++){var L=Xe[N];L.classList.add("active");var Le=L.closest(".sidebar");Le&&(Le.style.zIndex="1");var He=L.querySelector(".global-graph-container");He&&(function(at){W(at,Q,void 0).then(function(ee){E!==ie?ee():q.push(ee)}).catch(function(ee){console.error("[Graph] Global render error:",ee)})})(He)}}function Er(){bt()?En():yn()}function yr(){Pt();var E=++Fe,Q=_();ge(Q);for(var N=document.querySelectorAll(".graph-container"),L=0;L<N.length;L++)(function(Le){W(Le,Q,E).then(function(He){E===Fe&&ve.push(He)}).catch(function(He){console.error("[Graph] Local render error:",He)})})(N[L])}function Ot(E){var Q=E.detail?E.detail.url:_();if(ge(qe(Q)),yr(),Xe=Array.from(document.querySelectorAll(".global-graph-outer")),Ut)for(var N=0;N<gt.length;N++)gt[N].removeEventListener("click",Ut);gt=Array.from(document.querySelectorAll(".global-graph-icon")),Ut=function(){Er()};for(var N=0;N<gt.length;N++)gt[N].addEventListener("click",Ut);Gt&&document.removeEventListener("click",Gt),Gt=function(L){bt()&&!$o(L,".global-graph-container, .global-graph-icon")&&En()},document.addEventListener("click",Gt),Nt&&document.removeEventListener("keydown",Nt),Nt=function(L){if(L.key==="Escape"){bt()&&En();return}L.key==="g"&&(L.ctrlKey||L.metaKey)&&!L.shiftKey&&(L.preventDefault(),Er())},document.addEventListener("keydown",Nt),bt()&&yn()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){Ot({detail:{url:_()}})}):Ot({detail:{url:_()}}),document.addEventListener("prenav",function(){Pt(),xn()}),document.addEventListener("nav",Ot),document.addEventListener("render",Ot),document.addEventListener("themechange",g),window.quartzGraph={version:1,render:function(E,Q,N){return W(E,Q,void 0,N||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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
    tapAction: "open",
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
    tapAction: "select",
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
var externalLinksSlug = "static/graphExternalLinks";
var graphConfigSlug = "static/graphConfig";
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
    const written = [await write(ctx, graphConfigSlug, resolveGraphOptions(opts))];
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