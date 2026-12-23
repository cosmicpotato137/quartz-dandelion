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
var graph_inline_default = 'var qi=Object.defineProperty;var Ki=(e,t,r)=>t in e?qi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var pn=(e,t,r)=>Ki(e,typeof t!="symbol"?t+"":t,r);var Qa=Object.hasOwnProperty;var wu,le,Bu,Qi,et,Ru,Mu,ku,tr,vn,Xt,Iu,or,rr,ur,Ji,Pu={},Fn=[],Zi=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,bn=Array.isArray;function ze(e,t){for(var r in t)e[r]=t[r];return e}function ir(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function nr(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Bu,__i:-1,__u:0};return a==null&&le.vnode!=null&&le.vnode(i),i}function Rt(e){return e.children}function _n(e,t){this.props=e,this.context=t}function Ct(e,t){if(t==null)return e.__?Ct(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Ct(e):null}function ea(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=ze({},t);i.__v=t.__v+1,le.vnode&&le.vnode(i),Ou(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??Ct(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,ra(o,i,a),t.__e=t.__=null,i.__e!=r&&Nu(i)}}function Nu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Nu(e)}function Su(e){(!e.__d&&(e.__d=!0)&&et.push(e)&&!gn.__r++||Ru!=le.debounceRendering)&&((Ru=le.debounceRendering)||Mu)(gn)}function gn(){try{for(var e,t=1;et.length;)et.length>t&&et.sort(ku),e=et.shift(),t=et.length,ea(e)}finally{et.length=gn.__r=0}}function Gu(e,t,r,o,a,i,l,s,n,d,m){var D,f,_,F,v,x,R,S=o&&o.__k||Fn,U=t.length;for(n=ta(r,t,S,n,U),D=0;D<U;D++)(_=r.__k[D])!=null&&(f=_.__i!=-1&&S[_.__i]||Pu,_.__i=D,x=Ou(e,_,f,a,i,l,s,n,d,m),F=_.__e,_.ref&&f.ref!=_.ref&&(f.ref&&ar(f.ref,null,_),m.push(_.ref,_.__c||F,_)),v==null&&F!=null&&(v=F),(R=!!(4&_.__u))||f.__k===_.__k?(n=Uu(_,n,e,R),R&&f.__e&&(f.__e=null)):typeof _.type=="function"&&x!==void 0?n=x:F&&(n=F.nextSibling),_.__u&=-7);return r.__e=v,n}function ta(e,t,r,o,a){var i,l,s,n,d,m=r.length,D=m,f=0;for(e.__k=new Array(a),i=0;i<a;i++)(l=t[i])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[i]=nr(null,l,null,null,null):bn(l)?l=e.__k[i]=nr(Rt,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[i]=nr(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[i]=l,n=i+f,l.__=e,l.__b=e.__b+1,s=null,(d=l.__i=na(l,r,n,D))!=-1&&(D--,(s=r[d])&&(s.__u|=2)),s==null||s.__v==null?(d==-1&&(a>m?f--:a<m&&f++),typeof l.type!="function"&&(l.__u|=4)):d!=n&&(d==n-1?f--:d==n+1?f++:(d>n?f--:f++,l.__u|=4))):e.__k[i]=null;if(D)for(i=0;i<m;i++)(s=r[i])!=null&&(2&s.__u)==0&&(s.__e==o&&(o=Ct(s)),Hu(s,s));return o}function Uu(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=Uu(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Ct(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function na(e,t,r,o){var a,i,l,s=e.key,n=e.type,d=t[r],m=d!=null&&(2&d.__u)==0;if(d===null&&s==null||m&&s==d.key&&n==d.type)return r;if(o>(m?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((d=t[l=a>=0?a--:i++])!=null&&(2&d.__u)==0&&s==d.key&&n==d.type)return l}return-1}function Tu(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||Zi.test(t)?r:r+"px"}function Dn(e,t,r,o,a){var i,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Tu(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Tu(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Iu,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[Xt]=o[Xt]:(r[Xt]=or,e.addEventListener(t,i?ur:rr,i)):e.removeEventListener(t,i?ur:rr,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Lu(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[vn]==null)t[vn]=or++;else if(t[vn]<r[Xt])return;return r(le.event?le.event(t):t)}}}function Ou(e,t,r,o,a,i,l,s,n,d){var m,D,f,_,F,v,x,R,S,U,G,g,k,E,h,b,C=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),i=[s=t.__e=r.__e]),(m=le.__b)&&m(t);e:if(typeof C=="function"){D=l.length;try{if(S=t.props,U=C.prototype&&C.prototype.render,G=(m=C.contextType)&&o[m.__c],g=m?G?G.props.value:m.__:o,r.__c?R=(f=t.__c=r.__c).__=f.__E:(U?t.__c=f=new C(S,g):(t.__c=f=new _n(S,g),f.constructor=C,f.render=oa),G&&G.sub(f),f.state||(f.state={}),f.__n=o,_=f.__d=!0,f.__h=[],f._sb=[]),U&&f.__s==null&&(f.__s=f.state),U&&C.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=ze({},f.__s)),ze(f.__s,C.getDerivedStateFromProps(S,f.__s))),F=f.props,v=f.state,f.__v=t,_)U&&C.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),U&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(U&&C.getDerivedStateFromProps==null&&S!==F&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(S,g),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(S,f.__s,g)===!1){t.__v!=r.__v&&(f.props=S,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(M){M&&(M.__=t)}),Fn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&l.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(S,f.__s,g),U&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(F,v,x)})}if(f.context=g,f.props=S,f.__P=e,f.__e=!1,k=le.__r,E=0,U)f.state=f.__s,f.__d=!1,k&&k(t),m=f.render(f.props,f.state,f.context),Fn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,k&&k(t),m=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++E<25);f.state=f.__s,f.getChildContext!=null&&(o=ze(ze({},o),f.getChildContext())),U&&!_&&f.getSnapshotBeforeUpdate!=null&&(x=f.getSnapshotBeforeUpdate(F,v)),h=m!=null&&m.type===Rt&&m.key==null?Xu(m.props.children):m,s=Gu(e,bn(h)?h:[h],t,r,o,a,i,l,s,n,d),f.base=t.__e,t.__u&=-161,f.__h.length&&l.push(f),R&&(f.__E=f.__=null)}catch(M){if(l.length=D,t.__v=null,n||i!=null){if(M.then){for(t.__u|=n?160:128;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;i!=null&&(i[i.indexOf(s)]=null),t.__e=s}else if(i!=null)for(b=i.length;b--;)ir(i[b])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),M.then||Wu(t),le.__e(M,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):s=t.__e=ua(r.__e,t,r,o,a,i,l,n,d);return(m=le.diffed)&&m(t),128&t.__u?void 0:s}function Wu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Wu))}function ra(e,t,r){for(var o=0;o<r.length;o++)ar(r[o],r[++o],r[++o]);le.__c&&le.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){le.__e(i,a.__v)}})}function Xu(e){return typeof e!="object"||e==null||e.__b>0?e:bn(e)?e.map(Xu):e.constructor!==void 0?null:ze({},e)}function ua(e,t,r,o,a,i,l,s,n){var d,m,D,f,_,F,v,x=r.props||Pu,R=t.props,S=t.type;if(S=="svg"?a="http://www.w3.org/2000/svg":S=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((_=i[d])&&"setAttribute"in _==!!S&&(S?_.localName==S:_.nodeType==3)){e=_,i[d]=null;break}}if(e==null){if(S==null)return document.createTextNode(R);e=document.createElementNS(a,S,R.is&&R),s&&(le.__m&&le.__m(t,i),s=!1),i=null}if(S==null)x===R||s&&e.data==R||(e.data=R);else{if(i=S=="textarea"&&R.defaultValue!=null?null:i&&wu.call(e.childNodes),!s&&i!=null)for(x={},d=0;d<e.attributes.length;d++)x[(_=e.attributes[d]).name]=_.value;for(d in x)_=x[d],d=="dangerouslySetInnerHTML"?D=_:d=="children"||d in R||d=="value"&&"defaultValue"in R||d=="checked"&&"defaultChecked"in R||Dn(e,d,null,_,a);for(d in R)_=R[d],d=="children"?f=_:d=="dangerouslySetInnerHTML"?m=_:d=="value"?F=_:d=="checked"?v=_:s&&typeof _!="function"||x[d]===_||Dn(e,d,_,x[d],a);if(m)s||D&&(m.__html==D.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[];else if(D&&(e.innerHTML=""),Gu(t.type=="template"?e.content:e,bn(f)?f:[f],t,r,o,S=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,l,i?i[0]:r.__k&&Ct(r,0),s,n),i!=null)for(d=i.length;d--;)ir(i[d]);s&&S!="textarea"||(d="value",S=="progress"&&F==null?e.removeAttribute("value"):F!=null&&(F!==e[d]||S=="progress"&&!F||S=="option"&&F!=x[d])&&Dn(e,d,F,x[d],a),d="checked",v!=null&&v!=e[d]&&Dn(e,d,v,x[d],a))}return e}function ar(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){le.__e(a,r)}}function Hu(e,t,r){var o,a;if(le.unmount&&le.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||ar(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){le.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Hu(o[a],t,r||typeof e.type!="function");r||ir(e.__e),e.__c=e.__=e.__e=void 0}function oa(e,t,r){return this.constructor(e,r)}wu=Fn.slice,le={__e:function(e,t,r,o){for(var a,i,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(s){e=s}throw e}},Bu=0,Qi=function(e){return e!=null&&e.constructor===void 0},_n.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ze({},this.state),typeof e=="function"&&(e=e(ze({},r),this.props)),e&&ze(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Su(this))},_n.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Su(this))},_n.prototype.render=Rt,et=[],Mu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,ku=function(e,t){return e.__v.__b-t.__v.__b},gn.__r=0,tr=Math.random().toString(8),vn="__d"+tr,Xt="__a"+tr,Iu=/(PointerCapture)$|Capture$/i,or=0,rr=Lu(!1),ur=Lu(!0),Ji=0;function tt(e){let t=sa(la(e,"index"),!0);return t.length===0?"/":t}function zu(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function lr(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function St(e,t){let r=t??lr(),o=e.startsWith("/")?e:"/"+e;return r+o}function aa(e,t){return e===t||e.endsWith("/"+t)}function la(e,t){return aa(e,t)&&(e=e.slice(0,-t.length)),e}function sa(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function ju(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Yu(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function xn(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function mt(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function j(e,t,r){return Math.min(r,Math.max(t,e))}function Fe(e,t,r){return e+(t-e)*r}function ye(e,t,r){let o=j((r-e)/(t-e),0,1);return o*o*(3-2*o)}function ca(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var Zu=8;function fa(e,t,r,o=Zu){let a=t,i=r,l=-1,s=-1;for(let n=0;n<r;n++){let d=n*t*4;for(let m=0;m<t;m++)e[d+m*4+3]<=o||(m<a&&(a=m),m>l&&(l=m),n<i&&(i=n),s=n)}return l<0?null:{x:a,y:i,width:l-a+1,height:s-i+1}}var da=4096*4096;function eo(e,t,r=1){let o=j(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>da;)a/=2;return a}function ma(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Vu(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var ha={disc:.9,diamond:1},pa=.98;function Da(e,t,r,o,a=Zu){let i=fa(e,t,r,a);if(!i)return null;let l=i.x+i.width/2,s=i.y+i.height/2,n=0,d=0;for(let m=i.y;m<i.y+i.height;m++){let D=m*t*4,f=Math.abs(m+.5-s)+.5;for(let _=i.x;_<i.x+i.width;_++){if(e[D+_*4+3]<=a)continue;d++;let F=Math.abs(_+.5-l)+.5,v=o==="diamond"?F+f:Math.hypot(F,f);v>n&&(n=v)}}return{bounds:i,cover:d/(i.width*i.height),reach:n}}function va(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*ha[e.shape]}var En=128;function to(e,t,r={shape:"disc",ring:0}){let o=ma(e),a=o?o[0]/o[1]:1,i=a>=1?En:Math.max(1,Math.round(En*a)),l=a>=1?Math.max(1,Math.round(En/a)):En,s={x:0,y:0,width:i,height:l},n=Vu(i,l,{willReadFrequently:!0}),d=Vu(t,t);if(!n||!d)return null;try{n[1].drawImage(e,0,0,i,l)}catch{return null}let m=null;try{m=Da(n[1].getImageData(0,0,i,l).data,i,l,r.shape)}catch{}let D,f,_;if(m&&m.cover<pa&&m.reach>0)D=t/2*va(r)/m.reach,f=m.bounds.x+m.bounds.width/2,_=m.bounds.y+m.bounds.height/2;else{let F=ca(m?m.bounds:s);D=t/F.width,f=F.x+F.width/2,_=F.y+F.height/2}try{d[1].drawImage(e,t/2-f*D,t/2-_*D,i*D,l*D)}catch{return null}return d[0]}var _a={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function $u(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=_a[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var qu=512;function Ku(e){return String(Math.round(e*1e3)/1e3)}function Fa(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,i=e.slice(o,a),l=new Map;for(let f of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))l.set(f[1].toLowerCase(),f[2]??f[3]??"");let s=$u(l.get("width")),n=$u(l.get("height"));if(s!==null&&n!==null)return e;let d=(l.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),m=d.length===4&&d.every(Number.isFinite)&&d[2]>0&&d[3]>0?d[2]/d[3]:null;m!==null?s!==null?n=s/m:n!==null?s=n*m:(s=m>=1?qu:qu*m,n=s/m):(s=s??300,n=n??150);let D=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Ku(s)}" height="${Ku(n)}"`);return e.slice(0,o)+D+e.slice(a)}function ga(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function ba(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(ga(e,r.type)){let o=Fa(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function Qu(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var Ju=new Map;function no(e){let t=Ju.get(e);return t||(t=ba(e).then(r=>Qu(r,!1),()=>Qu(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),Ju.set(e,t)),t}function xa(e,t,r){let o=e.map((m,D)=>D).sort((m,D)=>(t[D]??0)-(t[m]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),l=0,s=0,n=0,d=0;for(let m of o){let D=e[m]??0,f=t[m]??0;l>0&&l+D>r&&(s+=n,l=0,n=0),a[m]=l,i[m]=s,l+=D,n=Math.max(n,f),d=Math.max(d,l)}return{x:a,y:i,width:d,height:s+n}}var Ea=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function ya(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function ro(e,t,r){let o=[],a=[],i=0;for(let l of e){let s=a.length>0&&l.spaced?r+l.width:l.width;a.length>0&&i+s>t?(o.push(a),a=[l],i=l.width):(a.push(l),i+=s)}return a.length>0&&o.push(a),o}function Aa(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let l of e.split(/\\s+/)){if(l==="")continue;let s=[];if(r(l)<=t)s.push(l);else for(let n of l.match(Ea)??[l])r(n)<=t?s.push(n):s.push(...ya(n));s.forEach((n,d)=>o.push({text:n,width:r(n),spaced:d===0}))}if(o.length===0)return[e];let a=r(" "),i=ro(o,t,a);if(i.length>1){let l=0,s=0;for(let m of o)l+=m.width,s=Math.max(s,m.width);let n=Math.max(s,l/i.length),d=t;for(let m=0;m<20&&d-n>.25;m++){let D=(n+d)/2,f=ro(o,D,a);f.length<=i.length?(i=f,d=D):n=D}}return i.map(l=>l.map((s,n)=>n>0&&s.spaced?" "+s.text:s.text).join(""))}var yn=4;function uo(e,t,r,o,a,i=2,l=0){let s=document.createElement("canvas"),n=s.getContext("2d");if(!n)throw new Error("2D canvas unavailable for graph labels");let d=Math.min(4,Math.max(1,i)*Math.max(o,1)),m=null;for(;;){let D=t*d;n.font=`${D}px ${r}`;let f=n.measureText("Mg"),_=f.fontBoundingBoxAscent||D*.8,F=f.fontBoundingBoxDescent||D*.25,v=Math.ceil(_+F),x=Math.min(v,Math.ceil(D*1.2)),R=E=>n.measureText(E).width;m??(m=e.map(E=>Aa(E,l*d,R)));let S=m.map(E=>E.map(h=>Math.ceil(R(h)))),U=S.map(E=>Math.max(0,...E)),G=m.map(E=>v+(E.length-1)*x),g=xa(U.map(E=>E+2*yn),G.map(E=>E+2*yn),a);if((g.width>a||g.height>a)&&d>.25){d*=.75;continue}s.width=j(g.width,1,a),s.height=j(g.height,1,a),n.font=`${D}px ${r}`,n.fillStyle="#fff",n.textBaseline="alphabetic";let k=m.map((E,h)=>{let b=(g.x[h]??0)+yn,C=(g.y[h]??0)+yn,M=U[h]??0,J=G[h]??0;return E.forEach((O,I)=>{let ee=Math.round((M-(S[h]?.[I]??M))/2);n.fillText(O,b+ee,C+I*x+_)}),{u0:b/s.width,v0:C/s.height,u1:(b+M)/s.width,v1:(C+J)/s.height,w:M/d,h:J/d}});return{canvas:s,rects:k}}}var An={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:44,hoverLinkSlack:14,hoverShift:1,hoverFade:250},oo={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function sr(e){return(Math.pow(.01,1-j(e,0,1))-.01)/(1-.01)}function io(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function ao(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function lo(e,t){return j(Math.log2(e)+1-t,0,1)}function fo(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:l}=e,s=e.hideTags===!0,n=e.showTags&&!s,d=h=>s&&h!==o&&h.startsWith("tags/"),m=[],D=new Set,f=new Set,_=new Set([...t.keys()].filter(h=>!d(h)));function F(h,b){let C=h+`\n`+b;h===b||D.has(C)||(D.add(C),m.push({source:h,target:b}))}t.forEach((h,b)=>{if(_.has(b)){for(let C of h.links??[]){let M=tt(C);_.has(M)&&F(b,M)}if(n)for(let C of h.tags??[]){if(i.includes(C))continue;let M=tt("tags/"+C);f.add(M),F(b,M)}}});let v=new Map;for(let h in r){let b=tt(h);if(_.has(b))for(let C of r[h]??[])!C||typeof C.url!="string"||(v.has(C.url)||v.set(C.url,C.text||C.url),F(b,C.url))}let x=new Map;for(let h of m)x.set(h.source,(x.get(h.source)??0)+1),x.set(h.target,(x.get(h.target)??0)+1);let R=new Set;if(a>=0){let h=[o],b=new Set([o]);for(let C=0;C<=a&&h.length>0;C++){let M=[];for(let J of h){R.add(J);for(let O of m)O.source===J&&!b.has(O.target)&&(b.add(O.target),M.push(O.target)),O.target===J&&!b.has(O.source)&&(b.add(O.source),M.push(O.source))}h=M}}else _.forEach(h=>R.add(h)),f.forEach(h=>R.add(h)),v.forEach((h,b)=>R.add(b));let S=e.linkImages??{},U=e.imageSize??1,G=h=>{let b=Object.prototype.hasOwnProperty.call(S,h)?S[h]:void 0;return typeof b=="string"&&b!==""?b:void 0},g=[],k=new Map;R.forEach(h=>{let b=v.has(h),C=!b&&h.startsWith("tags/"),M=b?v.get(h)??h:C?"#"+h.substring(5):t.get(h)?.title||h,J=G(h),O=ao(x.get(h)??0,l),I={id:h,text:M,external:b,tag:C,radius:J?O*U:O};J&&(I.image=J),g.push(I),k.set(h,I)});let E=[];for(let h of m){let b=k.get(h.source),C=k.get(h.target);b&&C&&E.push({source:b,target:C})}return{nodes:g,links:E,linkKeys:D}}function mo(e,t,r,o){return e*(1-t*Math.max(r,o))}function Ca(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function so(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,l)=>{o[l]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,l)=>o[l]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function co(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(s=>{let n=e();return n.initialize?.(s,o),n})}let l=(s=>{for(let n of a)n(s)});return l.initialize=(s,n)=>{t=s,n&&(o=n),i()},l.setGroups=s=>{r=s,i()},l}function Ra(e){let t=[],r=new Set,o=null,a=(i=>{let l=e*i;for(let s of t){let n=o!==null&&r.has(s.id)?o:null;s.vx=(s.vx??0)+((n?n[0]:0)-(s.x??0))*l,s.vy=(s.vy??0)+((n?n[1]:0)-(s.y??0))*l}});return a.initialize=i=>{t=i},a.setFocus=(i,l)=>{r=i,o=i.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function cr(e,t,r){return e>t?r>0?1-ye(t,t+r,e):0:1}function Sa(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let l of e){let s=t.has(l.id)?r:o;l.vx=(l.vx??0)*s,l.vy=(l.vy??0)*s}});return a.initialize=i=>{e=i},a.setFactors=(i,l,s)=>{t=i,r=j(l,0,1),o=j(s,0,1)},a}function Ta(e=.25){let t=[],r=new Set,o=null,a=[0,0],i=s=>{if(a[0]=0,a[1]=0,!o||s.fx!=null||!r.has(s.id))return a;let n=s.x??0,d=s.y??0;return a[0]=j(n,o[0],o[2])-n,a[1]=j(d,o[1],o[3])-d,a},l=(s=>{if(o)for(let n of t){let[d,m]=i(n);d!==0&&(n.vx=(n.vx??0)+d*e),m!==0&&(n.vy=(n.vy??0)+m*e)}});return l.initialize=s=>{t=s},l.setBounds=(s,n)=>{r=s,o=s.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},l.outside=(s=0)=>{if(!o)return!1;for(let n of t){let[d,m]=i(n);if(Math.abs(d)>s||Math.abs(m)>s)return!0}return!1},l}function ho(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),i=Math.max(t.shown,a),l=m=>Math.max(1,Math.floor(t.fits(m))||0);if(l(i)>=e){let m=a,D=i;if(l(m)>=e)return[{radius:m,count:e}];for(let f=0;f<30;f++){let _=(m+D)/2;l(_)>=e?D=_:m=_}return[{radius:D,count:e}]}let s=[{radius:i,count:l(i)}],n=e-s[0].count,d=Math.max(i+o,t.hidden||0);for(;n>0;){let m=Math.min(n,Math.max(1,Math.floor(2*Math.PI*d/o)));s.push({radius:d,count:m}),n-=m,d+=o}return s}function po(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,l=e.y??0,s=t.map(F=>({id:F.id,theta:Math.atan2((F.y??0)-l,(F.x??0)-i)})).sort((F,v)=>F.theta-v.theta),n=r.filter(F=>F>0),d=n.reduce((F,v)=>F+v,0),m=[];n.forEach((F,v)=>{for(let x=0;x<F;x++)m.push({at:(x+(v+.5)/n.length)/F,ring:v})});for(let F=d;F<a;F++)m.push({at:(F-d+.5)/Math.max(a-d,1),ring:n.length-1});m.sort((F,v)=>F.at-v.at);let D=0,f=0;s.forEach((F,v)=>{let x=2*Math.PI*m[v].at;D+=Math.cos(F.theta-x),f+=Math.sin(F.theta-x)});let _=Math.hypot(D,f)>1e-9?Math.atan2(f,D):0;return s.forEach((F,v)=>{o.set(F.id,{angle:_+2*Math.PI*m[v].at,ring:Math.max(m[v].ring,0)})}),o}function La(e=.1){let t=[],r=null,o=null,a=[],i=[0,0],l=n=>{i[0]=0,i[1]=0;let d=r&&o&&n.fx==null?o.get(n.id):void 0;if(!d||!r)return i;let m=a[d.ring]??a[0]??0;return i[0]=(r.x??0)+Math.cos(d.angle)*m-(n.x??0),i[1]=(r.y??0)+Math.sin(d.angle)*m-(n.y??0),i},s=(n=>{if(!(!r||!o))for(let d of t){let[m,D]=l(d);m!==0&&(d.vx=(d.vx??0)+m*e),D!==0&&(d.vy=(d.vy??0)+D*e)}});return s.initialize=n=>{t=n},s.setRing=(n,d,m)=>{let D=n&&d&&d.size>0&&m.length>0&&m.every(f=>Number.isFinite(f)&&f>=0);r=D?n:null,o=D?d:null,a=D?m:[]},s.outside=(n=0)=>{if(!r||!o)return!1;for(let d of t){let[m,D]=l(d);if(Math.hypot(m,D)>n)return!0}return!1},s}function fr(e,t,r){let o=so(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((v,x)=>o[x]),i=co(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=Ra(r.centreStrength),s=new Set,n=co(()=>e.forceCollide(v=>Math.max(60,v.radius)).strength(.5)),d=Sa(),m=La(),D=Ta(),f=null,_=new Set,F=e.forceSimulation(t.nodes).force("charge",i).force("centre",l).force("link",a).force("collide",n).force("settle",d).force("ring",m).force("bounds",D);return F.isolate=(v,x=!0)=>{s=v,l.setFocus(s,null),d.setFactors(s,1,1),D.setBounds(s,f);let R=x?v:new Set;if(R.size===_.size&&[...R].every(U=>_.has(U)))return;_=R;let S=Ca(t.nodes,_);i.setGroups(S),n.setGroups(S),o=so(t.links,_,r.linkStrength),a.strength((U,G)=>o[G])},F.focusCentre=v=>{l.setFocus(s,v)},F.settle=(v,x)=>{d.setFactors(s,v,x)},F.focusBounds=v=>{f=v,D.setBounds(s,f)},F.focusOutOfBounds=(v=0)=>D.outside(v),F.focusRing=(v,x,R)=>{m.setRing(v,x,R)},F.focusOffRing=(v=0)=>m.outside(v),F}function hr(e){return Math.min(e.margin,e.width/2,e.height/2)}function Do(e,t,r){let o=hr(e);return[j(t,o,e.width-o),j(r,o,e.height-o)]}function vo(e,t,r){let o=hr(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function _o(e,t){return Math.max(e==="focus"?.05:1,t)}function Fo(e){return _o(e.mode,e.magnification)}var dr={m:1,a:0};function go(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(dr.m=_o(e.mode,t.magnification),dr.a=Math.min(1,t.amount),dr)}function Ht(e,t){return e*t/((e-1)*t+1)}function mr(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function nt(e,t,r,o={x:0,y:0,scale:1}){let a=Fo(e),i=go(e),l=t-e.cx,s=r-e.cy,n=Math.hypot(l,s);if(n<1e-9){let F=v=>v<1?1/v:v;return o.x=e.cx,o.y=e.cy,o.scale=i?Fe(F(a),F(i.m),i.a):F(a),o}let d=l/n,m=s/n,D=vo(e,d,m),f=n/D,_;if(e.mode==="focus"){if(f=Math.min(f,1),_=Ht(a,f),o.scale=mr(a,f,_),i){let F=Ht(i.m,f);_=Fe(_,F,i.a),o.scale=Fe(o.scale,mr(i.m,f,F),i.a)}}else _=Ht(a,f),o.scale=mr(a,f,_);return o.x=e.cx+d*_*D,o.y=e.cy+m*_*D,o}function Cn(e,t,r){let o=Fo(e),a=t-e.cx,i=r-e.cy,l=Math.hypot(a,i);if(l<1e-9)return[e.cx,e.cy];let s=a/l,n=i/l,d=vo(e,s,n),m,D=go(e);if(D){let f=Math.min(l/d,1),_=0,F=1;for(let v=0;v<40;v++){let x=(_+F)/2;Fe(Ht(o,x),Ht(D.m,x),D.a)<f?_=x:F=x}m=(_+F)/2}else if(e.mode==="focus"){let f=Math.min(l/d,1);m=f/(o-(o-1)*f)}else{let f=o>1?o/(o-1)*.999999999:1/0,_=Math.min(l/d,f);m=_/(o-(o-1)*_)}return[e.cx+s*m*d,e.cy+n*m*d]}function Rn(e,t){return!(e>1+1e-9)||!(t>0)?1:j((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function bo(e,t){let r=hr(e),o=j(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function xo(e,t){return t>0?ye(2/3*t,t,e):1}function Sn(e,t,r,o,a,i){let l=Math.max(r-e,0,e-a),s=Math.max(o-t,0,t-i);return Math.hypot(l,s)}function pr(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var wa=.7;function Eo(e,t){return t>0?1-ye(wa*t,t,e):1}function yo(e){return Math.min(16,.25*e)}function Dr(e,t,r){if(e*t>=0||!(r>0))return e;let o=j(t/r,-1,1);return e*(1-o*o)}var Tt=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Ao=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Tt}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Co=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Ro=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function So(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${To}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n  // A wall is a thin, darker film between two cells.\n  col *= 1.0 - 0.25 * film * fill;\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var je=2048,To=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${je}, i / ${je}), 0);\n}`,Lo=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Tt}\n${To}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,wo=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Bo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Tt}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Mo=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,ko=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Tt}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Io=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Po=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${Tt}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,No=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Go=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Tt}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Uo=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var rt=class{constructor(t,r=64){pn(this,"stride",t);pn(this,"data");pn(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},_r=13,Fr=4,gr=8,br=9,xr=14,Er=9,zo=0,yr=1,Ae=.001,Ba=.8,Ma=5,ka=10,Ia=.15,Ar=24,Pa=0,Oo=1,Wo=2,Na=3;function vr(){return{glow:0,field:new rt(_r),cells:new rt(Fr),lines:new rt(gr),arrows:new rt(br),nodes:new rt(xr)}}function Cr(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[vr(),vr(),vr()],labels:new rt(Er)}}function wt(e){return Math.sqrt(Math.min(e,2))}var Ga={hideScale:0,labelRadius:0};function jo(e,t,r,o=Ga){let a=wt(t.k);for(let i of e){let l=i.screen;nt(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,l),l.visibility=xo(l.scale,o.hideScale),l.scale*=a,l.labelRange=Eo(Math.hypot(l.x-r.cx,l.y-r.cy),o.labelRadius)}}function Rr(e){return e<=1?e:Math.sqrt(e)}function Yo(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=Ae)continue;let l=Math.hypot(i.screen.x-t,i.screen.y-r)-ut(i);l>=o||a.set(i.sim.id,1-ye(0,o,l))}return a}function Sr(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function Vo(e,t,r){let o=!1,a=i=>{let l=i.active?1:0,s=zt(i.highlight??0,l,r);i.highlight=s,s!==l&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function zt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Lt(e){return e.highlight===void 0?e.active?1:0:ye(0,1,e.highlight)}function Ua(e,t){let r=1-j(t,0,1);return e?[0,r,1]:[r<1-Ae?1:0,r,0]}function ut(e){return e.sim.radius*e.screen.scale}function Tr(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<ut(e)+4}function $o(e,t,r,o=()=>!0){let a=null,i=1/0;for(let l of e){if(!o(l)||!Tr(l,t,r))continue;let s=Math.hypot(t-l.screen.x,r-l.screen.y);s<i&&(a=l,i=s)}return a}function Lr(e,t,r,o=null){return o&&Tr(o,t,r)?o:$o(e,t,r)}function Oa(e,t,r,o,a,i){let l=a-r,s=i-o,n=l*l+s*s,d=n>0?j(((e-r)*l+(t-o)*s)/n,0,1):0;return Math.hypot(e-(r+d*l),t-(o+d*s))}function Wa(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,l=a.target.screen;i.visibility<.5&&l.visibility<.5||(o=Math.min(o,Oa(t,r,i.x,i.y,l.x,l.y)))}return o}function qo(e,t,r,o,a,i){return!a||!(i>0)||Tr(a,r,o)||!(Wa(t,r,o)<=i)?Lr(e,r,o,a):$o(e,r,o,l=>l.active&&l!==a)??a}function Ko(e,t=Cr()){let{nodes:r,links:o,hoveredId:a,options:i,palette:l}=e,s=j(e.hoverAmount??(a!==null?1:0),0,1),n=g=>t.layers[g.active?Wo:Oo],d=(g,k)=>{let E=Ua(g.active,Lt(g));for(let h=0;h<Na;h++){let b=E[h];b>Ae&&k(t.layers[h],b)}};t.labelColor=l.dark;let m=e.labelClip;t.labelClip=m&&m.radius>0?[m.x,m.y,m.radius]:[0,0,0];for(let g of t.layers)g.field.reset(),g.cells.reset(),g.lines.reset(),g.arrows.reset(),g.nodes.reset();t.labels.reset();let D=Ba*s,f=g=>i.focusOnHover?D*(1-Lt(g)):0,_=xn(l.lightgray,l.light,D),F=xn(l.gray,l.light,D),v=(g,k,E)=>mt(g,k,_,l.gray,Lt(E)),x=(g,k,E)=>mt(g,k,F,l.gray,Lt(E)),R=()=>{if(t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let g of o){if(!g.drawLine)continue;let k=Math.min(g.source.screen.visibility,g.target.screen.visibility);if(k<=Ae)continue;let E=n(g).lines,h=E.alloc(),b=E.data;b[h]=g.source.screen.x,b[h+1]=g.source.screen.y,b[h+2]=g.target.screen.x,b[h+3]=g.target.screen.y,v(b,h+4,g),b[h+7]=k}};if(i.organic){let g=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:g,blend:Ma*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2},t.layers[Pa].glow=0,t.layers[Oo].glow=i.organicGlow,t.layers[Wo].glow=0}else t.membrane=null;if(t.membrane){let g=t.membrane.style==="cells",k=g?Math.max(0,i.cellSize??ka):0,E=xn(l.lightgray,l.gray,.3);t.lineHalfWidth=0;for(let h of r){let b=h.screen.visibility;if(b<=Ae)continue;let C=f(h),M=ut(h)+k;d(h,(J,O)=>{let I=J.field.alloc(),ee=J.field.data;if(ee[I]=0,ee[I+1]=h.screen.x,ee[I+2]=h.screen.y,ee[I+3]=h.screen.x,ee[I+4]=h.screen.y,ee[I+5]=M,ee[I+6]=M,ee[I+10]=b,ee[I+11]=b,ee[I+12]=O,!g){mt(ee,I+7,h.stroke,l.light,C);return}mt(ee,I+7,_,E,Lt(h));for(let L=0;L<3;L++){let pe=h.stroke[L]+(l.light[L]-h.stroke[L])*C;ee[I+7+L]=ee[I+7+L]+(pe-ee[I+7+L])*Ia}let P=J.cells.alloc(),$=J.cells.data;$[P]=h.screen.x,$[P+1]=h.screen.y,$[P+2]=M*b,$[P+3]=0})}for(let h of o){if(!h.drawLine)continue;let b=h.source,C=h.target;b.screen.visibility<=Ae&&C.screen.visibility<=Ae||d(h,({field:M},J)=>{let O=M.alloc(),I=M.data;I[O]=1,I[O+1]=b.screen.x,I[O+2]=b.screen.y,I[O+3]=C.screen.x,I[O+4]=C.screen.y,I[O+5]=ut(b)*.55,I[O+6]=ut(C)*.55,v(I,O+7,h),I[O+10]=b.screen.visibility,I[O+11]=C.screen.visibility,I[O+12]=J})}}else R();if(i.arrows){let g=2*Math.sqrt(i.linkThickness);for(let k of o){let E=k.source.screen,h=k.target.screen,b=Math.min(E.visibility,h.visibility);if(b<=Ae)continue;let C=h.x-E.x,M=h.y-E.y,J=Math.hypot(C,M),O=ut(k.target)+1;if(!(J>O+4*g))continue;let I=C/J,ee=M/J,P=n(k).arrows,$=P.alloc(),L=P.data;L[$]=h.x-I*O,L[$+1]=h.y-ee*O,L[$+2]=I,L[$+3]=ee,L[$+4]=g,x(L,$+5,k),L[$+8]=b}}let S=a===null?void 0:r.find(g=>g.sim.id===a);for(let g of r)g!==S&&Xo(n(g).nodes,g,f(g),l.light);S&&Xo(n(S).nodes,S,f(S),l.light);let U=j(e.labelOpacity??1,0,1);if(U<=Ae&&!r.some(g=>(g.labelPin??0)>Ae))return t;let G=e.fadeHiddenLabels===!0;for(let g of r)g!==S&&Ho(t,g,i,s,U,e.bounds,G);return S&&Ho(t,S,i,s,U,e.bounds,G),t}function Xo(e,t,r,o){let a=t.screen.visibility;if(a<=Ae)return;let i=ut(t),l=e.alloc(),s=e.data;s[l]=t.screen.x,s[l+1]=t.screen.y,s[l+2]=i,s[l+3]=t.shape,mt(s,l+4,t.fill,o,r),mt(s,l+7,t.stroke,o,r),s[l+10]=i*t.strokeFactor,s[l+11]=a,s[l+12]=r,s[l+13]=Qo(t)?t.imageLayer:-1}function Qo(e){return e.imageLayer!=null&&e.imageLayer>=0}function Ho(e,t,r,o,a,i,l=!1){if(Qo(t))return;let s=Lt(t),n=j(t.labelPin??0,0,1),d=Rr(t.screen.scale),m=s<1&&o<1?lo(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,D=Math.max(t.screen.labelRange*a*Fe(m,l?t.screen.visibility:1,s),n*t.screen.visibility);if(D<=Ae)return;let f=Math.max(s,n),_=f>0?Fe(d,Math.max(d,1),f):d;Xa(e,t,_,D,i,n>Ae)}function Xa(e,t,r,o,a,i=!1){let l=t.label;if(!l||l.w<=0)return;let s=l.w*r,n=l.h*r,d=ut(t),m=t.screen.x-s/2,D=t.screen.y+d+5*r;if(a){let R=a.padding;m=j(m,R,Math.max(R,a.width-R-s)),D+n>a.height-R&&(D=t.screen.y-d-5*r-n),D=Math.max(D,R)}let[f,_,F]=e.labelClip;if(!i&&F>0&&Sn(f,_,m,D,m+s,D+n)>=F)return;let v=e.labels.alloc(),x=e.labels.data;x[v]=m,x[v+1]=D,x[v+2]=s,x[v+3]=n,x[v+4]=l.u0,x[v+5]=l.v0,x[v+6]=l.u1,x[v+7]=l.v1,x[v+8]=i?-o:o}var za=new Uint32Array(4),ja=new Float32Array([1]),Jo=5,Zo=["u_size"];function ei(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");for(let[a,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let l=e.createShader(a);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,i),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(o,l),e.deleteShader(l)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(o));return o}function ti(e,t,r){let o={};for(let a of r)o[a]=e.getUniformLocation(t,a);return o}function ni(e,t,r,o){let a=[];function i(G){let g=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,new Float32Array(G),e.STATIC_DRAW),a.push(g),g}let l=i([-1,-1,1,-1,-1,1,1,1]),s=i([0,0,1,0,0,1,1,1]),n=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function d(G,g,k,E,h,b){let C=ei(e,G,g),M=e.createVertexArray();e.bindVertexArray(M),e.bindBuffer(e.ARRAY_BUFFER,k),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let J=e.createBuffer();a.push(J),e.bindBuffer(e.ARRAY_BUFFER,J);for(let[O,I,ee]of h)e.enableVertexAttribArray(O),e.vertexAttribPointer(O,I,e.FLOAT,!1,E*4,ee*4),e.vertexAttribDivisor(O,1);return e.bindVertexArray(null),{program:C,vao:M,instances:J,u:ti(e,C,[...Zo,...b])}}let m=d(Bo,Mo,l,gr,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),D=d(ko,Io,n,br,[[1,4,0],[2,1,4],[3,4,5]],[]),f=d(Po,No,l,xr,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),_=d(Go,Uo,s,Er,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),F=e.createTexture();e.bindTexture(e.TEXTURE_2D,F),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let v=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,v),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function x(G){let g=e.createTexture();return e.bindTexture(e.TEXTURE_2D,g),e.texStorage2D(e.TEXTURE_2D,1,G,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),g}function R(G,g,k){let E=ei(e,G,g);return{program:E,vao:e.createVertexArray(),u:ti(e,E,k)}}function S(){let G=[x(e.R32UI),x(e.R32UI)],g=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,g),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let k=!0,E=G.map(b=>{let C=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,C),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,b,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,g),k&&(k=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),C});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!k){for(let b of E)e.deleteFramebuffer(b);for(let b of G)e.deleteTexture(b);return e.deleteRenderbuffer(g),null}let h=R(Lo,wo,[...Zo,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return e.bindVertexArray(h.vao),e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),{pass:h,ids:G,fbos:E,depth:g,data:[]}}let U=null;if(o&&e.getExtension("EXT_color_buffer_float")){let G=x(e.RGBA16F),g=x(e.R16F),k=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,k),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,G,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,g,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let E=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),E){let h=d(Ao,Co,l,_r,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),b=o==="cells"?S():null,C=["u_field","u_opacity","u_blend","u_dpr","u_glow"];b&&C.push("u_cells","u_first","u_second","u_size","u_wall","u_reach");let M=R(Ro,So(!!b),C);U={field:h,fbo:k,texture:G,opacity:g,composite:M,cells:b}}else e.deleteFramebuffer(k),e.deleteTexture(G),e.deleteTexture(g)}return{buffers:a,membrane:U,line:m,arrow:D,node:f,label:_,atlas:F,images:v}}function Ya(e,t){for(let i of t.buffers)e.deleteBuffer(i);let r=t.membrane,o=[t.line,t.arrow,t.node,t.label];r&&o.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let i of o)e.deleteProgram(i.program),e.deleteVertexArray(i.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let a=r?.cells;if(a){for(let i of a.fbos)e.deleteFramebuffer(i);for(let i of a.ids)e.deleteTexture(i);for(let i of a.data)i&&e.deleteTexture(i.texture);e.deleteRenderbuffer(a.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function ri(e,t,r,o,a="goo"){let i=Math.max(1,Math.round(t*o)),l=Math.max(1,Math.round(r*o));e.width=i,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let s=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!s)return null;let n=s,d=ni(n,i,l,a),m=null,D=0,f=[],_=[],F=!1;function v(){!d||!m||(n.bindTexture(n.TEXTURE_2D,d.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,m),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),x(n.TEXTURE_2D))}function x(E){n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}function R(){if(!d||D===0||f.length===0)return;n.bindTexture(n.TEXTURE_2D_ARRAY,d.images);let E=_.length!==f.length;E&&(n.texImage3D(n.TEXTURE_2D_ARRAY,0,n.RGBA,D,D,f.length,0,n.RGBA,n.UNSIGNED_BYTE,null),_=f.map(()=>null)),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),f.forEach((h,b)=>{!h||h===_[b]||(n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,b,D,D,1,n.RGBA,n.UNSIGNED_BYTE,h),_[b]=h,E=!0)}),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),E&&(n.generateMipmap(n.TEXTURE_2D_ARRAY),x(n.TEXTURE_2D_ARRAY))}function S(E){E.preventDefault(),d=null}function U(){if(!F)try{d=ni(n,i,l,a),_=[],v(),R(),k.onRestored?.()}catch(E){console.error("[Graph] Could not restore WebGL:",E)}}e.addEventListener("webglcontextlost",S),e.addEventListener("webglcontextrestored",U);function G(E,h){n.bindBuffer(n.ARRAY_BUFFER,E.instances),n.bufferData(n.ARRAY_BUFFER,h.view(),n.DYNAMIC_DRAW)}function g(E){n.useProgram(E.program),n.uniform2f(E.u.u_size??null,t,r)}let k={get organicSupported(){return!!d?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(E){m=E,v()},setImages(E,h){E!==D&&(_=[]),D=E,f=h.slice(),R()},render(E){if(F||!d||n.isContextLost())return;let h=d,b=1/o;n.viewport(0,0,i,l),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let C=E.membrane,M=Math.max(C?.blend??0,.001);function J(P,$,L){let pe=Math.max(1,Math.ceil(L.count/je)),Q=P.data[$];(!Q||Q.rows<pe)&&(Q&&n.deleteTexture(Q.texture),Q={texture:n.createTexture(),rows:Math.max(pe,2*(Q?.rows??0))},P.data[$]=Q,n.bindTexture(n.TEXTURE_2D,Q.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,je,Q.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,Q.texture);let be=Math.floor(L.count/je),de=L.count-be*je;if(be>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,je,be,n.RGBA,n.FLOAT,L.data,0),de>0){let jt=be*je*Fr;n.texSubImage2D(n.TEXTURE_2D,0,0,be,de,1,n.RGBA,n.FLOAT,L.data,jt)}return Q.texture}function O(P,$,L){let pe=J(P,L,$.cells),Q=P.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),g(Q),n.uniform1i(Q.u.u_cells??null,2),n.uniform1i(Q.u.u_first??null,3),n.uniform1f(Q.u.u_reach??null,Ar),n.uniform1f(Q.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,pe),n.bindVertexArray(Q.vao);for(let be of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,P.fbos[be]),n.clearBufferuiv(n.COLOR,0,za),n.clearBufferfv(n.DEPTH,0,ja),$.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,P.ids[be===0?1:0]),n.uniform1f(Q.u.u_skipFirst??null,be),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,$.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),pe}function I(P,$,L){if(!C)return;n.bindFramebuffer(n.FRAMEBUFFER,P.fbo),n.clear(n.COLOR_BUFFER_BIT);let pe=P.field;G(pe,$.field),g(pe),n.uniform1f(pe.u.u_pad??null,7*M+2),n.uniform1f(pe.u.u_blend??null,M),n.uniform1f(pe.u.u_edge??null,C.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(pe.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,$.field.count);let Q=P.cells,be=Q?O(Q,$,L):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let de=P.composite;n.useProgram(de.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,P.texture),n.uniform1i(de.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,P.opacity),n.uniform1i(de.u.u_opacity??null,1),n.uniform1f(de.u.u_blend??null,M),n.uniform1f(de.u.u_dpr??null,o),n.uniform1f(de.u.u_glow??null,$.glow),Q&&be&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,be),n.uniform1i(de.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Q.ids[0]),n.uniform1i(de.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,Q.ids[1]),n.uniform1i(de.u.u_second??null,4),n.uniform2f(de.u.u_size??null,t,r),n.uniform1f(de.u.u_wall??null,C.edgeWidth),n.uniform1f(de.u.u_reach??null,Ar)),n.bindVertexArray(de.vao),n.drawArrays(n.TRIANGLES,0,3)}function ee(P,$){if(P.field.count>0&&h.membrane&&I(h.membrane,P,$),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),P.lines.count>0){let L=h.line;G(L,P.lines),g(L),n.uniform1f(L.u.u_halfWidth??null,E.lineHalfWidth),n.uniform1f(L.u.u_aa??null,b),n.bindVertexArray(L.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,P.lines.count)}if(P.arrows.count>0){let L=h.arrow;G(L,P.arrows),g(L),n.bindVertexArray(L.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,P.arrows.count)}if(P.nodes.count>0){let L=h.node;G(L,P.nodes),g(L),n.uniform1f(L.u.u_aa??null,b),n.activeTexture(n.TEXTURE0+Jo),n.bindTexture(n.TEXTURE_2D_ARRAY,h.images),n.uniform1i(L.u.u_images??null,Jo),n.bindVertexArray(L.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,P.nodes.count)}}if(E.layers.forEach(ee),E.labels.count>0&&m){let P=h.label;G(P,E.labels),g(P),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,h.atlas),n.uniform1i(P.u.u_atlas??null,0);let $=E.labelColor;n.uniform3f(P.u.u_color??null,$[0],$[1],$[2]);let L=E.labelClip;n.uniform4f(P.u.u_clip??null,L[0],L[1],L[2],yo(L[2])),n.bindVertexArray(P.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,E.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){F||(F=!0,e.removeEventListener("webglcontextlost",S),e.removeEventListener("webglcontextrestored",U),d&&!n.isContextLost()&&Ya(n,d),d=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return k}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,l=.5,s=.5,n=.12,d=.02;function m(v,x){return typeof v=="number"&&isFinite(v)?v:x}function D(){var v=zu(),x=lr();return x&&v.startsWith(x.replace(/^\\//,""))&&(v=v.slice(x.replace(/^\\//,"").length),v.startsWith("/")&&(v=v.slice(1))),v}function f(v){var x=document.querySelector(\'script[src="\'+v+\'"]\');return x?Promise.resolve():new Promise(function(R,S){var U=document.createElement("script");U.src=v,U.crossOrigin="anonymous",U.onload=R,U.onerror=S,document.head.appendChild(U)})}function _(v,x){v.textContent=x,v.style.display="flex",v.style.alignItems="center",v.style.justifyContent="center",v.style.color="var(--gray)",v.style.fontSize="0.9rem"}f("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){F()}).catch(function(v){console.error("[Graph] Failed to load libraries:",v);for(var x=document.querySelectorAll(".graph-container"),R=0;R<x.length;R++)_(x[R],"Graph could not load. Check your network connection.")});function F(){var v=window.d3;if(!v){console.error("[Graph] Libraries not loaded");return}var x="graph-visited",R="graph-hide-tags",S=!1;try{S=localStorage.getItem(R)==="true"}catch{}function U(y){S=y;try{localStorage.setItem(R,y?"true":"false")}catch{}}function G(){Br(),Mt()&&wn()}var g=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function k(y,te){var W=document.createElement("button");W.type="button",W.className="graph-tags-toggle",W.innerHTML=g,W.setAttribute("aria-pressed",te?"true":"false"),W.setAttribute("aria-label","Hide tags"),W.title=te?"Show tags":"Hide tags",W.addEventListener("click",function(){U(!S),G()}),y.appendChild(W)}var E=null;function h(){return E||(E=fetch(St("static/graphExternalLinks.json")).then(function(y){return y.ok?y.json():{}}).catch(function(y){return console.warn("[Graph] Could not load external links:",y),{}})),E}var b=null;function C(){return b||(b=fetch(St("static/graphLinkImages.json")).then(function(y){return y.ok?y.json():{}}).catch(function(y){return console.warn("[Graph] Could not load link images:",y),{}})),b}var M=null;function J(){return M||(M=fetch(St("static/graphConfig.json")).then(function(y){return y.ok?y.json():{}}).catch(function(y){return console.warn("[Graph] Could not load the graph settings:",y),{}})),M}function O(y){return/^https?:\\/\\//i.test(y)?y:St(y)}function I(){return new Set(JSON.parse(localStorage.getItem(x)||"[]"))}function ee(y){var te=I();te.add(y),localStorage.setItem(x,JSON.stringify(Array.from(te)))}function P(y,te){if(!y)return te;var W=document.createElement("div");W.style.color=y,W.style.position="absolute",W.style.visibility="hidden",document.body.appendChild(W);var T=getComputedStyle(W).color;return W.remove(),T||te}function $(y){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(y).catch(function(){}),new Promise(function(te){setTimeout(te,1500)})])}async function L(y,te,W,T){T=T||null;var Ne=tt(te);Ne===""&&(Ne="index");var Ve=I();ju(y);function ht(){return W!==void 0&&W!==be}if(ht())return function(){};var ue=JSON.parse(y.dataset.cfg||"{}");if(T&&(T.baseConfig==="global"||T.baseConfig==="local")){var oi=await J();if(ht())return function(){};var kt=oi[T.baseConfig==="local"?"localGraph":"globalGraph"];kt&&typeof kt=="object"?ue=Object.assign({},kt,ue,{display:Object.assign({},kt.display,ue.display),forces:Object.assign({},kt.forces,ue.forces)}):console.warn("[Graph] No graph settings to start from; using the defaults.")}var Ge=ue.display||{},ii=ue.forces||{},ai=ue.drag,pt=ue.hover!==!1,Mr=ue.tapAction==="select",li=m(ue.scale,1),si=m(ue.fontSize,.6),ci=!!ue.focusOnHover;function se(u,c=-1/0,p=1/0){return j(m(Ge[u],An[u]),c,p)}function kr(u){return typeof Ge[u]=="boolean"?Ge[u]:An[u]}function ot(u){return m(ii[u],oo[u])}var It={organic:kr("organic"),organicStyle:Ge.organicStyle==="goo"||Ge.organicStyle==="cells"?Ge.organicStyle:An.organicStyle,cellSize:se("cellSize",0,60),organicBlend:se("organicBlend",.05,10),organicGlow:se("organicGlow",0,1),linkThickness:se("linkThickness",0),arrows:kr("arrows"),textFadeThreshold:se("textFadeThreshold"),focusOnHover:ci},Ir=getComputedStyle(document.documentElement),Pr=Ir.getPropertyValue("--bodyFont").trim()||"sans-serif",Bn=si*15,fi=$(Bn+"px "+Pr),di=ue.showExternalLinks!==!1?h():Promise.resolve({}),mi=ue.showLinkImages!==!1?C():Promise.resolve({}),Mn;try{var Nr=await fetchData;Mn=new Map;for(var Gr in Nr)Mn.set(tt(Gr),Nr[Gr])}catch(u){return console.error("[Graph] Error loading data:",u),function(){}}var Ur=!T&&!!ue.showTags&&ue.tagToggle!==!1,Or=Ur&&S,hi=await di||{},pi=await mi||{};if(ht())return function(){};for(var _e=fo({data:Mn,externalLinks:hi,slug:Ne,depth:ue.depth,showTags:!!ue.showTags,hideTags:Or,removeTags:ue.removeTags||[],nodeSize:se("nodeSize",0),linkImages:pi,imageSize:se("imageSize",.5,5)}),it=new Map,Kt=0;Kt<_e.nodes.length;Kt++)it.set(_e.nodes[Kt].id,_e.nodes[Kt]);var Be=null;if(T&&Array.isArray(T.initial)&&(Be=new Set(T.initial.filter(function(u){return it.has(u)}))),T&&T.positions)for(var Wr in T.positions){var kn=it.get(Wr),Pt=T.positions[Wr];kn&&Pt&&isFinite(Pt[0])&&isFinite(Pt[1])&&(kn.x=Pt[0],kn.y=Pt[1])}function Me(u){return Be===null||Be.has(u)}function Xr(){return Be===null?_e:{nodes:_e.nodes.filter(function(u){return Be.has(u.id)}),links:_e.links.filter(function(u){return Be.has(u.source.id)&&Be.has(u.target.id)}),linkKeys:_e.linkKeys}}var Ue=Xr(),Ce=Ue.nodes,at=Math.max(0,ot("linkDistance")),Hr={centreStrength:sr(ot("centreForce")),chargeStrength:io(ot("repelForce")),linkStrength:sr(ot("linkForce")),linkDistance:at},Z=fr(v,Ue,Hr),zr=Z.force("link");Z.stop();function Dt(u,c){return Yu(P(Ir.getPropertyValue(u).trim(),c))}var Di=Dt("--secondary","#c792ea"),vi=Dt("--tertiary","#82aaff"),Qt={gray:Dt("--gray","#6c6c6c"),lightgray:Dt("--lightgray","#d4d4d4"),dark:Dt("--dark","#1a1a1a"),light:Dt("--light","#f5f5f5")};if(await fi,ht())return Z.stop(),function(){};var ne=y.offsetWidth,re=y.offsetHeight||250,In=window.devicePixelRatio||1,ae=document.createElement("canvas");ae.style.display="block",ae.style.touchAction="none",y.appendChild(ae);var ke=null;try{ke=ri(ae,ne,re,In,It.organic?It.organicStyle:null)}catch(u){console.error("[Graph] Could not set up WebGL2:",u)}if(!ke)return Z.stop(),ae.remove(),_(y,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};It.organic=It.organic&&ke.organicSupported,Ur&&k(y,Or);var ce=Ge.lens==="focus"||Ge.lens==="scroll"?Ge.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Te=se("lensMagnification",1,16),Pn=se("lensReach",0),Nn=se("lensPull",0,.9),jr=Pn>0?1-Nn:1,_i=se("lensTransition",0),vt=se("lensSpread",0,200),Fi=se("hoverLinkSlack",0),Yr=se("hoverShift",0,4),Vr=se("hoverFade",0),gi=Math.max(0,ot("hoverRestHold")),bi=Math.max(0,ot("hoverFocusHold")),$r=Math.max(0,ot("hoverSettleFade")),qr=se("lensLinkPull",0,.9),xi=se("lensLinkPullRadius",0),Ei=Math.min(.9,qr*a),_t=se("lensInset",0,Math.min(ne,re)/3),Ft={hideScale:se("lensHideScale",0,1),labelRadius:se("lensLabelRadius",0)},yi=1-se("lensSmoothing",0,.95),Kr=Rn(Te,i),Ai=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),gt=!1,Jt=0,Qr=uo(_e.nodes.map(function(u){return u.text}),Bn,Pr,In,ke.maxTextureSize,Rr(Te*wt(2)),se("labelWidth",0)*Bn);ke.setLabelAtlas(Qr.canvas);for(var Zt=[],lt=new Map,en=0;en<_e.nodes.length;en++){var Oe=_e.nodes[en],Jr=Oe.id===Ne||Oe.external?Di:Ve.has(Oe.id)||Oe.tag?vi:Qt.gray,Zr=Oe.tag||Oe.external,eu={sim:Oe,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:Oe.external?yr:zo,fill:Zr?Qt.light:Jr,stroke:Jr,strokeFactor:Zr?.25:0,label:Qr.rects[en],active:!1,highlight:0,labelPin:0,reveal:1};Zt.push(eu),lt.set(Oe.id,eu)}for(var me=Zt.filter(function(u){return Me(u.sim.id)}),bt=Zt.filter(function(u){return!!u.sim.image}).slice(0,ke.maxImageLayers),Gn=0,Un=0;Un<bt.length;Un++)Gn=Math.max(Gn,bt[Un].sim.radius);var tu=eo(Gn*Te*wt(2),In,bt.length),On=bt.map(function(){return null}),Wn=!1;bt.forEach(function(u,c){no(O(u.sim.image)).then(function(p){if(!(er||!p)){var A=to(p,tu,{shape:u.shape===yr?"diamond":"disc",ring:n});A&&(On[c]=A,Wn=!0)}})});function Ci(){ke.setImages(tu,On),bt.forEach(function(u,c){On[c]&&(u.imageLayer=c,u.fill=Qt.light,u.strokeFactor=n)})}for(var Xn=0,Hn=0;Hn<_e.nodes.length;Hn++)Xn=Math.max(Xn,_e.nodes[Hn].radius);var nu=_e.links.map(function(u){var c=_e.linkKeys.has(u.target.id+`\n`+u.source.id);return{source:lt.get(u.source.id),target:lt.get(u.target.id),drawLine:!(c&&u.source.id.localeCompare(u.target.id)<0),active:!1,highlight:0}}),Ie=nu.filter(function(u){return Me(u.source.sim.id)&&Me(u.target.sim.id)}),B={mode:ce,width:ne,height:re,margin:_t,cx:ne/2,cy:re/2,magnification:ce==="focus"?1:Te,mix:ce==="focus"?{magnification:Te,amount:0}:null},Nt=[ne/2,re/2],$e=1,Gt=ce==="focus"?0:1,xt=Gt,Ut=new Map,st=Ue.links.map(function(){return at}),tn=st.slice(),qe=!0,zn=!0,X={k:1,x:ne/2,y:re/2},nn=!0,xe=null,De=[0,0],We=null;function rn(){for(var u={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},c=0;c<Ce.length;c++){var p=Ce[c];p.x<u.minX&&(u.minX=p.x),p.x>u.maxX&&(u.maxX=p.x),p.y<u.minY&&(u.minY=p.y),p.y>u.maxY&&(u.maxY=p.y)}return u}function un(){var u=rn();return isFinite(u.minX)?[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2]:[0,0]}function ru(u,c){var p=2*(_t+Math.min(c,Math.min(ne,re)/8)),A=Math.max(ne-p,1)/Math.max(u.maxX-u.minX,1),w=Math.max(re-p,1)/Math.max(u.maxY-u.minY,1);return j(Math.min(A,w,1)*li,e,t)}var Pe=null;function jn(){return Pe||(Pe=Si()),Pe}var uu=!!(T&&T.stableFit);function Ri(u){var c=Math.max(ne/2-_t,1),p=Math.max(re/2-_t,1);return{minX:Math.min(isFinite(u.minX)?u.minX:0,-c),minY:Math.min(isFinite(u.minY)?u.minY:0,-p),maxX:Math.max(isFinite(u.maxX)?u.maxX:0,c),maxY:Math.max(isFinite(u.maxY)?u.maxY:0,p)}}function Si(){var u=rn();if(uu&&(u=Ri(u)),!isFinite(u.minX))return{k:1,x:ne/2,y:re/2};var c=ru(u,0);c=ru(u,Xn*wt(c));var p=ce==="scroll"&&xe?xe:[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2];return{k:c,x:ne/2-c*p[0],y:re/2-c*p[1]}}function Ti(u){var c=nn?1:1-Math.pow(1-yi,u/16.666666666666668),p=nn?1:u/_i,A=!1,w=.15;if(nn)X=jn(),A=!0;else if(ce==="scroll"){if(We&&!q){var z=xe||un(),V=iu([We.x,We.y]),H=Fe(z[0],V[0],c),Y=Fe(z[1],V[1],c);Math.hypot(V[0]-H,V[1]-Y)*X.k*Te<.5&&(H=V[0],Y=V[1],We.id===void 0&&(We=null)),xe=[H,Y]}var K=ge?X.k:Fe(X.k,jn().k,w),ie=xe||un();A=ou(K,ne/2-K*ie[0],re/2-K*ie[1])}else if(!(he||ve!==null&&!Re)){var N=jn(),fe=Fe(X.k,N.k,w);A=ou(fe,Fe(X.x,N.x,w),Fe(X.y,N.y,w))}if(ce==="focus"){var we=Do(B,Nt[0],Nt[1]),Ee=he?1:c,Se=Fe(B.cx,we[0],Ee),Ze=Fe(B.cy,we[1],Ee),dt=Fe(B.magnification,$e,c);Math.abs(dt-$e)<.001&&(dt=$e);var yu=zt(Gt,xt,p);(Math.abs(Se-B.cx)>.01||Math.abs(Ze-B.cy)>.01||yu!==Gt||dt!==B.magnification)&&(A=!0),B.cx=Se,B.cy=Ze,Gt=yu,B.magnification=dt,B.mix.amount=ye(0,1,Gt)}else if(!q&&(De[0]!==0||De[1]!==0)){au(De[0]*u,De[1]*u);var Au=Math.pow(.94,u/16);De[0]*=Au,De[1]*=Au,Math.hypot(De[0],De[1])<.01&&(De=[0,0]),A=!0}var $i=!Ai||gt||q?1:0,Cu=zt(Jt,$i,p);return Cu!==Jt&&(A=!0),Jt=Cu,nn=!1,A}function ou(u,c,p){var A=Math.abs(u-X.k)>X.k*1e-4||Math.abs(c-X.x)>.01||Math.abs(p-X.y)>.01;return X={k:u,x:c,y:p},A}function iu(u){var c=rn();return isFinite(c.minX)?[j(u[0],c.minX,c.maxX),j(u[1],c.minY,c.maxY)]:u}function au(u,c){xe||(xe=un());var p=1/(X.k*Te),A=[xe[0]-u*p,xe[1]-c*p];xe=iu(A),xe[0]!==A[0]&&(De[0]=0),xe[1]!==A[1]&&(De[1]=0)}function ct(u,c){var p=Cn(B,u,c);return[(p[0]-X.x)/X.k,(p[1]-X.y)/X.k]}var ve=null,on=[],oe=!0,q=null,he=null,lu=!1,Ke=null,an=new Set,ge=null,Xe=null,He=null,ln=0,su=!1,Yn=0;ke.onRestored=function(){oe=!0};function ft(){return ve!==null&&lt.get(ve)||null}function Ot(u){Z.alpha()<u&&Z.alpha(u)}function sn(){var u=ft(),c=he||(u?u.sim:null);Ke&&Ke!==c&&(Ke.fx=null,Ke.fy=null),c&&c!==Ke&&(c.fx=c.x,c.fy=c.y),Ke=c,Z.isolate(an,!he),Z.focusCentre(He),Z.alphaTarget(he?.3:u?.18:0),Yn=performance.now()}function Qe(u){if(u!==ve){ve=u,an=Sr(me,Ie,u);var c=ft();He=c&&isFinite(c.sim.x)&&isFinite(c.sim.y)?[c.sim.x,c.sim.y]:null,ce==="scroll"&&u!==null&&!xe&&(xe=un()),ge=bu(ft()),Qn(),sn(),Ot(.2),qe=!0,ce==="focus"&&(ae.style.cursor=Vn(ft())),oe=!0,T&&typeof T.onHover=="function"&&on.push(u)}}function Li(u,c){var p=ne/2,A=re/2,w=Dr(c[0]-u[0],(u[0]+c[0])/2-p,p),z=Dr(c[1]-u[1],(u[1]+c[1])/2-A,A);if(!(w===0&&z===0)){var V=ct(u[0],u[1]),H=ct(u[0]+w,u[1]+z),Y=(V[0]-H[0])*Yr,K=(V[1]-H[1])*Yr;if(!(!isFinite(Y)||!isFinite(K)||Y===0&&K===0)){for(var ie=0;ie<me.length;ie++)if(me[ie].active){var N=me[ie].sim;N.x+=Y,N.y+=K,N.fx!=null&&(N.fx+=Y),N.fy!=null&&(N.fy+=K)}Pe=null,He&&(He=[He[0]+Y,He[1]+K],Z.focusCentre(He)),qe=!0,oe=!0}}}function cu(u){return!(T&&typeof T.canOpen=="function"&&!T.canOpen(u))}function Vn(u){return u&&cu(u.sim.id)?"pointer":""}function fu(u){cu(u.id)&&(u.external?window.open(u.id,"_blank","noopener,noreferrer"):window.location.href=St(u.id))}function $n(u){var c=ae.getBoundingClientRect();return[u.clientX-c.left,u.clientY-c.top]}function cn(u){return Lr(me,u[0],u[1],ft())}function qn(u){var c=qo(me,Ie,u[0],u[1],ft(),Fi);return c?c.sim.id:null}function wi(){return qn([B.cx,B.cy])}function du(u){if(!(q||u.pointerType==="mouse"&&u.button!==0)){var c=$n(u);Xe=c,u.pointerType!=="touch"&&(gt=!0);var p=cn(c);if(q={id:u.pointerId,start:c,last:c,lastTime:u.timeStamp,startTime:u.timeStamp,moved:!1,stopsFling:ce==="scroll"&&Math.hypot(De[0],De[1])>d},De=[0,0],ae.setPointerCapture)try{ae.setPointerCapture(u.pointerId)}catch{}ce==="focus"?(Nt=c,Re||(xt=1,$e=jr),p&&ai&&u.pointerType==="mouse"&&(he=p.sim,sn(),Ot(.3)),(pt||he)&&Qe(p?p.sim.id:null)):(We=null,pt&&!Mr&&(lu=!0),oe=!0)}}function mu(u){var c=$n(u),p=Xe;if(Xe=c,!q||u.pointerId!==q.id){if(u.pointerType==="touch")return;if(gt||(oe=!0),gt=!0,!pt||ce==="scroll"){ae.style.cursor=Vn(cn(c));return}var A=ve;Qe(qn(c)),p&&ve!==null&&ve===A&&Li(p,c);return}var w=c[0]-q.last[0],z=c[1]-q.last[1],V=Math.max(u.timeStamp-q.lastTime,1);q.last=c,q.lastTime=u.timeStamp,Math.hypot(c[0]-q.start[0],c[1]-q.start[1])>6&&(q.moved=!0),ce==="focus"?Nt=c:q.moved&&(au(w,z),De=[.7*De[0]+.3*w/V,.7*De[1]+.3*z/V]),oe=!0}function fn(u){if(!(!q||u.pointerId!==q.id)){var c=$n(u),p=!q.moved&&!q.stopsFling&&u.timeStamp-q.startTime<500;if(u.timeStamp-q.lastTime>80&&(De=[0,0]),he&&(he=null,sn()),q=null,ce==="focus"&&u.pointerType!=="mouse"&&(xt=0,$e=1),u.type==="pointerup"&&p){var A=cn(c);if(ce==="scroll"&&Mr){if(A&&A.sim.id===ve)fu(A.sim);else if(A)Qe(A.sim.id),We=A.sim;else{Qe(null);var w=ct(c[0],c[1]);isFinite(w[0])&&isFinite(w[1])&&(We={x:w[0],y:w[1]})}We&&(De=[0,0])}else A&&fu(A.sim)}if(ce!=="scroll"&&(u.pointerType==="touch"||!pt)&&Qe(null),(!pt||ce==="scroll")&&u.pointerType!=="touch"){var z=Vn(cn(c));z&&(ae.style.cursor=z)}oe=!0}}function hu(u){q||u.pointerType==="touch"||(Xe=null,gt=!1,oe=!0,ce==="scroll"?ae.style.cursor="":Qe(null))}function pu(u){ce!=="focus"||u.pointerType==="touch"||q&&u.pointerId===q.id||(yt=[u.clientX,u.clientY],Du())}function Du(){if(yt){var u=ae.getBoundingClientRect(),c=u.left,p=u.top,A=u.left+u.width,w=u.top+u.height;if(Re&&Re.box){var z=u.left+u.width/2,V=u.top+u.height/2;c=z-Re.box[0],A=z+Re.box[0],p=V-Re.box[1],w=V+Re.box[1]}var H=Sn(yt[0],yt[1],c,p,A,w),Y,K;Re?(Y=1-Re.pull*pr(H,Pn),K=0):(Y=H>0?1-Nn*pr(H,Pn):jr,K=H>0?0:1),!(Y===$e&&Y===1&&K===xt)&&(Nt=[yt[0]-u.left,yt[1]-u.top],$e=Y,xt=K,oe=!0)}}function vu(){q||(gt=!1,xt=0,$e=1,oe=!0)}ae.addEventListener("pointerdown",du),ae.addEventListener("pointermove",mu),ae.addEventListener("pointerup",fn),ae.addEventListener("pointercancel",fn),ae.addEventListener("pointerleave",hu),window.addEventListener("pointermove",pu,{passive:!0}),document.documentElement.addEventListener("mouseleave",vu);var _u=Cr(),Kn={x:B.cx,y:B.cy,radius:Ft.labelRadius},Et={nodes:me,links:Ie,hoveredId:null,options:It,palette:Qt,bounds:{width:ne,height:re,padding:4},labelClip:Kn,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ce==="scroll"&&vt>0};function Bi(){if(ve===null||ge||!(X.k>0)){Z.focusBounds(null);return}var u=bo(B,Kr);Z.focusBounds([(u[0]-X.x)/X.k,(u[1]-X.y)/X.k,(u[2]-X.x)/X.k,(u[3]-X.y)/X.k])}function Mi(u){var c=ne<=re?nt(B,B.cx+u,B.cy):nt(B,B.cx,B.cy+u);return Math.hypot(c.x-B.cx,c.y-B.cy)}function Fu(u){var c=ne<=re?Cn(B,B.cx+u,B.cy):Cn(B,B.cx,B.cy+u);return Math.hypot(c[0]-B.cx,c[1]-B.cy)}function gu(u){return ne<=re?nt(B,B.cx+u,B.cy).scale:nt(B,B.cx,B.cy+u).scale}function bu(u){if(ce!=="scroll"||!(vt>0)||!u)return null;var c=[],p=0;if(an.forEach(function(N){var fe=lt.get(N);fe&&N!==u.sim.id&&(c.push(fe.sim),p=Math.max(p,fe.sim.radius))}),c.length===0)return null;var A=wt(X.k),w=p*A,z=u.sim.radius*A*Te,V=Fu(z+.75*vt),H=Fu(z+.75*vt+w*gu(V)),Y=ki(),K=Ft.hideScale>0?Rn(Te,Ft.hideScale):.9,ie=ho(c.length,{inner:H,shown:.95*Math.max(Kr,K)*Y,hidden:Ft.hideScale>0?Rn(Te,2/3*Ft.hideScale)*Ii():0,spacing:vt/Te+2*w,fits:function(N){var fe=vt+2*w*gu(N);return 2*Math.PI*Mi(N)/fe}});return ie.length===0?null:{hub:u.sim,slots:po(u.sim,c,ie.map(function(N){return N.count})),radii:ie.map(function(N){return N.radius}),world:ie.map(function(){return 0})}}function ki(){return Math.max(Math.min(ne,re)/2-Math.min(_t,ne/2,re/2),1)}function Ii(){var u=Math.min(_t,ne/2,re/2);return Math.max(Math.hypot(ne/2-u,re/2-u),1)}function Qn(){if(!ge||!(X.k>0)){Z.focusRing(null,null,[]);return}for(var u=0;u<ge.radii.length;u++)ge.world[u]=ge.radii[u]/X.k;Z.focusRing(ge.hub,ge.slots,ge.world)}function Pi(){if(qe){qe=!1;var u=ve!==null?Ei:qr*(B.mix?B.mix.amount:1),c=!!ge&&X.k>0;if(!(u===0&&zn&&!c)){Ut.clear(),ve!==null?Ut.set(ve,1):u>0&&Yo(me,B.cx,B.cy,xi,Ut);for(var p=0,A=0;A<Ue.links.length;A++){var w=Ue.links[A],z=null;c&&(w.source===ge.hub?z=ge.slots.get(w.target.id):w.target===ge.hub&&(z=ge.slots.get(w.source.id)));var V=z?ge.world[z.ring]:mo(at,u,Ut.get(w.source.id)||0,Ut.get(w.target.id)||0);tn[A]=V,p=Math.max(p,Math.abs(V-st[A]))}if(p>r*Math.max(at,1)){var H=st;st=tn,tn=H,zn=u===0&&!c,zr.distance(function(Y,K){return st[K]}),Ot(o)}}}}var Ni=T?Math.max(0,m(T.revealFade,600)):0,Jn=!1,dn=[],mn=null,Zn=0,Le=null,Wt=!1,Re=null,yt=null;function Gi(u,c){return typeof u=="string"?u:typeof u=="function"?u(c):u&&typeof u=="object"?u[c]:null}function At(u){return!!u&&isFinite(u.x)&&isFinite(u.y)}function Ui(){for(var u=0,c=0,p=0,A=0;A<Ce.length;A++)At(Ce[A])&&(u+=Ce[A].x,c+=Ce[A].y,p++);return p>0?[u/p,c/p]:null}function Oi(u,c,p,N){if(u.vx=0,u.vy=0,!At(u)){if(N){var w=ct(ne/2,re/2);if(isFinite(w[0])&&isFinite(w[1])){var z=Math.random()*2*Math.PI,V=1/Math.max(X.k,1e-9);u.x=w[0]+Math.cos(z)*V,u.y=w[1]+Math.sin(z)*V;return}}var H=c!=null&&Me(c)?it.get(c):null;if(!At(H)){H=null;for(var Y=0;Y<_e.links.length&&!H;Y++){var K=_e.links[Y],ie=K.source===u?K.target:K.target===u?K.source:null;ie&&Me(ie.id)&&At(ie)&&(H=ie)}}var N=Ui(),fe,we,Ee,Se;if(H)we=H.x,Ee=H.y,fe=N?Math.atan2(Ee-N[1],we-N[0]):Math.random()*2*Math.PI,(!N||Math.hypot(we-N[0],Ee-N[1])<1)&&(fe=Math.random()*2*Math.PI),fe+=(Math.random()-.5)*(Math.PI/1.5),Se=H.radius+u.radius+4;else{var Ze=rn();we=N?N[0]:0,Ee=N?N[1]:0,fe=Math.random()*2*Math.PI,Se=isFinite(Ze.minX)?Math.hypot(Ze.maxX-Ze.minX,Ze.maxY-Ze.minY)/2+Math.max(at,30):Math.random()*10}if(u.x=we+Math.cos(fe)*Se,u.y=Ee+Math.sin(fe)*Se,p&&H){var dt=Math.max(.6*at,3*(H.radius+u.radius))/1.5;u.vx=Math.cos(fe)*dt,u.vy=Math.sin(fe)*dt}}}function Wi(){var u=Z.alpha();Z.stop(),Ue=Xr(),Ce=Ue.nodes,me=Zt.filter(function(c){return Me(c.sim.id)}),Ie=nu.filter(function(c){return Me(c.source.sim.id)&&Me(c.target.sim.id)}),Et.nodes=me,Et.links=Ie,Z=fr(v,Ue,Hr),Z.stop(),Z.alpha(Math.max(u,.3)),zr=Z.force("link"),st=Ue.links.map(function(){return at}),tn=st.slice(),zn=!0,an=Sr(me,Ie,ve),ge=bu(ft()),Qn(),sn(),Pe=null,qe=!0,oe=!0}function Xi(){if(dn.length!==0){var u=dn;if(dn=[],Be!==null){for(var c=0,p=0;p<u.length;p++)for(var A=u[p].ids,w=0;w<A.length;w++){var z=A[w],V=it.get(z);if(!(!V||Be.has(z))){var H=!!u[p].pop;Oi(V,Gi(u[p].from,z),H,!!u[p].centre),Be.add(z);var Y=lt.get(z);Y.revealMs=Math.max(0,m(u[p].fade,Ni)),Y.revealPop=H,Y.reveal=Y.revealMs>0?0:1,Y.highlight=0,Y.reveal<1&&(Jn=!0),c++}}c!==0&&Wi()}}}function Hi(u){var c=1.70158,p=u-1;return Math.max(0,1+(c+1)*p*p*p+c*p*p)}function zi(u){if(!Jn)return!1;for(var c=!1,p=0;p<me.length;p++){var A=me[p];A.reveal>=1||(A.reveal=A.revealMs>0?Math.min(1,A.reveal+u/A.revealMs):1,A.reveal<1&&(c=!0))}return Jn=c,!0}var Je=null;function xu(){Je&&Je!==Ke&&Je!==he&&(Je.fx=null,Je.fy=null),Je=null}function ji(u){Wt=!1;var c=mn!==null&&Me(mn)?it.get(mn):null;if(!c||!At(c)||!Xe||q||!(Zn>0)||c===Ke||c===he){xu();return}Je!==c&&xu(),Je=c;var p=Xe[0],A=Xe[1];Le&&(p=ne/2+Le[0]*Math.tanh((p-ne/2)/Le[0]),A=re/2+Le[1]*Math.tanh((A-re/2)/Le[1]));var w=ct(p,A),z=w[0]-c.x,V=w[1]-c.y,H=Math.hypot(z,V);if(isFinite(H)&&H>=.5){var Y=H*(1-Math.pow(.96,u/16.666666666666668)),K=Zn*u/1e3/Math.max(X.k,1e-9),ie=Math.min(H,Y,K);c.x+=z/H*ie,c.y+=V/H*ie,Wt=!0}if(Le){var N=nt(B,c.x*X.k+X.x,c.y*X.k+X.y),fe=j(N.x,ne/2-Le[0],ne/2+Le[0]),we=j(N.y,re/2-Le[1],re/2+Le[1]);if(fe!==N.x||we!==N.y){var Ee=ct(fe,we);isFinite(Ee[0])&&isFinite(Ee[1])&&(c.x=Ee[0],c.y=Ee[1],Wt=!0)}}if(c.fx=c.x,c.fy=c.y,!!Wt){Pe=null,qe=!0,oe=!0;for(var Se=0;Se<Ie.length;Se++)if(Ie[Se].source.sim===c||Ie[Se].target.sim===c){Ot(.05);break}}}function Yi(){if(on.length!==0){var u=on;on=[];for(var c=0;c<u.length;c++)try{T.onHover(u[c])}catch(p){console.error("[Graph] Director error:",p)}}}var Vi={nodes:function(){return _e.nodes.map(function(u){return{id:u.id,text:u.text,tag:u.tag,external:u.external}})},links:function(){return _e.links.map(function(u){return[u.source.id,u.target.id]})},isRevealed:function(u){return it.has(u)&&Me(u)},reveal:function(u,c,p){dn.push({ids:[].concat(u||[]),from:c,fade:p&&p.fade,pop:!!(p&&p.pop),centre:!!(p&&p.centre)}),oe=!0},follow:function(u,c,p){mn=u??null,Zn=m(c,120);var A=Array.isArray(p)?p[0]:p,w=Array.isArray(p)?p[1]:p;Le=A>0&&w>0?[A/2,w/2]:null,oe=!0},lensOutside:function(u){if(!u)Re=null;else{var c=Array.isArray(u.box)?u.box[0]:u.box,p=Array.isArray(u.box)?u.box[1]:u.box;Re={box:c>0&&p>0?[c/2,p/2]:null,pull:j(m(u.pull,Nn),0,.9)}}Pe=null,Du(),oe=!0},setStableFit:function(u){uu=!!u,Pe=null,oe=!0},pinLabel:function(u,c){var p=lt.get(u);p&&(p.labelPin=c===!1?0:typeof c=="number"?j(c,0,1):1,oe=!0)},positions:function(){for(var u={},c=0;c<Ce.length;c++)At(Ce[c])&&(u[Ce[c].id]=[Ce[c].x,Ce[c].y]);return u},hovered:function(){return ve}},er=!1,hn=performance.now();function Eu(u){if(!er){var c=j((u||performance.now())-hn,0,50);if(hn=u||performance.now(),T&&Yi(),Ti(c)&&(oe=!0,qe=!0),T&&(Xi(),zi(c)&&(oe=!0),ji(c)),he&&q){var p=ct(q.last[0],q.last[1]),A=Math.hypot(p[0]-he.x,p[1]-he.y);A>s/Math.max(X.k,1e-9)&&(Yn=hn,Ot(.3)),he.fx=he.x=p[0],he.fy=he.y=p[1],Pe=null,He=[p[0],p[1]],Z.focusCentre(He),oe=!0}var w=!1;if(Bi(),Qn(),ve!==null||he){var z=hn-Yn,V=cr(z,bi,$r),H=he?V:cr(z,gi,$r);Z.settle(V,H);var Y=l/Math.max(X.k,1e-9);w=V===0&&H===0&&!Z.focusOutOfBounds(Y)&&!Z.focusOffRing(Y)}else Z.settle(1,1);if(!w&&Z.alpha()>=Z.alphaMin()&&(Z.tick(),Pe=null,oe=!0,qe=!0),Wn&&(Wn=!1,Ci(),oe=!0),oe||su){oe=!1,jo(me,X,B,Ft);for(var K=0;K<me.length;K++){var ie=me[K].reveal;ie>=1||(me[K].screen.visibility*=ye(0,1,ie),me[K].revealPop&&(me[K].screen.scale*=Hi(ie)))}ce==="scroll"?lu&&Qe(wi()):(ve!==null||Wt&&pt)&&Xe&&!q&&Qe(qn(Xe));var N=Vr>0?c/Vr:1,fe=ve!==null?1:0;ln=zt(ln,fe,N),su=Vo(me,Ie,N)||ln!==fe,Et.hoveredId=ve,Et.hoverAmount=ye(0,1,ln),Kn.x=B.cx,Kn.y=B.cy,Et.labelOpacity=ye(0,1,Jt),Ko(Et,_u),ke.render(_u)}Pi(),requestAnimationFrame(Eu)}}if(T&&typeof T.attach=="function")try{T.attach(Vi)}catch(u){console.error("[Graph] Director error:",u)}return Eu(),function(){er=!0,Z.stop(),ae.removeEventListener("pointerdown",du),ae.removeEventListener("pointermove",mu),ae.removeEventListener("pointerup",fn),ae.removeEventListener("pointercancel",fn),ae.removeEventListener("pointerleave",hu),window.removeEventListener("pointermove",pu),document.documentElement.removeEventListener("mouseleave",vu),ke.destroy()}}var pe=[],Q=[],be=0,de=0;function jt(){for(var y=0;y<pe.length;y++)pe[y]();pe=[]}function Tn(){de++;for(var y=0;y<Q.length;y++)Q[y]();Q=[]}var Ye=[],Bt=[],Yt=null,Vt=null,$t=null;function ui(y,te){for(var W=y.composedPath?y.composedPath():[y.target],T=0;T<W.length;T++)if(W[T].matches&&W[T].matches(te))return!0;return!1}function Ln(){Tn();for(var y=0;y<Ye.length;y++){Ye[y].classList.remove("active");var te=Ye[y].closest(".sidebar");te&&(te.style.zIndex="")}}function Mt(){for(var y=0;y<Ye.length;y++)if(Ye[y].classList.contains("active"))return!0;return!1}function wn(){Tn();for(var y=de,te=D(),W=0;W<Ye.length;W++){var T=Ye[W];T.classList.add("active");var Ne=T.closest(".sidebar");Ne&&(Ne.style.zIndex="1");var Ve=T.querySelector(".global-graph-container");Ve&&(function(ht){L(ht,te,void 0).then(function(ue){y!==de?ue():Q.push(ue)}).catch(function(ue){console.error("[Graph] Global render error:",ue)})})(Ve)}}function wr(){Mt()?Ln():wn()}function Br(){jt();var y=++be,te=D();ee(te);for(var W=document.querySelectorAll(".graph-container"),T=0;T<W.length;T++)(function(Ne){L(Ne,te,y).then(function(Ve){y===be&&pe.push(Ve)}).catch(function(Ve){console.error("[Graph] Local render error:",Ve)})})(W[T])}function qt(y){var te=y.detail?y.detail.url:D();if(ee(tt(te)),Br(),Ye=Array.from(document.querySelectorAll(".global-graph-outer")),$t)for(var W=0;W<Bt.length;W++)Bt[W].removeEventListener("click",$t);Bt=Array.from(document.querySelectorAll(".global-graph-icon")),$t=function(){wr()};for(var W=0;W<Bt.length;W++)Bt[W].addEventListener("click",$t);Yt&&document.removeEventListener("click",Yt),Yt=function(T){Mt()&&!ui(T,".global-graph-container, .global-graph-icon")&&Ln()},document.addEventListener("click",Yt),Vt&&document.removeEventListener("keydown",Vt),Vt=function(T){if(T.key==="Escape"){Mt()&&Ln();return}T.key==="g"&&(T.ctrlKey||T.metaKey)&&!T.shiftKey&&(T.preventDefault(),wr())},document.addEventListener("keydown",Vt),Mt()&&wn()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){qt({detail:{url:D()}})}):qt({detail:{url:D()}}),document.addEventListener("prenav",function(){jt(),Tn()}),document.addEventListener("nav",qt),document.addEventListener("render",qt),document.addEventListener("themechange",G),window.quartzGraph={version:1,render:function(y,te,W){return L(y,te,void 0,W||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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