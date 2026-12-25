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
var graph_inline_default = 'var il=Object.defineProperty;var ll=(e,t,r)=>t in e?il(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var $n=(e,t,r)=>ll(e,typeof t!="symbol"?t+"":t,r);var _s=Object.hasOwnProperty;var Co,me,So,sl,Dt,xo,Ro,To,Yr,qn,An,wo,Kr,Vr,$r,cl,Lo={},Jn=[],fl=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,er=Array.isArray;function it(e,t){for(var r in t)e[r]=t[r];return e}function qr(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function jr(e,t,r,o,a){var i={type:e,props:t,key:r,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:a??++So,__i:-1,__u:0};return a==null&&me.vnode!=null&&me.vnode(i),i}function tn(e){return e.children}function Qn(e,t){this.props=e,this.context=t}function en(e,t){if(t==null)return e.__?en(e.__,e.__i+1):null;for(var r;t<e.__k.length;t++)if((r=e.__k[t])!=null&&r.__e!=null)return r.__e;return typeof e.type=="function"?en(e):null}function dl(e){if(e.__P&&e.__d){var t=e.__v,r=t.__e,o=[],a=[],i=it({},t);i.__v=t.__v+1,me.vnode&&me.vnode(i),Po(e.__P,i,t,e.__n,e.__P.namespaceURI,32&t.__u?[r]:null,o,r??en(t),!!(32&t.__u),a),i.__v=t.__v,i.__.__k[i.__i]=i,pl(o,i,a),t.__e=t.__=null,i.__e!=r&&Mo(i)}}function Mo(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Mo(e)}function yo(e){(!e.__d&&(e.__d=!0)&&Dt.push(e)&&!Zn.__r++||xo!=me.debounceRendering)&&((xo=me.debounceRendering)||Ro)(Zn)}function Zn(){try{for(var e,t=1;Dt.length;)Dt.length>t&&Dt.sort(To),e=Dt.shift(),t=Dt.length,dl(e)}finally{Dt.length=Zn.__r=0}}function Bo(e,t,r,o,a,i,l,c,d,m,h){var u,f,v,g,F,x,R,T=o&&o.__k||Jn,C=t.length;for(d=ml(r,t,T,d,C),u=0;u<C;u++)(v=r.__k[u])!=null&&(f=v.__i!=-1&&T[v.__i]||Lo,v.__i=u,x=Po(e,v,f,a,i,l,c,d,m,h),g=v.__e,v.ref&&f.ref!=v.ref&&(f.ref&&Qr(f.ref,null,v),h.push(v.ref,v.__c||g,v)),F==null&&g!=null&&(F=g),(R=!!(4&v.__u))||f.__k===v.__k?(d=ko(v,d,e,R),R&&f.__e&&(f.__e=null)):typeof v.type=="function"&&x!==void 0?d=x:g&&(d=g.nextSibling),v.__u&=-7);return r.__e=F,d}function ml(e,t,r,o,a){var i,l,c,d,m,h=r.length,u=h,f=0;for(e.__k=new Array(a),i=0;i<a;i++)(l=t[i])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=e.__k[i]=jr(null,l,null,null,null):er(l)?l=e.__k[i]=jr(tn,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=e.__k[i]=jr(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):e.__k[i]=l,d=i+f,l.__=e,l.__b=e.__b+1,c=null,(m=l.__i=hl(l,r,d,u))!=-1&&(u--,(c=r[m])&&(c.__u|=2)),c==null||c.__v==null?(m==-1&&(a>h?f--:a<h&&f++),typeof l.type!="function"&&(l.__u|=4)):m!=d&&(m==d-1?f--:m==d+1?f++:(m>d?f--:f++,l.__u|=4))):e.__k[i]=null;if(u)for(i=0;i<h;i++)(c=r[i])!=null&&(2&c.__u)==0&&(c.__e==o&&(o=en(c)),Go(c,c));return o}function ko(e,t,r,o){var a,i;if(typeof e.type=="function"){for(a=e.__k,i=0;a&&i<a.length;i++)a[i]&&(a[i].__=e,t=ko(a[i],t,r,o));return t}e.__e!=t&&(o&&(t&&e.type&&!t.parentNode&&(t=en(e)),r.insertBefore(e.__e,t||null)),t=e.__e);do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function hl(e,t,r,o){var a,i,l,c=e.key,d=e.type,m=t[r],h=m!=null&&(2&m.__u)==0;if(m===null&&c==null||h&&c==m.key&&d==m.type)return r;if(o>(h?1:0)){for(a=r-1,i=r+1;a>=0||i<t.length;)if((m=t[l=a>=0?a--:i++])!=null&&(2&m.__u)==0&&c==m.key&&d==m.type)return l}return-1}function Eo(e,t,r){t[0]=="-"?e.setProperty(t,r??""):e[t]=r==null?"":typeof r!="number"||fl.test(t)?r:r+"px"}function Kn(e,t,r,o,a){var i,l;e:if(t=="style")if(typeof r=="string")e.style.cssText=r;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)r&&t in r||Eo(e.style,t,"");if(r)for(t in r)o&&r[t]==o[t]||Eo(e.style,t,r[t])}else if(t[0]=="o"&&t[1]=="n")i=t!=(t=t.replace(wo,"$1")),l=t.toLowerCase(),t=l in e||t=="onFocusOut"||t=="onFocusIn"?l.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+i]=r,r?o?r[An]=o[An]:(r[An]=Kr,e.addEventListener(t,i?$r:Vr,i)):e.removeEventListener(t,i?$r:Vr,i);else{if(a=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=r??"";break e}catch{}typeof r=="function"||(r==null||r===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&r==1?"":r))}}function Ao(e){return function(t){if(this.l){var r=this.l[t.type+e];if(t[qn]==null)t[qn]=Kr++;else if(t[qn]<r[An])return;return r(me.event?me.event(t):t)}}}function Po(e,t,r,o,a,i,l,c,d,m){var h,u,f,v,g,F,x,R,T,C,y,w,E,b,D,L,S=t.type;if(t.constructor!==void 0)return null;128&r.__u&&(d=!!(32&r.__u),i=[c=t.__e=r.__e]),(h=me.__b)&&h(t);e:if(typeof S=="function"){u=l.length;try{if(T=t.props,C=S.prototype&&S.prototype.render,y=(h=S.contextType)&&o[h.__c],w=h?y?y.props.value:h.__:o,r.__c?R=(f=t.__c=r.__c).__=f.__E:(C?t.__c=f=new S(T,w):(t.__c=f=new Qn(T,w),f.constructor=S,f.render=Dl),y&&y.sub(f),f.state||(f.state={}),f.__n=o,v=f.__d=!0,f.__h=[],f._sb=[]),C&&f.__s==null&&(f.__s=f.state),C&&S.getDerivedStateFromProps!=null&&(f.__s==f.state&&(f.__s=it({},f.__s)),it(f.__s,S.getDerivedStateFromProps(T,f.__s))),g=f.props,F=f.state,f.__v=t,v)C&&S.getDerivedStateFromProps==null&&f.componentWillMount!=null&&f.componentWillMount(),C&&f.componentDidMount!=null&&f.__h.push(f.componentDidMount);else{if(C&&S.getDerivedStateFromProps==null&&T!==g&&f.componentWillReceiveProps!=null&&f.componentWillReceiveProps(T,w),t.__v==r.__v||!f.__e&&f.shouldComponentUpdate!=null&&f.shouldComponentUpdate(T,f.__s,w)===!1){t.__v!=r.__v&&(f.props=T,f.state=f.__s,f.__d=!1),t.__e=r.__e,t.__k=r.__k,t.__k.some(function(N){N&&(N.__=t)}),Jn.push.apply(f.__h,f._sb),f._sb=[],f.__h.length&&l.push(f);break e}f.componentWillUpdate!=null&&f.componentWillUpdate(T,f.__s,w),C&&f.componentDidUpdate!=null&&f.__h.push(function(){f.componentDidUpdate(g,F,x)})}if(f.context=w,f.props=T,f.__P=e,f.__e=!1,E=me.__r,b=0,C)f.state=f.__s,f.__d=!1,E&&E(t),h=f.render(f.props,f.state,f.context),Jn.push.apply(f.__h,f._sb),f._sb=[];else do f.__d=!1,E&&E(t),h=f.render(f.props,f.state,f.context),f.state=f.__s;while(f.__d&&++b<25);f.state=f.__s,f.getChildContext!=null&&(o=it(it({},o),f.getChildContext())),C&&!v&&f.getSnapshotBeforeUpdate!=null&&(x=f.getSnapshotBeforeUpdate(g,F)),D=h!=null&&h.type===tn&&h.key==null?No(h.props.children):h,c=Bo(e,er(D)?D:[D],t,r,o,a,i,l,c,d,m),f.base=t.__e,t.__u&=-161,f.__h.length&&l.push(f),R&&(f.__E=f.__=null)}catch(N){if(l.length=u,t.__v=null,d||i!=null){if(N.then){for(t.__u|=d?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),t.__e=c}else if(i!=null)for(L=i.length;L--;)qr(i[L])}else t.__e=r.__e;t.__k==null&&(t.__k=r.__k||[]),N.then||Io(t),me.__e(N,t,r)}}else i==null&&t.__v==r.__v?(t.__k=r.__k,t.__e=r.__e):c=t.__e=vl(r.__e,t,r,o,a,i,l,d,m);return(h=me.diffed)&&h(t),128&t.__u?void 0:c}function Io(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(Io))}function pl(e,t,r){for(var o=0;o<r.length;o++)Qr(r[o],r[++o],r[++o]);me.__c&&me.__c(t,e),e.some(function(a){try{e=a.__h,a.__h=[],e.some(function(i){i.call(a)})}catch(i){me.__e(i,a.__v)}})}function No(e){return typeof e!="object"||e==null||e.__b>0?e:er(e)?e.map(No):e.constructor!==void 0?null:it({},e)}function vl(e,t,r,o,a,i,l,c,d){var m,h,u,f,v,g,F,x=r.props||Lo,R=t.props,T=t.type;if(T=="svg"?a="http://www.w3.org/2000/svg":T=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),i!=null){for(m=0;m<i.length;m++)if((v=i[m])&&"setAttribute"in v==!!T&&(T?v.localName==T:v.nodeType==3)){e=v,i[m]=null;break}}if(e==null){if(T==null)return document.createTextNode(R);e=document.createElementNS(a,T,R.is&&R),c&&(me.__m&&me.__m(t,i),c=!1),i=null}if(T==null)x===R||c&&e.data==R||(e.data=R);else{if(i=T=="textarea"&&R.defaultValue!=null?null:i&&Co.call(e.childNodes),!c&&i!=null)for(x={},m=0;m<e.attributes.length;m++)x[(v=e.attributes[m]).name]=v.value;for(m in x)v=x[m],m=="dangerouslySetInnerHTML"?u=v:m=="children"||m in R||m=="value"&&"defaultValue"in R||m=="checked"&&"defaultChecked"in R||Kn(e,m,null,v,a);for(m in R)v=R[m],m=="children"?f=v:m=="dangerouslySetInnerHTML"?h=v:m=="value"?g=v:m=="checked"?F=v:c&&typeof v!="function"||x[m]===v||Kn(e,m,v,x[m],a);if(h)c||u&&(h.__html==u.__html||h.__html==e.innerHTML)||(e.innerHTML=h.__html),t.__k=[];else if(u&&(e.innerHTML=""),Bo(t.type=="template"?e.content:e,er(f)?f:[f],t,r,o,T=="foreignObject"?"http://www.w3.org/1999/xhtml":a,i,l,i?i[0]:r.__k&&en(r,0),c,d),i!=null)for(m=i.length;m--;)qr(i[m]);c&&T!="textarea"||(m="value",T=="progress"&&g==null?e.removeAttribute("value"):g!=null&&(g!==e[m]||T=="progress"&&!g||T=="option"&&g!=x[m])&&Kn(e,m,g,x[m],a),m="checked",F!=null&&F!=e[m]&&Kn(e,m,F,x[m],a))}return e}function Qr(e,t,r){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(a){me.__e(a,r)}}function Go(e,t,r){var o,a;if(me.unmount&&me.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Qr(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(i){me.__e(i,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(a=0;a<o.length;a++)o[a]&&Go(o[a],t,r||typeof e.type!="function");r||qr(e.__e),e.__c=e.__=e.__e=void 0}function Dl(e,t,r){return this.constructor(e,r)}Co=Jn.slice,me={__e:function(e,t,r,o){for(var a,i,l;t=t.__;)if((a=t.__c)&&!a.__)try{if((i=a.constructor)&&i.getDerivedStateFromError!=null&&(a.setState(i.getDerivedStateFromError(e)),l=a.__d),a.componentDidCatch!=null&&(a.componentDidCatch(e,o||{}),l=a.__d),l)return a.__E=a}catch(c){e=c}throw e}},So=0,sl=function(e){return e!=null&&e.constructor===void 0},Qn.prototype.setState=function(e,t){var r;r=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=it({},this.state),typeof e=="function"&&(e=e(it({},r),this.props)),e&&it(r,e),e!=null&&this.__v&&(t&&this._sb.push(t),yo(this))},Qn.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),yo(this))},Qn.prototype.render=tn,Dt=[],Ro=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,To=function(e,t){return e.__v.__b-t.__v.__b},Zn.__r=0,Yr=Math.random().toString(8),qn="__d"+Yr,An="__a"+Yr,wo=/(PointerCapture)$|Capture$/i,Kr=0,Vr=Ao(!1),$r=Ao(!0),cl=0;function gt(e){let t=bl(Fl(e,"index"),!0);return t.length===0?"/":t}function Uo(){let e=decodeURI(window.location.pathname);return e.endsWith("/")&&(e=e.slice(0,-1)),e.startsWith("/")&&(e=e.slice(1)),e}function Jr(){return typeof document>"u"?"":document.body?.dataset?.basepath??""}function tr(e,t){let r=t??Jr(),o=e.startsWith("/")?e:"/"+e;return r+o}function _l(e,t){return e===t||e.endsWith("/"+t)}function Fl(e,t){return _l(e,t)&&(e=e.slice(0,-t.length)),e}function bl(e,t){return e.startsWith("/")&&(e=e.substring(1)),!t&&e.endsWith("/")&&(e=e.slice(0,-1)),e}function Oo(e){for(;e.firstChild;)e.removeChild(e.firstChild)}function Wo(e,t=[.5,.5,.5]){let r=/rgba?\\(\\s*([\\d.]+)[\\s,]+([\\d.]+)[\\s,]+([\\d.]+)/i.exec(e||"");if(r)return[Number(r[1])/255,Number(r[2])/255,Number(r[3])/255];let o=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec((e||"").trim());if(o){let a=o[1]??"";return a.length===3&&(a=a.replace(/./g,"$&$&")),[parseInt(a.slice(0,2),16)/255,parseInt(a.slice(2,4),16)/255,parseInt(a.slice(4,6),16)/255]}return t}function nr(e,t,r){return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r]}function kt(e,t,r,o,a){e[t]=r[0]+(o[0]-r[0])*a,e[t+1]=r[1]+(o[1]-r[1])*a,e[t+2]=r[2]+(o[2]-r[2])*a}function Zr(e){let t=r=>r<=.04045?r/12.92:((r+.055)/1.055)**2.4;return .2126*t(e[0])+.7152*t(e[1])+.0722*t(e[2])}function H(e,t,r){return Math.min(r,Math.max(t,e))}function ve(e,t,r){return e+(t-e)*r}function Se(e,t,r){let o=H((r-e)/(t-e),0,1);return o*o*(3-2*o)}function eu(e,t){return 1-Math.pow(1-e,t/(1e3/60))}function xl(e){let t=Math.min(e.width,e.height);return{x:e.x+(e.width-t)/2,y:e.y+(e.height-t)/2,width:t,height:t}}var $o=8;function yl(e,t,r,o=$o){let a=t,i=r,l=-1,c=-1;for(let d=0;d<r;d++){let m=d*t*4;for(let h=0;h<t;h++)e[m+h*4+3]<=o||(h<a&&(a=h),h>l&&(l=h),d<i&&(i=d),c=d)}return l<0?null:{x:a,y:i,width:l-a+1,height:c-i+1}}var El=4096*4096;function Ko(e,t,r=1){let o=H(2*e*Math.max(t,1),32,256),a=Math.pow(2,Math.ceil(Math.log2(o)));for(;a>32&&r*a*a>El;)a/=2;return a}function Al(e){let t=e.naturalWidth||e.width,r=e.naturalHeight||e.height;return t>0&&r>0?[t,r]:null}function Ho(e,t,r){let o=document.createElement("canvas");o.width=e,o.height=t;let a=o.getContext("2d",r);return a?(a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",[o,a]):null}var Cl={disc:.9,diamond:1},Sl=.98;function Rl(e,t,r,o,a=$o){let i=yl(e,t,r,a);if(!i)return null;let l=i.x+i.width/2,c=i.y+i.height/2,d=0,m=0;for(let h=i.y;h<i.y+i.height;h++){let u=h*t*4,f=Math.abs(h+.5-c)+.5;for(let v=i.x;v<i.x+i.width;v++){if(e[u+v*4+3]<=a)continue;m++;let g=Math.abs(v+.5-l)+.5,F=o==="diamond"?g+f:Math.hypot(g,f);F>d&&(d=F)}}return{bounds:i,cover:m/(i.width*i.height),reach:d}}function Tl(e){let t=e.shape==="diamond"?1-e.ring/Math.SQRT2:1-e.ring/2;return Math.max(t,0)*Cl[e.shape]}var rr=128;function qo(e,t,r){let o=Al(e),a=o?o[0]/o[1]:1,i=a>=1?rr:Math.max(1,Math.round(rr*a)),l=a>=1?Math.max(1,Math.round(rr/a)):rr,c={x:0,y:0,width:i,height:l},d=Ho(i,l,{willReadFrequently:!0}),m=Ho(t,t);if(!d||!m)return null;try{d[1].drawImage(e,0,0,i,l)}catch{return null}let h=null;try{h=Rl(d[1].getImageData(0,0,i,l).data,i,l,r.shape)}catch{}let u,f,v;if(h&&h.cover<Sl&&h.reach>0)u=t/2*Tl(r)/h.reach,f=h.bounds.x+h.bounds.width/2,v=h.bounds.y+h.bounds.height/2;else{let g=xl(h?h.bounds:c);u=t/g.width,f=g.x+g.width/2,v=g.y+g.height/2}try{m[1].drawImage(e,t/2-f*u,t/2-v*u,i*u,l*u)}catch{return null}return m[0]}var wl={"":1,px:1,pt:4/3,pc:16,in:96,cm:96/2.54,mm:96/25.4,q:96/101.6};function Xo(e){if(e===void 0)return null;let t=/^\\s*([+]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?)\\s*([a-z]*)\\s*$/i.exec(e);if(!t)return null;let r=wl[t[2].toLowerCase()],o=r===void 0?Number.NaN:parseFloat(t[1])*r;return o>0&&Number.isFinite(o)?o:null}var zo=512;function Yo(e){return String(Math.round(e*1e3)/1e3)}function Ll(e){let t=e.replace(/<!--[\\s\\S]*?-->/g,f=>" ".repeat(f.length)),r=/<svg(?=[\\s/>])(?:[^>"\']|"[^"]*"|\'[^\']*\')*>/i.exec(t);if(!r)return null;let o=r.index,a=o+r[0].length,i=e.slice(o,a),l=new Map;for(let f of i.matchAll(/([^\\s=<>/"\']+)\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')/g))l.set(f[1].toLowerCase(),f[2]??f[3]??"");let c=Xo(l.get("width")),d=Xo(l.get("height"));if(c!==null&&d!==null)return e;let m=(l.get("viewbox")??"").trim().split(/[\\s,]+/).map(Number),h=m.length===4&&m.every(Number.isFinite)&&m[2]>0&&m[3]>0?m[2]/m[3]:null;h!==null?c!==null?d=c/h:d!==null?c=d*h:(c=h>=1?zo:zo*h,d=c/h):(c=c??300,d=d??150);let u=i.replace(/\\s(?:width|height)\\s*=\\s*(?:"[^"]*"|\'[^\']*\')/gi,"").replace(/^<svg/i,`<svg width="${Yo(c)}" height="${Yo(d)}"`);return e.slice(0,o)+u+e.slice(a)}function Ml(e,t){return/svg/i.test(t)?!0:/^image\\//i.test(t)?!1:/\\.svg$/i.test(e.split(/[?#]/)[0])||/^data:image\\/svg/i.test(e)}async function Bl(e){let t=await fetch(e);if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.blob();if(Ml(e,r.type)){let o=Ll(await r.text());if(o!==null)return URL.createObjectURL(new Blob([o],{type:"image/svg+xml"}))}return URL.createObjectURL(r)}function jo(e,t){return new Promise(r=>{let o=new Image;t&&(o.crossOrigin="anonymous"),o.decoding="async",o.onload=()=>r(o),o.onerror=()=>r(null),o.src=e})}var Vo=new Map;function Qo(e){let t=Vo.get(e);return t||(t=Bl(e).then(r=>jo(r,!1),()=>jo(e,!0)).then(r=>(r||console.warn("[Graph] Could not load the image for a node:",e),r)),Vo.set(e,t)),t}function kl(e,t,r){let o=e.map((h,u)=>u).sort((h,u)=>(t[u]??0)-(t[h]??0)),a=new Array(e.length).fill(0),i=new Array(e.length).fill(0),l=0,c=0,d=0,m=0;for(let h of o){let u=e[h]??0,f=t[h]??0;l>0&&l+u>r&&(c+=d,l=0,d=0),a[h]=l,i[h]=c,l+=u,d=Math.max(d,f),m=Math.max(m,l)}return{x:a,y:i,width:m,height:c+d}}var Pl=/[^-\u2010\u2013\u2014/\\\\_.:+&]+[-\u2010\u2013\u2014/\\\\_.:+&]*|[-\u2010\u2013\u2014/\\\\_.:+&]+/g;function Il(e){if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){let t=new Intl.Segmenter(void 0,{granularity:"grapheme"}).segment(e);return Array.from(t,r=>r.segment)}return Array.from(e)}function Jo(e,t,r){let o=[],a=[],i=0;for(let l of e){let c=a.length>0&&l.spaced?r+l.width:l.width;a.length>0&&i+c>t?(o.push(a),a=[l],i=l.width):(a.push(l),i+=c)}return a.length>0&&o.push(a),o}function Nl(e,t,r){if(!(t>0)||r(e)<=t)return[e];let o=[];for(let l of e.split(/\\s+/)){if(l==="")continue;let c=[];if(r(l)<=t)c.push(l);else for(let d of l.match(Pl)??[l])r(d)<=t?c.push(d):c.push(...Il(d));c.forEach((d,m)=>o.push({text:d,width:r(d),spaced:m===0}))}if(o.length===0)return[e];let a=r(" "),i=Jo(o,t,a);if(i.length>1){let l=0,c=0;for(let h of o)l+=h.width,c=Math.max(c,h.width);let d=Math.max(c,l/i.length),m=t;for(let h=0;h<20&&m-d>.25;h++){let u=(d+m)/2,f=Jo(o,u,a);f.length<=i.length?(i=f,m=u):d=u}}return i.map(l=>l.map((c,d)=>d>0&&c.spaced?" "+c.text:c.text).join(""))}var ur=4;function Zo(e,t,r,o,a,i=2,l=0){let c=document.createElement("canvas"),d=c.getContext("2d");if(!d)throw new Error("2D canvas unavailable for graph labels");let m=Math.min(4,Math.max(1,i)*Math.max(o,1)),h=null;for(;;){let u=t*m;d.font=`${u}px ${r}`;let f=d.measureText("Mg"),v=f.fontBoundingBoxAscent||u*.8,g=f.fontBoundingBoxDescent||u*.25,F=Math.ceil(v+g),x=Math.min(F,Math.ceil(u*1.2)),R=b=>d.measureText(b).width;h??(h=e.map(b=>Nl(b,l*m,R)));let T=h.map(b=>b.map(D=>Math.ceil(R(D)))),C=T.map(b=>Math.max(0,...b)),y=h.map(b=>F+(b.length-1)*x),w=kl(C.map(b=>b+2*ur),y.map(b=>b+2*ur),a);if((w.width>a||w.height>a)&&m>.25){m*=.75;continue}c.width=H(w.width,1,a),c.height=H(w.height,1,a),d.font=`${u}px ${r}`,d.fillStyle="#fff",d.textBaseline="alphabetic";let E=h.map((b,D)=>{let L=(w.x[D]??0)+ur,S=(w.y[D]??0)+ur,N=C[D]??0,$=y[D]??0;return b.forEach((A,B)=>{let Y=Math.round((N-(T[D]?.[B]??N))/2);d.fillText(A,L+Y,S+B*x+v)}),{u0:L/c.width,v0:S/c.height,u1:(L+N)/c.width,v1:(S+$)/c.height,w:N/m,h:$/m}});return{canvas:c,rects:E}}}var or={arrows:!1,textFadeThreshold:0,labelWidth:10,nodeSize:1,linkThickness:1,imageSize:2,organic:!0,organicStyle:"cells",cellSize:10,organicBlend:1,organicGlow:.25,lens:"auto",lensMagnification:5,lensReach:50,lensPull:.4,lensLinkPull:.5,lensLinkPullRadius:100,lensInset:24,lensHideScale:.9,lensLabelRadius:160,lensSmoothing:.7,lensTransition:400,lensSpread:20,nodeSpacing:40,lensEdgePan:60,hoverLinkSlack:14,hoverShift:1,hoverEdgeBias:1,hoverFade:250,hoverDelay:200},ea={centreForce:.52,repelForce:10,linkForce:1,linkDistance:250,hoverRestHold:1e3,hoverFocusHold:2e3,hoverSettleFade:1e3};function tu(e){return(Math.pow(.01,1-H(e,0,1))-.01)/(1-.01)}function ta(e){return-Math.max(1,Math.pow(Math.max(0,e),3))}function na(e,t){return t*Math.min(6+3*Math.sqrt(Math.max(0,e)),40)}function ra(e,t){return H(Math.log2(e)+1-t,0,1)}function aa(e){let{data:t,externalLinks:r,slug:o,depth:a,removeTags:i,nodeSize:l}=e,c=e.hideTags===!0,d=e.showTags&&!c,m=D=>c&&D!==o&&D.startsWith("tags/"),h=[],u=new Set,f=new Set,v=new Set([...t.keys()].filter(D=>!m(D)));function g(D,L){let S=D+`\n`+L;D===L||u.has(S)||(u.add(S),h.push({source:D,target:L}))}t.forEach((D,L)=>{if(v.has(L)){for(let S of D.links??[]){let N=gt(S);v.has(N)&&g(L,N)}if(d)for(let S of D.tags??[]){if(i.includes(S))continue;let N=gt("tags/"+S);f.add(N),g(L,N)}}});let F=new Map;for(let D in r){let L=gt(D);if(v.has(L))for(let S of r[D]??[])!S||typeof S.url!="string"||(F.has(S.url)||F.set(S.url,S.text||S.url),g(L,S.url))}let x=new Map;for(let D of h)x.set(D.source,(x.get(D.source)??0)+1),x.set(D.target,(x.get(D.target)??0)+1);let R=new Set;if(a>=0){let D=[o],L=new Set([o]);for(let S=0;S<=a&&D.length>0;S++){let N=[];for(let $ of D){R.add($);for(let A of h)A.source===$&&!L.has(A.target)&&(L.add(A.target),N.push(A.target)),A.target===$&&!L.has(A.source)&&(L.add(A.source),N.push(A.source))}D=N}}else v.forEach(D=>R.add(D)),f.forEach(D=>R.add(D)),F.forEach((D,L)=>R.add(L));let T=e.linkImages??{},C=e.imageSize??1,y=D=>{let L=Object.prototype.hasOwnProperty.call(T,D)?T[D]:void 0;return typeof L=="string"&&L!==""?L:void 0},w=[],E=new Map;R.forEach(D=>{let L=F.has(D),S=!L&&D.startsWith("tags/"),N=L?F.get(D)??D:S?"#"+D.substring(5):t.get(D)?.title||D,$=y(D),A=na(x.get(D)??0,l),B={id:D,text:N,external:L,tag:S,radius:$?A*C:A};$&&(B.image=$),w.push(B),E.set(D,B)});let b=[];for(let D of h){let L=E.get(D.source),S=E.get(D.target);L&&S&&b.push({source:L,target:S})}return{nodes:w,links:b,linkKeys:u}}function ia(e,t,r,o){return e*(1-t*Math.max(r,o))}function Gl(e,t){if(t.size===0)return[e];let r=[],o=[];for(let a of e)(t.has(a.id)?r:o).push(a);return[r,o].filter(a=>a.length>0)}function ua(e,t,r){let o=e.map(i=>t.size===0||t.has(i.source.id)===t.has(i.target.id)),a=new Map;return e.forEach((i,l)=>{o[l]&&(a.set(i.source.id,(a.get(i.source.id)??0)+1),a.set(i.target.id,(a.get(i.target.id)??0)+1))}),e.map((i,l)=>o[l]?r/Math.min(a.get(i.source.id)??1,a.get(i.target.id)??1):0)}function oa(e){let t=[],r=null,o=Math.random,a=[];function i(){a=(r??[t]).map(c=>{let d=e();return d.initialize?.(c,o),d})}let l=(c=>{for(let d of a)d(c)});return l.initialize=(c,d)=>{t=c,d&&(o=d),i()},l.setGroups=c=>{r=c,i()},l}function Ul(e){let t=[],r=new Set,o=null,a=(i=>{let l=e*i;for(let c of t){let d=o!==null&&r.has(c.id)?o:null;c.vx=(c.vx??0)+((d?d[0]:0)-(c.x??0))*l,c.vy=(c.vy??0)+((d?d[1]:0)-(c.y??0))*l}});return a.initialize=i=>{t=i},a.setFocus=(i,l)=>{r=i,o=i.size>0&&l&&Number.isFinite(l[0])&&Number.isFinite(l[1])?l:null},a}function nu(e,t,r){return e>t?r>0?1-Se(t,t+r,e):0:1}function Ol(){let e=[],t=new Set,r=1,o=1,a=(i=>{if(!(r===1&&o===1))for(let l of e){let c=t.has(l.id)?r:o;l.vx=(l.vx??0)*c,l.vy=(l.vy??0)*c}});return a.initialize=i=>{e=i},a.setFactors=(i,l,c)=>{t=i,r=H(l,0,1),o=H(c,0,1)},a}function la(e,t,r,o){let a=[],i=(l=>{if(t())for(let c of a){let[d,m]=r(c);d!==0&&(c.vx=(c.vx??0)+d*e),m!==0&&(c.vy=(c.vy??0)+m*e)}});return i.initialize=l=>{a=l},i.outside=(l=0)=>{if(!t())return!1;for(let c of a){let[d,m]=r(c);if(o(d,m,l))return!0}return!1},i}function Wl(e=.25){let t=new Set,r=null,o=[0,0],i=la(e,()=>r!==null,l=>{if(o[0]=0,o[1]=0,!r||l.fx!=null||!t.has(l.id))return o;let c=l.x??0,d=l.y??0;return o[0]=H(c,r[0],r[2])-c,o[1]=H(d,r[1],r[3])-d,o},(l,c,d)=>Math.abs(l)>d||Math.abs(c)>d);return i.setBounds=(l,c)=>{t=l,r=l.size>0&&c&&c.every(Number.isFinite)&&c[0]<=c[2]&&c[1]<=c[3]?c:null},i}function Hl(){let e=new Set,t=(r=>{e.forEach(o=>{o.vx=0,o.vy=0})});return t.setStill=r=>{e=r},t}function Xl(e,t,r){let a=r*r,i=[],l=null,c=Math.random,d=null,m=0,h=()=>(c()-.5)*1e-6;function u(g){let F=0;if(g.length){let x=0,R=0,T=0;for(let C=0;C<4;C++){let y=g[C],w=y?Math.abs(y.value):0;y&&w&&(F+=y.value,x+=w,R+=w*y.x,T+=w*y.y)}g.x=R/x,g.y=T/x}else{let x=g;g.x=g.data.x??0,g.y=g.data.y??0;do F+=t;while(x=x.next)}g.value=F}function f(g,F,x,R){if(!g.value||!d)return!0;let T=g.x-(d.x??0),C=g.y-(d.y??0),y=R-F,w=T*T+C*C;if(y*y/.81<w)return T===0&&(T=h(),w+=T*T),C===0&&(C=h(),w+=C*C),w<a&&(w=Math.sqrt(a*w)),d.vx=(d.vx??0)+T*g.value*m/w,d.vy=(d.vy??0)+C*g.value*m/w,!0;if(g.length)return!1;T===0&&(T=h(),w+=T*T),C===0&&(C=h(),w+=C*C),w<a&&(w=Math.sqrt(a*w));let E=g;do{let b=t*m/w;d.vx=(d.vx??0)+T*b,d.vy=(d.vy??0)+C*b}while(E=E.next);return!1}let v=(g=>{if(l){m=g;for(let F of i)d=F,l.visit(f);d=null}});return v.initialize=(g,F)=>{F&&(c=F)},v.setNodes=(g,F)=>{i=F.length>0?g:[],l=F.length>0?e.quadtree(F,x=>x.x??0,x=>x.y??0).visitAfter(u):null},v}function sa(e,t){let{inner:r,spacing:o}=t;if(!(e>=1)||!(o>0)||!Number.isFinite(r+t.shown+o))return[];let a=Math.max(r,0),i=Math.max(t.shown,a),l=f=>Math.max(1,Math.floor(t.fits(f))||0);if(l(i)>=e){let f=a,v=i;if(l(f)>=e)return[{radius:f,count:e}];for(let g=0;g<30;g++){let F=(f+v)/2;l(F)>=e?v=F:f=F}return[{radius:v,count:e}]}let c=f=>{let v=t.next?t.next(f):NaN;return Math.max(f+o,Number.isFinite(v)?v:0)},d=[i];for(;;){let f=d[d.length-1];if(c(a)>f)break;let v=a,g=f;for(let F=0;F<30;F++){let x=(v+g)/2;c(x)<=f?v=x:g=x}d.push(v)}let m=[],h=e;for(let f=d.length-1;f>=0&&h>0;f--){let v=Math.min(h,l(d[f]));m.push({radius:d[f],count:v}),h-=v}let u=Math.max(i+o,t.hidden||0);for(;h>0;){let f=Math.min(h,Math.max(1,Math.floor(2*Math.PI*u/o)));m.push({radius:u,count:f}),h-=f,u+=o}return m}function ca(e,t,r){let o=new Map,a=t.length;if(a===0)return o;let i=e.x??0,l=e.y??0,c=t.map(g=>({id:g.id,theta:Math.atan2((g.y??0)-l,(g.x??0)-i)})).sort((g,F)=>g.theta-F.theta),d=r.filter(g=>g>0),m=d.reduce((g,F)=>g+F,0),h=[];d.forEach((g,F)=>{for(let x=0;x<g;x++)h.push({at:(x+(F+.5)/d.length)/g,ring:F})});for(let g=m;g<a;g++)h.push({at:(g-m+.5)/Math.max(a-m,1),ring:d.length-1});h.sort((g,F)=>g.at-F.at);let u=0,f=0;c.forEach((g,F)=>{let x=2*Math.PI*h[F].at;u+=Math.cos(g.theta-x),f+=Math.sin(g.theta-x)});let v=Math.hypot(u,f)>1e-9?Math.atan2(f,u):0;return c.forEach((g,F)=>{o.set(g.id,{angle:v+2*Math.PI*h[F].at,ring:Math.max(h[F].ring,0)})}),o}function zl(e=.1){let t=null,r=null,o=[],a=[0,0],l=la(e,()=>t!==null&&r!==null,c=>{a[0]=0,a[1]=0;let d=t&&r&&c.fx==null?r.get(c.id):void 0;if(!d||!t)return a;let m=o[d.ring]??o[0]??0;return a[0]=(t.x??0)+Math.cos(d.angle)*m-(c.x??0),a[1]=(t.y??0)+Math.sin(d.angle)*m-(c.y??0),a},(c,d,m)=>Math.hypot(c,d)>m);return l.setRing=(c,d,m)=>{let h=c&&d&&d.size>0&&m.length>0&&m.every(u=>Number.isFinite(u)&&u>=0);t=h?c:null,r=h?d:null,o=h?m:[]},l}function fa(e,t,r){let o=ua(t.links,new Set,r.linkStrength),a=e.forceLink(t.links).distance(r.linkDistance).strength((C,y)=>o[y]),i=oa(()=>e.forceManyBody().strength(r.chargeStrength).distanceMin(30)),l=Ul(r.centreStrength),c=new Set,d=oa(()=>e.forceCollide(C=>Math.max(60,C.radius)).strength(.5)),m=Xl(e,r.chargeStrength,30),h=Ol(),u=zl(),f=Wl(),v=Hl(),g=null,F=new Set,x=new Set,R=e.forceSimulation(t.nodes).force("charge",i).force("stillCharge",m).force("centre",l).force("link",a).force("collide",d).force("settle",h).force("ring",u).force("bounds",f).force("hold",v);function T(){let C=new Set;if(x.size>0)for(let b of t.nodes)x.has(b.id)&&!c.has(b.id)&&b.fx==null&&C.add(b);let y=C.size>0?t.nodes.filter(b=>!C.has(b)):t.nodes,w=Gl(y,F);i.setGroups(w),d.setGroups(w);let E=F.size>0?y.filter(b=>!F.has(b.id)):y;m.setNodes(E,[...C]),v.setStill(C),o=ua(t.links,F,r.linkStrength),C.size>0&&t.links.forEach((b,D)=>{C.has(b.source)&&C.has(b.target)&&(o[D]=0)}),a.strength((b,D)=>o[D])}return R.isolate=(C,y=!0)=>{c=C,l.setFocus(c,null),h.setFactors(c,1,1),f.setBounds(c,g);let w=y?C:new Set;x.size===0&&w.size===F.size&&[...w].every(E=>F.has(E))||(F=w,T())},R.freeze=C=>{let y=C??new Set;y.size===0&&x.size===0||(x=y,T())},R.focusCentre=C=>{l.setFocus(c,C)},R.settle=(C,y)=>{h.setFactors(c,C,y)},R.focusBounds=C=>{g=C,f.setBounds(c,g)},R.focusOutOfBounds=(C=0)=>f.outside(C),R.focusRing=(C,y,w)=>{u.setRing(C,y,w)},R.focusOffRing=(C=0)=>u.outside(C),R}function nn(e){return Math.min(e.margin,e.width/2,e.height/2)}function ha(e,t,r){let o=nn(e);return[H(t,o,e.width-o),H(r,o,e.height-o)]}function pa(e,t,r){let o=nn(e),a=1/0;return t>1e-9?a=Math.min(a,(e.width-o-e.cx)/t):t<-1e-9&&(a=Math.min(a,(e.cx-o)/-t)),r>1e-9?a=Math.min(a,(e.height-o-e.cy)/r):r<-1e-9&&(a=Math.min(a,(e.cy-o)/-r)),Math.max(a,1e-6)}function va(e,t){return Math.max(e==="focus"?.05:1,t)}function Da(e){return va(e.mode,e.magnification)}var ru={m:1,a:0};function ga(e){let t=e.mode==="focus"?e.mix:null;return!t||!(t.amount>0)?null:(ru.m=va(e.mode,t.magnification),ru.a=Math.min(1,t.amount),ru)}function ar(e,t){return t>1?1+(t-1)/e:e*t/((e-1)*t+1)}function da(e,t){return t>1?1+(t-1)*e:t/(e-(e-1)*t)}function ma(e,t,r){if(e<1)return Math.pow(e,t-1);if(t>1)return Math.sqrt(r/t/e);let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function Yl(e,t){return e*t/((e-1)*t+1)}function jl(e,t,r){let o=(e-1)*t+1;return Math.sqrt(e/(o*o)*(r/t))}function rn(e,t,r,o={x:0,y:0,scale:1}){let a=Da(e),i=ga(e),l=t-e.cx,c=r-e.cy,d=Math.hypot(l,c);if(d<1e-9){let g=F=>F<1?1/F:F;return o.x=e.cx,o.y=e.cy,o.scale=i?ve(g(a),g(i.m),i.a):g(a),o}let m=l/d,h=c/d,u=pa(e,m,h),f=d/u,v;if(e.mode==="focus"){if(v=ar(a,f),o.scale=ma(a,f,v),i){let g=ar(i.m,f);v=ve(v,g,i.a),o.scale=ve(o.scale,ma(i.m,f,g),i.a)}}else v=Yl(a,f),o.scale=jl(a,f,v);return o.x=e.cx+m*v*u,o.y=e.cy+h*v*u,o}function ir(e,t,r){let o=Da(e),a=t-e.cx,i=r-e.cy,l=Math.hypot(a,i);if(l<1e-9)return[e.cx,e.cy];let c=a/l,d=i/l,m=pa(e,c,d),h,u=ga(e);if(u){let f=l/m,v=0,g=f>1?da(Math.max(o,u.m),f):1;for(let F=0;F<50;F++){let x=(v+g)/2;ve(ar(o,x),ar(u.m,x),u.a)<f?v=x:g=x}h=(v+g)/2}else if(e.mode==="focus")h=da(o,l/m);else{let f=o>1?o/(o-1)*.999999999:1/0,v=Math.min(l/m,f);h=v/(o-(o-1)*v)}return[e.cx+c*h*m,e.cy+d*h*m]}function Cn(e,t){return!(e>1+1e-9)||!(t>0)?1:H((Math.pow(e/t,2/3)-1)/(e-1),0,1)}function _a(e,t){let r=nn(e),o=H(t,0,1);return[e.cx-o*Math.max(e.cx-r,0),e.cy-o*Math.max(e.cy-r,0),e.cx+o*Math.max(e.width-r-e.cx,0),e.cy+o*Math.max(e.height-r-e.cy,0)]}function uu(e){return 2/3*e}function Fa(e,t){return t>0?Se(uu(t),t,e):1}function lr(e,t,r,o,a,i){let l=Math.max(r-e,0,e-a),c=Math.max(o-t,0,t-i);return Math.hypot(l,c)}function ou(e,t){return e<=0?1:t>0?Math.max(0,1-e/t):0}var Vl=.7;function ba(e,t){return t>0?1-Se(Vl*t,t,e):1}function xa(e){return Math.min(16,.25*e)}function au(e,t,r,o=1){if(!(r>0)||!(o>0))return e;let a=H(t/r,-1,1);return e*t>=0?o>1?e*(1+(o-1)*a*a):e:e*Math.max(0,1-o*a*a)}var un=`\nuniform vec2 u_size;   // canvas size in CSS pixels\nvec4 toClip(vec2 px) {\n  vec2 clip = px / u_size * 2.0 - 1.0;\n  return vec4(clip.x, -clip.y, 0.0, 1.0);\n}`;var ya=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in float a_type;\nlayout(location = 2) in vec4 a_seg;\nlayout(location = 3) in vec2 a_radii;\nlayout(location = 4) in vec3 a_color;\nlayout(location = 5) in vec2 a_vis;\nlayout(location = 6) in float a_opacity;\n${un}\nuniform float u_pad;   // margin around each shape\nout vec2 v_world;\nflat out float v_type;\nflat out vec4 v_seg;\nflat out vec2 v_radii;\nflat out vec3 v_color;\nflat out vec2 v_vis;\nflat out float v_opacity;\nvoid main() {\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  float extent = max(a_radii.x, a_radii.y) + u_pad;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-4 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  // A box around the segment (or around the disc when a == b), padded on every side.\n  vec2 world = (a + b) * 0.5 + dir * a_corner.x * (len * 0.5 + extent) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_world = world;\n  v_type = a_type;\n  v_seg = a_seg;\n  v_radii = a_radii;\n  v_color = a_color;\n  v_vis = a_vis;\n  v_opacity = a_opacity;\n}`,Ea=`#version 300 es\nprecision highp float;\nin vec2 v_world;\nflat in float v_type;\nflat in vec4 v_seg;\nflat in vec2 v_radii;\nflat in vec3 v_color;\nflat in vec2 v_vis;\nflat in float v_opacity;\nuniform float u_blend;  // smoothing distance k, CSS pixels\nuniform float u_edge;   // link half-width at its thinnest, CSS pixels\nlayout(location = 0) out vec4 outColor;\nlayout(location = 1) out vec4 outOpacity;\nvoid main() {\n  vec2 p = v_world;\n  float d;\n  float vis = v_vis.x;\n  if (v_type < 0.5) {\n    d = length(p - v_seg.xy) - v_radii.x;\n  } else {\n    vec2 pa = p - v_seg.xy;\n    vec2 ba = v_seg.zw - v_seg.xy;\n    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);\n    // Flared at both ends, pinched to the link width in the middle, like a stretched membrane.\n    float flare = pow(abs(2.0 * h - 1.0), 3.0);\n    float r = u_edge + (max(mix(v_radii.x, v_radii.y, h), u_edge) - u_edge) * flare;\n    d = length(pa - ba * h) - r;\n    vis = mix(v_vis.x, v_vis.y, h);\n  }\n  float x = d / u_blend;\n  if (x > ${7 .toFixed(1)}) discard;\n  // Clamping the interior keeps the half-float sum from overflowing; deep inside is solid anyway.\n  // Scaling the weight by visibility pulls the surface in smoothly as a node shrinks away.\n  float w = vis * v_opacity * exp(-max(x, -4.0)) * (1.0 - smoothstep(${5 .toFixed(1)}, ${7 .toFixed(1)}, x));\n  // Each shape has one solid colour; they only mix where shapes meet.\n  outColor = vec4(v_color * w, w);\n  outOpacity = vec4(v_opacity * w, 0.0, 0.0, 0.0);\n}`,Aa=`#version 300 es\nprecision highp float;\nconst vec2 verts[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));\nvoid main() {\n  gl_Position = vec4(verts[gl_VertexID], 0.0, 1.0);\n}`;function Ca(e){return`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nprecision highp usampler2D;\nuniform sampler2D u_field;\nuniform sampler2D u_opacity;\nuniform vec2 u_canvas;  // canvas size in device pixels\nuniform float u_blend;  // CSS pixels\nuniform float u_dpr;   // device pixels per CSS pixel\nuniform float u_glow;\n${e?`${Sa}\nuniform usampler2D u_first;   // nearest cell at each pixel, 1-based; 0 for none\nuniform usampler2D u_second;  // next nearest\nuniform vec2 u_size;          // canvas size in CSS pixels\nuniform float u_wall;         // half the width of a wall, CSS pixels\nuniform vec4 u_wallTint;      // colour a wall is mixed towards, and how far\nuniform float u_reach;        // CSS pixels past its cells that a wall fades out by`:""}\nout vec4 outColor;\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / u_canvas;\n  vec4 acc = texture(u_field, uv);\n  if (acc.a < 1e-6) {\n    outColor = vec4(0.0);\n    return;\n  }\n  float d = -u_blend * log(acc.a);\n  vec3 col = acc.rgb / acc.a;\n  float fill = clamp(0.5 - d * u_dpr, 0.0, 1.0);\n  // How far inside the edge: of the membrane, and of a cell.\n  float inside = -d;\n  float film = 0.0;\n${e?`  ivec2 texels = textureSize(u_first, 0);\n  ivec2 at = min(ivec2(uv * vec2(texels)), texels - 1);\n  uint first = texelFetch(u_first, at, 0).r;\n  uint second = texelFetch(u_second, at, 0).r;\n  if (first != 0u && second != 0u) {\n    vec2 p = u_size * vec2(uv.x, 1.0 - uv.y);\n    vec4 a = cellAt(first);\n    vec4 b = cellAt(second);\n    vec2 qa = p - a.xy;\n    vec2 qb = p - b.xy;\n    float separation = distance(a.xy, b.xy);\n    if (separation > 1e-3) {\n      // Power distances differ by 2 * separation per pixel across the wall. A pixel within a\n      // texel of the wall may be on the far side of it from the cell its texel found nearest, so\n      // the distance is taken either side.\n      float wall = abs(dot(qb, qb) - b.z * b.z - dot(qa, qa) + a.z * a.z) / (2.0 * separation);\n      // Walls fade out away from their cells, before the passes that find them stop.\n      float beyond = max(length(qa) - a.z, length(qb) - b.z);\n      float fade = 1.0 - smoothstep(0.5 * u_reach, u_reach, beyond);\n      inside = min(inside, wall + (1.0 - fade) * 1e3);\n      film = fade * clamp((u_wall - wall) * u_dpr + 0.5, 0.0, 1.0);\n    }\n  }\n`:""}  // A slightly darker rim gives the membrane some body; the core keeps the node\'s own colour.\n  col *= mix(0.86, 1.0, sqrt(clamp(inside / (1.5 * u_blend), 0.0, 1.0)));\n${e?`  // A wall is a thin film between two cells: darker on a dark theme, the page colour on a light one.\n  col = mix(col, u_wallTint.rgb, u_wallTint.a * film * fill);\n`:""}  // Soft halo just outside the surface, fading with distance.\n  float halo = u_glow * exp(-max(d, 0.0) / u_blend) * (1.0 - fill);\n  float opacity = clamp(texture(u_opacity, uv).r / acc.a, 0.0, 1.0);\n  float alpha = (fill + halo) * opacity;\n  outColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);\n}`}var lt=2048,Sa=`\nuniform sampler2D u_cells;\nvec4 cellAt(uint id) {\n  int i = int(id) - 1;\n  return texelFetch(u_cells, ivec2(i % ${lt}, i / ${lt}), 0);\n}`,Ra=`#version 300 es\nprecision highp float;\nprecision highp sampler2D;\nlayout(location = 0) in vec2 a_corner;\n${un}\n${Sa}\nuniform float u_reach;\nout vec2 v_world;\nflat out vec3 v_cell;\nflat out uint v_id;\nvoid main() {\n  v_id = uint(gl_InstanceID) + 1u;\n  vec4 c = cellAt(v_id);\n  vec2 world = c.xy + a_corner * (c.z + u_reach);\n  gl_Position = toClip(world);\n  v_world = world;\n  v_cell = c.xyz;\n}`,Ta=`#version 300 es\nprecision highp float;\nprecision highp usampler2D;\nin vec2 v_world;\nflat in vec3 v_cell;\nflat in uint v_id;\nuniform usampler2D u_first;  // the first pass\'s result\nuniform float u_skipFirst;   // 1 in the second pass\nuniform float u_reach;\nuniform float u_depthScale;  // maps power distances into the depth range\nlayout(location = 0) out uint outId;\nvoid main() {\n  vec2 q = v_world - v_cell.xy;\n  float d2 = dot(q, q);\n  float extent = v_cell.z + u_reach;\n  if (d2 > extent * extent) discard;\n  if (u_skipFirst > 0.5 && texelFetch(u_first, ivec2(gl_FragCoord.xy), 0).r == v_id) discard;\n  gl_FragDepth = clamp(0.5 + (d2 - v_cell.z * v_cell.z) * u_depthScale, 0.0, 1.0);\n  outId = v_id;\n}`,wa=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_seg;\nlayout(location = 2) in vec4 a_color;\n${un}\nuniform float u_halfWidth;  // CSS pixels\nuniform float u_aa;         // CSS pixels per device pixel\nout float v_across;\nflat out float v_halfWidth;\nflat out vec4 v_color;\nvoid main() {\n  // Lines thinner than a device pixel are drawn a pixel wide and fainter instead.\n  float hw = max(u_halfWidth, 0.5 * u_aa);\n  float extent = hw + u_aa;\n  vec2 a = a_seg.xy;\n  vec2 b = a_seg.zw;\n  vec2 dir = b - a;\n  float len = length(dir);\n  dir = len > 1e-6 ? dir / len : vec2(1.0, 0.0);\n  vec2 nrm = vec2(-dir.y, dir.x);\n  vec2 world = mix(a, b, a_corner.x * 0.5 + 0.5) + nrm * a_corner.y * extent;\n  gl_Position = toClip(world);\n  v_across = a_corner.y * extent;\n  v_halfWidth = hw;\n  v_color = vec4(a_color.rgb, a_color.a * u_halfWidth / hw);\n}`,La=`#version 300 es\nprecision highp float;\nin float v_across;\nflat in float v_halfWidth;\nflat in vec4 v_color;\nuniform float u_aa;\nout vec4 outColor;\nvoid main() {\n  float coverage = clamp((v_halfWidth - abs(v_across)) / u_aa + 0.5, 0.0, 1.0);\n  float a = v_color.a * coverage;\n  outColor = vec4(v_color.rgb * a, a);\n}`,Ma=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_local;\nlayout(location = 1) in vec4 a_tipDir;\nlayout(location = 2) in float a_size;\nlayout(location = 3) in vec4 a_color;\n${un}\nflat out vec4 v_color;\nvoid main() {\n  vec2 dir = a_tipDir.zw;\n  vec2 perp = vec2(-dir.y, dir.x);\n  gl_Position = toClip(a_tipDir.xy + a_size * (a_local.x * dir + a_local.y * perp));\n  v_color = a_color;\n}`,Ba=`#version 300 es\nprecision highp float;\nflat in vec4 v_color;\nout vec4 outColor;\nvoid main() {\n  outColor = vec4(v_color.rgb * v_color.a, v_color.a);\n}`,ka=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;\nlayout(location = 1) in vec4 a_shape;   // centre x, centre y, radius, kind\nlayout(location = 2) in vec3 a_fill;\nlayout(location = 3) in vec3 a_stroke;\nlayout(location = 4) in vec3 a_style;   // stroke width, alpha, image dimming\nlayout(location = 5) in float a_image;  // image layer; -1 without one\n${un}\nuniform float u_aa;\nout vec2 v_local;\nflat out vec2 v_shape;  // radius, kind\nflat out vec3 v_fill;\nflat out vec3 v_stroke;\nflat out vec3 v_style;\nflat out float v_image;\nvoid main() {\n  float extent = a_shape.z + 0.5 * a_style.x + 2.0 * u_aa;\n  v_local = a_corner * extent;\n  gl_Position = toClip(a_shape.xy + v_local);\n  v_shape = a_shape.zw;\n  v_fill = a_fill;\n  v_stroke = a_stroke;\n  v_style = a_style;\n  v_image = a_image;\n}`,Pa=`#version 300 es\nprecision highp float;\nprecision highp sampler2DArray;\nin vec2 v_local;\nflat in vec2 v_shape;\nflat in vec3 v_fill;\nflat in vec3 v_stroke;\nflat in vec3 v_style;\nflat in float v_image;\nuniform float u_aa;\nuniform sampler2DArray u_images;  // one premultiplied image per layer\nout vec4 outColor;\nvoid main() {\n  vec2 p = v_local;\n  float r = v_shape.x;\n  float d = v_shape.y < 0.5\n    ? length(p) - r\n    : (abs(p.x) + abs(p.y) - r) * 0.70710678;\n  float hw = 0.5 * v_style.x;\n  float outer = clamp(0.5 - (d - hw) / u_aa, 0.0, 1.0);\n  float inner = clamp(0.5 - (d + hw) / u_aa, 0.0, 1.0);\n  // Sampled before any discard or branch, so mipmapping sees every pixel of the quad. The node\'s\n  // centre is the layer\'s centre.\n  vec2 uv = clamp(p / max(r, 1e-3) * 0.5 + 0.5, 0.0, 1.0);\n  vec4 img = texture(u_images, vec3(uv, max(v_image, 0.0)));\n  if (outer <= 0.0) discard;\n  vec3 fill = v_fill;\n  if (v_image >= 0.0) {\n    fill = mix(img.rgb + v_fill * (1.0 - img.a), v_fill, v_style.z);\n  }\n  vec3 col = fill * inner + v_stroke * (outer - inner);\n  outColor = vec4(col, outer) * v_style.y;\n}`,Ia=`#version 300 es\nprecision highp float;\nlayout(location = 0) in vec2 a_corner;  // 0..1\nlayout(location = 1) in vec4 a_rect;    // top-left x, y, width, height (CSS pixels)\nlayout(location = 2) in vec4 a_uv;      // u0, v0, u1, v1\nlayout(location = 3) in float a_alpha;\n${un}\nout vec2 v_uv;\nout vec2 v_pos;\nflat out float v_alpha;\nvoid main() {\n  v_pos = a_rect.xy + a_corner * a_rect.zw;\n  gl_Position = toClip(v_pos);\n  v_uv = mix(a_uv.xy, a_uv.zw, a_corner);\n  v_alpha = a_alpha;\n}`,Na=`#version 300 es\nprecision highp float;\nin vec2 v_uv;\nin vec2 v_pos;\nflat in float v_alpha;\nuniform sampler2D u_atlas;\nuniform vec3 u_color;\nuniform vec4 u_clip;  // centre x, y, radius, feather (CSS pixels); radius 0 cuts nothing\nout vec4 outColor;\nvoid main() {\n  // A negative alpha marks a label the clip doesn\'t cut off (a pinned one).\n  float a = texture(u_atlas, v_uv).a * abs(v_alpha);\n  if (u_clip.z > 0.0 && v_alpha > 0.0) {\n    // No text past the label radius: fade out over the feather band just inside it.\n    a *= 1.0 - smoothstep(u_clip.z - u_clip.w, u_clip.z, distance(v_pos, u_clip.xy));\n  }\n  if (a <= 0.0) discard;\n  outColor = vec4(u_color * a, a);\n}`;var _t=class{constructor(t,r=64){$n(this,"stride",t);$n(this,"data");$n(this,"count",0);this.data=new Float32Array(t*r)}reset(){this.count=0}alloc(){let t=this.count*this.stride;if(t+this.stride>this.data.length){let r=new Float32Array(this.data.length*2);r.set(this.data),this.data=r}return this.count++,t}view(){return this.data.subarray(0,this.count*this.stride)}},Sn=13,lu=4,su=8,cu=9,fu=14,du=9,Ha=0,mu=1,Ne=.001,$l=.8,Kl=5,ql=10,Ql=.15,Jl=[0,0,0,.25];function Zl(e){return Zr(e.light)>Zr(e.dark)?[...e.light,1]:Jl}var hu=24;function Xa(e,t,r=0){if(e.count===0)return null;let o=e.data,a=1/0,i=1/0,l=-1/0,c=-1/0;for(let d=0;d<e.count*Sn;d+=Sn){let m=Math.max(o[d+5],o[d+6],r)+t;a=Math.min(a,Math.min(o[d+1],o[d+3])-m),l=Math.max(l,Math.max(o[d+1],o[d+3])+m),i=Math.min(i,Math.min(o[d+2],o[d+4])-m),c=Math.max(c,Math.max(o[d+2],o[d+4])+m)}return[a,i,l,c]}var es=0,Ga=1,Ua=2,ts=3;function iu(){return{glow:0,field:new _t(Sn),cells:new _t(lu),lines:new _t(su),arrows:new _t(cu),nodes:new _t(fu)}}function pu(){return{membrane:null,lineHalfWidth:0,labelColor:[0,0,0],labelClip:[0,0,0],layers:[iu(),iu(),iu()],labels:new _t(du)}}function Pt(e){return Math.sqrt(Math.min(e,2))}var ns={hideScale:0,labelRadius:0};function rs(e){let r=e*e-1;return Math.max(0,1+(1.70158+1)*r*r*r+1.70158*r*r)}function za(e,t,r,o=ns){let a=Pt(t.k);for(let i of e){let l=i.screen;rn(r,(i.sim.x??0)*t.k+t.x,(i.sim.y??0)*t.k+t.y,l),l.visibility=Fa(l.scale,o.hideScale),l.scale*=a,l.labelRange=ba(Math.hypot(l.x-r.cx,l.y-r.cy),o.labelRadius);let c=i.reveal??1;c<1&&(l.visibility*=Se(0,1,c),i.revealPop&&(l.scale*=rs(c)))}}function vu(e){return e<=1?e:Math.sqrt(e)}function Ya(e,t,r,o,a=new Map){if(a.clear(),!(o>0))return a;for(let i of e){if(i.screen.visibility<=Ne)continue;let l=Math.hypot(i.screen.x-t,i.screen.y-r)-Ft(i);l>=o||a.set(i.sim.id,1-Se(0,o,l))}return a}function Du(e,t,r){let o=new Set;for(let a of t)a.active=r!==null&&(a.source.sim.id===r||a.target.sim.id===r),a.active&&(o.add(a.source.sim.id),o.add(a.target.sim.id));r!==null&&o.add(r);for(let a of e)a.active=o.has(a.sim.id);return o}function ja(e,t,r){let o=!1,a=i=>{let l=i.active?1:0,c=It(i.highlight??0,l,r);i.highlight=c,c!==l&&(o=!0)};for(let i of e)a(i);for(let i of t)a(i);return o}function It(e,t,r){return r<1?e<t?Math.min(t,e+r):Math.max(t,e-r):t}function on(e){return e.highlight===void 0?e.active?1:0:Se(0,1,e.highlight)}function us(e,t){let r=1-H(t,0,1);return e?[0,r,1]:[r<1-Ne?1:0,r,0]}function Ft(e){return e.sim.radius*e.screen.scale}function gu(e,t,r){return e.screen.visibility<.5?!1:Math.hypot(t-e.screen.x,r-e.screen.y)<Ft(e)+4}function Va(e,t,r,o=()=>!0){let a=null,i=1/0;for(let l of e){if(!o(l)||!gu(l,t,r))continue;let c=Math.hypot(t-l.screen.x,r-l.screen.y);c<i&&(a=l,i=c)}return a}function _u(e,t,r,o=null){return o&&gu(o,t,r)?o:Va(e,t,r)}function os(e,t,r,o,a,i){let l=a-r,c=i-o,d=l*l+c*c,m=d>0?H(((e-r)*l+(t-o)*c)/d,0,1):0;return Math.hypot(e-(r+m*l),t-(o+m*c))}function as(e,t,r){let o=1/0;for(let a of e){if(!a.active)continue;let i=a.source.screen,l=a.target.screen;i.visibility<.5&&l.visibility<.5||(o=Math.min(o,os(t,r,i.x,i.y,l.x,l.y)))}return o}function $a(e,t,r,o,a,i){return!a||!(i>0)||gu(a,r,o)||!(as(t,r,o)<=i)?_u(e,r,o,a):Va(e,r,o,l=>l.active&&l!==a)??a}function Ka(e,t=pu()){let{nodes:r,links:o,hoveredId:a,options:i,palette:l}=e,c=H(e.hoverAmount??(a!==null?1:0),0,1),d=y=>t.layers[y.active?Ua:Ga],m=(y,w)=>{let E=us(y.active,on(y));for(let b=0;b<ts;b++){let D=E[b];D>Ne&&w(t.layers[b],D)}};t.labelColor=l.dark;let h=e.labelClip;t.labelClip=h&&h.radius>0?[h.x,h.y,h.radius]:[0,0,0];for(let y of t.layers)y.field.reset(),y.cells.reset(),y.lines.reset(),y.arrows.reset(),y.nodes.reset();t.labels.reset();let u=$l*c,f=y=>i.focusOnHover?u*(1-on(y)):0,v=nr(l.lightgray,l.light,u),g=nr(l.gray,l.light,u),F=(y,w,E)=>kt(y,w,v,l.gray,on(E)),x=(y,w,E)=>kt(y,w,g,l.gray,on(E));if(i.organic){let y=i.organicStyle==="cells"?"cells":"goo";t.membrane={style:y,blend:Kl*i.organicBlend,edgeWidth:Math.max(i.linkThickness,.5)/2,wall:Zl(l)},t.lineHalfWidth=0,t.layers[es].glow=0,t.layers[Ga].glow=i.organicGlow,t.layers[Ua].glow=0;let w=y==="cells",E=w?Math.max(0,i.cellSize??ql):0,b=nr(l.lightgray,l.gray,.3);for(let D of r){let L=D.screen.visibility;if(L<=Ne)continue;let S=f(D),N=Ft(D)+E;m(D,($,A)=>{let B=$.field.alloc(),Y=$.field.data;if(Y[B]=0,Y[B+1]=D.screen.x,Y[B+2]=D.screen.y,Y[B+3]=D.screen.x,Y[B+4]=D.screen.y,Y[B+5]=N,Y[B+6]=N,Y[B+10]=L,Y[B+11]=L,Y[B+12]=A,!w){kt(Y,B+7,D.stroke,l.light,S);return}kt(Y,B+7,v,b,on(D));for(let Re=0;Re<3;Re++){let st=ve(D.stroke[Re],l.light[Re],S);Y[B+7+Re]=ve(Y[B+7+Re],st,Ql)}let te=$.cells.alloc(),he=$.cells.data;he[te]=D.screen.x,he[te+1]=D.screen.y,he[te+2]=N*L,he[te+3]=0})}for(let D of o){if(!D.drawLine)continue;let L=D.source,S=D.target;L.screen.visibility<=Ne&&S.screen.visibility<=Ne||m(D,({field:N},$)=>{let A=N.alloc(),B=N.data;B[A]=1,B[A+1]=L.screen.x,B[A+2]=L.screen.y,B[A+3]=S.screen.x,B[A+4]=S.screen.y,B[A+5]=Ft(L)*.55,B[A+6]=Ft(S)*.55,F(B,A+7,D),B[A+10]=L.screen.visibility,B[A+11]=S.screen.visibility,B[A+12]=$})}}else if(t.membrane=null,t.lineHalfWidth=i.linkThickness/2,i.linkThickness>0)for(let y of o){if(!y.drawLine)continue;let w=Math.min(y.source.screen.visibility,y.target.screen.visibility);if(w<=Ne)continue;let E=d(y).lines,b=E.alloc(),D=E.data;D[b]=y.source.screen.x,D[b+1]=y.source.screen.y,D[b+2]=y.target.screen.x,D[b+3]=y.target.screen.y,F(D,b+4,y),D[b+7]=w}if(i.arrows){let y=2*Math.sqrt(i.linkThickness);for(let w of o){let E=w.source.screen,b=w.target.screen,D=Math.min(E.visibility,b.visibility);if(D<=Ne)continue;let L=b.x-E.x,S=b.y-E.y,N=Math.hypot(L,S),$=Ft(w.target)+1;if(!(N>$+4*y))continue;let A=L/N,B=S/N,Y=d(w).arrows,te=Y.alloc(),he=Y.data;he[te]=b.x-A*$,he[te+1]=b.y-B*$,he[te+2]=A,he[te+3]=B,he[te+4]=y,x(he,te+5,w),he[te+8]=D}}let R=a===null?void 0:r.find(y=>y.sim.id===a);for(let y of r)y!==R&&Oa(d(y).nodes,y,f(y),l.light);R&&Oa(d(R).nodes,R,f(R),l.light);let T=H(e.labelOpacity??1,0,1);if(T<=Ne&&!r.some(y=>(y.labelPin??0)>Ne))return t;let C=e.fadeHiddenLabels===!0;for(let y of r)y!==R&&Wa(t,y,i,c,T,e.bounds,C);return R&&Wa(t,R,i,c,T,e.bounds,C),t}function Oa(e,t,r,o){let a=t.screen.visibility;if(a<=Ne)return;let i=Ft(t),l=e.alloc(),c=e.data;c[l]=t.screen.x,c[l+1]=t.screen.y,c[l+2]=i,c[l+3]=t.shape,kt(c,l+4,t.fill,o,r),kt(c,l+7,t.stroke,o,r),c[l+10]=i*t.strokeFactor,c[l+11]=a,c[l+12]=r,c[l+13]=qa(t)?t.imageLayer:-1}function qa(e){return e.imageLayer!=null&&e.imageLayer>=0}function Wa(e,t,r,o,a,i,l=!1){if(qa(t))return;let c=on(t),d=H(t.labelPin??0,0,1)*(1-o*(1-c)),m=vu(t.screen.scale),h=c<1&&o<1?ra(t.screen.scale,r.textFadeThreshold)*t.screen.visibility*(1-o):0,u=Math.max(t.screen.labelRange*a*ve(h,l?t.screen.visibility:1,c),d*t.screen.visibility);if(u<=Ne)return;let f=Math.max(c,d),v=f>0?ve(m,Math.max(m,1),f):m;is(e,t,v,u,i,d>Ne)}function is(e,t,r,o,a,i=!1){let l=t.label;if(!l||l.w<=0)return;let c=l.w*r,d=l.h*r,m=Ft(t),h=t.screen.x-c/2,u=t.screen.y+m+5*r;if(a){if(!i&&(t.screen.x+m<0||t.screen.y+m<0||t.screen.x-m>a.width||t.screen.y-m>a.height))return;let R=a.padding;h=H(h,R,Math.max(R,a.width-R-c)),u+d>a.height-R&&(u=t.screen.y-m-5*r-d),u=Math.max(u,R)}let[f,v,g]=e.labelClip;if(!i&&g>0&&lr(f,v,h,u,h+c,u+d)>=g)return;let F=e.labels.alloc(),x=e.labels.data;x[F]=h,x[F+1]=u,x[F+2]=c,x[F+3]=d,x[F+4]=l.u0,x[F+5]=l.v0,x[F+6]=l.u1,x[F+7]=l.v1,x[F+8]=i?-o:o}var ti=2,ss=1,cs=new Uint32Array(4),fs=new Float32Array([1]),Qa=5,Ja=["u_size"];function ds(e,t,r){let o=e.createProgram();if(!o)throw new Error("could not create a WebGL program");let a=[];for(let[i,l]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,r]]){let c=e.createShader(i);if(!c)throw new Error("could not create a WebGL shader");e.shaderSource(c,l),e.compileShader(c),e.attachShader(o,c),a.push(c)}return e.linkProgram(o),{program:o,shaders:a}}function ms(e,t,r){return t?r.every(o=>e.getProgramParameter(o.program,t.COMPLETION_STATUS_KHR)):!0}function hs(e,t){for(let r of t)if(!e.getProgramParameter(r.program,e.LINK_STATUS)&&!e.isContextLost()){let o=r.shaders.map(a=>e.getShaderInfoLog(a)).filter(Boolean);throw new Error("shader failed to compile or link: "+[e.getProgramInfoLog(r.program),...o].join(`\n`))}for(let r of t){for(let o of r.names)r.u[o]=e.getUniformLocation(r.program,o);for(let o of r.shaders)e.deleteShader(o);r.shaders=[]}}function Za(e,t,r,o){let a=[];function i(E){let b=e.createBuffer();return e.bindBuffer(e.ARRAY_BUFFER,b),e.bufferData(e.ARRAY_BUFFER,new Float32Array(E),e.STATIC_DRAW),a.push(b),b}let l=i([-1,-1,1,-1,-1,1,1,1]),c=i([0,0,1,0,0,1,1,1]),d=i([0,0,-4,-2,-3,0,0,0,-3,0,-4,2]),m=[];function h(E,b,D){let{program:L,shaders:S}=ds(e,E,b),N={program:L,vao:e.createVertexArray(),u:{},names:D,shaders:S};return m.push(N),N}function u(E,b){e.bindVertexArray(E),e.bindBuffer(e.ARRAY_BUFFER,b),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0)}function f(E,b,D,L,S,N){let $=h(E,b,[...Ja,...N]);u($.vao,D);let A=e.createBuffer();a.push(A),e.bindBuffer(e.ARRAY_BUFFER,A);for(let[B,Y,te]of S)e.enableVertexAttribArray(B),e.vertexAttribPointer(B,Y,e.FLOAT,!1,L*4,te*4),e.vertexAttribDivisor(B,1);return e.bindVertexArray(null),{...$,instances:A}}let v=f(wa,La,l,su,[[1,4,0],[2,4,4]],["u_halfWidth","u_aa"]),g=f(Ma,Ba,d,cu,[[1,4,0],[2,1,4],[3,4,5]],[]),F=f(ka,Pa,l,fu,[[1,4,0],[2,3,4],[3,3,7],[4,3,10],[5,1,13]],["u_aa","u_images"]),x=f(Ia,Na,c,du,[[1,4,0],[2,4,4],[3,1,8]],["u_atlas","u_color","u_clip"]),R=e.createTexture();e.bindTexture(e.TEXTURE_2D,R),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);let T=e.createTexture();e.bindTexture(e.TEXTURE_2D_ARRAY,T),e.texImage3D(e.TEXTURE_2D_ARRAY,0,e.RGBA,1,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,e.NEAREST);function C(E,b=e.NEAREST){let D=e.createTexture();return e.bindTexture(e.TEXTURE_2D,D),e.texStorage2D(e.TEXTURE_2D,1,E,t,r),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,b),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,b),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),D}function y(){let E=[C(e.R32UI),C(e.R32UI)],b=e.createRenderbuffer();e.bindRenderbuffer(e.RENDERBUFFER,b),e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,t,r);let D=!0,L=E.map(N=>{let $=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,$),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,b),D&&(D=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE),$});if(e.bindFramebuffer(e.FRAMEBUFFER,null),!D){for(let N of L)e.deleteFramebuffer(N);for(let N of E)e.deleteTexture(N);return e.deleteRenderbuffer(b),null}let S=h(Ra,Ta,[...Ja,"u_cells","u_first","u_skipFirst","u_reach","u_depthScale"]);return u(S.vao,l),e.bindVertexArray(null),{pass:S,ids:E,fbos:L,depth:b,data:[]}}let w=null;if(o&&e.getExtension("EXT_color_buffer_float")){let E=C(e.RGBA16F,e.LINEAR),b=C(e.R16F,e.LINEAR),D=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,D),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,E,0),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT1,e.TEXTURE_2D,b,0),e.drawBuffers([e.COLOR_ATTACHMENT0,e.COLOR_ATTACHMENT1]);let L=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE;if(e.bindFramebuffer(e.FRAMEBUFFER,null),L){let S=f(ya,Ea,l,Sn,[[1,1,0],[2,4,1],[3,2,5],[4,3,7],[5,2,10],[6,1,12]],["u_pad","u_blend","u_edge"]),N=o==="cells"?y():null,$=["u_field","u_opacity","u_canvas","u_blend","u_dpr","u_glow"];N&&$.push("u_cells","u_first","u_second","u_size","u_wall","u_wallTint","u_reach");let A=h(Aa,Ca(!!N),$);w={field:S,fbo:D,texture:E,opacity:b,composite:A,cells:N}}else e.deleteFramebuffer(D),e.deleteTexture(E),e.deleteTexture(b)}return{buffers:a,programs:m,unchecked:!0,membrane:w,line:v,arrow:g,node:F,label:x,atlas:R,images:T}}function ei(e,t){for(let a of t.buffers)e.deleteBuffer(a);let r=t.membrane;for(let a of t.programs){e.deleteProgram(a.program),e.deleteVertexArray(a.vao);for(let i of a.shaders)e.deleteShader(i)}r&&(e.deleteFramebuffer(r.fbo),e.deleteTexture(r.texture),e.deleteTexture(r.opacity));let o=r?.cells;if(o){for(let a of o.fbos)e.deleteFramebuffer(a);for(let a of o.ids)e.deleteTexture(a);for(let a of o.data)a&&e.deleteTexture(a.texture);e.deleteRenderbuffer(o.depth)}e.deleteTexture(t.atlas),e.deleteTexture(t.images)}function ni(e,t,r,o,a){let i=Math.max(1,Math.round(t*o)),l=Math.max(1,Math.round(r*o)),c=Math.min(o,ss),d=Math.max(1,Math.round(t*c)),m=Math.max(1,Math.round(r*c));e.width=i,e.height=l,e.style.width=t+"px",e.style.height=r+"px";let h=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1});if(!h)return null;let u=h,f=u.getExtension("KHR_parallel_shader_compile"),v=Za(u,d,m,a),g=null,F=0,x=[],R=[],T=!1;function C(){!v||!g||(u.bindTexture(u.TEXTURE_2D,v.atlas),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),u.texImage2D(u.TEXTURE_2D,0,u.RGBA,u.RGBA,u.UNSIGNED_BYTE,g),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),u.generateMipmap(u.TEXTURE_2D),y(u.TEXTURE_2D))}function y(A){u.texParameteri(A,u.TEXTURE_MIN_FILTER,u.LINEAR_MIPMAP_LINEAR),u.texParameteri(A,u.TEXTURE_MAG_FILTER,u.LINEAR),u.texParameteri(A,u.TEXTURE_WRAP_S,u.CLAMP_TO_EDGE),u.texParameteri(A,u.TEXTURE_WRAP_T,u.CLAMP_TO_EDGE)}let w=1;function E(){let A=v;if(!A||F===0||x.length===0)return;R.length!==x.length&&(u.deleteTexture(A.images),A.images=u.createTexture(),u.bindTexture(u.TEXTURE_2D_ARRAY,A.images),w=Math.floor(Math.log2(F))+1,u.texStorage3D(u.TEXTURE_2D_ARRAY,w,u.RGBA8,F,F,x.length),y(u.TEXTURE_2D_ARRAY),R=x.map(()=>null)),u.bindTexture(u.TEXTURE_2D_ARRAY,A.images),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let B=!1;x.forEach((Y,te)=>{!Y||Y===R[te]||(u.texSubImage3D(u.TEXTURE_2D_ARRAY,0,0,0,te,F,F,1,u.RGBA,u.UNSIGNED_BYTE,Y),R[te]=Y,B=!0)}),u.pixelStorei(u.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),B&&u.generateMipmap(u.TEXTURE_2D_ARRAY)}function b(A){A.preventDefault(),v=null}function D(){if(!T)try{v=Za(u,d,m,a),R=[],C(),E(),$.onRestored?.()}catch(A){console.error("[Graph] Could not restore WebGL:",A)}}e.addEventListener("webglcontextlost",b),e.addEventListener("webglcontextrestored",D);function L(A,B){u.bindBuffer(u.ARRAY_BUFFER,A.instances),u.bufferData(u.ARRAY_BUFFER,B.view(),u.DYNAMIC_DRAW)}function S(A){u.useProgram(A.program),u.uniform2f(A.u.u_size??null,t,r)}function N(A,B,Y){if(!A.every(Number.isFinite))return[0,0,B,Y];let te=B/t,he=Y/r,Re=Math.max(0,Math.floor(A[0]*te)-1),st=Math.min(B,Math.ceil(A[2]*te)+1),Nt=Math.max(0,Math.floor(A[1]*he)-1),tt=Math.min(Y,Math.ceil(A[3]*he)+1);return st<=Re||tt<=Nt?null:[Re,Y-tt,st-Re,tt-Nt]}let $={get organicSupported(){return!!v?.membrane},maxTextureSize:Math.min(4096,u.getParameter(u.MAX_TEXTURE_SIZE)),maxImageLayers:Math.min(1024,u.getParameter(u.MAX_ARRAY_TEXTURE_LAYERS)),onRestored:null,setLabelAtlas(A){g=A,C()},setImages(A,B){A!==F&&(R=[]),F=A,x=B.slice(),E()},ready(){if(T||!v||u.isContextLost()||!v.unchecked)return!0;if(!ms(u,f,v.programs))return!1;v.unchecked=!1;try{hs(u,v.programs)}catch(A){throw ei(u,v),v=null,A}return!0},render(A){if(T||!v||u.isContextLost()||!$.ready())return;let B=v,Y=1/o;u.viewport(0,0,i,l),u.bindFramebuffer(u.FRAMEBUFFER,null),u.clearColor(0,0,0,0),u.clear(u.COLOR_BUFFER_BIT),u.enable(u.BLEND);let te=A.membrane,he=Math.max(te?.blend??0,.001);function Re(j,fe,Q){let Ge=Math.max(1,Math.ceil(Q.count/lt)),ie=j.data[fe];(!ie||ie.rows<Ge)&&(ie&&u.deleteTexture(ie.texture),ie={texture:u.createTexture(),rows:Math.max(Ge,2*(ie?.rows??0))},j.data[fe]=ie,u.bindTexture(u.TEXTURE_2D,ie.texture),u.texImage2D(u.TEXTURE_2D,0,u.RGBA32F,lt,ie.rows,0,u.RGBA,u.FLOAT,null),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MIN_FILTER,u.NEAREST),u.texParameteri(u.TEXTURE_2D,u.TEXTURE_MAG_FILTER,u.NEAREST)),u.bindTexture(u.TEXTURE_2D,ie.texture);let ge=Math.floor(Q.count/lt),ye=Q.count-ge*lt;if(ge>0&&u.texSubImage2D(u.TEXTURE_2D,0,0,0,lt,ge,u.RGBA,u.FLOAT,Q.data,0),ye>0){let we=ge*lt*lu;u.texSubImage2D(u.TEXTURE_2D,0,0,ge,ye,1,u.RGBA,u.FLOAT,Q.data,we)}return ie.texture}function st(j,fe,Q){let Ge=Re(j,Q,fe.cells),ie=j.pass;u.disable(u.BLEND),u.enable(u.DEPTH_TEST),u.depthFunc(u.LESS),S(ie),u.uniform1i(ie.u.u_cells??null,2),u.uniform1i(ie.u.u_first??null,3),u.uniform1f(ie.u.u_reach??null,hu),u.uniform1f(ie.u.u_depthScale??null,.5/(t+r)**2),u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,Ge),u.bindVertexArray(ie.vao);for(let ge of[0,1])u.bindFramebuffer(u.FRAMEBUFFER,j.fbos[ge]),u.clearBufferuiv(u.COLOR,0,cs),u.clearBufferfv(u.DEPTH,0,fs),fe.cells.count!==0&&(u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,j.ids[ge===0?1:0]),u.uniform1f(ie.u.u_skipFirst??null,ge),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,fe.cells.count));return u.disable(u.DEPTH_TEST),u.enable(u.BLEND),Ge}function Nt(j,fe,Q){if(!te)return;let Ge=7*he+2,ie=Xa(fe.field,Ge,te.edgeWidth),ge=ie&&N(ie,i,l),ye=ie&&N(ie,d,m);if(!ge||!ye)return;u.enable(u.SCISSOR_TEST),u.viewport(0,0,d,m),u.scissor(ye[0],ye[1],ye[2],ye[3]),u.bindFramebuffer(u.FRAMEBUFFER,j.fbo),u.clear(u.COLOR_BUFFER_BIT);let we=j.field;L(we,fe.field),S(we),u.uniform1f(we.u.u_pad??null,Ge),u.uniform1f(we.u.u_blend??null,he),u.uniform1f(we.u.u_edge??null,te.edgeWidth),u.blendFunc(u.ONE,u.ONE),u.bindVertexArray(we.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,fe.field.count);let je=j.cells,bt=je?st(je,fe,Q):null;u.bindFramebuffer(u.FRAMEBUFFER,null),u.viewport(0,0,i,l),u.scissor(ge[0],ge[1],ge[2],ge[3]),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA);let De=j.composite;u.useProgram(De.program),u.uniform2f(De.u.u_canvas??null,i,l),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,j.texture),u.uniform1i(De.u.u_field??null,0),u.activeTexture(u.TEXTURE1),u.bindTexture(u.TEXTURE_2D,j.opacity),u.uniform1i(De.u.u_opacity??null,1),u.uniform1f(De.u.u_blend??null,he),u.uniform1f(De.u.u_dpr??null,o),u.uniform1f(De.u.u_glow??null,fe.glow),je&&bt&&(u.activeTexture(u.TEXTURE2),u.bindTexture(u.TEXTURE_2D,bt),u.uniform1i(De.u.u_cells??null,2),u.activeTexture(u.TEXTURE3),u.bindTexture(u.TEXTURE_2D,je.ids[0]),u.uniform1i(De.u.u_first??null,3),u.activeTexture(u.TEXTURE4),u.bindTexture(u.TEXTURE_2D,je.ids[1]),u.uniform1i(De.u.u_second??null,4),u.uniform2f(De.u.u_size??null,t,r),u.uniform1f(De.u.u_wall??null,te.edgeWidth),u.uniform4f(De.u.u_wallTint??null,...te.wall),u.uniform1f(De.u.u_reach??null,hu)),u.bindVertexArray(De.vao),u.drawArrays(u.TRIANGLES,0,3),u.disable(u.SCISSOR_TEST)}function tt(j,fe){if(j.field.count>0&&B.membrane&&Nt(B.membrane,j,fe),u.blendFunc(u.ONE,u.ONE_MINUS_SRC_ALPHA),j.lines.count>0){let Q=B.line;L(Q,j.lines),S(Q),u.uniform1f(Q.u.u_halfWidth??null,A.lineHalfWidth),u.uniform1f(Q.u.u_aa??null,Y),u.bindVertexArray(Q.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,j.lines.count)}if(j.arrows.count>0){let Q=B.arrow;L(Q,j.arrows),S(Q),u.bindVertexArray(Q.vao),u.drawArraysInstanced(u.TRIANGLES,0,6,j.arrows.count)}if(j.nodes.count>0){let Q=B.node;L(Q,j.nodes),S(Q),u.uniform1f(Q.u.u_aa??null,Y),u.activeTexture(u.TEXTURE0+Qa),u.bindTexture(u.TEXTURE_2D_ARRAY,B.images),u.uniform1i(Q.u.u_images??null,Qa),u.bindVertexArray(Q.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,j.nodes.count)}}if(A.layers.forEach(tt),A.labels.count>0&&g){let j=B.label;L(j,A.labels),S(j),u.activeTexture(u.TEXTURE0),u.bindTexture(u.TEXTURE_2D,B.atlas),u.uniform1i(j.u.u_atlas??null,0);let fe=A.labelColor;u.uniform3f(j.u.u_color??null,fe[0],fe[1],fe[2]);let Q=A.labelClip;u.uniform4f(j.u.u_clip??null,Q[0],Q[1],Q[2],xa(Q[2])),u.bindVertexArray(j.vao),u.drawArraysInstanced(u.TRIANGLE_STRIP,0,4,A.labels.count)}u.bindVertexArray(null),u.disable(u.BLEND)},destroy(){T||(T=!0,e.removeEventListener("webglcontextlost",b),e.removeEventListener("webglcontextrestored",D),v&&!u.isContextLost()&&ei(u,v),v=null,u.getExtension("WEBGL_lose_context")?.loseContext(),e.remove())}};return $}var ri="static/graphExternalLinks",ui="static/graphConfig",oi="static/graphLinkImages";function ai(e,t){return{...e,...t,display:{...e.display,...t?.display},forces:{...e.forces,...t?.forces}}}(function(){var e=.0078125,t=8,r=.01,o=.1,a=1.8,i=1,l=.5,c=.5,d=.12,m=.02,h=1e3/60,u=1.5,f=.1,v=.05,g=8,F=.8;function x(E,b){return typeof E=="number"&&isFinite(E)?E:b}function R(E){var b=Array.isArray(E)?E[0]:E,D=Array.isArray(E)?E[1]:E;return b>0&&D>0?[b/2,D/2]:null}function T(){var E=Uo(),b=Jr();return b&&E.startsWith(b.replace(/^\\//,""))&&(E=E.slice(b.replace(/^\\//,"").length),E.startsWith("/")&&(E=E.slice(1))),E}function C(E){var b=document.querySelector(\'script[src="\'+E+\'"]\');return b?Promise.resolve():new Promise(function(D,L){var S=document.createElement("script");S.src=E,S.crossOrigin="anonymous",S.onload=D,S.onerror=L,document.head.appendChild(S)})}function y(E,b){E.textContent=b,E.style.display="flex",E.style.alignItems="center",E.style.justifyContent="center",E.style.color="var(--gray)",E.style.fontSize="0.9rem"}C("https://cdn.jsdelivr.net/npm/d3@7/dist/d3.min.js").then(function(){w()}).catch(function(E){console.error("[Graph] Failed to load libraries:",E);for(var b=document.querySelectorAll(".graph-container"),D=0;D<b.length;D++)y(b[D],"Graph could not load. Check your network connection.")});function w(){var E=window.d3;if(!E){console.error("[Graph] Libraries not loaded");return}var b="graph-visited",D="graph-hide-tags",L=!1;try{L=localStorage.getItem(D)==="true"}catch{}function S(k){L=k;try{localStorage.setItem(D,k?"true":"false")}catch{}}function N(){bu(),an()&&cr()}var $=\'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/><line class="graph-tags-toggle-slash" x1="3" y1="21" x2="21" y2="3"/></svg>\';function A(k,re){var O=document.createElement("button");O.type="button",O.className="graph-tags-toggle",O.innerHTML=$,O.setAttribute("aria-pressed",re?"true":"false"),O.setAttribute("aria-label","Hide tags"),O.title=re?"Show tags":"Hide tags",O.addEventListener("click",function(){S(!L),N()}),k.appendChild(O)}var B=new Map;function Y(k,re){return B.has(k)||B.set(k,fetch(tr(k+".json")).then(function(O){return O.ok?O.json():{}}).catch(function(O){return console.warn("[Graph] Could not load "+re+":",O),{}})),B.get(k)}function te(k){return/^https?:\\/\\//i.test(k)?k:tr(k)}function he(){return new Set(JSON.parse(localStorage.getItem(b)||"[]"))}function Re(k){var re=he();re.add(k),localStorage.setItem(b,JSON.stringify(Array.from(re)))}function st(k,re){if(!k)return re;var O=document.createElement("div");O.style.color=k,O.style.position="absolute",O.style.visibility="hidden",document.body.appendChild(O);var W=getComputedStyle(O).color;return O.remove(),W||re}function Nt(k){return!document.fonts||!document.fonts.load?Promise.resolve():Promise.race([document.fonts.load(k).catch(function(){}),new Promise(function(re){setTimeout(re,1500)})])}async function tt(k,re,O,W){var Gt=!!W;W=W||{};var Oe=gt(re);Oe===""&&(Oe="index");var fr=he();Oo(k);function nt(){return O!==void 0&&O!==Q}if(nt())return function(){};var Ee=JSON.parse(k.dataset.cfg||"{}");if(W.baseConfig==="global"||W.baseConfig==="local"){var li=await Y(ui,"the graph settings");if(nt())return function(){};var dr=li[W.baseConfig==="local"?"localGraph":"globalGraph"];dr&&typeof dr=="object"?Ee=ai(dr,Ee):console.warn("[Graph] No graph settings to start from; using the defaults.")}var rt=Ee.display||{},si=Ee.forces||{},ci=Ee.drag,ln=Ee.hover!==!1,xu=Ee.tapAction==="select",yu=x(Ee.scale,1),fi=x(Ee.fontSize,.6),di=!!Ee.focusOnHover;function le(n,s=-1/0,p=1/0){return H(x(rt[n],or[n]),s,p)}function Eu(n){return typeof rt[n]=="boolean"?rt[n]:or[n]}function xt(n){return x(si[n],ea[n])}var sn={organic:Eu("organic"),organicStyle:rt.organicStyle==="goo"||rt.organicStyle==="cells"?rt.organicStyle:or.organicStyle,cellSize:le("cellSize",0,60),organicBlend:le("organicBlend",.05,10),organicGlow:le("organicGlow",0,1),linkThickness:le("linkThickness",0),arrows:Eu("arrows"),textFadeThreshold:le("textFadeThreshold"),focusOnHover:di},mi=getComputedStyle(document.documentElement),Au=mi.getPropertyValue("--bodyFont").trim()||"sans-serif",mr=fi*15,hi=Nt(mr+"px "+Au),pi=Ee.showExternalLinks!==!1?Y(ri,"external links"):Promise.resolve({}),vi=Ee.showLinkImages!==!1?Y(oi,"link images"):Promise.resolve({}),hr;try{var Cu=await fetchData;hr=new Map;for(var Su in Cu)hr.set(gt(Su),Cu[Su])}catch(n){return console.error("[Graph] Error loading data:",n),function(){}}var Ru=!Gt&&!!Ee.showTags&&Ee.tagToggle!==!1,Tu=Ru&&L,Di=await pi||{},gi=await vi||{};if(nt())return function(){};for(var _e=aa({data:hr,externalLinks:Di,slug:Oe,depth:Ee.depth,showTags:!!Ee.showTags,hideTags:Tu,removeTags:Ee.removeTags||[],nodeSize:le("nodeSize",0),linkImages:gi,imageSize:le("imageSize",.5,5)}),yt=new Map,Tn=0;Tn<_e.nodes.length;Tn++)yt.set(_e.nodes[Tn].id,_e.nodes[Tn]);var Ve=null;if(Array.isArray(W.initial)&&(Ve=new Set(W.initial.filter(function(n){return yt.has(n)}))),W.positions)for(var wu in W.positions){var pr=yt.get(wu),cn=W.positions[wu];pr&&cn&&isFinite(cn[0])&&isFinite(cn[1])&&(pr.x=cn[0],pr.y=cn[1])}function ct(n){return Ve===null||Ve.has(n)}function _i(){return Ve===null?_e:{nodes:_e.nodes.filter(function(n){return Ve.has(n.id)}),links:_e.links.filter(function(n){return Ve.has(n.source.id)&&Ve.has(n.target.id)}),linkKeys:_e.linkKeys}}var Ut=Math.max(0,xt("linkDistance")),Fi={centreStrength:tu(xt("centreForce")),chargeStrength:ta(xt("repelForce")),linkStrength:tu(xt("linkForce")),linkDistance:Ut};if(await hi,nt())return function(){};var ut={};function Lu(){var n=getComputedStyle(document.documentElement);function s(p,_){return Wo(st(n.getPropertyValue(p).trim(),_))}ut.secondary=s("--secondary","#c792ea"),ut.tertiary=s("--tertiary","#82aaff"),ut.gray=s("--gray","#6c6c6c"),ut.lightgray=s("--lightgray","#d4d4d4"),ut.dark=s("--dark","#1a1a1a"),ut.light=s("--light","#f5f5f5")}Lu();var K=k.offsetWidth,q=k.offsetHeight||250,vr=Math.min(window.devicePixelRatio||1,ti),oe=document.createElement("canvas");oe.style.display="block",oe.style.touchAction="none",k.appendChild(oe);var We=null;try{We=ni(oe,K,q,vr,sn.organic?sn.organicStyle:null)}catch(n){console.error("[Graph] Could not set up WebGL2:",n)}if(!We)return oe.remove(),y(k,"The graph needs WebGL2, which this browser doesn\'t support."),function(){};sn.organic=sn.organic&&We.organicSupported,Ru&&A(k,Tu);var ae=rt.lens==="focus"||rt.lens==="scroll"?rt.lens:window.matchMedia&&window.matchMedia("(pointer: coarse)").matches?"scroll":"focus",wn=ln&&ae==="focus",Dr=le("lensMagnification",1,16),Be=Dr,gr=le("lensReach",0),_r=le("lensPull",0,.9),Mu=gr>0?1-_r:1,Bu=le("lensTransition",0),Et=le("lensSpread",0,200),ku=le("nodeSpacing",0,1e3),Pu=le("lensEdgePan",0,1e3),bi=le("hoverLinkSlack",0),Iu=le("hoverShift",0,4),Nu=le("hoverEdgeBias",0,8),xi=le("hoverFade",0),Gu=le("hoverDelay",0),yi=Math.max(0,xt("hoverRestHold")),Ei=Math.max(0,xt("hoverFocusHold")),Uu=Math.max(0,xt("hoverSettleFade")),Ou=le("lensLinkPull",0,.9),Ai=le("lensLinkPullRadius",0),Ci=Math.min(.9,Ou*a),fn=le("lensInset",0,Math.min(K,q)/3),Ot={hideScale:le("lensHideScale",0,1),labelRadius:le("lensLabelRadius",0)},Si=1-le("lensSmoothing",0,.95),Fr=Cn(Be,i),Ri=!(window.matchMedia&&window.matchMedia("(hover: none)").matches),At=!1,Ln=0,Wu=Zo(_e.nodes.map(function(n){return n.text}),mr,Au,vr,We.maxTextureSize,vu(Be*Pt(2)),le("labelWidth",0)*mr);We.setLabelAtlas(Wu.canvas);function br(n){var s=ut[n.tint];n.stroke=s,n.fill=n.hollow||n.imageLayer!=null?ut.light:s}for(var Mn=[],He=new Map,Bn=0;Bn<_e.nodes.length;Bn++){var ot=_e.nodes[Bn],Hu=ot.tag||ot.external,xr={sim:ot,screen:{x:0,y:0,scale:1,visibility:0,labelRange:1},shape:ot.external?mu:Ha,tint:ot.id===Oe||ot.external?"secondary":fr.has(ot.id)||ot.tag?"tertiary":"gray",hollow:Hu,fill:null,stroke:null,strokeFactor:Hu?.25:0,label:Wu.rects[Bn],active:!1,highlight:0,labelPin:0,reveal:1};br(xr),Mn.push(xr),He.set(ot.id,xr)}for(var Wt=Mn.filter(function(n){return!!n.sim.image}).slice(0,We.maxImageLayers),yr=0,Er=0;Er<Wt.length;Er++)yr=Math.max(yr,Wt[Er].sim.radius);var Xu=Ko(yr*Be*Pt(2),vr,Wt.length),Ar=Wt.map(function(){return null}),kn=!1;Wt.forEach(function(n,s){Qo(te(n.sim.image)).then(function(p){if(!(xn||!p)){var _=qo(p,Xu,{shape:n.shape===mu?"diamond":"disc",ring:d});_&&(Ar[s]=_,kn=!0,Zt())}})});function Ti(){We.setImages(Xu,Ar),Wt.forEach(function(n,s){Ar[s]&&(n.imageLayer=s,n.strokeFactor=d,br(n))})}for(var Pn=0,Cr=0;Cr<_e.nodes.length;Cr++)Pn=Math.max(Pn,_e.nodes[Cr].radius);var wi=_e.links.map(function(n){var s=_e.linkKeys.has(n.target.id+`\n`+n.source.id);return{source:He.get(n.source.id),target:He.get(n.target.id),drawLine:!(s&&n.source.id.localeCompare(n.target.id)<0),active:!1,highlight:0}}),Ht,Fe,Te,ke;function zu(){Ht=_i(),Fe=Ht.nodes,Te=Mn.filter(function(n){return ct(n.sim.id)}),ke=wi.filter(function(n){return ct(n.source.sim.id)&&ct(n.target.sim.id)})}var J,Yu,Xt,In,Sr;function ju(){J=fa(E,Ht,Fi),J.stop(),Yu=J.force("link"),Xt=Ht.links.map(function(){return Ut}),In=Xt.slice(),Sr=!0,pt=null,bn=!0}zu(),ju();var U={mode:ae,width:K,height:q,margin:fn,cx:K/2,cy:q/2,magnification:ae==="focus"?1:Be,mix:ae==="focus"?{magnification:Be,amount:0}:null},dn=[K/2,q/2],ft=1,$e=null,zt=ae==="focus"?0:1,Yt=zt,mn=new Map,Ct=!0,I={k:1,x:K/2,y:q/2},hn=!0,Ae=null,pe=[0,0],be=null,jt=null,pn=!1;function St(){for(var n={minX:1/0,minY:1/0,maxX:-1/0,maxY:-1/0},s=0;s<Fe.length;s++){var p=Fe[s];p.x<n.minX&&(n.minX=p.x),p.x>n.maxX&&(n.maxX=p.x),p.y<n.minY&&(n.minY=p.y),p.y>n.maxY&&(n.maxY=p.y)}return n}function Vt(){var n=St();return isFinite(n.minX)?[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]:[0,0]}function Li(n){return Math.min(Pn*Pt(n),Math.min(K,q)/8)}function Vu(n,s){var p=2*(fn+Math.min(s,Math.min(K,q)/8)),_=Math.max(K-p,1)/Math.max(n.maxX-n.minX,1),M=Math.max(q-p,1)/Math.max(n.maxY-n.minY,1);return H(Math.min(_,M,1)*yu,e,t)}function Mi(n){if(!(ku>0)||Fe.length<2)return 0;var s=Math.max(n.maxX-n.minX,1)*Math.max(n.maxY-n.minY,1),p=Math.min(ku/Math.sqrt(s/Fe.length),1)*yu;return H(p,e,t)}function Nn(n,s,p,_,M){var P=Math.max(_/2-fn-Li(M),1)/M;return p-s<=2*P?(s+p)/2:H(n,s+P,p-P)}function Rr(n,s){return jt?[Nn(jt[0],n.minX,n.maxX,K,s),Nn(jt[1],n.minY,n.maxY,q,s)]:[(n.minX+n.maxX)/2,(n.minY+n.maxY)/2]}function Tr(){return[(K/2-I.x)/I.k,(q/2-I.y)/I.k]}var $u=!!W.stableFit;function Bi(n){var s=Math.max(K/2-fn,1),p=Math.max(q/2-fn,1);return{minX:Math.min(isFinite(n.minX)?n.minX:0,-s),minY:Math.min(isFinite(n.minY)?n.minY:0,-p),maxX:Math.max(isFinite(n.maxX)?n.maxX:0,s),maxY:Math.max(isFinite(n.maxY)?n.maxY:0,p)}}function wr(){var n=St();if($u&&(n=Bi(n)),!isFinite(n.minX))return pn=!1,{k:1,x:K/2,y:q/2};var s=Vu(n,0);s=Vu(n,Pn*Pt(s));var p=Mi(n);pn=p>s,pn&&(s=p);var _=ae==="scroll"&&Ae?Ae:Rr(n,s);return{k:s,x:K/2-s*_[0],y:q/2-s*_[1]}}function Ku(n,s,p){return n<p?-Se(0,1,(p-n)/p):n>s-p?Se(0,1,(n-(s-p))/p):0}function ki(n){if(!(Pu>0)||!pn||!Ce||!At||Ie)return!1;var s=Math.min(Pu,Math.min(K,q)/3),p=Ku(Ce[0],K,s),_=Ku(Ce[1],q,s);if(p===0&&_===0)return!1;var M=F*Math.min(K,q)*n/1e3/Math.max(I.k,1e-9),P=jt||Tr(),G=St(),X=[Nn(P[0]+p*M,G.minX,G.maxX,K,I.k),Nn(P[1]+_*M,G.minY,G.maxY,q,I.k)];return jt=X,Math.abs(X[0]-P[0])+Math.abs(X[1]-P[1])>1e-9}function Pi(n){var s=hn?1:eu(Si,n),p=hn?1:n/Bu,_=!1,M=.15;if($e&&($e.t=hn?1:It($e.t,1,n/$e.ms),Ii(ve($e.from,$e.to,Se(0,1,$e.t))),$e.t>=1&&($e=null,Me&&Hn()),_=!0),hn)I=wr(),_=!0;else if(ae==="scroll"){if(be&&!Z){var P=Ae||Vt(),G=qu(be.at()),X=ve(P[0],G[0],s),z=ve(P[1],G[1],s);Ae=[X,z],Math.hypot(G[0]-X,G[1]-z)*I.k*Be<.5&&(Ae=be.release?null:G,be.hold||(be=null))}var ne=Me||Pe?I.k:ve(I.k,wr().k,M),ee=Ae||Vt();_=Gn(ne,K/2-ne*ee[0],q/2-ne*ee[1])}else{var V=ki(n);if(se||at()&&!Ie||Pe){if(V){var ue=Rr(St(),I.k);_=Gn(I.k,K/2-I.k*ue[0],q/2-I.k*ue[1])}}else{var ce=wr(),xe=ve(I.k,ce.k,M);if(jt){var Ue=Rr(St(),xe);_=Gn(xe,K/2-xe*Ue[0],q/2-xe*Ue[1])}else _=Gn(xe,ve(I.x,ce.x,M),ve(I.y,ce.y,M))}}if(ae==="focus"){var vt=ha(U,dn[0],dn[1]),En=se?1:s,Do=ve(U.cx,vt[0],En),go=ve(U.cy,vt[1],En),Vn=ve(U.magnification,ft,s);(Math.abs(Vn-ft)<.001||zt>=1)&&(Vn=ft);var _o=It(zt,Yt,p);(Math.abs(Do-U.cx)>.01||Math.abs(go-U.cy)>.01||_o!==zt||Vn!==U.magnification)&&(_=!0),U.cx=Do,U.cy=go,zt=_o,U.magnification=Vn,U.mix.amount=Se(0,1,zt)}else if(!Z&&(pe[0]!==0||pe[1]!==0)){Qu(pe[0]*n,pe[1]*n);var Fo=Math.pow(.94,n/16);pe[0]*=Fo,pe[1]*=Fo,Math.hypot(pe[0],pe[1])<.01&&(pe=[0,0]),_=!0}var al=!Ri||At||Z?1:0,bo=It(Ln,al,p);return bo!==Ln&&(_=!0),Ln=bo,hn=!1,_}function Ii(n){Be=n,Fr=Cn(n,i),U.mix?U.mix.magnification=n:U.magnification=n}function Gn(n,s,p){var _=Math.abs(n-I.k)>I.k*1e-4||Math.abs(s-I.x)>.01||Math.abs(p-I.y)>.01;return I={k:n,x:s,y:p},_}function qu(n){var s=St();return isFinite(s.minX)?[H(n[0],s.minX,s.maxX),H(n[1],s.minY,s.maxY)]:n}function Qu(n,s){Ae||(Ae=Vt());var p=1/(I.k*Be),_=[Ae[0]-n*p,Ae[1]-s*p];Ae=qu(_),Ae[0]!==_[0]&&(pe[0]=0),Ae[1]!==_[1]&&(pe[1]=0)}function Rt(n,s){var p=ir(U,n,s);return[(p[0]-I.x)/I.k,(p[1]-I.y)/I.k]}var Le=null,vn=[],Xe=!0,Z=null,se=null,Un=!1,Ke=!1,qe=null,$t=new Set,Qe=null,dt=new Set,Me=null,Ce=null,Je=null,On=0,Lr=!1,Mr=0,Dn=null,Ju=0,Kt=0,Tt=null;We.onRestored=de;function qt(){return Le!==null&&He.get(Le)||null}function at(){return Ke?qe!==null&&He.get(qe)||null:qt()}function Ni(){return Ke?$t:dt}function Zu(n){for(var s=new Set([n]),p=0;p<ke.length;p++){var _=ke[p];_.source.sim.id===n?s.add(_.target.sim.id):_.target.sim.id===n&&s.add(_.source.sim.id)}return s}function Br(){var n=at();Je=n&&isFinite(n.sim.x)&&isFinite(n.sim.y)?[n.sim.x,n.sim.y]:null,Hn(),gn(),Qt(.2),de()}function kr(n){n!==qe&&(qe=n,$t=n===null?new Set:Zu(n),Br())}function eo(){Ke&&(Ke=!1,qe=null,$t=new Set,Br())}function Qt(n){J.alpha()<n&&J.alpha(n)}function gn(){var n=at(),s=se||(n?n.sim:null);Qe&&Qe!==s&&(Qe.fx=null,Qe.fy=null),s&&s!==Qe&&(s.fx=s.x,s.fy=s.y),Qe=s,J.isolate(n||se?Ni():new Set,!se),J.focusCentre(n||se?Je:null),J.alphaTarget(se?.3:n?.18:0),Mr=performance.now(),bn=!0}function Pr(){Dn=null,Kt&&(clearTimeout(Kt),Kt=0);var n=Tt;Tt=null,n&&n!==Qe&&n!==se&&n!==et&&(n.fx=null,n.fy=null)}function Ir(n){if(n===null||dt.has(n)||Gu<=0){var s=Dn!==null;ze(n),s&&(oe.style.cursor=wt(qt()));return}var p=performance.now();if(n!==Dn){Pr(),Dn=n,Ju=p;var _=He.get(n)||null;oe.style.cursor=wt(_),_&&_.sim.fx==null&&(Tt=_.sim,Tt.fx=Tt.x,Tt.fy=Tt.y)}var M=Ju+Gu-p;if(M<=0){ze(n);return}Kt||(Kt=setTimeout(function(){Kt=0,de()},M))}function ze(n){if(Pr(),n!==Le){Le=n,dt=Du(Te,ke,n);var s=qt();Je=s&&isFinite(s.sim.x)&&isFinite(s.sim.y)?[s.sim.x,s.sim.y]:null,ae==="scroll"&&n!==null&&!Ae&&(Ae=Vt()),Hn(),gn(),Qt(.2),ae==="focus"&&(oe.style.cursor=wt(qt())),de(),typeof W.onHover=="function"&&vn.push(n)}}function Gi(n,s){var p=K/2,_=q/2,M=au(s[0]-n[0],(n[0]+s[0])/2-p,p,Nu),P=au(s[1]-n[1],(n[1]+s[1])/2-_,_,Nu);if(!(M===0&&P===0)){var G=Rt(n[0],n[1]),X=Rt(n[0]+M,n[1]+P),z=(G[0]-X[0])*Iu,ne=(G[1]-X[1])*Iu;if(!(!isFinite(z)||!isFinite(ne)||z===0&&ne===0)){for(var ee=0;ee<Te.length;ee++)if(Te[ee].active){var V=Te[ee].sim;V.x+=z,V.y+=ne,V.fx!=null&&(V.fx+=z),V.fy!=null&&(V.fy+=ne)}Je&&(Je=[Je[0]+z,Je[1]+ne],J.focusCentre(Je)),Ct=!0,de()}}}function to(n){return!(typeof W.canOpen=="function"&&!W.canOpen(n))}function wt(n){return n&&to(n.sim.id)?"pointer":""}function no(n){to(n.id)&&(n.external?window.open(n.id,"_blank","noopener,noreferrer"):window.location.href=tr(n.id))}function Nr(n){var s=oe.getBoundingClientRect();return[n.clientX-s.left,n.clientY-s.top]}function Lt(n){return _u(Te,n[0],n[1],qt())}function Gr(n){var s=$a(Te,ke,n[0],n[1],qt(),bi);return s?s.sim.id:null}function Ui(){return Gr([U.cx,U.cy])}function ro(n){if(!(Z||n.pointerType==="mouse"&&n.button!==0)){Zt();var s=Nr(n);Ce=s,n.pointerType!=="touch"&&(At=!0);var p=Lt(s),_=Ke&&ae==="focus"&&n.pointerType!=="touch"&&!p;if(_||eo(),Z={id:n.pointerId,start:s,last:s,lastTime:n.timeStamp,startTime:n.timeStamp,moved:!1,stopsFling:ae==="scroll"&&Math.hypot(pe[0],pe[1])>m},pe=[0,0],oe.setPointerCapture)try{oe.setPointerCapture(n.pointerId)}catch{}ae==="focus"?(dn=s,Ie||(Yt=1,ft=Mu),p&&ci&&n.pointerType==="mouse"&&(se=p.sim,gn(),Qt(.3)),(ln||se)&&!_&&ze(p?p.sim.id:null)):(be=null,ln&&!xu&&(Un=!0),de())}}function uo(n){Zt();var s=Nr(n),p=Ce;if(Ce=s,!Z||n.pointerId!==Z.id){if(n.pointerType==="touch")return;At||de(),At=!0;var _=!1;if(Ke&&ae==="focus"){var M=Lt(s);if(!M||!dt.has(M.sim.id)){kr(M&&wn?M.sim.id:null),oe.style.cursor=wt(M);return}eo(),_=!0,wn||ze(null)}if(!wn){oe.style.cursor=wt(Lt(s));return}var P=Le;Ir(Gr(s)),p&&!_&&Le!==null&&Le===P&&Gi(p,s);return}var G=s[0]-Z.last[0],X=s[1]-Z.last[1],z=Math.max(n.timeStamp-Z.lastTime,1);Z.last=s,Z.lastTime=n.timeStamp,Math.hypot(s[0]-Z.start[0],s[1]-Z.start[1])>6&&(Z.moved=!0),ae==="focus"?dn=s:Z.moved&&(Qu(G,X),pe=[.7*pe[0]+.3*G/z,.7*pe[1]+.3*X/z]),de()}function Wn(n){if(!(!Z||n.pointerId!==Z.id)){Zt();var s=Nr(n),p=!Z.moved&&!Z.stopsFling&&n.timeStamp-Z.startTime<500;if(n.timeStamp-Z.lastTime>80&&(pe=[0,0]),se&&(se=null,gn()),Z=null,ae==="focus"&&n.pointerType!=="mouse"&&(Yt=0,ft=1),n.type==="pointerup"&&p){var _=Lt(s);if(ae==="scroll"&&xu){if(_&&_.sim.id===Le)no(_.sim);else if(Le!==null&&!(_&&dt.has(_.sim.id)))ze(null);else if(_){ze(_.sim.id);var M=_.sim;be={at:function(){return[M.x,M.y]},hold:!0}}else{ze(null);var P=Rt(s[0],s[1]);isFinite(P[0])&&isFinite(P[1])&&(be={at:function(){return P}})}be&&(pe=[0,0])}else _&&no(_.sim)}if(ae!=="scroll"&&(n.pointerType==="touch"||!ln)&&ze(null),!wn&&n.pointerType!=="touch"){var G=wt(Lt(s));G&&(oe.style.cursor=G)}de()}}function oo(n){Z||n.pointerType==="touch"||(Ce=null,At=!1,de(),ae==="scroll"?oe.style.cursor="":Ke?kr(null):Ir(null))}function ao(n){ae!=="focus"||n.pointerType==="touch"||Z&&n.pointerId===Z.id||(Jt=[n.clientX,n.clientY],io())}function io(){if(Jt){var n=oe.getBoundingClientRect(),s=n.left,p=n.top,_=n.left+n.width,M=n.top+n.height;if(Ie&&Ie.box){var P=n.left+n.width/2,G=n.top+n.height/2;s=P-Ie.box[0],_=P+Ie.box[0],p=G-Ie.box[1],M=G+Ie.box[1]}var X=lr(Jt[0],Jt[1],s,p,_,M),z,ne;Ie?(z=1-Ie.pull*ou(X,gr),ne=0):(z=X>0?1-_r*ou(X,gr):Mu,ne=X>0?0:1),!(ne===0&&Yt===0&&z===1&&ft===1)&&(dn=[Jt[0]-n.left,Jt[1]-n.top],ft=z,Yt=ne,de())}}function lo(){Z||(At=!1,Yt=0,ft=1,de())}oe.addEventListener("pointerdown",ro),oe.addEventListener("pointermove",uo),oe.addEventListener("pointerup",Wn),oe.addEventListener("pointercancel",Wn),oe.addEventListener("pointerleave",oo),window.addEventListener("pointermove",ao,{passive:!0}),document.documentElement.addEventListener("mouseleave",lo);var so=pu(),Ur={x:U.cx,y:U.cy,radius:Ot.labelRadius},Mt={nodes:Te,links:ke,hoveredId:null,options:sn,palette:ut,bounds:{width:K,height:q,padding:4},labelClip:Ur,labelOpacity:0,hoverAmount:0,fadeHiddenLabels:ae==="scroll"&&Et>0};function Oi(){if(!at()||Me||!(I.k>0)){J.focusBounds(null);return}var n=_a(U,Fr);J.focusBounds([(n[0]-I.x)/I.k,(n[1]-I.y)/I.k,(n[2]-I.x)/I.k,(n[3]-I.y)/I.k])}function Or(n){var s=K<=q?rn(U,U.cx+n,U.cy):rn(U,U.cx,U.cy+n);return{radius:Math.hypot(s.x-U.cx,s.y-U.cy),scale:s.scale}}function Wr(n){var s=K<=q?ir(U,U.cx+n,U.cy):ir(U,U.cx,U.cy+n);return Math.hypot(s[0]-U.cx,s[1]-U.cy)}function Wi(n){if(ae!=="scroll"||!(Et>0)||!n)return null;var s=[],p=0;if(dt.forEach(function(V){var ue=He.get(V);ue&&V!==n.sim.id&&(s.push(ue.sim),p=Math.max(p,ue.sim.radius))}),s.length===0)return null;var _=Pt(I.k),M=p*_,P=n.sim.radius*_*Be,G=Wr(P+.75*Et),X=Wr(P+.75*Et+M*Or(G).scale),z=Hi(),ne=Ot.hideScale>0?Cn(Be,Ot.hideScale):.9,ee=sa(s.length,{inner:X,shown:.95*Math.max(Fr,ne)*z,hidden:Ot.hideScale>0?Cn(Be,uu(Ot.hideScale))*Xi():0,spacing:Et/Be+2*M,fits:function(V){var ue=Or(V);return 2*Math.PI*ue.radius/(Et+2*M*ue.scale)},next:function(V){var ue=Or(V);return Wr(ue.radius+Et+2*M*ue.scale)}});return ee.length===0?null:{hub:n.sim,slots:ca(n.sim,s,ee.map(function(V){return V.count})),radii:ee.map(function(V){return V.radius}),world:ee.map(function(V){return V.radius/I.k})}}function Hi(){return Math.max(Math.min(K,q)/2-nn(U),1)}function Xi(){var n=nn(U);return Math.max(Math.hypot(K/2-n,q/2-n),1)}function Hn(){Me=Wi(at()),Me?J.focusRing(Me.hub,Me.slots,Me.world):J.focusRing(null,null,[]),Ct=!0}function zi(){if(Ct){Ct=!1;var n=at()?Ci:Ou*(U.mix?U.mix.amount:1),s=!!Me&&I.k>0;if(!(n===0&&Sr&&!s)){mn.clear();var p=at();p?mn.set(p.sim.id,1):n>0&&Ya(Te,U.cx,U.cy,Ai,mn);for(var _=0,M=0;M<Ht.links.length;M++){var P=Ht.links[M],G=null;s&&(P.source===Me.hub?G=Me.slots.get(P.target.id):P.target===Me.hub&&(G=Me.slots.get(P.source.id)));var X=G?Me.world[G.ring]:ia(Ut,n,mn.get(P.source.id)||0,mn.get(P.target.id)||0);In[M]=X,_=Math.max(_,Math.abs(X-Xt[M]))}if(_>r*Math.max(Ut,1)){var z=Xt;Xt=In,In=z,Sr=n===0&&!s,Yu.distance(function(ne,ee){return Xt[ee]}),Qt(o)}}}}var Yi=Math.max(0,x(W.revealFade,600)),Xn=!1,mt=[],Ze=new Set,Pe=null,ht=[],_n=null,Hr=0,Ye=null,Fn=!1,Ie=null,Jt=null;function ji(n,s){return typeof n=="string"?n:typeof n=="function"?n(s):n&&typeof n=="object"?n[s]:null}function Bt(n){return!!n&&isFinite(n.x)&&isFinite(n.y)}function Vi(){for(var n=0,s=0,p=0,_=0;_<Fe.length;_++)Bt(Fe[_])&&(n+=Fe[_].x,s+=Fe[_].y,p++);return p>0?[n/p,s/p]:null}function $i(n,s,p,_,M){if(n.vx=0,n.vy=0,!Bt(n)){if(_){var P=Rt(K/2,q/2);if(isFinite(P[0])&&isFinite(P[1])){var G=Math.random()*2*Math.PI,X=1/Math.max(I.k,1e-9);n.x=P[0]+Math.cos(G)*X,n.y=P[1]+Math.sin(G)*X;return}}var z=s!=null&&ct(s)?yt.get(s):null;if(!Bt(z)){z=null;for(var ne=0;ne<_e.links.length&&!z;ne++){var ee=_e.links[ne],V=ee.source===n?ee.target:ee.target===n?ee.source:null;V&&ct(V.id)&&Bt(V)&&(z=V)}}var ue,ce,xe,Ue;if(z)ce=z.x,xe=z.y,ue=M&&Math.hypot(ce-M[0],xe-M[1])>=1?Math.atan2(xe-M[1],ce-M[0]):Math.random()*2*Math.PI,ue+=(Math.random()-.5)*(Math.PI/1.5),Ue=z.radius+n.radius+4;else{var vt=St();ce=M?M[0]:0,xe=M?M[1]:0,ue=Math.random()*2*Math.PI,Ue=isFinite(vt.minX)?Math.hypot(vt.maxX-vt.minX,vt.maxY-vt.minY)/2+Math.max(Ut,30):Math.random()*10}if(n.x=ce+Math.cos(ue)*Ue,n.y=xe+Math.sin(ue)*Ue,p&&z){var En=Math.max(.6*Ut,3*(z.radius+n.radius))/1.5;n.vx=Math.cos(ue)*En,n.vy=Math.sin(ue)*En}}}function Ki(n){var s=J.alpha();J.stop(),zu(),Mt.nodes=Te,Mt.links=co(),ju(),J.alpha(Math.max(s,n)),dt=Du(Te,ke,Le),qe!==null&&($t=Zu(qe)),Hn(),gn(),de()}function qi(){if(mt.length!==0){var n=mt;if(mt=[],Ve===null){for(var s=0;s<n.length;s++)n[s].resolve();return}for(var p=Vi(),_=0,M=!1,P=0;P<n.length;P++){for(var G=n[P],X=G.ids,z={nodes:[],whenSeen:G.whenSeen,resolve:G.resolve},ne=0;ne<X.length;ne++){var ee=X[ne],V=yt.get(ee);if(!(!V||Ve.has(ee))){var ue=!!G.pop;$i(V,ji(G.from,ee),ue,!!G.centre,p),Ve.add(ee),zn.add(ee);var ce=He.get(ee);ce.revealMs=Math.max(0,x(G.fade,Yi)),ce.revealPop=ue,ce.highlight=0,G.whenSeen?(ce.reveal=0,Ze.add(ce),M=!0):(ce.reveal=ce.revealMs>0?0:1,ce.reveal<1&&(Xn=!0)),z.nodes.push(ce),_++}}ht.push(z)}_!==0&&(Ki(M?1:.3),M&&Qi())}}function co(){return Ze.size===0?ke:ke.filter(function(n){return!Ze.has(n.source)&&!Ze.has(n.target)})}function Qi(){Pe||(Pe={held:[],scrollFocus:!1});for(var n=0;n<Fe.length;n++){var s=Fe[n];s.fx!=null||!Bt(s)||Ze.has(He.get(s.id))||(s.fx=s.x,s.fy=s.y,Pe.held.push(s))}ae==="scroll"&&(!Ae||be&&be.release)&&(Ae=Tr(),be&&be.release&&(be=null),Pe.scrollFocus=!0)}function Ji(){for(var n=Pe.held,s=0;s<n.length;s++){var p=n[s];p===Qe||p===se||p===et||(p.fx=null,p.fy=null)}Pe.scrollFocus&&!be&&(be={at:Vt,release:!0}),Pe=null,Xe=!0}function Zi(){var n=!1;Ze.forEach(function(s){var p=s.screen,_=s.sim.radius*p.scale;p.x+_<0||p.y+_<0||p.x-_>K||p.y-_>q||(Ze.delete(s),s.reveal=s.revealMs>0?0:1,s.reveal<1&&(Xn=!0),n=!0)}),n&&(Mt.links=co(),Xe=!0)}function el(){for(var n=[],s=0;s<ht.length;s++){var p=ht[s],_=!(p.whenSeen&&Pe)&&p.nodes.every(function(M){return M.reveal>=1||Ze.has(M)});_?p.resolve():n.push(p)}ht=n}function tl(n){if(!Xn)return!1;for(var s=!1,p=0;p<Te.length;p++){var _=Te[p];_.reveal>=1||Ze.has(_)||(_.reveal=It(_.reveal,1,n/_.revealMs),_.reveal<1&&(s=!0))}return Xn=s,!0}var et=null;function fo(){et&&et!==Qe&&et!==se&&(et.fx=null,et.fy=null),et=null}function nl(n){Fn=!1;var s=_n!==null&&ct(_n)?yt.get(_n):null;if(!s||!Bt(s)||!Ce||Z||!(Hr>0)||s===Qe||s===se){fo();return}et!==s&&fo(),et=s;var p=Ce[0],_=Ce[1];Ye&&(p=K/2+Ye[0]*Math.tanh((p-K/2)/Ye[0]),_=q/2+Ye[1]*Math.tanh((_-q/2)/Ye[1]));var M=Rt(p,_),P=M[0]-s.x,G=M[1]-s.y,X=Math.hypot(P,G);if(isFinite(X)&&X>=.5){var z=X*eu(.04,n),ne=Hr*n/1e3/Math.max(I.k,1e-9),ee=Math.min(X,z,ne);s.x+=P/X*ee,s.y+=G/X*ee,Fn=!0}if(Ye){var V=rn(U,s.x*I.k+I.x,s.y*I.k+I.y),ue=H(V.x,K/2-Ye[0],K/2+Ye[0]),ce=H(V.y,q/2-Ye[1],q/2+Ye[1]);if(ue!==V.x||ce!==V.y){var xe=Rt(ue,ce);isFinite(xe[0])&&isFinite(xe[1])&&(s.x=xe[0],s.y=xe[1],Fn=!0)}}if(s.fx=s.x,s.fy=s.y,!!Fn){Ct=!0,de();for(var Ue=0;Ue<ke.length;Ue++)if(ke[Ue].source.sim===s||ke[Ue].target.sim===s){Qt(.05);break}}}function rl(){if(vn.length!==0){var n=vn;vn=[];for(var s=0;s<n.length;s++)try{W.onHover(n[s])}catch(p){console.error("[Graph] Director error:",p)}}}var mo={nodes:function(){return _e.nodes.map(function(n){return{id:n.id,text:n.text,tag:n.tag,external:n.external}})},links:function(){return _e.links.map(function(n){return[n.source.id,n.target.id]})},isRevealed:function(n){return yt.has(n)&&ct(n)},reveal:function(n,s,p){var _={ids:[].concat(n||[]),from:s,fade:p&&p.fade,pop:!!(p&&p.pop),centre:!!(p&&p.centre),whenSeen:!!(p&&p.whenSeen),resolve:null},M=new Promise(function(P){_.resolve=P});return mt.push(_),de(),M},follow:function(n,s,p){_n=n??null,Hr=x(s,120),Ye=R(p),de()},lensOutside:function(n){n?Ie={box:R(n.box),pull:H(x(n.pull,_r),0,.9)}:Ie=null,io(),de()},magnify:function(n,s){var p=n==null?Dr:H(x(n,Dr),1,16),_=Math.max(0,x(s,Bu));$e={from:Be,to:p,t:0,ms:_},de()},lensMode:function(){return ae},unfocus:function(){Un=!1,Ke=!1,qe=null,$t=new Set,ze(null),pe=[0,0],ae==="scroll"&&(be={at:Vt,release:!0}),de()},focus:function(n){if(n==null){mo.unfocus();return}var s=He.get(n);if(!(!s||!ct(n))){if(Un=!1,Ke=!0,qe=null,$t=new Set,ze(n),Br(),pe=[0,0],ae==="scroll"){var p=s.sim;be={at:function(){return[p.x,p.y]},hold:!0}}else oe.style.cursor=wt(Ce?Lt(Ce):null);de()}},setStableFit:function(n){$u=!!n,de()},pinLabel:function(n,s){var p=He.get(n);p&&(p.labelPin=s===!1?0:typeof s=="number"?H(s,0,1):1,de())},positions:function(){for(var n={},s=0;s<Fe.length;s++)Bt(Fe[s])&&(n[Fe[s].id]=[Fe[s].x,Fe[s].y]);return n},hovered:function(){return Le}},pt=null,bn=!1,ho=!1,zn=new Set;function ul(){if(!ho){if(J.alpha()>=v)return;ho=!0}if(zn.size>0&&J.alpha()<v&&(zn.clear(),bn=!0),!pn||!(I.k>0)){pt&&(pt=null,J.freeze(null));return}var n=Tr();if(!(pt&&!bn&&Math.abs(n[0]-pt.x)*I.k<f*K&&Math.abs(n[1]-pt.y)*I.k<f*q&&Math.abs(I.k/pt.k-1)<f)){bn=!1;for(var s=u*K/2/I.k,p=u*q/2/I.k,_=new Set,M=0;M<Fe.length;M++){var P=Fe[M];P===se||P.id===_n||dt.has(P.id)||zn.has(P.id)||(Math.abs(P.x-n[0])>s||Math.abs(P.y-n[1])>p)&&_.add(P.id)}pt={x:n[0],y:n[1],k:I.k},J.freeze(_)}}var xn=!1,Xr=!1,yn=performance.now(),Yn=!0;function Zt(){!Xr||xn||(Xr=!1,yn=performance.now()-h,requestAnimationFrame(zr))}function de(){Xe=!0,Zt()}function po(){Lu(),Mn.forEach(br),de()}document.addEventListener("themechange",po);var jn=typeof IntersectionObserver=="function"?new IntersectionObserver(function(n){Yn=n[n.length-1].isIntersecting,Yn&&Zt()}):null;jn&&jn.observe(oe);function ol(){try{return We.ready()}catch(n){return console.error("[Graph] Could not set up WebGL2:",n),vo(),y(k,"The graph needs WebGL2, which this browser doesn\'t support."),!1}}function zr(n){if(!xn){var s=H((n||performance.now())-yn,0,50);yn=n||performance.now(),rl();var p=Pi(s);if(p&&(Xe=!0,Ct=!0),qi(),tl(s)&&(Xe=!0),nl(s),ul(),se&&Z){var _=Rt(Z.last[0],Z.last[1]),M=Math.hypot(_[0]-se.x,_[1]-se.y);M>c/Math.max(I.k,1e-9)&&(Mr=yn,Qt(.3)),se.fx=se.x=_[0],se.fy=se.y=_[1],Je=[_[0],_[1]],J.focusCentre(Je),Xe=!0}var P=!1;if(Oi(),at()||se){var G=yn-Mr,X=nu(G,Ei,Uu),z=se?X:nu(G,yi,Uu);J.settle(X,z);var ne=l/Math.max(I.k,1e-9);P=X===0&&z===0&&!J.focusOutOfBounds(ne)&&!J.focusOffRing(ne)}else J.settle(1,1);if(!P&&J.alpha()>=J.alphaMin()){if(J.tick(),Pe&&!at()&&!se)for(var ee=performance.now()+g;J.alpha()>=v&&performance.now()<ee;)J.tick();Xe=!0,Ct=!0}if(Pe&&J.alpha()<v&&Ji(),kn&&(kn=!1,Ti(),Xe=!0),(Xe||Lr)&&Yn&&ol()){if(Xe=!1,za(Te,I,U,Ot),Ze.size>0&&!Pe&&Zi(),ht.length>0&&el(),Ke){if(qe!==null&&Ce&&!Z&&ae==="focus"){var V=Lt(Ce);kr(V?V.sim.id:null)}}else ae==="scroll"?Un&&ze(Ui()):(Le!==null||Dn!==null||Fn&&ln)&&Ce&&!Z&&Ir(Gr(Ce));var ue=s/xi,ce=Le!==null?1:0;On=It(On,ce,ue),Lr=ja(Te,ke,ue)||On!==ce,Mt.hoveredId=Le,Mt.hoverAmount=Se(0,1,On),Ur.x=U.cx,Ur.y=U.cy,Mt.labelOpacity=Se(0,1,Ln),Ka(Mt,so),We.render(so)}if(!xn){zi();var xe=Yn&&(Xe||Lr)||p||mt.length>0||vn.length>0||kn||!P&&J.alpha()>=J.alphaMin();xe?requestAnimationFrame(zr):Xr=!0}}}if(typeof W.attach=="function")try{W.attach(mo)}catch(n){console.error("[Graph] Director error:",n)}function vo(){xn=!0,Pr(),J.stop();for(var n=0;n<ht.length;n++)ht[n].resolve();for(var s=0;s<mt.length;s++)mt[s].resolve();ht=[],mt=[],oe.removeEventListener("pointerdown",ro),oe.removeEventListener("pointermove",uo),oe.removeEventListener("pointerup",Wn),oe.removeEventListener("pointercancel",Wn),oe.removeEventListener("pointerleave",oo),window.removeEventListener("pointermove",ao),document.documentElement.removeEventListener("mouseleave",lo),document.removeEventListener("themechange",po),jn&&jn.disconnect(),We.destroy()}return zr(),vo}var j=[],fe=[],Q=0,Ge=0;function ie(){for(var k=0;k<j.length;k++)j[k]();j=[]}function ge(){Ge++;for(var k=0;k<fe.length;k++)fe[k]();fe=[]}var ye=[],we=[],je=null,bt=null,De=null;function ii(k,re){for(var O=k.composedPath?k.composedPath():[k.target],W=0;W<O.length;W++)if(O[W].matches&&O[W].matches(re))return!0;return!1}function sr(){ge();for(var k=0;k<ye.length;k++){ye[k].classList.remove("active");var re=ye[k].closest(".sidebar");re&&(re.style.zIndex="")}}function an(){for(var k=0;k<ye.length;k++)if(ye[k].classList.contains("active"))return!0;return!1}function cr(){ge();for(var k=Ge,re=T(),O=0;O<ye.length;O++){var W=ye[O];W.classList.add("active");var Gt=W.closest(".sidebar");Gt&&(Gt.style.zIndex="1");var Oe=W.querySelector(".global-graph-container");Oe&&(function(fr){tt(fr,re,void 0).then(function(nt){k!==Ge?nt():fe.push(nt)}).catch(function(nt){console.error("[Graph] Global render error:",nt)})})(Oe)}}function Fu(){an()?sr():cr()}function bu(){ie();var k=++Q,re=T();Re(re);for(var O=document.querySelectorAll(".graph-container"),W=0;W<O.length;W++)(function(Gt){tt(Gt,re,k).then(function(Oe){k===Q&&j.push(Oe)}).catch(function(Oe){console.error("[Graph] Local render error:",Oe)})})(O[W])}function Rn(k){var re=k.detail?k.detail.url:T();if(Re(gt(re)),bu(),ye=Array.from(document.querySelectorAll(".global-graph-outer")),De)for(var O=0;O<we.length;O++)we[O].removeEventListener("click",De);we=Array.from(document.querySelectorAll(".global-graph-icon")),De=function(){Fu()};for(var O=0;O<we.length;O++)we[O].addEventListener("click",De);je&&document.removeEventListener("click",je),je=function(W){an()&&!ii(W,".global-graph-container, .global-graph-icon")&&sr()},document.addEventListener("click",je),bt&&document.removeEventListener("keydown",bt),bt=function(W){if(W.key==="Escape"){an()&&sr();return}W.key==="g"&&(W.ctrlKey||W.metaKey)&&!W.shiftKey&&(W.preventDefault(),Fu())},document.addEventListener("keydown",bt),an()&&cr()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",function(){Rn({detail:{url:T()}})}):Rn({detail:{url:T()}}),document.addEventListener("prenav",function(){ie(),ge()}),document.addEventListener("nav",Rn),document.addEventListener("render",Rn),window.quartzGraph={version:1,recolours:!0,render:function(k,re,O){return tt(k,re,void 0,O||{})}},document.dispatchEvent(new CustomEvent("quartz-graph:ready"))}})();\n';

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
  nodeSpacing: 40,
  lensEdgePan: 60,
  hoverLinkSlack: 14,
  hoverShift: 1,
  hoverEdgeBias: 1,
  hoverFade: 250,
  hoverDelay: 200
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