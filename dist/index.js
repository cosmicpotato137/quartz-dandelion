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
var graph_inline_default = 'var na=Object.defineProperty;var ra=(e,t,r)=>t in e?na(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var hn=(e,t,r)=>ra(e,typeof t!="symbol"?t+"":t,r);var sl=Object.hasOwnProperty;var Mu,se,ku,ua,Je,Tu,Pu,Iu,ir,Dn,Xt,Nu,cr,lr,sr,oa,Gu={},_n=[],ia=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,gn=Array.isArray;function ze(e,t){for(var r in t)e[r]=t[r];return e}function fr(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function ar(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++ku,__i:-1,__u:0};return a==null&&se.vnode!=null&&se.vnode(i),i}function Rt(e){return e.children}function vn(e,t){this.props=e,this.context=t}function Ct(e,t){if(t==null)return e.__?Ct(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Ct(e):null}function aa(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=ze({},t);i.__v=t.__v+1,se.vnode&&se.vnode(i),Hu(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??Ct(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,ca(o,i,a),t.__e=t.__=null,i.__e!=r&&Uu(i)}}function Uu(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Uu(e)}function Lu(e){(!e.__d&&(e.__d=!0)&&Je.push(e)&&!Fn.__r++||Tu!=se.debounceRendering)&&((Tu=se.debounceRendering)||Pu)(Fn)}function Fn(){try{for(var e,t=1;Je.length;)Je.length>t&&Je.sort(Iu),e=Je.shift(),t=Je.length,aa(e)}finally{Je.length=Fn.__r=0}}function Ou(e,t,r,o,a,i,l,s,n,d,m){var D,c,p,v,g,_,E,S=o&&o.__k||_n,z=t.length;for(n=la(r,t,S,n,z),D=0;D<z;D++)(p=r.__k[D])!=null&&(c=p.__i!=-1&&S[p.__i]||Gu,p.__i=D,_=Hu(e,p,c,a,i,l,s,n,d,m),v=p.__e,p.ref&&c.ref!=p.ref&&(c.ref&&dr(c.ref,null,p),m.push(p.ref,p.__c||v,p)),g==null&&v!=null&&(g=v),(E=!!(4&p.__u))||c.__k===p.__k?(n=Wu(p,n,e,E),E&&c.__e&&(c.__e=null)):typeof p.type=="function"&&_!==void 0?n=_:v&&(n=v.nextSibling),p.__u&=-7);return r.__e=g,n}function la(e,t,r,o,a){var i,l,s,n,d,m=r.length,D=m,c=0;for(e.__k=new Array(a),i=0;i<a;i++)(l=t[i])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[i]=ar(null,l,null,null,null):gn(l)?l=e.__k[i]=ar(Rt,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[i]=ar(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[i]=l,n=i+c,l.__=e,l.__b=e.__b+1,s=null,(d=l.__i=sa(l,r,n,D))!=-1&&(D--,(s=r[d])&&(s.__u|=2)),s==null||s.__v==null?(d==-1&&(a>m?c--:a<m&&c++),typeof l.type!="function"&&(l.__u|=4)):d!=n&&(d==n-1?c--:d==n+1?c++:(d>n?c--:c++,l.__u|=4))):e.__k[i]=null;if(D)for(i=0;i<m;i++)(s=r[i])!=null&&(2&s.__u)==0&&(s.__e==o&&(o=Ct(s)),Yu(s,s));return o}function Wu(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=Wu(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=Ct(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function sa(e,t,r,o){var a,i,l,s=e.key,n=e.type,d=t[r],m=d!=null&&(2&d.__u)==0;if(d===null&&s==null||m&&s==d.key&&n==d.type)return r;if(o>(m?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((d=t[l=a>=0?a--:i++])!=null&&(2&d.__u)==0&&s==d.key&&n==d.type)return l}return-1}function wu(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||ia.test(t)?r:r+"px"}function pn(e,t,r,o,a){var i,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||wu(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||wu(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(Nu,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[Xt]=o[Xt]:(r[Xt]=cr,e.addEventListener(t,i?sr:lr,i)):e.removeEventListener(t,i?sr:lr,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Bu(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Dn]==null)t[Dn]=cr++;else if(t[Dn]<r[Xt])return;return r(se.event?se.event(t):t)}}}function Hu(e,t,r,o,a,i,l,s,n,d){var m,D,c,p,v,g,_,E,S,z,y,R,L,b,h,C,A=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),i=[s=t.__e=r.__e]),(m=se.__b)&&m(t);e:if(typeof A=="function"){D=l.length;try{if(S=t.props,z=A.prototype&&A.prototype.render,y=(m=A.contextType)&&o[m.__c],R=m?y?y.props.value:m.__:o,r.__c?E=(c=t.__c=r.__c).__=c.__E:(z?t.__c=c=new A(S,R):(t.__c=c=new vn(S,R),c.constructor=A,c.render=da),y&&y.sub(c),c.state||(c.state={}),c.__n=o,p=c.__d=!0,c.__h=[],c._sb=[]),z&&c.__s==null&&(c.__s=c.state),z&&A.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=ze({},c.__s)),ze(c.__s,A.getDerivedStateFromProps(S,c.__s))),v=c.props,g=c.state,c.__v=t,p)z&&A.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),z&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(z&&A.getDerivedStateFromProps==null&&S!==v&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(S,R),t.__v==r.__v||!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(S,c.__s,R)===!1){t.__v!=r.__v&&(c.props=S,c.state=c.__s,c.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(B){B&&(B.__=t)}),_n.push.apply(c.__h,c._sb),c._sb=[],c.__h.length&&l.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(S,c.__s,R),z&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(v,g,_)})}if(c.context=R,c.props=S,c.__P=e,c.__e=!1,L=se.__r,b=0,z)c.state=c.__s,c.__d=!1,L&&L(t),m=c.render(c.props,c.state,c.context),_n.push.apply(c.__h,c._sb),c._sb=[];else do c.__d=!1,L&&L(t),m=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++b<25);c.state=c.__s,c.getChildContext!=null&&(o=ze(ze({},o),c.getChildContext())),z&&!p&&c.getSnapshotBeforeUpdate!=null&&(_=c.getSnapshotBeforeUpdate(v,g)),h=m!=null&&m.type===Rt&&m.key==null?zu(m.props.children):m,s=Ou(e,gn(h)?h:[h],t,r,o,a,i,l,s,n,d),c.base=t.__e,t.__u&=-161,c.__h.length&&l.push(c),E&&(c.__E=c.__=null)}catch(B){if(l.length=D,t.__v=null,n||i!=null){if(B.then){for(t.__u|=n?160:128;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;i!=null&&(i[i.indexOf(s)]=null),t.__e=s}else if(i!=null)for(C=i.length;C--;)fr(i[C])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),B.then||Xu(t),se.__e(B,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):s=t.__e=fa(r.__e,t,r,o,a,i,l,n,d);return(m=se.diffed)&&m(t),128&t.__u?void 0:s}function Xu(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Xu))}function ca(e,t,r){for(var o=0;o<r.length;o++)dr(r[o],r[++o],r[++o]);se.__c&&se.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){se.__e(i,a.__v)}})}function zu(e){return typeof e!="object"||e==null||e.__b>0?e:gn(e)?e.map(zu):e.constructor!==void 0?null:ze({},e)}function fa(e,t,r,o,a,i,l,s,n){var d,m,D,c,p,v,g,_=r.props||Gu,E=t.props,S=t.type;if(S=="svg"?a="http://www.w3.org/2000/svg":S=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((p=i[d])&&"setAttribute"in p==!!S&&(S?p.localName==S:p.nodeType==3)){e=p,i[d]=null;break}}if(e==null){if(S==null)return document.createTextNode(E);e=document.createElementNS(a,S,E.is&&E),s&&(se.__m&&se.__m(t,i),s=!1),i=null}if(S==null)_===E||s&&e.data==E||(e.data=E);else{if(i=S=="textarea"&&E.defaultValue!=null?null:i&&Mu.call(e.childNodes),!s&&i!=null)for(_={},d=0;d<e.attributes.length;d++)_[(p=e.attributes[d]).name]=p.value;for(d in _)p=_[d],d=="dangerouslySetInnerHTML"?D=p:d=="children"||d in E||d=="value"&&"defaultValue"in E||d=="checked"&&"defaultChecked"in E||pn(e,d,null,p,a);for(d in E)p=E[d],d=="children"?c=p:d=="dangerouslySetInnerHTML"?m=p:d=="value"?v=p:d=="checked"?g=p:s&&typeof p!="function"||_[d]===p||pn(e,d,p,_[d],a);if(m)s||D&&(m.__html==D.__html||m.__html==e.innerHTML)||(e.innerHTML=m.__html),t.__k=[];else if(D&&(e.innerHTML=""),Ou(t.type=="template"?e.content:e,gn(c)?c:[c],t,r,o,S=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,l,i?i[0]:r.__k&&Ct(r,0),s,n),i!=null)for(d=i.length;d--;)fr(i[d]);s&&S!="textarea"||(d="value",S=="progress"&&v==null?e.removeAttribute("value"):v!=null&&(v!==e[d]||S=="progress"&&!v||S=="option"&&v!=_[d])&&pn(e,d,v,_[d],a),d="checked",g!=null&&g!=e[d]&&pn(e,d,g,_[d],a))}return e}function dr(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){se.__e(a,r)}}function Yu(e,t,r){var o,a;if(se.unmount&&se.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||dr(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){se.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Yu(o[a],t,r||typeof e.type!="function");r||fr(e.__e),e.__c=e.__=e.__e=void 0}function da(e,t,r){return this.constructor(e,r)}Mu=_n.slice,se={__e:function(e,t,r,o){for(var a,i,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(s){e=s}throw e}},ku=0,ua=function(e){return e!=null&&e.constructor===void 0},vn.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=ze({},this.state),typeof e=="function"&&(e=e(ze({},r),this.props)),e&&ze(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Lu(this))},vn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Lu(this))},vn.prototype.render=Rt,Je=[],Pu=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Iu=function(e,t){return e.__v.__b-t.__v.__b},Fn.__r=0,ir=Math.random().toString(8),Dn="__d"+ir,Xt="__a"+ir,Nu=/(PointerCapture)$|Capture$/i,cr=0,lr=Bu(!1),sr=Bu(!0),oa=0;function Ze(e){let t=Da(pa(e,"index"),!0);return t.length===0?"/":t}function ju(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function mr(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function bn(e,t){let r=t??mr(),o=e.startsWith("/")?e:"/"+e;return r+o}function ha(e,t){return e===t||e.endsWith("/"+t)}function pa(e,t){return ha(e,t)&&(e=e.slice(0,-t.length)),e}function Da(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Vu(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function $u(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function xn(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function st(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function hr(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function X(e,t,r){return Math.min(r,Math.max(t,e))}function de(e,t,r){return e+(t-e)*r}function Ee(e,t,r){let o=X((r-e)/(t-e),0,1);return o*o*(3-2*o)}function pr(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function va(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var to=8;function _a(e,t,r,o=to){let a=t,i=r,l=-1,s=-1;for(let n=0;n<r;n++){let d=n*t*4;for(let m=0;m<t;m++)e[d+m*4+3]<=o||(m<a&&(a=m),m>l&&(l=m),n<i&&(i=n),s=n)}return l<0?null:{x:a,y:i,width:l-a+1,height:s-i+1}}var Fa=4096*4096;function no(e,t,r=1){let o=X(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>Fa;)a/=2;return a}function ga(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function qu(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var ba={disc:.9,diamond:1},xa=.98;function Ea(e,t,r,o,a=to){let i=_a(e,t,r,a);if(!i)return null;let l=i.x+i.width/2,s=i.y+i.height/2,n=0,d=0;for(let m=i.y;m<i.y+i.height;m++){let D=m*t*4,c=Math.abs(m+.5-s)+.5;for(let p=i.x;p<i.x+i.width;p++){if(e[D+p*4+3]<=a)continue;d++;let v=Math.abs(p+.5-l)+.5,g=o==="diamond"?v+c:Math.hypot(v,c);g>n&&(n=g)}}return{bounds:i,cover:d/(i.width*i.height),reach:n}}function ya(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*ba[e.shape]}var En=128;function ro(e,t,r){let o=ga(e),a=o?o[0]/o[1]:1,i=a>=1?En:Math.max(1,Math.round(En*a)),l=a>=1?Math.max(1,Math.round(En/a)):En,s={x:0,y:0,width:i,height:l},n=qu(i,l,{willReadFrequently:!0}),d=qu(t,t);if(!n||!d)return null;try{n[1].drawImage(e,0,0,i,l)}catch{return null}let m=null;try{m=Ea(n[1].getImageData(0,0,i,l).data,i,l,r.shape)}catch{}let D,c,p;if(m&&m.cover<xa&&m.reach>0)D=t/2*ya(r)/m.reach,c=m.bounds.x+m.bounds.width/2,p=m.bounds.y+m.bounds.height/2;else{let v=va(m?m.bounds:s);D=t/v.width,c=v.x+v.width/2,p=v.y+v.height/2}try{d[1].drawImage(e,t/2-c*D,t/2-p*D,i*D,l*D)}catch{return null}return d[0]}var Aa={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Ku(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=Aa[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var Qu=512;function Ju(e){return String(Math.round(e*1e3)/1e3)}function Ca(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,c=>" ".repeat(c.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,i=e.slice(o,a),l=new Map;for(let c of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))l.set(c[1].toLowerCase(),c[2]??c[3]??"");let s=Ku(l.get("width")),n=Ku(l.get("height"));if(s!==null&&n!==null)return e;let d=(l.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),m=d.length===4&&d.every(Number.isFinite)&&d[2]>0&&d[3]>0?d[2]/d[3]:null;m!==null?s!==null?n=s/m:n!==null?s=n*m:(s=m>=1?Qu:Qu*m,n=s/m):(s=s??300,n=n??150);let D=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Ju(s)}" height="${Ju(n)}"`);return e.slice(0,o)+D+e.slice(a)}function Ra(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Sa(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Ra(e,r.type)){let o=Ca(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function Zu(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var eo=new Map;function uo(e){let t=eo.get(e);return t||(t=Sa(e).then(r=>Zu(r,!1),()=>Zu(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),eo.set(e,t)),t}function Ta(e,t,r){let o=e.map((m,D)=>D).sort((m,D)=>(t[D]??0)-(t[m]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),l=0,s=0,n=0,d=0;for(let m of o){let D=e[m]??0,c=t[m]??0;l>0&&l+D>r&&(s+=n,l=0,n=0),a[m]=l,i[m]=s,l+=D,n=Math.max(n,c),d=Math.max(d,l)}return{x:a,y:i,width:d,height:s+n}}var La=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function wa(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function oo(e,t,r){let o=[],a=[],i=0;for(let l of e){let s=a.length>0&&l.spaced?r+l.width:l.width;a.length>0&&i+s>t?(o.push(a),a=[l],i=l.width):(a.push(l),i+=s)}return a.length>0&&o.push(a),o}function Ba(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let l of e.split(/\\s+/)){if(l==="")continue;let s=[];if(r(l)<=t)s.push(l);else for(let n of l.match(La)??[l])r(n)<=t?s.push(n):s.push(...wa(n));s.forEach((n,d)=>o.push({text:n,width:r(n),spaced:d===0}))}if(o.length===0)return[e];let a=r(" "),i=oo(o,t,a);if(i.length>1){let l=0,s=0;for(let m of o)l+=m.width,s=Math.max(s,m.width);let n=Math.max(s,l/i.length),d=t;for(let m=0;m<20&&d-n>.25;m++){let D=(n+d)/2,c=oo(o,D,a);c.length<=i.length?(i=c,d=D):n=D}}return i.map(l=>l.map((s,n)=>n>0&&s.spaced?" "+s.text:s.text).join(""))}var yn=4;function io(e,t,r,o,a,i=2,l=0){let s=document.createElement("canvas"),n=s.getContext("2d");if(!n)throw new Error("2D canvas unavailable for graph labels");let d=Math.min(4,Math.max(1,i)*Math.max(o,1)),m=null;for(;;){let D=t*d;n.font=`${D}px ${r}`;let c=n.measureText("Mg"),p=c.fontBoundingBoxAscent||D*.8,v=c.fontBoundingBoxDescent||D*.25,g=Math.ceil(p+v),_=Math.min(g,Math.ceil(D*1.2)),E=b=>n.measureText(b).width;m??(m=e.map(b=>Ba(b,l*d,E)));let S=m.map(b=>b.map(h=>Math.ceil(E(h)))),z=S.map(b=>Math.max(0,...b)),y=m.map(b=>g+(b.length-1)*_),R=Ta(z.map(b=>b+2*yn),y.map(b=>b+2*yn),a);if((R.width>a||R.height>a)&&d>.25){d*=.75;continue}s.width=X(R.width,1,a),s.height=X(R.height,1,a),n.font=`${D}px ${r}`,n.fillStyle="#fff",n.textBaseline="alphabetic";let L=m.map((b,h)=>{let C=(R.x[h]??0)+yn,A=(R.y[h]??0)+yn,B=z[h]??0,q=y[h]??0;return b.forEach((U,N)=>{let ee=Math.round((B-(S[h]?.[N]??B))/2);n.fillText(U,C+ee,A+N*_+p)}),{u0:C/s.width,v0:A/s.height,u1:(C+B)/s.width,v1:(A+q)/s.height,w:B/d,h:q/d}});return{canvas:s,rects:L}}}var An={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:20,hoverLinkSlack:14,hoverShift:1,hoverFade:250},ao={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Dr(e){return(Math.pow(.01,1-X(e,0,1))-.01)/(1-.01)}function lo(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function so(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function co(e,t){return X(Math.log2(e)+1-t,0,1)}function ho(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:l}=e,s=e.hideTags===!0,n=e.showTags&&!s,d=h=>s&&h!==o&&h.startsWith("tags/"),m=[],D=new Set,c=new Set,p=new Set([...t.keys()].filter(h=>!d(h)));function v(h,C){let A=h+`\n`+C;h===C||D.has(A)||(D.add(A),m.push({source:h,target:C}))}t.forEach((h,C)=>{if(p.has(C)){for(let A of h.links??[]){let B=Ze(A);p.has(B)&&v(C,B)}if(n)for(let A of h.tags??[]){if(i.includes(A))continue;let B=Ze("tags/"+A);c.add(B),v(C,B)}}});let g=new Map;for(let h in r){let C=Ze(h);if(p.has(C))for(let A of r[h]??[])!A||typeof A.url!="string"||(g.has(A.url)||g.set(A.url,A.text||A.url),v(C,A.url))}let _=new Map;for(let h of m)_.set(h.source,(_.get(h.source)??0)+1),_.set(h.target,(_.get(h.target)??0)+1);let E=new Set;if(a>=0){let h=[o],C=new Set([o]);for(let A=0;A<=a&&h.length>0;A++){let B=[];for(let q of h){E.add(q);for(let U of m)U.source===q&&!C.has(U.target)&&(C.add(U.target),B.push(U.target)),U.target===q&&!C.has(U.source)&&(C.add(U.source),B.push(U.source))}h=B}}else p.forEach(h=>E.add(h)),c.forEach(h=>E.add(h)),g.forEach((h,C)=>E.add(C));let S=e.linkImages??{},z=e.imageSize??1,y=h=>{let C=Object.prototype.hasOwnProperty.call(S,h)?S[h]:void 0;return typeof C=="string"&&C!==""?C:void 0},R=[],L=new Map;E.forEach(h=>{let C=g.has(h),A=!C&&h.startsWith("tags/"),B=C?g.get(h)??h:A?"#"+h.substring(5):t.get(h)?.title||h,q=y(h),U=so(_.get(h)??0,l),N={id:h,text:B,external:C,tag:A,radius:q?U*z:U};q&&(N.image=q),R.push(N),L.set(h,N)});let b=[];for(let h of m){let C=L.get(h.source),A=L.get(h.target);C&&A&&b.push({source:C,target:A})}return{nodes:R,links:b,linkKeys:D}}function po(e,t,r,o){return e*(1-t*Math.max(r,o))}function Ma(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function fo(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,l)=>{o[l]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,l)=>o[l]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function mo(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(s=>{let n=e();return n.initialize?.(s,o),n})}let l=(s=>{for(let n of a)n(s)});return l.initialize=(s,n)=>{t=s,n&&(o=n),i()},l.setGroups=s=>{r=s,i()},l}function ka(e){let t=[],r=new Set,o=null,a=(i=>{let l=e*i;for(let s of t){let n=o!==null&&r.has(s.id)?o:null;s.vx=(s.vx??0)+((n?n[0]:0)-(s.x??0))*l,s.vy=(s.vy??0)+((n?n[1]:0)-(s.y??0))*l}});return a.initialize=i=>{t=i},a.setFocus=(i,l)=>{r=i,o=i.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function vr(e,t,r){return e>t?r>0?1-Ee(t,t+r,e):0:1}function Pa(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let l of e){let s=t.has(l.id)?r:o;l.vx=(l.vx??0)*s,l.vy=(l.vy??0)*s}});return a.initialize=i=>{e=i},a.setFactors=(i,l,s)=>{t=i,r=X(l,0,1),o=X(s,0,1)},a}function Do(e,t,r,o){let a=[],i=(l=>{if(t())for(let s of a){let[n,d]=r(s);n!==0&&(s.vx=(s.vx??0)+n*e),d!==0&&(s.vy=(s.vy??0)+d*e)}});return i.initialize=l=>{a=l},i.outside=(l=0)=>{if(!t())return!1;for(let s of a){let[n,d]=r(s);if(o(n,d,l))return!0}return!1},i}function Ia(e=.25){let t=new Set,r=null,o=[0,0],i=Do(e,()=>r!==null,l=>{if(o[0]=0,o[1]=0,!r||l.fx!=null||!t.has(l.id))return o;let s=l.x??0,n=l.y??0;return o[0]=X(s,r[0],r[2])-s,o[1]=X(n,r[1],r[3])-n,o},(l,s,n)=>Math.abs(l)>n||Math.abs(s)>n);return i.setBounds=(l,s)=>{t=l,r=l.size>0&&s&&s.every(Number.isFinite)&&s[0]<=s[2]&&s[1]<=s[3]?s:null},i}function vo(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),i=Math.max(t.shown,a),l=c=>Math.max(1,Math.floor(t.fits(c))||0);if(l(i)>=e){let c=a,p=i;if(l(c)>=e)return[{radius:c,count:e}];for(let v=0;v<30;v++){let g=(c+p)/2;l(g)>=e?p=g:c=g}return[{radius:p,count:e}]}let s=c=>{let p=t.next?t.next(c):NaN;return Math.max(c+o,Number.isFinite(p)?p:0)},n=[i];for(;;){let c=n[n.length-1];if(s(a)>c)break;let p=a,v=c;for(let g=0;g<30;g++){let _=(p+v)/2;s(_)<=c?p=_:v=_}n.push(p)}let d=[],m=e;for(let c=n.length-1;c>=0&&m>0;c--){let p=Math.min(m,l(n[c]));d.push({radius:n[c],count:p}),m-=p}let D=Math.max(i+o,t.hidden||0);for(;m>0;){let c=Math.min(m,Math.max(1,Math.floor(2*Math.PI*D/o)));d.push({radius:D,count:c}),m-=c,D+=o}return d}function _o(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,l=e.y??0,s=t.map(v=>({id:v.id,theta:Math.atan2((v.y??0)-l,(v.x??0)-i)})).sort((v,g)=>v.theta-g.theta),n=r.filter(v=>v>0),d=n.reduce((v,g)=>v+g,0),m=[];n.forEach((v,g)=>{for(let _=0;_<v;_++)m.push({at:(_+(g+.5)/n.length)/v,ring:g})});for(let v=d;v<a;v++)m.push({at:(v-d+.5)/Math.max(a-d,1),ring:n.length-1});m.sort((v,g)=>v.at-g.at);let D=0,c=0;s.forEach((v,g)=>{let _=2*Math.PI*m[g].at;D+=Math.cos(v.theta-_),c+=Math.sin(v.theta-_)});let p=Math.hypot(D,c)>1e-9?Math.atan2(c,D):0;return s.forEach((v,g)=>{o.set(v.id,{angle:p+2*Math.PI*m[g].at,ring:Math.max(m[g].ring,0)})}),o}function Na(e=.1){let t=null,r=null,o=[],a=[0,0],l=Do(e,()=>t!==null&&r!==null,s=>{a[0]=0,a[1]=0;let n=t&&r&&s.fx==null?r.get(s.id):void 0;if(!n||!t)return a;let d=o[n.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(n.angle)*d-(s.x??0),a[1]=(t.y??0)+Math.sin(n.angle)*d-(s.y??0),a},(s,n,d)=>Math.hypot(s,n)>d);return l.setRing=(s,n,d)=>{let m=s&&n&&n.size>0&&d.length>0&&d.every(D=>Number.isFinite(D)&&D>=0);t=m?s:null,r=m?n:null,o=m?d:[]},l}function Fo(e,t,r){let o=fo(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((g,_)=>o[_]),i=mo(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=ka(r.centreStrength),s=new Set,n=mo(()=>e.forceCollide(g=>Math.max(60,g.radius)).strength(.5)),d=Pa(),m=Na(),D=Ia(),c=null,p=new Set,v=e.forceSimulation(t.nodes).force("charge",i).force("centre",l).force("link",a).force("collide",n).force("settle",d).force("ring",m).force("bounds",D);return v.isolate=(g,_=!0)=>{s=g,l.setFocus(s,null),d.setFactors(s,1,1),D.setBounds(s,c);let E=_?g:new Set;if(E.size===p.size&&[...E].every(z=>p.has(z)))return;p=E;let S=Ma(t.nodes,p);i.setGroups(S),n.setGroups(S),o=fo(t.links,p,r.linkStrength),a.strength((z,y)=>o[y])},v.focusCentre=g=>{l.setFocus(s,g)},v.settle=(g,_)=>{d.setFactors(s,g,_)},v.focusBounds=g=>{c=g,D.setBounds(s,c)},v.focusOutOfBounds=(g=0)=>D.outside(g),v.focusRing=(g,_,E)=>{m.setRing(g,_,E)},v.focusOffRing=(g=0)=>m.outside(g),v}function St(e){return Math.min(e.margin,e.width/2,e.height/2)}function go(e,t,r){let o=St(e);return[X(t,o,e.width-o),X(r,o,e.height-o)]}function bo(e,t,r){let o=St(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function xo(e,t){return Math.max(e==="focus"?.05:1,t)}function Eo(e){return xo(e.mode,e.magnification)}var _r={m:1,a:0};function yo(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(_r.m=xo(e.mode,t.magnification),_r.a=Math.min(1,t.amount),_r)}function zt(e,t){return e*t/((e-1)*t+1)}function Fr(e,t,r){if(e<1)return Math.pow(e,t-1);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Tt(e,t,r,o={x:0,y:0,scale:1}){let a=Eo(e),i=yo(e),l=t-e.cx,s=r-e.cy,n=Math.hypot(l,s);if(n<1e-9){let v=g=>g<1?1/g:g;return o.x=e.cx,o.y=e.cy,o.scale=i?de(v(a),v(i.m),i.a):v(a),o}let d=l/n,m=s/n,D=bo(e,d,m),c=n/D,p;if(e.mode==="focus"){if(c=Math.min(c,1),p=zt(a,c),o.scale=Fr(a,c,p),i){let v=zt(i.m,c);p=de(p,v,i.a),o.scale=de(o.scale,Fr(i.m,c,v),i.a)}}else p=zt(a,c),o.scale=Fr(a,c,p);return o.x=e.cx+d*p*D,o.y=e.cy+m*p*D,o}function Cn(e,t,r){let o=Eo(e),a=t-e.cx,i=r-e.cy,l=Math.hypot(a,i);if(l<1e-9)return[e.cx,e.cy];let s=a/l,n=i/l,d=bo(e,s,n),m,D=yo(e);if(D){let c=Math.min(l/d,1),p=0,v=1;for(let g=0;g<40;g++){let _=(p+v)/2;de(zt(o,_),zt(D.m,_),D.a)<c?p=_:v=_}m=(p+v)/2}else if(e.mode==="focus"){let c=Math.min(l/d,1);m=c/(o-(o-1)*c)}else{let c=o>1?o/(o-1)*.999999999:1/0,p=Math.min(l/d,c);m=p/(o-(o-1)*p)}return[e.cx+s*m*d,e.cy+n*m*d]}function Yt(e,t){return!(e>1+1e-9)||!(t>0)?1:X((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Ao(e,t){let r=St(e),o=X(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function gr(e){return 2/3*e}function Co(e,t){return t>0?Ee(gr(t),t,e):1}function Rn(e,t,r,o,a,i){let l=Math.max(r-e,0,e-a),s=Math.max(o-t,0,t-i);return Math.hypot(l,s)}function br(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Ga=.7;function Ro(e,t){return t>0?1-Ee(Ga*t,t,e):1}function So(e){return Math.min(16,.25*e)}function xr(e,t,r){if(e*t>=0||!(r>0))return e;let o=X(t/r,-1,1);return e*(1-o*o)}var Lt=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var To=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Lt}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Lo=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,wo=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Bo(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Mo}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Ye=2048,Mo=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Ye}, i / ${Ye}), 0);\n}`,ko=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Lt}\n${Mo}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Po=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Io=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Lt}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,No=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Go=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Lt}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Uo=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,Oo=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${Lt}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Wo=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Ho=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Lt}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Xo=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var et=class{constructor(t,r=64){hn(this,"stride",t);hn(this,"data");hn(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},yr=13,Ar=4,Cr=8,Rr=9,Sr=14,Tr=9,$o=0,Lr=1,Ce=.001,Ua=.8,Oa=5,Wa=10,Ha=.15,Xa=[0,0,0,.25];function za(e){return hr(e.light)>hr(e.dark)?[...e.light,1]:Xa}var wr=24,Ya=0,zo=1,Yo=2,ja=3;function Er(){return{glow:0,field:new et(yr),cells:new et(Ar),lines:new et(Cr),arrows:new et(Rr),nodes:new et(Sr)}}function Br(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[Er(),Er(),Er()],labels:new et(Tr)}}function Bt(e){return Math.sqrt(Math.min(e,2))}var Va={hideScale:0,labelRadius:0};function $a(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function qo(e,t,r,o=Va){let a=Bt(t.k);for(let i of e){let l=i.screen;Tt(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,l),l.visibility=Co(l.scale,o.hideScale),l.scale*=a,l.labelRange=Ro(Math.hypot(l.x-r.cx,l.y-r.cy),o.labelRadius);let s=i.reveal??1;s<1&&(l.visibility*=Ee(0,1,s),i.revealPop&&(l.scale*=$a(s)))}}function Mr(e){return e<=1?e:Math.sqrt(e)}function Ko(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=Ce)continue;let l=Math.hypot(i.screen.x-t,i.screen.y-r)-tt(i);l>=o||a.set(i.sim.id,1-Ee(0,o,l))}return a}function kr(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function Qo(e,t,r){let o=!1,a=i=>{let l=i.active?1:0,s=ct(i.highlight??0,l,r);i.highlight=s,s!==l&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function ct(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function wt(e){return e.highlight===void 0?e.active?1:0:Ee(0,1,e.highlight)}function qa(e,t){let r=1-X(t,0,1);return e?[0,r,1]:[r<1-Ce?1:0,r,0]}function tt(e){return e.sim.radius*e.screen.scale}function Pr(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<tt(e)+4}function Jo(e,t,r,o=()=>!0){let a=null,i=1/0;for(let l of e){if(!o(l)||!Pr(l,t,r))continue;let s=Math.hypot(t-l.screen.x,r-l.screen.y);s<i&&(a=l,i=s)}return a}function Ir(e,t,r,o=null){return o&&Pr(o,t,r)?o:Jo(e,t,r)}function Ka(e,t,r,o,a,i){let l=a-r,s=i-o,n=l*l+s*s,d=n>0?X(((e-r)*l+(t-o)*s)/n,0,1):0;return Math.hypot(e-(r+d*l),t-(o+d*s))}function Qa(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,l=a.target.screen;i.visibility<.5&&l.visibility<.5||(o=Math.min(o,Ka(t,r,i.x,i.y,l.x,l.y)))}return o}function Zo(e,t,r,o,a,i){return!a||!(i>0)||Pr(a,r,o)||!(Qa(t,r,o)<=i)?Ir(e,r,o,a):Jo(e,r,o,l=>l.active&&l!==a)??a}function ei(e,t=Br()){let{nodes:r,links:o,hoveredId:a,options:i,palette:l}=e,s=X(e.hoverAmount??(a!==null?1:0),0,1),n=y=>t.layers[y.active?Yo:zo],d=(y,R)=>{let L=qa(y.active,wt(y));for(let b=0;b<ja;b++){let h=L[b];h>Ce&&R(t.layers[b],h)}};t.labelColor=l.dark;let m=e.labelClip;t.labelClip=m&&m.radius>0?[m.x,m.y,m.radius]:[0,0,0];for(let y of t.layers)y.field.reset(),y.cells.reset(),y.lines.reset(),y.arrows.reset(),y.nodes.reset();t.labels.reset();let D=Ua*s,c=y=>i.focusOnHover?D*(1-wt(y)):0,p=xn(l.lightgray,l.light,D),v=xn(l.gray,l.light,D),g=(y,R,L)=>st(y,R,p,l.gray,wt(L)),_=(y,R,L)=>st(y,R,v,l.gray,wt(L));if(i.organic){let y=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:y,blend:Oa*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2,wall:za(l)},t.lineHalfWidth=0,t.layers[Ya].glow=0,t.layers[zo].glow=i.organicGlow,t.layers[Yo].glow=0;let R=y==="cells",L=R?Math.max(0,i.cellSize??Wa):0,b=xn(l.lightgray,l.gray,.3);for(let h of r){let C=h.screen.visibility;if(C<=Ce)continue;let A=c(h),B=tt(h)+L;d(h,(q,U)=>{let N=q.field.alloc(),ee=q.field.data;if(ee[N]=0,ee[N+1]=h.screen.x,ee[N+2]=h.screen.y,ee[N+3]=h.screen.x,ee[N+4]=h.screen.y,ee[N+5]=B,ee[N+6]=B,ee[N+10]=C,ee[N+11]=C,ee[N+12]=U,!R){st(ee,N+7,h.stroke,l.light,A);return}st(ee,N+7,p,b,wt(h));for(let G=0;G<3;G++){let De=de(h.stroke[G],l.light[G],A);ee[N+7+G]=de(ee[N+7+G],De,Ha)}let w=q.cells.alloc(),j=q.cells.data;j[w]=h.screen.x,j[w+1]=h.screen.y,j[w+2]=B*C,j[w+3]=0})}for(let h of o){if(!h.drawLine)continue;let C=h.source,A=h.target;C.screen.visibility<=Ce&&A.screen.visibility<=Ce||d(h,({field:B},q)=>{let U=B.alloc(),N=B.data;N[U]=1,N[U+1]=C.screen.x,N[U+2]=C.screen.y,N[U+3]=A.screen.x,N[U+4]=A.screen.y,N[U+5]=tt(C)*.55,N[U+6]=tt(A)*.55,g(N,U+7,h),N[U+10]=C.screen.visibility,N[U+11]=A.screen.visibility,N[U+12]=q})}}else if(t.membrane=null,t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let y of o){if(!y.drawLine)continue;let R=Math.min(y.source.screen.visibility,y.target.screen.visibility);if(R<=Ce)continue;let L=n(y).lines,b=L.alloc(),h=L.data;h[b]=y.source.screen.x,h[b+1]=y.source.screen.y,h[b+2]=y.target.screen.x,h[b+3]=y.target.screen.y,g(h,b+4,y),h[b+7]=R}if(i.arrows){let y=2*Math.sqrt(i.linkThickness);for(let R of o){let L=R.source.screen,b=R.target.screen,h=Math.min(L.visibility,b.visibility);if(h<=Ce)continue;let C=b.x-L.x,A=b.y-L.y,B=Math.hypot(C,A),q=tt(R.target)+1;if(!(B>q+4*y))continue;let U=C/B,N=A/B,ee=n(R).arrows,w=ee.alloc(),j=ee.data;j[w]=b.x-U*q,j[w+1]=b.y-N*q,j[w+2]=U,j[w+3]=N,j[w+4]=y,_(j,w+5,R),j[w+8]=h}}let E=a===null?void 0:r.find(y=>y.sim.id===a);for(let y of r)y!==E&&jo(n(y).nodes,y,c(y),l.light);E&&jo(n(E).nodes,E,c(E),l.light);let S=X(e.labelOpacity??1,0,1);if(S<=Ce&&!r.some(y=>(y.labelPin??0)>Ce))return t;let z=e.fadeHiddenLabels===!0;for(let y of r)y!==E&&Vo(t,y,i,s,S,e.bounds,z);return E&&Vo(t,E,i,s,S,e.bounds,z),t}function jo(e,t,r,o){let a=t.screen.visibility;if(a<=Ce)return;let i=tt(t),l=e.alloc(),s=e.data;s[l]=t.screen.x,s[l+1]=t.screen.y,s[l+2]=i,s[l+3]=t.shape,st(s,l+4,t.fill,o,r),st(s,l+7,t.stroke,o,r),s[l+10]=i*t.strokeFactor,s[l+11]=a,s[l+12]=r,s[l+13]=ti(t)?t.imageLayer:-1}function ti(e){return e.imageLayer!=null&&e.imageLayer>=0}function Vo(e,t,r,o,a,i,l=!1){if(ti(t))return;let s=wt(t),n=X(t.labelPin??0,0,1)*(1-o*(1-s)),d=Mr(t.screen.scale),m=s<1&&o<1?co(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,D=Math.max(t.screen.labelRange*a*de(m,l?t.screen.visibility:1,s),n*t.screen.visibility);if(D<=Ce)return;let c=Math.max(s,n),p=c>0?de(d,Math.max(d,1),c):d;Ja(e,t,p,D,i,n>Ce)}function Ja(e,t,r,o,a,i=!1){let l=t.label;if(!l||l.w<=0)return;let s=l.w*r,n=l.h*r,d=tt(t),m=t.screen.x-s/2,D=t.screen.y+d+5*r;if(a){let E=a.padding;m=X(m,E,Math.max(E,a.width-E-s)),D+n>a.height-E&&(D=t.screen.y-d-5*r-n),D=Math.max(D,E)}let[c,p,v]=e.labelClip;if(!i&&v>0&&Rn(c,p,m,D,m+s,D+n)>=v)return;let g=e.labels.alloc(),_=e.labels.data;_[g]=m,_[g+1]=D,_[g+2]=s,_[g+3]=n,_[g+4]=l.u0,_[g+5]=l.v0,_[g+6]=l.u1,_[g+7]=l.v1,_[g+8]=i?-o:o}var el=new Uint32Array(4),tl=new Float32Array([1]),ni=5,ri=["u_size"];function nl(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");for(let[a,i]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let l=e.createShader(a);if(!l)throw new Error("could not create a WebGL shader");if(e.shaderSource(l,i),e.compileShader(l),!e.getShaderParameter(l,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(l));e.attachShader(o,l),e.deleteShader(l)}if(e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(o));return o}function rl(e,t,r){let o={};for(let a of r)o[a]=e.getUniformLocation(t,a);return o}function ui(e,t,r,o){let a=[];function i(R){let L=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,L),e.bufferData(e.ARRAY_BUFFER,new Float32Array(R),e.STATIC_DRAW),a.push(L),L}let l=i([-1,-1,1,-1,-1,1,1,1]),s=i([0,0,1,0,0,1,1,1]),n=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function d(R,L,b){let h=nl(e,R,L);return{program:h,vao:e.createVertexArray(),u:rl(e,h,b)}}function m(R,L){e.bindVertexArray(R),e.bindBuffer(e.ARRAY_BUFFER,L),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function D(R,L,b,h,C,A){let B=d(R,L,[...ri,...A]);m(B.vao,b);let q=e.createBuffer();a.push(q),e.bindBuffer(e.ARRAY_BUFFER,q);for(let[U,N,ee]of C)e.enableVertexAttribArray(U),e.vertexAttribPointer(U,N,e.FLOAT,!1,h*4,ee*4),e.vertexAttribDivisor(U,1);return e.bindVertexArray(null),{...B,instances:q}}let c=D(Io,No,l,Cr,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),p=D(Go,Uo,n,Rr,[[1,4,0],[2,1,4],[3,4,5]],[]),v=D(Oo,Wo,l,Sr,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),g=D(Ho,Xo,s,Tr,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),_=e.createTexture();e.bindTexture(e.TEXTURE_2D,_),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let E=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,E),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function S(R){let L=e.createTexture();return e.bindTexture(e.TEXTURE_2D,L),e.texStorage2D(e.TEXTURE_2D,1,R,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),L}function z(){let R=[S(e.R32UI),S(e.R32UI)],L=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,L),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let b=!0,h=R.map(A=>{let B=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,B),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,A,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,L),b&&(b=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),B});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!b){for(let A of h)e.deleteFramebuffer(A);for(let A of R)e.deleteTexture(A);return e.deleteRenderbuffer(L),null}let C=d(ko,Po,[...ri,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return m(C.vao,l),e.bindVertexArray(null),{pass:C,ids:R,fbos:h,depth:L,data:[]}}let y=null;if(o&&e.getExtension("EXT_color_buffer_float")){let R=S(e.RGBA16F),L=S(e.R16F),b=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,b),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,R,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,L,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let h=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),h){let C=D(To,Lo,l,yr,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),A=o==="cells"?z():null,B=["u_field","u_opacity","u_blend","u_dpr","u_glow"];A&&B.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let q=d(wo,Bo(!!A),B);y={field:C,fbo:b,texture:R,opacity:L,composite:q,cells:A}}else e.deleteFramebuffer(b),e.deleteTexture(R),e.deleteTexture(L)}return{buffers:a,membrane:y,line:c,arrow:p,node:v,label:g,atlas:_,images:E}}function ul(e,t){for(let i of t.buffers)e.deleteBuffer(i);let r=t.membrane,o=[t.line,t.arrow,t.node,t.label];r&&o.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let i of o)e.deleteProgram(i.program),e.deleteVertexArray(i.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let a=r?.cells;if(a){for(let i of a.fbos)e.deleteFramebuffer(i);for(let i of a.ids)e.deleteTexture(i);for(let i of a.data)i&&e.deleteTexture(i.texture);e.deleteRenderbuffer(a.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function oi(e,t,r,o,a){let i=Math.max(1,Math.round(t*o)),l=Math.max(1,Math.round(r*o));e.width=i,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let s=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!s)return null;let n=s,d=ui(n,i,l,a),m=null,D=0,c=[],p=[],v=!1;function g(){!d||!m||(n.bindTexture(n.TEXTURE_2D,d.atlas),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,m),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),_(n.TEXTURE_2D))}function _(b){n.texParameteri(b,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(b,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(b,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(b,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}function E(){if(!d||D===0||c.length===0)return;n.bindTexture(n.TEXTURE_2D_ARRAY,d.images);let b=p.length!==c.length;b&&(n.texImage3D(n.TEXTURE_2D_ARRAY,0,n.RGBA,D,D,c.length,0,n.RGBA,n.UNSIGNED_BYTE,null),p=c.map(()=>null)),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),c.forEach((h,C)=>{!h||h===p[C]||(n.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,C,D,D,1,n.RGBA,n.UNSIGNED_BYTE,h),p[C]=h,b=!0)}),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),b&&(n.generateMipmap(n.TEXTURE_2D_ARRAY),_(n.TEXTURE_2D_ARRAY))}function S(b){b.preventDefault(),d=null}function z(){if(!v)try{d=ui(n,i,l,a),p=[],g(),E(),L.onRestored?.()}catch(b){console.error("[Graph] Could not restore WebGL:",b)}}e.addEventListener("webglcontextlost",S),e.addEventListener("webglcontextrestored",z);function y(b,h){n.bindBuffer(n.ARRAY_BUFFER,b.instances),n.bufferData(n.ARRAY_BUFFER,h.view(),n.DYNAMIC_DRAW)}function R(b){n.useProgram(b.program),n.uniform2f(b.u.u_size??null,t,r)}let L={get organicSupported(){return!!d?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,n.getParameter(n.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(b){m=b,g()},setImages(b,h){b!==D&&(p=[]),D=b,c=h.slice(),E()},render(b){if(v||!d||n.isContextLost())return;let h=d,C=1/o;n.viewport(0,0,i,l),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let A=b.membrane,B=Math.max(A?.blend??0,.001);function q(w,j,G){let De=Math.max(1,Math.ceil(G.count/Ye)),Z=w.data[j];(!Z||Z.rows<De)&&(Z&&n.deleteTexture(Z.texture),Z={texture:n.createTexture(),rows:Math.max(De,2*(Z?.rows??0))},w.data[j]=Z,n.bindTexture(n.TEXTURE_2D,Z.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Ye,Z.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,Z.texture);let Fe=Math.floor(G.count/Ye),ne=G.count-Fe*Ye;if(Fe>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,Ye,Fe,n.RGBA,n.FLOAT,G.data,0),ne>0){let nt=Fe*Ye*Ar;n.texSubImage2D(n.TEXTURE_2D,0,0,Fe,ne,1,n.RGBA,n.FLOAT,G.data,nt)}return Z.texture}function U(w,j,G){let De=q(w,G,j.cells),Z=w.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),R(Z),n.uniform1i(Z.u.u_cells??null,2),n.uniform1i(Z.u.u_first??null,3),n.uniform1f(Z.u.u_reach??null,wr),n.uniform1f(Z.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,De),n.bindVertexArray(Z.vao);for(let Fe of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,w.fbos[Fe]),n.clearBufferuiv(n.COLOR,0,el),n.clearBufferfv(n.DEPTH,0,tl),j.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,w.ids[Fe===0?1:0]),n.uniform1f(Z.u.u_skipFirst??null,Fe),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,j.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),De}function N(w,j,G){if(!A)return;n.bindFramebuffer(n.FRAMEBUFFER,w.fbo),n.clear(n.COLOR_BUFFER_BIT);let De=w.field;y(De,j.field),R(De),n.uniform1f(De.u.u_pad??null,7*B+2),n.uniform1f(De.u.u_blend??null,B),n.uniform1f(De.u.u_edge??null,A.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(De.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,j.field.count);let Z=w.cells,Fe=Z?U(Z,j,G):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let ne=w.composite;n.useProgram(ne.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,w.texture),n.uniform1i(ne.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,w.opacity),n.uniform1i(ne.u.u_opacity??null,1),n.uniform1f(ne.u.u_blend??null,B),n.uniform1f(ne.u.u_dpr??null,o),n.uniform1f(ne.u.u_glow??null,j.glow),Z&&Fe&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,Fe),n.uniform1i(ne.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,Z.ids[0]),n.uniform1i(ne.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,Z.ids[1]),n.uniform1i(ne.u.u_second??null,4),n.uniform2f(ne.u.u_size??null,t,r),n.uniform1f(ne.u.u_wall??null,A.edgeWidth),n.uniform4f(ne.u.u_wallTint??null,...A.wall),n.uniform1f(ne.u.u_reach??null,wr)),n.bindVertexArray(ne.vao),n.drawArrays(n.TRIANGLES,0,3)}function ee(w,j){if(w.field.count>0&&h.membrane&&N(h.membrane,w,j),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),w.lines.count>0){let G=h.line;y(G,w.lines),R(G),n.uniform1f(G.u.u_halfWidth??null,b.lineHalfWidth),n.uniform1f(G.u.u_aa??null,C),n.bindVertexArray(G.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,w.lines.count)}if(w.arrows.count>0){let G=h.arrow;y(G,w.arrows),R(G),n.bindVertexArray(G.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,w.arrows.count)}if(w.nodes.count>0){let G=h.node;y(G,w.nodes),R(G),n.uniform1f(G.u.u_aa??null,C),n.activeTexture(n.TEXTURE0+ni),n.bindTexture(n.TEXTURE_2D_ARRAY,h.images),n.uniform1i(G.u.u_images??null,ni),n.bindVertexArray(G.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,w.nodes.count)}}if(b.layers.forEach(ee),b.labels.count>0&&m){let w=h.label;y(w,b.labels),R(w),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,h.atlas),n.uniform1i(w.u.u_atlas??null,0);let j=b.labelColor;n.uniform3f(w.u.u_color??null,j[0],j[1],j[2]);let G=b.labelClip;n.uniform4f(w.u.u_clip??null,G[0],G[1],G[2],So(G[2])),n.bindVertexArray(w.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,b.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){v||(v=!0,e.removeEventListener("webglcontextlost",S),e.removeEventListener("webglcontextrestored",z),d&&!n.isContextLost()&&ul(n,d),d=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return L}var ii="static/graphExternalLinks",ai="static/graphConfig",li="static/graphLinkImages";function si(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,l=.5,s=.5,n=.12,d=.02;function m(_,E){return typeof _=="number"&&isFinite(_)?_:E}function D(_){var E=Array.isArray(_)?_[0]:_,S=Array.isArray(_)?_[1]:_;return E>0&&S>0?[E/2,S/2]:null}function c(){var _=ju(),E=mr();return E&&_.startsWith(E.replace(/^\\//,""))&&(_=_.slice(E.replace(/^\\//,"").length),_.startsWith("/")&&(_=_.slice(1))),_}function p(_){var E=document.querySelector(\'script[src="\'+_+\'"]\');return E?Promise.resolve():new Promise(function(S,z){var y=document.createElement("script");y.src=_,y.crossOrigin="anonymous",y.onload=S,y.onerror=z,document.head.appendChild(y)})}function v(_,E){_.textContent=E,_.style.display="flex",_.style.alignItems="center",_.style.justifyContent="center",_.style.color="var(--gray)",_.style.fontSize="0.9rem"}p("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){g()}).catch(function(_){console.error("[Graph] Failed to load libraries:",_);for(var E=document.querySelectorAll(".graph-container"),S=0;S<E.length;S++)v(E[S],"Graph could not load. Check your network connection.")});function g(){var _=window.d3;if(!_){console.error("[Graph] Libraries not loaded");return}var E="graph-visited",S="graph-hide-tags",z=!1;try{z=localStorage.getItem(S)==="true"}catch{}function y(T){z=T;try{localStorage.setItem(S,T?"true":"false")}catch{}}function R(){Gr(),Mt()&&Tn()}var L=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function b(T,J){var P=document.createElement("button");P.type="button",P.className="graph-tags-toggle",P.innerHTML=L,P.setAttribute("aria-pressed",J?"true":"false"),P.setAttribute("aria-label","Hide tags"),P.title=J?"Show tags":"Hide tags",P.addEventListener("click",function(){y(!z),R()}),T.appendChild(P)}var h=new Map;function C(T,J){return h.has(T)||h.set(T,fetch(bn(T+".json")).then(function(P){return P.ok?P.json():{}}).catch(function(P){return console.warn("[Graph] Could not load "+J+":",P),{}})),h.get(T)}function A(T){return/^https?:\\/\\//i.test(T)?T:bn(T)}function B(){return new Set(JSON.parse(localStorage.getItem(E)||"[]"))}function q(T){var J=B();J.add(T),localStorage.setItem(E,JSON.stringify(Array.from(J)))}function U(T,J){if(!T)return J;var P=document.createElement("div");P.style.color=T,P.style.position="absolute",P.style.visibility="hidden",document.body.appendChild(P);var I=getComputedStyle(P).color;return P.remove(),I||J}function N(T){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(T).catch(function(){}),new Promise(function(J){setTimeout(J,1500)})])}async function ee(T,J,P,I){var ft=!!I;I=I||{};var Le=Ze(J);Le===""&&(Le="index");var Ln=B();Vu(T);function Ue(){return P!==void 0&&P!==G}if(Ue())return function(){};var _e=JSON.parse(T.dataset.cfg||"{}");if(I.baseConfig==="global"||I.baseConfig==="local"){var fi=await C(ai,"the graph settings");if(Ue())return function(){};var wn=fi[I.baseConfig==="local"?"localGraph":"globalGraph"];wn&&typeof wn=="object"?_e=si(wn,_e):console.warn("[Graph] No graph settings to start from; using the defaults.")}var Oe=_e.display||{},di=_e.forces||{},mi=_e.drag,kt=_e.hover!==!1,Ur=_e.tapAction==="select",hi=m(_e.scale,1),pi=m(_e.fontSize,.6),Di=!!_e.focusOnHover;function ce(u,f=-1/0,F=1/0){return X(m(Oe[u],An[u]),f,F)}function Or(u){return typeof Oe[u]=="boolean"?Oe[u]:An[u]}function rt(u){return m(di[u],ao[u])}var Pt={organic:Or("organic"),organicStyle:Oe.organicStyle==="goo"||Oe.organicStyle==="cells"?Oe.organicStyle:An.organicStyle,cellSize:ce("cellSize",0,60),organicBlend:ce("organicBlend",.05,10),organicGlow:ce("organicGlow",0,1),linkThickness:ce("linkThickness",0),arrows:Or("arrows"),textFadeThreshold:ce("textFadeThreshold"),focusOnHover:Di},Wr=getComputedStyle(document.documentElement),Hr=Wr.getPropertyValue("--bodyFont").trim()||"sans-serif",Bn=pi*15,vi=N(Bn+"px "+Hr),_i=_e.showExternalLinks!==!1?C(ii,"external links"):Promise.resolve({}),Fi=_e.showLinkImages!==!1?C(li,"link images"):Promise.resolve({}),Mn;try{var Xr=await fetchData;Mn=new Map;for(var zr in Xr)Mn.set(Ze(zr),Xr[zr])}catch(u){return console.error("[Graph] Error loading data:",u),function(){}}var Yr=!ft&&!!_e.showTags&&_e.tagToggle!==!1,jr=Yr&&z,gi=await _i||{},bi=await Fi||{};if(Ue())return function(){};for(var ve=ho({data:Mn,externalLinks:gi,slug:Le,depth:_e.depth,showTags:!!_e.showTags,hideTags:jr,removeTags:_e.removeTags||[],nodeSize:ce("nodeSize",0),linkImages:bi,imageSize:ce("imageSize",.5,5)}),ut=new Map,Kt=0;Kt<ve.nodes.length;Kt++)ut.set(ve.nodes[Kt].id,ve.nodes[Kt]);var ke=null;if(Array.isArray(I.initial)&&(ke=new Set(I.initial.filter(function(u){return ut.has(u)}))),I.positions)for(var Vr in I.positions){var kn=ut.get(Vr),It=I.positions[Vr];kn&&It&&isFinite(It[0])&&isFinite(It[1])&&(kn.x=It[0],kn.y=It[1])}function je(u){return ke===null||ke.has(u)}function xi(){return ke===null?ve:{nodes:ve.nodes.filter(function(u){return ke.has(u.id)}),links:ve.links.filter(function(u){return ke.has(u.source.id)&&ke.has(u.target.id)}),linkKeys:ve.linkKeys}}var dt=Math.max(0,rt("linkDistance")),Ei={centreStrength:Dr(rt("centreForce")),chargeStrength:lo(rt("repelForce")),linkStrength:Dr(rt("linkForce")),linkDistance:dt};function mt(u,f){return $u(U(Wr.getPropertyValue(u).trim(),f))}var yi=mt("--secondary","#c792ea"),Ai=mt("--tertiary","#82aaff"),Qt={gray:mt("--gray","#6c6c6c"),lightgray:mt("--lightgray","#d4d4d4"),dark:mt("--dark","#1a1a1a"),light:mt("--light","#f5f5f5")};if(await vi,Ue())return function(){};var ue=T.offsetWidth,oe=T.offsetHeight||250,Pn=window.devicePixelRatio||1,ie=document.createElement("canvas");ie.style.display="block",ie.style.touchAction="none",T.appendChild(ie);var Pe=null;try{Pe=oi(ie,ue,oe,Pn,Pt.organic?Pt.organicStyle:null)}catch(u){console.error("[Graph] Could not set up WebGL2:",u)}if(!Pe)return ie.remove(),v(T,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};Pt.organic=Pt.organic&&Pe.organicSupported,Yr&&b(T,jr);var ae=Oe.lens==="focus"||Oe.lens==="scroll"?Oe.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",$r=kt&&ae==="focus",In=ce("lensMagnification",1,16),ye=In,Nn=ce("lensReach",0),Gn=ce("lensPull",0,.9),qr=Nn>0?1-Gn:1,Kr=ce("lensTransition",0),ot=ce("lensSpread",0,200),Ci=ce("hoverLinkSlack",0),Qr=ce("hoverShift",0,4),Ri=ce("hoverFade",0),Si=Math.max(0,rt("hoverRestHold")),Ti=Math.max(0,rt("hoverFocusHold")),Jr=Math.max(0,rt("hoverSettleFade")),Zr=ce("lensLinkPull",0,.9),Li=ce("lensLinkPullRadius",0),wi=Math.min(.9,Zr*a),Jt=ce("lensInset",0,Math.min(ue,oe)/3),ht={hideScale:ce("lensHideScale",0,1),labelRadius:ce("lensLabelRadius",0)},Bi=1-ce("lensSmoothing",0,.95),Un=Yt(ye,i),Mi=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),pt=!1,Zt=0,eu=io(ve.nodes.map(function(u){return u.text}),Bn,Hr,Pn,Pe.maxTextureSize,Mr(ye*Bt(2)),ce("labelWidth",0)*Bn);Pe.setLabelAtlas(eu.canvas);for(var On=[],Ve=new Map,en=0;en<ve.nodes.length;en++){var We=ve.nodes[en],tu=We.id===Le||We.external?yi:Ln.has(We.id)||We.tag?Ai:Qt.gray,nu=We.tag||We.external,ru={sim:We,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:We.external?Lr:$o,fill:nu?Qt.light:tu,stroke:tu,strokeFactor:nu?.25:0,label:eu.rects[en],active:!1,highlight:0,labelPin:0,reveal:1};On.push(ru),Ve.set(We.id,ru)}for(var Dt=On.filter(function(u){return!!u.sim.image}).slice(0,Pe.maxImageLayers),Wn=0,Hn=0;Hn<Dt.length;Hn++)Wn=Math.max(Wn,Dt[Hn].sim.radius);var uu=no(Wn*ye*Bt(2),Pn,Dt.length),Xn=Dt.map(function(){return null}),zn=!1;Dt.forEach(function(u,f){uo(A(u.sim.image)).then(function(F){if(!(or||!F)){var x=ro(F,uu,{shape:u.shape===Lr?"diamond":"disc",ring:n});x&&(Xn[f]=x,zn=!0)}})});function ki(){Pe.setImages(uu,Xn),Dt.forEach(function(u,f){Xn[f]&&(u.imageLayer=f,u.fill=Qt.light,u.strokeFactor=n)})}for(var Yn=0,jn=0;jn<ve.nodes.length;jn++)Yn=Math.max(Yn,ve.nodes[jn].radius);var Pi=ve.links.map(function(u){var f=ve.linkKeys.has(u.target.id+`\n`+u.source.id);return{source:Ve.get(u.source.id),target:Ve.get(u.target.id),drawLine:!(f&&u.source.id.localeCompare(u.target.id)<0),active:!1,highlight:0}}),vt,Re,ge,Ie;function ou(){vt=xi(),Re=vt.nodes,ge=On.filter(function(u){return je(u.sim.id)}),Ie=Pi.filter(function(u){return je(u.source.sim.id)&&je(u.target.sim.id)})}var re,iu,_t,tn,Vn;function au(){re=Fo(_,vt,Ei),re.stop(),iu=re.force("link"),_t=vt.links.map(function(){return dt}),tn=_t.slice(),Vn=!0}ou(),au();var k={mode:ae,width:ue,height:oe,margin:Jt,cx:ue/2,cy:oe/2,magnification:ae==="focus"?1:ye,mix:ae==="focus"?{magnification:ye,amount:0}:null},Nt=[ue/2,oe/2],$e=1,Ne=null,Ft=ae==="focus"?0:1,gt=Ft,Gt=new Map,it=!0,O={k:1,x:ue/2,y:oe/2},Ut=!0,be=null,me=[0,0],Ge=null;function nn(){for(var u={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},f=0;f<Re.length;f++){var F=Re[f];F.x<u.minX&&(u.minX=F.x),F.x>u.maxX&&(u.maxX=F.x),F.y<u.minY&&(u.minY=F.y),F.y>u.maxY&&(u.maxY=F.y)}return u}function Ot(){var u=nn();return isFinite(u.minX)?[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2]:[0,0]}function lu(u,f){var F=2*(Jt+Math.min(f,Math.min(ue,oe)/8)),x=Math.max(ue-F,1)/Math.max(u.maxX-u.minX,1),M=Math.max(oe-F,1)/Math.max(u.maxY-u.minY,1);return X(Math.min(x,M,1)*hi,e,t)}var su=!!I.stableFit;function Ii(u){var f=Math.max(ue/2-Jt,1),F=Math.max(oe/2-Jt,1);return{minX:Math.min(isFinite(u.minX)?u.minX:0,-f),minY:Math.min(isFinite(u.minY)?u.minY:0,-F),maxX:Math.max(isFinite(u.maxX)?u.maxX:0,f),maxY:Math.max(isFinite(u.maxY)?u.maxY:0,F)}}function $n(){var u=nn();if(su&&(u=Ii(u)),!isFinite(u.minX))return{k:1,x:ue/2,y:oe/2};var f=lu(u,0);f=lu(u,Yn*Bt(f));var F=ae==="scroll"&&be?be:[(u.minX+u.maxX)/2,(u.minY+u.maxY)/2];return{k:f,x:ue/2-f*F[0],y:oe/2-f*F[1]}}function Ni(u){var f=Ut?1:pr(Bi,u),F=Ut?1:u/Kr,x=!1,M=.15;if(Ne&&(Ne.t=Ut?1:ct(Ne.t,1,u/Ne.ms),Gi(de(Ne.from,Ne.to,Ee(0,1,Ne.t))),Ne.t>=1&&(Ne=null,xe&&nr()),x=!0),Ut)O=$n(),x=!0;else if(ae==="scroll"){if(Ge&&!K){var W=be||Ot(),H=fu(Ge.at()),Q=de(W[0],H[0],f),Y=de(W[1],H[1],f);be=[Q,Y],Math.hypot(H[0]-Q,H[1]-Y)*O.k*ye<.5&&(be=Ge.release?null:H,Ge.hold||(Ge=null))}var V=xe?O.k:de(O.k,$n().k,M),le=be||Ot();x=cu(V,ue/2-V*le[0],oe/2-V*le[1])}else if(!(pe||he!==null&&!Se)){var $=$n(),fe=de(O.k,$.k,M);x=cu(fe,de(O.x,$.x,M),de(O.y,$.y,M))}if(ae==="focus"){var Me=go(k,Nt[0],Nt[1]),Ae=pe?1:f,Te=de(k.cx,Me[0],Ae),Qe=de(k.cy,Me[1],Ae),lt=de(k.magnification,$e,f);(Math.abs(lt-$e)<.001||Ft>=1)&&(lt=$e);var Cu=ct(Ft,gt,F);(Math.abs(Te-k.cx)>.01||Math.abs(Qe-k.cy)>.01||Cu!==Ft||lt!==k.magnification)&&(x=!0),k.cx=Te,k.cy=Qe,Ft=Cu,k.magnification=lt,k.mix.amount=Ee(0,1,Ft)}else if(!K&&(me[0]!==0||me[1]!==0)){du(me[0]*u,me[1]*u);var Ru=Math.pow(.94,u/16);me[0]*=Ru,me[1]*=Ru,Math.hypot(me[0],me[1])<.01&&(me=[0,0]),x=!0}var ta=!Mi||pt||K?1:0,Su=ct(Zt,ta,F);return Su!==Zt&&(x=!0),Zt=Su,Ut=!1,x}function Gi(u){ye=u,Un=Yt(u,i),k.mix?k.mix.magnification=u:k.magnification=u}function cu(u,f,F){var x=Math.abs(u-O.k)>O.k*1e-4||Math.abs(f-O.x)>.01||Math.abs(F-O.y)>.01;return O={k:u,x:f,y:F},x}function fu(u){var f=nn();return isFinite(f.minX)?[X(u[0],f.minX,f.maxX),X(u[1],f.minY,f.maxY)]:u}function du(u,f){be||(be=Ot());var F=1/(O.k*ye),x=[be[0]-u*F,be[1]-f*F];be=fu(x),be[0]!==x[0]&&(me[0]=0),be[1]!==x[1]&&(me[1]=0)}function at(u,f){var F=Cn(k,u,f);return[(F[0]-O.x)/O.k,(F[1]-O.y)/O.k]}var he=null,rn=[],te=!0,K=null,pe=null,un=!1,bt=!1,qe=null,on=new Set,xe=null,He=null,Xe=null,an=0,mu=!1,qn=0;Pe.onRestored=function(){te=!0};function xt(){return he!==null&&Ve.get(he)||null}function Wt(u){re.alpha()<u&&re.alpha(u)}function ln(){var u=xt(),f=pe||(u?u.sim:null);qe&&qe!==f&&(qe.fx=null,qe.fy=null),f&&f!==qe&&(f.fx=f.x,f.fy=f.y),qe=f,re.isolate(on,!pe),re.focusCentre(Xe),re.alphaTarget(pe?.3:u?.18:0),qn=performance.now()}function we(u){if(u!==he){he=u,on=kr(ge,Ie,u);var f=xt();Xe=f&&isFinite(f.sim.x)&&isFinite(f.sim.y)?[f.sim.x,f.sim.y]:null,ae==="scroll"&&u!==null&&!be&&(be=Ot()),nr(),ln(),Wt(.2),ae==="focus"&&(ie.style.cursor=Kn(xt())),te=!0,typeof I.onHover=="function"&&rn.push(u)}}function Ui(u,f){var F=ue/2,x=oe/2,M=xr(f[0]-u[0],(u[0]+f[0])/2-F,F),W=xr(f[1]-u[1],(u[1]+f[1])/2-x,x);if(!(M===0&&W===0)){var H=at(u[0],u[1]),Q=at(u[0]+M,u[1]+W),Y=(H[0]-Q[0])*Qr,V=(H[1]-Q[1])*Qr;if(!(!isFinite(Y)||!isFinite(V)||Y===0&&V===0)){for(var le=0;le<ge.length;le++)if(ge[le].active){var $=ge[le].sim;$.x+=Y,$.y+=V,$.fx!=null&&($.fx+=Y),$.fy!=null&&($.fy+=V)}Xe&&(Xe=[Xe[0]+Y,Xe[1]+V],re.focusCentre(Xe)),it=!0,te=!0}}}function hu(u){return!(typeof I.canOpen=="function"&&!I.canOpen(u))}function Kn(u){return u&&hu(u.sim.id)?"pointer":""}function pu(u){hu(u.id)&&(u.external?window.open(u.id,"_blank","noopener,noreferrer"):window.location.href=bn(u.id))}function Qn(u){var f=ie.getBoundingClientRect();return[u.clientX-f.left,u.clientY-f.top]}function sn(u){return Ir(ge,u[0],u[1],xt())}function Jn(u){var f=Zo(ge,Ie,u[0],u[1],xt(),Ci);return f?f.sim.id:null}function Oi(){return Jn([k.cx,k.cy])}function Du(u){if(!(K||u.pointerType==="mouse"&&u.button!==0)){bt=!1;var f=Qn(u);He=f,u.pointerType!=="touch"&&(pt=!0);var F=sn(f);if(K={id:u.pointerId,start:f,last:f,lastTime:u.timeStamp,startTime:u.timeStamp,moved:!1,stopsFling:ae==="scroll"&&Math.hypot(me[0],me[1])>d},me=[0,0],ie.setPointerCapture)try{ie.setPointerCapture(u.pointerId)}catch{}ae==="focus"?(Nt=f,Se||(gt=1,$e=qr),F&&mi&&u.pointerType==="mouse"&&(pe=F.sim,ln(),Wt(.3)),(kt||pe)&&we(F?F.sim.id:null)):(Ge=null,kt&&!Ur&&(un=!0),te=!0)}}function vu(u){var f=Qn(u),F=He;if(He=f,!K||u.pointerId!==K.id){if(u.pointerType==="touch")return;if(pt||(te=!0),pt=!0,!$r){ie.style.cursor=Kn(sn(f));return}bt=!1;var x=he;we(Jn(f)),F&&he!==null&&he===x&&Ui(F,f);return}var M=f[0]-K.last[0],W=f[1]-K.last[1],H=Math.max(u.timeStamp-K.lastTime,1);K.last=f,K.lastTime=u.timeStamp,Math.hypot(f[0]-K.start[0],f[1]-K.start[1])>6&&(K.moved=!0),ae==="focus"?Nt=f:K.moved&&(du(M,W),me=[.7*me[0]+.3*M/H,.7*me[1]+.3*W/H]),te=!0}function cn(u){if(!(!K||u.pointerId!==K.id)){var f=Qn(u),F=!K.moved&&!K.stopsFling&&u.timeStamp-K.startTime<500;if(u.timeStamp-K.lastTime>80&&(me=[0,0]),pe&&(pe=null,ln()),K=null,ae==="focus"&&u.pointerType!=="mouse"&&(gt=0,$e=1),u.type==="pointerup"&&F){var x=sn(f);if(ae==="scroll"&&Ur){if(x&&x.sim.id===he)pu(x.sim);else if(he!==null)we(null);else if(x){we(x.sim.id);var M=x.sim;Ge={at:function(){return[M.x,M.y]},hold:!0}}else{we(null);var W=at(f[0],f[1]);isFinite(W[0])&&isFinite(W[1])&&(Ge={at:function(){return W}})}Ge&&(me=[0,0])}else x&&pu(x.sim)}if(ae!=="scroll"&&(u.pointerType==="touch"||!kt)&&we(null),!$r&&u.pointerType!=="touch"){var H=Kn(sn(f));H&&(ie.style.cursor=H)}te=!0}}function _u(u){K||u.pointerType==="touch"||(He=null,pt=!1,te=!0,ae==="scroll"?ie.style.cursor="":(bt=!1,we(null)))}function Fu(u){ae!=="focus"||u.pointerType==="touch"||K&&u.pointerId===K.id||(yt=[u.clientX,u.clientY],gu())}function gu(){if(yt){var u=ie.getBoundingClientRect(),f=u.left,F=u.top,x=u.left+u.width,M=u.top+u.height;if(Se&&Se.box){var W=u.left+u.width/2,H=u.top+u.height/2;f=W-Se.box[0],x=W+Se.box[0],F=H-Se.box[1],M=H+Se.box[1]}var Q=Rn(yt[0],yt[1],f,F,x,M),Y,V;Se?(Y=1-Se.pull*br(Q,Nn),V=0):(Y=Q>0?1-Gn*br(Q,Nn):qr,V=Q>0?0:1),!(Y===$e&&Y===1&&V===gt)&&(Nt=[yt[0]-u.left,yt[1]-u.top],$e=Y,gt=V,te=!0)}}function bu(){K||(pt=!1,gt=0,$e=1,te=!0)}ie.addEventListener("pointerdown",Du),ie.addEventListener("pointermove",vu),ie.addEventListener("pointerup",cn),ie.addEventListener("pointercancel",cn),ie.addEventListener("pointerleave",_u),window.addEventListener("pointermove",Fu,{passive:!0}),document.documentElement.addEventListener("mouseleave",bu);var xu=Br(),Zn={x:k.cx,y:k.cy,radius:ht.labelRadius},Et={nodes:ge,links:Ie,hoveredId:null,options:Pt,palette:Qt,bounds:{width:ue,height:oe,padding:4},labelClip:Zn,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ae==="scroll"&&ot>0};function Wi(){if(he===null||xe||!(O.k>0)){re.focusBounds(null);return}var u=Ao(k,Un);re.focusBounds([(u[0]-O.x)/O.k,(u[1]-O.y)/O.k,(u[2]-O.x)/O.k,(u[3]-O.y)/O.k])}function er(u){var f=ue<=oe?Tt(k,k.cx+u,k.cy):Tt(k,k.cx,k.cy+u);return{radius:Math.hypot(f.x-k.cx,f.y-k.cy),scale:f.scale}}function tr(u){var f=ue<=oe?Cn(k,k.cx+u,k.cy):Cn(k,k.cx,k.cy+u);return Math.hypot(f[0]-k.cx,f[1]-k.cy)}function Hi(u){if(ae!=="scroll"||!(ot>0)||!u)return null;var f=[],F=0;if(on.forEach(function($){var fe=Ve.get($);fe&&$!==u.sim.id&&(f.push(fe.sim),F=Math.max(F,fe.sim.radius))}),f.length===0)return null;var x=Bt(O.k),M=F*x,W=u.sim.radius*x*ye,H=tr(W+.75*ot),Q=tr(W+.75*ot+M*er(H).scale),Y=Xi(),V=ht.hideScale>0?Yt(ye,ht.hideScale):.9,le=vo(f.length,{inner:Q,shown:.95*Math.max(Un,V)*Y,hidden:ht.hideScale>0?Yt(ye,gr(ht.hideScale))*zi():0,spacing:ot/ye+2*M,fits:function($){var fe=er($);return 2*Math.PI*fe.radius/(ot+2*M*fe.scale)},next:function($){var fe=er($);return tr(fe.radius+ot+2*M*fe.scale)}});return le.length===0?null:{hub:u.sim,slots:_o(u.sim,f,le.map(function($){return $.count})),radii:le.map(function($){return $.radius}),world:le.map(function($){return $.radius/O.k})}}function Xi(){return Math.max(Math.min(ue,oe)/2-St(k),1)}function zi(){var u=St(k);return Math.max(Math.hypot(ue/2-u,oe/2-u),1)}function nr(){xe=Hi(xt()),xe?re.focusRing(xe.hub,xe.slots,xe.world):re.focusRing(null,null,[]),it=!0}function Yi(){if(it){it=!1;var u=he!==null?wi:Zr*(k.mix?k.mix.amount:1),f=!!xe&&O.k>0;if(!(u===0&&Vn&&!f)){Gt.clear(),he!==null?Gt.set(he,1):u>0&&Ko(ge,k.cx,k.cy,Li,Gt);for(var F=0,x=0;x<vt.links.length;x++){var M=vt.links[x],W=null;f&&(M.source===xe.hub?W=xe.slots.get(M.target.id):M.target===xe.hub&&(W=xe.slots.get(M.source.id)));var H=W?xe.world[W.ring]:po(dt,u,Gt.get(M.source.id)||0,Gt.get(M.target.id)||0);tn[x]=H,F=Math.max(F,Math.abs(H-_t[x]))}if(F>r*Math.max(dt,1)){var Q=_t;_t=tn,tn=Q,Vn=u===0&&!f,iu.distance(function(Y,V){return _t[V]}),Wt(o)}}}}var ji=Math.max(0,m(I.revealFade,600)),rr=!1,fn=[],dn=null,ur=0,Be=null,Ht=!1,Se=null,yt=null;function Vi(u,f){return typeof u=="string"?u:typeof u=="function"?u(f):u&&typeof u=="object"?u[f]:null}function At(u){return!!u&&isFinite(u.x)&&isFinite(u.y)}function $i(){for(var u=0,f=0,F=0,x=0;x<Re.length;x++)At(Re[x])&&(u+=Re[x].x,f+=Re[x].y,F++);return F>0?[u/F,f/F]:null}function qi(u,f,F,x,M){if(u.vx=0,u.vy=0,!At(u)){if(x){var W=at(ue/2,oe/2);if(isFinite(W[0])&&isFinite(W[1])){var H=Math.random()*2*Math.PI,Q=1/Math.max(O.k,1e-9);u.x=W[0]+Math.cos(H)*Q,u.y=W[1]+Math.sin(H)*Q;return}}var Y=f!=null&&je(f)?ut.get(f):null;if(!At(Y)){Y=null;for(var V=0;V<ve.links.length&&!Y;V++){var le=ve.links[V],$=le.source===u?le.target:le.target===u?le.source:null;$&&je($.id)&&At($)&&(Y=$)}}var fe,Me,Ae,Te;if(Y)Me=Y.x,Ae=Y.y,fe=M&&Math.hypot(Me-M[0],Ae-M[1])>=1?Math.atan2(Ae-M[1],Me-M[0]):Math.random()*2*Math.PI,fe+=(Math.random()-.5)*(Math.PI/1.5),Te=Y.radius+u.radius+4;else{var Qe=nn();Me=M?M[0]:0,Ae=M?M[1]:0,fe=Math.random()*2*Math.PI,Te=isFinite(Qe.minX)?Math.hypot(Qe.maxX-Qe.minX,Qe.maxY-Qe.minY)/2+Math.max(dt,30):Math.random()*10}if(u.x=Me+Math.cos(fe)*Te,u.y=Ae+Math.sin(fe)*Te,F&&Y){var lt=Math.max(.6*dt,3*(Y.radius+u.radius))/1.5;u.vx=Math.cos(fe)*lt,u.vy=Math.sin(fe)*lt}}}function Ki(){var u=re.alpha();re.stop(),ou(),Et.nodes=ge,Et.links=Ie,au(),re.alpha(Math.max(u,.3)),on=kr(ge,Ie,he),nr(),ln(),te=!0}function Qi(){if(fn.length!==0){var u=fn;if(fn=[],ke!==null){for(var f=$i(),F=0,x=0;x<u.length;x++)for(var M=u[x].ids,W=0;W<M.length;W++){var H=M[W],Q=ut.get(H);if(!(!Q||ke.has(H))){var Y=!!u[x].pop;qi(Q,Vi(u[x].from,H),Y,!!u[x].centre,f),ke.add(H);var V=Ve.get(H);V.revealMs=Math.max(0,m(u[x].fade,ji)),V.revealPop=Y,V.reveal=V.revealMs>0?0:1,V.highlight=0,V.reveal<1&&(rr=!0),F++}}F!==0&&Ki()}}}function Ji(u){if(!rr)return!1;for(var f=!1,F=0;F<ge.length;F++){var x=ge[F];x.reveal>=1||(x.reveal=ct(x.reveal,1,u/x.revealMs),x.reveal<1&&(f=!0))}return rr=f,!0}var Ke=null;function Eu(){Ke&&Ke!==qe&&Ke!==pe&&(Ke.fx=null,Ke.fy=null),Ke=null}function Zi(u){Ht=!1;var f=dn!==null&&je(dn)?ut.get(dn):null;if(!f||!At(f)||!He||K||!(ur>0)||f===qe||f===pe){Eu();return}Ke!==f&&Eu(),Ke=f;var F=He[0],x=He[1];Be&&(F=ue/2+Be[0]*Math.tanh((F-ue/2)/Be[0]),x=oe/2+Be[1]*Math.tanh((x-oe/2)/Be[1]));var M=at(F,x),W=M[0]-f.x,H=M[1]-f.y,Q=Math.hypot(W,H);if(isFinite(Q)&&Q>=.5){var Y=Q*pr(.04,u),V=ur*u/1e3/Math.max(O.k,1e-9),le=Math.min(Q,Y,V);f.x+=W/Q*le,f.y+=H/Q*le,Ht=!0}if(Be){var $=Tt(k,f.x*O.k+O.x,f.y*O.k+O.y),fe=X($.x,ue/2-Be[0],ue/2+Be[0]),Me=X($.y,oe/2-Be[1],oe/2+Be[1]);if(fe!==$.x||Me!==$.y){var Ae=at(fe,Me);isFinite(Ae[0])&&isFinite(Ae[1])&&(f.x=Ae[0],f.y=Ae[1],Ht=!0)}}if(f.fx=f.x,f.fy=f.y,!!Ht){it=!0,te=!0;for(var Te=0;Te<Ie.length;Te++)if(Ie[Te].source.sim===f||Ie[Te].target.sim===f){Wt(.05);break}}}function ea(){if(rn.length!==0){var u=rn;rn=[];for(var f=0;f<u.length;f++)try{I.onHover(u[f])}catch(F){console.error("[Graph] Director error:",F)}}}var yu={nodes:function(){return ve.nodes.map(function(u){return{id:u.id,text:u.text,tag:u.tag,external:u.external}})},links:function(){return ve.links.map(function(u){return[u.source.id,u.target.id]})},isRevealed:function(u){return ut.has(u)&&je(u)},reveal:function(u,f,F){fn.push({ids:[].concat(u||[]),from:f,fade:F&&F.fade,pop:!!(F&&F.pop),centre:!!(F&&F.centre)}),te=!0},follow:function(u,f,F){dn=u??null,ur=m(f,120),Be=D(F),te=!0},lensOutside:function(u){u?Se={box:D(u.box),pull:X(m(u.pull,Gn),0,.9)}:Se=null,gu(),te=!0},magnify:function(u,f){var F=u==null?In:X(m(u,In),1,16),x=Math.max(0,m(f,Kr));Ne={from:ye,to:F,t:0,ms:x},te=!0},lensMode:function(){return ae},unfocus:function(){un=!1,bt=!1,we(null),me=[0,0],ae==="scroll"&&(Ge={at:Ot,release:!0}),te=!0},focus:function(u){if(u==null){yu.unfocus();return}!Ve.has(u)||!je(u)||(un=!1,bt=!0,we(u),te=!0)},setStableFit:function(u){su=!!u,te=!0},pinLabel:function(u,f){var F=Ve.get(u);F&&(F.labelPin=f===!1?0:typeof f=="number"?X(f,0,1):1,te=!0)},positions:function(){for(var u={},f=0;f<Re.length;f++)At(Re[f])&&(u[Re[f].id]=[Re[f].x,Re[f].y]);return u},hovered:function(){return he}},or=!1,mn=performance.now();function Au(u){if(!or){var f=X((u||performance.now())-mn,0,50);if(mn=u||performance.now(),ea(),Ni(f)&&(te=!0,it=!0),Qi(),Ji(f)&&(te=!0),Zi(f),pe&&K){var F=at(K.last[0],K.last[1]),x=Math.hypot(F[0]-pe.x,F[1]-pe.y);x>s/Math.max(O.k,1e-9)&&(qn=mn,Wt(.3)),pe.fx=pe.x=F[0],pe.fy=pe.y=F[1],Xe=[F[0],F[1]],re.focusCentre(Xe),te=!0}var M=!1;if(Wi(),he!==null||pe){var W=mn-qn,H=vr(W,Ti,Jr),Q=pe?H:vr(W,Si,Jr);re.settle(H,Q);var Y=l/Math.max(O.k,1e-9);M=H===0&&Q===0&&!re.focusOutOfBounds(Y)&&!re.focusOffRing(Y)}else re.settle(1,1);if(!M&&re.alpha()>=re.alphaMin()&&(re.tick(),te=!0,it=!0),zn&&(zn=!1,ki(),te=!0),te||mu){te=!1,qo(ge,O,k,ht),bt||(ae==="scroll"?un&&we(Oi()):(he!==null||Ht&&kt)&&He&&!K&&we(Jn(He)));var V=f/Ri,le=he!==null?1:0;an=ct(an,le,V),mu=Qo(ge,Ie,V)||an!==le,Et.hoveredId=he,Et.hoverAmount=Ee(0,1,an),Zn.x=k.cx,Zn.y=k.cy,Et.labelOpacity=Ee(0,1,Zt),ei(Et,xu),Pe.render(xu)}Yi(),requestAnimationFrame(Au)}}if(typeof I.attach=="function")try{I.attach(yu)}catch(u){console.error("[Graph] Director error:",u)}return Au(),function(){or=!0,re.stop(),ie.removeEventListener("pointerdown",Du),ie.removeEventListener("pointermove",vu),ie.removeEventListener("pointerup",cn),ie.removeEventListener("pointercancel",cn),ie.removeEventListener("pointerleave",_u),window.removeEventListener("pointermove",Fu),document.documentElement.removeEventListener("mouseleave",bu),Pe.destroy()}}var w=[],j=[],G=0,De=0;function Z(){for(var T=0;T<w.length;T++)w[T]();w=[]}function Fe(){De++;for(var T=0;T<j.length;T++)j[T]();j=[]}var ne=[],nt=[],jt=null,Vt=null,$t=null;function ci(T,J){for(var P=T.composedPath?T.composedPath():[T.target],I=0;I<P.length;I++)if(P[I].matches&&P[I].matches(J))return!0;return!1}function Sn(){Fe();for(var T=0;T<ne.length;T++){ne[T].classList.remove("active");var J=ne[T].closest(".sidebar");J&&(J.style.zIndex="")}}function Mt(){for(var T=0;T<ne.length;T++)if(ne[T].classList.contains("active"))return!0;return!1}function Tn(){Fe();for(var T=De,J=c(),P=0;P<ne.length;P++){var I=ne[P];I.classList.add("active");var ft=I.closest(".sidebar");ft&&(ft.style.zIndex="1");var Le=I.querySelector(".global-graph-container");Le&&(function(Ln){ee(Ln,J,void 0).then(function(Ue){T!==De?Ue():j.push(Ue)}).catch(function(Ue){console.error("[Graph] Global render error:",Ue)})})(Le)}}function Nr(){Mt()?Sn():Tn()}function Gr(){Z();var T=++G,J=c();q(J);for(var P=document.querySelectorAll(".graph-container"),I=0;I<P.length;I++)(function(ft){ee(ft,J,T).then(function(Le){T===G&&w.push(Le)}).catch(function(Le){console.error("[Graph] Local render error:",Le)})})(P[I])}function qt(T){var J=T.detail?T.detail.url:c();if(q(Ze(J)),Gr(),ne=Array.from(document.querySelectorAll(".global-graph-outer")),$t)for(var P=0;P<nt.length;P++)nt[P].removeEventListener("click",$t);nt=Array.from(document.querySelectorAll(".global-graph-icon")),$t=function(){Nr()};for(var P=0;P<nt.length;P++)nt[P].addEventListener("click",$t);jt&&document.removeEventListener("click",jt),jt=function(I){Mt()&&!ci(I,".global-graph-container, .global-graph-icon")&&Sn()},document.addEventListener("click",jt),Vt&&document.removeEventListener("keydown",Vt),Vt=function(I){if(I.key==="Escape"){Mt()&&Sn();return}I.key==="g"&&(I.ctrlKey||I.metaKey)&&!I.shiftKey&&(I.preventDefault(),Nr())},document.addEventListener("keydown",Vt),Mt()&&Tn()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){qt({detail:{url:c()}})}):qt({detail:{url:c()}}),document.addEventListener("prenav",function(){Z(),Fe()}),document.addEventListener("nav",qt),document.addEventListener("render",qt),document.addEventListener("themechange",R),window.quartzGraph={version:1,render:function(T,J,P){return ee(T,J,void 0,P||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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