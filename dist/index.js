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
var graph_inline_default = 'var Zi=Object.defineProperty;var ea=(e,t,r)=>t in e?Zi(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Fn=(e,t,r)=>ea(e,typeof t!="symbol"?t+"":t,r);var tl=Object.hasOwnProperty;var Pu,ce,Nu,ta,nt,Bu,Gu,Uu,sr,bn,Yt,Ou,mr,fr,dr,na,Wu={},En=[],ra=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,An=Array.isArray;function Ve(e,t){for(var r in t)e[r]=t[r];return e}function hr(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function cr(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++Nu,__i:-1,__u:0};return a==null&&ce.vnode!=null&&ce.vnode(i),i}function Lt(e){return e.children}function xn(e,t){this.props=e,this.context=t}function Tt(e,t){if(t==null)return e.__?Tt(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Tt(e):null}function ua(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=Ve({},t);i.__v=t.__v+1,ce.vnode&&ce.vnode(i),ju(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??Tt(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,aa(o,i,a),t.__e=t.__=null,i.__e!=r&&Xu(i)}}function Xu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Xu(e)}function Mu(e){(!e.__d&&(e.__d=!0)&&nt.push(e)&&!yn.__r++||Bu!=ce.debounceRendering)&&((Bu=ce.debounceRendering)||Gu)(yn)}function yn(){try{for(var e,t=1;nt.length;)nt.length>t&&nt.sort(Uu),e=nt.shift(),t=nt.length,ua(e)}finally{nt.length=yn.__r=0}}function Hu(e,t,r,o,a,i,l,c,n,d,m){var _,s,D,F,v,b,R,S=o&&o.__k||En,U=t.length;for(n=oa(r,t,S,n,U),_=0;_<U;_++)(D=r.__k[_])!=null&&(s=D.__i!=-1&&S[D.__i]||Wu,D.__i=_,b=ju(e,D,s,a,i,l,c,n,d,m),F=D.__e,D.ref&&s.ref!=D.ref&&(s.ref&&pr(s.ref,null,D),m.push(D.ref,D.__c||F,D)),v==null&&F!=null&&(v=F),(R=!!(4&D.__u))||s.__k===D.__k?(n=zu(D,n,e,R),R&&s.__e&&(s.__e=null)):typeof D.type=="function"&&b!==void 0?n=b:F&&(n=F.nextSibling),D.__u&=-7);return r.__e=v,n}function oa(e,t,r,o,a){var i,l,c,n,d,m=r.length,_=m,s=0;for(e.__k=new Array(a),i=0;i<a;i++)(l=t[i])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[i]=cr(null,l,null,null,null):An(l)?l=e.__k[i]=cr(Lt,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[i]=cr(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[i]=l,n=i+s,l.__=e,l.__b=e.__b+1,c=null,(d=l.__i=ia(l,r,n,_))!=-1&&(_--,(c=r[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(a>m?s--:a<m&&s++),typeof l.type!="function"&&(l.__u|=4)):d!=n&&(d==n-1?s--:d==n+1?s++:(d>n?s--:s++,l.__u|=4))):e.__k[i]=null;if(_)for(i=0;i<m;i++)(c=r[i])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=Tt(c)),$u(c,c));return o}function zu(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=zu(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Tt(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function ia(e,t,r,o){var a,i,l,c=e.key,n=e.type,d=t[r],m=d!=null&&(2&d.__u)==0;if(d===null&&c==null||m&&c==d.key&&n==d.type)return r;if(o>(m?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((d=t[l=a>=0?a--:i++])!=null&&(2&d.__u)==0&&c==d.key&&n==d.type)return l}return-1}function ku(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||ra.test(t)?r:r+"px"}function gn(e,t,r,o,a){var i,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||ku(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||ku(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Ou,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[Yt]=o[Yt]:(r[Yt]=mr,e.addEventListener(t,i?dr:fr,i)):e.removeEventListener(t,i?dr:fr,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Iu(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[bn]==null)t[bn]=mr++;else if(t[bn]<r[Yt])return;return r(ce.event?ce.event(t):t)}}}function ju(e,t,r,o,a,i,l,c,n,d){var m,_,s,D,F,v,b,R,S,U,G,g,k,E,h,x,C=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),i=[c=t.__e=r.__e]),(m=ce.__b)&&m(t);e:if(typeof C=="function"){_=l.length;try{if(S=t.props,U=C.prototype&&C.prototype.render,G=(m=C.contextType)&&o[m.__c],g=m?G?G.props.value:m.__:o,r.__c?R=(s=t.__c=r.__c).__=s.__E:(U?t.__c=s=new C(S,g):(t.__c=s=new xn(S,g),s.constructor=C,s.render=sa),G&&G.sub(s),s.state||(s.state={}),s.__n=o,D=s.__d=!0,s.__h=[],s._sb=[]),U&&s.__s==null&&(s.__s=s.state),U&&C.getDerivedStateFromProps!=null&&(s.__s==s.state&&(s.__s=Ve({},s.__s)),Ve(s.__s,C.getDerivedStateFromProps(S,s.__s))),F=s.props,v=s.state,s.__v=t,D)U&&C.getDerivedStateFromProps==null&&s.componentWillMount!=null&&s.componentWillMount(),U&&s.componentDidMount!=null&&s.__h.push(s.componentDidMount);else{if(U&&C.getDerivedStateFromProps==null&&S!==F&&s.componentWillReceiveProps!=null&&s.componentWillReceiveProps(S,g),t.__v==r.__v||!s.__e&&s.shouldComponentUpdate!=null&&s.shouldComponentUpdate(S,s.__s,g)===!1){t.__v!=r.__v&&(s.props=S,s.state=s.__s,s.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(M){M&&(M.__=t)}),En.push.apply(s.__h,s._sb),s._sb=[],s.__h.length&&l.push(s);break e}s.componentWillUpdate!=null&&s.componentWillUpdate(S,s.__s,g),U&&s.componentDidUpdate!=null&&s.__h.push(function(){s.componentDidUpdate(F,v,b)})}if(s.context=g,s.props=S,s.__P=e,s.__e=!1,k=ce.__r,E=0,U)s.state=s.__s,s.__d=!1,k&&k(t),m=s.render(s.props,s.state,s.context),En.push.apply(s.__h,s._sb),s._sb=[];else do s.__d=!1,k&&k(t),m=s.render(s.props,s.state,s.context),s.state=s.__s;while(s.__d&&++E<25);s.state=s.__s,s.getChildContext!=null&&(o=Ve(Ve({},o),s.getChildContext())),U&&!D&&s.getSnapshotBeforeUpdate!=null&&(b=s.getSnapshotBeforeUpdate(F,v)),h=m!=null&&m.type===Lt&&m.key==null?Vu(m.props.children):m,c=Hu(e,An(h)?h:[h],t,r,o,a,i,l,c,n,d),s.base=t.__e,t.__u&=-161,s.__h.length&&l.push(s),R&&(s.__E=s.__=null)}catch(M){if(l.length=_,t.__v=null,n||i!=null){if(M.then){for(t.__u|=n?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),t.__e=c}else if(i!=null)for(x=i.length;x--;)hr(i[x])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),M.then||Yu(t),ce.__e(M,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=la(r.__e,t,r,o,a,i,l,n,d);return(m=ce.diffed)&&m(t),128&t.__u?void 0:c}function Yu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Yu))}function aa(e,t,r){for(var o=0;o<r.length;o++)pr(r[o],r[++o],r[++o]);ce.__c&&ce.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){ce.__e(i,a.__v)}})}function Vu(e){return typeof e!="object"||e==null||e.__b>0?e:An(e)?e.map(Vu):e.constructor!==void 0?null:Ve({},e)}function la(e,t,r,o,a,i,l,c,n){var d,m,_,s,D,F,v,b=r.props||Wu,R=t.props,S=t.type;if(S=="svg"?a="http://www.w3.org/2000/svg":S=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((D=i[d])&&"setAttribute"in D==!!S&&(S?D.localName==S:D.nodeType==3)){e=D,i[d]=null;break}}if(e==null){if(S==null)return document.createTextNode(R);e=document.createElementNS(a,S,R.is&&R),c&&(ce.__m&&ce.__m(t,i),c=!1),i=null}if(S==null)b===R||c&&e.data==R||(e.data=R);else{if(i=S=="textarea"&&R.defaultValue!=null?null:i&&Pu.call(e.childNodes),!c&&i!=null)for(b={},d=0;d<e.attributes.length;d++)b[(D=e.attributes[d]).name]=D.value;for(d in b)D=b[d],d=="dangerouslySetInnerHTML"?_=D:d=="children"||d in R||d=="value"&&"defaultValue"in R||d=="checked"&&"defaultChecked"in R||gn(e,d,null,D,a);for(d in R)D=R[d],d=="children"?s=D:d=="dangerouslySetInnerHTML"?m=D:d=="value"?F=D:d=="checked"?v=D:c&&typeof D!="function"||b[d]===D||gn(e,d,D,b[d],a);if(m)c||_&&(m.__html==_.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[];else if(_&&(e.innerHTML=""),Hu(t.type=="template"?e.content:e,An(s)?s:[s],t,r,o,S=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,l,i?i[0]:r.__k&&Tt(r,0),c,n),i!=null)for(d=i.length;d--;)hr(i[d]);c&&S!="textarea"||(d="value",S=="progress"&&F==null?e.removeAttribute("value"):F!=null&&(F!==e[d]||S=="progress"&&!F||S=="option"&&F!=b[d])&&gn(e,d,F,b[d],a),d="checked",v!=null&&v!=e[d]&&gn(e,d,v,b[d],a))}return e}function pr(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){ce.__e(a,r)}}function $u(e,t,r){var o,a;if(ce.unmount&&ce.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||pr(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){ce.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&$u(o[a],t,r||typeof e.type!="function");r||hr(e.__e),e.__c=e.__=e.__e=void 0}function sa(e,t,r){return this.constructor(e,r)}Pu=En.slice,ce={__e:function(e,t,r,o){for(var a,i,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(c){e=c}throw e}},Nu=0,ta=function(e){return e!=null&&e.constructor===void 0},xn.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Ve({},this.state),typeof e=="function"&&(e=e(Ve({},r),this.props)),e&&Ve(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Mu(this))},xn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Mu(this))},xn.prototype.render=Lt,nt=[],Gu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Uu=function(e,t){return e.__v.__b-t.__v.__b},yn.__r=0,sr=Math.random().toString(8),bn="__d"+sr,Yt="__a"+sr,Ou=/(PointerCapture)$|Capture$/i,mr=0,fr=Iu(!1),dr=Iu(!0),na=0;function rt(e){let t=ma(da(e,"index"),!0);return t.length===0?"/":t}function qu(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function vr(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function wt(e,t){let r=t??vr(),o=e.startsWith("/")?e:"/"+e;return r+o}function fa(e,t){return e===t||e.endsWith("/"+t)}function da(e,t){return fa(e,t)&&(e=e.slice(0,-t.length)),e}function ma(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Ku(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Qu(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function Cn(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function pt(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function z(e,t,r){return Math.min(r,Math.max(t,e))}function Fe(e,t,r){return e+(t-e)*r}function Ee(e,t,r){let o=z((r-e)/(t-e),0,1);return o*o*(3-2*o)}function ha(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var uo=8;function pa(e,t,r,o=uo){let a=t,i=r,l=-1,c=-1;for(let n=0;n<r;n++){let d=n*t*4;for(let m=0;m<t;m++)e[d+m*4+3]<=o||(m<a&&(a=m),m>l&&(l=m),n<i&&(i=n),c=n)}return l<0?null:{x:a,y:i,width:l-a+1,height:c-i+1}}var va=4096*4096;function oo(e,t,r=1){let o=z(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>va;)a/=2;return a}function Da(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Ju(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var _a={disc:.9,diamond:1},Fa=.98;function ga(e,t,r,o,a=uo){let i=pa(e,t,r,a);if(!i)return null;let l=i.x+i.width/2,c=i.y+i.height/2,n=0,d=0;for(let m=i.y;m<i.y+i.height;m++){let _=m*t*4,s=Math.abs(m+.5-c)+.5;for(let D=i.x;D<i.x+i.width;D++){if(e[_+D*4+3]<=a)continue;d++;let F=Math.abs(D+.5-l)+.5,v=o==="diamond"?F+s:Math.hypot(F,s);v>n&&(n=v)}}return{bounds:i,cover:d/(i.width*i.height),reach:n}}function ba(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*_a[e.shape]}var Rn=128;function io(e,t,r={shape:"disc",ring:0}){let o=Da(e),a=o?o[0]/o[1]:1,i=a>=1?Rn:Math.max(1,Math.round(Rn*a)),l=a>=1?Math.max(1,Math.round(Rn/a)):Rn,c={x:0,y:0,width:i,height:l},n=Ju(i,l,{willReadFrequently:!0}),d=Ju(t,t);if(!n||!d)return null;try{n[1].drawImage(e,0,0,i,l)}catch{return null}let m=null;try{m=ga(n[1].getImageData(0,0,i,l).data,i,l,r.shape)}catch{}let _,s,D;if(m&&m.cover<Fa&&m.reach>0)_=t/2*ba(r)/m.reach,s=m.bounds.x+m.bounds.width/2,D=m.bounds.y+m.bounds.height/2;else{let F=ha(m?m.bounds:c);_=t/F.width,s=F.x+F.width/2,D=F.y+F.height/2}try{d[1].drawImage(e,t/2-s*_,t/2-D*_,i*_,l*_)}catch{return null}return d[0]}var xa={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Zu(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=xa[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var eo=512;function to(e){return String(Math.round(e*1e3)/1e3)}function Ea(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,s=>" ".repeat(s.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,i=e.slice(o,a),l=new Map;for(let s of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))l.set(s[1].toLowerCase(),s[2]??s[3]??"");let c=Zu(l.get("width")),n=Zu(l.get("height"));if(c!==null&&n!==null)return e;let d=(l.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),m=d.length===4&&d.every(Number.isFinite)&&d[2]>0&&d[3]>0?d[2]/d[3]:null;m!==null?c!==null?n=c/m:n!==null?c=n*m:(c=m>=1?eo:eo*m,n=c/m):(c=c??300,n=n??150);let _=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${to(c)}" height="${to(n)}"`);return e.slice(0,o)+_+e.slice(a)}function ya(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Aa(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(ya(e,r.type)){let o=Ea(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function no(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var ro=new Map;function ao(e){let t=ro.get(e);return t||(t=Aa(e).then(r=>no(r,!1),()=>no(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),ro.set(e,t)),t}function Ca(e,t,r){let o=e.map((m,_)=>_).sort((m,_)=>(t[_]??0)-(t[m]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),l=0,c=0,n=0,d=0;for(let m of o){let _=e[m]??0,s=t[m]??0;l>0&&l+_>r&&(c+=n,l=0,n=0),a[m]=l,i[m]=c,l+=_,n=Math.max(n,s),d=Math.max(d,l)}return{x:a,y:i,width:d,height:c+n}}var Ra=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Sa(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function lo(e,t,r){let o=[],a=[],i=0;for(let l of e){let c=a.length>0&&l.spaced?r+l.width:l.width;a.length>0&&i+c>t?(o.push(a),a=[l],i=l.width):(a.push(l),i+=c)}return a.length>0&&o.push(a),o}function Ta(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let l of e.split(/\\s+/)){if(l==="")continue;let c=[];if(r(l)<=t)c.push(l);else for(let n of l.match(Ra)??[l])r(n)<=t?c.push(n):c.push(...Sa(n));c.forEach((n,d)=>o.push({text:n,width:r(n),spaced:d===0}))}if(o.length===0)return[e];let a=r(" "),i=lo(o,t,a);if(i.length>1){let l=0,c=0;for(let m of o)l+=m.width,c=Math.max(c,m.width);let n=Math.max(c,l/i.length),d=t;for(let m=0;m<20&&d-n>.25;m++){let _=(n+d)/2,s=lo(o,_,a);s.length<=i.length?(i=s,d=_):n=_}}return i.map(l=>l.map((c,n)=>n>0&&c.spaced?" "+c.text:c.text).join(""))}var Sn=4;function so(e,t,r,o,a,i=2,l=0){let c=document.createElement("canvas"),n=c.getContext("2d");if(!n)throw new Error("2D canvas unavailable for graph labels");let d=Math.min(4,Math.max(1,i)*Math.max(o,1)),m=null;for(;;){let _=t*d;n.font=`${_}px ${r}`;let s=n.measureText("Mg"),D=s.fontBoundingBoxAscent||_*.8,F=s.fontBoundingBoxDescent||_*.25,v=Math.ceil(D+F),b=Math.min(v,Math.ceil(_*1.2)),R=E=>n.measureText(E).width;m??(m=e.map(E=>Ta(E,l*d,R)));let S=m.map(E=>E.map(h=>Math.ceil(R(h)))),U=S.map(E=>Math.max(0,...E)),G=m.map(E=>v+(E.length-1)*b),g=Ca(U.map(E=>E+2*Sn),G.map(E=>E+2*Sn),a);if((g.width>a||g.height>a)&&d>.25){d*=.75;continue}c.width=z(g.width,1,a),c.height=z(g.height,1,a),n.font=`${_}px ${r}`,n.fillStyle="#fff",n.textBaseline="alphabetic";let k=m.map((E,h)=>{let x=(g.x[h]??0)+Sn,C=(g.y[h]??0)+Sn,M=U[h]??0,J=G[h]??0;return E.forEach((O,I)=>{let ee=Math.round((M-(S[h]?.[I]??M))/2);n.fillText(O,x+ee,C+I*b+D)}),{u0:x/c.width,v0:C/c.height,u1:(x+M)/c.width,v1:(C+J)/c.height,w:M/d,h:J/d}});return{canvas:c,rects:k}}}var Tn={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:20,hoverLinkSlack:14,hoverShift:1,hoverFade:250},co={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Dr(e){return(Math.pow(.01,1-z(e,0,1))-.01)/(1-.01)}function fo(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function mo(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function ho(e,t){return z(Math.log2(e)+1-t,0,1)}function Do(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:l}=e,c=e.hideTags===!0,n=e.showTags&&!c,d=h=>c&&h!==o&&h.startsWith("tags/"),m=[],_=new Set,s=new Set,D=new Set([...t.keys()].filter(h=>!d(h)));function F(h,x){let C=h+`\n`+x;h===x||_.has(C)||(_.add(C),m.push({source:h,target:x}))}t.forEach((h,x)=>{if(D.has(x)){for(let C of h.links??[]){let M=rt(C);D.has(M)&&F(x,M)}if(n)for(let C of h.tags??[]){if(i.includes(C))continue;let M=rt("tags/"+C);s.add(M),F(x,M)}}});let v=new Map;for(let h in r){let x=rt(h);if(D.has(x))for(let C of r[h]??[])!C||typeof C.url!="string"||(v.has(C.url)||v.set(C.url,C.text||C.url),F(x,C.url))}let b=new Map;for(let h of m)b.set(h.source,(b.get(h.source)??0)+1),b.set(h.target,(b.get(h.target)??0)+1);let R=new Set;if(a>=0){let h=[o],x=new Set([o]);for(let C=0;C<=a&&h.length>0;C++){let M=[];for(let J of h){R.add(J);for(let O of m)O.source===J&&!x.has(O.target)&&(x.add(O.target),M.push(O.target)),O.target===J&&!x.has(O.source)&&(x.add(O.source),M.push(O.source))}h=M}}else D.forEach(h=>R.add(h)),s.forEach(h=>R.add(h)),v.forEach((h,x)=>R.add(x));let S=e.linkImages??{},U=e.imageSize??1,G=h=>{let x=Object.prototype.hasOwnProperty.call(S,h)?S[h]:void 0;return typeof x=="string"&&x!==""?x:void 0},g=[],k=new Map;R.forEach(h=>{let x=v.has(h),C=!x&&h.startsWith("tags/"),M=x?v.get(h)??h:C?"#"+h.substring(5):t.get(h)?.title||h,J=G(h),O=mo(b.get(h)??0,l),I={id:h,text:M,external:x,tag:C,radius:J?O*U:O};J&&(I.image=J),g.push(I),k.set(h,I)});let E=[];for(let h of m){let x=k.get(h.source),C=k.get(h.target);x&&C&&E.push({source:x,target:C})}return{nodes:g,links:E,linkKeys:_}}function _o(e,t,r,o){return e*(1-t*Math.max(r,o))}function La(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function po(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,l)=>{o[l]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,l)=>o[l]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function vo(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(c=>{let n=e();return n.initialize?.(c,o),n})}let l=(c=>{for(let n of a)n(c)});return l.initialize=(c,n)=>{t=c,n&&(o=n),i()},l.setGroups=c=>{r=c,i()},l}function wa(e){let t=[],r=new Set,o=null,a=(i=>{let l=e*i;for(let c of t){let n=o!==null&&r.has(c.id)?o:null;c.vx=(c.vx??0)+((n?n[0]:0)-(c.x??0))*l,c.vy=(c.vy??0)+((n?n[1]:0)-(c.y??0))*l}});return a.initialize=i=>{t=i},a.setFocus=(i,l)=>{r=i,o=i.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function _r(e,t,r){return e>t?r>0?1-Ee(t,t+r,e):0:1}function Ba(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let l of e){let c=t.has(l.id)?r:o;l.vx=(l.vx??0)*c,l.vy=(l.vy??0)*c}});return a.initialize=i=>{e=i},a.setFactors=(i,l,c)=>{t=i,r=z(l,0,1),o=z(c,0,1)},a}function Ma(e=.25){let t=[],r=new Set,o=null,a=[0,0],i=c=>{if(a[0]=0,a[1]=0,!o||c.fx!=null||!r.has(c.id))return a;let n=c.x??0,d=c.y??0;return a[0]=z(n,o[0],o[2])-n,a[1]=z(d,o[1],o[3])-d,a},l=(c=>{if(o)for(let n of t){let[d,m]=i(n);d!==0&&(n.vx=(n.vx??0)+d*e),m!==0&&(n.vy=(n.vy??0)+m*e)}});return l.initialize=c=>{t=c},l.setBounds=(c,n)=>{r=c,o=c.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},l.outside=(c=0)=>{if(!o)return!1;for(let n of t){let[d,m]=i(n);if(Math.abs(d)>c||Math.abs(m)>c)return!0}return!1},l}function Fo(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),i=Math.max(t.shown,a),l=s=>Math.max(1,Math.floor(t.fits(s))||0);if(l(i)>=e){let s=a,D=i;if(l(s)>=e)return[{radius:s,count:e}];for(let F=0;F<30;F++){let v=(s+D)/2;l(v)>=e?D=v:s=v}return[{radius:D,count:e}]}let c=s=>{let D=t.next?t.next(s):NaN;return Math.max(s+o,Number.isFinite(D)?D:0)},n=[i];for(;;){let s=n[n.length-1];if(c(a)>s)break;let D=a,F=s;for(let v=0;v<30;v++){let b=(D+F)/2;c(b)<=s?D=b:F=b}n.push(D)}let d=[],m=e;for(let s=n.length-1;s>=0&&m>0;s--){let D=Math.min(m,l(n[s]));d.push({radius:n[s],count:D}),m-=D}let _=Math.max(i+o,t.hidden||0);for(;m>0;){let s=Math.min(m,Math.max(1,Math.floor(2*Math.PI*_/o)));d.push({radius:_,count:s}),m-=s,_+=o}return d}function go(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,l=e.y??0,c=t.map(F=>({id:F.id,theta:Math.atan2((F.y??0)-l,(F.x??0)-i)})).sort((F,v)=>F.theta-v.theta),n=r.filter(F=>F>0),d=n.reduce((F,v)=>F+v,0),m=[];n.forEach((F,v)=>{for(let b=0;b<F;b++)m.push({at:(b+(v+.5)/n.length)/F,ring:v})});for(let F=d;F<a;F++)m.push({at:(F-d+.5)/Math.max(a-d,1),ring:n.length-1});m.sort((F,v)=>F.at-v.at);let _=0,s=0;c.forEach((F,v)=>{let b=2*Math.PI*m[v].at;_+=Math.cos(F.theta-b),s+=Math.sin(F.theta-b)});let D=Math.hypot(_,s)>1e-9?Math.atan2(s,_):0;return c.forEach((F,v)=>{o.set(F.id,{angle:D+2*Math.PI*m[v].at,ring:Math.max(m[v].ring,0)})}),o}function ka(e=.1){let t=[],r=null,o=null,a=[],i=[0,0],l=n=>{i[0]=0,i[1]=0;let d=r&&o&&n.fx==null?o.get(n.id):void 0;if(!d||!r)return i;let m=a[d.ring]??a[0]??0;return i[0]=(r.x??0)+Math.cos(d.angle)*m-(n.x??0),i[1]=(r.y??0)+Math.sin(d.angle)*m-(n.y??0),i},c=(n=>{if(!(!r||!o))for(let d of t){let[m,_]=l(d);m!==0&&(d.vx=(d.vx??0)+m*e),_!==0&&(d.vy=(d.vy??0)+_*e)}});return c.initialize=n=>{t=n},c.setRing=(n,d,m)=>{let _=n&&d&&d.size>0&&m.length>0&&m.every(s=>Number.isFinite(s)&&s>=0);r=_?n:null,o=_?d:null,a=_?m:[]},c.outside=(n=0)=>{if(!r||!o)return!1;for(let d of t){let[m,_]=l(d);if(Math.hypot(m,_)>n)return!0}return!1},c}function Fr(e,t,r){let o=po(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((v,b)=>o[b]),i=vo(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=wa(r.centreStrength),c=new Set,n=vo(()=>e.forceCollide(v=>Math.max(60,v.radius)).strength(.5)),d=Ba(),m=ka(),_=Ma(),s=null,D=new Set,F=e.forceSimulation(t.nodes).force("charge",i).force("centre",l).force("link",a).force("collide",n).force("settle",d).force("ring",m).force("bounds",_);return F.isolate=(v,b=!0)=>{c=v,l.setFocus(c,null),d.setFactors(c,1,1),_.setBounds(c,s);let R=b?v:new Set;if(R.size===D.size&&[...R].every(U=>D.has(U)))return;D=R;let S=La(t.nodes,D);i.setGroups(S),n.setGroups(S),o=po(t.links,D,r.linkStrength),a.strength((U,G)=>o[G])},F.focusCentre=v=>{l.setFocus(c,v)},F.settle=(v,b)=>{d.setFactors(c,v,b)},F.focusBounds=v=>{s=v,_.setBounds(c,s)},F.focusOutOfBounds=(v=0)=>_.outside(v),F.focusRing=(v,b,R)=>{m.setRing(v,b,R)},F.focusOffRing=(v=0)=>m.outside(v),F}function xr(e){return Math.min(e.margin,e.width/2,e.height/2)}function bo(e,t,r){let o=xr(e);return[z(t,o,e.width-o),z(r,o,e.height-o)]}function xo(e,t,r){let o=xr(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function Eo(e,t){return Math.max(e==="focus"?.05:1,t)}function yo(e){return Eo(e.mode,e.magnification)}var gr={m:1,a:0};function Ao(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(gr.m=Eo(e.mode,t.magnification),gr.a=Math.min(1,t.amount),gr)}function Vt(e,t){return e*t/((e-1)*t+1)}function br(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function ut(e,t,r,o={x:0,y:0,scale:1}){let a=yo(e),i=Ao(e),l=t-e.cx,c=r-e.cy,n=Math.hypot(l,c);if(n<1e-9){let F=v=>v<1?1/v:v;return o.x=e.cx,o.y=e.cy,o.scale=i?Fe(F(a),F(i.m),i.a):F(a),o}let d=l/n,m=c/n,_=xo(e,d,m),s=n/_,D;if(e.mode==="focus"){if(s=Math.min(s,1),D=Vt(a,s),o.scale=br(a,s,D),i){let F=Vt(i.m,s);D=Fe(D,F,i.a),o.scale=Fe(o.scale,br(i.m,s,F),i.a)}}else D=Vt(a,s),o.scale=br(a,s,D);return o.x=e.cx+d*D*_,o.y=e.cy+m*D*_,o}function Ln(e,t,r){let o=yo(e),a=t-e.cx,i=r-e.cy,l=Math.hypot(a,i);if(l<1e-9)return[e.cx,e.cy];let c=a/l,n=i/l,d=xo(e,c,n),m,_=Ao(e);if(_){let s=Math.min(l/d,1),D=0,F=1;for(let v=0;v<40;v++){let b=(D+F)/2;Fe(Vt(o,b),Vt(_.m,b),_.a)<s?D=b:F=b}m=(D+F)/2}else if(e.mode==="focus"){let s=Math.min(l/d,1);m=s/(o-(o-1)*s)}else{let s=o>1?o/(o-1)*.999999999:1/0,D=Math.min(l/d,s);m=D/(o-(o-1)*D)}return[e.cx+c*m*d,e.cy+n*m*d]}function $t(e,t){return!(e>1+1e-9)||!(t>0)?1:z((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Co(e,t){let r=xr(e),o=z(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function Ro(e,t){return t>0?Ee(2/3*t,t,e):1}function wn(e,t,r,o,a,i){let l=Math.max(r-e,0,e-a),c=Math.max(o-t,0,t-i);return Math.hypot(l,c)}function Er(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Ia=.7;function So(e,t){return t>0?1-Ee(Ia*t,t,e):1}function To(e){return Math.min(16,.25*e)}function yr(e,t,r){if(e*t>=0||!(r>0))return e;let o=z(t/r,-1,1);return e*(1-o*o)}var Bt=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Lo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Bt}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,wo=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Bo=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Mo(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${ko}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n  // A wall is a thin, darker film between two cells.\n  col *= 1.0 - 0.25 * film * fill;\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var $e=2048,ko=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${$e}, i / ${$e}), 0);\n}`,Io=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Bt}\n${ko}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Po=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,No=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Bt}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Go=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Uo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Bt}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Oo=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Wo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${Bt}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Xo=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Ho=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Bt}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,zo=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var ot=class{constructor(t,r=64){Fn(this,"stride",t);Fn(this,"data");Fn(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Cr=13,Rr=4,Sr=8,Tr=9,Lr=14,wr=9,qo=0,Br=1,Ce=.001,Pa=.8,Na=5,Ga=10,Ua=.15,Mr=24,Oa=0,jo=1,Yo=2,Wa=3;function Ar(){return{glow:0,field:new ot(Cr),cells:new ot(Rr),lines:new ot(Sr),arrows:new ot(Tr),nodes:new ot(Lr)}}function kr(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Ar(),Ar(),Ar()],labels:new ot(wr)}}function kt(e){return Math.sqrt(Math.min(e,2))}var Xa={hideScale:0,labelRadius:0};function Ko(e,t,r,o=Xa){let a=kt(t.k);for(let i of e){let l=i.screen;ut(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,l),l.visibility=Ro(l.scale,o.hideScale),l.scale*=a,l.labelRange=So(Math.hypot(l.x-r.cx,l.y-r.cy),o.labelRadius)}}function Ir(e){return e<=1?e:Math.sqrt(e)}function Qo(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=Ce)continue;let l=Math.hypot(i.screen.x-t,i.screen.y-r)-it(i);l>=o||a.set(i.sim.id,1-Ee(0,o,l))}return a}function Pr(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function Jo(e,t,r){let o=!1,a=i=>{let l=i.active?1:0,c=qt(i.highlight??0,l,r);i.highlight=c,c!==l&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function qt(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Mt(e){return e.highlight===void 0?e.active?1:0:Ee(0,1,e.highlight)}function Ha(e,t){let r=1-z(t,0,1);return e?[0,r,1]:[r<1-Ce?1:0,r,0]}function it(e){return e.sim.radius*e.screen.scale}function Nr(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<it(e)+4}function Zo(e,t,r,o=()=>!0){let a=null,i=1/0;for(let l of e){if(!o(l)||!Nr(l,t,r))continue;let c=Math.hypot(t-l.screen.x,r-l.screen.y);c<i&&(a=l,i=c)}return a}function Gr(e,t,r,o=null){return o&&Nr(o,t,r)?o:Zo(e,t,r)}function za(e,t,r,o,a,i){let l=a-r,c=i-o,n=l*l+c*c,d=n>0?z(((e-r)*l+(t-o)*c)/n,0,1):0;return Math.hypot(e-(r+d*l),t-(o+d*c))}function ja(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,l=a.target.screen;i.visibility<.5&&l.visibility<.5||(o=Math.min(o,za(t,r,i.x,i.y,l.x,l.y)))}return o}function ei(e,t,r,o,a,i){return!a||!(i>0)||Nr(a,r,o)||!(ja(t,r,o)<=i)?Gr(e,r,o,a):Zo(e,r,o,l=>l.active&&l!==a)??a}function ti(e,t=kr()){let{nodes:r,links:o,hoveredId:a,options:i,palette:l}=e,c=z(e.hoverAmount??(a!==null?1:0),0,1),n=g=>t.layers[g.active?Yo:jo],d=(g,k)=>{let E=Ha(g.active,Mt(g));for(let h=0;h<Wa;h++){let x=E[h];x>Ce&&k(t.layers[h],x)}};t.labelColor=l.dark;let m=e.labelClip;t.labelClip=m&&m.radius>0?[m.x,m.y,m.radius]:[0,0,0];for(let g of t.layers)g.field.reset(),g.cells.reset(),g.lines.reset(),g.arrows.reset(),g.nodes.reset();t.labels.reset();let _=Pa*c,s=g=>i.focusOnHover?_*(1-Mt(g)):0,D=Cn(l.lightgray,l.light,_),F=Cn(l.gray,l.light,_),v=(g,k,E)=>pt(g,k,D,l.gray,Mt(E)),b=(g,k,E)=>pt(g,k,F,l.gray,Mt(E)),R=()=>{if(t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let g of o){if(!g.drawLine)continue;let k=Math.min(g.source.screen.visibility,g.target.screen.visibility);if(k<=Ce)continue;let E=n(g).lines,h=E.alloc(),x=E.data;x[h]=g.source.screen.x,x[h+1]=g.source.screen.y,x[h+2]=g.target.screen.x,x[h+3]=g.target.screen.y,v(x,h+4,g),x[h+7]=k}};if(i.organic){let g=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:g,blend:Na*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2},t.layers[Oa].glow=0,t.layers[jo].glow=i.organicGlow,t.layers[Yo].glow=0}else t.membrane=null;if(t.membrane){let g=t.membrane.style==="cells",k=g?Math.max(0,i.cellSize??Ga):0,E=Cn(l.lightgray,l.gray,.3);t.lineHalfWidth=0;for(let h of r){let x=h.screen.visibility;if(x<=Ce)continue;let C=s(h),M=it(h)+k;d(h,(J,O)=>{let I=J.field.alloc(),ee=J.field.data;if(ee[I]=0,ee[I+1]=h.screen.x,ee[I+2]=h.screen.y,ee[I+3]=h.screen.x,ee[I+4]=h.screen.y,ee[I+5]=M,ee[I+6]=M,ee[I+10]=x,ee[I+11]=x,ee[I+12]=O,!g){pt(ee,I+7,h.stroke,l.light,C);return}pt(ee,I+7,D,E,Mt(h));for(let L=0;L<3;L++){let ve=h.stroke[L]+(l.light[L]-h.stroke[L])*C;ee[I+7+L]=ee[I+7+L]+(ve-ee[I+7+L])*Ua}let N=J.cells.alloc(),$=J.cells.data;$[N]=h.screen.x,$[N+1]=h.screen.y,$[N+2]=M*x,$[N+3]=0})}for(let h of o){if(!h.drawLine)continue;let x=h.source,C=h.target;x.screen.visibility<=Ce&&C.screen.visibility<=Ce||d(h,({field:M},J)=>{let O=M.alloc(),I=M.data;I[O]=1,I[O+1]=x.screen.x,I[O+2]=x.screen.y,I[O+3]=C.screen.x,I[O+4]=C.screen.y,I[O+5]=it(x)*.55,I[O+6]=it(C)*.55,v(I,O+7,h),I[O+10]=x.screen.visibility,I[O+11]=C.screen.visibility,I[O+12]=J})}}else R();if(i.arrows){let g=2*Math.sqrt(i.linkThickness);for(let k of o){let E=k.source.screen,h=k.target.screen,x=Math.min(E.visibility,h.visibility);if(x<=Ce)continue;let C=h.x-E.x,M=h.y-E.y,J=Math.hypot(C,M),O=it(k.target)+1;if(!(J>O+4*g))continue;let I=C/J,ee=M/J,N=n(k).arrows,$=N.alloc(),L=N.data;L[$]=h.x-I*O,L[$+1]=h.y-ee*O,L[$+2]=I,L[$+3]=ee,L[$+4]=g,b(L,$+5,k),L[$+8]=x}}let S=a===null?void 0:r.find(g=>g.sim.id===a);for(let g of r)g!==S&&Vo(n(g).nodes,g,s(g),l.light);S&&Vo(n(S).nodes,S,s(S),l.light);let U=z(e.labelOpacity??1,0,1);if(U<=Ce&&!r.some(g=>(g.labelPin??0)>Ce))return t;let G=e.fadeHiddenLabels===!0;for(let g of r)g!==S&&$o(t,g,i,c,U,e.bounds,G);return S&&$o(t,S,i,c,U,e.bounds,G),t}function Vo(e,t,r,o){let a=t.screen.visibility;if(a<=Ce)return;let i=it(t),l=e.alloc(),c=e.data;c[l]=t.screen.x,c[l+1]=t.screen.y,c[l+2]=i,c[l+3]=t.shape,pt(c,l+4,t.fill,o,r),pt(c,l+7,t.stroke,o,r),c[l+10]=i*t.strokeFactor,c[l+11]=a,c[l+12]=r,c[l+13]=ni(t)?t.imageLayer:-1}function ni(e){return e.imageLayer!=null&&e.imageLayer>=0}function $o(e,t,r,o,a,i,l=!1){if(ni(t))return;let c=Mt(t),n=z(t.labelPin??0,0,1)*(1-o*(1-c)),d=Ir(t.screen.scale),m=c<1&&o<1?ho(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,_=Math.max(t.screen.labelRange*a*Fe(m,l?t.screen.visibility:1,c),n*t.screen.visibility);if(_<=Ce)return;let s=Math.max(c,n),D=s>0?Fe(d,Math.max(d,1),s):d;Ya(e,t,D,_,i,n>Ce)}function Ya(e,t,r,o,a,i=!1){let l=t.label;if(!l||l.w<=0)return;let c=l.w*r,n=l.h*r,d=it(t),m=t.screen.x-c/2,_=t.screen.y+d+5*r;if(a){let R=a.padding;m=z(m,R,Math.max(R,a.width-R-c)),_+n>a.height-R&&(_=t.screen.y-d-5*r-n),_=Math.max(_,R)}let[s,D,F]=e.labelClip;if(!i&&F>0&&wn(s,D,m,_,m+c,_+n)>=F)return;let v=e.labels.alloc(),b=e.labels.data;b[v]=m,b[v+1]=_,b[v+2]=c,b[v+3]=n,b[v+4]=l.u0,b[v+5]=l.v0,b[v+6]=l.u1,b[v+7]=l.v1,b[v+8]=i?-o:o}var $a=new Uint32Array(4),qa=new Float32Array([1]),ri=5,ui=["u_size"];function oi(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");for(let[a,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let l=e.createShader(a);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,i),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(o,l),e.deleteShader(l)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(o));return o}function ii(e,t,r){let o={};for(let a of r)o[a]=e.getUniformLocation(t,a);return o}function ai(e,t,r,o){let a=[];function i(G){let g=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,g),e.bufferData(e.ARRAY_BUFFER,new Float32Array(G),e.STATIC_DRAW),a.push(g),g}let l=i([-1,-1,1,-1,-1,1,1,1]),c=i([0,0,1,0,0,1,1,1]),n=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function d(G,g,k,E,h,x){let C=oi(e,G,g),M=e.createVertexArray();e.bindVertexArray(M),e.bindBuffer(e.ARRAY_BUFFER,k),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let J=e.createBuffer();a.push(J),e.bindBuffer(e.ARRAY_BUFFER,J);for(let[O,I,ee]of h)e.enableVertexAttribArray(O),e.vertexAttribPointer(O,I,e.FLOAT,!1,E*4,ee*4),e.vertexAttribDivisor(O,1);return e.bindVertexArray(null),{program:C,vao:M,instances:J,u:ii(e,C,[...ui,...x])}}let m=d(No,Go,l,Sr,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),_=d(Uo,Oo,n,Tr,[[1,4,0],[2,1,4],[3,4,5]],[]),s=d(Wo,Xo,l,Lr,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),D=d(Ho,zo,c,wr,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),F=e.createTexture();e.bindTexture(e.TEXTURE_2D,F),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let v=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,v),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function b(G){let g=e.createTexture();return e.bindTexture(e.TEXTURE_2D,g),e.texStorage2D(e.TEXTURE_2D,1,G,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),g}function R(G,g,k){let E=oi(e,G,g);return{program:E,vao:e.createVertexArray(),u:ii(e,E,k)}}function S(){let G=[b(e.R32UI),b(e.R32UI)],g=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,g),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let k=!0,E=G.map(x=>{let C=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,C),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,x,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,g),k&&(k=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),C});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!k){for(let x of E)e.deleteFramebuffer(x);for(let x of G)e.deleteTexture(x);return e.deleteRenderbuffer(g),null}let h=R(Io,Po,[...ui,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return e.bindVertexArray(h.vao),e.bindBuffer(e.ARRAY_BUFFER,l),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),{pass:h,ids:G,fbos:E,depth:g,data:[]}}let U=null;if(o&&e.getExtension("EXT_color_buffer_float")){let G=b(e.RGBA16F),g=b(e.R16F),k=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,k),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,G,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,g,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let E=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),E){let h=d(Lo,wo,l,Cr,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),x=o==="cells"?S():null,C=["u_field","u_opacity","u_blend","u_dpr","u_glow"];x&&C.push("u_cells","u_first","u_second","u_size","u_wall","u_reach");let M=R(Bo,Mo(!!x),C);U={field:h,fbo:k,texture:G,opacity:g,composite:M,cells:x}}else e.deleteFramebuffer(k),e.deleteTexture(G),e.deleteTexture(g)}return{buffers:a,membrane:U,line:m,arrow:_,node:s,label:D,atlas:F,images:v}}function Ka(e,t){for(let i of t.buffers)e.deleteBuffer(i);let r=t.membrane,o=[t.line,t.arrow,t.node,t.label];r&&o.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let i of o)e.deleteProgram(i.program),e.deleteVertexArray(i.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let a=r?.cells;if(a){for(let i of a.fbos)e.deleteFramebuffer(i);for(let i of a.ids)e.deleteTexture(i);for(let i of a.data)i&&e.deleteTexture(i.texture);e.deleteRenderbuffer(a.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function li(e,t,r,o,a="goo"){let i=Math.max(1,Math.round(t*o)),l=Math.max(1,Math.round(r*o));e.width=i,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let c=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!c)return null;let n=c,d=ai(n,i,l,a),m=null,_=0,s=[],D=[],F=!1;function v(){!d||!m||(n.bindTexture(n.TEXTURE_2D,d.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,m),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),b(n.TEXTURE_2D))}function b(E){n.texParameteri(E,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(E,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}function R(){if(!d||_===0||s.length===0)return;n.bindTexture(n.TEXTURE_2D_ARRAY,d.images);let E=D.length!==s.length;E&&(n.texImage3D(n.TEXTURE_2D_ARRAY,0,n.RGBA,_,_,s.length,0,n.RGBA,n.UNSIGNED_BYTE,null),D=s.map(()=>null)),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),s.forEach((h,x)=>{!h||h===D[x]||(n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,x,_,_,1,n.RGBA,n.UNSIGNED_BYTE,h),D[x]=h,E=!0)}),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),E&&(n.generateMipmap(n.TEXTURE_2D_ARRAY),b(n.TEXTURE_2D_ARRAY))}function S(E){E.preventDefault(),d=null}function U(){if(!F)try{d=ai(n,i,l,a),D=[],v(),R(),k.onRestored?.()}catch(E){console.error("[Graph] Could not restore WebGL:",E)}}e.addEventListener("webglcontextlost",S),e.addEventListener("webglcontextrestored",U);function G(E,h){n.bindBuffer(n.ARRAY_BUFFER,E.instances),n.bufferData(n.ARRAY_BUFFER,h.view(),n.DYNAMIC_DRAW)}function g(E){n.useProgram(E.program),n.uniform2f(E.u.u_size??null,t,r)}let k={get organicSupported(){return!!d?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(E){m=E,v()},setImages(E,h){E!==_&&(D=[]),_=E,s=h.slice(),R()},render(E){if(F||!d||n.isContextLost())return;let h=d,x=1/o;n.viewport(0,0,i,l),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let C=E.membrane,M=Math.max(C?.blend??0,.001);function J(N,$,L){let ve=Math.max(1,Math.ceil(L.count/$e)),Q=N.data[$];(!Q||Q.rows<ve)&&(Q&&n.deleteTexture(Q.texture),Q={texture:n.createTexture(),rows:Math.max(ve,2*(Q?.rows??0))},N.data[$]=Q,n.bindTexture(n.TEXTURE_2D,Q.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,$e,Q.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,Q.texture);let be=Math.floor(L.count/$e),de=L.count-be*$e;if(be>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,$e,be,n.RGBA,n.FLOAT,L.data,0),de>0){let Kt=be*$e*Rr;n.texSubImage2D(n.TEXTURE_2D,0,0,be,de,1,n.RGBA,n.FLOAT,L.data,Kt)}return Q.texture}function O(N,$,L){let ve=J(N,L,$.cells),Q=N.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),g(Q),n.uniform1i(Q.u.u_cells??null,2),n.uniform1i(Q.u.u_first??null,3),n.uniform1f(Q.u.u_reach??null,Mr),n.uniform1f(Q.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,ve),n.bindVertexArray(Q.vao);for(let be of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,N.fbos[be]),n.clearBufferuiv(n.COLOR,0,$a),n.clearBufferfv(n.DEPTH,0,qa),$.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,N.ids[be===0?1:0]),n.uniform1f(Q.u.u_skipFirst??null,be),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,$.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),ve}function I(N,$,L){if(!C)return;n.bindFramebuffer(n.FRAMEBUFFER,N.fbo),n.clear(n.COLOR_BUFFER_BIT);let ve=N.field;G(ve,$.field),g(ve),n.uniform1f(ve.u.u_pad??null,7*M+2),n.uniform1f(ve.u.u_blend??null,M),n.uniform1f(ve.u.u_edge??null,C.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(ve.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,$.field.count);let Q=N.cells,be=Q?O(Q,$,L):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let de=N.composite;n.useProgram(de.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,N.texture),n.uniform1i(de.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,N.opacity),n.uniform1i(de.u.u_opacity??null,1),n.uniform1f(de.u.u_blend??null,M),n.uniform1f(de.u.u_dpr??null,o),n.uniform1f(de.u.u_glow??null,$.glow),Q&&be&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,be),n.uniform1i(de.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Q.ids[0]),n.uniform1i(de.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,Q.ids[1]),n.uniform1i(de.u.u_second??null,4),n.uniform2f(de.u.u_size??null,t,r),n.uniform1f(de.u.u_wall??null,C.edgeWidth),n.uniform1f(de.u.u_reach??null,Mr)),n.bindVertexArray(de.vao),n.drawArrays(n.TRIANGLES,0,3)}function ee(N,$){if(N.field.count>0&&h.membrane&&I(h.membrane,N,$),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),N.lines.count>0){let L=h.line;G(L,N.lines),g(L),n.uniform1f(L.u.u_halfWidth??null,E.lineHalfWidth),n.uniform1f(L.u.u_aa??null,x),n.bindVertexArray(L.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,N.lines.count)}if(N.arrows.count>0){let L=h.arrow;G(L,N.arrows),g(L),n.bindVertexArray(L.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,N.arrows.count)}if(N.nodes.count>0){let L=h.node;G(L,N.nodes),g(L),n.uniform1f(L.u.u_aa??null,x),n.activeTexture(n.TEXTURE0+ri),n.bindTexture(n.TEXTURE_2D_ARRAY,h.images),n.uniform1i(L.u.u_images??null,ri),n.bindVertexArray(L.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,N.nodes.count)}}if(E.layers.forEach(ee),E.labels.count>0&&m){let N=h.label;G(N,E.labels),g(N),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,h.atlas),n.uniform1i(N.u.u_atlas??null,0);let $=E.labelColor;n.uniform3f(N.u.u_color??null,$[0],$[1],$[2]);let L=E.labelClip;n.uniform4f(N.u.u_clip??null,L[0],L[1],L[2],To(L[2])),n.bindVertexArray(N.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,E.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){F||(F=!0,e.removeEventListener("webglcontextlost",S),e.removeEventListener("webglcontextrestored",U),d&&!n.isContextLost()&&Ka(n,d),d=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return k}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,l=.5,c=.5,n=.12,d=.02;function m(v,b){return typeof v=="number"&&isFinite(v)?v:b}function _(){var v=qu(),b=vr();return b&&v.startsWith(b.replace(/^\\//,""))&&(v=v.slice(b.replace(/^\\//,"").length),v.startsWith("/")&&(v=v.slice(1))),v}function s(v){var b=document.querySelector(\'script[src="\'+v+\'"]\');return b?Promise.resolve():new Promise(function(R,S){var U=document.createElement("script");U.src=v,U.crossOrigin="anonymous",U.onload=R,U.onerror=S,document.head.appendChild(U)})}function D(v,b){v.textContent=b,v.style.display="flex",v.style.alignItems="center",v.style.justifyContent="center",v.style.color="var(--gray)",v.style.fontSize="0.9rem"}s("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){F()}).catch(function(v){console.error("[Graph] Failed to load libraries:",v);for(var b=document.querySelectorAll(".graph-container"),R=0;R<b.length;R++)D(b[R],"Graph could not load. Check your network connection.")});function F(){var v=window.d3;if(!v){console.error("[Graph] Libraries not loaded");return}var b="graph-visited",R="graph-hide-tags",S=!1;try{S=localStorage.getItem(R)==="true"}catch{}function U(A){S=A;try{localStorage.setItem(R,A?"true":"false")}catch{}}function G(){Or(),Pt()&&kn()}var g=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function k(A,te){var W=document.createElement("button");W.type="button",W.className="graph-tags-toggle",W.innerHTML=g,W.setAttribute("aria-pressed",te?"true":"false"),W.setAttribute("aria-label","Hide tags"),W.title=te?"Show tags":"Hide tags",W.addEventListener("click",function(){U(!S),G()}),A.appendChild(W)}var E=null;function h(){return E||(E=fetch(wt("static/graphExternalLinks.json")).then(function(A){return A.ok?A.json():{}}).catch(function(A){return console.warn("[Graph] Could not load external links:",A),{}})),E}var x=null;function C(){return x||(x=fetch(wt("static/graphLinkImages.json")).then(function(A){return A.ok?A.json():{}}).catch(function(A){return console.warn("[Graph] Could not load link images:",A),{}})),x}var M=null;function J(){return M||(M=fetch(wt("static/graphConfig.json")).then(function(A){return A.ok?A.json():{}}).catch(function(A){return console.warn("[Graph] Could not load the graph settings:",A),{}})),M}function O(A){return/^https?:\\/\\//i.test(A)?A:wt(A)}function I(){return new Set(JSON.parse(localStorage.getItem(b)||"[]"))}function ee(A){var te=I();te.add(A),localStorage.setItem(b,JSON.stringify(Array.from(te)))}function N(A,te){if(!A)return te;var W=document.createElement("div");W.style.color=A,W.style.position="absolute",W.style.visibility="hidden",document.body.appendChild(W);var T=getComputedStyle(W).color;return W.remove(),T||te}function $(A){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(A).catch(function(){}),new Promise(function(te){setTimeout(te,1500)})])}async function L(A,te,W,T){T=T||null;var Ue=rt(te);Ue===""&&(Ue="index");var Ke=I();Ku(A);function vt(){return W!==void 0&&W!==be}if(vt())return function(){};var oe=JSON.parse(A.dataset.cfg||"{}");if(T&&(T.baseConfig==="global"||T.baseConfig==="local")){var ci=await J();if(vt())return function(){};var Nt=ci[T.baseConfig==="local"?"localGraph":"globalGraph"];Nt&&typeof Nt=="object"?oe=Object.assign({},Nt,oe,{display:Object.assign({},Nt.display,oe.display),forces:Object.assign({},Nt.forces,oe.forces)}):console.warn("[Graph] No graph settings to start from; using the defaults.")}var Oe=oe.display||{},fi=oe.forces||{},di=oe.drag,Dt=oe.hover!==!1,Wr=oe.tapAction==="select",mi=m(oe.scale,1),hi=m(oe.fontSize,.6),pi=!!oe.focusOnHover;function fe(u,f=-1/0,p=1/0){return z(m(Oe[u],Tn[u]),f,p)}function Xr(u){return typeof Oe[u]=="boolean"?Oe[u]:Tn[u]}function at(u){return m(fi[u],co[u])}var Gt={organic:Xr("organic"),organicStyle:Oe.organicStyle==="goo"||Oe.organicStyle==="cells"?Oe.organicStyle:Tn.organicStyle,cellSize:fe("cellSize",0,60),organicBlend:fe("organicBlend",.05,10),organicGlow:fe("organicGlow",0,1),linkThickness:fe("linkThickness",0),arrows:Xr("arrows"),textFadeThreshold:fe("textFadeThreshold"),focusOnHover:pi},Hr=getComputedStyle(document.documentElement),zr=Hr.getPropertyValue("--bodyFont").trim()||"sans-serif",In=hi*15,vi=$(In+"px "+zr),Di=oe.showExternalLinks!==!1?h():Promise.resolve({}),_i=oe.showLinkImages!==!1?C():Promise.resolve({}),Pn;try{var jr=await fetchData;Pn=new Map;for(var Yr in jr)Pn.set(rt(Yr),jr[Yr])}catch(u){return console.error("[Graph] Error loading data:",u),function(){}}var Vr=!T&&!!oe.showTags&&oe.tagToggle!==!1,$r=Vr&&S,Fi=await Di||{},gi=await _i||{};if(vt())return function(){};for(var ge=Do({data:Pn,externalLinks:Fi,slug:Ue,depth:oe.depth,showTags:!!oe.showTags,hideTags:$r,removeTags:oe.removeTags||[],nodeSize:fe("nodeSize",0),linkImages:gi,imageSize:fe("imageSize",.5,5)}),lt=new Map,tn=0;tn<ge.nodes.length;tn++)lt.set(ge.nodes[tn].id,ge.nodes[tn]);var ke=null;if(T&&Array.isArray(T.initial)&&(ke=new Set(T.initial.filter(function(u){return lt.has(u)}))),T&&T.positions)for(var qr in T.positions){var Nn=lt.get(qr),Ut=T.positions[qr];Nn&&Ut&&isFinite(Ut[0])&&isFinite(Ut[1])&&(Nn.x=Ut[0],Nn.y=Ut[1])}function Ie(u){return ke===null||ke.has(u)}function Kr(){return ke===null?ge:{nodes:ge.nodes.filter(function(u){return ke.has(u.id)}),links:ge.links.filter(function(u){return ke.has(u.source.id)&&ke.has(u.target.id)}),linkKeys:ge.linkKeys}}var We=Kr(),Re=We.nodes,st=Math.max(0,at("linkDistance")),Qr={centreStrength:Dr(at("centreForce")),chargeStrength:fo(at("repelForce")),linkStrength:Dr(at("linkForce")),linkDistance:st},Z=Fr(v,We,Qr),Jr=Z.force("link");Z.stop();function _t(u,f){return Qu(N(Hr.getPropertyValue(u).trim(),f))}var bi=_t("--secondary","#c792ea"),xi=_t("--tertiary","#82aaff"),nn={gray:_t("--gray","#6c6c6c"),lightgray:_t("--lightgray","#d4d4d4"),dark:_t("--dark","#1a1a1a"),light:_t("--light","#f5f5f5")};if(await vi,vt())return Z.stop(),function(){};var ne=A.offsetWidth,re=A.offsetHeight||250,Gn=window.devicePixelRatio||1,se=document.createElement("canvas");se.style.display="block",se.style.touchAction="none",A.appendChild(se);var Pe=null;try{Pe=li(se,ne,re,Gn,Gt.organic?Gt.organicStyle:null)}catch(u){console.error("[Graph] Could not set up WebGL2:",u)}if(!Pe)return Z.stop(),se.remove(),D(A,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Gt.organic=Gt.organic&&Pe.organicSupported,Vr&&k(A,$r);var ie=Oe.lens==="focus"||Oe.lens==="scroll"?Oe.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",Un=fe("lensMagnification",1,16),ye=Un,On=fe("lensReach",0),Wn=fe("lensPull",0,.9),Zr=On>0?1-Wn:1,eu=fe("lensTransition",0),ct=fe("lensSpread",0,200),Ei=fe("hoverLinkSlack",0),tu=fe("hoverShift",0,4),nu=fe("hoverFade",0),yi=Math.max(0,at("hoverRestHold")),Ai=Math.max(0,at("hoverFocusHold")),ru=Math.max(0,at("hoverSettleFade")),uu=fe("lensLinkPull",0,.9),Ci=fe("lensLinkPullRadius",0),Ri=Math.min(.9,uu*a),Ft=fe("lensInset",0,Math.min(ne,re)/3),gt={hideScale:fe("lensHideScale",0,1),labelRadius:fe("lensLabelRadius",0)},Si=1-fe("lensSmoothing",0,.95),Xn=$t(ye,i),Ti=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),bt=!1,rn=0,ou=so(ge.nodes.map(function(u){return u.text}),In,zr,Gn,Pe.maxTextureSize,Ir(ye*kt(2)),fe("labelWidth",0)*In);Pe.setLabelAtlas(ou.canvas);for(var un=[],ft=new Map,on=0;on<ge.nodes.length;on++){var Xe=ge.nodes[on],iu=Xe.id===Ue||Xe.external?bi:Ke.has(Xe.id)||Xe.tag?xi:nn.gray,au=Xe.tag||Xe.external,lu={sim:Xe,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:Xe.external?Br:qo,fill:au?nn.light:iu,stroke:iu,strokeFactor:au?.25:0,label:ou.rects[on],active:!1,highlight:0,labelPin:0,reveal:1};un.push(lu),ft.set(Xe.id,lu)}for(var me=un.filter(function(u){return Ie(u.sim.id)}),xt=un.filter(function(u){return!!u.sim.image}).slice(0,Pe.maxImageLayers),Hn=0,zn=0;zn<xt.length;zn++)Hn=Math.max(Hn,xt[zn].sim.radius);var su=oo(Hn*ye*kt(2),Gn,xt.length),jn=xt.map(function(){return null}),Yn=!1;xt.forEach(function(u,f){ao(O(u.sim.image)).then(function(p){if(!(lr||!p)){var y=io(p,su,{shape:u.shape===Br?"diamond":"disc",ring:n});y&&(jn[f]=y,Yn=!0)}})});function Li(){Pe.setImages(su,jn),xt.forEach(function(u,f){jn[f]&&(u.imageLayer=f,u.fill=nn.light,u.strokeFactor=n)})}for(var Vn=0,$n=0;$n<ge.nodes.length;$n++)Vn=Math.max(Vn,ge.nodes[$n].radius);var cu=ge.links.map(function(u){var f=ge.linkKeys.has(u.target.id+`\n`+u.source.id);return{source:ft.get(u.source.id),target:ft.get(u.target.id),drawLine:!(f&&u.source.id.localeCompare(u.target.id)<0),active:!1,highlight:0}}),Ne=cu.filter(function(u){return Ie(u.source.sim.id)&&Ie(u.target.sim.id)}),w={mode:ie,width:ne,height:re,margin:Ft,cx:ne/2,cy:re/2,magnification:ie==="focus"?1:ye,mix:ie==="focus"?{magnification:ye,amount:0}:null},Ot=[ne/2,re/2],Qe=1,Le=null,Et=ie==="focus"?0:1,yt=Et,Wt=new Map,dt=We.links.map(function(){return st}),an=dt.slice(),He=!0,qn=!0,X={k:1,x:ne/2,y:re/2},Xt=!0,xe=null,he=[0,0],we=null,Ht=!1;function ln(){for(var u={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},f=0;f<Re.length;f++){var p=Re[f];p.x<u.minX&&(u.minX=p.x),p.x>u.maxX&&(u.maxX=p.x),p.y<u.minY&&(u.minY=p.y),p.y>u.maxY&&(u.maxY=p.y)}return u}function At(){var u=ln();return isFinite(u.minX)?[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2]:[0,0]}function fu(u,f){var p=2*(Ft+Math.min(f,Math.min(ne,re)/8)),y=Math.max(ne-p,1)/Math.max(u.maxX-u.minX,1),B=Math.max(re-p,1)/Math.max(u.maxY-u.minY,1);return z(Math.min(y,B,1)*mi,e,t)}var Ge=null;function Kn(){return Ge||(Ge=Bi()),Ge}var du=!!(T&&T.stableFit);function wi(u){var f=Math.max(ne/2-Ft,1),p=Math.max(re/2-Ft,1);return{minX:Math.min(isFinite(u.minX)?u.minX:0,-f),minY:Math.min(isFinite(u.minY)?u.minY:0,-p),maxX:Math.max(isFinite(u.maxX)?u.maxX:0,f),maxY:Math.max(isFinite(u.maxY)?u.maxY:0,p)}}function Bi(){var u=ln();if(du&&(u=wi(u)),!isFinite(u.minX))return{k:1,x:ne/2,y:re/2};var f=fu(u,0);f=fu(u,Vn*kt(f));var p=ie==="scroll"&&xe?xe:[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2];return{k:f,x:ne/2-f*p[0],y:re/2-f*p[1]}}function Mi(u){var f=Xt?1:1-Math.pow(1-Si,u/16.666666666666668),p=Xt?1:u/eu,y=!1,B=.15;if(Le&&(Le.t=Xt||!(Le.ms>0)?1:Math.min(1,Le.t+u/Le.ms),ki(Fe(Le.from,Le.to,Ee(0,1,Le.t))),Le.t>=1&&(Le=null,_e&&(_e=or(Ze()),pn(),He=!0)),y=!0),Xt)X=Kn(),y=!0;else if(ie==="scroll"){if(we&&!q){var j=xe||At(),V=hu(Ht?At():[we.x,we.y]),H=Fe(j[0],V[0],f),Y=Fe(j[1],V[1],f);Math.hypot(V[0]-H,V[1]-Y)*X.k*ye<.5&&(H=V[0],Y=V[1],we.id===void 0&&(we=null)),xe=[H,Y],!we&&Ht&&(xe=null,Ht=!1)}var K=_e?X.k:Fe(X.k,Kn().k,B),ae=xe||At();y=mu(K,ne/2-K*ae[0],re/2-K*ae[1])}else if(!(pe||De!==null&&!Se)){var P=Kn(),le=Fe(X.k,P.k,B);y=mu(le,Fe(X.x,P.x,B),Fe(X.y,P.y,B))}if(ie==="focus"){var Me=bo(w,Ot[0],Ot[1]),Ae=pe?1:f,Te=Fe(w.cx,Me[0],Ae),tt=Fe(w.cy,Me[1],Ae),ht=Fe(w.magnification,Qe,f);(Math.abs(ht-Qe)<.001||Et>=1)&&(ht=Qe);var Tu=qt(Et,yt,p);(Math.abs(Te-w.cx)>.01||Math.abs(tt-w.cy)>.01||Tu!==Et||ht!==w.magnification)&&(y=!0),w.cx=Te,w.cy=tt,Et=Tu,w.magnification=ht,w.mix.amount=Ee(0,1,Et)}else if(!q&&(he[0]!==0||he[1]!==0)){pu(he[0]*u,he[1]*u);var Lu=Math.pow(.94,u/16);he[0]*=Lu,he[1]*=Lu,Math.hypot(he[0],he[1])<.01&&(he=[0,0]),y=!0}var Ji=!Ti||bt||q?1:0,wu=qt(rn,Ji,p);return wu!==rn&&(y=!0),rn=wu,Xt=!1,y}function ki(u){ye=u,Xn=$t(u,i),w.mix?w.mix.magnification=u:w.magnification=u}function mu(u,f,p){var y=Math.abs(u-X.k)>X.k*1e-4||Math.abs(f-X.x)>.01||Math.abs(p-X.y)>.01;return X={k:u,x:f,y:p},y}function hu(u){var f=ln();return isFinite(f.minX)?[z(u[0],f.minX,f.maxX),z(u[1],f.minY,f.maxY)]:u}function pu(u,f){xe||(xe=At());var p=1/(X.k*ye),y=[xe[0]-u*p,xe[1]-f*p];xe=hu(y),xe[0]!==y[0]&&(he[0]=0),xe[1]!==y[1]&&(he[1]=0)}function mt(u,f){var p=Ln(w,u,f);return[(p[0]-X.x)/X.k,(p[1]-X.y)/X.k]}var De=null,sn=[],ue=!0,q=null,pe=null,Qn=!1,Je=null,cn=new Set,_e=null,ze=null,je=null,fn=0,vu=!1,Jn=0;Pe.onRestored=function(){ue=!0};function Ze(){return De!==null&&ft.get(De)||null}function zt(u){Z.alpha()<u&&Z.alpha(u)}function dn(){var u=Ze(),f=pe||(u?u.sim:null);Je&&Je!==f&&(Je.fx=null,Je.fy=null),f&&f!==Je&&(f.fx=f.x,f.fy=f.y),Je=f,Z.isolate(cn,!pe),Z.focusCentre(je),Z.alphaTarget(pe?.3:u?.18:0),Jn=performance.now()}function Ye(u){if(u!==De){De=u,cn=Pr(me,Ne,u);var f=Ze();je=f&&isFinite(f.sim.x)&&isFinite(f.sim.y)?[f.sim.x,f.sim.y]:null,ie==="scroll"&&u!==null&&!xe&&(xe=At()),_e=or(Ze()),pn(),dn(),zt(.2),He=!0,ie==="focus"&&(se.style.cursor=Zn(Ze())),ue=!0,T&&typeof T.onHover=="function"&&sn.push(u)}}function Ii(u,f){var p=ne/2,y=re/2,B=yr(f[0]-u[0],(u[0]+f[0])/2-p,p),j=yr(f[1]-u[1],(u[1]+f[1])/2-y,y);if(!(B===0&&j===0)){var V=mt(u[0],u[1]),H=mt(u[0]+B,u[1]+j),Y=(V[0]-H[0])*tu,K=(V[1]-H[1])*tu;if(!(!isFinite(Y)||!isFinite(K)||Y===0&&K===0)){for(var ae=0;ae<me.length;ae++)if(me[ae].active){var P=me[ae].sim;P.x+=Y,P.y+=K,P.fx!=null&&(P.fx+=Y),P.fy!=null&&(P.fy+=K)}Ge=null,je&&(je=[je[0]+Y,je[1]+K],Z.focusCentre(je)),He=!0,ue=!0}}}function Du(u){return!(T&&typeof T.canOpen=="function"&&!T.canOpen(u))}function Zn(u){return u&&Du(u.sim.id)?"pointer":""}function _u(u){Du(u.id)&&(u.external?window.open(u.id,"_blank","noopener,noreferrer"):window.location.href=wt(u.id))}function er(u){var f=se.getBoundingClientRect();return[u.clientX-f.left,u.clientY-f.top]}function mn(u){return Gr(me,u[0],u[1],Ze())}function tr(u){var f=ei(me,Ne,u[0],u[1],Ze(),Ei);return f?f.sim.id:null}function Pi(){return tr([w.cx,w.cy])}function Fu(u){if(!(q||u.pointerType==="mouse"&&u.button!==0)){var f=er(u);ze=f,u.pointerType!=="touch"&&(bt=!0);var p=mn(f);if(q={id:u.pointerId,start:f,last:f,lastTime:u.timeStamp,startTime:u.timeStamp,moved:!1,stopsFling:ie==="scroll"&&Math.hypot(he[0],he[1])>d},he=[0,0],se.setPointerCapture)try{se.setPointerCapture(u.pointerId)}catch{}ie==="focus"?(Ot=f,Se||(yt=1,Qe=Zr),p&&di&&u.pointerType==="mouse"&&(pe=p.sim,dn(),zt(.3)),(Dt||pe)&&Ye(p?p.sim.id:null)):(we=null,Ht=!1,Dt&&!Wr&&(Qn=!0),ue=!0)}}function gu(u){var f=er(u),p=ze;if(ze=f,!q||u.pointerId!==q.id){if(u.pointerType==="touch")return;if(bt||(ue=!0),bt=!0,!Dt||ie==="scroll"){se.style.cursor=Zn(mn(f));return}var y=De;Ye(tr(f)),p&&De!==null&&De===y&&Ii(p,f);return}var B=f[0]-q.last[0],j=f[1]-q.last[1],V=Math.max(u.timeStamp-q.lastTime,1);q.last=f,q.lastTime=u.timeStamp,Math.hypot(f[0]-q.start[0],f[1]-q.start[1])>6&&(q.moved=!0),ie==="focus"?Ot=f:q.moved&&(pu(B,j),he=[.7*he[0]+.3*B/V,.7*he[1]+.3*j/V]),ue=!0}function hn(u){if(!(!q||u.pointerId!==q.id)){var f=er(u),p=!q.moved&&!q.stopsFling&&u.timeStamp-q.startTime<500;if(u.timeStamp-q.lastTime>80&&(he=[0,0]),pe&&(pe=null,dn()),q=null,ie==="focus"&&u.pointerType!=="mouse"&&(yt=0,Qe=1),u.type==="pointerup"&&p){var y=mn(f);if(ie==="scroll"&&Wr){if(y&&y.sim.id===De)_u(y.sim);else if(y)Ye(y.sim.id),we=y.sim;else{Ye(null);var B=mt(f[0],f[1]);isFinite(B[0])&&isFinite(B[1])&&(we={x:B[0],y:B[1]})}we&&(he=[0,0])}else y&&_u(y.sim)}if(ie!=="scroll"&&(u.pointerType==="touch"||!Dt)&&Ye(null),(!Dt||ie==="scroll")&&u.pointerType!=="touch"){var j=Zn(mn(f));j&&(se.style.cursor=j)}ue=!0}}function bu(u){q||u.pointerType==="touch"||(ze=null,bt=!1,ue=!0,ie==="scroll"?se.style.cursor="":Ye(null))}function xu(u){ie!=="focus"||u.pointerType==="touch"||q&&u.pointerId===q.id||(Rt=[u.clientX,u.clientY],Eu())}function Eu(){if(Rt){var u=se.getBoundingClientRect(),f=u.left,p=u.top,y=u.left+u.width,B=u.top+u.height;if(Se&&Se.box){var j=u.left+u.width/2,V=u.top+u.height/2;f=j-Se.box[0],y=j+Se.box[0],p=V-Se.box[1],B=V+Se.box[1]}var H=wn(Rt[0],Rt[1],f,p,y,B),Y,K;Se?(Y=1-Se.pull*Er(H,On),K=0):(Y=H>0?1-Wn*Er(H,On):Zr,K=H>0?0:1),!(Y===Qe&&Y===1&&K===yt)&&(Ot=[Rt[0]-u.left,Rt[1]-u.top],Qe=Y,yt=K,ue=!0)}}function yu(){q||(bt=!1,yt=0,Qe=1,ue=!0)}se.addEventListener("pointerdown",Fu),se.addEventListener("pointermove",gu),se.addEventListener("pointerup",hn),se.addEventListener("pointercancel",hn),se.addEventListener("pointerleave",bu),window.addEventListener("pointermove",xu,{passive:!0}),document.documentElement.addEventListener("mouseleave",yu);var Au=kr(),nr={x:w.cx,y:w.cy,radius:gt.labelRadius},Ct={nodes:me,links:Ne,hoveredId:null,options:Gt,palette:nn,bounds:{width:ne,height:re,padding:4},labelClip:nr,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ie==="scroll"&&ct>0};function Ni(){if(De===null||_e||!(X.k>0)){Z.focusBounds(null);return}var u=Co(w,Xn);Z.focusBounds([(u[0]-X.x)/X.k,(u[1]-X.y)/X.k,(u[2]-X.x)/X.k,(u[3]-X.y)/X.k])}function Cu(u){var f=ne<=re?ut(w,w.cx+u,w.cy):ut(w,w.cx,w.cy+u);return Math.hypot(f.x-w.cx,f.y-w.cy)}function rr(u){var f=ne<=re?Ln(w,w.cx+u,w.cy):Ln(w,w.cx,w.cy+u);return Math.hypot(f[0]-w.cx,f[1]-w.cy)}function ur(u){return ne<=re?ut(w,w.cx+u,w.cy).scale:ut(w,w.cx,w.cy+u).scale}function or(u){if(ie!=="scroll"||!(ct>0)||!u)return null;var f=[],p=0;if(cn.forEach(function(P){var le=ft.get(P);le&&P!==u.sim.id&&(f.push(le.sim),p=Math.max(p,le.sim.radius))}),f.length===0)return null;var y=kt(X.k),B=p*y,j=u.sim.radius*y*ye,V=rr(j+.75*ct),H=rr(j+.75*ct+B*ur(V)),Y=Gi(),K=gt.hideScale>0?$t(ye,gt.hideScale):.9,ae=Fo(f.length,{inner:H,shown:.95*Math.max(Xn,K)*Y,hidden:gt.hideScale>0?$t(ye,2/3*gt.hideScale)*Ui():0,spacing:ct/ye+2*B,fits:function(P){var le=ct+2*B*ur(P);return 2*Math.PI*Cu(P)/le},next:function(P){var le=Cu(P)+ct+2*B*ur(P);return rr(le)}});return ae.length===0?null:{hub:u.sim,slots:go(u.sim,f,ae.map(function(P){return P.count})),radii:ae.map(function(P){return P.radius}),world:ae.map(function(){return 0})}}function Gi(){return Math.max(Math.min(ne,re)/2-Math.min(Ft,ne/2,re/2),1)}function Ui(){var u=Math.min(Ft,ne/2,re/2);return Math.max(Math.hypot(ne/2-u,re/2-u),1)}function pn(){if(!_e||!(X.k>0)){Z.focusRing(null,null,[]);return}for(var u=0;u<_e.radii.length;u++)_e.world[u]=_e.radii[u]/X.k;Z.focusRing(_e.hub,_e.slots,_e.world)}function Oi(){if(He){He=!1;var u=De!==null?Ri:uu*(w.mix?w.mix.amount:1),f=!!_e&&X.k>0;if(!(u===0&&qn&&!f)){Wt.clear(),De!==null?Wt.set(De,1):u>0&&Qo(me,w.cx,w.cy,Ci,Wt);for(var p=0,y=0;y<We.links.length;y++){var B=We.links[y],j=null;f&&(B.source===_e.hub?j=_e.slots.get(B.target.id):B.target===_e.hub&&(j=_e.slots.get(B.source.id)));var V=j?_e.world[j.ring]:_o(st,u,Wt.get(B.source.id)||0,Wt.get(B.target.id)||0);an[y]=V,p=Math.max(p,Math.abs(V-dt[y]))}if(p>r*Math.max(st,1)){var H=dt;dt=an,an=H,qn=u===0&&!f,Jr.distance(function(Y,K){return dt[K]}),zt(o)}}}}var Wi=T?Math.max(0,m(T.revealFade,600)):0,ir=!1,vn=[],Dn=null,ar=0,Be=null,jt=!1,Se=null,Rt=null;function Xi(u,f){return typeof u=="string"?u:typeof u=="function"?u(f):u&&typeof u=="object"?u[f]:null}function St(u){return!!u&&isFinite(u.x)&&isFinite(u.y)}function Hi(){for(var u=0,f=0,p=0,y=0;y<Re.length;y++)St(Re[y])&&(u+=Re[y].x,f+=Re[y].y,p++);return p>0?[u/p,f/p]:null}function zi(u,f,p,P){if(u.vx=0,u.vy=0,!St(u)){if(P){var B=mt(ne/2,re/2);if(isFinite(B[0])&&isFinite(B[1])){var j=Math.random()*2*Math.PI,V=1/Math.max(X.k,1e-9);u.x=B[0]+Math.cos(j)*V,u.y=B[1]+Math.sin(j)*V;return}}var H=f!=null&&Ie(f)?lt.get(f):null;if(!St(H)){H=null;for(var Y=0;Y<ge.links.length&&!H;Y++){var K=ge.links[Y],ae=K.source===u?K.target:K.target===u?K.source:null;ae&&Ie(ae.id)&&St(ae)&&(H=ae)}}var P=Hi(),le,Me,Ae,Te;if(H)Me=H.x,Ae=H.y,le=P?Math.atan2(Ae-P[1],Me-P[0]):Math.random()*2*Math.PI,(!P||Math.hypot(Me-P[0],Ae-P[1])<1)&&(le=Math.random()*2*Math.PI),le+=(Math.random()-.5)*(Math.PI/1.5),Te=H.radius+u.radius+4;else{var tt=ln();Me=P?P[0]:0,Ae=P?P[1]:0,le=Math.random()*2*Math.PI,Te=isFinite(tt.minX)?Math.hypot(tt.maxX-tt.minX,tt.maxY-tt.minY)/2+Math.max(st,30):Math.random()*10}if(u.x=Me+Math.cos(le)*Te,u.y=Ae+Math.sin(le)*Te,p&&H){var ht=Math.max(.6*st,3*(H.radius+u.radius))/1.5;u.vx=Math.cos(le)*ht,u.vy=Math.sin(le)*ht}}}function ji(){var u=Z.alpha();Z.stop(),We=Kr(),Re=We.nodes,me=un.filter(function(f){return Ie(f.sim.id)}),Ne=cu.filter(function(f){return Ie(f.source.sim.id)&&Ie(f.target.sim.id)}),Ct.nodes=me,Ct.links=Ne,Z=Fr(v,We,Qr),Z.stop(),Z.alpha(Math.max(u,.3)),Jr=Z.force("link"),dt=We.links.map(function(){return st}),an=dt.slice(),qn=!0,cn=Pr(me,Ne,De),_e=or(Ze()),pn(),dn(),Ge=null,He=!0,ue=!0}function Yi(){if(vn.length!==0){var u=vn;if(vn=[],ke!==null){for(var f=0,p=0;p<u.length;p++)for(var y=u[p].ids,B=0;B<y.length;B++){var j=y[B],V=lt.get(j);if(!(!V||ke.has(j))){var H=!!u[p].pop;zi(V,Xi(u[p].from,j),H,!!u[p].centre),ke.add(j);var Y=ft.get(j);Y.revealMs=Math.max(0,m(u[p].fade,Wi)),Y.revealPop=H,Y.reveal=Y.revealMs>0?0:1,Y.highlight=0,Y.reveal<1&&(ir=!0),f++}}f!==0&&ji()}}}function Vi(u){var f=1.70158,p=u-1;return Math.max(0,1+(f+1)*p*p*p+f*p*p)}function $i(u){if(!ir)return!1;for(var f=!1,p=0;p<me.length;p++){var y=me[p];y.reveal>=1||(y.reveal=y.revealMs>0?Math.min(1,y.reveal+u/y.revealMs):1,y.reveal<1&&(f=!0))}return ir=f,!0}var et=null;function Ru(){et&&et!==Je&&et!==pe&&(et.fx=null,et.fy=null),et=null}function qi(u){jt=!1;var f=Dn!==null&&Ie(Dn)?lt.get(Dn):null;if(!f||!St(f)||!ze||q||!(ar>0)||f===Je||f===pe){Ru();return}et!==f&&Ru(),et=f;var p=ze[0],y=ze[1];Be&&(p=ne/2+Be[0]*Math.tanh((p-ne/2)/Be[0]),y=re/2+Be[1]*Math.tanh((y-re/2)/Be[1]));var B=mt(p,y),j=B[0]-f.x,V=B[1]-f.y,H=Math.hypot(j,V);if(isFinite(H)&&H>=.5){var Y=H*(1-Math.pow(.96,u/16.666666666666668)),K=ar*u/1e3/Math.max(X.k,1e-9),ae=Math.min(H,Y,K);f.x+=j/H*ae,f.y+=V/H*ae,jt=!0}if(Be){var P=ut(w,f.x*X.k+X.x,f.y*X.k+X.y),le=z(P.x,ne/2-Be[0],ne/2+Be[0]),Me=z(P.y,re/2-Be[1],re/2+Be[1]);if(le!==P.x||Me!==P.y){var Ae=mt(le,Me);isFinite(Ae[0])&&isFinite(Ae[1])&&(f.x=Ae[0],f.y=Ae[1],jt=!0)}}if(f.fx=f.x,f.fy=f.y,!!jt){Ge=null,He=!0,ue=!0;for(var Te=0;Te<Ne.length;Te++)if(Ne[Te].source.sim===f||Ne[Te].target.sim===f){zt(.05);break}}}function Ki(){if(sn.length!==0){var u=sn;sn=[];for(var f=0;f<u.length;f++)try{T.onHover(u[f])}catch(p){console.error("[Graph] Director error:",p)}}}var Qi={nodes:function(){return ge.nodes.map(function(u){return{id:u.id,text:u.text,tag:u.tag,external:u.external}})},links:function(){return ge.links.map(function(u){return[u.source.id,u.target.id]})},isRevealed:function(u){return lt.has(u)&&Ie(u)},reveal:function(u,f,p){vn.push({ids:[].concat(u||[]),from:f,fade:p&&p.fade,pop:!!(p&&p.pop),centre:!!(p&&p.centre)}),ue=!0},follow:function(u,f,p){Dn=u??null,ar=m(f,120);var y=Array.isArray(p)?p[0]:p,B=Array.isArray(p)?p[1]:p;Be=y>0&&B>0?[y/2,B/2]:null,ue=!0},lensOutside:function(u){if(!u)Se=null;else{var f=Array.isArray(u.box)?u.box[0]:u.box,p=Array.isArray(u.box)?u.box[1]:u.box;Se={box:f>0&&p>0?[f/2,p/2]:null,pull:z(m(u.pull,Wn),0,.9)}}Ge=null,Eu(),ue=!0},magnify:function(u,f){var p=u==null?Un:z(m(u,Un),1,16),y=Math.max(0,m(f,eu));Le={from:ye,to:p,t:0,ms:y},ue=!0},lensMode:function(){return ie},unfocus:function(){if(Qn=!1,Ye(null),he=[0,0],ie==="scroll"){var u=At();Ht=!0,we={x:u[0],y:u[1]}}ue=!0},setStableFit:function(u){du=!!u,Ge=null,ue=!0},pinLabel:function(u,f){var p=ft.get(u);p&&(p.labelPin=f===!1?0:typeof f=="number"?z(f,0,1):1,ue=!0)},positions:function(){for(var u={},f=0;f<Re.length;f++)St(Re[f])&&(u[Re[f].id]=[Re[f].x,Re[f].y]);return u},hovered:function(){return De}},lr=!1,_n=performance.now();function Su(u){if(!lr){var f=z((u||performance.now())-_n,0,50);if(_n=u||performance.now(),T&&Ki(),Mi(f)&&(ue=!0,He=!0),T&&(Yi(),$i(f)&&(ue=!0),qi(f)),pe&&q){var p=mt(q.last[0],q.last[1]),y=Math.hypot(p[0]-pe.x,p[1]-pe.y);y>c/Math.max(X.k,1e-9)&&(Jn=_n,zt(.3)),pe.fx=pe.x=p[0],pe.fy=pe.y=p[1],Ge=null,je=[p[0],p[1]],Z.focusCentre(je),ue=!0}var B=!1;if(Ni(),pn(),De!==null||pe){var j=_n-Jn,V=_r(j,Ai,ru),H=pe?V:_r(j,yi,ru);Z.settle(V,H);var Y=l/Math.max(X.k,1e-9);B=V===0&&H===0&&!Z.focusOutOfBounds(Y)&&!Z.focusOffRing(Y)}else Z.settle(1,1);if(!B&&Z.alpha()>=Z.alphaMin()&&(Z.tick(),Ge=null,ue=!0,He=!0),Yn&&(Yn=!1,Li(),ue=!0),ue||vu){ue=!1,Ko(me,X,w,gt);for(var K=0;K<me.length;K++){var ae=me[K].reveal;ae>=1||(me[K].screen.visibility*=Ee(0,1,ae),me[K].revealPop&&(me[K].screen.scale*=Vi(ae)))}ie==="scroll"?Qn&&Ye(Pi()):(De!==null||jt&&Dt)&&ze&&!q&&Ye(tr(ze));var P=nu>0?f/nu:1,le=De!==null?1:0;fn=qt(fn,le,P),vu=Jo(me,Ne,P)||fn!==le,Ct.hoveredId=De,Ct.hoverAmount=Ee(0,1,fn),nr.x=w.cx,nr.y=w.cy,Ct.labelOpacity=Ee(0,1,rn),ti(Ct,Au),Pe.render(Au)}Oi(),requestAnimationFrame(Su)}}if(T&&typeof T.attach=="function")try{T.attach(Qi)}catch(u){console.error("[Graph] Director error:",u)}return Su(),function(){lr=!0,Z.stop(),se.removeEventListener("pointerdown",Fu),se.removeEventListener("pointermove",gu),se.removeEventListener("pointerup",hn),se.removeEventListener("pointercancel",hn),se.removeEventListener("pointerleave",bu),window.removeEventListener("pointermove",xu),document.documentElement.removeEventListener("mouseleave",yu),Pe.destroy()}}var ve=[],Q=[],be=0,de=0;function Kt(){for(var A=0;A<ve.length;A++)ve[A]();ve=[]}function Bn(){de++;for(var A=0;A<Q.length;A++)Q[A]();Q=[]}var qe=[],It=[],Qt=null,Jt=null,Zt=null;function si(A,te){for(var W=A.composedPath?A.composedPath():[A.target],T=0;T<W.length;T++)if(W[T].matches&&W[T].matches(te))return!0;return!1}function Mn(){Bn();for(var A=0;A<qe.length;A++){qe[A].classList.remove("active");var te=qe[A].closest(".sidebar");te&&(te.style.zIndex="")}}function Pt(){for(var A=0;A<qe.length;A++)if(qe[A].classList.contains("active"))return!0;return!1}function kn(){Bn();for(var A=de,te=_(),W=0;W<qe.length;W++){var T=qe[W];T.classList.add("active");var Ue=T.closest(".sidebar");Ue&&(Ue.style.zIndex="1");var Ke=T.querySelector(".global-graph-container");Ke&&(function(vt){L(vt,te,void 0).then(function(oe){A!==de?oe():Q.push(oe)}).catch(function(oe){console.error("[Graph] Global render error:",oe)})})(Ke)}}function Ur(){Pt()?Mn():kn()}function Or(){Kt();var A=++be,te=_();ee(te);for(var W=document.querySelectorAll(".graph-container"),T=0;T<W.length;T++)(function(Ue){L(Ue,te,A).then(function(Ke){A===be&&ve.push(Ke)}).catch(function(Ke){console.error("[Graph] Local render error:",Ke)})})(W[T])}function en(A){var te=A.detail?A.detail.url:_();if(ee(rt(te)),Or(),qe=Array.from(document.querySelectorAll(".global-graph-outer")),Zt)for(var W=0;W<It.length;W++)It[W].removeEventListener("click",Zt);It=Array.from(document.querySelectorAll(".global-graph-icon")),Zt=function(){Ur()};for(var W=0;W<It.length;W++)It[W].addEventListener("click",Zt);Qt&&document.removeEventListener("click",Qt),Qt=function(T){Pt()&&!si(T,".global-graph-container, .global-graph-icon")&&Mn()},document.addEventListener("click",Qt),Jt&&document.removeEventListener("keydown",Jt),Jt=function(T){if(T.key==="Escape"){Pt()&&Mn();return}T.key==="g"&&(T.ctrlKey||T.metaKey)&&!T.shiftKey&&(T.preventDefault(),Ur())},document.addEventListener("keydown",Jt),Pt()&&kn()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){en({detail:{url:_()}})}):en({detail:{url:_()}}),document.addEventListener("prenav",function(){Kt(),Bn()}),document.addEventListener("nav",en),document.addEventListener("render",en),document.addEventListener("themechange",G),window.quartzGraph={version:1,render:function(A,te,W){return L(A,te,void 0,W||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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