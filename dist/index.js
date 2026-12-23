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
var graph_inline_default = 'var $i=Object.defineProperty;var qi=(e,t,r)=>t in e?$i(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var pn=(e,t,r)=>qi(e,typeof t!="symbol"?t+"":t,r);var Va=Object.hasOwnProperty;var wu,le,Bu,Ki,et,Ru,Mu,ku,er,vn,Xt,Iu,ur,nr,rr,Qi,Pu={},Fn=[],Ji=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,bn=Array.isArray;function ze(e,t){for(var r in t)e[r]=t[r];return e}function or(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function tr(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Bu,__i:-1,__u:0};return a==null&&le.vnode!=null&&le.vnode(i),i}function Rt(e){return e.children}function _n(e,t){this.props=e,this.context=t}function Ct(e,t){if(t==null)return e.__?Ct(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Ct(e):null}function Zi(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=ze({},t);i.__v=t.__v+1,le.vnode&&le.vnode(i),Ou(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??Ct(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,na(o,i,a),t.__e=t.__=null,i.__e!=r&&Nu(i)}}function Nu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Nu(e)}function Su(e){(!e.__d&&(e.__d=!0)&&et.push(e)&&!gn.__r++||Ru!=le.debounceRendering)&&((Ru=le.debounceRendering)||Mu)(gn)}function gn(){try{for(var e,t=1;et.length;)et.length>t&&et.sort(ku),e=et.shift(),t=et.length,Zi(e)}finally{et.length=gn.__r=0}}function Gu(e,t,r,o,a,i,l,c,n,d,m){var _,f,v,F,D,b,R,S=o&&o.__k||Fn,U=t.length;for(n=ea(r,t,S,n,U),_=0;_<U;_++)(v=r.__k[_])!=null&&(f=v.__i!=-1&&S[v.__i]||Pu,v.__i=_,b=Ou(e,v,f,a,i,l,c,n,d,m),F=v.__e,v.ref&&f.ref!=v.ref&&(f.ref&&ir(f.ref,null,v),m.push(v.ref,v.__c||F,v)),D==null&&F!=null&&(D=F),(R=!!(4&v.__u))||f.__k===v.__k?(n=Uu(v,n,e,R),R&&f.__e&&(f.__e=null)):typeof v.type=="function"&&b!==void 0?n=b:F&&(n=F.nextSibling),v.__u&=-7);return r.__e=D,n}function ea(e,t,r,o,a){var i,l,c,n,d,m=r.length,_=m,f=0;for(e.__k=new Array(a),i=0;i<a;i++)(l=t[i])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[i]=tr(null,l,null,null,null):bn(l)?l=e.__k[i]=tr(Rt,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[i]=tr(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[i]=l,n=i+f,l.__=e,l.__b=e.__b+1,c=null,(d=l.__i=ta(l,r,n,_))!=-1&&(_--,(c=r[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(a>m?f--:a<m&&f++),typeof l.type!="function"&&(l.__u|=4)):d!=n&&(d==n-1?f--:d==n+1?f++:(d>n?f--:f++,l.__u|=4))):e.__k[i]=null;if(_)for(i=0;i<m;i++)(c=r[i])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=Ct(c)),Hu(c,c));return o}function Uu(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=Uu(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Ct(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function ta(e,t,r,o){var a,i,l,c=e.key,n=e.type,d=t[r],m=d!=null&&(2&d.__u)==0;if(d===null&&c==null||m&&c==d.key&&n==d.type)return r;if(o>(m?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((d=t[l=a>=0?a--:i++])!=null&&(2&d.__u)==0&&c==d.key&&n==d.type)return l}return-1}function Tu(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Ji.test(t)?r:r+"px"}function Dn(e,t,r,o,a){var i,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Tu(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Tu(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Iu,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[Xt]=o[Xt]:(r[Xt]=ur,e.addEventListener(t,i?rr:nr,i)):e.removeEventListener(t,i?rr:nr,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Lu(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[vn]==null)t[vn]=ur++;else if(t[vn]<r[Xt])return;return r(le.event?le.event(t):t)}}}function Ou(e,t,r,o,a,i,l,c,n,d){var m,_,f,v,F,D,b,R,S,U,I,g,k,A,h,x,C=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),i=[c=t.__e=r.__e]),(m=le.__b)&&m(t);e:if(typeof C=="function"){_=l.length;try{if(S=t.props,U=C.prototype&&C.prototype.render,I=(m=C.contextType)&&o[m.__c],g=m?I?I.props.value:m.__:o,r.__c?R=(f=t.__c=r.__c).__=f.__E:(U?t.__c=f=new C(S,g):(t.__c=f=new _n(S,g),f.constructor=C,f.render=ua),I&&I.sub(f),f.state||(f.state={}),f.__n=o,v=f.__d=!0,f.__h=[],f._sb=[]),U&&f.__s==null&&(f.__s=f.state),U&&C.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=ze({},f.__s)),ze(f.__s,C.getDerivedStateFromProps(S,f.__s))),F=f.props,D=f.state,f.__v=t,v)U&&C.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),U&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(U&&C.getDerivedStateFromProps==null&&S!==F&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(S,g),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(S,f.__s,g)===!1){t.__v!=r.__v&&(f.props=S,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(P){P&&(P.__=t)}),Fn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&l.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(S,f.__s,g),U&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(F,D,b)})}if(f.context=g,f.props=S,f.__P=e,f.__e=!1,k=le.__r,A=0,U)f.state=f.__s,f.__d=!1,k&&k(t),m=f.render(f.props,f.state,f.context),Fn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,k&&k(t),m=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++A<25);f.state=f.__s,f.getChildContext!=null&&(o=ze(ze({},o),f.getChildContext())),U&&!v&&f.getSnapshotBeforeUpdate!=null&&(b=f.getSnapshotBeforeUpdate(F,D)),h=m!=null&&m.type===Rt&&m.key==null?Xu(m.props.children):m,c=Gu(e,bn(h)?h:[h],t,r,o,a,i,l,c,n,d),f.base=t.__e,t.__u&=-161,f.__h.length&&l.push(f),R&&(f.__E=f.__=null)}catch(P){if(l.length=_,t.__v=null,n||i!=null){if(P.then){for(t.__u|=n?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),t.__e=c}else if(i!=null)for(x=i.length;x--;)or(i[x])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),P.then||Wu(t),le.__e(P,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=ra(r.__e,t,r,o,a,i,l,n,d);return(m=le.diffed)&&m(t),128&t.__u?void 0:c}function Wu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Wu))}function na(e,t,r){for(var o=0;o<r.length;o++)ir(r[o],r[++o],r[++o]);le.__c&&le.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){le.__e(i,a.__v)}})}function Xu(e){return typeof e!="object"||e==null||e.__b>0?e:bn(e)?e.map(Xu):e.constructor!==void 0?null:ze({},e)}function ra(e,t,r,o,a,i,l,c,n){var d,m,_,f,v,F,D,b=r.props||Pu,R=t.props,S=t.type;if(S=="svg"?a="http://www.w3.org/2000/svg":S=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((v=i[d])&&"setAttribute"in v==!!S&&(S?v.localName==S:v.nodeType==3)){e=v,i[d]=null;break}}if(e==null){if(S==null)return document.createTextNode(R);e=document.createElementNS(a,S,R.is&&R),c&&(le.__m&&le.__m(t,i),c=!1),i=null}if(S==null)b===R||c&&e.data==R||(e.data=R);else{if(i=S=="textarea"&&R.defaultValue!=null?null:i&&wu.call(e.childNodes),!c&&i!=null)for(b={},d=0;d<e.attributes.length;d++)b[(v=e.attributes[d]).name]=v.value;for(d in b)v=b[d],d=="dangerouslySetInnerHTML"?_=v:d=="children"||d in R||d=="value"&&"defaultValue"in R||d=="checked"&&"defaultChecked"in R||Dn(e,d,null,v,a);for(d in R)v=R[d],d=="children"?f=v:d=="dangerouslySetInnerHTML"?m=v:d=="value"?F=v:d=="checked"?D=v:c&&typeof v!="function"||b[d]===v||Dn(e,d,v,b[d],a);if(m)c||_&&(m.__html==_.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[];else if(_&&(e.innerHTML=""),Gu(t.type=="template"?e.content:e,bn(f)?f:[f],t,r,o,S=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,l,i?i[0]:r.__k&&Ct(r,0),c,n),i!=null)for(d=i.length;d--;)or(i[d]);c&&S!="textarea"||(d="value",S=="progress"&&F==null?e.removeAttribute("value"):F!=null&&(F!==e[d]||S=="progress"&&!F||S=="option"&&F!=b[d])&&Dn(e,d,F,b[d],a),d="checked",D!=null&&D!=e[d]&&Dn(e,d,D,b[d],a))}return e}function ir(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){le.__e(a,r)}}function Hu(e,t,r){var o,a;if(le.unmount&&le.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||ir(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){le.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Hu(o[a],t,r||typeof e.type!="function");r||or(e.__e),e.__c=e.__=e.__e=void 0}function ua(e,t,r){return this.constructor(e,r)}wu=Fn.slice,le={__e:function(e,t,r,o){for(var a,i,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(c){e=c}throw e}},Bu=0,Ki=function(e){return e!=null&&e.constructor===void 0},_n.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ze({},this.state),typeof e=="function"&&(e=e(ze({},r),this.props)),e&&ze(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Su(this))},_n.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Su(this))},_n.prototype.render=Rt,et=[],Mu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ku=function(e,t){return e.__v.__b-t.__v.__b},gn.__r=0,er=Math.random().toString(8),vn="__d"+er,Xt="__a"+er,Iu=/(PointerCapture)$|Capture$/i,ur=0,nr=Lu(!1),rr=Lu(!0),Qi=0;function tt(e){let t=la(aa(e,"index"),!0);return t.length===0?"/":t}function zu(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function ar(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function St(e,t){let r=t??ar(),o=e.startsWith("/")?e:"/"+e;return r+o}function ia(e,t){return e===t||e.endsWith("/"+t)}function aa(e,t){return ia(e,t)&&(e=e.slice(0,-t.length)),e}function la(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function ju(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Yu(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function xn(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function mt(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function j(e,t,r){return Math.min(r,Math.max(t,e))}function Fe(e,t,r){return e+(t-e)*r}function ye(e,t,r){let o=j((r-e)/(t-e),0,1);return o*o*(3-2*o)}function sa(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Zu=8;function ca(e,t,r,o=Zu){let a=t,i=r,l=-1,c=-1;for(let n=0;n<r;n++){let d=n*t*4;for(let m=0;m<t;m++)e[d+m*4+3]<=o||(m<a&&(a=m),m>l&&(l=m),n<i&&(i=n),c=n)}return l<0?null:{x:a,y:i,width:l-a+1,height:c-i+1}}var fa=4096*4096;function eo(e,t,r=1){let o=j(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>fa;)a/=2;return a}function da(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Vu(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var ma={disc:.9,diamond:1},ha=.98;function pa(e,t,r,o,a=Zu){let i=ca(e,t,r,a);if(!i)return null;let l=i.x+i.width/2,c=i.y+i.height/2,n=0,d=0;for(let m=i.y;m<i.y+i.height;m++){let _=m*t*4,f=Math.abs(m+.5-c)+.5;for(let v=i.x;v<i.x+i.width;v++){if(e[_+v*4+3]<=a)continue;d++;let F=Math.abs(v+.5-l)+.5,D=o==="diamond"?F+f:Math.hypot(F,f);D>n&&(n=D)}}return{bounds:i,cover:d/(i.width*i.height),reach:n}}function Da(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*ma[e.shape]}var En=128;function to(e,t,r={shape:"disc",ring:0}){let o=da(e),a=o?o[0]/o[1]:1,i=a>=1?En:Math.max(1,Math.round(En*a)),l=a>=1?Math.max(1,Math.round(En/a)):En,c={x:0,y:0,width:i,height:l},n=Vu(i,l,{willReadFrequently:!0}),d=Vu(t,t);if(!n||!d)return null;try{n[1].drawImage(e,0,0,i,l)}catch{return null}let m=null;try{m=pa(n[1].getImageData(0,0,i,l).data,i,l,r.shape)}catch{}let _,f,v;if(m&&m.cover<ha&&m.reach>0)_=t/2*Da(r)/m.reach,f=m.bounds.x+m.bounds.width/2,v=m.bounds.y+m.bounds.height/2;else{let F=sa(m?m.bounds:c);_=t/F.width,f=F.x+F.width/2,v=F.y+F.height/2}try{d[1].drawImage(e,t/2-f*_,t/2-v*_,i*_,l*_)}catch{return null}return d[0]}var va={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function $u(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=va[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var qu=512;function Ku(e){return String(Math.round(e*1e3)/1e3)}function _a(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,i=e.slice(o,a),l=new Map;for(let f of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))l.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=$u(l.get("width")),n=$u(l.get("height"));if(c!==null&&n!==null)return e;let d=(l.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),m=d.length===4&&d.every(Number.isFinite)&&d[2]>0&&d[3]>0?d[2]/d[3]:null;m!==null?c!==null?n=c/m:n!==null?c=n*m:(c=m>=1?qu:qu*m,n=c/m):(c=c??300,n=n??150);let _=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Ku(c)}" height="${Ku(n)}"`);return e.slice(0,o)+_+e.slice(a)}function Fa(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function ga(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Fa(e,r.type)){let o=_a(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function Qu(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var Ju=new Map;function no(e){let t=Ju.get(e);return t||(t=ga(e).then(r=>Qu(r,!1),()=>Qu(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),Ju.set(e,t)),t}function ba(e,t,r){let o=e.map((m,_)=>_).sort((m,_)=>(t[_]??0)-(t[m]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),l=0,c=0,n=0,d=0;for(let m of o){let _=e[m]??0,f=t[m]??0;l>0&&l+_>r&&(c+=n,l=0,n=0),a[m]=l,i[m]=c,l+=_,n=Math.max(n,f),d=Math.max(d,l)}return{x:a,y:i,width:d,height:c+n}}var yn=4;function ro(e,t,r,o,a,i=2){let l=document.createElement("canvas"),c=l.getContext("2d");if(!c)throw new Error("2D canvas unavailable for graph labels");let n=Math.min(4,Math.max(1,i)*Math.max(o,1));for(;;){let d=t*n;c.font=`${d}px ${r}`;let m=c.measureText("Mg"),_=m.fontBoundingBoxAscent||d*.8,f=m.fontBoundingBoxDescent||d*.25,v=Math.ceil(_+f),F=e.map(R=>Math.ceil(c.measureText(R).width)),D=ba(F.map(R=>R+2*yn),F.map(()=>v+2*yn),a);if((D.width>a||D.height>a)&&n>.25){n*=.75;continue}l.width=j(D.width,1,a),l.height=j(D.height,1,a),c.font=`${d}px ${r}`,c.fillStyle="#fff",c.textBaseline="alphabetic";let b=e.map((R,S)=>{let U=(D.x[S]??0)+yn,I=(D.y[S]??0)+yn,g=F[S]??0;return c.fillText(R,U,I+_),{u0:U/l.width,v0:I/l.height,u1:(U+g)/l.width,v1:(I+v)/l.height,w:g/n,h:v/n}});return{canvas:l,rects:b}}}var An={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:44,hoverLinkSlack:14,hoverShift:1,hoverFade:250},uo={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function lr(e){return(Math.pow(.01,1-j(e,0,1))-.01)/(1-.01)}function oo(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function io(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function ao(e,t){return j(Math.log2(e)+1-t,0,1)}function co(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:l}=e,c=e.hideTags===!0,n=e.showTags&&!c,d=h=>c&&h!==o&&h.startsWith("tags/"),m=[],_=new Set,f=new Set,v=new Set([...t.keys()].filter(h=>!d(h)));function F(h,x){let C=h+`\n`+x;h===x||_.has(C)||(_.add(C),m.push({source:h,target:x}))}t.forEach((h,x)=>{if(v.has(x)){for(let C of h.links??[]){let P=tt(C);v.has(P)&&F(x,P)}if(n)for(let C of h.tags??[]){if(i.includes(C))continue;let P=tt("tags/"+C);f.add(P),F(x,P)}}});let D=new Map;for(let h in r){let x=tt(h);if(v.has(x))for(let C of r[h]??[])!C||typeof C.url!="string"||(D.has(C.url)||D.set(C.url,C.text||C.url),F(x,C.url))}let b=new Map;for(let h of m)b.set(h.source,(b.get(h.source)??0)+1),b.set(h.target,(b.get(h.target)??0)+1);let R=new Set;if(a>=0){let h=[o],x=new Set([o]);for(let C=0;C<=a&&h.length>0;C++){let P=[];for(let ee of h){R.add(ee);for(let H of m)H.source===ee&&!x.has(H.target)&&(x.add(H.target),P.push(H.target)),H.target===ee&&!x.has(H.source)&&(x.add(H.source),P.push(H.source))}h=P}}else v.forEach(h=>R.add(h)),f.forEach(h=>R.add(h)),D.forEach((h,x)=>R.add(x));let S=e.linkImages??{},U=e.imageSize??1,I=h=>{let x=Object.prototype.hasOwnProperty.call(S,h)?S[h]:void 0;return typeof x=="string"&&x!==""?x:void 0},g=[],k=new Map;R.forEach(h=>{let x=D.has(h),C=!x&&h.startsWith("tags/"),P=x?D.get(h)??h:C?"#"+h.substring(5):t.get(h)?.title||h,ee=I(h),H=io(b.get(h)??0,l),N={id:h,text:P,external:x,tag:C,radius:ee?H*U:H};ee&&(N.image=ee),g.push(N),k.set(h,N)});let A=[];for(let h of m){let x=k.get(h.source),C=k.get(h.target);x&&C&&A.push({source:x,target:C})}return{nodes:g,links:A,linkKeys:_}}function fo(e,t,r,o){return e*(1-t*Math.max(r,o))}function xa(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function lo(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,l)=>{o[l]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,l)=>o[l]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function so(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(c=>{let n=e();return n.initialize?.(c,o),n})}let l=(c=>{for(let n of a)n(c)});return l.initialize=(c,n)=>{t=c,n&&(o=n),i()},l.setGroups=c=>{r=c,i()},l}function Ea(e){let t=[],r=new Set,o=null,a=(i=>{let l=e*i;for(let c of t){let n=o!==null&&r.has(c.id)?o:null;c.vx=(c.vx??0)+((n?n[0]:0)-(c.x??0))*l,c.vy=(c.vy??0)+((n?n[1]:0)-(c.y??0))*l}});return a.initialize=i=>{t=i},a.setFocus=(i,l)=>{r=i,o=i.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function sr(e,t,r){return e>t?r>0?1-ye(t,t+r,e):0:1}function ya(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let l of e){let c=t.has(l.id)?r:o;l.vx=(l.vx??0)*c,l.vy=(l.vy??0)*c}});return a.initialize=i=>{e=i},a.setFactors=(i,l,c)=>{t=i,r=j(l,0,1),o=j(c,0,1)},a}function Aa(e=.25){let t=[],r=new Set,o=null,a=[0,0],i=c=>{if(a[0]=0,a[1]=0,!o||c.fx!=null||!r.has(c.id))return a;let n=c.x??0,d=c.y??0;return a[0]=j(n,o[0],o[2])-n,a[1]=j(d,o[1],o[3])-d,a},l=(c=>{if(o)for(let n of t){let[d,m]=i(n);d!==0&&(n.vx=(n.vx??0)+d*e),m!==0&&(n.vy=(n.vy??0)+m*e)}});return l.initialize=c=>{t=c},l.setBounds=(c,n)=>{r=c,o=c.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},l.outside=(c=0)=>{if(!o)return!1;for(let n of t){let[d,m]=i(n);if(Math.abs(d)>c||Math.abs(m)>c)return!0}return!1},l}function mo(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),i=Math.max(t.shown,a),l=m=>Math.max(1,Math.floor(t.fits(m))||0);if(l(i)>=e){let m=a,_=i;if(l(m)>=e)return[{radius:m,count:e}];for(let f=0;f<30;f++){let v=(m+_)/2;l(v)>=e?_=v:m=v}return[{radius:_,count:e}]}let c=[{radius:i,count:l(i)}],n=e-c[0].count,d=Math.max(i+o,t.hidden||0);for(;n>0;){let m=Math.min(n,Math.max(1,Math.floor(2*Math.PI*d/o)));c.push({radius:d,count:m}),n-=m,d+=o}return c}function ho(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,l=e.y??0,c=t.map(F=>({id:F.id,theta:Math.atan2((F.y??0)-l,(F.x??0)-i)})).sort((F,D)=>F.theta-D.theta),n=r.filter(F=>F>0),d=n.reduce((F,D)=>F+D,0),m=[];n.forEach((F,D)=>{for(let b=0;b<F;b++)m.push({at:(b+(D+.5)/n.length)/F,ring:D})});for(let F=d;F<a;F++)m.push({at:(F-d+.5)/Math.max(a-d,1),ring:n.length-1});m.sort((F,D)=>F.at-D.at);let _=0,f=0;c.forEach((F,D)=>{let b=2*Math.PI*m[D].at;_+=Math.cos(F.theta-b),f+=Math.sin(F.theta-b)});let v=Math.hypot(_,f)>1e-9?Math.atan2(f,_):0;return c.forEach((F,D)=>{o.set(F.id,{angle:v+2*Math.PI*m[D].at,ring:Math.max(m[D].ring,0)})}),o}function Ca(e=.1){let t=[],r=null,o=null,a=[],i=[0,0],l=n=>{i[0]=0,i[1]=0;let d=r&&o&&n.fx==null?o.get(n.id):void 0;if(!d||!r)return i;let m=a[d.ring]??a[0]??0;return i[0]=(r.x??0)+Math.cos(d.angle)*m-(n.x??0),i[1]=(r.y??0)+Math.sin(d.angle)*m-(n.y??0),i},c=(n=>{if(!(!r||!o))for(let d of t){let[m,_]=l(d);m!==0&&(d.vx=(d.vx??0)+m*e),_!==0&&(d.vy=(d.vy??0)+_*e)}});return c.initialize=n=>{t=n},c.setRing=(n,d,m)=>{let _=n&&d&&d.size>0&&m.length>0&&m.every(f=>Number.isFinite(f)&&f>=0);r=_?n:null,o=_?d:null,a=_?m:[]},c.outside=(n=0)=>{if(!r||!o)return!1;for(let d of t){let[m,_]=l(d);if(Math.hypot(m,_)>n)return!0}return!1},c}function cr(e,t,r){let o=lo(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((D,b)=>o[b]),i=so(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=Ea(r.centreStrength),c=new Set,n=so(()=>e.forceCollide(D=>Math.max(60,D.radius)).strength(.5)),d=ya(),m=Ca(),_=Aa(),f=null,v=new Set,F=e.forceSimulation(t.nodes).force("charge",i).force("centre",l).force("link",a).force("collide",n).force("settle",d).force("ring",m).force("bounds",_);return F.isolate=(D,b=!0)=>{c=D,l.setFocus(c,null),d.setFactors(c,1,1),_.setBounds(c,f);let R=b?D:new Set;if(R.size===v.size&&[...R].every(U=>v.has(U)))return;v=R;let S=xa(t.nodes,v);i.setGroups(S),n.setGroups(S),o=lo(t.links,v,r.linkStrength),a.strength((U,I)=>o[I])},F.focusCentre=D=>{l.setFocus(c,D)},F.settle=(D,b)=>{d.setFactors(c,D,b)},F.focusBounds=D=>{f=D,_.setBounds(c,f)},F.focusOutOfBounds=(D=0)=>_.outside(D),F.focusRing=(D,b,R)=>{m.setRing(D,b,R)},F.focusOffRing=(D=0)=>m.outside(D),F}function mr(e){return Math.min(e.margin,e.width/2,e.height/2)}function po(e,t,r){let o=mr(e);return[j(t,o,e.width-o),j(r,o,e.height-o)]}function Do(e,t,r){let o=mr(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function vo(e,t){return Math.max(e==="focus"?.05:1,t)}function _o(e){return vo(e.mode,e.magnification)}var fr={m:1,a:0};function Fo(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(fr.m=vo(e.mode,t.magnification),fr.a=Math.min(1,t.amount),fr)}function Ht(e,t){return e*t/((e-1)*t+1)}function dr(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function nt(e,t,r,o={x:0,y:0,scale:1}){let a=_o(e),i=Fo(e),l=t-e.cx,c=r-e.cy,n=Math.hypot(l,c);if(n<1e-9){let F=D=>D<1?1/D:D;return o.x=e.cx,o.y=e.cy,o.scale=i?Fe(F(a),F(i.m),i.a):F(a),o}let d=l/n,m=c/n,_=Do(e,d,m),f=n/_,v;if(e.mode==="focus"){if(f=Math.min(f,1),v=Ht(a,f),o.scale=dr(a,f,v),i){let F=Ht(i.m,f);v=Fe(v,F,i.a),o.scale=Fe(o.scale,dr(i.m,f,F),i.a)}}else v=Ht(a,f),o.scale=dr(a,f,v);return o.x=e.cx+d*v*_,o.y=e.cy+m*v*_,o}function Cn(e,t,r){let o=_o(e),a=t-e.cx,i=r-e.cy,l=Math.hypot(a,i);if(l<1e-9)return[e.cx,e.cy];let c=a/l,n=i/l,d=Do(e,c,n),m,_=Fo(e);if(_){let f=Math.min(l/d,1),v=0,F=1;for(let D=0;D<40;D++){let b=(v+F)/2;Fe(Ht(o,b),Ht(_.m,b),_.a)<f?v=b:F=b}m=(v+F)/2}else if(e.mode==="focus"){let f=Math.min(l/d,1);m=f/(o-(o-1)*f)}else{let f=o>1?o/(o-1)*.999999999:1/0,v=Math.min(l/d,f);m=v/(o-(o-1)*v)}return[e.cx+c*m*d,e.cy+n*m*d]}function Rn(e,t){return!(e>1+1e-9)||!(t>0)?1:j((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function go(e,t){let r=mr(e),o=j(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function bo(e,t){return t>0?ye(2/3*t,t,e):1}function Sn(e,t,r,o,a,i){let l=Math.max(r-e,0,e-a),c=Math.max(o-t,0,t-i);return Math.hypot(l,c)}function hr(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Ra=.7;function xo(e,t){return t>0?1-ye(Ra*t,t,e):1}function Eo(e){return Math.min(16,.25*e)}function pr(e,t,r){if(e*t>=0||!(r>0))return e;let o=j(t/r,-1,1);return e*(1-o*o)}var Tt=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var yo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Tt}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Ao=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Co=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Ro(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${So}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n  // A wall is a thin, darker film between two cells.\n  col *= 1.0 - 0.25 * film * fill;\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var je=2048,So=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${je}, i / ${je}), 0);\n}`,To=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Tt}\n${So}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Lo=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,wo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Tt}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Bo=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Mo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Tt}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,ko=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Io=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${Tt}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Po=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,No=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Tt}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Go=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var rt=class{constructor(t,r=64){pn(this,"stride",t);pn(this,"data");pn(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},vr=13,_r=4,Fr=8,gr=9,br=14,xr=9,Ho=0,Er=1,Ae=.001,Sa=.8,Ta=5,La=10,wa=.15,yr=24,Ba=0,Uo=1,Oo=2,Ma=3;function Dr(){return{glow:0,field:new rt(vr),cells:new rt(_r),lines:new rt(Fr),arrows:new rt(gr),nodes:new rt(br)}}function Ar(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Dr(),Dr(),Dr()],labels:new rt(xr)}}function wt(e){return Math.sqrt(Math.min(e,2))}var ka={hideScale:0,labelRadius:0};function zo(e,t,r,o=ka){let a=wt(t.k);for(let i of e){let l=i.screen;nt(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,l),l.visibility=bo(l.scale,o.hideScale),l.scale*=a,l.labelRange=xo(Math.hypot(l.x-r.cx,l.y-r.cy),o.labelRadius)}}function Cr(e){return e<=1?e:Math.sqrt(e)}function jo(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=Ae)continue;let l=Math.hypot(i.screen.x-t,i.screen.y-r)-ut(i);l>=o||a.set(i.sim.id,1-ye(0,o,l))}return a}function Rr(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function Yo(e,t,r){let o=!1,a=i=>{let l=i.active?1:0,c=zt(i.highlight??0,l,r);i.highlight=c,c!==l&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function zt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Lt(e){return e.highlight===void 0?e.active?1:0:ye(0,1,e.highlight)}function Ia(e,t){let r=1-j(t,0,1);return e?[0,r,1]:[r<1-Ae?1:0,r,0]}function ut(e){return e.sim.radius*e.screen.scale}function Sr(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<ut(e)+4}function Vo(e,t,r,o=()=>!0){let a=null,i=1/0;for(let l of e){if(!o(l)||!Sr(l,t,r))continue;let c=Math.hypot(t-l.screen.x,r-l.screen.y);c<i&&(a=l,i=c)}return a}function Tr(e,t,r,o=null){return o&&Sr(o,t,r)?o:Vo(e,t,r)}function Pa(e,t,r,o,a,i){let l=a-r,c=i-o,n=l*l+c*c,d=n>0?j(((e-r)*l+(t-o)*c)/n,0,1):0;return Math.hypot(e-(r+d*l),t-(o+d*c))}function Na(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,l=a.target.screen;i.visibility<.5&&l.visibility<.5||(o=Math.min(o,Pa(t,r,i.x,i.y,l.x,l.y)))}return o}function $o(e,t,r,o,a,i){return!a||!(i>0)||Sr(a,r,o)||!(Na(t,r,o)<=i)?Tr(e,r,o,a):Vo(e,r,o,l=>l.active&&l!==a)??a}function qo(e,t=Ar()){let{nodes:r,links:o,hoveredId:a,options:i,palette:l}=e,c=j(e.hoverAmount??(a!==null?1:0),0,1),n=g=>t.layers[g.active?Oo:Uo],d=(g,k)=>{let A=Ia(g.active,Lt(g));for(let h=0;h<Ma;h++){let x=A[h];x>Ae&&k(t.layers[h],x)}};t.labelColor=l.dark;let m=e.labelClip;t.labelClip=m&&m.radius>0?[m.x,m.y,m.radius]:[0,0,0];for(let g of t.layers)g.field.reset(),g.cells.reset(),g.lines.reset(),g.arrows.reset(),g.nodes.reset();t.labels.reset();let _=Sa*c,f=g=>i.focusOnHover?_*(1-Lt(g)):0,v=xn(l.lightgray,l.light,_),F=xn(l.gray,l.light,_),D=(g,k,A)=>mt(g,k,v,l.gray,Lt(A)),b=(g,k,A)=>mt(g,k,F,l.gray,Lt(A)),R=()=>{if(t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let g of o){if(!g.drawLine)continue;let k=Math.min(g.source.screen.visibility,g.target.screen.visibility);if(k<=Ae)continue;let A=n(g).lines,h=A.alloc(),x=A.data;x[h]=g.source.screen.x,x[h+1]=g.source.screen.y,x[h+2]=g.target.screen.x,x[h+3]=g.target.screen.y,D(x,h+4,g),x[h+7]=k}};if(i.organic){let g=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:g,blend:Ta*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2},t.layers[Ba].glow=0,t.layers[Uo].glow=i.organicGlow,t.layers[Oo].glow=0}else t.membrane=null;if(t.membrane){let g=t.membrane.style==="cells",k=g?Math.max(0,i.cellSize??La):0,A=xn(l.lightgray,l.gray,.3);t.lineHalfWidth=0;for(let h of r){let x=h.screen.visibility;if(x<=Ae)continue;let C=f(h),P=ut(h)+k;d(h,(ee,H)=>{let N=ee.field.alloc(),re=ee.field.data;if(re[N]=0,re[N+1]=h.screen.x,re[N+2]=h.screen.y,re[N+3]=h.screen.x,re[N+4]=h.screen.y,re[N+5]=P,re[N+6]=P,re[N+10]=x,re[N+11]=x,re[N+12]=H,!g){mt(re,N+7,h.stroke,l.light,C);return}mt(re,N+7,v,A,Lt(h));for(let L=0;L<3;L++){let pe=h.stroke[L]+(l.light[L]-h.stroke[L])*C;re[N+7+L]=re[N+7+L]+(pe-re[N+7+L])*wa}let M=ee.cells.alloc(),$=ee.cells.data;$[M]=h.screen.x,$[M+1]=h.screen.y,$[M+2]=P*x,$[M+3]=0})}for(let h of o){if(!h.drawLine)continue;let x=h.source,C=h.target;x.screen.visibility<=Ae&&C.screen.visibility<=Ae||d(h,({field:P},ee)=>{let H=P.alloc(),N=P.data;N[H]=1,N[H+1]=x.screen.x,N[H+2]=x.screen.y,N[H+3]=C.screen.x,N[H+4]=C.screen.y,N[H+5]=ut(x)*.55,N[H+6]=ut(C)*.55,D(N,H+7,h),N[H+10]=x.screen.visibility,N[H+11]=C.screen.visibility,N[H+12]=ee})}}else R();if(i.arrows){let g=2*Math.sqrt(i.linkThickness);for(let k of o){let A=k.source.screen,h=k.target.screen,x=Math.min(A.visibility,h.visibility);if(x<=Ae)continue;let C=h.x-A.x,P=h.y-A.y,ee=Math.hypot(C,P),H=ut(k.target)+1;if(!(ee>H+4*g))continue;let N=C/ee,re=P/ee,M=n(k).arrows,$=M.alloc(),L=M.data;L[$]=h.x-N*H,L[$+1]=h.y-re*H,L[$+2]=N,L[$+3]=re,L[$+4]=g,b(L,$+5,k),L[$+8]=x}}let S=a===null?void 0:r.find(g=>g.sim.id===a);for(let g of r)g!==S&&Wo(n(g).nodes,g,f(g),l.light);S&&Wo(n(S).nodes,S,f(S),l.light);let U=j(e.labelOpacity??1,0,1);if(U<=Ae&&!r.some(g=>(g.labelPin??0)>Ae))return t;let I=e.fadeHiddenLabels===!0;for(let g of r)g!==S&&Xo(t,g,i,c,U,e.bounds,I);return S&&Xo(t,S,i,c,U,e.bounds,I),t}function Wo(e,t,r,o){let a=t.screen.visibility;if(a<=Ae)return;let i=ut(t),l=e.alloc(),c=e.data;c[l]=t.screen.x,c[l+1]=t.screen.y,c[l+2]=i,c[l+3]=t.shape,mt(c,l+4,t.fill,o,r),mt(c,l+7,t.stroke,o,r),c[l+10]=i*t.strokeFactor,c[l+11]=a,c[l+12]=r,c[l+13]=Ko(t)?t.imageLayer:-1}function Ko(e){return e.imageLayer!=null&&e.imageLayer>=0}function Xo(e,t,r,o,a,i,l=!1){if(Ko(t))return;let c=Lt(t),n=j(t.labelPin??0,0,1),d=Cr(t.screen.scale),m=c<1&&o<1?ao(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,_=Math.max(t.screen.labelRange*a*Fe(m,l?t.screen.visibility:1,c),n*t.screen.visibility);if(_<=Ae)return;let f=Math.max(c,n),v=f>0?Fe(d,Math.max(d,1),f):d;Ga(e,t,v,_,i,n>Ae)}function Ga(e,t,r,o,a,i=!1){let l=t.label;if(!l||l.w<=0)return;let c=l.w*r,n=l.h*r,d=ut(t),m=t.screen.x-c/2,_=t.screen.y+d+5*r;if(a){let R=a.padding;m=j(m,R,Math.max(R,a.width-R-c)),_+n>a.height-R&&(_=t.screen.y-d-5*r-n),_=Math.max(_,R)}let[f,v,F]=e.labelClip;if(!i&&F>0&&Sn(f,v,m,_,m+c,_+n)>=F)return;let D=e.labels.alloc(),b=e.labels.data;b[D]=m,b[D+1]=_,b[D+2]=c,b[D+3]=n,b[D+4]=l.u0,b[D+5]=l.v0,b[D+6]=l.u1,b[D+7]=l.v1,b[D+8]=i?-o:o}var Oa=new Uint32Array(4),Wa=new Float32Array([1]),Qo=5,Jo=["u_size"];function Zo(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");for(let[a,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let l=e.createShader(a);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,i),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(o,l),e.deleteShader(l)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(o));return o}function ei(e,t,r){let o={};for(let a of r)o[a]=e.getUniformLocation(t,a);return o}function ti(e,t,r,o){let a=[];function i(I){let g=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,new Float32Array(I),e.STATIC_DRAW),a.push(g),g}let l=i([-1,-1,1,-1,-1,1,1,1]),c=i([0,0,1,0,0,1,1,1]),n=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function d(I,g,k,A,h,x){let C=Zo(e,I,g),P=e.createVertexArray();e.bindVertexArray(P),e.bindBuffer(e.ARRAY_BUFFER,k),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let ee=e.createBuffer();a.push(ee),e.bindBuffer(e.ARRAY_BUFFER,ee);for(let[H,N,re]of h)e.enableVertexAttribArray(H),e.vertexAttribPointer(H,N,e.FLOAT,!1,A*4,re*4),e.vertexAttribDivisor(H,1);return e.bindVertexArray(null),{program:C,vao:P,instances:ee,u:ei(e,C,[...Jo,...x])}}let m=d(wo,Bo,l,Fr,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),_=d(Mo,ko,n,gr,[[1,4,0],[2,1,4],[3,4,5]],[]),f=d(Io,Po,l,br,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),v=d(No,Go,c,xr,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),F=e.createTexture();e.bindTexture(e.TEXTURE_2D,F),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let D=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,D),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function b(I){let g=e.createTexture();return e.bindTexture(e.TEXTURE_2D,g),e.texStorage2D(e.TEXTURE_2D,1,I,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),g}function R(I,g,k){let A=Zo(e,I,g);return{program:A,vao:e.createVertexArray(),u:ei(e,A,k)}}function S(){let I=[b(e.R32UI),b(e.R32UI)],g=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,g),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let k=!0,A=I.map(x=>{let C=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,C),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,x,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,g),k&&(k=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),C});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!k){for(let x of A)e.deleteFramebuffer(x);for(let x of I)e.deleteTexture(x);return e.deleteRenderbuffer(g),null}let h=R(To,Lo,[...Jo,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return e.bindVertexArray(h.vao),e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),{pass:h,ids:I,fbos:A,depth:g,data:[]}}let U=null;if(o&&e.getExtension("EXT_color_buffer_float")){let I=b(e.RGBA16F),g=b(e.R16F),k=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,k),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,I,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,g,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let A=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),A){let h=d(yo,Ao,l,vr,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),x=o==="cells"?S():null,C=["u_field","u_opacity","u_blend","u_dpr","u_glow"];x&&C.push("u_cells","u_first","u_second","u_size","u_wall","u_reach");let P=R(Co,Ro(!!x),C);U={field:h,fbo:k,texture:I,opacity:g,composite:P,cells:x}}else e.deleteFramebuffer(k),e.deleteTexture(I),e.deleteTexture(g)}return{buffers:a,membrane:U,line:m,arrow:_,node:f,label:v,atlas:F,images:D}}function Xa(e,t){for(let i of t.buffers)e.deleteBuffer(i);let r=t.membrane,o=[t.line,t.arrow,t.node,t.label];r&&o.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let i of o)e.deleteProgram(i.program),e.deleteVertexArray(i.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let a=r?.cells;if(a){for(let i of a.fbos)e.deleteFramebuffer(i);for(let i of a.ids)e.deleteTexture(i);for(let i of a.data)i&&e.deleteTexture(i.texture);e.deleteRenderbuffer(a.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function ni(e,t,r,o,a="goo"){let i=Math.max(1,Math.round(t*o)),l=Math.max(1,Math.round(r*o));e.width=i,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let c=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!c)return null;let n=c,d=ti(n,i,l,a),m=null,_=0,f=[],v=[],F=!1;function D(){!d||!m||(n.bindTexture(n.TEXTURE_2D,d.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,m),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),b(n.TEXTURE_2D))}function b(A){n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(A,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(A,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}function R(){if(!d||_===0||f.length===0)return;n.bindTexture(n.TEXTURE_2D_ARRAY,d.images);let A=v.length!==f.length;A&&(n.texImage3D(n.TEXTURE_2D_ARRAY,0,n.RGBA,_,_,f.length,0,n.RGBA,n.UNSIGNED_BYTE,null),v=f.map(()=>null)),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),f.forEach((h,x)=>{!h||h===v[x]||(n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,x,_,_,1,n.RGBA,n.UNSIGNED_BYTE,h),v[x]=h,A=!0)}),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),A&&(n.generateMipmap(n.TEXTURE_2D_ARRAY),b(n.TEXTURE_2D_ARRAY))}function S(A){A.preventDefault(),d=null}function U(){if(!F)try{d=ti(n,i,l,a),v=[],D(),R(),k.onRestored?.()}catch(A){console.error("[Graph] Could not restore WebGL:",A)}}e.addEventListener("webglcontextlost",S),e.addEventListener("webglcontextrestored",U);function I(A,h){n.bindBuffer(n.ARRAY_BUFFER,A.instances),n.bufferData(n.ARRAY_BUFFER,h.view(),n.DYNAMIC_DRAW)}function g(A){n.useProgram(A.program),n.uniform2f(A.u.u_size??null,t,r)}let k={get organicSupported(){return!!d?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(A){m=A,D()},setImages(A,h){A!==_&&(v=[]),_=A,f=h.slice(),R()},render(A){if(F||!d||n.isContextLost())return;let h=d,x=1/o;n.viewport(0,0,i,l),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let C=A.membrane,P=Math.max(C?.blend??0,.001);function ee(M,$,L){let pe=Math.max(1,Math.ceil(L.count/je)),Q=M.data[$];(!Q||Q.rows<pe)&&(Q&&n.deleteTexture(Q.texture),Q={texture:n.createTexture(),rows:Math.max(pe,2*(Q?.rows??0))},M.data[$]=Q,n.bindTexture(n.TEXTURE_2D,Q.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,je,Q.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,Q.texture);let be=Math.floor(L.count/je),de=L.count-be*je;if(be>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,je,be,n.RGBA,n.FLOAT,L.data,0),de>0){let jt=be*je*_r;n.texSubImage2D(n.TEXTURE_2D,0,0,be,de,1,n.RGBA,n.FLOAT,L.data,jt)}return Q.texture}function H(M,$,L){let pe=ee(M,L,$.cells),Q=M.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),g(Q),n.uniform1i(Q.u.u_cells??null,2),n.uniform1i(Q.u.u_first??null,3),n.uniform1f(Q.u.u_reach??null,yr),n.uniform1f(Q.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,pe),n.bindVertexArray(Q.vao);for(let be of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,M.fbos[be]),n.clearBufferuiv(n.COLOR,0,Oa),n.clearBufferfv(n.DEPTH,0,Wa),$.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,M.ids[be===0?1:0]),n.uniform1f(Q.u.u_skipFirst??null,be),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,$.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),pe}function N(M,$,L){if(!C)return;n.bindFramebuffer(n.FRAMEBUFFER,M.fbo),n.clear(n.COLOR_BUFFER_BIT);let pe=M.field;I(pe,$.field),g(pe),n.uniform1f(pe.u.u_pad??null,7*P+2),n.uniform1f(pe.u.u_blend??null,P),n.uniform1f(pe.u.u_edge??null,C.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(pe.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,$.field.count);let Q=M.cells,be=Q?H(Q,$,L):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let de=M.composite;n.useProgram(de.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,M.texture),n.uniform1i(de.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,M.opacity),n.uniform1i(de.u.u_opacity??null,1),n.uniform1f(de.u.u_blend??null,P),n.uniform1f(de.u.u_dpr??null,o),n.uniform1f(de.u.u_glow??null,$.glow),Q&&be&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,be),n.uniform1i(de.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Q.ids[0]),n.uniform1i(de.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,Q.ids[1]),n.uniform1i(de.u.u_second??null,4),n.uniform2f(de.u.u_size??null,t,r),n.uniform1f(de.u.u_wall??null,C.edgeWidth),n.uniform1f(de.u.u_reach??null,yr)),n.bindVertexArray(de.vao),n.drawArrays(n.TRIANGLES,0,3)}function re(M,$){if(M.field.count>0&&h.membrane&&N(h.membrane,M,$),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),M.lines.count>0){let L=h.line;I(L,M.lines),g(L),n.uniform1f(L.u.u_halfWidth??null,A.lineHalfWidth),n.uniform1f(L.u.u_aa??null,x),n.bindVertexArray(L.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,M.lines.count)}if(M.arrows.count>0){let L=h.arrow;I(L,M.arrows),g(L),n.bindVertexArray(L.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,M.arrows.count)}if(M.nodes.count>0){let L=h.node;I(L,M.nodes),g(L),n.uniform1f(L.u.u_aa??null,x),n.activeTexture(n.TEXTURE0+Qo),n.bindTexture(n.TEXTURE_2D_ARRAY,h.images),n.uniform1i(L.u.u_images??null,Qo),n.bindVertexArray(L.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,M.nodes.count)}}if(A.layers.forEach(re),A.labels.count>0&&m){let M=h.label;I(M,A.labels),g(M),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,h.atlas),n.uniform1i(M.u.u_atlas??null,0);let $=A.labelColor;n.uniform3f(M.u.u_color??null,$[0],$[1],$[2]);let L=A.labelClip;n.uniform4f(M.u.u_clip??null,L[0],L[1],L[2],Eo(L[2])),n.bindVertexArray(M.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,A.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){F||(F=!0,e.removeEventListener("webglcontextlost",S),e.removeEventListener("webglcontextrestored",U),d&&!n.isContextLost()&&Xa(n,d),d=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return k}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,l=.5,c=.5,n=.12,d=.02;function m(D,b){return typeof D=="number"&&isFinite(D)?D:b}function _(){var D=zu(),b=ar();return b&&D.startsWith(b.replace(/^\\//,""))&&(D=D.slice(b.replace(/^\\//,"").length),D.startsWith("/")&&(D=D.slice(1))),D}function f(D){var b=document.querySelector(\'script[src="\'+D+\'"]\');return b?Promise.resolve():new Promise(function(R,S){var U=document.createElement("script");U.src=D,U.crossOrigin="anonymous",U.onload=R,U.onerror=S,document.head.appendChild(U)})}function v(D,b){D.textContent=b,D.style.display="flex",D.style.alignItems="center",D.style.justifyContent="center",D.style.color="var(--gray)",D.style.fontSize="0.9rem"}f("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){F()}).catch(function(D){console.error("[Graph] Failed to load libraries:",D);for(var b=document.querySelectorAll(".graph-container"),R=0;R<b.length;R++)v(b[R],"Graph could not load. Check your network connection.")});function F(){var D=window.d3;if(!D){console.error("[Graph] Libraries not loaded");return}var b="graph-visited",R="graph-hide-tags",S=!1;try{S=localStorage.getItem(R)==="true"}catch{}function U(E){S=E;try{localStorage.setItem(R,E?"true":"false")}catch{}}function I(){wr(),Mt()&&wn()}var g=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function k(E,Z){var O=document.createElement("button");O.type="button",O.className="graph-tags-toggle",O.innerHTML=g,O.setAttribute("aria-pressed",Z?"true":"false"),O.setAttribute("aria-label","Hide tags"),O.title=Z?"Show tags":"Hide tags",O.addEventListener("click",function(){U(!S),I()}),E.appendChild(O)}var A=null;function h(){return A||(A=fetch(St("static/graphExternalLinks.json")).then(function(E){return E.ok?E.json():{}}).catch(function(E){return console.warn("[Graph] Could not load external links:",E),{}})),A}var x=null;function C(){return x||(x=fetch(St("static/graphLinkImages.json")).then(function(E){return E.ok?E.json():{}}).catch(function(E){return console.warn("[Graph] Could not load link images:",E),{}})),x}var P=null;function ee(){return P||(P=fetch(St("static/graphConfig.json")).then(function(E){return E.ok?E.json():{}}).catch(function(E){return console.warn("[Graph] Could not load the graph settings:",E),{}})),P}function H(E){return/^https?:\\/\\//i.test(E)?E:St(E)}function N(){return new Set(JSON.parse(localStorage.getItem(b)||"[]"))}function re(E){var Z=N();Z.add(E),localStorage.setItem(b,JSON.stringify(Array.from(Z)))}function M(E,Z){if(!E)return Z;var O=document.createElement("div");O.style.color=E,O.style.position="absolute",O.style.visibility="hidden",document.body.appendChild(O);var T=getComputedStyle(O).color;return O.remove(),T||Z}function $(E){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(E).catch(function(){}),new Promise(function(Z){setTimeout(Z,1500)})])}async function L(E,Z,O,T){T=T||null;var Ne=tt(Z);Ne===""&&(Ne="index");var Ve=N();ju(E);function ht(){return O!==void 0&&O!==be}if(ht())return function(){};var ue=JSON.parse(E.dataset.cfg||"{}");if(T&&(T.baseConfig==="global"||T.baseConfig==="local")){var ui=await ee();if(ht())return function(){};var kt=ui[T.baseConfig==="local"?"localGraph":"globalGraph"];kt&&typeof kt=="object"?ue=Object.assign({},kt,ue,{display:Object.assign({},kt.display,ue.display),forces:Object.assign({},kt.forces,ue.forces)}):console.warn("[Graph] No graph settings to start from; using the defaults.")}var Ge=ue.display||{},oi=ue.forces||{},ii=ue.drag,pt=ue.hover!==!1,Br=ue.tapAction==="select",ai=m(ue.scale,1),li=m(ue.fontSize,.6),si=!!ue.focusOnHover;function fe(u,s=-1/0,p=1/0){return j(m(Ge[u],An[u]),s,p)}function Mr(u){return typeof Ge[u]=="boolean"?Ge[u]:An[u]}function ot(u){return m(oi[u],uo[u])}var It={organic:Mr("organic"),organicStyle:Ge.organicStyle==="goo"||Ge.organicStyle==="cells"?Ge.organicStyle:An.organicStyle,cellSize:fe("cellSize",0,60),organicBlend:fe("organicBlend",.05,10),organicGlow:fe("organicGlow",0,1),linkThickness:fe("linkThickness",0),arrows:Mr("arrows"),textFadeThreshold:fe("textFadeThreshold"),focusOnHover:si},kr=getComputedStyle(document.documentElement),Ir=kr.getPropertyValue("--bodyFont").trim()||"sans-serif",Pr=li*15,ci=$(Pr+"px "+Ir),fi=ue.showExternalLinks!==!1?h():Promise.resolve({}),di=ue.showLinkImages!==!1?C():Promise.resolve({}),Bn;try{var Nr=await fetchData;Bn=new Map;for(var Gr in Nr)Bn.set(tt(Gr),Nr[Gr])}catch(u){return console.error("[Graph] Error loading data:",u),function(){}}var Ur=!T&&!!ue.showTags&&ue.tagToggle!==!1,Or=Ur&&S,mi=await fi||{},hi=await di||{};if(ht())return function(){};for(var _e=co({data:Bn,externalLinks:mi,slug:Ne,depth:ue.depth,showTags:!!ue.showTags,hideTags:Or,removeTags:ue.removeTags||[],nodeSize:fe("nodeSize",0),linkImages:hi,imageSize:fe("imageSize",.5,5)}),it=new Map,Kt=0;Kt<_e.nodes.length;Kt++)it.set(_e.nodes[Kt].id,_e.nodes[Kt]);var Be=null;if(T&&Array.isArray(T.initial)&&(Be=new Set(T.initial.filter(function(u){return it.has(u)}))),T&&T.positions)for(var Wr in T.positions){var Mn=it.get(Wr),Pt=T.positions[Wr];Mn&&Pt&&isFinite(Pt[0])&&isFinite(Pt[1])&&(Mn.x=Pt[0],Mn.y=Pt[1])}function Me(u){return Be===null||Be.has(u)}function Xr(){return Be===null?_e:{nodes:_e.nodes.filter(function(u){return Be.has(u.id)}),links:_e.links.filter(function(u){return Be.has(u.source.id)&&Be.has(u.target.id)}),linkKeys:_e.linkKeys}}var Ue=Xr(),Ce=Ue.nodes,at=Math.max(0,ot("linkDistance")),Hr={centreStrength:lr(ot("centreForce")),chargeStrength:oo(ot("repelForce")),linkStrength:lr(ot("linkForce")),linkDistance:at},J=cr(D,Ue,Hr),zr=J.force("link");J.stop();function Dt(u,s){return Yu(M(kr.getPropertyValue(u).trim(),s))}var pi=Dt("--secondary","#c792ea"),Di=Dt("--tertiary","#82aaff"),Qt={gray:Dt("--gray","#6c6c6c"),lightgray:Dt("--lightgray","#d4d4d4"),dark:Dt("--dark","#1a1a1a"),light:Dt("--light","#f5f5f5")};if(await ci,ht())return J.stop(),function(){};var te=E.offsetWidth,ne=E.offsetHeight||250,kn=window.devicePixelRatio||1,ae=document.createElement("canvas");ae.style.display="block",ae.style.touchAction="none",E.appendChild(ae);var ke=null;try{ke=ni(ae,te,ne,kn,It.organic?It.organicStyle:null)}catch(u){console.error("[Graph] Could not set up WebGL2:",u)}if(!ke)return J.stop(),ae.remove(),v(E,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};It.organic=It.organic&&ke.organicSupported,Ur&&k(E,Or);var se=Ge.lens==="focus"||Ge.lens==="scroll"?Ge.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Te=fe("lensMagnification",1,16),In=fe("lensReach",0),Pn=fe("lensPull",0,.9),jr=In>0?1-Pn:1,vi=fe("lensTransition",0),vt=fe("lensSpread",0,200),_i=fe("hoverLinkSlack",0),Yr=fe("hoverShift",0,4),Vr=fe("hoverFade",0),Fi=Math.max(0,ot("hoverRestHold")),gi=Math.max(0,ot("hoverFocusHold")),$r=Math.max(0,ot("hoverSettleFade")),qr=fe("lensLinkPull",0,.9),bi=fe("lensLinkPullRadius",0),xi=Math.min(.9,qr*a),_t=fe("lensInset",0,Math.min(te,ne)/3),Ft={hideScale:fe("lensHideScale",0,1),labelRadius:fe("lensLabelRadius",0)},Ei=1-fe("lensSmoothing",0,.95),Kr=Rn(Te,i),yi=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),gt=!1,Jt=0,Qr=ro(_e.nodes.map(function(u){return u.text}),Pr,Ir,kn,ke.maxTextureSize,Cr(Te*wt(2)));ke.setLabelAtlas(Qr.canvas);for(var Zt=[],lt=new Map,en=0;en<_e.nodes.length;en++){var Oe=_e.nodes[en],Jr=Oe.id===Ne||Oe.external?pi:Ve.has(Oe.id)||Oe.tag?Di:Qt.gray,Zr=Oe.tag||Oe.external,eu={sim:Oe,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:Oe.external?Er:Ho,fill:Zr?Qt.light:Jr,stroke:Jr,strokeFactor:Zr?.25:0,label:Qr.rects[en],active:!1,highlight:0,labelPin:0,reveal:1};Zt.push(eu),lt.set(Oe.id,eu)}for(var me=Zt.filter(function(u){return Me(u.sim.id)}),bt=Zt.filter(function(u){return!!u.sim.image}).slice(0,ke.maxImageLayers),Nn=0,Gn=0;Gn<bt.length;Gn++)Nn=Math.max(Nn,bt[Gn].sim.radius);var tu=eo(Nn*Te*wt(2),kn,bt.length),Un=bt.map(function(){return null}),On=!1;bt.forEach(function(u,s){no(H(u.sim.image)).then(function(p){if(!(Zn||!p)){var y=to(p,tu,{shape:u.shape===Er?"diamond":"disc",ring:n});y&&(Un[s]=y,On=!0)}})});function Ai(){ke.setImages(tu,Un),bt.forEach(function(u,s){Un[s]&&(u.imageLayer=s,u.fill=Qt.light,u.strokeFactor=n)})}for(var Wn=0,Xn=0;Xn<_e.nodes.length;Xn++)Wn=Math.max(Wn,_e.nodes[Xn].radius);var nu=_e.links.map(function(u){var s=_e.linkKeys.has(u.target.id+`\n`+u.source.id);return{source:lt.get(u.source.id),target:lt.get(u.target.id),drawLine:!(s&&u.source.id.localeCompare(u.target.id)<0),active:!1,highlight:0}}),Ie=nu.filter(function(u){return Me(u.source.sim.id)&&Me(u.target.sim.id)}),B={mode:se,width:te,height:ne,margin:_t,cx:te/2,cy:ne/2,magnification:se==="focus"?1:Te,mix:se==="focus"?{magnification:Te,amount:0}:null},Nt=[te/2,ne/2],$e=1,Gt=se==="focus"?0:1,xt=Gt,Ut=new Map,st=Ue.links.map(function(){return at}),tn=st.slice(),qe=!0,Hn=!0,W={k:1,x:te/2,y:ne/2},nn=!0,xe=null,De=[0,0],We=null;function rn(){for(var u={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},s=0;s<Ce.length;s++){var p=Ce[s];p.x<u.minX&&(u.minX=p.x),p.x>u.maxX&&(u.maxX=p.x),p.y<u.minY&&(u.minY=p.y),p.y>u.maxY&&(u.maxY=p.y)}return u}function un(){var u=rn();return isFinite(u.minX)?[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2]:[0,0]}function ru(u,s){var p=2*(_t+Math.min(s,Math.min(te,ne)/8)),y=Math.max(te-p,1)/Math.max(u.maxX-u.minX,1),w=Math.max(ne-p,1)/Math.max(u.maxY-u.minY,1);return j(Math.min(y,w,1)*ai,e,t)}var Pe=null;function zn(){return Pe||(Pe=Ri()),Pe}var uu=!!(T&&T.stableFit);function Ci(u){var s=Math.max(te/2-_t,1),p=Math.max(ne/2-_t,1);return{minX:Math.min(isFinite(u.minX)?u.minX:0,-s),minY:Math.min(isFinite(u.minY)?u.minY:0,-p),maxX:Math.max(isFinite(u.maxX)?u.maxX:0,s),maxY:Math.max(isFinite(u.maxY)?u.maxY:0,p)}}function Ri(){var u=rn();if(uu&&(u=Ci(u)),!isFinite(u.minX))return{k:1,x:te/2,y:ne/2};var s=ru(u,0);s=ru(u,Wn*wt(s));var p=se==="scroll"&&xe?xe:[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2];return{k:s,x:te/2-s*p[0],y:ne/2-s*p[1]}}function Si(u){var s=nn?1:1-Math.pow(1-Ei,u/16.666666666666668),p=nn?1:u/vi,y=!1,w=.15;if(nn)W=zn(),y=!0;else if(se==="scroll"){if(We&&!q){var z=xe||un(),V=iu([We.x,We.y]),X=Fe(z[0],V[0],s),Y=Fe(z[1],V[1],s);Math.hypot(V[0]-X,V[1]-Y)*W.k*Te<.5&&(X=V[0],Y=V[1],We.id===void 0&&(We=null)),xe=[X,Y]}var K=ge?W.k:Fe(W.k,zn().k,w),ie=xe||un();y=ou(K,te/2-K*ie[0],ne/2-K*ie[1])}else if(!(he||ve!==null&&!Re)){var G=zn(),ce=Fe(W.k,G.k,w);y=ou(ce,Fe(W.x,G.x,w),Fe(W.y,G.y,w))}if(se==="focus"){var we=po(B,Nt[0],Nt[1]),Ee=he?1:s,Se=Fe(B.cx,we[0],Ee),Ze=Fe(B.cy,we[1],Ee),dt=Fe(B.magnification,$e,s);Math.abs(dt-$e)<.001&&(dt=$e);var yu=zt(Gt,xt,p);(Math.abs(Se-B.cx)>.01||Math.abs(Ze-B.cy)>.01||yu!==Gt||dt!==B.magnification)&&(y=!0),B.cx=Se,B.cy=Ze,Gt=yu,B.magnification=dt,B.mix.amount=ye(0,1,Gt)}else if(!q&&(De[0]!==0||De[1]!==0)){au(De[0]*u,De[1]*u);var Au=Math.pow(.94,u/16);De[0]*=Au,De[1]*=Au,Math.hypot(De[0],De[1])<.01&&(De=[0,0]),y=!0}var Vi=!yi||gt||q?1:0,Cu=zt(Jt,Vi,p);return Cu!==Jt&&(y=!0),Jt=Cu,nn=!1,y}function ou(u,s,p){var y=Math.abs(u-W.k)>W.k*1e-4||Math.abs(s-W.x)>.01||Math.abs(p-W.y)>.01;return W={k:u,x:s,y:p},y}function iu(u){var s=rn();return isFinite(s.minX)?[j(u[0],s.minX,s.maxX),j(u[1],s.minY,s.maxY)]:u}function au(u,s){xe||(xe=un());var p=1/(W.k*Te),y=[xe[0]-u*p,xe[1]-s*p];xe=iu(y),xe[0]!==y[0]&&(De[0]=0),xe[1]!==y[1]&&(De[1]=0)}function ct(u,s){var p=Cn(B,u,s);return[(p[0]-W.x)/W.k,(p[1]-W.y)/W.k]}var ve=null,on=[],oe=!0,q=null,he=null,lu=!1,Ke=null,an=new Set,ge=null,Xe=null,He=null,ln=0,su=!1,jn=0;ke.onRestored=function(){oe=!0};function ft(){return ve!==null&&lt.get(ve)||null}function Ot(u){J.alpha()<u&&J.alpha(u)}function sn(){var u=ft(),s=he||(u?u.sim:null);Ke&&Ke!==s&&(Ke.fx=null,Ke.fy=null),s&&s!==Ke&&(s.fx=s.x,s.fy=s.y),Ke=s,J.isolate(an,!he),J.focusCentre(He),J.alphaTarget(he?.3:u?.18:0),jn=performance.now()}function Qe(u){if(u!==ve){ve=u,an=Rr(me,Ie,u);var s=ft();He=s&&isFinite(s.sim.x)&&isFinite(s.sim.y)?[s.sim.x,s.sim.y]:null,se==="scroll"&&u!==null&&!xe&&(xe=un()),ge=bu(ft()),Kn(),sn(),Ot(.2),qe=!0,se==="focus"&&(ae.style.cursor=Yn(ft())),oe=!0,T&&typeof T.onHover=="function"&&on.push(u)}}function Ti(u,s){var p=te/2,y=ne/2,w=pr(s[0]-u[0],(u[0]+s[0])/2-p,p),z=pr(s[1]-u[1],(u[1]+s[1])/2-y,y);if(!(w===0&&z===0)){var V=ct(u[0],u[1]),X=ct(u[0]+w,u[1]+z),Y=(V[0]-X[0])*Yr,K=(V[1]-X[1])*Yr;if(!(!isFinite(Y)||!isFinite(K)||Y===0&&K===0)){for(var ie=0;ie<me.length;ie++)if(me[ie].active){var G=me[ie].sim;G.x+=Y,G.y+=K,G.fx!=null&&(G.fx+=Y),G.fy!=null&&(G.fy+=K)}Pe=null,He&&(He=[He[0]+Y,He[1]+K],J.focusCentre(He)),qe=!0,oe=!0}}}function cu(u){return!(T&&typeof T.canOpen=="function"&&!T.canOpen(u))}function Yn(u){return u&&cu(u.sim.id)?"pointer":""}function fu(u){cu(u.id)&&(u.external?window.open(u.id,"_blank","noopener,noreferrer"):window.location.href=St(u.id))}function Vn(u){var s=ae.getBoundingClientRect();return[u.clientX-s.left,u.clientY-s.top]}function cn(u){return Tr(me,u[0],u[1],ft())}function $n(u){var s=$o(me,Ie,u[0],u[1],ft(),_i);return s?s.sim.id:null}function Li(){return $n([B.cx,B.cy])}function du(u){if(!(q||u.pointerType==="mouse"&&u.button!==0)){var s=Vn(u);Xe=s,u.pointerType!=="touch"&&(gt=!0);var p=cn(s);if(q={id:u.pointerId,start:s,last:s,lastTime:u.timeStamp,startTime:u.timeStamp,moved:!1,stopsFling:se==="scroll"&&Math.hypot(De[0],De[1])>d},De=[0,0],ae.setPointerCapture)try{ae.setPointerCapture(u.pointerId)}catch{}se==="focus"?(Nt=s,Re||(xt=1,$e=jr),p&&ii&&u.pointerType==="mouse"&&(he=p.sim,sn(),Ot(.3)),(pt||he)&&Qe(p?p.sim.id:null)):(We=null,pt&&!Br&&(lu=!0),oe=!0)}}function mu(u){var s=Vn(u),p=Xe;if(Xe=s,!q||u.pointerId!==q.id){if(u.pointerType==="touch")return;if(gt||(oe=!0),gt=!0,!pt||se==="scroll"){ae.style.cursor=Yn(cn(s));return}var y=ve;Qe($n(s)),p&&ve!==null&&ve===y&&Ti(p,s);return}var w=s[0]-q.last[0],z=s[1]-q.last[1],V=Math.max(u.timeStamp-q.lastTime,1);q.last=s,q.lastTime=u.timeStamp,Math.hypot(s[0]-q.start[0],s[1]-q.start[1])>6&&(q.moved=!0),se==="focus"?Nt=s:q.moved&&(au(w,z),De=[.7*De[0]+.3*w/V,.7*De[1]+.3*z/V]),oe=!0}function fn(u){if(!(!q||u.pointerId!==q.id)){var s=Vn(u),p=!q.moved&&!q.stopsFling&&u.timeStamp-q.startTime<500;if(u.timeStamp-q.lastTime>80&&(De=[0,0]),he&&(he=null,sn()),q=null,se==="focus"&&u.pointerType!=="mouse"&&(xt=0,$e=1),u.type==="pointerup"&&p){var y=cn(s);if(se==="scroll"&&Br){if(y&&y.sim.id===ve)fu(y.sim);else if(y)Qe(y.sim.id),We=y.sim;else{Qe(null);var w=ct(s[0],s[1]);isFinite(w[0])&&isFinite(w[1])&&(We={x:w[0],y:w[1]})}We&&(De=[0,0])}else y&&fu(y.sim)}if(se!=="scroll"&&(u.pointerType==="touch"||!pt)&&Qe(null),(!pt||se==="scroll")&&u.pointerType!=="touch"){var z=Yn(cn(s));z&&(ae.style.cursor=z)}oe=!0}}function hu(u){q||u.pointerType==="touch"||(Xe=null,gt=!1,oe=!0,se==="scroll"?ae.style.cursor="":Qe(null))}function pu(u){se!=="focus"||u.pointerType==="touch"||q&&u.pointerId===q.id||(yt=[u.clientX,u.clientY],Du())}function Du(){if(yt){var u=ae.getBoundingClientRect(),s=u.left,p=u.top,y=u.left+u.width,w=u.top+u.height;if(Re&&Re.box){var z=u.left+u.width/2,V=u.top+u.height/2;s=z-Re.box[0],y=z+Re.box[0],p=V-Re.box[1],w=V+Re.box[1]}var X=Sn(yt[0],yt[1],s,p,y,w),Y,K;Re?(Y=1-Re.pull*hr(X,In),K=0):(Y=X>0?1-Pn*hr(X,In):jr,K=X>0?0:1),!(Y===$e&&Y===1&&K===xt)&&(Nt=[yt[0]-u.left,yt[1]-u.top],$e=Y,xt=K,oe=!0)}}function vu(){q||(gt=!1,xt=0,$e=1,oe=!0)}ae.addEventListener("pointerdown",du),ae.addEventListener("pointermove",mu),ae.addEventListener("pointerup",fn),ae.addEventListener("pointercancel",fn),ae.addEventListener("pointerleave",hu),window.addEventListener("pointermove",pu,{passive:!0}),document.documentElement.addEventListener("mouseleave",vu);var _u=Ar(),qn={x:B.cx,y:B.cy,radius:Ft.labelRadius},Et={nodes:me,links:Ie,hoveredId:null,options:It,palette:Qt,bounds:{width:te,height:ne,padding:4},labelClip:qn,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:se==="scroll"&&vt>0};function wi(){if(ve===null||ge||!(W.k>0)){J.focusBounds(null);return}var u=go(B,Kr);J.focusBounds([(u[0]-W.x)/W.k,(u[1]-W.y)/W.k,(u[2]-W.x)/W.k,(u[3]-W.y)/W.k])}function Bi(u){var s=te<=ne?nt(B,B.cx+u,B.cy):nt(B,B.cx,B.cy+u);return Math.hypot(s.x-B.cx,s.y-B.cy)}function Fu(u){var s=te<=ne?Cn(B,B.cx+u,B.cy):Cn(B,B.cx,B.cy+u);return Math.hypot(s[0]-B.cx,s[1]-B.cy)}function gu(u){return te<=ne?nt(B,B.cx+u,B.cy).scale:nt(B,B.cx,B.cy+u).scale}function bu(u){if(se!=="scroll"||!(vt>0)||!u)return null;var s=[],p=0;if(an.forEach(function(G){var ce=lt.get(G);ce&&G!==u.sim.id&&(s.push(ce.sim),p=Math.max(p,ce.sim.radius))}),s.length===0)return null;var y=wt(W.k),w=p*y,z=u.sim.radius*y*Te,V=Fu(z+.75*vt),X=Fu(z+.75*vt+w*gu(V)),Y=Mi(),K=Ft.hideScale>0?Rn(Te,Ft.hideScale):.9,ie=mo(s.length,{inner:X,shown:.95*Math.max(Kr,K)*Y,hidden:Ft.hideScale>0?Rn(Te,2/3*Ft.hideScale)*ki():0,spacing:vt/Te+2*w,fits:function(G){var ce=vt+2*w*gu(G);return 2*Math.PI*Bi(G)/ce}});return ie.length===0?null:{hub:u.sim,slots:ho(u.sim,s,ie.map(function(G){return G.count})),radii:ie.map(function(G){return G.radius}),world:ie.map(function(){return 0})}}function Mi(){return Math.max(Math.min(te,ne)/2-Math.min(_t,te/2,ne/2),1)}function ki(){var u=Math.min(_t,te/2,ne/2);return Math.max(Math.hypot(te/2-u,ne/2-u),1)}function Kn(){if(!ge||!(W.k>0)){J.focusRing(null,null,[]);return}for(var u=0;u<ge.radii.length;u++)ge.world[u]=ge.radii[u]/W.k;J.focusRing(ge.hub,ge.slots,ge.world)}function Ii(){if(qe){qe=!1;var u=ve!==null?xi:qr*(B.mix?B.mix.amount:1),s=!!ge&&W.k>0;if(!(u===0&&Hn&&!s)){Ut.clear(),ve!==null?Ut.set(ve,1):u>0&&jo(me,B.cx,B.cy,bi,Ut);for(var p=0,y=0;y<Ue.links.length;y++){var w=Ue.links[y],z=null;s&&(w.source===ge.hub?z=ge.slots.get(w.target.id):w.target===ge.hub&&(z=ge.slots.get(w.source.id)));var V=z?ge.world[z.ring]:fo(at,u,Ut.get(w.source.id)||0,Ut.get(w.target.id)||0);tn[y]=V,p=Math.max(p,Math.abs(V-st[y]))}if(p>r*Math.max(at,1)){var X=st;st=tn,tn=X,Hn=u===0&&!s,zr.distance(function(Y,K){return st[K]}),Ot(o)}}}}var Pi=T?Math.max(0,m(T.revealFade,600)):0,Qn=!1,dn=[],mn=null,Jn=0,Le=null,Wt=!1,Re=null,yt=null;function Ni(u,s){return typeof u=="string"?u:typeof u=="function"?u(s):u&&typeof u=="object"?u[s]:null}function At(u){return!!u&&isFinite(u.x)&&isFinite(u.y)}function Gi(){for(var u=0,s=0,p=0,y=0;y<Ce.length;y++)At(Ce[y])&&(u+=Ce[y].x,s+=Ce[y].y,p++);return p>0?[u/p,s/p]:null}function Ui(u,s,p,G){if(u.vx=0,u.vy=0,!At(u)){if(G){var w=ct(te/2,ne/2);if(isFinite(w[0])&&isFinite(w[1])){var z=Math.random()*2*Math.PI,V=1/Math.max(W.k,1e-9);u.x=w[0]+Math.cos(z)*V,u.y=w[1]+Math.sin(z)*V;return}}var X=s!=null&&Me(s)?it.get(s):null;if(!At(X)){X=null;for(var Y=0;Y<_e.links.length&&!X;Y++){var K=_e.links[Y],ie=K.source===u?K.target:K.target===u?K.source:null;ie&&Me(ie.id)&&At(ie)&&(X=ie)}}var G=Gi(),ce,we,Ee,Se;if(X)we=X.x,Ee=X.y,ce=G?Math.atan2(Ee-G[1],we-G[0]):Math.random()*2*Math.PI,(!G||Math.hypot(we-G[0],Ee-G[1])<1)&&(ce=Math.random()*2*Math.PI),ce+=(Math.random()-.5)*(Math.PI/1.5),Se=X.radius+u.radius+4;else{var Ze=rn();we=G?G[0]:0,Ee=G?G[1]:0,ce=Math.random()*2*Math.PI,Se=isFinite(Ze.minX)?Math.hypot(Ze.maxX-Ze.minX,Ze.maxY-Ze.minY)/2+Math.max(at,30):Math.random()*10}if(u.x=we+Math.cos(ce)*Se,u.y=Ee+Math.sin(ce)*Se,p&&X){var dt=Math.max(.6*at,3*(X.radius+u.radius))/1.5;u.vx=Math.cos(ce)*dt,u.vy=Math.sin(ce)*dt}}}function Oi(){var u=J.alpha();J.stop(),Ue=Xr(),Ce=Ue.nodes,me=Zt.filter(function(s){return Me(s.sim.id)}),Ie=nu.filter(function(s){return Me(s.source.sim.id)&&Me(s.target.sim.id)}),Et.nodes=me,Et.links=Ie,J=cr(D,Ue,Hr),J.stop(),J.alpha(Math.max(u,.3)),zr=J.force("link"),st=Ue.links.map(function(){return at}),tn=st.slice(),Hn=!0,an=Rr(me,Ie,ve),ge=bu(ft()),Kn(),sn(),Pe=null,qe=!0,oe=!0}function Wi(){if(dn.length!==0){var u=dn;if(dn=[],Be!==null){for(var s=0,p=0;p<u.length;p++)for(var y=u[p].ids,w=0;w<y.length;w++){var z=y[w],V=it.get(z);if(!(!V||Be.has(z))){var X=!!u[p].pop;Ui(V,Ni(u[p].from,z),X,!!u[p].centre),Be.add(z);var Y=lt.get(z);Y.revealMs=Math.max(0,m(u[p].fade,Pi)),Y.revealPop=X,Y.reveal=Y.revealMs>0?0:1,Y.highlight=0,Y.reveal<1&&(Qn=!0),s++}}s!==0&&Oi()}}}function Xi(u){var s=1.70158,p=u-1;return Math.max(0,1+(s+1)*p*p*p+s*p*p)}function Hi(u){if(!Qn)return!1;for(var s=!1,p=0;p<me.length;p++){var y=me[p];y.reveal>=1||(y.reveal=y.revealMs>0?Math.min(1,y.reveal+u/y.revealMs):1,y.reveal<1&&(s=!0))}return Qn=s,!0}var Je=null;function xu(){Je&&Je!==Ke&&Je!==he&&(Je.fx=null,Je.fy=null),Je=null}function zi(u){Wt=!1;var s=mn!==null&&Me(mn)?it.get(mn):null;if(!s||!At(s)||!Xe||q||!(Jn>0)||s===Ke||s===he){xu();return}Je!==s&&xu(),Je=s;var p=Xe[0],y=Xe[1];Le&&(p=te/2+Le[0]*Math.tanh((p-te/2)/Le[0]),y=ne/2+Le[1]*Math.tanh((y-ne/2)/Le[1]));var w=ct(p,y),z=w[0]-s.x,V=w[1]-s.y,X=Math.hypot(z,V);if(isFinite(X)&&X>=.5){var Y=X*(1-Math.pow(.96,u/16.666666666666668)),K=Jn*u/1e3/Math.max(W.k,1e-9),ie=Math.min(X,Y,K);s.x+=z/X*ie,s.y+=V/X*ie,Wt=!0}if(Le){var G=nt(B,s.x*W.k+W.x,s.y*W.k+W.y),ce=j(G.x,te/2-Le[0],te/2+Le[0]),we=j(G.y,ne/2-Le[1],ne/2+Le[1]);if(ce!==G.x||we!==G.y){var Ee=ct(ce,we);isFinite(Ee[0])&&isFinite(Ee[1])&&(s.x=Ee[0],s.y=Ee[1],Wt=!0)}}if(s.fx=s.x,s.fy=s.y,!!Wt){Pe=null,qe=!0,oe=!0;for(var Se=0;Se<Ie.length;Se++)if(Ie[Se].source.sim===s||Ie[Se].target.sim===s){Ot(.05);break}}}function ji(){if(on.length!==0){var u=on;on=[];for(var s=0;s<u.length;s++)try{T.onHover(u[s])}catch(p){console.error("[Graph] Director error:",p)}}}var Yi={nodes:function(){return _e.nodes.map(function(u){return{id:u.id,text:u.text,tag:u.tag,external:u.external}})},links:function(){return _e.links.map(function(u){return[u.source.id,u.target.id]})},isRevealed:function(u){return it.has(u)&&Me(u)},reveal:function(u,s,p){dn.push({ids:[].concat(u||[]),from:s,fade:p&&p.fade,pop:!!(p&&p.pop),centre:!!(p&&p.centre)}),oe=!0},follow:function(u,s,p){mn=u??null,Jn=m(s,120);var y=Array.isArray(p)?p[0]:p,w=Array.isArray(p)?p[1]:p;Le=y>0&&w>0?[y/2,w/2]:null,oe=!0},lensOutside:function(u){if(!u)Re=null;else{var s=Array.isArray(u.box)?u.box[0]:u.box,p=Array.isArray(u.box)?u.box[1]:u.box;Re={box:s>0&&p>0?[s/2,p/2]:null,pull:j(m(u.pull,Pn),0,.9)}}Pe=null,Du(),oe=!0},setStableFit:function(u){uu=!!u,Pe=null,oe=!0},pinLabel:function(u,s){var p=lt.get(u);p&&(p.labelPin=s===!1?0:typeof s=="number"?j(s,0,1):1,oe=!0)},positions:function(){for(var u={},s=0;s<Ce.length;s++)At(Ce[s])&&(u[Ce[s].id]=[Ce[s].x,Ce[s].y]);return u},hovered:function(){return ve}},Zn=!1,hn=performance.now();function Eu(u){if(!Zn){var s=j((u||performance.now())-hn,0,50);if(hn=u||performance.now(),T&&ji(),Si(s)&&(oe=!0,qe=!0),T&&(Wi(),Hi(s)&&(oe=!0),zi(s)),he&&q){var p=ct(q.last[0],q.last[1]),y=Math.hypot(p[0]-he.x,p[1]-he.y);y>c/Math.max(W.k,1e-9)&&(jn=hn,Ot(.3)),he.fx=he.x=p[0],he.fy=he.y=p[1],Pe=null,He=[p[0],p[1]],J.focusCentre(He),oe=!0}var w=!1;if(wi(),Kn(),ve!==null||he){var z=hn-jn,V=sr(z,gi,$r),X=he?V:sr(z,Fi,$r);J.settle(V,X);var Y=l/Math.max(W.k,1e-9);w=V===0&&X===0&&!J.focusOutOfBounds(Y)&&!J.focusOffRing(Y)}else J.settle(1,1);if(!w&&J.alpha()>=J.alphaMin()&&(J.tick(),Pe=null,oe=!0,qe=!0),On&&(On=!1,Ai(),oe=!0),oe||su){oe=!1,zo(me,W,B,Ft);for(var K=0;K<me.length;K++){var ie=me[K].reveal;ie>=1||(me[K].screen.visibility*=ye(0,1,ie),me[K].revealPop&&(me[K].screen.scale*=Xi(ie)))}se==="scroll"?lu&&Qe(Li()):(ve!==null||Wt&&pt)&&Xe&&!q&&Qe($n(Xe));var G=Vr>0?s/Vr:1,ce=ve!==null?1:0;ln=zt(ln,ce,G),su=Yo(me,Ie,G)||ln!==ce,Et.hoveredId=ve,Et.hoverAmount=ye(0,1,ln),qn.x=B.cx,qn.y=B.cy,Et.labelOpacity=ye(0,1,Jt),qo(Et,_u),ke.render(_u)}Ii(),requestAnimationFrame(Eu)}}if(T&&typeof T.attach=="function")try{T.attach(Yi)}catch(u){console.error("[Graph] Director error:",u)}return Eu(),function(){Zn=!0,J.stop(),ae.removeEventListener("pointerdown",du),ae.removeEventListener("pointermove",mu),ae.removeEventListener("pointerup",fn),ae.removeEventListener("pointercancel",fn),ae.removeEventListener("pointerleave",hu),window.removeEventListener("pointermove",pu),document.documentElement.removeEventListener("mouseleave",vu),ke.destroy()}}var pe=[],Q=[],be=0,de=0;function jt(){for(var E=0;E<pe.length;E++)pe[E]();pe=[]}function Tn(){de++;for(var E=0;E<Q.length;E++)Q[E]();Q=[]}var Ye=[],Bt=[],Yt=null,Vt=null,$t=null;function ri(E,Z){for(var O=E.composedPath?E.composedPath():[E.target],T=0;T<O.length;T++)if(O[T].matches&&O[T].matches(Z))return!0;return!1}function Ln(){Tn();for(var E=0;E<Ye.length;E++){Ye[E].classList.remove("active");var Z=Ye[E].closest(".sidebar");Z&&(Z.style.zIndex="")}}function Mt(){for(var E=0;E<Ye.length;E++)if(Ye[E].classList.contains("active"))return!0;return!1}function wn(){Tn();for(var E=de,Z=_(),O=0;O<Ye.length;O++){var T=Ye[O];T.classList.add("active");var Ne=T.closest(".sidebar");Ne&&(Ne.style.zIndex="1");var Ve=T.querySelector(".global-graph-container");Ve&&(function(ht){L(ht,Z,void 0).then(function(ue){E!==de?ue():Q.push(ue)}).catch(function(ue){console.error("[Graph] Global render error:",ue)})})(Ve)}}function Lr(){Mt()?Ln():wn()}function wr(){jt();var E=++be,Z=_();re(Z);for(var O=document.querySelectorAll(".graph-container"),T=0;T<O.length;T++)(function(Ne){L(Ne,Z,E).then(function(Ve){E===be&&pe.push(Ve)}).catch(function(Ve){console.error("[Graph] Local render error:",Ve)})})(O[T])}function qt(E){var Z=E.detail?E.detail.url:_();if(re(tt(Z)),wr(),Ye=Array.from(document.querySelectorAll(".global-graph-outer")),$t)for(var O=0;O<Bt.length;O++)Bt[O].removeEventListener("click",$t);Bt=Array.from(document.querySelectorAll(".global-graph-icon")),$t=function(){Lr()};for(var O=0;O<Bt.length;O++)Bt[O].addEventListener("click",$t);Yt&&document.removeEventListener("click",Yt),Yt=function(T){Mt()&&!ri(T,".global-graph-container, .global-graph-icon")&&Ln()},document.addEventListener("click",Yt),Vt&&document.removeEventListener("keydown",Vt),Vt=function(T){if(T.key==="Escape"){Mt()&&Ln();return}T.key==="g"&&(T.ctrlKey||T.metaKey)&&!T.shiftKey&&(T.preventDefault(),Lr())},document.addEventListener("keydown",Vt),Mt()&&wn()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){qt({detail:{url:_()}})}):qt({detail:{url:_()}}),document.addEventListener("prenav",function(){jt(),Tn()}),document.addEventListener("nav",qt),document.addEventListener("render",qt),document.addEventListener("themechange",I),window.quartzGraph={version:1,render:function(E,Z,O){return L(E,Z,void 0,O||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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