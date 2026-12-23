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
var graph_inline_default = 'var Xo=Object.defineProperty;var Ho=(e,t,r)=>t in e?Xo(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var Nt=(e,t,r)=>Ho(e,typeof t!="symbol"?t+"":t,r);var Mi=Object.hasOwnProperty;var Xr,Z,Hr,jo,we,Ur,jr,Vr,Fn,Ut,ft,$r,En,bn,gn,Vo,Yr={},Wt=[],$o=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Xt=Array.isArray;function Ce(e,t){for(var r in t)e[r]=t[r];return e}function xn(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function vn(e,t,r,u,i){var o={type:e,props:t,key:r,ref:u,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Hr,__i:-1,__u:0};return i==null&&Z.vnode!=null&&Z.vnode(o),o}function qe(e){return e.children}function Ot(e,t){this.props=e,this.context=t}function Ye(e,t){if(t==null)return e.__?Ye(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?Ye(e):null}function Yo(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,u=[],i=[],o=Ce({},t);o.__v=t.__v+1,Z.vnode&&Z.vnode(o),Zr(e.__P,o,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,u,r??Ye(t),!!(32&t.__u),i),o.__v=t.__v,o.__.__k[o.__i]=o,Jo(u,o,i),t.__e=t.__=null,o.__e!=r&&qr(o)}}function qr(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),qr(e)}function Or(e){(!e.__d&&(e.__d=!0)&&we.push(e)&&!zt.__r++||Ur!=Z.debounceRendering)&&((Ur=Z.debounceRendering)||jr)(zt)}function zt(){try{for(var e,t=1;we.length;)we.length>t&&we.sort(Vr),e=we.shift(),t=we.length,Yo(e)}finally{we.length=zt.__r=0}}function Kr(e,t,r,u,i,o,a,s,n,f,d){var F,c,p,h,_,E,R,x=u&&u.__k||Wt,I=t.length;for(n=qo(r,t,x,n,I),F=0;F<I;F++)(p=r.__k[F])!=null&&(c=p.__i!=-1&&x[p.__i]||Yr,p.__i=F,E=Zr(e,p,c,i,o,a,s,n,f,d),h=p.__e,p.ref&&c.ref!=p.ref&&(c.ref&&yn(c.ref,null,p),d.push(p.ref,p.__c||h,p)),_==null&&h!=null&&(_=h),(R=!!(4&p.__u))||c.__k===p.__k?(n=Jr(p,n,e,R),R&&c.__e&&(c.__e=null)):typeof p.type=="function"&&E!==void 0?n=E:h&&(n=h.nextSibling),p.__u&=-7);return r.__e=_,n}function qo(e,t,r,u,i){var o,a,s,n,f,d=r.length,F=d,c=0;for(e.__k=new Array(i),o=0;o<i;o++)(a=t[o])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=e.__k[o]=vn(null,a,null,null,null):Xt(a)?a=e.__k[o]=vn(qe,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=e.__k[o]=vn(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):e.__k[o]=a,n=o+c,a.__=e,a.__b=e.__b+1,s=null,(f=a.__i=Ko(a,r,n,F))!=-1&&(F--,(s=r[f])&&(s.__u|=2)),s==null||s.__v==null?(f==-1&&(i>d?c--:i<d&&c++),typeof a.type!="function"&&(a.__u|=4)):f!=n&&(f==n-1?c--:f==n+1?c++:(f>n?c--:c++,a.__u|=4))):e.__k[o]=null;if(F)for(o=0;o<d;o++)(s=r[o])!=null&&(2&s.__u)==0&&(s.__e==u&&(u=Ye(s)),tu(s,s));return u}function Jr(e,t,r,u){var i,o;if(typeof e.type=="function"){for(i=e.__k,o=0;i&&o<i.length;o++)i[o]&&(i[o].__=e,t=Jr(i[o],t,r,u));return t}e.__e!=t&&(u&&(t&&e.type&&!t.parentNode&&(t=Ye(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Ko(e,t,r,u){var i,o,a,s=e.key,n=e.type,f=t[r],d=f!=null&&(2&f.__u)==0;if(f===null&&s==null||d&&s==f.key&&n==f.type)return r;if(u>(d?1:0)){for(i=r-1,o=r+1;i>=0||o<t.length;)if((f=t[a=i>=0?i--:o++])!=null&&(2&f.__u)==0&&s==f.key&&n==f.type)return a}return-1}function Wr(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||$o.test(t)?r:r+"px"}function Gt(e,t,r,u,i){var o,a;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof u=="string"&&(e.style.cssText=u=""),u)for(t in u)r&&t in r||Wr(e.style,t,"");if(r)for(t in r)u&&r[t]==u[t]||Wr(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")o=t!=(t=t.replace($r,"$1")),a=t.toLowerCase(),t=a in e||t=="onFocusOut"||t=="onFocusIn"?a.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+o]=r,r?u?r[ft]=u[ft]:(r[ft]=En,e.addEventListener(t,o?gn:bn,o)):e.removeEventListener(t,o?gn:bn,o);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function zr(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[Ut]==null)t[Ut]=En++;else if(t[Ut]<r[ft])return;return r(Z.event?Z.event(t):t)}}}function Zr(e,t,r,u,i,o,a,s,n,f){var d,F,c,p,h,_,E,R,x,I,v,b,L,T,D,A,S=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(n=!!(32&r.__u),o=[s=t.__e=r.__e]),(d=Z.__b)&&d(t);e:if(typeof S=="function"){F=a.length;try{if(x=t.props,I=S.prototype&&S.prototype.render,v=(d=S.contextType)&&u[d.__c],b=d?v?v.props.value:d.__:u,r.__c?R=(c=t.__c=r.__c).__=c.__E:(I?t.__c=c=new S(x,b):(t.__c=c=new Ot(x,b),c.constructor=S,c.render=Qo),v&&v.sub(c),c.state||(c.state={}),c.__n=u,p=c.__d=!0,c.__h=[],c._sb=[]),I&&c.__s==null&&(c.__s=c.state),I&&S.getDerivedStateFromProps!=null&&(c.__s==c.state&&(c.__s=Ce({},c.__s)),Ce(c.__s,S.getDerivedStateFromProps(x,c.__s))),h=c.props,_=c.state,c.__v=t,p)I&&S.getDerivedStateFromProps==null&&c.componentWillMount!=null&&c.componentWillMount(),I&&c.componentDidMount!=null&&c.__h.push(c.componentDidMount);else{if(I&&S.getDerivedStateFromProps==null&&x!==h&&c.componentWillReceiveProps!=null&&c.componentWillReceiveProps(x,b),t.__v==r.__v||!c.__e&&c.shouldComponentUpdate!=null&&c.shouldComponentUpdate(x,c.__s,b)===!1){t.__v!=r.__v&&(c.props=x,c.state=c.__s,c.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(P){P&&(P.__=t)}),Wt.push.apply(c.__h,c._sb),c._sb=[],c.__h.length&&a.push(c);break e}c.componentWillUpdate!=null&&c.componentWillUpdate(x,c.__s,b),I&&c.componentDidUpdate!=null&&c.__h.push(function(){c.componentDidUpdate(h,_,E)})}if(c.context=b,c.props=x,c.__P=e,c.__e=!1,L=Z.__r,T=0,I)c.state=c.__s,c.__d=!1,L&&L(t),d=c.render(c.props,c.state,c.context),Wt.push.apply(c.__h,c._sb),c._sb=[];else do c.__d=!1,L&&L(t),d=c.render(c.props,c.state,c.context),c.state=c.__s;while(c.__d&&++T<25);c.state=c.__s,c.getChildContext!=null&&(u=Ce(Ce({},u),c.getChildContext())),I&&!p&&c.getSnapshotBeforeUpdate!=null&&(E=c.getSnapshotBeforeUpdate(h,_)),D=d!=null&&d.type===qe&&d.key==null?eu(d.props.children):d,s=Kr(e,Xt(D)?D:[D],t,r,u,i,o,a,s,n,f),c.base=t.__e,t.__u&=-161,c.__h.length&&a.push(c),R&&(c.__E=c.__=null)}catch(P){if(a.length=F,t.__v=null,n||o!=null){if(P.then){for(t.__u|=n?160:128;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;o!=null&&(o[o.indexOf(s)]=null),t.__e=s}else if(o!=null)for(A=o.length;A--;)xn(o[A])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),P.then||Qr(t),Z.__e(P,t,r)}}else o==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):s=t.__e=Zo(r.__e,t,r,u,i,o,a,n,f);return(d=Z.diffed)&&d(t),128&t.__u?void 0:s}function Qr(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Qr))}function Jo(e,t,r){for(var u=0;u<r.length;u++)yn(r[u],r[++u],r[++u]);Z.__c&&Z.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(o){o.call(i)})}catch(o){Z.__e(o,i.__v)}})}function eu(e){return typeof e!="object"||e==null||e.__b>0?e:Xt(e)?e.map(eu):e.constructor!==void 0?null:Ce({},e)}function Zo(e,t,r,u,i,o,a,s,n){var f,d,F,c,p,h,_,E=r.props||Yr,R=t.props,x=t.type;if(x=="svg"?i="http://www.w3.org/2000/svg":x=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),o!=null){for(f=0;f<o.length;f++)if((p=o[f])&&"setAttribute"in p==!!x&&(x?p.localName==x:p.nodeType==3)){e=p,o[f]=null;break}}if(e==null){if(x==null)return document.createTextNode(R);e=document.createElementNS(i,x,R.is&&R),s&&(Z.__m&&Z.__m(t,o),s=!1),o=null}if(x==null)E===R||s&&e.data==R||(e.data=R);else{if(o=x=="textarea"&&R.defaultValue!=null?null:o&&Xr.call(e.childNodes),!s&&o!=null)for(E={},f=0;f<e.attributes.length;f++)E[(p=e.attributes[f]).name]=p.value;for(f in E)p=E[f],f=="dangerouslySetInnerHTML"?F=p:f=="children"||f in R||f=="value"&&"defaultValue"in R||f=="checked"&&"defaultChecked"in R||Gt(e,f,null,p,i);for(f in R)p=R[f],f=="children"?c=p:f=="dangerouslySetInnerHTML"?d=p:f=="value"?h=p:f=="checked"?_=p:s&&typeof p!="function"||E[f]===p||Gt(e,f,p,E[f],i);if(d)s||F&&(d.__html==F.__html||d.__html==e.innerHTML)||(e.innerHTML=d.__html),t.__k=[];else if(F&&(e.innerHTML=""),Kr(t.type=="template"?e.content:e,Xt(c)?c:[c],t,r,u,x=="foreignObject"?"http://www.w3.org/1999/xhtml":i,o,a,o?o[0]:r.__k&&Ye(r,0),s,n),o!=null)for(f=o.length;f--;)xn(o[f]);s&&x!="textarea"||(f="value",x=="progress"&&h==null?e.removeAttribute("value"):h!=null&&(h!==e[f]||x=="progress"&&!h||x=="option"&&h!=E[f])&&Gt(e,f,h,E[f],i),f="checked",_!=null&&_!=e[f]&&Gt(e,f,_,E[f],i))}return e}function yn(e,t,r){try{if(typeof e=="function"){var u=typeof e.__u=="function";u&&e.__u(),u&&t==null||(e.__u=e(t))}else e.current=t}catch(i){Z.__e(i,r)}}function tu(e,t,r){var u,i;if(Z.unmount&&Z.unmount(e),(u=e.ref)&&(u.current&&u.current!=e.__e||yn(u,null,t)),(u=e.__c)!=null){if(u.componentWillUnmount)try{u.componentWillUnmount()}catch(o){Z.__e(o,t)}u.base=u.__P=u.__n=null}if(u=e.__k)for(i=0;i<u.length;i++)u[i]&&tu(u[i],t,r||typeof e.type!="function");r||xn(e.__e),e.__c=e.__=e.__e=void 0}function Qo(e,t,r){return this.constructor(e,r)}Xr=Wt.slice,Z={__e:function(e,t,r,u){for(var i,o,a;t=t.__;)if((i=t.__c)&&!i.__)try{if((o=i.constructor)&&o.getDerivedStateFromError!=null&&(i.setState(o.getDerivedStateFromError(e)),a=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,u||{}),a=i.__d),a)return i.__E=i}catch(s){e=s}throw e}},Hr=0,jo=function(e){return e!=null&&e.constructor===void 0},Ot.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Ce({},this.state),typeof e=="function"&&(e=e(Ce({},r),this.props)),e&&Ce(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),Or(this))},Ot.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Or(this))},Ot.prototype.render=qe,we=[],jr=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Vr=function(e,t){return e.__v.__b-t.__v.__b},zt.__r=0,Fn=Math.random().toString(8),Ut="__d"+Fn,ft="__a"+Fn,$r=/(PointerCapture)$|Capture$/i,En=0,bn=zr(!1),gn=zr(!0),Vo=0;function Me(e){let t=ri(ni(e,"index"),!0);return t.length===0?"/":t}function nu(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function An(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function dt(e,t){let r=t??An(),u=e.startsWith("/")?e:"/"+e;return r+u}function ti(e,t){return e===t||e.endsWith("/"+t)}function ni(e,t){return ti(e,t)&&(e=e.slice(0,-t.length)),e}function ri(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function ru(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function uu(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let u=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(u){let i=u[1]??"";return i.length===3&&(i=i.replace(/./g,"$&$&")),[parseInt(i.slice(0,2),16)/255,parseInt(i.slice(2,4),16)/255,parseInt(i.slice(4,6),16)/255]}return t}function Ht(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function Ue(e,t,r,u,i){e[t]=r[0]+(u[0]-r[0])*i,e[t+1]=r[1]+(u[1]-r[1])*i,e[t+2]=r[2]+(u[2]-r[2])*i}function H(e,t,r){return Math.min(r,Math.max(t,e))}function re(e,t,r){return e+(t-e)*r}function Fe(e,t,r){let u=H((r-e)/(t-e),0,1);return u*u*(3-2*u)}function ui(e,t){let r=Math.min(e,t);return{x:(e-r)/2,y:(t-r)/2,width:r,height:r}}function oi(e,t,r,u){if(e<=0)return null;let i=Math.ceil(Math.sqrt(e)),o=Math.ceil(e/i),a=Math.floor(r/Math.max(i,o)),s=Math.max(2*u+1,Math.min(Math.round(t)+2*u,a));return{columns:i,rows:o,cell:s}}function iu(e,t){return Math.round(H(2*e*Math.max(t,1),32,256))}function ii(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}var jt=2;function au(e,t,r){let u=oi(e.length,t,r,jt);if(!u)return null;let i=document.createElement("canvas");i.width=u.columns*u.cell,i.height=u.rows*u.cell;let o=i.getContext("2d");if(!o)return null;o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high";let a=u.cell-2*jt,s=e.map((n,f)=>{if(!n)return null;let d=f%u.columns*u.cell+jt,F=Math.floor(f/u.columns)*u.cell+jt,c=ii(n);try{if(c){let p=ui(c[0],c[1]);o.drawImage(n,p.x,p.y,p.width,p.height,d,F,a,a)}else o.drawImage(n,d,F,a,a)}catch{return null}return{u0:d/i.width,v0:F/i.height,u1:(d+a)/i.width,v1:(F+a)/i.height}});return{canvas:i,rects:s}}var ou=new Map;function lu(e){let t=ou.get(e);return t||(t=new Promise(r=>{let u=new Image;u.crossOrigin="anonymous",u.decoding="async",u.onload=()=>r(u),u.onerror=()=>{console.warn("[Graph] Could not load the image for a node:",e),r(null)},u.src=e}),ou.set(e,t)),t}function ai(e,t,r){let u=e.map((d,F)=>F).sort((d,F)=>(t[F]??0)-(t[d]??0)),i=new Array(e.length).fill(0),o=new Array(e.length).fill(0),a=0,s=0,n=0,f=0;for(let d of u){let F=e[d]??0,c=t[d]??0;a>0&&a+F>r&&(s+=n,a=0,n=0),i[d]=a,o[d]=s,a+=F,n=Math.max(n,c),f=Math.max(f,a)}return{x:i,y:o,width:f,height:s+n}}var Vt=4;function su(e,t,r,u,i,o=2){let a=document.createElement("canvas"),s=a.getContext("2d");if(!s)throw new Error("2D canvas unavailable for graph labels");let n=Math.min(4,Math.max(1,o)*Math.max(u,1));for(;;){let f=t*n;s.font=`${f}px ${r}`;let d=s.measureText("Mg"),F=d.fontBoundingBoxAscent||f*.8,c=d.fontBoundingBoxDescent||f*.25,p=Math.ceil(F+c),h=e.map(R=>Math.ceil(s.measureText(R).width)),_=ai(h.map(R=>R+2*Vt),h.map(()=>p+2*Vt),i);if((_.width>i||_.height>i)&&n>.25){n*=.75;continue}a.width=H(_.width,1,i),a.height=H(_.height,1,i),s.font=`${f}px ${r}`,s.fillStyle="#fff",s.textBaseline="alphabetic";let E=e.map((R,x)=>{let I=(_.x[x]??0)+Vt,v=(_.y[x]??0)+Vt,b=h[x]??0;return s.fillText(R,I,v+F),{u0:I/a.width,v0:v/a.height,u1:(I+b)/a.width,v1:(v+p)/a.height,w:b/n,h:p/n}});return{canvas:a,rects:E}}}var $t={arrows:!1,textFadeThreshold:0,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:44,hoverLinkSlack:14,hoverShift:1,hoverFade:250},cu={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function Cn(e){return(Math.pow(.01,1-H(e,0,1))-.01)/(1-.01)}function fu(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function du(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function mu(e,t){return H(Math.log2(e)+1-t,0,1)}function Du(e){let{data:t,externalLinks:r,slug:u,depth:i,removeTags:o,nodeSize:a}=e,s=e.hideTags===!0,n=e.showTags&&!s,f=D=>s&&D!==u&&D.startsWith("tags/"),d=[],F=new Set,c=new Set,p=new Set([...t.keys()].filter(D=>!f(D)));function h(D,A){let S=D+`\n`+A;D===A||F.has(S)||(F.add(S),d.push({source:D,target:A}))}t.forEach((D,A)=>{if(p.has(A)){for(let S of D.links??[]){let P=Me(S);p.has(P)&&h(A,P)}if(n)for(let S of D.tags??[]){if(o.includes(S))continue;let P=Me("tags/"+S);c.add(P),h(A,P)}}});let _=new Map;for(let D in r){let A=Me(D);if(p.has(A))for(let S of r[D]??[])!S||typeof S.url!="string"||(_.has(S.url)||_.set(S.url,S.text||S.url),h(A,S.url))}let E=new Map;for(let D of d)E.set(D.source,(E.get(D.source)??0)+1),E.set(D.target,(E.get(D.target)??0)+1);let R=new Set;if(i>=0){let D=[u],A=new Set([u]);for(let S=0;S<=i&&D.length>0;S++){let P=[];for(let U of D){R.add(U);for(let B of d)B.source===U&&!A.has(B.target)&&(A.add(B.target),P.push(B.target)),B.target===U&&!A.has(B.source)&&(A.add(B.source),P.push(B.source))}D=P}}else p.forEach(D=>R.add(D)),c.forEach(D=>R.add(D)),_.forEach((D,A)=>R.add(A));let x=e.linkImages??{},I=e.imageSize??1,v=D=>{let A=Object.prototype.hasOwnProperty.call(x,D)?x[D]:void 0;return typeof A=="string"&&A!==""?A:void 0},b=[],L=new Map;R.forEach(D=>{let A=_.has(D),S=!A&&D.startsWith("tags/"),P=A?_.get(D)??D:S?"#"+D.substring(5):t.get(D)?.title||D,U=v(D),B=du(E.get(D)??0,a),C={id:D,text:P,external:A,tag:S,radius:U?B*I:B};U&&(C.image=U),b.push(C),L.set(D,C)});let T=[];for(let D of d){let A=L.get(D.source),S=L.get(D.target);A&&S&&T.push({source:A,target:S})}return{nodes:b,links:T,linkKeys:F}}function _u(e,t,r,u){return e*(1-t*Math.max(r,u))}function li(e,t){if(t.size===0)return[e];let r=[],u=[];for(let i of e)(t.has(i.id)?r:u).push(i);return[r,u].filter(i=>i.length>0)}function pu(e,t,r){let u=e.map(o=>t.size===0||t.has(o.source.id)===t.has(o.target.id)),i=new Map;return e.forEach((o,a)=>{u[a]&&(i.set(o.source.id,(i.get(o.source.id)??0)+1),i.set(o.target.id,(i.get(o.target.id)??0)+1))}),e.map((o,a)=>u[a]?r/Math.min(i.get(o.source.id)??1,i.get(o.target.id)??1):0)}function hu(e){let t=[],r=null,u=Math.random,i=[];function o(){i=(r??[t]).map(s=>{let n=e();return n.initialize?.(s,u),n})}let a=(s=>{for(let n of i)n(s)});return a.initialize=(s,n)=>{t=s,n&&(u=n),o()},a.setGroups=s=>{r=s,o()},a}function si(e){let t=[],r=new Set,u=null,i=(o=>{let a=e*o;for(let s of t){let n=u!==null&&r.has(s.id)?u:null;s.vx=(s.vx??0)+((n?n[0]:0)-(s.x??0))*a,s.vy=(s.vy??0)+((n?n[1]:0)-(s.y??0))*a}});return i.initialize=o=>{t=o},i.setFocus=(o,a)=>{r=o,u=o.size>0&&a&&Number.isFinite(a[0])&&Number.isFinite(a[1])?a:null},i}function Tn(e,t,r){return e>t?r>0?1-Fe(t,t+r,e):0:1}function ci(){let e=[],t=new Set,r=1,u=1,i=(o=>{if(!(r===1&&u===1))for(let a of e){let s=t.has(a.id)?r:u;a.vx=(a.vx??0)*s,a.vy=(a.vy??0)*s}});return i.initialize=o=>{e=o},i.setFactors=(o,a,s)=>{t=o,r=H(a,0,1),u=H(s,0,1)},i}function fi(e=.25){let t=[],r=new Set,u=null,i=[0,0],o=s=>{if(i[0]=0,i[1]=0,!u||s.fx!=null||!r.has(s.id))return i;let n=s.x??0,f=s.y??0;return i[0]=H(n,u[0],u[2])-n,i[1]=H(f,u[1],u[3])-f,i},a=(s=>{if(u)for(let n of t){let[f,d]=o(n);f!==0&&(n.vx=(n.vx??0)+f*e),d!==0&&(n.vy=(n.vy??0)+d*e)}});return a.initialize=s=>{t=s},a.setBounds=(s,n)=>{r=s,u=s.size>0&&n&&n.every(Number.isFinite)&&n[0]<=n[2]&&n[1]<=n[3]?n:null},a.outside=(s=0)=>{if(!u)return!1;for(let n of t){let[f,d]=o(n);if(Math.abs(f)>s||Math.abs(d)>s)return!0}return!1},a}function Fu(e,t,r,u){if(!(t>0)||!(e>=1)||!Number.isFinite(r+u))return[];let i=Math.max(r,0),o=Math.max(u,i);if(!(o>0))return[];let a=e*t/(2*Math.PI);if(a<=o||e<4)return[H(a,i,o)];let s=2*Math.PI/(e+e%2),n=o,f=2*o*Math.sin(Math.PI/e);for(let d=0;d<32;d++){let F=i+(o-i)*d/32,c=2*F*Math.sin(s),p=Math.hypot(o-F*Math.cos(s),F*Math.sin(s)),h=Math.min(c,p);h>f&&(f=h,n=F)}return n<o?[o,n]:[o]}function vu(e,t,r){let u=new Map,i=t.length;if(i===0)return u;let o=e.x??0,a=e.y??0,s=t.map(c=>({id:c.id,theta:Math.atan2((c.y??0)-a,(c.x??0)-o)})).sort((c,p)=>c.theta-p.theta),n=2*Math.PI/(r>1?i+i%2:i),f=0,d=0;s.forEach((c,p)=>{f+=Math.cos(c.theta-p*n),d+=Math.sin(c.theta-p*n)});let F=Math.hypot(f,d)>1e-9?Math.atan2(d,f):0;return s.forEach((c,p)=>{u.set(c.id,{angle:F+p*n,ring:r>1?p%2:0})}),u}function di(e=.1){let t=[],r=null,u=null,i=[],o=[0,0],a=n=>{o[0]=0,o[1]=0;let f=r&&u&&n.fx==null?u.get(n.id):void 0;if(!f||!r)return o;let d=i[f.ring]??i[0]??0;return o[0]=(r.x??0)+Math.cos(f.angle)*d-(n.x??0),o[1]=(r.y??0)+Math.sin(f.angle)*d-(n.y??0),o},s=(n=>{if(!(!r||!u))for(let f of t){let[d,F]=a(f);d!==0&&(f.vx=(f.vx??0)+d*e),F!==0&&(f.vy=(f.vy??0)+F*e)}});return s.initialize=n=>{t=n},s.setRing=(n,f,d)=>{let F=n&&f&&f.size>0&&d.length>0&&d.every(c=>Number.isFinite(c)&&c>=0);r=F?n:null,u=F?f:null,i=F?d:[]},s.outside=(n=0)=>{if(!r||!u)return!1;for(let f of t){let[d,F]=a(f);if(Math.hypot(d,F)>n)return!0}return!1},s}function bu(e,t,r){let u=pu(t.links,new Set,r.linkStrength),i=e.forceLink(t.links).distance(r.linkDistance).strength((_,E)=>u[E]),o=hu(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),a=si(r.centreStrength),s=new Set,n=hu(()=>e.forceCollide(_=>Math.max(60,_.radius)).strength(.5)),f=ci(),d=di(),F=fi(),c=null,p=new Set,h=e.forceSimulation(t.nodes).force("charge",o).force("centre",a).force("link",i).force("collide",n).force("settle",f).force("ring",d).force("bounds",F);return h.isolate=(_,E=!0)=>{s=_,a.setFocus(s,null),f.setFactors(s,1,1),F.setBounds(s,c);let R=E?_:new Set;if(R.size===p.size&&[...R].every(I=>p.has(I)))return;p=R;let x=li(t.nodes,p);o.setGroups(x),n.setGroups(x),u=pu(t.links,p,r.linkStrength),i.strength((I,v)=>u[v])},h.focusCentre=_=>{a.setFocus(s,_)},h.settle=(_,E)=>{f.setFactors(s,_,E)},h.focusBounds=_=>{c=_,F.setBounds(s,c)},h.focusOutOfBounds=(_=0)=>F.outside(_),h.focusRing=(_,E,R)=>{d.setRing(_,E,R)},h.focusOffRing=(_=0)=>d.outside(_),h}function Ln(e){return Math.min(e.margin,e.width/2,e.height/2)}function gu(e,t,r){let u=Ln(e);return[H(t,u,e.width-u),H(r,u,e.height-u)]}function Eu(e,t,r){let u=Ln(e),i=1/0;return t>1e-9?i=Math.min(i,(e.width-u-e.cx)/t):t<-1e-9&&(i=Math.min(i,(e.cx-u)/-t)),r>1e-9?i=Math.min(i,(e.height-u-e.cy)/r):r<-1e-9&&(i=Math.min(i,(e.cy-u)/-r)),Math.max(i,1e-6)}function xu(e,t){return Math.max(e==="focus"?.05:1,t)}function yu(e){return xu(e.mode,e.magnification)}var Sn={m:1,a:0};function Au(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(Sn.m=xu(e.mode,t.magnification),Sn.a=Math.min(1,t.amount),Sn)}function mt(e,t){return e*t/((e-1)*t+1)}function Rn(e,t,r){if(e<1)return Math.pow(e,t-1);let u=(e-1)*t+1;return Math.sqrt(e/(u*u)*(r/t))}function pt(e,t,r,u={x:0,y:0,scale:1}){let i=yu(e),o=Au(e),a=t-e.cx,s=r-e.cy,n=Math.hypot(a,s);if(n<1e-9){let h=_=>_<1?1/_:_;return u.x=e.cx,u.y=e.cy,u.scale=o?re(h(i),h(o.m),o.a):h(i),u}let f=a/n,d=s/n,F=Eu(e,f,d),c=n/F,p;if(e.mode==="focus"){if(c=Math.min(c,1),p=mt(i,c),u.scale=Rn(i,c,p),o){let h=mt(o.m,c);p=re(p,h,o.a),u.scale=re(u.scale,Rn(o.m,c,h),o.a)}}else p=mt(i,c),u.scale=Rn(i,c,p);return u.x=e.cx+f*p*F,u.y=e.cy+d*p*F,u}function Yt(e,t,r){let u=yu(e),i=t-e.cx,o=r-e.cy,a=Math.hypot(i,o);if(a<1e-9)return[e.cx,e.cy];let s=i/a,n=o/a,f=Eu(e,s,n),d,F=Au(e);if(F){let c=Math.min(a/f,1),p=0,h=1;for(let _=0;_<40;_++){let E=(p+h)/2;re(mt(u,E),mt(F.m,E),F.a)<c?p=E:h=E}d=(p+h)/2}else if(e.mode==="focus"){let c=Math.min(a/f,1);d=c/(u-(u-1)*c)}else{let c=u>1?u/(u-1)*.999999999:1/0,p=Math.min(a/f,c);d=p/(u-(u-1)*p)}return[e.cx+s*d*f,e.cy+n*d*f]}function Bn(e,t){return!(e>1+1e-9)||!(t>0)?1:H((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function Cu(e,t){let r=Ln(e),u=H(t,0,1);return[e.cx-u*Math.max(e.cx-r,0),e.cy-u*Math.max(e.cy-r,0),e.cx+u*Math.max(e.width-r-e.cx,0),e.cy+u*Math.max(e.height-r-e.cy,0)]}function Tu(e,t){return t>0?Fe(2/3*t,t,e):1}function qt(e,t,r,u,i,o){let a=Math.max(r-e,0,e-i),s=Math.max(u-t,0,t-o);return Math.hypot(a,s)}function Su(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var mi=.7;function Ru(e,t){return t>0?1-Fe(mi*t,t,e):1}function Lu(e){return Math.min(16,.25*e)}var Ke=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var Bu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${Ke}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,wu=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Mu=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function ku(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Iu}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  ivec2 px = ivec2(gl_FragCoord.xy);\n  vec4 acc = texelFetch(u_field, px, 0);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  uint first = texelFetch(u_first, px, 0).r;\n  uint second = texelFetch(u_second, px, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 pixels = vec2(textureSize(u_first, 0));\n    vec2 p = u_size * vec2(gl_FragCoord.x, pixels.y - gl_FragCoord.y) / pixels;\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall.\n      float wall = (dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n  // A wall is a thin, darker film between two cells.\n  col *= 1.0 - 0.25 * film * fill;\n  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texelFetch(u_opacity, px, 0).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var Te=2048,Iu=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${Te}, i / ${Te}), 0);\n}`,Pu=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${Ke}\n${Iu}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Nu=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,Gu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${Ke}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,Uu=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Ou=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${Ke}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Wu=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,zu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in vec4 a_image;   // image atlas rect u0, v0, u1, v1; all 0 without one\n${Ke}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out vec4 v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Xu=`#version 300 es\nprecision highp float;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in vec4 v_image;\nuniform float u_aa;\nuniform sampler2D u_images;  // image atlas, premultiplied\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad.\n  vec2 uv = mix(v_image.xy, v_image.zw, clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0));\n  vec4 img = texture(u_images, uv);\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image.z > v_image.x) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Hu=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${Ke}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,ju=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  float a = texture(u_atlas, v_uv).a * v_alpha;\n  if (u_clip.z > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var ke=class{constructor(t,r=64){Nt(this,"stride",t);Nt(this,"data");Nt(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Mn=13,kn=4,In=8,Pn=9,Nn=17,Gn=9,Un=0,Ku=1,ve=.001,pi=.8,hi=5,Di=10,_i=.15,On=24,Fi=0,Vu=1,$u=2,vi=3;function wn(){return{glow:0,field:new ke(Mn),cells:new ke(kn),lines:new ke(In),arrows:new ke(Pn),nodes:new ke(Nn)}}function Wn(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[wn(),wn(),wn()],labels:new ke(Gn)}}function Ze(e){return Math.sqrt(Math.min(e,2))}var bi={hideScale:0,labelRadius:0};function Ju(e,t,r,u=bi){let i=Ze(t.k);for(let o of e){let a=o.screen;pt(r,(o.sim.x??0)*t.k+t.x,(o.sim.y??0)*t.k+t.y,a),a.visibility=Tu(a.scale,u.hideScale),a.scale*=i,a.labelRange=Ru(Math.hypot(a.x-r.cx,a.y-r.cy),u.labelRadius)}}function zn(e){return e<=1?e:Math.sqrt(e)}function Zu(e,t,r,u,i=new Map){if(i.clear(),!(u>0))return i;for(let o of e){if(o.screen.visibility<=ve)continue;let a=Math.hypot(o.screen.x-t,o.screen.y-r)-Ie(o);a>=u||i.set(o.sim.id,1-Fe(0,u,a))}return i}function Qu(e,t,r){let u=new Set;for(let i of t)i.active=r!==null&&(i.source.sim.id===r||i.target.sim.id===r),i.active&&(u.add(i.source.sim.id),u.add(i.target.sim.id));r!==null&&u.add(r);for(let i of e)i.active=u.has(i.sim.id);return u}function eo(e,t,r){let u=!1,i=o=>{let a=o.active?1:0,s=ht(o.highlight??0,a,r);o.highlight=s,s!==a&&(u=!0)};for(let o of e)i(o);for(let o of t)i(o);return u}function ht(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function Je(e){return e.highlight===void 0?e.active?1:0:Fe(0,1,e.highlight)}function gi(e,t){let r=1-H(t,0,1);return e?[0,r,1]:[r<1-ve?1:0,r,0]}function Ie(e){return e.sim.radius*e.screen.scale}function Xn(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Ie(e)+4}function to(e,t,r,u=()=>!0){let i=null,o=1/0;for(let a of e){if(!u(a)||!Xn(a,t,r))continue;let s=Math.hypot(t-a.screen.x,r-a.screen.y);s<o&&(i=a,o=s)}return i}function Hn(e,t,r,u=null){return u&&Xn(u,t,r)?u:to(e,t,r)}function Ei(e,t,r,u,i,o){let a=i-r,s=o-u,n=a*a+s*s,f=n>0?H(((e-r)*a+(t-u)*s)/n,0,1):0;return Math.hypot(e-(r+f*a),t-(u+f*s))}function xi(e,t,r){let u=1/0;for(let i of e){if(!i.active)continue;let o=i.source.screen,a=i.target.screen;o.visibility<.5&&a.visibility<.5||(u=Math.min(u,Ei(t,r,o.x,o.y,a.x,a.y)))}return u}function no(e,t,r,u,i,o){return!i||!(o>0)||Xn(i,r,u)||!(xi(t,r,u)<=o)?Hn(e,r,u,i):to(e,r,u,a=>a.active&&a!==i)??i}function ro(e,t=Wn()){let{nodes:r,links:u,hoveredId:i,options:o,palette:a}=e,s=H(e.hoverAmount??(i!==null?1:0),0,1),n=v=>t.layers[v.active?$u:Vu],f=(v,b)=>{let L=gi(v.active,Je(v));for(let T=0;T<vi;T++){let D=L[T];D>ve&&b(t.layers[T],D)}};t.labelColor=a.dark;let d=e.labelClip;t.labelClip=d&&d.radius>0?[d.x,d.y,d.radius]:[0,0,0];for(let v of t.layers)v.field.reset(),v.cells.reset(),v.lines.reset(),v.arrows.reset(),v.nodes.reset();t.labels.reset();let F=pi*s,c=v=>o.focusOnHover?F*(1-Je(v)):0,p=Ht(a.lightgray,a.light,F),h=Ht(a.gray,a.light,F),_=(v,b,L)=>Ue(v,b,p,a.gray,Je(L)),E=(v,b,L)=>Ue(v,b,h,a.gray,Je(L)),R=()=>{if(t.lineHalfWidth=o.linkThickness/2,o.linkThickness>0)for(let v of u){if(!v.drawLine)continue;let b=Math.min(v.source.screen.visibility,v.target.screen.visibility);if(b<=ve)continue;let L=n(v).lines,T=L.alloc(),D=L.data;D[T]=v.source.screen.x,D[T+1]=v.source.screen.y,D[T+2]=v.target.screen.x,D[T+3]=v.target.screen.y,_(D,T+4,v),D[T+7]=b}};if(o.organic){let v=o.organicStyle==="cells"?"cells":"goo";t.membrane={style:v,blend:hi*o.organicBlend,edgeWidth:Math.max(o.linkThickness,.5)/2},t.layers[Fi].glow=0,t.layers[Vu].glow=o.organicGlow,t.layers[$u].glow=0}else t.membrane=null;if(t.membrane){let v=t.membrane.style==="cells",b=v?Math.max(0,o.cellSize??Di):0,L=Ht(a.lightgray,a.gray,.3);t.lineHalfWidth=0;for(let T of r){let D=T.screen.visibility;if(D<=ve)continue;let A=c(T),S=Ie(T)+b;f(T,(P,U)=>{let B=P.field.alloc(),C=P.field.data;if(C[B]=0,C[B+1]=T.screen.x,C[B+2]=T.screen.y,C[B+3]=T.screen.x,C[B+4]=T.screen.y,C[B+5]=S,C[B+6]=S,C[B+10]=D,C[B+11]=D,C[B+12]=U,!v){Ue(C,B+7,T.stroke,a.light,A);return}Ue(C,B+7,p,L,Je(T));for(let O=0;O<3;O++){let j=T.stroke[O]+(a.light[O]-T.stroke[O])*A;C[B+7+O]=C[B+7+O]+(j-C[B+7+O])*_i}let V=P.cells.alloc(),w=P.cells.data;w[V]=T.screen.x,w[V+1]=T.screen.y,w[V+2]=S*D,w[V+3]=0})}for(let T of u){if(!T.drawLine)continue;let D=T.source,A=T.target;D.screen.visibility<=ve&&A.screen.visibility<=ve||f(T,({field:S},P)=>{let U=S.alloc(),B=S.data;B[U]=1,B[U+1]=D.screen.x,B[U+2]=D.screen.y,B[U+3]=A.screen.x,B[U+4]=A.screen.y,B[U+5]=Ie(D)*.55,B[U+6]=Ie(A)*.55,_(B,U+7,T),B[U+10]=D.screen.visibility,B[U+11]=A.screen.visibility,B[U+12]=P})}}else R();if(o.arrows){let v=2*Math.sqrt(o.linkThickness);for(let b of u){let L=b.source.screen,T=b.target.screen,D=Math.min(L.visibility,T.visibility);if(D<=ve)continue;let A=T.x-L.x,S=T.y-L.y,P=Math.hypot(A,S),U=Ie(b.target)+1;if(!(P>U+4*v))continue;let B=A/P,C=S/P,V=n(b).arrows,w=V.alloc(),O=V.data;O[w]=T.x-B*U,O[w+1]=T.y-C*U,O[w+2]=B,O[w+3]=C,O[w+4]=v,E(O,w+5,b),O[w+8]=D}}let x=i===null?void 0:r.find(v=>v.sim.id===i);for(let v of r)v!==x&&Yu(n(v).nodes,v,c(v),a.light);x&&Yu(n(x).nodes,x,c(x),a.light);let I=H(e.labelOpacity??1,0,1);if(I<=ve)return t;for(let v of r)v!==x&&qu(t,v,o,s,I,e.bounds);return x&&qu(t,x,o,s,I,e.bounds),t}function Yu(e,t,r,u){let i=t.screen.visibility;if(i<=ve)return;let o=Ie(t),a=e.alloc(),s=e.data;s[a]=t.screen.x,s[a+1]=t.screen.y,s[a+2]=o,s[a+3]=t.shape,Ue(s,a+4,t.fill,u,r),Ue(s,a+7,t.stroke,u,r),s[a+10]=o*t.strokeFactor,s[a+11]=i,s[a+12]=r;let n=t.image;s[a+13]=n?n.u0:0,s[a+14]=n?n.v0:0,s[a+15]=n?n.u1:0,s[a+16]=n?n.v1:0}function qu(e,t,r,u,i,o){if(t.image)return;let a=Je(t),s=zn(t.screen.scale),n=a<1&&u<1?mu(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-u):0,f=t.screen.labelRange*i*re(n,1,a);if(f<=ve)return;let d=a>0?re(s,Math.max(s,1),a):s;yi(e,t,d,f,o)}function yi(e,t,r,u,i){let o=t.label;if(!o||o.w<=0)return;let a=o.w*r,s=o.h*r,n=Ie(t),f=t.screen.x-a/2,d=t.screen.y+n+5*r;if(i){let E=i.padding;f=H(f,E,Math.max(E,i.width-E-a)),d+s>i.height-E&&(d=t.screen.y-n-5*r-s),d=Math.max(d,E)}let[F,c,p]=e.labelClip;if(p>0&&qt(F,c,f,d,f+a,d+s)>=p)return;let h=e.labels.alloc(),_=e.labels.data;_[h]=f,_[h+1]=d,_[h+2]=a,_[h+3]=s,_[h+4]=o.u0,_[h+5]=o.v0,_[h+6]=o.u1,_[h+7]=o.v1,_[h+8]=u}var Ci=new Uint32Array(4),Ti=new Float32Array([1]),uo=5,oo=["u_size"];function io(e,t,r){let u=e.createProgram();if(!u)throw new Error("could not create a WebGL program");for(let[i,o]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let a=e.createShader(i);if(!a)throw new Error("could not create a WebGL shader");if(e.shaderSource(a,o),e.compileShader(a),!e.getShaderParameter(a,e.COMPILE_STATUS)&&!e.isContextLost())throw new Error("shader failed to compile: "+e.getShaderInfoLog(a));e.attachShader(u,a),e.deleteShader(a)}if(e.linkProgram(u),!e.getProgramParameter(u,e.LINK_STATUS)&&!e.isContextLost())throw new Error("shader failed to link: "+e.getProgramInfoLog(u));return u}function ao(e,t,r){let u={};for(let i of r)u[i]=e.getUniformLocation(t,i);return u}function lo(e,t,r,u){let i=[];function o(v){let b=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,b),e.bufferData(e.ARRAY_BUFFER,new Float32Array(v),e.STATIC_DRAW),i.push(b),b}let a=o([-1,-1,1,-1,-1,1,1,1]),s=o([0,0,1,0,0,1,1,1]),n=o([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]);function f(v,b,L,T,D,A){let S=io(e,v,b),P=e.createVertexArray();e.bindVertexArray(P),e.bindBuffer(e.ARRAY_BUFFER,L),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0);let U=e.createBuffer();i.push(U),e.bindBuffer(e.ARRAY_BUFFER,U);for(let[B,C,V]of D)e.enableVertexAttribArray(B),e.vertexAttribPointer(B,C,e.FLOAT,!1,T*4,V*4),e.vertexAttribDivisor(B,1);return e.bindVertexArray(null),{program:S,vao:P,instances:U,u:ao(e,S,[...oo,...A])}}let d=f(Gu,Uu,a,In,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),F=f(Ou,Wu,n,Pn,[[1,4,0],[2,1,4],[3,4,5]],[]),c=f(zu,Xu,a,Nn,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,4,13]],["u_aa","u_images"]),p=f(Hu,ju,s,Gn,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),h=e.createTexture();e.bindTexture(e.TEXTURE_2D,h),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let _=e.createTexture();e.bindTexture(e.TEXTURE_2D,_),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST);function E(v){let b=e.createTexture();return e.bindTexture(e.TEXTURE_2D,b),e.texStorage2D(e.TEXTURE_2D,1,v,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),b}function R(v,b,L){let T=io(e,v,b);return{program:T,vao:e.createVertexArray(),u:ao(e,T,L)}}function x(){let v=[E(e.R32UI),E(e.R32UI)],b=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,b),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let L=!0,T=v.map(A=>{let S=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,S),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,A,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,b),L&&(L=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),S});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!L){for(let A of T)e.deleteFramebuffer(A);for(let A of v)e.deleteTexture(A);return e.deleteRenderbuffer(b),null}let D=R(Pu,Nu,[...oo,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return e.bindVertexArray(D.vao),e.bindBuffer(e.ARRAY_BUFFER,a),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),{pass:D,ids:v,fbos:T,depth:b,data:[]}}let I=null;if(u&&e.getExtension("EXT_color_buffer_float")){let v=E(e.RGBA16F),b=E(e.R16F),L=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,L),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,v,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,b,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let T=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),T){let D=f(Bu,wu,a,Mn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),A=u==="cells"?x():null,S=["u_field","u_opacity","u_blend","u_dpr","u_glow"];A&&S.push("u_cells","u_first","u_second","u_size","u_wall","u_reach");let P=R(Mu,ku(!!A),S);I={field:D,fbo:L,texture:v,opacity:b,composite:P,cells:A}}else e.deleteFramebuffer(L),e.deleteTexture(v),e.deleteTexture(b)}return{buffers:i,membrane:I,line:d,arrow:F,node:c,label:p,atlas:h,images:_}}function Si(e,t){for(let o of t.buffers)e.deleteBuffer(o);let r=t.membrane,u=[t.line,t.arrow,t.node,t.label];r&&u.push(r.field,r.composite,...r.cells?[r.cells.pass]:[]);for(let o of u)e.deleteProgram(o.program),e.deleteVertexArray(o.vao);r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let i=r?.cells;if(i){for(let o of i.fbos)e.deleteFramebuffer(o);for(let o of i.ids)e.deleteTexture(o);for(let o of i.data)o&&e.deleteTexture(o.texture);e.deleteRenderbuffer(i.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function so(e,t,r,u,i="goo"){let o=Math.max(1,Math.round(t*u)),a=Math.max(1,Math.round(r*u));e.width=o,e.height=a,e.style.width=t+"px",e.style.height=r+"px";let s=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!s)return null;let n=s,f=lo(n,o,a,i),d=null,F=null,c=!1;function p(){!f||!d||_(f.atlas,d)}function h(){!f||!F||_(f.images,F)}function _(b,L){n.bindTexture(n.TEXTURE_2D,b),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,L),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.generateMipmap(n.TEXTURE_2D),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}function E(b){b.preventDefault(),f=null}function R(){if(!c)try{f=lo(n,o,a,i),p(),h(),v.onRestored?.()}catch(b){console.error("[Graph] Could not restore WebGL:",b)}}e.addEventListener("webglcontextlost",E),e.addEventListener("webglcontextrestored",R);function x(b,L){n.bindBuffer(n.ARRAY_BUFFER,b.instances),n.bufferData(n.ARRAY_BUFFER,L.view(),n.DYNAMIC_DRAW)}function I(b){n.useProgram(b.program),n.uniform2f(b.u.u_size??null,t,r)}let v={get organicSupported(){return!!f?.membrane},maxTextureSize:Math.min(4096,n.getParameter(n.MAX_TEXTURE_SIZE)),onRestored:null,setLabelAtlas(b){d=b,p()},setImageAtlas(b){F=b,h()},render(b){if(c||!f||n.isContextLost())return;let L=f,T=1/u;n.viewport(0,0,o,a),n.bindFramebuffer(n.FRAMEBUFFER,null),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND);let D=b.membrane,A=Math.max(D?.blend??0,.001);function S(C,V,w){let O=Math.max(1,Math.ceil(w.count/Te)),j=C.data[V];(!j||j.rows<O)&&(j&&n.deleteTexture(j.texture),j={texture:n.createTexture(),rows:Math.max(O,2*(j?.rows??0))},C.data[V]=j,n.bindTexture(n.TEXTURE_2D,j.texture),n.texImage2D(n.TEXTURE_2D,0,n.RGBA32F,Te,j.rows,0,n.RGBA,n.FLOAT,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.NEAREST)),n.bindTexture(n.TEXTURE_2D,j.texture);let le=Math.floor(w.count/Te),ne=w.count-le*Te;if(le>0&&n.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,le,n.RGBA,n.FLOAT,w.data,0),ne>0){let Qe=le*Te*kn;n.texSubImage2D(n.TEXTURE_2D,0,0,le,ne,1,n.RGBA,n.FLOAT,w.data,Qe)}return j.texture}function P(C,V,w){let O=S(C,w,V.cells),j=C.pass;n.disable(n.BLEND),n.enable(n.DEPTH_TEST),n.depthFunc(n.LESS),I(j),n.uniform1i(j.u.u_cells??null,2),n.uniform1i(j.u.u_first??null,3),n.uniform1f(j.u.u_reach??null,On),n.uniform1f(j.u.u_depthScale??null,.5/(t+r)**2),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,O),n.bindVertexArray(j.vao);for(let le of[0,1])n.bindFramebuffer(n.FRAMEBUFFER,C.fbos[le]),n.clearBufferuiv(n.COLOR,0,Ci),n.clearBufferfv(n.DEPTH,0,Ti),V.cells.count!==0&&(n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,C.ids[le===0?1:0]),n.uniform1f(j.u.u_skipFirst??null,le),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,V.cells.count));return n.disable(n.DEPTH_TEST),n.enable(n.BLEND),O}function U(C,V,w){if(!D)return;n.bindFramebuffer(n.FRAMEBUFFER,C.fbo),n.clear(n.COLOR_BUFFER_BIT);let O=C.field;x(O,V.field),I(O),n.uniform1f(O.u.u_pad??null,7*A+2),n.uniform1f(O.u.u_blend??null,A),n.uniform1f(O.u.u_edge??null,D.edgeWidth),n.blendFunc(n.ONE,n.ONE),n.bindVertexArray(O.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,V.field.count);let j=C.cells,le=j?P(j,V,w):null;n.bindFramebuffer(n.FRAMEBUFFER,null),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA);let ne=C.composite;n.useProgram(ne.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,C.texture),n.uniform1i(ne.u.u_field??null,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,C.opacity),n.uniform1i(ne.u.u_opacity??null,1),n.uniform1f(ne.u.u_blend??null,A),n.uniform1f(ne.u.u_dpr??null,u),n.uniform1f(ne.u.u_glow??null,V.glow),j&&le&&(n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,le),n.uniform1i(ne.u.u_cells??null,2),n.activeTexture(n.TEXTURE3),n.bindTexture(n.TEXTURE_2D,j.ids[0]),n.uniform1i(ne.u.u_first??null,3),n.activeTexture(n.TEXTURE4),n.bindTexture(n.TEXTURE_2D,j.ids[1]),n.uniform1i(ne.u.u_second??null,4),n.uniform2f(ne.u.u_size??null,t,r),n.uniform1f(ne.u.u_wall??null,D.edgeWidth),n.uniform1f(ne.u.u_reach??null,On)),n.bindVertexArray(ne.vao),n.drawArrays(n.TRIANGLES,0,3)}function B(C,V){if(C.field.count>0&&L.membrane&&U(L.membrane,C,V),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),C.lines.count>0){let w=L.line;x(w,C.lines),I(w),n.uniform1f(w.u.u_halfWidth??null,b.lineHalfWidth),n.uniform1f(w.u.u_aa??null,T),n.bindVertexArray(w.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,C.lines.count)}if(C.arrows.count>0){let w=L.arrow;x(w,C.arrows),I(w),n.bindVertexArray(w.vao),n.drawArraysInstanced(n.TRIANGLES,0,6,C.arrows.count)}if(C.nodes.count>0){let w=L.node;x(w,C.nodes),I(w),n.uniform1f(w.u.u_aa??null,T),n.activeTexture(n.TEXTURE0+uo),n.bindTexture(n.TEXTURE_2D,L.images),n.uniform1i(w.u.u_images??null,uo),n.bindVertexArray(w.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,C.nodes.count)}}if(b.layers.forEach(B),b.labels.count>0&&d){let C=L.label;x(C,b.labels),I(C),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,L.atlas),n.uniform1i(C.u.u_atlas??null,0);let V=b.labelColor;n.uniform3f(C.u.u_color??null,V[0],V[1],V[2]);let w=b.labelClip;n.uniform4f(C.u.u_clip??null,w[0],w[1],w[2],Lu(w[2])),n.bindVertexArray(C.vao),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,b.labels.count)}n.bindVertexArray(null),n.disable(n.BLEND)},destroy(){c||(c=!0,e.removeEventListener("webglcontextlost",E),e.removeEventListener("webglcontextrestored",R),f&&!n.isContextLost()&&Si(n,f),f=null,n.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return v}(function(){var e=.0078125,t=8,r=.01,u=.1,i=1.8,o=1,a=.5,s=.5,n=.12;function f(h,_){return typeof h=="number"&&isFinite(h)?h:_}function d(){var h=nu(),_=An();return _&&h.startsWith(_.replace(/^\\//,""))&&(h=h.slice(_.replace(/^\\//,"").length),h.startsWith("/")&&(h=h.slice(1))),h}function F(h){var _=document.querySelector(\'script[src="\'+h+\'"]\');return _?Promise.resolve():new Promise(function(E,R){var x=document.createElement("script");x.src=h,x.crossOrigin="anonymous",x.onload=E,x.onerror=R,document.head.appendChild(x)})}function c(h,_){h.textContent=_,h.style.display="flex",h.style.alignItems="center",h.style.justifyContent="center",h.style.color="var(--gray)",h.style.fontSize="0.9rem"}F("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){p()}).catch(function(h){console.error("[Graph] Failed to load libraries:",h);for(var _=document.querySelectorAll(".graph-container"),E=0;E<_.length;E++)c(_[E],"Graph could not load. Check your network connection.")});function p(){var h=window.d3;if(!h){console.error("[Graph] Libraries not loaded");return}var _="graph-visited",E="graph-hide-tags",R=!1;try{R=localStorage.getItem(E)==="true"}catch{}function x(y){R=y;try{localStorage.setItem(E,y?"true":"false")}catch{}}function I(){Vn(),tt()&&Jt()}var v=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function b(y,q){var G=document.createElement("button");G.type="button",G.className="graph-tags-toggle",G.innerHTML=v,G.setAttribute("aria-pressed",q?"true":"false"),G.setAttribute("aria-label","Hide tags"),G.title=q?"Show tags":"Hide tags",G.addEventListener("click",function(){x(!R),I()}),y.appendChild(G)}var L=null;function T(){return L||(L=fetch(dt("static/graphExternalLinks.json")).then(function(y){return y.ok?y.json():{}}).catch(function(y){return console.warn("[Graph] Could not load external links:",y),{}})),L}var D=null;function A(){return D||(D=fetch(dt("static/graphLinkImages.json")).then(function(y){return y.ok?y.json():{}}).catch(function(y){return console.warn("[Graph] Could not load link images:",y),{}})),D}function S(y){return/^https?:\\/\\//i.test(y)?y:dt(y)}function P(){return new Set(JSON.parse(localStorage.getItem(_)||"[]"))}function U(y){var q=P();q.add(y),localStorage.setItem(_,JSON.stringify(Array.from(q)))}function B(y,q){if(!y)return q;var G=document.createElement("div");G.style.color=y,G.style.position="absolute",G.style.visibility="hidden",document.body.appendChild(G);var Y=getComputedStyle(G).color;return G.remove(),Y||q}function C(y){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(y).catch(function(){}),new Promise(function(q){setTimeout(q,1500)})])}async function V(y,q,G){var Y=Me(q);Y===""&&(Y="index");var Oe=P();ru(y);function be(){return G!==void 0&&G!==j}if(be())return function(){};var se=JSON.parse(y.dataset.cfg||"{}"),he=se.display||{},fo=se.forces||{},$n=se.drag,Re=se.hover!==!1,mo=f(se.scale,1),po=f(se.fontSize,.6),ho=!!se.focusOnHover;function Q(l,m=-1/0,g=1/0){return H(f(he[l],$t[l]),m,g)}function Yn(l){return typeof he[l]=="boolean"?he[l]:$t[l]}function Pe(l){return f(fo[l],cu[l])}var nt={organic:Yn("organic"),organicStyle:he.organicStyle==="goo"||he.organicStyle==="cells"?he.organicStyle:$t.organicStyle,cellSize:Q("cellSize",0,60),organicBlend:Q("organicBlend",.05,10),organicGlow:Q("organicGlow",0,1),linkThickness:Q("linkThickness",0),arrows:Yn("arrows"),textFadeThreshold:Q("textFadeThreshold"),focusOnHover:ho},qn=getComputedStyle(document.documentElement),Kn=qn.getPropertyValue("--bodyFont").trim()||"sans-serif",Jn=po*15,Do=C(Jn+"px "+Kn),_o=se.showExternalLinks!==!1?T():Promise.resolve({}),Fo=se.showLinkImages!==!1?A():Promise.resolve({}),Zt;try{var Zn=await fetchData;Zt=new Map;for(var Qn in Zn)Zt.set(Me(Qn),Zn[Qn])}catch(l){return console.error("[Graph] Error loading data:",l),function(){}}var er=!!se.showTags&&se.tagToggle!==!1,tr=er&&R,vo=await _o||{},bo=await Fo||{};if(be())return function(){};var Ne=Du({data:Zt,externalLinks:vo,slug:Y,depth:se.depth,showTags:!!se.showTags,hideTags:tr,removeTags:se.removeTags||[],nodeSize:Q("nodeSize",0),linkImages:bo,imageSize:Q("imageSize",.5,5)}),Ge=Ne.nodes,bt=Math.max(0,Pe("linkDistance")),K=bu(h,Ne,{centreStrength:Cn(Pe("centreForce")),chargeStrength:fu(Pe("repelForce")),linkStrength:Cn(Pe("linkForce")),linkDistance:bt}),go=K.force("link");K.stop();function We(l,m){return uu(B(qn.getPropertyValue(l).trim(),m))}var Eo=We("--secondary","#c792ea"),xo=We("--tertiary","#82aaff"),gt={gray:We("--gray","#6c6c6c"),lightgray:We("--lightgray","#d4d4d4"),dark:We("--dark","#1a1a1a"),light:We("--light","#f5f5f5")};if(await Do,be())return K.stop(),function(){};var ue=y.offsetWidth,oe=y.offsetHeight||250,Qt=window.devicePixelRatio||1,J=document.createElement("canvas");J.style.display="block",J.style.touchAction="none",y.appendChild(J);var ge=null;try{ge=so(J,ue,oe,Qt,nt.organic?nt.organicStyle:null)}catch(l){console.error("[Graph] Could not set up WebGL2:",l)}if(!ge)return K.stop(),J.remove(),c(y,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};nt.organic=nt.organic&&ge.organicSupported,er&&b(y,tr);var ee=he.lens==="focus"||he.lens==="scroll"?he.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",xe=Q("lensMagnification",1,16),nr=Q("lensReach",0),rr=Q("lensPull",0,.9),ur=nr>0?1-rr:1,yo=Q("lensTransition",0),Et=Q("lensSpread",0,200),Ao=Q("hoverLinkSlack",0),or=Q("hoverShift",0,4),ir=Q("hoverFade",0),Co=Math.max(0,Pe("hoverRestHold")),To=Math.max(0,Pe("hoverFocusHold")),ar=Math.max(0,Pe("hoverSettleFade")),lr=Q("lensLinkPull",0,.9),So=Q("lensLinkPullRadius",0),Ro=Math.min(.9,lr*i),en=Q("lensInset",0,Math.min(ue,oe)/3),xt={hideScale:Q("lensHideScale",0,1),labelRadius:Q("lensLabelRadius",0)},Lo=1-Q("lensSmoothing",0,.95),tn=Bn(xe,o),Bo=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),ze=!1,yt=0,sr=su(Ge.map(function(l){return l.text}),Jn,Kn,Qt,ge.maxTextureSize,zn(xe*Ze(2)));ge.setLabelAtlas(sr.canvas);for(var _e=[],rt=new Map,At=0;At<Ge.length;At++){var ye=Ge[At],cr=ye.id===Y||ye.external?Eo:Oe.has(ye.id)||ye.tag?xo:gt.gray,fr=ye.tag||ye.external,dr={sim:ye,screen:{x:0,y:0,scale:1,visibility:1,labelRange:1},shape:ye.external?Ku:Un,fill:fr?gt.light:cr,stroke:cr,strokeFactor:fr?.25:0,label:sr.rects[At],active:!1,highlight:0};_e.push(dr),rt.set(ye.id,dr)}var ut=_e.filter(function(l){return!!l.sim.image}),mr=ut.map(function(){return null}),nn=!1;ut.forEach(function(l,m){lu(S(l.sim.image)).then(function(g){Dn||!g||(mr[m]=g,nn=!0)})});function wo(){for(var l=0,m=0;m<ut.length;m++)l=Math.max(l,ut[m].sim.radius);var g=[],k=[];mr.forEach(function(W,$){W&&(g.push(W),k.push(ut[$]))});var N=au(g,iu(l*xe*Ze(2),Qt),ge.maxTextureSize);N&&(ge.setImageAtlas(N.canvas),k.forEach(function(W,$){var te=N.rects[$];te&&(W.image=te,W.shape=Un,W.fill=gt.light,W.strokeFactor=n)}))}for(var rn=0,un=0;un<Ge.length;un++)rn=Math.max(rn,Ge[un].radius);var Ct=Ne.links.map(function(l){var m=Ne.linkKeys.has(l.target.id+`\n`+l.source.id);return{source:rt.get(l.source.id),target:rt.get(l.target.id),drawLine:!(m&&l.source.id.localeCompare(l.target.id)<0),active:!1,highlight:0}}),M={mode:ee,width:ue,height:oe,margin:en,cx:ue/2,cy:oe/2,magnification:ee==="focus"?1:xe,mix:ee==="focus"?{magnification:xe,amount:0}:null},ot=[ue/2,oe/2],Le=1,it=ee==="focus"?0:1,Xe=it,at=new Map,lt=Ne.links.map(function(){return bt}),on=lt.slice(),He=!0,pr=!0,z={k:1,x:ue/2,y:oe/2},Tt=!0,De=null,ie=[0,0],Ee=null,an=!1;function ln(){for(var l={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},m=0;m<Ge.length;m++){var g=Ge[m];g.x<l.minX&&(l.minX=g.x),g.x>l.maxX&&(l.maxX=g.x),g.y<l.minY&&(l.minY=g.y),g.y>l.maxY&&(l.maxY=g.y)}return l}function St(){var l=ln();return isFinite(l.minX)?[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2]:[0,0]}function hr(l,m){var g=2*(en+Math.min(m,Math.min(ue,oe)/8)),k=Math.max(ue-g,1)/Math.max(l.maxX-l.minX,1),N=Math.max(oe-g,1)/Math.max(l.maxY-l.minY,1);return H(Math.min(k,N,1)*mo,e,t)}var je=null;function sn(){return je||(je=Mo()),je}function Mo(){var l=ln();if(!isFinite(l.minX))return{k:1,x:ue/2,y:oe/2};var m=hr(l,0);m=hr(l,rn*Ze(m));var g=ee==="scroll"&&De?De:[(l.minX+l.maxX)/2,(l.minY+l.maxY)/2];return{k:m,x:ue/2-m*g[0],y:oe/2-m*g[1]}}function ko(l){var m=Tt?1:1-Math.pow(1-Lo,l/16.666666666666668),g=Tt?1:l/yo,k=!1,N=.15;if(Tt)z=sn(),k=!0;else if(ee==="scroll"){if(Ee&&!X){var W=De||St(),$=_r([Ee.x,Ee.y]),te=re(W[0],$[0],m),me=re(W[1],$[1],m);Math.hypot($[0]-te,$[1]-me)*z.k*xe<.5&&(te=$[0],me=$[1],Ee.id===void 0?Ee=null:an||(an=!0,Re&&Be(Ee.id))),De=[te,me]}var pe=re(z.k,sn().k,N),ct=De||St();k=Dr(pe,ue/2-pe*ct[0],oe/2-pe*ct[1])}else if(!(fe||ae!==null)){var _n=sn(),Wo=re(z.k,_n.k,N);k=Dr(Wo,re(z.x,_n.x,N),re(z.y,_n.y,N))}if(ee==="focus"){var wr=gu(M,ot[0],ot[1]),Mr=fe?1:m,kr=re(M.cx,wr[0],Mr),Ir=re(M.cy,wr[1],Mr),Pt=re(M.magnification,Le,m);Math.abs(Pt-Le)<.001&&(Pt=Le);var Pr=ht(it,Xe,g);(Math.abs(kr-M.cx)>.01||Math.abs(Ir-M.cy)>.01||Pr!==it||Pt!==M.magnification)&&(k=!0),M.cx=kr,M.cy=Ir,it=Pr,M.magnification=Pt,M.mix.amount=Fe(0,1,it)}else if(!X&&(ie[0]!==0||ie[1]!==0)){Fr(ie[0]*l,ie[1]*l);var Nr=Math.pow(.94,l/16);ie[0]*=Nr,ie[1]*=Nr,Math.hypot(ie[0],ie[1])<.01&&(ie=[0,0]),k=!0}var zo=!Bo||ze||X?1:0,Gr=ht(yt,zo,g);return Gr!==yt&&(k=!0),yt=Gr,Tt=!1,k}function Dr(l,m,g){var k=Math.abs(l-z.k)>z.k*1e-4||Math.abs(m-z.x)>.01||Math.abs(g-z.y)>.01;return z={k:l,x:m,y:g},k}function _r(l){var m=ln();return isFinite(m.minX)?[H(l[0],m.minX,m.maxX),H(l[1],m.minY,m.maxY)]:l}function Fr(l,m){De||(De=St());var g=1/(z.k*xe),k=[De[0]-l*g,De[1]-m*g];De=_r(k),De[0]!==k[0]&&(ie[0]=0),De[1]!==k[1]&&(ie[1]=0)}function Rt(l,m){var g=Yt(M,l,m);return[(g[0]-z.x)/z.k,(g[1]-z.y)/z.k]}var ae=null,ce=!0,X=null,fe=null,vr=!1,Ve=null,cn=new Set,de=null,$e=null,Ae=null,Lt=0,br=!1,fn=0;ge.onRestored=function(){ce=!0};function st(){return ae!==null&&rt.get(ae)||null}function Bt(l){K.alpha()<l&&K.alpha(l)}function dn(){var l=st(),m=fe||(l?l.sim:null);Ve&&Ve!==m&&(Ve.fx=null,Ve.fy=null),m&&m!==Ve&&(m.fx=m.x,m.fy=m.y),Ve=m,K.isolate(cn,!fe),K.focusCentre(Ae),K.alphaTarget(fe?.3:l?.18:0),fn=performance.now()}function Be(l){if(l!==ae){ae=l,cn=Qu(_e,Ct,l);var m=st();Ae=m&&isFinite(m.sim.x)&&isFinite(m.sim.y)?[m.sim.x,m.sim.y]:null,ee==="scroll"&&l!==null&&!De&&(De=St()),de=Uo(st()),Lr(),dn(),Bt(.2),He=!0,ee==="focus"&&(J.style.cursor=l!==null?"pointer":""),ce=!0}}function Io(l,m){var g=ue/2,k=oe/2;if(!(Math.hypot(m[0]-g,m[1]-k)<=Math.hypot(l[0]-g,l[1]-k))){var N=Rt(l[0],l[1]),W=Rt(m[0],m[1]),$=(N[0]-W[0])*or,te=(N[1]-W[1])*or;if(!(!isFinite($)||!isFinite(te)||$===0&&te===0)){for(var me=0;me<_e.length;me++)if(_e[me].active){var pe=_e[me].sim;pe.x+=$,pe.y+=te,pe.fx!=null&&(pe.fx+=$),pe.fy!=null&&(pe.fy+=te)}je=null,Ae&&(Ae=[Ae[0]+$,Ae[1]+te],K.focusCentre(Ae)),He=!0,ce=!0}}}function gr(l){l.external?window.open(l.id,"_blank","noopener,noreferrer"):window.location.href=dt(l.id)}function mn(l){var m=J.getBoundingClientRect();return[l.clientX-m.left,l.clientY-m.top]}function wt(l){return Hn(_e,l[0],l[1],st())}function pn(l){var m=no(_e,Ct,l[0],l[1],st(),Ao);return m?m.sim.id:null}function Er(){return pn([M.cx,M.cy])}function xr(l){if(!(X||l.pointerType==="mouse"&&l.button!==0)){var m=mn(l);$e=m,l.pointerType!=="touch"&&(ze=!0);var g=wt(m);if(X={id:l.pointerId,start:m,last:m,lastTime:l.timeStamp,startTime:l.timeStamp,moved:!1,openable:ee!=="scroll"?null:Re?ae:Er()},ie=[0,0],J.setPointerCapture)try{J.setPointerCapture(l.pointerId)}catch{}ee==="focus"?(ot=m,Xe=1,Le=ur,g&&$n&&l.pointerType!=="touch"&&(fe=g.sim,dn(),Bt(.3)),Be(g?g.sim.id:null)):(Ee=null,vr=!0,ce=!0)}}function yr(l){var m=mn(l),g=$e;if($e=m,!X||l.pointerId!==X.id){if(l.pointerType==="touch")return;if(ze||(ce=!0),ze=!0,!Re||ee==="scroll"){J.style.cursor=wt(m)?"pointer":"";return}var k=ae;Be(pn(m)),g&&ae!==null&&ae===k&&Io(g,m);return}var N=m[0]-X.last[0],W=m[1]-X.last[1],$=Math.max(l.timeStamp-X.lastTime,1);X.last=m,X.lastTime=l.timeStamp,Math.hypot(m[0]-X.start[0],m[1]-X.start[1])>6&&(X.moved=!0),ee==="focus"?ot=m:X.moved&&$n&&(Fr(N,W),ie=[.7*ie[0]+.3*N/$,.7*ie[1]+.3*W/$]),ce=!0}function Mt(l){if(!(!X||l.pointerId!==X.id)){var m=mn(l),g=!X.moved&&l.timeStamp-X.startTime<500;l.timeStamp-X.lastTime>80&&(ie=[0,0]);var k=X.openable;if(fe=null,dn(),X=null,ee==="focus"&&l.pointerType!=="mouse"&&(Xe=0,Le=1),l.type==="pointerup"&&g){var N=wt(m);if(ee==="focus")N&&gr(N.sim);else if(N&&N.sim.id===k)gr(N.sim);else if(N)Ee=N.sim,an=!1;else{var W=Rt(m[0],m[1]);isFinite(W[0])&&isFinite(W[1])&&(Ee={x:W[0],y:W[1]})}Ee&&(ie=[0,0])}ee==="scroll"?Re||Be(null):(l.pointerType==="touch"||!Re)&&Be(null),(!Re||ee==="scroll")&&l.pointerType!=="touch"&&wt(m)&&(J.style.cursor="pointer"),ce=!0}}function Ar(l){X||l.pointerType==="touch"||($e=null,ze=!1,ce=!0,ee==="scroll"?J.style.cursor="":Be(null))}function Cr(l){if(!(ee!=="focus"||l.pointerType==="touch")&&!(X&&l.pointerId===X.id)){var m=J.getBoundingClientRect(),g=qt(l.clientX,l.clientY,m.left,m.top,m.left+m.width,m.top+m.height),k=g>0?1-rr*Su(g,nr):ur,N=g>0?0:1;k===Le&&k===1&&N===Xe||(ot=[l.clientX-m.left,l.clientY-m.top],Le=k,Xe=N,ce=!0)}}function Tr(){X||(ze=!1,Xe=0,Le=1,ce=!0)}J.addEventListener("pointerdown",xr),J.addEventListener("pointermove",yr),J.addEventListener("pointerup",Mt),J.addEventListener("pointercancel",Mt),J.addEventListener("pointerleave",Ar),window.addEventListener("pointermove",Cr,{passive:!0}),document.documentElement.addEventListener("mouseleave",Tr);var Sr=Wn(),hn={x:M.cx,y:M.cy,radius:xt.labelRadius},kt={nodes:_e,links:Ct,hoveredId:null,options:nt,palette:gt,bounds:{width:ue,height:oe,padding:4},labelClip:hn,labelOpacity:0,hoverAmount:0};function Po(){if(ae===null||!(z.k>0)){K.focusBounds(null);return}var l=Cu(M,de?Math.max(tn,de.keep):tn);K.focusBounds([(l[0]-z.x)/z.k,(l[1]-z.y)/z.k,(l[2]-z.x)/z.k,(l[3]-z.y)/z.k])}function No(l){var m=ue<=oe?pt(M,M.cx+l,M.cy):pt(M,M.cx,M.cy+l);return Math.hypot(m.x-M.cx,m.y-M.cy)}function Go(l){var m=ue<=oe?Yt(M,M.cx+l,M.cy):Yt(M,M.cx,M.cy+l);return Math.hypot(m[0]-M.cx,m[1]-M.cy)}function Uo(l){if(ee!=="scroll"||!Re||!(Et>0)||!l)return null;var m=[];cn.forEach(function(te){var me=rt.get(te);me&&te!==l.sim.id&&m.push(me.sim)});var g=l.sim.radius*xe*Ze(z.k)+.75*Et,k=xt.hideScale>0?Bn(xe,xt.hideScale):.9,N=Math.max(No(.95*Math.max(tn,k)*Rr()),g+Et),W=Fu(m.length,Et,g,N);if(W.length===0)return null;var $=W.map(Go);return{hub:l.sim,slots:vu(l.sim,m,W.length),radii:$,world:W.map(function(){return 0}),keep:Math.min(1,1.05*$[0]/Rr())}}function Rr(){return Math.max(Math.min(ue,oe)/2-Math.min(en,ue/2,oe/2),1)}function Lr(){if(!de||!(z.k>0)){K.focusRing(null,null,[]);return}for(var l=0;l<de.radii.length;l++)de.world[l]=de.radii[l]/z.k;K.focusRing(de.hub,de.slots,de.world)}function Oo(){if(He){He=!1;var l=ae!==null?Ro:lr*(M.mix?M.mix.amount:1),m=!!de&&z.k>0;if(!(l===0&&pr&&!m)){at.clear(),ae!==null?at.set(ae,1):l>0&&Zu(_e,M.cx,M.cy,So,at);for(var g=0,k=0;k<Ne.links.length;k++){var N=Ne.links[k],W=null;m&&(N.source===de.hub?W=de.slots.get(N.target.id):N.target===de.hub&&(W=de.slots.get(N.source.id)));var $=W?de.world[W.ring]:_u(bt,l,at.get(N.source.id)||0,at.get(N.target.id)||0);on[k]=$,g=Math.max(g,Math.abs($-lt[k]))}if(g>r*Math.max(bt,1)){var te=lt;lt=on,on=te,pr=l===0&&!m,go.distance(function(me,pe){return lt[pe]}),Bt(u)}}}}var Dn=!1,It=performance.now();function Br(l){if(!Dn){var m=H((l||performance.now())-It,0,50);if(It=l||performance.now(),ko(m)&&(ce=!0,He=!0),fe&&X){var g=Rt(X.last[0],X.last[1]),k=Math.hypot(g[0]-fe.x,g[1]-fe.y);k>s/Math.max(z.k,1e-9)&&(fn=It,Bt(.3)),fe.fx=fe.x=g[0],fe.fy=fe.y=g[1],je=null,Ae=[g[0],g[1]],K.focusCentre(Ae),ce=!0}var N=!1;if(Po(),Lr(),ae!==null||fe){var W=It-fn,$=Tn(W,To,ar),te=fe?$:Tn(W,Co,ar);K.settle($,te);var me=a/Math.max(z.k,1e-9);N=$===0&&te===0&&!K.focusOutOfBounds(me)&&!K.focusOffRing(me)}else K.settle(1,1);if(!N&&K.alpha()>=K.alphaMin()&&(K.tick(),je=null,ce=!0,He=!0),nn&&(nn=!1,wo(),ce=!0),ce||br){ce=!1,Ju(_e,z,M,xt),ee==="scroll"?vr&&(Re||X)&&Be(Er()):ae!==null&&$e&&!X&&Be(pn($e));var pe=ir>0?m/ir:1,ct=ae!==null?1:0;Lt=ht(Lt,ct,pe),br=eo(_e,Ct,pe)||Lt!==ct,kt.hoveredId=ae,kt.hoverAmount=Fe(0,1,Lt),hn.x=M.cx,hn.y=M.cy,kt.labelOpacity=Fe(0,1,yt),ro(kt,Sr),ge.render(Sr)}Oo(),requestAnimationFrame(Br)}}return Br(),function(){Dn=!0,K.stop(),J.removeEventListener("pointerdown",xr),J.removeEventListener("pointermove",yr),J.removeEventListener("pointerup",Mt),J.removeEventListener("pointercancel",Mt),J.removeEventListener("pointerleave",Ar),window.removeEventListener("pointermove",Cr),document.documentElement.removeEventListener("mouseleave",Tr),ge.destroy()}}var w=[],O=[],j=0,le=0;function ne(){for(var y=0;y<w.length;y++)w[y]();w=[]}function Qe(){le++;for(var y=0;y<O.length;y++)O[y]();O=[]}var Se=[],et=[],Dt=null,_t=null,Ft=null;function co(y,q){for(var G=y.composedPath?y.composedPath():[y.target],Y=0;Y<G.length;Y++)if(G[Y].matches&&G[Y].matches(q))return!0;return!1}function Kt(){Qe();for(var y=0;y<Se.length;y++){Se[y].classList.remove("active");var q=Se[y].closest(".sidebar");q&&(q.style.zIndex="")}}function tt(){for(var y=0;y<Se.length;y++)if(Se[y].classList.contains("active"))return!0;return!1}function Jt(){Qe();for(var y=le,q=d(),G=0;G<Se.length;G++){var Y=Se[G];Y.classList.add("active");var Oe=Y.closest(".sidebar");Oe&&(Oe.style.zIndex="1");var be=Y.querySelector(".global-graph-container");be&&(function(se){V(se,q,void 0).then(function(he){y!==le?he():O.push(he)}).catch(function(he){console.error("[Graph] Global render error:",he)})})(be)}}function jn(){tt()?Kt():Jt()}function Vn(){ne();var y=++j,q=d();U(q);for(var G=document.querySelectorAll(".graph-container"),Y=0;Y<G.length;Y++)(function(Oe){V(Oe,q,y).then(function(be){y===j&&w.push(be)}).catch(function(be){console.error("[Graph] Local render error:",be)})})(G[Y])}function vt(y){var q=y.detail?y.detail.url:d();if(U(Me(q)),Vn(),Se=Array.from(document.querySelectorAll(".global-graph-outer")),Ft)for(var G=0;G<et.length;G++)et[G].removeEventListener("click",Ft);et=Array.from(document.querySelectorAll(".global-graph-icon")),Ft=function(){jn()};for(var G=0;G<et.length;G++)et[G].addEventListener("click",Ft);Dt&&document.removeEventListener("click",Dt),Dt=function(Y){tt()&&!co(Y,".global-graph-container, .global-graph-icon")&&Kt()},document.addEventListener("click",Dt),_t&&document.removeEventListener("keydown",_t),_t=function(Y){if(Y.key==="Escape"){tt()&&Kt();return}Y.key==="g"&&(Y.ctrlKey||Y.metaKey)&&!Y.shiftKey&&(Y.preventDefault(),jn())},document.addEventListener("keydown",_t),tt()&&Jt()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){vt({detail:{url:d()}})}):vt({detail:{url:d()}}),document.addEventListener("prenav",function(){ne(),Qe()}),document.addEventListener("nav",vt),document.addEventListener("render",vt),document.addEventListener("themechange",I)}})();\n';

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
var Graph_default = ((userOpts) => {
  const Graph = ({ displayClass, cfg }) => {
    const localGraph = mergeGraphConfig(defaultOptions.localGraph, userOpts?.localGraph);
    const globalGraph = mergeGraphConfig(defaultOptions.globalGraph, userOpts?.globalGraph);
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
    const written = [];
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